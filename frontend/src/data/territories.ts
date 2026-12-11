import type { AssetPath } from './assetManifest'

/**
 * The seven territories of the planet: the site's navigation model, its section
 * list and its map, all in one place. The top nav, the dot rail, the mobile
 * nav, the scroll→rotation mapping and the planet markers all read this array,
 * so none of them can drift out of step with the others.
 *
 * ## The artwork contract
 *
 * `longitude` is where the territory's landmark sits on
 * `public/assets/planet/surface-2048.webp` (2:1 equirectangular, east-positive,
 * 0° at the image's left edge). `latitude` places its marker north/south.
 * The values were read off the processed panorama by eye — every marker sits on
 * its landmark (CYBERIA in the lit metropolis, NEXUS on the volcanic range,
 * ARCHIVIA on the southern highlands…). Nothing enforces this agreement:
 * regenerating the panorama without re-checking these numbers gives a planet
 * whose labels point at the sea. See CLAUDE.md §5 and plan.md §1.
 */
export type TerritoryId =
  | 'origin'
  | 'nexus'
  | 'cyberia'
  | 'projectia'
  | 'nexora'
  | 'archivia'
  | 'contactus'

/** Where the planet sits on screen while this territory is active (desktop). */
export type PlanetPlacement = {
  /** Horizontal offset from the viewport centre, in vw. */
  x: number
  /** Vertical offset from the viewport centre, in vh. */
  y: number
  scale: number
  /** Dimmed behind dense content so text keeps AA contrast. */
  opacity: number
}

export type Territory = {
  id: TerritoryId
  code: string
  name: string
  /** Portfolio section the territory holds — shown under its name. */
  label: string
  blurb: string
  longitude: number
  latitude: number
  landmark: AssetPath
  landmarkSmall: AssetPath
  landmarkAlt: string
  placement: PlanetPlacement
}

export const TERRITORIES: readonly Territory[] = [
  {
    id: 'origin',
    code: '01',
    name: 'ORIGIN',
    label: 'Home',
    blurb: 'The heart of my universe. Discover my journey and professional identity.',
    longitude: 2,
    latitude: 14,
    landmark: '/assets/territories/origin.webp',
    landmarkSmall: '/assets/territories/origin-sm.webp',
    landmarkAlt: 'An illuminated purple coastal city of glowing spires beside a violet ocean',
    placement: { x: 8, y: 3, scale: 0.94, opacity: 1 },
  },
  {
    id: 'nexus',
    code: '02',
    name: 'NEXUS',
    label: 'About',
    blurb: 'Mountain ranges and lit valleys where the record is kept. Background and dossier.',
    longitude: 54.7,
    latitude: -28,
    landmark: '/assets/territories/nexus.webp',
    landmarkSmall: '/assets/territories/nexus-sm.webp',
    landmarkAlt: 'Purple mountain ranges and stone arches above a glowing cyan river valley',
    placement: { x: 26, y: 6, scale: 0.86, opacity: 0.85 },
  },
  {
    id: 'cyberia',
    code: '03',
    name: 'CYBERIA',
    label: 'Skills',
    blurb: 'A lit metropolis of towers and relays. The working technical stack.',
    longitude: 109.4,
    latitude: 8,
    landmark: '/assets/territories/cyberia.webp',
    landmarkSmall: '/assets/territories/cyberia-sm.webp',
    landmarkAlt: 'A futuristic purple metropolis of skyscrapers and communication towers with cyan beacons',
    placement: { x: 28, y: 4, scale: 0.84, opacity: 0.8 },
  },
  {
    id: 'projectia',
    code: '04',
    name: 'PROJECTIA',
    label: 'Projects',
    blurb: 'Districts built and shipped. Deployed work, with the source behind it.',
    longitude: 164.1,
    latitude: -12,
    landmark: '/assets/territories/projectia.webp',
    landmarkSmall: '/assets/territories/projectia-sm.webp',
    landmarkAlt: 'Aerial view of glowing purple city districts with holographic construction cranes',
    placement: { x: 36, y: 10, scale: 0.72, opacity: 0.6 },
  },
  {
    id: 'nexora',
    code: '05',
    name: 'NEXORA',
    label: 'Experience',
    blurb: 'Industrial country of towers and lit facilities. Roles held, in order.',
    longitude: 218.8,
    latitude: 34,
    landmark: '/assets/territories/nexora.webp',
    landmarkSmall: '/assets/territories/nexora-sm.webp',
    landmarkAlt: 'An industrial region of radio dishes, communication towers and illuminated facilities',
    placement: { x: 27, y: 4, scale: 0.86, opacity: 0.85 },
  },
  {
    id: 'archivia',
    code: '06',
    name: 'ARCHIVIA',
    label: 'Certifications',
    blurb: 'Crystalline highlands holding the credentials. Training and qualifications.',
    longitude: 273.5,
    latitude: -40,
    landmark: '/assets/territories/archivia.webp',
    landmarkSmall: '/assets/territories/archivia-sm.webp',
    landmarkAlt: 'Luminous violet crystal formations rising around an ancient archive structure',
    placement: { x: 30, y: 6, scale: 0.8, opacity: 0.75 },
  },
  {
    id: 'contactus',
    code: '07',
    name: 'CONTACTUS',
    label: 'Contact',
    blurb: 'A coastal relay station at the edge of the map. Open channel.',
    longitude: 328.3,
    latitude: 22,
    landmark: '/assets/territories/contactus.webp',
    landmarkSmall: '/assets/territories/contactus-sm.webp',
    landmarkAlt: 'A communication station on a purple coastal cliff beaming cyan signals into the sky',
    placement: { x: 28, y: 4, scale: 0.84, opacity: 0.8 },
  },
]

export const TERRITORY_COUNT = TERRITORIES.length

export const LONGITUDES: readonly number[] = TERRITORIES.map((territory) => territory.longitude)

export function territoryById(id: TerritoryId): Territory {
  const territory = TERRITORIES.find((candidate) => candidate.id === id)
  if (!territory) throw new Error(`Unknown territory "${id}"`)
  return territory
}

/** The DOM id of a territory's section. One function, so nav links and sections agree. */
export function sectionDomId(id: TerritoryId): string {
  return id
}

/** The DOM id of a territory's heading, which receives focus after navigation. */
export function headingDomId(id: TerritoryId): string {
  return `${id}-heading`
}
