import{_48_c as re,_48_d as oe}from"./shared-30cf816d.js";import{_49_c as Te,_49_d as Le}from"./shared-30cf816d.js";import{_50_b as Q}from"./shared-30cf816d.js";import{a as $e}from"./chunk-a726d196.js";import{_34_a as je}from"./app-30cf816d.js";import{_24_d as Pe}from"./app-30cf816d.js";import{_36_a as Fe,_36_b as ne,_36_c as Ie,_36_d as X}from"./app-30cf816d.js";import{_26_a as Se}from"./app-30cf816d.js";import{_28_a as P,_28_c as Ae,_28_d as Ce,_28_g as Ee,_28_l as Re}from"./app-30cf816d.js";import{_29_a as qe,_29_b as ze}from"./app-30cf816d.js";import{_15_a as Oe}from"./app-30cf816d.js";import{_11_I as ye,_11_f as Y,_11_fa as ke,_11_r as te,_11_s as J}from"./app-30cf816d.js";import{_12_J as ae,_12_K as V,_12_S as M}from"./app-30cf816d.js";import{_3_f as ve,_3_l as be,_3_u as t}from"./app-30cf816d.js";import{_13_G as we,_13_c as ue,_13_y as G}from"./app-30cf816d.js";import{_4_D as F,_4_J as I,_4_q as O,_4_x as g}from"./app-30cf816d.js";import{_14_f as ee,_14_g as L}from"./app-30cf816d.js";var Me=`@layer parts{/* The page Archive as a scene (archive_room.js): the cabinet of the office, the house of the place, and the open section in both. */
#page .sheet-page:has(> .rm:is([data-room=more], [data-room=section])) { display: block; max-width: none; min-height: 0; margin: 0; padding: 0; background: none; box-shadow: none; }
.rm:is([data-room=more], [data-room=section]) { font-family: var(--sans); }
.rm:is([data-room=more], [data-room=section]) .rm-page { line-height: 1.35; }
.rm-lay[data-way=ink] .pl { color: var(--ink); }


.rm:is([data-room=more], [data-room=section]) .pl { font: 650 clamp(19px, calc(var(--h) * 0.44), 30px)/1 var(--head); word-spacing: 0.12em; }
.rm[data-room=section] .pl svg { width: calc(var(--h) * 0.6); height: calc(var(--h) * 0.6); fill: none; stroke: currentColor; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }
.rm[data-room=section] .pl:disabled { opacity: 0.35; }
.ar-key, .ar-card, .ar-quiet, .ar-foot { height: 100%; }
.ar-turns { display: grid; grid-template-columns: 1fr 1fr; height: 100%; }
.ar-turns .ar-key + .ar-key { border-left: 1px solid currentColor; }
.rm[data-room=more][data-style=office] .rm-back::before { content: ''; position: absolute; bottom: 100%; width: 100%; height: .38%; background: var(--ground) center top / 100% auto; transform-origin: center bottom; transform: scaleY(8); }
.rm[data-room=more][data-style=office][data-band] .rm-plate { mask: linear-gradient(#000 calc(100% - 36px), transparent); }

/* A window that is too high for its width gets a lower scene, and the dark goes on below it. */
.rm:is([data-room=more], [data-room=section]) { padding-bottom: var(--below, 0); }
.rm[data-low] > .rm-run > .rm-stage { background: transparent; }
.rm[data-low] .rm-plate { mask: linear-gradient(#000 calc(100% - 16px), transparent); }

/* ---- labels and signs: the letters follow the height of the label and the length of the words ---- */
.ar-link, .ar-press { position: absolute; inset: 0; color: inherit; text-decoration: none; }
.ar-link b, .ar-title b { font: 650 var(--sign, 24px)/1 var(--head); text-wrap: balance; }
.ar-link small, .ar-title small { font: 450 1em/1 var(--head); color: var(--soft); }
.ar-link small:empty, .ar-title small:empty { display: none; }
[data-style=office] :is(.ar-link, .ar-title) { --sign: clamp(var(--px16, 16px), min(calc(var(--h) * (0.63 - 0.16 * var(--lines))), calc(var(--w) * 0.9 / var(--long) / 0.38)), 58px); display: grid; place-items: center; margin: 0; padding: 0 4%; text-align: center; }
[data-style=office] .ar-title { height: 100%; }
[data-style=office] .ar-link[data-now] b > span { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.16em; }
[data-style=office] .rm-page:has(> .ar-link), [data-style=office] .ar-link, .ar-slide, .ar-slide img { pointer-events: none; }

.ar-slide { position: absolute; z-index: 1; overflow: hidden; }
.ar-slide img { display: block; width: 100%; height: 100%; opacity: 0; }
.ar-moving { z-index: 2; }
.ar-moving > .rm-page { transform: var(--drawer) !important; }

.ar-card { display: grid; align-content: center; padding: 0 4%; container-type: size; }
@container (height < 64px) {
  .ar-card .ar-say { line-height: 1.1; text-wrap: pretty; font-family: var(--head); font-size: var(--px16, 16px); }
}
.ar-say { margin: 0; font-size: clamp(var(--px15, 15px), calc(var(--h) * 0.25), 20px); line-height: 1.22; text-wrap: balance; }
.ar-say a { color: inherit; font-weight: 650; text-underline-offset: 0.16em; }
.ar-quiet { display: flex; flex-wrap: wrap; align-items: center; align-content: center; gap: 0 1.1em; padding: 0 3%; font-size: clamp(var(--px15, 15px), calc(var(--h) * 0.25), 20px); line-height: 1.22; }
.rm[data-room=more] [data-on=links] .ar-quiet { display: grid; grid-template-rows: repeat(2, auto); grid-auto-flow: column; grid-auto-columns: max-content; justify-items: start; gap: 0 .85em; font-size: clamp(var(--px12, 12px), min(var(--h) * .27, var(--w) * .047), 20px); }
.ar-quiet .plain { min-height: 0; padding: 0; border: 0; background: none; color: var(--ink); font: inherit; text-decoration: underline; text-decoration-color: color-mix(in srgb, currentColor 40%, transparent); text-underline-offset: 0.18em; white-space: nowrap; }
.ar-quiet .plain:hover:where(:not([data-selection])) { text-decoration-color: currentColor; }
.ar-quiet [aria-pressed]::before { content: ''; display: inline-block; width: 0.68em; height: 0.68em; margin-right: 0.42em; border: 1.5px solid currentColor; }
.ar-quiet [aria-pressed=true]::before { background: currentColor; }

/* ---- the house: a chosen room is lit ---- */
.ar-lit { position: absolute; inset: 0; background-repeat: no-repeat; opacity: 0.9; transition: opacity 0.45s ease-out; }
[data-chosen] .ar-lit { opacity: 0.72; }
[data-chosen] .ar-link[data-now] .ar-lit { opacity: 1; }
[data-style=place] .ar-link b { position: relative; display: flex; align-items: center; padding: 0 max(3.6%, 0.52lh); --sign: clamp(var(--px16, 16px), min(calc(var(--h) * var(--part) * .44), 1.65vw), 28px); }

[data-style=place] .ar-title { --sign: clamp(18px, calc(var(--h) * 0.47), 36px); display: grid; align-content: center; height: 100%; margin: 0; padding: 0 2.8%; }
[data-style=place] .ar-link[data-drawer=materials] b { --sign: clamp(var(--px15, 15px), calc(var(--w) * .089), 28px); }
[data-style=place] .ar-link[data-drawer=refuted] b { --sign: clamp(var(--px15, 15px), calc(var(--w) * .074), 28px); }
[data-style=place] .ar-link[data-drawer=solved]:lang(da) .ar-name,
[data-style=place] .ar-link[data-drawer=messages]:lang(ru) .ar-name { translate: 0 .0625em; }
[data-style=place] .ar-link small { white-space: nowrap; }
.rm[data-room=more][data-style=place] .rm-plate { translate: 0 -0.9%; }
.rm[data-room=more][data-style=place] .rm-stage { box-sizing: content-box; padding-bottom: var(--foot-space); }
.rm[data-archive-sides] .rm-stage::before { content: ''; position: absolute; inset: 0; background: var(--margin-material, linear-gradient(#0a0c0d,#151919 56%,#101212 88%,#090b0c)); }
.rm[data-archive-sides] .rm-plate > :is(.rm-back, .rm-front) { mask: linear-gradient(90deg, transparent, #000 170px calc(100% - 170px), transparent); }
.rm[data-room=more][data-style=place] .rm-page[data-on=foot] { display: flex; align-items: flex-end; min-height: calc(var(--h) + var(--foot-space)); }
.ar-foot {
  --slab: var(--slip) 22 72 fill / 6px 21px stretch;
  display: flex; align-items: center; gap: clamp(8px, 1vw, 22px);
  width: 100%; height: clamp(44px, calc(var(--h) * 1.77), 54px);
  font: 600 clamp(var(--px14, 14px), .91vw, 19px)/1.05 var(--sans);
}
.rm[data-room=more] .ar-foot > .pl {
  flex: none; width: auto; height: calc(100% + 4px); padding: 0 clamp(22px, 1.6vw, 36px);
  border: 0 solid; border-image: var(--slab); box-shadow: 0 4px 6px #000d;
  font: inherit; font-weight: 750; font-size: 1.17em; color: #ffdc98; text-shadow: 0 1px 2px #080a0a;
}
.ar-foot > .ar-quiet { flex-wrap: nowrap; gap: clamp(5px, .5vw, 12px); padding: 0; font-size: 1em; }
.ar-foot > .ar-quiet > .plain, .ar-foot > .ar-say {
  height: 100%; padding: 0 clamp(21px, 1.5vw, 34px); margin: 0; border: 0 solid;
  border-image: var(--slab); box-shadow: 0 3px 5px #000c;
  display: grid; place-content: center; color: #fff8e8; text-decoration: none;
  text-shadow: 0 1px 2px #080a0a; text-align: center;
}
.ar-foot > .ar-say {
  flex: 1; min-width: 0; align-self: flex-end; height: auto; min-height: 100%; padding-block: calc(.56lh + 3px);
  font: 530 clamp(var(--px15, 15px), calc(var(--w) * .011), 19px)/1.05 var(--head); text-wrap: balance;
}
.ar-foot .ar-notice { display: flex; align-items: baseline; flex-wrap: wrap; justify-content: center; gap: 0 .5em; text-decoration: none; }
.ar-foot .ar-notice span { color: #f7cc96; font-weight: 500; }
.ar-foot .ar-notice b { font-weight: 680; }
.ar-foot :is(.plain, .ar-notice, .pl):is(:hover:where(:not([data-selection])), :focus-visible:where(:not([data-selection]))) { text-decoration: underline; text-underline-offset: .15em; color: white; }

@media (max-width: 1440px), (max-height: 730px) {
  .ar-foot { font-family: var(--head); font-size: var(--px17, 17px); gap: 8px; }
}
@media (max-width: 1130px), (max-height: 610px) {
  .ar-foot > .ar-quiet > .plain, .ar-foot > .ar-say { padding-inline: 15px; }
  .ar-foot { --slab: var(--slip) 22 72 fill / 5px 15px stretch; gap: 3px; font-size: var(--px15, 15px); }
}
.ar-view { position: absolute; left: 0; right: 0; bottom: 0; background-repeat: no-repeat; }
.ar-secret { position: absolute; inset: 9% 3.5% 4% 42%; padding: 1.3%; border: 2px solid #434541; background: #0a0d0e; box-shadow: 0 5px 0 #070909, 0 8px 11px #000b; }
.ar-secret img { display: block; width: 100%; height: 100%; object-fit: contain; }
.ar-secrets .sec-row[data-preview] b { text-decoration: underline; text-underline-offset: .14em; }

/* ---- the section on the sheet and on the panel ---- */
.ar-in { container-type: inline-size; display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: 18px; padding: 30px 0 70px; font-size: var(--px16, 16px); line-height: 1.45; }
[data-style=office] .ar-in { padding: 34px 5.2% 74px; }
.ar-in > .page-head, .ar-in > .open-head { padding: 0; }
.ar-in #page-title { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.ar-in.ar-in .page-head .said { max-width: none; margin: 0; font-size: var(--px17, 17px); }
.ar-in.ar-in :is(.note, .meta, .label, .num, small) { font-size: var(--px15, 15px); }
.ar-in.ar-in :is(.choices, .solve-index) button { min-height: 38px; padding: 0 12px; border: 1.5px solid var(--edge); border-radius: 0; background: none; color: var(--ink); font-size: var(--px15, 15px); box-shadow: none; }

.ar-in.ar-in .choices button[aria-pressed=true] { background: var(--strong); color: var(--strong-on); }
.ar-in.ar-in :is(.open-desk, .solve-body, .snaps), .ar-in.ar-in .cases.two .case { display: grid; grid-template-columns: minmax(0, 1fr); }
.ar-in.ar-in .open-list { max-height: none; padding: 0; overflow: visible; position: static; }
.ar-in.ar-in .open-find { position: static; max-height: none; padding: 0; border: 0; background: none; box-shadow: none; overflow: visible; }
.ar-in.ar-in .solve-stage { width: clamp(17rem, calc((var(--h) - 396px) / var(--tall)), 34rem); max-width: 100%; background: #14100c; color-scheme: dark; }
/* On a high window the list of the solutions fills the first sheet, and the first of them begins on the next one. */
@media (min-height: 761px) {
  .rm[data-style=office]:not([data-phone]) .ar-in.ar-in .solve-index { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; height: calc(var(--h) - 238px); }
  .rm[data-style=office]:not([data-phone]) .ar-in.ar-in .solve-index button { padding: 0 16px; font-size: 18px; text-align: left; }
}
@media (min-height: 1000px) {
  .rm[data-style=office]:not([data-phone]) .ar-in.ar-in .solve-index { gap: 14px; height: calc(var(--h) - 214px); }
  .rm[data-style=office]:not([data-phone]) .ar-in.ar-in .solve-index button { padding: 0 24px; font-size: 24px; }
}
@container (max-width: 739px) { .ar-in .open-row > span { display: flex; align-items: baseline; justify-content: space-between; gap: 0 18px; } .ar-in.ar-in .open-row .note { flex: none; max-width: 42%; text-align: right; } .ar-in.ar-in .open-row { padding-inline: 0; } }
@container (min-width: 740px) {
  .ar-in.ar-in .open-list, .ar-in.ar-in.ar-in .snap-index ol { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 34px; }
  .ar-in.ar-in .open-list > .more { grid-column: 1 / -1; }
}
@container (min-width: 480px) { .ar-in.ar-in.ar-in .snap-index ol { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 26px; } }
@container (min-width: 540px) { .ar-in.ar-in.ar-in .solve-body { grid-template-columns: fit-content(60%) minmax(0, 1fr); gap: 0 30px; } }
@media (max-height: 760px) {
  .ar-in.ar-in { gap: 12px; padding-top: 24px; }
  .ar-in.ar-in .solve-index { gap: 2px 16px; padding-bottom: 8px; }
  .ar-in.ar-in .solve-index button { min-height: 24px; padding: 0; border: 0; text-decoration: underline; text-underline-offset: 0.2em; }
  .ar-in.ar-in .solve-stage { width: clamp(10.5rem, calc((var(--h) - 300px) / var(--tall)), 34rem); }
  .ar-in.ar-in .solve-bar :is(.solve-track, .solve-count) { display: none; }
  .ar-in.ar-in .page-head:has(~ .solve-index) .said { display: none; }
  .ar-in.ar-in .solve-stage .solve-bar { gap: 6px; padding: 0 0 4px; }
  .ar-in.ar-in .solve-stage .solve-bar button { padding-inline: 10px; }
}
.ar-in.ar-in .sieve { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 20px; }
.ar-in.ar-in .picks label { display: flex; align-items: center; gap: 10px; }
.ar-in.ar-in .sieve .picks { margin: 0; }
.ar-in.ar-in .open-head .picks { justify-content: start; margin: 0; }
.ar-in.ar-in .open-list, .ar-in.ar-in .open-row { background: none; }

.ar-in.ar-in .state-title .num { font-size: 20px; }
.ar-in.ar-in .who-find { min-height: 32px; }
.ar-in.ar-in .solve-bar { --soft: #c9b994; --line: #8a7658; --ink: #e8dcc4; --page3: #2b231a; --edge: #8a7658; background: none; color: var(--ink); }
.ar-in.ar-in .solve-bar button { border: 1px solid var(--edge); background: var(--page3); color: var(--ink); }
.ar-in.ar-in .solve-bar button:disabled { opacity: 0.45; }
.ar-in.ar-in .snaps:not(.open) .snap, .ar-in.ar-in .snaps.open .snap-index, .ar-in.ar-in .page-head:has(+ .snaps.open), .ar-in.ar-in .snap .back { display: none; }
.ar-in.ar-in .snap-index { position: static; max-height: none; padding: 0; overflow: visible; }
.ar-in.ar-in .snap-index button { grid-template-columns: 4.6rem minmax(0, 1fr) auto; padding: 8px 0; }
.ar-in.ar-in .snap-index button[aria-current] { background: none; box-shadow: none; font-weight: 400; }
.ar-in.ar-in .snap-index :is(time, i, button > span) { font-size: var(--px15, 15px); }
.ar-in.ar-in .glass { background: #14100c; color: #d8e6d4; }
.ar-in.ar-in .glass pre { max-height: none; font-size: var(--px15, 15px); white-space: pre-wrap; overflow-wrap: anywhere; }
.ar-in .try { padding-left: 0; }

/* The list of the secrets, also as a page of its own. */
.sec-list { display: grid; }
.sheet-page .sec-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: baseline; gap: 3px 18px; width: 100%; padding: 14px 0; border: 0; border-top: 1px solid var(--rule); border-radius: 0; background: none; box-shadow: none; color: var(--ink); text-align: left; white-space: normal; cursor: pointer; }
.sheet-page .sec-row b { font: 700 clamp(23px, 1.65vw, 31px)/1.08 var(--head); }
.sheet-page .sec-row:hover:where(:not([data-selection])) b { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.14em; }
.sec-row .sign { font-size: var(--px15, 15px); }
.sec-say { grid-column: 1; max-width: 46em; font-size: clamp(var(--px16, 16px), 0.95vw, 18px); line-height: 1.42; color: var(--soft); }

.ar-sample { display:none; }
@media (min-width:1640px) and (min-height:920px) {
 .rm[data-room=more][data-style=office] .ar-link {
   --sign:28px; grid-template-columns:22% 1fr; gap:3%; padding-inline:3%;
 }
 .rm[data-room=more][data-style=office] .ar-sample {
   display:block; width:100%; aspect-ratio:1.75; background-repeat:no-repeat;
   outline:1px solid #28180970; box-shadow:1px 2px 3px #27180766;
 }
 .rm[data-room=more][data-style=office] .ar-link b { line-height:1.02; }
 .rm[data-room=more][data-style=place] .ar-link b { --sign:28px; }
}

.ar-example { display:grid; grid-template-rows:minmax(0,1fr) auto; gap:12px; width:100%; height:100%; padding:3%; color:#e8dfcf; background:#101718; border:0; font:550 clamp(var(--px16, 16px),calc(var(--w) * .038),25px)/1.25 var(--head); white-space:normal; text-wrap:balance; }
.ar-example.photo { cursor:zoom-in; }
.ar-example img { width:100%; height:100%; min-height:0; object-fit:contain; }
.ar-example > span { align-self:safe center; max-height:100%; overflow:auto; overflow-wrap:anywhere; }
.rm[data-style=place] .ar-in .case-head[data-selected] { box-shadow: inset 4px 0 var(--red); padding-inline-start: 9px; }
.rm[data-style=office] :is(.ar-in .case-head, .ar-in.ar-in .open-row)[aria-current=true] { background: var(--page3); }
.rm[data-style=office] .ar-refuted .glyph.refuted path { stroke: #fbf8f1; }

.rm[data-room=more][data-style=place][data-fit-height] {padding-bottom:0}
.rm[data-room=more][data-style=place][data-fit-height] .rm-stage {padding-bottom:calc(var(--foot-space) + var(--below))}
.rm[data-room=more][data-style=place][data-fit-height] .rm-plate {translate:none;mask:none;scale:1 var(--archive-height)}

/* The covers fill the sheet of the drawer: --rest is what the sheet has left for them, --under the strip with the name. */
.rm[data-style=office]:not([data-phone]) .ar-solved { gap: 14px; padding: 26px 4.4% 0; }
.rm[data-style=office]:not([data-phone]) .ar-solved .page-head .said { height: 26px; line-height: 26px; text-align: center; white-space: nowrap; }
.rm[data-style=office]:not([data-phone]) .ar-solved .solve-prints { gap: 0; }
.rm[data-style=office]:not([data-phone]) .ar-solved .solve-leaf {
  --under: clamp(24px, calc(var(--h) * 0.05), 38px); --told: clamp(17px, calc(var(--h) * 0.031), 24px); --rest: calc(var(--h) - 118px); --side: calc(var(--w) * 0.912);
  --print: min(calc((var(--side) - 32px) / 3), calc((var(--rest) - 24px - 3 * (var(--under) + 6px)) / 3 * 16 / 9 + 12px));
  height: calc(var(--h) - 112px); padding-bottom: 5px; box-sizing: border-box; align-content: space-between; gap: 0;
}
.rm[data-style=office]:not([data-phone]) .ar-solved .solve-leaf + .solve-leaf { --rest: calc(var(--h) - 82px); height: calc(var(--h) - 48px); }
.rm[data-style=office]:not([data-phone]) .ar-solved .solve-leaf.few { --print: min(calc((var(--side) - 24px) / 2), calc((var(--rest) - 40px - 2 * (var(--under) + 6px)) / 2 * 16 / 9 + 12px)); align-content: start; row-gap: calc(var(--h) * 0.05); }
.rm[data-style=office]:not([data-phone]) .ar-solved .solve-air { display: block; height: 24px; }
.rm[data-style=office]:not([data-phone]) .ar-solved .solve-row { flex-wrap: nowrap; justify-content: space-evenly; gap: 0; }
}`;ke("archive-room",Me);var se={office:["secrets","open","solved","gallery","materials","terminal","people","ties","refuted","messages","files","news"],place:["solved","people","gallery","terminal","messages","files","news","secrets","open","materials","ties","refuted"]},D=e=>e,ra="#view=more",oa="#view=flow",Ne={files:async()=>(await Se()).filter(({shelf:e})=>e==="cut").length,news:async()=>(await je()).length,messages:async()=>(await $e()).rows.length,solved:async()=>(await import("./solved_list-2449553a.js")).SHOWS.length},na=["secrets","open","people","refuted"],le=new Map,z={},q=Object.fromEntries(["back","prev","next"].map(e=>[e,t("div",{class:"ar-key"})])),H=null,W="",de=()=>!ue()&&innerWidth>innerHeight&&Ee("more"),We=e=>()=>location.hash=R(e),Be=(e,a)=>le.get(e)??(a?De(e,a):null),me=(e,a)=>t("span",{class:"ar-name"},t("span",{},A(e)),"  ",t("small",{"data-sum":e},Be(e,a)===null?"":F(Be(e,a)))),ia=20,sa=3;function Ue(e,{high:a=!0}={}){let o=O(A(e)),r=o.length+(e in Ne||na.includes(e)?sa:0),n=a&&r>ia;return`--long:${n?Math.max(Math.ceil(r/2)+3,...o.split(" ").map(c=>c.length)):r};--lines:${n?2:1}`}var ie=!1;async function Ke(){if(!(ie||navigator.connection?.saveData)){ie=!0,await new Promise(e=>(window.requestIdleCallback||setTimeout)(e,{timeout:2500}));for(let[e,a]of Object.entries(Ne))if(!le.has(e)){let o=await a().catch(()=>null);if(o===null)continue;le.set(e,o),document.querySelectorAll(`#page [data-sum="${e}"]`).forEach(r=>r.textContent=O(F(o)))}ie=!1}}var la=()=>new URL(L[`place-more-lit-${ve()}`],document.baseURI);function he([e,a,o,r]){let[n,c]=P.place.more.desk.size,l=o-e,i=r-a;return`background-image:url("${la()}");background-size:${n/l*100}% ${c/i*100}%;background-position:${e/(n-l)*100}% ${a/(c-i)*100}%`}var Z=e=>{let[[a,o],,[r,n]]=P.place.more.desk.surfaces[e].quad;return[a,o,r,n]},ca={office:{more:.536,section:.638},place:{more:.536,section:.52}},_e=560,Ge=26,pa=e=>{if(e.style==="office"&&e.box.clientWidth>=1640){let n=P.office.more.desk.size[1],c=e.box.clientWidth*n/e.box.clientHeight;if(c>=1790&&c<1920)return c}let{size:a,zone:o}=P.place.more.desk,r=e.style==="place"?e.box.clientWidth*o[3]/(Math.max(_e,e.box.clientHeight)-Ge):0;return e.root.toggleAttribute("data-archive-sides",r>a[0]),r>a[0]?r:0},da=e=>(a,o)=>{let r=e==="more"&&a.style==="place"?Ge:0,n=Math.max(a.box.clientHeight,_e)-r,c=Math.floor(o*ca[a.style][e]),l=c<n;a.root.style.setProperty("--foot-space",`${r}px`);let i=r&&l&&n+r<=c*1.17;return a.root.toggleAttribute("data-fit-height",!!i),i&&a.root.style.setProperty("--archive-height",(n+r)/c),a.root.toggleAttribute("data-low",l),a.root.style.setProperty("--below",`${l?n-c:0}px`),l?c:r?n:0};function Ve(e,a,o){return z[e]?z[e].lay(a):z[e]=Re(e,{box:document.getElementById("page"),lay:a,high:da(e),across:e==="more"?pa:null,drawn:({stage:r})=>qe(r.querySelector(".rm-page.sheets"),{quiet:!0,on:()=>ua()})}),z[e].root.onclick=o,z[e].root}function ma(e,a,o){let r=`drawer-${e}`,n=D(e),c=t("a",{class:"ar-press",href:R(n),"data-more":n,"data-keep":`more-${n}`,"data-drawer":e,"aria-labelledby":r,...o}),l=t("div",{class:"ar-link",id:r,"aria-hidden":"true","data-drawer":e,style:Ue(n)},t("i",{class:"ar-sample",style:he(Z("view-"+e))}),t("b",{},me(n,a)));return[{on:[`press-${e}`],node:c},{on:[e],node:l}]}function ha(e,a){let{plate:o}=e,{size:[r,n],drawers:c,surfaces:l}=P.office.more.desk,{rect:[i,x,h,d],shift:[s,p],clipPercent:b,quad:u}=c[a],y=h-i,m=d-x,f=o.querySelector(`[data-on="${a}"]`),$=l[a].quad,v=t("img",{src:L[`office-more-${a}`],alt:"",draggable:!1}),w=t("div",{class:"ar-slide","data-slide":a,"aria-hidden":"true"},v);Object.assign(w.style,{left:`${100*i/r}%`,top:`${100*x/n}%`,width:`${100*y/r}%`,height:`${100*m/n}%`,clipPath:`polygon(${b.map(([E,T])=>`${E}% ${T}%`).join(",")})`});let k=f.parentElement;k.parentElement.append(w),k.classList.add("ar-moving");let S=0,C=0;function j(){let E=parseFloat(o.style.width)/r,T=$.map((B,U)=>B.map((K,_)=>E*(K+(u[U][_]-K)*C)));f.style.setProperty("--drawer",Ce(Ae(parseFloat(f.style.width),parseFloat(f.style.height),T))),v.style.transform=`translate(${(C-1)*100*s/y}%, ${(C-1)*100*p/m}%)`,v.style.opacity=C}j();let ge=new ResizeObserver(j);ge.observe(o);function N(){cancelAnimationFrame(S),ge.disconnect(),w.remove(),k.classList.remove("ar-moving"),f.style.removeProperty("--drawer")}function xe(E){cancelAnimationFrame(S);let T=performance.now(),B=C;function U(K){let _=be()?1:Math.min(1,Math.max(0,K-T)/240);C=B+(E-B)*(1-(1-_)**3),j(),_<1?S=requestAnimationFrame(U):E||N()}B===E&&!E?N():U(T)}return v.decode().then(()=>{w.isConnected&&xe(1)},N),{clear:N,close:()=>xe(0)}}function Ye({finds:e,act:a}){H=null;let o=t("p",{class:"ar-say","aria-live":"off"}),r=e&&He(e),n=()=>r?[t("span",{},g("more.new"))," ",t("a",{href:`#view=flow&find=${r.id}`,"data-more":"new","data-keep":"more-new"},M(r.title)),t("span",{},`, ${O(I(r.fresh))}`)]:[],c=()=>r?[t("a",{class:"ar-notice",href:`#view=flow&find=${r.id}`,"data-more":"new","data-keep":"more-new"},t("span",{},g("more.new")," ",I(r.fresh)),t("b",{},M(r.title)))]:[],l="",i=null,x,h=m=>{if(l===m)return;let f=z.more;i?.clear(),i=f.style==="office"?ha(f,m):null,l=m;let $=m==="news"&&r?f.style==="place"?c():n():[t("span",{},ce(D(m),e))];o.replaceChildren(...$),f.root.toggleAttribute("data-chosen",!0),f.root.querySelectorAll("[data-drawer]").forEach(v=>v.toggleAttribute("data-now",v.dataset.drawer===m))},d={onclick:m=>{W=m.currentTarget.dataset.drawer,history.replaceState({...history.state,drawer:W},"")}},s=(m,f,...$)=>{let v=D(m);return t("a",{class:"ar-link",href:R(v),"data-more":v,"data-drawer":m,"data-keep":`more-${v}`,style:f,...d},...$)},p=()=>re(oa,g("view.flow")),b=()=>t("h2",{id:"page-title",class:"vh",tabIndex:-1},g("view.more")),u=({style:m})=>{let f=W||l||history.state?.drawer;x?.destroy(),i?.clear(),i=null,l="",z.more?.root.removeAttribute("data-chosen"),o.replaceChildren(...m==="place"?c():n());let $=t("nav",{class:"ar-quiet","aria-label":g("view.more")},pe({act:a},["compare","about"]));if(requestAnimationFrame(()=>{if(!o.isConnected)return;let w=[...z.more.root.querySelectorAll("a[data-drawer]")].map(k=>({node:k,id:k.dataset.drawer}));x=te({rows:w,initial:f,preview:h,preload:k=>m==="office"&&J(L[`office-more-${k}`])})}),m==="office")return[{on:["say"],node:t("div",{class:"ar-card"},b(),o)},{on:["links"],node:$},...se.office.flatMap(w=>ma(w,e,d)),{on:["back"],node:p()}];let v=(w,k)=>{let S=Z(w),C=Z(`view-${w}`)[1]-S[1],j=C/(S[3]-S[1]);return{on:[w],node:s(w,`--part:${j}`,k===0&&b(),t("i",{class:"ar-lit","aria-hidden":"true",style:he(S)}),t("b",{style:`height:${j*100}%`},me(D(w),e)))}};return[...se.place.map(v),{on:["foot"],node:t("div",{class:"ar-foot",style:`--slip:url("${L["place-map-slip"]}")`},p(),$,o)}]};Ke();let y=Ve("more",u,null);if(W){let m=W;W="",requestAnimationFrame(()=>{!y.isConnected||l||y.querySelector('a[data-drawer="'+m+'"]')?.focus({preventScroll:!0})})}return y}function fa(e,a,o,r){let n=a.querySelector("[data-open]"),c=a.querySelector(".snaps.open");if(n){let h=(o.at||"").split(".").filter(s=>s&&s!==n.dataset.open),d=s=>s&&(()=>{let p=[...h,s].join(".");o.turn(p),Q(e,{at:p})});return{back:()=>{o.turn(h.join(".")),Q(e,{at:h.join(".")})},words:A(e),prev:d(n.dataset.before),next:d(n.dataset.after),names:["find.prev","find.next"]}}if(c){let[h,d]=c.querySelector(".section-turn").children,s=p=>p?.matches("button")&&(()=>p.click());return{back:()=>c.querySelector(".back").click(),words:A(e),prev:s(h),next:s(d),names:["page.prev","page.next"]}}let l=se[r].map(D).filter(h=>ne.includes(h)),i=l.indexOf(e),x=h=>l[(i+h+l.length)%l.length];return{back:ra,words:g("view.more"),prev:We(x(-1)),next:We(x(1)),sections:[x(-1),x(1)]}}function ga(e,a){let o=t("span",{class:"ar-secret",hidden:!0}),r,n=c=>{let l=c.target.closest(".sec-row");if(!l||l===r||!o.isConnected)return;r?.removeAttribute("data-preview"),r=l,o.hidden=!0,o.replaceChildren();let i=a.at.get(l.dataset.find)?.picture;if(!i)return;let x=t("img",{alt:"",decoding:"async",src:G(i)});o.append(x),x.decode().then(()=>{o.firstChild===x&&(l.setAttribute("data-preview",""),o.hidden=!1)}).catch(()=>{})};return e.addEventListener("pointerover",n),e.addEventListener("focusin",n),o}function xa(e,a,o){let r=[...e.querySelectorAll(".case-head")].map(s=>({node:s,id:s.closest(".case").dataset.find}));if(!r.length)return;let n=t("button",{class:"ar-example",type:"button"}),c=new Map(r.map(s=>[s.id,s.node])),l=s=>o==="refuted"&&a.at.get(s),i=s=>l(s)?.picture?Pe(l(s)):null,x=history.state?.archiveRow,h=x?.url===location.hash?x.id:void 0,d=s=>{if(Oe()==="table")for(let p of r)p.id===s?p.node.setAttribute("aria-current","true"):p.node.removeAttribute("aria-current")};d(h),te({rows:r,initial:h,frame:n,preload:s=>J(i(s)?.src),async preview(s,p){let b=c.get(s),u=l(s),y=await J(i(s)?.src);if(!p())return;let m=u?[I(u.from),O(M(u.title))].filter(Boolean).join(" · "):b.textContent,f=b.closest(".case")?.querySelector(".try p:last-child")?.textContent;n.dataset.row=s,n.classList.toggle("photo",!!y),n.replaceChildren(y||t("span",{},f),t("b",{},m))},enlarge(s){let p=i(s);p?ye([p],0,t):c.get(s).click()}});for(let{node:s,id:p}of r)s.addEventListener("click",()=>{d(p),history.replaceState({...history.state,archiveRow:{url:location.hash,id:p}},"")},!0);return n}function Ga(e,a,o){let r=t("div",{class:`ar-in ar-${e}`},a),{finds:n}=o,c=e==="secrets"&&ga(r,n),l=e==="refuted"&&xa(r,n,e),i=h=>{let d=fa(e,r,o,h),s=ze(r.parentElement),p=[-1,1].map(u=>s?.has(u)),b=u=>O(p[u]?g(u?"archive.page.next":"archive.page.prev"):d.sections?A(d.sections[u]):g(`archive.${d.names[u]}`));p[0]&&(d.prev=()=>s.step(-1)),p[1]&&(d.next=()=>s.step(1)),H={now:d,fill:()=>i(h)},q.back.replaceChildren(re(d.back,d.words)),q.prev.replaceChildren(...b(0)?[oe("plate-prev",b(0),d.prev,"prev")]:[]),q.next.replaceChildren(...b(1)?[oe("plate-next",b(1),d.next,"next")]:[])},x=({style:h})=>{i(h);let d=t("p",{class:"ar-title","aria-hidden":"true",style:Ue(e,{high:!1})},t("b",{},me(e,n))),s=Object.entries(q).map(([k,S])=>({on:[k],node:S}));if(h==="office")return[{on:["title"],node:d},{on:["sheet"],node:r,sheets:!0},{on:["back"],node:q.back},{on:["next"],node:t("div",{class:"ar-turns"},q.prev,q.next)}];let[p,b,u,y]=Z(`view-${e}`),[[m,f],,[$,v]]=P.place.section.desk.surfaces.room.quad,w=Math.min(1,(y-b)*($-m)/(u-p)/(v-f));return[{on:["sign"],node:d},{on:["room"],node:l||t("i",{class:"ar-view","aria-hidden":"true",style:`height:${w*100}%;${he([p,y-w*(v-f)*(u-p)/($-m),u,y])}`},c)},{on:["panel"],node:r,sheets:!0},...s]};return Ke(),Ve("section",x,h=>{h.composedPath().some(d=>d.matches?.(".rm-page, .lf-foot"))||q.back.querySelector(".pl").click()})}var ua=()=>q.back.isConnected&&H?.fill();addEventListener("keydown",e=>{let a={ArrowLeft:"prev",ArrowRight:"next"}[e.key];if(!a||!H||!z.section?.root.isConnected||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!document.getElementById("card").hidden||e.target.closest?.("input, select, textarea, [role=tablist], dialog, pre"))return;let o=H.now[a];o&&(e.preventDefault(),o())});var wa=()=>{let{page:e}=document.getElementById("page").dataset;return(e==="more"||ne.includes(e))&&!document.querySelector("#page .hoist, #page .sec-room")&&e};addEventListener("resize",()=>{let e=wa();e&&de()!==!!document.querySelector("#page .rm")&&Q(e)});var va={materials:"more.strings.name",gallery:"more.gallery.name",ties:"more.ties.name"},ba={gallery:"more.gallery"},ya={gallery:["materials","files"]},Je=["refuted","compare","about"],ka=({state:e})=>["refuted","closed"].includes(e),fe={refuted:e=>e.nodes.filter(ka).length,people:()=>232},A=e=>g(va[e]||X[e].title),De=(e,a)=>({...fe,open:o=>Te(o).length,secrets:o=>o.section("secret").length})[e]?.(a)??null,ce=(e,a)=>e==="open"&&a?g("more.open.both",{both:O(Le(a))}):g(ba[e]||X[e].about),He=e=>{let a=V(e.nodes);return a&&{id:a.id,title:a.title,fresh:ae(a)}},R=e=>{if(e==="people")return"#view=people&list=arg";let[a,o]=ya[e]||[e];return`#view=${a}${o?`&at=${o}`:""}`},$a={messages:()=>ee["door-messages"],files:()=>we("orb_room-1"),news:e=>e&&G(V(e.nodes).picture)};function pe({act:e},a=Je.slice(1)){return[...a.map(o=>t("a",{class:"plain",href:R(o),"data-more":o,"data-keep":`more-${o}`},A(o))),t("button",{type:"button",class:"plain","data-more":"help","data-keep":"more-help",onclick:()=>e("help")},g("more.help"))]}function dt({finds:e,act:a}){if(de())return Ye({finds:e,act:a});let o=i=>e&&fe[i]&&t("small",{},F(fe[i](e))),r=e&&V(e.nodes),n=i=>t("li",{"data-door":i},t("a",{class:"arch-door",href:R(i),"data-more":i,"data-keep":`more-${i}`},t("img",{src:$a[i](e),alt:"",decoding:"async"}),t("span",{class:"arch-say"},t("b",{},A(i),i==="news"&&Y()>0&&t("span",{class:"ct",title:O(g("up.fresh",{n:Y()}))},String(Y()))),t("span",{},g(X[i].about))))),c=e&&t("li",{},t("a",{class:"arch-row",href:R("secrets"),"data-more":"secrets","data-keep":"more-secrets"},t("b",{},g("flow.group.secret")," ",t("small",{},F(e.section("secret").length))),t("span",{},g("more.secrets")))),l=i=>t("li",{},t("a",{class:"arch-row",href:R(i),"data-more":i,"data-keep":`more-${i}`},t("b",{},A(i)," ",o(i)),t("span",{},ce(i,e))));return[t("header",{class:"arch-head"},t("h2",{id:"page-title",tabIndex:-1},g("view.more")),r&&t("p",{class:"arch-new"},t("span",{},g("more.new")),t("a",{href:`#view=flow&find=${r.id}`,"data-more":"new"},M(r.title)),t("span",{},I(ae(r))))),t("ul",{class:"arch-doors"},Fe.map(n)),t("ul",{class:"arch-rows"},[c,...Ie.map(l)]),t("footer",{class:"arch-rest"},pe({act:a},Je))]}export{A as a,De as b,ce as c,He as d,R as e,pe as f,dt as g,de as h,Ye as i,Ga as j,ua as k};
