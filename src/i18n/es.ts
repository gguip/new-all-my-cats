import type en from './en'
import { catCount } from './catCount'

const c = catCount('es')

const es: typeof en = {
  brand: 'Catastrophe',
  nav: { theCats: 'Los Gatos', about: 'Sobre', support: 'Apoya', family: 'Familia' },
  a11y: {
    home: 'Inicio Catastrophe',
    menu: 'Menú',
    close: 'Cerrar',
  },
  lang: { pt: 'PT', en: 'EN', es: 'ES', ptFull: 'Português', enFull: 'English', esFull: 'Español' },
  hero: {
    title: 'Gatos. Caos. Mimos.',
    sub: `${c.Word} revoltosos peludos, una casa algo caótica — y nunca un regazo vacío.`,
    cta: 'Conoce a los Gatos',
  },
  welcome: {
    statementPre: 'Bienvenido al caos: ',
    statementMid: `${c.word} gatos, una casa y cero respeto por el espacio personal `,
    statementEnd: '— y no lo cambiaríamos por nada.',
    doodle: 'miau',
    missionTitle: 'La idea es simple:',
    missionBody:
      `Esta es la casa de ${c.word} bobalicones rescatados, cada uno con una personalidad completamente ridícula — así que evaluamos a cada uno en las características que de verdad importan.`,
    features: [
      { label: 'Siestas al Sol', tag: 'gato durmiendo la siesta al sol' },
      { label: 'Un Poco de Cariño', tag: 'dos gatos acurrucándose' },
      { label: 'Zoomies Infinitos', tag: 'gato en pleno zoomie' },
    ],
  },
  attrs: {
    fome: 'Hambriento',
    brincalhao: 'Juguetón',
    dorminhoco: 'Dormilón',
    ranzinza: 'Gruñón',
    briguento: 'Peleón',
  },
  cat: {
    photoTag: 'foto de {name}',
    memorial: 'Por siempre en nuestros corazones ★',
    justArrived: 'recién llegado',
    yearHome: '{count} año en casa',
    yearsHome: '{count} años en casa',
  },
  team: {
    headStart: 'Conoce a la ',
    headHighlight: 'Pandilla Entera',
    headEnd: '!',
    sub: `Los ${c.n} — evaluados científicamente* en las características que más importan. (*no exactamente científico.)`,
  },
  memorial: {
    title: 'Allá en el cielo de los gatos',
    sub: 'Ya no están aquí, pero cada rincón de la casa todavía guarda un poquito de ellos.',
  },
  support: {
    headPre: 'Comparte el ',
    headHl1: 'Amor',
    headMid: ': Ayuda a los Gatos que Aún ',
    headHl2: 'Esperan',
    body: `Estos ${c.word} bobalicones se sacaron la lotería. Si quieres ayudar a los gatos que aún buscan a sus humanos, considera donar a un refugio cerca de ti — cada granito de arena cambia una vida.`,
    cta: 'Apoya un Refugio',
    mapQuery: 'refugio de gatos adopción',
    photoTag: 'gato blanco y negro acurrucado en brazos de una persona',
  },
  faq: {
    headHl1: 'Preguntas',
    headMid: ' Más ',
    headHl2: 'Frecuentes',
    items: [
      {
        q: `¿Cómo distingues a ${c.n} gatos?`,
        a: '¿Sinceramente? Por intuición, casi siempre. Con el tiempo cada uno tiene su forma de andar, su propio maullido y un rincón favorito para la siesta que lo delata al instante.',
      },
      {
        q: '¿Se llevan bien todos?',
        a: '¡Casi todos! Hay alianzas, rivalidades y algún que otro campeonato de lucha libre a las 3 de la madrugada — pero al final del día se amontonan juntos como una gran manta peluda.',
      },
      {
        q: '¿Quién manda de verdad?',
        a: `Yo desde luego que no. Quien tiene el mayor puntaje de Gruñón suele dirigir la casa, y los otros ${c.others} solo siguen la corriente.`,
      },
      {
        q: `¿Qué es lo más difícil de tener ${c.n} gatos?`,
        a: 'Aspirar. Y aceptar que cada laptop caliente, camisa limpia y caja abierta se convierte al instante en un gato.',
      },
      {
        q: '¿Cuánto duermen?',
        a: '¿En total? Unas 280 horas al día. Mira las barras de Dormilón — algunos son básicamente pilas peludas permanentemente en standby.',
      },
      {
        q: '¿Puedo ver más de ellos?',
        a: 'Para eso existe literalmente toda esta página. Sube y conoce a la pandilla, una personalidadcita caótica a la vez.',
      },
    ],
  },
  footer: {
    tagline: `${c.Word} gatos. Una casa. Cero arrepentimientos.`,
    copyright: '© 2026 Catastrophe — hecho con patas 🐾 & amor ♥️ por {author}',
  },
  family: {
    title: 'Línea de Tiempo',
    subtitle: 'Cómo fue llegando la pandilla',
    back: 'Volver al sitio',
    detail: 'Detalles',
    fName: 'Nombre',
    fArrival: 'Llegada',
    fBirth: 'Nacimiento',
    fSex: 'Sexo',
    fMom: 'Madre',
    fChildren: 'Hijos',
    personality: 'Personalidad',
    litterOf: 'crías de {name}',
    noDate: 'Sin fecha',
    sexF: 'Hembra',
    sexM: 'Macho',
    sexX: 'Desconocido',
    none: '—',
  },
  notFound: {
    title: 'Página no encontrada',
    lines: [
      '{name} tiró esta página de la mesa.',
      '{name} escondió esta página debajo del sofá.',
      '{name} se sentó sobre esta página y no piensa moverse.',
    ],
    sub: 'La dirección puede estar mal, o la página se escapó por la ventana.',
    cta: 'Volver a casa',
    reroll: 'Culpar a otro gato',
  },
}

export default es
