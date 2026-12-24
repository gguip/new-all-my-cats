// Spells out 0-99 in the site's three locales, so copy like "Seventeen cats"
// can follow the data. Outside that range, or for an unknown locale, it falls
// back to digits.
// Keep this file free of `src/...` alias imports: quasar.config.ts loads it.

export interface NumberWordOptions {
  /**
   * The word comes right before a noun ("veintiún gatos" instead of
   * "veintiuno"). Only Spanish changes.
   */
  beforeNoun?: boolean
}

const PT_UNITS = [
  'zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove',
  'dez', 'onze', 'doze', 'treze', 'catorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove',
]
const PT_TENS = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa']

const EN_UNITS = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
  'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen',
]
const EN_TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']

const ES_UNITS = [
  'cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve',
  'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve',
  'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve',
]
const ES_TENS = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa']

function pt(n: number): string {
  if (n < 20) return PT_UNITS[n]!
  const tens = PT_TENS[Math.floor(n / 10)]!
  return n % 10 === 0 ? tens : `${tens} e ${PT_UNITS[n % 10]}`
}

function en(n: number): string {
  if (n < 20) return EN_UNITS[n]!
  const tens = EN_TENS[Math.floor(n / 10)]!
  return n % 10 === 0 ? tens : `${tens}-${EN_UNITS[n % 10]}`
}

function es(n: number, beforeNoun: boolean): string {
  let word: string
  if (n < 30) word = ES_UNITS[n]!
  else {
    const tens = ES_TENS[Math.floor(n / 10)]!
    word = n % 10 === 0 ? tens : `${tens} y ${ES_UNITS[n % 10]}`
  }
  if (!beforeNoun || n % 10 !== 1 || n === 11) return word
  // uno -> un, veintiuno -> veintiún, treinta y uno -> treinta y un
  return n === 21 ? 'veintiún' : word.replace(/uno$/, 'un')
}

export function numberWord(n: number, locale: string, opts: NumberWordOptions = {}): string {
  if (!Number.isInteger(n) || n < 0 || n > 99) return String(n)
  if (locale === 'pt-BR' || locale === 'pt') return pt(n)
  if (locale === 'en') return en(n)
  if (locale === 'es') return es(n, opts.beforeNoun ?? false)
  return String(n)
}

export function capitalize(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1)
}
