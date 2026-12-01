/**
 * strip-edit-notes.mjs — removes the editorial notes saying that Charith's
 * questions were lightly edited, or corrected for spelling and grammar, from
 * every page published on the Lyceum.
 *
 * The author asked on 30 November 2026 for these notes to come off the whole
 * site. Most of them sit in documents in the source library, which the build
 * may only read (CLAUDE.md, rule 1.3), so each build script runs this filter
 * at publish time, just before the notes script is added, and the library
 * copies keep their wording. The filter is narrow on purpose: it removes only
 * the edit notes and leaves every other byte of a document as it was. Tags
 * that also say something else, such as "(Shortened; spelling lightly
 * edited.)", keep the rest: "(Shortened.)".
 */

const NOTE = String.raw`(?:(?:spelling|grammar)(?: and (?:spelling|grammar))? )?lightly edited`;
const WHAT = '(?:grammar and spelling|spelling and grammar|grammar|spelling)';

const RULES = [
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

/** Anything still saying the questions were edited, after the rules have run. */
export const LEFTOVER = /lightly edited|corrected for (?:grammar|spelling)|(?:grammar|spelling) corrected|edited for (?:spelling|grammar)/i;

/** Returns the html with every edit note removed. */
export function stripEditNotes(html) {
  let out = html;
  for (const [rx, to] of RULES) out = out.replace(rx, to);
  return out;
}
