import { watch, type Ref } from 'vue'

/**
 * Keeps `<html lang>` in sync with the active locale so screen readers
 * and browsers pick the right language for pronunciation and hyphenation.
 */
export function bindHtmlLang(locale: Ref<string>): void {
  if (typeof document === 'undefined') return
  watch(
    locale,
    (value) => {
      document.documentElement.lang = value
    },
    { immediate: true },
  )
}
