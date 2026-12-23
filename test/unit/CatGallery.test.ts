import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { createI18n } from 'vue-i18n';
import messages from 'src/i18n';
import CatGallery from 'src/components/CatGallery.vue';
import { CATS } from 'src/data/cats';

const i18n = createI18n({ legacy: false, locale: 'pt-BR', fallbackLocale: 'en', messages });

describe('CatGallery', () => {
  it('renders only living cats', () => {
    const w = mount(CatGallery, { global: { plugins: [i18n] } });
    const names = w.findAll('.cat-card__tape').map((t) => t.text().replace('★', '').trim());
    expect(names).toEqual(CATS.filter((c) => !c.memorial).map((c) => c.name));
    expect(w.findAll('.cat-card--memorial')).toHaveLength(0);
  });
});
