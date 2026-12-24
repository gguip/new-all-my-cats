<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { CATS, type Cat } from 'src/data/cats'
import { starField } from 'src/lib/starField'
import { photoUrl } from 'src/utils/photoUrl'
import { slugify } from 'src/utils/slugify'
import { PHOTO_BOUNDS } from 'src/data/photoBounds'

// No dates under the names: next to "in memoriam" any year reads as the year they died.
withDefaults(defineProps<{ cats?: Cat[] }>(), {
  cats: () => CATS.filter((c) => c.memorial),
})

const { t } = useI18n()

const AREA = { width: 1600, height: 900 }
const stars = [
  { size: 'small', shadow: starField(350, { ...AREA, seed: 11, minAlpha: 0.25, maxAlpha: 0.6 }) },
  { size: 'mid', shadow: starField(113, { ...AREA, seed: 23, minAlpha: 0.5, maxAlpha: 0.9 }) },
  { size: 'big', shadow: starField(35, { ...AREA, seed: 37, minAlpha: 0.8, maxAlpha: 1 }) },
]

// Each photo is a square with transparent padding, and the cat fills a different
// share of it. Spacing the cats by what you see needs where the cat sits.
const bounds = (c: Cat, i: number) => {
  const b = PHOTO_BOUNDS[slugify(c.name)] ?? { left: 0, right: 1 }
  return { '--d': `${(i * 0.7).toFixed(1)}s`, '--l': b.left, '--r': b.right }
}

// Photos that failed to load: the cat keeps its name, without a broken image.
const failed = ref(new Set<string>())
</script>

<template>
  <section v-if="cats.length" id="memorial" class="section memorial">
    <div class="wrap">
      <div class="memorial__sky">
        <div class="memorial__milky" aria-hidden="true" />
        <div
          v-for="s in stars"
          :key="s.size"
          class="memorial__stars"
          :class="`memorial__stars--${s.size}`"
          :style="{ boxShadow: s.shadow }"
          aria-hidden="true"
        />
        <div class="memorial__moon" aria-hidden="true" />
        <div class="memorial__shoot" aria-hidden="true" />
        <div v-for="n in 3" :key="n" class="memorial__cloud" :class="`memorial__cloud--${n}`" aria-hidden="true" />

        <h2 class="memorial__title">{{ t('memorial.title') }}</h2>
        <p class="memorial__sub">{{ t('memorial.sub') }}</p>

        <ul class="memorial__grid">
          <li v-for="(c, i) in cats" :key="c.name" class="memorial__cat" :style="bounds(c, i)">
            <span class="memorial__spark" aria-hidden="true">✦</span>
            <img
              v-if="!failed.has(c.name)"
              :src="photoUrl(c)"
              width="116"
              height="116"
              :alt="t('cat.photoTag', { name: c.name })"
              loading="lazy"
              decoding="async"
              @error="failed.add(c.name)"
            />
            <div class="memorial__name">{{ c.name }}</div>
          </li>
        </ul>

        <svg class="memorial__roofs" viewBox="0 0 1100 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <path
            fill="#252c17"
            d="M0 130 V78 L70 40 L140 78 V60 H210 V92 L300 50 L390 92 V70 L470 30 L550 70 V130 Z"
          />
          <path
            fill="#252c17"
            d="M520 130 V86 L610 44 L700 86 V66 H760 V96 L860 46 L960 96 V74 L1030 38 L1100 74 V130 Z"
          />
          <rect x="446" y="44" width="10" height="22" fill="#252c17" />
          <rect x="612" y="66" width="18" height="14" rx="2" fill="#f2c878" opacity=".75" />
          <rect x="868" y="72" width="16" height="14" rx="2" fill="#f2c878" opacity=".55" />
          <rect x="300" y="72" width="16" height="12" rx="2" fill="#f2c878" opacity=".45" />
          <!-- cat on the roof, looking up -->
          <g fill="#252c17" transform="translate(843 9)">
            <ellipse cx="17" cy="30" rx="12" ry="11" />
            <circle cx="20" cy="14" r="8" />
            <path d="M14 9 L15 0 L20 7 Z M22 7 L27 0 L27 10 Z" />
            <path d="M6 36 C-6 34 -6 22 2 22" stroke="#252c17" stroke-width="4" fill="none" stroke-linecap="round" />
          </g>
        </svg>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.memorial__sky {
  position: relative;
  overflow: hidden;
  max-width: 1240px;
  margin: 0 auto;
  padding: 56px 24px 150px;
  border-radius: var(--r-hero);
  box-shadow: var(--shadow);
  text-align: center;
  color: var(--cream-text);
  background:
    radial-gradient(ellipse 120% 60% at 50% 115%, rgba(242, 170, 100, 0.28) 0%, transparent 60%),
    linear-gradient(180deg, #171b10 0%, #232a17 35%, #323b22 75%, #46502d 100%);
}

.memorial__milky {
  position: absolute;
  left: -10%;
  top: -20%;
  width: 120%;
  height: 80%;
  transform: rotate(-14deg);
  background:
    radial-gradient(ellipse 50% 22% at 50% 50%, rgba(255, 240, 210, 0.1), transparent 70%),
    radial-gradient(ellipse 30% 12% at 40% 52%, rgba(255, 240, 210, 0.08), transparent 70%);
  filter: blur(6px);
  pointer-events: none;
}

.memorial__stars {
  position: absolute;
  left: 0;
  top: 0;
  border-radius: 50%;
  pointer-events: none;
}

.memorial__stars--small {
  width: 1px;
  height: 1px;
}

.memorial__stars--mid {
  width: 2px;
  height: 2px;
  animation: memorial-twinkle 4s ease-in-out infinite alternate;
}

.memorial__stars--big {
  width: 3px;
  height: 3px;
  filter: drop-shadow(0 0 3px rgba(255, 236, 190, 0.9));
  animation: memorial-twinkle 2.6s ease-in-out 0.8s infinite alternate;
}

/* crescent: only the offset shadow paints */
.memorial__moon {
  position: absolute;
  top: 34px;
  right: 9%;
  width: 70px;
  height: 70px;
  border-radius: 50%;
  box-shadow: -16px 9px 0 0 #fbecc4;
  transform: rotate(-12deg);
  filter: drop-shadow(0 0 18px rgba(255, 230, 170, 0.55));
}

.memorial__shoot {
  position: absolute;
  top: 60px;
  left: 12%;
  width: 120px;
  height: 2px;
  border-radius: 2px;
  background: linear-gradient(90deg, rgba(255, 248, 225, 0), #fff8e1);
  transform: rotate(18deg);
  opacity: 0;
  animation: memorial-shoot 7s ease-in 1.5s infinite;
}

.memorial__cloud {
  position: absolute;
  border-radius: var(--r-pill);
  background: rgba(251, 243, 223, 0.07);
  filter: blur(10px);
  pointer-events: none;
  animation: memorial-drift 40s linear infinite alternate;
}

.memorial__cloud--1 {
  width: 260px;
  height: 46px;
  left: 6%;
  top: 120px;
}

.memorial__cloud--2 {
  width: 320px;
  height: 54px;
  right: 4%;
  top: 230px;
  animation-duration: 55s;
}

.memorial__cloud--3 {
  width: 200px;
  height: 38px;
  left: 38%;
  top: 40px;
  animation-duration: 48s;
}

.memorial__title {
  position: relative;
  color: #fff;
  font-size: 32px;
  font-weight: var(--fw-bold);
  text-shadow: 0 0 18px rgba(255, 230, 170, 0.25);
}

.memorial__sub {
  position: relative;
  max-width: 520px;
  margin: 10px auto 0;
  font-size: 15.5px;
  line-height: 1.5;
  opacity: 0.88;
}

.memorial__grid {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: flex-start;
  gap: 48px;
  margin: 34px 0 0;
  padding: 0;
  list-style: none;
}

.memorial__cat {
  --size: 116px;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  /* as wide as the visible cat, so the gap is the same between every pair */
  width: calc((var(--r) - var(--l)) * var(--size));
  animation: memorial-bob 6s ease-in-out var(--d) infinite;
}

.memorial__cat:nth-child(odd) {
  margin-top: 18px;
}

.memorial__cat img {
  display: block;
  flex: none;
  width: var(--size);
  max-width: none;
  height: auto;
  /* pull the transparent padding out of the layout, keep the glow visible */
  margin-left: calc(var(--l) * var(--size) * -1);
  margin-right: calc((1 - var(--r)) * var(--size) * -1);
  filter: sepia(0.35) saturate(0.7) drop-shadow(0 0 12px rgba(255, 236, 190, 0.35)) drop-shadow(2px 0 0 #fff)
    drop-shadow(-2px 0 0 #fff) drop-shadow(0 2px 0 #fff) drop-shadow(0 -2px 0 #fff);
}

.memorial__spark {
  position: absolute;
  z-index: 1;
  top: -8px;
  right: -14px;
  color: #ffd99a;
  font-size: 17px;
  text-shadow: 0 0 6px rgba(255, 217, 154, 0.9);
  animation: memorial-twinkle 1.8s ease-in-out var(--d) infinite alternate;
}

.memorial__name {
  margin-top: 4px;
  font-family: var(--font-hand);
  font-size: 26px;
  line-height: 1;
  white-space: nowrap;
  color: #fff;
}

/* rooftops; height follows the width so the roof cat is not cropped on narrow screens */
.memorial__roofs {
  position: absolute;
  left: 0;
  bottom: -2px;
  width: 100%;
  height: clamp(64px, 12vw, 130px);
  overflow: visible;
  pointer-events: none;
}

@keyframes memorial-twinkle {
  from {
    opacity: 1;
  }
  to {
    opacity: 0.35;
  }
}

@keyframes memorial-shoot {
  0% {
    opacity: 0;
    transform: translate(0, 0) rotate(18deg);
  }
  3% {
    opacity: 1;
  }
  10%,
  100% {
    opacity: 0;
    transform: translate(260px, 85px) rotate(18deg);
  }
}

@keyframes memorial-drift {
  from {
    transform: translateX(-30px);
  }
  to {
    transform: translateX(30px);
  }
}

@keyframes memorial-bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-7px);
  }
}

@media (max-width: 900px) {
  /* smaller, tucked in the corner, clear of the title */
  .memorial__moon {
    top: 8px;
    right: 24px;
    width: 32px;
    height: 32px;
    box-shadow: -7px 4px 0 0 #fbecc4;
  }
}

@media (min-width: 641px) and (max-width: 860px) {
  /* the row no longer fits: wrap three and three instead of leaving one cat alone */
  .memorial__grid {
    max-width: 460px;
    margin-inline: auto;
  }
}

@media (max-width: 640px) {
  .memorial__sky {
    padding: 48px 16px 120px;
    border-radius: 34px;
  }
  .memorial__cat:nth-child(odd) {
    margin-top: 0;
  }
  .memorial__grid {
    gap: 16px;
  }
  /* equal cells keep the two columns tidy; the cat is centred in its cell */
  .memorial__cat {
    --size: 108px;
    width: 108px;
  }
  .memorial__spark {
    right: 4px;
  }
  .memorial__cat img {
    margin-left: calc((var(--l) + var(--r) - 1) * var(--size) * -0.5);
    margin-right: calc((var(--l) + var(--r) - 1) * var(--size) * 0.5);
  }
}

@media (prefers-reduced-motion: reduce) {
  .memorial__stars--mid,
  .memorial__stars--big,
  .memorial__shoot,
  .memorial__cloud,
  .memorial__cat,
  .memorial__spark {
    animation: none;
  }
}
</style>
