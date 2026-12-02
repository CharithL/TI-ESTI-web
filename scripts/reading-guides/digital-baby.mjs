/**
 * The reading guide for Digital Baby: two research chats, each one page of
 * numbered blocks (H1–H12 in the first, B1–B12 in the second). Rendered by
 * ../reading-guide.mjs. The two are best read interleaved: the second chat
 * began first, and its Stage 0 design builds on the first chat's last answer.
 */

const RR = '01-the-red-rose-and-the-shared-membrane';
const GA = '02-from-game-agent-to-digital-baby';
const H = (h, n, text) => h.a(RR, text ?? `H${n}`, `h${n}`);
const B = (h, n, text) => h.a(GA, text ?? `B${n}`, `b${n}`);
const rh = (...ns) => ns.map(n => `${RR}#h${n}`);
const rb = (...ns) => ns.map(n => `${GA}#b${n}`);

export default {
  card: {
    title: 'The reading order',
    sub: 'The two chats read in the order their ideas were formed, with a short route through both and what each left to do.',
    blurb: 'A guide to the two chats: the order, a short route, the threads, and what remains to do.',
  },
  head: {
    title: 'The reading order — Digital Baby',
    description: 'A reading guide to the two Digital Baby research chats: how to read them together, a short route through both, the threads they share, and what each left to do.',
  },
  eyebrow: 'Reading guide &middot; Digital Baby &middot; two research chats',
  h1: 'Digital Baby',
  sub: 'Two research chats on how CHARITH became a digital baby, read in the order their ideas were formed rather than the order they are numbered',
  prov: [
    ['Project', 'The claude.ai project &ldquo;DIGITAL BABY&rdquo;, November 2026'],
    ['Pages', '{pages} chats, one page each'],
    ['Questions', '28 in the first chat; 75 messages in the second'],
    ['Reading time', 'About {time} for both'],
  ],

  abstract: h => `
  <p>The second chat tells how the project changed. CHARITH began it as an agent built to play the ARC-AGI-3 games and ended it as a digital baby: an agent that learns language as an infant does, from a caregiver and from its own perception, with a language model as the parent and never the brain. The first chat asks what that requires of the wiring. An association, red with rose, can only be learned where the signals that carry it meet, and in the brain they meet only on a shared neuron, usually in a hub that evolution builds.</p>
  <p><b>The numbers are not the order to read them in.</b> The chats are numbered as they were published. In time, the second began first: its turn from game agent to digital baby (${B(h, 4)}) came on 17 November, the first chat was held just after it, and the second chat&rsquo;s design of the womb (${B(h, 6)}) takes up the first chat&rsquo;s last answer. So the order here interleaves them: the turn, then the wiring, then the womb.</p>
  <p><b>Where they end, in one line.</b> CHARITH will learn its own body in a simulated womb before it hears a word; when the second chat ended, whether the womb taught the body map anything that spontaneous activity alone does not was still being tested.</p>`,

  question: {
    lbl: 'The question the two chats share',
    big: 'What must a machine have before it can learn its first word?',
    more: h => `
  <p><b>Two answers.</b> The second chat answers from development: a few built-in core systems, a caregiver who attends to what the child attends to, and a body learned before birth. The first answers from the wiring: a place where the signals of a word and of its thing can meet, which in the brain is a shared neuron and in a language model is everywhere at once.</p>`,
  },

  howto: h => `Each chat is one page in numbered blocks: H1&ndash;H12 in the first, B1&ndash;B12 in the second. Every block link here goes straight to that block, and the times beside them are for the block alone. Both pages mark claims with the chat&rsquo;s own evidence labels, from <i>established</i> to <i>overclaimed</i>; ${h.mark('opt', 'optional')} marks blocks that can be left for later.`,

  atlas: {
    title: 'The two pages at a glance',
    lede: 'In the order they are numbered. Section 01 gives the order to read them in.',
    groups: [
      { rows: [
        { slug: RR, label: 'The Red Rose and the Shared Membrane', sub: 'Chat 1 &middot; Hebbian learning and synaptic convergence &middot; H1&ndash;H12',
          line: 'An association can only be learned where the signals that carry it meet. In a language model every word meets every other; in the brain they meet only on a shared neuron, usually in a hub that evolution builds. That difference is a design constraint the digital baby inherits.' },
        { slug: GA, label: 'From Game Agent to Digital Baby', sub: 'Chat 2 &middot; AlphaGo, core knowledge and the womb &middot; B1&ndash;B12', hot: true,
          line: 'People build concepts from a few core systems and a caregiver, not from frozen text, so the language model became the parent and the first stage a womb in which CHARITH learns its body before it hears a word.' },
      ] },
    ],
  },

  sections: [
    {
      id: 'flow', title: 'The reading order, and why',
      html: h => `
<p class="lede">Three movements: the turn, the wiring, the womb.</p>
${h.lanes([
  { cls: 'a', hd: 'I &middot; The turn &mdash; chat 2, B1&ndash;B5', nodes: [
    { n: 1, slug: GA, hash: 'b1', t: 'B1&ndash;B2 &middot; From game agent to concepts', read: rb(1, 2), d: `How DeepMind&rsquo;s game players differ from CHARITH, and what the books say about learning and using concepts.` },
    { n: 2, slug: GA, hash: 'b3', t: 'B3 &middot; Core knowledge', read: rb(3), d: `What humans know without being taught, and how to build it in.` },
    { n: 3, slug: GA, hash: 'b4', t: 'B4 &middot; The turn', read: rb(4), hot: true, d: `The decision of 17 November: abandon the game, and learn words inside perception, with the language model as parent.` },
    { n: 4, slug: GA, hash: 'b5', t: 'B5 &middot; The self and the womb', read: rb(5), d: `How a sense of self is held in place, and what an unborn brain stores and carries forward.` },
  ] },
  { cls: 'b', hd: 'II &middot; The wiring &mdash; chat 1, H1&ndash;H10', nodes: [
    { n: 5, slug: RR, hash: 'h1', t: 'H1 &middot; Where an association can be learned', read: rh(1), hot: true, d: `The red rose: what must be true of the wiring before two things can be learned together.` },
    { n: 6, slug: RR, hash: 'h2', t: 'H2&ndash;H3 &middot; New connections, and light from sound', read: rh(2, 3), d: `How spines grow, and what makes one area visual and another auditory.` },
    { n: 7, slug: RR, hash: 'h5', t: 'H5&ndash;H7 &middot; Maps, genes and memory', read: rh(5, 6, 7), d: `Binding colour and shape, the limits genes set, and what a memory is when the blood stops.` },
    { n: 8, slug: RR, hash: 'h8', t: 'H8&ndash;H10 &middot; The shared third neuron, and Hebb in machines', read: rh(8, 9, 10), d: `The hubs that make a meeting possible, how something new is understood, and the machine-learning rules closest to Hebb&rsquo;s.` },
  ] },
])}
${h.lanes([
  { cls: 'c', hd: 'III &middot; The womb &mdash; chat 2, B6&ndash;B10', nodes: [
    { n: 9, slug: GA, hash: 'b6', t: 'B6 &middot; Designing Stage 0', read: rb(6), d: `A womb for CHARITH, and the learners chosen for it. Question 46 here takes up the last answer of H10.` },
    { n: 10, slug: GA, hash: 'b7', t: 'B7 &middot; Running Stage 0', read: rb(7), hot: true, d: `A failed central result, its diagnosis and fix, a harder control, and the test that would decide whether the womb taught anything.` },
    { n: 11, slug: GA, hash: 'b8', t: 'B8&ndash;B9 &middot; What makes humans human, and the opposite bet', read: rb(8, 9), d: `A report on the field, and Blaise Ag&uuml;era y Arcas&rsquo;s view of AI, which runs the other way.` },
    { n: 12, slug: GA, hash: 'b10', t: 'B10 &middot; What the chat decided', read: rb(10), d: `Every decision the conversation reached, and where each stood at its end.` },
  ] },
], true)}
<p><b>Why interleave them?</b> Read by number, the first chat answers a question about neurons before you know why a digital baby needs the answer, and the second chat&rsquo;s womb design quotes a conversation you have not yet read. Read in this order, H1&ndash;H10 is the neuroscience the turn in ${B(h, 4)} calls for, and ${B(h, 6)} picks it up where H10 leaves off.</p>
<p><b>What can wait.</b> ${h.mark('opt', 'optional')} ${H(h, 4)}, the reading list and the two research reports; the tables headed &ldquo;working steps&rdquo; in the second chat, which summarise messages that only moved the work along; and the further reading at the end of each page (${h.a(RR, 'H11', 'reading')}, ${h.a(GA, 'B11', 'reading')}).</p>`,
    },
    {
      id: 'routes', title: 'Three routes, by the time you have',
      html: h => `
<p class="lede">Times are worked out from the blocks themselves.</p>
${h.routes([
  { cls: 's1', h: 'The short route', sub: 'Why a baby, and what it needs',
    steps: [
      `${B(h, 4, 'B4 The turn')}`,
      `${H(h, 1, 'H1 Where an association can be learned')}`,
      `${H(h, 8, 'H8 The shared third neuron')}`,
      `${B(h, 7, 'B7 Running Stage 0')}`,
      `${B(h, 10, 'B10 What the chat decided')}`,
    ],
    read: [...rb(4), ...rh(1, 8), ...rb(7, 10)] },
  { cls: 's2', h: 'The argument', sub: 'The three movements, without the side roads',
    steps: [
      `${B(h, 3)}, ${B(h, 4)}, ${B(h, 5)}`,
      `${H(h, 1)}, ${H(h, 3)}, ${H(h, 5)}, ${H(h, 8)}, ${H(h, 10)}`,
      `${B(h, 6)}, ${B(h, 7)}, ${B(h, 10)}`,
    ],
    read: [...rb(3, 4, 5), ...rh(1, 3, 5, 8, 10), ...rb(6, 7, 10)] },
  { cls: 's3', h: 'Both chats whole', sub: 'In the interleaved order',
    d: 'Chat 2 to the end of B5, then chat 1, then chat 2 from B6.',
    steps: [
      `${h.a(GA, 'Chat 2, B1&ndash;B5', 'b1')}`,
      `${h.a(RR, 'Chat 1, H1&ndash;H12', 'h1')}`,
      `${h.a(GA, 'Chat 2, B6&ndash;B12', 'b6')}`,
    ],
    read: [RR, GA] },
])}`,
    },
    {
      id: 'threads', title: 'Four threads that run through both chats',
      html: h => `
<p class="lede">The places where one chat answers the other.</p>
${h.table([['Thread', '18%'], ['Where it appears', '46%'], ['Its sharpest statement', '']], [
  [`<b>Where things meet</b>`,
   `${H(h, 1)} (the red rose); ${H(h, 8)} (the shared third neuron and its hubs); ${H(h, 10)} (Hebb in machines); ${B(h, 6)} (one three-factor gate through every stage, question 46)`,
   `In a language model every word already meets every other word; in the brain they meet only on a shared neuron (${h.a(RR, 'chat 1')}).`],
  [`<b>Built in, or learned</b>`,
   `${H(h, 3)} (what makes an area visual); ${H(h, 6)} (genes, twins and the window); ${B(h, 3)} (core knowledge); ${B(h, 4)} (the turn)`,
   `People start from a few core systems and a caregiver, not from frozen text (${B(h, 4)}).`],
  [`<b>Body before words</b>`,
   `${H(h, 5)} (maps and binding); ${B(h, 5)} (what birth hands on); ${B(h, 6)} and ${B(h, 7)} (the body map in the womb)`,
   `The body map learned postures, &ldquo;arm near face&rdquo;, not parts, because womb touch was too rare and too scattered (${B(h, 7)}).`],
  [`<b>What counts as a result</b>`,
   `the evidence labels on both pages; ${B(h, 7)} (a failed result, reported); ${B(h, 10)} (report negative results, decide on held-out seeds); ${h.a(RR, 'H12', 'todo')} and ${h.a(GA, 'B12', 'todo')}`,
   `Decide learning on 20 held-out seeds, paired against the waves-only map (${B(h, 10)}).`],
])}`,
    },
    {
      id: 'found', title: 'Where the work stood at the end',
      html: h => `
<p class="lede">The decisions are the second chat&rsquo;s own (${B(h, 10)}); what remains is from the last block of each page.</p>
${h.table([['Decision or open item', '40%'], ['Where', '12%'], ['Status at the end', '']], [
  { hot: true, cells: [`Abandon the ARC-AGI-3 game for the digital baby; the language model is the parent, never the brain`, B(h, 4), `Adopted on 17 November; the project was rewritten around it.`] },
  [`Words learned inside perception and action, in a simulated nursery with a caregiver`, B(h, 4), `Adopted as milestone 1; whether a simulated nursery is enough is a bet still to test.`],
  [`A womb, Stage 0, before the nursery`, `${B(h, 5)}, ${B(h, 6)}`, `Adopted, and built in a separate repository.`],
  [`One three-factor gate through every stage`, B(h, 6), `Built as the modulator, with surprise modulation off until tested.`],
  { hot: true, cells: [`Does the womb teach the body map anything that spontaneous waves alone do not?`, B(h, 7), `Open: the first test failed, the womb was made more realistic, and the 20-seed held-out test had not yet run.`] },
  [`Design the nursery`, h.a(GA, 'B12', 'todo'), `Charith&rsquo;s call, starting with routines rather than object names.`],
  [`Check the sources`, `${h.a(RR, 'H12', 'todo')}, ${h.a(GA, 'B12', 'todo')}`, `Open: the book pages quoted in both chats, and the papers the second lists as reported, were not re-checked.`],
])}`,
    },
  ],

  map: {
    title: 'Both chats as a map',
    lede: 'Each branch is a movement; its leaves are the blocks that carry it. Click a node to open or close it. Drag to pan; hold Ctrl or &#8984; and scroll to zoom.',
    data: {
      t: 'Digital Baby', s: 'Two chats, read interleaved', c: 'root', ch: [
        { t: 'I · THE TURN', s: 'chat 2, B1–B5', c: 'c-kh', ch: [
          { t: 'Game players and concepts', s: 'B1–B2' },
          { t: 'Core knowledge', s: 'B3' },
          { t: 'Game agent to digital baby', s: '17 November · B4', c: 'c-key' },
          { t: 'The self and the womb', s: 'B5' },
        ] },
        { t: 'II · THE WIRING', s: 'chat 1, H1–H10', c: 'c-vl', ch: [
          { t: 'The red rose', s: 'where an association is learned · H1', c: 'c-key' },
          { t: 'Spines, senses, maps', s: 'H2–H5' },
          { t: 'Genes and memory', s: 'H6–H7' },
          { t: 'The shared third neuron', s: 'H8' },
          { t: 'Hebb in machines', s: 'H10' },
        ] },
        { t: 'III · THE WOMB', s: 'chat 2, B6–B10', c: 'c-fi', ch: [
          { t: 'Designing Stage 0', s: 'takes up H10 · B6' },
          { t: 'A failed result, and a fix', s: 'B7', c: 'c-neg' },
          { t: 'Humans, and the opposite bet', s: 'B8–B9' },
          { t: 'What was decided', s: 'B10' },
        ] },
        { t: 'STILL OPEN', s: 'at the end of the chats', c: 'c-neg', ch: [
          { t: 'Does the womb teach anything?', s: '20-seed test to run' },
          { t: 'Design the nursery', s: 'Charith’s call' },
          { t: 'Check the book pages', s: 'H12, B12' },
        ] },
      ],
    },
  },

  about: [
    '<b>Source</b>: the two pages published here, each the record of one chat in the claude.ai project &ldquo;DIGITAL BABY&rdquo;, November 2026. Every statement in this guide is taken from those pages; the guide adds the order, the routes and the cross-references.',
    '<b>Model page</b>: the reading order of the Descartes reviews, whose structure, styles and map engine this guide reuses.',
    '<b>Written</b> 2 December 2026. When a new chat is published in this corpus the build lists it at the foot of the table in section 00 until the guide places it.',
  ],
};
