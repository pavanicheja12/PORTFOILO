export type SkillDiscipline = 'Design' | 'Development' | 'Creative & AI';

export interface SkillEntry {
  name: string;
  discipline: SkillDiscipline;
  evidenceRepos: string[];
  evidenceNote: string;
}

export interface SkillCategoryConfig {
  id: string;
  title: string;
  discipline: SkillDiscipline;
  summary: string;
  skills: SkillEntry[];
}

/**
 * CENTRALIZED CREATIVE & TECHNICAL CAPABILITY CONFIGURATION
 *
 * Add, remove, or update skills here without touching component markup.
 * Only list genuine capabilities grounded in project or coursework evidence.
 */
export const skillCategories: SkillCategoryConfig[] = [
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    discipline: 'Design',
    summary:
      'Structuring multi-step user journeys, accessible contrast systems, and calm editorial interfaces.',
    skills: [
      {
        name: 'User Flows & Wireframing',
        discipline: 'Design',
        evidenceRepos: ['Suit-yourself', 'SKINVERSE'],
        evidenceNote:
          'Mapped 12-route tailoring discovery/booking journeys and consent-gated skincare onboarding.',
      },
      {
        name: 'Information Architecture',
        discipline: 'Design',
        evidenceRepos: ['student-ai', 'job-distribution'],
        evidenceNote:
          'Organized attendance, assessment, and distributed queue telemetry into scannable views.',
      },
      {
        name: 'Responsive Interface Systems',
        discipline: 'Design',
        evidenceRepos: ['Suit-yourself', 'SKINVERSE', 'student-ai', 'job-distribution'],
        evidenceNote:
          'Designed fluid layouts across desktop, tablet, and mobile viewports.',
      },
      {
        name: 'Interactive Prototyping',
        discipline: 'Design',
        evidenceRepos: ['Suit-yourself', 'SKINVERSE'],
        evidenceNote:
          'Built functional browser prototypes to test interactions directly in code.',
      },
    ],
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    discipline: 'Design',
    summary:
      'Visual composition, editorial typography, and narrative poster systems.',
    skills: [
      {
        name: 'Editorial Typography & Hierarchy',
        discipline: 'Design',
        evidenceRepos: ['Suit-yourself', 'SKINVERSE'],
        evidenceNote:
          'Applied display/body/mono type pairing and typographic restraint across visual projects.',
      },
      {
        name: 'Poster & Collage Composition',
        discipline: 'Design',
        evidenceRepos: [],
        evidenceNote:
          'Created a 12-piece Graphic Design × AI visual series combining posters, collages, and quote typography.',
      },
      {
        name: 'Presentation & Slide Design',
        discipline: 'Design',
        evidenceRepos: [],
        evidenceNote:
          'Designed the visual slide deck for the academic UPI Scam Awareness community project.',
      },
    ],
  },
  {
    id: 'branding-identity',
    title: 'Branding & Visual Identity',
    discipline: 'Design',
    summary:
      'Cohesive moodboards, color direction, and memorable creative world-building.',
    skills: [
      {
        name: 'Visual Direction & Moodboards',
        discipline: 'Design',
        evidenceRepos: ['Suit-yourself', 'SKINVERSE'],
        evidenceNote:
          'Established distinct visual identities for bespoke tailoring, botanical skincare, and narrative writing.',
      },
      {
        name: 'Design Tokens & Color Systems',
        discipline: 'Design',
        evidenceRepos: ['Suit-yourself', 'job-distribution'],
        evidenceNote:
          'Calibrated dark obsidian, neutral surface, and controlled accent palettes for legibility.',
      },
      {
        name: 'Visual Storytelling',
        discipline: 'Design',
        evidenceRepos: ['Suit-yourself', 'student-ai'],
        evidenceNote:
          'Translated problem statements into cohesive narrative interfaces and curated digital exhibits.',
      },
    ],
  },
  {
    id: 'frontend-dev',
    title: 'Frontend Development',
    discipline: 'Development',
    summary:
      'Modern component architecture, typed state management, and purposeful motion.',
    skills: [
      {
        name: 'React & TypeScript',
        discipline: 'Development',
        evidenceRepos: ['Suit-yourself', 'SKINVERSE', 'job-distribution'],
        evidenceNote:
          'Built typed component systems, router views, and API clients across three flagship exhibits.',
      },
      {
        name: 'JavaScript (ES2022+) & HTML/CSS',
        discipline: 'Development',
        evidenceRepos: ['student-ai', 'Suit-yourself'],
        evidenceNote:
          'Implemented interactive client workflows, semantic markup, and responsive CSS architecture.',
      },
      {
        name: 'Tailwind CSS & Vite',
        discipline: 'Development',
        evidenceRepos: ['Suit-yourself', 'SKINVERSE', 'student-ai', 'job-distribution'],
        evidenceNote:
          'Used across all four curated projects for rapid styling and modular builds.',
      },
      {
        name: 'Framer Motion & Three.js',
        discipline: 'Development',
        evidenceRepos: ['Suit-yourself'],
        evidenceNote:
          'Integrated choreographed page transitions and spatial 3D scenes with reduced-motion fallbacks.',
      },
    ],
  },
  {
    id: 'programming-tech',
    title: 'Programming & Technical Skills',
    discipline: 'Development',
    summary:
      'Full-stack services, relational databases, and foundational algorithms.',
    skills: [
      {
        name: 'Java 21 & Spring Boot',
        discipline: 'Development',
        evidenceRepos: ['job-distribution'],
        evidenceNote:
          'Engineered concurrent job scheduling, retry recovery, Actuator health, and OpenAPI docs.',
      },
      {
        name: 'PostgreSQL, Flyway & Supabase',
        discipline: 'Development',
        evidenceRepos: ['job-distribution', 'student-ai'],
        evidenceNote:
          'Implemented FOR UPDATE SKIP LOCKED locking, versioned migrations, and PL/pgSQL queries.',
      },
      {
        name: 'Python & C Foundations',
        discipline: 'Development',
        evidenceRepos: [],
        evidenceNote:
          'Algorithm practice in C (tries, LCS) and Python-based visual moodboard and data exploration.',
      },
      {
        name: 'Express, Node.js & Git/GitHub',
        discipline: 'Development',
        evidenceRepos: ['SKINVERSE', 'Suit-yourself', 'student-ai', 'job-distribution'],
        evidenceNote:
          'Built Express /api routes with consent validation and managed source history on GitHub.',
      },
    ],
  },
  {
    id: 'ai-creative-tools',
    title: 'AI & Creative Tools',
    discipline: 'Creative & AI',
    summary:
      'Human-centered AI integration, data analytics, and creative studio tooling.',
    skills: [
      {
        name: 'Google GenAI SDK (Gemini API)',
        discipline: 'Creative & AI',
        evidenceRepos: ['SKINVERSE'],
        evidenceNote:
          'Integrated server-side Gemini multimodal ingredient review with explicit user consent gates.',
      },
      {
        name: 'AI Image Generation & Art Direction',
        discipline: 'Creative & AI',
        evidenceRepos: [],
        evidenceNote:
          'Directed cohesive editorial visuals and poster series combining AI synthesis with typography.',
      },
      {
        name: 'Machine Learning & Data Analytics',
        discipline: 'Creative & AI',
        evidenceRepos: ['student-ai'],
        evidenceNote:
          'CSE (AI & ML) coursework alongside Pandas, data visualization, and educator analytics UI.',
      },
      {
        name: 'VS Code & Creative Workflow',
        discipline: 'Creative & AI',
        evidenceRepos: ['Suit-yourself', 'SKINVERSE', 'student-ai', 'job-distribution'],
        evidenceNote:
          'Daily engineering and design-to-code iteration environment.',
      },
    ],
  },
];
