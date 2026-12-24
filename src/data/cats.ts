// Dados reais da família de gatos, vivos ou não, organizados por ANO DE CHEGADA.
// Fonte única: a galeria, a seção in memoriam e a linha do tempo leem daqui.
// Gatas que tiveram filhotes: Nina (mãe da Valentina) e Narizinho (mãe de Theo, Pingo, Nevasca, Lily).
// Preta, Branca e Geraldo são irmãos. Cleiton, Maju e Manu são irmãos.
export type AttrKey = 'fome' | 'brincalhao' | 'dorminhoco' | 'ranzinza' | 'briguento'

export interface Attr {
  key: AttrKey
  color: string
}

export type Sex = 'f' | 'm' | 'x'

/** Personality card data (0-100 per attribute). */
export type Cat = { name: string; memorial?: boolean } & Record<AttrKey, number>

/** Timeline data. */
export interface FamilyCat {
  name: string
  arrival: string // ano de chegada na família
  birth?: string // ano de nascimento (opcional)
  sex: Sex
  momName?: string // apenas para filhotes nascidos na casa; precisa bater com o nome de outro gato
  memorial?: boolean // gatos que já partiram
}

export type CatRecord = Cat & FamilyCat

export const ATTRS: Attr[] = [
  { key: 'fome', color: 'var(--attr-fome)' },
  { key: 'brincalhao', color: 'var(--attr-brincalhao)' },
  { key: 'dorminhoco', color: 'var(--attr-dorminhoco)' },
  { key: 'ranzinza', color: 'var(--attr-ranzinza)' },
  { key: 'briguento', color: 'var(--attr-briguento)' },
]

// prettier-ignore
export const CATS: CatRecord[] = [
  // 2012 - a primeira gatinha
  { name: 'Nina', arrival: '2012', sex: 'f', fome: 40, brincalhao: 20, dorminhoco: 100, ranzinza: 0, briguento: 10 },
  // 2013 - filha da Nina
  { name: 'Valentina', arrival: '2013', birth: '2013', sex: 'f', momName: 'Nina', fome: 75, brincalhao: 0, dorminhoco: 75, ranzinza: 95, briguento: 25 },
  // 2018
  { name: 'Malu', arrival: '2018', sex: 'f', fome: 50, brincalhao: 40, dorminhoco: 70, ranzinza: 35, briguento: 25 },
  { name: 'Bisteca', arrival: '2018', sex: 'm', memorial: true, fome: 80, brincalhao: 45, dorminhoco: 60, ranzinza: 80, briguento: 55 },
  // 2019
  { name: 'Amarela', arrival: '2019', sex: 'f', fome: 30, brincalhao: 45, dorminhoco: 45, ranzinza: 55, briguento: 65 },
  { name: 'Preta', arrival: '2019', sex: 'f', fome: 65, brincalhao: 65, dorminhoco: 45, ranzinza: 75, briguento: 80 }, // irmã da Branca e Geraldo
  { name: 'Branca', arrival: '2019', sex: 'f', fome: 70, brincalhao: 65, dorminhoco: 55, ranzinza: 75, briguento: 90 }, // irmã da Preta e Geraldo
  { name: 'Narizinho', arrival: '2019', sex: 'f', memorial: true, fome: 60, brincalhao: 55, dorminhoco: 55, ranzinza: 60, briguento: 70 }, // mãe de Theo, Pingo, Nevasca, Lily
  { name: 'Fumaça', arrival: '2019', sex: 'f', memorial: true, fome: 45, brincalhao: 60, dorminhoco: 40, ranzinza: 20, briguento: 15 },
  // 2019 - filhotes da Narizinho
  { name: 'Theo', arrival: '2019', birth: '2019', sex: 'm', momName: 'Narizinho', fome: 80, brincalhao: 20, dorminhoco: 50, ranzinza: 55, briguento: 80 },
  { name: 'Pingo', arrival: '2019', birth: '2019', sex: 'm', momName: 'Narizinho', fome: 35, brincalhao: 70, dorminhoco: 45, ranzinza: 30, briguento: 45 },
  { name: 'Nevasca', arrival: '2019', birth: '2019', sex: 'f', momName: 'Narizinho', fome: 80, brincalhao: 20, dorminhoco: 25, ranzinza: 80, briguento: 70 },
  { name: 'Lily', arrival: '2019', birth: '2019', sex: 'f', momName: 'Narizinho', memorial: true, fome: 55, brincalhao: 35, dorminhoco: 40, ranzinza: 55, briguento: 55 },
  // 2021
  { name: 'Salem', arrival: '2021', sex: 'm', fome: 55, brincalhao: 30, dorminhoco: 35, ranzinza: 100, briguento: 75 },
  { name: 'Lebron', arrival: '2021', sex: 'm', memorial: true, fome: 70, brincalhao: 55, dorminhoco: 45, ranzinza: 20, briguento: 30 },
  { name: 'Bigode', arrival: '2021', sex: 'm', fome: 80, brincalhao: 55, dorminhoco: 20, ranzinza: 20, briguento: 20 },
  // 2021 - irmãos
  { name: 'Cleiton', arrival: '2021', sex: 'm', fome: 100, brincalhao: 40, dorminhoco: 40, ranzinza: 60, briguento: 85 },
  { name: 'Maju', arrival: '2021', sex: 'f', fome: 65, brincalhao: 20, dorminhoco: 30, ranzinza: 60, briguento: 65 },
  { name: 'Manu', arrival: '2021', sex: 'f', memorial: true, fome: 55, brincalhao: 40, dorminhoco: 20, ranzinza: 55, briguento: 55 },
  // 2022 - Geraldo voltou (irmão da Preta e Branca)
  { name: 'Geraldo', arrival: '2022', sex: 'm', fome: 20, brincalhao: 20, dorminhoco: 40, ranzinza: 60, briguento: 80 },
  { name: 'Pedrita', arrival: '2022', sex: 'f', fome: 60, brincalhao: 15, dorminhoco: 65, ranzinza: 20, briguento: 10 },
  // 2023
  { name: 'Alice', arrival: '2023', sex: 'f', fome: 75, brincalhao: 45, dorminhoco: 35, ranzinza: 75, briguento: 85 },
  { name: 'Romeo', arrival: '2023', sex: 'm', fome: 65, brincalhao: 40, dorminhoco: 55, ranzinza: 60, briguento: 75 },
]

/** Cats still at home (shown in the gallery and counted in the copy). */
export const LIVING_CATS: CatRecord[] = CATS.filter((c) => !c.memorial)
