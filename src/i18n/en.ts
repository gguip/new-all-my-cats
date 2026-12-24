import { catCount } from './catCount'

const c = catCount('en')

export default {
  brand: 'Catastrophe',
  nav: { theCats: 'The Cats', about: 'About', support: 'Support', family: 'Family' },
  a11y: {
    home: 'Catastrophe home',
    menu: 'Menu',
    close: 'Close',
  },
  lang: { pt: 'PT', en: 'EN', es: 'ES', ptFull: 'Português', enFull: 'English', esFull: 'Español' },
  hero: {
    title: 'Cats. Chaos. Cuddles.',
    sub: `${c.Word} furry troublemakers, one slightly chaotic household — and never a single empty lap.`,
    cta: 'Meet the Cats',
  },
  welcome: {
    statementPre: 'Welcome to the chaos: ',
    statementMid: `${c.word} cats, one house, and absolutely zero respect for personal space `,
    statementEnd: '— and we wouldn’t have it any other way.',
    doodle: 'meow',
    missionTitle: 'The idea is simple:',
    missionBody:
      `This is home to ${c.word} rescued goofballs, each with their own completely ridiculous personality — so we rated every single one of them on the traits that actually matter.`,
    features: [
      { label: 'Sunbeam Naps', tag: 'cat napping in a sunbeam' },
      { label: 'A Little Affection', tag: 'two cats cuddling' },
      { label: 'Endless Zoomies', tag: 'cat mid-zoomies' },
    ],
  },
  attrs: {
    fome: 'Hungry',
    brincalhao: 'Playful',
    dorminhoco: 'Sleepy',
    ranzinza: 'Grumpy',
    briguento: 'Feisty',
  },
  cat: {
    photoTag: 'photo of {name}',
    memorial: 'Forever in our hearts ★',
    justArrived: 'just arrived',
    yearHome: '{count} year with us',
    yearsHome: '{count} years with us',
  },
  team: {
    headStart: 'Meet the Whole ',
    headHighlight: 'Gang',
    headEnd: '!',
    sub: `All ${c.n} of them — scientifically* rated on the traits that matter most. (*not actually scientific.)`,
  },
  memorial: {
    title: 'Up in cat heaven',
    sub: "They're not here anymore, but every corner of the house still holds a little bit of them.",
  },
  support: {
    headPre: 'Share the ',
    headHl1: 'Love',
    headMid: ': Help the Cats Still ',
    headHl2: 'Waiting',
    body: `These ${c.word} goofballs hit the jackpot. If you'd like to help the cats still looking for their humans, consider donating to a shelter near you — every little bit changes a life.`,
    cta: 'Support a Shelter',
    mapQuery: 'cat shelter adoption',
    photoTag: 'black and white cat snuggled in a person’s arms',
  },
  faq: {
    headHl1: 'Frequently',
    headMid: ' Asked ',
    headHl2: 'Questions',
    items: [
      {
        q: `How do you tell ${c.n} cats apart?`,
        a: 'Honestly? Vibes, mostly. After a while each one has their own walk, their own meow and a favourite napping spot that gives them away instantly.',
      },
      {
        q: 'Do they all get along?',
        a: 'Mostly! There are alliances, rivalries and the occasional 3am wrestling tournament — but at the end of the day they pile up together like one big furry quilt.',
      },
      {
        q: "Who's actually in charge?",
        a: `Definitely not me. The one with the highest Ranzinza score usually runs the household, and the other ${c.others} just go along with it.`,
      },
      {
        q: `What's the hardest part of having ${c.n} cats?`,
        a: 'Vacuuming. And accepting that every warm laptop, clean shirt and open box will instantly become a cat.',
      },
      {
        q: 'How much do they sleep?',
        a: 'Collectively? Roughly 280 hours a day. Check the Dorminhoco bars — some of them are basically furry batteries permanently on standby.',
      },
      {
        q: 'Can I see more of them?',
        a: "That's literally what this whole page is for. Scroll up and meet the gang, one chaotic little personality at a time.",
      },
    ],
  },
  footer: {
    tagline: `${c.Word} cats. One house. Zero regrets.`,
    copyright: '© 2026 Catastrophe — made with paws 🐾 & love ♥️ by {author}',
  },
  family: {
    title: 'Timeline',
    subtitle: 'How the crew arrived',
    back: 'Back to site',
    detail: 'Details',
    fName: 'Name',
    fArrival: 'Arrival',
    fBirth: 'Birth',
    fSex: 'Sex',
    fMom: 'Mother',
    fChildren: 'Children',
    personality: 'Personality',
    litterOf: 'kittens of {name}',
    noDate: 'No date',
    sexF: 'Female',
    sexM: 'Male',
    sexX: 'Unknown',
    none: '—',
  },
  notFound: {
    title: 'Page not found',
    lines: [
      '{name} knocked this page off the table.',
      '{name} hid this page under the couch.',
      "{name} is sitting on this page and won't move.",
    ],
    sub: 'The address may be wrong, or the page slipped out the window.',
    cta: 'Back home',
    reroll: 'Blame another cat',
  },
}
