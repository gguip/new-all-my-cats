import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { createI18n } from 'vue-i18n'
import messages from 'src/i18n'
import MemorialSection from 'src/components/MemorialSection.vue'
import { CATS, type Cat } from 'src/data/cats'
import { FAMILY, type FamilyCat } from 'src/data/family'

function mountSection(props: { cats?: Cat[]; family?: FamilyCat[] } = {}, locale = 'pt-BR') {
  const i18n = createI18n({ legacy: false, locale, fallbackLocale: 'en', messages })
  const wrapper = mount(MemorialSection, { props, global: { plugins: [i18n] } })
  return { wrapper, i18n }
}

const mingau = { name: 'Mingau', memorial: true, fome: 1, brincalhao: 1, dorminhoco: 1, ranzinza: 1, briguento: 1 }

describe('MemorialSection', () => {
  it('shows exactly the memorial cats, in CATS order', () => {
    const { wrapper } = mountSection()
    expect(wrapper.findAll('.memorial__name').map((n) => n.text())).toEqual(
      CATS.filter((c) => c.memorial).map((c) => c.name),
    )
  })

  it('shows the arrival year from FAMILY', () => {
    expect(mountSection().wrapper.findAll('.memorial__since').map((n) => n.text())).toEqual(
      CATS.filter((c) => c.memorial).map((c) => 'desde ' + FAMILY.find((f) => f.name === c.name)!.arrival),
    )
    expect(mountSection({}, 'en').wrapper.get('.memorial__since').text()).toBe('since 2018')
  })

  it('translates title and subtitle', async () => {
    const { wrapper, i18n } = mountSection()
    expect(wrapper.get('h2').text()).toBe('Lá no céu dos gatos')
    expect(wrapper.get('.memorial__sub').text()).toBe(
      'Eles não estão mais aqui, mas cada canto da casa ainda tem um pouquinho deles.',
    )
    i18n.global.locale.value = 'es'
    await nextTick()
    expect(wrapper.get('h2').text()).toBe('Allá en el cielo de los gatos')
  })

  it('has no attribute bars', () => {
    expect(mountSection().wrapper.findAll('.stat')).toHaveLength(0)
  })

  it('omits the since line when the cat has no family entry', () => {
    const { wrapper } = mountSection({ cats: [mingau], family: [] })
    expect(wrapper.findAll('.memorial__name').map((n) => n.text())).toEqual(['Mingau'])
    expect(wrapper.findAll('.memorial__since')).toHaveLength(0)
    expect(wrapper.text()).not.toContain('undefined')
  })

  it('hides a photo that fails to load', async () => {
    const { wrapper } = mountSection()
    await wrapper.get('img').trigger('error')
    await nextTick()
    const first = wrapper.get('.memorial__cat')
    expect(first.find('img').exists()).toBe(false)
    expect(first.get('.memorial__name').text()).toBe('Bisteca')
  })

  it('renders nothing with no memorial cats', () => {
    expect(mountSection({ cats: [] }).wrapper.find('section').exists()).toBe(false)
  })
})
