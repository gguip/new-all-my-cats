# Design: figurinha na linha do tempo da família (TimelineCard)

**Data:** 2026-12-20
**Status:** Aprovado
**Tamanho:** mudança pequena
**Continuação de:** `2026-12-19-cat-card-figurinha-design.md` (PR #1, já mergeado)

## Intenção

Levar o estilo "figurinha de álbum" da galeria para os cards da linha do tempo
em `/familia`, para o site ficar consistente. Hoje o `TimelineCard` mostra a foto
numa faixa de 94×70 px com `object-fit: cover`: corta orelhas (Nina, Valentina,
Malu), deixa gatos de corpo inteiro minúsculos (Bisteca), usa fundo cinza e não
marca memoriais.

## Abordagem

Mesma da galeria (abordagem A): contorno com `drop-shadow` branco empilhado em
CSS, sem SVG, sem dependências, sem mexer nas fotos. As alternativas (filtro SVG,
contorno gravado nos arquivos) já foram descartadas no design anterior.

## Design

- **Foto:** a faixa de 70 px vira um quadro quadrado com o papel listrado do site
  (o mesmo `repeating-linear-gradient` tan/tan-2 da galeria). O gato aparece
  inteiro, alinhado embaixo, ~88% da largura, sem ser cortado pelo quadro.
- **Contorno:** mais fino que na galeria (~1.5px, porque o card tem 116px),
  com sombra suave proporcional.
- **Inclinação:** alternada entre cards vizinhos, ângulos menores que os da
  galeria (card pequeno). Hover no card endireita a figurinha;
  `prefers-reduced-motion` desliga a transição.
- **Nome:** vira uma fita adesiva pequena sobre a base da figurinha (mantém o
  ponto de sexo `.sexdot` e o nome). O ano de nascimento continua abaixo.
- **Memorial:** usa o campo `memorial` que já existe em `FamilyCat`. Gato em
  cinza (só a imagem, o papel não) e ★ dentro da fita, com o mesmo `title` da
  galeria (`cat.memorial`).
- **Placeholder** (sem foto/404): continua o texto atual, centralizado no quadro e
  visível (a fita não cobre).
- **Mantém:** seleção (borda laranja), clique, teclado (Enter/Espaço),
  `aria-pressed`, largura do card (116px).

## Efeito colateral aceito

Cards ficam ~25px mais altos; a timeline fica um pouco mais longa.

## Não-objetivos

- Painel de detalhes (`TreeDetailPanel`) — não tem foto, fica como está.
- Galeria (`CatCard`) — já feita.

## Anti-objetivos

- Fita escondendo o rosto de algum gato ou estourando o card (nome longo).
- Figurinha cortada pelo quadro.
- Quebrar seleção/teclado/acessibilidade do card.

## Fica para o implementador

Valores finos (espessura, ângulos, tamanho da fita) desde que fiquem próximos
da galeria em escala menor. Conferir os 23 gatos em `/familia` em desktop e
mobile.
