import { describe, it, expect, afterEach } from 'vitest'
import { nextTick, ref } from 'vue'
import { bindHtmlLang } from 'src/utils/htmlLang'

afterEach(() => {
  document.documentElement.removeAttribute('lang')
})

describe('bindHtmlLang', () => {
  it('sets <html lang> to the current locale immediately', () => {
    const locale = ref('es')
    bindHtmlLang(locale)
    expect(document.documentElement.lang).toBe('es')
  })

  it('updates <html lang> when the locale changes', async () => {
    const locale = ref('pt-BR')
    bindHtmlLang(locale)
    locale.value = 'en'
    await nextTick()
    expect(document.documentElement.lang).toBe('en')
  })
})
