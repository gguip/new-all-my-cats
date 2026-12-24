// How many cats live at home, in the forms the copy needs. The number comes from
// the data, so adding a cat or moving one to the memorial updates every text.
// Keep these imports relative: quasar.config.ts loads this file for index.html.
import { LIVING_CATS } from '../data/cats'
import { numberWord, capitalize } from '../lib/numberWords'

export interface CatCount {
  /** Digits, e.g. "17". */
  n: string
  /** Spelled out before a noun, e.g. "dezessete" in "dezessete gatos". */
  word: string
  /** Same as `word`, capitalized for the start of a sentence. */
  Word: string
  /** The count minus one, standing alone, e.g. "os outros dezesseis". */
  others: string
}

export const CAT_COUNT = LIVING_CATS.length

export function catCount(locale: string, count: number = CAT_COUNT): CatCount {
  const word = numberWord(count, locale, { beforeNoun: true })
  return { n: String(count), word, Word: capitalize(word), others: numberWord(count - 1, locale) }
}
