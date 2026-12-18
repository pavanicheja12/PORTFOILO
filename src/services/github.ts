import {
  featuredProjects,
  FeaturedProjectConfig,
  GITHUB_USERNAME,
} from '../config/featuredProjects';

export interface GitHubRepoApi {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  updated_at: string;
  pushed_at: string;
  fork: boolean;
}

export interface LanguageShare {
  name: string;
  bytes: number;
  percentage: number;
}

export interface CuratedExhibit {
  config: FeaturedProjectConfig;
  name: string;
  description: string;
  htmlUrl: string;
  liveDemoUrl: string | null;
  primaryLanguage: string | null;
  languages: LanguageShare[];
  topics: string[];
  stars: number;
  updatedAt: string;
  dataSource: 'live' | 'cached' | 'fallback';
}

export interface ArchiveFetchResult {
  exhibits: CuratedExhibit[];
  source: 'live' | 'cached' | 'fallback';
  errorMessage: string | null;
  fetchedAt: string;
}

const CACHE_KEY = 'digital_archive_github_cache_v1';
const CACHE_TTL_MS = 15 * 60 * 1000;

interface CachedPayload {
  timestamp: number;
  exhibits: CuratedExhibit[];
}

function buildFallbackExhibits(
  approvedConfigs: FeaturedProjectConfig[],
): CuratedExhibit[] {
  return approvedConfigs.map((config) => ({
    config,
    name: config.repo,
    description: config.fallbackDescription,
    htmlUrl: `https://github.com/${GITHUB_USERNAME}/${config.repo}`,
    liveDemoUrl: config.liveDemoUrl || null,
    primaryLanguage: config.fallbackLanguage,
    languages: [
      {
        name: config.fallbackLanguage,
        bytes: 1,
        percentage: 100,
      },
    ],
    topics: [],
    stars: 0,
    updatedAt: config.fallbackUpdatedAt,
    dataSource: 'fallback',
  }));
}

function computeLanguageShares(
  rawMap: Record<string, number> | null,
  fallbackLang: string | null,
): LanguageShare[] {
  if (!rawMap || Object.keys(rawMap).length === 0) {
    return fallbackLang
      ? [{ name: fallbackLang, bytes: 1, percentage: 100 }]
      : [];
  }
  const total = Object.values(rawMap).reduce((sum, v) => sum + v, 0);
  if (total <= 0) return [];
  return Object.entries(rawMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, bytes]) => ({
      name,
      bytes,
      percentage: Math.max(1, Math.round((bytes / total) * 100)),
    }));
}

function sanitizeLiveUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return trimmed;
  }
  return null;
}

export async function fetchCuratedExhibits(
  forceRefresh = false,
): Promise<ArchiveFetchResult> {
  const approvedConfigs = featuredProjects
    .filter((item) => item.featured)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  if (approvedConfigs.length === 0) {
    return {
      exhibits: [],
      source: 'live',
      errorMessage: null,
      fetchedAt: new Date().toISOString(),
    };
  }

  if (!forceRefresh && typeof window !== 'undefined') {
    try {
      const cachedRaw = window.sessionStorage.getItem(CACHE_KEY);
      if (cachedRaw) {
        const parsed = JSON.parse(cachedRaw) as CachedPayload;
        if (
          Date.now() - parsed.timestamp < CACHE_TTL_MS &&
          Array.isArray(parsed.exhibits) &&
          parsed.exhibits.length > 0
        ) {
          const cachedMap = new Map(
            parsed.exhibits.map((ex) => [ex.config.repo, ex]),
          );
          const aligned = approvedConfigs
            .map((cfg): CuratedExhibit | null => {
              const hit = cachedMap.get(cfg.repo);
              return hit ? { ...hit, config: cfg, dataSource: 'cached' } : null;
            })
            .filter((x): x is CuratedExhibit => x !== null);

          if (aligned.length === approvedConfigs.length) {
            return {
              exhibits: aligned,
              source: 'cached',
              errorMessage: null,
              fetchedAt: new Date(parsed.timestamp).toISOString(),
            };
          }
        }
      }
    } catch {
      // Ignore storage read errors and proceed to live fetch
    }
  }

  try {
    const repoListRes = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
        },
      },
    );

    if (!repoListRes.ok) {
      const remaining = repoListRes.headers.get('x-ratelimit-remaining');
      const isRateLimited =
        repoListRes.status === 403 ||
        repoListRes.status === 429 ||
        remaining === '0';
      const errorMessage = isRateLimited
        ? 'GitHub API public rate limit reached. Displaying verified repository snapshot.'
        : `GitHub API returned status ${repoListRes.status}. Displaying verified repository snapshot.`;

      return {
        exhibits: buildFallbackExhibits(approvedConfigs),
        source: 'fallback',
        errorMessage,
        fetchedAt: new Date().toISOString(),
      };
    }

    const allRepos = (await repoListRes.json()) as GitHubRepoApi[];
    const repoByName = new Map(
      allRepos.map((repo) => [repo.name.toLowerCase(), repo]),
    );

    const matchedExhibits = await Promise.all(
      approvedConfigs.map(async (config): Promise<CuratedExhibit | null> => {
        const repoData = repoByName.get(config.repo.toLowerCase());
        if (!repoData) {
          return null;
        }

        let languageMap: Record<string, number> | null = null;
        try {
          const langRes = await fetch(
            `https://api.github.com/repos/${GITHUB_USERNAME}/${encodeURIComponent(
              repoData.name,
            )}/languages`,
            {
              headers: { Accept: 'application/vnd.github+json' },
            },
          );
          if (langRes.ok) {
            languageMap = (await langRes.json()) as Record<string, number>;
          }
        } catch {
          // Graceful fallback to primary repository language
        }

        const verifiedHomepage = sanitizeLiveUrl(repoData.homepage);
        const configuredDemo = sanitizeLiveUrl(config.liveDemoUrl);

        return {
          config,
          name: repoData.name,
          description: repoData.description || config.fallbackDescription,
          htmlUrl: repoData.html_url,
          liveDemoUrl: configuredDemo ?? verifiedHomepage,
          primaryLanguage: repoData.language || config.fallbackLanguage,
          languages: computeLanguageShares(
            languageMap,
            repoData.language || config.fallbackLanguage,
          ),
          topics: Array.isArray(repoData.topics) ? repoData.topics : [],
          stars: repoData.stargazers_count ?? 0,
          updatedAt: repoData.updated_at || repoData.pushed_at,
          dataSource: 'live',
        };
      }),
    );

    const validExhibits = matchedExhibits.filter(
      (item): item is CuratedExhibit => item !== null,
    );

    if (validExhibits.length === 0) {
      return {
        exhibits: buildFallbackExhibits(approvedConfigs),
        source: 'fallback',
        errorMessage:
          'No configured repositories matched live GitHub response. Showing verified snapshot.',
        fetchedAt: new Date().toISOString(),
      };
    }

    if (typeof window !== 'undefined') {
      try {
        const payload: CachedPayload = {
          timestamp: Date.now(),
          exhibits: validExhibits,
        };
        window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
      } catch {
        // Ignore storage quota issues
      }
    }

    return {
      exhibits: validExhibits,
      source: 'live',
      errorMessage: null,
      fetchedAt: new Date().toISOString(),
    };
  } catch {
    return {
      exhibits: buildFallbackExhibits(approvedConfigs),
      source: 'fallback',
      errorMessage:
        'Unable to reach GitHub API right now. Displaying verified repository snapshot.',
      fetchedAt: new Date().toISOString(),
    };
  }
}
