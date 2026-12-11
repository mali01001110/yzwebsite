/**
 * Identity, introduction and dossier copy.
 *
 * Every string here is on record: the hero copy comes from the project brief,
 * everything else was carried over verbatim from the previous site's pages.
 * Nothing is invented — see plan.md §3 before adding to this file.
 */
export const IDENTITY = {
  name: 'Yann Zakpa',
  title: 'Full-Stack Web Developer & IT Professional.',
  location: 'Abidjan, Côte d’Ivoire',
  timezone: 'GMT (UTC+00)',
} as const

export const HERO = {
  eyebrow: '// Welcome to my portfolio',
  headlineLead: 'Building',
  headlineMid: 'Digital',
  headlineAccent: 'Worlds.',
  intro:
    'I build digital experiences, develop modern web applications and explore the intersection of software engineering and technology.',
  primaryCta: 'Explore My Universe',
  secondaryCta: 'View My Projects',
  scrollCue: 'Scroll to explore the planet',
  status: 'Planet status',
  statusValue: 'Online',
} as const

/** The previous site's About lines, grouped into the brief's panel topics. */
export const ABOUT = {
  introduction: [
    'Trained IT professional and software developer.',
    'Full-stack software developer.',
  ],
  background: [
    'Computer scientist and IT technician profile — certified in computer science, python programming and cybersecurity.',
    'Also holds an undergraduate degree in Law.',
    'Bilingual French / English with strong computer literacy.',
  ],
  objectives: [
    'Passionate about technology, aiming to make a meaningful contribution to society.',
    'An IT person by vocation, seeking a position to grow and fulfil myself socially.',
  ],
} as const

export type ProfileRow = { label: string; value: string }

export const PROFILE_ROWS: readonly ProfileRow[] = [
  { label: 'Role', value: 'Full-stack developer' },
  { label: 'Discipline', value: 'IT Support / Programming' },
  { label: 'Languages', value: 'French / English' },
  { label: 'Education', value: 'CS + Python Certified' },
  { label: 'Location', value: 'Abidjan, Côte d’Ivoire' },
  { label: 'Status', value: 'Open to opportunities' },
]

export const COVER_LETTER: readonly string[] = [
  'Dear Hiring Manager,',
  'I have a year of experience in the field of commerce plus a professional certification in cybersecurity and also certified in computer science and python programming.',
  'Therefore, i am hereby applying for a job in the field of software development.',
  'I have received a fairly complete training and i am indeed a trained computer scientist and IT technician.',
  'I am skilled in computer programming especially full-stack software development.',
  'In addition to my training in IT and proficiency in computer science, i also hold an undergraduate degree in law with a good computer literacy in addition to being bilingual French/English.',
  'I am attaching my resume with a hyperlink to my LinkedIn profile for more details.',
  'I am able to help your company achieve its goals, so please consider my job application. Rest assured that I am competent, willing to work, and to help others.',
  'Thank You !',
]
