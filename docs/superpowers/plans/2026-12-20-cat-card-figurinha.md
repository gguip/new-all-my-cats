# CatCard Figurinha Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show each cat photo in the gallery card as an album sticker (white outline, tilt, striped paper) with the cat's name on a tape label covering the sticker's base.

**Architecture:** `CatCard.vue` wraps `AppPhoto` and the `<h4>` in a new `.cat-card__sticker` container; the `<h4>` becomes the tape label and the "anos de casa" label moves to its own `<p>`. All visuals are CSS in `src/css/app.scss`, driven by a `photo--sticker` class passed through `AppPhoto`'s existing `cls` prop (no `AppPhoto` change).

**Tech Stack:** Vue 3 `<script setup>` + TypeScript, Quasar 2, SCSS, Vitest + Vue Test Utils.

**Spec:** `docs/superpowers/specs/2026-12-19-cat-card-figurinha-design.md`

## Global Constraints

- Outline technique: stacked CSS `drop-shadow` on the `<img>` (approach A). No SVG filters, no new dependencies, no image file changes.
- Scope: gallery `CatCard` only. `TimelineCard`, `TreeDetailPanel`, `WelcomeSection`, `SupportSection` unchanged; `AppPhoto.vue` unchanged.
- `<h4>` keeps the cat name (accessible heading); existing test `get('h4').text()` → `'Mingau'` must still pass.
- Memorial grayscale applies to the `<img>` only; remove the photo's `opacity:.75`; keep `.cat-card--memorial{opacity:.85}`.
- Placeholder (no photo / 404) behaviour unchanged and must stay visible (not hidden by the tape).
- Shell note: the zsh `npm` wrapper is broken in this environment. Prefix commands with `PATH="$HOME/.nvm/versions/node/v24.18.0/bin:$PATH"`.

## Review Focus

1. Cat whose photo 404s: placeholder tag stays centred in the frame and the tape does not cover it (test in Task 1).
2. Memorial cat: ★ sits inside the tape and the frame carries both `photo--sticker` and `photo--memorial` (test in Task 1); the striped paper is not grey (visual check in Task 2).
3. Long names (Valentina, Narizinho) on a 1-column mobile card: tape stays on one line and inside the card (visual check in Task 2).
4. Cats with the face low in the frame: the tape must not cover a face (visual check of all 23 in Task 2).
5. `prefers-reduced-motion: reduce`: no hover transition on the sticker (CSS check in Task 2).

---

### Task 0: Branch and spec commit

- [ ] **Step 1:** `git switch -c feat/cat-card-figurinha`
- [ ] **Step 2:** Commit the spec and this plan:

```bash
git add docs/superpowers/specs/2026-12-19-cat-card-figurinha-design.md docs/superpowers/plans/2026-12-20-cat-card-figurinha.md
git commit -m "docs: spec and plan for cat card sticker photo"
```

### Task 1: CatCard markup for sticker + tape

**Files:**

- Modify: `src/components/CatCard.vue` (template only)
- Test: `test/unit/CatCard.test.ts`

**Interfaces:**

- Produces (DOM contract for Task 2):
  - `.cat-card > .cat-card__sticker` contains `AppPhoto` (`.photo.photo--sticker`, plus `photo--memorial` when `cat.memorial`) followed by `h4.cat-card__tape`.
  - `h4.cat-card__tape` holds the name and, when memorial, `span.cat-card__star` (same `title` as today).
  - `p.cat-card__age` is a sibling placed after `.cat-card__sticker` and before `.cat-stats`, rendered only when `ageLabel` is non-null.
- `AppPhoto` `cls` receives a space-separated string, e.g. `'photo--sticker photo--memorial'`.

- [ ] **Step 1: Write the failing tests** (add to `describe('CatCard')`; add a `bisteca` fixture `{ name: 'Bisteca', memorial: true, fome: 80, brincalhao: 45, dorminhoco: 60, ranzinza: 80, briguento: 55 }`):

```ts
it('wraps photo and name tape in the sticker container', () => {
  const w = mountCard();
  const sticker = w.get('.cat-card__sticker');
  expect(sticker.find('.photo.photo--sticker').exists()).toBe(true);
  expect(sticker.get('h4.cat-card__tape').text()).toBe('Mingau');
});

it('renders anos-de-casa outside the h4, after the sticker', () => {
  const w = mountNina();
  expect(w.get('h4').find('.cat-card__age').exists()).toBe(false);
  expect(w.get('.cat-card__sticker + p.cat-card__age').exists()).toBe(true);
});

it('memorial cat: star inside the tape, frame has sticker and memorial classes', () => {
  const w = mount(CatCard, { props: { cat: bisteca, attrs: ATTRS }, global: { plugins: [i18n] } });
  expect(w.get('h4.cat-card__tape .cat-card__star').text()).toBe('★');
  expect(w.get('.photo').classes()).toEqual(
    expect.arrayContaining(['photo--sticker', 'photo--memorial']),
  );
});

it('keeps the placeholder inside the sticker frame when the photo fails', async () => {
  const w = mountCard();
  await w.get('.photo img').trigger('error');
  expect(w.get('.photo--sticker .photo__tag').text()).toBe('foto de Mingau');
});
```

- [ ] **Step 2:** Run `npx vitest run test/unit/CatCard.test.ts` — expect the 4 new tests to FAIL (missing `.cat-card__sticker` / `.photo--sticker`), existing tests pass.
- [ ] **Step 3:** Update the `CatCard.vue` template to match the Interfaces block. Script unchanged.
- [ ] **Step 4:** Run `npx vitest run test/unit/CatCard.test.ts` — expect all PASS (including the original 6).
- [ ] **Step 5:** Commit: `git add src/components/CatCard.vue test/unit/CatCard.test.ts && git commit -m "feat(cat-card): sticker wrapper with name tape and separate age line"`

### Task 2: Sticker, tape and memorial styles

**Files:**

- Modify: `src/css/app.scss` — the TEAM / CATS GALLERY and memorial blocks (currently lines ~181–192: `.cat-card .photo`, `.cat-card .photo img`, `.cat-card h4` rules incl. `h4::before`, `.cat-card__age`, `.photo--memorial`).

**Interfaces:**

- Consumes: DOM contract from Task 1.

Values pinned by the spec (fine-tune only if the visual check demands it):

| Element                     | Rule                                                                                                                                                                                                                                                                                                                                                                |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.cat-card__sticker`        | `position:relative`; bottom margin leaves room for the half of the tape hanging below the frame (~24px)                                                                                                                                                                                                                                                             |
| `.cat-card .photo--sticker` | keep `aspect-ratio:1/1`, `border-radius:16px`, existing striped `.photo` background (do **not** override with flat `var(--tan)`); `overflow:visible`; `padding-top:6%`; no `box-shadow` change needed                                                                                                                                                               |
| `.photo--sticker img`       | `width:88%`, `height:auto`, `align-self:flex-end` (placeholder tag stays centred), `filter: drop-shadow(2.5px 0 0 #fff) drop-shadow(-2.5px 0 0 #fff) drop-shadow(0 2.5px 0 #fff) drop-shadow(0 -2.5px 0 #fff) drop-shadow(0 6px 6px rgba(60,50,20,.3))`, `transform:rotate(var(--sticker-tilt))`, transform transition ~.3s                                         |
| tilt per card               | `.cat-card:nth-child(3n+1){--sticker-tilt:-3deg}`, `3n+2 → 2deg`, `3n → -1.5deg`                                                                                                                                                                                                                                                                                    |
| hover                       | `.cat-card:hover .photo--sticker img{transform:translateY(-4px) rotate(0deg)}`                                                                                                                                                                                                                                                                                      |
| reduced motion              | inside `@media (prefers-reduced-motion:reduce)`: no transition on the sticker img                                                                                                                                                                                                                                                                                   |
| `.cat-card__tape`           | `position:absolute; left:50%; bottom:0; transform:translate(-50%,50%) rotate(calc(var(--sticker-tilt) * -0.6))`; `min-width:70%`, `max-width:92%`, `white-space:nowrap`, centred content, `margin:0`; semi-transparent cream background (e.g. `rgba(255,250,235,.9)`), soft shadow; keeps existing alternating olive/orange `h4` colours; drop the `h4::before` dot |
| `.cat-card__age`            | block line under the sticker, before the stats: same font size/colour/opacity as today, `margin` ~`0 0 12px`, centred                                                                                                                                                                                                                                               |
| memorial                    | `.photo--memorial` loses `filter:grayscale(1)` and `opacity:.75`; add `.photo--memorial img{filter: grayscale(1) <same drop-shadow chain>}` (grayscale first so the outline stays white)                                                                                                                                                                            |

- [ ] **Step 1:** Implement the styles above.
- [ ] **Step 2:** Run `npx vitest run`, `npm run lint`, `npm run build` — expect all green.
- [ ] **Step 3: Visual check.** Start `npx quasar dev`, open `http://localhost:9000/#/`, force reveals (`document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in'))`), screenshot `#team` at 1280px and 390px widths. Confirm for all 23 cats:
  - sticker not clipped by the frame; outline visible all round;
  - tape covers the bottom cut of Preta, Theo, Amarela, Narizinho, Branca, Nevasca, Romeo, Pingo;
  - tape covers no face (Review Focus 4);
  - Valentina / Narizinho tape on one line at 390px (Review Focus 3);
  - memorial cats (Bisteca, Narizinho, Fumaça, Lily, Lebron, Manu): grey cat, striped paper not grey, ★ in tape;
  - rename `/cats/nina.webp` request via devtools block or temporarily point one `src` at a missing file to confirm the placeholder is centred and readable (Review Focus 1) — revert any temporary change.
    Stop the dev server afterwards; delete any screenshot files written inside the repo.
- [ ] **Step 4:** Commit: `git add src/css/app.scss && git commit -m "feat(cat-card): album sticker photo with tape label"`
