import{C as Ga,a as Ua,b as Pe}from"./chunk-2347a138.js";import{a as Et,b as He}from"./chunk-16672102.js";import{_44_b as J,_44_c as zt}from"./shared-dbed9fa2.js";import{_45_b as K}from"./shared-dbed9fa2.js";import{_47_a as ja,_47_d as Ra}from"./shared-dbed9fa2.js";import{b as Da,c as Ba,f as Wa,g as Ha,j as Pa,k as Ka}from"./chunk-a71213f6.js";import"./app-dbed9fa2.js";import{_27_b as St,_27_d as _t}from"./app-dbed9fa2.js";import{_19_a as Va}from"./app-dbed9fa2.js";import"./app-dbed9fa2.js";import{_29_a as Fa}from"./app-dbed9fa2.js";import{_30_d as Ot}from"./app-dbed9fa2.js";import"./app-dbed9fa2.js";import{_14_a as ue,_14_b as Na}from"./app-dbed9fa2.js";import{_34_c as Ia}from"./app-dbed9fa2.js";import{_35_d as ze,_35_f as Ca,_35_g as $t}from"./app-dbed9fa2.js";import"./app-dbed9fa2.js";import{_6_J as fe,_6_K as Ea,_6_X as _e,_6_g as wa,_6_ga as ee,_6_h as va,_6_ha as vt,_6_i as De,_6_j as Se,_6_k as bt,_6_l as ka,_6_la as Oa,_6_m as $a,_6_ma as Be,_6_n as Sa,_6_na as Aa,_6_o as wt,_6_oa as Ma,_6_p as he,_6_pa as te,_6_qa as Ta,_6_r as _a,_6_ra as La,_6_sa as qa,_6_ta as kt,_6_w as za}from"./app-dbed9fa2.js";import"./app-dbed9fa2.js";import"./app-dbed9fa2.js";import{_10_A as E,_10_E as We,_10_z as X}from"./app-dbed9fa2.js";import{_11_l as Y,_11_q as ce,_11_v as a,_11_w as xa}from"./app-dbed9fa2.js";import{_12_B as xt,_12_E as $e,_12_I as Re,_12_g as je,_12_m as ba,_12_u as ke,_12_w as gt}from"./app-dbed9fa2.js";import{_8_E as q,_8_G as me,_8_I as ga,_8_h as ua,_8_k as Ne,_8_o as ya,_8_q as O,_8_s as yt,_8_u as ve,_8_w as l}from"./app-dbed9fa2.js";import{_13_g as G}from"./app-dbed9fa2.js";var Ya=`@layer parts{/* The page Chronicle. moments.js puts these rules on when the page is opened. */\r
:where(.page-news) .wall { container: news-wall / inline-size; padding: var(--above) var(--pad) 56px; min-width: 0; }\r
.wall > .front { margin-bottom: var(--s4); }\r
.mm-history, .mm-days { display: grid; grid-template-columns: minmax(0, 1fr); }\r
.page-news h4 { margin: 0; }\r
\r
/* kinds, size, order and years */\r
.mm-keys { display: flex; flex-wrap: wrap; gap: 8px; }\r
.mm-keys :is(.quiet, .chip) { min-height: 42px; } .mm-keys :is(.quiet, .chip):not([aria-pressed=true]) { color: var(--ink); }\r
.mm-tools[hidden] { display: none; }\r
.mm-tools { margin-bottom: var(--s3); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--s2) var(--s4); }\r
.mm-tools .groups { display: flex; flex-wrap: nowrap; gap: 6px; margin: 0; padding: 0; border: 0; min-width: 0; overflow-x: auto; scrollbar-width: none; }\r
.mm-tools button { flex: none; display: inline-flex; align-items: center; gap: 7px; height: 36px; min-height: 0; padding: 0 11px; border: 0; border-radius: var(--round); background: var(--page); color: var(--ink); font-size: 14px; font-weight: 600; white-space: nowrap; }\r
.mm-tools button:hover { background: var(--page3); }\r
.mm-tools button[aria-pressed=true], .mm-tools button[aria-pressed=true]:hover { background: var(--ink); color: var(--page); }\r
.mm-tools button:disabled { color: var(--faint); }\r
.mm-tools .groups button:first-child { padding-left: 11px; }\r
.mm-tools .num { color: var(--soft); font-weight: 500; }\r
.mm-tools [aria-pressed=true] .num { color: inherit; }\r
.mm-sign { display: inline-grid; flex: none; }\r
.mm-band { position: sticky; top: 0; z-index: 5; margin: var(--s3) calc(-1 * clamp(20px, 1.65vw, 32px)) 30px; padding: 0 clamp(20px, 1.65vw, 32px); background: var(--page); box-shadow: var(--shade); }\r
.mm-years { display: flex; overflow-x: auto; scrollbar-width: none; }\r
.mm-years button { flex: 1 0 4.6rem; display: grid; gap: 2px; align-content: end; min-height: 44px; padding: 6px 0 5px; border: 0; border-bottom: 4px solid transparent; border-radius: 0; background: none; color: var(--soft); }\r
.mm-years button:hover:not(:disabled) { background: var(--page2); color: var(--ink); }\r
.mm-years button:focus-visible { outline-offset: -3px; }\r
.mm-years button[aria-current] { border-bottom-color: var(--red); color: var(--ink); }\r
.mm-years button:disabled { border-bottom: 4px solid transparent; opacity: 0.55; }\r
.mm-year-name { display: flex; justify-content: center; align-items: baseline; gap: var(--s1); font-size: var(--t2); }\r
.mm-year-name b { font-weight: 650; font-variant-numeric: tabular-nums; }\r
.sheet-page .mm-year-name .num { font-size: var(--t1); }\r
.mm-bars { height: 1.5rem; display: block; }\r
.mm-bars svg { display: block; width: 100%; height: 100%; }\r
.mm-bars path { fill: var(--barless); }\r
.mm-years [aria-current] .mm-bars path { fill: var(--bar); }\r
.mm-years .mm-bars path.now { fill: var(--red); }\r
\r
/* a year: a band with its number, under it a red thread and the days */\r
.mm-year { padding-bottom: 46px; }\r
.mm-year > header { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 6px 30px; margin-bottom: 26px; }\r
.sheet-page .mm-year h3 { font: 800 clamp(5.6rem, 9.4vw, 11rem)/0.78 var(--head); letter-spacing: -0.01em; scroll-margin: 8rem; }\r
.mm-year > header b { display: block; font-weight: 650; }\r
.mm-year > header p { margin-top: 3px; max-width: 62ch; font-size: var(--t2); line-height: 1.45; text-wrap: pretty; }\r
.mm-days { position: relative; gap: 22px; padding-left: 38px; align-content: start; }\r
.mm-days::before { content: ''; position: absolute; left: 8px; top: 0; bottom: 0; width: 4px; border-radius: 2px; background: repeating-linear-gradient(transparent 0 3px, color-mix(in srgb, var(--threadlight) 70%, transparent) 3px 6px) 1px 0 / 1px auto no-repeat, var(--thread); box-shadow: 3px 5px 3px rgb(0 0 0 / 0.35); }\r
\r
/* a turning point: the board */\r
.mm { position: relative; min-width: 0; }\r
.mm-open { text-decoration: none; }\r
.mm-open::after { content: ''; position: absolute; inset: 0; z-index: 2; }\r
.mm-open:focus-visible { outline: none; }\r
.mm .term { z-index: 3; }\r
.mm:has(.mm-open:focus-visible) { outline: 3px solid var(--ink); outline-offset: 4px; }\r
.mm:hover .mm-open { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.14em; }\r
.mm-turn { isolation: isolate; display: grid; --sight: min(60%, calc(var(--most) + 74px)); grid-template-columns: var(--sight) minmax(0, 1fr); min-height: 260px; background: var(--page2); box-shadow: var(--shade); }\r
.mm-turn.turned { grid-template-columns: minmax(0, 1fr) var(--sight); }\r
.mm-turn.turned > .mm-plate { grid-area: 1 / 1; }\r
.mm-turn > .pin { left: -28px; top: 34px; z-index: 3; }\r
.mm-sight { display: grid; place-items: center; min-width: 0; padding: 28px 30px; }\r
.mm-photo, .mm-photo:hover { position: relative; z-index: 3; display: block; width: min(100%, var(--most)); min-height: 0; padding: 7px; border: 0; border-radius: 0; cursor: zoom-in; background: var(--note); box-shadow: var(--deep); transform: rotate(-0.8deg); transition: transform var(--calm); }\r
.turned .mm-photo { transform: rotate(0.7deg); }\r
.mm-turn:hover .mm-photo { transform: none; }\r
.mm-photo img { display: block; width: 100%; height: auto; aspect-ratio: var(--shape); background: #0b0e0f; }\r
.mm-photo .pin { left: 50%; top: 0; z-index: 2; width: 18px; height: 18px; }\r
.mm-plate { display: flex; flex-direction: column; min-width: 0; padding: 34px clamp(26px, 2.4vw, 46px); background: var(--page); color: var(--ink); }\r
.mm-turn h4 { margin: 12px 0 14px; font: 750 clamp(2.1rem, 3vw, 3.7rem)/0.98 var(--head); text-wrap: balance; overflow-wrap: anywhere; }\r
.mm-turn .mm-what { max-width: 58ch; font-size: clamp(16px, 1.2vw, 20px); line-height: 1.5; text-wrap: pretty; }\r
.mm-plate > .mm-heard { position: relative; max-width: 46rem; max-height: 250px; margin-top: 24px; overflow: hidden; mask-image: linear-gradient(#000 calc(100% - 34px), transparent); }\r
.mm-plate > .mm-heard .msg { border: 0; box-shadow: none; background: var(--chat); color: var(--ink); }\r
@media (min-width: 860.1px) and (min-height: 520.1px) {\r
  .mm-year > .mm-days { container: days / inline-size; }\r
  @container days (max-width: 460px) {\r
    .mm-turn, .mm-turn.turned { grid-template-columns: minmax(0, 1fr); min-height: 0; }\r
    .mm-turn > .mm-sight, .mm-turn.turned > .mm-sight { grid-area: 1 / 1; }\r
    .mm-turn > .mm-plate, .mm-turn.turned > .mm-plate { grid-area: 2 / 1; }\r
    .mm-row { flex-wrap: wrap; }\r
    .mm-row > .mm { flex: 1 0 100%; }\r
  }\r
}\r
.mm-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 2px var(--s3); font-size: var(--t1); font-variant-numeric: tabular-nums; }\r
.mm-meta time { font-weight: 650; }\r
.mm-kind { display: inline-flex; align-items: center; gap: 5px; white-space: nowrap; }\r
.mm-plate .mm-kind[data-kind=solved] { color: var(--solved); }\r
.mm-say .mm-kind[data-kind=solved] { color: #136c3d; }\r
\r
/* a step and a nice detail: cards of paper, their days run from left to right and down */\r
.mm-row { display: flex; gap: 18px; align-items: stretch; }\r
.mm-row > .mm { flex: var(--a) 1 0; display: flex; flex-direction: column; background: var(--note); color: var(--paper-ink); box-shadow: var(--shade); transition: transform 0.16s; }\r
.mm-row > .mm:hover { transform: translateY(-3px); box-shadow: var(--deep); }\r
.mm-face, button.mm-face:hover { position: relative; isolation: isolate; display: block; flex: 1 1 auto; aspect-ratio: var(--a); min-height: 0; width: 100%; padding: 0; border: 0; border-radius: 0; overflow: hidden; background: #0c1011; }\r
button.mm-face { z-index: 3; cursor: zoom-in; }\r
.mm-face > img { position: absolute; inset: 0; display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 25%; }\r
.mm-face.whole > img { inset: 12px; width: calc(100% - 24px); height: calc(100% - 24px); object-fit: contain; filter: drop-shadow(0 3px 8px rgb(0 0 0 / 0.45)); }\r
.mm-face.heard { background: var(--chat); color: var(--ink); }\r
.mm-face.brief :is(.body, .msg-body) { font-size: 1.25rem; line-height: 1.4; }\r
.mm-face.heard::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 46px; background: linear-gradient(transparent, var(--chat)); }\r
.mm-say { flex: none; display: flex; flex-direction: column; gap: 6px; padding: 10px 14px 14px; }\r
.mm-say .mm-meta { color: var(--paper-soft); font-size: 13.5px; }\r
.mm-say h4 { font: 650 1.06rem/1.25 var(--sans); overflow-wrap: anywhere; }\r
.mm-small .mm-say h4 { font-size: 1rem; }\r
.mm-say .mm-what { font-size: 0.94rem; line-height: 1.42; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; }\r
.mm-row > .lying { flex: 1 1 0; flex-direction: row; min-height: 220px; }\r
.lying .mm-face, .lying button.mm-face:hover { flex: none; width: 46%; aspect-ratio: auto; }\r
.lying .mm-say { flex: 1; justify-content: center; gap: 9px; padding: 16px 22px; }\r
.lying .mm-say h4, .mm-small.lying .mm-say h4 { font: 750 1.75rem/1.05 var(--head); }\r
.lying .mm-say .mm-what { font-size: var(--t2); -webkit-line-clamp: 6; }\r
.mm-row.of-1 .mm-face, .mm-row.of-1 button.mm-face:hover { width: 40%; min-height: 250px; }\r
.mm-row.of-1 .mm-say { padding-inline: 32px; }\r
\r
/* a message and a post on a card and in the panel */\r
.mm-heard { width: 100%; }\r
.mm-sight .mm-heard { max-width: 38rem; box-shadow: var(--deep); }\r
.mm-heard .mm-said > .msg { margin: 0; }\r
.mm-face .msg { border: 0; box-shadow: none; background: none; }\r
.mm-face .acts, .mm-sight .mm-heard .acts, .mm-heard .mm-whole { display: none; }\r
.mm-said { min-width: 0; cursor: pointer; }\r
.mm-post { cursor: auto; }\r
.mm-said > .msg { margin: 0; }\r
.mm-said .body { overflow-wrap: anywhere; }\r
.mm-original { width: 100%; }\r
.mm-shot { display: grid; width: 100%; min-height: 0; margin-top: var(--s2); padding: 0; overflow: hidden; border: 0; background: var(--page3); cursor: zoom-in; }\r
.mm-shot img { display: block; width: 100%; height: auto; max-height: 15rem; object-fit: contain; }\r
.mm-shown .note { display: block; font-size: var(--t1); }\r
.mm-said video { display: block; width: 100%; aspect-ratio: 16 / 9; }\r
.mm-out .plain::after { content: '\\2197'; margin-left: 2px; }\r
.mm-steps { display: grid; gap: var(--s2); padding-left: 1.5rem; }\r
.mm-steps li::marker { color: var(--soft); font-variant-numeric: tabular-nums; }\r
\r
/* one chosen: the rest goes dark and stays readable, what led to it and what came of it stays light */\r
.chosen .mm:not(.lit) :is(.mm-sight, .mm-face) > * { opacity: 0.3; }\r
.chosen .mm:not(.lit):hover :is(.mm-sight, .mm-face) > * { opacity: 0.8; }\r
.chosen .mm-row > .mm:not(.lit) { background: color-mix(in srgb, var(--note) 66%, var(--dimmed)); }\r
.chosen .mm:not(.lit) .mm-say :is(.mm-meta, .mm-kind) { color: inherit; }\r
.mm-history { --dimmed: #60696a; }\r
:root:not([data-theme=dark]) .mm-history { --dimmed: #b4b9b5; }\r
.mm.now { outline: 3px solid var(--thread); outline-offset: 4px; }\r
\r
/* what came from GitHub by itself */\r
.mm-risen { display: grid; gap: 18px; margin: 0 0 34px 38px; }\r
.mm-new { display: grid; gap: var(--s2); padding: 20px 26px; background: var(--page); border: 2px dashed var(--field); }\r
.mm-new h4 { font: 750 var(--t5)/1.05 var(--head); }\r
.mm-new blockquote { margin: 0; padding: var(--s2) var(--s3); background: var(--page2); }\r
.mm-links { display: flex; flex-wrap: wrap; gap: var(--s1) var(--s4); }\r
.mm-end { display: flex; flex-wrap: wrap; gap: 10px; margin-left: 38px; }\r
.mm-end > * { display: inline-flex; align-items: center; gap: 8px; min-height: 46px; }\r
\r
/* the changes day by day: the days at the left, what they come from at the right */\r
.mm-stream { display: grid; grid-template-columns: minmax(0, 1fr) clamp(260px, 24vw, 420px); gap: 0 clamp(24px, 3vw, 60px); align-items: start; padding: 24px clamp(18px, 2vw, 34px) 34px; background: var(--page); box-shadow: var(--shade); }\r
.mm-by-day { display: grid; gap: 0; }\r
.mm-stream .mm-by-day > .groups { margin-bottom: 18px; }\r
.mm-day { display: grid; grid-template-columns: 9rem minmax(0, 1fr); gap: 0 20px; border-top: 1px solid var(--rule); }\r
.mm-day > h3 { padding-top: 13px; font: 500 16px/1.3 var(--sans); color: var(--soft); }\r
.mm-day .up:last-child { border-bottom: 0; }\r
.mm-by-day > .more { margin-top: 14px; }\r
.mm-beside { position: sticky; top: 20px; display: grid; gap: 14px; line-height: 1.5; }\r
.mm-beside > p:empty { display: none; }\r
.mm-stream .groups { display: flex; flex-wrap: wrap; gap: 6px; margin: 0; padding: 0; border: 0; }\r
.mm-stream .groups button, .mm-stream .groups button:first-child { align-items: center; min-height: 36px; padding: 0 12px; border: 0; border-radius: var(--round); background: var(--page2); font-size: 14px; font-weight: 600; }\r
.mm-stream .groups button:hover { background: var(--page3); }\r
.mm-stream .groups button[aria-pressed=true] { background: var(--ink); color: var(--page); }\r
.mm-stream .up-row { padding-block: 12px; font-size: 16px; }\r
.mm-stream .up-row .what { font-weight: 400; }\r
.mm-stream .up-row::after { top: 1.15rem; }\r
.mm-stream .up-row b { font-weight: 620; }\r
.up-seen { display: flex; align-items: center; gap: var(--s3); margin: var(--s4) 0 0; font-size: var(--t1); color: var(--soft); }\r
.up-seen::before, .up-seen::after { content: ''; flex: 1; border-top: 1px solid var(--field); }\r
.up-items { list-style: none; margin: 0; padding: 0; display: grid; }\r
.up-item { padding: var(--s2) 0; border-bottom: 1px solid var(--line); display: grid; gap: var(--s1); justify-items: start; }\r
.up-item:last-child { border: 0; }\r
.up-item p { margin: 0; }\r
.up-item > :is(details, .rows) { width: 100%; }\r
.up-item summary { font-size: var(--t1); color: var(--soft); cursor: pointer; min-height: var(--h2); align-content: center; }\r
.up-item.upkeep { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px var(--s3); }\r
\r
/* the versions of the game: what every printer prints, and its releases */\r
.sheet-page .mv-title { margin: 34px 0 20px; font: 800 clamp(2.2rem, 3vw, 3.4rem)/0.95 var(--head); }\r
.mv-printers { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); grid-template-rows: repeat(4, auto); gap: 0 clamp(14px, 1.5vw, 28px); margin-bottom: 16px; }\r
.mv-printer { display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: subgrid; grid-row: span 4; align-content: start; }\r
.sheet-page .mv-printer h3 { font: 650 1.05rem/1.25 var(--sans); }\r
.mv-read { margin-top: 8px; color: var(--ink); text-decoration: none; }\r
.mv-read b { font: 800 clamp(1.6rem, 2vw, 2.5rem)/0.95 var(--head); overflow-wrap: anywhere; }\r
.mv-read:hover b { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.12em; }\r
.mv-printer > p { margin: 12px 0 18px; font-size: 1rem; line-height: 1.45; text-wrap: pretty; }\r
.mv-printers:not(.whole) .mv-sheet { height: clamp(250px, 21vw, 420px); clip-path: polygon(0 0, 100% 0, 100% calc(100% - 9px), 92% 100%, 83% calc(100% - 8px), 71% calc(100% - 1px), 58% calc(100% - 10px), 45% calc(100% - 2px), 31% calc(100% - 9px), 18% 100%, 8% calc(100% - 7px), 0 calc(100% - 1px)); }\r
.mv-printers:not(.whole) .of-photo img { height: 100%; object-fit: cover; }\r
@container news-wall (max-width: 1150px) { .mv-printers { grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: repeat(8, auto); } .mv-printers .mv-sheet { margin-bottom: 30px; } }\r
.mv-sheet { container-type: inline-size; overflow: hidden; padding: 16px 22px; color: #14191a; box-shadow: var(--shade); background: radial-gradient(circle at 50% 50%, #2a3233 0 26%, transparent 31%) 2px 0 / 11px 15px repeat-y, radial-gradient(circle at 50% 50%, #2a3233 0 26%, transparent 31%) calc(100% - 2px) 0 / 11px 15px repeat-y, #dfe2da; }\r
.mv-sheet pre { margin: 0; font: 600 calc(100cqw / var(--n) / 0.605)/1.5 var(--mono); white-space: pre; }\r
.mv-bits svg { display: block; width: 100%; }\r
.mv-bits path { fill: #14191a; }\r
.mv-bits .blank { fill: none; stroke: #8c9692; stroke-width: 1; }\r
.mv-sheet.of-photo { padding: 0; border: 6px solid var(--note); background: #0b0e0f; }\r
.mv-sheet.of-photo img { display: block; width: 100%; height: auto; }\r
/* releases year by year */\r
.mv-list { columns: 24rem; column-gap: 40px; padding: 20px clamp(18px, 2vw, 30px); background: var(--page); box-shadow: var(--shade); }\r
.mv-list section { padding-bottom: 16px; }\r
.mv-list h4 { padding: 0 0 4px; font: 750 1.6rem/1.1 var(--head); break-after: avoid; }\r
.mv-list li { break-inside: avoid; }\r
.mv-row { display: grid; grid-template-columns: 6.6rem minmax(0, 1fr); gap: 12px; margin-inline: -8px; padding: 6px 8px; border-radius: 3px; color: var(--ink); text-decoration: none; line-height: 1.35; }\r
.mv-row:hover { background: var(--page2); }\r
.mv-row time { font-size: 14.5px; line-height: 1.45; color: var(--soft); }\r
.mv-row b { font-weight: 550; font-size: 16px; }\r
.mv-row:hover b { text-decoration: underline; }\r
.mv-row.now { background: var(--page2); outline: 3px solid var(--thread); outline-offset: -1px; }\r
.mv-more small { font-size: var(--t1); } .mv-more { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 16px; padding-top: 16px; }\r
\r
@media (max-width: 1180px) and (min-width: 860.1px) and (min-height: 520.1px) {\r
  .mm-sight { padding: 24px 22px; }\r
  .mm-plate { padding: 20px 22px; }\r
}\r
@media (max-width: 860px), (max-height: 520px) {\r
  :where(.page-news) .wall { padding: var(--above) var(--pad) 36px; }\r
  .mm-tools { gap: var(--s2); }\r
  .mm-tools .groups { margin-inline: -14px; padding-inline: 14px; width: calc(100% + 28px); max-width: none; }\r
  .mm-tools button, .mm-stream .groups button { height: 44px; min-width: 44px; }\r
  .mm-keys :is(.quiet, .chip) { min-height: 44px; }\r
  .mm-tools .groups { flex-wrap: wrap; }\r
  .mm-band { margin: var(--s3) -14px 20px; padding: 0 14px; }\r
  .mm-years button { flex: 0 0 4.4rem; }\r
  .mm-bars { height: 0.9rem; }\r
  .mm-year { padding-bottom: 26px; }\r
  .mm-year > header { margin-bottom: 14px; }\r
  .sheet-page .mm-year h3 { font-size: 5rem; }\r
  .mm-days { gap: 14px; padding: 0; }\r
  .mm-days::before, .mm-turn > .pin { display: none; }\r
  .mm-turn, .mm-turn.turned { display: flex; flex-direction: column; min-height: 0; }\r
  .mm-sight { padding: 22px 18px; }\r
  .mm-plate { padding: 16px 16px 20px; }\r
  .mm-turn h4 { font-size: 2.1rem; }\r
  .mm-row, .mm-row.lies { flex-direction: column; gap: 14px; }\r
  .lying button.mm-face:hover, .mm-row.of-1 button.mm-face:hover { width: 100%; min-height: 0; aspect-ratio: max(var(--a), 1.45); }\r
  .mm-row > .mm, .mm-row > .lying { flex: none; flex-direction: column; min-height: 0; }\r
  .mm-face, .lying .mm-face, .mm-row.of-1 .mm-face { width: 100%; min-height: 0; aspect-ratio: max(var(--a), 1.45); }\r
  .mm-face.heard.heard { aspect-ratio: auto; max-height: 230px; }\r
  .mm-say, .lying .mm-say, .mm-row.of-1 .mm-say { padding: 11px 14px 14px; gap: 6px; }\r
  .lying .mm-say h4, .mm-small.lying .mm-say h4 { font: 650 1.06rem/1.25 var(--sans); }\r
  .mm-risen, .mm-end { margin-left: 0; }\r
  .mm-new { padding: 16px; }\r
  .mm-stream { display: block; margin-inline: -14px; padding: 16px 14px 24px; }\r
  .mm-day { display: block; }\r
  .mm-beside { position: static; margin-top: 24px; }\r
  .mv-printers { display: block; }\r
  .mv-printers .mv-printer { display: block; margin-bottom: 34px; }\r
  .mv-read { display: block; }\r
  .mv-list { margin-inline: -14px; padding: 16px 14px; }\r
  .mm-end > * { width: 100%; justify-content: center; }\r
  .mv-row { min-height: 44px; }\r
}\r
\r
.mm-row > .mm button.mm-face.mm-sticker { flex: none; align-self: center; min-height: 0; aspect-ratio: var(--a); background: white; }\r
.mm-face.mm-sticker > img { object-fit: contain; object-position: center; }\r
.mm-turn .mm-photo:has(> img[src*="/sticker-"][src$=".svg"]) { padding: 0; transform: none; }\r
.mm-photo:has(> img[src*="/sticker-"][src$=".svg"]) .pin { display: none; }\r
\r
:root[data-look=place] .page-news > .wall-desk:has(> .wall.of-versions) { background-color: rgb(5 10 12 / 49%); }\r
:root[data-look=place] .page-news > .wall-desk .of-versions .mv-sheet:not(.of-photo) {\r
  background-color: #38332b; color: #fff3da;\r
}\r
:root[data-look=place] .page-news > .wall-desk .of-versions .mv-bits path:not(.blank) { fill:#ffecc9 }\r
}`;var cr="2026-12-23";var At=e=>(Number(e)-1)%108+1,hr=/(?:\b(?:not|never|un|until|once|if|when|be|being|partly|partially|nearly|almost|half|who|to get|getting)|n't)\s+(?:(?:yet|been|fully|completely|it|is|was|be)\s+)*solved\b|\bsolved\s*\?|\bno(?:thing| one)\b[^.!?]{0,40}\bsolved\b/i,Xa=e=>String(e||"").split(/(?<=[.!?])\s+|\n/).find(t=>/(?<![\p{L}-])solved\b/iu.test(t)&&!hr.test(t))||"";function Za(e,t,o){let r=e.list[t]?.state,n=!!e.list[t]?.symbol;for(let i=0;i<o;i++)for(let s of e.news[i].items)if(s.id===t){if(s.kind==="new")return null;s.kind==="gone"&&(r=s.state,n=!0),s.kind==="state"&&(r=s.was),s.kind==="symbol"&&!s.was&&(n=!1)}return r&&{state:r,sign:n}}var fr=({kind:e,was:t,state:o})=>e==="new"||e==="state"&&t==="reported"&&o==="found"||e==="symbol"&&!t;function ur(e,t){let o=e.news[t],r=new Set([...Object.keys(e.list),...e.news.flatMap(({items:i})=>i.map(({id:s})=>s))].filter(i=>/^\d+$/.test(i))),n=new Map;for(let i of o.items){if(!/^\d+$/.test(i.id)||!fr(i))continue;let s=Za(e,i.id,t);if(!s?.sign||!["found","reported"].includes(s.state))continue;let m=s.state==="reported";if([...r].filter(u=>u!==i.id&&At(u)===At(i.id)).map(u=>Za(e,u,t+1)).filter(u=>u?.sign).some(({state:u})=>m||u==="found"))continue;let h=At(i.id),d=n.get(h);(!d||d.told&&!m)&&n.set(h,{sort:"sign",place:h,id:i.id,told:m})}return[...n.values()]}function yr(e){let t=new Map;for(let{kind:o,name:r,title:n,part:i}of e.items){if(!r)continue;let s=o==="solved"?n:["text","page","rewritten"].includes(o)&&(Xa(n)||Xa(i));s?t.set(r,{sort:"solved",name:r,title:n||r,line:String(s)}):o==="page"&&!t.has(r)&&t.set(r,{sort:"page",name:r,title:n||r,line:""})}return[...t.values()]}function gr(e,t){let o=e.sort==="sign"?e.id:e.name;return t.some(({day:r,github:n=[],proof:i=[],title:s=[],what:m=[]})=>{if(n.includes(o))return!0;if(Math.abs(Date.parse(e.day)-Date.parse(r))>12096e5+(r.length===7?26784e5:0))return!1;let p=[s[0],m[0]].join(" ");return e.sort==="sign"?/\bstickers?\b/i.test(p)&&new RegExp(`(?<!\\d)0*${Number(o)}(?!\\d)`).test(p):i.some(({link:h})=>h.endsWith(`/${o}`)||h.includes(`/${o}#`))})}function Ja(e,t=[],o=cr){return(e?.news||[]).flatMap((r,n)=>r.day>o&&r.commit?[...yr(r),...ur(e,n)].map(i=>({...i,day:r.day,commit:r.commit,by:r.by||[]})):[]).filter(r=>!gr(r,t))}var Qa=[{id:"pc",find:"pc_strings",code:"LIFE DETECTED",long:32},{id:"xbox",find:"xbox_strings",code:"NEW PLANET DISCOVERED",long:36},{id:"ios",find:"ios_strings",code:"MULTIPLE PROBES DISPATCHED",across:25},{id:"switch",find:"switch_string",code:"CTRL CON DISCON",across:18},{id:"macos",find:"macos_strings",code:"HIBERNATION IN PROGRESS REBOOT PENDING"},{id:"android",find:"new_0",picture:"android_printer-3"}],eo=null,to=async()=>(await import("./versions-d7736e31.js")).default,ao=async()=>eo??=await Re("materials").then(({printer:e})=>new Map(e.map(t=>[t.id,t.lines.map(([o])=>o)]))).catch(()=>null);function xr(e,t){let o="",r="";[...e].forEach((i,s)=>{let m=s%t*10+1,p=Math.floor(s/t)*10+1;i==="■"?o+=`M${m} ${p}h8v8h-8z`:r+=`M${m+.5} ${p+.5}h7v7h-7z`});let n=a("div",{class:"mv-bits","aria-hidden":"true"});return n.innerHTML=`<svg viewBox="0 0 ${t*10} ${Math.ceil(e.length/t)*10}"><path class="blank" d="${r}"/><path d="${o}"/></svg>`,n}function oo({id:e,long:t,across:o,picture:r}){if(r)return a("div",{class:"mv-sheet of-photo"},a("img",{src:$e(r),alt:l("versions.android.picture"),loading:"lazy",decoding:"async"}));let n=eo?.get(e)?.filter(i=>!t||i.length===t);return n?o?a("div",{class:"mv-sheet"},xr(n.join(""),o)):a("div",{class:"mv-sheet"},a("pre",{style:`--n: ${Math.max(...n.map(i=>i.length))}`,"data-raw":"","aria-label":l("versions.rows")},n.join(`
`))):""}var br=e=>e.kind==="release"||e.printer||e.finds.length>0||e.source.message,ro=(e,t)=>[t.whenOf(e.day),e.until&&`– ${t.whenOf(e.until)}`].filter(Boolean).join(" "),wr=e=>`#view=news&at=versions.${e.id}`,vr=(e,t,o)=>a("li",{},a("a",{class:`mv-row${t===e?" now":""}`,id:`version-${e.id}`,href:wr(e),"data-keep":`version-${e.id}`,"aria-current":t===e?"true":null,onclick:r=>!r.ctrlKey&&!r.metaKey&&!r.shiftKey&&(r.preventDefault(),o.choose(e.id))},a("time",{datetime:e.day},ro(e,o)),a("b",{},E(e.title)))),V={papers:!1,updates:!1},kr=(e,t)=>a("section",{class:"mv-printer","aria-labelledby":`mv-${e.id}`},a("h3",{id:`mv-${e.id}`},l(`versions.on.${e.id}`)),a("a",{class:"mv-read",href:`#view=flow&find=${e.find}`,onclick:o=>t.finds?.at.has(e.find)&&!o.ctrlKey&&!o.metaKey&&!o.shiftKey&&(o.preventDefault(),t.pick(e.find))},a("b",{"data-raw":e.code?"":null},e.code||l(`versions.${e.id}.word`))),a("p",{},l(`versions.${e.id}.about`)),oo(e));function $r(e){let t=a("div",{class:`mv-printers${V.papers?" whole":""}`},Qa.map(r=>kr(r,e))),o=a("button",{type:"button",class:"quiet","data-keep":"papers","aria-pressed":String(V.papers),onclick:()=>{V.papers=!V.papers,t.classList.toggle("whole",V.papers),o.setAttribute("aria-pressed",String(V.papers)),o.textContent=O(l(V.papers?"versions.short":"versions.whole"))}},l(V.papers?"versions.short":"versions.whole"));return[t,o]}function no(e,t,o){let r=a("div",{class:"mv-list"}),n=e.filter(m=>!br(m)&&m!==t),i=!V.updates&&n.length>0&&a("div",{class:"mv-more"},a("button",{type:"button",class:"quiet",onclick:async()=>{V.updates=!0,t?await o.leave():(s(),i.remove()),document.getElementById(`version-${n[0].id}`).focus()}},a("span",{},l("versions.more",{n:q(n.length,"version_update")}))),a("small",{},l("versions.more.about"))),s=()=>{let m=e.filter(h=>V.updates||!n.includes(h)),p=[...new Set(m.map(({day:h})=>h.slice(0,4)))];r.replaceChildren(...p.map(h=>a("section",{},a("h4",{},h),a("ul",{class:"plainlist"},m.filter(({day:d})=>d.startsWith(h)).map(d=>vr(d,t,o))))))};return s(),[r,i]}async function io(e,t,o){return await ao(),a("div",{class:`mv${t?" chosen":""}`},a("h3",{class:"mv-title"},l("versions.prints")),$r(o),a("h3",{class:"mv-title"},l("versions.list")),e.length?no(e,t,o):a("p",{class:"trouble",role:"status"},l("versions.off")))}async function so(e,t,o){await ao();let r=s=>e.length&&(()=>o.choose(e[t?e.indexOf(t)+s:s>0?0:e.length-1]?.id||"")),n=a("div",{class:"dk-prints"},Qa.map(s=>a("section",{class:"mv-printer","aria-labelledby":`mv-${s.id}`},oo(s),a("h3",{id:`mv-${s.id}`},l(`versions.on.${s.id}`)),a("a",{class:"mv-read",href:`#view=flow&find=${s.find}`,onclick:m=>o.finds?.at.has(s.find)&&!m.ctrlKey&&!m.metaKey&&!m.shiftKey&&(m.preventDefault(),o.pick(s.find))},a("b",{"data-raw":s.code?"":null},s.code||l(`versions.${s.id}.word`)))))),i=t?[...Mt(t,e,o).children].filter(s=>!s.matches(".fix")):[a("header",{class:"page-head"},a("h2",{id:"page-title",tabIndex:-1},l("moments.view.versions")),a("p",{class:"said"},l("moments.about.versions"))),a("h3",{},l("versions.list")),e.length?a("div",{class:"dk-years"},no(e,null,o)):a("p",{class:"trouble",role:"status"},l("versions.off"))];return He("versions",{spot:t?.id||"",kind:t?"one":"all",big:n,side:i,back:t?[O(l("moments.view.versions")),()=>o.choose("")]:[O(l("view.news")),"#view=news"],prev:[O(l("moments.earlier")),r(-1)],next:[O(l("moments.later")),r(1)],large:[O(l("moments.view.changes")),"#view=news&at=changes"],steps:["terminal41.link","#view=terminal"]})}function Mt(e,t,o){let r=t.indexOf(e),n=d=>O(X(d.title)),i=d=>t[r+d]&&(()=>o.choose(t[r+d].id)),s=/Android/.test(e.platform)?"android":"printer",m=e.finds.map(d=>o.finds?.at.get(d)).filter(Boolean),{source:p}=e,h=(d,u)=>a("a",{class:"plain",href:`#view=messages&at=${d}`},u);return Be({back:[l("moments.view.versions"),()=>o.choose("")],title:n(e),prev:[l("moments.earlier"),t[r-1]&&n(t[r-1]),i(-1)],next:[l("moments.later"),t[r+1]&&n(t[r+1]),i(1)],close:()=>o.choose(""),label:l("moments.close")},a("div",{class:"side-top"},a("h2",{id:"side-title",tabIndex:-1},E(e.title)),a("p",{},a("b",{},l(`versions.kind.${e.kind}`)),a("span",{},ro(e,o)))),a("p",{class:"side-lead"},E(e.what)),a("h3",{},l("versions.printer")),a("p",{},e.printer?E(e.printer):l("versions.printer.none")),m.length>0&&[a("h3",{},l("moments.finds")),a("div",{class:"rows"},m.map(d=>_e(d,{pick:o.pick})))],a("h3",{},l("moments.proof")),a("div",{class:"side-out"},p.message?h(p.message,E(p.text)):a("span",{class:"out"},a("a",{class:"plain",href:p.link,target:"_blank",rel:"noopener noreferrer"},E(p.text))),p.said&&h(p.said,l("versions.said"))))}var lo=`@layer parts{/* The chronicle in the place (years_place.js). All sizes are points of the scene, the plate is scaled to the window. */\r
.yp { position: relative; overflow: clip; background: #040505; }\r
.yp[data-band]::before { content: ''; position: absolute; inset: -40px; background: var(--ground) center / cover no-repeat; filter: blur(20px) brightness(0.62); }\r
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
.yp-bill li a:is(:hover,:focus-visible,[data-selected]) { background: linear-gradient(90deg,#41555621,transparent); position: relative; }\r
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
.yp-bill li a:is(:hover,:focus-visible,[data-selected])::before {\r
  content: ''; position: absolute; top: calc(50% - 15px); left: -71px; width: 58px; height: 30px;\r
  background: linear-gradient(90deg,#45201b 0 7px,#85362c 9px,#743227 84%,#632b24);\r
  clip-path: polygon(0 3%,100% 0,79% 50%,100% 100%,0 96%);\r
}\r
.yp[data-compact] .yp-bill li a::before { display: none; }\r
.yp-print img { background-color: #141a1b; }\r
}`;ee("words-on-things",Ga);ee("years-place",lo);var Ee=Ua.t10_place,po=[2400,960],Ze=[1920,900],ho=240,_r=.65,zr=64,Tt=7,Er=26,Or=40,Ar=420,Mr={2016:["m2016_07_poem","m2016_07_printer","m2016_08_lift"],2017:["m2017_02_strings","m2017_12_button","m2017_12_ios"],2018:["m2018_07_probes","m2018_06_terminal41","m2018_06_discord"],2019:["m2019_04_life","m2019_04_saf","m2019_12_sticker"],2020:["m2020_01_nine","m2020_04_address","m2020_06_macos"],2021:["m2021_03_108","m2021_06_life","m2021_06_unsolved"],2022:["m2022_04_450","m2022_05_email","m2022_05_names"],2023:["m2023_01_chart","m2023_08_copy","m2023_11_lever"],2024:["m2024_01_393","m2024_06_video"],2025:["m2025_06_pattern","m2025_10_223","m2025_12_oddheader"],2026:["m2026_11_android","m2026_12_the_end"]},L=null,A=null,Je=null,j=null,mo={},Xe=1,fo=e=>ue()==="place"&&!je()&&!!Ee[`y${e}`]&&Math.min(innerWidth/Ze[0],(innerHeight-zr)/Ze[1])>=_r,Tr=e=>e.map(([t,o])=>[t+ho,o]),Lt=(e,t,o,r)=>[[e,t],[o,t],[o,r],[e,r]],uo=(...e)=>G[`place-t10_place-${e.join("-")}`],Lr=e=>e.words[Ne()]||e.words[0];function Rt(e,t,o,r,n,i={}){let s=a("div",{class:`w ${i.name||""}`,lang:ua(),"data-kind":r,"data-align":i.align||"center",style:`width:${o[0]}px;height:${o[1]}px;${i.css||""}`},n);return e.pages.push({page:s,size:o,quad:Tr(t),node:n,place:i.place}),s}function Ct(e,t,o,r){let n=Ee[t].slots[o],[i,s,m]=Lr(n),p=r?r(i):i,h=a("div",{class:"w-in",style:`max-width:${n.width||n.size[0]}px`});return xa(h,p),p===i&&(h.style.transform=`translate(${s}px, ${m}px)`),Rt(e,n.quad,n.size,n.kind,h,{css:n.css,align:n.align,place:p!==i&&n})}var It=(e,t,o,r,n,i={})=>Rt(e,t,o,"",a(n.href?"a":"button",{class:"yp-hot",...n.href?{href:n.href}:{type:"button"},"aria-label":r,title:i.title,"data-keep":i.keep,onclick:n.act||n}),{name:"yp-over"}),qr=(e,t,o,r)=>{let n=Ee[t].slots.back;return[Ct(e,t,"back",i=>i.replace(/>[^<]+</,()=>`>‹ ${o}<`)),It(e,n.quad,n.size,o,r,{keep:"plate-back"})]};function Cr(e){return Object.entries(Ee[e].pics).map(([,{box:[t,o,r,n],blend:i,file:s}])=>a("img",{class:"yp-pic",src:uo(s),alt:"",draggable:!1,style:`left:${t+ho}px;top:${o}px;width:${r-t}px;height:${n-o}px;mix-blend-mode:${i}`}))}var Nt=()=>O(A.years.find(({year:e})=>e===A.year).count);function Ir(e){let{year:t,years:o}=A,r=`y${t}`,{slots:n,pics:i}=Ee[r],s=o.findIndex(u=>u.year===t),m=s===o.length-1,p=n.year.quad.reduce((u,[k])=>u+k,0)/4,h=m?664:582,d=(u,k)=>o[s+u]&&Rt(e,Lt(k,h,k+150,h+56),[150,56],"paint",a("button",{type:"button",class:"yp-turn w-button","data-keep":u<0?"step-prev":"step-next",title:o[s+u].title,onclick:()=>o[s+u].act()},u<0?`‹ ${o[s+u].year}`:`${o[s+u].year} ›`));return[...Cr(r),Ct(e,r,"year",u=>u.replace(/(<div class="w-head"[^>]*>)[^<]+/,(k,$)=>$+Nt().replace(" "," "))),d(-1,p-165),d(1,p+15),...Mr[t].flatMap((u,k)=>{let $=`crate${k+1}`,x=A.rows.find(y=>y.id===u);return[Ct(e,r,$),x&&It(e,n[$].quad,n[$].size,x.title,x,{keep:`open-${u}`,title:x.title})]}),It(e,i.bill?Lt(...i.bill.box):Lt(p-200,420,p+200,560),[100,100],`${l("moments.every.year",{year:t})}: ${Nt()}`,()=>A.list(),{keep:"list"}),...qr(e,r,m?l("view.more"):l("year.any"),m?{href:"#view=more"}:()=>A.home())]}var Nr="m2016_07_poem m2017_01_06 m2018_07_clock m2019_04_layers m2020_04_end m2021_06_life m2022_01_30 m2023_10_21 m2024_02_28 m2025_10_25 m2026_11_android".split(" "),qt=new Map,co=e=>`open-${e.id}`;function jr(e){let{year:t,rows:o,open:r,years:n}=A,i=o.find(y=>y.id===Nr[Number(t)-2016]&&y.image)||o.find(y=>y.image),s=a("button",{type:"button",class:"yp-print","data-keep":"photo"}),m=a("span",{class:"yp-name"}),p=a("div",{class:"yp-tabs"},n.map(y=>a("button",{type:"button",title:y.title,"data-keep":"year-"+y.year,"aria-current":y.year===t?"true":null,onclick:y.list},y.year))),h,d=async y=>{let g=y?.image?y:i;if(!g||g===h)return;h=g;let c=a("img",{alt:"",src:g.image,draggable:!1});try{await c.decode()}catch{if(h!==g)return;if(g!==i)return d(i);s.replaceChildren(),m.textContent=g.title,s.append(m),s.onclick=g.act;return}if(h!==g)return;let S=g.short+" "+t+" · "+g.title;m.textContent=S,s.replaceChildren(c,m),s.removeAttribute("data-long"),s.toggleAttribute("data-long",m.scrollWidth>m.clientWidth+1||m.offsetHeight>42),s.dataset.event=g.id;let w=r&&g.id===r.id&&r.picture;s.setAttribute("aria-label",w?r.enlarge:S),s.onclick=w?r.look:g.act},u=a("span",{class:"yp-leaf"});function k(y,g,c){let S=w=>a("button",{type:"button",class:"w-button",disabled:y+w<0||y+w>=g,"aria-label":l(w<0?"moments.earlier":"moments.later"),"data-keep":w<0?"leaf-prev":"leaf-next",onclick:()=>c(y+w)},w<0?"‹":"›");u.replaceChildren(...g>1?[S(-1),a("b",{},y+1+" / "+g),S(1)]:[])}let $;if(r){let y=o.find(v=>v.id===r.id);d(y);let g=a("div",{class:"yp-copy"},a("p",{class:"w-text"},Pe(r.what)),a("p",{class:"w-text"},Pe(r.changed)),r.ways.map(v=>a("p",{class:"w-text yp-way"},v))),c=(v,M)=>v&&a("a",{class:"w-event",href:v.href,"data-keep":M<0?"event-earlier":"event-later",title:v.title,onclick:v.act},(M<0?"‹ ":"")+v.when+(M>0?" ›":""));$=a("div",{class:"w-in yp-detail"},a("div",{class:"yp-head"},a("button",{type:"button","data-keep":"plate-back",class:"w-event",onclick:A.shut},"‹ "+(A.listed?l("moments.every.year",{year:t}):t)),a("time",{class:"w-date",datetime:r.day},r.when)),a("h2",{class:"w-title",id:"side-title",tabIndex:-1},r.title),We(r.id),a("div",{class:"yp-pages"},g),a("div",{class:"yp-foot"},c(A.before,-1),u,c(A.next,1)));let S=0,w=v=>{let M=g.clientWidth;if(!M)return;let N=Math.round((g.scrollWidth+40)/(M+40));S=Math.min(v,N-1),g.style.transform="translateX("+-S*(M+40)+"px)",k(S,N,w);for(let le of g.querySelectorAll("a,button"))le.tabIndex=Math.floor(le.offsetLeft/(M+40))===S?0:-1};e.arrange=()=>w(S)}else{let y=Math.ceil(o.length/Tt),g=Math.min(mo[t]||0,y-1),c=o.slice(g*Tt,(g+1)*Tt),S=c.map(w=>{let v=()=>{qt.set(t,w.id);for(let M of e.node.querySelectorAll(".yp-bill li a"))M.toggleAttribute("data-selected",M.dataset.keep===co(w));d(w)};return a("li",{},a("a",{href:w.href,"data-keep":co(w),onclick:w.act,onfocus:v,onpointerenter:M=>M.pointerType!=="touch"&&v()},a("time",{class:"w-date",datetime:w.datetime},w.short),a("span",{class:"w-event","data-fit":Or},w.title)))});k(g,y,w=>{mo[t]=w,qt.delete(t),go()}),d(c.find(w=>w.id===qt.get(t))),$=a("div",{class:"w-in yp-bill"},a("div",{class:"yp-top"},a("h2",{id:"page-title",tabIndex:-1,class:"w-number"},t),a("div",{class:"w-head"},Nt())),A.say&&a("p",{class:"w-text"},Pe(A.say)),a("ol",{},S),a("div",{class:"yp-foot"},a("span",{class:"w-text"},A.doors),u))}return e.tabs=p,e.center=()=>{p.clientWidth&&p.scrollWidth>p.clientWidth&&p.scrollTo({left:(Number(t)-2016)*67+38-p.clientWidth/2,behavior:"instant"})},[a("button",{type:"button",class:"yp-archive","data-keep":"archive",onclick:()=>document.getElementById("way-back").click()},"‹ "+l("view.more")),s,a("div",{class:"w yp-stock","data-kind":"ink"},$),p]}function yo(e){if(e.removeAttribute("data-wrap"),L.hasAttribute("data-compact"))return e.style.removeProperty("font-size");for(let t=+e.dataset.fit;t>=Er;t-=2)if(e.style.fontSize=t+"px",e.scrollWidth<=e.clientWidth+1&&e.offsetHeight<=t*1.16+1)return;e.setAttribute("data-wrap","")}function Rr({node:e,place:t}){let[o,r]=t.room,n=e.offsetWidth,i=e.offsetHeight,s=Math.min(1,o*.94/n,r*.96/i);e.style.transform=`translate(${t.mid[0]-n*s/2}px, ${t.mid[1]-i*s/2}px) scale(${s})`}function jt(){if(!j||!L.isConnected)return;let e=Je.clientWidth,t=Je.clientHeight;if(!e||!t)return;Xe=Math.min(e/Ze[0],t/Ze[1]),L.style.height=`${t}px`;let o=L.hasAttribute("data-compact"),r=!!j.tabs,n=r&&(e<1240||t<650);if(L.toggleAttribute("data-compact",n),r){L.removeAttribute("data-band");let s=Math.min(e/1920,t/986);if(j.node.style.transform=n?"":"translate("+(e-1920*s)/2+"px,"+(t-1080*s)/2+"px) scale("+s+")",o!==n&&j.node.querySelectorAll("[data-fit]").forEach(yo),n){let m=j.tabs,p=m.querySelector("[aria-current]");p&&!j.centered&&(m.scrollLeft=p.offsetLeft-(m.clientWidth-p.offsetWidth)/2,j.centered=m.scrollLeft>0)}j.arrange?.();return}let i=t-po[1]*Xe;L.style.setProperty("--ground",`url("${j.node.querySelector(".yp-room").src}")`),L.toggleAttribute("data-band",i>1),j.node.style.transform=`translate(${(e-po[0]*Xe)/2}px, ${i>0?i/2:0}px) scale(${Xe})`}async function go(){let e=A.open?"open":A.listed?"way":`y${A.year}`,t={view:e,pages:[]},o=L.contains(document.activeElement)&&document.activeElement.closest("[data-keep]")?.dataset.keep,r=j,n=r?.view===e,i=a("img",{class:"yp-room",src:uo(e,"back"),alt:"",draggable:!1});t.node=a("div",{class:"yp-plate","data-view":e},i,A.open||A.listed?null:a("h2",{id:"page-title",tabIndex:-1,class:"vh"},`${A.name}: ${A.year}`),...A.open||A.listed?jr(t):Ir(t));for(let{page:m,size:p,quad:h}of t.pages)m.style.transform=Ba(Da(...p,h));j=t,r&&(r.node.inert=!0),L.append(t.node),jt();let s=()=>{t.node.querySelectorAll("[data-fit]").forEach(yo),t.pages.filter(({place:m})=>m).forEach(Rr),t.tabs&&(t.arrange?.(),requestAnimationFrame(t.center))};L.isConnected?s():requestAnimationFrame(s),document.fonts.ready.then(()=>L.isConnected&&s()),o&&t.node.querySelector(`[data-keep="${CSS.escape(o)}"]`)?.focus({preventScroll:!0}),r&&!n&&!Y()&&!(t.tabs&&r.tabs)&&(t.node.style.opacity=0,await i.decode().catch(()=>{}),t.node.style.opacity="",await t.node.animate([{opacity:0},{opacity:1}],{duration:Ar,easing:"ease-in-out"}).finished.catch(()=>{})),r?.node.remove()}document.addEventListener("keydown",e=>{let t={ArrowLeft:-1,ArrowRight:1}[e.key];if(!t||!L?.isConnected||!L.checkVisibility()||e.ctrlKey||e.metaKey||e.altKey||document.querySelector("dialog[open]")||e.target.closest?.("input, textarea, select, video, audio"))return;if(e.preventDefault(),A.open)return A.step(t);if(A.listed)return j.node.querySelector(t<0?"[data-keep=leaf-prev]":"[data-keep=leaf-next]")?.click();let o=A.years.findIndex(({year:r})=>r===A.year);A.years[o+t]?.act()});function xo(e,t){if(A=e,Je=t,!L){Pa(),L=a("div",{class:"rm lit yp","data-room":"news","data-style":"place"}),L.addEventListener("click",r=>!ce(r,"button, a, .w")&&getSelection().isCollapsed&&(A.open||A.listed)&&A.shut());let o=new ResizeObserver(jt);o.observe(L),o.observe(Je)}return L.isConnected||(L.replaceChildren(),j=null),go(),requestAnimationFrame(jt),L}var bo={place:{"2016":[32.875,0,34.25,85.312],"2017":[38.167,0,32.875,85.312],"2018":[40.958,0,34.167,85.208],"2019":[44.75,0,34.375,85.312],"2020":[46.625,0,36.5,85.312],"2021":[50.333,0,37.583,85.312],"2022":[54.042,0,37.792,85.312],"2023":[58.292,0,36.375,85.312],"2024":[61.875,0,34.417,85.312],"2025":[65.25,0,32.333,85.312],"2026":[69.625,0,29.792,85.208]},office:{open:[22.042,45.521,51.708,50.729],"2016":[14.917,3.542,7,26.354],"2017":[20.333,3.542,4.792,28.542],"2018":[21.792,3.542,13.917,28.333],"2019":[34.542,3.542,8.583,26.146],"2020":[42.125,3.542,9.667,26.146],"2021":[51,3.542,3.75,28.438],"2022":[53.208,3.542,4.5,26.354],"2023":[56.833,3.542,4.5,28.333],"2024":[60.292,3.542,3,27.083],"2025":[62.333,3.542,4.292,27.708],"2026":[65.417,3.542,14.208,28.125]}};var wo=`@layer parts{/* The room of the chronicle (years_room.js): the lamps, the plates on the edge of the floor, and the board. */\r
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
  .rm-page[data-on=back] .pl { padding-left: 12%; }\r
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
  .yr-text .side-shot img { display: block; width: auto; max-width: 100%; height: auto; max-height: calc(var(--h) * 0.5); }
  /* Keep the date and the picture credit on the open page of the five expanded folders. */
  .yr-text .side-sheet:has(.side-top time:is([datetime^="2017-"], [datetime^="2022-"], [datetime^="2023-"], [datetime^="2024-"], [datetime^="2025-"])) {
    & .side-top p { margin-top: 0.24em; gap: 0.1em 0.45em; }
    & .side-shot { margin-top: 0.3em; gap: 0.2em; }
    & .side-top:has(time[datetime="2025-10-14"]) + .side-shot { grid-template-columns: auto 1fr; align-items: center; column-gap: 0.7em; }
    & .side-shot img { max-height: clamp(calc(var(--h) * 0.33), calc(var(--h) - 10.5em), calc(var(--h) * 0.46)); }
  }\r
  .rm-page[data-on=right] .mm-said > .msg { padding-inline: 0; grid-template-columns: 34px minmax(0, 1fr); column-gap: 0.7em; }\r
  .rm-page[data-on=right] .mm-said .face, .rm-page[data-on=right] .mm-said .face img { width: 34px; height: 34px; }\r
  .yr-text { animation: yr-come 0.45s ease-out; }\r
}\r
}`;ee("years",wo);var tt=700,vo=.34,Oo=260,Wr=900,ko=[1849,824],Hr=64,Pr=.65,et=10,R={left:574,top:380,right:1744,bottom:891},Qe=[2400,960],Kr="office-k5-back-dark",Vr=()=>[[R.left,R.top],[R.right,R.top],[R.right,R.bottom],[R.left,R.bottom]],Fr=[[0,0],[.07,.6],[.13,.08],[.24,.72],[.3,.4],[1,1]].map(([e,t])=>({offset:e,opacity:t})),Ao={easing:"ease-in-out",fill:"forwards"},T=null,b=null,W={},Dt=null,$o=null,ae=null,Mo=new Map,Ur=()=>Math.min(innerWidth/ko[0],(innerHeight-Hr)/ko[1])>=Pr,Kt=()=>ue()==="table",rt=()=>!je()&&innerWidth>innerHeight&&Wa("news")&&(!Kt()||Ur()),H=()=>T.style==="office",oe=()=>H()&&!!b.open;function Vt(e){let t=bo[T.style]?.[e],o=G[`${T.style}-news-lamp${e}-dark`];return t&&o?a("img",{class:"yr-lamp",src:o,alt:"",draggable:!1,style:`left:${t[0]}%;top:${t[1]}%;width:${t[2]}%;height:${t[3]}%`}):null}async function Ft(e,t,o){await e.decode().catch(()=>{}),e.isConnected&&e.animate([{opacity:0},{opacity:t}],{...Ao,duration:o})}async function Gr(e){await e.decode().catch(()=>{}),e.isConnected&&e.animate(Fr,{duration:Wr,delay:Oo*.8,easing:"ease-out",fill:"both"})}function Ut(e,t,o){e&&(e.animate([{opacity:t},{opacity:0}],{...Ao,duration:o}),setTimeout(()=>e.remove(),o))}function at(e,t=!1){let o=H()&&!oe()?"":e;if(Xr(),W.shown!==o||W.style!==T.style){let r=W.node,n=Vt(o),i=(r||H())&&!Y()?tt:0,s=i&&!t&&!H();W={shown:o,node:n,style:T.style},n&&(n.style.opacity=0,T.glow.append(n),s?Gr(n):Ft(n,1,i)),Ut(r,1,s?Oo:i),re("")}W.year=e,Zr()}function Yr(){let e=T.glow.querySelector(".yr-paper");if(!H())return e?.remove();if(e?.isConnected)return;let t=(o,r,n)=>`${(r-o)/n*100}%`;e=a("div",{class:"yr-paper","aria-hidden":"true",style:`left:${t(0,R.left,Qe[0])};top:${t(0,R.top,Qe[1])};width:${t(R.left,R.right,Qe[0])};height:${t(R.top,R.bottom,Qe[1])};--paper:url("${new URL(G[Kr],document.baseURI)}")`},a("i")),T.glow.append(e)}function Xr(){if(T.root.toggleAttribute("data-taken",oe()),Yr(),!!ae===oe())return;let e=Y()?0:tt/2;Ut(ae,1,e),ae=oe()?Vt("open"):null,ae&&(ae.style.opacity=0,T.glow.append(ae),Ft(ae,1,e))}function re(e){if(H())return T.root.querySelectorAll(".yr-stack").forEach(o=>o.classList.toggle("near",o.dataset.year===e));if(Dt?.year===e)return;Ut(Dt?.node,vo,Y()?0:tt/3);let t=e&&e!==W.year&&Vt(e);Dt=t?{year:e,node:t}:null,t&&(t.style.opacity=0,T.glow.append(t),Ft(t,vo,Y()?0:tt/3))}var ot=e=>b.years.length>1&&b.years.at((b.years.findIndex(({year:t})=>t===W.year)+e)%b.years.length);function Zr(){for(let e of T.root.querySelectorAll(".yr-year"))e.dataset.year===W.year?e.setAttribute("aria-current","true"):e.removeAttribute("aria-current");for(let[e,t]of[[-1,"prev"],[1,"next"]]){let o=T.root.querySelector(`[data-keep=step-${t}]`),r=ot(e);o&&(o.disabled=!r,o.title=r?r.title:"",o.firstChild.replaceChildren(...r?e<0?[a("i",{"aria-hidden":"true"},"‹"),` ${r.year}`]:[`${r.year} `,a("i",{"aria-hidden":"true"},"›")]:[]))}}function nt(e){if(oe()&&e.year===W.year)return b.close();let t=b.open?null:T.root.querySelector(".yr-roll"),o=t?.querySelector(`[data-of="${e.year}"]`);if(!o)return e.act();t.scrollTo({top:o.offsetTop-t.offsetTop,behavior:"instant"}),at(e.year)}var To=e=>a("button",{type:"button",class:"pl yr-year","data-keep":`year-${e.year}`,"data-year":e.year,title:e.title,onclick:()=>nt(e),onpointerenter:()=>re(e.year),onpointerleave:()=>re("")},a("span",{},e.year),H()&&Jr(e)),Jr=({count:e=""})=>a("small",{},e.split(" ").flatMap((t,o)=>o?a("i",{},` ${t}`):t)),Lo=e=>a("button",{type:"button",class:"yr-stack","data-year":e.year,tabIndex:-1,"aria-hidden":"true",title:e.title,onclick:()=>nt(e),onpointerenter:()=>re(e.year),onpointerleave:()=>re("")}),So=(e,t)=>J(`step-${e}`,()=>ot(t)&&nt(ot(t))),Qr=e=>a("li",{class:`yr-row${e.large?" large":""}`,"aria-current":H()&&e.now?"true":null},a("time",{datetime:e.datetime},e.when),a("a",{href:e.href,"data-keep":`open-${e.id}`,"data-kind":e.kind,onclick:e.act},e.title),e.what&&a("p",{},e.what)),en=()=>b.groups.map(({year:e,name:t,rows:o})=>a("section",{"data-of":e},t&&a("h3",{},t),a("ol",{},o.map(Qr)))),Bt=[120,230],_o=e=>e.lastElementChild?e.lastElementChild.offsetTop+e.lastElementChild.offsetHeight+4:0;function qo(e){let t=e.parentNode.querySelector(".yr-prints"),o=[...e.querySelectorAll(".yr-row > p")];t?.classList.add("off");for(let n of o)n.classList.add("off");let r=e.clientHeight-_o(e)-12;if(t&&r>=Bt[0]){let n=[...t.children],i=h=>h.firstChild.getAttribute("width")/h.firstChild.getAttribute("height"),s=h=>(e.clientWidth-h.length*10-(h.length-1)*14)/h.reduce((d,u)=>d+i(u),0)+14,m=n.slice(0,n.findLastIndex((h,d)=>s(n.slice(0,d+1))>=Bt[0])+1),p=Math.min(r,Bt[1],s(m));n.forEach((h,d)=>h.classList.toggle("off",d>=m.length)),m.length&&(t.style.height=`${p}px`,t.classList.remove("off"));for(let h of m)h.style.width=`${(p-20)*i(h)+10}px`}for(let n of o.sort((i,s)=>s.parentNode.classList.contains("large")-i.parentNode.classList.contains("large")))n.classList.remove("off"),_o(e)>e.clientHeight&&n.classList.add("off")}var tn=e=>e?.length>0&&a("div",{class:"yr-prints off"},e.map(t=>a("a",{href:t.href,title:t.title,"aria-label":t.title,onclick:t.act},t.picture)));function Ht(e){e.classList.toggle("rest",e.scrollHeight-e.scrollTop-e.clientHeight>3),e.classList.toggle("past",e.scrollTop>3)}function an({target:e,currentTarget:t}){if(!H()||!e.matches(":focus-visible"))return;let o=0;for(let r=e;r&&r!==t;r=r.offsetParent)o+=r.offsetTop;(o<t.scrollTop+et||o+e.offsetHeight>t.scrollTop+t.clientHeight*.8)&&(t.scrollTop=o-t.clientHeight*.3)}var Wt=()=>[...T.root.querySelectorAll(".yr-roll")];function it(e,...t){let o=Object.assign(a("div",{class:"yr-roll"},t),{spot:e}),r=new ResizeObserver(()=>{if(!o.isConnected)return r.disconnect();o.closest("[data-style=place]")&&Fa(o);let n=`${o.clientWidth} ${o.clientHeight}`;n!==o.size&&(o.size=n,qo(o)),Ht(o)});return o.addEventListener("focusin",an),o.addEventListener("scroll",()=>{if(!o.isConnected||(Ht(o),Mo.set(o.spot,o.scrollTop),b.open||!b.long))return;let n=[...o.querySelectorAll("[data-of]")],i=o.scrollTop+o.offsetTop+o.clientHeight*.3,s=n.findLast(m=>m.offsetTop<=i)||n[0];s&&s.dataset.of!==W.year&&at(s.dataset.of,!0)},{passive:!0}),requestAnimationFrame(()=>{for(let n of o.children)r.observe(n);r.observe(o)}),o}var Co=({keys:e,order:t})=>a("div",{class:"yr-filter",id:"yr-filter"},[...e,t].filter(Boolean).map(({name:o,words:r,sign:n,sum:i,on:s,act:m})=>a("button",{type:"button","data-keep":`kind-${o}`,"data-kind":o,"aria-pressed":s===void 0?null:String(s),onclick:m},n,a("span",{},r),i!==void 0&&a("small",{},String(i)))));function on(e){let t=e&&a("div",{class:"yr-foot"},e);return b.open?a("div",{class:"yr-text open"},a("h2",{id:"page-title",tabIndex:-1,class:"vh"},b.page),it(b.view,b.open,t)):Pt(t)}var Io=e=>a("button",{type:"button",class:"yr-key","data-keep":"filter","aria-expanded":String(e.shown),"aria-controls":"yr-filter",onclick:e.act},e.words),No=()=>`${b.list} page`;function Pt(e){let{name:t,notes:o,filter:r}=b,n=oe(),i=r.shown&&Co(r),s=$o!==b.view;return $o=b.view,a("div",{class:`yr-text${s&&!H()?" turned":""}`},a("header",{},a("h2",{id:"page-title",tabIndex:-1,class:b.long&&"long"},t),a("p",{},!n&&a("b",{},b.page),n?o.split(", ").map(m=>a("span",{},m)):a("span",{},o)),Io(r)),!n&&i,it(n?No():b.list,n&&i,!H()&&b.say&&a("p",{class:"yr-say"},b.say),b.risen,en(),b.end,e),!H()&&tn(b.prints))}function rn(e){let{filter:t,page:o,about:r}=b;return a("div",{class:"yr-text yr-all"},a("header",{},a("h2",{id:"page-title",tabIndex:-1},o),a("p",{},r),Io(t)),t.shown&&Co({keys:t.keys}),it("years",a("ol",{class:"yr-each"},b.years.map(n=>a("li",{},a("button",{type:"button","data-keep":`take-${n.year}`,onclick:()=>n.act(),onpointerenter:()=>re(n.year),onpointerleave:()=>re("")},a("b",{},n.year),a("span",{},n.say)))),a("li",{class:"yr-ways"},e))))}var zo=(...e)=>a("div",{class:"yr-foot"},e);function nn(){let e=zo(b.doors||b.tools),t=b.open?[{on:["left"],node:Pt(e)},{on:["right"],node:a("div",{class:"yr-text open"},it(b.view,b.open))}]:[{on:["sheet"],quad:Vr(),node:b.long?Pt(e):rn(zo(b.end,b.doors||b.tools))}];return[...b.years.map(o=>({on:[`press_${o.year}`],node:Lo(o)})),...t,{on:["card"],node:b.open?a("div",{class:"pl-turn"},b.steps):b.button||""},{on:["back"],node:zt(...b.back)},...b.years.map(o=>({on:[`year_${o.year}`],node:To(o)}))]}function Eo({has:e,style:t}){if(t==="office")return nn();let o=a("div",{class:"yr-tools"},b.tools);return[...b.years.flatMap(r=>[{on:[`press_${r.year}`],node:Lo(r)}]),{on:["board"],node:""},{on:["text"],node:on(!e("tools")&&o)},{on:["button"],node:b.button||""},{on:["tools"],node:o},...b.years.map(r=>({on:[`year_${r.year}`],node:To(r)})),{on:["back"],node:zt(...b.back)},{on:["prev"],node:So("prev",-1)},{on:["next"],node:So("next",1)}]}document.addEventListener("keydown",e=>{let t={ArrowLeft:-1,ArrowRight:1}[e.key];if(!t||!T?.root.checkVisibility()||e.ctrlKey||e.metaKey||e.altKey||document.querySelector("dialog[open], #card:not([hidden])")||e.target.closest?.("input, textarea, select, video, audio, [role=tablist]"))return;if(e.preventDefault(),b.open)return b.step(t);let o=ot(t);o&&nt(o)});function sn(e){let t=e.querySelector("[aria-current]"),o=t?.previousElementSibling,r=()=>t.offsetTop+t.offsetHeight>e.scrollTop+e.clientHeight*.85;!t||t.offsetTop-et>=e.scrollTop&&!r()||(e.scrollTop=o?o.offsetTop-et:0,r()&&(e.scrollTop=t.offsetTop-et))}function jo(e,t){let o=b?.view===e.view,r=T?.root.contains(document.activeElement)&&document.activeElement.closest("[data-keep]")?.dataset.keep,n=document.activeElement?.matches(":focus-visible");return b=e,T?T.lay(Eo):(T=Ka("news",{box:t,lay:Eo,drawn:()=>at(W.year||b.lit)}),T.root.addEventListener("click",i=>b.close&&!ce(i,".rm-page")&&b.close()),T.root.addEventListener("wheel",i=>!i.target.closest(".yr-roll")&&(i.target.closest(".rm-page")?.querySelector(".yr-roll")||Wt().at(-1))?.scrollBy(0,i.deltaY),{passive:!0})),requestAnimationFrame(()=>{if(Ha(),!!T.style){for(let i of Wt())qo(i),i.scrollTop=(o||i.spot!==e.view||!e.open)&&Mo.get(i.spot)||0,oe()&&i.spot===No()&&(e.filter.shown?i.scrollTop=0:sn(i)),Ht(i);(!e.long||e.open||!Wt()[0].scrollTop)&&at(e.lit),r&&document.activeElement===document.body&&[T.root.querySelector(`[data-keep="${CSS.escape(r)}"]`),T.root.querySelector("#page-title")].find(i=>i?.checkVisibility({visibilityProperty:!0}))?.focus({preventScroll:!0,focusVisible:n})}}),T.root}var Gt=()=>W.year;var Le={solved:"M2.500 8.500l3.500 3.500 7.500-8",clue:"M7 2.500a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9M10.300 10.300l3.700 3.700",version:"M8 1.800l5.800 3v6.400L8 14.200l-5.800-3V4.800zM2.200 4.800L8 7.800l5.800-3M8 7.800v6.400",video:"M1.800 3h12.400v10H1.800zM6.600 5.700v4.600L10.400 8z",studio:"M2.500 14V5l5.500-3 5.500 3v9zM6.500 14v-3.500h3V14M5.500 7h1M9.500 7h1",community:"M5.500 3a2.200 2.200 0 1 0 0 4.400 2.200 2.200 0 0 0 0-4.400M1.500 13c0-2.500 1.700-4 4-4s4 1.500 4 4M10.500 3.300a2 2 0 0 1 0 3.900M11.300 9.200c2 .2 3.200 1.600 3.200 3.800",github:"M4 2.500v11M4 2.500a1.500 1.500 0 1 0 0 .1M12 5.500c0 3.500-8 2-8 5M12 2.500a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3"},na=["stickers","texts","map"],Ro=["solved","sign","page"],qe="changes",Po="start",Ko="turns",Vo="all",mt="versions",Me=14,st=8,Yt=3,ln=600,Do=3,pn=280,dn=6,mn=160,cn=1080,hn=4,Bo=["turn","step","small"],fn={steam:"Steam",reddit:"Reddit"},un={thingy2:"thingy",Atom:"Atøm"},ia=330,Wo=18,yn=860,gn=250,xn=340,bn={m2026_03_sound:{game:"picture_in_sound-1",w:2e3,h:1233}},xe=e=>`#view=news${e?`&at=${e}`:""}`,be=(e,...t)=>a("a",{href:e,class:"plain"},...t),wn=e=>new Promise(t=>setTimeout(t,e));ee("news",Ya);var B=null,Xt=null,Q=null,ye=!1,ne=Me,Qt=0,Oe="",Z=!1,lt=!1,Te="",ea=[],Zt=new Set,Ae=new Map;async function vn(){if(B)return B;try{let{moments:e=[],months:t={}}=await Re("moments");B={moments:e,months:t,at:new Map(e.map(o=>[o.id,o]))},ye=!1}catch{ye=!0}return B||{moments:[],months:{},at:new Map}}function kn(e,t){let o=(e||"").split("."),r=o.find(n=>/^v\d{4}_/.test(n))||"";return{changes:o.includes(qe),sort:na.find(n=>o.includes(n))||"",turns:o.includes(Ko)||!o.includes(Vo)&&!Object.keys(Le).some(n=>o.includes(n)),versions:o.includes(mt)||!!r,version:r,first:o.includes(Po),kind:Object.keys(Le).find(n=>o.includes(n))||"",year:o.find(n=>/^y\d{4}$/.test(n)&&[...t.values()].some(({day:i})=>i.startsWith(n.slice(1))))?.slice(1)||"",chosen:o.find(n=>t.has(n))||""}}var P=({changes:e,sort:t,turns:o,versions:r,version:n,first:i,kind:s,year:m,chosen:p})=>(e?[qe,t]:r?[mt,n]:[o?s&&Ko:!s&&Vo,i&&Po,s,m&&`y${m}`,p]).filter(Boolean).join("."),we=e=>{let t=a("span",{class:"mm-sign","aria-hidden":"true"});return t.innerHTML=`<svg viewBox="0 0 16 16" width="16" height="16"><path d="${Le[e]}" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linejoin="round" stroke-linecap="round"/></svg>`,t},$n=e=>a("span",{class:"mm-kind","data-kind":e},we(e),l(`moments.kind.${e}`)),ie=e=>e.length===7?ga(`${e}-01`):me(e),pt=(e,t="long")=>new Intl.DateTimeFormat(ya(),{month:t,...e.length>7&&{day:"numeric"}}).format(new Date(`${e.padEnd(10,"-01")}T12:00`)),F=e=>O(E(e.title));function se({id:e,picture:t}){let o=xt(t);if(o)return o;let r=bn[e];if(r)return{src:$e(r.game),small:$e(`${r.game}-s`),w:r.w,h:r.h,narrow:640};if(t.file)return{src:gt(t.file),w:t.w,h:t.h};let n=Math.min(1,1600/Math.max(t.w,t.h)),i=Math.round(t.w*n),s=Math.round(t.h*n);return{src:ke(t,"large"),small:ke(t,"small"),w:i,h:s,narrow:Math.round(Math.min(i,420*Math.min(1,i/s)))}}var ct=({w:e,h:t})=>Math.max(e,t)<ia&&e/t<2;function sa(e){let t=xt(e.picture);return t&&(t.number==="boxes"?[178,179]:[t.number]).map(Va).join(". ")}function Ce(e,t,o=!1){let{src:r,small:n,w:i,h:s,narrow:m}=se(e);return a("img",{loading:o?"eager":"lazy",src:n||r,srcset:n&&m<i?`${n} ${m}w, ${r} ${i}w`:void 0,sizes:n&&m<i?t:void 0,alt:sa(e)||X(e.picture.from),width:i,height:s,class:ct({w:i,h:s})?"dots":"",decoding:"async",onerror:({target:p})=>p.src.endsWith(r)||(p.removeAttribute("srcset"),p.src=r)})}var Sn=({w:e,h:t},o,r,n,i)=>a("button",{type:"button",class:"mm-shot","aria-label":l("moments.enlarge",{name:r}),onclick:i},a("img",{loading:"lazy",src:n,alt:"",width:e,height:t,decoding:"async",onerror:({target:s})=>s.src.endsWith(o)||(s.src=o)}));function Fo({id:e,who:t,ts:o,place:r,text:n,files:i,quoted:s},m){let p=un[t]||t,h=ze(p),d=i.filter(({kind:w,key:v})=>w==="picture"&&v!==m).map(w=>({...w,about:w.about&&X(w.about)})),u=i.filter(({kind:w})=>w&&w!=="picture"),k=n.length>pn||n.split(`
`).length>dn,$=Ne()>0&&/[a-z]{3}/i.test(n)&&!/[а-яё]/i.test(n),x=n&&a("div",{class:`body original${k?" short":""}`,"data-raw":"",lang:$?"en":void 0},Ia(n,s)),y=k&&a("button",{type:"button",class:"plain mm-whole",onclick:()=>(x.classList.remove("short"),y.remove())},l("puzzle.whole")),g=be(`#view=messages&at=${e}`,l("out.around")),c=d.length>0&&a("div",{class:"mm-shown"},Sn(d[0],ke(d[0],"large"),za(d[0]),ke(d[0],"small"),()=>fe(d,0,a)),d.length>1&&a("span",{class:"note"},l("moments.pictures",{n:d.length-1}))),S=a("div",{class:"mm-said"},$t({name:p,messageId:e,shown:h,when:me(new Date(o*1e3).toISOString()),place:Ca(r),marks:$&&a("span",{class:"at mm-original"},l("moments.original")),body:x&&[x,y],media:(c||u.length>0)&&[c,u.length>0&&Ea(u,a,()=>"")],acts:g}));return S.addEventListener("click",w=>!ce(w,"a, button, summary, .spoiler, video, audio")&&!String(getSelection())&&g.click()),S}var Uo=({link:e,site:t,author:o,day:r,text:n})=>a("div",{class:"mm-said mm-post"},$t({sort:"web",name:t,shown:yt(t),when:r&&ie(r),place:o&&a("span",{class:"at","data-raw":""},o),body:a("p",{},E(n)),acts:a("span",{class:"mm-out"},he(e,l("news.page.open")))})),la=([e,t],{pick:o,finds:r})=>a("a",{href:`#view=flow&find=${e}`,class:"plain",onclick:n=>r?.at.has(e)&&te(n)&&(n.preventDefault(),o(e))},E(t)),pa=({finds:e},{finds:t})=>e.map(([o])=>t?.at.get(o)?.group).find(Boolean)||"",_n=/^\s*```[^\p{L}\p{N}`]*```\s*/u,ta=e=>a("div",{class:"mm-heard",inert:!0},e.message?Fo({...e.message,text:e.message.text.replace(_n,"")}):e.page?Uo(e.page):a("p",{},E(e.what)));function Go(e,t,o){let r=P({...t,chosen:e.id});return a("a",{class:"mm-open",href:xe(r),"data-keep":`open-${e.id}`,onclick:n=>te(n)&&(n.preventDefault(),o.choose(e.id))},E(e.title))}var Yo=e=>a("p",{class:"mm-meta"},a("time",{datetime:e.day},ie(e.day)),$n(e.kind)),Xo=(e,t,o,r="",...n)=>a(e,{class:`mm mm-${t.size}${r}${o.chosen===t.id?" now":""}`,id:`moment-${t.id}`,"data-kind":t.kind,"data-day":t.day},...n),aa=e=>e.kind==="video"&&[e.page?.link,...e.proof.map(({link:t})=>t)].find(t=>/youtu\.?be/.test(t||"")),Zo=(e,t)=>aa(e)&&a("a",{class:t,href:aa(e),target:"_blank",rel:"noopener noreferrer"},l("moments.film"));function Jo(e,t){let{src:o,w:r,h:n}=se(e),i=()=>document.getElementById("picture")?.close();return{id:e.id,src:o,w:r,h:n,name:F(e),about:[sa(e),X(e.picture.from)].filter(Boolean).join(". "),more:()=>[a("p",{class:"said"},a("b",{},E(e.title))," ",a("time",{datetime:e.day},ie(e.day))),a("p",{},E(e.what)),a("p",{class:"mm-links"},a("button",{type:"button",class:"strong",onclick:()=>(i(),t.choose(e.id))},l("moments.read")),Zo(e,"button"))]}}var Qo=(e,t,...o)=>a("button",{type:"button",class:t,"aria-label":l("moments.enlarge",{name:F(e)}),onclick:()=>fe(ea,ea.findIndex(({id:r})=>r===e.id),a)},...o);function zn(e,t,o,r){let n=pa(e,o),i=Qt++%2?" turned":"",s=e.picture&&se(e),m=r>1800?540:430,p=s&&Math.min(m,ct(s)?s.h*Math.max(1,Math.floor(ia/s.h)):s.h*1.6),h=s?Math.round(p*s.w/s.h):560,d=Xo("article",e,t,i,vt(n),a("i",{class:"pin","aria-hidden":"true"}),a("div",{class:"mm-sight"},e.picture?Qo(e,"mm-photo",a("i",{class:"pin","aria-hidden":"true"}),Ce(e,`(max-width: 860px) 88vw, ${r>1800?1e3:700}px`,Qt<3)):ta(e)),a("div",{class:"mm-plate"},Yo(e),a("h4",{},Go(e,t,o)),a("p",{class:"mm-what"},E(e.what)),e.picture&&(e.message||e.page)&&r>cn&&ta(e)));return d.style.setProperty("--most",`${h}px`),d.style.setProperty("--shape",s?String(s.w/s.h):""),d}var er=e=>(e.message?.text||O(E(e.page?.text||e.what))).length,oa=e=>{if(!e.picture)return Math.min(1.7,1.05+er(e)/420);let{w:t,h:o,number:r}=se(e);return r?t/o:e.size==="small"?Math.max(1,Math.min(1.45,t/o)):Math.max(1,Math.min(2,t/o))};function En(e,t,o,r){let n=e.picture&&se(e),i=oa(e),s=n&&(Math.abs(Math.log(n.w/n.h/i))>.12||Math.max(n.w,n.h)<ia),m=s&&pa(e,o),p=Xo("article",e,t,r?" lying":"",n?Qo(e,`mm-face${n.number?" mm-sticker":s?" whole":""}`,vt(m),Ce(e,`(max-width: 860px) 94vw, ${r?660:420}px`)):a("div",{class:`mm-face heard${er(e)<mn?" brief":""}`},ta(e)),a("div",{class:"mm-say"},Yo(e),a("h4",{},Go(e,t,o)),a("p",{class:"mm-what"},E(e.what))));return p.style.setProperty("--a",i.toFixed(3)),p}function On(e,t,o,r){let n=[];for(let i of Oa(e,oa,r,gn,Wo))n.length&&(i.length===1||n.at(-1).length===1)?n.at(-1).push(...i):n.push(i);return n.map(i=>{let s=(r-Wo*(i.length-1))/i.reduce((p,h)=>p+oa(h),0),m=s>xn;return a("div",{class:`mm-row${m?` lies of-${i.length}`:""}`},i.map(p=>En(p,t,o,m)))})}function An(e,t,o,r,n){let i=[],s=[],m=B.moments.filter(p=>p.day.startsWith(e)&&(!o.kind||p.kind===o.kind)).length;for(let p of t)p.size==="turn"?s.push(p):Array.isArray(s.at(-1))?s.at(-1).push(p):s.push([p]);for(let p of s)i.push(Array.isArray(p)?On(p,o,r,n):zn(p,o,r,n));return a("section",{class:"mm-year","data-of":e,"aria-labelledby":`year-${e}`},a("header",{},a("h3",{id:`year-${e}`,tabIndex:-1},e),a("div",{},a("b",{},t.length<m?l("moments.of",{k:t.length,n:q(t.length,"moment"),all:m,alls:q(m,"moment")}):q(t.length,"moment")),ve(`moments.year.${e}`)&&!o.kind&&a("p",{},l(`moments.year.${e}`)))),a("div",{class:"mm-days"},i))}function tr({sort:e,day:t,commit:o,place:r,id:n,told:i,name:s,title:m,line:p,by:h},{live:d}){let u=e==="sign"?d.list[n]?.picture||"stickers.md":s,k=d.list[n]?.symbol||"";return a("article",{class:"mm-new","data-kind":"github"},a("p",{class:"mm-meta"},a("time",{datetime:t},me(t)),a("span",{class:"mm-kind"},we("github"),l("moments.risen")),h.length>0&&a("span",{class:"mm-by","data-raw":""},h.map($=>O(ze($))).join(", "))),a("h4",{},e==="sign"?l(i?"moments.risen.told":"moments.risen.sign",{place:r}):l(`moments.risen.${e}`,{title:m})),e!=="page"&&a("p",{},e==="sign"?l(i?"moments.risen.told.text":"moments.risen.sign.text",{n,symbol:k,place:r}):l("moments.risen.solved.text")),p&&a("blockquote",{class:"original","data-raw":""},p),a("p",{class:"mm-links"},a("span",{class:"mm-out"},he(Sa(o,u),l("news.about.open"))),e==="sign"&&[" ",be(`#view=stickers&at=${_a(r)}`,l("moments.place",{place:r}))]))}function Mn(e,t,o){let r=a("span",{class:"mm-bars","aria-hidden":"true"}),n=Array.from({length:12},(i,s)=>{let m=t[`${e}-${String(s+1).padStart(2,"0")}`]||0,p=m?Math.max(.6,m/o*20):0;return p?`M${s+.12} 20v-${p.toFixed(2)}h.76V20z`:""});return r.innerHTML=`<svg viewBox="0 0 12 20" preserveAspectRatio="none"><path d="${n.join("")}"/><path class="now"/></svg>`,r.bars=n,r}function Tn(e,t,o){let r=e.map(({day:p})=>p.slice(0,4)).sort(),n=Number(r[0]),i=new Date().getFullYear(),s=Math.max(1,...Object.values(t)),m=Object.keys(t).length>0;return a("nav",{class:`mm-years${m?" curve":""}`,"aria-label":l("moments.years")},Array.from({length:i-n+1},(p,h)=>{let d=String(n+h),u=r.filter($=>$===d).length,k=Object.entries(t).reduce(($,[x,y])=>$+(x.startsWith(d)?y:0),0);return a("button",{type:"button","data-year":d,disabled:!u,title:`${d}: ${O(q(u,"moment"))}${k?`, ${O(q(k,"message"))}`:""}`,onclick:()=>o(d)},m&&Mn(d,t,s),a("span",{class:"mm-year-name"},a("b",{},d),u>0&&a("span",{class:"num"},String(u))))}))}var C=()=>document.getElementById("page");function dt(e,t=!1){let o=C(),r=o.querySelector(".mm-band")?.offsetHeight||0,n=e.getBoundingClientRect(),i=t?Math.max(16,(o.clientHeight-r-n.height)/3):16;o.scrollTo({top:o.scrollTop+n.top-o.getBoundingClientRect().top-r-i,behavior:"instant"})}function ar(e){let t=e.querySelector(".mm-years"),o=[...e.querySelectorAll(".mm[data-day]")];if(!t||!o.length)return;let r="",n=0,i=()=>{if(n=0,!t.isConnected)return C().removeEventListener("scroll",s);let m=C().getBoundingClientRect().top+t.offsetHeight+60,p=0,h=o.length-1;for(;p<h;){let g=p+h>>1;o[g].getBoundingClientRect().bottom>m?h=g:p=g+1}let{day:d}=o[p].dataset,u=d.slice(0,7),k=d.slice(0,4);if(u===r)return;let $=r.slice(0,4)!==k;r=u,t.querySelector(".now[d]")?.removeAttribute("d");for(let g of t.children)g.dataset.year===k?g.setAttribute("aria-current","true"):g.removeAttribute("aria-current");let x=t.querySelector("[aria-current]"),y=x.querySelector(".mm-bars");y?.querySelector(".now").setAttribute("d",y.bars[Number(d.slice(5,7))-1]||`M${Number(d.slice(5,7))-.88} 20v-.6h.76V20z`),$&&t.scrollTo({left:x.offsetLeft+x.offsetWidth/2-t.clientWidth/2,behavior:Y()?"instant":"smooth"})},s=()=>n||=requestAnimationFrame(i);C().addEventListener("scroll",s,{passive:!0}),i()}var ge=(e,t,o)=>t.move(P({...e,year:"",chosen:"",...o}));function Ln(e,t){let{moments:o}=B,r=Object.keys(Le).filter(d=>o.some(u=>u.kind===d)),n=o.filter(({size:d})=>d==="turn").length,i=(d,u)=>a("button",{type:"button","data-keep":`kind-${d||"all"}`,"data-kind":d||null,"aria-pressed":String(e.kind===d),onclick:()=>ge(e,t,{kind:e.kind===d?"":d,turns:e.kind===d||!d})},d&&we(d),l(d?`moments.kind.${d}`:"moments.kinds.all"),a("span",{class:"num"},String(u))),s=a("div",{class:"mm-tools",id:"mm-tools",hidden:!Z},a("div",{class:"groups",role:"group","aria-label":l("moments.kinds")},i("",o.length),r.map(d=>i(d,o.filter(u=>u.kind===d).length))),a("button",{type:"button","data-keep":"order",onclick:()=>ge(e,t,{first:!e.first})},l(e.first?"moments.latest":"moments.first"))),m=a("button",{type:"button",class:"quiet","data-keep":"filter","aria-expanded":String(Z),"aria-controls":"mm-tools",onclick:()=>{Z=!Z,s.hidden=!Z,m.setAttribute("aria-expanded",String(Z))}},l("filter")),p=(d,u)=>a("button",{type:"button",class:"chip","aria-label":l("talk.off",{name:O(d)}),onclick:()=>ge(e,t,u)},d," ×");return{keys:a("div",{class:"mm-keys"},e.kind&&p(l(`moments.kind.${e.kind}`),{kind:"",turns:!0}),e.first&&p(l("moments.first"),{first:!1}),!e.kind&&a("button",{type:"button",class:"quiet","data-keep":"size-turns",onclick:()=>ge(e,t,{turns:!e.turns})},e.turns?l("moments.all",{n:o.length}):l("moments.size.turns")),m),box:s}}function qn(e,t){let{moments:o,months:r}=B,n=o.filter(x=>x.id===e.chosen||(!e.turns||x.size==="turn")&&(!e.kind||x.kind===e.kind)),i=e.first?n:[...n].reverse(),s=e.kind?[]:t.risen,m=[...new Set(i.map(({day:x})=>x.slice(0,4)))],p=Ma(e.chosen),h=p<=yn,d=h?p-28:p-2*Math.max(20,Math.min(32,innerWidth*.0165))-38,u=(x,y,g)=>a("a",{class:"quiet",href:xe(x),"data-keep":`view-${y}`,onclick:c=>te(c)&&(c.preventDefault(),t.move(x))},l(`moments.view.${y}`),g);Qt=0,ea=i.filter(({picture:x})=>x).map(x=>Jo(x,t));let k=s.length>0&&a("section",{class:"mm-risen","aria-label":l("moments.risen")},s.slice(0,Yt).map(x=>tr(x,t)),s.length>Yt&&a("p",{},be(xe(qe),l("moments.risen.more",{n:s.length-Yt})))),$=a("div",{class:`mm-history${e.chosen?" chosen":""}`},t.tools.box,a("div",{class:"mm-band"},Tn(o.filter(x=>!e.kind||x.kind===e.kind),r,async x=>{if(!i.some(({day:y})=>y.startsWith(x)))return Te=x,ge(e,t,{turns:!1});e.chosen&&await t.leave(),dt(C().querySelector(`[data-of="${x}"]`)),C().querySelector(`#year-${x}`).focus({preventScroll:!0})})),!e.first&&k,m.map(x=>An(x,i.filter(({day:y})=>y.startsWith(x)),e,t,d)),e.first&&k,a("p",{class:"mm-end"},e.turns?a("button",{type:"button",class:"solid","data-keep":"all",onclick:()=>ge(e,t,{turns:!1})},a("span",{},l("moments.all.long",{n:q(o.length,"moment")}))):a("a",{class:"solid",href:"#view=story"},l("moments.end")),u(mt,"versions"),u(qe,"changes",Se()>0&&a("span",{class:"ct"},l("up.fresh",{n:Se()}))),e.turns&&a("a",{class:"quiet",href:"#view=story"},l("moments.end"))));if(e.chosen){let x=new Set([e.chosen,...B.at.get(e.chosen).led_to,...o.filter(({led_to:y})=>y.includes(e.chosen)).map(({id:y})=>y)]);for(let y of $.querySelectorAll(".mm"))y.classList.toggle("lit",x.has(y.id.slice(7)))}return $}var Jt=e=>Bo.map((t,o)=>e.filter(({size:r})=>Bo.indexOf(r)<=o)).find(t=>t.length>=hn)||e,Cn=/(?<=[.!?»”"])\s+(?=[\p{Lu}\d«“])/u,U=({day:e})=>e.slice(0,4),ra=e=>ue()==="place"&&!!(e.year&&(!e.turns||e.chosen));function In(e,t,o){let{moments:r,months:n}=B,i=Kt(),s=B.at.get(e.chosen),m=[...new Set(r.map(U))].sort(),p=!e.year&&(!!e.kind||!e.turns),h=s&&!e.year?U(s):e.year||m.at(e.first?0:-1),d=i&&!p&&!s&&!e.year,u=(f,z=!0)=>{let I=P({...e,chosen:"",...f});return t.turn(I,z),K("news",{at:I})},k=f=>e.first?f:[...f].reverse(),$=r.filter(f=>p?(!(e.turns||i&&lt&&!e.kind)||f.size==="turn")&&(!e.kind||f.kind===e.kind):U(f)===h),x=p||i||!e.turns?$:Jt($),y=Object.entries(n).reduce((f,[z,I])=>f+(z.startsWith(h)?I:0),0),g=k(Jt($)),c=s||i&&!p&&!d&&(g.find(({picture:f})=>f)||g[0]);t.choose=async f=>{let z=B.at.get(f),I=document.activeElement?.matches(":focus-visible");await(z?u({chosen:f,year:e.year&&U(z)},!c):u({year:p||i?"":h})),C().querySelector(z?"#side-title":i&&!p?`[data-keep="year-${h}"]`:`[data-keep="open-${e.chosen}"]`)?.focus({preventScroll:!0,focusVisible:I})},t.album=k(p||c?r:x).filter(({picture:f})=>f).map(f=>Jo(f,t));let S=f=>({id:f.id,kind:f.kind,datetime:f.day,when:pt(f.day,i&&c?"short":"long"),title:E(f.title),large:f.size==="turn",now:f===c,what:!p&&!i&&e.turns&&yt(X(f.what).split(Cn)[0]),href:xe(P({...e,chosen:f.id})),act:z=>te(z)&&(z.preventDefault(),t.choose(f.id))}),w=Object.keys(Le).map(f=>[f,r.filter(z=>z.kind===f).length]).filter(([,f])=>f),v=f=>()=>u({kind:f,turns:!1,year:""}),M=e.kind?l(`moments.kind.${e.kind}`):l("moments.every"),N={shown:Z,words:l("filter"),act:()=>(Z=!Z,K("news",{})),keys:[{name:"all",words:l("moments.kinds.all"),sum:r.length,on:p&&!e.kind,act:v("")},...w.map(([f,z])=>({name:f,words:l(`moments.kind.${f}`),sign:we(f),sum:z,on:e.kind===f,act:v(f)}))],order:{name:"order",words:l(e.first?"moments.latest":"moments.first"),act:()=>u({first:!e.first,year:p?"":h},!1)}},le=(f,z,I,pe)=>a("a",{href:f,onclick:pe&&(_=>te(_)&&(_.preventDefault(),pe()))},z,I),da=(f,z,I)=>le(xe(f),l(`moments.view.${z}`),I,()=>t.move(f)),Ie=(f,z,I)=>J("board-key",()=>u(z,I),f),ht=()=>Ie(l("moments.all",{n:r.length}),{kind:"",turns:!1,year:""}),ft=c?.story&&St[_t(c.day)],ir=i?p&&!e.kind?J("board-key",()=>(lt=!lt,K("news",{})),lt?l("moments.all",{n:r.length}):l("moments.size.turns")):ht():c?c.finds.length?J("board-key",`#view=flow&find=${c.finds[0][0]}`,l("moments.finds")):J("board-key",`#view=story${ft?`&at=${ft}`:""}`,l(ft?"moments.story.part":"moments.end")):p?e.kind?ht():Ie(l("moments.size.turns"),{turns:!0,year:Gt()}):x.length<$.length?Ie(l("moments.all",{n:$.length}),{turns:!1,year:h},!1):!e.turns&&Jt($).length<$.length?Ie(l("moments.size.turns"),{turns:!0,year:h},!1):ht(),sr=c?r.indexOf(c):-1,D=f=>c&&r[sr+f],ma=(f,z)=>D(f)&&a("button",{type:"button","data-keep":`event-${z}`,title:F(D(f)),onclick:()=>t.choose(D(f).id)},f<0&&a("i",{"aria-hidden":"true"},"‹ "),l(`moments.${z}`),f>0&&a("i",{"aria-hidden":"true"}," ›")),ut=[da(mt,"versions"),da(qe,"changes",Se()>0&&a("span",{class:"ct"},l("up.fresh",{n:Se()})))],ca=(f,z)=>Object.assign(J(`event-${z}`,()=>t.choose(D(f).id),f<0&&a("i",{"aria-hidden":"true"},"‹ "),l(`moments.${z}`),f>0&&a("i",{"aria-hidden":"true"}," ›")),{disabled:!D(f),title:D(f)?F(D(f)):""}),lr=!s&&!e.kind&&t.risen.length>0&&(p||h===m.at(-1))&&a("details",{class:"yr-new"},a("summary",{},l("moments.risen"),`: ${t.risen.length}`),t.risen.map(f=>tr(f,t))),ha=c?[()=>t.choose(""),p?M:l(i?"year.any":"moments.every.year",{year:h})]:p?[()=>u({kind:"",turns:!0,year:i?"":Gt()}),l(i?"year.any":"moments.by_year")]:["#view=more",l("view.more")];if(!p&&(fo(h)||ra(e)))return pr();function pr(){let f={m2016_07_ford:{src:gt("ford_text-large"),w:2400,h:1566,about:F(B.at.get("m2016_07_ford"))},m2017_08_17:null,m2018_05_world_map:null,m2022_04_24:null,m2023_01_terminal:null,m2023_10_21:{src:G["place-year-lever"],w:1920,h:1080}},z=_=>Object.hasOwn(f,_.id)?f[_.id]:_.picture&&se(_);t.album=t.album.filter(_=>f[_.id]!==null).map(_=>f[_.id]?{..._,...f[_.id]}:_);let I=_=>_&&{...S(_),image:z(_)?.src,title:F(_),short:pt(_.day),when:pt(_.day)},pe=c&&z(c);return xo({name:l("view.news"),year:h,rows:$.map(I),say:ve(`moments.year.${h}`)&&O(l(`moments.year.${h}`)),listed:!e.turns,list:()=>u({turns:!1,year:h}),home:()=>u({turns:!0,kind:"",year:""}),shut:()=>c?t.choose(""):u({turns:!0,year:h}),doors:[a("button",{type:"button","data-keep":"all",onclick:()=>u({kind:"",turns:!1,year:""})},l("moments.every")),...ut],years:m.map(_=>({year:_,list:()=>u({year:_,turns:!1,kind:""}),count:q(r.filter(de=>U(de)===_).length,"moment"),act:()=>u({kind:"",turns:e.turns||!!c,year:_})})).map(_=>({..._,title:`${_.year}: ${O(_.count)}`})),open:c&&{id:c.id,title:F(c),when:ie(c.day),long:pt(c.day),day:c.day,what:E(c.what),changed:E(c.changed),picture:pe?.src,dots:pe&&ct(pe),enlarge:l("moments.enlarge",{name:F(c)}),look:()=>fe(t.album,t.album.findIndex(({id:_})=>_===c.id),a),ways:[c.finds.length>0&&[`${O(l("moments.finds"))}: `,...c.finds.flatMap((_,de)=>[de?", ":"",la(_,t)])],c.proof.length>0&&[`${O(l("moments.proof"))}: `,...c.proof.flatMap(({link:_,message:de,text:fa},dr)=>[dr?", ":"",de?be(`#view=messages&at=${de}`,E(fa)):he(_,E(fa))])]].filter(Boolean)},next:I(D(1)),before:I(D(-1)),step:_=>D(_)&&t.choose(D(_).id)},o)}return jo({view:P({...e,year:p||d?"":h,chosen:c?.id}),list:P({...e,year:p||d?"":h,chosen:""}),about:l("moments.shelf"),doors:ut,steps:[ca(-1,"earlier"),ca(1,"later")],lit:d?"":c?U(c):p&&x.length?U(k(x)[0]):h,long:p,page:l("view.news"),name:p?M:h,years:m.map(f=>({name:f,count:O(q(r.filter(z=>U(z)===f).length,"moment"))})).map(({name:f,count:z})=>({year:f,count:z,title:`${f}: ${z}`,say:ve(`moments.year.${f}`)&&l(`moments.year.${f}`),act:()=>u({kind:"",turns:!0,year:f},d||i&&p)})),notes:[q(p?x.length:$.length,"moment"),!p&&y>0&&q(y,"message")].filter(Boolean).join(", "),say:!p&&ve(`moments.year.${h}`)&&l(`moments.year.${h}`),filter:N,risen:lr,groups:p?[...new Set(k(x).map(U))].map(f=>({year:f,name:f,rows:x.filter(z=>U(z)===f)})).map(f=>({...f,rows:k(f.rows).map(S)})):[{year:h,rows:k(x).map(S)}],prints:i||p||c||!e.turns?[]:k(x).filter(f=>f.picture).slice(0,4).map(f=>({...S(f),picture:Ce(f,"300px",!0)})),end:a("p",{},a("a",{href:"#view=story"},l("moments.end"))),open:c&&or(c,e,t),step:f=>D(f)&&t.choose(D(f).id),close:(c||i&&p)&&ha[0],button:ir,tools:c?[ma(-1,"earlier"),ma(1,"later")]:ut,back:ha},o)}Na(()=>C().querySelector(".page-news")&&C().checkVisibility()&&C().dataset.page==="news"&&(rt()||C().querySelector("[data-room=news]"))&&K("news",{}));function or(e,t,o){let{moments:r,at:n}=B,i=r.indexOf(e),s=y=>r[i+y]&&(()=>o.choose(r[i+y].id)),m=pa(e,o),p=e.story&&St[_t(e.day)],h=e.led_to.map(y=>n.get(y)).filter(Boolean).sort((y,g)=>y.day.localeCompare(g.day)),d=e.finds.map(([y])=>o.finds?.at.get(y)).filter(Boolean),u=[...e.by,fn[e.where]].filter(Boolean),k=e.picture&&se(e),$=F(e),x=k&&a("figure",{class:"side-shot"},a("button",{type:"button","aria-label":l("moments.enlarge",{name:$}),style:`width: ${Math.round(Math.min(k.w*(ct(k)?1.5:1.4),420*k.w/k.h))+12}px`,onclick:()=>o.album?fe(o.album,o.album.findIndex(({id:y})=>y===e.id),a):fe([{src:k.src,w:k.w,h:k.h,name:$,about:[sa(e),X(e.picture.from)].filter(Boolean).join(". ")}],0,a)},Ce(e,"560px",!0)),a("figcaption",{class:"note"},E(e.picture.from)));return Be({back:[l("view.news"),()=>o.choose("")],title:$,prev:[l("moments.earlier"),r[i-1]&&F(r[i-1]),s(-1)],next:[l("moments.later"),r[i+1]&&F(r[i+1]),s(1)],close:()=>o.choose(""),label:l("moments.close")},a("div",{class:"side-top"},a("h2",{id:"side-title",tabIndex:-1},E(e.title)),We(e.id),a("p",{},a("b",{"data-kind":e.kind},we(e.kind),l(`moments.kind.${e.kind}`)),a("time",{datetime:e.day},ie(e.day)))),x,a("p",{class:"side-lead"},E(e.what)),aa(e)&&a("p",{},Zo(e,"solid")),a("h3",{},l("moments.changed")),a("p",{},E(e.changed)),e.steps?.length>0&&[a("h3",{},l("moments.steps")),a("ol",{class:"mm-steps"},e.steps.map(y=>a("li",{},E(y))))],e.message&&[a("h3",{},l("moments.chat")),Fo(e.message,e.picture?.key)],e.page&&[a("h3",{},l("moments.post")),Uo(e.page)],p&&a("p",{},be(`#view=story&at=${p}`,l(e.kind==="solved"?"moments.story":"moments.story.part"))),h.length>0&&[a("h3",{},l("moments.led")),a("ul",{class:"side-ways"},h.map(y=>a("li",{},a("a",{href:xe(P({...t,kind:"",turns:!1,chosen:y.id})),onclick:g=>te(g)&&(g.preventDefault(),o.choose(y.id))},y.picture?Ce(y,"84px"):a("i",{},we(y.kind)),a("span",{},a("b",{},E(y.title)),a("span",{},ie(y.day)))))))],e.finds.length>0&&[a("h3",{},l("moments.finds")),d.length?a("div",{class:"rows"},d.map(y=>_e(y,{pick:o.pick}))):a("p",{class:"side-out"},e.finds.map(y=>la(y,o)))],a("h3",{},l("moments.proof")),a("div",{class:"side-out"},e.proof.map(({link:y,message:g,text:c})=>g?be(`#view=messages&at=${g}`,E(c)):a("span",{class:"out"},he(y,E(c))))),u.length>0&&a("p",{class:"side-who"},a("b",{},l("moments.by"))," ",a("span",{"data-raw":""},u.map(y=>O(ze(y))).join(", "))))}var rr=[["solved",({kind:e})=>e==="solved"],["found",({kind:e,state:t})=>e==="new"&&t==="found"],["heard",({kind:e,state:t})=>e==="new"&&t==="reported"],["page",({kind:e})=>e==="page"],["symbol",({kind:e})=>e==="symbol"||e==="piece"],["lost",({kind:e,state:t})=>e==="new"&&t==="lost"],["owner",({kind:e,state:t})=>e==="new"&&t==="unknown"],["photo",({kind:e})=>e==="picture"],["changed",({kind:e})=>["text","rewritten","opened"].includes(e),({name:e})=>e],["dropped",({kind:e})=>e==="dropped"],["moved",({kind:e})=>["state","settled","gone"].includes(e)],["added",({kind:e})=>e==="update"],["talk",({kind:e})=>e==="talk"],["reply",({kind:e})=>e==="reply"],["file",({kind:e})=>e==="files"]],Nn=(e,t)=>t?new Set(e.map(t)).size:e.reduce((o,{count:r=1})=>o+r,0);function jn({source:e,items:t}){if(e==="github"){let i=rr.map(([m,p,h])=>[m,Nn(t.filter(p),h)]).filter(([,m])=>m),s=i.slice(Do).reduce((m,[,p])=>m+p,0);return`${i.slice(0,Do).map(([m,p])=>O(q(p,`up.${m}`))).join(", ")}${s?` ${O(l("news.and",{n:s}))}`:""}`}let o=t.filter(({page:i})=>!i),r=t.length-o.length,n=new Set(o.flatMap(({finds:i})=>i)).size;return o.length===1&&!r?X(o[0].text):[n&&O(q(n,"up.find")),!n&&o.length>0&&O(q(o.length,"up.other")),r&&O(q(r,"up.page_of_map"))].filter(Boolean).join(", ")}function Rn({page:e,finds:t,text:o},{finds:r,pick:n,go:i}){if(e)return a("li",{class:"up-item upkeep"},a("button",{type:"button",class:"plain",onclick:()=>i(e)},Ot[e]?l(Ot[e].title):e),a("span",{class:"note"},E(o)));let s=t.map(h=>r?.at.get(h)).filter(Boolean),m=()=>a("div",{class:"rows"},s.map(h=>_e(h,{pick:n})));if(s.length<2)return a("li",{class:"up-item"},a("p",{},E(o)),s.length>0&&m());let p=a("details",{},a("summary",{},l("up.show",{n:q(s.length,"find")})));return p.addEventListener("toggle",()=>p.children.length<2&&p.append(m())),a("li",{class:"up-item"},a("p",{},E(o)),p)}function Dn({source:e,items:t},o){let r=s=>e==="github"?ka(s,s.commit,o.sticker):Rn(s,o),n=a(e==="github"?"div":"ul",{class:e==="github"?"":"up-items"},t.slice(0,st).map(r)),i=t.length>st&&a("button",{type:"button",class:"more",onclick:()=>{let s=n.children.length;n.append(...t.slice(st).map(r)),i.remove(),n.children[s].querySelector("button, a, summary")?.focus()}},l("more",{n:t.length-st}));return[n,i].filter(Boolean)}var Ho=e=>rr.findIndex(([,t])=>t(e)),Bn={stickers:({source:e},t)=>e==="github"&&wt(t),texts:({source:e},t)=>e==="github"&&!wt(t),map:({source:e})=>e==="map"};function nr(e,t){let{live:o}=t,r=va(),n=c=>t.move(P({...e,sort:c})),i=r.map(c=>e.sort?{...c,items:c.items.filter(S=>Bn[e.sort](c,S))}:c).filter(({items:c})=>c.length).map(c=>c.source==="github"?{...c,items:[...c.items].sort((S,w)=>Ho(S)-Ho(w))}:c),s=i.findLastIndex(De),m=i.slice(0,ne),p=r.find(({source:c})=>c==="github")?.day,h=c=>{let S=`up-${c.source}-${c.day}`,w=a("div",{class:"up-body",id:`${S}-more`,hidden:!0}),v=N=>{N&&!w.firstChild&&w.append(...Dn(c,t)),w.hidden=!N,M.setAttribute("aria-expanded",String(N)),N?Zt.add(S):Zt.delete(S)},M=a("button",{type:"button",class:"up-row","data-keep":S,"aria-expanded":"false","aria-controls":w.id,onclick:()=>v(w.hidden)},a("span",{class:"what"},a("b",{},l(`up.${c.source}`))," ",jn(c)),(c.by.length>0||De(c))&&a("span",{class:"when"},De(c)&&a("b",{class:"fresh-mark"},l("news.mark")),c.by.length>0&&a("span",{"data-raw":""},c.by.map(N=>O(ze(N))).join(", "))));return Zt.has(S)&&v(!0),a("article",{class:"up"},M,w)},d=a("button",{type:"button",class:"more",onclick:()=>{let c=ne;ne+=Me,t.again().then(()=>C().querySelectorAll(".up-row")[c]?.focus())}},l("more",{n:Math.min(Me,i.length-ne)})),u=a("details",{class:"fold",open:!!t.desk},a("summary",{},l("journal.title"))),k=a("p",{class:"note"});u.addEventListener("toggle",async()=>{if(u.children.length>1||!t.finds)return;let{journal:c}=await (import("./chunk-5e61d4ec.js").catch(()=>{}),import("./chunk-16672102.js").catch(()=>{}),import("./chunk-a71213f6.js").catch(()=>{}),import("./evidence-4ad83d32.js"));u.append(a("div",{class:"news-journal"},c(t)))}),ja().then(({waiting:c=0})=>c&&k.append(...a("span",{},l("news.review",{n:c})).childNodes));let $=a("div",{});setTimeout(()=>Ra($));let x=m.reduce((c,S,w)=>(S.day!==m[w-1]?.day&&c.push([S.day,[]]),c.at(-1)[1].push(h(S),w===s&&i.length>s+1&&a("p",{class:"up-seen"},a("span",{},l("up.seen")))),c),[]),y=a("div",{class:"mm-by-day"},a("div",{class:"groups",role:"group","aria-label":l("up.sorts")},["",...na].map(c=>a("button",{type:"button","data-keep":`sort-${c||"all"}`,"aria-pressed":String(e.sort===c),onclick:()=>(ne=Me,n(c))},l(`up.sort.${c||"all"}`)))),$,m.length?x.map(([c,S])=>a("section",{class:"mm-day"},a("h3",{},me(c)),a("div",{},S))):a("p",{class:"note"},l("up.none")),i.length>ne&&d),g=a("aside",{class:"mm-beside"},o?a("p",{},l("up.about",{day:me(p)})," ",he(o.source,l("news.about.open"))):a("p",{role:"status"},l("up.off")," ",a("button",{type:"button",class:"plain",onclick:()=>t.again()},l("error.again"))),k,u,ba&&a("p",{},a("a",{href:"feed.xml",target:"_blank"},l("moments.feed"))));return t.desk?{list:y,beside:g}:a("div",{class:"mm-stream"},y,g)}function Wn(e,t){let{list:o,beside:r}=nr(e,{...t,desk:!0}),n=["",...na],i=s=>{let m=n.at((n.indexOf(e.sort)+s)%n.length);return[O(l(`up.sort.${m||"all"}`)),()=>(ne=Me,t.move(P({...e,sort:m})))]};return He("changes",{spot:e.sort||"all",big:o,side:[a("header",{class:"page-head"},a("h2",{id:"page-title",tabIndex:-1},l("moments.view.changes")),a("p",{class:"said"},l("moments.about.changes"))),r],back:[O(l("view.news")),"#view=news"],prev:i(-1),next:i(1),large:[O(l("moments.view.versions")),"#view=news&at=versions"],steps:[O(l("view.story")),"#view=story"]})}async function Os({at:e,turn:t,go:o,returned:r,...n}){let[{moments:i,at:s},m]=await Promise.all([vn(),Xt?Promise.resolve(Xt):to().then(v=>Xt=v).catch(()=>[]),Promise.race([wa(),wn(ln)])]),p=$a(),h=Ja(p,i).sort((v,M)=>M.day.localeCompare(v.day)||Ro.indexOf(v.sort)-Ro.indexOf(M.sort)),d=kn(e,s),u=P(d),k=Q!==null&&Q!==u,$=Q===null||!C().querySelector(".page-news"),x=d.version&&m.find(({id:v})=>v===d.version),y=d.changes?"changes":d.versions?"versions":"moments",g={...n,live:p,go:o,risen:h,rows:m,whenOf:ie,findLink:la,again:()=>K("news",{})};if(g.move=v=>(Ae.set(Q,C().scrollTop),t(v),K("news",{at:v})),g.leave=()=>{let v=P(d.versions?{...d,version:""}:{...d,chosen:""});return t(v),La(()=>K("news",{at:v}))},g.choose=async v=>{let M=P(d.versions?{...d,version:v}:{...d,chosen:v}),N=d.chosen||d.version;t(M),await qa({find:()=>document.getElementById(d.versions?`version-${v||N}`:`moment-${v||N}`),change:()=>K("news",{at:M}),bring:le=>dt(le,!0)})},g.tools=y==="moments"&&!ye&&Ln(d,g),y==="moments"&&!ye&&(rt()||ra(d))){let v=In(d,{...g,turn:t},C());return Q=u,Oe="",e&&!u&&n.unknown?.(),kt(v,()=>ra(d)||rt()||K("news",{})),v}if(d.versions&&Et("versions")){let v=await so(m,x,g);return Q=u,Oe="",(e&&!u||d.version&&!x)&&n.unknown?.(),v}if(d.changes&&Et("changes")){let v=Wn(d,g);return Q=u,Oe="",bt(),r?.(),v}d.year&&d.turns&&!i.some(({day:v,size:M})=>M==="turn"&&v.startsWith(d.year))&&(d.turns=!1),d.year&&!d.chosen&&($||k)&&(Te=d.year);let c=d.changes?nr(d,g):d.versions?await io(m,x,g):ye?a("div",{class:"trouble",role:"status"},a("p",{},l("moments.off")),a("button",{type:"button",onclick:()=>g.again()},l("error.again"))):qn(d,g),S=d.changes||ye?null:x?Mt(x,m,g):d.chosen&&or(s.get(d.chosen),d,g);Q=u,(e&&!u||d.version&&!x)&&n.unknown?.();let w=Oe;return Oe=d.version||d.chosen,d.changes&&(bt(),r?.()),setTimeout(()=>Ta()?!d.changes&&!d.versions&&ar(c):Hn(c,d,{place:u,moved:k,first:$,before:w})),kt(c,()=>!d.changes&&!d.versions&&K("news",{})),Aa(a("div",{class:`wall of-${y}`},a("div",{class:"front"},a("header",{class:"page-head"},a("h2",{id:"page-title",tabIndex:-1},l(y==="moments"?"view.news":`moments.view.${y}`)),a("p",{},l(`moments.about.${y}`))),g.tools?.keys),c),S)}function Hn(e,t,{place:o,moved:r,first:n,before:i}){if(!e.isConnected)return;!t.changes&&!t.versions&&ar(e);let s=Te&&e.querySelector(`[data-of="${Te}"]`);if(Te="",s)return dt(s);let m=document.getElementById(t.version?`version-${t.version}`:`moment-${t.chosen}`)||!n&&i&&document.getElementById(t.versions?`version-${i}`:`moment-${i}`);(n||r)&&Ae.has(o)?(C().scrollTop=Ae.get(o),Ae.delete(o)):m&&(n||r)?dt(m,!0):r&&(C().scrollTop=0),e.addEventListener("click",p=>p.target.closest('a[href^="#"]')&&Ae.set(o,C().scrollTop),!0)}export{Os as news};
