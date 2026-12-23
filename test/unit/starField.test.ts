import { describe, it, expect } from 'vitest'
import { starField } from 'src/lib/starField'

describe('starField', () => {
  it('returns count entries inside the box and alpha range', () => {
    const s = starField(50, { seed: 7, width: 1600, height: 900, minAlpha: 0.25, maxAlpha: 0.6 })
    const parts = s.split('),').map((p) => p.trim())
    expect(parts).toHaveLength(50)
    for (const p of parts) {
      const [, x, y, a] = p.match(/^(\d+)px (\d+)px rgba\(255,248,225,([\d.]+)\)?$/)!
      expect(Number(x)).toBeLessThanOrEqual(1600)
      expect(Number(y)).toBeLessThanOrEqual(900)
      expect(Number(a)).toBeGreaterThanOrEqual(0.25)
      expect(Number(a)).toBeLessThanOrEqual(0.6)
    }
  })

  it('is deterministic per seed', () => {
    const o = { width: 100, height: 100, minAlpha: 0.5, maxAlpha: 1 }
    expect(starField(10, { seed: 1, ...o })).toBe(starField(10, { seed: 1, ...o }))
    expect(starField(10, { seed: 1, ...o })).not.toBe(starField(10, { seed: 2, ...o }))
  })
})
