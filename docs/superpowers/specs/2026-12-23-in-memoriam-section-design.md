# Design: seção "In memoriam" (Céu dos gatos)

**Data:** 2026-12-23
**Status:** Aprovado
**Tamanho:** mudança pequena
**Mockup aprovado:** `.superpowers/brainstorm/45492-1798006246/content/memorial-sky-v2.html`

## Intenção

A galeria diz "Todos os 17" mas mostra 23 cards, porque mistura os 6 gatos que
já partiram (`memorial: true` em `src/data/cats.ts`). Separar esses 6 numa seção
própria corrige a contagem e dá a eles um lugar de homenagem, em vez de uma
estrela pequena no meio do ranking.

## Objetivos

- A galeria mostra só os gatos vivos (17 hoje), batendo com o texto.
- Uma seção nova, logo depois da galeria, mostra os gatos com `memorial: true`.
- O visual segue a direção B aprovada: céu noturno com detalhes.

## Não-objetivos

- Não mexer no `TimelineCard` nem em `/familia`: a linha do tempo continua
  mostrando todos os gatos, com o selo de memorial que já tem.
- Não adicionar link na nav (minha decisão: a seção fica logo abaixo da galeria
  e a nav já tem 5 itens).
- Não remover o suporte a `memorial` do `CatCard` (fica sem uso na galeria, mas
  é inofensivo e tem teste; limpar fica para depois).
- Não guardar ano de partida (não existe nos dados).

## Anti-objetivos

- Barras de personalidade no memorial: memorial não é ranking.
- Tom triste ou pesado. A seção é carinhosa, não um velório.
- Animação que incomode quem pediu `prefers-reduced-motion`.

## Abordagens consideradas

- **A — Estrelinhas:** papel creme, figurinhas em preto e branco. Discreta
  demais, parecia continuação da galeria.
- **B — Céu dos gatos (escolhida):** faixa noturna com estrelas e fotos em
  sépia. Mais emotiva e separada do resto da página.
- **C — Última página do álbum:** polaroids numa página pautada. Nostálgica, mas
  menos marcante.

O usuário escolheu B, com o subtítulo do A e mais detalhes de céu.

## Design

**Posição:** `IndexPage` passa a ser Hero → Welcome → Galeria → **Memorial** →
Support → FAQ → Footer. Seção com `id="memorial"`.

**Dados:** a lista vem de `CATS.filter((c) => c.memorial)`, na ordem de `CATS`
(ordem de chegada). O ano de cada gato vem de `FAMILY` (`arrival`), pelo nome.
A galeria usa `CATS.filter((c) => !c.memorial)`.

**Textos (novas chaves `memorial.*`):**

| chave   | pt-BR                                                                          | en                                                                                        | es                                                                                |
| ------- | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `title` | Lá no céu dos gatos                                                            | Up in cat heaven                                                                          | Allá en el cielo de los gatos                                                     |
| `sub`   | Eles não estão mais aqui, mas cada canto da casa ainda tem um pouquinho deles. | They're not here anymore, but every corner of the house still holds a little bit of them. | Ya no están aquí, pero cada rincón de la casa todavía guarda un poquito de ellos. |
| `since` | desde {year}                                                                   | since {year}                                                                              | desde {year}                                                                      |

O `alt` das fotos reusa `cat.photoTag`.

**Visual (igual ao mockup v2):**

- Painel arredondado (`--r-hero`) com gradiente noturno verde-oliva escuro
  (de ~`#171b10` no alto a ~`#46502d` embaixo) e brilho quente no horizonte.
- Faixa difusa de Via Láctea na diagonal.
- Estrelas em 3 tamanhos (1, 2 e 3 px) feitas com `box-shadow`, geradas uma vez
  com PRNG de semente fixa (mesma posição em todo carregamento) numa área de
  ~1600×900 px; o painel corta o que sobra. As de 2 e 3 px piscam.
- Lua crescente no canto superior direito, com brilho.
- Estrela cadente a cada ~7 s.
- 3 nuvens finas com deriva lenta.
- Telhados em silhueta no rodapé, com janelas acesas e um gatinho no telhado
  olhando para o céu. SVG com `preserveAspectRatio="xMidYMax slice"` para não
  esticar o gato em telas largas.
- Cada gato: figurinha em sépia com contorno branco e brilho, nome em Caveat,
  "desde {ano}" pequeno embaixo, uma ✦ que pisca. Os gatos flutuam de leve, cada
  um com atraso diferente; os de posição ímpar ficam um pouco mais baixos.
- Título em Fredoka branco; subtítulo em Quicksand creme.
- Imagens com `loading="lazy"` e `decoding="async"`, como no resto do site.

**Movimento reduzido:** com `prefers-reduced-motion: reduce`, nenhuma animação
(estrelas acesas, sem estrela cadente, sem flutuação, sem deriva).

**Mobile (≤ 640px):** painel com padding e raio menores (como o hero); os gatos
quebram em 2–3 colunas; sem deslocamento vertical dos ímpares.

## Testes

- `MemorialSection`: mostra exatamente os gatos com `memorial: true`, na ordem
  de `CATS`, cada um com "desde {ano}" vindo de `FAMILY`; título e subtítulo
  traduzidos; nenhuma barra de atributo.
- `CatGallery`: renderiza só os gatos vivos (nenhum memorial, contagem igual a
  `CATS.filter((c) => !c.memorial).length`).
- `i18n`: chaves `memorial.*` presentes nos 3 idiomas.

## Fica a critério de quem implementa

- Estrutura interna do componente (um `MemorialSection.vue` com estilo
  `scoped`, ou partes do céu em subcomponentes).
- Números exatos de opacidade, tempos e tamanhos, desde que o resultado
  fique igual ao mockup.
