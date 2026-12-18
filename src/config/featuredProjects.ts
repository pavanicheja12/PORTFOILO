export type ExhibitCategory =
  | 'UI/UX Design'
  | 'Frontend & Full-Stack'
  | 'Data & Systems';

export interface FeaturedProjectConfig {
  /** Exact public repository name under https://github.com/pavanicheja12 */
  repo: string;
  /** Only entries with featured: true appear in the public archive */
  featured: boolean;
  /** Ascending order in the exhibition gallery */
  displayOrder: number;
  /** Display title in the museum archive */
  title: string;
  /** Concise subtitle describing the exhibit focus */
  subtitle: string;
  /** Filterable exhibition category */
  category: ExhibitCategory;
  /** Whether a full 10-part case study is linked */
  caseStudy: boolean;
  /** Verified visual artwork or genuine project screenshot path */
  artwork: string;
  /** Descriptive alt text for the exhibit visual */
  artworkAlt: string;
  /** Verified fallback summary matching the repository's actual GitHub description */
  fallbackDescription: string;
  /** Primary verified technologies used in the repository */
  verifiedStack: string[];
  /** Optional real live demo URL — leave null unless a genuine deployed URL exists */
  liveDemoUrl: string | null;
  /** Fallback GitHub updated timestamp when offline/rate-limited */
  fallbackUpdatedAt: string;
  /** Fallback primary language when offline/rate-limited */
  fallbackLanguage: string;
}

export const GITHUB_USERNAME = 'pavanicheja12';

/**
 * CURATED PROJECT CONFIGURATION — SINGLE SOURCE OF TRUTH
 *
 * To manage exhibits in THE DIGITAL ARCHIVE:
 * 1. Add a new object with the exact `repo` name from github.com/pavanicheja12.
 * 2. Set `featured: true` to publish it or `featured: false` to hide it.
 * 3. Adjust `displayOrder` to control exhibition sequence.
 * 4. Add a genuine `liveDemoUrl` only when deployed; otherwise keep `null`.
 * 5. Add matching detailed editorial copy in `src/data/caseStudies.ts` when `caseStudy: true`.
 */
export const featuredProjects: FeaturedProjectConfig[] = [
  {
    repo: 'Suit-yourself',
    featured: true,
    displayOrder: 1,
    title: 'Suit Yourself',
    subtitle: 'Local Tailoring Discovery & Bespoke Booking Experience',
    category: 'UI/UX Design',
    caseStudy: true,
    artwork: '/src/assets/images/exhibit_suit_yourself_1797524564534.jpg',
    artworkAlt:
      'Architectural museum vitrine displaying a tailored dark charcoal wool jacket silhouette and silver calipers on obsidian stone',
    fallbackDescription:
      'React/TypeScript frontend prototype for discovering local tailors and exploring booking and order-tracking flows.',
    verifiedStack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Framer Motion',
      'Three.js',
    ],
    liveDemoUrl: null,
    fallbackUpdatedAt: '2026-12-17T00:00:00Z',
    fallbackLanguage: 'TypeScript',
  },
  {
    repo: 'SKINVERSE',
    featured: true,
    displayOrder: 2,
    title: 'SKINVERSE',
    subtitle: 'AI-Assisted Skincare Education & Routine Companion',
    category: 'Frontend & Full-Stack',
    caseStudy: true,
    artwork: '/src/assets/images/exhibit_skinverse_1797524564695.jpg',
    artworkAlt:
      'Minimalist smoked-glass and brushed silver skincare vessels arranged on graphite slate inside a crimson-lit vitrine',
    fallbackDescription:
      'AI-assisted skincare education prototype for routine building, ingredient review, and progress tracking. Not a medical diagnostic tool.',
    verifiedStack: [
      'React',
      'TypeScript',
      'Vite',
      'Express',
      'Google GenAI SDK',
    ],
    liveDemoUrl: null,
    fallbackUpdatedAt: '2026-12-17T00:00:00Z',
    fallbackLanguage: 'TypeScript',
  },
  {
    repo: 'student-ai',
    featured: true,
    displayOrder: 3,
    title: 'StudentPath',
    subtitle: 'Student Journey Analytics & Educator Intervention Prototype',
    category: 'Data & Systems',
    caseStudy: true,
    artwork: '/src/assets/images/exhibit_student_path_1797524565033.jpg',
    artworkAlt:
      'Architectural sculpture of precision smoked optical glass prisms and brushed silver calibration rods in an ascending analytical trajectory',
    fallbackDescription:
      'Student journey analytics prototype built with React and Supabase for attendance, assessment, interventions, and role-aware dashboards.',
    verifiedStack: [
      'React',
      'JavaScript',
      'Vite',
      'Supabase',
      'PLpgSQL',
      'CSS3',
    ],
    liveDemoUrl: null,
    fallbackUpdatedAt: '2026-12-17T00:00:00Z',
    fallbackLanguage: 'JavaScript',
  },
  {
    repo: 'job-distribution',
    featured: true,
    displayOrder: 4,
    title: 'Distributed Job Scheduler',
    subtitle: 'PostgreSQL-Backed Worker Coordination & Operations UI',
    category: 'Data & Systems',
    caseStudy: true,
    artwork: '/src/assets/images/exhibit_job_distribution_1797524565617.jpg',
    artworkAlt:
      'Modular brushed aluminum and matte obsidian blocks connected by fine crimson optical threads in a gallery vitrine',
    fallbackDescription:
      'Distributed job scheduler with Spring Boot, PostgreSQL, independent workers, retries, and a React operations dashboard.',
    verifiedStack: [
      'Java 21',
      'Spring Boot',
      'PostgreSQL',
      'Flyway',
      'React',
      'TypeScript',
    ],
    liveDemoUrl: null,
    fallbackUpdatedAt: '2026-12-17T00:00:00Z',
    fallbackLanguage: 'Java',
  },
];
