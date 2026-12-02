/**
 * The reading guide for τί ἐστι; — forty-one documents on Plato and the
 * Socratic question, read as six projects. Rendered by ../reading-guide.mjs.
 * The index groups the documents by kind (reviews, papers, notes …); this guide
 * groups them by the question each project asks, and says which page is each
 * project's hub, which are its parts, and which are earlier drafts.
 */

/* the pages, by project */
const VL = 'argument-vlastos-elenchus', ME = 'master-from-elenchus-to-forms', FL = 'flowchart-corrected-flow',
      FS = 'map-five-solutions', NF = 'debate-nozick-vs-fine', DE = 'development-elenchus-to-forms',
      MM = 'mindmap-elenchus-to-forms', AE = 'anthology-the-problem-of-the-elenchus',
      SE = 'sinhala-elenchus-to-forms', SV = 'sinhala-vlastos-elenchus';
const RS = 'review-socratic-metaphysics', DT = 'master-dancy-and-the-threshold', DG = 'dancy-complete-study-guide';
const FP = 'path-how-to-read-gail-fine', FM = 'method-how-gail-fine-argues', FY = 'fine-on-the-forms-synthesis',
      FW = 'fine-against-the-two-worlds', CI = 'compare-irwin-vs-fine', CW = 'compare-white-irwin-fine',
      DD = 'dispute-what-demand-do-the-forms-answer';
const SH = 'start-here-reading-guide', AM = 'anthology-platos-metaphysics', CN = 'canon-most-cited-articles',
      C1 = 'note-platos-metaphysics-chapter-1-the-missing-link', TI = 'master-reading-the-timaeus',
      DF = 'definition-form-receptacle', SI = 'silverman-dialectic-of-essence-reading-guide', SA = 'sayre-platos-late-ontology-reading-guide';
const RD = 'review-development-and-design', MD = 'master-development-and-design', CR = 'paper-creaks-unreliably',
      HG = 'the-historicity-gate', BR = 'bromberg-2019-ch1-greek-tragedy-and-the-socratic-tradition';
const HB = 'master-how-the-argument-was-built', LS = 'sweep-langford-and-the-paradox-of-analysis',
      WJ = 'paper-what-justifies-the-question', IS = 'paper-informative-synonyms', SQ = 'paper-the-same-question-from-the-beginning',
      PR = 'note-the-paradox-and-the-regress', MX = 'note-the-matrix', DM = 'note-the-determinable';

const sid = n => `s${String(n).padStart(2, '0')}`;
const S = (h, slug, id, text) => h.a(slug, text, id);   // a named section of a page

export default {
  card: {
    title: 'The reading order',
    sub: 'The forty-one documents as six projects: where to start, a spine through the whole, routes by the time you have, and which pages are hubs, parts or earlier drafts.',
    blurb: 'A guide to the corpus: six projects, a spine through them, shorter routes, and what each project concludes.',
  },
  head: {
    title: 'The reading order — τί ἐστι;',
    description: 'A reading guide to τί ἐστι;, the Plato corpus: forty-one documents read as six projects, a spine through the whole, routes by the time you have, the threads that cross the projects, and what each concludes.',
  },
  eyebrow: 'Reading guide &middot; Ti Esti &middot; forty-one documents, six projects',
  h1: '<span lang="grc">τί ἐστι;</span>',
  sub: 'Forty-one documents on Plato and the Socratic question, read not by kind but by the question each project asks, with a spine through the whole and shorter routes for a reader who has an hour, an afternoon or a week',
  prov: [
    ['Documents', '{pages}, in six projects'],
    ['Kinds', 'Reviews, papers, master documents, notes, sweeps, guides and maps'],
    ['Languages', 'English; two documents in Sinhala'],
    ['Reading time', 'About {time} in all'],
  ],

  abstract: h => `
  <p>The index sorts these documents by kind: reviews, papers, master documents, notes. That is how they were made, not how they are read. Read by question, they fall into six projects. Each project has a hub, the page where its argument is gathered; the other pages are its parts, its maps, its earlier drafts or its source notes.</p>
  <ul>
    <li><b>I &middot; The elenchus.</b> How Socrates argues, and how Vlastos takes that method to the Forms.</li>
    <li><b>II &middot; Socratic metaphysics.</b> Whether asking &ldquo;what is piety?&rdquo; already commits Socrates to a metaphysics.</li>
    <li><b>III &middot; Gail Fine on the Forms.</b> What the Forms are, on the most careful modern reading, and how to read her.</li>
    <li><b>IV &middot; Plato&rsquo;s metaphysics.</b> From definition to Form to receptacle: the book chapter, its companion on the <i>Timaeus</i>, and guides to the field.</li>
    <li><b>V &middot; Development and design.</b> Whether Plato changed his mind, and whether the dialogues can tell us what Socrates thought.</li>
    <li><b>VI &middot; What justifies the question.</b> The papers: why ask &ldquo;what is F?&rdquo; first at all.</li>
  </ul>
  <p><b>The order of the projects is an argument.</b> It runs from the method (I), to what the method commits Socrates to (II), to what the Forms are (III, IV), and then turns back on the whole enterprise: by what right we read a development into the dialogues (V), and by what right the question is asked at all (VI). Section 01 gives a spine of nine pages that carries the argument through all six.</p>
  <p><b>What the corpus finds, in one line.</b> &ldquo;What is F?&rdquo; does not by itself give a Form; it gets there only through premises Plato argues for late, if at all. And the demand to define first is not false but downstream: it rests on presuppositions that raise questions of their own.</p>`,

  question: {
    lbl: 'The question the forty-one documents share',
    big: 'What does Socrates&rsquo; question, &ldquo;what is it?&rdquo;, commit him to, and what entitles him to ask it?',
    more: h => `
  <p><b>Two halves.</b> Projects I to IV follow the commitments forward: from the method of refutation to definitions, from definitions to Forms, from Forms to the receptacle in the <i>Timaeus</i>. Projects V and VI turn back: whether the order in which the dialogues are read is evidence of anything, and whether the priority of definition can be justified without a regress.</p>`,
  },

  howto: h => `Projects are numbered I&ndash;VI here and pages 1&ndash;41 in reading order. In each project the hub comes first or second and is marked ${h.mark('key', 'hub')}; ${h.mark('old', 'earlier draft')} marks a page superseded by a later one; ${h.mark('si', 'සිංහල')} marks the two pages in Sinhala; ${h.mark('opt', 'reference')} marks guides to scholars&rsquo; books, read beside the book rather than straight through. Most pages open with a map of their own argument and end with an interactive tree; quotations carry their page, and claims that are Charith&rsquo;s rather than a cited author&rsquo;s are marked as such.`,

  atlas: {
    title: 'The forty-one documents at a glance',
    lede: 'Grouped by project, each in its reading order.',
    groups: [
      { label: 'I &middot; The elenchus: from refutation to the Forms', rows: [
        { slug: VL, sub: 'Argument &middot; Vlastos, &ldquo;The Socratic Elenchus&rdquo;, move by move',
          line: 'Vlastos begins by refuting his own earlier view: Socrates believes the elenchus proves moral theses true, which he can believe only by relying on an unstated assumption about the human mind.' },
        { slug: ME, hot: true, mark: '<span class="mk key">hub</span>', sub: 'Master document &middot; Robinson, Vlastos, Irwin, Nozick, Fine',
          line: 'Vlastos&rsquo;s chain: the elenchus proves more than its form allows, so it assumes (A); (A) cannot be supported from inside, the <i>Meno</i> grounds it by recollection, and recollection needs Forms. Irwin, Nozick and Fine examine the chain; they are not rungs on it.' },
        { slug: FL, sub: 'Flowchart &middot; the chain on one page',
          line: 'The chain with the three who test it set off the spine: each attacks one node, and the node tells you what is at stake.' },
        { slug: FS, sub: 'Map &middot; Fine&rsquo;s five solutions',
          line: 'There are two problems, not one, and the solution Irwin holds, which Fine adopts, solves only one of them.' },
        { slug: NF, sub: 'Debate &middot; Nozick 1995, Fine 1996',
          line: 'All four, Vlastos, Irwin, Nozick and Fine, agree that Socrates is sincere; they disagree about what he thinks he has.' },
        { slug: DE, label: 'From Elenchus to Forms: Robinson to Vlastos', sub: 'Development &middot; the earlier companion piece, and Irwin&rsquo;s reply',
          line: 'Irwin&rsquo;s position did not change between 1977 and 1995; his defence did, completely, now resting the disavowal of knowledge on the priority of definition.' },
        { slug: MM, label: 'From Elenchus to Forms: the mind map', sub: 'Mind map &middot; the whole debate as a tree',
          line: 'Robinson to Fine as one interactive tree, for finding your place in the master document.' },
        { slug: AE, sub: 'Anthology &middot; the problem of the elenchus, 1983&ndash;2009',
          line: 'Twenty-one contributions in Wolfsdorf&rsquo;s order, each in its own words. The founding thesis is withdrawn in the volume in which it appeared, and everything after is a fight over what survives.' },
      ] },
      { label: 'II &middot; Socratic metaphysics: what the <i>Euthyphro</i> is committed to', rows: [
        { slug: RS, hot: true, mark: '<span class="mk key">hub</span>', sub: 'Review &middot; Prior and his five opponents',
          line: 'The &ldquo;no&rdquo; verdicts share one instrument, and nobody in this literature has argued, as a thesis, that the <i>Euthyphro</i> contains no metaphysical theory: the negative has been assumed, inherited or reached as a by-product.' },
        { slug: DT, sub: 'Master document &middot; Dancy&rsquo;s criterion, and Charith&rsquo;s objections',
          line: 'Subtract four distinctions the literature runs together and one claim of Dancy&rsquo;s is left: the Socratic arguments do not require an ontology. And it enters his method as a property of the method before the method is run.' },
        { slug: DG, mark: '<span class="mk opt">reference</span>', sub: 'Study guide &middot; Dancy, <i>Plato&rsquo;s Introduction of Forms</i>',
          line: 'Dancy&rsquo;s book chapter by chapter, from Socratic definitions to pure standards and explanatory Forms.' },
      ] },
      { label: 'III &middot; Gail Fine on the Forms', rows: [
        { slug: FP, mark: '<span class="mk key">hub</span>', sub: 'Reading path &middot; three books, nine stages',
          line: 'A staged path through Fine&rsquo;s three books, from orientation to the synthesis, with three routes by time and six traps.' },
        { slug: FM, sub: 'Method &middot; how she builds an argument',
          line: 'She says the same thing in both introductions, deliberately, with three additions; where she writes &ldquo;in my view&rdquo; she has stepped out of the survey voice to commit.' },
        { slug: FY, hot: true, sub: 'Synthesis &middot; across three books',
          line: 'Forms are not meanings or particulars but explanatory properties. The engine is compresence, not flux; difference is not separation; and there are no two worlds.' },
        { slug: FW, sub: 'Argument &middot; the two worlds, stage by stage',
          line: 'The two worlds survive as two kinds of entity and collapse as two sealed compartments of the mind: sensibles can be known, and knowledge is a kind of belief.' },
        { slug: CI, sub: 'Comparison &middot; Irwin and Fine',
          line: 'Not the two sides you expect: Irwin answers why there had to be Forms, Fine what they are. Read Irwin&rsquo;s chapter V before the hinge of the reading path.' },
        { slug: CW, sub: 'Comparison &middot; White, Irwin and Fine',
          line: 'All three build the metaphysics out of the epistemology. The real disagreement turns on one idea, White&rsquo;s &ldquo;really F&rdquo;, which once granted forces two worlds.' },
        { slug: DD, sub: 'Dispute map &middot; twelve positions',
          line: 'What demand do the Forms answer? The head-on conflict is Cherniss against Fine over <i>Phaedo</i> 74b&ndash;c; Prior and Grabowski reject the question instead of answering it.' },
      ] },
      { label: 'IV &middot; Plato&rsquo;s metaphysics: definition, Form, receptacle', rows: [
        { slug: SH, sub: 'Field guide &middot; for a modern philosopher',
          line: 'Where to start in the books: a weekend route through Silverman, the <i>Meno</i>, the <i>Phaedo</i> and the <i>Republic</i>, eight traps, and a map of the dialogues.' },
        { slug: C1, hot: true, mark: '<span class="mk key">hub</span>', sub: 'Chapter 1 of a book on Plato&rsquo;s metaphysics',
          line: '&ldquo;What is F?&rdquo; does not by itself give a Form. Five steps get there; the last hides two claims, existence and separation, that the middle dialogues assert but do not argue, and <i>Timaeus</i> 51b&ndash;52a is the one place Plato states the Forms&rsquo; existence as a conclusion.' },
        { slug: TI, sub: 'Companion to Chapter 1 &middot; a working study',
          line: 'The <i>Timaeus</i> is Plato&rsquo;s and late. In 48e&ndash;52d the what-is-it test is run on the elements, which fail it; the receptacle passes it, and only the Forms pass it fully.' },
        { slug: DF, sub: 'Wrap-up &middot; the three steps as one map',
          line: 'Plato needs definitions; definitions with an ontological dimension become Forms; Forms need a receptacle. On every branch a regress stops in something that needs no next link.' },
        { slug: AM, sub: 'Anthology &middot; seven problems, in his words and theirs',
          line: 'Why posit Forms, what they are, participation, knowledge and belief, the Sun, Line and Cave, Plato against Plato, and the rescue of falsehood, each with the passages checked.' },
        { slug: CN, sub: 'Canon &middot; the articles the field argues with',
          line: 'Counted across Fine&rsquo;s anthology and <i>On Ideas</i>, Owen outranks Vlastos almost two to one: the map of whose positions still have to be answered.' },
        { slug: SI, mark: '<span class="mk opt">reference</span>', sub: 'Reading guide &middot; Silverman, <i>The Dialectic of Essence</i>',
          line: 'Silverman&rsquo;s book chapter by chapter, as maps of its argument.' },
        { slug: SA, mark: '<span class="mk opt">reference</span>', sub: 'Reading guide &middot; Sayre, <i>Plato&rsquo;s Late Ontology</i>',
          line: 'Sayre&rsquo;s book chapter by chapter, as maps of its argument.' },
      ] },
      { label: 'V &middot; Development and design: did Plato change his mind?', rows: [
        { slug: HG, sub: 'Map &middot; the historicity of Socrates',
          line: 'Three tests of whether the dialogues can tell us what Socrates thought, all failed: the genre is fiction, the authors share an inheritance, and their agreement is intertextuality, not corroboration.' },
        { slug: RD, hot: true, mark: '<span class="mk key">hub</span>', sub: 'Review &middot; Brandwood, Nails, Thesleff, Vlastos, Kahn',
          line: 'Zero the chronology and ask what survives: internal evidence yields an order of dependence, not of composition, so developmentalism cannot be derived from the texts alone. The position it adopts is a logical-first developmentalism.' },
        { slug: CR, sub: 'Paper &middot; Nails, Thesleff and the state of developmentalism',
          line: 'What Nails and Thesleff establish about the order of composition and what they do not, whether developmentalism is over, and what that costs the priority-of-definition paper.' },
        { slug: BR, sub: 'Argument map &middot; Bromberg on Greek tragedy',
          line: 'Tragedy is evidence for the reception of Socrates once the question is what his name already meant, and by when: an idea of Socrates was circulating by the 420s, before Plato.' },
        { slug: MD, label: 'Development and Design: the earlier draft', mark: '<span class="mk old">earlier draft</span>', sub: 'Master document &middot; Brandwood, Vlastos, Kahn, Wolfsdorf',
          line: 'The review in an earlier form, with Brandwood, Vlastos, Kahn and Wolfsdorf and the same result; the review adds Nails and Thesleff. Read the review.' },
      ] },
      { label: 'VI &middot; What justifies the question: the papers', rows: [
        { slug: HB, mark: '<span class="mk key">start</span>', sub: 'Master document &middot; the research trail',
          line: 'Socrates&rsquo; question asked from the inside: four problems packed in it, all four about the question rather than the answer, and the paper they imply.' },
        { slug: SQ, hot: true, mark: '<span class="mk key">hub</span>', sub: 'Paper &middot; the two papers merged',
          line: 'Two regresses in the priority of definition, four places they could stop, and aporia seen from the side of the answer. Nothing here refutes the priority of definition; it is downstream.' },
        { slug: WJ, mark: '<span class="mk old">earlier draft</span>', sub: 'Paper &middot; the first half, on its own',
          line: 'The question presupposes unity, explanatoriness, coextension, semantic fit and a unique answer; each presupposition is a question in turn, and the regress makes the priority of definition downstream, not false.' },
        { slug: IS, mark: '<span class="mk old">earlier draft</span>', sub: 'Paper &middot; the second half, on its own',
          line: 'The paradox of analysis applies to the Socratic demand for a definition; the literature has reached its remedy without knowing it, and the remedy with the priority principle yields an unformulated regress.' },
        { slug: LS, sub: 'Sweep &middot; Langford and the paradox of analysis',
          line: 'One near-direct statement linking the paradox to Socrates and two partial ones, all by one author in one reference work, none developed: checked in the books, not assumed.' },
        { slug: PR, sub: 'Note &middot; toward the paper&rsquo;s &sect;3.3',
          line: 'Six formulations of the paradox of analysis side by side: Husserl&rsquo;s first horn is circularity, Langford&rsquo;s is triviality, and the escapes each needs aggravate the other.' },
        { slug: MX, sub: 'Source note &middot; for &sect;1 and &sect;8 of the merged paper',
          line: '<i>Meno</i> 78d&ndash;79e in full, Benson&rsquo;s use of Belnap and Steel, and what a Belnap matrix is not, including whether it is like an embedding matrix.' },
        { slug: DM, sub: 'Source note &middot; a correction to &sect;1',
          line: 'The determinable Charith proposed is Belnap and Steel&rsquo;s own equivalence-question, the form Benson calls accurate and sets aside; it is right, and it makes the problem worse.' },
      ] },
      { label: 'In Sinhala', rows: [
        { slug: SE, mark: '<span class="mk si">සිංහල</span>', sub: 'From Elenchus to Forms, the master document, in Sinhala',
          line: 'From Elenchus to Forms, its sections and their order kept, in Sinhala.' },
        { slug: SV, mark: '<span class="mk si">සිංහල</span>', sub: 'Vlastos, &ldquo;The Socratic Elenchus&rdquo;: a study guide in Sinhala',
          line: 'The structure of Vlastos&rsquo;s argument: Socrates has a method but no name for it, the standard elenchus in four steps, and Vlastos&rsquo;s reversal.' },
      ] },
    ],
  },

  sections: [
    {
      id: 'spine', title: 'Where to start: a spine through the whole',
      html: h => `
<p class="lede">Nine steps, one or two pages each, that carry the corpus&rsquo;s argument through all six projects. Where a page is long, the step names the sections to read; the rest of the page can wait.</p>
${h.chain([
  { t: `${h.a(HG, 'The Historicity Gate')} ${h.rt(HG)}`, d: `Before anything else, what kind of text a dialogue is: three tests of whether Plato can tell us what Socrates thought, and why all three fail. Project V.` },
  { t: `${h.a(VL, 'How Vlastos Builds His Case')} ${h.rt(VL)}`, d: `The method itself, move by move: the elenchus, the &ldquo;say what you believe&rdquo; rule, and the unstated assumption (A). Project I.` },
  { gold: true, t: `${h.a(ME, 'From Elenchus to Forms')}: ${S(h, ME, 'atlas', 'the map')}, ${S(h, ME, 'probs', '&sect;01&ndash;03')} and ${S(h, ME, 'chain', '&sect;20&ndash;23')} ${h.rt(`${ME}#atlas`, `${ME}#probs`, `${ME}#five`, `${ME}#stake`, `${ME}#chain`, `${ME}#payoff`, `${ME}#spine`, `${ME}#testers`)}`, d: `The problem, which is two problems; the five solutions and what each costs; then the chain from elenchus to Forms and the three who test it. Project I&rsquo;s hub.` },
  { gold: true, t: `${h.a(RS, 'Socratic Metaphysics')}: ${S(h, RS, 'question', '&sect;01&ndash;04')} and ${S(h, RS, 'leaves', '&sect;18')} ${h.rt(`${RS}#atlas`, `${RS}#question`, `${RS}#texts`, `${RS}#agreed`, `${RS}#threshold`, `${RS}#leaves`)}`, d: `Whether the <i>Euthyphro</i>&rsquo;s demand already carries a metaphysics: the two proof texts, what all five opponents agree, the threshold problem, and what the chapter establishes. Project II&rsquo;s hub.` },
  { t: `${h.a(FY, 'Gail Fine on the Forms')} ${h.rt(FY)}`, d: `What the Forms are on the best modern defence: explanatory properties, separate only in that they could exist uninstantiated, and no two worlds. Project III.` },
  { gold: true, t: `${h.a(C1, 'The Missing Link')} ${h.rt(C1)}`, d: `Why &ldquo;what is F?&rdquo; does not by itself give a Form: the five steps, the two claims left unargued, and the one passage that argues them. Project IV&rsquo;s hub.` },
  { t: `${h.a(TI, 'Reading the Timaeus')} ${h.rt(TI)}`, d: `That passage, <i>Timaeus</i> 51b&ndash;52a, read closely: the what-is-it test run on the elements, and the one argument for the Forms&rsquo; existence. Project IV.` },
  { gold: true, t: `${h.a(RD, 'Development and Design')}: ${S(h, RD, 'stress', '&sect;01&ndash;03')}, ${S(h, RD, 'adopted', '&sect;30')} and ${S(h, RD, 'unsettled', '&sect;32')} ${h.rt(`${RD}#atlas`, `${RD}#stress`, `${RD}#two`, `${RD}#three`, `${RD}#adopted`, `${RD}#unsettled`)}`, d: `The turn back: suppose Plato wrote everything in one year, and ask which developmental claims survive. Then the position adopted, and what is not settled. Project V&rsquo;s hub.` },
  { gold: true, t: `${h.a(HB, 'Starting Where Socrates Starts')} ${h.rt(HB)}, then ${h.a(SQ, 'The Same Question from the Beginning')} ${h.rt(SQ)}`, d: `The question turned on itself: the research trail that found four problems in it, and the paper that follows two of them into a regress. Project VI.` },
])}
<p><b>Why this order?</b> It follows the commitments of Socrates&rsquo; question forward and then turns back on them, as the Descartes reviews do. The historicity gate comes first because every later step reads Socrates in Plato&rsquo;s dialogues, and the gate says what that can and cannot mean. The papers come last because they ask what entitles anyone to start where the first eight steps start.</p>
<p><b>Already know the field?</b> Start at the hub of the project you need; each hub links to its parts. <b>New to it?</b> Read ${h.a(SH, 'the guide for a modern philosopher')} first: it says which books to open, in what order, and the eight traps for a reader arriving from modern philosophy.</p>`,
    },
    {
      id: 'projects', title: 'The six projects, each in its order',
      html: h => `
<p class="lede">Every document, in the order to read it within its project. The highlighted page in each is the hub.</p>
${h.lanes([
  { cls: 'a', hd: 'I &middot; The elenchus', nodes: [
    { n: 1, slug: VL, d: 'Vlastos&rsquo;s own case, before the debate about it.' },
    { n: 2, slug: ME, hot: true, t: 'From Elenchus to Forms', d: `The hub. It gathers the pages below: its ${S(h, ME, 'five', '&sect;02')} is the five-solutions map, ${S(h, ME, 'disavow', '&sect;10&ndash;13')} the development page, ${S(h, ME, 'noz1', '&sect;14&ndash;19')} the Nozick&ndash;Fine debate, ${S(h, ME, 'spine', '&sect;22&ndash;23')} the flowchart.` },
    { n: 3, slug: FL, d: 'The chain on one page: the quickest way back into the master.' },
    { n: 4, slug: FS, d: 'Fine&rsquo;s map of the field, with Charith&rsquo;s sketch corrected.' },
    { n: 5, slug: NF, d: 'The Nozick&ndash;Fine exchange as a four-way grid.' },
    { n: 6, slug: DE, t: 'Robinson to Vlastos', d: 'The earlier companion piece: Vlastos&rsquo;s chapter II and Irwin&rsquo;s reply of 1995.' },
    { n: 7, slug: MM, t: 'The mind map', d: 'The debate as a full-screen interactive tree.' },
    { n: 8, slug: AE, d: 'Afterwards: what twenty-six years of scholarship made of Vlastos.' },
  ] },
  { cls: 'b', hd: 'II &middot; Socratic metaphysics', nodes: [
    { n: 9, slug: RS, hot: true, d: `The hub: Prior&rsquo;s chapter, his five opponents, and the <i>Euthyphro</i> in four hands (${S(h, RS, 'text', '&sect;21')}). Its structure is the model for the Descartes reviews.` },
    { n: 10, slug: DT, d: 'Dancy in his own words, and the place where his conclusion enters his method.' },
    { n: 11, slug: DG, d: 'Dancy&rsquo;s book chapter by chapter: read beside the book.' },
  ] },
])}
${h.lanes([
  { cls: 'c', hd: 'III &middot; Gail Fine on the Forms', nodes: [
    { n: 12, slug: FP, hot: true, d: 'The hub: what to read in her three books, in what order, and which pages.' },
    { n: 13, slug: FM, d: 'How she argues, so that her &ldquo;in my view&rdquo; can be told from her survey voice.' },
    { n: 14, slug: FY, d: 'Where the path ends: the synthesis across the three books.' },
    { n: 15, slug: FW, d: 'One stage of it in detail: the two worlds removed, and what replaces them.' },
    { n: 16, slug: CI, d: 'Irwin beside her: the long version of the argument she compresses.' },
    { n: 17, slug: CW, d: 'White added: the one idea that forces two worlds.' },
    { n: 18, slug: DD, d: 'The wider dispute: twelve answers to what the Forms are for.' },
  ] },
  { cls: 'd', hd: 'IV &middot; Plato&rsquo;s metaphysics', nodes: [
    { n: 19, slug: SH, d: 'For a newcomer: the books, the traps and a weekend route.' },
    { n: 20, slug: C1, hot: true, d: 'The hub: Chapter 1, the missing link between definition and Form.' },
    { n: 21, slug: TI, d: 'Its companion: the one argument for the Forms&rsquo; existence.' },
    { n: 22, slug: DF, d: 'The wrap-up: definition, Form and receptacle on one map.' },
    { n: 23, slug: AM, d: 'Seven problems in Plato&rsquo;s words and his commentators&rsquo;.' },
    { n: 24, slug: CN, d: 'Whose articles still have to be answered.' },
    { n: 25, slug: SI, d: 'Silverman&rsquo;s book, chapter by chapter: reference.' },
    { n: 26, slug: SA, d: 'Sayre&rsquo;s book, chapter by chapter: reference.' },
  ] },
])}
${h.lanes([
  { cls: 'e', hd: 'V &middot; Development and design', nodes: [
    { n: 27, slug: HG, d: 'Three minutes on whether Plato can tell us what Socrates thought.' },
    { n: 28, slug: RD, hot: true, d: 'The hub: zero the chronology, and see what survives.' },
    { n: 29, slug: CR, d: 'The chronology part as a paper, and its cost to the papers of project VI.' },
    { n: 30, slug: BR, d: 'One source behind the historicity gate, mapped.' },
    { n: 31, slug: MD, seed: true, t: 'Development and Design: the earlier draft', d: 'Only for the history of the argument; the review supersedes it.' },
  ] },
  { cls: 'f', hd: 'VI &middot; What justifies the question', nodes: [
    { n: 32, slug: HB, d: 'The research trail: how the question turned into four problems.' },
    { n: 33, slug: SQ, hot: true, d: 'The hub: the merged paper, the version to read and cite.' },
    { n: 34, slug: WJ, seed: true, d: 'Its first half as a separate paper, for a shorter read.' },
    { n: 35, slug: IS, seed: true, d: 'Its second half as a separate paper.' },
    { n: 36, slug: LS, d: 'The literature checked for the paradox of analysis.' },
    { n: 37, slug: PR, d: 'Source note: the paradox&rsquo;s six formulations.' },
    { n: 38, slug: MX, d: `Source note: the <i>Meno</i> passage and Belnap&rsquo;s matrix.` },
    { n: 39, slug: DM, d: 'Source note: the determinable, a correction to &sect;1.' },
  ] },
])}
<p><b>Not in the lanes</b>: the two pages in Sinhala (40 and 41 in the table), <span lang="si">${h.a(SE)}</span> ${h.rt(SE)}, the master document of project I, and <span lang="si">${h.a(SV)}</span> ${h.rt(SV)}, a study guide to Vlastos&rsquo;s argument. Read them in place of the English pages they render, 2 and 1.</p>`,
    },
    {
      id: 'routes', title: 'Routes, by the time you have',
      html: h => `
<p class="lede">Read whole, the corpus runs to about ${h.total()}. These routes keep the argument at three lengths. Times are worked out from the pages and sections themselves.</p>
${h.routes([
  { cls: 's1', h: 'The short route', sub: 'The argument in outline',
    steps: [
      `${h.a(HG, 'The Historicity Gate')}`,
      `${h.a(FL, 'The corrected flow')}: the chain from elenchus to Forms`,
      `${S(h, RS, 'leaves', 'Socratic Metaphysics &sect;18')}: what the chapter establishes`,
      `${S(h, C1, 's01', 'The Missing Link &sect;01')}: the chain at a glance`,
      `${S(h, RD, 'stress', 'Development and Design &sect;01')}: zero the chronology`,
      `${h.a(HB, 'Starting Where Socrates Starts')}`,
    ],
    read: [HG, FL, `${RS}#leaves`, `${C1}#s01`, `${RD}#stress`, HB] },
  { cls: 's2', h: 'The spine', sub: 'The nine steps of section 01',
    d: 'The argument through all six projects, at the depth of its hubs.',
    steps: [
      `${h.a(HG, 'Historicity')}, ${h.a(VL, 'Vlastos')}, ${h.a(ME, 'From Elenchus to Forms', 'atlas')}`,
      `${h.a(RS, 'Socratic Metaphysics', 'question')}, ${h.a(FY, 'Fine')}`,
      `${h.a(C1, 'The Missing Link')}, ${h.a(TI, 'the Timaeus')}`,
      `${h.a(RD, 'Development and Design', 'stress')}, ${h.a(HB, 'the trail')}, ${h.a(SQ, 'the paper')}`,
    ],
    read: [HG, VL, `${ME}#atlas`, `${ME}#probs`, `${ME}#five`, `${ME}#stake`, `${ME}#chain`, `${ME}#payoff`, `${ME}#spine`, `${ME}#testers`,
           `${RS}#atlas`, `${RS}#question`, `${RS}#texts`, `${RS}#agreed`, `${RS}#threshold`, `${RS}#leaves`, FY, C1, TI,
           `${RD}#atlas`, `${RD}#stress`, `${RD}#two`, `${RD}#three`, `${RD}#adopted`, `${RD}#unsettled`, HB, SQ] },
  { cls: 's3', h: 'Every project, whole', sub: 'The six hubs and their parts',
    d: 'Every page except the earlier drafts, the Sinhala pages and the three book guides, which are read beside their books.',
    steps: [
      `Project I ${h.rt(VL, ME, FL, FS, NF, DE, MM, AE)}`,
      `Project II ${h.rt(RS, DT)}`,
      `Project III ${h.rt(FP, FM, FY, FW, CI, CW, DD)}`,
      `Project IV ${h.rt(SH, C1, TI, DF, AM, CN)}`,
      `Project V ${h.rt(HG, RD, CR, BR)}`,
      `Project VI ${h.rt(HB, SQ, LS, PR, MX, DM)}`,
    ],
    read: [VL, ME, FL, FS, NF, DE, MM, AE, RS, DT, FP, FM, FY, FW, CI, CW, DD, SH, C1, TI, DF, AM, CN, HG, RD, CR, BR, HB, SQ, LS, PR, MX, DM] },
])}
<p>The three book guides add ${h.t(DG, SI, SA)}, the two earlier drafts of the papers and the earlier draft of the review ${h.t(WJ, IS, MD)}, and the two Sinhala pages ${h.t(SE, SV)}.</p>`,
    },
    {
      id: 'threads', title: 'Six threads that cross the projects',
      html: h => `
<p class="lede">The projects were written at different times and rarely cite one another, but the same few problems run through them. These are the places where one project answers another.</p>
${h.table([['Thread', '17%'], ['Where it appears', '47%'], ['Its sharpest statement', '']], [
  [`<b>The priority of definition</b>`,
   `I (${S(h, ME, 'irwin95', 'Irwin answers back')}: the disavowal rests on it); II (${h.a(DT, 'Dancy&rsquo;s requirements')}); IV (${S(h, C1, 's02', 'step 1 of the chain')}); VI (${h.a(SQ, 'the merged paper')})`,
   `Not false but downstream: before asking whether knowing the definition comes first, ask what entitles anyone to ask for it (VI).`],
  [`<b>The <i>Euthyphro</i>&rsquo;s demand</b>`,
   `II (${S(h, RS, 'texts', 'the two proof texts')}, ${S(h, RS, 'text', 'the text in four hands')}); VI (${h.a(SQ, 'aporia at 11b')}); IV (${h.a(AM, 'why posit Forms at all?')})`,
   `Nobody has argued, as a thesis, that the dialogue contains no metaphysical theory (II).`],
  [`<b>The <i>Meno</i></b>`,
   `I (${S(h, ME, 'chain', 'recollection grounds (A)')}); III (${h.a(FP, 'the reading path')}); VI (${h.a(MX, 'Meno 78d&ndash;79e')}, ${h.a(IS, 'circularity at 79')}); II (${h.a(DG, 'Dancy on why the Meno matters')})`,
   `Vlastos&rsquo;s chain runs through it: the <i>Meno</i> grounds (A) by recollection, and recollection needs Forms (I).`],
  [`<b>Separation and two worlds</b>`,
   `III (${h.a(FW, 'the two worlds')}, ${h.a(CW, 'White&rsquo;s &ldquo;really F&rdquo;')}); II (${S(h, RS, 'vallen', 'two senses of separation')}, ${S(h, RS, 'separation', '&sect;28')}); IV (${S(h, C1, 's06', 'step 5, the gap')})`,
   `Two kinds of entity, not two sealed compartments of the mind (III).`],
  [`<b>Chronology</b>`,
   `V (${S(h, RD, 'stress', 'zero the chronology')}, ${h.a(CR, 'Creaks Unreliably')}); I (${S(h, ME, 'chain', 'the developmental chain')}); V&rarr;VI (${h.a(CR, 'what it costs the paper')})`,
   `Internal evidence yields an order of dependence, not of composition (V).`],
  [`<b>Regress</b>`,
   `VI (${h.a(SQ, 'two regresses')}, ${h.a(PR, 'the paradox and the regress')}); IV (${h.a(DF, 'where each regress stops')}, ${h.a(AM, 'participation and the Third Man')}); II (${S(h, RS, 'belnap', 'the erotetic test')})`,
   `On every branch of the wrap-up map, a chain that would run forever ends in something that does not need the next link (IV).`],
])}
${h.box('The finding that crosses the most projects', `<p>One step recurs in four projects without any of them naming it in the others: the move from a definition that never fails to an object that exists, separately. Project IV shows Plato asserting it in the middle dialogues and stating it as the conclusion of an argument only in the <i>Timaeus</i> (${S(h, C1, 's06', 'The Missing Link, step 5')}). Project I needs it at the last node of Vlastos&rsquo;s chain, where recollection needs Forms. Project II asks whether the <i>Euthyphro</i> already takes it, and project VI asks what entitles anyone to the first half of it, the demand for a definition. Read in this order, the corpus is one long examination of that step.</p>`, 'gold')}`,
    },
    {
      id: 'found', title: 'What each project concludes',
      html: h => `
<p class="lede">Each hub&rsquo;s own conclusion, and what it leaves open.</p>
${h.table([['Project', '16%'], ['Conclusion', '48%'], ['Open', '']], [
  [`I &middot; ${h.a(ME, 'The elenchus')}`, `Vlastos&rsquo;s chain from elenchus to Forms, with Irwin, Nozick and Fine as its examiners.`, `The two nodes where the chain is weakest are marked in the master&rsquo;s own caveat.`],
  { hot: true, cells: [`II &middot; ${h.a(RS, 'Socratic metaphysics')}`, `The negative, that the <i>Euthyphro</i> has no metaphysics, has never been defended as a thesis; the two &ldquo;no&rdquo; verdicts share one instrument.`, `Where the threshold for &ldquo;having a metaphysics&rdquo; lies (${S(h, RS, 'where', '&sect;16')}); real definition, left open (${S(h, RS, 'realdef', '&sect;30')}).`] },
  [`III &middot; ${h.a(FY, 'Gail Fine')}`, `Forms are explanatory properties, separate only modally, and there are no two worlds.`, `Cherniss against Fine on <i>Phaedo</i> 74b&ndash;c (${h.a(DD, 'the dispute')}).`],
  { hot: true, cells: [`IV &middot; ${h.a(C1, 'Plato&rsquo;s metaphysics')}`, `&ldquo;What is F?&rdquo; does not by itself give a Form; existence and separation are argued only at <i>Timaeus</i> 51b&ndash;52a.`, `The Timaeus study is a working study and will grow; its open questions are listed (${S(h, TI, 's10', '&sect;10')}).`] },
  [`V &middot; ${h.a(RD, 'Development and design')}`, `Developmentalism is not derivable from internal evidence alone; the position adopted is a logical-first developmentalism. The historicity gate fails all three tests.`, `What is not settled, listed by the review itself (${S(h, RD, 'unsettled', '&sect;32')}).`],
  [`VI &middot; ${h.a(SQ, 'What justifies the question')}`, `The priority of definition is not false but downstream; the burden is on its defender to say which terms are exempt from the regress, and why.`, `Drafted for submission; the source notes correct and extend &sect;1 and &sect;8.`],
])}`,
    },
    {
      id: 'notes', title: 'Notes on the corpus',
      html: h => `
${h.box('Hubs, parts and earlier drafts', `<p>Three pages are earlier versions of others. ${h.a(MD)} is the earlier draft of ${h.a(RD)}, which adds Nails and Thesleff and reaches the same result; the index shows both, with nearly the same name. ${h.a(WJ)} and ${h.a(IS)} are the two halves of ${h.a(SQ)} in their earlier, separate form. Four more are parts of a hub: the five-solutions map, the development page, the Nozick&ndash;Fine debate and the corrected flow all reappear inside ${h.a(ME)}.</p>`, 'warn')}
${h.box('Guides to books, and the guide to the field', `<p>${h.a(DG)}, ${h.a(SI)} and ${h.a(SA)} are guides to other scholars&rsquo; books, chapter by chapter; they are read beside the book. ${h.a(SH)} is a guide to the field&rsquo;s books for a reader new to it; this page is the guide to the documents themselves.</p>`)}
${h.box('Formats', `<p>The four papers and the Socratic Metaphysics review also have PDFs, linked from their cards in the index. ${h.a(MM)} runs full screen and has no banner. The two Sinhala pages are translations for reading, not separate arguments.</p>`)}`,
    },
  ],

  map: {
    title: 'The whole corpus as a map',
    lede: 'Each branch is a project; its leaves are the pages and what each finds. Click a node to open or close it. Drag to pan; hold Ctrl or &#8984; and scroll to zoom.',
    data: {
      t: 'τί ἐστι;', s: 'Forty-one documents, six projects', c: 'root', ch: [
        { t: 'I · THE ELENCHUS', s: 'from refutation to the Forms', c: 'c-kh', ch: [
          { t: 'How Vlastos builds his case', s: 'the unstated assumption (A)' },
          { t: 'From Elenchus to Forms', s: 'hub · the chain and its examiners', c: 'c-key' },
          { t: 'Maps and parts', s: 'flowchart · five solutions · debate · development' },
          { t: 'The anthology, 1983–2009', s: 'what survives the withdrawal' },
          { t: 'In Sinhala', s: 'the master; a study guide', c: 'c-wf' },
        ] },
        { t: 'II · SOCRATIC METAPHYSICS', s: 'what the Euthyphro is committed to', c: 'c-vl', ch: [
          { t: 'Prior and five opponents', s: 'hub · the negative never defended', c: 'c-key' },
          { t: 'Dancy and the threshold', s: 'the conclusion inside the method' },
          { t: 'Dancy, chapter by chapter', s: 'reference' },
        ] },
        { t: 'III · GAIL FINE', s: 'what the Forms are', c: 'c-fi', ch: [
          { t: 'The reading path', s: 'hub · three books, nine stages', c: 'c-key' },
          { t: 'The synthesis', s: 'explanatory properties; no two worlds' },
          { t: 'Method, two worlds, comparisons', s: 'Irwin · White · the dispute' },
        ] },
        { t: 'IV · PLATO’S METAPHYSICS', s: 'definition, Form, receptacle', c: 'c-ir', ch: [
          { t: 'The Missing Link', s: 'hub · five steps, two claims unargued', c: 'c-key' },
          { t: 'Reading the Timaeus', s: 'the one argument for the Forms' },
          { t: 'Definition, Form, Receptacle', s: 'where each regress stops' },
          { t: 'Guides to the field', s: 'start here · anthology · canon · Silverman · Sayre' },
        ] },
        { t: 'V · DEVELOPMENT AND DESIGN', s: 'did Plato change his mind?', c: 'c-wf', ch: [
          { t: 'The Historicity Gate', s: 'three tests, all failed' },
          { t: 'Development and Design', s: 'hub · zero the chronology', c: 'c-key' },
          { t: 'Creaks Unreliably', s: 'Nails and Thesleff' },
          { t: 'Bromberg', s: 'Socrates before Plato' },
          { t: 'The earlier draft', s: 'superseded by the review', c: 'c-neg' },
        ] },
        { t: 'VI · WHAT JUSTIFIES THE QUESTION', s: 'the papers', c: 'c-bs', ch: [
          { t: 'Starting Where Socrates Starts', s: 'the research trail' },
          { t: 'The Same Question from the Beginning', s: 'hub · downstream, not false', c: 'c-key' },
          { t: 'Its two halves', s: 'earlier drafts', c: 'c-neg' },
          { t: 'Sweep and source notes', s: 'Langford · paradox · matrix · determinable' },
        ] },
        { t: 'THREADS', s: 'where one project answers another', c: 'c-br', ch: [
          { t: 'The priority of definition', s: 'I · II · IV · VI' },
          { t: 'The Euthyphro’s demand', s: 'II · VI · IV' },
          { t: 'The Meno', s: 'I · III · VI' },
          { t: 'Separation and two worlds', s: 'III · II · IV' },
          { t: 'Chronology', s: 'V · I · VI' },
          { t: 'Regress', s: 'VI · IV · II' },
        ] },
      ],
    },
  },

  about: [
    '<b>Source</b>: the forty-one documents published here. Every statement in this guide is taken from them, mostly from each page&rsquo;s own summary or conclusion; the guide adds the projects, the order, the routes and the cross-references.',
    '<b>Model page</b>: the reading order of the Descartes reviews, whose structure, styles and map engine this guide reuses; that series is itself built on the structure of the Socratic Metaphysics review.',
    '<b>Written</b> 2 December 2026. When a new document is published in this corpus the build lists it at the foot of the table in section 00 until the guide places it.',
  ],
};
