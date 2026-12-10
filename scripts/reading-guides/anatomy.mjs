/**
 * The reading guide for Anatomy of an Abstract Theory: seven conversations, a
 * study guide, a dialogue and an argument, read as two lines of inquiry.
 * Rendered by ../reading-guide.mjs.
 */

const MG = 'money-gravity-and-the-posit';
const CA = 'the-conceptual-anatomy-of-theoretical-posits';
const OP = 'opus-4-8-on-the-anatomy';
const DP = 'the-demotion-of-prediction';
const PP = 'anatomy-of-an-abstract-theory';      // "Posits, Prediction and What Keeps a Pattern Holding"
const VT = 'the-vat-tower';
const AF = 'after-finitude-complete-study-guide';
const IC = 'inside-the-correlationist-circle';
const CM = 'the-correlationist-moment';
const HP = 'the-hard-problem-from-inside-the-horizon';

const sid = n => `s${String(n).padStart(2, '0')}`;
const L = (h, slug, n, text) => h.a(slug, text ?? `&sect;${n}`, sid(n));
const R = (slug, ...ns) => ns.map(n => `${slug}#${sid(n)}`);

export default {
  card: {
    title: 'The reading order',
    sub: 'Two lines of inquiry and where they meet: what each of the ten pages is for, three routes by the time you have, and what each line concludes.',
    blurb: 'A guide to the series: the two lines, shorter routes, the threads, and where each argument stands.',
  },
  head: {
    title: 'The reading order — Anatomy of an Abstract Theory',
    description: 'A reading guide to Anatomy of an Abstract Theory: the posit line and the correlationist line, what each page is for, routes for an hour, an afternoon or the whole, and where the arguments stand.',
  },
  eyebrow: 'Reading guide &middot; Anatomy &middot; ten pages, two lines of inquiry',
  h1: 'Anatomy of an Abstract Theory',
  sub: 'Ten pages on whether a theory&rsquo;s unseen posits are earned by what it predicts, and on what is left when they are not, read as two lines of inquiry that meet in Meillassoux',
  prov: [
    ['Pages', '{pages}: seven conversations, a study guide, a dialogue and an argument'],
    ['Two lines', 'The posit, six pages; the correlationist circle, four'],
    ['Cited throughout', 'Quentin Meillassoux, <i>After Finitude</i>'],
    ['Reading time', 'About {time} in all'],
  ],

  abstract: h => `
  <p>The first six pages follow one question as it was worked. They begin with money against gravity and ask whether physics and the humanities build their unseen posits in the same way. A critique then demotes prediction, a research run follows from it, an audit of the essay that run produced comes next, and a thought experiment about a tower of brains in vats closes the line. Their result: a posit like gravity is fixed by its role among measured quantities, and prediction cannot certify it, because a trained network predicts as well without any posits. What can be kept is a deflated structural realism, realist about the invariants that survive theory change and deflationary about any hidden ground beneath them.</p>
  <p>The other four take up the thinker the first six keep citing. Meillassoux&rsquo;s <i>After Finitude</i> is read chapter by chapter, argued with in a dialogue from inside the correlationist circle, and answered by the argument that dialogue led to, <i>The Correlationist Moment</i>. Chalmers&rsquo;s hard problem is then read against that argument.</p>
  <p><b>The index order is the order to read them in, with one choice.</b> Each page in the posit line starts from the one before it, so that line should be read in order. The correlationist line can be read on its own, starting from the study guide; it is placed second because the posit line ends on its question, why any pattern keeps holding.</p>
  <p><b>Where the two lines end, in one line.</b> Prediction certifies only the regularities that a posit-free network tracks as well; and the correlationist, granted his moment of pure awareness, still needs a physical carrier to know anything about that moment once it has passed.</p>`,

  question: {
    lbl: 'The question the ten pages share',
    big: 'What earns an unseen thing its place in a theory, and what is left when nothing does?',
    more: h => `
  <p><b>Two lines.</b> The posit line (pages 1&ndash;6) asks it of gravity, money and hegemony: whether a theory&rsquo;s predictions earn its posits, and what holds a pattern when nothing beneath it is seen. The correlationist line (pages 7&ndash;10) asks it of the world itself: whether anything outside thought can be known at all, and what thought needs in order to know even itself.</p>`,
  },

  howto: h => `Pages are numbered here in reading order, which is the order of the index. Each conversation page opens with its own summary, &ldquo;the thread at a glance&rdquo; (or &ldquo;the report at a glance&rdquo;), and &sect; links go straight to an exchange. The study guide, the dialogue and the argument are built differently: by chapter, by part, and by premises and arguments (P1&ndash;P5, A1&ndash;A5). ${h.mark('opt', 'optional')} marks what a first reading can leave for later.`,

  atlas: {
    title: 'The ten pages at a glance',
    lede: 'In reading order. The highlighted pages carry each line&rsquo;s result.',
    groups: [
      { label: 'I &middot; The posit', rows: [
        { slug: MG, sub: 'Conversation &middot; 23 questions &middot; where the project began', line: 'Money is made by agreement; gravity describes a regularity that holds without minds. Both domains build theories alike, measured quantities plus posits fixed by their role, but prediction cannot certify the posits, since a trained network predicts without them.' },
        { slug: CA, sub: 'Conversation &middot; one research run and its report', line: 'Physics and the humanities share one architecture for their posits, but the humanities&rsquo; posits lose traction at three joints: determinacy, protection from Newman&rsquo;s trivialization, and reflexivity. The real divide is between disciplined and undisciplined inquiry.' },
        { slug: OP, sub: 'Conversation &middot; 4 questions &middot; a critical reading', line: 'The earlier answers got the anatomy right and made one load-bearing error: letting predictive success certify the posits after conceding that a network predicts as well without them.' },
        { slug: DP, hot: true, sub: 'Conversation &middot; a research run and 3 questions', line: 'Prediction certifies only the regularities a theory and a posit-free network both track. What remains is a deflated structural realism, at three costs: no correspondence-sense truth, an unsolved projectibility problem, and a hostage to how theory-like networks turn out to be.' },
        { slug: PP, sub: 'Conversation &middot; 9 questions', line: 'Gravity is a posit that coordinates mass and distance, not a generalization of them. Why any structure keeps holding in the next case is open at every level, in physics, biology and society; the account proposed for it answers a causal question in place of a modal one.' },
        { slug: VT, sub: 'Conversation &middot; 4 questions &middot; a thought experiment', line: 'Each observer in an endless tower of vats replaces what realizes an act of eating a cake, never its role. The eating itself anchors the role, and running the tower backwards shows that the anchor is the only thing that can stop the regress.' },
      ] },
      { label: 'II &middot; The correlationist circle', rows: [
        { slug: AF, sub: 'Study guide &middot; the book chapter by chapter', line: 'How can thought know a reality that does not depend on thought? Meillassoux&rsquo;s answer, chapter by chapter: start from claims about a world before life, and make contingency itself the absolute.' },
        { slug: IC, sub: 'Dialogue &middot; 27 exchanges, 27 September &ndash; 1 October 2026', line: 'A dialogue that finds Meillassoux&rsquo;s argument resting on two steps: turning &ldquo;for all we know it could be otherwise&rdquo; into &ldquo;it really can be otherwise&rdquo;, and generalising from my death to everything. It ends with the brain that sees itself.' },
        { slug: CM, hot: true, sub: 'Argument &middot; five premises, five arguments, four appendices', line: 'Grant the correlationist a moment of pure awareness and he still needs a carrier, which no moment gives and the evidence says is physical, to know anything about it afterwards. A standoff, not a refutation: his circle has a physical circle inside it.' },
        { slug: HP, sub: 'Conversation &middot; questions 18&ndash;60, on Chalmers and on how the brain carries experience', line: 'Chalmers starts inside the epistemological horizon and leaves it by trusting memory and report, which makes him a test case for the carrier argument rather than an ally of the correlationist. The December sections add how spikes carry a sense, the causal argument for physicalism, and how a warped map in V1 yields a round circle.' },
      ] },
    ],
  },

  sections: [
    {
      id: 'flow', title: 'The reading order, and why',
      html: h => `
<p class="lede">Two lines, each read in order. The second takes up the question the first ends on.</p>
${h.lanes([
  { cls: 'a', hd: 'I &middot; The posit &mdash; as it was worked', nodes: [
    { n: 1, slug: MG, d: `Where the project began. The anatomy of an abstract theory (${L(h, MG, 7)}), prediction without posits (${L(h, MG, 22)}), and dropping the hidden thing (${L(h, MG, 23)}).` },
    { n: 2, slug: CA, d: `A research run on the summary of page 1: one architecture, and three joints where the humanities&rsquo; posits slip (${h.a(CA, 'the report at a glance', 's00')}).` },
    { n: 3, slug: OP, d: `A critical reading of page 1&rsquo;s answers (${L(h, OP, 1)}), and the research prompt that leads to page 4 (${L(h, OP, 3)}).` },
    { n: 4, slug: DP, hot: true, d: `The research run: prediction demoted, the noumenon deflated, and Goodman&rsquo;s riddle (${L(h, DP, 3)}).` },
    { n: 5, slug: PP, d: `An audit of the essay page 4 produced (${L(h, PP, 1)}), the mango tree (${L(h, PP, 3)}), Meillassoux (${L(h, PP, 4)}) and the social sciences (${L(h, PP, 5)}).` },
    { n: 6, slug: VT, d: `A tower of brains in vats, and what still refers to one act of eating a cake (${L(h, VT, 1)}, ${L(h, VT, 4)}).` },
  ] },
  { cls: 'b', hd: 'II &middot; The correlationist circle', nodes: [
    { n: 7, slug: AF, d: `<i>After Finitude</i> chapter by chapter, with its argument made explicit and its limits marked. Read it first: the next three argue with it.` },
    { n: 8, slug: IC, d: `A dialogue in eight parts. ${h.a(IC, 'Taking stock', 'part-4-t')} names the two steps the argument rests on; ${h.a(IC, 'the brain that sees itself', 'part-7-t')} turns the circle into neuroscience.` },
    { n: 9, slug: CM, hot: true, d: `The argument the dialogue led to: the premises at a glance (${L(h, CM, 3)}), five arguments, and where it stands (${L(h, CM, 17)}).` },
    { n: 10, slug: HP, d: `Chalmers read against page 9: inside the horizon (${h.a(HP, 'C7', 'ch7')}), and what the page proposes (${h.a(HP, 'C10', 'ch10')}). Then, from December, how spikes carry a sense (${h.a(HP, 'C11', 'ch11')}), the causal argument for physicalism (${h.a(HP, 'C15', 'ch15')}) and the round circle seen through a warped map (${h.a(HP, 'C16', 'ch16')}).` },
  ] },
])}
${h.box('Where the two lines meet', `<p>The posit line ends on a question it cannot settle from inside the philosophy of science: why a pattern keeps holding in the next case, at every level (${L(h, PP, 3)}, ${L(h, PP, 4)}). Its link to Meillassoux, page 5 finds, &ldquo;runs through groundlessness, not multiplicity&rdquo;. That is the question of <i>After Finitude</i>&rsquo;s fourth chapter, Hume&rsquo;s problem, and the second line starts from the book.</p>`, 'gold')}
<p><b>Why in this order?</b> Each page in the first line starts from the one before it. Page 2 runs research on page 1&rsquo;s summary; page 3 reads page 1 critically and writes the prompt that page 4 runs; page 5 audits the essay page 4 produced. Read out of order, page 4&rsquo;s demotion of prediction looks like a premise; in order, it is the correction of page 1&rsquo;s one load-bearing error. In the second line the study guide comes first because the dialogue and the argument quote the book throughout.</p>
<p><b>What can wait.</b> ${h.mark('opt', 'optional')} The two research runs (pages 2 and 4) reproduce their reports in full; on a first reading their own summaries at the top are enough. The research tool&rsquo;s clarifying questions (${L(h, MG, 11)}, ${L(h, OP, 4)}) can be skipped, and so can the appendices of page 9 (M, R, S and N) until its main argument has been read.</p>`,
    },
    {
      id: 'routes', title: 'Three routes, by the time you have',
      html: h => `
<p class="lede">Each route keeps both lines. Times are worked out from the sections themselves.</p>
${h.routes([
  { cls: 's1', h: 'The short route', sub: 'Each line&rsquo;s result, and why',
    steps: [
      `${h.a(MG, 'Page 1: the thread at a glance', 's00')}`,
      `${L(h, MG, 22, 'Page 1, &sect;22 Prediction without posits')}`,
      `${L(h, OP, 1, 'Page 3, &sect;1 The critique')}`,
      `${h.a(DP, 'Page 4: the report at a glance', 's00')}`,
      `${L(h, VT, 1, 'Page 6, &sect;1 What still refers to the cake?')}`,
      `${L(h, CM, 3, 'Page 9: the premises at a glance')}`,
      `${L(h, CM, 17, 'Page 9: where the argument stands')}`,
    ],
    read: [`${MG}#s00`, ...R(MG, 22), ...R(OP, 1), `${DP}#s00`, ...R(VT, 1), ...R(CM, 3, 17)] },
  { cls: 's2', h: 'The two lines', sub: 'The key sections, in order',
    steps: [
      `Page 1: ${L(h, MG, 0, 'the thread')}, ${L(h, MG, 1)}, ${L(h, MG, 7)}, ${L(h, MG, 15)}, ${L(h, MG, 19)}, ${L(h, MG, 22)}, ${L(h, MG, 23)}`,
      `Page 2: ${h.a(CA, 'the report at a glance', 's00')}`,
      `Page 3: ${L(h, OP, 1)}; page 4: ${h.a(DP, 'the report at a glance', 's00')} and ${L(h, DP, 3)}`,
      `Page 5: ${L(h, PP, 1)}&ndash;${L(h, PP, 5)}, ${L(h, PP, 8)}; page 6: ${L(h, VT, 1)}, ${L(h, VT, 4)}`,
      `Page 8: ${h.a(IC, 'Taking stock', 'part-4-t')}, ${h.a(IC, 'the brain that sees itself', 'part-7-t')}`,
      `Page 9: ${L(h, CM, 0)}&ndash;${L(h, CM, 3)}, ${L(h, CM, 9)}&ndash;${L(h, CM, 11)}, ${L(h, CM, 17)}; page 10: ${h.a(HP, 'C7', 'ch7')}, ${h.a(HP, 'C10', 'ch10')}`,
    ],
    read: [...R(MG, 0, 1, 7, 15, 19, 22, 23), `${CA}#s00`, ...R(OP, 1), ...R(DP, 0, 3), ...R(PP, 1, 2, 3, 4, 5, 8), ...R(VT, 1, 4), `${IC}#part-4-t`, `${IC}#part-7-t`, ...R(CM, 0, 1, 2, 3, 9, 10, 11, 17), `${HP}#ch7`, `${HP}#ch10`] },
  { cls: 's3', h: 'All ten pages', sub: 'Both lines whole',
    d: 'The posit line in order, then the correlationist line from the study guide.',
    steps: [
      `The posit line, pages 1&ndash;6 ${h.rt(MG, CA, OP, DP, PP, VT)}`,
      `The correlationist line, pages 7&ndash;10 ${h.rt(AF, IC, CM, HP)}`,
    ],
    read: [MG, CA, OP, DP, PP, VT, AF, IC, CM, HP] },
])}`,
    },
    {
      id: 'threads', title: 'Five threads that run through the pages',
      html: h => `
<p class="lede">The places where one page answers another.</p>
${h.table([['Thread', '18%'], ['Where it appears', '46%'], ['Its sharpest statement', '']], [
  [`<b>What prediction certifies</b>`,
   `1 (${L(h, MG, 22)}); 3 (${L(h, OP, 1)}); 4 (${h.a(DP, 'Hempel meets the network', 's00')}); 5 (${L(h, PP, 2)})`,
   `Once a posit-free network matches a theory&rsquo;s predictions, prediction can certify only the regularities both track (page 4).`],
  [`<b>The hidden thing</b>`,
   `1 (${L(h, MG, 19)}, ${L(h, MG, 23)}); 4 (the deflation of the noumenon); 6 (${L(h, VT, 1)}, ${L(h, VT, 4)}); 9 (${L(h, CM, 11)})`,
   `Realist about the invariants that survive theory change, deflationary about any hidden ground (page 4).`],
  [`<b>The humanities and society</b>`,
   `1 (${L(h, MG, 2)}, ${L(h, MG, 3)}); 2 (three disanalogies); 5 (${L(h, PP, 5)}, ${L(h, PP, 6)})`,
   `The real divide is disciplined against undisciplined inquiry, not empirical against non-empirical (page 2).`],
  [`<b>Why patterns keep holding</b>`,
   `4 (${L(h, DP, 3)}, Goodman&rsquo;s riddle); 5 (${L(h, PP, 3)}, ${L(h, PP, 4)}, ${L(h, PP, 8)}); 7 (Hume&rsquo;s problem, chapter 4)`,
   `Mango tracks a resemblance that heredity maintains; gravity tracks a form with nothing beneath it to maintain it (page 5).`],
  [`<b>The horizon</b>`,
   `7 (correlationism); 8 (${h.a(IC, 'the brain that sees itself', 'part-7-t')}); 9 (${L(h, CM, 2)}, ${L(h, CM, 17)}); 10 (${h.a(HP, 'C7', 'ch7')})`,
   `His circle of thought has a physical circle inside it (page 9).`],
])}`,
    },
    {
      id: 'found', title: 'Where each line stands',
      html: h => `
<p class="lede">What each page concludes, taken from its own summary, and what it leaves open.</p>
${h.table([['Conclusion', '40%'], ['Where', '12%'], ['Status', '']], [
  [`Money and gravity share one architecture: measured quantities plus posits fixed by their role`, `1, ${L(h, MG, 7)}`, `Taken up by every later page in the line.`],
  [`Prediction cannot certify a theory&rsquo;s posits, since a trained network predicts as well without them`, `1, ${L(h, MG, 22)}; 3`, `The one load-bearing error of the first answers was to let it do so anyway (page 3).`],
  { hot: true, cells: [`A deflated structural realism: realist about invariants, deflationary about any hidden ground`, `4`, `Kept, at three costs it cannot pay: no correspondence-sense truth, projectibility, and how theory-like networks turn out to be.`] },
  [`The essay&rsquo;s destructive half and its projectibility finding hold`, `5, ${L(h, PP, 1)}`, `&ldquo;Permanent&rdquo;, the two-horned fork and a double standard on best-explanation reasoning need repair.`],
  [`An account of what maintains a pattern`, `5, ${L(h, PP, 8)}`, `${h.mark('old', 'flaw found')} It answers a causal question and is taken for an answer to a modal one.`],
  [`What survives every level of the vat tower is a role, anchored by the eating itself`, `6, ${L(h, VT, 1)}`, `Stands; reversing the tower strengthens the case for the anchor (${L(h, VT, 4)}).`],
  { hot: true, cells: [`Knowledge of any moment of awareness needs a carrier that no moment gives, and the carrier is physical`, `9, ${L(h, CM, 17)}`, `A1, A2 and the structure of A3 follow from the premises; P5 is strongly supported by evidence; the &ldquo;for us&rdquo; standoff is open.`] },
  [`Chalmers is a test case for A1, not an ally of the correlationist`, `10, ${h.a(HP, 'C10', 'ch10')}`, `With changes proposed for the article&rsquo;s Parts One to Six.`],
  [`Evidence that changing the brain changes experience secures dependence, not identity; the step to identity needs the causal argument or the best explanation of the correlations`, `10, ${h.a(HP, 'C15', 'ch15')}`, `Proposed for the article&rsquo;s &sect;14&ndash;15 (${h.a(HP, 'C17', 'ch17')}), not adopted.`],
])}`,
    },
    {
      id: 'notes', title: 'Notes on the pages',
      html: h => `
${h.box('Names', `<p>The corpus takes its name from page 5, whose file is <i>anatomy-of-an-abstract-theory.html</i>; the page itself is titled <i>Posits, Prediction and What Keeps a Pattern Holding</i>. Page 4&rsquo;s full title is <i>The Demotion of Prediction and the Deflation of the Noumenon</i>.</p>`)}
${h.box('Proposals not yet in the argument', `<p>Page 9 ends with appendices: on retention and the span of the present (M), a test that blocks the parts of an experience and their joining (R), proposals from November for rewording its premises and arguments, with an assessment of 9 November (S), and neuroscience notes (N). The proposals in S are marked as proposals in the argument&rsquo;s own sections, as at ${L(h, CM, 17)}.</p>`)}
${h.box('Numbering', `<p>Page 10 numbers its questions 18&ndash;60, continuing from the seventeen answered in the article; page 1 numbers its exchanges 1&ndash;23 after leaving out one exchange written in Sinhala.</p>`)}`,
    },
  ],

  map: {
    title: 'The whole series as a map',
    lede: 'Each branch is a line of inquiry; its leaves are the pages and what each found. Click a node to open or close it. Drag to pan; hold Ctrl or &#8984; and scroll to zoom.',
    data: {
      t: 'Anatomy', s: 'Ten pages, two lines, in reading order', c: 'root', ch: [
        { t: 'I · THE POSIT', s: 'pages 1–6, as worked', c: 'c-kh', ch: [
          { t: '1 · Money, Gravity and the Posit', s: 'one architecture; prediction without posits' },
          { t: '2 · The Conceptual Anatomy', s: 'three joints where the humanities slip' },
          { t: '3 · Opus 4.8 on the Anatomy', s: 'the load-bearing error', c: 'c-neg' },
          { t: '4 · The Demotion of Prediction', s: 'deflated structural realism, three costs', c: 'c-key' },
          { t: '5 · Posits, Prediction and the Pattern', s: 'why anything keeps holding: open' },
          { t: '6 · The Vat Tower', s: 'the role survives; the anchor stops the regress' },
        ] },
        { t: 'II · THE CORRELATIONIST CIRCLE', s: 'pages 7–10', c: 'c-vl', ch: [
          { t: '7 · After Finitude, chapter by chapter', s: 'contingency made absolute' },
          { t: '8 · Inside the Correlationist Circle', s: 'two steps the argument rests on' },
          { t: '9 · The Correlationist Moment', s: 'the carrier is physical', c: 'c-key' },
          { t: '10 · The Hard Problem', s: 'Chalmers as a test case for A1' },
        ] },
        { t: 'WHERE THEY MEET', s: 'why a pattern keeps holding', c: 'c-pl', ch: [
          { t: 'Groundlessness, not multiplicity', s: 'page 5, §4' },
          { t: 'Hume’s problem', s: 'After Finitude, chapter 4' },
        ] },
        { t: 'THREADS', s: 'where one page answers another', c: 'c-br', ch: [
          { t: 'What prediction certifies', s: '1 → 3 → 4 → 5' },
          { t: 'The hidden thing', s: '1 → 4 → 6 → 9' },
          { t: 'The humanities and society', s: '1 → 2 → 5' },
          { t: 'Why patterns keep holding', s: '4 → 5 → 7' },
          { t: 'The horizon', s: '7 → 8 → 9 → 10' },
        ] },
      ],
    },
  },

  about: [
    '<b>Source</b>: the ten pages published here. Every statement in this guide is taken from those pages, mostly from their own summaries; the guide adds the order, the routes and the cross-references.',
    '<b>Model page</b>: the reading order of the Descartes reviews, whose structure, styles and map engine this guide reuses.',
    '<b>Written</b> 2 December 2026. When a new page is published in this corpus the build lists it at the foot of the table in section 00 until the guide places it.',
  ],
};
