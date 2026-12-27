import{a as Ce}from"./chunk-b425f3c3.js";import{_41_a as Re}from"./shared-7c3e6a5d.js";import{_42_a as Ae}from"./shared-7c3e6a5d.js";import{_44_c as ee,_44_d as te}from"./shared-7c3e6a5d.js";import{a as j,b as ve,c as ye,f as ke,j as $e}from"./chunk-04dddd02.js";import{_47_c as ze,_47_d as Ee}from"./shared-7c3e6a5d.js";import{_49_b as G}from"./shared-7c3e6a5d.js";import{_25_a as qe}from"./app-7c3e6a5d.js";import{_15_b as Oe,_15_c as Se}from"./app-7c3e6a5d.js";import{_34_a as Pe,_34_b as ae,_34_c as Te,_34_d as Z}from"./app-7c3e6a5d.js";import{_24_a as be}from"./app-7c3e6a5d.js";import{_6_ga as we,_6_j as _}from"./app-7c3e6a5d.js";import{_10_k as X,_10_l as W,_10_z as K}from"./app-7c3e6a5d.js";import{_11_f as ge,_11_l as V,_11_v as a}from"./app-7c3e6a5d.js";import{_12_E as xe,_12_b as ue,_12_w as H}from"./app-7c3e6a5d.js";import{_8_B as P,_8_F as U,_8_p as q,_8_v as f}from"./app-7c3e6a5d.js";import{_13_d as Q,_13_e as N}from"./app-7c3e6a5d.js";var Le=`@layer parts{/* The page Archive as a scene (archive_room.js): the cabinet of the office, the house of the place, and the open section in both. */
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
[data-style=place] .ar-link b { position: relative; display: flex; align-items: center; padding: 0 max(3.6%, 0.52lh); --sign: clamp(16px, min(calc(var(--h) * var(--part) * (0.63 - 0.16 * var(--lines))), calc(var(--w) * 0.92 / var(--long) / 0.38), 1.75vw), 36px); }
[data-style=place] .ar-link:focus-visible { outline: 3px solid #fff; outline-offset: -3px; }
[data-style=place] .ar-title { --sign: clamp(18px, calc(var(--h) * 0.47), 36px); display: grid; align-content: center; height: 100%; margin: 0; padding: 0 2.8%; }
.ar-foot { height: calc(100% + 14px); margin-top: -14px; display: flex; align-items: center; gap: 0 1.7em; padding: 0 0.9%; font-size: clamp(15px, calc(var(--h) * 0.6), 19px); }
.rm[data-room=more] .ar-foot > .pl { flex: none; width: auto; height: 100%; padding: 0; font: 650 1em/1 var(--sans); }
.ar-foot > .pl:hover { background: none; text-decoration: underline; text-underline-offset: 0.18em; }
.ar-foot > .ar-quiet { flex-wrap: nowrap; gap: 0 1.7em; padding: 0; font-size: 1em; color: var(--soft); }
.ar-foot > .ar-say { flex: 1; margin: 0; overflow: hidden; font-size: 1em; text-align: right; text-overflow: ellipsis; white-space: nowrap; }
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
}`;we("archive-room",Le);var oe={office:["secrets","open","solved","gallery","materials","terminal","people","ties","refuted","messages","files","news"],place:["solved","people","gallery","terminal","messages","files","news","secrets","open","materials","ties","refuted"]},T=e=>e==="ties"?"tools":e,Ye="#view=more",Je="#view=flow",Qe=60,De={files:async()=>(await be()).filter(({shelf:e})=>e==="cut").length,news:async()=>(await qe()).length,messages:async()=>(await Ce()).rows.length,solved:async()=>(await (import("./chunk-a12a0960.js").catch(()=>{}),import("./chunk-04dddd02.js").catch(()=>{}),import("./solved-98f53d4c.js"))).PUZZLES},Ve=["secrets","open","people","refuted"],ne=new Map,v={},k=Object.fromEntries(["back","prev","next"].map(e=>[e,a("div",{class:"ar-key"})])),I=null,ce=()=>!ue()&&innerWidth>innerHeight&&ke("more"),je=e=>()=>location.hash=E(e),Ie=(e,t)=>ne.get(e)??(t?Me(e,t):null),pe=(e,t)=>a("span",{class:"ar-name"},a("span",{},$(e)),"  ",a("small",{"data-sum":e},Ie(e,t)===null?"":P(Ie(e,t)))),Xe=20,et=3;function de(e,{high:t=!0,part:r=1}={}){let o=q($(e)),n=o.length+(e in De||Ve.includes(e)?et:0),c=t&&n>Xe;return`--long:${c?Math.max(Math.ceil(n/2)+3,...o.split(" ").map(s=>s.length)):n};--lines:${c?2:1};--part:${r}`}var re=!1;async function Be(){if(!(re||navigator.connection?.saveData)){re=!0,await new Promise(e=>(window.requestIdleCallback||setTimeout)(e,{timeout:2500}));for(let[e,t]of Object.entries(De))if(!ne.has(e)){let r=await t().catch(()=>null);if(r===null)continue;ne.set(e,r),document.querySelectorAll(`#page [data-sum="${e}"]`).forEach(o=>o.textContent=q(P(r)))}re=!1}}var tt=()=>new URL(N[`place-more-lit-${ge()}`],document.baseURI);function Ne([e,t,r,o]){let[n,c]=j.place.more.desk.size,s=r-e,i=o-t;return`background-image:url("${tt()}");background-size:${n/s*100}% ${c/i*100}%;background-position:${e/(n-s)*100}% ${t/(c-i)*100}%`}var ie=e=>{let[[t,r],,[o,n]]=j.place.more.desk.surfaces[e].quad;return[t,r,o,n]},at={office:{more:.536,section:.638},place:{more:.536,section:.52}},rt=560,ot=e=>(t,r)=>{let o=Math.max(t.box.clientHeight,rt),n=Math.floor(r*at[t.style][e]),c=n<o;return t.root.toggleAttribute("data-low",c),t.root.style.setProperty("--below",`${c?o-n:0}px`),c?n:0};function Ue(e,t,r){return v[e]?v[e].lay(t):v[e]=$e(e,{box:document.getElementById("page"),lay:t,high:ot(e),drawn:({stage:o})=>Re(o.querySelector(".rm-page.moves"))}),v[e].root.onclick=r,v[e].root}function nt(e,t,r){let o=`drawer-${e}`,n=T(e),c=a("a",{class:"ar-press",href:E(n),"data-more":n,"data-keep":`more-${n}`,"data-drawer":e,"aria-labelledby":o,...r}),s=a("div",{class:"ar-link",id:o,"aria-hidden":"true","data-drawer":e,style:de(n)},a("b",{},pe(n,t)));return[{on:[`press-${e}`],node:c},{on:[e],node:s}]}function it(e,t){let{plate:r}=e,{size:[o,n],drawers:c,surfaces:s}=j.office.more.desk,{rect:[i,p,l,g],shift:[h,x],clipPercent:z,quad:d}=c[t],u=l-i,w=g-p,m=r.querySelector(`[data-on="${t}"]`),A=s[t].quad,b=a("img",{src:N[`office-more-${t}`],alt:"",draggable:!1}),y=a("div",{class:"ar-slide","data-slide":t,"aria-hidden":"true"},b);Object.assign(y.style,{left:`${100*i/o}%`,top:`${100*p/n}%`,width:`${100*u/o}%`,height:`${100*w/n}%`,clipPath:`polygon(${z.map(([S,R])=>`${S}% ${R}%`).join(",")})`});let O=m.parentElement;O.parentElement.append(y),O.classList.add("ar-moving");let Y=0,C=0;function J(){let S=parseFloat(r.style.width)/o,R=A.map((L,F)=>L.map((D,B)=>S*(D+(d[F][B]-D)*C)));m.style.setProperty("--drawer",ye(ve(parseFloat(m.style.width),parseFloat(m.style.height),R))),b.style.transform=`translate(${(C-1)*100*h/u}%, ${(C-1)*100*x/w}%)`,b.style.opacity=C}J();let he=new ResizeObserver(J);he.observe(r);function M(){cancelAnimationFrame(Y),he.disconnect(),y.remove(),O.classList.remove("ar-moving"),m.style.removeProperty("--drawer")}function fe(S){cancelAnimationFrame(Y);let R=performance.now(),L=C;function F(D){let B=V()?1:Math.min(1,Math.max(0,D-R)/240);C=L+(S-L)*(1-(1-B)**3),J(),B<1?Y=requestAnimationFrame(F):S||M()}L===S&&!S?M():F(R)}return b.decode().then(()=>{y.isConnected&&fe(1)},M),{clear:M,close:()=>fe(0)}}function We({finds:e,act:t}){I=null;let r=a("p",{class:"ar-say","aria-live":"off"}),o=e&&Fe(e),n=()=>o?[a("span",{},f("more.new"))," ",a("a",{href:`#view=flow&find=${o.id}`,"data-more":"new","data-keep":"more-new"},K(o.title)),a("span",{},`, ${q(U(o.fresh))}`)]:[],c="",s=0,i=null,p=d=>{clearTimeout(s);let u=()=>{if(c===d)return;let w=v.more;d?(i?.clear(),i=w.style==="office"?it(w,d):null):i?.close(),c=d,r.replaceChildren(...d?a("span",{},se(T(d),e)).childNodes:n()),v.more.root.toggleAttribute("data-chosen",!!d),v.more.root.querySelectorAll("[data-drawer]").forEach(m=>m.toggleAttribute("data-now",m.dataset.drawer===d))};d||V()?u():s=setTimeout(u,90)},l={onpointerenter:d=>p(d.currentTarget.dataset.drawer),onpointerleave:()=>p(""),onfocus:d=>p(d.currentTarget.dataset.drawer),onblur:()=>p("")},g=(d,u,...w)=>{let m=T(d);return a("a",{class:"ar-link",href:E(m),"data-more":m,"data-drawer":d,"data-keep":`more-${m}`,style:u,...l},...w)},h=()=>ee(Je,f("view.flow")),x=()=>a("h2",{id:"page-title",class:"vh",tabIndex:-1},f("view.more")),z=({style:d})=>{clearTimeout(s),i?.clear(),i=null,c="",v.more?.root.removeAttribute("data-chosen"),r.replaceChildren(...n());let u=a("nav",{class:"ar-quiet","aria-label":f("view.more")},le({act:t},["ties","compare","about"]));if(d==="office")return[{on:["say"],node:a("div",{class:"ar-card"},x(),r)},{on:["links"],node:u},...oe.office.flatMap(m=>nt(m,e,l)),{on:["back"],node:h()}];let w=(m,A)=>{let b=ie(m),y=ie(`view-${m}`)[1]-b[1],O=y/(b[3]-b[1]);return{on:[m],node:g(m,de(T(m),{high:y>Qe,part:O}),A===0&&x(),a("i",{class:"ar-lit","aria-hidden":"true",style:Ne(b)}),a("b",{style:`height:${O*100}%`},pe(T(m),e)))}};return[...oe.place.map(w),{on:["foot"],node:a("div",{class:"ar-foot"},h(),u,r)}]};return Be(),Ue("more",z,null)}function st(e,t,r,o){let n=t.querySelector("[data-open]"),c=t.querySelector(".snaps.open");if(n){let l=(r.at||"").split(".").filter(h=>h&&h!==n.dataset.open),g=h=>h&&(()=>{let x=[...l,h].join(".");r.turn(x),G(e,{at:x})});return{back:()=>{r.turn(l.join(".")),G(e,{at:l.join(".")})},words:$(e),prev:g(n.dataset.before),next:g(n.dataset.after),names:["find.prev","find.next"]}}if(c){let[l,g]=c.querySelector(".section-turn").children,h=x=>x?.matches("button")&&(()=>x.click());return{back:()=>c.querySelector(".back").click(),words:$(e),prev:h(l),next:h(g),names:["page.prev","page.next"]}}let s=oe[o].map(T).filter(l=>ae.includes(l)),i=s.indexOf(e),p=l=>s[(i+l+s.length)%s.length];return{back:Ye,words:f("view.more"),prev:je(p(-1)),next:je(p(1)),sections:[p(-1),p(1)]}}function lt(e,t){let r=a("span",{class:"ar-secret",hidden:!0}),o,n=c=>{let s=c.target.closest(".sec-row");if(!s||s===o||!r.isConnected)return;o?.removeAttribute("data-preview"),o=s,r.hidden=!0,r.replaceChildren();let i=t.at.get(s.dataset.find)?.picture;if(!i)return;let p=a("img",{alt:"",decoding:"async",src:H(i)});r.append(p),p.decode().then(()=>{r.firstChild===p&&(s.setAttribute("data-preview",""),r.hidden=!1)}).catch(()=>{})};return e.addEventListener("pointerover",n),e.addEventListener("focusin",n),r}function Lt(e,t,r){let o=a("div",{class:`ar-in ar-${e}`},t),{finds:n}=r,c=e==="secrets"&&lt(o,n),s=p=>{let l=st(e,o,r,p),g=h=>q(l.sections?$(l.sections[h]):f(`archive.${l.names[h]}`));I={now:l,fill:()=>s(p)},k.back.replaceChildren(ee(l.back,l.words)),k.prev.replaceChildren(te("plate-prev",g(0),l.prev,"prev")),k.next.replaceChildren(te("plate-next",g(1),l.next,"next"))},i=({style:p})=>{s(p);let l=a("p",{class:"ar-title","aria-hidden":"true",style:de(e,{high:!1})},a("b",{},pe(e,n))),g=Object.entries(k).map(([y,O])=>({on:[y],node:O}));if(p==="office")return[{on:["title"],node:l},{on:["sheet"],node:o,moves:!0},{on:["back"],node:k.back},{on:["next"],node:a("div",{class:"ar-turns"},k.prev,k.next)}];let[h,x,z,d]=ie(`view-${e==="tools"?"ties":e}`),[[u,w],,[m,A]]=j.place.section.desk.surfaces.room.quad,b=Math.min(1,(d-x)*(m-u)/(z-h)/(A-w));return[{on:["sign"],node:l},{on:["room"],node:a("i",{class:"ar-view","aria-hidden":"true",style:`height:${b*100}%;${Ne([h,d-b*(A-w)*(z-h)/(m-u),z,d])}`},c)},{on:["panel"],node:o,moves:!0},...g]};return Be(),Ue("section",i,p=>{p.composedPath().some(l=>l.matches?.(".rm-page"))||k.back.querySelector(".pl").click()})}var jt=()=>k.back.isConnected&&I?.fill();addEventListener("keydown",e=>{let t={ArrowLeft:"prev",ArrowRight:"next"}[e.key];if(!t||!I||!v.section?.root.isConnected||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!document.getElementById("card").hidden||e.target.closest?.("input, select, textarea, [role=tablist], dialog, pre"))return;let r=I.now[t];r&&(e.preventDefault(),r())});var ct=()=>{let{page:e}=document.getElementById("page").dataset;return(e==="more"||ae.includes(e))&&!document.querySelector("#page .tool-scene, #page .hoist")&&e};addEventListener("resize",()=>{let e=ct();e&&ce()!==!!document.querySelector("#page .rm")&&G(e)});var pt={materials:"more.strings.name",gallery:"more.gallery.name",ties:"more.ties.name"},dt={gallery:"more.gallery"},mt={gallery:["materials","files"]},He=["refuted","compare","about"],ht=({state:e})=>["refuted","closed"].includes(e),me={refuted:e=>e.nodes.filter(ht).length,people:e=>Se(Oe(e)).length},$=e=>f(pt[e]||Z[e].title),Me=(e,t)=>({...me,open:r=>ze(r).length,secrets:r=>r.section("secret").length})[e]?.(t)??null,se=(e,t)=>e==="open"&&t?f("more.open.both",{both:q(Ee(t))}):f(dt[e]||Z[e].about),Fe=e=>{let t=W(e.nodes);return t&&{id:t.id,title:t.title,fresh:X(t)}},E=e=>{if(e==="people")return"#view=people&list=arg";let[t,r]=mt[e]||[e];return`#view=${t}${r?`&at=${r}`:""}`},ft={messages:()=>Q["door-messages"],files:()=>xe("orb_room-1"),news:e=>e&&H(W(e.nodes).picture)};function le({act:e},t=He.slice(1)){return[...t.map(r=>a("a",{class:"plain",href:E(r),"data-more":r,"data-keep":`more-${r}`},$(r))),a("button",{type:"button",class:"plain","data-more":"help","data-keep":"more-help",onclick:()=>e("help")},f("more.help"))]}function Xt({finds:e,act:t}){if(ce())return We({finds:e,act:t});let r=i=>e&&me[i]&&a("small",{},P(me[i](e))),o=e&&W(e.nodes),n=i=>a("li",{"data-door":i},a("a",{class:"arch-door",href:E(i),"data-more":i,"data-keep":`more-${i}`},a("img",{src:ft[i](e),alt:"",decoding:"async"}),a("span",{class:"arch-say"},a("b",{},$(i),i==="news"&&_()>0&&a("span",{class:"ct",title:q(f("up.fresh",{n:_()}))},String(_()))),a("span",{},f(Z[i].about))))),c=e&&a("li",{},a("a",{class:"arch-row",href:Ae,"data-more":"secrets","data-keep":"more-secrets"},a("b",{},f("flow.group.secret")," ",a("small",{},P(e.section("secret").length))),a("span",{},f("more.secrets")))),s=i=>a("li",{},a("a",{class:"arch-row",href:E(i),"data-more":i,"data-keep":`more-${i}`},a("b",{},$(i)," ",r(i)),a("span",{},se(i,e))));return[a("header",{class:"arch-head"},a("h2",{id:"page-title",tabIndex:-1},f("view.more")),o&&a("p",{class:"arch-new"},a("span",{},f("more.new")),a("a",{href:`#view=flow&find=${o.id}`,"data-more":"new"},K(o.title)),a("span",{},U(X(o))))),a("ul",{class:"arch-doors"},Pe.map(n)),a("ul",{class:"arch-rows"},[c,...Te.map(s)]),a("footer",{class:"arch-rest"},le({act:t},He))]}export{$ as a,Me as b,se as c,Fe as d,E as e,le as f,Xt as g,ce as h,We as i,Lt as j,jt as k};
