# In Memoriam Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Move the 6 memorial cats out of the gallery into a new "Lá no céu dos gatos" night-sky section placed right after it.

**Architecture:** `CatGallery` filters out `memorial` cats. A new `MemorialSection.vue` takes the memorial cats (and the family data, for arrival years) as props with defaults from `src/data`, and renders the sky with scoped CSS. A small seeded star-field helper in `src/lib/starField.ts` builds the `box-shadow` strings so star positions are stable across loads.

**Tech Stack:** Vue 3 `<script setup lang="ts">`, vue-i18n, scoped SCSS, Vitest + Vue Test Utils.

**Spec:** `docs/superpowers/specs/2026-12-23-in-memoriam-section-design.md`
**Approved mockup:** `.superpowers/brainstorm/45492-1798006246/content/memorial-sky-v2.html` (gitignored, local only; open it in a browser — it references photos in the same folder via `/files/<slug>.webp`, so read its CSS for exact values rather than relying on the images)

## Global Constraints

- No new dependencies.
- No personality bars in the memorial section.
- Copy is exact (spec table): pt-BR `Lá no céu dos gatos` / `Eles não estão mais aqui, mas cada canto da casa ainda tem um pouquinho deles.` / `desde {year}`; en `Up in cat heaven` / `They're not here anymore, but every corner of the house still holds a little bit of them.` / `since {year}`; es `Allá en el cielo de los gatos` / `Ya no están aquí, pero cada rincón de la casa todavía guarda un poquito de ellos.` / `desde {year}`.
- Under `prefers-reduced-motion: reduce`, no animation runs.
- Photos use `photoUrl(cat)`, `loading="lazy"`, `decoding="async"`, and `alt` from `cat.photoTag`.
- Run node via `export PATH="$HOME/.nvm/versions/node/v24.18.0/bin:$PATH"` (the shell's nvm lazy-loader is broken in this environment).

## Review Focus

- A memorial cat with no matching `FAMILY` entry: shows name and photo, no "desde" line (never "desde undefined"). Test in Task 2.
- A photo that fails to load: the broken image disappears, the name stays. Test in Task 2.
- Zero memorial cats: the section does not render at all. Test in Task 2.
- Switching locale: title, subtitle and "since" line follow the active locale. Test in Task 2.
- A long name (`Narizinho`) in the 116px column: must not overflow or wrap awkwardly. Visual check in Task 2, Step 6.

---

### Task 1: Gallery shows only living cats

**Files:**

- Modify: `src/components/CatGallery.vue`
- Test: `test/unit/CatGallery.test.ts` (create)

**Interfaces:**

- Consumes: `CATS`, `ATTRS` from `src/data/cats`.
- Produces: nothing new.

- [ ] **Step 1: Write the failing test** `test/unit/CatGallery.test.ts`, mounting with the same i18n setup as `test/unit/CatCard.test.ts`:

```ts
it('renders only living cats', () => {
  const w = mount(CatGallery, { global: { plugins: [i18n] } });
  const names = w.findAll('.cat-card__tape').map((t) => t.text().replace('★', '').trim());
  expect(names).toEqual(CATS.filter((c) => !c.memorial).map((c) => c.name));
  expect(w.findAll('.cat-card--memorial')).toHaveLength(0);
});
```

- [ ] **Step 2: Run** `npx vitest run test/unit/CatGallery.test.ts` — expect FAIL (23 names vs 17).
- [ ] **Step 3: Implement** in `CatGallery.vue`: a module-level `const LIVING = CATS.filter((c) => !c.memorial)` and iterate it instead of `CATS`.
- [ ] **Step 4: Run** the test — PASS. Run `npm test` — all pass.
- [ ] **Step 5: Commit**

```bash
git add src/components/CatGallery.vue test/unit/CatGallery.test.ts
git commit -m "feat(gallery): show only living cats"
```

---

### Task 2: Memorial section ("Lá no céu dos gatos")

**Files:**

- Create: `src/lib/starField.ts`, `src/components/MemorialSection.vue`
- Modify: `src/i18n/pt-BR.ts`, `src/i18n/en.ts`, `src/i18n/es.ts` (new top-level `memorial` block, after `team`), `src/pages/IndexPage.vue` (insert `<MemorialSection />` between `<CatGallery />` and `<SupportSection />`)
- Test: `test/unit/starField.test.ts`, `test/unit/MemorialSection.test.ts`, `test/unit/i18n.test.ts` (extend)

**Interfaces:**

- Consumes: `CATS`, `type Cat` from `src/data/cats`; `FAMILY`, `type FamilyCat` from `src/data/family`; `photoUrl` from `src/utils/photoUrl`.
- Produces:
  - `starField(count: number, opts: { seed: number; width: number; height: number; minAlpha: number; maxAlpha: number }): string` — comma-separated `box-shadow` list, each entry `"<x>px <y>px rgba(255,248,225,<a>)"`, with `0 ≤ x ≤ width`, `0 ≤ y ≤ height`, `minAlpha ≤ a ≤ maxAlpha`; deterministic for a given seed.
  - `MemorialSection` props: `cats?: Cat[]` (default `CATS.filter((c) => c.memorial)`), `family?: FamilyCat[]` (default `FAMILY`).
  - Root element `<section id="memorial" class="memorial">`; per cat an element `.memorial__cat` containing `img`, `.memorial__name`, and (when a year exists) `.memorial__since`.

- [ ] **Step 1: Write failing tests**

`test/unit/starField.test.ts`:

```ts
it('returns count entries inside the box and alpha range', () => {
  const s = starField(50, { seed: 7, width: 1600, height: 900, minAlpha: 0.25, maxAlpha: 0.6 });
  const parts = s.split('),').map((p) => p.trim());
  expect(parts).toHaveLength(50);
  for (const p of parts) {
    const [, x, y, a] = p.match(/^(\d+)px (\d+)px rgba\(255,248,225,([\d.]+)\)?$/)!;
    expect(+x).toBeLessThanOrEqual(1600);
    expect(+y).toBeLessThanOrEqual(900);
    expect(+a).toBeGreaterThanOrEqual(0.25);
    expect(+a).toBeLessThanOrEqual(0.6);
  }
});
it('is deterministic per seed', () => {
  const o = { width: 100, height: 100, minAlpha: 0.5, maxAlpha: 1 };
  expect(starField(10, { seed: 1, ...o })).toBe(starField(10, { seed: 1, ...o }));
  expect(starField(10, { seed: 1, ...o })).not.toBe(starField(10, { seed: 2, ...o }));
});
```

`test/unit/MemorialSection.test.ts` (i18n setup as in `CatCard.test.ts`):

- `shows exactly the memorial cats, in CATS order` — mount with no props; `.memorial__name` texts equal `CATS.filter((c) => c.memorial).map((c) => c.name)` (today: Bisteca, Narizinho, Fumaça, Lily, Lebron, Manu).
- `shows the arrival year from FAMILY` — pt-BR: the `.memorial__since` of the first cat is `desde 2018`; en: `since 2018`.
- `translates title and subtitle` — pt-BR `h2` is `Lá no céu dos gatos` and the subtitle is the exact pt-BR `sub`; switch to `es` and `h2` is `Allá en el cielo de los gatos`.
- `has no attribute bars` — `findAll('.stat')` has length 0.
- `omits the since line when the cat has no family entry` — props `cats: [{ name: 'Mingau', memorial: true, fome: 1, brincalhao: 1, dorminhoco: 1, ranzinza: 1, briguento: 1 }]`, `family: []`; one `.memorial__name` = `Mingau`, zero `.memorial__since`, and the text does not contain `undefined`.
- `hides a photo that fails to load` — mount default; trigger `error` on the first `img`; that cat has no `img` and still shows its name.
- `renders nothing with no memorial cats` — props `cats: []`; `w.find('section').exists()` is false.

`test/unit/i18n.test.ts`, new case: for each of `pt-BR`, `en`, `es`, `t('memorial.since', { year: 2019 })` equals `desde 2019` / `since 2019` / `desde 2019`.

- [ ] **Step 2: Run** `npx vitest run test/unit/starField.test.ts test/unit/MemorialSection.test.ts test/unit/i18n.test.ts` — expect FAIL (modules/keys missing).

- [ ] **Step 3: Implement `starField`** in `src/lib/starField.ts`. Use a small seeded PRNG (mulberry32); round x/y to integers and alpha to 2 decimals.

- [ ] **Step 4: Add the `memorial` i18n block** (`title`, `sub`, `since`) to all three locale files with the exact copy from Global Constraints. `en.ts` defines the schema type, so add it there too.

- [ ] **Step 5: Implement `MemorialSection.vue`** and wire it into `IndexPage.vue`. Match the approved mockup (spec "Visual"); key values to carry over:
  - Panel: `max-width:1240px; margin:0 auto; border-radius:var(--r-hero); padding:56px 24px 150px`, background `radial-gradient(ellipse 120% 60% at 50% 115%, rgba(242,170,100,.28) 0%, transparent 60%), linear-gradient(180deg,#171b10 0%,#232a17 35%,#323b22 75%,#46502d 100%)`. Wrap in the site's usual `.section` / `.wrap` rhythm like `CatGallery`.
  - Stars: three absolutely positioned 1/2/3 px dots with `box-shadow` from `starField` — counts 140/45/14, alpha ranges .25–.6 / .5–.9 / .8–1, area 1600×900, fixed seeds; 2px twinkles 4s, 3px twinkles 2.6s with a glow.
  - Milky Way haze, crescent moon (`box-shadow:-16px 9px 0 0 #fbecc4` trick, top-right), shooting star every 7s, 3 drifting clouds, rooftop SVG with lit windows and a cat on a roof — copy shapes from the mockup, but use `preserveAspectRatio="xMidYMax slice"`.
  - Cat item: width 116px; odd items `margin-top:18px`; image filter `sepia(.35) saturate(.7)` + glow + 2px white outline; name in `var(--font-hand)` 26px white, centered, no wrap; since line 11.5px at 60% opacity; ✦ twinkle; bob 6s with per-item delay `index * 0.7s`.
  - Image error: track failed names in a `ref<Set<string>>`; drop the `img` for those.
  - Year lookup: `family.find((f) => f.name === cat.name)?.arrival`; render `.memorial__since` only when truthy.
  - `@media (max-width:640px)`: padding `48px 16px 120px`, radius 34px, no odd offset. `@media (prefers-reduced-motion: reduce)`: `animation:none` on every animated element (big stars stay visible).

- [ ] **Step 6: Run** `npm test`, `npm run lint`, `npx vue-tsc --noEmit`, `npm run build` — all pass. Then run `npx quasar dev`, open `/`, scroll past the gallery, and check at 1366px and 390px: matches the mockup, `Narizinho` fits on one line, 17 cards in the gallery.

- [ ] **Step 7: Commit**

```bash
git add src/lib/starField.ts src/components/MemorialSection.vue src/pages/IndexPage.vue src/i18n/*.ts test/unit/starField.test.ts test/unit/MemorialSection.test.ts test/unit/i18n.test.ts
git commit -m "feat(memorial): add night-sky in memoriam section"
```
