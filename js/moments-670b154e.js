import{C as ao,a as to,b as Ve}from"./chunk-affd807f.js";import{a as Tt,b as Fe}from"./chunk-4b059fb1.js";import{_46_b as te,_46_c as Lt}from"./shared-270258f6.js";import{_47_b as V}from"./shared-270258f6.js";import{_49_a as Va,_49_d as Ka}from"./shared-270258f6.js";import{d as Ua,e as Ga,h as Ya,i as Xa,l as Za,m as Ja}from"./chunk-d833899a.js";import{_28_b as Ot,_28_d as _t}from"./app-270258f6.js";import{_20_a as Qa}from"./app-270258f6.js";import"./app-270258f6.js";import{_30_a as Me}from"./app-270258f6.js";import{_31_a as eo}from"./app-270258f6.js";import"./app-270258f6.js";import{_32_d as qt}from"./app-270258f6.js";import"./app-270258f6.js";import{_16_a as ye,_16_b as Fa}from"./app-270258f6.js";import{_36_c as Ha}from"./app-270258f6.js";import{_37_d as Ae,_37_f as Ba,_37_g as Mt}from"./app-270258f6.js";import"./app-270258f6.js";import{_10_M as re,_10_N as Ca,_10__ as Ee,_10_ea as Ia,_10_g as Aa,_10_h as Ma,_10_i as Pe,_10_j as ze,_10_ja as ie,_10_k as St,_10_ka as Et,_10_l as Oa,_10_m as _a,_10_n as La,_10_o as zt,_10_oa as ja,_10_p as he,_10_pa as Be,_10_qa as Na,_10_r as Ta,_10_ra as Ra,_10_sa as ne,_10_ta as Da,_10_ua as Wa,_10_v as fe,_10_va as Pa,_10_w as ue,_10_wa as At,_10_z as qa}from"./app-270258f6.js";import"./app-270258f6.js";import"./app-270258f6.js";import{_13_A as O,_13_E as He,_13_z as Z}from"./app-270258f6.js";import{_3_l as X,_3_p as ce,_3_u as o,_3_v as Sa}from"./app-270258f6.js";import{_14_D as $t,_14_G as Se,_14_K as We,_14_g as za,_14_i as De,_14_o as Ea,_14_w as $e,_14_y as kt}from"./app-270258f6.js";import{_4_E as C,_4_G as me,_4_I as $a,_4_h as va,_4_k as Re,_4_o as ka,_4_q as A,_4_s as vt,_4_u as ke,_4_w as p}from"./app-270258f6.js";import{_15_g as ee}from"./app-270258f6.js";var oo=`@layer parts{/* The page Chronicle. moments.js puts these rules on when the page is opened. */
:where(.page-news) .wall { container: news-wall / inline-size; padding: var(--above) var(--pad) 56px; min-width: 0; }
.wall > .front { margin-bottom: var(--s4); }
.mm-history, .mm-days { display: grid; grid-template-columns: minmax(0, 1fr); }
.page-news h4 { margin: 0; }

/* kinds, size, order and years */
.mm-keys { display: flex; flex-wrap: wrap; gap: 8px; }
.mm-keys :is(.quiet, .chip) { min-height: 42px; } .mm-keys :is(.quiet, .chip):not([aria-pressed=true]) { color: var(--ink); }
.mm-tools[hidden] { display: none; }
.mm-tools { margin-bottom: var(--s3); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--s2) var(--s4); }
.mm-tools .groups { display: flex; flex-wrap: nowrap; gap: 6px; margin: 0; padding: 0; border: 0; min-width: 0; overflow-x: auto; scrollbar-width: none; }
.mm-tools button { flex: none; display: inline-flex; align-items: center; gap: 7px; height: 36px; min-height: 0; padding: 0 11px; border: 0; border-radius: var(--round); background: var(--page); color: var(--ink); font-size: 14px; font-weight: 600; white-space: nowrap; }
.mm-tools button:hover { background: var(--page3); }
.mm-tools button[aria-pressed=true], .mm-tools button[aria-pressed=true]:hover { background: var(--ink); color: var(--page); }
.mm-tools button:disabled { color: var(--faint); }
.mm-tools .groups button:first-child { padding-left: 11px; }
.mm-tools .num { color: var(--soft); font-weight: 500; }
.mm-tools [aria-pressed=true] .num { color: inherit; }
.mm-sign { display: inline-grid; flex: none; }
.mm-band { position: sticky; top: 0; z-index: 5; margin: var(--s3) calc(-1 * clamp(20px, 1.65vw, 32px)) 30px; padding: 0 clamp(20px, 1.65vw, 32px); background: var(--page); box-shadow: var(--shade); }
.mm-years { display: flex; overflow-x: auto; scrollbar-width: none; }
.mm-years button { flex: 1 0 4.6rem; display: grid; gap: 2px; align-content: end; min-height: 44px; padding: 6px 0 5px; border: 0; border-bottom: 4px solid transparent; border-radius: 0; background: none; color: var(--soft); }
.mm-years button:hover:not(:disabled) { background: var(--page2); color: var(--ink); }
.mm-years button:focus-visible { outline-offset: -3px; }
.mm-years button[aria-current] { border-bottom-color: var(--red); color: var(--ink); }
.mm-years button:disabled { border-bottom: 4px solid transparent; opacity: 0.55; }
.mm-year-name { display: flex; justify-content: center; align-items: baseline; gap: var(--s1); font-size: var(--t2); }
.mm-year-name b { font-weight: 650; font-variant-numeric: tabular-nums; }
.sheet-page .mm-year-name .num { font-size: var(--t1); }
.mm-bars { height: 1.5rem; display: block; }
.mm-bars svg { display: block; width: 100%; height: 100%; }
.mm-bars path { fill: var(--barless); }
.mm-years [aria-current] .mm-bars path { fill: var(--bar); }
.mm-years .mm-bars path.now { fill: var(--red); }

/* a year: a band with its number, under it a red thread and the days */
.mm-year { padding-bottom: 46px; }
.mm-year > header { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 6px 30px; margin-bottom: 26px; }
.sheet-page .mm-year h3 { font: 800 clamp(5.6rem, 9.4vw, 11rem)/0.78 var(--head); letter-spacing: -0.01em; scroll-margin: 8rem; }
.mm-year > header b { display: block; font-weight: 650; }
.mm-year > header p { margin-top: 3px; max-width: 62ch; font-size: var(--t2); line-height: 1.45; text-wrap: pretty; }
.mm-days { position: relative; gap: 22px; padding-left: 38px; align-content: start; }
.mm-days::before { content: ''; position: absolute; left: 8px; top: 0; bottom: 0; width: 4px; border-radius: 2px; background: repeating-linear-gradient(transparent 0 3px, color-mix(in srgb, var(--threadlight) 70%, transparent) 3px 6px) 1px 0 / 1px auto no-repeat, var(--thread); box-shadow: 3px 5px 3px rgb(0 0 0 / 0.35); }

/* a turning point: the board */
.mm { position: relative; min-width: 0; }
.mm-open { text-decoration: none; }
.mm-open::after { content: ''; position: absolute; inset: 0; z-index: 2; }
.mm-open:focus-visible { outline: none; }
.mm .term { z-index: 3; }
.mm:has(.mm-open:focus-visible) { outline: 3px solid var(--ink); outline-offset: 4px; }
.mm:hover .mm-open { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.14em; }
.mm-turn { isolation: isolate; display: grid; --sight: min(60%, calc(var(--most) + 74px)); grid-template-columns: var(--sight) minmax(0, 1fr); min-height: 260px; background: var(--page2); box-shadow: var(--shade); }
.mm-turn.turned { grid-template-columns: minmax(0, 1fr) var(--sight); }
.mm-turn.turned > .mm-plate { grid-area: 1 / 1; }
.mm-turn > .pin { left: -28px; top: 34px; z-index: 3; }
.mm-sight { display: grid; place-items: center; min-width: 0; padding: 28px 30px; }
.mm-photo, .mm-photo:hover { position: relative; z-index: 3; display: block; width: min(100%, var(--most)); min-height: 0; padding: 7px; border: 0; border-radius: 0; cursor: zoom-in; background: var(--note); box-shadow: var(--deep); transform: rotate(-0.8deg); transition: transform var(--calm); }
.turned .mm-photo { transform: rotate(0.7deg); }
.mm-turn:hover .mm-photo { transform: none; }
.mm-photo img { display: block; width: 100%; height: auto; aspect-ratio: var(--shape); background: #0b0e0f; }
.mm-photo .pin { left: 50%; top: 0; z-index: 2; width: 18px; height: 18px; }
.mm-plate { display: flex; flex-direction: column; min-width: 0; padding: 34px clamp(26px, 2.4vw, 46px); background: var(--page); color: var(--ink); }
.mm-turn h4 { margin: 12px 0 14px; font: 750 clamp(2.1rem, 3vw, 3.7rem)/0.98 var(--head); text-wrap: balance; overflow-wrap: anywhere; }
.mm-turn .mm-what { max-width: 58ch; font-size: clamp(16px, 1.2vw, 20px); line-height: 1.5; text-wrap: pretty; }
.mm-plate > .mm-heard { position: relative; max-width: 46rem; max-height: 250px; margin-top: 24px; overflow: hidden; mask-image: linear-gradient(#000 calc(100% - 34px), transparent); }
.mm-plate > .mm-heard .msg { border: 0; box-shadow: none; background: var(--chat); color: var(--ink); }
@media (min-width: 860.1px) and (min-height: 520.1px) {
  .mm-year > .mm-days { container: days / inline-size; }
  @container days (max-width: 460px) {
    .mm-turn, .mm-turn.turned { grid-template-columns: minmax(0, 1fr); min-height: 0; }
    .mm-turn > .mm-sight, .mm-turn.turned > .mm-sight { grid-area: 1 / 1; }
    .mm-turn > .mm-plate, .mm-turn.turned > .mm-plate { grid-area: 2 / 1; }
    .mm-row { flex-wrap: wrap; }
    .mm-row > .mm { flex: 1 0 100%; }
  }
}
.mm-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 2px var(--s3); font-size: var(--t1); font-variant-numeric: tabular-nums; }
.mm-meta time { font-weight: 650; }
.mm-kind { display: inline-flex; align-items: center; gap: 5px; white-space: nowrap; }
.mm-plate .mm-kind[data-kind=solved] { color: var(--solved); }
.mm-say .mm-kind[data-kind=solved] { color: #136c3d; }

/* a step and a nice detail: cards of paper, their days run from left to right and down */
.mm-row { display: flex; gap: 18px; align-items: stretch; }
.mm-row > .mm { flex: var(--a) 1 0; display: flex; flex-direction: column; background: var(--note); color: var(--paper-ink); box-shadow: var(--shade); transition: transform 0.16s; }
.mm-row > .mm:hover { transform: translateY(-3px); box-shadow: var(--deep); }
.mm-face, button.mm-face:hover { position: relative; isolation: isolate; display: block; flex: 1 1 auto; aspect-ratio: var(--a); min-height: 0; width: 100%; padding: 0; border: 0; border-radius: 0; overflow: hidden; background: #0c1011; }
button.mm-face { z-index: 3; cursor: zoom-in; }
.mm-face > img { position: absolute; inset: 0; display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 25%; }
.mm-face.whole > img { inset: 12px; width: calc(100% - 24px); height: calc(100% - 24px); object-fit: contain; filter: drop-shadow(0 3px 8px rgb(0 0 0 / 0.45)); }
.mm-face.heard { background: var(--chat); color: var(--ink); }
.mm-face.brief :is(.body, .msg-body) { font-size: 1.25rem; line-height: 1.4; }
.mm-face.heard::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 46px; background: linear-gradient(transparent, var(--chat)); }
.mm-say { flex: none; display: flex; flex-direction: column; gap: 6px; padding: 10px 14px 14px; }
.mm-say .mm-meta { color: var(--paper-soft); font-size: 13.5px; }
.mm-say h4 { font: 650 1.06rem/1.25 var(--sans); overflow-wrap: anywhere; }
.mm-small .mm-say h4 { font-size: 1rem; }
.mm-say .mm-what { font-size: 0.94rem; line-height: 1.42; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; }
.mm-row > .lying { flex: 1 1 0; flex-direction: row; min-height: 220px; }
.lying .mm-face, .lying button.mm-face:hover { flex: none; width: 46%; aspect-ratio: auto; }
.lying .mm-say { flex: 1; justify-content: center; gap: 9px; padding: 16px 22px; }
.lying .mm-say h4, .mm-small.lying .mm-say h4 { font: 750 1.75rem/1.05 var(--head); }
.lying .mm-say .mm-what { font-size: var(--t2); -webkit-line-clamp: 6; }
.mm-row.of-1 .mm-face, .mm-row.of-1 button.mm-face:hover { width: 40%; min-height: 250px; }
.mm-row.of-1 .mm-say { padding-inline: 32px; }

/* a message and a post on a card and in the panel */
.mm-heard { width: 100%; }
.mm-sight .mm-heard { max-width: 38rem; box-shadow: var(--deep); }
.mm-heard .mm-said > .msg { margin: 0; }
.mm-face .msg { border: 0; box-shadow: none; background: none; }
.mm-face .acts, .mm-sight .mm-heard .acts, .mm-heard .mm-whole { display: none; }
.mm-said { min-width: 0; cursor: pointer; }
.mm-post { cursor: auto; }
.mm-said > .msg { margin: 0; }
.mm-said .body { overflow-wrap: anywhere; }
.mm-original { width: 100%; }
.mm-shot { display: grid; width: 100%; min-height: 0; margin-top: var(--s2); padding: 0; overflow: hidden; border: 0; background: var(--page3); cursor: zoom-in; }
.mm-shot img { display: block; width: 100%; height: auto; max-height: 15rem; object-fit: contain; }
.mm-shown .note { display: block; font-size: var(--t1); }
.mm-said video { display: block; width: 100%; aspect-ratio: 16 / 9; }
.mm-out .plain::after { content: '\\2197'; margin-left: 2px; }
.mm-steps { display: grid; gap: var(--s2); padding-left: 1.5rem; }
.mm-steps li::marker { color: var(--soft); font-variant-numeric: tabular-nums; }

/* one chosen: the rest goes dark and stays readable, what led to it and what came of it stays light */
.chosen .mm:not(.lit) :is(.mm-sight, .mm-face) > * { opacity: 0.3; }
.chosen .mm:not(.lit):hover :is(.mm-sight, .mm-face) > * { opacity: 0.8; }
.chosen .mm-row > .mm:not(.lit) { background: color-mix(in srgb, var(--note) 66%, var(--dimmed)); }
.chosen .mm:not(.lit) .mm-say :is(.mm-meta, .mm-kind) { color: inherit; }
.mm-history { --dimmed: #60696a; }
:root:not([data-theme=dark]) .mm-history { --dimmed: #b4b9b5; }
.mm.now { outline: 3px solid var(--thread); outline-offset: 4px; }

/* what came from GitHub by itself */
.mm-risen { display: grid; gap: 18px; margin: 0 0 34px 38px; }
.mm-new { display: grid; gap: var(--s2); padding: 20px 26px; background: var(--page); border: 2px dashed var(--field); }
.mm-new h4 { font: 750 var(--t5)/1.05 var(--head); }
.mm-new blockquote { margin: 0; padding: var(--s2) var(--s3); background: var(--page2); }
.mm-links { display: flex; flex-wrap: wrap; gap: var(--s1) var(--s4); }
.mm-end { display: flex; flex-wrap: wrap; gap: 10px; margin-left: 38px; }
.mm-end > * { display: inline-flex; align-items: center; gap: 8px; min-height: 46px; }

/* the changes day by day: the days at the left, what they come from at the right */
.mm-stream { display: grid; grid-template-columns: minmax(0, 1fr) clamp(260px, 24vw, 420px); gap: 0 clamp(24px, 3vw, 60px); align-items: start; padding: 24px clamp(18px, 2vw, 34px) 34px; background: var(--page); box-shadow: var(--shade); }
.mm-by-day { display: grid; gap: 0; }
.mm-stream .mm-by-day > .groups { margin-bottom: 18px; }
.mm-day { display: grid; grid-template-columns: 9rem minmax(0, 1fr); gap: 0 20px; border-top: 1px solid var(--rule); }
.mm-day > h3 { padding-top: 13px; font: 500 16px/1.3 var(--sans); color: var(--soft); }
.mm-day .up:last-child { border-bottom: 0; }
.mm-by-day > .more { margin-top: 14px; }
.mm-beside { position: sticky; top: 20px; display: grid; gap: 14px; line-height: 1.5; }
.mm-beside > p:empty { display: none; }
.mm-stream .groups { display: flex; flex-wrap: wrap; gap: 6px; margin: 0; padding: 0; border: 0; }
.mm-stream .groups button, .mm-stream .groups button:first-child { align-items: center; min-height: 36px; padding: 0 12px; border: 0; border-radius: var(--round); background: var(--page2); font-size: 14px; font-weight: 600; }
.mm-stream .groups button:hover { background: var(--page3); }
.mm-stream .groups button[aria-pressed=true] { background: var(--ink); color: var(--page); }
.mm-stream .up-row { padding-block: 12px; font-size: 16px; }
.mm-stream .up-row .what { font-weight: 400; }
.mm-stream .up-row::after { top: 1.15rem; }
.mm-stream .up-row b { font-weight: 620; }
.up-seen { display: flex; align-items: center; gap: var(--s3); margin: var(--s4) 0 0; font-size: var(--t1); color: var(--soft); }
.up-seen::before, .up-seen::after { content: ''; flex: 1; border-top: 1px solid var(--field); }
.up-items { list-style: none; margin: 0; padding: 0; display: grid; }
.up-item { padding: var(--s2) 0; border-bottom: 1px solid var(--line); display: grid; gap: var(--s1); justify-items: start; }
.up-item:last-child { border: 0; }
.up-item p { margin: 0; }
.up-item > :is(details, .rows) { width: 100%; }
.up-item summary { font-size: var(--t1); color: var(--soft); cursor: pointer; min-height: var(--h2); align-content: center; }
.up-item.upkeep { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px var(--s3); }

/* the versions of the game: what every printer prints, and its releases */
.sheet-page .mv-title { margin: 34px 0 20px; font: 800 clamp(2.2rem, 3vw, 3.4rem)/0.95 var(--head); }
.mv-printers { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); grid-template-rows: repeat(4, auto); gap: 0 clamp(14px, 1.5vw, 28px); margin-bottom: 16px; }
.mv-printer { display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: subgrid; grid-row: span 4; align-content: start; }
.sheet-page .mv-printer h3 { font: 650 1.05rem/1.25 var(--sans); }
.mv-read { margin-top: 8px; color: var(--ink); text-decoration: none; }
.mv-read b { font: 800 clamp(1.6rem, 2vw, 2.5rem)/0.95 var(--head); overflow-wrap: anywhere; }
.mv-read:hover b { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.12em; }
.mv-printer > p { margin: 12px 0 18px; font-size: 1rem; line-height: 1.45; text-wrap: pretty; }
.mv-printers:not(.whole) .mv-sheet { height: clamp(250px, 21vw, 420px); clip-path: polygon(0 0, 100% 0, 100% calc(100% - 9px), 92% 100%, 83% calc(100% - 8px), 71% calc(100% - 1px), 58% calc(100% - 10px), 45% calc(100% - 2px), 31% calc(100% - 9px), 18% 100%, 8% calc(100% - 7px), 0 calc(100% - 1px)); }
.mv-printers:not(.whole) .of-photo img { height: 100%; object-fit: cover; }
@container news-wall (max-width: 1150px) { .mv-printers { grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: repeat(8, auto); } .mv-printers .mv-sheet { margin-bottom: 30px; } }
.mv-sheet { container-type: inline-size; overflow: hidden; padding: 16px 22px; color: #14191a; box-shadow: var(--shade); background: radial-gradient(circle at 50% 50%, #2a3233 0 26%, transparent 31%) 2px 0 / 11px 15px repeat-y, radial-gradient(circle at 50% 50%, #2a3233 0 26%, transparent 31%) calc(100% - 2px) 0 / 11px 15px repeat-y, #dfe2da; }
.mv-sheet pre { margin: 0; font: 600 calc(100cqw / var(--n) / 0.605)/1.5 var(--mono); white-space: pre; }
.dk .dk-prints {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(0, 1fr) auto auto);
  gap: 7px calc(var(--w) * .021);
}
.dk .dk-prints .mv-printer { min-width: 0; }
.dk .dk-prints .mv-sheet { cursor: zoom-in; }
.dk .dk-prints .mv-sheet:not(.of-photo) { container-type:size; overflow:hidden; padding:9px 17px; }
.mv-zoom { max-width: 96vw; width: min(95vw, 1160px); max-height: 96dvh; margin: auto; padding: 16px; background: var(--page); color: var(--ink); }
.mv-zoom::backdrop { background: rgb(0 0 0 / .82); }
.mv-zoom header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; font: 600 24px/1 var(--head); }
.mv-zoom .mv-sheet { overflow: auto; max-height: calc(96dvh - 100px); }
.mv-zoom .mv-sheet pre { width: fit-content; margin: auto; font-size: clamp(16px, min(100cqw / var(--n) / .61, 1.91dvh), 28px); line-height: 1.18; }
.mv-zoom .mv-bits, .mv-zoom .mv-sheet img { width: min(100%, 75dvh); margin: auto; display: block; }

.dk .dk-prints .mv-sheet pre { font-size:min(20px, 100cqw / var(--n) / .62); line-height:1.18; max-height:round(down, 100cqh, 1lh); overflow:hidden; }
.dk .dk-prints .mv-sheet:focus-visible { outline: 3px solid var(--red); outline-offset: 2px; }
.dk .dk-prints .mv-read b { font-size: 21px; }
.dk .dk-prints .mv-bits { max-width:320px; margin:auto; }
.dk .dk-prints .mv-bits svg { max-height:100cqh; }
.mv-bits svg { display: block; width: 100%; }
.mv-bits path { fill: #14191a; }
.mv-bits .blank { fill: none; stroke: #8c9692; stroke-width: 1; }
.mv-sheet.of-photo { padding: 0; border: 6px solid var(--note); background: #0b0e0f; }
.mv-sheet.of-photo img { display: block; width: 100%; height: auto; }
/* releases year by year */
.mv-list { columns: 24rem; column-gap: 40px; padding: 20px clamp(18px, 2vw, 30px); background: var(--page); box-shadow: var(--shade); }
.mv-list section { padding-bottom: 16px; }
.mv-list h4 { padding: 0 0 4px; font: 750 1.6rem/1.1 var(--head); break-after: avoid; }
.mv-list li { break-inside: avoid; }
.mv-row { display: grid; grid-template-columns: 6.6rem minmax(0, 1fr); gap: 12px; margin-inline: -8px; padding: 6px 8px; border-radius: 3px; color: var(--ink); text-decoration: none; line-height: 1.35; }
.mv-row:hover { background: var(--page2); }
.mv-row time { font-size: 14.5px; line-height: 1.45; color: var(--soft); }
.mv-row b { font-weight: 550; font-size: 16px; }
.mv-row:hover b { text-decoration: underline; }
.mv-row.now { background: var(--page2); outline: 3px solid var(--thread); outline-offset: -1px; }
.mv-more small { font-size: var(--t1); } .mv-more { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 16px; padding-top: 16px; }

@media (max-width: 1180px) and (min-width: 860.1px) and (min-height: 520.1px) {
  .mm-sight { padding: 24px 22px; }
  .mm-plate { padding: 20px 22px; }
}
@media (max-width: 860px), (max-height: 520px) {
  :where(.page-news) .wall { padding: var(--above) var(--pad) 36px; }
  .mm-tools { gap: var(--s2); }
  .mm-tools .groups { margin-inline: -14px; padding-inline: 14px; width: calc(100% + 28px); max-width: none; }
  .mm-tools button, .mm-stream .groups button { height: 44px; min-width: 44px; }
  .mm-keys :is(.quiet, .chip) { min-height: 44px; }
  .mm-tools .groups { flex-wrap: wrap; }
  .mm-band { margin: var(--s3) -14px 20px; padding: 0 14px; }
  .mm-years button { flex: 0 0 4.4rem; }
  .mm-bars { height: 0.9rem; }
  .mm-year { padding-bottom: 26px; }
  .mm-year > header { margin-bottom: 14px; }
  .sheet-page .mm-year h3 { font-size: 5rem; }
  .mm-days { gap: 14px; padding: 0; }
  .mm-days::before, .mm-turn > .pin { display: none; }
  .mm-turn, .mm-turn.turned { display: flex; flex-direction: column; min-height: 0; }
  .mm-sight { padding: 22px 18px; }
  .mm-plate { padding: 16px 16px 20px; }
  .mm-turn h4 { font-size: 2.1rem; }
  .mm-row, .mm-row.lies { flex-direction: column; gap: 14px; }
  .lying button.mm-face:hover, .mm-row.of-1 button.mm-face:hover { width: 100%; min-height: 0; aspect-ratio: max(var(--a), 1.45); }
  .mm-row > .mm, .mm-row > .lying { flex: none; flex-direction: column; min-height: 0; }
  .mm-face, .lying .mm-face, .mm-row.of-1 .mm-face { width: 100%; min-height: 0; aspect-ratio: max(var(--a), 1.45); }
  .mm-face.heard.heard { aspect-ratio: auto; max-height: 230px; }
  .mm-say, .lying .mm-say, .mm-row.of-1 .mm-say { padding: 11px 14px 14px; gap: 6px; }
  .lying .mm-say h4, .mm-small.lying .mm-say h4 { font: 650 1.06rem/1.25 var(--sans); }
  .mm-risen, .mm-end { margin-left: 0; }
  .mm-new { padding: 16px; }
  .mm-stream { display: block; margin-inline: -14px; padding: 16px 14px 24px; }
  .mm-day { display: block; }
  .mm-beside { position: static; margin-top: 24px; }
  .mv-printers { display: block; }
  .mv-printers .mv-printer { display: block; margin-bottom: 34px; }
  .mv-read { display: block; }
  .mv-list { margin-inline: -14px; padding: 16px 14px; }
  .mm-end > * { width: 100%; justify-content: center; }
  .mv-row { min-height: 44px; }
}

.mm-row > .mm button.mm-face.mm-sticker { flex: none; align-self: center; min-height: 0; aspect-ratio: var(--a); background: white; }
.mm-face.mm-sticker > img { object-fit: contain; object-position: center; }
.mm-turn .mm-photo:has(> img[src*="/sticker-"][src$=".svg"]) { padding: 0; transform: none; }
.mm-photo:has(> img[src*="/sticker-"][src$=".svg"]) .pin { display: none; }

:root[data-look=place] .page-news > .wall-desk:has(> .wall.of-versions) { background-color: rgb(5 10 12 / 49%); }
:root[data-look=place] .page-news > .wall-desk .of-versions .mv-sheet:not(.of-photo) {
  background-color: #38332b; color: #fff3da;
}
:root[data-look=place] .page-news > .wall-desk .of-versions .mv-bits path:not(.blank) { fill:#ffecc9 }

.mv-row[data-selected] { background:var(--page2); box-shadow:inset 4px 0 var(--red); }
.dk-prints .mv-printer[data-selected] .mv-sheet { outline:3px solid #b95229; outline-offset:2px; }
.dk .dk-side .mv-release-title {
 min-width:0; min-height:2.5em; font:600 var(--read)/1.25 var(--sans);
 overflow-wrap:anywhere; text-wrap:pretty;
}
}`;var wr="2026-12-23";var Ct=e=>(Number(e)-1)%108+1,vr=/(?:\b(?:not|never|un|until|once|if|when|be|being|partly|partially|nearly|almost|half|who|to get|getting)|n't)\s+(?:(?:yet|been|fully|completely|it|is|was|be)\s+)*solved\b|\bsolved\s*\?|\bno(?:thing| one)\b[^.!?]{0,40}\bsolved\b/i,ro=e=>String(e||"").split(/(?<=[.!?])\s+|\n/).find(t=>/(?<![\p{L}-])solved\b/iu.test(t)&&!vr.test(t))||"";function io(e,t,a){let r=e.list[t]?.state,i=!!e.list[t]?.symbol;for(let n=0;n<a;n++)for(let s of e.news[n].items)if(s.id===t){if(s.kind==="new")return null;s.kind==="gone"&&(r=s.state,i=!0),s.kind==="state"&&(r=s.was),s.kind==="symbol"&&!s.was&&(i=!1)}return r&&{state:r,sign:i}}var kr=({kind:e,was:t,state:a})=>e==="new"||e==="state"&&t==="reported"&&a==="found"||e==="symbol"&&!t;function $r(e,t){let a=e.news[t],r=new Set([...Object.keys(e.list),...e.news.flatMap(({items:n})=>n.map(({id:s})=>s))].filter(n=>/^\d+$/.test(n))),i=new Map;for(let n of a.items){if(!/^\d+$/.test(n.id)||!kr(n))continue;let s=io(e,n.id,t);if(!s?.sign||!["found","reported"].includes(s.state))continue;let c=s.state==="reported";if([...r].filter(h=>h!==n.id&&Ct(h)===Ct(n.id)).map(h=>io(e,h,t+1)).filter(h=>h?.sign).some(({state:h})=>c||h==="found"))continue;let m=Ct(n.id),d=i.get(m);(!d||d.told&&!c)&&i.set(m,{sort:"sign",place:m,id:n.id,told:c})}return[...i.values()]}function Sr(e){let t=new Map;for(let{kind:a,name:r,title:i,part:n}of e.items){if(!r)continue;let s=a==="solved"?i:["text","page","rewritten"].includes(a)&&(ro(i)||ro(n));s?t.set(r,{sort:"solved",name:r,title:i||r,line:String(s)}):a==="page"&&!t.has(r)&&t.set(r,{sort:"page",name:r,title:i||r,line:""})}return[...t.values()]}function zr(e,t){let a=e.sort==="sign"?e.id:e.name;return t.some(({day:r,github:i=[],proof:n=[],title:s=[],what:c=[]})=>{if(i.includes(a))return!0;if(Math.abs(Date.parse(e.day)-Date.parse(r))>12096e5+(r.length===7?26784e5:0))return!1;let l=[s[0],c[0]].join(" ");return e.sort==="sign"?/\bstickers?\b/i.test(l)&&new RegExp(`(?<!\\d)0*${Number(a)}(?!\\d)`).test(l):n.some(({link:m})=>m.endsWith(`/${a}`)||m.includes(`/${a}#`))})}function no(e,t=[],a=wr){return(e?.news||[]).flatMap((r,i)=>r.day>a&&r.commit?[...Sr(r),...$r(e,i)].map(n=>({...n,day:r.day,commit:r.commit,by:r.by||[]})):[]).filter(r=>!zr(r,t))}var Nt=[{id:"pc",print:"pc_strings",find:"lifedetected",code:"LIFE DETECTED",long:32},{id:"xbox",print:"xbox_strings",find:"newplanetdiscovered",code:"NEW PLANET DISCOVERED",long:36},{id:"ios",print:"ios_strings",find:"multipleprobesdispatched",code:"MULTIPLE PROBES DISPATCHED",across:25},{id:"switch",print:"switch_string",find:"ctrl_con_discon",code:"CTRL CON DISCON",across:18},{id:"macos",print:"macos_strings",find:"hibernation",code:"HIBERNATION IN PROGRESS REBOOT PENDING"},{id:"android",find:"new_0",picture:"android_printer-3"}],so=null,lo=async()=>(await import("./versions-865d4a0a.js")).default,po=async()=>so??=await We("materials").then(({printer:e})=>new Map(e.map(t=>[t.id,t.lines.map(([a])=>a)]))).catch(()=>null);function Er(e,t){let a="",r="";[...e].forEach((n,s)=>{let c=s%t*10+1,l=Math.floor(s/t)*10+1;n==="■"?a+=`M${c} ${l}h8v8h-8z`:r+=`M${c+.5} ${l+.5}h7v7h-7z`});let i=o("div",{class:"mv-bits","aria-hidden":"true"});return i.innerHTML=`<svg viewBox="0 0 ${t*10} ${Math.ceil(e.length/t)*10}"><path class="blank" d="${r}"/><path d="${a}"/></svg>`,i}function It({id:e,long:t,across:a,picture:r}){if(r)return o("div",{class:"mv-sheet of-photo"},o("img",{src:Se(r),alt:p("versions.android.picture"),loading:"lazy",decoding:"async"}));let i=so?.get(e)?.filter(n=>!t||n.length===t);return i?a?o("div",{class:"mv-sheet"},Er(i.join(""),a)):o("div",{class:"mv-sheet"},o("pre",{style:`--n: ${Math.max(...i.map(n=>n.length))}`,"data-raw":"","aria-label":p("versions.rows")},i.join(`
`))):""}var mo=e=>e.kind==="release"||e.printer||e.finds.length>0||e.source.message,Rt=(e,t)=>[t.whenOf(e.day),e.until&&`– ${t.whenOf(e.until)}`].filter(Boolean).join(" "),Ar=e=>`#view=news&at=versions.${e.id}`,Mr=(e,t,a)=>o("li",{},o("a",{class:`mv-row${t===e?" now":""}`,id:`version-${e.id}`,href:Ar(e),"data-keep":`version-${e.id}`,"aria-current":t===e?"true":null,onclick:r=>!r.ctrlKey&&!r.metaKey&&!r.shiftKey&&(r.preventDefault(),a.choose(e.id))},o("time",{datetime:e.day},Rt(e,a)),o("b",{},O(e.title)))),W={papers:!1,updates:!1},Or=(e,t)=>o("section",{class:"mv-printer","aria-labelledby":`mv-${e.id}`},o("h3",{id:`mv-${e.id}`},p(`versions.on.${e.id}`)),o("a",{class:"mv-read",href:`#view=flow&find=${e.find}`,onclick:a=>t.finds?.at.has(e.find)&&!a.ctrlKey&&!a.metaKey&&!a.shiftKey&&(a.preventDefault(),t.pick(e.find))},o("b",{"data-raw":e.code?"":null},e.code||p(`versions.${e.id}.word`))),o("p",{},p(`versions.${e.id}.about`)),It(e));function _r(e){let t=o("div",{class:`mv-printers${W.papers?" whole":""}`},Nt.map(r=>Or(r,e))),a=o("button",{type:"button",class:"quiet","data-keep":"papers","aria-pressed":String(W.papers),onclick:()=>{W.papers=!W.papers,t.classList.toggle("whole",W.papers),a.setAttribute("aria-pressed",String(W.papers)),a.textContent=A(p(W.papers?"versions.short":"versions.whole"))}},p(W.papers?"versions.short":"versions.whole"));return[t,a]}var jt;function co(e,t){for(let a of Nt)e.querySelector(`[aria-labelledby="mv-${a.id}"]`)?.toggleAttribute("data-selected",t.finds.includes(a.print??a.find))}function ho(e,t,a,r,i){let n=o("div",{class:"mv-list"}),s=e.filter(m=>!mo(m)&&m!==t),c=!W.updates&&s.length>0&&o("div",{class:"mv-more"},o("button",{type:"button",class:"quiet",onclick:async()=>{W.updates=!0,t?await a.leave():(l(),c.remove()),document.getElementById(`version-${s[0].id}`).focus()}},o("span",{},p("versions.more",{n:C(s.length,"version_update")}))),o("small",{},p("versions.more.about"))),l=()=>{let m=e.filter(g=>g.id===jt||W.updates||!s.includes(g)),d=[...new Set(m.map(({day:g})=>g.slice(0,4)))];if(n.replaceChildren(...d.map(g=>o("section",{},o("h4",{},g),o("ul",{class:"plainlist"},m.filter(({day:y})=>y.startsWith(g)).map(y=>Mr(y,t,a)))))),!r)return;let h=new Map(m.map(g=>[g.id,g])),x=[...n.querySelectorAll(".mv-row")].map(g=>({node:g,id:g.id.slice(8)}));fe({rows:x,initial:history.state?.release||jt,preview(g){let y=h.get(g);co(r,y),i.replaceChildren(A(Rt(y,a))," · ",A(O(y.title)))}});for(let{id:g,node:y}of x)y.addEventListener("click",()=>{history.replaceState({...history.state,release:g},"")},!0)};return l(),[n,c]}async function fo(e,t,a){return await po(),o("div",{class:`mv${t?" chosen":""}`},o("h3",{class:"mv-title"},p("versions.prints")),_r(a),o("h3",{class:"mv-title"},p("versions.list")),e.length?ho(e,t,a):o("p",{class:"trouble",role:"status"},p("versions.off")))}function Lr(e){let[t,a]=e;a&&t.append(a);let r=v=>o("button",{type:"button","aria-label":p(v<0?"archive.page.prev":"archive.page.next"),onclick:()=>k(m+v)},v<0?"‹":"›"),i=r(-1),n=r(1),s=o("span",{"aria-live":"polite"}),c=o("div",{class:"mv-turn"},i,s,n),l=o("div",{class:"dk-years"},t,c),m=0,d=null,h=0,x=24,g=()=>t.clientWidth+x,y=()=>Math.max(0,Math.round((t.scrollWidth-t.clientWidth)/g())),u=v=>Math.max(0,Math.floor((v.offsetLeft+x/2)/g()));function k(v){let S=y();m=Math.min(Math.max(0,v),S),t.scrollLeft=m*g(),t.scrollTop=0,i.disabled=m===0,n.disabled=m===S,s.textContent=m+1+" / "+(S+1),d=[...t.querySelectorAll(".mv-row, .mv-more")].find(_=>u(_)===m)}function w(){if(!l.isConnected||!t.clientWidth)return;let v=d?.isConnected?d:t.querySelector(".mv-row[data-selected]");k(v?u(v):m)}t.addEventListener("focusin",({target:v})=>k(u(v.closest(".mv-more")||v))),l.addEventListener("wheel",v=>{v.ctrlKey||Math.abs(v.deltaY)<1||(v.stopPropagation(),v.preventDefault(),h||k(m+Math.sign(v.deltaY)),clearTimeout(h),h=setTimeout(()=>{h=0},140))},{passive:!1}),l.addEventListener("keydown",v=>{if(!["PageUp","PageDown"].includes(v.key))return;v.preventDefault(),k(m+(v.key==="PageUp"?-1:1)),(d?.closest("a")||d?.querySelector("button"))?.focus({preventScroll:!0})});let b=new ResizeObserver(()=>l.isConnected?w():b.disconnect());return requestAnimationFrame(()=>{l.isConnected&&(b.observe(t),document.fonts.ready.then(w),w())}),l}async function uo(e,t,a){await po();let r=l=>e.length&&(()=>a.choose(e[t?e.indexOf(t)+l:l>0?0:e.length-1]?.id||"")),i=l=>{let m=It(l);if(!m)return m;let d=A(p(`versions.on.${l.id}`)),h=()=>{let x=o("dialog",{class:"mv-zoom","aria-label":d},o("header",{},d,Ia(()=>x.close())),It(l));x.onkeydown=g=>g.stopPropagation(),x.onclick=g=>{g.target===x&&x.close()},x.onclose=()=>x.remove(),document.body.append(x),x.showModal()};return m.tabIndex=0,m.setAttribute("role","button"),m.setAttribute("aria-label",A(p("picture.enlarge"))+" · "+d),m.title=A(p("picture.enlarge")),m.onclick=h,m.onkeydown=x=>{(x.key==="Enter"||x.key===" ")&&(x.preventDefault(),x.stopPropagation(),h())},m},n=o("div",{class:"dk-prints"},Nt.map(l=>o("section",{class:"mv-printer","aria-labelledby":`mv-${l.id}`},i(l),o("h3",{id:`mv-${l.id}`},p(`versions.on.${l.id}`)),o("a",{class:"mv-read",href:`#view=flow&find=${l.find}`,onclick:m=>a.finds?.at.has(l.find)&&!m.ctrlKey&&!m.metaKey&&!m.shiftKey&&(m.preventDefault(),a.pick(l.find))},o("b",{"data-raw":l.code?"":null},l.code||p(`versions.${l.id}.word`)))))),s=o("div",{class:"mv-release-title"});t&&(jt=t.id,co(n,t),mo(t)||(W.updates=!0));let c=t?[...Dt(t,e,a).children].filter(l=>!l.matches(".fix")):[o("header",{class:"page-head"},o("h2",{id:"page-title",tabIndex:-1},p("moments.view.versions"))),s,o("h3",{},p("versions.list")),e.length?Lr(ho(e,null,a,n,s)):o("p",{class:"trouble",role:"status"},p("versions.off"))];return Fe("versions",{spot:t?.id||"",kind:t?"one":"all",big:n,side:c,back:t?[A(p("moments.view.versions")),()=>a.choose("")]:[A(p("view.news")),"#view=news"],prev:[A(p("moments.earlier")),r(-1)],next:[A(p("moments.later")),r(1)],large:[A(p("moments.view.changes")),"#view=news&at=changes"],steps:["terminal41.link","#view=terminal"]})}function Dt(e,t,a){let r=t.indexOf(e),i=d=>A(Z(d.title)),n=d=>t[r+d]&&(()=>a.choose(t[r+d].id)),s=/Android/.test(e.platform)?"android":"printer",c=e.finds.map(d=>a.finds?.at.get(d)).filter(Boolean),{source:l}=e,m=(d,h)=>o("a",{class:"plain",href:`#view=messages&at=${d}`},h);return Be({back:[p("moments.view.versions"),()=>a.choose("")],title:i(e),prev:[p("moments.earlier"),t[r-1]&&i(t[r-1]),n(-1)],next:[p("moments.later"),t[r+1]&&i(t[r+1]),n(1)],close:()=>a.choose(""),label:p("moments.close")},o("div",{class:"side-top"},o("h2",{id:"side-title",tabIndex:-1},O(e.title)),o("p",{},o("b",{},p(`versions.kind.${e.kind}`)),o("span",{},Rt(e,a)))),o("p",{class:"side-lead"},O(e.what)),o("h3",{},p("versions.printer")),o("p",{},e.printer?O(e.printer):p("versions.printer.none")),c.length>0&&[o("h3",{},p("moments.finds")),o("div",{class:"rows"},c.map(d=>Ee(d,{pick:a.pick})))],o("h3",{},p("moments.proof")),o("div",{class:"side-out"},l.message?m(l.message,O(l.text)):o("span",{class:"out"},o("a",{class:"plain",href:l.link,target:"_blank",rel:"noopener noreferrer"},O(l.text))),l.said&&m(l.said,p("versions.said"))))}var yo=`@layer parts{/* The chronicle in the place (years_place.js). All sizes are points of the scene, the plate is scaled to the window. */\r
.yp { position: relative; overflow: clip; background: #040505; }\r
.yp[data-band]::before { content: ''; position: absolute; inset: 0; background: linear-gradient(#0a0c0d,#151919 56%,#101212 88%,#090b0c); }\r
.yp[data-band] .yp-plate { mask: linear-gradient(transparent, #000 36px calc(100% - 36px), transparent); }\r
.yp-plate { position: absolute; left: 0; top: 0; width: 2400px; height: 960px; transform-origin: 0 0; isolation: isolate; }\r
.yp-room { position: absolute; inset: 0; width: 100%; height: 100%; user-select: none; }\r
.yp-pic { position: absolute; max-width: none; pointer-events: none; }\r
.yp .w { pointer-events: none; }\r
.yp .w :is(a, button), .yp-text { pointer-events: auto; }\r
.yp .w :is(a, button) { color: inherit; background: none; border: 0; padding: 0; text-decoration: none; cursor: pointer; }\r
.yp-hot { position: absolute; inset: 0; width: 100%; height: 100%; border-radius: 4px; }\r
.yp-hot:hover { box-shadow: 0 0 0 3px #ffe2a866; }\r
.yp :focus-visible { outline: 4px solid #ffcf6b; outline-offset: 3px; }\r
.yp-turn { position: absolute; inset: 0; width: 100%; height: 100%; text-align: center; --base: 36; }\r
.yp-turn:hover { color: #fff; text-decoration: underline 2px; text-underline-offset: 7px; }\r
.yp-plate:is([data-view=way],[data-view=open]) { width: 1920px; height: 1080px; }\r
.yp-stock { left: 1022px; top: 188px; width: 798px; height: 744px; }\r
.yp-stock .w-in { display: flex; flex-direction: column; width: 100%; height: 100%; }\r
.yp-stock :is(.w-date,.w-text) { --base: 27; line-height: 1.25; }\r
.yp-top, .yp-head, .yp-foot { display: flex; align-items: center; justify-content: space-between; gap: 10px; }\r
.yp-top, .yp-head { padding-bottom: 12px; border-bottom: 3px solid currentColor; }\r
.yp-top { align-items: baseline; }\r
.yp-top h2 { font: 800 108px/.86 'Sofia Sans Extra Condensed Variable',sans-serif; outline: none; }\r
.yp-bill > .w-text { margin-top: 12px; min-height: 68px; }\r
.yp-bill ol { padding: 0; margin: 6px 0 10px; list-style: none; flex: 1; display: grid; grid-template-rows: repeat(7,minmax(0,1fr)); }\r
.yp-bill li { border-bottom: 1.5px solid #27333160; display: flex; }\r
.yp-bill li a { display: flex; align-items: center; flex: 1; min-width: 0; gap: 6px; }\r
.yp-bill li a[data-selected] { background: linear-gradient(90deg,#41555621,transparent); position: relative; }\r
.yp-bill time { width: 181px; line-height: 1.07; flex: none; font-weight: 600; --base: 26; }\r
.yp-bill li .w-event { min-width: 0; margin: 0; line-height: 1.1; }\r
.yp-foot { min-height: 68px; flex: none; }\r
.yp-foot .w-text { display: flex; gap: 16px; align-items: baseline; font-size: 26px; white-space: nowrap; }\r
.yp .yp-foot .w-text :is(a,button) { display: inline-block; margin: 0; padding: 0; font: inherit; line-height: 1.3; text-decoration: underline 1.4px; text-underline-offset: 5px; }\r
.yp-foot .w-text :is(a,button):hover, .yp-detail :is(a,button):hover { color: #7d241a; }\r
.yp-leaf { display: flex; flex: none; align-items: center; gap: 5px; font: 800 36px/1 'Sofia Sans Extra Condensed Variable',sans-serif; }\r
.yp-leaf button { width: 66px; height: 68px; }\r
.yp-leaf button:disabled { visibility: hidden; }\r
.yp-leaf button:hover { background: #41555625; }\r
.yp-print { position: absolute; left: 76px; top: 133px; width: 640px; height: 360px; border: none; padding: 0; background: none; color: #101416; cursor: pointer; }\r
.yp-print img { display: block; width: 100%; height: 100%; object-fit: contain; }\r
.yp-print::after { content: ''; pointer-events: none; position: absolute; inset: 0; background: linear-gradient(108deg,#acc4ce0d,transparent 35%,#09101a1a); box-shadow: inset 0 0 5px #161d2080; }\r
.yp-name { position: absolute; top: 100%; left: -9px; width: 658px; font: 700 28px/39px 'Sofia Sans Extra Condensed Variable',sans-serif; white-space: nowrap; }\r
.yp-tabs { position: absolute; display: flex; align-items: end; gap: 3px; bottom: 65px; left: 48px; width: 802px; height: 106px; }\r
.yp-tabs button { position: relative; padding: 0; border: 0; border-radius: 5px 6px 0 0; height: 77px; flex: 1; color: #111918; cursor: pointer; box-shadow: inset 1px 2px #dbe0d670, 2px -3px 6px #0008; background: linear-gradient(170deg,#acb5aa,#929d95 53%,#55615d 92%,#1f2928); font: 800 37px/1 'Sofia Sans Extra Condensed Variable',sans-serif; }\r
.yp-tabs button:nth-child(even) { filter: brightness(.92); }\r
.yp-tabs button:is(:hover,:focus-visible) { height: 90px; color: #060808; }\r
.yp-tabs button[aria-current] { height: 106px; filter: none; background: linear-gradient(173deg,#d8d6bd,#c4c5ae 60%,#72796e 95%,#454e49); border-top: 7px solid #8c3828; padding-bottom: 24px; }\r
.yp-head time { font-weight: 600; }\r
.yp-detail h2 { margin: 21px 0 14px; line-height: 1.01; font-size: 61px; text-wrap: balance; white-space: normal; outline: none; }\r
.yp-pages { position: relative; flex: 1; min-height: 0; overflow: clip; }\r
.yp-copy { position: relative; column-width: 798px; column-fill: auto; column-gap: 40px; height: 100%; overflow-wrap: anywhere; }\r
.yp-copy .w-text { line-height: 1.34; widows: 2; orphans: 2; }\r
.yp-copy .w-text + .w-text { margin-top: 16px; }\r
.yp-copy .yp-way :is(a,button) { font: inherit; text-decoration: underline; }\r
.yp-detail .yp-foot { margin-top: 10px; border-top: 2px solid; }\r
.yp-detail .yp-foot a { font-size: 36px; }\r
.yp[data-compact] { overflow-y: auto; overflow-x: hidden; }\r
.yp[data-compact] .yp-plate { position: relative; display: flex; align-items: center; flex-direction: column; height: auto; min-height: 100%; width: min(100%,720px); margin: auto; padding: 10px 0 0; background: #1c2425; box-sizing: border-box; }\r
.yp[data-compact] .yp-room { display: none; }\r
.yp[data-compact] .yp-print { position: relative; inset: auto; width: min(88%,460px); height: auto; aspect-ratio: 16/9; margin: 6px 0 42px; background: #0c1012; box-shadow: 0 0 0 6px #a6afac; }\r
.yp[data-compact] .yp-name { width: calc(100% + 12px); left: -6px; font-size: 18px; line-height: 1.05; padding: 5px; box-sizing: border-box; background: #a6afac; white-space: normal; }\r
.yp[data-compact] .yp-stock { position: relative; inset: auto; width: calc(100% - 20px); height: auto; padding: 14px; box-sizing: border-box; background: linear-gradient(125deg,#c6ccc6,#adb4b0); mix-blend-mode: normal; }\r
.yp[data-compact] .w-in { position: static; }\r
.yp[data-compact] .yp-top h2 { font-size: 52px; }\r
.yp[data-compact] .w-head { font-size: 28px; }\r
.yp[data-compact] :is(.w-text,.w-date,.yp-bill time) { font-size: 16px; overflow-wrap: anywhere; white-space: normal; }\r
.yp[data-compact] .yp-bill time { width: 27%; }\r
.yp[data-compact] .yp-bill > p { min-height: 0; }\r
.yp[data-compact] .yp-bill ol { display: block; }\r
.yp[data-compact] .yp-bill li { min-height: 48px; padding: 3px 0; }\r
.yp[data-compact] .yp-stock .w-event { font-size: 23px; white-space: normal; }\r
.yp[data-compact] .yp-foot { flex-wrap: wrap; justify-content: space-between; min-height: 44px; gap: 3px; }\r
.yp[data-compact] .yp-bill .yp-foot { flex-direction: column; gap: 6px; }\r
.yp[data-compact] .yp-foot .w-text { flex-wrap: wrap; justify-content: center; gap: 7px 14px; }\r
.yp[data-compact] .yp-leaf { font-size: 22px; }\r
.yp[data-compact] .yp-leaf button { width: 44px; height: 44px; font-size: 32px; }\r
.yp[data-compact] .yp-tabs { position: sticky; bottom: 0; left: 0; padding: 6px; overflow-x: auto; width: 100%; height: 66px; box-sizing: border-box; background: #1c2425; margin-top: auto; }\r
.yp[data-compact] .yp-tabs button { flex: none; width: 64px; height: 46px; font-size: 26px; }\r
.yp[data-compact] .yp-tabs button[aria-current] { height: 54px; padding: 0; border-width: 4px; }\r
.yp[data-compact] .yp-detail h2 { margin: 8px 0; font-size: 30px; }\r
.yp[data-compact] .yp-pages { flex: none; height: max(190px,calc(100dvh - 600px)); }\r
.yp[data-compact] .yp-copy { column-width: 700px; }\r
.yp[data-compact] .yp-detail .yp-foot .yp-leaf { order: -1; width: 100%; justify-content: center; }\r
.yp[data-compact] .yp-detail .yp-foot .yp-leaf:empty { display: none; }\r
.yp-foot .w-text { font: 700 30px/1.15 'Sofia Sans Extra Condensed Variable', sans-serif; gap: 17px; }\r
.yp[data-compact] .yp-bill .yp-foot .w-text { font-size: 22px; }\r
.yp[data-compact] .yp-tabs { scroll-behavior: auto; }\r
.yp[data-compact] .yp-tabs button { scroll-margin-inline: 10px; }\r
.yp[data-compact] .yp-bill time { width: 31%; }\r
.yp-stock .yp-bill li .w-event { white-space: normal; }\r
.yp:not([data-compact]) .yp-bill li .w-event { white-space: nowrap; }\r
\r
.yp:not([data-compact]) .yp-bill ol { min-height: 0; }\r
.yp:not([data-compact]) .yp-bill li { min-height: 0; }\r
.yp:not([data-compact]) .yp-bill li .w-event[data-wrap] { white-space: normal; font-size: 26px; line-height: 1.03; }\r
.yp .yp-name { font-variant-numeric: tabular-nums; }\r
.yp:not([data-compact]) .yp-print[data-long] .yp-name { top: auto; bottom: -35px; line-height: 1.02; font-size: 26px; white-space: normal; background: #b2b9b6; padding-block: 3px; }\r
.yp:not([data-compact]) .yp-print[data-long] img { height: 331px; margin-bottom: 29px; }\r
.yp[data-compact] .yp-print[data-long] { margin-bottom: 66px; }\r
.yp[data-compact] .yp-name { line-height: 1.08; font-size: 18px; }\r
.yp[data-compact] .yp-plate[data-view=open] { height: 100%; min-height: 0; padding-top: 6px; }\r
.yp[data-compact] [data-view=open] .yp-print { height: min(18dvh,165px); margin-bottom: 39px; flex: none; }\r
.yp[data-compact] [data-view=open] .yp-print[data-long] { margin-bottom: 62px; }\r
.yp[data-compact] [data-view=open] .yp-stock { flex: 1; min-height: 0; display: flex; padding: 10px 14px; }\r
.yp[data-compact] .yp-detail .yp-head { padding-bottom: 5px; min-height: 36px; }\r
.yp[data-compact] .yp-detail .yp-pages { flex: 1; height: auto; min-height: 0; }\r
.yp[data-compact] .yp-detail .yp-foot { min-height: 74px; margin-top: 5px; }\r
.yp[data-compact] .yp-detail .yp-foot a { min-height: 28px; }\r
.yp[data-compact] [data-view=open] .yp-tabs { flex: none; }\r
@media(max-height:700px) {\r
  .yp[data-compact] [data-view=open] .yp-print { height: 12dvh; }\r
  .yp[data-compact] .yp-detail h2 { font-size: 24px; }\r
  .yp[data-compact] .yp-detail .yp-foot { min-height: 44px; }\r
  .yp[data-compact] .yp-detail .yp-foot .yp-leaf { order: 0; width: auto; }\r
  .yp[data-compact] .yp-detail .yp-foot .w-event { font-size: 18px; }\r
}\r
\r
body:has(.yp:not([data-compact]) .yp-archive) #way { display: none; }\r
.yp-archive { position: absolute; left: 772px; top: 189px; width: 137px; height: 66px; border: none; padding: 0; color: #d9ddd4; background: transparent; font: 800 34px/1 'Sofia Sans Extra Condensed Variable', sans-serif; cursor: pointer; }\r
.yp-archive:hover { color: white; text-decoration: underline; text-underline-offset: 4px; }\r
.yp[data-compact] .yp-archive { display: none; }\r
.yp:not([data-compact]) .yp-plate:is([data-view=way],[data-view=open]) .yp-room { width: 2176px; max-width: none; left: -128px; }\r
.yp-bill li a[data-selected]::before {\r
  content: ''; position: absolute; top: calc(50% - 15px); left: -71px; width: 58px; height: 30px;\r
  background: linear-gradient(90deg,#45201b 0 7px,#85362c 9px,#743227 84%,#632b24);\r
  clip-path: polygon(0 3%,100% 0,79% 50%,100% 100%,0 96%);\r
}\r
.yp[data-compact] .yp-bill li a::before { display: none; }\r
.yp-print img { background-color: #141a1b; }\r
\r
.yp[data-band] .yp-plate:is([data-view=open],[data-view=way]) {\r
 mask:none;\r
}\r
.yp[data-band] .yp-plate:is([data-view=open],[data-view=way]) > .yp-room {\r
 mask:linear-gradient(transparent,#000 20px calc(100% - 20px),transparent);\r
}\r
}`;ie("words-on-things",ao);ie("years-place",yo);var Oe=to.t10_place,go=[2400,960],at=[1920,900],xo=240,qr=.65,Cr=64,Je=7,Ir=26,jr=40,Nr=420,Rr={2016:["m2016_07_poem","m2016_07_printer","m2016_08_lift"],2017:["m2017_02_strings","m2017_12_button","m2017_12_ios"],2018:["m2018_07_probes","m2018_06_terminal41","m2018_06_discord"],2019:["m2019_04_life","m2019_04_saf","m2019_12_sticker"],2020:["m2020_01_nine","m2020_04_address","m2020_06_macos"],2021:["m2021_03_108","m2021_06_life","m2021_06_unsolved"],2022:["m2022_04_450","m2022_05_email","m2022_05_names"],2023:["m2023_01_chart","m2023_08_copy","m2023_11_lever"],2024:["m2024_01_393","m2024_06_video"],2025:["m2025_06_pattern","m2025_10_223","m2025_12_oddheader"],2026:["m2026_11_android","m2026_12_the_end"]},T=null,M=null,ot=null,j=null,et={},Qe=1,bo=e=>ye()==="place"&&!De()&&!!Oe[`y${e}`]&&Math.min(innerWidth/at[0],(innerHeight-Cr)/at[1])>=qr,Dr=e=>e.map(([t,a])=>[t+xo,a]),Wt=(e,t,a,r)=>[[e,t],[a,t],[a,r],[e,r]],wo=(...e)=>ee[`place-t10_place-${e.join("-")}`],Wr=e=>e.words[Re()]||e.words[0];function Vt(e,t,a,r,i,n={}){let s=o("div",{class:`w ${n.name||""}`,lang:va(),"data-kind":r,"data-align":n.align||"center",style:`width:${a[0]}px;height:${a[1]}px;${n.css||""}`},i);return e.pages.push({page:s,size:a,quad:Dr(t),node:i,place:n.place}),s}function Pt(e,t,a,r){let i=Oe[t].slots[a],[n,s,c]=Wr(i),l=r?r(n):n,m=o("div",{class:"w-in",style:`max-width:${i.width||i.size[0]}px`});return Sa(m,l),l===n&&(m.style.transform=`translate(${s}px, ${c}px)`),Vt(e,i.quad,i.size,i.kind,m,{css:i.css,align:i.align,place:l!==n&&i})}var Bt=(e,t,a,r,i,n={})=>Vt(e,t,a,"",o(i.href?"a":"button",{class:"yp-hot",...i.href?{href:i.href}:{type:"button"},"aria-label":r,title:n.title,"data-keep":n.keep,onclick:i.act||i}),{name:"yp-over"}),Pr=(e,t,a,r)=>{let i=Oe[t].slots.back;return[Pt(e,t,"back",n=>n.replace(/>[^<]+</,()=>`>‹ ${a}<`)),Bt(e,i.quad,i.size,a,r,{keep:"plate-back"})]};function Br(e){return Object.entries(Oe[e].pics).map(([,{box:[t,a,r,i],blend:n,file:s}])=>o("img",{class:"yp-pic",src:wo(s),alt:"",draggable:!1,style:`left:${t+xo}px;top:${a}px;width:${r-t}px;height:${i-a}px;mix-blend-mode:${n}`}))}var Ht=()=>A(M.years.find(({year:e})=>e===M.year).count);function Hr(e){let{year:t,years:a}=M,r=`y${t}`,{slots:i,pics:n}=Oe[r],s=a.findIndex(h=>h.year===t),c=s===a.length-1,l=i.year.quad.reduce((h,[x])=>h+x,0)/4,m=c?664:582,d=(h,x)=>a[s+h]&&Vt(e,Wt(x,m,x+150,m+56),[150,56],"paint",o("button",{type:"button",class:"yp-turn w-button","data-keep":h<0?"step-prev":"step-next",title:a[s+h].title,onclick:()=>a[s+h].act()},h<0?`‹ ${a[s+h].year}`:`${a[s+h].year} ›`));return[...Br(r),Pt(e,r,"year",h=>h.replace(/(<div class="w-head"[^>]*>)[^<]+/,(x,g)=>g+Ht().replace(" "," "))),d(-1,l-165),d(1,l+15),...Rr[t].flatMap((h,x)=>{let g=`crate${x+1}`,y=M.rows.find(u=>u.id===h);return[Pt(e,r,g),y&&Bt(e,i[g].quad,i[g].size,y.title,y,{keep:`open-${h}`,title:y.title})]}),Bt(e,n.bill?Wt(...n.bill.box):Wt(l-200,420,l+200,560),[100,100],`${p("moments.every.year",{year:t})}: ${Ht()}`,()=>M.list(),{keep:"list"}),...Pr(e,r,c?p("view.more"):p("year.any"),c?{href:"#view=more"}:()=>M.home())]}var tt,Fr=e=>`open-${e.id}`;function Vr(e){let{year:t,rows:a,open:r,years:i}=M,n=o("button",{type:"button",class:"yp-print","data-keep":"photo"}),s=j?.node.querySelector(".yp-print");s&&n.append(...Array.from(s.children,u=>u.cloneNode(!0)));let c=o("span",{class:"yp-name"}),l=o("div",{class:"yp-tabs"},i.map(u=>o("button",{type:"button",title:u.title,"data-keep":"year-"+u.year,"aria-current":u.year===t?"true":null,onclick:u.list},u.year))),m=new Map(a.map(u=>[u.id,u]));function d(u,k,w){let b=async(v,S)=>{let _=m.get(v),q=await ue(_.image);if(!S()||!q)return;let G=_.short+" "+t+" · "+_.caption;c.textContent=G,n.replaceChildren(q,c),n.removeAttribute("data-long"),n.toggleAttribute("data-long",c.scrollWidth>c.clientWidth+1||c.offsetHeight>42),n.dataset.event=_.id,n.setAttribute("aria-label",p("moments.enlarge",{name:_.title}))};e.frame=fe({rows:u,initial:k,locked:w,preview:b,frame:n,preload:v=>ue(m.get(v).image),enlarge:M.zoom})}let h=o("span",{class:"yp-leaf"});function x(u,k,w){let b=v=>o("button",{type:"button",class:"w-button",disabled:u+v<0||u+v>=k,"aria-label":p(v<0?"moments.earlier":"moments.later"),"data-keep":v<0?"leaf-prev":"leaf-next",onclick:()=>w(u+v)},v<0?"‹":"›");h.replaceChildren(...k>1?[b(-1),o("b",{},u+1+" / "+k),b(1)]:[])}let g;if(r){let u=a.find(S=>S.id===r.id);tt=u.id,et[t]=Math.floor(a.indexOf(u)/Je),d(a,u.id,u.id);let k=o("div",{class:"yp-copy"},o("p",{class:"w-text"},Ve(r.what)),o("p",{class:"w-text"},Ve(r.changed)),r.ways.map(S=>o("p",{class:"w-text yp-way"},S))),w=(S,_)=>S&&o("a",{class:"w-event",href:S.href,"data-keep":_<0?"event-earlier":"event-later",title:S.title,onclick:S.act},(_<0?"‹ ":"")+S.when+(_>0?" ›":""));g=o("div",{class:"w-in yp-detail"},o("div",{class:"yp-head"},o("button",{type:"button","data-keep":"plate-back",class:"w-event",onclick:M.shut},"‹ "+(M.listed?p("moments.every.year",{year:t}):t)),o("time",{class:"w-date",datetime:r.day},r.when)),o("h2",{class:"w-title",id:"side-title",tabIndex:-1},r.title),He(r.id),o("div",{class:"yp-pages"},k),o("div",{class:"yp-foot"},w(M.before,-1),h,w(M.next,1)));let b=0,v=S=>{let _=k.clientWidth;if(!_)return;let q=Math.round((k.scrollWidth+40)/(_+40));b=Math.min(S,q-1),k.style.transform="translateX("+-b*(_+40)+"px)",x(b,q,v);for(let G of k.querySelectorAll("a,button"))G.tabIndex=Math.floor(G.offsetLeft/(_+40))===b?0:-1};e.arrange=()=>v(b)}else{let u=Math.ceil(a.length/Je),k=Math.min(et[t]||0,u-1),w=a.slice(k*Je,(k+1)*Je),b=w.map(v=>o("li",{},o("a",{href:v.href,"data-keep":Fr(v),onclick:v.act},o("time",{class:"w-date",datetime:v.datetime},v.short),o("span",{class:"w-event","data-fit":jr},v.title))));d(w.map((v,S)=>({id:v.id,node:b[S].firstChild})),tt),tt=null,x(k,u,v=>{et[t]=v,ko()}),g=o("div",{class:"w-in yp-bill"},o("div",{class:"yp-top"},o("h2",{id:"page-title",tabIndex:-1,class:"w-number"},t),o("div",{class:"w-head"},Ht())),M.say&&o("p",{class:"w-text"},Ve(M.say)),o("ol",{},b),o("div",{class:"yp-foot"},o("span",{class:"w-text"},M.doors),h))}return e.tabs=l,e.center=()=>{l.clientWidth&&l.scrollWidth>l.clientWidth&&l.scrollTo({left:(Number(t)-2016)*67+38-l.clientWidth/2,behavior:"instant"})},[o("button",{type:"button",class:"yp-archive","data-keep":"archive",onclick:()=>document.getElementById("way-back").click()},"‹ "+p("view.more")),n,o("div",{class:"w yp-stock","data-kind":"ink"},g),l]}function vo(e){if(e.removeAttribute("data-wrap"),T.hasAttribute("data-compact"))return e.style.removeProperty("font-size");for(let t=+e.dataset.fit;t>=Ir;t-=2)if(e.style.fontSize=t+"px",e.scrollWidth<=e.clientWidth+1&&e.offsetHeight<=t*1.16+1)return;e.setAttribute("data-wrap","")}function Kr({node:e,place:t}){let[a,r]=t.room,i=e.offsetWidth,n=e.offsetHeight,s=Math.min(1,a*.94/i,r*.96/n);e.style.transform=`translate(${t.mid[0]-i*s/2}px, ${t.mid[1]-n*s/2}px) scale(${s})`}function Ft(){if(!j||!T.isConnected)return;let e=ot.clientWidth,t=ot.clientHeight;if(!e||!t)return;Qe=Math.min(e/at[0],t/at[1]),T.style.height=`${t}px`;let a=T.hasAttribute("data-compact"),r=!!j.tabs,i=r&&(e<1240||t<650);if(T.toggleAttribute("data-compact",i),r){let s=Math.min(e/1920,t/986),c=!i&&1080*s<t-1;if(T.toggleAttribute("data-band",c),c&&T.style.setProperty("--ground",`url("${j.node.querySelector(".yp-room").src}")`),j.node.style.transform=i?"":"translate("+(e-1920*s)/2+"px,"+(t-1080*s)/2+"px) scale("+s+")",a!==i&&j.node.querySelectorAll("[data-fit]").forEach(vo),i){let l=j.tabs,m=l.querySelector("[aria-current]");m&&!j.centered&&(l.scrollLeft=m.offsetLeft-(l.clientWidth-m.offsetWidth)/2,j.centered=l.scrollLeft>0)}j.arrange?.();return}let n=t-go[1]*Qe;T.style.setProperty("--ground",`url("${j.node.querySelector(".yp-room").src}")`),T.toggleAttribute("data-band",n>1),j.node.style.transform=`translate(${(e-go[0]*Qe)/2}px, ${n>0?n/2:0}px) scale(${Qe})`}async function ko(){let e=M.open?"open":M.listed?"way":`y${M.year}`,t={view:e,pages:[]},a=T.contains(document.activeElement)&&document.activeElement.closest("[data-keep]")?.dataset.keep,r=j,i=r?.view===e,n=o("img",{class:"yp-room",src:wo(e,"back"),alt:"",draggable:!1});t.node=o("div",{class:"yp-plate","data-view":e},n,M.open||M.listed?null:o("h2",{id:"page-title",tabIndex:-1,class:"vh"},`${M.name}: ${M.year}`),...M.open||M.listed?Vr(t):Hr(t));for(let{page:c,size:l,quad:m}of t.pages)c.style.transform=Ga(Ua(...l,m));j=t,r&&(r.node.inert=!0),T.append(t.node),Ft();let s=()=>{t.node.querySelectorAll("[data-fit]").forEach(vo),t.pages.filter(({place:c})=>c).forEach(Kr),t.tabs&&(t.arrange?.(),requestAnimationFrame(t.center))};T.isConnected?s():requestAnimationFrame(s),document.fonts.ready.then(()=>T.isConnected&&s()),a&&t.node.querySelector(`[data-keep="${CSS.escape(a)}"]`)?.focus({preventScroll:!0}),r&&!i&&!X()&&!(t.tabs&&r.tabs)&&(t.node.style.opacity=0,await n.decode().catch(()=>{}),t.node.style.opacity="",await t.node.animate([{opacity:0},{opacity:1}],{duration:Nr,easing:"ease-in-out"}).finished.catch(()=>{})),r?.frame?.destroy(),r?.node.remove()}document.addEventListener("keydown",e=>{if(["ArrowUp","ArrowDown"].includes(e.key)&&T?.isConnected&&T.checkVisibility()&&M.listed&&!M.open&&!document.querySelector("dialog[open]")&&!e.target.closest("input,textarea,select")){let r=[...j.node.querySelectorAll(".yp-bill li a")],i=r[r.findIndex(n=>n.hasAttribute("data-selected"))+(e.key==="ArrowDown"?1:-1)];i&&(e.preventDefault(),i.focus({preventScroll:!0}));return}let t={ArrowLeft:-1,ArrowRight:1}[e.key];if(!t||!T?.isConnected||!T.checkVisibility()||e.ctrlKey||e.metaKey||e.altKey||document.querySelector("dialog[open]")||e.target.closest?.("input, textarea, select, video, audio"))return;if(e.preventDefault(),M.open)return M.step(t);if(M.listed)return j.node.querySelector(t<0?"[data-keep=leaf-prev]":"[data-keep=leaf-next]")?.click();let a=M.years.findIndex(({year:r})=>r===M.year);M.years[a+t]?.act()});function $o(e,t){if(e.listed&&!e.open&&(!M?.open||e.year!==M.year)&&(et[e.year]=0,tt=null),M=e,ot=t,!T){Za(),T=o("div",{class:"rm lit yp","data-room":"news","data-style":"place"}),T.addEventListener("click",r=>!ce(r,"button, a, .w")&&getSelection().isCollapsed&&(M.open||M.listed)&&M.shut());let a=new ResizeObserver(Ft);a.observe(T),a.observe(ot)}return T.isConnected||(T.replaceChildren(),j=null),ko(),requestAnimationFrame(Ft),T}var So={place:{"2016":[32.875,0,34.25,85.312],"2017":[38.167,0,32.875,85.312],"2018":[40.958,0,34.167,85.208],"2019":[44.75,0,34.375,85.312],"2020":[46.625,0,36.5,85.312],"2021":[50.333,0,37.583,85.312],"2022":[54.042,0,37.792,85.312],"2023":[58.292,0,36.375,85.312],"2024":[61.875,0,34.417,85.312],"2025":[65.25,0,32.333,85.312],"2026":[69.625,0,29.792,85.208]},office:{open:[22.042,45.521,51.708,50.729],"2016":[14.917,3.542,7,26.354],"2017":[20.333,3.542,4.792,28.542],"2018":[21.792,3.542,13.917,28.333],"2019":[34.542,3.542,8.583,26.146],"2020":[42.125,3.542,9.667,26.146],"2021":[51,3.542,3.75,28.438],"2022":[53.208,3.542,4.5,26.354],"2023":[56.833,3.542,4.5,28.333],"2024":[60.292,3.542,3,27.083],"2025":[62.333,3.542,4.292,27.708],"2026":[65.417,3.542,14.208,28.125]}};var zo=`@layer parts{/* The room of the chronicle (years_room.js): the lamps, the plates on the edge of the floor, and the board. */\r
.yr-lamp { position: absolute; user-select: none; }\r
.yr-stack { display: block; width: 100%; height: 100%; min-height: 0; padding: 0; border: 0; border-radius: 0; background: none; cursor: pointer; }\r
.yr-stack:hover { background: none; }\r
.rm[data-room=news] .pl { padding: 0 0.4em; font: 620 clamp(18px, calc(var(--h) * 0.52), 30px)/1.02 var(--head); letter-spacing: 0.02em; }\r
.rm[data-room=news] .pl:disabled { cursor: default; background: none; }\r
.rm[data-room=news] .yr-year { font-size: clamp(19px, calc(var(--h) * 0.68), 38px); color: #b3b0a9; }\r
.rm[data-room=news] .yr-year:hover { color: #f3ecdf; }\r
.rm[data-room=news] .yr-year[aria-current] { color: #fffaf0; font-weight: 750; background: none; }\r
\r
.yr-text { display: flex; flex-direction: column; height: 100%; font-size: clamp(15px, calc(var(--w) * 0.0268), 23px); }\r
.yr-text > header { flex: none; display: flex; align-items: center; gap: 0 0.9em; padding-bottom: 0.45em; }\r
.rm.rm .yr-text > header > h2 { margin: 0; font: 760 clamp(46px, calc(var(--w) * 0.118), 104px)/0.86 var(--head); white-space: nowrap; }\r
.yr-text > header > p { display: grid; gap: 0.1em; margin: 0; font: 520 1.18em/1.12 var(--head); letter-spacing: 0.015em; color: var(--faint); }\r
.yr-text > header > p > b { font-weight: 700; font-size: 1.16em; color: var(--ink); }\r
.yr-text > header > .yr-key { margin-left: auto; }\r
.yr-key, .yr-tools > a, .yr-tools > button { flex: none; min-height: 0; padding: 0.3em 0; border: 0; border-radius: 0; background: none; box-shadow: none; color: var(--ink); font: 600 max(15px, 1em)/1.15 var(--sans); text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 0.24em; text-decoration-color: var(--edge); }\r
.rm :is(.yr-key, .yr-tools > a, .yr-tools > button):hover { background: none; text-decoration-color: currentColor; }\r
.yr-filter { flex: none; display: flex; flex-wrap: wrap; gap: 0 1.3em; padding: 0 0 0.6em; }\r
.yr-filter button { display: inline-flex; align-items: center; gap: 0.4em; min-height: 32px; padding: 0; border: 0; border-bottom: 2px solid transparent; border-radius: 0; background: none; color: var(--soft); font: 550 max(15px, 0.86em)/1.2 var(--sans); white-space: nowrap; }\r
.yr-filter button:hover { background: none; color: #fff; }\r
.yr-filter button[aria-pressed=true] { border-bottom-color: var(--ink); color: #fff; }\r
.yr-filter button:last-child { margin-left: auto; }\r
.yr-filter small { font-size: inherit; color: var(--faint); }\r
\r
.yr-roll { position: relative; flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding-right: 0.7em; border-top: 1px solid var(--rule); scrollbar-width: thin; scrollbar-color: rgb(255 240 215 / 0.26) transparent; --over: #000; --under: #000; mask: linear-gradient(var(--over), #000 26px calc(100% - 56px), var(--under)); }\r
.yr-roll.past { --over: transparent; }\r
.yr-roll.rest { --under: transparent; }\r
.yr-roll > :first-child { margin-top: 0.55em; }\r
.yr-text.open > .yr-roll { border-top: 0; }\r
.rm .yr-say { margin: 0.6em 0 0.45em; line-height: 1.4; color: var(--soft); text-wrap: pretty; }\r
.rm.rm .yr-roll section > h3 { margin: 0; padding: 0.35em 0 0.1em; font: 740 2.1em/1 var(--head); color: var(--ink); }\r
.yr-roll section > ol { margin: 0; padding: 0; list-style: none; }\r
.yr-row { position: relative; display: grid; grid-template-columns: 7.3em minmax(0, 1fr); align-items: baseline; padding: 0.3em 0; line-height: 1.34; }\r
.yr-row time { font-size: max(15px, 0.9em); color: var(--faint); }\r
.yr-row a { color: var(--ink); text-decoration: none; text-wrap: pretty; }\r
.yr-row a::after { content: ''; position: absolute; inset: 0; }\r
.yr-row a:focus-visible { outline: none; }\r
.yr-row:has(a:focus-visible) { outline: 2px solid #fff; outline-offset: -1px; }\r
.yr-row:hover a { text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 0.2em; }\r
.yr-row.large a { font-weight: 680; }\r
.yr-row p { grid-column: 2; margin: 0; font-size: max(15px, 0.9em); color: var(--soft); text-wrap: pretty; }\r
.yr-row p :is(button, .term) { position: relative; z-index: 1; }\r
.yr-row a wbr { display: none; }\r
.yr-row p.off, .yr-prints.off, .yr-prints a.off { display: none; }\r
.yr-prints { flex: none; display: flex; gap: 14px; padding: 4px 0 2px; }\r
.yr-prints a { flex: 0 1 auto; min-width: 0; height: 100%; border: 5px solid #d9d3c6; border-bottom-width: 9px; background: #111; box-shadow: 0 6px 14px rgb(0 0 0 / 0.5); filter: brightness(0.86); transition: filter 0.2s; }\r
.yr-prints a:hover, .yr-prints a:focus-visible { filter: none; }\r
.yr-prints img { display: block; width: 100%; height: 100%; object-fit: cover; }\r
.yr-row:not(.large) > a { font-weight: 420; }\r
.yr-roll > p:last-child { margin: 0.8em 0 0.3em; }\r
.yr-new { margin: 0 0 0.4em; }\r
.yr-new > summary { padding: 0.3em 0; font-weight: 600; color: var(--open); cursor: pointer; }\r
.yr-new .mm-new { margin-top: 0.6em; padding: 0.7em 0.9em; border: 1px dashed var(--edge); background: none; font-size: max(15px, 0.92em); }\r
.yr-new .mm-meta, .yr-new .mm-meta * { font-size: 15px; }\r
\r
.yr-tools { display: flex; align-items: center; justify-content: flex-end; gap: 0 1em; height: 100%; font-size: clamp(15px, calc(var(--h) * 0.36), 20px); white-space: nowrap; }\r
.yr-tools > a, .yr-tools > button { font: 620 max(17px, 1.1em)/1.1 var(--head); letter-spacing: 0.015em; }\r
.yr-tools i { display: inline-block; font-style: normal; }\r
.yr-tools i:first-child { margin-right: 0.25em; }\r
.yr-tools i:last-child { margin-left: 0.25em; }\r
.yr-tools .ct { margin-left: 0.4em; }\r
\r
/* an opened event on the board: its picture stands beside the words */\r
.rm .yr-text .side-sheet { display: block; padding: 0.3em 0 1.6em; }\r
.yr-text .side-sheet > .fix { display: none; }\r
.yr-text .side-sheet > * + * { margin-top: 0.7em; }\r
.rm .yr-text .side-sheet .side-top { padding: 0; }\r
.rm.rm .yr-text .side-top h2 { font-size: clamp(27px, calc(var(--w) * 0.062), 56px); line-height: 1; }\r
.rm.rm .yr-text :is(.side-top p, .side-shot figcaption, .side-ways span span, .side-who, .note, .at, .when, .channel, .acts a, small) { font-size: max(15px, 0.9em); }\r
.rm .yr-text .side-top p { margin-top: 0.4em; color: var(--soft); }\r
.rm .yr-text :is(.side-lead, .side-sheet > p) { font-size: 1em; line-height: 1.46; }\r
.rm.rm .yr-text .side-sheet > h3 { margin-top: 1em; font-size: 1.6em; color: var(--soft); }\r
.rm.rm .yr-text .side-sheet > h3 + * { margin-top: 0.3em; }\r
.yr-text .side-shot { float: right; width: 44%; margin: 0.2em 0 0.7em 1.3em; }\r
.yr-text .side-shot > button { width: 100% !important; border-width: 0; box-shadow: 0 0 0 1px var(--edge); }\r
.yr-text .side-shot img { max-height: calc(var(--h) * 0.62); object-fit: contain; }\r
.yr-text .side-shot figcaption { line-height: 1.3; }\r
.yr-text .side-sheet > :is(.mm-said, .rows, .side-ways) { clear: both; }\r
@media (prefers-reduced-motion: no-preference) { .yr-text.open > .yr-roll { animation: yr-come 0.35s ease-out; } .yr-text.turned > * { animation: yr-come 0.5s 0.2s ease-out backwards; } }\r
@keyframes yr-come { from { opacity: 0; } }\r
:root[data-motion=less] .yr-text.open > .yr-roll, :root[data-motion=less] .yr-text.turned > * { animation: none; }\r
\r
/* ---- The office: folders on the shelf, a sheet or an open folder on the desk ---- */\r
.rm[data-room=news][data-style=office] {\r
  .yr-stack { transition: background-color 0.18s; }\r
  .yr-stack.near { background: rgb(255 214 150 / 0.09); }\r
  .rm-page[data-on^=year_] { container-type: size; }\r
  .yr-year { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.06em; padding: 0; overflow: hidden; color: var(--ink); font: 700 max(20px, min(62cqh, 34cqw))/0.86 var(--head); white-space: nowrap; }\r
  .yr-year:hover { background: none; color: var(--ink); }\r
  .yr-year:hover > span { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.12em; }\r
  .yr-year i { font-style: normal; }\r
  .yr-year small { font: 600 max(15px, min(30cqh, 17cqw))/1 var(--head); letter-spacing: 0; }\r
  @container (width < 52px) {\r
    .yr-year small { display: none; }\r
  }\r
  @container (width < 72px) {\r
    .yr-year:lang(da) small { display: none; }\r
  }\r
  @container (height < 34px) {\r
    .yr-year small { display: none; }\r
  }\r
  .yr-year[aria-current] > span { text-decoration: underline 3px #a02a20; text-underline-offset: 0.1em; }\r
  &[data-taken] .yr-year[aria-current] { visibility: hidden; }\r
  .yr-year:focus-visible { outline-color: #a02a20; }\r
\r
  .yr-paper { position: absolute; transition: opacity 0.35s; }\r
  .yr-paper::before { content: ''; position: absolute; inset: 1.2% -0.9% -1.4% 0.7%; background: #6d5a39; transform: rotate(-0.35deg); box-shadow: 0 1px 0 #0a0704, -6px 14px 26px rgb(0 0 0 / 0.72); }\r
  .yr-paper > i { position: absolute; inset: 0; background: var(--paper) 77% 20% / 620% 176%; box-shadow: -2px 3px 7px rgb(0 0 0 / 0.55), 0 0 0 1px rgb(60 42 18 / 0.35); }\r
  &[data-taken] .yr-paper { opacity: 0; }\r
  .rm-lay[data-way=ink] .pl { color: var(--ink); }\r
  .rm-page:is([data-on=card], [data-on=back]) .pl { font-size: clamp(18px, calc(var(--h) * 0.42), 32px); text-wrap: nowrap; }\r
  .rm-page[data-on=back] .pl {\r
    padding-inline: 12% 4%; grid-template-columns:minmax(0,1fr); text-wrap:balance;\r
    font-size:clamp(21px,min(calc(var(--h) * .53),calc(var(--w) * .128)),36px); line-height:1.02; font-weight:730; color:#100a05;\r
  }\r
  .pl:hover { background: rgb(120 80 30 / 0.16); }\r
  .pl-turn .pl:disabled { opacity: 0.35; }\r
  .pl-turn .pl + .pl { border-left: 1px solid var(--line); }\r
\r
  .yr-text { padding: 2.2% 3.4% 0; font-size: clamp(15px, calc(var(--w) * 0.018), 17px); }\r
  .yr-text > header { gap: 0 1.3em; padding-bottom: 0.4em; }\r
  .yr-text > header > h2 { flex: none; }\r
  .yr-text > header > h2 { font-size: clamp(34px, calc(var(--w) * 0.062), 62px); }\r
  .yr-text > header > p > b { font-size: 1.05em; }\r
  .yr-all { font-size: clamp(15px, min(calc(var(--w) * 0.0175), calc(var(--h) * 0.04)), 21px); }\r
  .yr-all > header > p { font: 450 max(15px, 0.95em)/1.3 var(--sans); letter-spacing: 0; color: var(--soft); text-wrap: balance; }\r
  .yr-filter button:hover, .yr-filter button[aria-pressed=true] { color: var(--strong); }\r
  .yr-filter { gap: 0 1.1em; padding-bottom: 0.3em; }\r
  .yr-filter button { min-height: 28px; }\r
  .yr-key { min-height: 32px; }\r
  .yr-roll { scrollbar-width: none; padding-right: 0; border-top-color: var(--line); mask: linear-gradient(var(--over), #000 16px calc(100% - min(52px, var(--h) * 0.15)), var(--under)); }\r
  .yr-row { border-bottom: 1px solid var(--rule); }\r
  .yr-row:has(a:focus-visible) { outline-color: var(--red); }\r
\r
  .yr-each { margin: 0; padding: 0; list-style: none; columns: 2; column-gap: 2.4em; }\r
  .yr-each li { break-inside: avoid; border-bottom: 1px solid var(--rule); }\r
  .yr-each button { display: grid; grid-template-columns: 3em minmax(0, 1fr); align-items: baseline; width: 100%; min-height: 0; padding: 0.18em 0 0.2em; border: 0; border-radius: 0; background: none; box-shadow: none; color: inherit; font: 450 1em/1.24 var(--sans); text-align: left; white-space: normal; }\r
  .yr-each > .yr-ways { border: 0; }\r
  .yr-ways > .yr-foot { gap: 0.3em 1.4em; padding: 0.55em 0 0.4em; }\r
  .yr-each:lang(da) button { padding-block: 0.08em; line-height: 1.2; }\r
  .yr-each:lang(da) > .yr-ways > .yr-foot { padding-block: 0.25em 0; }\r
  .yr-each b { font: 740 1.5em/0.9 var(--head); }\r
  .yr-each span { text-wrap: pretty; }\r
  .yr-each button:hover { background: var(--page2); }\r
  .yr-each button:hover b { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.14em; }\r
  .yr-each button:focus-visible { outline: 2px solid var(--red); outline-offset: -2px; }\r
  .yr-foot { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.2em 1.6em; padding: 0.7em 0 2.4em; }\r
  .yr-foot > * { margin: 0; }\r
  .yr-roll > p { margin: 0.9em 0 0; }\r
  .yr-roll > p a { color: var(--ink); font-weight: 600; }\r
  .yr-foot a { color: var(--ink); font: 600 max(15px, 1em)/1.2 var(--sans); }\r
\r
  @media (max-height: 760px) { .yr-all { padding-top: 1.2%; } .yr-all > header { padding-bottom: 0.1em; } .yr-all > header > h2 { font-size: 34px; } .yr-each button { padding-block: 0.1em; line-height: 1.2; } .yr-ways > .yr-foot { padding-top: 0.3em; } }\r
\r
  .rm-page:is([data-on=left], [data-on=right]) .yr-text { font-size: clamp(15px, calc(var(--w) * 0.041), 18px); }\r
  .rm-page[data-on=left] .yr-text { padding: 3% 9% 0 5%; }\r
  .rm-page[data-on=right] .yr-text { padding: 3% 5% 0 9%; }\r
  .rm-page[data-on=left] {\r
    header > h2 { font-size: clamp(34px, calc(var(--w) * 0.15), 58px); }\r
    header > h2.long { font-size: clamp(24px, calc(var(--w) * 0.09), 36px); flex: 0 1 auto; white-space: normal; }\r
    header { gap: 0 1em; }\r
    header > p { font-size: 1.06em; line-height: 1.2; white-space: nowrap; }\r
    .yr-row { grid-template-columns: 4.7em minmax(0, 1fr); padding: 0.42em 0.4em 0.42em 0.6em; line-height: 1.26; }\r
    .yr-row time { font-size: 15px; letter-spacing: -0.02em; }\r
    .yr-row[aria-current] { background: var(--page3); box-shadow: inset 4px 0 0 var(--red); }\r
    .yr-filter button:last-child { margin-left: 0; }\r
  }\r
  .yr-text .side-sheet { padding-top: 0.2em; }\r
  .yr-row a, .side-top h2 { overflow-wrap: anywhere; }\r
  .yr-row a wbr { display: revert; }\r
  .yr-text .side-top h2 { font-size: clamp(22px, calc(var(--w) * 0.082), 38px); }\r
  .yr-text .side-shot { float: none; width: 100%; margin: 0.6em 0 0.7em; }\r
  .yr-text .side-shot > button { width: fit-content !important; max-width: 100%; background: none; box-shadow: 0 0 0 1px var(--edge); }\r
  .yr-text .side-shot img { display: block; width: auto; max-width: 100%; height: auto; max-height: calc(var(--h) * 0.5); }\r
  /* Keep the date and the picture credit on the open page of the five expanded folders. */\r
  .yr-text .side-sheet:has(.side-top time:is([datetime^="2017-"], [datetime^="2022-"], [datetime^="2023-"], [datetime^="2024-"], [datetime^="2025-"])) {\r
    & .side-top p { margin-top: 0.24em; gap: 0.1em 0.45em; }\r
    & .side-shot { margin-top: 0.3em; gap: 0.2em; }\r
    & .side-top:has(time[datetime="2025-10-14"]) + .side-shot { grid-template-columns: auto 1fr; align-items: center; column-gap: 0.7em; }\r
    & .side-shot img { max-height: clamp(calc(var(--h) * 0.33), calc(var(--h) - 10.5em), calc(var(--h) * 0.46)); }\r
  }\r
  .rm-page[data-on=right] .mm-said > .msg { padding-inline: 0; grid-template-columns: 34px minmax(0, 1fr); column-gap: 0.7em; }\r
  .rm-page[data-on=right] .mm-said .face, .rm-page[data-on=right] .mm-said .face img { width: 34px; height: 34px; }\r
  .yr-text { animation: yr-come 0.45s ease-out; }\r
}\r
\r
.yr-preview { width: 100%; color: inherit; border: 0; background: none; font: inherit; cursor: zoom-in; text-align: left; padding: 0; }\r
.yr-preview strong { display: block; margin: .45em 0 .75em; font-size: 1.5em; line-height: 1.13; }\r
.yr-preview img { display: block; width: 100%; max-height: calc(var(--h) * .53); object-fit: contain; object-position: left top; }\r
.rm[data-style=office] .yr-row:has(a[data-selected]) { cursor: pointer; }\r
.rm[data-style=office] .yr-text .side-shot { float: none; width: 95%; margin: .5em 0 1em; }\r
.rm[data-style=office] .yr-text .side-shot img { width: 100%; max-height: calc(var(--h) * .4); }\r
\r
.rm[data-style=office] .yr-text.open .yr-pages {\r
  padding: 0; overflow: hidden; mask: none; scroll-behavior: auto;\r
}\r
.rm[data-style=office] .yr-pages > .side-sheet {\r
  position: relative; display: block; box-sizing: border-box; max-height: none;\r
  height: 100%; margin: 0; padding: 4px 0; overflow: visible; overflow-wrap: anywhere;\r
  column-count: 1; column-fill: auto; column-gap: 40px; orphans: 2; widows: 2;\r
}\r
.yr-pages .side-sheet :is(.side-top, .side-shot, .rows > *, .side-ways li, .side-out > *) { break-inside: avoid; }\r
.yr-pages .side-sheet h3 { break-after: avoid; }\r
.yr-pages .side-sheet :is(.rows, .side-ways, .side-out) { display: block; }\r
.yr-pages .side-sheet .side-out > * { display: block; margin-bottom: .45em; }\r
.yr-turn { flex: none; display: flex; justify-content: center; align-items: center; gap: 12px; font: 650 1em/1 var(--sans); }\r
.yr-turn[hidden] { display: none; }\r
.yr-turn button { width: 54px; height: 44px; font: 700 34px/1 var(--sans); background: none; color: inherit; border: 0; cursor: pointer; }\r
.yr-turn button:disabled { visibility: hidden; }\r
.yr-turn button:hover { background: var(--page3); }\r
}`;ie("years",zo);var nt=700,Eo=.34,qo=260,Yr=900,Ao=[1849,824],Xr=64,Zr=.65,it=10,R={left:574,top:380,right:1744,bottom:891},rt=[2400,960],Jr="office-k5-back-dark",Qr=()=>[[R.left,R.top],[R.right,R.top],[R.right,R.bottom],[R.left,R.bottom]],ei=[[0,0],[.07,.6],[.13,.08],[.24,.72],[.3,.4],[1,1]].map(([e,t])=>({offset:e,opacity:t})),Co={easing:"ease-in-out",fill:"forwards"},L=null,$=null,P={},Kt=null,Mo=null,se=null,Io=new Map,ti=()=>Math.min(innerWidth/Ao[0],(innerHeight-Xr)/Ao[1])>=Zr,Zt=()=>ye()==="table",pt=()=>!De()&&innerWidth>innerHeight&&Ya("news")&&(!Zt()||ti()),B=()=>L.style==="office",le=()=>B()&&!!$.open;function Jt(e){let t=So[L.style]?.[e],a=ee[`${L.style}-news-lamp${e}-dark`];return t&&a?o("img",{class:"yr-lamp",src:a,alt:"",draggable:!1,style:`left:${t[0]}%;top:${t[1]}%;width:${t[2]}%;height:${t[3]}%`}):null}async function Qt(e,t,a){await e.decode().catch(()=>{}),e.isConnected&&e.animate([{opacity:0},{opacity:t}],{...Co,duration:a})}async function ai(e){await e.decode().catch(()=>{}),e.isConnected&&e.animate(ei,{duration:Yr,delay:qo*.8,easing:"ease-out",fill:"both"})}function ea(e,t,a){e&&(e.animate([{opacity:t},{opacity:0}],{...Co,duration:a}),setTimeout(()=>e.remove(),a))}function st(e,t=!1){let a=B()&&!le()?"":e;if(ri(),P.shown!==a||P.style!==L.style){let r=P.node,i=Jt(a),n=(r||B())&&!X()?nt:0,s=n&&!t&&!B();P={shown:a,node:i,style:L.style},i&&(i.style.opacity=0,L.glow.append(i),s?ai(i):Qt(i,1,n)),ea(r,1,s?qo:n),pe("")}P.year=e,ii()}function oi(){let e=L.glow.querySelector(".yr-paper");if(!B())return e?.remove();if(e?.isConnected)return;let t=(a,r,i)=>`${(r-a)/i*100}%`;e=o("div",{class:"yr-paper","aria-hidden":"true",style:`left:${t(0,R.left,rt[0])};top:${t(0,R.top,rt[1])};width:${t(R.left,R.right,rt[0])};height:${t(R.top,R.bottom,rt[1])};--paper:url("${new URL(ee[Jr],document.baseURI)}")`},o("i")),L.glow.append(e)}function ri(){if(L.root.toggleAttribute("data-taken",le()),oi(),!!se===le())return;let e=X()?0:nt/2;ea(se,1,e),se=le()?Jt("open"):null,se&&(se.style.opacity=0,L.glow.append(se),Qt(se,1,e))}function pe(e){if(B())return L.root.querySelectorAll(".yr-stack").forEach(a=>a.classList.toggle("near",a.dataset.year===e));if(Kt?.year===e)return;ea(Kt?.node,Eo,X()?0:nt/3);let t=e&&e!==P.year&&Jt(e);Kt=t?{year:e,node:t}:null,t&&(t.style.opacity=0,L.glow.append(t),Qt(t,Eo,X()?0:nt/3))}var lt=e=>$.years.length>1&&$.years.at(($.years.findIndex(({year:t})=>t===P.year)+e)%$.years.length);function ii(){for(let e of L.root.querySelectorAll(".yr-year"))e.dataset.year===P.year?e.setAttribute("aria-current","true"):e.removeAttribute("aria-current");for(let[e,t]of[[-1,"prev"],[1,"next"]]){let a=L.root.querySelector(`[data-keep=step-${t}]`),r=lt(e);a&&(a.disabled=!r,a.title=r?r.title:"",a.firstChild.replaceChildren(...r?e<0?[o("i",{"aria-hidden":"true"},"‹"),` ${r.year}`]:[`${r.year} `,o("i",{"aria-hidden":"true"},"›")]:[]))}}function dt(e){if(le()&&e.year===P.year)return $.close();let t=$.open?null:L.root.querySelector(".yr-roll"),a=t?.querySelector(`[data-of="${e.year}"]`);if(!a)return e.act();t.scrollTo({top:a.offsetTop-t.offsetTop,behavior:"instant"}),st(e.year)}var jo=e=>o("button",{type:"button",class:"pl yr-year","data-keep":`year-${e.year}`,"data-year":e.year,title:e.title,onclick:()=>dt(e),onpointerenter:()=>pe(e.year),onpointerleave:()=>pe("")},o("span",{},e.year),B()&&ni(e)),ni=({count:e=""})=>o("small",{},e.split(" ").flatMap((t,a)=>a?o("i",{},` ${t}`):t)),No=e=>o("button",{type:"button",class:"yr-stack","data-year":e.year,tabIndex:-1,"aria-hidden":"true",title:e.title,onclick:()=>dt(e),onpointerenter:()=>pe(e.year),onpointerleave:()=>pe("")}),Oo=(e,t)=>te(`step-${e}`,()=>lt(t)&&dt(lt(t))),si=e=>o("li",{class:`yr-row${e.large?" large":""}`,"aria-current":B()&&e.now?"true":null},o("time",{datetime:e.datetime},e.when),o("a",{href:e.href,"data-keep":`open-${e.id}`,"data-kind":e.kind,onclick:e.act},e.title),e.what&&o("p",{},e.what)),li=()=>$.groups.map(({year:e,name:t,rows:a})=>o("section",{"data-of":e},t&&o("h3",{},t),o("ol",{},a.map(si)))),Ut=[120,230],_o=e=>e.lastElementChild?e.lastElementChild.offsetTop+e.lastElementChild.offsetHeight+4:0;function Ro(e){let t=e.parentNode.querySelector(".yr-prints"),a=[...e.querySelectorAll(".yr-row > p")];t?.classList.add("off");for(let i of a)i.classList.add("off");let r=e.clientHeight-_o(e)-12;if(t&&r>=Ut[0]){let i=[...t.children],n=m=>m.firstChild.getAttribute("width")/m.firstChild.getAttribute("height"),s=m=>(e.clientWidth-m.length*10-(m.length-1)*14)/m.reduce((d,h)=>d+n(h),0)+14,c=i.slice(0,i.findLastIndex((m,d)=>s(i.slice(0,d+1))>=Ut[0])+1),l=Math.min(r,Ut[1],s(c));i.forEach((m,d)=>m.classList.toggle("off",d>=c.length)),c.length&&(t.style.height=`${l}px`,t.classList.remove("off"));for(let m of c)m.style.width=`${(l-20)*n(m)+10}px`}for(let i of a.sort((n,s)=>s.parentNode.classList.contains("large")-n.parentNode.classList.contains("large")))i.classList.remove("off"),_o(e)>e.clientHeight&&i.classList.add("off")}var pi=e=>e?.length>0&&o("div",{class:"yr-prints off"},e.map(t=>o("a",{href:t.href,title:t.title,"aria-label":t.title,onclick:t.act},t.picture)));function Yt(e){e.classList.toggle("rest",e.scrollHeight-e.scrollTop-e.clientHeight>3),e.classList.toggle("past",e.scrollTop>3)}function di({target:e,currentTarget:t}){if(!B()||t.classList.contains("yr-pages")||!e.matches(":focus-visible"))return;let a=0;for(let r=e;r&&r!==t;r=r.offsetParent)a+=r.offsetTop;(a<t.scrollTop+it||a+e.offsetHeight>t.scrollTop+t.clientHeight*.8)&&(t.scrollTop=a-t.clientHeight*.3)}var Gt=()=>[...L.root.querySelectorAll(".yr-roll")];function mt(e,...t){let a=Object.assign(o("div",{class:"yr-roll"},t),{spot:e}),r=new ResizeObserver(()=>{if(!a.isConnected)return r.disconnect();a.closest("[data-style=place]")&&eo(a);let i=`${a.clientWidth} ${a.clientHeight}`;i!==a.size&&(a.size=i,Ro(a)),Yt(a)});return a.addEventListener("focusin",di),a.addEventListener("scroll",()=>{if(!a.isConnected||(Yt(a),Io.set(a.spot,a.scrollTop),$.open||!$.long))return;let i=[...a.querySelectorAll("[data-of]")],n=a.scrollTop+a.offsetTop+a.clientHeight*.3,s=i.findLast(c=>c.offsetTop<=n)||i[0];s&&s.dataset.of!==P.year&&st(s.dataset.of,!0)},{passive:!0}),requestAnimationFrame(()=>{for(let i of a.children)r.observe(i);r.observe(a)}),a}var Do=({keys:e,order:t})=>o("div",{class:"yr-filter",id:"yr-filter"},[...e,t].filter(Boolean).map(({name:a,words:r,sign:i,sum:n,on:s,act:c})=>o("button",{type:"button","data-keep":`kind-${a}`,"data-kind":a,"aria-pressed":s===void 0?null:String(s),onclick:c},i,o("span",{},r),n!==void 0&&o("small",{},String(n)))));function mi(e){let t=e&&o("div",{class:"yr-foot"},e);return $.open?o("div",{class:"yr-text open"},o("h2",{id:"page-title",tabIndex:-1,class:"vh"},$.page),mt($.view,$.open,t)):Xt(t)}var Wo=e=>o("button",{type:"button",class:"yr-key","data-keep":"filter","aria-expanded":String(e.shown),"aria-controls":"yr-filter",onclick:e.act},e.words),Po=()=>`${$.list} page`;function Xt(e){let{name:t,notes:a,filter:r}=$,i=le(),n=r.shown&&Do(r),s=Mo!==$.view;return Mo=$.view,o("div",{class:`yr-text${s&&!B()?" turned":""}`},o("header",{},o("h2",{id:"page-title",tabIndex:-1,class:$.long&&"long"},t),o("p",{},!i&&o("b",{},$.page),i?a.split(", ").map(c=>o("span",{},c)):o("span",{},a)),Wo(r)),!i&&n,mt(i?Po():$.list,i&&n,!B()&&$.say&&o("p",{class:"yr-say"},$.say),$.risen,li(),$.end,e),!B()&&pi($.prints))}function ci(e){let{filter:t,page:a,about:r}=$;return o("div",{class:"yr-text yr-all"},o("header",{},o("h2",{id:"page-title",tabIndex:-1},a),o("p",{},r),Wo(t)),t.shown&&Do({keys:t.keys}),mt("years",o("ol",{class:"yr-each"},$.years.map(i=>o("li",{},o("button",{type:"button","data-keep":`take-${i.year}`,onclick:()=>i.act(),onpointerenter:()=>pe(i.year),onpointerleave:()=>pe("")},o("b",{},i.year),o("span",{},i.say)))),o("li",{class:"yr-ways"},e))))}var Lo=(...e)=>o("div",{class:"yr-foot"},e);function hi(e,t){let a=mt(e,t);if(!t.matches(".side-sheet"))return a;a.classList.add("yr-pages");let r=0,i=0,n=y=>o("button",{type:"button","aria-label":p(y<0?"archive.page.prev":"archive.page.next"),onclick:()=>h(r+y)},y<0?"‹":"›"),s=n(-1),c=n(1),l=o("span",{"aria-live":"polite"}),m=o("div",{class:"yr-turn"},s,l,c),d=()=>a.clientWidth+40;function h(y){r=Math.max(0,Math.min(i,y)),a.scrollLeft=r*d(),s.disabled=!r,c.disabled=r===i,l.textContent=r+1+" / "+(i+1)}function x(){if(!a.isConnected||!a.clientWidth)return;let y=t.querySelector(".side-top + .side-shot img");if(y){let u=t.querySelector(".side-top"),w=y.closest("figure").offsetHeight-y.offsetHeight,b=a.clientHeight-u.offsetTop-u.offsetHeight-w-22;y.style.maxHeight=b>=68?"min(calc(var(--h) * .4), "+b+"px)":""}i=Math.max(0,Math.round((a.scrollWidth+40)/d())-1),m.hidden=!i,h(r)}let g=new ResizeObserver(()=>a.isConnected?x():g.disconnect());return a.addEventListener("load",x,!0),a.addEventListener("focusin",({target:y})=>{y.matches(":focus-visible")&&h(Math.floor(y.offsetLeft/d()))}),requestAnimationFrame(()=>{a.isConnected&&(g.observe(a),document.fonts.ready.then(x),x())}),[a,m]}function fi(){let e=Lo($.doors||$.tools),t=$.open?[{on:["left"],node:Xt(e)},{on:["right"],node:o("div",{class:"yr-text open"},hi($.view,$.open))}]:[{on:["sheet"],quad:Qr(),node:$.long?Xt(e):ci(Lo($.end,$.doors||$.tools))}];if($.frame&&$.open){let{rows:a,initial:r,locked:i,zoom:n}=$.frame,s=[...t[0].node.querySelectorAll(".yr-row a")],c=t[1].node.querySelector(".yr-preview"),l=new Map(a.map(h=>[h.id,h])),m=async(h,x)=>{if(s.forEach((u,k)=>{let w=u.closest("li");a[k].id===h?w.setAttribute("aria-current","true"):w.removeAttribute("aria-current")}),!c)return;$.frame.initial=h,$.frame.select(h,$.steps);let g=l.get(h),y=await ue(g.image);!y||!x()||(c.replaceChildren(o("time",{},g.date),o("strong",{},g.title),y),c.dataset.event=h,c.setAttribute("aria-label",p("moments.enlarge",{name:g.title})))},d=fe({rows:a.map((h,x)=>({id:h.id,node:s[x]})),frame:c,initial:r,locked:i,preview:m,preload:h=>ue(l.get(h).image),enlarge:n});s.forEach((h,x)=>{let g=h.closest("li");g.addEventListener("pointerenter",y=>{y.pointerType!=="touch"&&d.select(a[x].id)}),g.addEventListener("click",y=>{y.target.closest("a")||h.click()})})}return[...$.years.map(a=>({on:[`press_${a.year}`],node:No(a)})),...t,{on:["card"],node:$.open?o("div",{class:"pl-turn"},$.steps):$.button||""},{on:["back"],node:Lt(...$.back)},...$.years.map(a=>({on:[`year_${a.year}`],node:jo(a)}))]}function To({has:e,style:t}){if(t==="office")return fi();let a=o("div",{class:"yr-tools"},$.tools);return[...$.years.flatMap(r=>[{on:[`press_${r.year}`],node:No(r)}]),{on:["board"],node:""},{on:["text"],node:mi(!e("tools")&&a)},{on:["button"],node:$.button||""},{on:["tools"],node:a},...$.years.map(r=>({on:[`year_${r.year}`],node:jo(r)})),{on:["back"],node:Lt(...$.back)},{on:["prev"],node:Oo("prev",-1)},{on:["next"],node:Oo("next",1)}]}document.addEventListener("keydown",e=>{if(["ArrowUp","ArrowDown"].includes(e.key)&&L?.root.checkVisibility()&&$.frame&&!$.frame.locked&&!document.querySelector("dialog[open]")&&!e.target.closest("input,textarea,select")){let r=[...L.root.querySelectorAll(".yr-row a")],i=r[r.findIndex(n=>n.hasAttribute("data-selected"))+(e.key==="ArrowDown"?1:-1)];i&&(e.preventDefault(),i.focus({preventScroll:!0}),i.scrollIntoView({block:"nearest"}));return}let t={ArrowLeft:-1,ArrowRight:1}[e.key];if(!t||!L?.root.checkVisibility()||e.ctrlKey||e.metaKey||e.altKey||document.querySelector("dialog[open], #card:not([hidden])")||e.target.closest?.("input, textarea, select, video, audio, [role=tablist]"))return;if(e.preventDefault(),$.open)return $.step(t);let a=lt(t);a&&dt(a)});function ui(e){let t=e.querySelector("[aria-current]"),a=t?.previousElementSibling,r=()=>t.offsetTop+t.offsetHeight>e.scrollTop+e.clientHeight*.85;!t||t.offsetTop-it>=e.scrollTop&&!r()||(e.scrollTop=a?a.offsetTop-it:0,r()&&(e.scrollTop=t.offsetTop-it))}function Bo(e,t){let a=$?.view===e.view,r=L?.root.contains(document.activeElement)&&document.activeElement.closest("[data-keep]")?.dataset.keep,i=document.activeElement?.matches(":focus-visible");return $=e,L?L.lay(To):(L=Ja("news",{box:t,lay:To,drawn:()=>st(P.year||$.lit)}),L.root.addEventListener("click",n=>$.close&&!ce(n,".rm-page")&&$.close()),L.root.addEventListener("wheel",n=>!n.target.closest(".yr-roll")&&(n.target.closest(".rm-page")?.querySelector(".yr-roll")||Gt().at(-1))?.scrollBy(0,n.deltaY),{passive:!0})),requestAnimationFrame(()=>{if(Xa(),!!L.style){for(let n of Gt())Ro(n),n.scrollTop=(a||n.spot!==e.view||!e.open)&&Io.get(n.spot)||0,le()&&n.spot===Po()&&(e.filter.shown?n.scrollTop=0:ui(n)),Yt(n);(!e.long||e.open||!Gt()[0].scrollTop)&&st(e.lit),r&&document.activeElement===document.body&&[L.root.querySelector(`[data-keep="${CSS.escape(r)}"]`),L.root.querySelector("#page-title")].find(n=>n?.checkVisibility({visibilityProperty:!0}))?.focus({preventScroll:!0,focusVisible:i})}}),L.root}var ta=()=>P.year;var Ce={solved:"M2.500 8.500l3.500 3.500 7.500-8",clue:"M7 2.500a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9M10.300 10.300l3.700 3.700",version:"M8 1.800l5.800 3v6.400L8 14.200l-5.800-3V4.800zM2.200 4.800L8 7.800l5.800-3M8 7.800v6.400",video:"M1.800 3h12.400v10H1.800zM6.600 5.700v4.600L10.400 8z",studio:"M2.500 14V5l5.500-3 5.500 3v9zM6.500 14v-3.500h3V14M5.500 7h1M9.500 7h1",community:"M5.500 3a2.200 2.200 0 1 0 0 4.400 2.200 2.200 0 0 0 0-4.400M1.500 13c0-2.500 1.700-4 4-4s4 1.500 4 4M10.500 3.300a2 2 0 0 1 0 3.900M11.300 9.200c2 .2 3.200 1.600 3.200 3.800",github:"M4 2.500v11M4 2.500a1.500 1.500 0 1 0 0 .1M12 5.500c0 3.500-8 2-8 5M12 2.500a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3"},ma=["stickers","texts","map"],Ho=["solved","sign","page"],Ie="changes",Xo="start",Zo="turns",Jo="all",yt="versions",Te=14,ct=8,aa=3,yi=600,Fo=3,gi=280,xi=6,bi=160,wi=1080,vi=4,Vo=["turn","step","small"],ki={steam:"Steam",reddit:"Reddit"},$i={thingy2:"thingy",Atom:"Atøm"},ca=330,Ko=18,Si=860,zi=250,Ei=340,Ai={m2026_03_sound:{game:"picture_in_sound-1",w:2e3,h:1233}},be=e=>`#view=news${e?`&at=${e}`:""}`,we=(e,...t)=>o("a",{href:e,class:"plain"},...t),Mi=e=>new Promise(t=>setTimeout(t,e));ie("news",oo);var D=null,oa=null,ae=null,ge=!1,de=Te,ia=0,_e="",J=!1,ht=!1,qe="",na=[],ra=new Set,Le=new Map;async function Oi(){if(D)return D;try{let{moments:e=[],months:t={}}=await We("moments");for(let a of e){let r=Me[a.id];if(r&&(!a.picture||r[0].startsWith("event-"))){let[i,n,s]=r;a.picture={file:i,w:n,h:s,from:r[3]||a.title}}}D={moments:e,months:t,at:new Map(e.map(a=>[a.id,a]))},ge=!1}catch{ge=!0}return D||{moments:[],months:{},at:new Map}}function _i(e,t){let a=(e||"").split("."),r=a.find(i=>/^v\d{4}_/.test(i))||"";return{changes:a.includes(Ie),sort:ma.find(i=>a.includes(i))||"",turns:a.includes(Zo)||!a.includes(Jo)&&!Object.keys(Ce).some(i=>a.includes(i)),versions:a.includes(yt)||!!r,version:r,first:a.includes(Xo),kind:Object.keys(Ce).find(i=>a.includes(i))||"",year:a.find(i=>/^y\d{4}$/.test(i)&&[...t.values()].some(({day:n})=>n.startsWith(i.slice(1))))?.slice(1)||"",chosen:a.find(i=>t.has(i))||""}}var H=({changes:e,sort:t,turns:a,versions:r,version:i,first:n,kind:s,year:c,chosen:l})=>(e?[Ie,t]:r?[yt,i]:[a?s&&Zo:!s&&Jo,n&&Xo,s,c&&`y${c}`,l]).filter(Boolean).join("."),ve=e=>{let t=o("span",{class:"mm-sign","aria-hidden":"true"});return t.innerHTML=`<svg viewBox="0 0 16 16" width="16" height="16"><path d="${Ce[e]}" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linejoin="round" stroke-linecap="round"/></svg>`,t},Li=e=>o("span",{class:"mm-kind","data-kind":e},ve(e),p(`moments.kind.${e}`)),oe=e=>e.length===7?$a(`${e}-01`):me(e),ft=(e,t="long")=>new Intl.DateTimeFormat(ka(),{month:t,...e.length>7&&{day:"numeric"}}).format(new Date(`${e.padEnd(10,"-01")}T12:00`)),K=e=>A(O(e.title));function Q({id:e,picture:t}){let a=za(e);if(a)return a;let r=Me[e];if(r)return{src:kt(r[0]),w:r[1],h:r[2]};let i=$t(t);if(i)return i;let n=Ai[e];if(n)return{src:Se(n.game),small:Se(`${n.game}-s`),w:n.w,h:n.h,narrow:640};if(t.file)return{src:kt(t.file),w:t.w,h:t.h};let s=Math.min(1,1600/Math.max(t.w,t.h)),c=Math.round(t.w*s),l=Math.round(t.h*s);return{src:$e(t,"large"),small:$e(t,"small"),w:c,h:l,narrow:Math.round(Math.min(c,420*Math.min(1,c/l)))}}var gt=({w:e,h:t})=>Math.max(e,t)<ca&&e/t<2;function ha(e){let t=$t(e.picture);return t&&(t.number==="boxes"?[178,179]:[t.number]).map(Qa).join(". ")}function je(e,t,a=!1){let{src:r,small:i,w:n,h:s,narrow:c}=Q(e);return o("img",{loading:a?"eager":"lazy",src:i||r,srcset:i&&c<n?`${i} ${c}w, ${r} ${n}w`:void 0,sizes:i&&c<n?t:void 0,alt:ha(e)||Z(e.picture.from),width:n,height:s,class:gt({w:n,h:s})?"dots":"",decoding:"async",onerror:({target:l})=>l.src.endsWith(r)||(l.removeAttribute("srcset"),l.src=r)})}var Ti=({w:e,h:t},a,r,i,n)=>o("button",{type:"button",class:"mm-shot","aria-label":p("moments.enlarge",{name:r}),onclick:n},o("img",{loading:"lazy",src:i,alt:"",width:e,height:t,decoding:"async",onerror:({target:s})=>s.src.endsWith(a)||(s.src=a)}));function Qo({id:e,who:t,ts:a,place:r,text:i,files:n,quoted:s},c){let l=$i[t]||t,m=Ae(l),d=n.filter(({kind:v,key:S})=>v==="picture"&&S!==c).map(v=>({...v,about:v.about&&Z(v.about)})),h=n.filter(({kind:v})=>v&&v!=="picture"),x=i.length>gi||i.split(`
`).length>xi,g=Re()>0&&/[a-z]{3}/i.test(i)&&!/[а-яё]/i.test(i),y=i&&o("div",{class:`body original${x?" short":""}`,"data-raw":"",lang:g?"en":void 0},Ha(i,s)),u=x&&o("button",{type:"button",class:"plain mm-whole",onclick:()=>(y.classList.remove("short"),u.remove())},p("puzzle.whole")),k=we(`#view=messages&at=${e}`,p("out.around")),w=d.length>0&&o("div",{class:"mm-shown"},Ti(d[0],$e(d[0],"large"),qa(d[0]),$e(d[0],"small"),()=>re(d,0,o)),d.length>1&&o("span",{class:"note"},p("moments.pictures",{n:d.length-1}))),b=o("div",{class:"mm-said"},Mt({name:l,messageId:e,shown:m,when:me(new Date(a*1e3).toISOString()),place:Ba(r),marks:g&&o("span",{class:"at mm-original"},p("moments.original")),body:y&&[y,u],media:(w||h.length>0)&&[w,h.length>0&&Ca(h,o,()=>"")],acts:k}));return b.addEventListener("click",v=>!ce(v,"a, button, summary, .spoiler, video, audio")&&!String(getSelection())&&k.click()),b}var er=({link:e,site:t,author:a,day:r,text:i})=>o("div",{class:"mm-said mm-post"},Mt({sort:"web",name:t,shown:vt(t),when:r&&oe(r),place:a&&o("span",{class:"at","data-raw":""},a),body:o("p",{},O(i)),acts:o("span",{class:"mm-out"},he(e,p("news.page.open")))})),fa=([e,t],{pick:a,finds:r})=>o("a",{href:`#view=flow&find=${e}`,class:"plain",onclick:i=>r?.at.has(e)&&ne(i)&&(i.preventDefault(),a(e))},O(t)),ua=({finds:e},{finds:t})=>e.map(([a])=>t?.at.get(a)?.group).find(Boolean)||"",qi=/^\s*```[^\p{L}\p{N}`]*```\s*/u,sa=e=>o("div",{class:"mm-heard",inert:!0},e.message?Qo({...e.message,text:e.message.text.replace(qi,"")}):e.page?er(e.page):o("p",{},O(e.what)));function tr(e,t,a){let r=H({...t,chosen:e.id});return o("a",{class:"mm-open",href:be(r),"data-keep":`open-${e.id}`,onclick:i=>ne(i)&&(i.preventDefault(),a.choose(e.id))},O(e.title))}var ar=e=>o("p",{class:"mm-meta"},o("time",{datetime:e.day},oe(e.day)),Li(e.kind)),or=(e,t,a,r="",...i)=>o(e,{class:`mm mm-${t.size}${r}${a.chosen===t.id?" now":""}`,id:`moment-${t.id}`,"data-kind":t.kind,"data-day":t.day},...i),la=e=>e.kind==="video"&&[e.page?.link,...e.proof.map(({link:t})=>t)].find(t=>/youtu\.?be/.test(t||"")),rr=(e,t)=>la(e)&&o("a",{class:t,href:la(e),target:"_blank",rel:"noopener noreferrer"},p("moments.film"));function ir(e,t){let{src:a,w:r,h:i}=Q(e),n=()=>document.getElementById("picture")?.close();return{id:e.id,src:a,w:r,h:i,name:K(e),about:[ha(e),Z(e.picture.from)].filter(Boolean).join(". "),more:()=>[o("p",{class:"said"},o("b",{},O(e.title))," ",o("time",{datetime:e.day},oe(e.day))),o("p",{},O(e.what)),o("p",{class:"mm-links"},o("button",{type:"button",class:"strong",onclick:()=>(n(),t.choose(e.id))},p("moments.read")),rr(e,"button"))]}}var nr=(e,t,...a)=>o("button",{type:"button",class:t,"aria-label":p("moments.enlarge",{name:K(e)}),onclick:()=>re(na,na.findIndex(({id:r})=>r===e.id),o)},...a);function Ci(e,t,a,r){let i=ua(e,a),n=ia++%2?" turned":"",s=e.picture&&Q(e),c=r>1800?540:430,l=s&&Math.min(c,gt(s)?s.h*Math.max(1,Math.floor(ca/s.h)):s.h*1.6),m=s?Math.round(l*s.w/s.h):560,d=or("article",e,t,n,Et(i),o("i",{class:"pin","aria-hidden":"true"}),o("div",{class:"mm-sight"},e.picture?nr(e,"mm-photo",o("i",{class:"pin","aria-hidden":"true"}),je(e,`(max-width: 860px) 88vw, ${r>1800?1e3:700}px`,ia<3)):sa(e)),o("div",{class:"mm-plate"},ar(e),o("h4",{},tr(e,t,a)),o("p",{class:"mm-what"},O(e.what)),e.picture&&(e.message||e.page)&&r>wi&&sa(e)));return d.style.setProperty("--most",`${m}px`),d.style.setProperty("--shape",s?String(s.w/s.h):""),d}var sr=e=>(e.message?.text||A(O(e.page?.text||e.what))).length,pa=e=>{if(!e.picture)return Math.min(1.7,1.05+sr(e)/420);let{w:t,h:a,number:r}=Q(e);return r?t/a:e.size==="small"?Math.max(1,Math.min(1.45,t/a)):Math.max(1,Math.min(2,t/a))};function Ii(e,t,a,r){let i=e.picture&&Q(e),n=pa(e),s=i&&(Math.abs(Math.log(i.w/i.h/n))>.12||Math.max(i.w,i.h)<ca),c=s&&ua(e,a),l=or("article",e,t,r?" lying":"",i?nr(e,`mm-face${i.number?" mm-sticker":s?" whole":""}`,Et(c),je(e,`(max-width: 860px) 94vw, ${r?660:420}px`)):o("div",{class:`mm-face heard${sr(e)<bi?" brief":""}`},sa(e)),o("div",{class:"mm-say"},ar(e),o("h4",{},tr(e,t,a)),o("p",{class:"mm-what"},O(e.what))));return l.style.setProperty("--a",n.toFixed(3)),l}function ji(e,t,a,r){let i=[];for(let n of ja(e,pa,r,zi,Ko))i.length&&(n.length===1||i.at(-1).length===1)?i.at(-1).push(...n):i.push(n);return i.map(n=>{let s=(r-Ko*(n.length-1))/n.reduce((l,m)=>l+pa(m),0),c=s>Ei;return o("div",{class:`mm-row${c?` lies of-${n.length}`:""}`},n.map(l=>Ii(l,t,a,c)))})}function Ni(e,t,a,r,i){let n=[],s=[],c=D.moments.filter(l=>l.day.startsWith(e)&&(!a.kind||l.kind===a.kind)).length;for(let l of t)l.size==="turn"?s.push(l):Array.isArray(s.at(-1))?s.at(-1).push(l):s.push([l]);for(let l of s)n.push(Array.isArray(l)?ji(l,a,r,i):Ci(l,a,r,i));return o("section",{class:"mm-year","data-of":e,"aria-labelledby":`year-${e}`},o("header",{},o("h3",{id:`year-${e}`,tabIndex:-1},e),o("div",{},o("b",{},t.length<c?p("moments.of",{k:t.length,n:C(t.length,"moment"),all:c,alls:C(c,"moment")}):C(t.length,"moment")),ke(`moments.year.${e}`)&&!a.kind&&o("p",{},p(`moments.year.${e}`)))),o("div",{class:"mm-days"},n))}function lr({sort:e,day:t,commit:a,place:r,id:i,told:n,name:s,title:c,line:l,by:m},{live:d}){let h=e==="sign"?d.list[i]?.picture||"stickers.md":s,x=d.list[i]?.symbol||"";return o("article",{class:"mm-new","data-kind":"github"},o("p",{class:"mm-meta"},o("time",{datetime:t},me(t)),o("span",{class:"mm-kind"},ve("github"),p("moments.risen")),m.length>0&&o("span",{class:"mm-by","data-raw":""},m.map(g=>A(Ae(g))).join(", "))),o("h4",{},e==="sign"?p(n?"moments.risen.told":"moments.risen.sign",{place:r}):p(`moments.risen.${e}`,{title:c})),e!=="page"&&o("p",{},e==="sign"?p(n?"moments.risen.told.text":"moments.risen.sign.text",{n:i,symbol:x,place:r}):p("moments.risen.solved.text")),l&&o("blockquote",{class:"original","data-raw":""},l),o("p",{class:"mm-links"},o("span",{class:"mm-out"},he(La(a,h),p("news.about.open"))),e==="sign"&&[" ",we(`#view=stickers&at=${Ta(r)}`,p("moments.place",{place:r}))]))}function Ri(e,t,a){let r=o("span",{class:"mm-bars","aria-hidden":"true"}),i=Array.from({length:12},(n,s)=>{let c=t[`${e}-${String(s+1).padStart(2,"0")}`]||0,l=c?Math.max(.6,c/a*20):0;return l?`M${s+.12} 20v-${l.toFixed(2)}h.76V20z`:""});return r.innerHTML=`<svg viewBox="0 0 12 20" preserveAspectRatio="none"><path d="${i.join("")}"/><path class="now"/></svg>`,r.bars=i,r}function Di(e,t,a){let r=e.map(({day:l})=>l.slice(0,4)).sort(),i=Number(r[0]),n=new Date().getFullYear(),s=Math.max(1,...Object.values(t)),c=Object.keys(t).length>0;return o("nav",{class:`mm-years${c?" curve":""}`,"aria-label":p("moments.years")},Array.from({length:n-i+1},(l,m)=>{let d=String(i+m),h=r.filter(g=>g===d).length,x=Object.entries(t).reduce((g,[y,u])=>g+(y.startsWith(d)?u:0),0);return o("button",{type:"button","data-year":d,disabled:!h,title:`${d}: ${A(C(h,"moment"))}${x?`, ${A(C(x,"message"))}`:""}`,onclick:()=>a(d)},c&&Ri(d,t,s),o("span",{class:"mm-year-name"},o("b",{},d),h>0&&o("span",{class:"num"},String(h))))}))}var I=()=>document.getElementById("page");function ut(e,t=!1){let a=I(),r=a.querySelector(".mm-band")?.offsetHeight||0,i=e.getBoundingClientRect(),n=t?Math.max(16,(a.clientHeight-r-i.height)/3):16;a.scrollTo({top:a.scrollTop+i.top-a.getBoundingClientRect().top-r-n,behavior:"instant"})}function pr(e){let t=e.querySelector(".mm-years"),a=[...e.querySelectorAll(".mm[data-day]")];if(!t||!a.length)return;let r="",i=0,n=()=>{if(i=0,!t.isConnected)return I().removeEventListener("scroll",s);let c=I().getBoundingClientRect().top+t.offsetHeight+60,l=0,m=a.length-1;for(;l<m;){let k=l+m>>1;a[k].getBoundingClientRect().bottom>c?m=k:l=k+1}let{day:d}=a[l].dataset,h=d.slice(0,7),x=d.slice(0,4);if(h===r)return;let g=r.slice(0,4)!==x;r=h,t.querySelector(".now[d]")?.removeAttribute("d");for(let k of t.children)k.dataset.year===x?k.setAttribute("aria-current","true"):k.removeAttribute("aria-current");let y=t.querySelector("[aria-current]"),u=y.querySelector(".mm-bars");u?.querySelector(".now").setAttribute("d",u.bars[Number(d.slice(5,7))-1]||`M${Number(d.slice(5,7))-.88} 20v-.6h.76V20z`),g&&t.scrollTo({left:y.offsetLeft+y.offsetWidth/2-t.clientWidth/2,behavior:X()?"instant":"smooth"})},s=()=>i||=requestAnimationFrame(n);I().addEventListener("scroll",s,{passive:!0}),n()}var xe=(e,t,a)=>t.move(H({...e,year:"",chosen:"",...a}));function Wi(e,t){let{moments:a}=D,r=Object.keys(Ce).filter(d=>a.some(h=>h.kind===d)),i=a.filter(({size:d})=>d==="turn").length,n=(d,h)=>o("button",{type:"button","data-keep":`kind-${d||"all"}`,"data-kind":d||null,"aria-pressed":String(e.kind===d),onclick:()=>xe(e,t,{kind:e.kind===d?"":d,turns:e.kind===d||!d})},d&&ve(d),p(d?`moments.kind.${d}`:"moments.kinds.all"),o("span",{class:"num"},String(h))),s=o("div",{class:"mm-tools",id:"mm-tools",hidden:!J},o("div",{class:"groups",role:"group","aria-label":p("moments.kinds")},n("",a.length),r.map(d=>n(d,a.filter(h=>h.kind===d).length))),o("button",{type:"button","data-keep":"order",onclick:()=>xe(e,t,{first:!e.first})},p(e.first?"moments.latest":"moments.first"))),c=o("button",{type:"button",class:"quiet","data-keep":"filter","aria-expanded":String(J),"aria-controls":"mm-tools",onclick:()=>{J=!J,s.hidden=!J,c.setAttribute("aria-expanded",String(J))}},p("filter")),l=(d,h)=>o("button",{type:"button",class:"chip","aria-label":p("talk.off",{name:A(d)}),onclick:()=>xe(e,t,h)},d," ×");return{keys:o("div",{class:"mm-keys"},e.kind&&l(p(`moments.kind.${e.kind}`),{kind:"",turns:!0}),e.first&&l(p("moments.first"),{first:!1}),!e.kind&&o("button",{type:"button",class:"quiet","data-keep":"size-turns",onclick:()=>xe(e,t,{turns:!e.turns})},e.turns?p("moments.all",{n:a.length}):p("moments.size.turns")),c),box:s}}function Pi(e,t){let{moments:a,months:r}=D,i=a.filter(y=>y.id===e.chosen||(!e.turns||y.size==="turn")&&(!e.kind||y.kind===e.kind)),n=e.first?i:[...i].reverse(),s=e.kind?[]:t.risen,c=[...new Set(n.map(({day:y})=>y.slice(0,4)))],l=Ra(e.chosen),m=l<=Si,d=m?l-28:l-2*Math.max(20,Math.min(32,innerWidth*.0165))-38,h=(y,u,k)=>o("a",{class:"quiet",href:be(y),"data-keep":`view-${u}`,onclick:w=>ne(w)&&(w.preventDefault(),t.move(y))},p(`moments.view.${u}`),k);ia=0,na=n.filter(({picture:y})=>y).map(y=>ir(y,t));let x=s.length>0&&o("section",{class:"mm-risen","aria-label":p("moments.risen")},s.slice(0,aa).map(y=>lr(y,t)),s.length>aa&&o("p",{},we(be(Ie),p("moments.risen.more",{n:s.length-aa})))),g=o("div",{class:`mm-history${e.chosen?" chosen":""}`},t.tools.box,o("div",{class:"mm-band"},Di(a.filter(y=>!e.kind||y.kind===e.kind),r,async y=>{if(!n.some(({day:u})=>u.startsWith(y)))return qe=y,xe(e,t,{turns:!1});e.chosen&&await t.leave(),ut(I().querySelector(`[data-of="${y}"]`)),I().querySelector(`#year-${y}`).focus({preventScroll:!0})})),!e.first&&x,c.map(y=>Ni(y,n.filter(({day:u})=>u.startsWith(y)),e,t,d)),e.first&&x,o("p",{class:"mm-end"},e.turns?o("button",{type:"button",class:"solid","data-keep":"all",onclick:()=>xe(e,t,{turns:!1})},o("span",{},p("moments.all.long",{n:C(a.length,"moment")}))):o("a",{class:"solid",href:"#view=story"},p("moments.end")),h(yt,"versions"),h(Ie,"changes",ze()>0&&o("span",{class:"ct"},p("up.fresh",{n:ze()}))),e.turns&&o("a",{class:"quiet",href:"#view=story"},p("moments.end"))));if(e.chosen){let y=new Set([e.chosen,...D.at.get(e.chosen).led_to,...a.filter(({led_to:u})=>u.includes(e.chosen)).map(({id:u})=>u)]);for(let u of g.querySelectorAll(".mm"))u.classList.toggle("lit",y.has(u.id.slice(7)))}return g}var Uo=e=>Vo.map((t,a)=>e.filter(({size:r})=>Vo.indexOf(r)<=a)).find(t=>t.length>=vi)||e,Bi=/(?<=[.!?»”"])\s+(?=[\p{Lu}\d«“])/u,U=({day:e})=>e.slice(0,4),da=e=>ye()==="place"&&!!(e.year&&(!e.turns||e.chosen)),Go;function Hi(e,t,a){let{moments:r,months:i}=D,n=Zt(),s=D.at.get(e.chosen),c=[...new Set(r.map(U))].sort(),l=!e.year&&(!!e.kind||!e.turns),m=s&&!e.year?U(s):e.year||c.at(e.first?0:-1),d=n&&!l&&!s&&!e.year,h=(f,E=!0)=>{let z=H({...e,chosen:"",...f});return t.turn(z,E),V("news",{at:z})},x=f=>e.first?f:[...f].reverse(),g=r.filter(f=>l?(!(e.turns||n&&ht&&!e.kind)||f.size==="turn")&&(!e.kind||f.kind===e.kind):U(f)===m),y=l||n||!e.turns?g:Uo(g),u=Object.entries(i).reduce((f,[E,z])=>f+(E.startsWith(m)?z:0),0),k=n&&!l&&!d,b=s||k&&g.find(f=>f.id===Go)||k&&x(g)[0]||null;Go=k&&s?.id;let v=f=>re(t.album,t.album.findIndex(E=>E.id===f),o);t.choose=async f=>{let E=D.at.get(f),z=document.activeElement?.matches(":focus-visible");await(E?h({chosen:f,year:e.year&&U(E)},!s):h({year:l||n&&!s?"":m,turns:s&&!l?!1:e.turns})),I().querySelector(E?"#side-title":n&&!l&&!s?`[data-keep="year-${m}"]`:`[data-keep="open-${e.chosen}"]`)?.focus({preventScroll:!0,focusVisible:z})},t.album=x(l||b?r:y).filter(({picture:f})=>f).map(f=>ir(f,t));let S=f=>({id:f.id,kind:f.kind,datetime:f.day,when:ft(f.day,n&&b?"short":"long"),title:O(f.title),large:f.size==="turn",now:f===b,what:!l&&!n&&e.turns&&vt(Z(f.what).split(Bi)[0]),href:be(H({...e,chosen:f.id})),act:E=>ne(E)&&(E.preventDefault(),t.choose(f.id))}),_=Object.keys(Ce).map(f=>[f,r.filter(E=>E.kind===f).length]).filter(([,f])=>f),q=f=>()=>h({kind:f,turns:!1,year:""}),G=e.kind?p(`moments.kind.${e.kind}`):p("moments.every"),hr={shown:J,words:p("filter"),act:()=>(J=!J,V("news",{})),keys:[{name:"all",words:p("moments.kinds.all"),sum:r.length,on:l&&!e.kind,act:q("")},..._.map(([f,E])=>({name:f,words:p(`moments.kind.${f}`),sign:ve(f),sum:E,on:e.kind===f,act:q(f)}))],order:{name:"order",words:p(e.first?"moments.latest":"moments.first"),act:()=>h({first:!e.first,year:l?"":m},!1)}},fr=(f,E,z,F)=>o("a",{href:f,onclick:F&&(Y=>ne(Y)&&(Y.preventDefault(),F()))},E,z),ya=(f,E,z)=>fr(be(f),p(`moments.view.${E}`),z,()=>t.move(f)),Ne=(f,E,z)=>te("board-key",()=>h(E,z),f),xt=()=>Ne(p("moments.all",{n:r.length}),{kind:"",turns:!1,year:""}),bt=b?.story&&Ot[_t(b.day)],ur=n?l&&!e.kind?te("board-key",()=>(ht=!ht,V("news",{})),ht?p("moments.all",{n:r.length}):p("moments.size.turns")):xt():b?b.finds.length?te("board-key",`#view=flow&find=${b.finds[0][0]}`,p("moments.finds")):te("board-key",`#view=story${bt?`&at=${bt}`:""}`,p(bt?"moments.story.part":"moments.end")):l?e.kind?xt():Ne(p("moments.size.turns"),{turns:!0,year:ta()}):y.length<g.length?Ne(p("moments.all",{n:g.length}),{turns:!1,year:m},!1):!e.turns&&Uo(g).length<g.length?Ne(p("moments.size.turns"),{turns:!0,year:m},!1):xt(),ga=b?r.indexOf(b):-1,N=f=>b&&r[ga+f],xa=(f,E)=>N(f)&&o("button",{type:"button","data-keep":`event-${E}`,title:K(N(f)),onclick:()=>t.choose(N(f).id)},f<0&&o("i",{"aria-hidden":"true"},"‹ "),p(`moments.${E}`),f>0&&o("i",{"aria-hidden":"true"}," ›")),wt=[ya(yt,"versions"),ya(Ie,"changes",ze()>0&&o("span",{class:"ct"},p("up.fresh",{n:ze()})))],ba=(f,E)=>Object.assign(te(`event-${E}`,()=>t.choose(N(f).id),f<0&&o("i",{"aria-hidden":"true"},"‹ "),p(`moments.${E}`),f>0&&o("i",{"aria-hidden":"true"}," ›")),{disabled:!N(f),title:N(f)?K(N(f)):""}),yr=!s&&!e.kind&&t.risen.length>0&&(l||m===c.at(-1))&&o("details",{class:"yr-new"},o("summary",{},p("moments.risen"),`: ${t.risen.length}`),t.risen.map(f=>lr(f,t))),wa=k&&s?[()=>t.choose(""),p("moments.every.year",{year:m})]:b?[()=>t.choose(""),l?G:p(n?"year.any":"moments.every.year",{year:m})]:l?[()=>h({kind:"",turns:!0,year:n?"":ta()}),p(n?"year.any":"moments.by_year")]:["#view=more",p("view.more")];if(!l&&(bo(m)||da(e)))return gr();function gr(){let f=z=>z&&{...S(z),image:Q(z).src,caption:A(O(Me[z.id]?.[3]||z.title)),title:K(z),short:ft(z.day),when:ft(z.day)},E=b&&Q(b);return $o({zoom:v,name:p("view.news"),year:m,rows:g.map(f),say:ke(`moments.year.${m}`)&&A(p(`moments.year.${m}`)),listed:!e.turns,list:()=>h({turns:!1,year:m}),home:()=>h({turns:!0,kind:"",year:""}),shut:()=>b?t.choose(""):h({turns:!0,year:m}),doors:[o("button",{type:"button","data-keep":"all",onclick:()=>h({kind:"",turns:!1,year:""})},p("moments.every")),...wt],years:c.map(z=>({year:z,list:()=>h({year:z,turns:!1,kind:""}),count:C(r.filter(F=>U(F)===z).length,"moment"),act:()=>h({kind:"",turns:e.turns||!!b,year:z})})).map(z=>({...z,title:`${z.year}: ${A(z.count)}`})),open:b&&{id:b.id,title:K(b),when:oe(b.day),long:ft(b.day),day:b.day,what:O(b.what),changed:O(b.changed),picture:E?.src,dots:E&&gt(E),enlarge:p("moments.enlarge",{name:K(b)}),look:()=>re(t.album,t.album.findIndex(({id:z})=>z===b.id),o),ways:[b.finds.length>0&&[`${A(p("moments.finds"))}: `,...b.finds.flatMap((z,F)=>[F?", ":"",fa(z,t)])],b.proof.length>0&&[`${A(p("moments.proof"))}: `,...b.proof.flatMap(({link:z,message:F,text:Y},xr)=>[xr?", ":"",F?we(`#view=messages&at=${F}`,O(Y)):he(z,O(Y))])]].filter(Boolean)},next:f(N(1)),before:f(N(-1)),step:z=>N(z)&&t.choose(N(z).id)},a)}return Bo({frame:k&&{initial:b.id,locked:s?.id,zoom:v,select(f,E){ga=r.indexOf(D.at.get(f)),E.forEach((z,F)=>{let Y=N(F?1:-1);z.disabled=!Y,z.title=Y?K(Y):""})},rows:x(g).map(f=>({id:f.id,title:A(O(Me[f.id]?.[3]||f.title)),date:oe(f.day),image:Q(f).src}))},view:H({...e,year:l||d?"":m,chosen:b?.id}),list:H({...e,year:l||d?"":m,chosen:""}),about:p("moments.shelf"),doors:wt,steps:[ba(-1,"earlier"),ba(1,"later")],lit:d?"":b?U(b):l&&y.length?U(x(y)[0]):m,long:l,page:p("view.news"),name:l?G:m,years:c.map(f=>({name:f,count:A(C(r.filter(E=>U(E)===f).length,"moment"))})).map(({name:f,count:E})=>({year:f,count:E,title:`${f}: ${E}`,say:ke(`moments.year.${f}`)&&p(`moments.year.${f}`),act:()=>h({kind:"",turns:!0,year:f},d||n&&l)})),notes:[C(l?y.length:g.length,"moment"),!l&&u>0&&C(u,"message")].filter(Boolean).join(", "),say:!l&&ke(`moments.year.${m}`)&&p(`moments.year.${m}`),filter:hr,risen:yr,groups:l?[...new Set(x(y).map(U))].map(f=>({year:f,name:f,rows:y.filter(E=>U(E)===f)})).map(f=>({...f,rows:x(f.rows).map(S)})):[{year:m,rows:x(y).map(S)}],prints:n||l||b||!e.turns?[]:x(y).filter(f=>f.picture).slice(0,4).map(f=>({...S(f),picture:je(f,"300px",!0)})),end:o("p",{},o("a",{href:"#view=story"},p("moments.end"))),open:k&&!s?o("button",{type:"button",class:"yr-preview"}):b&&dr(b,e,t),step:f=>N(f)&&t.choose(N(f).id),close:(b||n&&l)&&wa[0],button:ur,tools:b?[xa(-1,"earlier"),xa(1,"later")]:wt,back:wa},a)}Fa(()=>I().querySelector(".page-news")&&I().checkVisibility()&&I().dataset.page==="news"&&(pt()||I().querySelector("[data-room=news]"))&&V("news",{}));function dr(e,t,a){let{moments:r,at:i}=D,n=r.indexOf(e),s=u=>r[n+u]&&(()=>a.choose(r[n+u].id)),c=ua(e,a),l=e.story&&Ot[_t(e.day)],m=e.led_to.map(u=>i.get(u)).filter(Boolean).sort((u,k)=>u.day.localeCompare(k.day)),d=e.finds.map(([u])=>a.finds?.at.get(u)).filter(Boolean),h=[...e.by,ki[e.where]].filter(Boolean),x=e.picture&&Q(e),g=K(e),y=x&&o("figure",{class:"side-shot"},o("button",{type:"button","aria-label":p("moments.enlarge",{name:g}),style:`width: ${Math.round(Math.min(x.w*(gt(x)?1.5:1.4),420*x.w/x.h))+12}px`,onclick:()=>a.album?re(a.album,a.album.findIndex(({id:u})=>u===e.id),o):re([{src:x.src,w:x.w,h:x.h,name:g,about:[ha(e),Z(e.picture.from)].filter(Boolean).join(". ")}],0,o)},je(e,"560px",!0)),o("figcaption",{class:"note"},O(e.picture.from)));return Be({back:[p("view.news"),()=>a.choose("")],title:g,prev:[p("moments.earlier"),r[n-1]&&K(r[n-1]),s(-1)],next:[p("moments.later"),r[n+1]&&K(r[n+1]),s(1)],close:()=>a.choose(""),label:p("moments.close")},o("div",{class:"side-top"},o("h2",{id:"side-title",tabIndex:-1},O(e.title)),He(e.id),o("p",{},o("b",{"data-kind":e.kind},ve(e.kind),p(`moments.kind.${e.kind}`)),o("time",{datetime:e.day},oe(e.day)))),y,o("p",{class:"side-lead"},O(e.what)),la(e)&&o("p",{},rr(e,"solid")),o("h3",{},p("moments.changed")),o("p",{},O(e.changed)),e.steps?.length>0&&[o("h3",{},p("moments.steps")),o("ol",{class:"mm-steps"},e.steps.map(u=>o("li",{},O(u))))],e.message&&[o("h3",{},p("moments.chat")),Qo(e.message,e.picture?.key)],e.page&&[o("h3",{},p("moments.post")),er(e.page)],l&&o("p",{},we(`#view=story&at=${l}`,p(e.kind==="solved"?"moments.story":"moments.story.part"))),m.length>0&&[o("h3",{},p("moments.led")),o("ul",{class:"side-ways"},m.map(u=>o("li",{},o("a",{href:be(H({...t,kind:"",turns:!1,chosen:u.id})),onclick:k=>ne(k)&&(k.preventDefault(),a.choose(u.id))},u.picture?je(u,"84px"):o("i",{},ve(u.kind)),o("span",{},o("b",{},O(u.title)),o("span",{},oe(u.day)))))))],e.finds.length>0&&[o("h3",{},p("moments.finds")),d.length?o("div",{class:"rows"},d.map(u=>Ee(u,{pick:a.pick}))):o("p",{class:"side-out"},e.finds.map(u=>fa(u,a)))],o("h3",{},p("moments.proof")),o("div",{class:"side-out"},e.proof.map(({link:u,message:k,text:w})=>k?we(`#view=messages&at=${k}`,O(w)):o("span",{class:"out"},he(u,O(w))))),h.length>0&&o("p",{class:"side-who"},o("b",{},p("moments.by"))," ",o("span",{"data-raw":""},h.map(u=>A(Ae(u))).join(", "))))}var mr=[["solved",({kind:e})=>e==="solved"],["found",({kind:e,state:t})=>e==="new"&&t==="found"],["heard",({kind:e,state:t})=>e==="new"&&t==="reported"],["page",({kind:e})=>e==="page"],["symbol",({kind:e})=>e==="symbol"||e==="piece"],["lost",({kind:e,state:t})=>e==="new"&&t==="lost"],["owner",({kind:e,state:t})=>e==="new"&&t==="unknown"],["photo",({kind:e})=>e==="picture"],["changed",({kind:e})=>["text","rewritten","opened"].includes(e),({name:e})=>e],["dropped",({kind:e})=>e==="dropped"],["moved",({kind:e})=>["state","settled","gone"].includes(e)],["added",({kind:e})=>e==="update"],["talk",({kind:e})=>e==="talk"],["reply",({kind:e})=>e==="reply"],["file",({kind:e})=>e==="files"]],Fi=(e,t)=>t?new Set(e.map(t)).size:e.reduce((a,{count:r=1})=>a+r,0);function Vi({source:e,items:t}){if(e==="github"){let n=mr.map(([c,l,m])=>[c,Fi(t.filter(l),m)]).filter(([,c])=>c),s=n.slice(Fo).reduce((c,[,l])=>c+l,0);return`${n.slice(0,Fo).map(([c,l])=>A(C(l,`up.${c}`))).join(", ")}${s?` ${A(p("news.and",{n:s}))}`:""}`}let a=t.filter(({page:n})=>!n),r=t.length-a.length,i=new Set(a.flatMap(({finds:n})=>n)).size;return a.length===1&&!r?Z(a[0].text):[i&&A(C(i,"up.find")),!i&&a.length>0&&A(C(a.length,"up.other")),r&&A(C(r,"up.page_of_map"))].filter(Boolean).join(", ")}function Ki({page:e,finds:t,text:a},{finds:r,pick:i,go:n}){if(e)return o("li",{class:"up-item upkeep"},o("button",{type:"button",class:"plain",onclick:()=>n(e)},qt[e]?p(qt[e].title):e),o("span",{class:"note"},O(a)));let s=t.map(m=>r?.at.get(m)).filter(Boolean),c=()=>o("div",{class:"rows"},s.map(m=>Ee(m,{pick:i})));if(s.length<2)return o("li",{class:"up-item"},o("p",{},O(a)),s.length>0&&c());let l=o("details",{},o("summary",{},p("up.show",{n:C(s.length,"find")})));return l.addEventListener("toggle",()=>l.children.length<2&&l.append(c())),o("li",{class:"up-item"},o("p",{},O(a)),l)}function Ui({source:e,items:t},a){let r=s=>e==="github"?Oa(s,s.commit,a.sticker):Ki(s,a),i=o(e==="github"?"div":"ul",{class:e==="github"?"":"up-items"},t.slice(0,ct).map(r)),n=t.length>ct&&o("button",{type:"button",class:"more",onclick:()=>{let s=i.children.length;i.append(...t.slice(ct).map(r)),n.remove(),i.children[s].querySelector("button, a, summary")?.focus()}},p("more",{n:t.length-ct}));return[i,n].filter(Boolean)}var Yo=e=>mr.findIndex(([,t])=>t(e)),Gi={stickers:({source:e},t)=>e==="github"&&zt(t),texts:({source:e},t)=>e==="github"&&!zt(t),map:({source:e})=>e==="map"};function cr(e,t){let{live:a}=t,r=Ma(),i=w=>t.move(H({...e,sort:w})),n=r.map(w=>e.sort?{...w,items:w.items.filter(b=>Gi[e.sort](w,b))}:w).filter(({items:w})=>w.length).map(w=>w.source==="github"?{...w,items:[...w.items].sort((b,v)=>Yo(b)-Yo(v))}:w),s=n.findLastIndex(Pe),c=n.slice(0,de),l=r.find(({source:w})=>w==="github")?.day,m=w=>{let b=`up-${w.source}-${w.day}`,v=o("div",{class:"up-body",id:`${b}-more`,hidden:!0}),S=q=>{q&&!v.firstChild&&v.append(...Ui(w,t)),v.hidden=!q,_.setAttribute("aria-expanded",String(q)),q?ra.add(b):ra.delete(b)},_=o("button",{type:"button",class:"up-row","data-keep":b,"aria-expanded":"false","aria-controls":v.id,onclick:()=>S(v.hidden)},o("span",{class:"what"},o("b",{},p(`up.${w.source}`))," ",Vi(w)),(w.by.length>0||Pe(w))&&o("span",{class:"when"},Pe(w)&&o("b",{class:"fresh-mark"},p("news.mark")),w.by.length>0&&o("span",{"data-raw":""},w.by.map(q=>A(Ae(q))).join(", "))));return ra.has(b)&&S(!0),o("article",{class:"up"},_,v)},d=o("button",{type:"button",class:"more",onclick:()=>{let w=de;de+=Te,t.again().then(()=>I().querySelectorAll(".up-row")[w]?.focus())}},p("more",{n:Math.min(Te,n.length-de)})),h=o("details",{class:"fold",open:!!t.desk},o("summary",{},p("journal.title"))),x=o("p",{class:"note"});h.addEventListener("toggle",async()=>{if(h.children.length>1||!t.finds)return;let{journal:w}=await (import("./chunk-b9847225.js").catch(()=>{}),import("./chunk-4b059fb1.js").catch(()=>{}),import("./chunk-d833899a.js").catch(()=>{}),import("./evidence-bbf95f7b.js"));h.append(o("div",{class:"news-journal"},w(t)))}),Va().then(({waiting:w=0})=>w&&x.append(...o("span",{},p("news.review",{n:w})).childNodes));let g=o("div",{});setTimeout(()=>Ka(g));let y=c.reduce((w,b,v)=>(b.day!==c[v-1]?.day&&w.push([b.day,[]]),w.at(-1)[1].push(m(b),v===s&&n.length>s+1&&o("p",{class:"up-seen"},o("span",{},p("up.seen")))),w),[]),u=o("div",{class:"mm-by-day"},o("div",{class:"groups",role:"group","aria-label":p("up.sorts")},["",...ma].map(w=>o("button",{type:"button","data-keep":`sort-${w||"all"}`,"aria-pressed":String(e.sort===w),onclick:()=>(de=Te,i(w))},p(`up.sort.${w||"all"}`)))),g,c.length?y.map(([w,b])=>o("section",{class:"mm-day"},o("h3",{},me(w)),o("div",{},b))):o("p",{class:"note"},p("up.none")),n.length>de&&d),k=o("aside",{class:"mm-beside"},a?o("p",{},p("up.about",{day:me(l)})," ",he(a.source,p("news.about.open"))):o("p",{role:"status"},p("up.off")," ",o("button",{type:"button",class:"plain",onclick:()=>t.again()},p("error.again"))),x,h,Ea&&o("p",{},o("a",{href:"feed.xml",target:"_blank"},p("moments.feed"))));return t.desk?{list:u,beside:k}:o("div",{class:"mm-stream"},u,k)}function Yi(e,t){let{list:a,beside:r}=cr(e,{...t,desk:!0}),i=["",...ma],n=s=>{let c=i.at((i.indexOf(e.sort)+s)%i.length);return[A(p(`up.sort.${c||"all"}`)),()=>(de=Te,t.move(H({...e,sort:c})))]};return Fe("changes",{spot:e.sort||"all",big:a,side:[o("header",{class:"page-head"},o("h2",{id:"page-title",tabIndex:-1},p("moments.view.changes")),o("p",{class:"said"},p("moments.about.changes"))),r],back:[A(p("view.news")),"#view=news"],prev:n(-1),next:n(1),large:[A(p("moments.view.versions")),"#view=news&at=versions"],steps:[A(p("view.story")),"#view=story"]})}async function Fs({at:e,turn:t,go:a,returned:r,...i}){let[{moments:n,at:s},c]=await Promise.all([Oi(),oa?Promise.resolve(oa):lo().then(S=>oa=S).catch(()=>[]),Promise.race([Aa(),Mi(yi)])]),l=_a(),m=no(l,n).sort((S,_)=>_.day.localeCompare(S.day)||Ho.indexOf(S.sort)-Ho.indexOf(_.sort)),d=_i(e,s),h=H(d),x=ae!==null&&ae!==h,g=ae===null||!I().querySelector(".page-news"),y=d.version&&c.find(({id:S})=>S===d.version),u=d.changes?"changes":d.versions?"versions":"moments",k={...i,live:l,go:a,risen:m,rows:c,whenOf:oe,findLink:fa,again:()=>V("news",{})};if(k.move=S=>(Le.set(ae,I().scrollTop),t(S),V("news",{at:S})),k.leave=()=>{let S=H(d.versions?{...d,version:""}:{...d,chosen:""});return t(S),Wa(()=>V("news",{at:S}))},k.choose=async S=>{let _=H(d.versions?{...d,version:S}:{...d,chosen:S}),q=d.chosen||d.version;t(_),await Pa({find:()=>document.getElementById(d.versions?`version-${S||q}`:`moment-${S||q}`),change:()=>V("news",{at:_}),bring:G=>ut(G,!0)})},k.tools=u==="moments"&&!ge&&Wi(d,k),u==="moments"&&!ge&&(pt()||da(d))){let S=Hi(d,{...k,turn:t},I());return ae=h,_e="",e&&!h&&i.unknown?.(),At(S,()=>da(d)||pt()||V("news",{})),S}if(d.versions&&Tt("versions")){let S=await uo(c,y,k);return ae=h,_e="",(e&&!h||d.version&&!y)&&i.unknown?.(),S}if(d.changes&&Tt("changes")){let S=Yi(d,k);return ae=h,_e="",St(),r?.(),S}d.year&&d.turns&&!n.some(({day:S,size:_})=>_==="turn"&&S.startsWith(d.year))&&(d.turns=!1),d.year&&!d.chosen&&(g||x)&&(qe=d.year);let w=d.changes?cr(d,k):d.versions?await fo(c,y,k):ge?o("div",{class:"trouble",role:"status"},o("p",{},p("moments.off")),o("button",{type:"button",onclick:()=>k.again()},p("error.again"))):Pi(d,k),b=d.changes||ge?null:y?Dt(y,c,k):d.chosen&&dr(s.get(d.chosen),d,k);ae=h,(e&&!h||d.version&&!y)&&i.unknown?.();let v=_e;return _e=d.version||d.chosen,d.changes&&(St(),r?.()),setTimeout(()=>Da()?!d.changes&&!d.versions&&pr(w):Xi(w,d,{place:h,moved:x,first:g,before:v})),At(w,()=>!d.changes&&!d.versions&&V("news",{})),Na(o("div",{class:`wall of-${u}`},o("div",{class:"front"},o("header",{class:"page-head"},o("h2",{id:"page-title",tabIndex:-1},p(u==="moments"?"view.news":`moments.view.${u}`)),o("p",{},p(`moments.about.${u}`))),k.tools?.keys),w),b)}function Xi(e,t,{place:a,moved:r,first:i,before:n}){if(!e.isConnected)return;!t.changes&&!t.versions&&pr(e);let s=qe&&e.querySelector(`[data-of="${qe}"]`);if(qe="",s)return ut(s);let c=document.getElementById(t.version?`version-${t.version}`:`moment-${t.chosen}`)||!i&&n&&document.getElementById(t.versions?`version-${n}`:`moment-${n}`);(i||r)&&Le.has(a)?(I().scrollTop=Le.get(a),Le.delete(a)):c&&(i||r)?ut(c,!0):r&&(I().scrollTop=0),e.addEventListener("click",l=>l.target.closest('a[href^="#"]')&&Le.set(a,I().scrollTop),!0)}export{Fs as news};
