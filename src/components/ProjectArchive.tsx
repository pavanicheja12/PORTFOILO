import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  RefreshCw,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { ExhibitCategory } from '../config/featuredProjects';
import { caseStudiesByRepo } from '../data/caseStudies';
import { ArchiveFetchResult, CuratedExhibit } from '../services/github';
import { SpatialFrame3D } from './SpatialFrame3D';

interface ProjectArchiveProps {
  archiveState: ArchiveFetchResult | null;
  loading: boolean;
  reducedMotion: boolean;
  onRefresh: () => void;
  onOpenCaseStudy: (exhibit: CuratedExhibit) => void;
}

const CATEGORIES: ('All' | ExhibitCategory)[] = [
  'All',
  'UI/UX Design',
  'Frontend & Full-Stack',
  'Data & Systems',
];

function formatUpdatedDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return 'Recent';
  }
}

export function ProjectArchive({
  archiveState,
  loading,
  reducedMotion,
  onRefresh,
  onOpenCaseStudy,
}: ProjectArchiveProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | ExhibitCategory
  >('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const exhibits = archiveState?.exhibits ?? [];

  const filteredExhibits = useMemo(() => {
    if (selectedCategory === 'All') return exhibits;
    return exhibits.filter(
      (exhibit) => exhibit.config.category === selectedCategory,
    );
  }, [exhibits, selectedCategory]);

  const sourceLabel =
    archiveState?.source === 'live'
      ? 'Live GitHub REST API'
      : archiveState?.source === 'cached'
        ? 'Cached GitHub Response'
        : 'Verified Repository Snapshot';

  return (
    <section
      id="archive"
      aria-labelledby="archive-heading"
      className="relative z-10 mx-auto max-w-[1360px] px-5 py-20 sm:px-8 lg:py-28"
    >
      {/* Section Header */}
      <div className="flex flex-col justify-between gap-6 border-b hairline-silver pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono-tech text-xs tracking-[0.2em] text-[#C52C3B] uppercase">
            03. Selected Films &amp; Curated Works
          </p>
          <h2
            id="archive-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F6F4EF] sm:text-4xl"
          >
            Each Project Is Its Own World
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#E8E8E8]/75 sm:text-base">
            Selected repositories from{' '}
            <a
              href="https://github.com/pavanicheja12"
              target="_blank"
              rel="noreferrer"
              className="text-[#F6F4EF] underline decoration-[#E8E8E8]/30 underline-offset-4 hover:decoration-[#C52C3B]"
            >
              github.com/pavanicheja12
            </a>
            . Only approved, portfolio-ready work is curated into this gallery;
            experimental coursework repositories remain archived privately from
            exhibition view.
          </p>
        </div>

        {/* Source & Refresh Control */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-[#E8E8E8]/70">
          <span className="font-mono-tech">Source: {sourceLabel}</span>
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-sm border hairline-silver bg-[#1C1D22]/80 px-3.5 py-1.5 text-xs font-medium text-[#E8E8E8] transition-colors hover:border-[#E8E8E8]/40 hover:text-[#F6F4EF] disabled:opacity-50 whitespace-nowrap shrink-0"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loading && !reducedMotion ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>{loading ? 'Syncing...' : 'Sync GitHub'}</span>
          </button>
        </div>
      </div>

      {/* Interactive Category Filter Controls */}
      <div
        role="group"
        aria-label="Filter curated exhibits by category"
        className="mt-8 flex flex-wrap items-center gap-2"
      >
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              aria-pressed={active}
              className={`min-h-[40px] rounded-sm px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-[#C52C3B] text-[#F6F4EF]'
                  : 'border hairline-silver bg-[#1C1D22]/60 text-[#E8E8E8]/75 hover:border-[#E8E8E8]/35 hover:text-[#F6F4EF]'
              }`}
            >
              {cat === 'All' ? 'All Exhibits' : cat}
            </button>
          );
        })}
      </div>

      {/* Fallback / Rate-limit Banner */}
      {archiveState?.errorMessage && (
        <div
          role="status"
          className="mt-6 flex items-start gap-3 rounded-sm border hairline-silver bg-[#1C1D22]/85 px-4 py-3 text-xs text-[#E8E8E8]/80"
        >
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0 text-[#C52C3B]"
            aria-hidden="true"
          />
          <span>{archiveState.errorMessage}</span>
        </div>
      )}

      {/* Loading State */}
      {loading && exhibits.length === 0 && (
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {[1, 2, 3, 4].map((slot) => (
            <div
              key={slot}
              className="smoked-glass h-[420px] rounded-sm p-6"
              aria-busy="true"
            >
              <div className="h-56 w-full bg-[#1C1D22]" />
              <div className="mt-5 h-5 w-1/2 bg-[#1C1D22]" />
              <div className="mt-3 h-4 w-4/5 bg-[#1C1D22]" />
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && filteredExhibits.length === 0 && (
        <div className="smoked-glass mt-10 rounded-sm p-10 text-center">
          <FolderGit2
            className="mx-auto h-8 w-8 text-[#E8E8E8]/45"
            aria-hidden="true"
          />
          <h3 className="mt-4 font-display text-xl font-semibold text-[#F6F4EF]">
            No exhibits in this wing
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#E8E8E8]/70">
            No curated repositories match the selected filter, or all featured
            exhibits are currently hidden in the configuration.
          </p>
          {selectedCategory !== 'All' && (
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="mt-5 rounded-sm border hairline-silver px-4 py-2 text-xs font-medium text-[#F6F4EF] hover:border-[#C52C3B]"
            >
              Show All Exhibits
            </button>
          )}
        </div>
      )}

      {/* Exhibition Vitrine Stream (Asymmetric alternating architectural showcases) */}
      <div className="mt-12 space-y-12">
        {filteredExhibits.map((exhibit, idx) => {
          const study = caseStudiesByRepo[exhibit.config.repo];
          const exhibitNum = String(exhibit.config.displayOrder).padStart(
            2,
            '0',
          );
          const isEven = idx % 2 === 1;
          const imgBroken = failedImages[exhibit.config.repo];

          return (
            <SpatialFrame3D
              key={exhibit.config.repo}
              reducedMotion={reducedMotion}
              maxTilt={2.2}
              glowTint="crimson"
            >
              <motion.article
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.55,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="smoked-glass group relative overflow-hidden rounded-sm"
              >
              {/* Architectural hairline edge accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-px w-24 bg-[#C52C3B]"
              />

              <div className="grid items-stretch lg:grid-cols-12">
                {/* Visual Vitrine Chamber */}
                <div
                  className={`relative overflow-hidden bg-[#15161B] p-3 sm:p-4 lg:col-span-6 ${
                    isEven ? 'lg:order-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(exhibit)}
                    aria-label={`Open case study for ${exhibit.config.title}`}
                    className="relative block h-full min-h-[300px] w-full overflow-hidden border border-[#E8E8E8]/12 bg-[#101114] text-left sm:min-h-[380px] lg:min-h-[420px]"
                  >
                    {!imgBroken ? (
                      <img
                        src={exhibit.config.artwork}
                        alt={exhibit.config.artworkAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [exhibit.config.repo]: true,
                          }))
                        }
                        className={`h-full w-full object-cover contrast-[1.05] ${
                          reducedMotion
                            ? ''
                            : 'transition-transform duration-700 ease-out group-hover:scale-[1.04]'
                        }`}
                      />
                    ) : (
                      <div className="flex h-full min-h-[300px] w-full flex-col justify-end bg-gradient-to-br from-[#1C1D22] to-[#101114] p-8">
                        <span className="font-mono-tech text-xs text-[#C52C3B]">
                          {study?.exhibitCode ?? `EXH-${exhibitNum}`}
                        </span>
                        <span className="mt-2 font-display text-2xl font-bold text-[#F6F4EF]">
                          {exhibit.config.title}
                        </span>
                      </div>
                    )}

                    {/* Controlled Silver Highlight & Crimson Gallery Edge Rim */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(135deg, rgba(232,232,232,0.08) 0%, transparent 40%, rgba(197,44,59,0.16) 100%)',
                      }}
                    />

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101114]/90 via-[#101114]/20 to-transparent"
                    />

                    <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between text-xs text-[#E8E8E8]/90">
                      <span className="font-mono-tech tracking-wider uppercase">
                        {study?.exhibitCode ?? `EXH-${exhibitNum}`}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-[#F6F4EF]">
                        <span>Inspect Exhibit</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#C52C3B]" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                </div>

                {/* Curatorial Plaque & Metadata */}
                <div
                  className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10 ${
                    isEven ? 'lg:order-1' : ''
                  }`}
                >
                  <div>
                    {/* Unboxed Typographic Film Metadata Row */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#E8E8E8]/65">
                      <span className="font-mono-tech text-[#C52C3B]">
                        {study?.filmNumber ?? `Film ${exhibitNum}`}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{exhibit.config.category}</span>
                      {exhibit.primaryLanguage && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{exhibit.primaryLanguage}</span>
                        </>
                      )}
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tech">
                        Updated {formatUpdatedDate(exhibit.updatedAt)}
                      </span>
                      {exhibit.stars > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-tech">
                            {exhibit.stars} stars
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#F6F4EF] sm:text-3xl">
                      {exhibit.config.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#E8E8E8]/85">
                      {exhibit.config.subtitle}
                    </p>
                    {study?.role && (
                      <p className="mt-2 font-mono-tech text-xs text-[#E8E8E8]/60">
                        Role: {study.role}
                      </p>
                    )}

                    <p className="mt-4 text-sm leading-relaxed text-[#E8E8E8]/75 sm:text-[0.95rem]">
                      {exhibit.description}
                    </p>

                    {/* Verified Technology Readout (unboxed inline list) */}
                    <div className="mt-6 border-t hairline-silver pt-4">
                      <p className="text-xs text-[#E8E8E8]/55">
                        Technologies &amp; Stack
                      </p>
                      <p className="mt-1.5 font-mono-tech text-xs leading-relaxed text-[#E8E8E8]/90">
                        {exhibit.config.verifiedStack.join('  /  ')}
                      </p>
                    </div>

                    {/* Real GitHub Language Proportion Bar */}
                    {exhibit.languages.length > 0 && (
                      <div className="mt-4">
                        <div className="flex h-1 w-full overflow-hidden bg-[#101114]">
                          {exhibit.languages.map((lang, lIdx) => (
                            <div
                              key={lang.name}
                              style={{ width: `${lang.percentage}%` }}
                              className={
                                lIdx === 0
                                  ? 'bg-[#C52C3B]'
                                  : lIdx === 1
                                    ? 'bg-[#E8E8E8]/70'
                                    : 'bg-[#E8E8E8]/30'
                              }
                              title={`${lang.name}: ${lang.percentage}%`}
                            />
                          ))}
                        </div>
                        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono-tech text-[11px] text-[#E8E8E8]/60">
                          {exhibit.languages.map((lang) => (
                            <span key={lang.name}>
                              {lang.name} {lang.percentage}%
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Exhibit Actions */}
                  <div className="mt-8 flex flex-wrap items-center gap-4 border-t hairline-silver pt-6">
                    {exhibit.config.caseStudy && (
                      <button
                        type="button"
                        onClick={() => onOpenCaseStudy(exhibit)}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[#F6F4EF] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#101114] uppercase transition-colors hover:bg-white whitespace-nowrap shrink-0"
                      >
                        <span>View Case Study</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}

                    <a
                      href={exhibit.htmlUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border hairline-silver px-4 py-2.5 text-xs font-medium tracking-wider text-[#E8E8E8] uppercase transition-colors hover:border-[#E8E8E8]/45 hover:text-[#F6F4EF] whitespace-nowrap shrink-0"
                    >
                      <span>GitHub Repo</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    {exhibit.liveDemoUrl && (
                      <a
                        href={exhibit.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 text-xs font-medium tracking-wider text-[#C52C3B] uppercase underline decoration-[#C52C3B]/40 underline-offset-4 hover:text-[#e14353] whitespace-nowrap shrink-0"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
            </SpatialFrame3D>
          );
        })}
      </div>
    </section>
  );
}
