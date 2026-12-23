import { describe, it, expect } from 'vitest'
import { legacyHashPath } from 'src/utils/legacyHashPath'

describe('legacyHashPath', () => {
  it('turns an old hash route into a path', () => {
    expect(legacyHashPath('#/familia')).toBe('/familia')
    expect(legacyHashPath('#/')).toBe('/')
  })

  it('keeps query strings from old links', () => {
    expect(legacyHashPath('#/familia?x=1')).toBe('/familia?x=1')
  })

  it('ignores in-page anchors and empty hashes', () => {
    expect(legacyHashPath('#team')).toBeNull()
    expect(legacyHashPath('')).toBeNull()
  })
})
