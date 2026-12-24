import { describe, it, expect } from 'vitest'
import { CATS, LIVING_CATS } from 'src/data/cats'
import { FAMILY } from 'src/data/family'
import { PHOTO_BOUNDS } from 'src/data/photoBounds'
import { slugify } from 'src/utils/slugify'

describe('cats data', () => {
  it('has unique names', () => {
    const names = CATS.map((c) => c.name)
    expect(new Set(names).size).toBe(names.length)
  })

  it('links every momName to an existing cat that arrived first', () => {
    for (const kitten of CATS.filter((c) => c.momName)) {
      const mom = CATS.find((c) => c.name === kitten.momName)
      expect(mom, `${kitten.name} -> ${kitten.momName}`).toBeDefined()
      expect(Number(mom!.arrival)).toBeLessThanOrEqual(Number(kitten.arrival))
    }
  })

  it('uses a four-digit year for arrival and birth', () => {
    for (const c of CATS) {
      expect(c.arrival, c.name).toMatch(/^\d{4}$/)
      if (c.birth) expect(c.birth, c.name).toMatch(/^\d{4}$/)
    }
  })

  it('keeps only cats that have not passed away in LIVING_CATS', () => {
    expect(LIVING_CATS.every((c) => !c.memorial)).toBe(true)
    expect(LIVING_CATS.length + CATS.filter((c) => c.memorial).length).toBe(CATS.length)
  })

  it('feeds the timeline from the same records', () => {
    expect(FAMILY).toBe(CATS)
  })
})

describe('photo bounds', () => {
  it('has bounds for every cat photo, inside the frame', () => {
    for (const c of CATS) {
      const b = PHOTO_BOUNDS[slugify(c.name)]
      expect(b, c.name).toBeDefined()
      expect(b!.left, c.name).toBeGreaterThanOrEqual(0)
      expect(b!.right, c.name).toBeLessThanOrEqual(1)
      expect(b!.left, c.name).toBeLessThan(b!.right)
    }
  })
})
