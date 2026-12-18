export interface CaseStudyContent {
  repo: string;
  exhibitCode: string;
  filmNumber: string;
  role: string;
  scopeNotice: string;
  overview: string;
  problemOrOpportunity: string;
  intendedUsers: string[];
  designApproach: string;
  importantFeatures: string[];
  technologyAndImplementation: string;
  visualExploration: string;
  challengesAndLearning: string;
  outcome: {
    verifiedStatus: string;
    isEditablePlaceholder: boolean;
    placeholderNote: string;
  };
}

export const creatorProfile = {
  fullName: 'Pavani Cheja',
  displayName: 'Pavani',
  role: 'UI/UX Designer + Creative Developer',
  location: 'India',
  education: {
    degree: 'B.Tech in Computer Science & Engineering (AI & ML Specialization)',
    institution: 'Narasaraopet Engineering College',
    graduationYear: '2028',
  },
  email: 'pavanicheja12@gmail.com',
  githubUrl: 'https://github.com/pavanicheja12',
  linkedinUrl: 'https://www.linkedin.com/in/pavani-cheja-44b1a636b/',
  instagramUrl: 'https://www.instagram.com/impossible_world1007/',
  instagramHandle: '@impossible_world1007',
  portraitPrimary:
    '/assets/aistudio/WhatsApp_Image_2026-12-17_at_1.23.38_PM_3c2657a4.jpeg',
  portraitReference: '/src/assets/images/pavani_github_avatar.jpg',
  approachSteps: [
    {
      index: '01',
      title: 'Understand',
      detail: 'Clarify the user, task, and constraints before adding features.',
    },
    {
      index: '02',
      title: 'Design',
      detail: 'Organize information and interactions so the next step feels clear.',
    },
    {
      index: '03',
      title: 'Build and Learn',
      detail: 'Turn an idea into a working interface, then review what still needs work.',
    },
  ],
  interests: [
    'UI/UX Design & Information Architecture',
    'Graphic Design, Typography & Branding',
    'Frontend Engineering & Creative Technology',
    'Human-Centered AI & Data Storytelling',
  ],
};

export const caseStudiesByRepo: Record<string, CaseStudyContent> = {
  'Suit-yourself': {
    repo: 'Suit-yourself',
    exhibitCode: 'EXH-01',
    filmNumber: 'Film 01',
    role: 'UI/UX Designer & Frontend Developer',
    scopeNotice:
      'Frontend prototype scope: demonstrates 12 routes and end-to-end UI flows without a live marketplace backend.',
    overview:
      'Suit Yourself is a React and TypeScript frontend prototype exploring a local bespoke tailoring service experience—spanning tailor discovery, garment fabric education, saree reuse workflows, booking confirmation, and order tracking.',
    problemOrOpportunity:
      'Local tailoring services often rely on fragmented word-of-mouth discovery and informal measurement tracking, leaving customers uncertain about timelines, fabric suitability, and alteration progress.',
    intendedUsers: [
      'Customers seeking local tailors for custom garments, fittings, or saree-reuse transformations',
      'Independent local tailors looking for a structured digital storefront and booking handoff',
    ],
    designApproach:
      'Structured as a multi-route editorial experience with 12 distinct views (Home, Find Tailors, Order Tracking, Booking Confirmation, Fabric Guide, Saree Reuse, For Tailors, About, Contact, FAQ, Privacy, and Terms), pairing warm visual storytelling with clear multi-step navigation and language context support.',
    importantFeatures: [
      '12-route client-side architecture covering discovery, education, booking, and tracking',
      'Interactive tailor discovery and service filtering UI flows',
      'Dedicated Fabric Guide and Saree Reuse educational sections',
      'Responsive layouts enhanced with Framer Motion transitions and Three.js / React Three Fiber hero scenes',
    ],
    technologyAndImplementation:
      'Built with React 18, TypeScript, Vite, React Router, and Tailwind CSS. Spatial hero compositions leverage Three.js and React Three Fiber alongside Framer Motion choreography and a React language context.',
    visualExploration:
      'Explores tactile atelier aesthetics translated into clean digital surfaces—balancing fabric guide clarity, progressive disclosure during booking, and spatial 3D hero accents.',
    challengesAndLearning:
      'Coordinating 12 interconnected routes while keeping 3D hero scenes responsive across screen sizes reinforced the importance of separating visual presentation from domain state and keeping prototype boundaries explicit.',
    outcome: {
      verifiedStatus:
        'Completed frontend architecture and 12-route interactive prototype published in public source repository.',
      isEditablePlaceholder: true,
      placeholderNote:
        'Editable Creator Placeholder — Add real user testing feedback, usability observations, or live deployment metrics here once evaluated.',
    },
  },
  SKINVERSE: {
    repo: 'SKINVERSE',
    exhibitCode: 'EXH-02',
    filmNumber: 'Film 02',
    role: 'Product Designer & Full-Stack Developer',
    scopeNotice:
      'Educational prototype scope: explicitly designed as a learning and routine-tracking tool, not a medical diagnostic product.',
    overview:
      'SKINVERSE is an AI-assisted skincare education and routine-tracking prototype built with React, TypeScript, Express, and the Google GenAI SDK.',
    problemOrOpportunity:
      'Skincare consumers frequently navigate overwhelming ingredient lists and conflicting routines without an organized way to log habits, review ingredients, or understand product roles safely.',
    intendedUsers: [
      'Individuals building consistent daily skincare routines and tracking personal observations',
      'Learners seeking plain-language ingredient references and educational skincare guides',
    ],
    designApproach:
      'Prioritized clarity, transparency, and explicit safety guardrails—separating onboarding, ingredient lookup, routine scheduling, and progress journaling into calm, legible modules with mandatory consent before photo processing.',
    importantFeatures: [
      'Skin-profile onboarding and personalized dashboard overview',
      'Explicit consent-gated photo or symptom-based educational analysis',
      'Ingredient review from pasted product text or uploaded label imagery (JPEG, PNG, WebP)',
      'Routine planner, progress journal, ingredient reference library, and guidance chat with medical disclaimers',
    ],
    technologyAndImplementation:
      'Full-stack TypeScript application pairing a React + Vite frontend with an Express backend serving /api routes and integrating the @google/genai SDK with strict payload validation and consent checks.',
    visualExploration:
      'Designed around clean apothecary-inspired hierarchy—giving dense ingredient data breathing room while keeping consent controls and safety disclaimers unmistakable.',
    challengesAndLearning:
      'Implementing server-side image validation and explicit consent enforcement highlighted how ethical UX and backend input validation work together in AI-assisted consumer tools.',
    outcome: {
      verifiedStatus:
        'Functional full-stack educational prototype with Express API integration and consent-validated Gemini workflows.',
      isEditablePlaceholder: true,
      placeholderNote:
        'Editable Creator Placeholder — Add user feedback, study outcomes, or live deployment link here when available.',
    },
  },
  'student-ai': {
    repo: 'student-ai',
    exhibitCode: 'EXH-03',
    filmNumber: 'Film 03',
    role: 'UI/UX Designer & React Developer',
    scopeNotice:
      'Prototype scope: designed as an educator decision-support concept; indicators prompt human review rather than automated predictions.',
    overview:
      'StudentPath (student-ai) is a student journey analytics prototype built with React, Vite, and Supabase that unifies attendance, assessments, interventions, and outcomes into role-aware dashboards.',
    problemOrOpportunity:
      'Academic support teams often review attendance logs, exam grades, and intervention notes in disconnected tools, making it harder to spot when a student could benefit from timely human outreach.',
    intendedUsers: [
      'Educators and academic advisors reviewing cohort attendance and assessment trends',
      'Academic coordinators logging structured support interventions',
    ],
    designApproach:
      'Organized signals into one cohesive educator workspace while keeping human judgment central—framing indicators as supportive prompts rather than opaque labels.',
    importantFeatures: [
      'Unified attendance, assessment, and intervention tracking views',
      'Role-aware dashboard architecture backed by Supabase and PL/pgSQL logic',
      'Structured support workflow surfacing students who may benefit from timely review',
    ],
    technologyAndImplementation:
      'Implemented in React and JavaScript with Vite and CSS on the client, paired with Supabase and PL/pgSQL database functions for structured analytics queries and role-aware data access.',
    visualExploration:
      'Focused on reducing cognitive load in multi-metric academic tables through clear grouping, restrained status indicators, and scannable hierarchy.',
    challengesAndLearning:
      'Designing data-dense views without turning indicators into false certainty taught careful framing of analytics copy and clean separation between database logic (PL/pgSQL) and presentation.',
    outcome: {
      verifiedStatus:
        'Completed prototype integrating React frontend views with Supabase and PL/pgSQL schema.',
      isEditablePlaceholder: true,
      placeholderNote:
        'Editable Creator Placeholder — Add educator usability feedback or pilot evaluation results here if conducted.',
    },
  },
  'job-distribution': {
    repo: 'job-distribution',
    exhibitCode: 'EXH-04',
    filmNumber: 'Film 04',
    role: 'Full-Stack Systems & Operations UI Developer',
    scopeNotice:
      'Systems engineering demonstration: job handlers execute deterministic simulations (email, report, order) to showcase distributed coordination.',
    overview:
      'Distributed Job Scheduler is a Java and Spring Boot backend coordination system paired with PostgreSQL persistence and a React/TypeScript operations dashboard for managing queued jobs, independent worker JVMs, and retry lifecycles.',
    problemOrOpportunity:
      'Background job systems require safe concurrent claiming across multiple workers, observable retry histories, and clear operational visibility when tasks fail or stall.',
    intendedUsers: [
      'Backend and platform engineers monitoring job queues, worker heartbeats, and execution attempts',
      'Developers testing concurrent scheduling patterns and retry semantics',
    ],
    designApproach:
      'Paired rigorous transactional backend architecture with a clean, high-signal React operations UI so queue metrics, worker health, and individual attempt histories remain immediately inspectable.',
    importantFeatures: [
      'Job submission supporting type, payload, priority, optional schedule, and configurable retry limits',
      'Concurrent worker claiming via PostgreSQL FOR UPDATE SKIP LOCKED with worker heartbeats',
      'Full job lifecycle and attempt history with status filtering, pagination, cancellation, and retry actions',
      'Operations dashboard for queue metrics, worker status, backend health, and auto-refresh',
    ],
    technologyAndImplementation:
      'Backend powered by Java 21, Spring Boot 3.4, Spring Data JPA, PostgreSQL, Flyway migrations, OpenAPI/Swagger, and Actuator. Frontend built with React, TypeScript, Vite, Tailwind CSS, and a typed API client.',
    visualExploration:
      'Translated distributed systems telemetry into a structured operator console—prioritizing tabular readability, explicit state labels, and fast drill-down into attempt logs.',
    challengesAndLearning:
      'Coordinating independent worker JVMs against PostgreSQL without duplicate execution deepened understanding of row-level locking (SKIP LOCKED), idempotent retries, and typed frontend-backend contracts.',
    outcome: {
      verifiedStatus:
        'Working full-stack systems demonstration with Java 21 / Spring Boot API, Flyway-migrated PostgreSQL schema, and React operations UI.',
      isEditablePlaceholder: true,
      placeholderNote:
        'Editable Creator Placeholder — Add benchmark throughput notes or deployment details here if benchmarked.',
    },
  },
};
