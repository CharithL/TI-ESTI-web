/**
 * The reading guide for Digital Baby: five research chats, each one page of
 * numbered blocks (H1–H13, B1–B12, P1–P6, G1–G7, N1–N8). Rendered by
 * ../reading-guide.mjs. The first two are best read interleaved: the second chat
 * began first, and its Stage 0 design builds on the first chat's last November
 * answer. The three of December follow in order.
 */

const RR = '01-the-red-rose-and-the-shared-membrane';
const GA = '02-from-game-agent-to-digital-baby';
const PX = '03-near-enough-to-excite';
const GR = '04-growing-a-brain';
const NG = '05-the-womb-the-nursery-and-the-gap';
const H = (h, n, text) => h.a(RR, text ?? `H${n}`, `h${n}`);
const B = (h, n, text) => h.a(GA, text ?? `B${n}`, `b${n}`);
const P = (h, n, text) => h.a(PX, text ?? `P${n}`, `p${n}`);
const G = (h, n, text) => h.a(GR, text ?? `G${n}`, `g${n}`);
const N = (h, n, text) => h.a(NG, text ?? `N${n}`, `n${n}`);
const rh = (...ns) => ns.map(n => `${RR}#h${n}`);
const rb = (...ns) => ns.map(n => `${GA}#b${n}`);
const rp = (...ns) => ns.map(n => `${PX}#p${n}`);
const rg = (...ns) => ns.map(n => `${GR}#g${n}`);
const rn = (...ns) => ns.map(n => `${NG}#n${n}`);

export default {
  card: {
    title: 'The reading order',
    sub: 'The five chats read in the order their ideas were formed, with a short route through them and what they left to do.',
    blurb: 'A guide to the five chats: the order, a short route, the threads, and what remains to do.',
  },
  head: {
    title: 'The reading order — Digital Baby',
    description: 'A reading guide to the five Digital Baby research chats: how to read them together, a short route, the threads they share, and what they left to do.',
  },
  eyebrow: 'Reading guide &middot; Digital Baby &middot; five research chats',
  h1: 'Digital Baby',
  sub: 'Five research chats on how CHARITH became a digital baby, what was built, and why the first path was closed, read in the order their ideas were formed rather than the order they are numbered',
  prov: [
    ['Project', 'The claude.ai project &ldquo;DIGITAL BABY&rdquo;, November and December 2026'],
    ['Pages', '{pages} chats, one page each'],
    ['Questions', '33 in the first chat, 75 messages in the second, and 29 more in the three of December'],
    ['Reading time', 'About {time} for all five'],
  ],

  abstract: h => `
  <p>CHARITH began as an agent built to play the ARC-AGI-3 games and became a digital baby: an agent that learns language as an infant does, from a caregiver and from its own perception, with a language model as the parent and never the brain. The second chat tells how the project turned. The first asks what that requires of the wiring: an association, red with rose, can only be learned where its signals meet, and in the brain they meet only on a shared neuron. The three chats of December test the wiring on a piece of human cortex, ask by what rules a brain grows, and tell what happened when the baby was built.</p>
  <p><b>The numbers are not quite the order to read them in.</b> The second chat began first: its turn from game agent to digital baby (${B(h, 4)}) came on 17 November, the first chat was held just after it, and the second chat&rsquo;s design of the womb (${B(h, 6)}) takes up the first chat&rsquo;s last answer of that month. So the order here interleaves those two: the turn, then the wiring, then the womb. Chats 3, 4 and 5 follow in order.</p>
  <p><b>Where they end, in one line.</b> The womb did teach CHARITH part of its body, and a nursery taught it a few words, but the two were never joined, so on 17 December Charith closed that path (${N(h, 6)}).</p>`,

  question: {
    lbl: 'The question the five chats share',
    big: 'What must a machine have before it can learn its first word?',
    more: h => `
  <p><b>Three answers.</b> From development (chats 2 and 4): a few built-in core systems, a body learned before birth, and a caregiver who attends to what the child attends to. From the wiring (chats 1 and 3): a place where the signals of a word and of its thing can meet. And from the building of it (chat 5): one learner that carries all of this through birth without being reset.</p>`,
  },

  howto: h => `Each chat is one page in numbered blocks: H1&ndash;H13 in the first, B1&ndash;B12 in the second, then P1&ndash;P6, G1&ndash;G7 and N1&ndash;N8. Every block link here goes straight to that block, and the times beside them are for the block alone. The first two pages mark claims with the chat&rsquo;s own evidence labels, from <i>established</i> to <i>overclaimed</i>; ${h.mark('opt', 'optional')} marks blocks that can be left for later.`,

  atlas: {
    title: 'The five pages at a glance',
    lede: 'In the order they are numbered. Section 01 gives the order to read them in.',
    groups: [
      { rows: [
        { slug: RR, label: 'The Red Rose and the Shared Membrane', sub: 'Chat 1 &middot; Hebbian learning and synaptic convergence &middot; H1&ndash;H13',
          line: 'An association can only be learned where the signals that carry it meet. In a language model every word meets every other; in the brain they meet only on a shared neuron, usually in a hub that evolution builds. That difference is a design constraint the digital baby inherits.' },
        { slug: GA, label: 'From Game Agent to Digital Baby', sub: 'Chat 2 &middot; AlphaGo, core knowledge and the womb &middot; B1&ndash;B12', hot: true,
          line: 'People build concepts from a few core systems and a caregiver, not from frozen text, so the language model became the parent and the first stage a womb in which CHARITH learns its body before it hears a word.' },
        { slug: PX, label: 'Near Enough to Excite', sub: 'Chat 3 &middot; Hebbian learning and synaptic proximity &middot; P1&ndash;P6',
          line: 'Hebb&rsquo;s rule assumes that cells are close, and the equations leave that out. Put back, on a network wired like a piece of human cortex, closeness makes learning local and definite; memory needs long-range links.' },
        { slug: GR, label: 'Growing a Brain', sub: 'Chat 4 &middot; the virtual fly, the monkey and the rules of growth &middot; G1&ndash;G7',
          line: 'A fly&rsquo;s brain can be copied and a monkey&rsquo;s cannot, so look for the rules that grow one. They come in three layers: genes, the brain&rsquo;s own activity, and experience.' },
        { slug: NG, label: 'The Womb, the Nursery and the Gap', sub: 'Chat 5 &middot; what was built, 9&ndash;17 December &middot; N1&ndash;N8', hot: true,
          line: 'The womb&rsquo;s final test, the nursery, the first words and a face to talk to, and the question that closed the path: why was nothing learned in the womb used after birth?' },
      ] },
    ],
  },

  sections: [
    {
      id: 'flow', title: 'The reading order, and why',
      html: h => `
<p class="lede">Five movements: the turn, the wiring, the womb, then the rules of growth and the building.</p>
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
${h.lanes([
  { cls: 'a', hd: 'IV &middot; The rules of growth &mdash; chats 3 and 4', nodes: [
    { n: 13, slug: RR, hash: 'h11', t: 'H11 &middot; What December added', read: rh(11), d: `Four routes to meaning, and how brains avoid the errors of machine learning.` },
    { n: 14, slug: PX, hash: 'p1', t: 'P1&ndash;P2 &middot; Closeness in the equations', read: rp(1, 2), d: `What the textbook rules leave out of Hebb, and three ways to put it back.` },
    { n: 15, slug: PX, hash: 'p3', t: 'P3&ndash;P5 &middot; A piece of human cortex', read: rp(3, 4, 5), hot: true, d: `The learning rules run on real human wiring: three tests, and what each showed.` },
    { n: 16, slug: GR, hash: 'g1', t: 'G1&ndash;G4 &middot; Copying a brain', read: rg(1, 2, 3, 4), d: `The virtual fly, the bee, and why a monkey is out of reach.` },
    { n: 17, slug: GR, hash: 'g5', t: 'G5&ndash;G6 &middot; Growing one', read: rg(5, 6), hot: true, d: `Find the rules instead: genes, the brain&rsquo;s own activity, and experience.` },
  ] },
  { cls: 'b', hd: 'V &middot; The building &mdash; chat 5', nodes: [
    { n: 18, slug: NG, hash: 'n1', t: 'N1&ndash;N2 &middot; What the womb taught', read: rn(1, 2), hot: true, d: `The answer to the question B7 left open.` },
    { n: 19, slug: NG, hash: 'n3', t: 'N3&ndash;N4 &middot; The nursery and first words', read: rn(3, 4), d: `A language model as parent, five words of shape and two of colour, and a benchmark that failed.` },
    { n: 20, slug: NG, hash: 'n5', t: 'N5&ndash;N6 &middot; A face, and the gap', read: rn(5, 6), hot: true, d: `How old CHARITH is, and why the path was closed.` },
    { n: 21, slug: NG, hash: 'n7', t: 'N7 &middot; Should it begin as an embryo?', read: rn(7), d: `A review that says no, and five experiments that could prove it wrong.` },
  ] },
], true)}
<p><b>Why interleave the first two?</b> Read by number, the first chat answers a question about neurons before you know why a digital baby needs the answer, and the second chat&rsquo;s womb design quotes a conversation you have not yet read. Read in this order, H1&ndash;H10 is the neuroscience the turn in ${B(h, 4)} calls for, and ${B(h, 6)} picks it up where H10 leaves off.</p>
<p><b>Why the last two movements in this order?</b> The three layers of ${G(h, 6)} are the plainest statement of what the womb was for, so read them before ${N(h, 6)}, where the middle layer turns out to be missing.</p>
<p><b>What can wait.</b> ${h.mark('opt', 'optional')} ${H(h, 4)}, the reading list and the two research reports; the tables headed &ldquo;working steps&rdquo; in the second chat, which summarise messages that only moved the work along; ${P(h, 5)} and ${G(h, 3)}; and the further reading at the end of the first two pages (${h.a(RR, 'H12', 'reading')}, ${h.a(GA, 'B11', 'reading')}).</p>`,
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
      `${G(h, 6, 'G6 Genes, activity and experience')}`,
      `${N(h, 2, 'N2 What the womb taught')}`,
      `${N(h, 6, 'N6 The gap')}`,
    ],
    read: [...rb(4), ...rh(1), ...rh(8), ...rg(6), ...rn(2, 6)] },
  { cls: 's2', h: 'The argument', sub: 'The five movements, without the side roads',
    steps: [
      `${B(h, 3)}, ${B(h, 4)}, ${B(h, 5)}`,
      `${H(h, 1)}, ${H(h, 3)}, ${H(h, 5)}, ${H(h, 8)}, ${H(h, 10)}`,
      `${B(h, 6)}, ${B(h, 7)}, ${B(h, 10)}`,
      `${P(h, 2)}, ${P(h, 4)}, ${G(h, 5)}, ${G(h, 6)}`,
      `${N(h, 2)}, ${N(h, 4)}, ${N(h, 6)}, ${N(h, 7)}`,
    ],
    read: [...rb(3, 4, 5), ...rh(1, 3, 5, 8, 10), ...rb(6, 7, 10), ...rp(2, 4), ...rg(5, 6), ...rn(2, 4, 6, 7)] },
  { cls: 's3', h: 'All five whole', sub: 'In the interleaved order',
    d: 'Chat 2 to the end of B5, then chat 1, then chat 2 from B6, then chats 3 to 5.',
    steps: [
      `${h.a(GA, 'Chat 2, B1&ndash;B5', 'b1')}`,
      `${h.a(RR, 'Chat 1, H1&ndash;H13', 'h1')}`,
      `${h.a(GA, 'Chat 2, B6&ndash;B12', 'b6')}`,
      `${h.a(PX, 'Chat 3', 'p1')}, ${h.a(GR, 'chat 4', 'g1')}, ${h.a(NG, 'chat 5', 'n1')}`,
    ],
    read: [RR, GA, PX, GR, NG] },
])}`,
    },
    {
      id: 'threads', title: 'Four threads that run through the chats',
      html: h => `
<p class="lede">The places where one chat answers another.</p>
${h.table([['Thread', '18%'], ['Where it appears', '46%'], ['Its sharpest statement', '']], [
  [`<b>Where things meet</b>`,
   `${H(h, 1)} (the red rose); ${H(h, 8)} (the shared third neuron and its hubs); ${H(h, 10)} (Hebb in machines); ${B(h, 6)} (one three-factor gate through every stage, question 46); ${P(h, 2)} and ${P(h, 4)} (closeness, and its limit); ${N(h, 4)} (the gate at work)`,
   `In a language model every word already meets every other word; in the brain they meet only on a shared neuron (${h.a(RR, 'chat 1')}).`],
  [`<b>Built in, or learned</b>`,
   `${H(h, 3)} (what makes an area visual); ${H(h, 6)} (genes, twins and the window); ${B(h, 3)} (core knowledge); ${B(h, 4)} (the turn); ${G(h, 6)} (three layers of growth); ${N(h, 7)} (what to give, what to let it learn)`,
   `People start from a few core systems and a caregiver, not from frozen text (${B(h, 4)}).`],
  [`<b>Body before words</b>`,
   `${H(h, 5)} (maps and binding); ${B(h, 5)} (what birth hands on); ${B(h, 6)} and ${B(h, 7)} (the body map in the womb); ${N(h, 2)} (what the womb taught); ${N(h, 6)} (the body map that was not used)`,
   `If the middle layer is skipped, or thrown away at birth, the plan loses one of its three parts (${G(h, 6)}).`],
  [`<b>What counts as a result</b>`,
   `the evidence labels in chats 1 and 2; ${B(h, 7)} (a failed result, reported); ${B(h, 10)} (report negative results, decide on held-out seeds); ${P(h, 4)} (a control that spoiled the easy reading); ${N(h, 2)} and ${N(h, 4)} (failures by one seed, and of a benchmark)`,
   `It beat chance on 15 of 20 seeds, and the mark set in advance was 16. By that rule it fails (${N(h, 2)}).`],
])}`,
    },
    {
      id: 'found', title: 'Where the work stood on 17 December',
      html: h => `
<p class="lede">The decisions of November are from ${B(h, 10)} and those of December from ${N(h, 6)}; what remains is from the last block of each page.</p>
${h.table([['Decision or open item', '40%'], ['Where', '12%'], ['Status at the end', '']], [
  { hot: true, cells: [`Abandon the ARC-AGI-3 game for the digital baby; the language model is the parent, never the brain`, B(h, 4), `Adopted on 17 November; the project was rewritten around it.`] },
  [`Words learned inside perception and action, in a simulated nursery with a caregiver`, B(h, 4), `Built (${N(h, 3)}, ${N(h, 4)}). A few words were learned; a live caregiver was not shown to beat a recording.`],
  [`A womb, Stage 0, before the nursery`, `${B(h, 5)}, ${B(h, 6)}`, `Adopted, and built in a separate repository.`],
  [`One three-factor gate through every stage`, B(h, 6), `Built. In the nursery only one of its three conditions, attending together, made a measurable difference (${N(h, 4)}).`],
  { hot: true, cells: [`Does the womb teach the body map anything that spontaneous waves alone do not?`, B(h, 7), `Yes, on 20 held-out seeds, though the body map itself missed its pass mark by one seed (${N(h, 2)}).`] },
  { hot: true, cells: [`Close the path in which the nursery baby is born blank`, N(h, 6), `Decided on 17 December. The next path must keep one learner, never reset, that hears sound and keeps its body.`] },
  [`Start from an embryo, or from a late fetus?`, N(h, 7), `The review says a late fetus, at 22 to 24 weeks. Not yet adopted.`],
  [`Give CHARITH needs, so that <i>want</i> and <i>no</i> mean something`, H(h, 11), `Charith&rsquo;s call.`],
  [`Check the sources`, `${h.a(RR, 'H13', 'todo')}, ${h.a(GA, 'B12', 'todo')}, ${h.a(PX, 'P6', 'todo')}`, `Open: the book pages quoted in the chats, and the papers listed as reported, were not re-checked.`],
])}`,
    },
  ],

  map: {
    title: 'The chats as a map',
    lede: 'Each branch is a movement; its leaves are the blocks that carry it. Click a node to open or close it. Drag to pan; hold Ctrl or &#8984; and scroll to zoom.',
    data: {
      t: 'Digital Baby', s: 'Five chats', c: 'root', ch: [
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
        { t: 'IV · THE RULES OF GROWTH', s: 'chats 3 and 4', c: 'c-vl', ch: [
          { t: 'Closeness in the equations', s: 'P1–P2' },
          { t: 'A piece of human cortex', s: 'P3–P5', c: 'c-key' },
          { t: 'Copying a brain', s: 'fly, bee, monkey · G1–G4' },
          { t: 'Genes, activity, experience', s: 'G5–G6', c: 'c-key' },
        ] },
        { t: 'V · THE BUILDING', s: 'chat 5', c: 'c-kh', ch: [
          { t: 'What the womb taught', s: 'N1–N2', c: 'c-key' },
          { t: 'The nursery and first words', s: 'N3–N4' },
          { t: 'A face, and an age', s: 'N5' },
          { t: 'The gap', s: 'path closed · N6', c: 'c-neg' },
          { t: 'Not an embryo', s: 'N7' },
        ] },
        { t: 'STILL OPEN', s: 'on 17 December', c: 'c-neg', ch: [
          { t: 'Choose the next path', s: 'Charith’s call' },
          { t: 'Build the womb’s hearing', s: 'sound, not letters' },
          { t: 'Does a live parent matter?', s: 'not yet shown' },
        ] },
      ],
    },
  },

  about: [
    '<b>Source</b>: the five pages published here, from the claude.ai project &ldquo;DIGITAL BABY&rdquo;, November and December 2026. The first four each record one chat; the fifth draws on several, and on the project&rsquo;s own records. Every statement in this guide is taken from those pages; the guide adds the order, the routes and the cross-references.',
    '<b>Model page</b>: the reading order of the Descartes reviews, whose structure, styles and map engine this guide reuses.',
    '<b>Written</b> 2 December 2026, extended 27 December 2026. When a new chat is published in this corpus the build lists it at the foot of the table in section 00 until the guide places it.',
  ],
};
