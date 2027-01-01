import{a as d}from"./chunk-ba356155.js";import{_49_b as p}from"./shared-bc714f02.js";import{_15_b as o}from"./app-bc714f02.js";import{_11_fa as n}from"./app-bc714f02.js";import{_13_c as r,_13_d as s}from"./app-bc714f02.js";var l=`@layer parts{/* The tab Stickers and the ideas about the signs: at the right the grid made of the real stickers, at the left the photo with the field, or what was opened. sticker_wear.js puts these rules on. */
body:is([data-view=stickers], [data-view=theories]) #page { background: none; --high: var(--page-high, calc(100dvh - var(--top) - var(--foot))); }
body[data-view=theories] #page .sheet-page { padding: 0; }
.sheet-page:is(.page-stickers, .page-theories) { display: block; max-width: none; padding: 0; }
.st-wait { max-width: 46rem; padding: var(--s6) var(--pad); display: grid; gap: var(--s4); }
.st-board { --rest: 212px; --cell: clamp(30px, min(calc((var(--high) - var(--rest)) / 12 - 4px), calc((100vw - 620px) / 9 - 4px)), 96px); display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: start; }
.theory-board { grid-template-columns: minmax(0, 1fr) var(--side); }
:where(.st-board, .st-cloth) p { margin: 0; }

.sym { display: inline-block; flex: none; width: 1.4rem; height: 1.4rem; }
.sym svg { display: block; width: 100%; height: 100%; fill: currentColor; }

/* ---- a box on the ground ---- */
.st-part { position: relative; min-width: 0; background: var(--page); box-shadow: var(--shade); }
.sheet-page .st-part > h3 { display: flex; align-items: center; gap: var(--s3); min-height: 44px; margin: 0; padding: 0 14px; background: var(--page2); font: 750 var(--t5)/1 var(--head); }
.st-part > h3 > small { margin-left: auto; font: 500 var(--t1)/1.2 var(--sans); color: var(--soft); }
.st-body { padding: 14px; }
.hand-sign { flex: none; display: inline-grid; }
.hand-sign svg { display: block; }
.st-part > h3 > .press-hint { display: flex; align-items: center; gap: 6px; font-weight: 600; color: var(--ink); }

/* ---- left: the photo, what the stickers are, the number of the visitor ---- */
.st-left { position: sticky; top: 0; isolation: isolate; display: grid; align-content: end; justify-items: start; gap: clamp(14px, 2.4vh, 26px); height: var(--high); padding: 0 clamp(24px, 3.6vw, 72px) clamp(26px, 5vh, 56px); background: var(--page); overflow: hidden; }
.st-scene { position: absolute; z-index: -1; inset: 0; background: var(--night) center / contain no-repeat; }
.st-scene::after { content: ''; position: absolute; inset: 0; background: linear-gradient(transparent 34%, color-mix(in srgb, var(--page) 88%, transparent) 62%, var(--page) 76%); }
.st-words { display: grid; gap: clamp(10px, 1.6vh, 18px); max-width: 44rem; }
.sheet-page .st-words h2 { font: var(--page-name); outline: none; text-wrap: balance; }
.st-words p { max-width: 36em; font-size: clamp(var(--px17, 17px), 1.02vw, 20px); line-height: 1.5; text-wrap: pretty; }










/* ---- right: the grid in full height, above it what a press does and the three signs, below it two ways on ---- */
.st-sheet { align-self: center; display: grid; justify-items: stretch; gap: 10px; margin: 14px clamp(14px, 3.6vw, 90px); padding: 12px 14px 14px; }
.st-bar { display: flex; align-items: center; justify-content: space-between; gap: var(--s3); min-height: 36px; }
.press-hint { display: flex; align-items: center; gap: 8px; font-size: var(--px16, 16px); font-weight: 600; line-height: 1.25; }
.st-bar .quiet { flex: none; min-height: 36px; padding: 0 14px; font-weight: 600; }
.st-bar .quiet[aria-expanded=true] { background: var(--ink); color: var(--page); }
.st-signs { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px; margin: 0; padding: 0; list-style: none; }
.st-signs .st-key { min-height: 36px; padding: 3px 8px 3px 3px; gap: 8px; font-size: var(--px16, 16px); }
.st-signs .st-key b { font-size: 1em; } .st-signs .st-key .num { font: 500 1em/1 var(--sans); font-variant-numeric: tabular-nums; }
.st-signs .st-mini.flat { width: 18px; height: 18px; }
.st-sheet .cells { display: grid; grid-template-columns: repeat(9, var(--cell)); justify-content: center; gap: 4px; }
.st-sheet .letter { height: 22px; display: grid; place-items: center; padding: 0; font: 700 1.1rem/1 var(--head); color: var(--soft); }
.st-sheet .letter.now { color: var(--ink); }
.cells:not([data-mode=piece]) > .letter, .cells:not([data-mode=count]) .cell-many { display: none; }
.st-sheet .st-hunt { min-height: 36px; justify-content: center; font-weight: 700; }
.rm[data-room=stickers] .rs-sheet .rs-doors:has(.st-hunt) { display: flex; flex-wrap: wrap; gap: 0 1em; }
.rm[data-room=stickers][data-style=office] .rs-sheet:has(.st-hunt) { gap: 0.22em; }
.rm[data-room=stickers][data-style=office] .rs-sheet:has(.st-hunt) .rs-words { gap: 0.2em; }
.rm[data-room=stickers][data-style=office] .rs-sheet:has(.st-hunt) .rs-words h2 { font-size: 1.85em; }
.rm[data-room=stickers][data-style=office] .rs-sheet:has(.st-hunt) .rs-doors button { min-height: 25px; line-height: 1.12; }
.rs-doors:has(.st-hunt) { display: flex; flex-wrap: wrap; gap: 0 1.4em; align-items: center; }
.rs-doors .st-hunt, .st-sheet .st-hunt { font: 800 1.8em/1.06 var(--head); text-decoration: underline; text-underline-offset: 0.13em; }
.rm[data-room=stickers][data-style=place] .rs-sheet .rs-doors .st-hunt { flex-basis: 100%; justify-content: start; }
.rm[data-room=stickers][data-style=office] .rs-sheet .rs-doors:has(.st-hunt) { gap: 0 0.65em; }
.rm[data-room=stickers][data-style=office] .rs-sheet .rs-doors .st-hunt { font-size: 1.55em; }
.rm[data-room=stickers][data-style=office] .rs-sheet .rs-doors .st-hunt + button { font: 650 1.25em/1.1 var(--head); }
.rm[data-room=stickers][data-style=office] .rs-sheet:has(.st-hunt) .rs-words p { line-height: 1.21; }

.rm[data-room=stickers][data-style=office] .rs-sheet:has(.st-hunt) .rs-doors { line-height: 1.1; }
.rm[data-room=stickers][data-style=office] .rs-sheet:has(.st-hunt) .st-key { min-height: 30px; }
.rm[data-room=stickers][data-style=office] .rs-sheet:has(.st-hunt) .rs-doors button + button { min-height: 21px; }
.st-doors { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.st-door { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 44px; padding: 5px 12px 5px 14px; background: var(--page2); font-size: var(--px16, 16px); font-weight: 600; line-height: 1.15; text-align: left; }
.st-door:hover:where(:not([data-selection])) { background: var(--page3); } .st-door svg { flex: none; color: var(--soft); }
.st-door[aria-expanded=true] { background: var(--ink); color: var(--page); }
.st-board .cell { position: relative; display: block; isolation: isolate; width: var(--cell); height: var(--cell); min-width: 0; min-height: 0; padding: 0; border: 0; border-radius: 0; background: var(--paper); color: var(--paper-ink); line-height: 1; transition: transform var(--quick); }
.st-board .cell:is(.empty, .heard) { background: color-mix(in srgb, var(--ink) 4%, transparent); box-shadow: inset 0 0 0 1px var(--line); color: var(--soft); }
.st-board .cell.heard { box-shadow: none; outline: 2px dashed var(--field); outline-offset: -2px; }
.st-face { position: absolute; inset: 0; background: var(--faces) 0 0 / 1200% 900%; }
.st-face.drawn { display: grid; place-items: center; background: var(--paper); }
.st-face.drawn .sym { width: 58%; height: 58%; }
.painted { background: var(--paint) !important; color: var(--paint-ink) !important; }
.painted > .st-face:not(.drawn) { mix-blend-mode: multiply; filter: grayscale(1) contrast(1.12); }
.painted.deep > .st-face:not(.drawn) { mix-blend-mode: screen; filter: grayscale(1) invert(1) contrast(1.12); }
.painted > .st-face.drawn { background: none; }
.lined { --pale: color-mix(in srgb, var(--paint) 16%, transparent); --stripe: color-mix(in srgb, var(--paint) 42%, transparent); background: repeating-linear-gradient(135deg, var(--stripe) 0 0.24em, var(--pale) 0.24em 0.68em) !important; }
.st-board .cell.heard.lined .cell-n, .rs-wall .cell.heard.lined .cell-n { background: #151619; padding-inline: .12em; color: #fff; text-shadow: 0 0 2px #000, 0 0 3px #000; }
.st-board .cell.heard.lined { color: var(--ink); outline-color: color-mix(in srgb, var(--paint) 78%, var(--ink)); }
@media (max-width: 600px) {
  .st-sheet .cell.known .cell-n { display: block; inset: auto 0 0; padding: 1px 0; text-align: center; font-size: var(--px12, 12px); color: #fff; background: #161718; line-height: 1; }
  .st-sheet .cell.known .st-face { inset: 0 0 13px; translate: none; margin: auto; height: calc(100% - 13px); max-width: 100%; }
}
.cell-n { position: absolute; left: 5px; top: 4px; letter-spacing: -0.02em; font: 650 max(var(--px13, 13px), 0.76rem)/1 var(--sans); font-variant-numeric: tabular-nums; }
.cell-many { position: absolute; right: 4px; top: 4px; letter-spacing: -0.04em; font: 650 max(var(--px13, 13px), 0.76rem)/1 var(--sans); }
.st-sheet .cell { container-type: size; }
.st-sheet .cell:is(.empty, .heard) .cell-n { inset: 0; display: grid; place-items: center; font-weight: 500; letter-spacing: 0; } .st-sheet .known .cell-n { display: none; }
.st-sheet .cell-many { right: 3px; top: 3px; padding: 1px 3px; background: var(--paint, var(--paper)); }
.st-board .cell .sym { position: absolute; inset: 24%; width: auto; height: auto; }
.st-board .cell .st-face .sym { position: static; width: 58%; height: 58%; }
.st-board button.cell:is(:hover:where(:not([data-selection])), :focus-visible:where(:not([data-selection]))) { z-index: 4; transform: scale(1.14); }
.st-board .cell.dim { opacity: 0.16; }
.st-board .cell[aria-current], .st-board .cell.heard.lined[aria-current] { z-index: 5; opacity: 1; outline: 3px solid var(--ink); outline-offset: 2px; }
.st-board .cell .pin { left: 50%; top: -3px; }

/* ---- colours and legend ---- */

.quiet[aria-pressed=true] { background: var(--ink); color: var(--page); }



.st-key { flex: 1; display: flex; align-items: center; gap: 10px; min-height: 40px; padding: 4px; border: 0; background: none; text-align: left; line-height: 1.15; }
.st-key[aria-pressed=true] { background: none; color: var(--ink); box-shadow: 0 0 0 2px var(--ink); }
.st-key b { display: block; font-size: 0.93rem; font-weight: 650; }
.st-key b::first-letter { text-transform: uppercase; }
.st-key .num { font: 750 1.4rem/1 var(--head); color: var(--soft); }
.st-mini { position: relative; isolation: isolate; flex: none; display: grid; place-items: center; width: 30px; height: 30px; background: var(--paper); color: var(--paper-ink); }
.st-mini .sym { width: 74%; height: 74%; }
.sign .st-mini { width: 48px; height: 48px; margin-right: 6px; }
.st-mini.flat { background: var(--paint); }
.st-mini.empty { background: color-mix(in srgb, var(--ink) 4%, transparent); box-shadow: inset 0 0 0 1px var(--field); }
.st-mini.heard { background: none; color: var(--soft); outline: 2px dashed var(--field); outline-offset: -2px; }
.st-mini.heard.lined { color: var(--ink); outline-color: color-mix(in srgb, var(--paint) 78%, var(--ink)); }
.swatch { flex: none; display: inline-block; width: 1rem; height: 1rem; border-radius: 50%; background: var(--paint); }
.swatch.lined { background: linear-gradient(135deg, var(--paint) 30%, var(--page) 31% 44%, var(--paint) 45% 58%, var(--page) 59% 72%, var(--paint) 73%) !important; }
.swatch.none { background: linear-gradient(135deg, var(--page) 44%, var(--ink) 45% 55%, var(--page) 56%); }





.st-row { display: flex; flex-wrap: wrap; gap: 6px; }

















/* ---- one idea as a card ---- */
.theory { display: flex; flex-direction: column; align-items: stretch; min-width: 0; min-height: 0; padding: 0; border: 0; border-radius: 0; background: var(--page); color: var(--ink); box-shadow: var(--shade); text-align: left; transition: transform var(--calm); }
.theory .theory-pic { flex: 1 1 auto; min-height: 0; padding: 9px; border-bottom: 5px solid var(--weight); }
.theory .theory-name { flex: none; padding: 7px 10px 9px; }
.theory .theory-name > b { display: block; font-size: 0.9rem; font-weight: 650; line-height: 1.24; text-wrap: pretty; }
.theory .theory-name > span { display: block; margin-top: 6px; font-size: 0.88rem; line-height: 1.36; color: var(--soft); }
[data-weight] { --weight: var(--closed); } [data-weight=open] { --weight: var(--open); } [data-weight=refuted] { --weight: var(--refuted); }

/* ---- drawings: the signs keep their colours in both themes, the ground, the empty places and the words change ---- */
.theory-pic { display: grid; place-items: center; background: var(--tray); --words: var(--ink); }
.theory-pic > svg { display: block; width: 100%; height: 100%; min-width: 0; min-height: 0; }
.d-known, .d-paper { fill: #e7e5df; } .d-print { fill: #12181a; } .d-empty { fill: var(--hole); stroke: var(--hole-line); stroke-width: 0.03; } .d-asked { fill: light-dark(#eccfcf, #43191d); stroke: var(--thread); stroke-width: 0.07; }
.d-frame { fill: none; stroke: var(--thread); stroke-width: 0.11; } .d-red { fill: var(--thread); } .d-ink { fill: var(--words); } .d-soft { fill: var(--soft); } .d-faint { fill: var(--faint); } .d-mark { fill: light-dark(#7c0f17, #ffd0ce); }
.d-colour-slash { fill: #737d7e; } .d-colour-dash { fill: #e2464b; } .d-colour-dot { fill: #f4cc3a; } .d-hole { fill: #c3c8c0; } .d-outline { fill: #aab2ab; } .d-speck { fill: #8b958e; }
.d-lit { fill: #f2cf4a; } .d-shut { fill: light-dark(#8b9899, #2a3335); } .d-black { fill: #0a0d0e; stroke: #4e5a5b; stroke-width: 0.03; } .d-white { fill: #eceae4; stroke: #4e5a5b; stroke-width: 0.03; }
.theory-pic text { font-family: var(--sans); font-weight: 700; }
.tinted image { filter: grayscale(1) contrast(1.12); } .tinted rect { mix-blend-mode: multiply; }

/* ---- what is missing ---- */
.st-holes { display: flex; flex-wrap: wrap; gap: 7px; }
.rs-sheet .sp.missing .st-holes { display: grid; grid-template-columns: repeat(9, minmax(0, 1fr)); gap: 4px; }
.rs-sheet .sp.missing .st-holes .have { min-width: 0; min-height: 32px; padding: 0; }
.rs-sheet.open:has(.sp.missing) { mask: none; }
.rs-sheet .sp.missing .sp-lead { margin-block: 0.4em; line-height: 1.3; }
.rs-sheet .sp.missing .tool-link { margin-block: 0.3em; }

.st-holes .have { display: grid; place-items: center; min-width: 48px; min-height: 42px; padding: 0 8px; border-radius: 3px; background: var(--page2); font: 750 1.4rem/1 var(--head); }
.st-holes .have:hover:where(:not([data-selection])) { background: var(--ink); color: var(--page); } .st-holes .told { outline: 1.5px dashed var(--field); outline-offset: -1.5px; }
.st-more { display: grid; gap: var(--s5); }
.st-more .st-body { display: grid; gap: var(--s3); padding: var(--s3) 0 0; font-size: var(--t2); line-height: 1.45; }
.sheet-page .st-more .st-part { padding-top: var(--s4); border-top: 1px solid var(--rule); background: none; box-shadow: none; }
.sheet-page .st-more .st-part > h3 { min-height: 0; padding: 0; background: none; }
.st-need { width: 100%; display: grid; grid-template-columns: 5.4rem minmax(0, 1fr); align-items: center; gap: var(--s3); padding: 9px 0; border: 0; border-bottom: 1px solid var(--rule); border-radius: 0; background: none; text-align: left; }
.st-need > b { font: 800 3.6rem/0.82 var(--head); }
.st-need strong { display: block; font-weight: 650; font-variant-numeric: tabular-nums; }
.st-need small { font-size: var(--t1); color: var(--soft); }
.st-owner, .sp-owner { display: grid; justify-items: start; gap: var(--s2); }
.st-owner { margin-top: var(--s4); }
.sheet-page .st-wanted .deciding { display: grid; gap: var(--s3); margin: 0; padding: 0; border: 0; }
.st-keys { display: grid; gap: var(--s2); margin: 0; padding: 0; list-style: none; }
.st-keys li { display: flex; align-items: center; gap: var(--s3); }
.st-keys .cell { --cell: 52px; flex: none; }
.deciding-next .numbers { display: flex; flex-wrap: wrap; gap: 9px; }
.deciding-next .numbers button { min-width: 44px; min-height: 38px; padding: 0 12px; font: 750 1.4rem/1 var(--head); }
.st-nine > .st-body { display: grid; grid-template-columns: minmax(0, 44rem) minmax(0, 1fr); gap: var(--s6); align-items: center; padding: var(--s4) 0 0; font-size: var(--t3); line-height: 1.5; }
.nine-picture { position: relative; display: block; width: 100%; padding: 0; border: 0; border-radius: 0; overflow: hidden; cursor: zoom-in; }
.nine-picture img { display: block; width: 100%; height: auto; }
.st-nine .st-body > div { display: grid; gap: var(--s3); justify-items: start; max-width: 46rem; }
.st-rest .entry { display: grid; grid-template-columns: 3rem minmax(0, 1fr); padding: var(--s2) var(--s1); border-top: 1px solid var(--line); line-height: 1.45; }
.st-rest .entry > b { font-weight: 650; }

/* ---- the panel: one sticker, one empty place, or what is missing ---- */
.sp { position: sticky; top: 0; z-index: 4; align-self: start; height: var(--high); overflow-y: auto; overscroll-behavior: contain; padding: 0 var(--pad) 32px; background: var(--page); box-shadow: -10px 0 30px var(--fall); scrollbar-width: thin; scrollbar-color: var(--page3) transparent; overflow-wrap: anywhere; line-height: 1.48; }
.st-board:not(.theory-board) > .sp { container: sticker / inline-size; box-shadow: 10px 0 30px var(--fall); }
@media (min-width: 860.1px) and (min-height: 520.1px) { .st-board.chosen:not(.theory-board) > .st-left { display: none; } }

.sheet-page .sp-body > .sp-words { margin-top: var(--s4); }
@container sticker (min-width: 640px) {
  .sp-body { display: grid; grid-template-columns: minmax(0, 0.92fr) minmax(0, 1fr); gap: clamp(24px, 2.4vw, 48px); align-items: start; padding-top: var(--s4); }
  .sp-body > :is(.sp-photo, .sp-none) { position: sticky; top: 76px; margin-inline: 0; }
  .sp-body .sp-hero { --tall: min(calc(var(--high) - 230px), 620px); height: auto; aspect-ratio: 1; max-height: var(--tall); }
  .sheet-page .sp-body > .sp-words { margin-top: 0; } .sp-body .sp-strip, .sp-body .sp-from { padding-inline: 0; }
  .sp-body > .sp-none { min-height: 0; aspect-ratio: 1; }
  .st-wanted .st-owner { margin: 0; }
  .st-rest .entries { columns: 2; column-gap: clamp(28px, 2.6vw, 52px); } .st-rest .entry { break-inside: avoid; }
  .st-about > .st-body { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: var(--s3) clamp(28px, 2.6vw, 52px); align-items: start; } .st-about .st-keys { grid-area: 1 / 2 / 3; }

}
.sp > .fix { margin: 0 calc(-1 * var(--pad)); padding: 0 calc(var(--pad) - 9px) 0 var(--pad); }
.sheet-page :is(.sp, .sp-words) > * + * { margin-top: var(--s4); }
.sheet-page .sp > .fix + * { margin-top: 0; }
.sheet-page .sp h2 { outline: none; }
.sheet-page .sp-name { position: relative; font: var(--page-name); }
.sp-photo { margin-inline: calc(-1 * var(--pad)); }
.sp-hero { position: relative; display: grid; place-items: center; width: 100%; --tall: clamp(230px, calc(var(--high) * 0.42), 430px); height: var(--tall); padding: 0; border: 0; border-radius: 0; background: var(--night); overflow: hidden; cursor: zoom-in; }
.sp-hero > img { max-width: 100%; max-height: 100%; min-height: 0; object-fit: contain; }
.sp-near { position: relative; display: block; width: 100%; max-width: var(--w); aspect-ratio: var(--r); overflow: hidden; }
.sp-near img { position: absolute; max-width: none; }
.sp-hero > .sp-near { justify-self: center; max-width: min(var(--w), calc(var(--tall) * var(--r))); }
.sp-strip { display: flex; gap: 7px; overflow-x: auto; scrollbar-width: thin; padding: 10px var(--pad) 3px; }
.sp-strip button { flex: none; display: grid; place-items: center; width: 60px; height: 60px; min-height: 0; padding: 0; border: 0; border-radius: 0; background: var(--night); overflow: hidden; opacity: 0.74; }
.sp-strip button[aria-pressed=true] { opacity: 1; background: var(--night); }
.sp-strip button[aria-pressed=true] { outline: 3px solid var(--ink); }
.sp-strip :is(img:not(.sp-near img), .sp-near) { width: 100%; height: 100%; aspect-ratio: auto; object-fit: cover; }
.sp-strip button > span.sp-near { width: auto; max-width: none; aspect-ratio: var(--r); }
.sp-from { display: flex; flex-wrap: wrap; align-items: center; gap: 0 var(--s3); padding: 6px var(--pad) 0; }
.sp-from .origin-box > span:empty { display: none; }
.sp-from .origin-box > button.origin { margin-top: 0; }
.sp-none { display: grid; place-items: center; align-content: center; gap: var(--s3); min-height: clamp(150px, calc(var(--high) * 0.24), 230px); margin-inline: calc(-1 * var(--pad)); padding: var(--s4); background: var(--page2); color: var(--soft); text-align: center; }
.sp-none > b { font: 800 clamp(130px, 21vh, 190px)/0.8 var(--head); color: color-mix(in srgb, var(--ink) 24%, transparent); }
.sp-none:has(p) > b { font-size: 84px; line-height: 0.9; }
.sp-none p { max-width: 34ch; text-wrap: balance; }
.sp-none p b { color: var(--ink); }
.sp-chip.told { padding-left: 12px; background: none; color: var(--ink); outline: 1.5px dashed var(--field); outline-offset: -1.5px; }
.sp-chip.told.lined { outline-color: color-mix(in srgb, var(--paint) 78%, var(--ink)); }
.sp-off { padding: var(--s5) var(--pad); }
.sp-mark { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 16px; font-weight: 600; color: var(--soft); }
.sp-sum { font: 700 1.55em/1.08 var(--head); color: var(--ink); white-space: nowrap; }
.sp-chip { display: inline-flex; align-items: center; gap: 8px; padding: 4px 12px 4px 7px; border-radius: 3px; background: var(--paper); color: var(--paper-ink); }
.sp-chip .sym { width: 24px; height: 24px; }
.sheet-page :is(.sp, .sp-words) > :is(h3, .sp-part) { margin-top: var(--s6); }
.sheet-page .sp.missing > .sp-name { margin-top: var(--s5); }
.sheet-page .sp h3 {  font: 750 var(--t5)/1.05 var(--head); }
.sheet-page .sp h3 + * { margin-top: var(--s2); }
.sp .sp-part > * + * { margin-top: var(--s3); }
.sp-send { padding: var(--s4); background: var(--page2); display: grid; gap: var(--s2); }
.sp-send > p:first-child { font-size: var(--t3); line-height: 1.35; }
.sp-acts { display: flex; flex-wrap: wrap; gap: var(--s2); margin-block: var(--s1); }
.sp-acts button { min-height: 42px; padding-inline: var(--s4); font-weight: 650; }
.st-numbers { display: flex; flex-wrap: wrap; align-items: center; gap: 9px; }
.st-numbers > :is(button, span:not(.sp-turn-name)) { display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-width: 44px; min-height: 38px; padding: 0 12px; border: 0; border-radius: 3px; font: 750 1.4rem/1 var(--head); }
.st-numbers > button { background: var(--paper); color: var(--paper-ink); box-shadow: 0 0 0 1px var(--rule), var(--shade); }
.st-numbers > button[aria-current] { outline: 3px solid var(--thread); outline-offset: 2px; }
.st-numbers > span:not(.sp-turn-name) { box-shadow: inset 0 0 0 1.5px var(--field); color: var(--soft); }
.st-numbers > span.maybe { box-shadow: none; outline: 1.5px dashed var(--field); outline-offset: -1.5px; }
.st-numbers > span.now { box-shadow: inset 0 0 0 2px var(--red); outline: 0; color: var(--ink); }
.st-numbers .sym { width: 18px; height: 18px; }
.sp-facts { display: block; border-top: 1px solid var(--rule); }
.sp-facts > div { display: grid; grid-template-columns: 8.6rem minmax(0, 1fr); gap: 14px; padding: 9px 0; border-bottom: 1px solid var(--rule); line-height: 1.42; }
.sp-facts dt { color: var(--soft); }
.sp-facts dd { margin: 0; }
.sp-facts .sp-line { display: block; }
.sp-lines { margin: 0; padding: 0; list-style: none; display: grid; gap: var(--s2); }
.sp-lines li { position: relative; padding-left: var(--s4); }
.sp-lines li::before { content: ''; position: absolute; left: 2px; top: 0.6em; width: 5px; height: 5px; background: var(--soft); }
.sp-differ { font-weight: 650; }
.sp-steps { list-style: none; margin: 0; padding: 0; display: grid; }
.sp-steps > li { position: relative; display: grid; grid-template-columns: 1.9rem minmax(0, 1fr); gap: 0 var(--s3); padding-bottom: var(--s5); }
.sp-steps > li:last-child { padding-bottom: 0; }
.sp-steps > li:not(:last-child)::before { content: ''; position: absolute; top: 0; bottom: 0; left: calc(0.95rem - 1px); width: 2px; background: var(--rule); }
.sp-steps .disc { position: relative; display: grid; place-items: center; width: 1.9rem; height: 1.9rem; border: 0; border-radius: 50%; background: var(--ink); color: var(--page); font: 650 0.93rem/1 var(--sans); }
.sp-step { display: grid; gap: var(--s2); align-content: start; min-width: 0; }
.sp-day { min-height: 1.9rem; display: flex; align-items: center; font-weight: 700; font-size: 1.05rem; }
.sp-steps > .sp-pause { display: block; padding: 0 0 var(--s5) calc(1.9rem + var(--s3)); color: var(--soft); font-weight: 600; }
.sp-steps > .sp-pause::before { background: none !important; border-left: 3px dotted var(--field); }
.sp-print { display: block; width: fit-content; max-width: 100%; min-height: 0; padding: 0; border: 0; border-radius: 6px; background: var(--night); overflow: hidden; cursor: zoom-in; }
.sp-print img { display: block; max-width: 100%; max-height: 260px; }
.sp-messages { display: grid; gap: var(--s4); outline: none; }
.sp-messages h5 { margin: var(--s3) 0 0; font: 700 var(--t3)/1.1 var(--head); }
.sp-message { display: grid; justify-items: stretch; gap: var(--s1); }
.sp-message > .msg { margin: 0; }
.sp-message > button { justify-self: start; }
.sp-part.doubt { padding: var(--s4); outline: 2px dashed var(--field); outline-offset: -2px; }
.sheet-page .sp-part.doubt h3 { margin: 0; }
.sp-owner, .sp-after { display: grid; gap: var(--s2); }
.sp-piece { color: var(--soft); }
.sp .body.cut { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 4; overflow: hidden; }
.entry .body.cut { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 4; overflow: hidden; }
.body.cut.cut:has(> :nth-child(2)) { display: flow-root; max-height: 4lh; mask-image: linear-gradient(#000 2.6lh, transparent 4lh); }
.sp-lead { font-size: var(--t3); line-height: 1.45; }

/* ---- all ideas, one idea, what the solved puzzles teach ---- */
.theory-all, .habits { padding: var(--s5) var(--pad) var(--s7); background: color-mix(in srgb, var(--page) 78%, transparent); min-height: var(--high); }
.sheet-page :is(.theory-all, .habits) > h2, .sheet-page .theory-all > header h2 { font: var(--page-name); text-wrap: balance; }
.theory-all > header { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--s3) var(--s6); align-items: end; }
.theory-all > header > * { grid-column: 1; } .theory-all > header > .habit-door { grid-area: 1 / 2 / 4; }
.theory-all > header > p, .habits-about { max-width: 46em; font-size: var(--t3); font-weight: 500; line-height: 1.45; }
.theory-all > header > .theory-checked, .habits-note { font-size: var(--t2); font-weight: 400; color: var(--soft); }
.habit-door { display: flex; align-items: center; text-align: left; gap: var(--s4); min-height: 56px; margin-top: var(--s2); padding: 6px 18px 6px 14px; font-weight: 650; }
.theory-group { margin-top: var(--s6); }
.sheet-page .theory-group > h3 { display: flex; align-items: center; gap: 10px; font: 750 var(--t5)/1.05 var(--head); }
.theory-group > h3 i, .theory-list h4 i { width: 12px; height: 12px; border-radius: 2px; background: var(--weight); }
.theory-group > h3 small { font: 500 var(--t2)/1 var(--sans); color: var(--soft); }
.theory-cards { display: flex; flex-wrap: wrap; gap: var(--s4); margin-top: var(--s4); }
.theory-cards > .theory { flex: 1 1 22%; } .theory-cards[data-sum='6'] > .theory { flex-basis: 14%; } .theory-cards[data-sum='7'] > .theory { flex-basis: 12%; }
@media (max-width: 1800px) { .theory-cards[data-sum='7'] > .theory { flex-basis: 22%; } }
@media (max-width: 1500px) { .theory-cards[data-sum='6'] > .theory { flex-basis: 30%; } }
.st-finds .tiles { grid-template-columns: repeat(6, minmax(0, 1fr)); margin-top: var(--s4); }
@media (max-width: 1340px) { .st-finds .tiles { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.theory-cards .theory-pic { flex: none; height: 13rem; }
.theory-cards .theory .theory-name { padding: 11px 13px 14px; }
.theory-cards .theory .theory-name > b { font: 750 1.6rem/1.02 var(--head); }
.theory-cards .theory .theory-name > span { font-size: 0.95rem; line-height: 1.42; }
.theory-desk { display: grid; grid-template-columns: clamp(250px, 17.5vw, 336px) minmax(0, 1fr); gap: 12px; height: var(--high); padding: 14px 14px 14px var(--pad); }
.theory-nav { display: grid; grid-template-rows: auto minmax(0, 1fr); min-height: 0; }
.theory-list { overflow-y: auto; padding: 4px 0 10px; scrollbar-width: thin; scrollbar-color: var(--page3) transparent; }
.theory-list h4 { display: flex; align-items: center; gap: 9px; margin: 0; padding: 14px 12px 6px; font: 750 1.35rem/1 var(--head); }
.theory-line { width: 100%; display: grid; grid-template-columns: 62px minmax(0, 1fr); align-items: center; gap: 12px; padding: 5px 12px; border: 0; border-radius: 0; background: none; text-align: left; font-size: 0.93rem; line-height: 1.25; }
.theory-line b { font-weight: 600; }
.theory-line[aria-current] { background: var(--ink); color: var(--page); }
.theory-line .theory-pic { height: 52px; padding: 3px; border-left: 4px solid var(--weight); }
.habit-line { grid-template-columns: minmax(0, 1fr); margin-top: 12px; padding-block: 14px 8px; border-top: 1px solid var(--rule); }
.theory-big { display: grid; grid-template-rows: minmax(0, 1fr) auto auto; gap: 12px; min-height: 0; }
.theory-stage { min-height: 0; padding: 4px 8px; display: grid; }
.theory-stage .theory-pic { min-height: 0; background: none; --words: var(--ink); }
.theory-stage .theory-pic > svg { filter: drop-shadow(0 14px 22px rgb(0 0 0 / 0.5)); }
.theory-under { padding: 12px 18px; background: var(--page); box-shadow: var(--shade); line-height: 1.45; }
.asked-key { display: flex; align-items: center; gap: 10px; margin-top: 6px !important; color: var(--soft); }
.asked-key i { flex: none; width: 18px; height: 18px; background: color-mix(in srgb, var(--red) 20%, transparent); box-shadow: inset 0 0 0 2px var(--red); }


.theory-big .st-key { min-height: 0; padding: 0; gap: 7px; }
.theory-big .st-key > span:last-child { display: flex; gap: 6px; align-items: baseline; }
.theory-big .st-key .num { font-size: 1.15rem; }
.theory-big .legend .st-mini { width: 20px; height: 20px; margin: 0; }
.theory-big .st-mini .st-face { display: none; }

.idea .side-top { margin-bottom: var(--s4); }
.idea .side-top p b.theory-weight { color: var(--weight); }
.theory-about { color: var(--soft); }
.sp .theory-points { display: grid; gap: 12px; margin-top: var(--s3) !important; padding: 0; list-style: none; }
.theory-points li { position: relative; padding-left: 32px; text-wrap: pretty; }
.theory-points li::before { position: absolute; left: 0; top: 0.1em; width: 21px; height: 21px; border-radius: 50%; display: grid; place-items: center; font: 800 var(--px17, 17px)/1 var(--sans); color: var(--page); }
.theory-points.pro li::before { content: '+'; background: var(--solved); } .theory-points.con li::before { content: '\\2212'; background: var(--refuted); }
.habits-about { margin-top: var(--s4) !important; }
.habits ol { list-style: none; margin: var(--s6) 0 0; padding: 0; }
.habits li { display: grid; grid-template-columns: clamp(180px, 14vw, 270px) minmax(0, 1fr) clamp(360px, 32vw, 620px); gap: clamp(24px, 3vw, 56px); align-items: center; padding: 26px 0; border-top: 1px solid var(--rule); line-height: 1.45; }
.habit-sum b { font: 800 clamp(90px, 8vw, 150px)/0.76 var(--head); }
.habit-sum span { font: 750 2.3rem/1 var(--head); color: var(--soft); }
.pips { display: flex; gap: 4px; margin-top: 18px; }
.pips i { flex: 1; max-width: 14px; height: 9px; background: var(--page3); }
.pips .on { background: var(--ink); }
.sheet-page .habits h3 { margin-bottom: 8px; font: 750 clamp(26px, 2vw, 38px)/1.08 var(--head); text-wrap: balance; }
.habit-except { color: var(--soft); }
.habits li p + p { margin-top: 8px; }
.habit-finds { display: flex; gap: 18px; justify-content: flex-end; }
.habit-finds button { flex: 1 1 0; max-width: 210px; align-self: start; padding: 0; border: 0; border-radius: 0; background: none; text-align: left; }
.habit-finds button > span { position: relative; display: block; aspect-ratio: 4 / 3; border: 5px solid var(--note); background: var(--night); box-shadow: var(--deep); }
.habit-finds button:nth-child(odd) > span { transform: rotate(-1deg); } .habit-finds button:nth-child(even) > span { transform: rotate(0.9deg); }
.habit-finds img { display: block; width: 100%; height: 100%; object-fit: cover; }
.habit-finds img.whole { object-fit: contain; }
.habit-finds .pin { left: 50%; top: -1px; }
.habit-finds button > b { display: block; margin-top: 9px; font-size: 0.9rem; font-weight: 600; line-height: 1.3; }
.habits-note { margin-top: var(--s5) !important; }

/* ---- smaller computers ---- */
@media (max-width: 1500px) {
  .sheet-page .st-part > h3 { min-height: 38px; font-size: 1.55rem; }
  .st-body { padding: 11px 12px; }


  .st-key { gap: 8px; min-height: 36px; padding: 3px; } .st-key .num { font-size: 1.25rem; } .sign .st-mini { width: 42px; height: 42px; }

  .press-hint, .st-signs .st-key, .st-door, .st-bar .quiet { font-size: var(--px15, 15px); }
}
@media (min-width: 860.1px) and (max-height: 800px) {
  .st-board { --rest: 166px; }
  .st-sheet { gap: 6px; margin-block: 8px; padding: 8px 12px 10px; } .st-sheet .cells { gap: 3px; }
  .st-bar, .st-bar .quiet { min-height: 32px; } .st-signs .st-key { min-height: 32px; } .st-signs .st-mini { width: 26px; height: 26px; } .st-door { min-height: 36px; }
}

/* An opened find takes the place of the panel, as on the other pages. The panel is there again when the find is closed. */
body:has(#card:not([hidden])) .st-board.st-board:not(.theory-board) { grid-template-columns: minmax(0, 1fr); justify-items: center; }
body:has(#card:not([hidden])) .st-board:not(.theory-board) > :is(.sp, .st-left) { display: none; }
@media (min-width: 1180px) {
  body:has(#card:not([hidden])) .theory-board { grid-template-columns: minmax(0, 1fr); }
  body:has(#card:not([hidden])) .theory-board .sp { display: none; }
}

/* ---- half a window: the field, the grid, then the photo with the words. A chosen sticker stands beside the grid ---- */
@media (max-width: 1179.9px) {
  .st-board:not(.theory-board, .chosen) { --cell: clamp(34px, min(calc((var(--high) - 290px) / 12 - 4px), calc((100vw - 90px) / 9 - 4px)), 72px); display: flex; flex-direction: column; align-items: stretch; }
  .st-board.chosen:not(.theory-board) { --cell: clamp(30px, calc((100vw * 0.5 - 60px) / 9 - 4px), 60px); }
  .theory-board { grid-template-columns: minmax(0, 1fr); }
  .st-board:not(.chosen) > .st-left, .st-board.chosen > .st-left { display: contents; }

  .st-sheet { order: 2; align-self: center; margin: 12px; }
  .st-left > .st-words { order: 3; max-width: none; padding: var(--s5) var(--pad) var(--s4); background: var(--page); }
  .st-scene { order: 4; position: static; height: 62vw; background-position: 50% 40%; } .st-scene::after { content: none; }
  .theory-board .sp { position: static; height: auto; max-width: 52rem; width: 100%; margin: 0 auto; overflow: visible; box-shadow: none; }
  .theory-board .sp > .fix { position: sticky; top: 0; }
  .theory-board .theory-big { display: block; margin-inline: calc(-1 * var(--pad)); padding: var(--s4) var(--pad); background: var(--page2); }
  .theory-board .theory-stage { padding: 0; } .theory-board .theory-pic { padding: 14px; }
  .theory-board .theory-stage .theory-pic > svg { filter: none; height: auto; max-height: 62vh; }

  .habits li { grid-template-columns: 11rem minmax(0, 1fr); } .habit-finds { grid-column: 1 / -1; justify-content: flex-start; }
}

/* ---- phone ---- */
@media (max-width: 860px), (max-height: 520px) {
  .st-board, .st-board.chosen:not(.theory-board), .st-board:not(.theory-board, .chosen) { --cell: calc((100vw - 32px) / 9); display: flex; flex-direction: column; align-items: stretch; }
  .theory-board.st-board { display: grid; grid-template-columns: minmax(0, 1fr); }

  .st-sheet { align-self: stretch; gap: 5px; margin: 0; padding: 4px 8px 10px; background: var(--page); box-shadow: none; }
  .st-bar { min-height: 44px; } .press-hint { font-size: var(--px14, 14px); line-height: 1.2; text-wrap: balance; } .st-bar .quiet { min-height: 44px; font-size: var(--px14, 14px); }
  .st-signs { row-gap: 0; } .st-told { flex: 1 0 100%; } .st-signs .st-told .st-key { min-height: 28px; } .st-signs .st-told .st-mini { width: 20px; height: 20px; } .st-signs .st-key { min-height: 44px; gap: 6px; padding: 2px 6px 2px 2px; font-size: var(--px14, 14px); white-space: nowrap; }
  .st-sheet .cells { gap: 2px; grid-template-columns: repeat(9, minmax(0, 1fr)); justify-content: stretch; }
  .st-sheet .cell { width: auto; height: clamp(32px, calc((var(--high) - 228px) / 12 - 2px), 48px); overflow: hidden; }
  .st-sheet .st-face { inset: auto; left: 50%; top: 50%; translate: -50% -50%; aspect-ratio: 1; width: auto; height: 100%; }
  .st-sheet .cell-n { font-size: var(--px13, 13px); }
  .st-sheet button.cell:is(:hover:where(:not([data-selection])), :focus-visible:where(:not([data-selection]))) { transform: none; }
  .st-doors { gap: 8px; margin-top: 4px; } .st-door { min-height: 52px; padding: 6px 10px 6px 12px; font-size: var(--px15, 15px); }
  .st-scene { height: 78vw; }

  .st-key { min-height: 52px; }


  .st-nine > .st-body { grid-template-columns: minmax(0, 1fr); }
  .st-need { min-height: 64px; }
  .sp:not(.idea) { position: fixed; z-index: 12; inset: 0; align-self: stretch; height: auto; padding-bottom: calc(24px + env(safe-area-inset-bottom)); box-shadow: none; }
  .sp > .fix { padding-right: 8px; }
  .sp-hero { height: clamp(210px, 38vh, 340px); }
  .sp-facts > div { grid-template-columns: 7.4rem minmax(0, 1fr); gap: 10px; }
  .st-numbers > :is(button, span:not(.sp-turn-name)) { min-height: 44px; }
  .sp-acts button, .sp-owner button, .st-owner button, .st-more button:not(.plain) { min-height: 44px; }
  .sp .sp-steps > li { grid-template-columns: 1.7rem minmax(0, 1fr); gap: 0 10px; } .sp-steps .disc { width: 1.7rem; height: 1.7rem; } .sp-steps > li:not(:last-child)::before { left: calc(0.85rem - 1px); }
  :is(.theory-all, .habits) { padding: var(--s4) var(--pad) var(--s6); }
  .theory-all > header { grid-template-columns: minmax(0, 1fr); } .theory-all > header > .habit-door { grid-area: auto; }
  .theory-cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; } .st-finds .tiles { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; } .theory-cards .theory-pic { height: 8.5rem; } .theory-cards .theory .theory-name { padding: 8px 10px 10px; } .theory-cards .theory .theory-name > b { font-size: 1.3rem; } .theory-cards .theory .theory-name > span { display: none; } .theory-cards > .theory:last-child:nth-child(odd) { grid-column: 1 / -1; }
  .habits li { grid-template-columns: minmax(0, 1fr); gap: var(--s4); } .habit-finds { gap: 12px; } .habit-sum b { font-size: 5.2rem; }
}
@media (max-width: 480px) and (max-height: 700px) {

  .st-sheet { gap: 2px; padding-top: 0; } .st-sheet .cell { height: clamp(27px, calc((var(--high) - 160px) / 12 - 2px), 48px); } .st-sheet .st-face { min-width: 0; min-height: 0; height: 100%; width: auto; }
}
@media (max-width: 410px) {
  .st-signs { justify-content: space-between; } .st-signs .st-key { font-size: var(--px13_5, 13.5px); } .st-signs .st-mini { width: 26px; height: 26px; }
}
@media (min-width: 600px) and (max-width: 860px) and (min-height: 520.1px) {
  .st-sheet .cell { height: clamp(40px, calc((var(--high) - 176px) / 12 - 2px), 72px); }
}
@media (max-height: 520px) and (min-width: 561px) {
  .st-sheet .cell { height: 44px; }
  .sp:not(.idea) { left: auto; top: var(--top); width: 50%; } .st-board.chosen > .st-sheet { margin-right: 50vw; } .st-board.chosen > .st-left, .st-board.chosen .st-signs .num { display: none; }
}
@media (prefers-reduced-motion: reduce) { .st-board .cell, .theory { transition: none; } }
:root[data-motion=less] :is(.st-board .cell, .theory) { transition: none; }
@media (max-width: 389.9px) { .st-signs { column-gap: 4px; } .st-signs .st-key { gap: 4px; padding: 2px 2px 2px 0; font-size: var(--px13, 13px); } .st-signs .st-mini { width: 22px; height: 22px; } }
}`;n("stickers",l);var c=["stickers","theories"],h=()=>`${r()?"phone":s()?"half":"wide"} ${d()}`,g=null,a="",i=null;function I(e){let t=()=>{!e.clientHeight||!c.includes(e.dataset.page)||(e.style.setProperty("--page-high",`${e.clientHeight}px`),a&&a!==h()&&p(e.dataset.page),a=h())};t(),i||o(()=>i()),i=t,g??=new ResizeObserver(t),g.observe(e)}export{I as a};
