/**
 * The reading guide for La Masson 2002: one conversation of 125 questions,
 * published as an overview and eight parts. Rendered by ../reading-guide.mjs;
 * titles, reading times and the check that every page is placed are worked out
 * there at build time. § numbers are the conversation's own question numbers.
 */

const OV = 'neural-ode-search-for-hidden-state';
const PT = k => `${OV}-part-${k}`;
/* which part holds each question */
const PART = n => n <= 12 ? 1 : n <= 27 ? 2 : n <= 49 ? 3 : n <= 87 ? 4 : n <= 98 ? 5 : n <= 104 ? 6 : n <= 116 ? 7 : 8;
const sid = n => `s${String(n).padStart(2, '0')}`;
/* a link to question n, and the same question as a reading for a route */
const S = (h, n, text) => h.a(PT(PART(n)), text ?? `§${n}`, sid(n));
const R = n => `${PT(PART(n))}#${sid(n)}`;
const RS = (...ns) => ns.map(R);

export default {
  card: {
    title: 'The reading order',
    sub: 'Where to begin, what each of the nine pages is for, three routes by the time you have, and the answers a later result overturned.',
    blurb: 'A guide to the conversation: the order, shorter routes, the threads, and what was overturned.',
  },
  head: {
    title: 'The reading order — La Masson 2002',
    description: 'A reading guide to the La Masson 2002 conversation: what each part is for, routes for an hour, an afternoon or the whole, the threads that run through it, and which answers a later result overturned.',
  },
  eyebrow: 'Reading guide &middot; La Masson 2002 &middot; one conversation in eight parts',
  h1: 'La Masson 2002',
  sub: 'One conversation of 125 questions on whether a model that predicts a circuit&rsquo;s spikes has learned what is inside it, set out so that it can be read in an hour, in an afternoon, or whole',
  prov: [
    ['Conversation', 'One, held 24 February 2026, in the claude.ai project &ldquo;La Masson 2002&rdquo;'],
    ['Pages', '{pages}: an overview and eight parts'],
    ['Questions', '125, numbered &sect;1&ndash;125 across the parts'],
    ['Reading time', 'About {time} for the whole'],
  ],

  abstract: h => `
  <p>The conversation follows one experiment from start to finish. A model is trained only on the spikes of a simulated thalamic circuit, the one Le Masson and colleagues built in 2002 from living and silicon neurons, and its hidden states are then searched for the 160 biological variables the simulation records. Over 125 questions the answer hardens from a hope into a default: models that predict the spikes well do not contain the biology, and even direct supervision recovers the slow synaptic conductances but never the fast gates.</p>
  <p><b>Here the order the questions were asked is the order to read them in.</b> Each result sets the next question: a failure leads to a search, the search to a metric, the metric to a correction. What makes the conversation hard going is not its order but its length and its texture: pasted logs, instructions for Claude Code, rented servers that run out, and several answers that a later result overturned. This guide gives what each part is for (00, 01), three shorter routes (02), the threads that cross the parts (03), and a ledger of what was established and what was withdrawn (04).</p>
  <p><b>What the conversation found, in one line.</b> Eleven architectures matched the spikes, and cross-validated ridge regression found no biological variable in any of them; with biological supervision added, the synaptic conductances become decodable and the fast gating never does.</p>`,

  question: {
    lbl: 'The question the conversation asks',
    big: 'If a model reproduces what a circuit does, has it learned what the circuit is?',
    more: h => `
  <p><b>Two halves.</b> Parts One to Four and Part Seven ask it of one circuit, by measurement: does any architecture trained only on spikes carry the circuit&rsquo;s gating variables and conductances in its hidden state? Parts Five, Six and Eight ask what the answer means, for substrate independence, for prostheses like Berger&rsquo;s MIMO and for consciousness, and how to test it again on a different neuron before believing it.</p>`,
  },

  howto: h => `The pages are an overview (&sect;00) and eight parts. &sect; numbers are question numbers: they run from 1 to 125 across the parts, and every &sect; link here goes straight to that exchange. ${h.mark('old', 'overturned')} marks an answer that a later result corrected; the answer itself carries a note saying so. ${h.mark('opt', 'optional')} marks stretches of logistics (logs, servers, prompts written for Claude Code) that can be skipped without losing the argument. ${h.mark('key', 'key')} marks the exchanges where a result or the programme took shape.`,

  atlas: {
    title: 'The nine pages at a glance',
    lede: 'In reading order, which here is the order of the conversation. The two highlighted parts carry the results.',
    groups: [
      { rows: [
        { slug: OV, label: 'Overview &middot; the thread at a glance', sub: '&sect;00 &middot; the aim, the contents of every part, and the key exchanges',
          line: 'The conversation&rsquo;s own summary: the key exchanges in order, each with where it landed. Gold links mark where a result took shape, dashed ones where an earlier reading was overturned.' },
        { slug: PT(1), label: 'Part One &middot; The A-R3 scenarios', sub: '&sect;1&ndash;12',
          line: 'Six scenarios, from a zombie (A) to partial equivalence (F), for what a surrogate&rsquo;s hidden states could contain. The first results put the programme in F, with the simplest model recovering the most; the Neural ODE learned nothing at all.' },
        { slug: PT(2), label: 'Part Two &middot; Why the Neural ODE fails', sub: '&sect;13&ndash;27',
          line: 'The Neural ODE fails again because its error signal fades across 2,000 integration steps. A detour through Collatz, DreamCoder and Hodgkin&ndash;Huxley turns the failure into the plan for a structured architecture search.' },
        { slug: PT(3), label: 'Part Three &middot; Building DESCARTES-NeuralODE', sub: '&sect;28&ndash;49',
          line: 'The search is built. Every architecture is scored against 160 biological variables, the C1/C2 framework decides when to change family, and an LLM takes the place of the hand-written lookup in the loop.' },
        { slug: PT(4), label: 'Part Four &middot; The architecture search on real data', sub: '&sect;50&ndash;87', hot: true,
          line: 'LTC predicts the spikes and carries no biology; GRU-ODE&rsquo;s r&nbsp;=&nbsp;0.98 vanishes under cross-validated ridge R&sup2;; eleven architectures in, training on input and output alone never recovers the biology.' },
        { slug: PT(5), label: 'Part Five &middot; What the zombie result means', sub: '&sect;88&ndash;98',
          line: 'Functional substrate independence holds and mechanistic substrate independence fails by default. Beniaguev&rsquo;s L5 pyramidal neuron is chosen to test whether that is a principle or one circuit&rsquo;s accident.' },
        { slug: PT(6), label: 'Part Six &middot; Preparing the L5 pyramidal replication', sub: '&sect;99&ndash;104',
          line: 'The replication is designed, and a report sharpens it: voltage cannot identify gating, since many gating configurations give the same voltage, and in Beniaguev&rsquo;s own training the dendritic-voltage term was about 20,000 times weaker than the spike loss.' },
        { slug: PT(7), label: 'Part Seven &middot; The auxiliary-loss sweep', sub: '&sect;105&ndash;116', hot: true,
          line: 'With biological supervision added, the synaptic conductances become decodable and the fast gates never do: a zombie by choice for one kind of variable, and by information loss or incapacity for the others.' },
        { slug: PT(8), label: 'Part Eight &middot; Research before experiments', sub: '&sect;117&ndash;125',
          line: 'Three reports find what the method missed: a voltage-only baseline, shared drift, identifiability. Thirteen research prompts are written to settle before any more GPU time is spent.' },
      ] },
    ],
  },

  sections: [
    {
      id: 'flow', title: 'The reading order, and why',
      html: h => `
<p class="lede">Four movements. The first two are about getting a measurement that can be trusted; the third is what it means; the fourth tests it again and asks what the method missed.</p>
${h.lanes([
  { cls: 'a', hd: 'I &middot; The test bed and a failure', nodes: [
    { n: 1, slug: PT(1), t: 'Part One &middot; The A-R3 scenarios', d: `What a result could mean before any result is in: the six scenarios at ${S(h, 6)}, and what &ldquo;latent recovery&rdquo; is at ${S(h, 7)}. Then the three-way comparison at ${S(h, 10)}: Volterra, the simplest model, recovers the most.` },
    { n: 2, slug: PT(2), t: 'Part Two &middot; Why the Neural ODE fails', d: `${S(h, 14)} explains the whole project from zero; ${S(h, 19)} says in plain words why the Neural ODE cannot learn. ${S(h, 21)}&ndash;${S(h, 24)} turn the Collatz framework into a search plan.` },
  ] },
  { cls: 'b', hd: 'II &middot; The search', nodes: [
    { n: 3, slug: PT(3), t: 'Part Three &middot; Building DESCARTES-NeuralODE', d: `How the search scores an architecture (${S(h, 30)}), the C1/C2 mapping (${S(h, 36)}), and the LLM in the loop (${S(h, 40)}, ${S(h, 44)}).` },
    { n: 4, slug: PT(4), t: 'Part Four &middot; The search on real data', hot: true, d: `The longest part and the centre of the conversation: the LTC paradox (${S(h, 57)}), Pearson against ridge (${S(h, 69)}), the illusion (${S(h, 85)}), the full run (${S(h, 86)}).` },
  ] },
])}
${h.lanes([
  { cls: 'h', hd: 'III &middot; What it means', nodes: [
    { n: 5, slug: PT(5), t: 'Part Five &middot; The zombie result', d: `Two versions of substrate independence (${S(h, 91)}), gradual replacement (${S(h, 93)}), and the Volterra kernel as a silicon neuron (${S(h, 95)}).` },
  ] },
  { cls: 'c', hd: 'IV &middot; Testing it again', nodes: [
    { n: 6, slug: PT(6), t: 'Part Six &middot; The L5 replication', d: `A guide for the second neuron (${S(h, 99)}) and what the report added (${S(h, 100)}). ${S(h, 103)} and ${S(h, 104)} are visual guides, published as files.` },
    { n: 7, slug: PT(7), t: 'Part Seven &middot; The auxiliary-loss sweep', hot: true, d: `The three explanations (${S(h, 109)}), how to decide between them (${S(h, 111)}), and the hierarchy of recoverability (${S(h, 114)}).` },
    { n: 8, slug: PT(8), t: 'Part Eight &middot; Research before experiments', d: `What the reports found missing (${S(h, 119)}), the information each level of observation carries (${S(h, 121)}), and a prosthesis for cortex (${S(h, 122)}).` },
  ] },
])}
<p><b>Why not skip straight to the results?</b> Because the results are only as good as the measurement, and the measurement changes twice. The zero in Part Four is first a scoring bug (${S(h, 50)}, fixed at ${S(h, 52)}), then a Pearson correlation that cross-validation removes (${S(h, 69)}, ${S(h, 85)}). Read in order, each correction arrives just after the claim it corrects. Read out of order, Part Four&rsquo;s r&nbsp;=&nbsp;0.98 looks like the finding; it is the opposite.</p>
<p><b>What can be skipped.</b> ${h.mark('opt', 'optional')} Questions that only manage the work: ${S(h, 2)}&ndash;${S(h, 3)}, ${S(h, 11)}&ndash;${S(h, 12)}, ${S(h, 28)}&ndash;${S(h, 29)}, ${S(h, 41)}&ndash;${S(h, 42)}, ${S(h, 47)}, ${S(h, 51)}, ${S(h, 55)}&ndash;${S(h, 56)}, ${S(h, 58)}&ndash;${S(h, 59)}, ${S(h, 62)}&ndash;${S(h, 64)}, ${S(h, 71)}, ${S(h, 74)}&ndash;${S(h, 76)}, ${S(h, 79)}&ndash;${S(h, 81)}, ${S(h, 84)}, ${S(h, 112)}&ndash;${S(h, 113)} and ${S(h, 115)}; and the prompts at ${S(h, 13)}, ${S(h, 117)}, ${S(h, 118)}, ${S(h, 123)} and ${S(h, 125)}, which are summarised rather than reproduced. Together they are about a third of the questions and much less of the reading.</p>`,
    },
    {
      id: 'routes', title: 'Three routes, by the time you have',
      html: h => `
<p class="lede">Each route keeps the argument whole at its own length. Times are worked out from the exchanges themselves.</p>
${h.routes([
  { cls: 's1', h: 'The short route', sub: 'The finding and why it holds',
    steps: [
      `${h.a(OV, 'The overview')}: the aim and the thread at a glance`,
      `${S(h, 6, '&sect;6 The six scenarios')}`,
      `${S(h, 57, '&sect;57 The LTC paradox')}`,
      `${S(h, 69, '&sect;69 Pearson finds, ridge does not')}`,
      `${S(h, 85, '&sect;85 The r = 0.98 was an illusion')}`,
      `${S(h, 86, '&sect;86 The full run')}`,
      `${S(h, 109, '&sect;109 Zombie, or irreversible?')}`,
      `${S(h, 114, '&sect;114 The hierarchy of recoverability')}`,
      `${S(h, 91, '&sect;91 Two substrate independences')}`,
    ],
    read: [OV, ...RS(6, 57, 69, 85, 86, 109, 114, 91)] },
  { cls: 's2', h: 'The key exchanges', sub: 'The argument, in order',
    steps: [
      `The overview, then ${S(h, 1)}, ${S(h, 6)}, ${S(h, 7)}, ${S(h, 10)}`,
      `${S(h, 14)}, ${S(h, 19)}, ${S(h, 20)}, ${S(h, 21)}`,
      `${S(h, 30)}, ${S(h, 36)}, ${S(h, 40)}, ${S(h, 44)}`,
      `${S(h, 50)}, ${S(h, 52)}, ${S(h, 57)}, ${S(h, 60)}, ${S(h, 61)}, ${S(h, 69)}, ${S(h, 85)}, ${S(h, 86)}`,
      `${S(h, 88)}, ${S(h, 91)}, ${S(h, 93)}, ${S(h, 95)}, ${S(h, 98)}`,
      `${S(h, 100)}, ${S(h, 107)}, ${S(h, 109)}, ${S(h, 111)}, ${S(h, 114)}`,
      `${S(h, 119)}, ${S(h, 121)}, ${S(h, 122)}`,
    ],
    read: [OV, ...RS(1, 6, 7, 10, 14, 19, 20, 21, 30, 36, 40, 44, 50, 52, 57, 60, 61, 69, 85, 86, 88, 91, 93, 95, 98, 100, 107, 109, 111, 114, 119, 121, 122)] },
  { cls: 's3', h: 'The whole conversation', sub: 'All eight parts, in order',
    d: 'Read the parts in order and the overview last, as a check on what you took from them. Skip the optional stretches listed above.',
    steps: [1, 2, 3, 4, 5, 6, 7, 8].map(k => h.a(PT(k), `Part ${['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight'][k - 1]}`) + h.rt(PT(k))),
    read: [OV, ...[1, 2, 3, 4, 5, 6, 7, 8].map(PT)], extra: 'less with the optional stretches skipped' },
])}`,
    },
    {
      id: 'threads', title: 'Five threads that run through the parts',
      html: h => `
<p class="lede">The same few problems come back across the parts, sometimes fifty questions apart. These are the places where a later exchange answers an earlier one.</p>
${h.table([['Thread', '18%'], ['Where it appears', '46%'], ['Its sharpest statement', '']], [
  [`<b>Is it a zombie?</b>`,
   `${S(h, 5)} (F is not a zombie); ${S(h, 6)} (the six scenarios); ${S(h, 57)} and ${S(h, 60)} (a function without the mechanism); ${S(h, 86)} (a better zombie); ${S(h, 108)} and ${S(h, 109)} (default, not proof); ${S(h, 114)}`,
   `It &ldquo;proves zombies are the default outcome &mdash; but not that they&rsquo;re the only possible outcome&rdquo; (${S(h, 108)}).`],
  [`<b>Can the measurement be trusted?</b>`,
   `${S(h, 50)}&ndash;${S(h, 52)} (a scoring bug); ${S(h, 61)} (ridge R&sup2;, CKA, mutual information); ${S(h, 69)} and ${S(h, 85)} (shared slow trends); ${S(h, 104)} (the Pearson trap); ${S(h, 119)} and ${S(h, 123)} (baseline, drift, nulls)`,
   `Pearson r&nbsp;&asymp;&nbsp;0.99 on GABA<sub>B</sub>, cross-validated ridge R&sup2;&nbsp;&asymp;&nbsp;0.0001 (${S(h, 85)}).`],
  [`<b>Why the gates stay hidden</b>`,
   `${S(h, 100)} (many gating configurations, one voltage); ${S(h, 107)} (non-invertibility); ${S(h, 109)}&ndash;${S(h, 111)} (choice, information loss, incapacity); ${S(h, 120)} and ${S(h, 121)} (what each level of observation carries)`,
   `&ldquo;12 = 3&times;4 = 2&times;6 = 1&times;12&rdquo;: told only the product, you cannot recover the pair, and told only the spikes, a network cannot recover the gating (${S(h, 107)}).`],
  [`<b>The search machinery</b>`,
   `${S(h, 21)}&ndash;${S(h, 24)} (Collatz to Neural ODE); ${S(h, 30)}; ${S(h, 36)} (C1/C2, balloon expansion); ${S(h, 40)}&ndash;${S(h, 46)} (the LLM in the loop); ${S(h, 83)} and ${S(h, 86)} (the LLM&rsquo;s first architecture)`,
   `&ldquo;You are the LLM in this loop&rdquo; (${S(h, 40)}), until an API call takes the place; its first design gave the best spikes and no biology (${S(h, 86)}).`],
  [`<b>What it means outside the circuit</b>`,
   `${S(h, 9)} and ${S(h, 17)} (datasets nearer experience); ${S(h, 34)} and ${S(h, 89)} (MIMO); ${S(h, 91)}&ndash;${S(h, 95)} (substrate independence, gradual replacement); ${S(h, 96)}&ndash;${S(h, 98)} and ${S(h, 122)} (the next circuits)`,
   `Functional substrate independence holds; mechanistic substrate independence fails by default (${S(h, 88)}, ${S(h, 91)}).`],
])}
${h.box('The turn that only shows across parts', `<p>For most of the conversation a zero is read as a choice the network made: an alien solution, a function without the mechanism (${S(h, 57)}, ${S(h, 60)}, ${S(h, 86)}). In Part Seven Charith turns it round: perhaps the spikes simply do not carry the gating, so that no network trained on them could recover it (${S(h, 109)}, after the plain account of non-invertibility at ${S(h, 107)}). The sweep then gives different answers for different kinds of variable (${S(h, 114)}), and Part Eight generalises the point into what each level of observation can carry (${S(h, 120)}, ${S(h, 121)}). By the end the question is less whether the surrogate is a zombie than what its training signal contains.</p>`, 'gold')}`,
    },
    {
      id: 'found', title: 'What was established, and what was withdrawn',
      html: h => `
<p class="lede">The numbers the conversation turns on, where each was reported, and whether it still stands at the end.</p>
${h.table([['Result', '34%'], ['Where', '12%'], ['Status at the end', '']], [
  [`Volterra: spike r 0.549, 89/160 variables significant; LSTM 0.451, 4/160; Neural ODE untrained (r 0.007)`, S(h, 10),
   `Stands as reported. Measured before the conversation learned that correlation can come from shared drift, and not re-measured with cross-validated ridge R&sup2; here; ${S(h, 123)} lists the checks that could change it.`],
  [`The Neural ODE fails: flat loss from epoch 2, r 0.012`, S(h, 15), `Stands. Explained as a fading gradient over 2,000 steps (${S(h, 19)}).`],
  [`0/160 for every architecture`, S(h, 50), `${h.mark('old', 'overturned')} A bug in the scorer, fixed at ${S(h, 52)}.`],
  [`LTC: spikes 0.397, best single r 0.217, no variables recovered`, S(h, 57), `Stands, and holds at 128 dimensions (${S(h, 73)}).`],
  [`GRU-ODE: all 20 GABA<sub>B</sub> conductances at r&nbsp;&asymp;&nbsp;0.98`, S(h, 70), `${h.mark('old', 'overturned')} Shared slow trends: cross-validated ridge R&sup2; &asymp; 0.0001 (${S(h, 85)}). The answers at ${S(h, 72)}, ${S(h, 73)}, ${S(h, 77)} and ${S(h, 78)} carry the same note.`],
  { hot: true, cells: [`Fast&ndash;Slow Hierarchical ODE (the LLM&rsquo;s design): best spikes, 0.458, and 0/160`, S(h, 86), `Stands. Across eleven architectures, training on input and output alone recovers no biological variable.`] },
  { hot: true, cells: [`Auxiliary-loss sweep: synaptic conductances 19/40 decodable whenever biological supervision is added; TC gating and nRt states 0/60 at every weighting that adds it`, S(h, 114), `Stands. Read as zombie by choice for the conductances and as information loss or incapacity for the gates (${S(h, 109)}, ${S(h, 111)}).`] },
  [`Voltage supervision cannot identify gating; in Beniaguev&rsquo;s training the dendritic-voltage term gave gradients about 20,000 times smaller than the spike loss`, `${S(h, 100)}, ${S(h, 101)}`, `From a research report; a design point for the replication, not yet tested.`],
  [`A voltage-only baseline, detrending, a circular-shift null and identifiable gating products are all missing from the method`, S(h, 119), `Open. Ranked first among the research prompts because each could change the reading of every result above (${S(h, 123)}).`],
])}
<p><b>The early scenario reading.</b> Part One places the programme in Scenario F, partial equivalence (${S(h, 1)}, ${S(h, 6)}, ${S(h, 8)}). Nothing later withdraws it in so many words, but by the end the default has moved towards A, the zombie, for every architecture searched, with the qualification at ${S(h, 108)}: a default, not yet the only possible outcome.</p>`,
    },
    {
      id: 'notes', title: 'Notes on the pages',
      html: h => `
${h.box('What the pages leave out', `<p>Research prompts written in the chat, and the reports that came back, are summarised rather than reproduced (${S(h, 13)}, ${S(h, 117)}, ${S(h, 118)}, ${S(h, 123)}, ${S(h, 125)}). The documents list at the foot of every page names each file and the question it belongs to; the reports Charith uploaded are listed under descriptive placeholder names.</p>`)}
${h.box('The reports folder', `<p>The pages link the files Claude wrote in the chat to a <i>reports/</i> folder beside them. That folder is not yet on the site, so those links do not open.</p>`, 'warn')}
${h.box('Two visual guides', `<p>${S(h, 103)} and ${S(h, 104)} were answered with interactive guides written as React components: a nine-chapter guide with dental analogies and a ten-section advanced guide that ends on the Pearson trap. They are listed in the documents at the foot of each page.</p>`)}
${h.box('The model label', `<p>The answers are labelled Claude Opus 4.6, inferred from the date of the chat; the chat record does not store which model answered.</p>`)}`,
    },
  ],

  map: {
    title: 'The whole conversation as a map',
    lede: 'Each branch is a movement of the conversation; its leaves are the parts and their key exchanges. Click a node to open or close it. Drag to pan; hold Ctrl or &#8984; and scroll to zoom.',
    data: {
      t: 'La Masson 2002', s: 'One conversation, 125 questions, in reading order', c: 'root', ch: [
        { t: 'I · THE TEST BED', s: 'Parts One and Two', c: 'c-kh', ch: [
          { t: 'Part One · the A-R3 scenarios', s: '§1–12', ch: [
            { t: 'Six scenarios, A to F', s: 'zombie to partial equivalence · §6' },
            { t: 'Volterra recovers the most', s: '89/160 significant · §10' },
            { t: 'The Neural ODE learned nothing', s: 'r = 0.007 · §10', c: 'c-neg' },
          ] },
          { t: 'Part Two · why the Neural ODE fails', s: '§13–27', ch: [
            { t: 'The error signal fades', s: '2,000 integration steps · §19' },
            { t: 'Collatz becomes a search plan', s: '§21–24' },
            { t: 'Why Hodgkin–Huxley is an ODE', s: '§25' },
          ] },
        ] },
        { t: 'II · THE SEARCH', s: 'Parts Three and Four', c: 'c-vl', ch: [
          { t: 'Part Three · building the search', s: '§28–49', ch: [
            { t: 'Score against 160 variables', s: '§30' },
            { t: 'C1 family, C2 parameters', s: 'balloon expansion · §36' },
            { t: 'An LLM in the loop', s: '§40, §44' },
          ] },
          { t: 'Part Four · the search on real data', s: '§50–87', c: 'c-key', ch: [
            { t: '0/160 was a scoring bug', s: '§50, fixed §52', c: 'c-neg' },
            { t: 'LTC: better spikes, less biology', s: '§57' },
            { t: 'Pearson finds, ridge does not', s: '§69' },
            { t: 'GRU-ODE r = 0.98', s: 'overturned at §85', c: 'c-neg' },
            { t: 'Eleven architectures, no biology', s: '§86' },
          ] },
        ] },
        { t: 'III · WHAT IT MEANS', s: 'Part Five', c: 'c-pl', ch: [
          { t: 'Two substrate independences', s: 'functional yes, mechanistic no · §91' },
          { t: 'Gradual replacement', s: '§93' },
          { t: 'A Volterra kernel is a silicon neuron', s: '§95' },
          { t: 'Next: the L5 pyramidal neuron', s: '§96–98' },
        ] },
        { t: 'IV · TESTING IT AGAIN', s: 'Parts Six to Eight', c: 'c-fi', ch: [
          { t: 'Part Six · the L5 replication', s: '§99–104', ch: [
            { t: 'Voltage cannot identify gating', s: 'many-to-one · §100' },
          ] },
          { t: 'Part Seven · the auxiliary-loss sweep', s: '§105–116', c: 'c-key', ch: [
            { t: 'Choice, information loss, incapacity', s: '§109, §111' },
            { t: 'Conductances yes, fast gates never', s: '§114' },
          ] },
          { t: 'Part Eight · research first', s: '§117–125', ch: [
            { t: 'Baseline, drift, nulls', s: 'what the method missed · §119' },
            { t: 'Levels of observation', s: '§121' },
            { t: 'A prosthesis for cortex', s: '§122' },
          ] },
        ] },
        { t: 'THREADS', s: 'where one part answers another', c: 'c-br', ch: [
          { t: 'Is it a zombie?', s: '§5 → §57 → §86 → §108' },
          { t: 'Can the measurement be trusted?', s: '§50 → §69 → §85 → §119' },
          { t: 'Why the gates stay hidden', s: '§100 → §107 → §114 → §121' },
          { t: 'The search machinery', s: '§21 → §36 → §40 → §86' },
          { t: 'Outside the circuit', s: '§89 → §91 → §95 → §122' },
        ] },
      ],
    },
  },

  about: [
    '<b>Source</b>: the overview and eight parts published here, cut from one conversation of 24 February 2026, &ldquo;Neural ODE evaluation incomplete, Volterra and LSTM latent structure results&rdquo;, in the claude.ai project &ldquo;La Masson 2002&rdquo;. Every statement in this guide is taken from those pages; the guide adds the order, the routes and the cross-references.',
    '<b>Model page</b>: the reading order of the Descartes reviews, whose structure, styles and map engine this guide reuses.',
    '<b>Written</b> 2 December 2026. When a new conversation is published in this corpus the build lists it at the foot of the table in section 00 until the guide places it.',
  ],
};
