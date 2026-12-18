export interface ExperienceItem {
  id: string;
  timeframe: string;
  category: 'Education' | 'Activity & Hackathon' | 'Creative Project' | 'Academic Project';
  title: string;
  organizationOrContext: string;
  summary: string;
  tags: string[];
}

/**
 * CENTRALIZED EXPERIENCE, EDUCATION & ACHIEVEMENTS CONFIGURATION
 *
 * Strictly grounded in verified records from Pavani's GitHub profile and portfolio.
 * Add internships or certifications here as they are completed.
 */
export const experienceTimeline: ExperienceItem[] = [
  {
    id: 'edu-nec',
    timeframe: '2024 — Expected 2028',
    category: 'Education',
    title: 'B.Tech in Computer Science & Engineering (AI & ML)',
    organizationOrContext: 'Narasaraopet Engineering College · India',
    summary:
      'Undergraduate specialization in Artificial Intelligence & Machine Learning, combining computer science fundamentals with interface design and creative software engineering.',
    tags: ['CSE (AI & ML)', 'Algorithms', 'Software Engineering'],
  },
  {
    id: 'act-hackathon-2026',
    timeframe: '2026',
    category: 'Activity & Hackathon',
    title: 'Hackathon Participation',
    organizationOrContext: 'Rapid Prototyping & Product Design',
    summary:
      'Participated in a 2026 hackathon, collaborating under time constraints to turn an idea into a clear, interactive prototype.',
    tags: ['Prototyping', 'Team Collaboration', 'Problem Solving'],
  },
  {
    id: 'creative-ai-series-2026',
    timeframe: '2026',
    category: 'Creative Project',
    title: 'Graphic Design × AI Visual Series',
    organizationOrContext: '12-Piece Poster & Typography Collection',
    summary:
      'Designed a cohesive 12-piece visual series of posters, collages, and quote creatives combining AI image generation, editorial typography, and layout composition.',
    tags: ['Graphic Design', 'Typography', 'AI Art Direction'],
  },
  {
    id: 'academic-upi-awareness',
    timeframe: 'Academic Project',
    category: 'Academic Project',
    title: 'Community Service Project: UPI Scam Awareness',
    organizationOrContext: 'Team Research & Visual Presentation',
    summary:
      'Completed a community service initiative on digital payment safety and UPI scam awareness, translating findings into a clearly designed presentation deck.',
    tags: ['Community Outreach', 'Slide Design', 'Research'],
  },
  {
    id: 'ongoing-manuscript-python',
    timeframe: 'Ongoing',
    category: 'Creative Project',
    title: '14-Chapter Manuscript & Python Visual Moodboard',
    organizationOrContext: 'Creative Storytelling × Code',
    summary:
      'Authoring a two-part, 14-chapter narrative manuscript while building a companion visual moodboard tool with Python.',
    tags: ['Visual Storytelling', 'Python', 'Moodboarding'],
  },
  {
    id: 'ongoing-algorithms-aiml',
    timeframe: 'Ongoing',
    category: 'Activity & Hackathon',
    title: 'Algorithmic & AI/ML Foundations',
    organizationOrContext: 'Independent Technical Practice',
    summary:
      'Practicing algorithmic problem solving in C—including tries and longest common subsequence—while deepening skills in Python, data analytics, and machine learning.',
    tags: ['C', 'Python', 'Data & ML'],
  },
];

export const availabilityStatus = {
  openTo:
    'Open to UI/UX Design, Frontend Engineering, and AI/Creative Technology Internships & Collaborations',
  editableNote:
    'Editable Creator Record — Update src/config/experience.ts to add completed internships, formal certifications, or hackathon awards.',
};
