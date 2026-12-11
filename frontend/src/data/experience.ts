/**
 * Professional experience, newest first.
 *
 * Only roles the owner has confirmed are listed. Do not add dates,
 * responsibilities or achievements that are not on record (CLAUDE.md §2).
 *
 * TODO(owner): the project brief mentions a Web Developer role at Orange Côte
 * d'Ivoire. It is intentionally absent until its title, dates and duties are
 * confirmed — add it here as a new entry when they are.
 */
export type ExperienceEntry = {
  id: string
  role: string
  company: string
  /** Display string, exactly as confirmed by the owner. */
  period: string
  current: boolean
  /** Short facets of the role, derived only from the confirmed title. */
  tags: readonly string[]
}

export const EXPERIENCE: readonly ExperienceEntry[] = [
  {
    id: 'artworks-international',
    role: 'Software Developer + IT Technician',
    company: 'Artworks International',
    period: 'December 2026 – Present',
    current: true,
    tags: ['Software development', 'IT support'],
  },
]
