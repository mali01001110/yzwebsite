/**
 * Professional experience, newest first.
 *
 * Only roles on record are listed: the Artworks International role (and its
 * Cocody location) was supplied by the owner, the others are transcribed
 * from the résumé (src/assets/resume.webp). Do not add dates, responsibilities or
 * achievements that are not on record (CLAUDE.md §2).
 * The brief's Orange Côte d'Ivoire role is excluded at the owner's request.
 */
export type ExperienceEntry = {
  id: string
  role: string
  /** Translated, because "Self-employed" is not a proper name. */
  company: string
  /** District or city, as written on the résumé. A proper name: not translated. */
  location?: string
  /** Display string, exactly as on record. */
  period: string
  current: boolean
  /** The résumé's one-line description of the role, when it gives one. */
  summary?: string
  /** Short facets of the role, derived only from the record. */
  tags: readonly string[]
}

export const EXPERIENCE: readonly ExperienceEntry[] = [
  {
    id: 'artworks-international',
    role: 'Software Developer + IT Technician',
    company: 'Artworks International',
    location: 'Cocody',
    period: 'December 2026 – Present',
    current: true,
    tags: ['Software development', 'IT support'],
  },
  {
    id: 'freelance',
    role: 'Freelance Web Developer',
    company: 'Self-employed',
    location: 'Abidjan',
    period: 'September 2026 – Present',
    current: true,
    tags: ['Web development'],
  },
  {
    id: 'bluetek-ci',
    role: 'IT Specialist',
    company: 'Bluetek CI',
    location: 'Marcory',
    period: 'July 2026',
    current: false,
    summary: 'E-commerce website content management',
    tags: ['E-commerce', 'Web content'],
  },
  {
    id: 'ngser',
    role: 'IT Technician',
    company: 'NGSER',
    location: 'Plateau',
    period: 'May 2026 – June 2026',
    current: false,
    summary: 'IT support intern',
    tags: ['IT support'],
  },
  {
    id: 'concentrix',
    role: 'Customer Advisor',
    company: 'Concentrix',
    location: 'Plateau',
    period: 'December 2024 – January 2025',
    current: false,
    tags: ['Customer service'],
  },
]
