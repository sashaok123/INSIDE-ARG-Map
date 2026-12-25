import{_32_a as ue}from"./shared-2e913bdb.js";import{a as fe}from"./chunk-612e4a8e.js";import{_33_c as U,_33_d as W}from"./shared-2e913bdb.js";import{a as L,e as he,i as ge}from"./chunk-29485ca5.js";import{_34_b as pe,_34_c as de}from"./shared-2e913bdb.js";import{_36_b as P}from"./shared-2e913bdb.js";import{_37_a as me}from"./shared-2e913bdb.js";import{_23_a as ce}from"./app-2e913bdb.js";import{_16_b as se,_16_c as le}from"./app-2e913bdb.js";import{_17_a as ie}from"./app-2e913bdb.js";import{_26_a as xe,_26_b as H,_26_c as we,_26_d as j}from"./app-2e913bdb.js";import{_3_a as ne}from"./app-2e913bdb.js";import{_11_D as oe,_11_d as I}from"./app-2e913bdb.js";import{_6_k as D,_6_l as C,_6_y as T}from"./app-2e913bdb.js";import{_4_e as ae,_4_k as N,_4_n as re,_4_p as t}from"./app-2e913bdb.js";import{_7_l as ee,_7_r as te}from"./app-2e913bdb.js";import{_5_B as $,_5_F as z,_5_p as v,_5_v as d}from"./app-2e913bdb.js";import{_14_c as M,_14_d as B}from"./app-2e913bdb.js";var be=`@layer parts{/* The page Archive as a scene (archive_room.js): the cabinet of the office, the house of the place, and the open section in both. */\r
#page .sheet-page:has(> .rm:is([data-room=more], [data-room=section])) { display: block; max-width: none; min-height: 0; margin: 0; padding: 0; background: none; box-shadow: none; }\r
.rm:is([data-room=more], [data-room=section]) { font-family: var(--sans); }\r
.rm:is([data-room=more], [data-room=section]) .rm-page { line-height: 1.35; }\r
.rm-lay[data-way=ink] .pl { color: var(--ink); }\r
.rm-lay[data-way=ink] .pl:hover { background: rgb(60 36 10 / 0.12); }\r
.rm-lay[data-way=ink] .pl:focus-visible { outline-color: var(--ink); }\r
.rm:is([data-room=more], [data-room=section]) .pl { font: 650 clamp(17px, calc(var(--h) * 0.44), 30px)/1 var(--head); word-spacing: 0.12em; }\r
.rm[data-room=section] .pl svg { width: calc(var(--h) * 0.6); height: calc(var(--h) * 0.6); fill: none; stroke: currentColor; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }\r
.rm[data-room=section] .pl:disabled { opacity: 0.35; }\r
.ar-key, .ar-card, .ar-quiet, .ar-foot { height: 100%; }\r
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
[data-style=office] :is(.ar-link, .ar-title) { --sign: clamp(16px, min(calc(var(--h) * (0.62 - 0.1 * var(--lines))), calc(var(--w) * 0.9 / var(--long) / 0.38)), 58px); display: grid; place-items: center; margin: 0; padding: 0 4%; text-align: center; }\r
[data-style=office] .ar-title { height: 100%; }\r
[data-style=office] .ar-link[data-now] b > span { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.16em; }\r
[data-style=office] .ar-link:focus-visible { outline: 3px solid var(--ink); outline-offset: -5px; }\r
.ar-press { background: radial-gradient(rgb(255 206 130 / 0.16), rgb(255 206 130 / 0.05)); opacity: 0; transition: opacity 0.25s; }\r
.ar-press[data-now] { opacity: 1; }\r
\r
.ar-card { display: grid; align-content: center; padding: 0 3%; }\r
.ar-say { margin: 0; font-size: clamp(15px, calc(var(--h) * 0.25), 20px); line-height: 1.22; text-wrap: balance; }\r
.ar-say a { color: inherit; font-weight: 650; text-underline-offset: 0.16em; }\r
.ar-quiet { display: flex; flex-wrap: wrap; align-items: center; align-content: center; gap: 0 1.1em; padding: 0 3%; font-size: clamp(15px, calc(var(--h) * 0.25), 20px); line-height: 1.22; }\r
.ar-quiet .plain { min-height: 0; padding: 0; border: 0; background: none; color: var(--ink); font: inherit; text-decoration: underline; text-decoration-color: color-mix(in srgb, currentColor 40%, transparent); text-underline-offset: 0.18em; white-space: nowrap; }\r
.ar-quiet .plain:hover { background: none; text-decoration-color: currentColor; }\r
.ar-quiet [aria-pressed]::before { content: ''; display: inline-block; width: 0.68em; height: 0.68em; margin-right: 0.42em; border: 1.5px solid currentColor; }\r
.ar-quiet [aria-pressed=true]::before { background: currentColor; }\r
\r
/* ---- the house: a chosen room is lit ---- */\r
.ar-lit { position: absolute; inset: 0; background-repeat: no-repeat; opacity: 0.55; transition: opacity 0.45s ease-out; }\r
[data-chosen] .ar-lit { opacity: 0.25; }\r
[data-chosen] .ar-link[data-now] .ar-lit { opacity: 1; }\r
[data-style=place] .ar-link b { position: relative; display: flex; align-items: center; padding: 0 3.6%; --sign: clamp(16px, min(calc(var(--h) * var(--part) * (0.9 - 0.24 * var(--lines))), calc(var(--w) * 0.92 / var(--long) / 0.38), 1.75vw), 36px); }\r
[data-style=place] .ar-link:focus-visible { outline: 3px solid #fff; outline-offset: -3px; }\r
[data-style=place] .ar-title { --sign: clamp(18px, calc(var(--h) * 0.56), 36px); display: grid; align-content: center; height: 100%; margin: 0; padding: 0 2.8%; }\r
.ar-foot { display: flex; align-items: center; gap: 0 1.7em; padding: 0 0.9%; font-size: clamp(15px, calc(var(--h) * 0.6), 19px); }\r
.rm[data-room=more] .ar-foot > .pl { flex: none; width: auto; height: 100%; padding: 0; font: 650 1em/1 var(--sans); }\r
.ar-foot > .pl:hover { background: none; text-decoration: underline; text-underline-offset: 0.18em; }\r
.ar-foot > .ar-quiet { flex-wrap: nowrap; gap: 0 1.7em; padding: 0; font-size: 1em; color: var(--soft); }\r
.ar-foot > .ar-say { flex: 1; margin: 0; overflow: hidden; font-size: 1em; text-align: right; text-overflow: ellipsis; white-space: nowrap; }\r
.ar-view { position: absolute; left: 0; right: 0; bottom: 0; background-repeat: no-repeat; }\r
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
}`;oe("archive-room",be);var F={office:["secrets","open","solved","gallery","materials","terminal","people","ties","refuted","messages","files","news"],place:["solved","people","gallery","terminal","messages","files","news","secrets","open","materials","ties","refuted"]},Ie="#view=more",Le="#view=flow",Pe=60,$e={files:async()=>(await ie()).filter(({shelf:e})=>e==="cut").length,news:async()=>(await ce()).length,messages:async()=>(await fe()).rows.length,solved:async()=>(await (import("./chunk-795ed27d.js").catch(()=>{}),import("./solved-c1083e00.js"))).PUZZLES},je=["secrets","open","people","refuted"],_=new Map,y={},O=Object.fromEntries(["back","prev","next"].map(e=>[e,t("div",{class:"ar-key"})])),q=null,X=()=>!ne()&&innerWidth>innerHeight&&he("more"),ve=e=>()=>location.hash=S(e),ye=(e,a)=>_.get(e)??(a?ke(e,a):null),G=(e,a)=>t("span",{class:"ar-name"},t("span",{},b(e)),"  ",t("small",{"data-sum":e},ye(e,a)===null?"":$(ye(e,a)))),Me=20,Be=3;function Z(e,{high:a=!0,part:r=1}={}){let n=v(b(e)),i=n.length+(e in $e||je.includes(e)?Be:0),c=a&&i>Me;return`--long:${c?Math.max(Math.ceil(i/2)+3,...n.split(" ").map(h=>h.length)):i};--lines:${c?2:1};--part:${r}`}var K=!1;async function Oe(){if(!(K||navigator.connection?.saveData)){K=!0,await new Promise(e=>(window.requestIdleCallback||setTimeout)(e,{timeout:2500}));for(let[e,a]of Object.entries($e))if(!_.has(e)){let r=await a().catch(()=>null);if(r===null)continue;_.set(e,r),document.querySelectorAll(`#page [data-sum="${e}"]`).forEach(n=>n.textContent=v($(r)))}K=!1}}var De=()=>new URL(B[`place-more-lit-${ae()}`],document.baseURI);function qe([e,a,r,n]){let[i,c]=L.place.more.desk.size,h=r-e,o=n-a;return`background-image:url("${De()}");background-size:${i/h*100}% ${c/o*100}%;background-position:${e/(i-h)*100}% ${a/(c-o)*100}%`}var J=e=>{let[[a,r],,[n,i]]=L.place.more.desk.surfaces[e].quad;return[a,r,n,i]},Ne={office:{more:.536,section:.638},place:{more:.536,section:.52}},Ue=560,We=e=>(a,r)=>{let n=Math.max(a.box.clientHeight,Ue),i=Math.floor(r*Ne[a.style][e]),c=i<n;return a.root.toggleAttribute("data-low",c),a.root.style.setProperty("--below",`${c?n-i:0}px`),c?i:0};function Ee(e,a,r){return y[e]?y[e].lay(a):y[e]=ge(e,{box:document.getElementById("page"),lay:a,high:We(e),drawn:({stage:n})=>ue(n.querySelector(".rm-page.moves"))}),y[e].root.onclick=r,y[e].root}function Ae({finds:e,act:a}){q=null;let r=t("p",{class:"ar-say","aria-live":"off"}),n=e&&Se(e),i=()=>n?[t("span",{},d("more.new"))," ",t("a",{href:`#view=flow&find=${n.id}`,"data-more":"new","data-keep":"more-new"},T(n.title)),t("span",{},`, ${v(z(n.fresh))}`)]:[],c="",h=0,o=l=>{clearTimeout(h);let x=()=>{c!==l&&(c=l,r.replaceChildren(...l?t("span",{},Q(l,e)).childNodes:i()),y.more.root.toggleAttribute("data-chosen",!!l),y.more.root.querySelectorAll("[data-drawer]").forEach(w=>w.toggleAttribute("data-now",w.dataset.drawer===l)))};l?x():h=setTimeout(x,160)},s={onpointerenter:l=>o(l.currentTarget.dataset.drawer),onpointerleave:()=>o(""),onfocus:l=>o(l.currentTarget.dataset.drawer),onblur:()=>o("")},p=(l,x,...w)=>t("a",{class:"ar-link",href:S(l),"data-more":l,"data-drawer":l,"data-keep":`more-${l}`,style:x,...s},...w),g=()=>U(Le,d("view.flow")),f=()=>t("h2",{id:"page-title",class:"vh",tabIndex:-1},d("view.more")),u=({style:l})=>{r.replaceChildren(...i());let x=t("nav",{class:"ar-quiet","aria-label":d("view.more")},V({act:a}));if(l==="office")return[{on:["say"],node:t("div",{class:"ar-card"},f(),r)},{on:["links"],node:x},...F.office.flatMap(m=>[{on:[`press-${m}`],node:t("a",{class:"ar-press",href:S(m),"data-drawer":m,tabIndex:-1,"aria-hidden":"true",...s})},{on:[m],node:p(m,Z(m),t("b",{},G(m,e)))}]),{on:["back"],node:g()}];let w=(m,E)=>{let k=J(m),A=J(`view-${m}`)[1]-k[1],R=A/(k[3]-k[1]);return{on:[m],node:p(m,Z(m,{high:A>Pe,part:R}),E===0&&f(),t("i",{class:"ar-lit","aria-hidden":"true",style:qe(k)}),t("b",{style:`height:${R*100}%`},G(m,e)))}};return[...F.place.map(w),{on:["foot"],node:t("div",{class:"ar-foot"},g(),x,r)}]};return Oe(),Ee("more",u,null)}function He(e,a,r,n){let i=a.querySelector("[data-open]"),c=a.querySelector(".snaps.open");if(i){let p=(r.at||"").split(".").filter(f=>f&&f!==i.dataset.open),g=f=>f&&(()=>{let u=[...p,f].join(".");r.turn(u),P(e,{at:u})});return{back:()=>{r.turn(p.join(".")),P(e,{at:p.join(".")})},words:b(e),prev:g(i.dataset.before),next:g(i.dataset.after),names:["find.prev","find.next"]}}if(c){let[p,g]=c.querySelector(".section-turn").children,f=u=>u?.matches("button")&&(()=>u.click());return{back:()=>c.querySelector(".back").click(),words:b(e),prev:f(p),next:f(g),names:["page.prev","page.next"]}}let h=F[n].filter(p=>H.includes(p)),o=h.indexOf(e),s=p=>h[(o+p+h.length)%h.length];return{back:Ie,words:d("view.more"),prev:ve(s(-1)),next:ve(s(1)),sections:[s(-1),s(1)]}}function gt(e,a,r){let n=t("div",{class:`ar-in ar-${e}`},a),{finds:i}=r,c=o=>{let s=He(e,n,r,o),p=g=>v(s.sections?b(s.sections[g]):d(`archive.${s.names[g]}`));q={now:s,fill:()=>c(o)},O.back.replaceChildren(U(s.back,s.words)),O.prev.replaceChildren(W("plate-prev",p(0),s.prev,"prev")),O.next.replaceChildren(o==="place"?W("plate-next",p(1),s.next,"next"):t("button",{type:"button",class:"pl","data-keep":"plate-next",disabled:!s.next,onclick:s.next||null},t("span",{},p(1)," ",t("i",{"aria-hidden":"true"},"›"))))},h=({style:o})=>{c(o);let s=t("p",{class:"ar-title","aria-hidden":"true",style:Z(e,{high:!1})},t("b",{},G(e,i))),p=Object.entries(O).map(([A,R])=>({on:[A],node:R}));if(o==="office")return[{on:["title"],node:s},{on:["sheet"],node:n,moves:!0},...p];let[g,f,u,l]=J(`view-${e}`),[[x,w],,[m,E]]=L.place.section.desk.surfaces.room.quad,k=Math.min(1,(l-f)*(m-x)/(u-g)/(E-w));return[{on:["sign"],node:s},{on:["room"],node:t("i",{class:"ar-view","aria-hidden":"true",style:`height:${k*100}%;${qe([g,l-k*(E-w)*(u-g)/(m-x),u,l])}`})},{on:["panel"],node:n,moves:!0},...p]};return Oe(),Ee("section",h,o=>{o.composedPath().some(s=>s.matches?.(".rm-page"))||O.back.querySelector(".pl").click()})}var ft=()=>O.back.isConnected&&q?.fill();addEventListener("keydown",e=>{let a={ArrowLeft:"prev",ArrowRight:"next"}[e.key];if(!a||!q||!y.section?.root.isConnected||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!document.getElementById("card").hidden||e.target.closest?.("input, select, textarea, [role=tablist], dialog, pre"))return;let r=q.now[a];r&&(e.preventDefault(),r())});var Ke=()=>{let{page:e}=document.getElementById("page").dataset;return(e==="more"||H.includes(e))&&e};addEventListener("resize",()=>{let e=Ke();e&&X()!==!!document.querySelector("#page .rm")&&P(e)});var Fe={materials:"more.strings.name",gallery:"more.gallery.name",ties:"more.ties.name"},_e={gallery:"more.gallery"},Ge={gallery:["materials","files"]},Re=["refuted","compare","about"],Ze=({state:e})=>["refuted","closed"].includes(e),Y={refuted:e=>e.nodes.filter(Ze).length,people:e=>le(se(e)).length},b=e=>d(Fe[e]||j[e].title),ke=(e,a)=>({...Y,open:r=>pe(r).filter(({state:n})=>n==="open").length,secrets:r=>r.section("secret").length})[e]?.(a)??null,Q=(e,a)=>e==="open"&&a?d("more.open.both",{both:v(de(a))}):d(_e[e]||j[e].about),Se=e=>{let a=C(e.nodes);return a&&{id:a.id,title:a.title,fresh:D(a)}},S=e=>{let[a,r]=Ge[e]||[e];return`#view=${a}${r?`&at=${r}`:""}`},Je={messages:()=>M["door-messages"],files:()=>te("orb_room-1"),news:e=>e&&ee(C(e.nodes).picture)};function V({act:e},a=Re.slice(1)){let r=t("button",{type:"button",class:"plain","data-more":"motion","aria-pressed":String(N()),onclick:()=>(re(r.getAttribute("aria-pressed")==="false"),r.setAttribute("aria-pressed",String(N())))},d("more.motion"));return[...a.map(n=>t("a",{class:"plain",href:S(n),"data-more":n,"data-keep":`more-${n}`},b(n))),t("button",{type:"button",class:"plain","data-more":"help","data-keep":"more-help",onclick:()=>e("help")},d("more.help")),r]}function It({finds:e,act:a}){if(X())return Ae({finds:e,act:a});let r=o=>e&&Y[o]&&t("small",{},$(Y[o](e))),n=e&&C(e.nodes),i=o=>t("li",{"data-door":o},t("a",{class:"arch-door",href:S(o),"data-more":o,"data-keep":`more-${o}`},t("img",{src:Je[o](e),alt:"",decoding:"async"}),t("span",{class:"arch-say"},t("b",{},b(o),o==="news"&&I()>0&&t("span",{class:"ct",title:v(d("up.fresh",{n:I()}))},String(I()))),t("span",{},d(j[o].about))))),c=e&&t("li",{},t("a",{class:"arch-row",href:me,"data-more":"secrets","data-keep":"more-secrets"},t("b",{},d("flow.group.secret")," ",t("small",{},$(e.section("secret").length))),t("span",{},d("more.secrets")))),h=o=>t("li",{},t("a",{class:"arch-row",href:S(o),"data-more":o,"data-keep":`more-${o}`},t("b",{},b(o)," ",r(o)),t("span",{},Q(o,e))));return[t("header",{class:"arch-head"},t("h2",{id:"page-title",tabIndex:-1},d("view.more")),n&&t("p",{class:"arch-new"},t("span",{},d("more.new")),t("a",{href:`#view=flow&find=${n.id}`,"data-more":"new"},T(n.title)),t("span",{},z(D(n))))),t("ul",{class:"arch-doors"},xe.map(i)),t("ul",{class:"arch-rows"},[c,...we.map(h)]),t("footer",{class:"arch-rest"},V({act:a},Re))]}export{b as a,ke as b,Q as c,Se as d,S as e,V as f,It as g,X as h,Ae as i,gt as j,ft as k};
