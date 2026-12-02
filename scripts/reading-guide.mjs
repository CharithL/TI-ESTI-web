/**
 * reading-guide.mjs — the reading guide that opens each corpus of the Lyceum.
 *
 * Every corpus is long: τί ἐστι; runs to forty-one documents, the La Masson
 * conversation to 125 questions. The Descartes reviews open with a guide written
 * for them (reading-order.html, the author's own index); this module gives every
 * other corpus the same kind of page, in the same house style and with the same
 * map engine, both taken from that page (scripts/reading-guides/guide.css, map.js).
 *
 * What each guide says lives in scripts/reading-guides/<corpus>.mjs. What it can
 * work out it works out at build time, from the pages the build is publishing:
 *   - each page's title and subtitle, so the guide never disagrees with the index;
 *   - the reading time of every page, and of every route, from its words;
 *   - any published page the guide does not yet place, which is listed at the
 *     end of its table rather than silently left out;
 *   - any link to a page that is not published, or to a section that is not on
 *     its page, which the build reports.
 * The guide is written by the build into the corpus folder as reading-order.html,
 * the name the Descartes guide already has, and gets the corpus's own banner like
 * any other page. This module works only on the text the build hands it; it
 * never opens, or writes to, the author's library.
 */

import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = join(dirname(fileURLToPath(import.meta.url)), 'reading-guides');
const CSS = readFileSync(join(HERE, 'guide.css'), 'utf8');
const MAP_JS = readFileSync(join(HERE, 'map.js'), 'utf8');

export const GUIDE_SLUG = 'reading-order';
const WPM = 200;   // careful reading of argument, not skimming

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The words a reader actually reads: no styles, scripts, contents lists or tags. */
export function countWords(html) {
  return html
    .replace(/<div class="([a-z]+)-banner">[\s\S]*?<p class="\1-cap">[\s\S]*?<\/p>\s*<\/div>/g, ' ')
    .replace(/<(style|script|nav)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[#a-z0-9]+;/gi, 'x')
    .split(/\s+/).filter(Boolean).length;
}

/** "8 min", "35 min", "2 h 40 min": exact under a quarter of an hour, then to five minutes. */
export function fmtTime(words) {
  const m = words / WPM;
  if (m < 15) return `${Math.max(1, Math.round(m))} min`;
  const r = Math.round(m / 5) * 5;
  if (r < 60) return `${r} min`;
  const h = Math.floor(r / 60), mm = r % 60;
  return mm ? `${h} h ${mm} min` : `${h} h`;
}

/**
 * Render a guide. `G` is the corpus's guide module; `pages` are the pages the
 * build is publishing, each { slug, out, title, sub, words }. Returns the page,
 * the card the index shows for it, and anything the build should warn about.
 */
export function renderGuide(G, pages) {
  const bySlug = new Map(pages.map(p => [p.slug, p]));
  const warnings = [];
  const placed = new Set();
  const page = slug => {
    const p = bySlug.get(slug);
    if (!p) warnings.push(`links to ${slug}.html, which is not published`);
    return p || { slug, out: `${slug}.html`, title: slug, sub: '', words: 0 };
  };
  /* a reading is a page ('slug') or one section of it ('slug#id'): from that
   * section's heading to the next heading that is itself a section, one with an
   * id, or to the page's closing notes. On the conversation pages that is one
   * question and its answer, whatever headings the answer has inside it. */
  const sectionWords = (slug, id) => {
    const html = page(slug).html || '';
    const m = html.match(new RegExp(`<h2\\b[^>]*\\sid="${id}"`));
    if (!m) { warnings.push(`links to ${slug}.html#${id}, which is not on that page`); return 0; }
    const rest = html.slice(m.index + m[0].length);
    const nx = rest.search(/<h2\b[^>]*\sid="|<div class="(foot|pt)"/);
    return countWords(html.slice(m.index, m.index + m[0].length + (nx < 0 ? rest.length : nx)));
  };
  const words = specs => specs.reduce((n, s) => {
    const [slug, id] = s.split('#');
    return n + (id ? sectionWords(slug, id) : page(slug).words);
  }, 0);

  const total = words(pages.map(p => p.slug));

  /* a link to a section must find an element with that id on the page */
  const linkTo = (slug, hash) => {
    const p = page(slug);
    if (hash && p.html && !new RegExp(`\\sid="${hash.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`).test(p.html)) {
      warnings.push(`links to ${slug}.html#${hash}, which is not on that page`);
    }
    return `${esc(p.out)}${hash ? '#' + esc(hash) : ''}`;
  };

  /* helpers the guide modules write their sections with */
  const h = {
    esc,
    /** reading time of every page in the corpus */
    total: () => fmtTime(total),
    /** a link to a page of the corpus, optionally to one of its sections */
    a: (slug, text, hash = '') => `<a href="${linkTo(slug, hash)}">${text ?? esc(page(slug).title)}</a>`,
    title: slug => esc(page(slug).title),
    /** reading time of pages ('slug') or of single sections ('slug#id'), as text, or as a chip */
    t: (...slugs) => fmtTime(words(slugs.flat())),
    rt: (...slugs) => `<span class="rt">${fmtTime(words(slugs.flat()))}</span>`,
    minutes: (...slugs) => Math.round(words(slugs.flat()) / WPM),
    /** reading lanes: [{ cls: 'a'|'b'|…, hd, nodes: [{ n, slug, hash, t, d, hot, seed, read }] }];
     * a node's time is its page's, or that of the readings it lists in `read` */
    lanes: (lanes, one = false) => `<div class="lanes${one ? ' one' : ''}">
${lanes.map(l => `  <div class="lane ${l.cls || 'a'}">
    <div class="hd">${l.hd}</div>
${l.nodes.map(n => `    <div class="nd${n.hot ? ' hot' : ''}${n.seed ? ' seed' : ''}"><span class="num">${n.n}</span><div class="t">${n.slug ? h.a(n.slug, n.t ?? undefined, n.hash) : n.t}${n.read ? h.rt(n.read) : n.slug && n.time !== false ? h.rt(n.slug) : ''}</div><div class="d">${n.d}</div></div>`).join('\n')}
  </div>`).join('\n')}
</div>`,
    /** a numbered chain of steps: [{ t, d, gold }] */
    chain: links => `<div class="chain">
${links.map(l => `  <div class="lk${l.gold ? ' gold' : ''}"><div class="t">${l.t}</div><div class="d">${l.d}</div></div>`).join('\n')}
</div>`,
    /** routes by the time a reader has: [{ cls: 's1'…, h, sub, d, steps: [html], read: ['slug', 'slug#id', …] }] */
    routes: rs => `<div class="routes">
${rs.map(r => `  <div class="gc ${r.cls}">
    <div class="h">${r.h}</div>
    ${r.sub ? `<div class="sub">${r.sub}</div>` : ''}
    ${r.d ? `<div class="d">${r.d}</div>` : ''}
    <ol>${r.steps.map(s => `<li>${s}</li>`).join('')}</ol>
    ${r.read ? `<div class="tot">About ${fmtTime(words(r.read))} of reading${r.extra ? ', ' + r.extra : ''}</div>` : ''}
  </div>`).join('\n')}
</div>`,
    /** a plain table: cols [[label, width]], rows [[html, …]] or { hot, cells } */
    table: (cols, rows) => `<table>
  <thead><tr>${cols.map(([c, w]) => `<th${w ? ` style="width:${w}"` : ''}>${c}</th>`).join('')}</tr></thead>
  <tbody>
${rows.map(r => { const cells = Array.isArray(r) ? r : r.cells; return `    <tr${r.hot ? ' class="hot"' : ''}>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`; }).join('\n')}
  </tbody>
</table>`,
    box: (title, body, cls = '') => `<div class="box${cls ? ' ' + cls : ''}">${title ? `<h4>${title}</h4>` : ''}${body}</div>`,
    mark: (kind, text) => `<span class="mk ${kind}">${text}</span>`,
  };

  /* 00 — every page at a glance, in reading order. Rows name a page by slug; its
   * title and subtitle come from the page itself. */
  const atlasRows = [];
  let n = 0;
  for (const grp of G.atlas.groups) {
    if (grp.label) atlasRows.push(`    <tr class="grp"><td colspan="4">${grp.label}</td></tr>`);
    for (const r of grp.rows) {
      const p = page(r.slug);
      placed.add(r.slug);
      n++;
      atlasRows.push(`    <tr${r.hot ? ' class="hot"' : ''}><td>${n}</td><td>${h.a(r.slug, `<b>${r.label ? r.label : esc(p.title)}</b>`)}${r.mark ? ' ' + r.mark : ''}<span class="sm">${r.sub ?? esc(p.sub)}</span></td><td class="tm">${fmtTime(p.words)}</td><td>${r.line}</td></tr>`);
    }
  }
  const unplaced = pages.filter(p => !placed.has(p.slug));
  if (unplaced.length) {
    atlasRows.push(`    <tr class="grp"><td colspan="4">Published since this guide was written</td></tr>`);
    for (const p of unplaced) {
      n++;
      atlasRows.push(`    <tr><td>${n}</td><td>${h.a(p.slug, `<b>${esc(p.title)}</b>`)}<span class="sm">${esc(p.sub)}</span></td><td class="tm">${fmtTime(p.words)}</td><td><i>Not yet placed in the reading order.</i></td></tr>`);
      warnings.push(`${p.out} is published but not placed in the reading guide`);
    }
  }
  const atlas = `<table class="atlas">
  <thead><tr><th style="width:4%">#</th><th style="width:31%">Page</th><th style="width:10%;white-space:nowrap">Reading</th><th>${G.atlas.lineHead || 'The line to keep'}</th></tr></thead>
  <tbody>
${atlasRows.join('\n')}
  </tbody>
</table>`;

  const fill = s => String(s)
    .replace(/\{pages\}/g, String(pages.length))
    .replace(/\{time\}/g, fmtTime(total));

  const sections = [
    { id: 'atlas', title: G.atlas.title, html: `${G.atlas.lede ? `<p class="lede">${fill(G.atlas.lede)}</p>\n` : ''}${atlas}${G.atlas.after ? '\n' + G.atlas.after(h) : ''}` },
    ...G.sections.map(s => ({ id: s.id, title: s.title, html: s.html(h) })),
  ];
  const num = i => String(i).padStart(2, '0');
  const mapNo = sections.length;

  /* the map: labels are plain text, escaped before the engine sets them as HTML */
  const tree = d => ({ t: esc(d.t), ...(d.s ? { s: esc(d.s) } : {}), ...(d.c ? { c: d.c } : {}), ...(d.ch ? { ch: d.ch.map(tree) } : {}) });
  const data = JSON.stringify(tree(G.map.data)).replace(/<\//g, '<\\/');

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(G.head.title)}</title>
<meta name="description" content="${esc(G.head.description)}">
<style>
${CSS}</style>
</head>
<body>
<div class="wrap">
<div class="title">
  <div class="eyebrow">${G.eyebrow}</div>
  <h1>${G.h1}</h1>
  <p class="sub">${G.sub}</p>
</div>

<div class="prov">
${G.prov.map(([k, v]) => `  <div><b>${k}</b>${fill(v)}</div>`).join('\n')}
</div>

<div class="box">
  <h4>Abstract</h4>
${fill(G.abstract(h)).trim()}
</div>

<div class="aim">
  <div class="lbl">${G.question.lbl}</div>
  <p class="big">${G.question.big}</p>
${G.question.more ? G.question.more(h).trim() : ''}
</div>

<div class="cav"><b>How to use this guide.</b> ${fill(G.howto(h)).trim()}</div>

<nav class="toc">
  <div class="pl">${G.tocLabel || 'This guide'}</div>
  <ol start="0">
${sections.map(s => `    <li><a href="#${s.id}">${s.title}</a></li>`).join('\n')}
    <li><a href="#map">${G.map.title}</a></li>
  </ol>
</nav>

${sections.map((s, i) => `<h2 id="${s.id}"><span class="n">${num(i)}</span>${s.title}</h2>\n${s.html.trim()}`).join('\n\n')}

<h2 id="map"><span class="n">${num(mapNo)}</span>${G.map.title}</h2>
<p class="lede">${G.map.lede}</p>

<p class="printonly"><i>The interactive map is available only in the web version; it reproduces, as a collapsible tree, the structure of the sections above.</i></p>
<div class="mm bleed" id="mm">
  <div class="mmbar">
    <button id="mmFit">Fit</button>
    <button id="mmAll">Expand all</button>
    <button id="mmTwo">Two levels</button>
    <button id="mmIn">+</button>
    <button id="mmOut">&minus;</button>
    <button id="mmFull">Full screen</button>
    <span class="tip" id="mmTip">Scroll the page normally; hold Ctrl or &#8984; to zoom the map.</span>
  </div>
  <div class="mmstage" id="mmStage">
    <svg class="mmsvg" id="mmSvg"></svg>
    <div class="mmcanvas" id="mmCanvas"></div>
  </div>
</div>

<div class="foot">
  <h4>About this guide</h4>
  <ul>
${G.about.map(li => `    <li>${fill(li)}</li>`).join('\n')}
    <li><b>Reading times</b> are worked out from the words on each page at about ${WPM} a minute, the pace of careful reading. Tables, maps and diagrams take longer than their word count suggests.</li>
  </ul>
</div>

</div>
<script>
${MAP_JS.replace('/*DATA*/', data)}</script>
</body>
</html>
`;
  return { html, title: G.card.title, sub: G.card.sub, warnings };
}

/**
 * The guide as an item the build can publish beside its documents. `pages` are
 * the build's own items; `textOf(item)` returns the HTML a reader will see.
 */
export async function guideItem(key, items, textOf) {
  const G = (await import(`./reading-guides/${key}.mjs`)).default;
  const pages = items.map(it => { const html = textOf(it); return { slug: it.slug, out: it.out, title: it.title, sub: it.sub || it.eyebrow || '', html, words: countWords(html) }; });
  const r = renderGuide(G, pages);
  for (const w of r.warnings) console.warn(`     ! reading guide: ${w}`);
  return {
    guide: true, name: `${GUIDE_SLUG}.html`, src: null, slug: GUIDE_SLUG, out: `${GUIDE_SLUG}.html`,
    html: r.html, bytes: Buffer.byteLength(r.html), mtime: Date.now(),
    title: r.title, sub: r.sub, eyebrow: '', tag: G.card.tag || 'READING ORDER', lang: 'en', pdf: null, xform: null,
    group: { key: 'start', label: G.card.group || 'Start here', blurb: G.card.blurb },
  };
}
