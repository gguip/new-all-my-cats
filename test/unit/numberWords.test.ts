import { describe, it, expect } from 'vitest'
import { numberWord, capitalize } from 'src/lib/numberWords'

describe('numberWord', () => {
  it('spells the current count and the count minus one', () => {
    expect(numberWord(17, 'pt-BR')).toBe('dezessete')
    expect(numberWord(16, 'pt-BR')).toBe('dezesseis')
    expect(numberWord(17, 'en')).toBe('seventeen')
    expect(numberWord(16, 'en')).toBe('sixteen')
    expect(numberWord(17, 'es')).toBe('diecisiete')
    expect(numberWord(16, 'es')).toBe('dieciséis')
  })

  it('joins tens and units the way each language does', () => {
    expect(numberWord(23, 'pt-BR')).toBe('vinte e três')
    expect(numberWord(40, 'pt-BR')).toBe('quarenta')
    expect(numberWord(42, 'en')).toBe('forty-two')
    expect(numberWord(90, 'en')).toBe('ninety')
    expect(numberWord(22, 'es')).toBe('veintidós')
    expect(numberWord(35, 'es')).toBe('treinta y cinco')
  })

  it('shortens Spanish numbers ending in one before a noun', () => {
    expect(numberWord(21, 'es')).toBe('veintiuno')
    expect(numberWord(21, 'es', { beforeNoun: true })).toBe('veintiún')
    expect(numberWord(31, 'es', { beforeNoun: true })).toBe('treinta y un')
    expect(numberWord(1, 'es', { beforeNoun: true })).toBe('un')
    expect(numberWord(11, 'es', { beforeNoun: true })).toBe('once')
    expect(numberWord(21, 'pt-BR', { beforeNoun: true })).toBe('vinte e um')
  })

  it('falls back to digits outside 0-99 or for an unknown locale', () => {
    expect(numberWord(100, 'en')).toBe('100')
    expect(numberWord(-1, 'en')).toBe('-1')
    expect(numberWord(2.5, 'en')).toBe('2.5')
    expect(numberWord(17, 'fr')).toBe('17')
  })
})

describe('capitalize', () => {
  it('uppercases the first letter only', () => {
    expect(capitalize('dezessete')).toBe('Dezessete')
    expect(capitalize('')).toBe('')
  })
})
