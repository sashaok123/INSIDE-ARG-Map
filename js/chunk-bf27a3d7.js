import{_36_a as Ce}from"./shared-31496fe4.js";import{a as Re}from"./chunk-dbd780e1.js";import{_37_c as X,_37_d as ee}from"./shared-31496fe4.js";import{a as j,b as ve,c as ye,f as ke,j as $e}from"./chunk-6183557b.js";import{_40_b as ze,_40_c as Ee}from"./shared-31496fe4.js";import{_42_b as _}from"./shared-31496fe4.js";import{_43_a as Ae}from"./shared-31496fe4.js";import{_24_a as Se}from"./app-31496fe4.js";import{_15_b as Oe,_15_c as qe}from"./app-31496fe4.js";import{_33_a as Te,_33_b as ae,_33_c as Pe,_33_d as G}from"./app-31496fe4.js";import{_23_a as be}from"./app-31496fe4.js";import{_4_fa as we,_4_j as K}from"./app-31496fe4.js";import{_8_k as Q,_8_l as U,_8_z as H}from"./app-31496fe4.js";import{_9_f as xe,_9_l as V,_9_r as t}from"./app-31496fe4.js";import{_10_C as ue,_10_b as fe,_10_u as ge}from"./app-31496fe4.js";import{_6_B as T,_6_F as W,_6_p as q,_6_v as h}from"./app-31496fe4.js";import{_11_c as J,_11_d as N}from"./app-31496fe4.js";var Le=`@layer parts{/* The page Archive as a scene (archive_room.js): the cabinet of the office, the house of the place, and the open section in both. */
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
}`;we("archive-room",Le);var re={office:["secrets","open","solved","gallery","materials","terminal","people","ties","refuted","messages","files","news"],place:["solved","people","gallery","terminal","messages","files","news","secrets","open","materials","ties","refuted"]},P=e=>e==="ties"?"tools":e,Ze="#view=more",Ye="#view=flow",Je=60,De={files:async()=>(await be()).filter(({shelf:e})=>e==="cut").length,news:async()=>(await Se()).length,messages:async()=>(await Re()).rows.length,solved:async()=>(await (import("./chunk-3c420070.js").catch(()=>{}),import("./chunk-6183557b.js").catch(()=>{}),import("./solved-c4c0bfc8.js"))).PUZZLES},Qe=["secrets","open","people","refuted"],oe=new Map,v={},k=Object.fromEntries(["back","prev","next"].map(e=>[e,t("div",{class:"ar-key"})])),I=null,le=()=>!fe()&&innerWidth>innerHeight&&ke("more"),je=e=>()=>location.hash=z(e),Ie=(e,a)=>oe.get(e)??(a?Me(e,a):null),ce=(e,a)=>t("span",{class:"ar-name"},t("span",{},$(e)),"  ",t("small",{"data-sum":e},Ie(e,a)===null?"":T(Ie(e,a)))),Ve=20,Xe=3;function pe(e,{high:a=!0,part:r=1}={}){let n=q($(e)),i=n.length+(e in De||Qe.includes(e)?Xe:0),s=a&&i>Ve;return`--long:${s?Math.max(Math.ceil(i/2)+3,...n.split(" ").map(d=>d.length)):i};--lines:${s?2:1};--part:${r}`}var te=!1;async function Be(){if(!(te||navigator.connection?.saveData)){te=!0,await new Promise(e=>(window.requestIdleCallback||setTimeout)(e,{timeout:2500}));for(let[e,a]of Object.entries(De))if(!oe.has(e)){let r=await a().catch(()=>null);if(r===null)continue;oe.set(e,r),document.querySelectorAll(`#page [data-sum="${e}"]`).forEach(n=>n.textContent=q(T(r)))}te=!1}}var ea=()=>new URL(N[`place-more-lit-${xe()}`],document.baseURI);function Ne([e,a,r,n]){let[i,s]=j.place.more.desk.size,d=r-e,o=n-a;return`background-image:url("${ea()}");background-size:${i/d*100}% ${s/o*100}%;background-position:${e/(i-d)*100}% ${a/(s-o)*100}%`}var ne=e=>{let[[a,r],,[n,i]]=j.place.more.desk.surfaces[e].quad;return[a,r,n,i]},aa={office:{more:.536,section:.638},place:{more:.536,section:.52}},ta=560,ra=e=>(a,r)=>{let n=Math.max(a.box.clientHeight,ta),i=Math.floor(r*aa[a.style][e]),s=i<n;return a.root.toggleAttribute("data-low",s),a.root.style.setProperty("--below",`${s?n-i:0}px`),s?i:0};function Ue(e,a,r){return v[e]?v[e].lay(a):v[e]=$e(e,{box:document.getElementById("page"),lay:a,high:ra(e),drawn:({stage:n})=>Ce(n.querySelector(".rm-page.moves"))}),v[e].root.onclick=r,v[e].root}function oa(e,a,r){let n=`drawer-${e}`,i=P(e),s=t("a",{class:"ar-press",href:z(i),"data-more":i,"data-keep":`more-${i}`,"data-drawer":e,"aria-labelledby":n,...r}),d=t("div",{class:"ar-link",id:n,"aria-hidden":"true","data-drawer":e,style:pe(i)},t("b",{},ce(i,a)));return[{on:[`press-${e}`],node:s},{on:[e],node:d}]}function na(e,a){let{plate:r}=e,{size:[n,i],drawers:s,surfaces:d}=j.office.more.desk,{rect:[o,l,m,f],shift:[g,u],clipPercent:S,quad:p}=s[a],x=m-o,w=f-l,c=r.querySelector(`[data-on="${a}"]`),E=d[a].quad,b=t("img",{src:N[`office-more-${a}`],alt:"",draggable:!1}),y=t("div",{class:"ar-slide","data-slide":a,"aria-hidden":"true"},b);Object.assign(y.style,{left:`${100*o/n}%`,top:`${100*l/i}%`,width:`${100*x/n}%`,height:`${100*w/i}%`,clipPath:`polygon(${S.map(([O,C])=>`${O}% ${C}%`).join(",")})`});let A=c.parentElement;A.parentElement.append(y),A.classList.add("ar-moving");let Z=0,R=0;function Y(){let O=parseFloat(r.style.width)/n,C=E.map((L,F)=>L.map((D,B)=>O*(D+(p[F][B]-D)*R)));c.style.setProperty("--drawer",ye(ve(parseFloat(c.style.width),parseFloat(c.style.height),C))),b.style.transform=`translate(${(R-1)*100*g/x}%, ${(R-1)*100*u/w}%)`,b.style.opacity=R}Y();let me=new ResizeObserver(Y);me.observe(r);function M(){cancelAnimationFrame(Z),me.disconnect(),y.remove(),A.classList.remove("ar-moving"),c.style.removeProperty("--drawer")}function he(O){cancelAnimationFrame(Z);let C=performance.now(),L=R;function F(D){let B=V()?1:Math.min(1,Math.max(0,D-C)/240);R=L+(O-L)*(1-(1-B)**3),Y(),B<1?Z=requestAnimationFrame(F):O||M()}L===O&&!O?M():F(C)}return b.decode().then(()=>{y.isConnected&&he(1)},M),{clear:M,close:()=>he(0)}}function We({finds:e,act:a}){I=null;let r=t("p",{class:"ar-say","aria-live":"off"}),n=e&&Fe(e),i=()=>n?[t("span",{},h("more.new"))," ",t("a",{href:`#view=flow&find=${n.id}`,"data-more":"new","data-keep":"more-new"},H(n.title)),t("span",{},`, ${q(W(n.fresh))}`)]:[],s="",d=0,o=null,l=p=>{clearTimeout(d);let x=()=>{if(s===p)return;let w=v.more;p?(o?.clear(),o=w.style==="office"?na(w,p):null):o?.close(),s=p,r.replaceChildren(...p?t("span",{},ie(P(p),e)).childNodes:i()),v.more.root.toggleAttribute("data-chosen",!!p),v.more.root.querySelectorAll("[data-drawer]").forEach(c=>c.toggleAttribute("data-now",c.dataset.drawer===p))};p||V()?x():d=setTimeout(x,90)},m={onpointerenter:p=>l(p.currentTarget.dataset.drawer),onpointerleave:()=>l(""),onfocus:p=>l(p.currentTarget.dataset.drawer),onblur:()=>l("")},f=(p,x,...w)=>{let c=P(p);return t("a",{class:"ar-link",href:z(c),"data-more":c,"data-drawer":p,"data-keep":`more-${c}`,style:x,...m},...w)},g=()=>X(Ye,h("view.flow")),u=()=>t("h2",{id:"page-title",class:"vh",tabIndex:-1},h("view.more")),S=({style:p})=>{clearTimeout(d),o?.clear(),o=null,s="",v.more?.root.removeAttribute("data-chosen"),r.replaceChildren(...i());let x=t("nav",{class:"ar-quiet","aria-label":h("view.more")},se({act:a},["ties","compare","about"]));if(p==="office")return[{on:["say"],node:t("div",{class:"ar-card"},u(),r)},{on:["links"],node:x},...re.office.flatMap(c=>oa(c,e,m)),{on:["back"],node:g()}];let w=(c,E)=>{let b=ne(c),y=ne(`view-${c}`)[1]-b[1],A=y/(b[3]-b[1]);return{on:[c],node:f(c,pe(P(c),{high:y>Je,part:A}),E===0&&u(),t("i",{class:"ar-lit","aria-hidden":"true",style:Ne(b)}),t("b",{style:`height:${A*100}%`},ce(P(c),e)))}};return[...re.place.map(w),{on:["foot"],node:t("div",{class:"ar-foot"},g(),x,r)}]};return Be(),Ue("more",S,null)}function ia(e,a,r,n){let i=a.querySelector("[data-open]"),s=a.querySelector(".snaps.open");if(i){let m=(r.at||"").split(".").filter(g=>g&&g!==i.dataset.open),f=g=>g&&(()=>{let u=[...m,g].join(".");r.turn(u),_(e,{at:u})});return{back:()=>{r.turn(m.join(".")),_(e,{at:m.join(".")})},words:$(e),prev:f(i.dataset.before),next:f(i.dataset.after),names:["find.prev","find.next"]}}if(s){let[m,f]=s.querySelector(".section-turn").children,g=u=>u?.matches("button")&&(()=>u.click());return{back:()=>s.querySelector(".back").click(),words:$(e),prev:g(m),next:g(f),names:["page.prev","page.next"]}}let d=re[n].map(P).filter(m=>ae.includes(m)),o=d.indexOf(e),l=m=>d[(o+m+d.length)%d.length];return{back:Ze,words:h("view.more"),prev:je(l(-1)),next:je(l(1)),sections:[l(-1),l(1)]}}function Ca(e,a,r){let n=t("div",{class:`ar-in ar-${e}`},a),{finds:i}=r,s=o=>{let l=ia(e,n,r,o),m=f=>q(l.sections?$(l.sections[f]):h(`archive.${l.names[f]}`));I={now:l,fill:()=>s(o)},k.back.replaceChildren(X(l.back,l.words)),k.prev.replaceChildren(ee("plate-prev",m(0),l.prev,"prev")),k.next.replaceChildren(ee("plate-next",m(1),l.next,"next"))},d=({style:o})=>{s(o);let l=t("p",{class:"ar-title","aria-hidden":"true",style:pe(e,{high:!1})},t("b",{},ce(e,i))),m=Object.entries(k).map(([b,y])=>({on:[b],node:y}));if(o==="office")return[{on:["title"],node:l},{on:["sheet"],node:n,moves:!0},{on:["back"],node:k.back},{on:["next"],node:t("div",{class:"ar-turns"},k.prev,k.next)}];let[f,g,u,S]=ne(`view-${e==="tools"?"ties":e}`),[[p,x],,[w,c]]=j.place.section.desk.surfaces.room.quad,E=Math.min(1,(S-g)*(w-p)/(u-f)/(c-x));return[{on:["sign"],node:l},{on:["room"],node:t("i",{class:"ar-view","aria-hidden":"true",style:`height:${E*100}%;${Ne([f,S-E*(c-x)*(u-f)/(w-p),u,S])}`})},{on:["panel"],node:n,moves:!0},...m]};return Be(),Ue("section",d,o=>{o.composedPath().some(l=>l.matches?.(".rm-page"))||k.back.querySelector(".pl").click()})}var Ta=()=>k.back.isConnected&&I?.fill();addEventListener("keydown",e=>{let a={ArrowLeft:"prev",ArrowRight:"next"}[e.key];if(!a||!I||!v.section?.root.isConnected||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!document.getElementById("card").hidden||e.target.closest?.("input, select, textarea, [role=tablist], dialog, pre"))return;let r=I.now[a];r&&(e.preventDefault(),r())});var sa=()=>{let{page:e}=document.getElementById("page").dataset;return(e==="more"||ae.includes(e))&&!document.querySelector("#page .tool-scene")&&e};addEventListener("resize",()=>{let e=sa();e&&le()!==!!document.querySelector("#page .rm")&&_(e)});var la={materials:"more.strings.name",gallery:"more.gallery.name",ties:"more.ties.name"},ca={gallery:"more.gallery"},pa={gallery:["materials","files"]},He=["refuted","compare","about"],da=({state:e})=>["refuted","closed"].includes(e),de={refuted:e=>e.nodes.filter(da).length,people:e=>qe(Oe(e)).length},$=e=>h(la[e]||G[e].title),Me=(e,a)=>({...de,open:r=>ze(r).filter(({state:n})=>n==="open").length,secrets:r=>r.section("secret").length})[e]?.(a)??null,ie=(e,a)=>e==="open"&&a?h("more.open.both",{both:q(Ee(a))}):h(ca[e]||G[e].about),Fe=e=>{let a=U(e.nodes);return a&&{id:a.id,title:a.title,fresh:Q(a)}},z=e=>{let[a,r]=pa[e]||[e];return`#view=${a}${r?`&at=${r}`:""}`},ma={messages:()=>J["door-messages"],files:()=>ue("orb_room-1"),news:e=>e&&ge(U(e.nodes).picture)};function se({act:e},a=He.slice(1)){return[...a.map(r=>t("a",{class:"plain",href:z(r),"data-more":r,"data-keep":`more-${r}`},$(r))),t("button",{type:"button",class:"plain","data-more":"help","data-keep":"more-help",onclick:()=>e("help")},h("more.help"))]}function Ya({finds:e,act:a}){if(le())return We({finds:e,act:a});let r=o=>e&&de[o]&&t("small",{},T(de[o](e))),n=e&&U(e.nodes),i=o=>t("li",{"data-door":o},t("a",{class:"arch-door",href:z(o),"data-more":o,"data-keep":`more-${o}`},t("img",{src:ma[o](e),alt:"",decoding:"async"}),t("span",{class:"arch-say"},t("b",{},$(o),o==="news"&&K()>0&&t("span",{class:"ct",title:q(h("up.fresh",{n:K()}))},String(K()))),t("span",{},h(G[o].about))))),s=e&&t("li",{},t("a",{class:"arch-row",href:Ae,"data-more":"secrets","data-keep":"more-secrets"},t("b",{},h("flow.group.secret")," ",t("small",{},T(e.section("secret").length))),t("span",{},h("more.secrets")))),d=o=>t("li",{},t("a",{class:"arch-row",href:z(o),"data-more":o,"data-keep":`more-${o}`},t("b",{},$(o)," ",r(o)),t("span",{},ie(o,e))));return[t("header",{class:"arch-head"},t("h2",{id:"page-title",tabIndex:-1},h("view.more")),n&&t("p",{class:"arch-new"},t("span",{},h("more.new")),t("a",{href:`#view=flow&find=${n.id}`,"data-more":"new"},H(n.title)),t("span",{},W(Q(n))))),t("ul",{class:"arch-doors"},Te.map(i)),t("ul",{class:"arch-rows"},[s,...Pe.map(d)]),t("footer",{class:"arch-rest"},se({act:a},He))]}export{$ as a,Me as b,ie as c,Fe as d,z as e,se as f,Ya as g,le as h,We as i,Ca as j,Ta as k};
