import{_32_a as ge}from"./shared-a0b1d200.js";import{a as he}from"./chunk-222d90ea.js";import{_33_c as N,_33_d as U}from"./shared-a0b1d200.js";import{a as L,f as de,j as me}from"./chunk-20b946f1.js";import{_34_b as le,_34_c as ce}from"./shared-a0b1d200.js";import{_36_b as P}from"./shared-a0b1d200.js";import{_37_a as pe}from"./shared-a0b1d200.js";import{_23_a as se}from"./app-a0b1d200.js";import{_16_b as ne,_16_c as ie}from"./app-a0b1d200.js";import{_17_a as oe}from"./app-a0b1d200.js";import{_26_a as fe,_26_b as W,_26_c as ue,_26_d as j}from"./app-a0b1d200.js";import{_3_a as re}from"./app-a0b1d200.js";import{_11_D as te,_11_d as I}from"./app-a0b1d200.js";import{_6_k as D,_6_l as C,_6_y as T}from"./app-a0b1d200.js";import{_4_e as ae,_4_p as a}from"./app-a0b1d200.js";import{_7_l as Y,_7_r as ee}from"./app-a0b1d200.js";import{_5_B as S,_5_F as A,_5_p as v,_5_v as d}from"./app-a0b1d200.js";import{_14_c as M,_14_d as B}from"./app-a0b1d200.js";var xe=`@layer parts{/* The page Archive as a scene (archive_room.js): the cabinet of the office, the house of the place, and the open section in both. */
#page .sheet-page:has(> .rm:is([data-room=more], [data-room=section])) { display: block; max-width: none; min-height: 0; margin: 0; padding: 0; background: none; box-shadow: none; }
.rm:is([data-room=more], [data-room=section]) { font-family: var(--sans); }
.rm:is([data-room=more], [data-room=section]) .rm-page { line-height: 1.35; }
.rm-lay[data-way=ink] .pl { color: var(--ink); }
.rm-lay[data-way=ink] .pl:hover { background: rgb(60 36 10 / 0.12); }
.rm-lay[data-way=ink] .pl:focus-visible { outline-color: var(--ink); }
.rm:is([data-room=more], [data-room=section]) .pl { font: 650 clamp(19px, calc(var(--h) * 0.44), 30px)/1 var(--head); word-spacing: 0.12em; }
.rm[data-room=section] .pl svg { width: calc(var(--h) * 0.6); height: calc(var(--h) * 0.6); fill: none; stroke: currentColor; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }
.rm[data-room=section] .pl:disabled { opacity: 0.35; }
.ar-key, .ar-card, .ar-quiet, .ar-foot { height: 100%; }

/* A window that is too high for its width gets a lower scene, and the dark goes on below it. */
.rm:is([data-room=more], [data-room=section]) { padding-bottom: var(--below, 0); }
.rm[data-low] > .rm-run > .rm-stage::after { content: ''; position: absolute; inset: auto 0 0; height: 40px; background: linear-gradient(transparent, var(--floor)); pointer-events: none; }

/* ---- labels and signs: the letters follow the height of the label and the length of the words ---- */
.ar-link, .ar-press { position: absolute; inset: 0; color: inherit; text-decoration: none; }
.ar-link b, .ar-title b { font: 650 var(--sign, 24px)/1 var(--head); text-wrap: balance; }
.ar-link small, .ar-title small { font: 450 1em/1 var(--head); color: var(--soft); }
.ar-link small:empty, .ar-title small:empty { display: none; }
[data-style=office] :is(.ar-link, .ar-title) { --sign: clamp(16px, min(calc(var(--h) * (0.63 - 0.16 * var(--lines))), calc(var(--w) * 0.9 / var(--long) / 0.38)), 58px); display: grid; place-items: center; margin: 0; padding: 0 4%; text-align: center; }
[data-style=office] .ar-title { height: 100%; }
[data-style=office] .ar-link[data-now] b > span { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.16em; }
[data-style=office] .ar-link:focus-visible { outline: 3px solid var(--ink); outline-offset: -5px; }
.ar-press { background: radial-gradient(rgb(255 206 130 / 0.16), rgb(255 206 130 / 0.05)); opacity: 0; transition: opacity 0.25s; }
.ar-press[data-now] { opacity: 1; }

.ar-card { display: grid; align-content: center; padding: 0 4%; container-type: size; }
@container (height < 64px) {
  .ar-card .ar-say { line-height: 1.1; text-wrap: pretty; font-family: var(--head); font-size: 16px; }
}
.ar-say { margin: 0; font-size: clamp(15px, calc(var(--h) * 0.25), 20px); line-height: 1.22; text-wrap: balance; }
.ar-say a { color: inherit; font-weight: 650; text-underline-offset: 0.16em; }
.ar-quiet { display: flex; flex-wrap: wrap; align-items: center; align-content: center; gap: 0 1.1em; padding: 0 3%; font-size: clamp(15px, calc(var(--h) * 0.25), 20px); line-height: 1.22; }
.ar-quiet .plain { min-height: 0; padding: 0; border: 0; background: none; color: var(--ink); font: inherit; text-decoration: underline; text-decoration-color: color-mix(in srgb, currentColor 40%, transparent); text-underline-offset: 0.18em; white-space: nowrap; }
.ar-quiet .plain:hover { background: none; text-decoration-color: currentColor; }
.ar-quiet [aria-pressed]::before { content: ''; display: inline-block; width: 0.68em; height: 0.68em; margin-right: 0.42em; border: 1.5px solid currentColor; }
.ar-quiet [aria-pressed=true]::before { background: currentColor; }

/* ---- the house: a chosen room is lit ---- */
.ar-lit { position: absolute; inset: 0; background-repeat: no-repeat; opacity: 0.55; transition: opacity 0.45s ease-out; }
[data-chosen] .ar-lit { opacity: 0.25; }
[data-chosen] .ar-link[data-now] .ar-lit { opacity: 1; }
[data-style=place] .ar-link b { position: relative; display: flex; align-items: center; padding: 0 max(3.6%, 0.52lh); --sign: clamp(16px, min(calc(var(--h) * var(--part) * (0.63 - 0.16 * var(--lines))), calc(var(--w) * 0.92 / var(--long) / 0.38), 1.75vw), 36px); }
[data-style=place] .ar-link:focus-visible { outline: 3px solid #fff; outline-offset: -3px; }
[data-style=place] .ar-title { --sign: clamp(18px, calc(var(--h) * 0.47), 36px); display: grid; align-content: center; height: 100%; margin: 0; padding: 0 2.8%; }
.ar-foot { height: calc(100% + 14px); margin-top: -14px; display: flex; align-items: center; gap: 0 1.7em; padding: 0 0.9%; font-size: clamp(15px, calc(var(--h) * 0.6), 19px); }
.rm[data-room=more] .ar-foot > .pl { flex: none; width: auto; height: 100%; padding: 0; font: 650 1em/1 var(--sans); }
.ar-foot > .pl:hover { background: none; text-decoration: underline; text-underline-offset: 0.18em; }
.ar-foot > .ar-quiet { flex-wrap: nowrap; gap: 0 1.7em; padding: 0; font-size: 1em; color: var(--soft); }
.ar-foot > .ar-say { flex: 1; margin: 0; overflow: hidden; font-size: 1em; text-align: right; text-overflow: ellipsis; white-space: nowrap; }
.ar-view { position: absolute; left: 0; right: 0; bottom: 0; background-repeat: no-repeat; }

/* ---- the section on the sheet and on the panel ---- */
.ar-in { container-type: inline-size; display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: 18px; padding: 30px 0 70px; font-size: 16px; line-height: 1.45; }
[data-style=office] .ar-in { padding: 34px 5.2% 74px; }
.ar-in > .page-head, .ar-in > .open-head { padding: 0; }
.ar-in #page-title { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.ar-in.ar-in .page-head .said { max-width: none; margin: 0; font-size: 17px; }
.ar-in.ar-in :is(.note, .meta, .label, .num, small) { font-size: 15px; }
.ar-in.ar-in :is(.choices, .solve-index) button { min-height: 38px; padding: 0 12px; border: 1.5px solid var(--edge); border-radius: 0; background: none; color: var(--ink); font-size: 15px; box-shadow: none; }
.ar-in.ar-in :is(.choices, .solve-index) button:hover { background: var(--page3); }
.ar-in.ar-in .choices button[aria-pressed=true] { background: var(--strong); color: var(--strong-on); }
.ar-in.ar-in :is(.open-desk, .solve-body, .snaps), .ar-in.ar-in .cases.two .case { display: grid; grid-template-columns: minmax(0, 1fr); }
.ar-in.ar-in .open-list { max-height: none; padding: 0; overflow: visible; position: static; }
.ar-in.ar-in .open-find { position: static; max-height: none; padding: 0; border: 0; background: none; box-shadow: none; overflow: visible; }
.ar-in.ar-in .solve-stage { width: clamp(17rem, calc((var(--h) - 396px) / var(--tall)), 34rem); max-width: 100%; background: #14100c; color-scheme: dark; }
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
.ar-in.ar-in .open-row:hover { background: var(--page2); }
.ar-in.ar-in .state-title .num { font-size: 20px; }
.ar-in.ar-in .who-find { min-height: 32px; }
.ar-in.ar-in .solve-bar { --soft: #c9b994; --line: #8a7658; --ink: #e8dcc4; --page3: #2b231a; --edge: #8a7658; background: none; color: var(--ink); }
.ar-in.ar-in .solve-bar button { border: 1px solid var(--edge); background: var(--page3); color: var(--ink); }
.ar-in.ar-in .solve-bar button:disabled { opacity: 0.45; }
.ar-in.ar-in .snaps:not(.open) .snap, .ar-in.ar-in .snaps.open .snap-index, .ar-in.ar-in .page-head:has(+ .snaps.open), .ar-in.ar-in .snap .back { display: none; }
.ar-in.ar-in .snap-index { position: static; max-height: none; padding: 0; overflow: visible; }
.ar-in.ar-in .snap-index button { grid-template-columns: 4.6rem minmax(0, 1fr) auto; padding: 8px 0; }
.ar-in.ar-in .snap-index button[aria-current] { background: none; box-shadow: none; font-weight: 400; }
.ar-in.ar-in .snap-index :is(time, i, button > span) { font-size: 15px; }
.ar-in.ar-in .glass { background: #14100c; color: #d8e6d4; }
.ar-in.ar-in .glass pre { max-height: none; font-size: 15px; white-space: pre-wrap; overflow-wrap: anywhere; }
.ar-in .try { padding-left: 0; }

/* The list of the secrets, also as a page of its own. */
.sec-list { display: grid; }
.sheet-page .sec-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: baseline; gap: 3px 18px; width: 100%; padding: 14px 0; border: 0; border-top: 1px solid var(--rule); border-radius: 0; background: none; box-shadow: none; color: var(--ink); text-align: left; white-space: normal; cursor: pointer; }
.sheet-page .sec-row b { font: 700 clamp(23px, 1.65vw, 31px)/1.08 var(--head); }
.sheet-page .sec-row:hover b { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.14em; }
.sec-row .sign { font-size: 15px; }
.sec-say { grid-column: 1; max-width: 46em; font-size: clamp(16px, 0.95vw, 18px); line-height: 1.42; color: var(--soft); }
}`;te("archive-room",xe);var K={office:["secrets","open","solved","gallery","materials","terminal","people","ties","refuted","messages","files","news"],place:["solved","people","gallery","terminal","messages","files","news","secrets","open","materials","ties","refuted"]},Ce="#view=more",Te="#view=flow",Ie=60,ke={files:async()=>(await oe()).filter(({shelf:e})=>e==="cut").length,news:async()=>(await se()).length,messages:async()=>(await he()).rows.length,solved:async()=>(await (import("./chunk-cfc25c83.js").catch(()=>{}),import("./solved-d199e5b1.js"))).PUZZLES},Le=["secrets","open","people","refuted"],F=new Map,y={},O=Object.fromEntries(["back","prev","next"].map(e=>[e,a("div",{class:"ar-key"})])),q=null,V=()=>!re()&&innerWidth>innerHeight&&de("more"),we=e=>()=>location.hash=$(e),be=(e,t)=>F.get(e)??(t?ve(e,t):null),_=(e,t)=>a("span",{class:"ar-name"},a("span",{},b(e)),"  ",a("small",{"data-sum":e},be(e,t)===null?"":S(be(e,t)))),Pe=20,je=3;function G(e,{high:t=!0,part:r=1}={}){let n=v(b(e)),i=n.length+(e in ke||Le.includes(e)?je:0),c=t&&i>Pe;return`--long:${c?Math.max(Math.ceil(i/2)+3,...n.split(" ").map(h=>h.length)):i};--lines:${c?2:1};--part:${r}`}var H=!1;async function $e(){if(!(H||navigator.connection?.saveData)){H=!0,await new Promise(e=>(window.requestIdleCallback||setTimeout)(e,{timeout:2500}));for(let[e,t]of Object.entries(ke))if(!F.has(e)){let r=await t().catch(()=>null);if(r===null)continue;F.set(e,r),document.querySelectorAll(`#page [data-sum="${e}"]`).forEach(n=>n.textContent=v(S(r)))}H=!1}}var Me=()=>new URL(B[`place-more-lit-${ae()}`],document.baseURI);function Se([e,t,r,n]){let[i,c]=L.place.more.desk.size,h=r-e,o=n-t;return`background-image:url("${Me()}");background-size:${i/h*100}% ${c/o*100}%;background-position:${e/(i-h)*100}% ${t/(c-o)*100}%`}var Z=e=>{let[[t,r],,[n,i]]=L.place.more.desk.surfaces[e].quad;return[t,r,n,i]},Be={office:{more:.536,section:.638},place:{more:.536,section:.52}},De=560,Ne=e=>(t,r)=>{let n=Math.max(t.box.clientHeight,De),i=Math.floor(r*Be[t.style][e]),c=i<n;return t.root.toggleAttribute("data-low",c),t.root.style.setProperty("--below",`${c?n-i:0}px`),c?i:0};function Oe(e,t,r){return y[e]?y[e].lay(t):y[e]=me(e,{box:document.getElementById("page"),lay:t,high:Ne(e),drawn:({stage:n})=>ge(n.querySelector(".rm-page.moves"))}),y[e].root.onclick=r,y[e].root}function qe({finds:e,act:t}){q=null;let r=a("p",{class:"ar-say","aria-live":"off"}),n=e&&ye(e),i=()=>n?[a("span",{},d("more.new"))," ",a("a",{href:`#view=flow&find=${n.id}`,"data-more":"new","data-keep":"more-new"},T(n.title)),a("span",{},`, ${v(A(n.fresh))}`)]:[],c="",h=0,o=l=>{clearTimeout(h);let x=()=>{c!==l&&(c=l,r.replaceChildren(...l?a("span",{},J(l,e)).childNodes:i()),y.more.root.toggleAttribute("data-chosen",!!l),y.more.root.querySelectorAll("[data-drawer]").forEach(w=>w.toggleAttribute("data-now",w.dataset.drawer===l)))};l?x():h=setTimeout(x,160)},s={onpointerenter:l=>o(l.currentTarget.dataset.drawer),onpointerleave:()=>o(""),onfocus:l=>o(l.currentTarget.dataset.drawer),onblur:()=>o("")},p=(l,x,...w)=>a("a",{class:"ar-link",href:$(l),"data-more":l,"data-drawer":l,"data-keep":`more-${l}`,style:x,...s},...w),g=()=>N(Te,d("view.flow")),f=()=>a("h2",{id:"page-title",class:"vh",tabIndex:-1},d("view.more")),u=({style:l})=>{r.replaceChildren(...i());let x=a("nav",{class:"ar-quiet","aria-label":d("view.more")},Q({act:t}));if(l==="office")return[{on:["say"],node:a("div",{class:"ar-card"},f(),r)},{on:["links"],node:x},...K.office.flatMap(m=>[{on:[`press-${m}`],node:a("a",{class:"ar-press",href:$(m),"data-drawer":m,tabIndex:-1,"aria-hidden":"true",...s})},{on:[m],node:p(m,G(m),a("b",{},_(m,e)))}]),{on:["back"],node:g()}];let w=(m,E)=>{let k=Z(m),z=Z(`view-${m}`)[1]-k[1],R=z/(k[3]-k[1]);return{on:[m],node:p(m,G(m,{high:z>Ie,part:R}),E===0&&f(),a("i",{class:"ar-lit","aria-hidden":"true",style:Se(k)}),a("b",{style:`height:${R*100}%`},_(m,e)))}};return[...K.place.map(w),{on:["foot"],node:a("div",{class:"ar-foot"},g(),x,r)}]};return $e(),Oe("more",u,null)}function Ue(e,t,r,n){let i=t.querySelector("[data-open]"),c=t.querySelector(".snaps.open");if(i){let p=(r.at||"").split(".").filter(f=>f&&f!==i.dataset.open),g=f=>f&&(()=>{let u=[...p,f].join(".");r.turn(u),P(e,{at:u})});return{back:()=>{r.turn(p.join(".")),P(e,{at:p.join(".")})},words:b(e),prev:g(i.dataset.before),next:g(i.dataset.after),names:["find.prev","find.next"]}}if(c){let[p,g]=c.querySelector(".section-turn").children,f=u=>u?.matches("button")&&(()=>u.click());return{back:()=>c.querySelector(".back").click(),words:b(e),prev:f(p),next:f(g),names:["page.prev","page.next"]}}let h=K[n].filter(p=>W.includes(p)),o=h.indexOf(e),s=p=>h[(o+p+h.length)%h.length];return{back:Ce,words:d("view.more"),prev:we(s(-1)),next:we(s(1)),sections:[s(-1),s(1)]}}function ma(e,t,r){let n=a("div",{class:`ar-in ar-${e}`},t),{finds:i}=r,c=o=>{let s=Ue(e,n,r,o),p=g=>v(s.sections?b(s.sections[g]):d(`archive.${s.names[g]}`));q={now:s,fill:()=>c(o)},O.back.replaceChildren(N(s.back,s.words)),O.prev.replaceChildren(U("plate-prev",p(0),s.prev,"prev")),O.next.replaceChildren(o==="place"?U("plate-next",p(1),s.next,"next"):a("button",{type:"button",class:"pl","data-keep":"plate-next",disabled:!s.next,onclick:s.next||null},a("span",{},p(1)," ",a("i",{"aria-hidden":"true"},"›"))))},h=({style:o})=>{c(o);let s=a("p",{class:"ar-title","aria-hidden":"true",style:G(e,{high:!1})},a("b",{},_(e,i))),p=Object.entries(O).map(([z,R])=>({on:[z],node:R}));if(o==="office")return[{on:["title"],node:s},{on:["sheet"],node:n,moves:!0},...p];let[g,f,u,l]=Z(`view-${e}`),[[x,w],,[m,E]]=L.place.section.desk.surfaces.room.quad,k=Math.min(1,(l-f)*(m-x)/(u-g)/(E-w));return[{on:["sign"],node:s},{on:["room"],node:a("i",{class:"ar-view","aria-hidden":"true",style:`height:${k*100}%;${Se([g,l-k*(E-w)*(u-g)/(m-x),u,l])}`})},{on:["panel"],node:n,moves:!0},...p]};return $e(),Oe("section",h,o=>{o.composedPath().some(s=>s.matches?.(".rm-page"))||O.back.querySelector(".pl").click()})}var ha=()=>O.back.isConnected&&q?.fill();addEventListener("keydown",e=>{let t={ArrowLeft:"prev",ArrowRight:"next"}[e.key];if(!t||!q||!y.section?.root.isConnected||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!document.getElementById("card").hidden||e.target.closest?.("input, select, textarea, [role=tablist], dialog, pre"))return;let r=q.now[t];r&&(e.preventDefault(),r())});var We=()=>{let{page:e}=document.getElementById("page").dataset;return(e==="more"||W.includes(e))&&e};addEventListener("resize",()=>{let e=We();e&&V()!==!!document.querySelector("#page .rm")&&P(e)});var He={materials:"more.strings.name",gallery:"more.gallery.name",ties:"more.ties.name"},Ke={gallery:"more.gallery"},Fe={gallery:["materials","files"]},Ee=["refuted","compare","about"],_e=({state:e})=>["refuted","closed"].includes(e),X={refuted:e=>e.nodes.filter(_e).length,people:e=>ie(ne(e)).length},b=e=>d(He[e]||j[e].title),ve=(e,t)=>({...X,open:r=>le(r).filter(({state:n})=>n==="open").length,secrets:r=>r.section("secret").length})[e]?.(t)??null,J=(e,t)=>e==="open"&&t?d("more.open.both",{both:v(ce(t))}):d(Ke[e]||j[e].about),ye=e=>{let t=C(e.nodes);return t&&{id:t.id,title:t.title,fresh:D(t)}},$=e=>{let[t,r]=Fe[e]||[e];return`#view=${t}${r?`&at=${r}`:""}`},Ge={messages:()=>M["door-messages"],files:()=>ee("orb_room-1"),news:e=>e&&Y(C(e.nodes).picture)};function Q({act:e},t=Ee.slice(1)){return[...t.map(r=>a("a",{class:"plain",href:$(r),"data-more":r,"data-keep":`more-${r}`},b(r))),a("button",{type:"button",class:"plain","data-more":"help","data-keep":"more-help",onclick:()=>e("help")},d("more.help"))]}function Aa({finds:e,act:t}){if(V())return qe({finds:e,act:t});let r=o=>e&&X[o]&&a("small",{},S(X[o](e))),n=e&&C(e.nodes),i=o=>a("li",{"data-door":o},a("a",{class:"arch-door",href:$(o),"data-more":o,"data-keep":`more-${o}`},a("img",{src:Ge[o](e),alt:"",decoding:"async"}),a("span",{class:"arch-say"},a("b",{},b(o),o==="news"&&I()>0&&a("span",{class:"ct",title:v(d("up.fresh",{n:I()}))},String(I()))),a("span",{},d(j[o].about))))),c=e&&a("li",{},a("a",{class:"arch-row",href:pe,"data-more":"secrets","data-keep":"more-secrets"},a("b",{},d("flow.group.secret")," ",a("small",{},S(e.section("secret").length))),a("span",{},d("more.secrets")))),h=o=>a("li",{},a("a",{class:"arch-row",href:$(o),"data-more":o,"data-keep":`more-${o}`},a("b",{},b(o)," ",r(o)),a("span",{},J(o,e))));return[a("header",{class:"arch-head"},a("h2",{id:"page-title",tabIndex:-1},d("view.more")),n&&a("p",{class:"arch-new"},a("span",{},d("more.new")),a("a",{href:`#view=flow&find=${n.id}`,"data-more":"new"},T(n.title)),a("span",{},A(D(n))))),a("ul",{class:"arch-doors"},fe.map(i)),a("ul",{class:"arch-rows"},[c,...ue.map(h)]),a("footer",{class:"arch-rest"},Q({act:t},Ee))]}export{b as a,ve as b,J as c,ye as d,$ as e,Q as f,Aa as g,V as h,qe as i,ma as j,ha as k};
