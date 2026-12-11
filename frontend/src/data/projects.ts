/**
 * Projects, in display order. OVG and PC Paradis lead because the brief names
 * them. Descriptions and stacks are the previous site's wording.
 *
 * `liveUrl` stays undefined until a deployment is on record — the brief forbids
 * inventing one, and a dead "Live demo" button is worse than none.
 *
 * `cover` points at a generated, stylised illustration (Spline AI, see
 * docs/art-prompts.md) — not a fake screenshot. A cover that is not in the
 * generated asset manifest yet renders COVER_FALLBACK instead (see
 * lib/assets.ts), so no card ever requests a missing file.
 */
const GITHUB = 'https://github.com/mali01001110'

export type Project = {
  id: string
  name: string
  tagline: string
  description: string
  stack: readonly string[]
  repoUrl: string
  liveUrl?: string
  featured: boolean
  cover: string
}

export const PROJECTS: readonly Project[] = [
  {
    id: 'ovg-library',
    name: 'OVG Library',
    tagline: 'Video game discovery application',
    description: 'A monochrome video game library browser powered by RAWG',
    stack: ['Next.js', 'TypeScript'],
    repoUrl: `${GITHUB}/ovglibrary`,
    featured: true,
    cover: '/assets/projects/ovg-library.webp',
  },
  {
    id: 'pc-paradis',
    name: 'PC Paradis',
    tagline: 'PC hardware marketplace',
    description: 'A PC hardware and gaming marketplace for Côte d’Ivoire',
    stack: ['React', 'Django REST'],
    repoUrl: `${GITHUB}/pc-paradis-ci`,
    featured: true,
    cover: '/assets/projects/pc-paradis.webp',
  },
  {
    id: 'aetherium-celeste',
    name: 'Aetherium Celeste',
    tagline: 'Planetary atlas',
    description: 'A cinematic atlas of a fictional planetary system',
    stack: ['React', 'TypeScript'],
    repoUrl: `${GITHUB}/aetherium-web`,
    featured: false,
    cover: '/assets/projects/aetherium-celeste.webp',
  },
  {
    id: 'yzwebsite',
    name: 'My Personal Website',
    tagline: 'This planet',
    description: 'Professional portfolio website',
    stack: ['React', 'Django'],
    repoUrl: `${GITHUB}/yzwebsite`,
    featured: false,
    cover: '/assets/projects/yzwebsite.webp',
  },
  {
    id: 'lyons-gallery',
    name: 'Lyons Web Photo Gallery',
    tagline: 'Family photo gallery',
    description: 'Family Photo Gallery React Web App',
    stack: ['React', 'TypeScript'],
    repoUrl: `${GITHUB}/lyons_web_photo_gallery`,
    featured: false,
    cover: '/assets/projects/lyons-gallery.webp',
  },
  {
    id: 'portfolio-y2k',
    name: 'Portfolio Windows Desktop Y2K',
    tagline: 'Retro desktop portfolio',
    description: 'A portfolio design inspired by retro Windows and Y2K',
    stack: ['React', 'TypeScript'],
    repoUrl: `${GITHUB}/Portfolio-Windows-Desktop-Y2K`,
    featured: false,
    cover: '/assets/projects/portfolio-y2k.webp',
  },
  {
    id: 'servo-jeu-web',
    name: 'Servo Jeu Web',
    tagline: 'Browser arcade game',
    description: 'A whack-a-mole game built with PixiJS',
    stack: ['JavaScript', 'PixiJS'],
    repoUrl: `${GITHUB}/servo-jeu-web`,
    featured: false,
    cover: '/assets/projects/servo-jeu-web.webp',
  },
  {
    id: 'smartonedl',
    name: 'SmartOneDL',
    tagline: 'Desktop utility',
    description: 'A basic download manager',
    stack: ['Python', 'Desktop'],
    repoUrl: `${GITHUB}/SmartOneDL`,
    featured: false,
    cover: '/assets/projects/smartonedl.webp',
  },
  {
    id: 'smartonenote',
    name: 'SmartOneNote',
    tagline: 'Desktop utility',
    description: 'A standalone text editor',
    stack: ['Python', 'Desktop'],
    repoUrl: `${GITHUB}/SmartOneNote`,
    featured: false,
    cover: '/assets/projects/smartonenote.webp',
  },
]

/** Stand-in shown while a project's own cover has not been exported yet. */
export const COVER_FALLBACK = '/assets/territories/projectia-sm.webp'
