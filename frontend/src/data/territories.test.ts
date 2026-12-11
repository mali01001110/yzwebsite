import { describe, expect, it } from 'vitest'
import { ASSET_SIZES } from './assetManifest'
import { LONGITUDES, TERRITORIES } from './territories'

describe('TERRITORIES', () => {
  it('has the seven territories of the brief, in planet order', () => {
    expect(TERRITORIES.map((territory) => territory.name)).toEqual([
      'ORIGIN',
      'NEXUS',
      'CYBERIA',
      'PROJECTIA',
      'NEXORA',
      'ARCHIVIA',
      'CONTACTUS',
    ])
  })

  it('has unique ids and sequential codes', () => {
    expect(new Set(TERRITORIES.map((territory) => territory.id)).size).toBe(7)
    expect(TERRITORIES.map((territory) => territory.code)).toEqual(['01', '02', '03', '04', '05', '06', '07'])
  })

  it('places territories eastward around the globe without wrapping', () => {
    // The scroll keyframes interpolate linearly between longitudes, so they
    // must increase and stay within one turn — otherwise the planet would
    // spin the long way round between two neighbours.
    for (let index = 1; index < LONGITUDES.length; index += 1) {
      expect(LONGITUDES[index]).toBeGreaterThan(LONGITUDES[index - 1] ?? -Infinity)
    }
    expect(Math.max(...LONGITUDES) - Math.min(...LONGITUDES)).toBeLessThan(360)
  })

  it('keeps latitudes on the visible face of the planet', () => {
    for (const territory of TERRITORIES) expect(Math.abs(territory.latitude)).toBeLessThanOrEqual(60)
  })

  it('points every landmark at a generated, optimised asset', () => {
    for (const territory of TERRITORIES) {
      expect(ASSET_SIZES).toHaveProperty([territory.landmark])
      expect(ASSET_SIZES).toHaveProperty([territory.landmarkSmall])
    }
  })
})
