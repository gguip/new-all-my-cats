<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { LogoMark, PawPrint } from './Illustrations'

const { t } = useI18n()
</script>

<template>
  <footer class="footer">
    <PawPrint :size="40" class="decor" :style="{ left: '12%', top: '20px', color: 'rgba(255,255,255,.18)' }" />
    <PawPrint :size="28" class="decor" :style="{ right: '16%', bottom: '20px', color: 'rgba(255,255,255,.18)', transform: 'rotate(30deg)' }" />
    <div class="footer__inner">
      <LogoMark />
      <p :style="{ fontSize: '14px', opacity: 0.85, marginTop: '12px' }">{{ t('footer.tagline') }}</p>
      <i18n-t keypath="footer.copyright" tag="p" class="footer__copy" :style="{ fontSize: '13px', opacity: 0.65, marginTop: '6px' }">
        <template #author>
          <a href="https://github.com/gguip" target="_blank" rel="noopener noreferrer">gguip</a>
        </template>
      </i18n-t>
    </div>
  </footer>
</template>
