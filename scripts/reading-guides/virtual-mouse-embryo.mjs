/**
 * The reading guide for the Virtual Mouse Embryo: three research notes on the
 * whisker map, each one page of numbered blocks (W1–W7, R1–R6, S1–S5). Rendered
 * by ../reading-guide.mjs. They are read in the order they are numbered. When
 * the score is published, sections 03 and the map's last branch need a new line.
 */

const WL = '01-the-whisker-and-the-lip';
const BR = '02-only-where-it-has-a-branch';
const SO = '03-score-once';
const W = (h, n, text) => h.a(WL, text ?? `W${n}`, `w${n}`);
const R = (h, n, text) => h.a(BR, text ?? `R${n}`, `r${n}`);
const S = (h, n, text) => h.a(SO, text ?? `S${n}`, `s${n}`);
const rw = (...ns) => ns.map(n => `${WL}#w${n}`);
const rr = (...ns) => ns.map(n => `${BR}#r${n}`);
const rs = (...ns) => ns.map(n => `${SO}#s${n}`);

export default {
  card: {
    title: 'The reading order',
    sub: 'The three notes on the whisker map in order, with a short route through them, the threads they share, and where the test stands.',
    blurb: 'A guide to the three notes: the order, a short route, the threads, and what is still open.',
  },
  head: {
    title: 'The reading order — Virtual Mouse Embryo',
    description: 'A reading guide to the three Virtual Mouse Embryo notes on the whisker map: how to read them, a short route, the threads they share, and where the test stands.',
  },
  eyebrow: 'Reading guide &middot; Virtual Mouse Embryo &middot; three research notes',
  h1: 'Virtual Mouse Embryo',
  sub: 'Three notes on one border in a mouse&rsquo;s brain: what fixes it in real mice, the rule that might explain it, and the test that will decide',
  prov: [
    ['Project', 'The public repository Virtual-Mouse-embryo, begun on 22 December 2026'],
    ['Pages', '{pages} notes, one page each'],
    ['Stage', 'Tuned, and predictions frozen; no score published on 27 December 2026'],
    ['Reading time', 'About {time} for all three'],
  ],

  abstract: h => `
  <p>The project grows a small piece of a mouse&rsquo;s brain wiring from a rule, and asks whether it is the right rule. It begins with one border on the brain&rsquo;s map of the face. Destroy a mouse&rsquo;s main whiskers five days before birth, and the area of the upper lip takes over their space. Destroy them at birth, and it does not. Yet the borders between the rows of whiskers go on moving for several days.</p>
  <p><b>The proposed rule</b> is that a nerve fibre can win ground only where it already has a branch. Once two inputs have pulled apart, their border is fixed, and no date for that is written anywhere. Three rivals have been given the same chance. Two of them put a date in place of the rule.</p>
  <p><b>Where it stands, in one line.</b> The predictions were frozen on 22 December, and the score that decides between the four models had not been published when this guide was written (${S(h, 1)}).</p>`,

  question: {
    lbl: 'The question the three notes share',
    big: 'Why does a border in the brain stop moving: because a day has come, or because there is nothing left to fight over?',
    more: h => `
  <p><b>What would settle it.</b> Two borders on the same map close at different times (${W(h, 4)}). A rule about overlap might give both times without being told either. A date has to be told, and one date does not fit both (${W(h, 6)}).</p>`,
  },

  howto: h => `Each note is one page in numbered blocks: W1&ndash;W7 on the mice, R1&ndash;R6 on the rule and S1&ndash;S5 on the test. Every block link here goes straight to that block, and the times beside them are for the block alone. Ages are written as in the papers: E14 is the fourteenth day of the embryo, a mouse is born at about E19, and P0 is the day of birth. ${h.mark('opt', 'optional')} marks blocks that can be left for later.`,

  atlas: {
    title: 'The three pages at a glance',
    lede: 'In the order they are numbered, which is also the order to read them in.',
    groups: [
      { rows: [
        { slug: WL, label: 'The Whisker and the Lip', sub: 'Note 1 &middot; what real mice show &middot; W1&ndash;W7',
          line: 'Lost before birth, the whiskers&rsquo; ground goes to the lip; lost at birth, it does not. The borders between rows of whiskers close later, a little each day. One closing date does not fit both.' },
        { slug: BR, label: 'Only Where It Has a Branch', sub: 'Note 2 &middot; the rule, its rivals and the tuning &middot; R1&ndash;R6', hot: true,
          line: 'A fibre can win ground only where it already has a branch, so a border sets itself once two inputs have pulled apart. Tuned on a normal mouse, the rule and two of its rivals come out level.' },
        { slug: SO, label: 'Score Once', sub: 'Note 3 &middot; the tests and where the work stands &middot; S1&ndash;S5',
          line: 'Five tests with pass marks set in advance, 1,120 frozen predictions and one scoring. The project&rsquo;s idea is supported only if it passes three of the tests and no rival does.' },
      ] },
    ],
  },

  sections: [
    {
      id: 'flow', title: 'The reading order, and why',
      html: h => `
<p class="lede">Three movements: the mice, the rule, the test.</p>
${h.lanes([
  { cls: 'a', hd: 'I &middot; The mice &mdash; note 1', nodes: [
    { n: 1, slug: WL, hash: 'w1', t: 'W1 &middot; A face drawn on the brain', read: rw(1), d: `Whiskers, barrels, and the border between the pad and the lip.` },
    { n: 2, slug: WL, hash: 'w2', t: 'W2&ndash;W3 &middot; Before birth, and at birth', read: rw(2, 3), hot: true, d: `The same injury five days apart, and two different maps.` },
    { n: 3, slug: WL, hash: 'w4', t: 'W4 &middot; One row at a time', read: rw(4), hot: true, d: `An experiment of 1976, and a second border that closes later.` },
    { n: 4, slug: WL, hash: 'w5', t: 'W5 &middot; The waves', read: rw(5), d: `What makes the barrels does not set the border.` },
    { n: 5, slug: WL, hash: 'w6', t: 'W6 &middot; A date, or a rule?', read: rw(6), hot: true, d: `The project&rsquo;s question, and the authors&rsquo; own answer.` },
  ] },
  { cls: 'b', hd: 'II &middot; The rule &mdash; note 2', nodes: [
    { n: 6, slug: BR, hash: 'r1', t: 'R1 &middot; The rule', read: rr(1), hot: true, d: `Four steps, with no date in any of them.` },
    { n: 7, slug: BR, hash: 'r2', t: 'R2 &middot; Two stages', read: rr(2), d: `The thalamus first, then the cortex, and the forces on every branch.` },
    { n: 8, slug: BR, hash: 'r3', t: 'R3 &middot; Three rivals', read: rr(3), d: `One without the thalamus, and two with a date.` },
    { n: 9, slug: BR, hash: 'r4', t: 'R4&ndash;R5 &middot; The tuning', read: rr(4, 5), d: `A fit to a normal mouse, and why that is not a result.` },
  ] },
])}
${h.lanes([
  { cls: 'c', hd: 'III &middot; The test &mdash; note 3', nodes: [
    { n: 10, slug: SO, hash: 's1', t: 'S1 &middot; The order of the work', read: rs(1), hot: true, d: `Six steps, and which of them are done.` },
    { n: 11, slug: SO, hash: 's2', t: 'S2 &middot; Five tests', read: rs(2), d: `What each asks of the model, and its pass mark.` },
    { n: 12, slug: SO, hash: 's3', t: 'S3 &middot; What would count', read: rs(3), hot: true, d: `Three endings: supported, failed, or not told apart.` },
    { n: 13, slug: SO, hash: 's4', t: 'S4 &middot; The weaknesses', read: rs(4), d: `The project&rsquo;s own list of what could be wrong with the test.` },
  ] },
], true)}
<p><b>Why this order?</b> The rule makes sense only against the two closing times in ${W(h, 4)}, and the pass marks in ${S(h, 2)} are those same facts turned into tests. Read the mice first, and the rest follows.</p>
<p><b>What can wait.</b> ${h.mark('opt', 'optional')} ${W(h, 5)}, if you are not concerned with the waves; the table of forces in ${R(h, 2)}; and the last block of each page, which lists what is still to do.</p>`,
    },
    {
      id: 'routes', title: 'Three routes, by the time you have',
      html: h => `
<p class="lede">Times are worked out from the blocks themselves.</p>
${h.routes([
  { cls: 's1', h: 'The short route', sub: 'The puzzle, the rule, and where it stands',
    steps: [
      `${W(h, 2, 'W2 Taken away before birth')}`,
      `${W(h, 3, 'W3 Taken away at birth')}`,
      `${R(h, 1, 'R1 The rule')}`,
      `${S(h, 1, 'S1 The order of the work')}`,
    ],
    read: [...rw(2, 3), ...rr(1), ...rs(1)] },
  { cls: 's2', h: 'The argument', sub: 'Everything the test depends on',
    steps: [
      `${W(h, 1)}, ${W(h, 2)}, ${W(h, 3)}, ${W(h, 4)}, ${W(h, 6)}`,
      `${R(h, 1)}, ${R(h, 3)}, ${R(h, 5)}`,
      `${S(h, 1)}, ${S(h, 2)}, ${S(h, 3)}`,
    ],
    read: [...rw(1, 2, 3, 4, 6), ...rr(1, 3, 5), ...rs(1, 2, 3)] },
  { cls: 's3', h: 'All three whole', sub: 'In the order they are numbered',
    steps: [
      `${h.a(WL, 'Note 1, W1&ndash;W7', 'w1')}`,
      `${h.a(BR, 'Note 2, R1&ndash;R6', 'r1')}`,
      `${h.a(SO, 'Note 3, S1&ndash;S5', 's1')}`,
    ],
    read: [WL, BR, SO] },
])}`,
    },
    {
      id: 'threads', title: 'Four threads that run through the notes',
      html: h => `
<p class="lede">The places where one note answers another.</p>
${h.table([['Thread', '18%'], ['Where it appears', '46%'], ['Its sharpest statement', '']], [
  [`<b>Overlap</b>`,
   `${W(h, 1)} (the shared ground in the thalamus); ${R(h, 1)} (the rule); ${R(h, 4)} (a slope that becomes a step); ${S(h, 4)} (the overlap at birth that could sink the idea)`,
   `Once two inputs have pulled apart, the border between them stays where it is (${h.a(BR, 'note 2')}).`],
  [`<b>Two closing times</b>`,
   `${W(h, 3)} (the lip&rsquo;s border, by birth); ${W(h, 4)} (the rows, by P6); ${W(h, 6)} (why one date does not fit); ${S(h, 2)} (tests T2 and T5)`,
   `No ground was lost. It changed hands (${W(h, 4)}).`],
  [`<b>A fair chance for the rivals</b>`,
   `${W(h, 6)} (the authors&rsquo; own account); ${R(h, 3)} (the same tuning for all four); ${R(h, 5)} (three of them level); ${S(h, 3)} (the rival to watch)`,
   `A rival that is given a poor chance proves nothing (${R(h, 3)}).`],
  [`<b>What counts as a result</b>`,
   `${R(h, 5)} (a fit is not a result); ${S(h, 1)} (freeze, then score once); ${S(h, 3)} (three endings); ${S(h, 4)} (the weaknesses, written first)`,
   `A normal mouse cannot tell a rule from a date (${R(h, 5)}).`],
])}`,
    },
    {
      id: 'found', title: 'Where the work stood on 27 December',
      html: h => `
<p class="lede">From the public repository, at the commit of 22 December 2026.</p>
${h.table([['Step or open item', '40%'], ['Where', '12%'], ['Status', '']], [
  [`Write the tests and pass marks before any run`, S(h, 1), `Done on 22 December.`],
  [`Tune four models on a normal mouse`, `${R(h, 4)}, ${R(h, 5)}`, `Done. The project&rsquo;s model passed its gate. Two of the three rivals fit as well.`],
  [`Freeze the predictions in public`, S(h, 1), `Done on 22 December: 1,120 of them, half with one setting changed at a time.`],
  { hot: true, cells: [`Does the rule pass T1, T2 and T5, and does any rival?`, S(h, 3), `Not known. No score had been published.`] },
  [`Replace the values read by eye with the study&rsquo;s source data`, `${h.a(BR, 'R6', 'todo')}`, `Open.`],
  [`Test the days between E14 and birth`, `${h.a(WL, 'W7', 'todo')}, ${h.a(SO, 'S5', 'todo')}`, `Open. The model predicts them, and the project has no data to check them with.`],
  [`Brainstem, guidance molecules, scrambled fibres`, `${S(h, 4)}, ${h.a(SO, 'S5', 'todo')}`, `Left for a version 2, after the score.`],
])}`,
    },
  ],

  map: {
    title: 'The notes as a map',
    lede: 'Each branch is a movement; its leaves are the blocks that carry it. Click a node to open or close it. Drag to pan; hold Ctrl or &#8984; and scroll to zoom.',
    data: {
      t: 'Virtual Mouse Embryo', s: 'Three notes', c: 'root', ch: [
        { t: 'I · THE MICE', s: 'note 1, W1–W6', c: 'c-kh', ch: [
          { t: 'A face on the brain', s: 'pad, lip, barrels · W1' },
          { t: 'Lost before birth', s: 'the lip gains 34% · W2', c: 'c-key' },
          { t: 'Lost at birth', s: 'no border moves · W3', c: 'c-key' },
          { t: 'One row at a time', s: 'closing by P6 · W4', c: 'c-key' },
          { t: 'The waves', s: 'barrels, not borders · W5' },
          { t: 'A date, or a rule?', s: 'W6' },
        ] },
        { t: 'II · THE RULE', s: 'note 2, R1–R5', c: 'c-vl', ch: [
          { t: 'Only where it has a branch', s: 'R1', c: 'c-key' },
          { t: 'Thalamus, then cortex', s: 'R2' },
          { t: 'Three rivals', s: 'one without the relay, two dates · R3' },
          { t: 'A normal mouse', s: 'three models level · R4–R5' },
        ] },
        { t: 'III · THE TEST', s: 'note 3, S1–S4', c: 'c-fi', ch: [
          { t: 'Six steps', s: 'five done · S1' },
          { t: 'Five tests', s: 'three decide · S2–S3', c: 'c-key' },
          { t: 'Its own weaknesses', s: 'S4' },
        ] },
        { t: 'STILL OPEN', s: 'on 27 December', c: 'c-neg', ch: [
          { t: 'The score', s: 'not published' },
          { t: 'Better inputs', s: 'values read by eye' },
          { t: 'E16 to E18', s: 'no data' },
        ] },
      ],
    },
  },

  about: [
    '<b>Source</b>: the three pages published here, written from the project&rsquo;s public repository and the papers it cites. Every statement in this guide is taken from those pages; the guide adds the order, the routes and the cross-references.',
    '<b>Model page</b>: the reading order of the Descartes reviews, whose structure, styles and map engine this guide reuses.',
    '<b>Written</b> 27 December 2026. When a new note is published in this corpus the build lists it at the foot of the table in section 00 until the guide places it.',
  ],
};
