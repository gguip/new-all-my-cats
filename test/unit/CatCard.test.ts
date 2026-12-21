import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import messages from 'src/i18n'
import CatCard from 'src/components/CatCard.vue'
import { ATTRS } from 'src/data/cats'

const i18n = createI18n({ legacy: false, locale: 'pt-BR', fallbackLocale: 'en', messages })
const cat = { name: 'Mingau', fome: 85, brincalhao: 40, dorminhoco: 92, ranzinza: 30, briguento: 15 }
const nina = { name: 'Nina', fome: 70, brincalhao: 50, dorminhoco: 80, ranzinza: 40, briguento: 20 }
const bisteca = { name: 'Bisteca', memorial: true, fome: 80, brincalhao: 45, dorminhoco: 60, ranzinza: 80, briguento: 55 }

function mountCard() {
  return mount(CatCard, { props: { cat, attrs: ATTRS }, global: { plugins: [i18n] } })
}

function mountNina() {
  return mount(CatCard, { props: { cat: nina, attrs: ATTRS }, global: { plugins: [i18n] } })
}

describe('CatCard', () => {
  it('shows the cat name', () => {
    expect(mountCard().get('h4').text()).toBe('Mingau')
  })

  it('renders one bar per attribute (5)', () => {
    expect(mountCard().findAll('.stat')).toHaveLength(5)
  })

  it('renders the cat photo with a name-based src and i18n alt', () => {
    const img = mountCard().get('.photo img')
    expect(img.attributes('src')).toBe('/cats/mingau.webp')
    expect(img.attributes('alt')).toBe('foto de Mingau')
  })

  it('bars become live when the card intersects', async () => {
    const w = mountCard()
    expect(w.get('.stat__fill').attributes('style')).toContain('width: 0%')
    ;(globalThis as unknown as { __IO__: { instances: { trigger: (v?: boolean) => void }[] } }).__IO__.instances.at(-1)!.trigger(true)
    await w.vm.$nextTick()
    expect(w.get('.stat__fill').attributes('style')).toContain('width: 85%')
  })

  it('shows anos-de-casa for a cat in FAMILY', () => {
    const expected = new Date().getFullYear() - 2012
    expect(mountNina().get('.cat-card__age').text()).toBe(`${expected} anos de casa`)
  })

  it('omits the age label for a cat not in FAMILY', () => {
    expect(mountCard().find('.cat-card__age').exists()).toBe(false)
  })

  it('wraps photo and name tape in the sticker container', () => {
    const w = mountCard()
    const sticker = w.get('.cat-card__sticker')
    expect(sticker.find('.photo.photo--sticker').exists()).toBe(true)
    expect(sticker.get('h4.cat-card__tape').text()).toBe('Mingau')
  })

  it('renders anos-de-casa outside the h4, after the sticker', () => {
    const w = mountNina()
    expect(w.get('h4').find('.cat-card__age').exists()).toBe(false)
    expect(w.get('.cat-card__sticker + p.cat-card__age').exists()).toBe(true)
  })

  it('memorial cat: star inside the tape, frame has sticker and memorial classes', () => {
    const w = mount(CatCard, { props: { cat: bisteca, attrs: ATTRS }, global: { plugins: [i18n] } })
    expect(w.get('h4.cat-card__tape .cat-card__star').text()).toBe('★')
    expect(w.get('.cat-card__star').attributes('title')).toBe(i18n.global.t('cat.memorial'))
    expect(w.get('h4.cat-card__tape').text()).toContain('Bisteca')
    expect(w.get('.photo').classes()).toEqual(
      expect.arrayContaining(['photo--sticker', 'photo--memorial']),
    )
  })

  it('keeps the placeholder inside the sticker frame when the photo fails', async () => {
    const w = mountCard()
    await w.get('.photo img').trigger('error')
    expect(w.get('.photo--sticker .photo__tag').text()).toBe('foto de Mingau')
  })
})
