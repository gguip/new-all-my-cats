import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import messages from 'src/i18n'
import TimelineCard from 'src/components/family/TimelineCard.vue'
import type { FamilyCat } from 'src/data/family'

const i18n = createI18n({ legacy: false, locale: 'pt-BR', fallbackLocale: 'en', messages })
const cat: FamilyCat = { name: 'Mingau', arrival: '2016', birth: '2014', sex: 'f' }
const memorialCat: FamilyCat = { name: 'Bisteca', arrival: '2018', sex: 'm', memorial: true }

const mountCard = (props = {}) =>
  mount(TimelineCard, { props: { cat, ...props }, global: { plugins: [i18n] } })

describe('TimelineCard', () => {
  it('renders the cat name', () => {
    expect(mountCard().text()).toContain('Mingau')
  })

  it('emits select with the cat name on click', async () => {
    const w = mountCard()
    await w.trigger('click')
    expect(w.emitted('select')).toBeTruthy()
    expect(w.emitted('select')![0]).toEqual(['Mingau'])
  })

  it('reflects the selected state via aria-pressed', () => {
    const w = mountCard({ selected: true })
    expect(w.attributes('aria-pressed')).toBe('true')
  })

  it("renders the cat's standardized photo", () => {
    const img = mountCard().find('.tcard__photo img')
    expect(img.exists()).toBe(true)
    expect(img.attributes('src')).toBe('/cats/mingau.webp')
  })

  it('wraps photo and name tape in the sticker container', () => {
    const s = mountCard().get('.tcard__sticker')
    expect(s.find('.tcard__photo img').exists()).toBe(true)
    expect(s.get('.tcard__tape').text()).toContain('Mingau')
  })

  it('keeps the birth year outside the sticker', () => {
    expect(mountCard().get('.tcard__sticker + .tcard__birth').text()).toBe('2014')
  })

  it('memorial cat: grey-photo class and star with title in the tape', () => {
    const w = mountCard({ cat: memorialCat })
    expect(w.get('.tcard__photo').classes()).toContain('tcard__photo--memorial')
    const star = w.get('.tcard__tape .tcard__star')
    expect(star.text()).toBe('★')
    expect(star.attributes('title')).toBe('Para sempre em nossos corações ★')
  })

  it('non-memorial cat has no star and no memorial class', () => {
    const w = mountCard()
    expect(w.find('.tcard__star').exists()).toBe(false)
    expect(w.get('.tcard__photo').classes()).not.toContain('tcard__photo--memorial')
  })

  it('falls back to the text placeholder inside the sticker when the photo fails', async () => {
    const w = mountCard()
    await w.get('.tcard__photo img').trigger('error')
    expect(w.get('.tcard__sticker .tcard__photo span').text()).toBe('foto de Mingau')
  })

  it('lazy-loads and async-decodes the photo', () => {
    const img = mountCard().get('.tcard__photo img')
    expect(img.attributes('loading')).toBe('lazy')
    expect(img.attributes('decoding')).toBe('async')
  })
})
