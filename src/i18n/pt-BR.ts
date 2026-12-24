import type en from './en'
import { catCount } from './catCount'

const c = catCount('pt-BR')

const ptBR: typeof en = {
  brand: 'Catastrophe',
  nav: { theCats: 'Os Gatos', about: 'Sobre', support: 'Apoie', family: 'Família' },
  a11y: {
    home: 'Início Catastrophe',
    menu: 'Menu',
    close: 'Fechar',
  },
  lang: { pt: 'PT', en: 'EN', es: 'ES', ptFull: 'Português', enFull: 'English', esFull: 'Español' },
  hero: {
    title: 'Gatos. Caos. Carinho.',
    sub: `${c.Word} encrenqueiros peludos, uma casa meio caótica — e nunca um colo vazio.`,
    cta: 'Conheça os Gatos',
  },
  welcome: {
    statementPre: 'Bem-vindo ao caos: ',
    statementMid: `${c.word} gatos, uma casa e zero respeito por espaço pessoal `,
    statementEnd: '— e não trocaríamos isso por nada.',
    doodle: 'miau',
    missionTitle: 'A ideia é simples:',
    missionBody:
      `Esta é a casa de ${c.word} bobões resgatados, cada um com uma personalidade completamente ridícula — então avaliamos cada um deles nas características que realmente importam.`,
    features: [
      { label: 'Sonecas ao Sol', tag: 'gato tirando soneca no sol' },
      { label: 'Um Pouco de Carinho', tag: 'dois gatos se acariciando' },
      { label: 'Zoomies Infinitos', tag: 'gato em pleno zoomie' },
    ],
  },
  attrs: {
    fome: 'Fome',
    brincalhao: 'Brincalhão',
    dorminhoco: 'Dorminhoco',
    ranzinza: 'Ranzinza',
    briguento: 'Briguento',
  },
  cat: {
    photoTag: 'foto de {name}',
    memorial: 'Para sempre em nossos corações ★',
    justArrived: 'recém-chegado',
    yearHome: '{count} ano de casa',
    yearsHome: '{count} anos de casa',
  },
  team: {
    headStart: 'Conheça a ',
    headHighlight: 'Turma Toda',
    headEnd: '!',
    sub: `Todos os ${c.n} — avaliados cientificamente* nas características que mais importam. (*não exatamente científico.)`,
  },
  memorial: {
    title: 'Lá no céu dos gatos',
    sub: 'Eles não estão mais aqui, mas cada canto da casa ainda tem um pouquinho deles.',
  },
  support: {
    headPre: 'Compartilhe o ',
    headHl1: 'Amor',
    headMid: ': Ajude os Gatos que Ainda ',
    headHl2: 'Esperam',
    body: `Esses ${c.word} bobões tiraram a sorte grande. Se quiser ajudar os gatos que ainda procuram seus humanos, considere doar para um abrigo perto de você — cada ajuda muda uma vida.`,
    cta: 'Apoie um Abrigo',
    mapQuery: 'abrigo de gatos para adoção',
    photoTag: 'gato preto e branco aconchegado no colo de uma pessoa',
  },
  faq: {
    headHl1: 'Perguntas',
    headMid: ' Mais ',
    headHl2: 'Frequentes',
    items: [
      {
        q: `Como você diferencia ${c.n} gatos?`,
        a: 'Sinceramente? Na intuição, na maioria das vezes. Com o tempo cada um tem o próprio jeito de andar, o próprio miado e um cantinho favorito de soneca que entrega na hora.',
      },
      {
        q: 'Eles se dão bem?',
        a: 'Na maioria! Tem alianças, rivalidades e o eventual campeonato de luta livre às 3h da manhã — mas no fim do dia eles se amontoam juntos como uma grande colcha peluda.',
      },
      {
        q: 'Quem manda de verdade?',
        a: `Eu que não sou. Quem tem o maior placar de Ranzinza geralmente comanda a casa, e os outros ${c.others} só acompanham.`,
      },
      {
        q: `Qual a parte mais difícil de ter ${c.n} gatos?`,
        a: 'Aspirar. E aceitar que todo laptop quente, camisa limpa e caixa aberta vira gato instantaneamente.',
      },
      {
        q: 'Quanto eles dormem?',
        a: 'No total? Umas 280 horas por dia. Olhe as barras de Dorminhoco — alguns são basicamente pilhas peludas permanentemente em standby.',
      },
      {
        q: 'Posso ver mais deles?',
        a: 'É literalmente pra isso que essa página inteira existe. Role pra cima e conheça a turma, uma personalidadezinha caótica por vez.',
      },
    ],
  },
  footer: {
    tagline: `${c.Word} gatos. Uma casa. Zero arrependimentos.`,
    copyright: '© 2026 Catastrophe — feito com patas 🐾 & amor ♥️ por {author}',
  },
  family: {
    title: 'Linha do Tempo',
    subtitle: 'Como a turma foi chegando',
    back: 'Voltar ao site',
    detail: 'Detalhes',
    fName: 'Nome',
    fArrival: 'Chegada',
    fBirth: 'Nascimento',
    fSex: 'Sexo',
    fMom: 'Mãe',
    fChildren: 'Filhos',
    personality: 'Personalidade',
    litterOf: 'filhos de {name}',
    noDate: 'Sem data',
    sexF: 'Fêmea',
    sexM: 'Macho',
    sexX: 'Desconhecido',
    none: '—',
  },
  notFound: {
    title: 'Página não encontrada',
    lines: [
      '{name} derrubou essa página da mesa.',
      '{name} escondeu essa página debaixo do sofá.',
      '{name} sentou em cima dessa página e não quer sair.',
    ],
    sub: 'O endereço pode estar errado, ou a página fugiu pela janela.',
    cta: 'Voltar pra casa',
    reroll: 'Culpar outro gato',
  },
}

export default ptBR
