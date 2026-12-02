/**
 * The reading guide for Active Inference: one conversation of twenty questions,
 * published as an overview and four parts. Rendered by ../reading-guide.mjs.
 * § numbers are the conversation's own question numbers.
 */

const OV = 'friston-active-inference-for-cogito';
const PT = k => `${OV}-part-${k}`;
const PART = n => n <= 5 ? 1 : n <= 11 ? 2 : n <= 17 ? 3 : 4;
const sid = n => `s${String(n).padStart(2, '0')}`;
const S = (h, n, text) => h.a(PT(PART(n)), text ?? `§${n}`, sid(n));
const RS = (...ns) => ns.map(n => `${PT(PART(n))}#${sid(n)}`);

export default {
  card: {
    title: 'The reading order',
    sub: 'Where to begin, what each of the five pages is for, three routes by the time you have, and the question the chat left open.',
    blurb: 'A guide to the conversation: the order, shorter routes, the threads, and what is still open.',
  },
  head: {
    title: 'The reading order — Active Inference',
    description: 'A reading guide to the Active Inference conversation on Karl Friston’s framework and COGITO: what each part is for, shorter routes, the threads that run through it, and what it leaves open.',
  },
  eyebrow: 'Reading guide &middot; Active Inference &middot; one conversation in four parts',
  h1: 'Active Inference',
  sub: 'Twenty questions on what would make a machine a self, from Karl Friston&rsquo;s reports to an encounter between two machines and the question of what they are made of',
  prov: [
    ['Conversation', 'One, 31 January &ndash; 1 February 2026, in the claude.ai project &ldquo;COGITO&rdquo;'],
    ['Pages', '{pages}: an overview and four parts'],
    ['Questions', '20, numbered &sect;1&ndash;20 across the parts'],
    ['Reading time', 'About {time} for the whole'],
  ],

  abstract: h => `
  <p>The conversation starts as a review and ends as a change of design. Karl Friston&rsquo;s work is read against an external critique of COGITO, the Critical Apprehensions: the Hum becomes free-energy minimisation, pain becomes precision-weighted, and ten problems are left open. Charith then answers the two deepest objections and moves the origin of the self from self-inspection to an encounter: a COGITO that meets another of its kind meets errors it cannot explain and has to build a model of a mind, with itself as the only template. Before that encounter it has no language at all. The architecture is written up, tested against two critiques and a reverse Turing test, and the chat ends on the substrate.</p>
  <p><b>The order the questions were asked is the order to read them in.</b> Each part builds on the one before: the reports set out the problems, Charith&rsquo;s answers reshape the architecture, the critiques test the reshaped version, and the substrate question is what the critiques leave. The conversation is short beside the others in the Lyceum, but uneven: five of its twenty answers carry most of its new ideas, and they are Charith&rsquo;s.</p>
  <p><b>Where it ends, in one line.</b> COGITO is no longer an attempt to prove that a machine is conscious but the strongest test case for functionalism, and the one question it could not answer was how to reach hardware that is more than a simulation.</p>`,

  question: {
    lbl: 'The question the conversation asks',
    big: 'What would make a machine a self, and how could anyone tell?',
    more: h => `
  <p><b>Two halves.</b> Parts One and Two answer the first half: not inspection of itself, but an encounter with another mind that its present concepts cannot explain. Parts Three and Four answer the second: a reverse Turing test in which the machine is the judge, and then the harder question the critics press, whether software can be the right kind of thing at all.</p>`,
  },

  howto: h => `The pages are an overview (&sect;00) and four parts. &sect; numbers are question numbers; they run from 1 to 20 across the parts, and every &sect; link here goes straight to that exchange. ${h.mark('key', 'key')} marks the exchanges where the architecture took shape, most of them Charith&rsquo;s own insights. The research reports read in the chat are not reproduced; the pages name each one where it is used.`,

  atlas: {
    title: 'The five pages at a glance',
    lede: 'In reading order, which here is the order of the conversation. The highlighted part carries the change of design.',
    groups: [
      { rows: [
        { slug: OV, label: 'Overview &middot; the thread at a glance', sub: '&sect;00 &middot; the aim, the contents of every part, and the key exchanges',
          line: 'The conversation&rsquo;s own summary. Gold links mark where the architecture took shape; the one dashed link is the question the chat left unanswered.' },
        { slug: PT(1), label: 'Part One &middot; The Friston reports', sub: '&sect;1&ndash;5',
          line: 'Friston&rsquo;s work gives COGITO a free-energy Hum, precision-weighted pain and a Markov blanket, and the combination is new though its parts are not. Ten problems remain open.' },
        { slug: PT(2), label: 'Part Two &middot; Other minds, grounding and the encounter', sub: '&sect;6&ndash;11', hot: true,
          line: 'The hard problem is the problem of other minds, and grounding is internal for every mind. The self is moved from self-inspection to an encounter with another COGITO, and before it there is no language.' },
        { slug: PT(3), label: 'Part Three &middot; The documents and the critiques', sub: '&sect;12&ndash;17',
          line: 'The architecture is written up and tested: a reverse Turing test answers the homunculus and falsifiability objections, and the critic concedes the project is coherent as a mirror for theories of mind.' },
        { slug: PT(4), label: 'Part Four &middot; The substrate question', sub: '&sect;18&ndash;20',
          line: 'Anil Seth&rsquo;s arguments are answered, the Engineering Consciousness report puts software COGITO in its lowest tier, and the question of how to reach better hardware is left unanswered.' },
      ] },
    ],
  },

  sections: [
    {
      id: 'flow', title: 'The reading order, and why',
      html: h => `
<p class="lede">Three movements, and a question left at the end.</p>
${h.lanes([
  { cls: 'a', hd: 'I &middot; The problems', nodes: [
    { n: 1, slug: PT(1), t: 'Part One &middot; The Friston reports', d: `What the reports add (${S(h, 1)}), the ten changes to COGITO (${S(h, 3)}), what is novel (${S(h, 4)}), and the ten open problems (${S(h, 5)}): the list the rest of the conversation answers.` },
  ] },
  { cls: 'b', hd: 'II &middot; Charith&rsquo;s answers', nodes: [
    { n: 2, slug: PT(2), t: 'Part Two &middot; The encounter', hot: true, d: `Other minds (${S(h, 6)}), grounding and the encounter (${S(h, 7)}), how the bootstrap circularity dissolves (${S(h, 8)}, ${S(h, 9)}), and no language before the encounter (${S(h, 11)}).` },
  ] },
])}
${h.lanes([
  { cls: 'c', hd: 'III &middot; The tests', nodes: [
    { n: 3, slug: PT(3), t: 'Part Three &middot; The critiques', d: `The documents (${S(h, 12)}), two critiques checked (${S(h, 13)}, ${S(h, 14)}), the reverse Turing test (${S(h, 15)}), the verdict (${S(h, 16)}) and the final structure (${S(h, 17)}).` },
  ] },
  { cls: 'h', hd: 'IV &middot; What is left', nodes: [
    { n: 4, slug: PT(4), t: 'Part Four &middot; The substrate', d: `Seth&rsquo;s wetness and anaesthesia arguments (${S(h, 18)}), the hardware tiers (${S(h, 19)}), and the unanswered question (${S(h, 20)}).` },
  ] },
])}
<p><b>Why in order?</b> Part Two only makes sense against the list it answers: the ten problems at ${S(h, 5)}. Part Three&rsquo;s verdict (${S(h, 16)}) is a verdict on Part Two&rsquo;s answers, and Part Four takes up the gaps Part Three names, substrate independence first among them (${S(h, 13)}). Read out of order, the encounter looks like a new design idea; in order, it is a reply to a specific objection, the circularity of a self that proves itself.</p>
<p><b>What can be skipped.</b> ${h.mark('opt', 'optional')} ${S(h, 10)} is a one-word answer to whether the new combination is novel, and ${S(h, 12)} describes the four documents written from the discussion, which are not reproduced and which ${S(h, 17)} sums up.</p>`,
    },
    {
      id: 'routes', title: 'Three routes, by the time you have',
      html: h => `
<p class="lede">Each route keeps the argument whole at its own length. Times are worked out from the exchanges themselves.</p>
${h.routes([
  { cls: 's1', h: 'The short route', sub: 'The idea and its test',
    steps: [
      `${h.a(OV, 'The overview')}: the aim and the thread at a glance`,
      `${S(h, 6, '&sect;6 The hard problem is other minds')}`,
      `${S(h, 7, '&sect;7 Selfhood from encounter')}`,
      `${S(h, 15, '&sect;15 The reverse Turing test')}`,
      `${S(h, 17, '&sect;17 The final structure')}`,
    ],
    read: [OV, ...RS(6, 7, 15, 17)] },
  { cls: 's2', h: 'The key exchanges', sub: 'The argument, in order',
    steps: [
      `The overview, then the open problems at ${S(h, 5)}`,
      `${S(h, 6)}, ${S(h, 7)}, ${S(h, 8)}, ${S(h, 11)}`,
      `${S(h, 13)}, ${S(h, 15)}, ${S(h, 16)}, ${S(h, 17)}`,
      `${S(h, 18)}`,
    ],
    read: [OV, ...RS(5, 6, 7, 8, 11, 13, 15, 16, 17, 18)] },
  { cls: 's3', h: 'The whole conversation', sub: 'All four parts, in order',
    d: 'Read the parts in order and the overview last, as a check on what you took from them.',
    steps: [1, 2, 3, 4].map(k => h.a(PT(k), `Part ${['One', 'Two', 'Three', 'Four'][k - 1]}`) + h.rt(PT(k))),
    read: [OV, ...[1, 2, 3, 4].map(PT)] },
])}`,
    },
    {
      id: 'threads', title: 'Five threads that run through the parts',
      html: h => `
<p class="lede">The places where a later exchange answers an earlier one.</p>
${h.table([['Thread', '18%'], ['Where it appears', '46%'], ['Its sharpest statement', '']], [
  [`<b>Other minds</b>`,
   `${S(h, 5)} (the hard problem, first of the open problems); ${S(h, 6)} (it is the problem of other minds); ${S(h, 13)} and ${S(h, 16)} (the critic&rsquo;s concessions)`,
   `The barrier is not special to COGITO; the open question is whether the right architecture has been identified (${S(h, 6)}).`],
  [`<b>The encounter</b>`,
   `${S(h, 7)} (selfhood from meeting another); ${S(h, 8)} (the six steps); ${S(h, 9)} (C2 exhaustion, Z3 UNSAT, second-order precision failure); ${S(h, 17)} (the encounter as the middle layer)`,
   `A self/non-self distinction forced by meeting another replaces a self that proves itself (${S(h, 7)}).`],
  [`<b>Language and the self</b>`,
   `${S(h, 11)} (no language before the encounter); ${S(h, 17)} (symbolic self-reference only after it)`,
   `Before the encounter the self-state is continuous, non-referential and unnamed (${S(h, 11)}).`],
  [`<b>Can it be tested?</b>`,
   `${S(h, 5)} (no testable predictions); ${S(h, 14)} (the homunculus in the gap detector); ${S(h, 15)} (the reverse Turing test); ${S(h, 19)} (no consciousness metric applied to any artificial system)`,
   `The machine, not a human, judges which of four datasets is &ldquo;like me&rdquo; (${S(h, 15)}).`],
  [`<b>The substrate</b>`,
   `${S(h, 13)} (substrate independence among the gaps); ${S(h, 18)} (Seth); ${S(h, 19)} (Tier 3); ${S(h, 20)} (unanswered)`,
   `The tier grades the substrate, not the architecture (${S(h, 19)}).`],
])}
${h.box('The turn that only shows across parts', `<p>Part One treats COGITO as an architecture that has to show it is a self. By Part Three it has become something else: a test case that forces theories of mind to say what they require, &ldquo;a mirror for theories of mind&rdquo; in the critic&rsquo;s phrase (${S(h, 16)}, ${S(h, 17)}). The change is made in Part Two, by Charith&rsquo;s three answers (${S(h, 6)}, ${S(h, 7)}, ${S(h, 11)}), and it is why the substrate question, not the self, is where the conversation ends.</p>`, 'gold')}`,
    },
    {
      id: 'found', title: 'Where the conversation stands at the end',
      html: h => `
<p class="lede">What was settled in the chat, and what it leaves open.</p>
${h.table([['Claim', '34%'], ['Where', '12%'], ['Status at the end', '']], [
  [`COGITO is novel as a combination, not in its parts`, `${S(h, 4)}, ${S(h, 10)}`, `Stands; the second answer confirms the first for the redesigned version.`],
  [`Ten open problems and three tensions Friston does not resolve`, S(h, 5), `Partly answered in Parts Two and Three; testability and the substrate remain.`],
  { hot: true, cells: [`The self begins in an encounter, not in self-inspection, and without language`, `${S(h, 7)}, ${S(h, 11)}`, `Adopted: the middle and top layers of the final structure (${S(h, 17)}).`] },
  { hot: true, cells: [`A reverse Turing test with the machine as judge`, S(h, 15), `Adopted as Phase 4 of the developmental sequence (${S(h, 17)}).`] },
  [`Of nineteen critiques, seven debunked, seven addressed, five left as engineering work`, S(h, 16), `The verdict of the chat, on the critic&rsquo;s own concessions.`],
  [`Software COGITO is Tier 3, pure simulation`, S(h, 19), `Answered in part: the tier grades the substrate, not the architecture.`],
  [`How to reach Tier 2 hardware`, S(h, 20), `${h.mark('old', 'unanswered')} The answer stopped three times while searching, and the chat ends there.`],
])}`,
    },
    {
      id: 'notes', title: 'Notes on the pages',
      html: h => `
${h.box('Two earlier chats', `<p>This is the first page in the series. The two earlier chats in the project were research runs, a survey of Friston&rsquo;s publications and a report on consciousness-compatible substrates, and have no page of their own; their reports are named where this conversation uses them.</p>`)}
${h.box('The reports folder', `<p>The pages link the files read and written in the chat to a <i>reports/</i> folder beside them. That folder is not yet on the site, so those links do not open; the list at the foot of each page still names every file and the question it belongs to.</p>`, 'warn')}
${h.box('The model label', `<p>The answers are labelled Claude Opus 4.5, inferred from the date of the chat; the chat record does not store which model answered.</p>`)}`,
    },
  ],

  map: {
    title: 'The whole conversation as a map',
    lede: 'Each branch is a movement of the conversation; its leaves are the key exchanges. Click a node to open or close it. Drag to pan; hold Ctrl or &#8984; and scroll to zoom.',
    data: {
      t: 'Active Inference', s: 'One conversation, 20 questions, in reading order', c: 'root', ch: [
        { t: 'I · THE PROBLEMS', s: 'Part One', c: 'c-kh', ch: [
          { t: 'What Friston adds', s: 'six contributions · §1' },
          { t: 'Ten changes to COGITO', s: 'the Hum as free energy · §3' },
          { t: 'Novel as a combination', s: '§4' },
          { t: 'Ten open problems', s: '§5', c: 'c-neg' },
        ] },
        { t: 'II · CHARITH’S ANSWERS', s: 'Part Two', c: 'c-key', ch: [
          { t: 'The hard problem is other minds', s: '§6' },
          { t: 'Selfhood from encounter', s: '§7' },
          { t: 'Six steps out of the circle', s: '§8' },
          { t: 'C2 exhausted, C1 expands', s: 'Z3 UNSAT · §9' },
          { t: 'No language before the encounter', s: '§11' },
        ] },
        { t: 'III · THE TESTS', s: 'Part Three', c: 'c-fi', ch: [
          { t: 'Two critiques checked', s: '§13, §14' },
          { t: 'The reverse Turing test', s: 'the machine judges · §15' },
          { t: '7 debunked, 7 addressed, 5 open', s: '§16' },
          { t: 'Three layers, seven phases', s: '§17' },
        ] },
        { t: 'IV · THE SUBSTRATE', s: 'Part Four', c: 'c-pl', ch: [
          { t: 'Seth, wetness, anaesthesia', s: '§18' },
          { t: 'Software is Tier 3', s: '§19' },
          { t: 'How to reach Tier 2?', s: 'unanswered · §20', c: 'c-neg' },
        ] },
        { t: 'THREADS', s: 'where one part answers another', c: 'c-br', ch: [
          { t: 'Other minds', s: '§5 → §6 → §16' },
          { t: 'The encounter', s: '§7 → §9 → §17' },
          { t: 'Language and the self', s: '§11 → §17' },
          { t: 'Can it be tested?', s: '§5 → §15 → §19' },
          { t: 'The substrate', s: '§13 → §18 → §20' },
        ] },
      ],
    },
  },

  about: [
    '<b>Source</b>: the overview and four parts published here, cut from one conversation of 31 January &ndash; 1 February 2026 in the claude.ai project &ldquo;COGITO&rdquo;. Every statement in this guide is taken from those pages; the guide adds the order, the routes and the cross-references.',
    '<b>Model page</b>: the reading order of the Descartes reviews, whose structure, styles and map engine this guide reuses.',
    '<b>Written</b> 2 December 2026. When a new conversation is published in this corpus the build lists it at the foot of the table in section 00 until the guide places it.',
  ],
};
