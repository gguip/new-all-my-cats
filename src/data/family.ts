// A linha do tempo lê os mesmos registros da galeria. Edite os gatos em `cats.ts`.
import { CATS, type FamilyCat } from './cats'

export type { FamilyCat, Sex } from './cats'

export const FAMILY: FamilyCat[] = CATS
