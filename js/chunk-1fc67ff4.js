import{_39_c as je,_39_d as Le}from"./shared-6ace96e0.js";import{_40_c as re,_40_d as oe}from"./shared-6ace96e0.js";import{_41_b as J}from"./shared-6ace96e0.js";import{a as $e}from"./chunk-5bc3160f.js";import{_28_a as Pe}from"./app-6ace96e0.js";import{_20_d as Re}from"./app-6ace96e0.js";import{_30_a as Te,_30_b as ne,_30_c as Fe,_30_d as Q}from"./app-6ace96e0.js";import{_21_a as Se}from"./app-6ace96e0.js";import{_26_a as qe,_26_b as Oe,_26_d as P,_26_f as ze,_26_g as Ae,_26_j as Ce,_26_o as Ee}from"./app-6ace96e0.js";import{_12_I as ye,_12_f as V,_12_fa as ke,_12_r as te,_12_s as Y}from"./app-6ace96e0.js";import{_13_I as ae,_13_J as Z,_13_R as M}from"./app-6ace96e0.js";import{_3_f as be,_3_l as ve,_3_u as t}from"./app-6ace96e0.js";import{_14_G as we,_14_c as xe,_14_y as G}from"./app-6ace96e0.js";import{_4_C as F,_4_G as I,_4_q as q,_4_w as f}from"./app-6ace96e0.js";import{_15_f as ee,_15_g as T}from"./app-6ace96e0.js";var Ie=`@layer parts{/* The page Archive as a scene (archive_room.js): the cabinet of the office, the house of the place, and the open section in both. */\r
#page .sheet-page:has(> .rm:is([data-room=more], [data-room=section])) { display: block; max-width: none; min-height: 0; margin: 0; padding: 0; background: none; box-shadow: none; }\r
.rm:is([data-room=more], [data-room=section]) { font-family: var(--sans); }\r
.rm:is([data-room=more], [data-room=section]) .rm-page { line-height: 1.35; }\r
.rm-lay[data-way=ink] .pl { color: var(--ink); }\r
\r
\r
.rm:is([data-room=more], [data-room=section]) .pl { font: 650 clamp(19px, calc(var(--h) * 0.44), 30px)/1 var(--head); word-spacing: 0.12em; }\r
.rm[data-room=section] .pl svg { width: calc(var(--h) * 0.6); height: calc(var(--h) * 0.6); fill: none; stroke: currentColor; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }\r
.rm[data-room=section] .pl:disabled { opacity: 0.35; }\r
.ar-key, .ar-card, .ar-quiet, .ar-foot { height: 100%; }\r
.ar-turns { display: grid; grid-template-columns: 1fr 1fr; height: 100%; }\r
.ar-turns .ar-key + .ar-key { border-left: 1px solid currentColor; }\r
.rm[data-room=more][data-style=office] .rm-back::before { content: ''; position: absolute; bottom: 100%; width: 100%; height: .38%; background: var(--ground) center top / 100% auto; transform-origin: center bottom; transform: scaleY(8); }\r
.rm[data-room=more][data-style=office][data-band] .rm-plate { mask: linear-gradient(#000 calc(100% - 36px), transparent); }\r
\r
/* A window that is too high for its width gets a lower scene, and the dark goes on below it. */\r
.rm:is([data-room=more], [data-room=section]) { padding-bottom: var(--below, 0); }\r
.rm[data-low] > .rm-run > .rm-stage { background: transparent; }\r
.rm[data-low] .rm-plate { mask: linear-gradient(#000 calc(100% - 16px), transparent); }\r
\r
/* ---- labels and signs: the letters follow the height of the label and the length of the words ---- */\r
.ar-link, .ar-press { position: absolute; inset: 0; color: inherit; text-decoration: none; }\r
.ar-link b, .ar-title b { font: 650 var(--sign, 24px)/1 var(--head); text-wrap: balance; }\r
.ar-link small, .ar-title small { font: 450 1em/1 var(--head); color: var(--soft); }\r
.ar-link small:empty, .ar-title small:empty { display: none; }\r
[data-style=office] :is(.ar-link, .ar-title) { --sign: clamp(var(--px16, 16px), min(calc(var(--h) * (0.63 - 0.16 * var(--lines))), calc(var(--w) * 0.9 / var(--long) / 0.38)), 58px); display: grid; place-items: center; margin: 0; padding: 0 4%; text-align: center; }\r
[data-style=office] .ar-title { height: 100%; }\r
[data-style=office] .ar-link[data-now] b > span { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.16em; }\r
[data-style=office] .rm-page:has(> .ar-link), [data-style=office] .ar-link, .ar-slide, .ar-slide img { pointer-events: none; }\r
\r
.ar-slide { position: absolute; z-index: 1; overflow: hidden; }\r
.ar-slide img { display: block; width: 100%; height: 100%; opacity: 0; }\r
.ar-moving { z-index: 2; }\r
.ar-moving > .rm-page { transform: var(--drawer) !important; }\r
\r
.ar-card { display: grid; align-content: center; padding: 0 4%; container-type: size; }\r
@container (height < 64px) {\r
  .ar-card .ar-say { line-height: 1.1; text-wrap: pretty; font-family: var(--head); font-size: var(--px16, 16px); }\r
}\r
.ar-say { margin: 0; font-size: clamp(var(--px15, 15px), calc(var(--h) * 0.25), 20px); line-height: 1.22; text-wrap: balance; }\r
.ar-say a { color: inherit; font-weight: 650; text-underline-offset: 0.16em; }\r
.ar-quiet { display: flex; flex-wrap: wrap; align-items: center; align-content: center; gap: 0 1.1em; padding: 0 3%; font-size: clamp(var(--px15, 15px), calc(var(--h) * 0.25), 20px); line-height: 1.22; }\r
.rm[data-room=more] [data-on=links] .ar-quiet { display: grid; grid-template-rows: repeat(2, auto); grid-auto-flow: column; grid-auto-columns: max-content; justify-items: start; gap: 0 .85em; font-size: clamp(var(--px12, 12px), min(var(--h) * .27, var(--w) * .047), 20px); }\r
.ar-quiet .plain { min-height: 0; padding: 0; border: 0; background: none; color: var(--ink); font: inherit; text-decoration: underline; text-decoration-color: color-mix(in srgb, currentColor 40%, transparent); text-underline-offset: 0.18em; white-space: nowrap; }\r
.ar-quiet .plain:hover:where(:not([data-selection])) { text-decoration-color: currentColor; }\r
.ar-quiet [aria-pressed]::before { content: ''; display: inline-block; width: 0.68em; height: 0.68em; margin-right: 0.42em; border: 1.5px solid currentColor; }\r
.ar-quiet [aria-pressed=true]::before { background: currentColor; }\r
\r
/* ---- the house: a chosen room is lit ---- */\r
.ar-lit { position: absolute; inset: 0; background-repeat: no-repeat; opacity: 0.9; transition: opacity 0.45s ease-out; }\r
[data-chosen] .ar-lit { opacity: 0.72; }\r
[data-chosen] .ar-link[data-now] .ar-lit { opacity: 1; }\r
[data-style=place] .ar-link b { position: relative; display: flex; align-items: center; padding: 0 max(3.6%, 0.52lh); --sign: clamp(var(--px16, 16px), min(calc(var(--h) * var(--part) * .44), 1.65vw), 28px); }\r
\r
[data-style=place] .ar-title { --sign: clamp(18px, calc(var(--h) * 0.47), 36px); display: grid; align-content: center; height: 100%; margin: 0; padding: 0 2.8%; }\r
[data-style=place] .ar-link[data-drawer=materials] b { --sign: clamp(var(--px15, 15px), calc(var(--w) * .089), 28px); }\r
[data-style=place] .ar-link[data-drawer=refuted] b { --sign: clamp(var(--px15, 15px), calc(var(--w) * .074), 28px); }\r
[data-style=place] .ar-link[data-drawer=solved]:lang(da) .ar-name,\r
[data-style=place] .ar-link[data-drawer=messages]:lang(ru) .ar-name { translate: 0 .0625em; }\r
[data-style=place] .ar-link small { white-space: nowrap; }\r
.rm[data-room=more][data-style=place] .rm-plate { translate: 0 -0.9%; }\r
.rm[data-room=more][data-style=place] .rm-stage { box-sizing: content-box; padding-bottom: var(--foot-space); }\r
.rm[data-archive-sides] .rm-stage::before { content: ''; position: absolute; inset: 0; background: var(--margin-material, linear-gradient(#0a0c0d,#151919 56%,#101212 88%,#090b0c)); }\r
.rm[data-archive-sides] .rm-plate > :is(.rm-back, .rm-front) { mask: linear-gradient(90deg, transparent, #000 170px calc(100% - 170px), transparent); }\r
.rm[data-room=more][data-style=place] .rm-page[data-on=foot] { display: flex; align-items: flex-end; min-height: calc(var(--h) + var(--foot-space)); }\r
.ar-foot {\r
  --slab: var(--slip) 22 72 fill / 6px 21px stretch;\r
  display: flex; align-items: center; gap: clamp(8px, 1vw, 22px);\r
  width: 100%; height: clamp(44px, calc(var(--h) * 1.77), 54px);\r
  font: 600 clamp(var(--px14, 14px), .91vw, 19px)/1.05 var(--sans);\r
}\r
.rm[data-room=more] .ar-foot > .pl {\r
  flex: none; width: auto; height: calc(100% + 4px); padding: 0 clamp(22px, 1.6vw, 36px);\r
  border: 0 solid; border-image: var(--slab); box-shadow: 0 4px 6px #000d;\r
  font: inherit; font-weight: 750; font-size: 1.17em; color: #ffdc98; text-shadow: 0 1px 2px #080a0a;\r
}\r
.ar-foot > .ar-quiet { flex-wrap: nowrap; gap: clamp(5px, .5vw, 12px); padding: 0; font-size: 1em; }\r
.ar-foot > .ar-quiet > .plain, .ar-foot > .ar-say {\r
  height: 100%; padding: 0 clamp(21px, 1.5vw, 34px); margin: 0; border: 0 solid;\r
  border-image: var(--slab); box-shadow: 0 3px 5px #000c;\r
  display: grid; place-content: center; color: #fff8e8; text-decoration: none;\r
  text-shadow: 0 1px 2px #080a0a; text-align: center;\r
}\r
.ar-foot > .ar-say {\r
  flex: 1; min-width: 0; align-self: flex-end; height: auto; min-height: 100%; padding-block: calc(.56lh + 3px);\r
  font: 530 clamp(var(--px15, 15px), calc(var(--w) * .011), 19px)/1.05 var(--head); text-wrap: balance;\r
}\r
.ar-foot .ar-notice { display: flex; align-items: baseline; flex-wrap: wrap; justify-content: center; gap: 0 .5em; text-decoration: none; }\r
.ar-foot .ar-notice span { color: #f7cc96; font-weight: 500; }\r
.ar-foot .ar-notice b { font-weight: 680; }\r
.ar-foot :is(.plain, .ar-notice, .pl):is(:hover:where(:not([data-selection])), :focus-visible:where(:not([data-selection]))) { text-decoration: underline; text-underline-offset: .15em; color: white; }\r
\r
@media (max-width: 1440px), (max-height: 730px) {\r
  .ar-foot { font-family: var(--head); font-size: var(--px17, 17px); gap: 8px; }\r
}\r
@media (max-width: 1130px), (max-height: 610px) {\r
  .ar-foot > .ar-quiet > .plain, .ar-foot > .ar-say { padding-inline: 15px; }\r
  .ar-foot { --slab: var(--slip) 22 72 fill / 5px 15px stretch; gap: 3px; font-size: var(--px15, 15px); }\r
}\r
.ar-view { position: absolute; left: 0; right: 0; bottom: 0; background-repeat: no-repeat; }\r
.ar-secret { position: absolute; inset: 9% 3.5% 4% 42%; padding: 1.3%; border: 2px solid #434541; background: #0a0d0e; box-shadow: 0 5px 0 #070909, 0 8px 11px #000b; }\r
.ar-secret img { display: block; width: 100%; height: 100%; object-fit: contain; }\r
.ar-secrets .sec-row[data-preview] b { text-decoration: underline; text-underline-offset: .14em; }\r
\r
/* ---- the section on the sheet and on the panel ---- */\r
.ar-in { container-type: inline-size; display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: 18px; padding: 30px 0 70px; font-size: var(--px16, 16px); line-height: 1.45; }\r
[data-style=office] .ar-in { padding: 34px 5.2% 74px; }\r
.ar-in > .page-head, .ar-in > .open-head { padding: 0; }\r
.ar-in #page-title { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\r
.ar-in.ar-in .page-head .said { max-width: none; margin: 0; font-size: var(--px17, 17px); }\r
.ar-in.ar-in :is(.note, .meta, .label, .num, small) { font-size: var(--px15, 15px); }\r
.ar-in.ar-in :is(.choices, .solve-index) button { min-height: 38px; padding: 0 12px; border: 1.5px solid var(--edge); border-radius: 0; background: none; color: var(--ink); font-size: var(--px15, 15px); box-shadow: none; }\r
\r
.ar-in.ar-in .choices button[aria-pressed=true] { background: var(--strong); color: var(--strong-on); }\r
.ar-in.ar-in :is(.open-desk, .solve-body, .snaps), .ar-in.ar-in .cases.two .case { display: grid; grid-template-columns: minmax(0, 1fr); }\r
.ar-in.ar-in .open-list { max-height: none; padding: 0; overflow: visible; position: static; }\r
.ar-in.ar-in .open-find { position: static; max-height: none; padding: 0; border: 0; background: none; box-shadow: none; overflow: visible; }\r
.ar-in.ar-in .solve-stage { width: clamp(17rem, calc((var(--h) - 396px) / var(--tall)), 34rem); max-width: 100%; background: #14100c; color-scheme: dark; }\r
@container (max-width: 739px) { .ar-in .open-row > span { display: flex; align-items: baseline; justify-content: space-between; gap: 0 18px; } .ar-in.ar-in .open-row .note { flex: none; max-width: 42%; text-align: right; } .ar-in.ar-in .open-row { padding-inline: 0; } }\r
@container (min-width: 740px) {\r
  .ar-in.ar-in .open-list, .ar-in.ar-in.ar-in .snap-index ol { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 34px; }\r
  .ar-in.ar-in .open-list > .more { grid-column: 1 / -1; }\r
}\r
@container (min-width: 480px) { .ar-in.ar-in.ar-in .snap-index ol { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 26px; } }\r
@container (min-width: 540px) { .ar-in.ar-in.ar-in .solve-body { grid-template-columns: fit-content(60%) minmax(0, 1fr); gap: 0 30px; } }\r
@media (max-height: 760px) {\r
  .ar-in.ar-in { gap: 12px; padding-top: 24px; }\r
  .ar-in.ar-in .solve-index { gap: 2px 16px; padding-bottom: 8px; }\r
  .ar-in.ar-in .solve-index button { min-height: 24px; padding: 0; border: 0; text-decoration: underline; text-underline-offset: 0.2em; }\r
  .ar-in.ar-in .solve-stage { width: clamp(10.5rem, calc((var(--h) - 300px) / var(--tall)), 34rem); }\r
  .ar-in.ar-in .solve-bar :is(.solve-track, .solve-count) { display: none; }\r
  .ar-in.ar-in .page-head:has(~ .solve-index) .said { display: none; }\r
  .ar-in.ar-in .solve-stage .solve-bar { gap: 6px; padding: 0 0 4px; }\r
  .ar-in.ar-in .solve-stage .solve-bar button { padding-inline: 10px; }\r
}\r
.ar-in.ar-in .sieve { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 20px; }\r
.ar-in.ar-in .picks label { display: flex; align-items: center; gap: 10px; }\r
.ar-in.ar-in .sieve .picks { margin: 0; }\r
.ar-in.ar-in .open-head .picks { justify-content: start; margin: 0; }\r
.ar-in.ar-in .open-list, .ar-in.ar-in .open-row { background: none; }\r
\r
.ar-in.ar-in .state-title .num { font-size: 20px; }\r
.ar-in.ar-in .who-find { min-height: 32px; }\r
.ar-in.ar-in .solve-bar { --soft: #c9b994; --line: #8a7658; --ink: #e8dcc4; --page3: #2b231a; --edge: #8a7658; background: none; color: var(--ink); }\r
.ar-in.ar-in .solve-bar button { border: 1px solid var(--edge); background: var(--page3); color: var(--ink); }\r
.ar-in.ar-in .solve-bar button:disabled { opacity: 0.45; }\r
.ar-in.ar-in .snaps:not(.open) .snap, .ar-in.ar-in .snaps.open .snap-index, .ar-in.ar-in .page-head:has(+ .snaps.open), .ar-in.ar-in .snap .back { display: none; }\r
.ar-in.ar-in .snap-index { position: static; max-height: none; padding: 0; overflow: visible; }\r
.ar-in.ar-in .snap-index button { grid-template-columns: 4.6rem minmax(0, 1fr) auto; padding: 8px 0; }\r
.ar-in.ar-in .snap-index button[aria-current] { background: none; box-shadow: none; font-weight: 400; }\r
.ar-in.ar-in .snap-index :is(time, i, button > span) { font-size: var(--px15, 15px); }\r
.ar-in.ar-in .glass { background: #14100c; color: #d8e6d4; }\r
.ar-in.ar-in .glass pre { max-height: none; font-size: var(--px15, 15px); white-space: pre-wrap; overflow-wrap: anywhere; }\r
.ar-in .try { padding-left: 0; }\r
\r
/* The list of the secrets, also as a page of its own. */\r
.sec-list { display: grid; }\r
.sheet-page .sec-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: baseline; gap: 3px 18px; width: 100%; padding: 14px 0; border: 0; border-top: 1px solid var(--rule); border-radius: 0; background: none; box-shadow: none; color: var(--ink); text-align: left; white-space: normal; cursor: pointer; }\r
.sheet-page .sec-row b { font: 700 clamp(23px, 1.65vw, 31px)/1.08 var(--head); }\r
.sheet-page .sec-row:hover:where(:not([data-selection])) b { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.14em; }\r
.sec-row .sign { font-size: var(--px15, 15px); }\r
.sec-say { grid-column: 1; max-width: 46em; font-size: clamp(var(--px16, 16px), 0.95vw, 18px); line-height: 1.42; color: var(--soft); }\r
\r
.ar-sample { display:none; }\r
@media (min-width:1640px) and (min-height:920px) {\r
 .rm[data-room=more][data-style=office] .ar-link {\r
   --sign:28px; grid-template-columns:22% 1fr; gap:3%; padding-inline:3%;\r
 }\r
 .rm[data-room=more][data-style=office] .ar-sample {\r
   display:block; width:100%; aspect-ratio:1.75; background-repeat:no-repeat;\r
   outline:1px solid #28180970; box-shadow:1px 2px 3px #27180766;\r
 }\r
 .rm[data-room=more][data-style=office] .ar-link b { line-height:1.02; }\r
 .rm[data-room=more][data-style=place] .ar-link b { --sign:28px; }\r
}\r
\r
.ar-example { display:grid; grid-template-rows:minmax(0,1fr) auto; gap:12px; width:100%; height:100%; padding:3%; color:#e8dfcf; background:#101718; border:0; font:550 clamp(var(--px16, 16px),calc(var(--w) * .038),25px)/1.25 var(--head); white-space:normal; text-wrap:balance; }\r
.ar-example.photo { cursor:zoom-in; }\r
.ar-example img { width:100%; height:100%; min-height:0; object-fit:contain; }\r
.ar-example > span { align-self:safe center; max-height:100%; overflow:auto; overflow-wrap:anywhere; }\r
.ar-in .case-head[data-selected] { box-shadow:inset 4px 0 var(--red); padding-inline-start:9px; }\r
\r
.rm[data-room=more][data-style=place][data-fit-height] {padding-bottom:0}\r
.rm[data-room=more][data-style=place][data-fit-height] .rm-stage {padding-bottom:calc(var(--foot-space) + var(--below))}\r
.rm[data-room=more][data-style=place][data-fit-height] .rm-plate {translate:none;mask:none;scale:1 var(--archive-height)}\r
}`;ke("archive-room",Ie);var se={office:["secrets","open","solved","gallery","materials","terminal","people","ties","refuted","messages","files","news"],place:["solved","people","gallery","terminal","messages","files","news","secrets","open","materials","ties","refuted"]},W=e=>e,ta="#view=more",ra="#view=flow",He={files:async()=>(await Se()).filter(({shelf:e})=>e==="cut").length,news:async()=>(await Pe()).length,messages:async()=>(await $e()).rows.length,solved:async()=>(await (import("./chunk-7875667f.js").catch(()=>{}),import("./solved-6b1b39cf.js"))).PUZZLES},oa=["secrets","open","people","refuted"],le=new Map,z={},O=Object.fromEntries(["back","prev","next"].map(e=>[e,t("div",{class:"ar-key"})])),H=null,B="",de=()=>!xe()&&innerWidth>innerHeight&&Ce("more"),Me=e=>()=>location.hash=R(e),Be=(e,a)=>le.get(e)??(a?De(e,a):null),me=(e,a)=>t("span",{class:"ar-name"},t("span",{},A(e)),"  ",t("small",{"data-sum":e},Be(e,a)===null?"":F(Be(e,a)))),na=20,ia=3;function Ne(e,{high:a=!0}={}){let r=q(A(e)),o=r.length+(e in He||oa.includes(e)?ia:0),n=a&&o>na;return`--long:${n?Math.max(Math.ceil(o/2)+3,...r.split(" ").map(c=>c.length)):o};--lines:${n?2:1}`}var ie=!1;async function Ue(){if(!(ie||navigator.connection?.saveData)){ie=!0,await new Promise(e=>(window.requestIdleCallback||setTimeout)(e,{timeout:2500}));for(let[e,a]of Object.entries(He))if(!le.has(e)){let r=await a().catch(()=>null);if(r===null)continue;le.set(e,r),document.querySelectorAll(`#page [data-sum="${e}"]`).forEach(o=>o.textContent=q(F(r)))}ie=!1}}var sa=()=>new URL(T[`place-more-lit-${be()}`],document.baseURI);function he([e,a,r,o]){let[n,c]=P.place.more.desk.size,l=r-e,i=o-a;return`background-image:url("${sa()}");background-size:${n/l*100}% ${c/i*100}%;background-position:${e/(n-l)*100}% ${a/(c-i)*100}%`}var X=e=>{let[[a,r],,[o,n]]=P.place.more.desk.surfaces[e].quad;return[a,r,o,n]},la={office:{more:.536,section:.638},place:{more:.536,section:.52}},Ke=560,_e=26,ca=e=>{if(e.style==="office"&&e.box.clientWidth>=1640){let n=P.office.more.desk.size[1],c=e.box.clientWidth*n/e.box.clientHeight;if(c>=1790&&c<1920)return c}let{size:a,zone:r}=P.place.more.desk,o=e.style==="place"?e.box.clientWidth*r[3]/(Math.max(Ke,e.box.clientHeight)-_e):0;return e.root.toggleAttribute("data-archive-sides",o>a[0]),o>a[0]?o:0},pa=e=>(a,r)=>{let o=e==="more"&&a.style==="place"?_e:0,n=Math.max(a.box.clientHeight,Ke)-o,c=Math.floor(r*la[a.style][e]),l=c<n;a.root.style.setProperty("--foot-space",`${o}px`);let i=o&&l&&n+o<=c*1.17;return a.root.toggleAttribute("data-fit-height",!!i),i&&a.root.style.setProperty("--archive-height",(n+o)/c),a.root.toggleAttribute("data-low",l),a.root.style.setProperty("--below",`${l?n-c:0}px`),l?c:o?n:0};function Ge(e,a,r){return z[e]?z[e].lay(a):z[e]=Ee(e,{box:document.getElementById("page"),lay:a,high:pa(e),across:e==="more"?ca:null,drawn:({stage:o})=>qe(o.querySelector(".rm-page.sheets"),{quiet:!0,on:()=>ua()})}),z[e].root.onclick=r,z[e].root}function da(e,a,r){let o=`drawer-${e}`,n=W(e),c=t("a",{class:"ar-press",href:R(n),"data-more":n,"data-keep":`more-${n}`,"data-drawer":e,"aria-labelledby":o,...r}),l=t("div",{class:"ar-link",id:o,"aria-hidden":"true","data-drawer":e,style:Ne(n)},t("i",{class:"ar-sample",style:he(X("view-"+e))}),t("b",{},me(n,a)));return[{on:[`press-${e}`],node:c},{on:[e],node:l}]}function ma(e,a){let{plate:r}=e,{size:[o,n],drawers:c,surfaces:l}=P.office.more.desk,{rect:[i,g,s,p],shift:[h,m],clipPercent:v,quad:w}=c[a],y=s-i,d=p-g,u=r.querySelector(`[data-on="${a}"]`),$=l[a].quad,b=t("img",{src:T[`office-more-${a}`],alt:"",draggable:!1}),x=t("div",{class:"ar-slide","data-slide":a,"aria-hidden":"true"},b);Object.assign(x.style,{left:`${100*i/o}%`,top:`${100*g/n}%`,width:`${100*y/o}%`,height:`${100*d/n}%`,clipPath:`polygon(${v.map(([E,L])=>`${E}% ${L}%`).join(",")})`});let k=u.parentElement;k.parentElement.append(x),k.classList.add("ar-moving");let S=0,C=0;function j(){let E=parseFloat(r.style.width)/o,L=$.map((D,U)=>D.map((K,_)=>E*(K+(w[U][_]-K)*C)));u.style.setProperty("--drawer",Ae(ze(parseFloat(u.style.width),parseFloat(u.style.height),L))),b.style.transform=`translate(${(C-1)*100*h/y}%, ${(C-1)*100*m/d}%)`,b.style.opacity=C}j();let ge=new ResizeObserver(j);ge.observe(r);function N(){cancelAnimationFrame(S),ge.disconnect(),x.remove(),k.classList.remove("ar-moving"),u.style.removeProperty("--drawer")}function ue(E){cancelAnimationFrame(S);let L=performance.now(),D=C;function U(K){let _=ve()?1:Math.min(1,Math.max(0,K-L)/240);C=D+(E-D)*(1-(1-_)**3),j(),_<1?S=requestAnimationFrame(U):E||N()}D===E&&!E?N():U(L)}return b.decode().then(()=>{x.isConnected&&ue(1)},N),{clear:N,close:()=>ue(0)}}function Ze({finds:e,act:a}){H=null;let r=t("p",{class:"ar-say","aria-live":"off"}),o=e&&We(e),n=()=>o?[t("span",{},f("more.new"))," ",t("a",{href:`#view=flow&find=${o.id}`,"data-more":"new","data-keep":"more-new"},M(o.title)),t("span",{},`, ${q(I(o.fresh))}`)]:[],c=()=>o?[t("a",{class:"ar-notice",href:`#view=flow&find=${o.id}`,"data-more":"new","data-keep":"more-new"},t("span",{},f("more.new")," ",I(o.fresh)),t("b",{},M(o.title)))]:[],l="",i=null,g,s=d=>{if(l===d)return;let u=z.more;i?.clear(),i=u.style==="office"?ma(u,d):null,l=d;let $=d==="news"&&o?u.style==="place"?c():n():[t("span",{},ce(W(d),e))];r.replaceChildren(...$),u.root.toggleAttribute("data-chosen",!0),u.root.querySelectorAll("[data-drawer]").forEach(b=>b.toggleAttribute("data-now",b.dataset.drawer===d))},p={onclick:d=>{B=d.currentTarget.dataset.drawer,history.replaceState({...history.state,drawer:B},"")}},h=(d,u,...$)=>{let b=W(d);return t("a",{class:"ar-link",href:R(b),"data-more":b,"data-drawer":d,"data-keep":`more-${b}`,style:u,...p},...$)},m=()=>re(ra,f("view.flow")),v=()=>t("h2",{id:"page-title",class:"vh",tabIndex:-1},f("view.more")),w=({style:d})=>{let u=B||l||history.state?.drawer;g?.destroy(),i?.clear(),i=null,l="",z.more?.root.removeAttribute("data-chosen"),r.replaceChildren(...d==="place"?c():n());let $=t("nav",{class:"ar-quiet","aria-label":f("view.more")},pe({act:a},["compare","about"]));if(requestAnimationFrame(()=>{if(!r.isConnected)return;let x=[...z.more.root.querySelectorAll("a[data-drawer]")].map(k=>({node:k,id:k.dataset.drawer}));g=te({rows:x,initial:u,preview:s,preload:k=>d==="office"&&Y(T[`office-more-${k}`])})}),d==="office")return[{on:["say"],node:t("div",{class:"ar-card"},v(),r)},{on:["links"],node:$},...se.office.flatMap(x=>da(x,e,p)),{on:["back"],node:m()}];let b=(x,k)=>{let S=X(x),C=X(`view-${x}`)[1]-S[1],j=C/(S[3]-S[1]);return{on:[x],node:h(x,`--part:${j}`,k===0&&v(),t("i",{class:"ar-lit","aria-hidden":"true",style:he(S)}),t("b",{style:`height:${j*100}%`},me(W(x),e)))}};return[...se.place.map(b),{on:["foot"],node:t("div",{class:"ar-foot",style:`--slip:url("${T["place-map-slip"]}")`},m(),$,r)}]};Ue();let y=Ge("more",w,null);if(B){let d=B;B="",requestAnimationFrame(()=>{!y.isConnected||l||y.querySelector('a[data-drawer="'+d+'"]')?.focus({preventScroll:!0})})}return y}function ha(e,a,r,o){let n=a.querySelector("[data-open]"),c=a.querySelector(".snaps.open");if(n){let s=(r.at||"").split(".").filter(h=>h&&h!==n.dataset.open),p=h=>h&&(()=>{let m=[...s,h].join(".");r.turn(m),J(e,{at:m})});return{back:()=>{r.turn(s.join(".")),J(e,{at:s.join(".")})},words:A(e),prev:p(n.dataset.before),next:p(n.dataset.after),names:["find.prev","find.next"]}}if(c){let[s,p]=c.querySelector(".section-turn").children,h=m=>m?.matches("button")&&(()=>m.click());return{back:()=>c.querySelector(".back").click(),words:A(e),prev:h(s),next:h(p),names:["page.prev","page.next"]}}let l=se[o].map(W).filter(s=>ne.includes(s)),i=l.indexOf(e),g=s=>l[(i+s+l.length)%l.length];return{back:ta,words:f("view.more"),prev:Me(g(-1)),next:Me(g(1)),sections:[g(-1),g(1)]}}function fa(e,a){let r=t("span",{class:"ar-secret",hidden:!0}),o,n=c=>{let l=c.target.closest(".sec-row");if(!l||l===o||!r.isConnected)return;o?.removeAttribute("data-preview"),o=l,r.hidden=!0,r.replaceChildren();let i=a.at.get(l.dataset.find)?.picture;if(!i)return;let g=t("img",{alt:"",decoding:"async",src:G(i)});r.append(g),g.decode().then(()=>{r.firstChild===g&&(l.setAttribute("data-preview",""),r.hidden=!1)}).catch(()=>{})};return e.addEventListener("pointerover",n),e.addEventListener("focusin",n),r}function ga(e,a,r){let o=[...e.querySelectorAll(".case-head")].map(s=>({node:s,id:s.closest(".case").dataset.find}));if(!o.length)return;let n=t("button",{class:"ar-example",type:"button"}),c=new Map(o.map(s=>[s.id,s.node])),l=s=>r==="refuted"&&a.at.get(s),i=s=>l(s)?.picture?Re(l(s)):null,g=history.state?.archiveRow;te({rows:o,initial:g?.url===location.hash?g.id:void 0,frame:n,preload:s=>Y(i(s)?.src),async preview(s,p){let h=c.get(s),m=l(s),v=await Y(i(s)?.src);if(!p())return;let w=m?[I(m.from),q(M(m.title))].filter(Boolean).join(" · "):h.textContent,y=h.closest(".case")?.querySelector(".try p:last-child")?.textContent;n.dataset.row=s,n.classList.toggle("photo",!!v),n.replaceChildren(v||t("span",{},y),t("b",{},w))},enlarge(s){let p=i(s);p?ye([p],0,t):c.get(s).click()}});for(let{node:s,id:p}of o)s.addEventListener("click",()=>{history.replaceState({...history.state,archiveRow:{url:location.hash,id:p}},"")},!0);return n}function Ka(e,a,r){let o=t("div",{class:`ar-in ar-${e}`},a),{finds:n}=r,c=e==="secrets"&&fa(o,n),l=e==="refuted"&&ga(o,n,e),i=s=>{let p=ha(e,o,r,s),h=Oe(o.parentElement),m=[-1,1].map(w=>h?.has(w)),v=w=>q(m[w]?f(w?"archive.page.next":"archive.page.prev"):p.sections?A(p.sections[w]):f(`archive.${p.names[w]}`));m[0]&&(p.prev=()=>h.step(-1)),m[1]&&(p.next=()=>h.step(1)),H={now:p,fill:()=>i(s)},O.back.replaceChildren(re(p.back,p.words)),O.prev.replaceChildren(oe("plate-prev",v(0),p.prev,"prev")),O.next.replaceChildren(oe("plate-next",v(1),p.next,"next"))},g=({style:s})=>{i(s);let p=t("p",{class:"ar-title","aria-hidden":"true",style:Ne(e,{high:!1})},t("b",{},me(e,n))),h=Object.entries(O).map(([k,S])=>({on:[k],node:S}));if(s==="office")return[{on:["title"],node:p},{on:["sheet"],node:o,sheets:!0},{on:["back"],node:O.back},{on:["next"],node:t("div",{class:"ar-turns"},O.prev,O.next)}];let[m,v,w,y]=X(`view-${e}`),[[d,u],,[$,b]]=P.place.section.desk.surfaces.room.quad,x=Math.min(1,(y-v)*($-d)/(w-m)/(b-u));return[{on:["sign"],node:p},{on:["room"],node:l||t("i",{class:"ar-view","aria-hidden":"true",style:`height:${x*100}%;${he([m,y-x*(b-u)*(w-m)/($-d),w,y])}`},c)},{on:["panel"],node:o,sheets:!0},...h]};return Ue(),Ge("section",g,s=>{s.composedPath().some(p=>p.matches?.(".rm-page"))||O.back.querySelector(".pl").click()})}var ua=()=>O.back.isConnected&&H?.fill();addEventListener("keydown",e=>{let a={ArrowLeft:"prev",ArrowRight:"next"}[e.key];if(!a||!H||!z.section?.root.isConnected||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!document.getElementById("card").hidden||e.target.closest?.("input, select, textarea, [role=tablist], dialog, pre"))return;let r=H.now[a];r&&(e.preventDefault(),r())});var xa=()=>{let{page:e}=document.getElementById("page").dataset;return(e==="more"||ne.includes(e))&&!document.querySelector("#page .hoist, #page .sec-room")&&e};addEventListener("resize",()=>{let e=xa();e&&de()!==!!document.querySelector("#page .rm")&&J(e)});var wa={materials:"more.strings.name",gallery:"more.gallery.name",ties:"more.ties.name"},ba={gallery:"more.gallery"},va={gallery:["materials","files"]},Ve=["refuted","compare","about"],ya=({state:e})=>["refuted","closed"].includes(e),fe={refuted:e=>e.nodes.filter(ya).length,people:()=>232},A=e=>f(wa[e]||Q[e].title),De=(e,a)=>({...fe,open:r=>je(r).length,secrets:r=>r.section("secret").length})[e]?.(a)??null,ce=(e,a)=>e==="open"&&a?f("more.open.both",{both:q(Le(a))}):f(ba[e]||Q[e].about),We=e=>{let a=Z(e.nodes);return a&&{id:a.id,title:a.title,fresh:ae(a)}},R=e=>{if(e==="people")return"#view=people&list=arg";let[a,r]=va[e]||[e];return`#view=${a}${r?`&at=${r}`:""}`},ka={messages:()=>ee["door-messages"],files:()=>we("orb_room-1"),news:e=>e&&G(Z(e.nodes).picture)};function pe({act:e},a=Ve.slice(1)){return[...a.map(r=>t("a",{class:"plain",href:R(r),"data-more":r,"data-keep":`more-${r}`},A(r))),t("button",{type:"button",class:"plain","data-more":"help","data-keep":"more-help",onclick:()=>e("help")},f("more.help"))]}function ct({finds:e,act:a}){if(de())return Ze({finds:e,act:a});let r=i=>e&&fe[i]&&t("small",{},F(fe[i](e))),o=e&&Z(e.nodes),n=i=>t("li",{"data-door":i},t("a",{class:"arch-door",href:R(i),"data-more":i,"data-keep":`more-${i}`},t("img",{src:ka[i](e),alt:"",decoding:"async"}),t("span",{class:"arch-say"},t("b",{},A(i),i==="news"&&V()>0&&t("span",{class:"ct",title:q(f("up.fresh",{n:V()}))},String(V()))),t("span",{},f(Q[i].about))))),c=e&&t("li",{},t("a",{class:"arch-row",href:R("secrets"),"data-more":"secrets","data-keep":"more-secrets"},t("b",{},f("flow.group.secret")," ",t("small",{},F(e.section("secret").length))),t("span",{},f("more.secrets")))),l=i=>t("li",{},t("a",{class:"arch-row",href:R(i),"data-more":i,"data-keep":`more-${i}`},t("b",{},A(i)," ",r(i)),t("span",{},ce(i,e))));return[t("header",{class:"arch-head"},t("h2",{id:"page-title",tabIndex:-1},f("view.more")),o&&t("p",{class:"arch-new"},t("span",{},f("more.new")),t("a",{href:`#view=flow&find=${o.id}`,"data-more":"new"},M(o.title)),t("span",{},I(ae(o))))),t("ul",{class:"arch-doors"},Te.map(n)),t("ul",{class:"arch-rows"},[c,...Fe.map(l)]),t("footer",{class:"arch-rest"},pe({act:a},Ve))]}export{A as a,De as b,ce as c,We as d,R as e,pe as f,ct as g,de as h,Ze as i,Ka as j,ua as k};
