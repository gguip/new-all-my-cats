# Timeline Figurinha Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Render the family-timeline card photo (`TimelineCard`) as an album sticker with the name on a tape label, matching the gallery `CatCard` at a smaller scale.

**Architecture:** `TimelineCard.vue` wraps the photo and the name in a new `.tcard__sticker` container; the name becomes the tape and gets the memorial ★. All visuals in `src/css/family.scss`, mirroring the gallery rules in `src/css/app.scss` (`.cat-card__sticker`, `.photo--sticker`, `.cat-card__tape`, `--sticker-outline`, `--sticker-tilt`).

**Tech Stack:** Vue 3 `<script setup>` + TypeScript, Quasar 2, SCSS, Vitest + Vue Test Utils.

**Spec:** `docs/superpowers/specs/2026-12-20-timeline-figurinha-design.md`

## Global Constraints

- Outline: stacked CSS white `drop-shadow` on the `<img>` (~1.5px). No SVG filters, no new dependencies, no image file changes.
- Scope: `TimelineCard.vue`, its test, `src/css/family.scss`. `CatCard`, `AppPhoto`, `TreeDetailPanel`, `app.scss` unchanged.
- Keep: `.tcard` width 116px, selection (`.tcard.sel`), click/Enter/Space emitting `select`, `role="button"`, `aria-pressed`, existing `@error` fallback to the text placeholder.
- Memorial uses the existing `FamilyCat.memorial` field; star `title` = i18n key `cat.memorial` (same as gallery).
- Shell: the zsh `npm`/`npx` wrappers are broken. Run `P="$HOME/.nvm/versions/node/v24.18.0/bin"; PATH="$P:$PATH" "$P/node" node_modules/.bin/<vitest|eslint|quasar> ...`.
- 2 failures in `test/unit/WelcomeSection.test.ts` are pre-existing on `main`; everything else must pass.

## Review Focus

1. Photo 404: placeholder text stays centred and visible, not under the tape (test + visual).
2. Memorial cat: ★ in tape with `title`, grey image only, striped paper keeps colour (test + visual).
3. Longest names with ★ ("Narizinho ★", "Valentina") fit the tape inside the 116px card (visual).
4. Selected card: orange ring still visible and not hidden by the sticker/tape overflow (visual).
5. `prefers-reduced-motion: reduce`: no sticker transition (CSS check).

---

### Task 1: TimelineCard sticker + tape

**Files:**

- Modify: `src/components/family/TimelineCard.vue` (template)
- Modify: `src/css/family.scss` (`.tcard__photo`, `.tcard__photo img`, `.tcard__name`, `.tcard__birth` block, ~lines 241–266, plus reduced-motion)
- Test: `test/unit/TimelineCard.test.ts`

**Interfaces (DOM contract):**

- `.tcard > .tcard__sticker` contains `.tcard__photo` (adds class `tcard__photo--memorial` when `cat.memorial`; holds the existing `<img>` or the fallback `<span>`) followed by `.tcard__name.tcard__tape`.
- `.tcard__tape` holds `span.sexdot` (unchanged classes), the name, and when memorial `span.tcard__star` with `title` = `td('cat.memorial')` and text `★`.
- `.tcard__birth` stays after `.tcard__sticker`, rendered only when `cat.birth`.

- [ ] **Step 1: Write the failing tests** (add a `memorialCat: FamilyCat = { name: 'Bisteca', arrival: '2018', sex: 'm', memorial: true }` fixture):

```ts
it('wraps photo and name tape in the sticker container', () => {
  const s = mountCard().get('.tcard__sticker');
  expect(s.find('.tcard__photo img').exists()).toBe(true);
  expect(s.get('.tcard__tape').text()).toContain('Mingau');
});

it('keeps the birth year outside the sticker', () => {
  expect(mountCard().get('.tcard__sticker + .tcard__birth').text()).toBe('2014');
});

it('memorial cat: grey-photo class and star with title in the tape', () => {
  const w = mountCard({ cat: memorialCat });
  expect(w.get('.tcard__photo').classes()).toContain('tcard__photo--memorial');
  const star = w.get('.tcard__tape .tcard__star');
  expect(star.text()).toBe('★');
  expect(star.attributes('title')).toBe('Para sempre em nossos corações ★');
});

it('non-memorial cat has no star and no memorial class', () => {
  const w = mountCard();
  expect(w.find('.tcard__star').exists()).toBe(false);
  expect(w.get('.tcard__photo').classes()).not.toContain('tcard__photo--memorial');
});

it('falls back to the text placeholder inside the sticker when the photo fails', async () => {
  const w = mountCard();
  await w.get('.tcard__photo img').trigger('error');
  expect(w.get('.tcard__sticker .tcard__photo span').text()).toBe('foto de Mingau');
});
```

(Verify the pt-BR value of `cat.memorial` in `src/i18n/pt-BR` before relying on the literal; use the literal, not `t()`, so a missing key fails.)

- [ ] **Step 2:** Run `vitest run test/unit/TimelineCard.test.ts` — the 5 new tests FAIL, the 4 existing pass.
- [ ] **Step 3:** Update the template to the DOM contract. Script: no new logic beyond reading `props.cat.memorial`.
- [ ] **Step 4:** Run the file again — all 9 PASS.
- [ ] **Step 5: CSS in `family.scss`**, scaled-down mirror of the gallery:

| Element             | Rule                                                                                                                                                                                                                                                                                                                                                                    |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.tcard`            | define `--tcard-outline: drop-shadow(1.5px 0 0 #fff) drop-shadow(-1.5px 0 0 #fff) drop-shadow(0 1.5px 0 #fff) drop-shadow(0 -1.5px 0 #fff) drop-shadow(0 3px 3px rgba(60,50,20,.28))`                                                                                                                                                                                   |
| tilt                | `.tcard:nth-child(3n+1){--tcard-tilt:-2.5deg}`, `3n+2 → 1.5deg`, `3n → -1deg`; always use `var(--tcard-tilt, 0deg)`                                                                                                                                                                                                                                                     |
| `.tcard__sticker`   | `position:relative`; bottom margin for the half of the tape hanging below (~12px)                                                                                                                                                                                                                                                                                       |
| `.tcard__photo`     | replace `height:70px` + grey bg with `aspect-ratio:1/1`, striped `repeating-linear-gradient(135deg, var(--tan-2) 0 10px, var(--tan) 10px 20px)`, `overflow:visible`, keep flex centring (placeholder stays centred), remove `margin-bottom`                                                                                                                             |
| `.tcard__photo img` | `width:88%; height:auto; align-self:flex-end; object-fit:contain; filter:var(--tcard-outline); transform:rotate(var(--tcard-tilt, 0deg)); transition:transform .25s ease`                                                                                                                                                                                               |
| hover/focus         | `.tcard:hover .tcard__photo img, .tcard:focus-visible .tcard__photo img { transform: rotate(0deg) }`                                                                                                                                                                                                                                                                    |
| `.tcard__tape`      | `position:absolute; left:50%; bottom:0; transform:translate(-50%,50%) rotate(calc(var(--tcard-tilt, 0deg) * -0.6)); white-space:nowrap; max-width:calc(100% + 8px)`; cream `rgba(255,250,235,.92)`, `border-radius:3px`, soft shadow, small padding (~3px 8px); inline-flex centring with the sexdot; keep font-weight 600 and size ≤14px (shrink to fit longest names) |
| `.tcard__star`      | `color:var(--orange)`, `cursor:help`                                                                                                                                                                                                                                                                                                                                    |
| memorial            | `.tcard__photo--memorial img { filter: grayscale(1) var(--tcard-outline) }`                                                                                                                                                                                                                                                                                             |
| reduced motion      | `@media (prefers-reduced-motion: reduce) { .tcard__photo img { transition: none } }`                                                                                                                                                                                                                                                                                    |

- [ ] **Step 6:** Run full `vitest run`, eslint (`-c ./eslint.config.js "./src*/**/*.{ts,js,cjs,mjs,vue}"`), `quasar build` — green except the 2 known failures.
- [ ] **Step 7: Visual check** at `http://localhost:9000/#/familia` (dev server via `quasar dev`), 1280px and 390px: all 23 cats — no clipped sticker, tape on one line and inside the card, no face covered, memorial cats (Bisteca, Narizinho, Fumaça, Lily, Lebron, Manu) grey with ★, a selected card keeps the orange ring, placeholder centred (force via setting one `img.src` to a missing file in the browser). Stop the server; delete screenshots written in the repo.
- [ ] **Step 8:** Commit `src/components/family/TimelineCard.vue`, `test/unit/TimelineCard.test.ts`, `src/css/family.scss`: `feat(timeline): album sticker photo with name tape`.
