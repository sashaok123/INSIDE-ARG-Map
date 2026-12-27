import{a as Ee}from"./chunk-9c522797.js";import{_43_a as Se}from"./shared-5c1e82b9.js";import{_44_c as ee,_44_d as ae}from"./shared-5c1e82b9.js";import{a as F,b as be,c as ve,f as ye,j as ke}from"./chunk-f6801e9b.js";import{_47_c as qe,_47_d as ze}from"./shared-5c1e82b9.js";import{_49_b as Z}from"./shared-5c1e82b9.js";import{_26_a as Oe}from"./app-5c1e82b9.js";import{_27_b as $e}from"./app-5c1e82b9.js";import{_36_a as Ae,_36_b as te,_36_c as Ce,_36_d as V}from"./app-5c1e82b9.js";import{_25_a as we}from"./app-5c1e82b9.js";import{_6_ga as xe,_6_j as G}from"./app-5c1e82b9.js";import{_10_k as X,_10_l as K,_10_z as M}from"./app-5c1e82b9.js";import{_11_f as fe,_11_l as Q,_11_v as a}from"./app-5c1e82b9.js";import{_12_E as ue,_12_b as ge,_12_w as _}from"./app-5c1e82b9.js";import{_8_C as T,_8_G as j,_8_q as z,_8_w as f}from"./app-5c1e82b9.js";import{_13_d as J,_13_e as I}from"./app-5c1e82b9.js";var Re=`@layer parts{/* The page Archive as a scene (archive_room.js): the cabinet of the office, the house of the place, and the open section in both. */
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
.ar-turns { display: grid; grid-template-columns: 1fr 1fr; height: 100%; }
.ar-turns .ar-key + .ar-key { border-left: 1px solid currentColor; }
.rm[data-room=more][data-style=office] .rm-back::before { content: ''; position: absolute; bottom: 100%; width: 100%; height: .38%; background: var(--ground) center top / 100% auto; transform-origin: center bottom; transform: scaleY(8); }
.rm[data-room=more][data-style=office][data-band] .rm-plate { mask: linear-gradient(#000 calc(100% - 36px), transparent); }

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
[data-style=office] .rm-page:has(> .ar-link), [data-style=office] .ar-link, .ar-slide, .ar-slide img { pointer-events: none; }
.ar-press:focus-visible { outline: 3px solid #ffda96; outline-offset: -4px; }
.ar-slide { position: absolute; z-index: 1; overflow: hidden; }
.ar-slide img { display: block; width: 100%; height: 100%; opacity: 0; }
.ar-moving { z-index: 2; }
.ar-moving > .rm-page { transform: var(--drawer) !important; }

.ar-card { display: grid; align-content: center; padding: 0 4%; container-type: size; }
@container (height < 64px) {
  .ar-card .ar-say { line-height: 1.1; text-wrap: pretty; font-family: var(--head); font-size: 16px; }
}
.ar-say { margin: 0; font-size: clamp(15px, calc(var(--h) * 0.25), 20px); line-height: 1.22; text-wrap: balance; }
.ar-say a { color: inherit; font-weight: 650; text-underline-offset: 0.16em; }
.ar-quiet { display: flex; flex-wrap: wrap; align-items: center; align-content: center; gap: 0 1.1em; padding: 0 3%; font-size: clamp(15px, calc(var(--h) * 0.25), 20px); line-height: 1.22; }
.rm[data-room=more] [data-on=links] .ar-quiet { display: grid; grid-template-rows: repeat(2, auto); grid-auto-flow: column; grid-auto-columns: max-content; justify-items: start; gap: 0 .85em; font-size: clamp(12px, min(var(--h) * .27, var(--w) * .047), 20px); }
.ar-quiet .plain { min-height: 0; padding: 0; border: 0; background: none; color: var(--ink); font: inherit; text-decoration: underline; text-decoration-color: color-mix(in srgb, currentColor 40%, transparent); text-underline-offset: 0.18em; white-space: nowrap; }
.ar-quiet .plain:hover { background: none; text-decoration-color: currentColor; }
.ar-quiet [aria-pressed]::before { content: ''; display: inline-block; width: 0.68em; height: 0.68em; margin-right: 0.42em; border: 1.5px solid currentColor; }
.ar-quiet [aria-pressed=true]::before { background: currentColor; }

/* ---- the house: a chosen room is lit ---- */
.ar-lit { position: absolute; inset: 0; background-repeat: no-repeat; opacity: 0.9; transition: opacity 0.45s ease-out; }
[data-chosen] .ar-lit { opacity: 0.72; }
[data-chosen] .ar-link[data-now] .ar-lit { opacity: 1; }
[data-style=place] .ar-link b { position: relative; display: flex; align-items: center; padding: 0 max(3.6%, 0.52lh); --sign: clamp(16px, min(calc(var(--h) * var(--part) * .44), 1.65vw), 28px); }
[data-style=place] .ar-link:focus-visible { outline: 3px solid #fff; outline-offset: -3px; }
[data-style=place] .ar-title { --sign: clamp(18px, calc(var(--h) * 0.47), 36px); display: grid; align-content: center; height: 100%; margin: 0; padding: 0 2.8%; }
[data-style=place] .ar-link:is([data-drawer=refuted], [data-drawer=materials]) .ar-name { max-width: 9.6em; }
[data-style=place] .ar-link[data-drawer=materials] .ar-name { max-width: 7.1em; }
[data-style=place] .ar-link small { white-space: nowrap; }
.rm[data-room=more][data-style=place] .rm-plate { translate: 0 -0.9%; }
.ar-foot {
  --slab: var(--slip) 22 72 fill / 6px 21px stretch;
  --depth: clamp(36px, calc(var(--h) * 1.36), 52px);
  display: flex; align-items: center; gap: clamp(8px, 1vw, 22px);
  height: var(--depth); margin-top: calc(var(--h) - var(--depth));
  font: 600 clamp(14px, .91vw, 19px)/1.05 var(--sans);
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
.ar-foot > .ar-say { flex: 1; min-width: 0; font-size: .90em; line-height: 1.02; text-wrap: balance; }
.ar-foot .ar-say > span { font: 530 clamp(14px, .84vw, 17px)/1.05 var(--head); }
.ar-foot .ar-notice { display: grid; place-items: center; text-decoration: none; gap: 1px; }
.ar-foot .ar-notice span { color: #f7cc96; font-weight: 500; font-size: .94em; }
.ar-foot .ar-notice b { font-weight: 680; }
.ar-foot :is(.plain, .ar-notice, .pl):is(:hover, :focus-visible) { text-decoration: underline; text-underline-offset: .15em; color: white; }
.ar-foot > .ar-quiet > .plain:hover { border-image: var(--slab); }
@media (max-width: 1440px), (max-height: 730px) {
  .ar-foot { font-family: var(--head); font-size: 17px; gap: 8px; }
  .ar-foot > .ar-say { font-size: 15px; }
}
@media (max-width: 1130px), (max-height: 610px) {
  .ar-foot > .ar-quiet > .plain, .ar-foot > .ar-say { padding-inline: 15px; }
  .ar-foot { --slab: var(--slip) 22 72 fill / 5px 15px stretch; gap: 3px; font-size: 15px; }
  .ar-foot > .ar-say { font-size: 13px; }
}
.ar-view { position: absolute; left: 0; right: 0; bottom: 0; background-repeat: no-repeat; }
.ar-secret { position: absolute; inset: 9% 3.5% 4% 42%; padding: 1.3%; border: 2px solid #434541; background: #0a0d0e; box-shadow: 0 5px 0 #070909, 0 8px 11px #000b; }
.ar-secret img { display: block; width: 100%; height: 100%; object-fit: contain; }
.ar-secrets .sec-row[data-preview] b { text-decoration: underline; text-underline-offset: .14em; }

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
}`;xe("archive-room",Re);var oe={office:["secrets","open","solved","gallery","materials","terminal","people","ties","refuted","messages","files","news"],place:["solved","people","gallery","terminal","messages","files","news","secrets","open","materials","ties","refuted"]},B=e=>e==="ties"?"tools":e,Ge="#view=more",Ze="#view=flow",je={files:async()=>(await we()).filter(({shelf:e})=>e==="cut").length,news:async()=>(await Oe()).length,messages:async()=>(await Ee()).rows.length,solved:async()=>(await (import("./chunk-d5bf8cb5.js").catch(()=>{}),import("./chunk-f6801e9b.js").catch(()=>{}),import("./solved-1f345610.js"))).PUZZLES},Ve=["secrets","open","people","refuted"],ne=new Map,v={},k=Object.fromEntries(["back","prev","next"].map(e=>[e,a("div",{class:"ar-key"})])),D=null,ce=()=>!ge()&&innerWidth>innerHeight&&ye("more"),Pe=e=>()=>location.hash=A(e),Te=(e,t)=>ne.get(e)??(t?Le(e,t):null),pe=(e,t)=>a("span",{class:"ar-name"},a("span",{},$(e)),"  ",a("small",{"data-sum":e},Te(e,t)===null?"":T(Te(e,t)))),Ye=20,Je=3;function Me(e){let t=z($(e)),r=t.length+(e in je||Ve.includes(e)?Je:0),o=r>Ye;return`--long:${o?Math.max(Math.ceil(r/2)+3,...t.split(" ").map(n=>n.length)):r};--lines:${o?2:1}`}var re=!1;async function Fe(){if(!(re||navigator.connection?.saveData)){re=!0,await new Promise(e=>(window.requestIdleCallback||setTimeout)(e,{timeout:2500}));for(let[e,t]of Object.entries(je))if(!ne.has(e)){let r=await t().catch(()=>null);if(r===null)continue;ne.set(e,r),document.querySelectorAll(`#page [data-sum="${e}"]`).forEach(o=>o.textContent=z(T(r)))}re=!1}}var Qe=()=>new URL(I[`place-more-lit-${fe()}`],document.baseURI);function Be([e,t,r,o]){let[n,d]=F.place.more.desk.size,l=r-e,i=o-t;return`background-image:url("${Qe()}");background-size:${n/l*100}% ${d/i*100}%;background-position:${e/(n-l)*100}% ${t/(d-i)*100}%`}var ie=e=>{let[[t,r],,[o,n]]=F.place.more.desk.surfaces[e].quad;return[t,r,o,n]},Xe={office:{more:.536,section:.638},place:{more:.536,section:.52}},ea=560,aa=e=>(t,r)=>{let o=Math.max(t.box.clientHeight,ea),n=Math.floor(r*Xe[t.style][e]),d=n<o;return t.root.toggleAttribute("data-low",d),t.root.style.setProperty("--below",`${d?o-n:0}px`),d?n:0};function De(e,t,r){return v[e]?v[e].lay(t):v[e]=ke(e,{box:document.getElementById("page"),lay:t,high:aa(e),drawn:({stage:o})=>$e(o.querySelector(".rm-page.moves"))}),v[e].root.onclick=r,v[e].root}function ta(e,t,r){let o=`drawer-${e}`,n=B(e),d=a("a",{class:"ar-press",href:A(n),"data-more":n,"data-keep":`more-${n}`,"data-drawer":e,"aria-labelledby":o,...r}),l=a("div",{class:"ar-link",id:o,"aria-hidden":"true","data-drawer":e,style:Me(n)},a("b",{},pe(n,t)));return[{on:[`press-${e}`],node:d},{on:[e],node:l}]}function ra(e,t){let{plate:r}=e,{size:[o,n],drawers:d,surfaces:l}=F.office.more.desk,{rect:[i,c,s,u],shift:[m,w],clipPercent:O,quad:S}=d[t],p=s-i,x=u-c,g=r.querySelector(`[data-on="${t}"]`),h=l[t].quad,y=a("img",{src:I[`office-more-${t}`],alt:"",draggable:!1}),b=a("div",{class:"ar-slide","data-slide":t,"aria-hidden":"true"},y);Object.assign(b.style,{left:`${100*i/o}%`,top:`${100*c/n}%`,width:`${100*p/o}%`,height:`${100*x/n}%`,clipPath:`polygon(${O.map(([q,P])=>`${q}% ${P}%`).join(",")})`});let E=g.parentElement;E.parentElement.append(b),E.classList.add("ar-moving");let C=0,R=0;function Y(){let q=parseFloat(r.style.width)/o,P=h.map((L,U)=>L.map((H,W)=>q*(H+(S[U][W]-H)*R)));g.style.setProperty("--drawer",ve(be(parseFloat(g.style.width),parseFloat(g.style.height),P))),y.style.transform=`translate(${(R-1)*100*m/p}%, ${(R-1)*100*w/x}%)`,y.style.opacity=R}Y();let me=new ResizeObserver(Y);me.observe(r);function N(){cancelAnimationFrame(C),me.disconnect(),b.remove(),E.classList.remove("ar-moving"),g.style.removeProperty("--drawer")}function he(q){cancelAnimationFrame(C);let P=performance.now(),L=R;function U(H){let W=Q()?1:Math.min(1,Math.max(0,H-P)/240);R=L+(q-L)*(1-(1-W)**3),Y(),W<1?C=requestAnimationFrame(U):q||N()}L===q&&!q?N():U(P)}return y.decode().then(()=>{b.isConnected&&he(1)},N),{clear:N,close:()=>he(0)}}function Ne({finds:e,act:t}){D=null;let r=a("p",{class:"ar-say","aria-live":"off"}),o=e&&Ie(e),n=()=>o?[a("span",{},f("more.new"))," ",a("a",{href:`#view=flow&find=${o.id}`,"data-more":"new","data-keep":"more-new"},M(o.title)),a("span",{},`, ${z(j(o.fresh))}`)]:[],d=()=>o?[a("a",{class:"ar-notice",href:`#view=flow&find=${o.id}`,"data-more":"new","data-keep":"more-new"},a("span",{},f("more.new")," ",j(o.fresh)),a("b",{},M(o.title)))]:[],l="",i=0,c=null,s=p=>{clearTimeout(i);let x=()=>{if(l===p)return;let g=v.more;p?(c?.clear(),c=g.style==="office"?ra(g,p):null):c?.close(),l=p,r.replaceChildren(...p?[a("span",{},se(B(p),e))]:g.style==="place"?d():n()),v.more.root.toggleAttribute("data-chosen",!!p),v.more.root.querySelectorAll("[data-drawer]").forEach(h=>h.toggleAttribute("data-now",h.dataset.drawer===p))};p||Q()?x():i=setTimeout(x,90)},u={onpointerenter:p=>s(p.currentTarget.dataset.drawer),onpointerleave:()=>s(""),onfocus:p=>s(p.currentTarget.dataset.drawer),onblur:()=>s("")},m=(p,x,...g)=>{let h=B(p);return a("a",{class:"ar-link",href:A(h),"data-more":h,"data-drawer":p,"data-keep":`more-${h}`,style:x,...u},...g)},w=()=>ee(Ze,f("view.flow")),O=()=>a("h2",{id:"page-title",class:"vh",tabIndex:-1},f("view.more")),S=({style:p})=>{clearTimeout(i),c?.clear(),c=null,l="",v.more?.root.removeAttribute("data-chosen"),r.replaceChildren(...p==="place"?d():n());let x=a("nav",{class:"ar-quiet","aria-label":f("view.more")},le({act:t},["ties","compare","about"]));if(p==="office")return[{on:["say"],node:a("div",{class:"ar-card"},O(),r)},{on:["links"],node:x},...oe.office.flatMap(h=>ta(h,e,u)),{on:["back"],node:w()}];let g=(h,y)=>{let b=ie(h),E=ie(`view-${h}`)[1]-b[1],C=E/(b[3]-b[1]);return{on:[h],node:m(h,`--part:${C}`,y===0&&O(),a("i",{class:"ar-lit","aria-hidden":"true",style:Be(b)}),a("b",{style:`height:${C*100}%`},pe(B(h),e)))}};return[...oe.place.map(g),{on:["foot"],node:a("div",{class:"ar-foot",style:`--slip:url("${I["place-map-slip"]}")`},w(),x,r)}]};return Fe(),De("more",S,null)}function oa(e,t,r,o){let n=t.querySelector("[data-open]"),d=t.querySelector(".snaps.open");if(n){let s=(r.at||"").split(".").filter(m=>m&&m!==n.dataset.open),u=m=>m&&(()=>{let w=[...s,m].join(".");r.turn(w),Z(e,{at:w})});return{back:()=>{r.turn(s.join(".")),Z(e,{at:s.join(".")})},words:$(e),prev:u(n.dataset.before),next:u(n.dataset.after),names:["find.prev","find.next"]}}if(d){let[s,u]=d.querySelector(".section-turn").children,m=w=>w?.matches("button")&&(()=>w.click());return{back:()=>d.querySelector(".back").click(),words:$(e),prev:m(s),next:m(u),names:["page.prev","page.next"]}}let l=oe[o].map(B).filter(s=>te.includes(s)),i=l.indexOf(e),c=s=>l[(i+s+l.length)%l.length];return{back:Ge,words:f("view.more"),prev:Pe(c(-1)),next:Pe(c(1)),sections:[c(-1),c(1)]}}function na(e,t){let r=a("span",{class:"ar-secret",hidden:!0}),o,n=d=>{let l=d.target.closest(".sec-row");if(!l||l===o||!r.isConnected)return;o?.removeAttribute("data-preview"),o=l,r.hidden=!0,r.replaceChildren();let i=t.at.get(l.dataset.find)?.picture;if(!i)return;let c=a("img",{alt:"",decoding:"async",src:_(i)});r.append(c),c.decode().then(()=>{r.firstChild===c&&(l.setAttribute("data-preview",""),r.hidden=!1)}).catch(()=>{})};return e.addEventListener("pointerover",n),e.addEventListener("focusin",n),r}function Ra(e,t,r){let o=a("div",{class:`ar-in ar-${e}`},t),{finds:n}=r,d=e==="secrets"&&na(o,n),l=c=>{let s=oa(e,o,r,c),u=m=>z(s.sections?$(s.sections[m]):f(`archive.${s.names[m]}`));D={now:s,fill:()=>l(c)},k.back.replaceChildren(ee(s.back,s.words)),k.prev.replaceChildren(ae("plate-prev",u(0),s.prev,"prev")),k.next.replaceChildren(ae("plate-next",u(1),s.next,"next"))},i=({style:c})=>{l(c);let s=a("p",{class:"ar-title","aria-hidden":"true",style:Me(e,{high:!1})},a("b",{},pe(e,n))),u=Object.entries(k).map(([b,E])=>({on:[b],node:E}));if(c==="office")return[{on:["title"],node:s},{on:["sheet"],node:o,moves:!0},{on:["back"],node:k.back},{on:["next"],node:a("div",{class:"ar-turns"},k.prev,k.next)}];let[m,w,O,S]=ie(`view-${e==="tools"?"ties":e}`),[[p,x],,[g,h]]=F.place.section.desk.surfaces.room.quad,y=Math.min(1,(S-w)*(g-p)/(O-m)/(h-x));return[{on:["sign"],node:s},{on:["room"],node:a("i",{class:"ar-view","aria-hidden":"true",style:`height:${y*100}%;${Be([m,S-y*(h-x)*(O-m)/(g-p),O,S])}`},d)},{on:["panel"],node:o,moves:!0},...u]};return Fe(),De("section",i,c=>{c.composedPath().some(s=>s.matches?.(".rm-page"))||k.back.querySelector(".pl").click()})}var Pa=()=>k.back.isConnected&&D?.fill();addEventListener("keydown",e=>{let t={ArrowLeft:"prev",ArrowRight:"next"}[e.key];if(!t||!D||!v.section?.root.isConnected||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!document.getElementById("card").hidden||e.target.closest?.("input, select, textarea, [role=tablist], dialog, pre"))return;let r=D.now[t];r&&(e.preventDefault(),r())});var ia=()=>{let{page:e}=document.getElementById("page").dataset;return(e==="more"||te.includes(e))&&!document.querySelector("#page .tool-scene, #page .hoist")&&e};addEventListener("resize",()=>{let e=ia();e&&ce()!==!!document.querySelector("#page .rm")&&Z(e)});var sa={materials:"more.strings.name",gallery:"more.gallery.name",ties:"more.ties.name"},la={gallery:"more.gallery"},ca={gallery:["materials","files"]},Ue=["refuted","compare","about"],pa=({state:e})=>["refuted","closed"].includes(e),de={refuted:e=>e.nodes.filter(pa).length,people:()=>231},$=e=>f(sa[e]||V[e].title),Le=(e,t)=>({...de,open:r=>qe(r).length,secrets:r=>r.section("secret").length})[e]?.(t)??null,se=(e,t)=>e==="open"&&t?f("more.open.both",{both:z(ze(t))}):f(la[e]||V[e].about),Ie=e=>{let t=K(e.nodes);return t&&{id:t.id,title:t.title,fresh:X(t)}},A=e=>{if(e==="people")return"#view=people&list=arg";let[t,r]=ca[e]||[e];return`#view=${t}${r?`&at=${r}`:""}`},da={messages:()=>J["door-messages"],files:()=>ue("orb_room-1"),news:e=>e&&_(K(e.nodes).picture)};function le({act:e},t=Ue.slice(1)){return[...t.map(r=>a("a",{class:"plain",href:A(r),"data-more":r,"data-keep":`more-${r}`},$(r))),a("button",{type:"button",class:"plain","data-more":"help","data-keep":"more-help",onclick:()=>e("help")},f("more.help"))]}function Va({finds:e,act:t}){if(ce())return Ne({finds:e,act:t});let r=i=>e&&de[i]&&a("small",{},T(de[i](e))),o=e&&K(e.nodes),n=i=>a("li",{"data-door":i},a("a",{class:"arch-door",href:A(i),"data-more":i,"data-keep":`more-${i}`},a("img",{src:da[i](e),alt:"",decoding:"async"}),a("span",{class:"arch-say"},a("b",{},$(i),i==="news"&&G()>0&&a("span",{class:"ct",title:z(f("up.fresh",{n:G()}))},String(G()))),a("span",{},f(V[i].about))))),d=e&&a("li",{},a("a",{class:"arch-row",href:Se,"data-more":"secrets","data-keep":"more-secrets"},a("b",{},f("flow.group.secret")," ",a("small",{},T(e.section("secret").length))),a("span",{},f("more.secrets")))),l=i=>a("li",{},a("a",{class:"arch-row",href:A(i),"data-more":i,"data-keep":`more-${i}`},a("b",{},$(i)," ",r(i)),a("span",{},se(i,e))));return[a("header",{class:"arch-head"},a("h2",{id:"page-title",tabIndex:-1},f("view.more")),o&&a("p",{class:"arch-new"},a("span",{},f("more.new")),a("a",{href:`#view=flow&find=${o.id}`,"data-more":"new"},M(o.title)),a("span",{},j(X(o))))),a("ul",{class:"arch-doors"},Ae.map(n)),a("ul",{class:"arch-rows"},[d,...Ce.map(l)]),a("footer",{class:"arch-rest"},le({act:t},Ue))]}export{$ as a,Le as b,se as c,Ie as d,A as e,le as f,Va as g,ce as h,Ne as i,Ra as j,Pa as k};
