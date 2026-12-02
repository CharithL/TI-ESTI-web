/**
 * tidy-questions.mjs — tidies Charith's quoted questions on every page of the
 * Lyceum, at the author's request. It removes:
 *
 *   1. the editorial notes saying the questions were lightly edited, or
 *      corrected for spelling and grammar (requested 30 November 2026);
 *   2. the answer instructions inside the questions: demands for a yes or no,
 *      and limits on length such as "Answer in 4–5 lines", "Briefly answer" or
 *      "Answer in a few words" (requested 2 December 2026), together with the
 *      two section summaries that said only "A one-word answer.".
 *
 * Most of these sit in documents in the source library, which the build may
 * only read (CLAUDE.md, rule 1.3), so every build script runs this filter at
 * publish time, just before the notes script is added, and the library copies
 * keep their wording. The rules are narrow. Answer instructions are removed
 * only inside the elements that hold Charith's questions (span.st, and the
 * questions of the transcript pages), and every other byte is left as it was.
 * Other instructions, such as "Just list", "Answer separately" or "Answer in
 * English", are kept: they are often the request itself.
 */

/* ---------------------------------------------------------------- *
 * 1. Edit notes, anywhere on a page.
 * ---------------------------------------------------------------- */
const NOTE = String.raw`(?:(?:spelling|grammar)(?: and (?:spelling|grammar))? )?lightly edited`;
const WHAT = '(?:grammar and spelling|spelling and grammar|grammar|spelling)';

const EDIT_NOTE_RULES = [
  // A tag that is only the note, after a quoted question: ' <i>(Spelling lightly edited.)</i>'
  [new RegExp(String.raw`\s*<i>\(${NOTE}\.\)</i>`, 'gi'), ''],
  // A note closing a longer tag: '(Shortened; spelling lightly edited.)' -> '(Shortened.)'
  [new RegExp(String.raw`;\s*${NOTE}(?=\.\))`, 'gi'), ''],
  // A note opening one: '(Spelling lightly edited; the middle step …)' -> '(The middle step …)'
  [new RegExp(String.raw`\(${NOTE};\s*(\w)`, 'gi'), (m, c) => '(' + c.toUpperCase()],
  // In prose: 'The questions are Charith’s, corrected for grammar and spelling only.' -> 'The questions are Charith’s.'
  [new RegExp(`, corrected for ${WHAT} only`, 'g'), ''],
  // 'Charith’s questions are given as he wrote them, with grammar and spelling corrected and nothing else changed'
  //   -> 'Charith’s questions are his'
  [new RegExp(` are given as he wrote them, with ${WHAT} corrected(?: and nothing else changed)?`, 'g'), ' are his'],
  // '… labelled as his; spelling is lightly edited and gaps are marked …' -> '… labelled as his, and gaps are marked …'
  [new RegExp(`; ${WHAT} (?:is|are) lightly edited,? and `, 'g'), ', and '],
  // '… are his; spelling is lightly edited.' -> '… are his.'
  [new RegExp(`; ${WHAT} (?:is|are) lightly edited\\.`, 'g'), '.'],
  // 'Questions are lightly edited for spelling and grammar; replies are unchanged.' -> 'Replies are unchanged.'
  [new RegExp(`Questions are lightly edited for ${WHAT}; (\\w)`, 'g'), (m, c) => c.toUpperCase()],
  // 'The question is given as written, with grammar corrected. ' -> ''
  [new RegExp(`The question is given as written, with ${WHAT} corrected\\.\\s*`, 'g'), ''],
];

/* ---------------------------------------------------------------- *
 * 2. Answer instructions, inside Charith's questions only.
 * ---------------------------------------------------------------- */
const GAP = String.raw`(?:\s|<br\s*/?>)*`;          // spaces or line breaks before an instruction
const AFTER_SENTENCE = String.raw`(?<=[.?!])`;       // an instruction that is a sentence of its own

const QUESTION_RULES = [
  // '(Both asked for a yes or no in two sentences.)'
  [new RegExp(GAP + String.raw`<i>\((?:both )?asked for a yes or no[^)<]*\)</i>`, 'gi'), ''],
  // 'Yes or no, just a 1–2 sentence answer.'
  [new RegExp(GAP + String.raw`Yes or no, just an? [^.?!”<]{0,40}answer\.`, 'g'), ''],
  // '… research on them — just yes or no?' -> '… research on them?'
  [/\s*[—–]\s*(?:just )?yes or no(?=\?)/gi, ''],
  // 'Yes or no.'  'Yes or no?'  'Just yes or no.'  'Just say yes or no.'
  [new RegExp(AFTER_SENTENCE + GAP + String.raw`(?:Just say |Just )?[Yy]es or no[.?]`, 'g'), ''],
  // 'Answer in 4–5 lines.'  'Answer in 3–4 sentences.'  'Answer in 5–6 sentences for each.'
  // 'Answer in just one sentence.'  'Answer in a few words.'
  [new RegExp(AFTER_SENTENCE + GAP + String.raw`Answer (?:in|with|within) [^.?!”<]{0,40}?(?:lines?|sentences?|words?)(?: for each)?\.`, 'g'), ''],
  // 'Briefly answer.'  'Just give a short answer.'
  [new RegExp(AFTER_SENTENCE + GAP + String.raw`(?:Briefly answer|Just give a short answer)\.`, 'g'), ''],
  // '“So answer briefly — no need for long. So can we …' -> '“So can we …'
  [/(?<=“)(?:So )?answer briefly(?: — no need for long)?\.\s*/gi, ''],
  // 'List briefly and precisely' -> 'List precisely'; 'can you briefly list' -> 'can you list';
  // 'structure briefly, based on' -> 'structure, based on'
  [/\b([Ll]ist) briefly and /g, '$1 '],
  [/\bbriefly list\b/g, 'list'],
  [/ briefly(?=, based on)/g, ''],
];

/* Section summaries that only described the answer's length. */
const LEDE_RULES = [
  [/\s*<p class="lede">A one-word answer\.<\/p>/g, ''],
  [/(<p class="lede">[^<]*?), answered in a few words\.<\/p>/g, '$1.</p>'],
];

/* The elements that hold Charith's questions: span.st in the question blocks,
 * and div.q inside a question turn on the transcript pages. */
const QUESTION_OPENERS = [
  [/<span class="st"(?:\s[^>]*)?>/g, 'span'],
  [/<div class="row turn turn-q"[^>]*>(?:(?!<div class="row turn)[\s\S]){0,800}?<div class="q"(?:\s[^>]*)?>/g, 'div'],
];

/* Applies fn to the inside of every element the opener starts, matching
 * nested tags of the same name to find where the element ends. */
function mapInside(html, opener, tag, fn) {
  let out = '', last = 0, m;
  opener.lastIndex = 0;
  while ((m = opener.exec(html))) {
    const start = m.index + m[0].length;
    const tags = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'gi');
    tags.lastIndex = start;
    let depth = 1, t, end = -1;
    while ((t = tags.exec(html))) {
      if (t[1]) { if (--depth === 0) { end = t.index; break; } } else depth++;
    }
    if (end < 0) break;
    out += html.slice(last, start) + fn(html.slice(start, end));
    last = end;
    opener.lastIndex = end;
  }
  return out + html.slice(last);
}

const run = (s, rules) => rules.reduce((acc, [rx, to]) => acc.replace(rx, to), s);

/** Returns the html with the edit notes and answer instructions removed. */
export function tidyQuestions(html) {
  let out = run(html, EDIT_NOTE_RULES);
  for (const [opener, tag] of QUESTION_OPENERS) out = mapInside(out, opener, tag, q => run(q, QUESTION_RULES));
  return run(out, LEDE_RULES);
}

/** Lists anything still saying the questions were edited, or still limiting
 *  an answer inside a question, after the rules have run. */
export function leftovers(html) {
  const found = [];
  const note = /lightly edited|corrected for (?:grammar|spelling)|(?:grammar|spelling) corrected|edited for (?:spelling|grammar)|<p class="lede">A one-word answer/gi;
  for (const m of html.matchAll(note)) found.push(m[0]);
  const limit = /yes or no|\bAnswer (?:in|with|within) [^.?!”<]{0,40}?(?:lines?|sentences?|words?)\b|\bbriefly\b|short answer|no need for long/gi;
  for (const [opener, tag] of QUESTION_OPENERS) mapInside(html, opener, tag, q => {
    for (const m of q.matchAll(limit)) found.push(m[0]);
    return q;
  });
  return found;
}
