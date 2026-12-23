<script setup lang="ts">
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import BaseButton from 'src/components/BaseButton.vue';
import { LogoMark, PawPrint } from 'src/components/Illustrations';
import { CATS } from 'src/data/cats';
import { photoUrl } from 'src/utils/photoUrl';

const { t } = useI18n();
const td = t as unknown as (key: string, named?: Record<string, unknown>) => string;

// Only living cats take the blame; memorial cats stay out of the joke.
const suspects = CATS.filter((c) => !c.memorial);
const LINE_COUNT = 3;

const pick = (max: number, avoid?: number): number => {
  if (max < 2) return 0;
  let i = Math.floor(Math.random() * max);
  if (i === avoid) i = (i + 1) % max;
  return i;
};

const catIdx = ref(pick(suspects.length));
const lineIdx = ref(pick(LINE_COUNT));

const cat = computed(() => suspects[catIdx.value]!);
const line = computed(() => td(`notFound.lines.${lineIdx.value}`, { name: cat.value.name }));

// Hold the sticker hidden until its photo is decoded, so the drop-in
// animation starts on a painted image instead of popping in mid-way.
const ready = ref(false);

function reroll() {
  ready.value = false;
  catIdx.value = pick(suspects.length, catIdx.value);
  lineIdx.value = pick(LINE_COUNT, lineIdx.value);
}

const trail = [0, 1, 2, 3, 4, 5];
</script>

<template>
  <main class="nf">
    <div class="nf__panel">
      <a href="#/" class="nf__logo" :aria-label="t('a11y.home')"><LogoMark /></a>

      <div class="nf__code">
        <span class="nf__four" aria-hidden="true">4</span>
        <figure :key="cat.name" class="nf__sticker" :class="{ 'is-ready': ready }">
          <img
            :src="photoUrl(cat)"
            :alt="td('cat.photoTag', { name: cat.name })"
            @load="ready = true"
            @error="ready = true"
          />
          <figcaption class="nf__tape">{{ cat.name }}</figcaption>
        </figure>
        <span class="nf__four" aria-hidden="true">4</span>
      </div>

      <h1 class="nf__title">{{ t('notFound.title') }}</h1>
      <p :key="line" class="nf__line">{{ line }}</p>
      <p class="nf__sub">{{ t('notFound.sub') }}</p>

      <div class="nf__actions">
        <BaseButton href="#/" variant="orange">{{ t('notFound.cta') }}</BaseButton>
        <button type="button" class="btn btn--ghost" @click="reroll">
          {{ t('notFound.reroll') }}
        </button>
      </div>

      <div class="nf__trail" aria-hidden="true">
        <PawPrint
          v-for="i in trail"
          :key="i"
          :size="22"
          class="nf__step"
          :style="{ '--i': i, transform: `translateY(${i % 2 ? 10 : 0}px) rotate(80deg)` }"
        />
      </div>
    </div>
  </main>
</template>

<style scoped lang="scss">
.nf {
  min-height: 100vh;
  padding: 24px;
  display: flex;
  background: var(--cream);
}

.nf__panel {
  position: relative;
  flex: 1;
  max-width: 1240px;
  margin: 0 auto;
  padding: 96px 20px 110px;
  overflow: hidden;
  background: var(--olive);
  border-radius: var(--r-hero);
  box-shadow: var(--shadow);
  color: var(--cream-text);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 18px;
}

.nf__logo {
  position: absolute;
  top: 28px;
  left: 32px;
  color: var(--cream-text);
  text-decoration: none;
}

.nf__logo :deep(.logo) {
  color: var(--cream-text);
}

/* "4 [cat] 4" — the sticker stands in for the zero */
.nf__code {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(4px, 2vw, 24px);
  margin-bottom: 18px;
}

.nf__four {
  font-family: var(--font-display);
  font-weight: var(--fw-bold);
  font-size: clamp(110px, 20vw, 240px);
  line-height: 1;
  color: #fff;
  text-shadow: 0 6px 0 rgba(60, 58, 44, 0.18);
}

.nf__sticker {
  position: relative;
  margin: 0;
  width: clamp(130px, 20vw, 240px);
  aspect-ratio: 1 / 1;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  opacity: 0;
}

.nf__sticker.is-ready {
  opacity: 1;
  animation: nf-drop 0.7s cubic-bezier(0.2, 1.4, 0.4, 1) both;
}

.nf__sticker img {
  display: block;
  width: 100%;
  height: auto;
  transform-origin: 50% 90%;
  filter: drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff)
    drop-shadow(0 -3px 0 #fff) drop-shadow(0 8px 8px rgba(40, 35, 15, 0.35));
}

.nf__sticker.is-ready img {
  animation: nf-sway 5.6s ease-in-out 0.7s infinite;
}

.nf__tape {
  position: absolute;
  left: 50%;
  bottom: 0;
  transform: translate(-50%, 50%) rotate(-3deg);
  padding: 5px 18px;
  white-space: nowrap;
  font-family: var(--font-display);
  font-size: var(--fs-card-title);
  color: var(--orange);
  background: rgba(255, 250, 235, 0.92);
  border-radius: 3px;
  box-shadow: 0 2px 6px rgba(60, 50, 20, 0.2);
}

.nf__title {
  margin: 0;
  color: #fff;
  font-size: var(--fs-section);
  font-weight: var(--fw-bold);
}

.nf__line {
  margin: 0;
  max-width: 34ch;
  font-family: var(--font-hand);
  font-size: clamp(26px, 3.4vw, 34px);
  line-height: 1.2;
  animation: nf-fade 0.5s ease both;
}

.nf__sub {
  margin: 0;
  max-width: 46ch;
  font-size: 17px;
  opacity: 0.85;
}

.nf__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
  margin-top: 10px;
}

.nf__actions .btn--ghost {
  cursor: pointer;
  font: inherit;
  font-family: var(--font-display);
  font-weight: var(--fw-medium);
  font-size: 16px;
  padding: 13px 30px;
}

/* paw prints walking off to the right, one step at a time */
.nf__trail {
  position: absolute;
  right: 6%;
  bottom: 34px;
  display: flex;
  gap: 18px;
  color: var(--cream-text);
}

.nf__step {
  opacity: 0;
  animation: nf-step 3.6s ease-in-out infinite;
  animation-delay: calc(var(--i) * 0.3s);
}

@keyframes nf-drop {
  from {
    opacity: 0;
    transform: translateY(-80px) rotate(-14deg) scale(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

/* starts and ends at rest, so the hand-off from the drop has no jump */
@keyframes nf-sway {
  0%,
  100% {
    transform: rotate(0deg);
  }
  25% {
    transform: rotate(-5deg);
  }
  75% {
    transform: rotate(5deg);
  }
}

@keyframes nf-fade {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes nf-step {
  0%,
  100% {
    opacity: 0;
  }
  12%,
  55% {
    opacity: 0.55;
  }
  75% {
    opacity: 0;
  }
}

@media (max-width: 640px) {
  .nf {
    padding: 12px;
  }
  .nf__panel {
    padding: 88px 16px 96px;
    border-radius: 34px;
  }
  .nf__logo {
    left: 50%;
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .nf__sticker.is-ready,
  .nf__sticker.is-ready img,
  .nf__line {
    animation: none;
  }
  .nf__step {
    animation: none;
    opacity: 0.45;
  }
}
</style>
