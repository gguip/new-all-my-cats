import { describe, it, expect } from 'vitest'
import { createI18n } from 'vue-i18n'
import messages from 'src/i18n'
import { catCount, CAT_COUNT } from 'src/i18n/catCount'
import { LIVING_CATS } from 'src/data/cats'

describe('catCount', () => {
  it('counts the cats that are still at home', () => {
    expect(CAT_COUNT).toBe(LIVING_CATS.length)
  })

  it('gives every form the copy needs', () => {
    expect(catCount('pt-BR', 17)).toEqual({ n: '17', word: 'dezessete', Word: 'Dezessete', others: 'dezesseis' })
    expect(catCount('en', 16)).toEqual({ n: '16', word: 'sixteen', Word: 'Sixteen', others: 'fifteen' })
    expect(catCount('es', 22)).toEqual({ n: '22', word: 'veintidós', Word: 'Veintidós', others: 'veintiuno' })
    expect(catCount('es', 21).word).toBe('veintiún')
  })
})

describe('copy that mentions the cat count', () => {
  const i18n = createI18n({ legacy: false, locale: 'pt-BR', fallbackLocale: 'en', messages })
  const { t, locale } = i18n.global

  it('follows the data in every locale', () => {
    for (const code of ['pt-BR', 'en', 'es'] as const) {
      const c = catCount(code)
      locale.value = code
      expect(t('hero.sub').startsWith(c.Word + ' ')).toBe(true)
      expect(t('footer.tagline').startsWith(c.Word + ' ')).toBe(true)
      expect(t('team.sub')).toContain(c.n)
      expect(t('faq.items.0.q')).toContain(c.n)
      expect(t('faq.items.2.a')).toContain(c.others)
    }
  })

  it('reads the same as the hand-written copy while there are 17 cats', () => {
    if (CAT_COUNT !== 17) return
    locale.value = 'pt-BR'
    expect(t('footer.tagline')).toBe('Dezessete gatos. Uma casa. Zero arrependimentos.')
    locale.value = 'es'
    expect(t('faq.items.2.a')).toContain('los otros dieciséis')
  })
})
