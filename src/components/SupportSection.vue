<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import ScrollReveal from './ScrollReveal.vue'
import BaseButton from './BaseButton.vue'
import AppPhoto from './AppPhoto.vue'
import { Heart } from './Illustrations'

const { t } = useI18n()
const hearts = [0, 1, 2, 3, 4]
const heartStyle = (i: number) => ({
  display: 'inline-block',
  margin: '2px 4px',
  transform: `rotate(${i * 12 - 20}deg)`,
  color: i % 2 ? 'var(--orange)' : 'var(--cream-text)',
})

const mapsUrl = computed(
  () =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(t('support.mapQuery'))}`,
)
</script>

<template>
  <section class="section" id="donate">
    <div class="wrap">
      <ScrollReveal>
        <div class="donate__card">
          <div class="donate__body">
            <div class="donate__hearts">
              <Heart v-for="i in hearts" :key="i" :size="18 + (i % 3) * 6" :style="heartStyle(i)" />
            </div>
            <h2>
              {{ t('support.headPre') }}<span class="o">{{ t('support.headHl1') }}</span>{{ t('support.headMid') }}<span class="o">{{ t('support.headHl2') }}</span>
            </h2>
            <p>{{ t('support.body') }}</p>
            <BaseButton :href="mapsUrl" target="_blank" rel="noopener noreferrer">{{ t('support.cta') }}</BaseButton>
          </div>
          <AppPhoto cls="donate__photo" src="/photos/adocao-colo.webp" :label="t('support.photoTag')" />
        </div>
      </ScrollReveal>
    </div>
  </section>
</template>
