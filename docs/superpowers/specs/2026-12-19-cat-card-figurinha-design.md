# Design: foto do gato como figurinha de álbum (CatCard)

**Data:** 2026-12-19
**Status:** Aguardando aprovação
**Tamanho:** mudança pequena

## Intenção

Trocar a exibição da foto nos cards da galeria (`CatCard`) pelo estilo
"figurinha de álbum" — a variação V4 do design companion, escolhida pelo
usuário. O recorte transparente do gato ganha contorno branco, fica levemente
girado e é "colado" sobre o papel listrado que o site já usa como placeholder.

## Restrição central

Não existem as fotos originais. Os 23 recortes (720×720, fundo transparente)
ficam como estão. A auditoria mostrou dois tipos de borda reta que o contorno
branco evidencia:

- **Base cortada reta** (Preta, Theo, Amarela, Narizinho, Branca, Nevasca,
  Romeo, Pingo): escondida pela etiqueta de fita com o nome (abaixo).
- **Lateral cortada reta no meio do gato** (Alice, Amarela, Malu, Nevasca,
  Pingo, Preta, Romeo, Theo, Nina): **aceita**. Sem foto original não há como
  corrigir; a rotação alternada ajuda a disfarçar.

## Abordagens consideradas

- **A. `drop-shadow` empilhado em CSS** — contorno fino e nítido, só CSS,
  igual em todos os navegadores, idêntico ao mock aprovado. Quinas das retas
  ficam pontudas. **Escolhida pelo usuário.**
- **B. Filtro SVG de die-cut** (dilate + blur + threshold) — contorno grosso e
  arredondado, suaviza quinas; muda o visual aprovado e o Safari pode ser lento
  ou inconsistente.
- **C. Contorno gravado nos arquivos via script** (`sharp`) — mesmo visual do
  B sem custo de runtime; exige dependência nova, dobra o peso das fotos e um
  passo extra a cada foto nova.

## Design

### Figurinha (imagem)

- Moldura da foto mantém `aspect-ratio: 1/1`, cantos arredondados e o fundo
  listrado (`repeating-linear-gradient` tan/tan-2, já existente em `.photo`).
- A imagem deixa de usar `object-fit: cover` de borda a borda: ocupa ~88% da
  largura, alinhada embaixo e centralizada, sem ser cortada pela moldura.
- Contorno: quatro `drop-shadow` brancos de ~2.5px (direita, esquerda, baixo,
  cima) + uma sombra suave final, tudo em `filter` no `<img>`.
- Rotação alternada por posição na grade: `-3deg`, `2deg`, `-1.5deg`
  (`nth-child(3n+1/3n+2/3n)`).
- Hover no card: a figurinha endireita (0deg) e sobe alguns px.
  `prefers-reduced-motion` desliga a transição.

### Etiqueta de fita com o nome

- O `<h4>` com o nome vira uma etiqueta de "fita adesiva" posicionada sobre a
  base da figurinha (metade sobre a foto, metade fora), centralizada, com
  rotação leve oposta à da figurinha.
- Fita: fundo creme semitransparente, sombra discreta, largura suficiente para
  cobrir os cortes de base (~70% da moldura).
- Mantém as cores alternadas do nome (oliva/laranja) e a estrela ★ do memorial
  dentro da etiqueta.
- O rótulo "X anos de casa" sai do `<h4>` e vai para uma linha própria logo
  abaixo da foto, antes das barras.

### Memorial

- O `grayscale` passa a ser aplicado só no `<img>` (junto com o contorno),
  não mais na moldura inteira — o papel listrado não fica cinza.
- Remove a `opacity: .75` da foto (lavaria o contorno). A opacidade do card
  (`.cat-card--memorial`) fica como está.

### Placeholder

- Sem foto ou com erro (404), continua o placeholder atual de texto tracejado
  sobre o listrado. Nenhuma mudança.

## Arquivos afetados

- `src/components/CatCard.vue` — estrutura (wrapper da figurinha, `<h4>` como
  fita, linha de idade separada).
- `src/css/app.scss` — estilos de `.cat-card .photo`, figurinha, fita,
  memorial, responsivo.
- `test/unit/CatCard.test.ts` — ajustar/adicionar testes da nova estrutura.
- `AppPhoto.vue` só ganha mudança se necessário para aplicar a classe da
  figurinha; o uso em `WelcomeSection` e `SupportSection` não muda.

## Não-objetivos

- Timeline (`TimelineCard`), painel da árvore e placeholders da home ficam
  como estão.
- Sem lazy loading, `srcset`, zoom por gato ou campos novos em `cats.ts`
  (ficam para outra rodada).
- Sem reexportar ou editar as fotos.

## Anti-objetivos

- Figurinha cortada pela moldura (contorno sumindo nas bordas).
- Etiqueta escondendo o rosto de algum gato.
- Quebrar o nome como heading acessível (`<h4>` continua com o nome).

## Fica para o implementador

- Valores finos (espessura do contorno, ângulos, deslocamento da fita) desde
  que fiquem próximos do mock V4.
- Conferir visualmente os 23 gatos em desktop (3 colunas) e mobile (1 coluna),
  especialmente os de base cortada e os de rosto baixo, para a fita não cobrir
  o rosto.
