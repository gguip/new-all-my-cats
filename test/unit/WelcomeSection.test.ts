import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import messages from 'src/i18n'
import WelcomeSection from 'src/components/WelcomeSection.vue'

const i18n = createI18n({ legacy: false, locale: 'pt-BR', fallbackLocale: 'en', messages })

beforeEach(() => {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: query === '(hover: hover)',
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
    onchange: null,
  })) as unknown as typeof window.matchMedia
  HTMLMediaElement.prototype.play = vi.fn().mockResolvedValue(undefined) as never
  HTMLMediaElement.prototype.pause = vi.fn() as never
})

function mountWelcome() {
  return mount(WelcomeSection, { global: { plugins: [i18n] } })
}

describe('WelcomeSection feature cards', () => {
  it('renders one video per feature card, in order', () => {
    const wrapper = mountWelcome()
    expect(wrapper.findAll('.feature')).toHaveLength(3)
    const videos = wrapper.findAll('video')
    expect(videos).toHaveLength(3)
    const names = ['sonecas', 'carinho', 'zoomies']
    videos.forEach((video, i) => {
      const sources = video.findAll('source')
      expect(sources[0]!.attributes('src')).toBe(`/cats/${names[i]}.webm#t=0.001`)
      expect(sources[1]!.attributes('src')).toBe(`/cats/${names[i]}.mp4#t=0.001`)
    })
  })

  it('renders no placeholder tags once every card has a video', () => {
    const wrapper = mountWelcome()
    expect(wrapper.findAll('.photo__tag')).toHaveLength(0)
  })
})
