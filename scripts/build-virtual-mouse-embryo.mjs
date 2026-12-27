#!/usr/bin/env node
/**
 * build-virtual-mouse-embryo.mjs — builds docs/virtual-mouse-embryo/: the pages
 * of the Virtual Mouse Embryo project, which grows mouse brain wiring from rules
 * of development and tests the rules on mice the model was not tuned on. Adapted
 * from build-digital-baby.mjs, whose machinery it shares.
 *
 * As with Digital Baby, these documents were written for the site, from the
 * project's public repository (github.com/CharithL/Virtual-Mouse-embryo) and the
 * papers it cites, so their sources live here, in
 * scripts/virtual-mouse-embryo-notes/, and any session can rebuild them.
 * --source or MOUSE_EMBRYO_SOURCE points the build somewhere else. Either way
 * the source folder is read-only: the build reads from it and writes only to
 * docs/.
 *
 * Copies by allowlist, never by denylist. Each document is a single
 * self-contained HTML file and is published verbatim, apart from the banner and
 * the notes script added at publish time.
 *
 * Usage:  node scripts/build-virtual-mouse-embryo.mjs [--source "<dir>"] [--dry]
 */

import { readdirSync, statSync, mkdirSync, cpSync, readFileSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { join, basename, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tidyQuestions } from './tidy-questions.mjs';
import { guideItem } from './reading-guide.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const argOf = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const DRY = args.includes('--dry');

const SOURCE = argOf('--source', process.env.MOUSE_EMBRYO_SOURCE || join(ROOT, 'scripts', 'virtual-mouse-embryo-notes'));
const OUT    = join(ROOT, 'docs', 'virtual-mouse-embryo');   // another site inside the same Pages site

/* ------------------------------------------------------------------ *
 * ALLOWLIST — a file is published only if it matches one of these.
 * Add patterns here when you add a new document family.
 * ------------------------------------------------------------------ */
const ALLOW = [
  /^\d\d-[a-z0-9-]+\.html$/i,    // the numbered research notes
];

/* Safety guard. These pages are written to carry no raster images: their
 * figures are inline SVG and their artwork comes from scripts/assets-virtual-
 * mouse-embryo/, whose public-domain sources are credited on the index. An
 * <img> inside a document would be a photograph or scan of unknown standing,
 * so it stops the build rather than going out silently. */
function guardImages(name, html) {
  const n = (html.match(/<img\b[^>]*>/gi) || []).length;
  if (n > 0) {
    console.error(`\n  ! ABORT: ${name} contains ${n} <img> tag(s).`);
    console.error(`    Documents in this corpus carry no images. Check their source before publishing.`);
    process.exit(1);
  }
}

/* Card artwork. scripts/art-credits-virtual-mouse-embryo.json maps a slug to a
 * public-domain artwork, and scripts/assets-virtual-mouse-embryo/art/<slug>.jpg is
 * the card image. A document with no entry, or no file, gets a card without one. */
const ASSETS = join(ROOT, 'scripts', 'assets-virtual-mouse-embryo');
const ART_FILE = join(ROOT, 'scripts', 'art-credits-virtual-mouse-embryo.json');
const ART = existsSync(ART_FILE) ? JSON.parse(readFileSync(ART_FILE, 'utf8')) : {};
const artFor = slug => (ART[slug] && existsSync(join(ASSETS, 'art', slug + '.jpg')) ? ART[slug] : null);

/* The banner added to the top of each published document: the document's own
 * artwork shown whole, over a band of Susi's Still Life with Mice, darkened and blurred,
 * the same backdrop on every page. The library copies are never touched. */
const BANNER_CSS = `<style>
.mouse-banner{position:relative;display:block;width:100%;height:clamp(190px,27vw,320px);
margin:0 0 28px;overflow:hidden;background:#1f130a;isolation:isolate}
.mouse-banner img{border:0;max-width:none}
.mouse-banner .mouse-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 50%;
filter:blur(2px) saturate(1.1) brightness(.5)}
.mouse-banner .mouse-fg{position:absolute;top:0;bottom:0;right:clamp(14px,7vw,110px);height:100%;width:auto;
max-width:52%;object-fit:contain;box-shadow:0 0 48px rgba(0,0,0,.55)}
.mouse-banner .mouse-shade{position:absolute;inset:0;
background:linear-gradient(90deg,rgba(20,11,4,.82),rgba(20,11,4,.16) 58%),
linear-gradient(0deg,rgba(20,11,4,.5),transparent 42%)}
.mouse-banner .mouse-home{position:absolute;z-index:2;left:clamp(16px,4.5vw,52px);top:50%;transform:translateY(-50%);
font:700 clamp(2rem,4.8vw,3.5rem)/1 Constantia,"Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif;
color:#fbf2e3;text-decoration:none;text-shadow:0 2px 26px rgba(0,0,0,.65)}
.mouse-banner .mouse-home span{display:block;color:#e8b27a;font-weight:400}
.mouse-banner .mouse-home:hover{color:#e8b27a}
.mouse-banner .mouse-cap{position:absolute;z-index:2;right:14px;bottom:9px;margin:0;max-width:62%;text-align:right;
font:400 10.5px/1.45 ui-sans-serif,system-ui,"Segoe UI",sans-serif;letter-spacing:.04em;color:rgba(247,236,218,.7)}
@media (max-width:640px){
.mouse-banner{height:clamp(150px,42vw,210px)}
.mouse-banner .mouse-fg{max-width:60%;right:10px}
.mouse-banner .mouse-home{font-size:1.75rem;left:15px}
.mouse-banner .mouse-cap{display:none}}
@media print{.mouse-banner{display:none}}
</style>`;

function addBanner(html, slug, art) {
  const block = `${BANNER_CSS}
<div class="mouse-banner">
  <img class="mouse-bg" src="assets/banner-bg.jpg" alt="" aria-hidden="true">
  <img class="mouse-fg" src="assets/banner/${slug}.jpg" alt="${esc(art.caption)}">
  <div class="mouse-shade"></div>
  <a class="mouse-home" href="./" title="Virtual Mouse Embryo — all pages">Virtual <span>Mouse Embryo</span></a>
  <p class="mouse-cap">${esc(art.caption)}</p>
</div>`;
  const body = html.match(/<body[^>]*>/i);
  if (body) return html.replace(body[0], body[0] + '\n' + block);
  return null;
}

/* Private notes, for the author only, as on the other sites: Hypothesis loads
 * only in a browser switched on with ?notes=on (off with ?notes=off). */
const NOTES_JS = `<script>
(function () {
  try {
    var q = location.search;
    if (/[?&]notes=on(&|$)/.test(q)) localStorage.setItem('lyceum-notes', 'on');
    if (/[?&]notes=off(&|$)/.test(q)) localStorage.removeItem('lyceum-notes');
    if (localStorage.getItem('lyceum-notes') !== 'on') return;
  } catch (e) { return; }
  var c = document.createElement('script');
  c.type = 'application/json'; c.className = 'js-hypothesis-config';
  c.textContent = JSON.stringify({ openSidebar: false, showHighlights: 'always' });
  document.head.appendChild(c);
  var s = document.createElement('script');
  s.src = 'https://hypothes.is/embed.js'; s.async = true;
  document.head.appendChild(s);
})();
</script>`;
const addNotes = html => {
  const i = html.toLowerCase().lastIndexOf('</body>');
  return i >= 0 ? html.slice(0, i) + NOTES_JS + '\n' + html.slice(i) : html + '\n' + NOTES_JS + '\n';
};

/* The notes in the order they are numbered. One group for now, the project's first
 * test; add a group with a test on the file number when a second one starts. */
const GROUPS = [
  { key: 'whisker-map', test: () => true, label: 'The whisker map',
    blurb: 'The first test: what real mice show, the rule of growth, and how the rule will be judged.' },
];

const TAG = () => 'RESEARCH NOTE';

/* The reading guide: a page written for the site, not one of the notes. Its
 * content is scripts/reading-guides/<GUIDE>.mjs; scripts/reading-guide.mjs
 * renders it and counts the words of the notes being published, so its reading
 * times follow them. It heads the index, in a group of its own ("Start here"). */
const GUIDE = 'virtual-mouse-embryo';

/* ------------------------------------------------------------------ */

const dec = s => s
  .replace(/&mdash;/g, '—').replace(/&ndash;/g, '–')
  .replace(/&middot;/g, '·').replace(/&rsquo;/g, '’').replace(/&lsquo;/g, '‘')
  .replace(/&ldquo;/g, '“').replace(/&rdquo;/g, '”').replace(/&hellip;/g, '…')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
  .replace(/\s+/g, ' ').trim();

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const strip = s => dec(s.replace(/<[^>]+>/g, ' '));

function meta(html, filename) {
  const t  = html.match(/<title>([\s\S]*?)<\/title>/i);
  const sb = html.match(/class="sub"[^>]*>([\s\S]{0,600}?)<\/p>/i);
  const ch = html.match(/class="ch"[^>]*>([\s\S]{0,120}?)<\/span>/i);

  const title = t ? dec(strip(t[1])) : basename(filename, extname(filename));
  const dash  = title.split(/\s+—\s+/);            // "Main — subtitle"
  return {
    title: dash[0].trim(),
    eyebrow: ch ? strip(ch[1]) : '',
    sub: sb ? strip(sb[1]) : dash.slice(1).join(' — ').trim(),
    fullTitle: title,
  };
}

function slug(name) {
  return basename(name, extname(name))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72) || 'document';
}

function collect() {
  if (!existsSync(SOURCE)) { console.error(`Source not found: ${SOURCE}`); process.exit(1); }
  const items = [];
  for (const name of readdirSync(SOURCE)) {
    const full = join(SOURCE, name);
    let st; try { st = statSync(full); } catch { continue; }
    if (!st.isFile()) continue;
    if (!ALLOW.some(rx => rx.test(name))) continue;

    const html = readFileSync(full, 'utf8');
    guardImages(name, html);
    const s = slug(name);
    items.push({
      src: full, name, slug: s, out: s + '.html',
      bytes: st.size, tag: TAG(name), lang: 'en',
      ...meta(html, name),
    });
  }
  return items.sort((a, b) => a.name.localeCompare(b.name));   // in the order they are numbered
}

/* The index, in the catalogue style of the other corpora: parchment, copper
 * serif heads and bookplate cards. The hero shows the mice in Susi's still life, over a
 * darkened copy of the painting, so that they stay large enough to see. */
const CSS = `
:root{
--bg:#f1e6d2;--panel:rgba(255,250,241,.8);--panel-solid:#fbf5ea;
--ink:#2a1b10;--ink-2:#5a3116;--ink-3:#7a5a40;
--cu:#853b0b;--rule:rgba(133,59,11,.26);--rule-2:rgba(133,59,11,.12);--umber:#1f130a;
--br:#2c5a4c;
--serif:Constantia,"Palatino Linotype",Palatino,"Book Antiqua",Charter,"Iowan Old Style",Georgia,serif;
--sans:Candara,Optima,"Gill Sans","Gill Sans MT","Segoe UI",ui-sans-serif,sans-serif;
--mono:ui-monospace,"SF Mono",Menlo,Consolas,monospace;
--shadow:0 1px 0 rgba(255,255,255,.6) inset,0 14px 28px -22px rgba(70,35,10,.55)}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){
--bg:#171009;--panel:rgba(44,31,20,.74);--panel-solid:#2a1e13;
--ink:#f0e4cf;--ink-2:#d8bf9b;--ink-3:#a88d6c;
--cu:#e2a26b;--rule:rgba(226,162,107,.28);--rule-2:rgba(226,162,107,.12);--br:#7fc0aa;
--shadow:0 14px 30px -20px rgba(0,0,0,.8)}}
:root[data-theme="dark"]{
--bg:#171009;--panel:rgba(44,31,20,.74);--panel-solid:#2a1e13;
--ink:#f0e4cf;--ink-2:#d8bf9b;--ink-3:#a88d6c;
--cu:#e2a26b;--rule:rgba(226,162,107,.28);--rule-2:rgba(226,162,107,.12);--br:#7fc0aa;
--shadow:0 14px 30px -20px rgba(0,0,0,.8)}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;color:var(--ink);background-color:var(--bg);
background-image:radial-gradient(1100px 620px at 8% 0%,rgba(221,153,51,.16),transparent 62%),
radial-gradient(900px 760px at 100% 55%,rgba(133,59,11,.08),transparent 60%);
font:17px/1.66 var(--serif);-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
a:focus-visible{outline:2px solid var(--cu);outline-offset:3px}

/* hero — the plate on the right, a darkened copy of the painting behind */
.hero{position:relative;isolation:isolate;overflow:hidden;display:flex;align-items:flex-end;
min-height:clamp(560px,86vh,800px);background:var(--umber);color:#f7ecda}
.hero-bg{position:absolute;inset:-24px;z-index:-3;background:#2a1c10 url("assets/hero-bg.jpg") 50% 50%/cover no-repeat;
filter:blur(5px) saturate(1.15) brightness(.5)}
.hero-fig{position:absolute;z-index:-2;top:50%;right:clamp(18px,8vw,150px);transform:translateY(-50%);
height:min(84%,660px);width:auto;max-width:46%;object-fit:contain;box-shadow:0 0 70px rgba(0,0,0,.6)}
.hero::before{content:"";position:absolute;inset:0;z-index:-1;background:
linear-gradient(90deg,rgba(20,11,4,.92) 0%,rgba(20,11,4,.6) 42%,rgba(20,11,4,.08) 72%),
linear-gradient(0deg,rgba(18,10,4,.9) 0%,rgba(18,10,4,0) 46%)}
/* the mice sit low in a dark painting: keep the lower shade off them on wide screens */
@media (min-width:821px){.hero::before{background:
linear-gradient(90deg,rgba(20,11,4,.92) 0%,rgba(20,11,4,.6) 42%,rgba(20,11,4,0) 62%),
linear-gradient(0deg,rgba(18,10,4,.8) 0%,rgba(18,10,4,0) 22%)}}
.hero-in{position:relative;width:100%;max-width:1100px;margin:0 auto;padding:0 32px 68px}
.hero h1{margin:0;font:700 clamp(3.4rem,10vw,8.4rem)/.92 var(--serif);letter-spacing:-.005em;
color:#fbf2e3;text-shadow:0 4px 44px rgba(0,0,0,.6)}
.hero h1 span{display:block;font-weight:400;color:#e8b27a}
.gloss{display:flex;align-items:center;gap:16px;margin:24px 0 0;
font:700 12.5px/1 var(--sans);letter-spacing:.34em;text-transform:uppercase;color:#e8b27a;text-shadow:0 1px 10px rgba(0,0,0,.9)}
.gloss::after{content:"";width:44px;height:1px;background:#e8b27a}
.gloss i{font:italic 400 1.45rem/1 var(--serif);letter-spacing:0;text-transform:none;color:#ecdcc3}
.credit{position:absolute;right:18px;bottom:12px;margin:0;max-width:46%;text-align:right;font:400 10.5px/1.4 var(--sans);
letter-spacing:.05em;color:rgba(247,236,218,.58)}

/* Greek-key band */
.meander{height:26px;border-top:1px solid #6b4424;border-bottom:1px solid #6b4424;
background:var(--umber) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='24'%3E%3Cpath d='M0 20H28M22 20V4H7v12h11V9h-6' fill='none' stroke='%23c48a52' stroke-width='2'/%3E%3C/svg%3E") 0 50%/28px 24px repeat-x}

/* catalogue */
.wrap{max-width:960px;margin:0 auto;padding:62px 26px 56px}
.part{margin:0 0 34px;text-align:center}
.part-eyebrow{display:inline-flex;align-items:center;gap:12px;margin:0 0 14px;
font:700 11px/1 var(--sans);letter-spacing:.28em;text-transform:uppercase;color:var(--ink-3)}
.part-eyebrow::before,.part-eyebrow::after{content:"";width:28px;height:1px;background:var(--cu)}
.part-title{margin:0 0 12px;font:700 clamp(2.1rem,4.6vw,3.3rem)/1.05 var(--serif);letter-spacing:-.01em;color:var(--cu)}
.part-sub{margin:0 auto;max-width:620px;font:italic 400 1.12rem/1.55 var(--serif);color:var(--ink-2)}
.intro{position:relative;margin:0 0 12px;padding:26px 30px;background:var(--panel);border:1px solid var(--rule);
box-shadow:var(--shadow);font-size:17px;line-height:1.7;color:var(--ink-2)}
.intro::before{content:"";position:absolute;inset:6px;border:1px solid var(--rule-2);pointer-events:none}
.intro p{margin:0 0 12px}.intro p:last-child{margin:0}
.intro p:first-child::first-letter{float:left;padding:7px 10px 0 0;font:700 3.4em/.82 var(--serif);color:var(--cu)}
.intro a{color:var(--cu)}
.group{display:flex;align-items:center;gap:18px;margin:62px 0 8px;scroll-margin-top:24px;
font:700 1.5rem/1.2 var(--serif);letter-spacing:.09em;text-transform:uppercase;color:var(--cu);text-align:center}
.group::before,.group::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,transparent,var(--cu))}
.group::after{background:linear-gradient(270deg,transparent,var(--cu))}
.gblurb{margin:0 0 26px;text-align:center;font:italic 400 15.5px/1.5 var(--serif);color:var(--ink-3)}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:18px}
#start + .gblurb + .grid{grid-template-columns:repeat(2,minmax(0,1fr))}   /* the lone guide card, half the width of the page */
.card{position:relative;display:flex;flex-direction:column;min-width:0;
padding:22px 22px 16px;background:var(--panel);border:1px solid var(--rule);border-radius:2px;box-shadow:var(--shadow);
transition:transform .25s cubic-bezier(.2,.7,.2,1),box-shadow .25s,border-color .25s}
.card::before{content:"";position:absolute;inset:5px;border:1px solid var(--rule-2);pointer-events:none;transition:border-color .25s;z-index:1}
.art{margin:-17px -17px 15px;overflow:hidden;border-bottom:1px solid var(--rule);background:#2a1c10}
.art img{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;
filter:saturate(1.04) contrast(1.02);transition:transform .5s cubic-bezier(.2,.7,.2,1)}
.card:hover .art img{transform:scale(1.035)}
.card:hover{transform:translateY(-3px);border-color:var(--cu);box-shadow:0 22px 36px -24px rgba(70,35,10,.6)}
.tag{display:flex;align-items:center;gap:8px;margin:0 0 11px;
font:700 9.6px/1 var(--sans);letter-spacing:.2em;text-transform:uppercase;color:var(--br)}
.tag::before{content:"";width:6px;height:6px;background:var(--br);transform:rotate(45deg)}
.card h4{margin:0 0 9px;font:700 15.6px/1.32 var(--serif);letter-spacing:.05em;text-transform:uppercase;color:var(--cu)}
.card h4 a{color:inherit;text-decoration:none;
background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;transition:background-size .3s}
.card h4 a:hover{background-size:100% 1px}
.card .d{flex:1;margin:0 0 16px;font:400 14.6px/1.55 var(--sans);color:var(--ink-2)}
.foot-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding-top:12px;border-top:1px solid var(--rule-2)}
.btn{display:inline-block;padding:8px 14px 7px;border:1px solid var(--cu);border-radius:2px;
font:700 10.5px/1 var(--sans);letter-spacing:.18em;text-transform:uppercase;color:var(--cu);text-decoration:none;
transition:background-color .2s,color .2s}
.btn:hover,.btn:focus-visible{background:var(--cu);color:var(--panel-solid)}
.kb{margin-left:auto;font:400 11.5px/1 var(--mono);color:var(--ink-3)}

.site-foot{background:var(--umber);color:#cdb391}
.site-foot .in{max-width:960px;margin:0 auto;padding:30px 26px 40px;font:400 13.8px/1.65 var(--sans)}
.site-foot p{margin:0 0 8px}.site-foot p:last-child{margin:0}
.site-foot i{font-family:var(--serif)}
.site-foot a{color:#e8b27a}
.site-foot details{margin-top:14px}
.site-foot summary{cursor:pointer;font-weight:700;letter-spacing:.04em}
.site-foot details ul{margin:10px 0 0;padding-left:18px;font-size:12.6px;line-height:1.5}
.site-foot details li{margin:0 0 5px}

@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}html{scroll-behavior:auto}}

@media (max-width:820px){
.hero{min-height:clamp(600px,94vh,860px);align-items:flex-end}
.hero-fig{top:28px;right:50%;transform:translateX(50%);height:58%;max-width:86%;opacity:.9}
.hero::before{background:linear-gradient(0deg,rgba(18,10,4,.96) 0%,rgba(18,10,4,.7) 34%,rgba(18,10,4,.1) 62%)}
.hero-in{padding:0 20px 46px}
.gloss{gap:12px;letter-spacing:.26em}.gloss i{font-size:1.2rem}
.credit{left:12px;right:12px;max-width:none;bottom:8px}
.wrap{padding:44px 18px 40px}
.intro{padding:20px}
.group{gap:12px;margin-top:48px;font-size:1.2rem}
.grid,#start + .gblurb + .grid{grid-template-columns:1fr}}
`;

function render(items) {
  // a page that names its own group (the reading guide) comes first, in that group
  const lead = [];
  for (const it of items.filter(it => it.group)) {
    let g = lead.find(x => x.key === it.group.key);
    if (!g) lead.push(g = { ...it.group, items: [] });
    g.items.push(it);
  }
  const groups = GROUPS.map(g => ({ ...g, items: items.filter(it => !it.group && g.test(it)) }));
  // each item belongs to the first group whose test it passes
  const seen = new Set();
  for (const g of groups) g.items = g.items.filter(it => !seen.has(it.slug) && seen.add(it.slug));
  const live = [...lead, ...groups].filter(g => g.items.length);
  const total = items.length;
  const notes = items.filter(it => !it.guide).length;
  const credits = items.map(it => artFor(it.slug)).filter(Boolean);
  const HERO = 'Lodewik Susi, Still Life with Mice, 1619 (detail)';

  const card = it => `
      <article class="card">
        ${artFor(it.slug) ? `<div class="art"><img src="assets/art/${esc(it.slug)}.jpg" alt="${esc(artFor(it.slug).caption)}" loading="lazy" decoding="async" width="720" height="480"></div>` : ''}
        <div class="tag">${esc(it.eyebrow || it.tag)}</div>
        <h4><a href="${esc(it.out)}">${esc(it.title)}</a></h4>
        <p class="d">${esc(it.sub || '')}</p>
        <div class="foot-row">
          <a class="btn" href="${esc(it.out)}">Read</a>
          <span class="kb">${Math.round(it.bytes / 1024)} KB</span>
        </div>
      </article>`;

  const groupHtml = g => `<h3 class="group" id="${g.key}">${esc(g.label)}</h3>
<p class="gblurb">${esc(g.blurb)}</p>
<div class="grid">${g.items.map(card).join('')}
</div>`;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Virtual Mouse Embryo · The whisker map</title>
<meta name="description" content="Virtual Mouse Embryo — Charith Suranga’s project to grow mouse brain wiring from rules of development, and to test the rules on mice the model was not tuned on. The first test is one border on the brain’s map of the whiskers.">
<meta name="theme-color" content="#1f130a">
<link rel="preload" as="image" href="assets/hero-fig.jpg">
<style>${CSS}</style>
</head>
<body>

<header class="hero">
  <div class="hero-bg" aria-hidden="true"></div>
  <img class="hero-fig" src="assets/hero-fig.jpg" alt="${esc(HERO)}" width="1100" height="1088">
  <div class="hero-in">
    <h1>Virtual <span>Mouse</span> <span>Embryo</span></h1>
    <p class="gloss">Mus musculus <i>before birth</i></p>
  </div>
  <p class="credit">${esc(HERO)}</p>
</header>
<div class="meander" aria-hidden="true"></div>

<main>
<div class="wrap">
<div class="part">
  <div class="part-eyebrow">${notes} research note${notes === 1 ? '' : 's'} &middot; ${total} page${total === 1 ? '' : 's'}</div>
  <h2 class="part-title">A Brain Grown from Rules</h2>
  <p class="part-sub">Growing mouse brain wiring from the rules of development, and testing the rules on mice the model was not tuned on.</p>
</div>

<div class="intro">
  <p>Much of a mouse&rsquo;s brain is wired before the mouse has seen or touched anything. This project tries to grow a small part of that wiring in a computer, from rules of development and not from a finished map, and then asks whether the rules are the right ones. A rule is tested on mice that it was never tuned on.</p>
  <p>The first test is small on purpose. It is about one border on the brain&rsquo;s map of the face, the line between the whiskers and the upper lip. If the whiskers are destroyed before birth, the lip takes over their space. If they are destroyed at birth, it does not. One rule of growth is asked to explain both, and it has three rivals to beat.</p>
  <p>Where the work stands: on 22 December 2026 the four models were tuned on a normal mouse, and their predictions for the injured mice were frozen. No score had been published when these pages were written, on 27 December, so nothing here is a result. The reading guide gives the order, a short route, and what is still open.</p>
  <p>Related, in Digital Baby: <a href="../digital-baby/04-growing-a-brain.html"><i>Growing a Brain</i></a>, where Charith asks whether a brain is better copied, or grown from the rules that build it.</p>
</div>

${live.map(groupHtml).join('\n\n')}
</div>
</main>

<div class="meander" aria-hidden="true"></div>
<footer class="site-foot"><div class="in">
  <p><b>Virtual Mouse Embryo</b> &middot; research notes from the project&rsquo;s <a href="https://github.com/CharithL/Virtual-Mouse-embryo">public repository</a>. Generated ${new Date().toISOString().slice(0, 10)} &middot; ${total} page${total === 1 ? '' : 's'}. Findings from the literature are reported for scholarly comment, and each is attributed to its paper.</p>
  <p>Also here: <a href="../plato/"><b lang="grc">τί ἐστι;</b></a>, <a href="../descartes/">Cogito?</a>, <a href="../anatomy/">Anatomy</a>, <a href="../la-masson-2002/">La Masson 2002</a>, <a href="../active-inference/">Active Inference</a>, <a href="../digital-baby/">Digital Baby</a>, <a href="../world-model/">World Model</a>, and <a href="../">the Lyceum</a>.</p>
  <p>Banner: ${esc(HERO)}, Saint Louis Art Museum &mdash; public domain, via <a href="https://www.slam.org/collection/objects/37349/">the museum&rsquo;s collection page</a>. Behind the banner on every page: a band of the same painting, darkened and blurred.</p>
  ${credits.length ? `<details>
    <summary>Card artwork &mdash; ${credits.length} public-domain work${credits.length === 1 ? '' : 's'}</summary>
    <ul>${credits.map(c => `
      <li>${esc(c.caption)} &mdash; <a href="${esc(c.source)}">${esc(c.collection)}</a></li>`).join('')}
    </ul>
  </details>` : ''}
</div></footer>

</body>
</html>
`;
}

/* ------------------------------------------------------------------ */

console.log(`source : ${SOURCE}`);
console.log(`output : ${OUT}${DRY ? '  (dry run — nothing written)' : ''}\n`);

const docs = collect();
if (!docs.length) { console.error('No documents matched the allowlist. Check --source.'); process.exit(1); }
const items = [await guideItem(GUIDE, docs, it => readFileSync(it.src, 'utf8')), ...docs];

for (const it of items) {
  console.log(`  ${it.tag.padEnd(14)} ${it.out.padEnd(48)} ${String(Math.round(it.bytes / 1024)).padStart(4)} KB`);
  console.log(`     ${it.title}`);
  if (!it.sub) console.warn(`     ! no subtitle found — add a <p class="sub"> to the document`);
}

if (!DRY) {
  if (existsSync(OUT)) rmSync(OUT, { recursive: true, force: true });
  mkdirSync(OUT, { recursive: true });
  for (const it of items) {
    let html = tidyQuestions(it.html ?? readFileSync(it.src, 'utf8'));   // Charith's questions without edit notes or answer limits (the author's request)
    const art = artFor(it.slug);
    if (art && existsSync(join(ASSETS, 'banner', it.slug + '.jpg'))) {
      const withBanner = addBanner(html, it.slug, art);
      if (withBanner) html = withBanner;
      else console.warn(`     ! ${it.out}: no <body> to anchor a banner — published without one`);
    }
    writeFileSync(join(OUT, it.out), addNotes(html), 'utf8');
  }
  writeFileSync(join(OUT, 'index.html'), render(items), 'utf8');
  writeFileSync(join(OUT, '.nojekyll'), '', 'utf8');   // GitHub Pages: serve files starting with _

  /* Design assets (hero, banner backdrop, banner figures, card art) live in
   * scripts/assets-virtual-mouse-embryo/. They are part of the site, not the library,
   * so ALLOW does not apply to them. */
  if (existsSync(ASSETS)) cpSync(ASSETS, join(OUT, 'assets'), { recursive: true });
}

console.log(`\n${items.length} documents${DRY ? ' would be' : ''} published.`);
