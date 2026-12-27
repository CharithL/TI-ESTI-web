/**
 * The reading guide for World Model: seven pages on the HCWM experiments, each
 * in lettered blocks (A1… on the first page, G1… on the last). Rendered by
 * ../reading-guide.mjs, which works out the titles and reading times.
 */

const P = {
  a: '01-the-shape-of-a-world',
  b: '02-when-learning-pays',
  c: '03-self-or-world',
  d: '04-which-controller-is-me',
  f: '05-choosing-what-to-check',   // blocks E1–E5; ids start with f, because experiment anchors use e…
  g: '06-repairing-a-belief',       // blocks F1–F4
  h: '07-a-copy-or-a-model',        // blocks G1–G6
};
const LETTER = { a: 'A', b: 'B', c: 'C', d: 'D', f: 'E', g: 'F', h: 'G' };
/** a link to one block, e.g. K(h, 'b3') → B3 */
const K = (h, id, text = '') => h.a(P[id[0]], `${LETTER[id[0]]}${id.slice(1)}${text ? ' ' + text : ''}`, id);
const R = (...ids) => ids.map(id => `${P[id[0]]}#${id}`);

export default {
  card: {
    title: 'The reading order',
    sub: 'Seven pages in the order the questions grew, three shorter routes, the terms explained, and where each question stands.',
    blurb: 'A guide to the seven pages: the order, the short routes, the terms, and where every question stands.',
  },
  head: {
    title: 'The reading order — World Model',
    description: 'A reading guide to the World Model pages: how the HCWM experiments follow from one another, three routes through them, the terms they use, and where each question stands.',
  },
  eyebrow: 'Reading guide &middot; World Model &middot; the HCWM experiments',
  h1: 'World Model',
  sub: 'Seven pages on one question: how much of its world, and of itself, can a very simple learner come to know?',
  prov: [
    ['Repository', '<a href="https://github.com/CharithL/World-model">CharithL/World-model</a>, 14&ndash;17 December 2026'],
    ['Pages', '{pages} parts, in the order of the series'],
    ['Covers', 'HCWM 0.x to 3.45E-Z'],
    ['Reading time', 'About {time} for all seven'],
  ],

  abstract: h => `
  <p>The experiments begin with small networks that learn by strengthening connections, and ask what such a network can find out about a world it can see and push. They go on to agents bred only for survival, then to agents that might notice their own mistakes, and end with a single sharp question: does an agent know that its memory is a memory, something that can be false?</p>
  <p><b>The numbers and the order.</b> The version numbers follow the order in which the experiments were made. Parts 1 and 2 share the versions from 0.x to 1.9 between them, by subject: the world first, then the worth of learning. From Part 3 on, the pages and the numbers run together.</p>
  <p><b>Where it ends, in one line.</b> Simple learners can track, doubt, check and repair, and for every one of them so far a simpler rule, or an outsider with the same information, does as well.</p>`,

  question: {
    lbl: 'The question the pages share',
    big: 'When an agent behaves as if it knew itself, what else could explain it?',
    more: h => `
  <p><b>Why this one.</b> The early pages ask whether a learner succeeds. After ${K(h, 'c2')} the series asks something harder of every success: what is the cheapest thing that would have succeeded too? A count of votes, a one-bit memory, a copy, a table, a bystander. The answer is nearly always that something would, and the next experiment is built to rule it out.</p>`,
  },

  howto: h => `Each page is in lettered blocks, A1 to A4 on the first and G1 to G6 on the last, and links here go straight to a block. Each experiment opens with its question, a label for its outcome, and a link to its code and results. ${h.mark('opt', 'optional')} marks blocks that can wait.`,

  atlas: {
    title: 'The seven pages at a glance',
    lede: 'In the order to read them.',
    groups: [
      { label: 'Learning a world', rows: [
        { slug: P.a, sub: 'HCWM 0.x to 1.7 &middot; A1&ndash;A4', line: 'A copy of one&rsquo;s own movement separates what watching cannot: 83.53% right against 33.94%.' },
        { slug: P.b, sub: 'HCWM 0.4 to 1.9 &middot; B1&ndash;B5', hot: true, line: 'Learning pays when birth cannot know the answer. Then outcome-gated synapses add 43 steps to a life of 64.' },
      ] },
      { label: 'Watching oneself', rows: [
        { slug: P.c, sub: 'HCWM 2.0 to 2.3 &middot; C1&ndash;C5', hot: true, line: 'Before asking whether an agent can tell itself from the world, check that the evidence could tell anyone.' },
        { slug: P.d, sub: 'HCWM 3.2R to 3.32 &middot; D1&ndash;D5', line: 'Predicting ordinary events teaches a network who is acting; payoff barely does. Knowing it hardly helps.' },
        { slug: P.f, sub: 'HCWM 3.33 to 3.44 &middot; E1&ndash;E5', line: 'Two false memories that agree look exactly like the truth. Only a test by another route can expose them.' },
      ] },
      { label: 'Beliefs that can be false', rows: [
        { slug: P.g, sub: 'HCWM 3.45A to D &middot; F1&ndash;F4', line: 'A learner can mend the one part of a belief that broke, but finds it late, and reviewing its own past repairs did not help.' },
        { slug: P.h, sub: 'HCWM 3.45E-A to E-Z &middot; G1&ndash;G6', hot: true, line: 'Twenty-six attempts to tell a mind that models its memory from one that copies it. The question is still open.' },
      ] },
    ],
  },

  sections: [
    {
      id: 'flow', title: 'The reading order, and why',
      html: h => `
<p class="lede">Each page takes up a problem the one before it left.</p>
${h.lanes([
  { cls: 'a', hd: 'I &middot; Learning a world', nodes: [
    { n: 1, slug: P.a, t: 'The shape of a world', d: 'What can be learned by watching, what needs a push, and how little emerges when nothing is supplied.' },
    { n: 2, slug: P.b, t: 'When learning pays', hot: true, d: 'If structure must be supplied, can evolution supply it? Yes for learning gated by outcome. Not for a world model.' },
  ] },
  { cls: 'b', hd: 'II &middot; Watching oneself', nodes: [
    { n: 3, slug: P.c, t: 'Self or world?', hot: true, d: 'The first self-tests, the review that took them apart, and the rules every later study follows.' },
    { n: 4, slug: P.d, t: 'Which controller is me?', d: 'The question narrowed until evidence can answer it, and answered, and found to be worth little.' },
    { n: 5, slug: P.f, t: 'Choosing what to check', d: 'So give the agent something to do about it: checks it can buy, on its memory, its senses and its sums.' },
  ] },
])}
${h.lanes([
  { cls: 'c', hd: 'III &middot; Beliefs that can be false', nodes: [
    { n: 6, slug: P.g, t: 'Repairing a belief', d: 'From trusting a test more or less to relearning the part of it that changed.' },
    { n: 7, slug: P.h, t: 'A copy or a model?', hot: true, d: 'What would show that a memory is held as a memory, and how each proposed sign was matched by a cheaper rule.' },
  ] },
], true)}
<p><b>What can wait.</b> ${h.mark('opt', 'optional')} ${K(h, 'a3')}, on keeping track of objects; ${K(h, 'b1')}; ${K(h, 'd1')}, on moving a monitor from one network to another; and ${K(h, 'h5')}, on forecasting the effects of one&rsquo;s own learning. Nothing later depends on them.</p>`,
    },
    {
      id: 'routes', title: 'Three routes, by the time you have',
      html: h => `
<p class="lede">Times are worked out from the blocks themselves.</p>
${h.routes([
  { cls: 's1', h: 'The short route', sub: 'One result from each stage',
    steps: [K(h, 'a4', 'What did experience teach?'), K(h, 'b3', 'Learning gated by outcome'), K(h, 'c2', 'A question the evidence could not answer'), K(h, 'f1', 'Two false memories that agree'), K(h, 'h1', 'The question')],
    read: R('a4', 'b3', 'c2', 'f1', 'h1') },
  { cls: 's2', h: 'The self question', sub: 'Only the search for self-knowledge',
    steps: [`${K(h, 'c1')} to ${K(h, 'c5')}`, `${K(h, 'd4')}, ${K(h, 'd5')}`, `${K(h, 'f2')}, ${K(h, 'f5')}`, `${h.a(P.h, 'Part 7, whole')}`],
    read: [...R('c1', 'c2', 'c3', 'c4', 'c5', 'd4', 'd5', 'f2', 'f5'), P.h] },
  { cls: 's3', h: 'All seven', sub: 'In order',
    d: 'A page at a sitting is a comfortable pace.',
    steps: [`${h.a(P.a, 'Part 1')}, ${h.a(P.b, 'Part 2')}`, `${h.a(P.c, 'Part 3')}, ${h.a(P.d, 'Part 4')}, ${h.a(P.f, 'Part 5')}`, `${h.a(P.g, 'Part 6')}, ${h.a(P.h, 'Part 7')}`],
    read: Object.values(P) },
])}`,
    },
    {
      id: 'terms', title: 'The terms',
      html: h => `
<p class="lede">The pages explain these where they first matter. They are gathered here for reference.</p>
${h.table([['Term', '24%'], ['What it means on these pages', '']], [
  ['<b>HCWM</b>', 'The repository&rsquo;s name for the whole series. A number such as 3.29 is one experiment.'],
  ['<b>Hebbian learning</b>', 'Strengthening a connection when the activity on both sides of it goes together. Outcome-gated learning adds a third factor: what happened next.'],
  ['<b>Ideal observer</b>', 'A calculation of the best anyone could do with the same evidence. If it cannot succeed, the experiment cannot show that an agent did.'],
  ['<b>Decoder</b>', 'An outside reader fitted by the experimenter to a network&rsquo;s inner activity. It can show that information is present. It cannot show that the network uses it.'],
  ['<b>State transplant</b>', 'Replacing a network&rsquo;s inner state with one from another history while everything visible stays the same. If behaviour follows the transplant, the state was doing the work.'],
  ['<b>Never-true memory</b>', 'A stored value that the world never had. No knowledge of the world&rsquo;s history can predict what a reader of that memory will do.'],
  ['<b>First-order rule</b>', 'A rule that uses contents, such as <i>copy the memory</i>, without representing that they are contents of a memory.'],
  ['<b>Level 8</b>', 'The repository&rsquo;s label for treating one&rsquo;s own memory as a representation that can be false. Recorded as unresolved.'],
  ['<b>Level 9</b>', 'Its label for an independently emerged, integrated model of oneself. Recorded as unverified.'],
])}`,
    },
    {
      id: 'method', title: 'How the experiments are run',
      html: h => `
<p class="lede">The habits grew during the series. By the last pages all of them are in force.</p>
${h.chain([
  { t: 'Calculate before building', d: `Work out what an ideal agent would gain. If it is too little, do not run the study, as with 3.40A in ${K(h, 'f3')} and E-H in ${K(h, 'h3')}.` },
  { t: 'Publish the plan first', d: 'The question, the controls, the thresholds and the code go to GitHub before anything is run.' },
  { t: 'Build the cheapest rival', d: `A count, a one-bit memory, a copy, a table, a passive observer. ${K(h, 'c3')} shows why: a one-bit trick beat the ideal observer on a carelessly built test.` },
  { t: 'Change the inside and watch', d: `A correct answer is not enough. The state must be shown to drive the choice (${K(h, 'd4')}, ${K(h, 'h6')}).` },
  { t: 'Keep every failure', d: `Missed tests stay missed, even when the test turns out to be at fault, as in ${K(h, 'f4')}. An overclaim is withdrawn in public, as with E-R in ${K(h, 'h5')}.`, gold: true },
  { t: 'Run it twice', d: 'A second run must reproduce the first, file for file.' },
])}`,
    },
    {
      id: 'found', title: 'Where each question stands',
      html: h => `
<p class="lede">As of 17 December 2026, the last day of work covered here.</p>
${h.table([['Question', '40%'], ['Where', '10%'], ['Status', '']], [
  [`Can local learning recover hidden causes?`, `${K(h, 'a1')}, ${K(h, 'a2')}`, `Yes in small worlds, when the agent can act on them and knows its own commands. Watching alone leaves some causes undecidable.`],
  { hot: true, cells: [`When is learning during life worth having?`, K(h, 'b3'), `When the answer differs from one life to the next. The strongest of the early results.`] },
  [`Does survival alone produce a world model?`, K(h, 'b2'), `Not here. Survival rose and no model of the hidden world was found.`],
  [`Can an agent tell a fault in itself from one outside?`, `${K(h, 'c2')}, ${K(h, 'f5')}`, `It can tell earlier from later in a chain. Nothing in the evidence marks a stage as its own.`],
  [`Can it learn who is acting without being told?`, K(h, 'd4'), `Yes, by predicting ordinary events. A simple counter does nearly as well.`],
  [`Can it learn when to stop trusting a test?`, K(h, 'f3'), `Yes, once it can suspect that the test only repeats what it knows. It is slow to trust again.`],
  [`Can it repair one part of a belief?`, `${K(h, 'g3')}, ${K(h, 'g4')}`, `Often, but late, and poorly when the change is subtle.`],
  { hot: true, cells: [`Does it treat its memory as something that can be false?`, h.a(P.h, 'Part 7'), `Open. The next proposed study, E-AA, had not been run.`] },
])}`,
    },
  ],

  map: {
    title: 'The series as a map',
    lede: 'Each branch is a page; its leaves are the blocks. Click a node to open or close it. Drag to pan; hold Ctrl or &#8984; and scroll to zoom.',
    data: {
      t: 'World Model', s: 'the HCWM experiments', c: 'root', ch: [
        { t: 'THE SHAPE OF A WORLD', s: 'Part 1 · 0.x–1.7', c: 'c-kh', ch: [
          { t: 'Causes', s: 'A1' }, { t: 'Unlabelled senses', s: 'A2' }, { t: 'Unseen objects', s: 'A3' },
          { t: 'Was it the object, or me?', s: '83.53% against 33.94% · A4', c: 'c-key' },
        ] },
        { t: 'WHEN LEARNING PAYS', s: 'Part 2 · 0.4–1.9', c: 'c-kh', ch: [
          { t: 'Tuning a memory', s: 'B1' }, { t: 'Survival, no model', s: 'B2', c: 'c-neg' },
          { t: 'Learning gated by outcome', s: '+43 steps · B3', c: 'c-key' }, { t: 'Transfer', s: 'B4' }, { t: 'Paying to know', s: 'B5' },
        ] },
        { t: 'SELF OR WORLD?', s: 'Part 3 · 2.0–2.3', c: 'c-vl', ch: [
          { t: 'Dissenting votes', s: 'C1' }, { t: 'A question no one could answer', s: 'C2', c: 'c-neg' },
          { t: 'A fault made visible', s: 'C3' }, { t: 'Which signal to add', s: 'C4' }, { t: 'Predicting one’s answer', s: 'C5' },
        ] },
        { t: 'WHICH CONTROLLER IS ME?', s: 'Part 4 · 3.2R–3.32', c: 'c-vl', ch: [
          { t: 'A monitor and its maps', s: 'D1' }, { t: 'Who is acting', s: 'D2' }, { t: 'Opposite reactions', s: 'D3' },
          { t: 'Learning by predicting', s: '86.48%, no labels · D4', c: 'c-key' }, { t: 'Why it stopped', s: 'D5', c: 'c-neg' },
        ] },
        { t: 'CHOOSING WHAT TO CHECK', s: 'Part 5 · 3.33–3.44', c: 'c-vl', ch: [
          { t: 'Agreeing false memories', s: 'E1', c: 'c-key' }, { t: 'Where the fault lies', s: 'E2' }, { t: 'When a test fails', s: 'E3' },
          { t: 'A new task', s: 'E4' }, { t: 'Do the sum again', s: 'E5' },
        ] },
        { t: 'REPAIRING A BELIEF', s: 'Part 6 · 3.45A–D', c: 'c-fi', ch: [
          { t: 'Wrong in one place', s: 'F1' }, { t: 'Is it worth finding?', s: 'F2' }, { t: 'Discover, store, reuse', s: '26 of 32 · F3' },
          { t: 'Correcting the correction', s: 'F4' },
        ] },
        { t: 'A COPY OR A MODEL?', s: 'Part 7 · 3.45E-A–Z', c: 'c-fi', ch: [
          { t: 'The question', s: 'G1', c: 'c-key' }, { t: 'Finding and using memory', s: 'G2' }, { t: 'Which copy is read?', s: 'G3' },
          { t: 'Counterexamples', s: 'G4', c: 'c-neg' }, { t: 'Predicting one’s change', s: 'G5' }, { t: 'Looking inside', s: 'one bit suffices · G6' },
        ] },
      ],
    },
  },

  about: [
    '<b>What this is.</b> A guide written for the site to seven pages that summarise the experiments in <a href="https://github.com/CharithL/World-model">CharithL/World-model</a>. The experiments are Charith&rsquo;s; the summaries and this guide were written on 27 December 2026 from the repository&rsquo;s published plans, results and review.',
    '<b>What it covers.</b> The repository as it stood on 17 December 2026, on the branch <code>hcwm-23</code>. The studies after 3.21 were on that branch and not yet on <code>main</code>.',
    '<b>What was not done.</b> No simulation was rerun for these pages, and the repository&rsquo;s background reports are not summarised here.',
  ],
};
