import{_42_c as Se,_42_d as ze}from"./shared-dbed9fa2.js";import{_44_c as ee,_44_d as ae}from"./shared-dbed9fa2.js";import{_45_b as Z}from"./shared-dbed9fa2.js";import{a as L,b as ve,c as ye,f as ke,k as $e}from"./chunk-a71213f6.js";import{_28_a as qe}from"./app-dbed9fa2.js";import{_29_b as Oe}from"./app-dbed9fa2.js";import{_30_a as Ee,_30_b as te,_30_c as Ae,_30_d as V}from"./app-dbed9fa2.js";import{_21_a as be}from"./app-dbed9fa2.js";import{a as we}from"./chunk-3def5ab4.js";import{_6_ga as xe,_6_j as G}from"./app-dbed9fa2.js";import{_10_A as F,_10_q as X,_10_r as K}from"./app-dbed9fa2.js";import{_11_f as fe,_11_l as Q,_11_v as t}from"./app-dbed9fa2.js";import{_12_E as ue,_12_g as ge,_12_w as _}from"./app-dbed9fa2.js";import{_8_C as T,_8_G as M,_8_q as S,_8_w as f}from"./app-dbed9fa2.js";import{_13_f as J,_13_g as I}from"./app-dbed9fa2.js";var Ce=`@layer parts{/* The page Archive as a scene (archive_room.js): the cabinet of the office, the house of the place, and the open section in both. */\r
#page .sheet-page:has(> .rm:is([data-room=more], [data-room=section])) { display: block; max-width: none; min-height: 0; margin: 0; padding: 0; background: none; box-shadow: none; }\r
.rm:is([data-room=more], [data-room=section]) { font-family: var(--sans); }\r
.rm:is([data-room=more], [data-room=section]) .rm-page { line-height: 1.35; }\r
.rm-lay[data-way=ink] .pl { color: var(--ink); }\r
.rm-lay[data-way=ink] .pl:hover { background: rgb(60 36 10 / 0.12); }\r
.rm-lay[data-way=ink] .pl:focus-visible { outline-color: var(--ink); }\r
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
.rm[data-low] > .rm-run > .rm-stage::after { content: ''; position: absolute; inset: auto 0 0; height: 40px; background: linear-gradient(transparent, var(--floor)); pointer-events: none; }\r
\r
/* ---- labels and signs: the letters follow the height of the label and the length of the words ---- */\r
.ar-link, .ar-press { position: absolute; inset: 0; color: inherit; text-decoration: none; }\r
.ar-link b, .ar-title b { font: 650 var(--sign, 24px)/1 var(--head); text-wrap: balance; }\r
.ar-link small, .ar-title small { font: 450 1em/1 var(--head); color: var(--soft); }\r
.ar-link small:empty, .ar-title small:empty { display: none; }\r
[data-style=office] :is(.ar-link, .ar-title) { --sign: clamp(16px, min(calc(var(--h) * (0.63 - 0.16 * var(--lines))), calc(var(--w) * 0.9 / var(--long) / 0.38)), 58px); display: grid; place-items: center; margin: 0; padding: 0 4%; text-align: center; }\r
[data-style=office] .ar-title { height: 100%; }\r
[data-style=office] .ar-link[data-now] b > span { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.16em; }\r
[data-style=office] .rm-page:has(> .ar-link), [data-style=office] .ar-link, .ar-slide, .ar-slide img { pointer-events: none; }\r
.ar-press:focus-visible { outline: 3px solid #ffda96; outline-offset: -4px; }\r
.ar-slide { position: absolute; z-index: 1; overflow: hidden; }\r
.ar-slide img { display: block; width: 100%; height: 100%; opacity: 0; }\r
.ar-moving { z-index: 2; }\r
.ar-moving > .rm-page { transform: var(--drawer) !important; }\r
\r
.ar-card { display: grid; align-content: center; padding: 0 4%; container-type: size; }\r
@container (height < 64px) {\r
  .ar-card .ar-say { line-height: 1.1; text-wrap: pretty; font-family: var(--head); font-size: 16px; }\r
}\r
.ar-say { margin: 0; font-size: clamp(15px, calc(var(--h) * 0.25), 20px); line-height: 1.22; text-wrap: balance; }\r
.ar-say a { color: inherit; font-weight: 650; text-underline-offset: 0.16em; }\r
.ar-quiet { display: flex; flex-wrap: wrap; align-items: center; align-content: center; gap: 0 1.1em; padding: 0 3%; font-size: clamp(15px, calc(var(--h) * 0.25), 20px); line-height: 1.22; }\r
.rm[data-room=more] [data-on=links] .ar-quiet { display: grid; grid-template-rows: repeat(2, auto); grid-auto-flow: column; grid-auto-columns: max-content; justify-items: start; gap: 0 .85em; font-size: clamp(12px, min(var(--h) * .27, var(--w) * .047), 20px); }\r
.ar-quiet .plain { min-height: 0; padding: 0; border: 0; background: none; color: var(--ink); font: inherit; text-decoration: underline; text-decoration-color: color-mix(in srgb, currentColor 40%, transparent); text-underline-offset: 0.18em; white-space: nowrap; }\r
.ar-quiet .plain:hover { background: none; text-decoration-color: currentColor; }\r
.ar-quiet [aria-pressed]::before { content: ''; display: inline-block; width: 0.68em; height: 0.68em; margin-right: 0.42em; border: 1.5px solid currentColor; }\r
.ar-quiet [aria-pressed=true]::before { background: currentColor; }\r
\r
/* ---- the house: a chosen room is lit ---- */\r
.ar-lit { position: absolute; inset: 0; background-repeat: no-repeat; opacity: 0.9; transition: opacity 0.45s ease-out; }\r
[data-chosen] .ar-lit { opacity: 0.72; }\r
[data-chosen] .ar-link[data-now] .ar-lit { opacity: 1; }\r
[data-style=place] .ar-link b { position: relative; display: flex; align-items: center; padding: 0 max(3.6%, 0.52lh); --sign: clamp(16px, min(calc(var(--h) * var(--part) * .44), 1.65vw), 28px); }\r
[data-style=place] .ar-link:focus-visible { outline: 3px solid #fff; outline-offset: -3px; }\r
[data-style=place] .ar-title { --sign: clamp(18px, calc(var(--h) * 0.47), 36px); display: grid; align-content: center; height: 100%; margin: 0; padding: 0 2.8%; }\r
[data-style=place] .ar-link[data-drawer=materials] b { --sign: clamp(15px, calc(var(--w) * .089), 28px); }\r
[data-style=place] .ar-link[data-drawer=refuted] b { --sign: clamp(15px, calc(var(--w) * .074), 28px); }\r
[data-style=place] .ar-link[data-drawer=solved]:lang(da) .ar-name,\r
[data-style=place] .ar-link[data-drawer=messages]:lang(ru) .ar-name { translate: 0 .0625em; }\r
[data-style=place] .ar-link small { white-space: nowrap; }\r
.rm[data-room=more][data-style=place] .rm-plate { translate: 0 -0.9%; }\r
.rm[data-room=more][data-style=place] .rm-stage { box-sizing: content-box; padding-bottom: var(--foot-space); }\r
.rm[data-archive-sides] .rm-stage::before { content: ''; position: absolute; inset: -40px; background: var(--ground) center / cover no-repeat; filter: blur(20px) brightness(.62); }\r
.rm[data-archive-sides] .rm-plate > :is(.rm-back, .rm-front) { mask: linear-gradient(90deg, transparent, #000 170px calc(100% - 170px), transparent); }\r
.rm[data-room=more][data-style=place] .rm-page[data-on=foot] { display: flex; align-items: flex-end; min-height: calc(var(--h) + var(--foot-space)); }\r
.ar-foot {\r
  --slab: var(--slip) 22 72 fill / 6px 21px stretch;\r
  display: flex; align-items: center; gap: clamp(8px, 1vw, 22px);\r
  width: 100%; height: clamp(44px, calc(var(--h) * 1.77), 54px);\r
  font: 600 clamp(14px, .91vw, 19px)/1.05 var(--sans);\r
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
  font: 530 clamp(15px, calc(var(--w) * .011), 19px)/1.05 var(--head); text-wrap: balance;\r
}\r
.ar-foot .ar-notice { display: flex; align-items: baseline; flex-wrap: wrap; justify-content: center; gap: 0 .5em; text-decoration: none; }\r
.ar-foot .ar-notice span { color: #f7cc96; font-weight: 500; }\r
.ar-foot .ar-notice b { font-weight: 680; }\r
.ar-foot :is(.plain, .ar-notice, .pl):is(:hover, :focus-visible) { text-decoration: underline; text-underline-offset: .15em; color: white; }\r
.ar-foot > .ar-quiet > .plain:hover { border-image: var(--slab); }\r
@media (max-width: 1440px), (max-height: 730px) {\r
  .ar-foot { font-family: var(--head); font-size: 17px; gap: 8px; }\r
}\r
@media (max-width: 1130px), (max-height: 610px) {\r
  .ar-foot > .ar-quiet > .plain, .ar-foot > .ar-say { padding-inline: 15px; }\r
  .ar-foot { --slab: var(--slip) 22 72 fill / 5px 15px stretch; gap: 3px; font-size: 15px; }\r
}\r
.ar-view { position: absolute; left: 0; right: 0; bottom: 0; background-repeat: no-repeat; }\r
.ar-secret { position: absolute; inset: 9% 3.5% 4% 42%; padding: 1.3%; border: 2px solid #434541; background: #0a0d0e; box-shadow: 0 5px 0 #070909, 0 8px 11px #000b; }\r
.ar-secret img { display: block; width: 100%; height: 100%; object-fit: contain; }\r
.ar-secrets .sec-row[data-preview] b { text-decoration: underline; text-underline-offset: .14em; }\r
\r
/* ---- the section on the sheet and on the panel ---- */\r
.ar-in { container-type: inline-size; display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: 18px; padding: 30px 0 70px; font-size: 16px; line-height: 1.45; }\r
[data-style=office] .ar-in { padding: 34px 5.2% 74px; }\r
.ar-in > .page-head, .ar-in > .open-head { padding: 0; }\r
.ar-in #page-title { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\r
.ar-in.ar-in .page-head .said { max-width: none; margin: 0; font-size: 17px; }\r
.ar-in.ar-in :is(.note, .meta, .label, .num, small) { font-size: 15px; }\r
.ar-in.ar-in :is(.choices, .solve-index) button { min-height: 38px; padding: 0 12px; border: 1.5px solid var(--edge); border-radius: 0; background: none; color: var(--ink); font-size: 15px; box-shadow: none; }\r
.ar-in.ar-in :is(.choices, .solve-index) button:hover { background: var(--page3); }\r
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
.ar-in.ar-in .open-row:hover { background: var(--page2); }\r
.ar-in.ar-in .state-title .num { font-size: 20px; }\r
.ar-in.ar-in .who-find { min-height: 32px; }\r
.ar-in.ar-in .solve-bar { --soft: #c9b994; --line: #8a7658; --ink: #e8dcc4; --page3: #2b231a; --edge: #8a7658; background: none; color: var(--ink); }\r
.ar-in.ar-in .solve-bar button { border: 1px solid var(--edge); background: var(--page3); color: var(--ink); }\r
.ar-in.ar-in .solve-bar button:disabled { opacity: 0.45; }\r
.ar-in.ar-in .snaps:not(.open) .snap, .ar-in.ar-in .snaps.open .snap-index, .ar-in.ar-in .page-head:has(+ .snaps.open), .ar-in.ar-in .snap .back { display: none; }\r
.ar-in.ar-in .snap-index { position: static; max-height: none; padding: 0; overflow: visible; }\r
.ar-in.ar-in .snap-index button { grid-template-columns: 4.6rem minmax(0, 1fr) auto; padding: 8px 0; }\r
.ar-in.ar-in .snap-index button[aria-current] { background: none; box-shadow: none; font-weight: 400; }\r
.ar-in.ar-in .snap-index :is(time, i, button > span) { font-size: 15px; }\r
.ar-in.ar-in .glass { background: #14100c; color: #d8e6d4; }\r
.ar-in.ar-in .glass pre { max-height: none; font-size: 15px; white-space: pre-wrap; overflow-wrap: anywhere; }\r
.ar-in .try { padding-left: 0; }\r
\r
/* The list of the secrets, also as a page of its own. */\r
.sec-list { display: grid; }\r
.sheet-page .sec-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: baseline; gap: 3px 18px; width: 100%; padding: 14px 0; border: 0; border-top: 1px solid var(--rule); border-radius: 0; background: none; box-shadow: none; color: var(--ink); text-align: left; white-space: normal; cursor: pointer; }\r
.sheet-page .sec-row b { font: 700 clamp(23px, 1.65vw, 31px)/1.08 var(--head); }\r
.sheet-page .sec-row:hover b { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.14em; }\r
.sec-row .sign { font-size: 15px; }\r
.sec-say { grid-column: 1; max-width: 46em; font-size: clamp(16px, 0.95vw, 18px); line-height: 1.42; color: var(--soft); }\r
}`;xe("archive-room",Ce);var oe={office:["secrets","open","solved","gallery","materials","terminal","people","ties","refuted","messages","files","news"],place:["solved","people","gallery","terminal","messages","files","news","secrets","open","materials","ties","refuted"]},B=e=>e==="ties"?"tools":e,Ye="#view=more",Je="#view=flow",je={files:async()=>(await be()).filter(({shelf:e})=>e==="cut").length,news:async()=>(await qe()).length,messages:async()=>(await we()).rows.length,solved:async()=>(await (import("./chunk-b683bafc.js").catch(()=>{}),import("./chunk-a71213f6.js").catch(()=>{}),import("./solved-84a75f99.js"))).PUZZLES},Qe=["secrets","open","people","refuted"],ne=new Map,v={},k=Object.fromEntries(["back","prev","next"].map(e=>[e,t("div",{class:"ar-key"})])),D=null,ce=()=>!ge()&&innerWidth>innerHeight&&ke("more"),Re=e=>()=>location.hash=z(e),Pe=(e,a)=>ne.get(e)??(a?Te(e,a):null),pe=(e,a)=>t("span",{class:"ar-name"},t("span",{},$(e)),"  ",t("small",{"data-sum":e},Pe(e,a)===null?"":T(Pe(e,a)))),Xe=20,ea=3;function Ie(e){let a=S($(e)),r=a.length+(e in je||Qe.includes(e)?ea:0),o=r>Xe;return`--long:${o?Math.max(Math.ceil(r/2)+3,...a.split(" ").map(n=>n.length)):r};--lines:${o?2:1}`}var re=!1;async function Me(){if(!(re||navigator.connection?.saveData)){re=!0,await new Promise(e=>(window.requestIdleCallback||setTimeout)(e,{timeout:2500}));for(let[e,a]of Object.entries(je))if(!ne.has(e)){let r=await a().catch(()=>null);if(r===null)continue;ne.set(e,r),document.querySelectorAll(`#page [data-sum="${e}"]`).forEach(o=>o.textContent=S(T(r)))}re=!1}}var aa=()=>new URL(I[`place-more-lit-${fe()}`],document.baseURI);function Fe([e,a,r,o]){let[n,d]=L.place.more.desk.size,s=r-e,i=o-a;return`background-image:url("${aa()}");background-size:${n/s*100}% ${d/i*100}%;background-position:${e/(n-s)*100}% ${a/(d-i)*100}%`}var ie=e=>{let[[a,r],,[o,n]]=L.place.more.desk.surfaces[e].quad;return[a,r,o,n]},ta={office:{more:.536,section:.638},place:{more:.536,section:.52}},Be=560,De=26,ra=e=>{let{size:a,zone:r}=L.place.more.desk,o=e.style==="place"?e.box.clientWidth*r[3]/(Math.max(Be,e.box.clientHeight)-De):0;return e.root.toggleAttribute("data-archive-sides",o>a[0]),o>a[0]?o:0},oa=e=>(a,r)=>{let o=e==="more"&&a.style==="place"?De:0,n=Math.max(a.box.clientHeight,Be)-o,d=Math.floor(r*ta[a.style][e]),s=d<n;return a.root.style.setProperty("--foot-space",`${o}px`),a.root.toggleAttribute("data-low",s),a.root.style.setProperty("--below",`${s?n-d:0}px`),s?d:o?n:0};function He(e,a,r){return v[e]?v[e].lay(a):v[e]=$e(e,{box:document.getElementById("page"),lay:a,high:oa(e),across:e==="more"?ra:null,drawn:({stage:o})=>Oe(o.querySelector(".rm-page.moves"))}),v[e].root.onclick=r,v[e].root}function na(e,a,r){let o=`drawer-${e}`,n=B(e),d=t("a",{class:"ar-press",href:z(n),"data-more":n,"data-keep":`more-${n}`,"data-drawer":e,"aria-labelledby":o,...r}),s=t("div",{class:"ar-link",id:o,"aria-hidden":"true","data-drawer":e,style:Ie(n)},t("b",{},pe(n,a)));return[{on:[`press-${e}`],node:d},{on:[e],node:s}]}function ia(e,a){let{plate:r}=e,{size:[o,n],drawers:d,surfaces:s}=L.office.more.desk,{rect:[i,c,l,u],shift:[m,w],clipPercent:O,quad:E}=d[a],p=l-i,x=u-c,g=r.querySelector(`[data-on="${a}"]`),h=s[a].quad,y=t("img",{src:I[`office-more-${a}`],alt:"",draggable:!1}),b=t("div",{class:"ar-slide","data-slide":a,"aria-hidden":"true"},y);Object.assign(b.style,{left:`${100*i/o}%`,top:`${100*c/n}%`,width:`${100*p/o}%`,height:`${100*x/n}%`,clipPath:`polygon(${O.map(([q,P])=>`${q}% ${P}%`).join(",")})`});let A=g.parentElement;A.parentElement.append(b),A.classList.add("ar-moving");let C=0,R=0;function Y(){let q=parseFloat(r.style.width)/o,P=h.map((j,N)=>j.map((U,W)=>q*(U+(E[N][W]-U)*R)));g.style.setProperty("--drawer",ye(ve(parseFloat(g.style.width),parseFloat(g.style.height),P))),y.style.transform=`translate(${(R-1)*100*m/p}%, ${(R-1)*100*w/x}%)`,y.style.opacity=R}Y();let me=new ResizeObserver(Y);me.observe(r);function H(){cancelAnimationFrame(C),me.disconnect(),b.remove(),A.classList.remove("ar-moving"),g.style.removeProperty("--drawer")}function he(q){cancelAnimationFrame(C);let P=performance.now(),j=R;function N(U){let W=Q()?1:Math.min(1,Math.max(0,U-P)/240);R=j+(q-j)*(1-(1-W)**3),Y(),W<1?C=requestAnimationFrame(N):q||H()}j===q&&!q?H():N(P)}return y.decode().then(()=>{b.isConnected&&he(1)},H),{clear:H,close:()=>he(0)}}function Ne({finds:e,act:a}){D=null;let r=t("p",{class:"ar-say","aria-live":"off"}),o=e&&Le(e),n=()=>o?[t("span",{},f("more.new"))," ",t("a",{href:`#view=flow&find=${o.id}`,"data-more":"new","data-keep":"more-new"},F(o.title)),t("span",{},`, ${S(M(o.fresh))}`)]:[],d=()=>o?[t("a",{class:"ar-notice",href:`#view=flow&find=${o.id}`,"data-more":"new","data-keep":"more-new"},t("span",{},f("more.new")," ",M(o.fresh)),t("b",{},F(o.title)))]:[],s="",i=0,c=null,l=p=>{clearTimeout(i);let x=()=>{if(s===p)return;let g=v.more;p?(c?.clear(),c=g.style==="office"?ia(g,p):null):c?.close(),s=p,r.replaceChildren(...p?[t("span",{},se(B(p),e))]:g.style==="place"?d():n()),v.more.root.toggleAttribute("data-chosen",!!p),v.more.root.querySelectorAll("[data-drawer]").forEach(h=>h.toggleAttribute("data-now",h.dataset.drawer===p))};p||Q()?x():i=setTimeout(x,90)},u={onpointerenter:p=>l(p.currentTarget.dataset.drawer),onpointerleave:()=>l(""),onfocus:p=>l(p.currentTarget.dataset.drawer),onblur:()=>l("")},m=(p,x,...g)=>{let h=B(p);return t("a",{class:"ar-link",href:z(h),"data-more":h,"data-drawer":p,"data-keep":`more-${h}`,style:x,...u},...g)},w=()=>ee(Je,f("view.flow")),O=()=>t("h2",{id:"page-title",class:"vh",tabIndex:-1},f("view.more")),E=({style:p})=>{clearTimeout(i),c?.clear(),c=null,s="",v.more?.root.removeAttribute("data-chosen"),r.replaceChildren(...p==="place"?d():n());let x=t("nav",{class:"ar-quiet","aria-label":f("view.more")},le({act:a},["ties","compare","about"]));if(p==="office")return[{on:["say"],node:t("div",{class:"ar-card"},O(),r)},{on:["links"],node:x},...oe.office.flatMap(h=>na(h,e,u)),{on:["back"],node:w()}];let g=(h,y)=>{let b=ie(h),A=ie(`view-${h}`)[1]-b[1],C=A/(b[3]-b[1]);return{on:[h],node:m(h,`--part:${C}`,y===0&&O(),t("i",{class:"ar-lit","aria-hidden":"true",style:Fe(b)}),t("b",{style:`height:${C*100}%`},pe(B(h),e)))}};return[...oe.place.map(g),{on:["foot"],node:t("div",{class:"ar-foot",style:`--slip:url("${I["place-map-slip"]}")`},w(),x,r)}]};return Me(),He("more",E,null)}function sa(e,a,r,o){let n=a.querySelector("[data-open]"),d=a.querySelector(".snaps.open");if(n){let l=(r.at||"").split(".").filter(m=>m&&m!==n.dataset.open),u=m=>m&&(()=>{let w=[...l,m].join(".");r.turn(w),Z(e,{at:w})});return{back:()=>{r.turn(l.join(".")),Z(e,{at:l.join(".")})},words:$(e),prev:u(n.dataset.before),next:u(n.dataset.after),names:["find.prev","find.next"]}}if(d){let[l,u]=d.querySelector(".section-turn").children,m=w=>w?.matches("button")&&(()=>w.click());return{back:()=>d.querySelector(".back").click(),words:$(e),prev:m(l),next:m(u),names:["page.prev","page.next"]}}let s=oe[o].map(B).filter(l=>te.includes(l)),i=s.indexOf(e),c=l=>s[(i+l+s.length)%s.length];return{back:Ye,words:f("view.more"),prev:Re(c(-1)),next:Re(c(1)),sections:[c(-1),c(1)]}}function la(e,a){let r=t("span",{class:"ar-secret",hidden:!0}),o,n=d=>{let s=d.target.closest(".sec-row");if(!s||s===o||!r.isConnected)return;o?.removeAttribute("data-preview"),o=s,r.hidden=!0,r.replaceChildren();let i=a.at.get(s.dataset.find)?.picture;if(!i)return;let c=t("img",{alt:"",decoding:"async",src:_(i)});r.append(c),c.decode().then(()=>{r.firstChild===c&&(s.setAttribute("data-preview",""),r.hidden=!1)}).catch(()=>{})};return e.addEventListener("pointerover",n),e.addEventListener("focusin",n),r}function La(e,a,r){let o=t("div",{class:`ar-in ar-${e}`},a),{finds:n}=r,d=e==="secrets"&&la(o,n),s=c=>{let l=sa(e,o,r,c),u=m=>S(l.sections?$(l.sections[m]):f(`archive.${l.names[m]}`));D={now:l,fill:()=>s(c)},k.back.replaceChildren(ee(l.back,l.words)),k.prev.replaceChildren(ae("plate-prev",u(0),l.prev,"prev")),k.next.replaceChildren(ae("plate-next",u(1),l.next,"next"))},i=({style:c})=>{s(c);let l=t("p",{class:"ar-title","aria-hidden":"true",style:Ie(e,{high:!1})},t("b",{},pe(e,n))),u=Object.entries(k).map(([b,A])=>({on:[b],node:A}));if(c==="office")return[{on:["title"],node:l},{on:["sheet"],node:o,moves:!0},{on:["back"],node:k.back},{on:["next"],node:t("div",{class:"ar-turns"},k.prev,k.next)}];let[m,w,O,E]=ie(`view-${e==="tools"?"ties":e}`),[[p,x],,[g,h]]=L.place.section.desk.surfaces.room.quad,y=Math.min(1,(E-w)*(g-p)/(O-m)/(h-x));return[{on:["sign"],node:l},{on:["room"],node:t("i",{class:"ar-view","aria-hidden":"true",style:`height:${y*100}%;${Fe([m,E-y*(h-x)*(O-m)/(g-p),O,E])}`},d)},{on:["panel"],node:o,moves:!0},...u]};return Me(),He("section",i,c=>{c.composedPath().some(l=>l.matches?.(".rm-page"))||k.back.querySelector(".pl").click()})}var ja=()=>k.back.isConnected&&D?.fill();addEventListener("keydown",e=>{let a={ArrowLeft:"prev",ArrowRight:"next"}[e.key];if(!a||!D||!v.section?.root.isConnected||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!document.getElementById("card").hidden||e.target.closest?.("input, select, textarea, [role=tablist], dialog, pre"))return;let r=D.now[a];r&&(e.preventDefault(),r())});var ca=()=>{let{page:e}=document.getElementById("page").dataset;return(e==="more"||te.includes(e))&&!document.querySelector("#page .tool-scene, #page .hoist, #page .sec-room")&&e};addEventListener("resize",()=>{let e=ca();e&&ce()!==!!document.querySelector("#page .rm")&&Z(e)});var pa={materials:"more.strings.name",gallery:"more.gallery.name",ties:"more.ties.name"},da={gallery:"more.gallery"},ma={gallery:["materials","files"]},Ue=["refuted","compare","about"],ha=({state:e})=>["refuted","closed"].includes(e),de={refuted:e=>e.nodes.filter(ha).length,people:()=>231},$=e=>f(pa[e]||V[e].title),Te=(e,a)=>({...de,open:r=>Se(r).length,secrets:r=>r.section("secret").length})[e]?.(a)??null,se=(e,a)=>e==="open"&&a?f("more.open.both",{both:S(ze(a))}):f(da[e]||V[e].about),Le=e=>{let a=K(e.nodes);return a&&{id:a.id,title:a.title,fresh:X(a)}},z=e=>{if(e==="people")return"#view=people&list=arg";let[a,r]=ma[e]||[e];return`#view=${a}${r?`&at=${r}`:""}`},fa={messages:()=>J["door-messages"],files:()=>ue("orb_room-1"),news:e=>e&&_(K(e.nodes).picture)};function le({act:e},a=Ue.slice(1)){return[...a.map(r=>t("a",{class:"plain",href:z(r),"data-more":r,"data-keep":`more-${r}`},$(r))),t("button",{type:"button",class:"plain","data-more":"help","data-keep":"more-help",onclick:()=>e("help")},f("more.help"))]}function Xa({finds:e,act:a}){if(ce())return Ne({finds:e,act:a});let r=i=>e&&de[i]&&t("small",{},T(de[i](e))),o=e&&K(e.nodes),n=i=>t("li",{"data-door":i},t("a",{class:"arch-door",href:z(i),"data-more":i,"data-keep":`more-${i}`},t("img",{src:fa[i](e),alt:"",decoding:"async"}),t("span",{class:"arch-say"},t("b",{},$(i),i==="news"&&G()>0&&t("span",{class:"ct",title:S(f("up.fresh",{n:G()}))},String(G()))),t("span",{},f(V[i].about))))),d=e&&t("li",{},t("a",{class:"arch-row",href:z("secrets"),"data-more":"secrets","data-keep":"more-secrets"},t("b",{},f("flow.group.secret")," ",t("small",{},T(e.section("secret").length))),t("span",{},f("more.secrets")))),s=i=>t("li",{},t("a",{class:"arch-row",href:z(i),"data-more":i,"data-keep":`more-${i}`},t("b",{},$(i)," ",r(i)),t("span",{},se(i,e))));return[t("header",{class:"arch-head"},t("h2",{id:"page-title",tabIndex:-1},f("view.more")),o&&t("p",{class:"arch-new"},t("span",{},f("more.new")),t("a",{href:`#view=flow&find=${o.id}`,"data-more":"new"},F(o.title)),t("span",{},M(X(o))))),t("ul",{class:"arch-doors"},Ee.map(n)),t("ul",{class:"arch-rows"},[d,...Ae.map(s)]),t("footer",{class:"arch-rest"},le({act:a},Ue))]}export{$ as a,Te as b,se as c,Le as d,z as e,le as f,Xa as g,ce as h,Ne as i,La as j,ja as k};
