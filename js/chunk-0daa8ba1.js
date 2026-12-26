import{_36_a as Ce}from"./shared-ac7d68f5.js";import{a as Re}from"./chunk-2fe379ab.js";import{_37_c as X,_37_d as ee}from"./shared-ac7d68f5.js";import{a as I,b as qe,c as Ee,f as ze,j as Ae}from"./chunk-ae0557d4.js";import{_38_b as $e,_38_c as Oe}from"./shared-ac7d68f5.js";import{_40_b as _}from"./shared-ac7d68f5.js";import{_41_a as Se}from"./shared-ac7d68f5.js";import{_25_a as ke}from"./app-ac7d68f5.js";import{_16_a as be}from"./app-ac7d68f5.js";import{_17_b as ve,_17_c as ye}from"./app-ac7d68f5.js";import{_28_a as Te,_28_b as ae,_28_c as Pe,_28_d as G}from"./app-ac7d68f5.js";import{_10_J as we,_10_j as K}from"./app-ac7d68f5.js";import{_13_k as Q,_13_l as W,_13_y as H}from"./app-ac7d68f5.js";import{_4_e as xe,_4_k as V,_4_q as a}from"./app-ac7d68f5.js";import{_6_B as ue,_6_a as fe,_6_t as ge}from"./app-ac7d68f5.js";import{_5_B as C,_5_F as U,_5_p as O,_5_v as h}from"./app-ac7d68f5.js";import{_7_c as J,_7_d as N}from"./app-ac7d68f5.js";var Le=`@layer parts{/* The page Archive as a scene (archive_room.js): the cabinet of the office, the house of the place, and the open section in both. */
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
}`;we("archive-room",Le);var re={office:["secrets","open","solved","gallery","materials","terminal","people","ties","refuted","messages","files","news"],place:["solved","people","gallery","terminal","messages","files","news","secrets","open","materials","ties","refuted"]},P=e=>e==="ties"?"tools":e,Ze="#view=more",Ye="#view=flow",Je=60,De={files:async()=>(await be()).filter(({shelf:e})=>e==="cut").length,news:async()=>(await ke()).length,messages:async()=>(await Re()).rows.length,solved:async()=>(await (import("./chunk-d5c6f131.js").catch(()=>{}),import("./chunk-ae0557d4.js").catch(()=>{}),import("./solved-597ca78c.js"))).PUZZLES},Qe=["secrets","open","people","refuted"],oe=new Map,v={},T=Object.fromEntries(["back","prev","next"].map(e=>[e,a("div",{class:"ar-key"})])),j=null,le=()=>!fe()&&innerWidth>innerHeight&&ze("more"),Ie=e=>()=>location.hash=q(e),je=(e,t)=>oe.get(e)??(t?Me(e,t):null),ce=(e,t)=>a("span",{class:"ar-name"},a("span",{},k(e)),"  ",a("small",{"data-sum":e},je(e,t)===null?"":C(je(e,t)))),Ve=20,Xe=3;function pe(e,{high:t=!0,part:r=1}={}){let n=O(k(e)),i=n.length+(e in De||Qe.includes(e)?Xe:0),l=t&&i>Ve;return`--long:${l?Math.max(Math.ceil(i/2)+3,...n.split(" ").map(d=>d.length)):i};--lines:${l?2:1};--part:${r}`}var te=!1;async function Be(){if(!(te||navigator.connection?.saveData)){te=!0,await new Promise(e=>(window.requestIdleCallback||setTimeout)(e,{timeout:2500}));for(let[e,t]of Object.entries(De))if(!oe.has(e)){let r=await t().catch(()=>null);if(r===null)continue;oe.set(e,r),document.querySelectorAll(`#page [data-sum="${e}"]`).forEach(n=>n.textContent=O(C(r)))}te=!1}}var ea=()=>new URL(N[`place-more-lit-${xe()}`],document.baseURI);function Ne([e,t,r,n]){let[i,l]=I.place.more.desk.size,d=r-e,o=n-t;return`background-image:url("${ea()}");background-size:${i/d*100}% ${l/o*100}%;background-position:${e/(i-d)*100}% ${t/(l-o)*100}%`}var ne=e=>{let[[t,r],,[n,i]]=I.place.more.desk.surfaces[e].quad;return[t,r,n,i]},aa={office:{more:.536,section:.638},place:{more:.536,section:.52}},ta=560,ra=e=>(t,r)=>{let n=Math.max(t.box.clientHeight,ta),i=Math.floor(r*aa[t.style][e]),l=i<n;return t.root.toggleAttribute("data-low",l),t.root.style.setProperty("--below",`${l?n-i:0}px`),l?i:0};function Ue(e,t,r){return v[e]?v[e].lay(t):v[e]=Ae(e,{box:document.getElementById("page"),lay:t,high:ra(e),drawn:({stage:n})=>Ce(n.querySelector(".rm-page.moves"))}),v[e].root.onclick=r,v[e].root}function oa(e,t,r){let n=`drawer-${e}`,i=P(e),l=a("a",{class:"ar-press",href:q(i),"data-more":i,"data-keep":`more-${i}`,"data-drawer":e,"aria-labelledby":n,...r}),d=a("div",{class:"ar-link",id:n,"aria-hidden":"true","data-drawer":e,style:pe(i)},a("b",{},ce(i,t)));return[{on:[`press-${e}`],node:l},{on:[e],node:d}]}function na(e,t){let{plate:r}=e,{size:[n,i],drawers:l,surfaces:d}=I.office.more.desk,{rect:[o,s,m,f],shift:[g,u],clipPercent:S,quad:p}=l[t],x=m-o,w=f-s,c=r.querySelector(`[data-on="${t}"]`),E=d[t].quad,b=a("img",{src:N[`office-more-${t}`],alt:"",draggable:!1}),y=a("div",{class:"ar-slide","data-slide":t,"aria-hidden":"true"},b);Object.assign(y.style,{left:`${100*o/n}%`,top:`${100*s/i}%`,width:`${100*x/n}%`,height:`${100*w/i}%`,clipPath:`polygon(${S.map(([$,R])=>`${$}% ${R}%`).join(",")})`});let z=c.parentElement;z.parentElement.append(y),z.classList.add("ar-moving");let Z=0,A=0;function Y(){let $=parseFloat(r.style.width)/n,R=E.map((L,F)=>L.map((D,B)=>$*(D+(p[F][B]-D)*A)));c.style.setProperty("--drawer",Ee(qe(parseFloat(c.style.width),parseFloat(c.style.height),R))),b.style.transform=`translate(${(A-1)*100*g/x}%, ${(A-1)*100*u/w}%)`,b.style.opacity=A}Y();let me=new ResizeObserver(Y);me.observe(r);function M(){cancelAnimationFrame(Z),me.disconnect(),y.remove(),z.classList.remove("ar-moving"),c.style.removeProperty("--drawer")}function he($){cancelAnimationFrame(Z);let R=performance.now(),L=A;function F(D){let B=V()?1:Math.min(1,Math.max(0,D-R)/240);A=L+($-L)*(1-(1-B)**3),Y(),B<1?Z=requestAnimationFrame(F):$||M()}L===$&&!$?M():F(R)}return b.decode().then(()=>{y.isConnected&&he(1)},M),{clear:M,close:()=>he(0)}}function We({finds:e,act:t}){j=null;let r=a("p",{class:"ar-say","aria-live":"off"}),n=e&&Fe(e),i=()=>n?[a("span",{},h("more.new"))," ",a("a",{href:`#view=flow&find=${n.id}`,"data-more":"new","data-keep":"more-new"},H(n.title)),a("span",{},`, ${O(U(n.fresh))}`)]:[],l="",d=0,o=null,s=p=>{clearTimeout(d);let x=()=>{if(l===p)return;let w=v.more;p?(o?.clear(),o=w.style==="office"?na(w,p):null):o?.close(),l=p,r.replaceChildren(...p?a("span",{},ie(P(p),e)).childNodes:i()),v.more.root.toggleAttribute("data-chosen",!!p),v.more.root.querySelectorAll("[data-drawer]").forEach(c=>c.toggleAttribute("data-now",c.dataset.drawer===p))};p||V()?x():d=setTimeout(x,90)},m={onpointerenter:p=>s(p.currentTarget.dataset.drawer),onpointerleave:()=>s(""),onfocus:p=>s(p.currentTarget.dataset.drawer),onblur:()=>s("")},f=(p,x,...w)=>{let c=P(p);return a("a",{class:"ar-link",href:q(c),"data-more":c,"data-drawer":p,"data-keep":`more-${c}`,style:x,...m},...w)},g=()=>X(Ye,h("view.flow")),u=()=>a("h2",{id:"page-title",class:"vh",tabIndex:-1},h("view.more")),S=({style:p})=>{clearTimeout(d),o?.clear(),o=null,l="",v.more?.root.removeAttribute("data-chosen"),r.replaceChildren(...i());let x=a("nav",{class:"ar-quiet","aria-label":h("view.more")},se({act:t},["ties","compare","about"]));if(p==="office")return[{on:["say"],node:a("div",{class:"ar-card"},u(),r)},{on:["links"],node:x},...re.office.flatMap(c=>oa(c,e,m)),{on:["back"],node:g()}];let w=(c,E)=>{let b=ne(c),y=ne(`view-${c}`)[1]-b[1],z=y/(b[3]-b[1]);return{on:[c],node:f(c,pe(P(c),{high:y>Je,part:z}),E===0&&u(),a("i",{class:"ar-lit","aria-hidden":"true",style:Ne(b)}),a("b",{style:`height:${z*100}%`},ce(P(c),e)))}};return[...re.place.map(w),{on:["foot"],node:a("div",{class:"ar-foot"},g(),x,r)}]};return Be(),Ue("more",S,null)}function ia(e,t,r,n){let i=t.querySelector("[data-open]"),l=t.querySelector(".snaps.open");if(i){let m=(r.at||"").split(".").filter(g=>g&&g!==i.dataset.open),f=g=>g&&(()=>{let u=[...m,g].join(".");r.turn(u),_(e,{at:u})});return{back:()=>{r.turn(m.join(".")),_(e,{at:m.join(".")})},words:k(e),prev:f(i.dataset.before),next:f(i.dataset.after),names:["find.prev","find.next"]}}if(l){let[m,f]=l.querySelector(".section-turn").children,g=u=>u?.matches("button")&&(()=>u.click());return{back:()=>l.querySelector(".back").click(),words:k(e),prev:g(m),next:g(f),names:["page.prev","page.next"]}}let d=re[n].map(P).filter(m=>ae.includes(m)),o=d.indexOf(e),s=m=>d[(o+m+d.length)%d.length];return{back:Ze,words:h("view.more"),prev:Ie(s(-1)),next:Ie(s(1)),sections:[s(-1),s(1)]}}function Ca(e,t,r){let n=a("div",{class:`ar-in ar-${e}`},t),{finds:i}=r,l=o=>{let s=ia(e,n,r,o),m=f=>O(s.sections?k(s.sections[f]):h(`archive.${s.names[f]}`));j={now:s,fill:()=>l(o)},T.back.replaceChildren(X(s.back,s.words)),T.prev.replaceChildren(ee("plate-prev",m(0),s.prev,"prev")),T.next.replaceChildren(o==="place"?ee("plate-next",m(1),s.next,"next"):a("button",{type:"button",class:"pl","data-keep":"plate-next",disabled:!s.next,onclick:s.next||null},a("span",{},m(1)," ",a("i",{"aria-hidden":"true"},"›"))))},d=({style:o})=>{l(o);let s=a("p",{class:"ar-title","aria-hidden":"true",style:pe(e,{high:!1})},a("b",{},ce(e,i))),m=Object.entries(T).map(([b,y])=>({on:[b],node:y}));if(o==="office")return[{on:["title"],node:s},{on:["sheet"],node:n,moves:!0},...m];let[f,g,u,S]=ne(`view-${e==="tools"?"ties":e}`),[[p,x],,[w,c]]=I.place.section.desk.surfaces.room.quad,E=Math.min(1,(S-g)*(w-p)/(u-f)/(c-x));return[{on:["sign"],node:s},{on:["room"],node:a("i",{class:"ar-view","aria-hidden":"true",style:`height:${E*100}%;${Ne([f,S-E*(c-x)*(u-f)/(w-p),u,S])}`})},{on:["panel"],node:n,moves:!0},...m]};return Be(),Ue("section",d,o=>{o.composedPath().some(s=>s.matches?.(".rm-page"))||T.back.querySelector(".pl").click()})}var Ta=()=>T.back.isConnected&&j?.fill();addEventListener("keydown",e=>{let t={ArrowLeft:"prev",ArrowRight:"next"}[e.key];if(!t||!j||!v.section?.root.isConnected||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!document.getElementById("card").hidden||e.target.closest?.("input, select, textarea, [role=tablist], dialog, pre"))return;let r=j.now[t];r&&(e.preventDefault(),r())});var sa=()=>{let{page:e}=document.getElementById("page").dataset;return(e==="more"||ae.includes(e))&&!document.querySelector("#page .tool-scene")&&e};addEventListener("resize",()=>{let e=sa();e&&le()!==!!document.querySelector("#page .rm")&&_(e)});var la={materials:"more.strings.name",gallery:"more.gallery.name",ties:"more.ties.name"},ca={gallery:"more.gallery"},pa={gallery:["materials","files"]},He=["refuted","compare","about"],da=({state:e})=>["refuted","closed"].includes(e),de={refuted:e=>e.nodes.filter(da).length,people:e=>ye(ve(e)).length},k=e=>h(la[e]||G[e].title),Me=(e,t)=>({...de,open:r=>$e(r).filter(({state:n})=>n==="open").length,secrets:r=>r.section("secret").length})[e]?.(t)??null,ie=(e,t)=>e==="open"&&t?h("more.open.both",{both:O(Oe(t))}):h(ca[e]||G[e].about),Fe=e=>{let t=W(e.nodes);return t&&{id:t.id,title:t.title,fresh:Q(t)}},q=e=>{let[t,r]=pa[e]||[e];return`#view=${t}${r?`&at=${r}`:""}`},ma={messages:()=>J["door-messages"],files:()=>ue("orb_room-1"),news:e=>e&&ge(W(e.nodes).picture)};function se({act:e},t=He.slice(1)){return[...t.map(r=>a("a",{class:"plain",href:q(r),"data-more":r,"data-keep":`more-${r}`},k(r))),a("button",{type:"button",class:"plain","data-more":"help","data-keep":"more-help",onclick:()=>e("help")},h("more.help"))]}function Ya({finds:e,act:t}){if(le())return We({finds:e,act:t});let r=o=>e&&de[o]&&a("small",{},C(de[o](e))),n=e&&W(e.nodes),i=o=>a("li",{"data-door":o},a("a",{class:"arch-door",href:q(o),"data-more":o,"data-keep":`more-${o}`},a("img",{src:ma[o](e),alt:"",decoding:"async"}),a("span",{class:"arch-say"},a("b",{},k(o),o==="news"&&K()>0&&a("span",{class:"ct",title:O(h("up.fresh",{n:K()}))},String(K()))),a("span",{},h(G[o].about))))),l=e&&a("li",{},a("a",{class:"arch-row",href:Se,"data-more":"secrets","data-keep":"more-secrets"},a("b",{},h("flow.group.secret")," ",a("small",{},C(e.section("secret").length))),a("span",{},h("more.secrets")))),d=o=>a("li",{},a("a",{class:"arch-row",href:q(o),"data-more":o,"data-keep":`more-${o}`},a("b",{},k(o)," ",r(o)),a("span",{},ie(o,e))));return[a("header",{class:"arch-head"},a("h2",{id:"page-title",tabIndex:-1},h("view.more")),n&&a("p",{class:"arch-new"},a("span",{},h("more.new")),a("a",{href:`#view=flow&find=${n.id}`,"data-more":"new"},H(n.title)),a("span",{},U(Q(n))))),a("ul",{class:"arch-doors"},Te.map(i)),a("ul",{class:"arch-rows"},[l,...Pe.map(d)]),a("footer",{class:"arch-rest"},se({act:t},He))]}export{k as a,Me as b,ie as c,Fe as d,q as e,se as f,Ya as g,le as h,We as i,Ca as j,Ta as k};
