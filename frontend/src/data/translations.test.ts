import { describe, expect, it } from 'vitest'
import { CERTIFICATIONS, EDUCATION } from './certifications'
import { EXPERIENCE } from './experience'
import { ABOUT, COVER_LETTER, HERO, IDENTITY, PROFILE_ROWS } from './portfolio'
import { PROJECTS } from './projects'
import { SKILL_CATEGORIES } from './skills'
import { CONTACT_CHANNELS, SOCIAL_PROFILES } from './social'
import { TERRITORIES } from './territories'
import { TRANSLATIONS } from './translations'

/** Every `t('literal')` / `t("literal")` call in the source tree. */
function literalKeys(): string[] {
  const sources = import.meta.glob(['../**/*.tsx', '../**/*.ts', '!../**/*.test.*'], {
    query: '?raw',
    import: 'default',
    eager: true,
  }) as Record<string, string>
  const keys = new Set<string>()
  const pattern = /\bt\(\s*(['"])((?:\\.|(?!\1).)+)\1\s*\)/g
  for (const source of Object.values(sources)) {
    for (const match of source.matchAll(pattern)) keys.add((match[2] ?? '').replace(/\\(['"])/g, '$1'))
  }
  return [...keys]
}

/** Strings that reach `t()` through data rather than as literals. */
function dataKeys(): string[] {
  return [
    ...TERRITORIES.flatMap((territory) => [territory.label, territory.blurb, territory.landmarkAlt]),
    ...Object.values(HERO),
    IDENTITY.title,
    IDENTITY.location,
    ...ABOUT.introduction,
    ...ABOUT.background,
    ...ABOUT.objectives,
    ...PROFILE_ROWS.flatMap((row) => [row.label, row.value]),
    ...COVER_LETTER,
    ...SKILL_CATEGORIES.flatMap((category) => [
      category.label,
      category.description,
      // Brand-named skills (React, Docker…) are proper nouns; only generic
      // skills drawn with a Lucide glyph need a translation.
      ...category.skills.filter((skill) => skill.glyph).map((skill) => skill.name),
    ]),
    ...PROJECTS.flatMap((project) => [project.tagline, project.description]),
    ...EXPERIENCE.flatMap((entry) => [entry.role, entry.company, entry.period, entry.summary ?? [], ...entry.tags].flat()),
    ...[...CERTIFICATIONS, ...EDUCATION].flatMap((item) => [item.title, item.description]),
    ...[...CONTACT_CHANNELS, ...SOCIAL_PROFILES].flatMap((channel) => channel.description ?? []),
    // Contact form messages, produced by lib/contact.ts and ContactForm.
    'Please enter your name.',
    'Name is too long.',
    'Please enter your email.',
    'Email is too long.',
    'Please enter a valid email address.',
    'Please write a message.',
    'Message is too long.',
    'Too many messages in a short time. Please try again later, or email me directly.',
    'Please check the form and try again.',
    'Transmission failed. Please try again, or email me directly.',
  ]
}

/** Identical in both languages: names, codes, brands. */
const SAME_IN_BOTH = new Set([
  'Phone',
  'Email',
  'WhatsApp',
  'LinkedIn',
  'GitHub',
  'WSL2',
  'ChatGPT',
  // Employer names.
  'Artworks International',
  'Bluetek CI',
  'NGSER',
  'Concentrix',
])

describe('French translations', () => {
  it('finds the t() literals (guards the extraction regex itself)', () => {
    expect(literalKeys()).toContain('Skip to content')
  })

  it.each([...new Set([...literalKeys(), ...dataKeys()])].filter((key) => !SAME_IN_BOTH.has(key)))(
    'has a French entry for %j',
    (key) => {
      expect(TRANSLATIONS[key], `missing FR translation for: ${key}`).toBeTruthy()
    },
  )
})
