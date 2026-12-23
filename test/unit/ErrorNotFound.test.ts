import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { createI18n } from 'vue-i18n';
import { createRouter, createMemoryHistory } from 'vue-router';
import messages from 'src/i18n';
import ErrorNotFound from 'src/pages/ErrorNotFound.vue';
import { CATS } from 'src/data/cats';

const i18n = createI18n({ legacy: false, locale: 'pt-BR', fallbackLocale: 'en', messages });
const router = createRouter({
  history: createMemoryHistory(),
  routes: [{ path: '/:p(.*)*', component: ErrorNotFound }],
});

function mountPage(locale: 'pt-BR' | 'en' | 'es' = 'pt-BR') {
  i18n.global.locale.value = locale;
  return mount(ErrorNotFound, { global: { plugins: [i18n, router] } });
}

const living = CATS.filter((c) => !c.memorial).map((c) => c.name);
const memorial = CATS.filter((c) => c.memorial).map((c) => c.name);

describe('ErrorNotFound', () => {
  it('shows the translated title', () => {
    expect(mountPage('pt-BR').get('h1').text()).toBe('Página não encontrada');
    expect(mountPage('en').get('h1').text()).toBe('Page not found');
    expect(mountPage('es').get('h1').text()).toBe('Página no encontrada');
  });

  it('blames a living cat by name, never a memorial one', () => {
    for (let i = 0; i < 20; i++) {
      const w = mountPage();
      const name = w.get('.nf__tape').text();
      expect(living).toContain(name);
      expect(memorial).not.toContain(name);
      expect(w.get('.nf__line').text()).toContain(name);
    }
  });

  it('links back home', () => {
    const home = mountPage().get('a.btn');
    expect(home.attributes('href')).toBe('/');
    expect(home.text()).toBe('Voltar pra casa');
  });

  it('blames another cat on reroll', async () => {
    const w = mountPage();
    const before = w.get('.nf__tape').text();
    await w.get('button.btn').trigger('click');
    expect(w.get('.nf__tape').text()).not.toBe(before);
  });

  it('reveals the sticker only after the photo loads', async () => {
    const w = mountPage();
    expect(w.get('.nf__sticker').classes()).not.toContain('is-ready');
    await w.get('.nf__sticker img').trigger('load');
    expect(w.get('.nf__sticker').classes()).toContain('is-ready');
  });
});
