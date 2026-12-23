export interface StarFieldOptions {
  seed: number
  width: number
  height: number
  minAlpha: number
  maxAlpha: number
}

/** mulberry32: tiny seeded PRNG returning values in [0, 1). */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), a | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** A `box-shadow` list that paints `count` stars, identical on every load for a given seed. */
export function starField(count: number, opts: StarFieldOptions): string {
  const { seed, width, height, minAlpha, maxAlpha } = opts
  const rand = mulberry32(seed)
  return Array.from({ length: count }, () => {
    const x = Math.round(rand() * width)
    const y = Math.round(rand() * height)
    const a = (minAlpha + rand() * (maxAlpha - minAlpha)).toFixed(2)
    return `${x}px ${y}px rgba(255,248,225,${a})`
  }).join(',')
}
