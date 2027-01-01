import{_44_a as ha}from"./shared-30cf816d.js";import"./shared-30cf816d.js";import{_22_c as da}from"./app-30cf816d.js";import{_23_b as ca}from"./app-30cf816d.js";import"./app-30cf816d.js";import"./app-30cf816d.js";import"./app-30cf816d.js";import{_11_U as Et}from"./app-30cf816d.js";import{_12_E as dt,_12_S as j,_12_T as pa,_12_x as sa,_12_z as la}from"./app-30cf816d.js";import{_3_l as oa,_3_u as r}from"./app-30cf816d.js";import"./shared-30cf816d.js";import{_13_y as ra}from"./app-30cf816d.js";import{_4_C as ct,_4_D as ia,_4_F as na,_4_J as tt,_4_h as ea,_4_j as pt,_4_q as S,_4_x as g}from"./app-30cf816d.js";import"./app-30cf816d.js";var ua=`@layer parts{.plain-bright {
  color-scheme: dark;
  width: min(33rem, calc(100% - 32px));
  max-height: calc(100% - 32px);
  padding: 24px;
  border: 1px solid #636965;
  border-radius: 4px;
  background: #171d1c;
  color: #f4f7f4;
  box-shadow: none;
  font: 400 clamp(16px, 1.25vw, 20px)/1.45 'Onest Variable', sans-serif;
}

.plain-bright[open] { animation: none; }
.plain-bright::backdrop { background: rgb(6 10 9 / 62%); }
.plain-bright h2 { margin: 0 0 12px; font: 700 1.4em/1.15 'Onest Variable', sans-serif; }
.plain-bright p { color: inherit; }
.plain-bright-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; margin-top: 20px; }
.plain-bright-actions button {
  min-height: 44px;
  padding: 6px 14px;
  border: 1px solid #737d76;
  border-radius: 3px;
  background: #222a27;
  color: #f4f7f4;
  font: 600 1em/1.15 'Onest Variable', sans-serif;
}
.plain-bright-actions button:last-child { background: #414a46; }
.plain-bright-actions button:focus-visible:where(:not([data-selection])) { outline: 2px solid currentColor; outline-offset: 2px; }

body[data-plain-chart] #app { grid-template-columns: minmax(0, 1fr); }
body[data-plain-chart] #stage { grid-column: 1 / -1; }
body[data-plain-chart] :is(#way, #again, #panel, #card, #foot, #time, #entry) { display: none !important; }
body[data-plain-chart] #flow { visibility: hidden; pointer-events: none; }
body[data-plain-chart] :is(#search, #seek) { visibility: hidden; }
body[data-plain-chart] :is(.switch-group:has(> #theme), [data-setting=theme]) { display: none; }
body[data-plain-chart] :is(#bar, #dock) {
  --ink: #111b1a;
  --soft: #43534c;
  --faint: #43534c;
  --page: #fff;
  --groove: #eef2ee;
  --lifted: #dfe5df;
  --line: #9ba9a1;
  --fall: transparent;
  --lift: none;
  background: var(--page);
  color: var(--ink);
  box-shadow: none;
}

.plain-chart {
  --chart-ground: #f4f7f4;
  --chart-column: #dfe5df;
  --chart-paper: #fff;
  --chart-ink: #111b1a;
  --chart-soft: #43534c;
  --chart-edge: #9ba9a1;
  --chart-wire: #78877e;
  --chart-active: #36544a;
  --chart-button: #f8faf8;
  --chart-press: #e4ece5;
  --ink: var(--chart-ink);
  --soft: var(--chart-soft);
  --faint: var(--chart-soft);
  --line: var(--chart-edge);
  --edge: var(--chart-wire);
  --page: var(--chart-paper);
  --page2: var(--chart-ground);
  --page3: var(--chart-column);
  --raised: var(--chart-paper);
  --surface: var(--chart-ground);
  --press: var(--chart-press);
  --link: #165441;
  --chat: var(--chart-ground);
  --face-l: 44%;
  --name-l: 37%;
  --name-c: 0.1;
  --white: var(--chart-paper);
  --chart-type: clamp(16px, 1.25vw, 20px);
  --chart-name: clamp(20px, 1.45vw, 24px);
  color-scheme: light;
  position: absolute;
  inset: 0;
  z-index: 3;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto minmax(0, 1fr) auto;
  background: var(--chart-ground);
  color: var(--chart-ink);
  font: 400 var(--chart-type)/1.35 'Onest Variable', sans-serif;
}

.plain-chart [hidden] { display: none !important; }
.plain-chart :is(button, input, .button) { font: inherit; }
.plain-chart button, .plain-chart .button {
  min-height: 44px;
  padding: 4px 10px;
  border: 1px solid var(--chart-edge);
  border-radius: 3px;
  background: var(--chart-button);
  color: var(--chart-ink);
  font-weight: 550;
  cursor: pointer;
}

.plain-chart :is(button, .button):hover:where(:not([data-selection])) { border-color: var(--chart-active); background: var(--chart-press); }
.plain-chart :is(button, input, a, .plain-field, summary):focus-visible:where(:not([data-selection])) { outline: 2px solid var(--chart-active); outline-offset: 2px; }
.plain-chart :is(a:not(.button), .address) { color: var(--link); text-decoration: underline; text-underline-offset: .13em; }
.plain-chart :is(p, h2, h3, ol) { margin: 0; }

.plain-bar, .plain-time {
  position: relative;
  z-index: 1;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  background: var(--chart-paper);
}
.plain-bar { border-bottom: 1px solid var(--chart-edge); }
.plain-query { display: flex; align-items: center; flex: 1 1 220px; min-width: 135px; max-width: 400px; position: relative; }
.plain-query input {
  width: 100%;
  min-height: 44px;
  border: 1px solid var(--chart-wire);
  border-radius: 3px;
  padding: 4px 49px 4px 13px;
  background: var(--chart-paper);
  color: var(--chart-ink);
}
.plain-query input::placeholder { color: var(--chart-soft); }
.plain-query input::-webkit-search-cancel-button { appearance: none; }
.plain-query button { position: absolute; right: 0; inset-block: 0; width: 44px; padding: 0; border: 0; background: transparent; font-size: 25px; }
.plain-count { flex: 0 0 auto; font-variant-numeric: tabular-nums; color: var(--chart-soft); }
.plain-filters { display: flex; flex: 0 1 auto; gap: 5px; flex-wrap: wrap; }
.plain-filters button { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; }
.plain-filters button[aria-pressed=true] { border-color: var(--chart-ink); outline: 1px solid var(--chart-ink); outline-offset: -2px; background: var(--chart-press); color: var(--chart-ink); }
.plain-filters b { color: var(--chart-soft); font-variant-numeric: tabular-nums; font-weight: 500; }
.plain-chart [data-state] { --chart-state: #65736e; }
.plain-chart [data-state=solved] { --chart-state: #237a53; }
.plain-chart [data-state=answered] { --chart-state: #2a6c8e; }
.plain-chart [data-state=open] { --chart-state: #a52540; }
.plain-chart [data-state=undecided] { --chart-state: #976016; }
.plain-chart [data-state=refuted] { --chart-state: #795b89; }
.plain-chart [data-state=closed] { --chart-state: #616e6a; }
.plain-filters i, .plain-detail-meta i, .plain-state::before { width: .62em; height: .62em; flex: none; background: var(--chart-state); }

.plain-board, .plain-field { position: relative; min-height: 0; min-width: 0; }
.plain-field { position: absolute; inset: 0; overflow: clip; touch-action: none; cursor: grab; user-select: none; }
.plain-field:active { cursor: grabbing; }
.plain-world { position: absolute; inset: 0 auto auto 0; transform-origin: 0 0; }
.plain-column { position: absolute; background: var(--chart-column); pointer-events: none; }
.plain-column h2 { padding: 12px 20px; color: var(--chart-ink); font: 680 24px/1.2 'Onest Variable', sans-serif; }
.plain-wire { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; fill: none; stroke: var(--chart-wire); stroke-width: 1.8; }
.plain-wire .plain-hot { stroke: var(--chart-ink); }
.plain-chart .plain-tile {
  position: absolute;
  display: grid;
  grid-template-rows: 100px 44px minmax(0, 1fr) auto;
  gap: 4px;
  box-sizing: border-box;
  width: var(--card-width);
  height: var(--card-height);
  padding: 9px 13px 11px;
  border: 1px solid var(--chart-edge);
  border-top: 6px solid var(--chart-state);
  border-radius: 0;
  background: var(--chart-paper);
  color: var(--chart-ink);
  text-align: start;
  overflow: clip;
  contain: layout style;
  content-visibility: auto;
}
.plain-chart .plain-tile:is(:hover:where(:not([data-selection])), [data-chosen]) {
  outline: 3px solid var(--chart-active);
  outline-offset: 5px;
  background: var(--chart-paper);
}
.plain-tile [data-raw] { overflow-wrap: anywhere; }
.plain-tile[data-dim] > * { opacity: .35; }
.plain-chart .plain-tile[data-dim] { border-top-color: color-mix(in srgb, var(--chart-state) 35%, var(--chart-paper)); }
.plain-picture { display: grid; place-items: center; min-width: 0; }
.plain-picture img {
  display: block;
  width: auto;
  height: auto;
  max-width: min(100%, calc(var(--native-width, 292px) / var(--plain-scale, 1)));
  max-height: min(100px, calc(var(--native-height, 100px) / var(--plain-scale, 1)));
  object-fit: contain;
}
.plain-method { color: var(--chart-soft); font: 400 min(var(--chart-type), 18px)/1.19 "Onest Variable", sans-serif; overflow-wrap: anywhere; }
.plain-name { align-self: start; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; max-height: 3.24em; overflow: hidden; font-size: var(--chart-name); font-weight: 670; line-height: 1.08; overflow-wrap: anywhere; }
.plain-tile-foot { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 0 6px; color: var(--chart-soft); font-size: min(var(--chart-type), 17px); font-weight: 450; line-height: 1.1; }
.plain-state { display: inline-flex; align-items: center; gap: 5px; }
.plain-state::before { content: ''; }
.plain-card-dates { font-variant-numeric: tabular-nums; white-space: nowrap; }
.plain-zoom { position: absolute; z-index: 1; bottom: 12px; left: 12px; display: flex; gap: 5px; }
.plain-zoom button { width: 46px; padding: 0; font-size: 24px; }

.plain-detail {
  position: absolute;
  z-index: 2;
  grid-area: 2 / 1 / 3 / 2;
  inset: 0 0 0 auto;
  width: min(36rem, 42%);
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  border-left: 1px solid var(--chart-wire);
  background: var(--chart-paper);
  color: var(--chart-ink);
  scrollbar-color: var(--chart-edge) var(--chart-ground);
  overflow-wrap: anywhere;
}
.plain-detail-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 22px; border-bottom: 1px solid var(--chart-edge); background: var(--chart-paper); }
.plain-detail-body { min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 12px 22px 30px; }
.plain-detail .plain-panel-close { flex: 0 0 44px; padding: 0; font-size: 26px; }
.plain-detail h2 { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font: 740 clamp(23px, 2vw, 36px)/1.12 'Onest Variable', sans-serif; }
.plain-detail h3 { margin: 22px 0 12px; font: 690 1.14em/1.2 'Onest Variable', sans-serif; }
.plain-detail .plain-detail-meta { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 7px; margin: 0 0 12px; color: var(--chart-soft); }
.plain-detail-meta span:last-child { font-variant-numeric: tabular-nums; }
.plain-detail-body > img { display: block; max-width: min(100%, var(--native-width, 100%)); max-height: min(360px, var(--native-height, 360px)); width: auto; height: auto; margin: 12px 0; }
.plain-raw { margin-top: 12px; border: 1px solid var(--chart-edge); background: var(--chart-ground); }
.plain-raw summary { min-height: 44px; padding: 8px 12px; cursor: pointer; }
.plain-chart pre { margin: 0; max-width: 100%; padding: 10px; overflow: auto; font-size: inherit; color: inherit; white-space: pre-wrap; }
.plain-steps { list-style: none; padding: 0; counter-reset: chart-step; }
.plain-steps > li { position: relative; margin-left: 14px; padding: 0 0 20px 24px; border-left: 1px solid var(--chart-edge); counter-increment: chart-step; }
.plain-steps > li::before {
  content: counter(chart-step);
  position: absolute;
  top: 0;
  left: -15px;
  display: grid;
  place-items: center;
  width: 29px;
  height: 29px;
  border: 1px solid var(--chart-wire);
  border-radius: 50%;
  background: var(--chart-paper);
  color: var(--chart-ink);
}
.plain-step-meta { display: flex; gap: 4px 10px; flex-wrap: wrap; align-items: baseline; margin-bottom: 3px; color: var(--chart-soft); }
.plain-step-meta b { color: var(--chart-ink); }
.plain-step-meta .source-tag { font-size: inherit; }
.plain-chart .msg { margin-top: 8px; padding: 10px; gap: 0 9px; border: 1px solid var(--chart-edge); border-radius: 2px; box-shadow: none; }
.plain-chart .msg .msg-head { color: var(--chart-ink); font-size: inherit; }
.plain-chart .msg .msg-head :is(.at, .channel), .plain-chart .msg :is(.note, .body, .acts .plain) { color: var(--chart-soft); font-size: inherit; }
.plain-chart .msg .body { color: var(--chart-ink); }
.plain-chart .msg .who a { color: inherit; }
.plain-chart .face { font-size: var(--chart-type); }
.plain-chart .msg .body.short { max-height: none; overflow: visible; mask: none; }
.plain-chart .msg .body.short + button { display: none; }
.plain-chart .msg .media :is(.shot, .shot:hover:where(:not([data-selection]))) { display: block; width: fit-content; max-width: 100%; padding: 0; background: transparent; }
.plain-chart .msg .media .shot img { width: auto; max-width: 100%; height: auto; border-radius: 0; }
.plain-chart .msg .acts { flex-wrap: wrap; }
.plain-chart :is(.msg .acts, .plain-quoted .acts) :is(a.button, button) {
  min-height: 40px;
  display: inline-flex;
  align-items: center;
  font-size: 17px;
}
.plain-chart .msg .body a { overflow-wrap: anywhere; }
.plain-neighbours { margin: 3px 0 6px 16px; padding-left: 8px; border-left: 2px solid var(--chart-wire); }

.plain-time { border-top: 1px solid var(--chart-edge); justify-content: center; min-height: 76px; }
.plain-time > button:first-child { width: 44px; flex: none; padding: 0; }
.plain-date { min-width: 8em; font-variant-numeric: tabular-nums; white-space: nowrap; }
.plain-scale { position: relative; flex: 1 1 34rem; max-width: 66rem; display: grid; grid-template-rows: 24px 1.15em; padding: 0 8px; }
.plain-months { display: flex; align-items: end; width: 100%; gap: 1px; align-self: stretch; }
.plain-months i { height: var(--bar-height); flex: 1; min-width: 0; background: var(--chart-active); }
.plain-months i[data-future] { background: var(--chart-edge); }
.plain-scale input { position: absolute; inset: 0 0 auto; width: 100%; height: 44px; min-height: 44px; margin: -3px 0 0; padding: 0; border: 0; appearance: none; background: transparent; cursor: pointer; }
.plain-scale input::-webkit-slider-runnable-track { height: 2px; background: var(--chart-wire); }
.plain-scale input::-moz-range-track { height: 2px; background: var(--chart-wire); }
.plain-scale input::-webkit-slider-thumb { appearance: none; margin-top: -8px; width: 18px; height: 18px; border-radius: 50%; border: 2px solid var(--chart-paper); background: var(--chart-ink); outline: 1px solid var(--chart-ink); }
.plain-scale input::-moz-range-thumb { width: 14px; height: 14px; border-radius: 50%; border: 2px solid var(--chart-paper); background: var(--chart-ink); outline: 1px solid var(--chart-ink); }
.plain-axis { display: flex; justify-content: space-between; color: var(--chart-soft); font-size: var(--chart-type); font-variant-numeric: tabular-nums; pointer-events: none; }

@media (min-width: 1600px) {
  .plain-chart :is(.msg .acts, .plain-quoted .acts) :is(a.button, button) { font-size: 18px; }
}

@media (max-width: 1300px) {
  .plain-bar { flex-wrap: wrap; }
  .plain-filters { flex: 1 1 auto; }
}

@media (max-width: 700px) {
  body[data-plain-chart] #stage { grid-area: 3 / 1 / 5 / -1; }
  .plain-chart { --chart-type: 16px; --chart-name: 20px; }
  .plain-bar { padding: 6px 8px; gap: 5px 8px; }
  .plain-query { flex-basis: calc(100% - 9em); min-width: 120px; }
  .plain-filters { flex: 1 1 100%; flex-wrap: nowrap; overflow-x: auto; padding: 2px 2px 4px; scrollbar-width: thin; }
  .plain-filters button { flex: none; }
  .plain-chart:has(.plain-detail:not([hidden])) > :is(.plain-bar, .plain-board, .plain-time) { visibility: hidden; }
  .plain-detail { grid-area: 1 / 1 / -1 / -1; inset: 0; width: 100%; border: 0; }
  .plain-detail-head { padding-inline: 12px; }
  .plain-detail-body { padding: 12px 12px 24px; }
  .plain-chart :is(.msg .acts, .plain-quoted .acts) :is(a.button, button) { min-height: 44px; font-size: 16px; }
  .plain-detail h2 { font-size: 24px; }
  .plain-detail .msg { grid-template-columns: 34px minmax(0, 1fr); padding: 8px; }
  .plain-detail .msg .face { width: 34px; height: 34px; }
  .plain-time { flex-wrap: wrap; justify-content: space-between; gap: 0 7px; padding: 4px 8px 6px; min-height: 0; }
  .plain-scale { order: 4; flex: 1 1 100%; grid-template-rows: 18px 20px; }
  .plain-scale input { margin-top: -5px; }
  .plain-axis span:nth-child(2n) { display: none; }
  .plain-zoom { left: 8px; bottom: 8px; }
}
}`;var xa="plain-chart-brightness",x={w:292,h:300,gx:42,gy:34},E=20,ba=56,Wa=864e5,ja=[...sa,la],qt=n=>document.createElementNS("http://www.w3.org/2000/svg",n),Ot=(n,p,i)=>Math.max(p,Math.min(i,n)),fa=n=>new Date(n*Wa).toISOString().slice(0,10),L=(n,p,i="")=>r("button",{type:"button",onclick:p,title:g(n),"aria-label":g(n)},i||g(n)),Lt=n=>S(j(n.title)),ma=n=>n.basis?g(`basis.${n.basis}`):n.order?.kind?g(`kind.${n.order.kind}`):"",Ha=n=>[...new Set([n.from,n.to].filter(Boolean))].map(p=>tt(p)||p).join(" – "),Dt=!1,ht;function wa(){ht||(ht=new CSSStyleSheet,ht.replaceSync(ua),document.adoptedStyleSheets=[...document.adoptedStyleSheets,ht])}function ue(){try{return Dt||localStorage.getItem(xa)==="1"}catch{return Dt}}function fe(){wa();let n=r("h2",{id:"plain-bright-title"},g("chart.bright.title")),p=L("chart.bright.stay",()=>e.close());p.autofocus=!0;let i=L("chart.bright.open",()=>e.close("open")),e=r("dialog",{class:"plain-bright","aria-labelledby":n.id,"aria-describedby":"plain-bright-text"},n,r("p",{id:"plain-bright-text"},g("chart.bright.text")),r("div",{class:"plain-bright-actions"},p,i)),f=new Promise(c=>e.addEventListener("close",()=>{let d=e.returnValue==="open";if(e.remove(),d){Dt=!0;try{localStorage.setItem(xa,"1")}catch{}}c(d)},{once:!0}));return document.body.append(e),e.showModal(),{result:f,close:()=>e.close()}}function va(n,p=!1){if(!n.picture)return null;let i=r("img",{alt:p?S(j(n.caption)):"",loading:"lazy",decoding:"async"});return i.addEventListener("load",()=>{i.style.setProperty("--native-width",`${i.naturalWidth}px`),i.style.setProperty("--native-height",`${i.naturalHeight}px`)},{once:!0}),i.src=ra(n.picture),i}function Va(n,p){let i=r("strong",{class:"plain-name"},ct(j(n.title))),e=r("span",{class:"plain-method"},ma(n)),f=r("span",{class:"plain-state"}),c=r("time",{class:"plain-card-dates"}),d=r("button",{class:"plain-tile",type:"button","data-id":n.id,title:Lt(n),onclick:()=>p(n.id)},r("span",{class:"plain-picture"},va(n)),e,i,r("span",{class:"plain-tile-foot"},f,c));return{tile:d,dress(l){let b=dt(n,l);d.dataset.state=b,d.dataset.from=n.from||"",d.dataset.to=n.to||"",f.replaceChildren(pt(b)),c.textContent=l&&n.to>l?Et({from:n.from}):Et(n)},relabel(){d.title=Lt(n),i.replaceChildren(...ct(j(n.title))),e.replaceChildren(...ct(ma(n)))}}}function Fa(n){let p=n.address||n.link;return!p||/\/\/[^/]*discord(?:app)?\.com\//i.test(p)?null:ha(p)}function Na(n){let p=new Map(n.sections.map(i=>[i,[]]));for(let i of n.nodes){let e=i.group||"other";p.has(e)||p.set(e,[]),p.get(e).push(i)}return[...p].filter(([,i])=>i.length).map(([i,e])=>{let f=Math.min(5,Math.max(1,Math.ceil(Math.sqrt(e.length/2)))),c=Math.ceil(e.length/f);return{id:i,nodes:e,cols:f,rows:c,label:r("h2",{},g(`flow.group.${i}`)),w:f*x.w+(f-1)*x.gx+E*2,h:c*x.h+(c-1)*x.gy+ba+E}})}function Ba(n){let p=new Map,i=Math.sqrt(n.reduce((l,{w:b,h:y})=>l+(b+42)*(y+42),0)*1.5),e=E,f=E,c=0,d=0;for(let l of n)e>E&&e+l.w>i&&(e=E,f+=c+42,c=0),l.x=e,l.y=f,l.nodes.forEach((b,y)=>p.set(b.id,{x:e+E+y%l.cols*(x.w+x.gx),y:f+ba+Math.floor(y/l.cols)*(x.h+x.gy)})),d=Math.max(d,e+l.w),c=Math.max(c,l.h),e+=l.w+42;return{at:p,w:d+E,h:f+c+E}}function Ga(n,p){let i=x.w+20,e=Math.max(1,Math.floor((p-E*2+20)/i)),f=Math.max(E,Math.round((p-(Math.min(e,n.length)*i-20))/2));return{at:new Map(n.map(({id:d},l)=>[d,{x:f+l%e*i,y:E+Math.floor(l/e)*(x.h+20)}])),w:p,h:E+Math.ceil(n.length/e)*(x.h+20)}}function ga(n,p){let i=[],e=new Map,f=(c,d,l)=>{e.has(c)||e.set(c,{});let b=e.get(c),y={box:c,side:d,other:l};return(b[d]??=[]).push(y),y};for(let c of p){let d=n.get(c.from),l=n.get(c.to);if(!d||!l||d===l)continue;let b=l.x-d.x,y=l.y-d.y,z=Math.abs(b)/x.w>=Math.abs(y)/x.h?b>0?"right":"left":y>0?"bottom":"top",v={right:"left",left:"right",bottom:"top",top:"bottom"}[z];i.push({link:c,a:f(d,z,l),b:f(l,v,d)})}for(let c of e.values())for(let[d,l]of Object.entries(c)){let b=d==="right"||d==="left",y=b?"y":"x",z=b?"x":"y";l.sort((v,q)=>v.other[y]-q.other[y]||v.other[z]-q.other[z]),l.forEach((v,q)=>{let{x:T,y:H}=v.box,I=.12+.76*(q+1)/(l.length+1);v.x=Math.round(T+(b?d==="right"?x.w:0:I*x.w)),v.y=Math.round(H+(b?I*x.h:d==="bottom"?x.h:0))})}return i.map(({link:c,a:d,b:l})=>({link:c,path:`M${d.x} ${d.y}L${l.x} ${l.y}`}))}function Ra(n,p){return async function i(e,f){if(!Number.isInteger(e)||!f?.isConnected)return;let c=f.querySelector(".acts button[aria-expanded]"),d=f.nextElementSibling;if(d?.classList.contains("plain-neighbours")){d.remove(),c?.setAttribute("aria-expanded","false");return}let l=r("section",{class:"plain-neighbours","aria-busy":"true"},r("p",{role:"status"},g("card.wait")));f.after(l),c?.setAttribute("aria-expanded","true");try{let{placeOf:b,said:y,briefDay:z}=await import("./talks-0768ed1b.js"),v=await b(e);if(!v)throw new Error("conversation");let{row:q,one:T,at:H}=v,I=T.members.slice(Math.max(H-3,0),H+4).filter(A=>A!==e),u=I.length?await y(I):[];if(p.aborted||!l.isConnected)return;l.replaceChildren(...u.map((A,Y)=>{let _=I[Y],at=T.members.indexOf(_);return n({...A,i:_,who:T.names[at],when:z(T.times[at]),place:q.channel,around:i})})),u.length||l.append(r("p",{},g("search.none")))}catch{!p.aborted&&l.isConnected&&l.replaceChildren(L("error.again",()=>{l.remove(),i(e,f)}))}finally{l.removeAttribute("aria-busy")}}}function me(n,p){wa();let{finds:i,strip:e}=p,f=new AbortController,{signal:c}=f,d=Na(i),l=Ba(d),b=[...new Set([...i.ties.values()].flat())],y=ga(l.at,b),z=new Map(i.nodes.map(t=>[t.id,Va(t,p.select)])),v=r("div",{class:"plain-world"}),q=qt("svg"),T=qt("path"),H=qt("path");q.setAttribute("class","plain-wire"),q.setAttribute("aria-hidden","true"),H.setAttribute("class","plain-hot"),q.append(T,H);let I=d.map(({id:t,x:a,y:s,w:h,h:o,label:$})=>r("section",{class:"plain-column","data-group":t,style:`left:${a}px;top:${s}px;width:${h}px;height:${o}px`},$));v.append(...I,q,...[...z.values()].map(({tile:t})=>t));let u=r("div",{class:"plain-field",tabIndex:0,role:"region","aria-label":g("flow.label")},v),A=r("input",{id:"plain-find-query",type:"search",autocomplete:"off",value:i.filter.q,oninput:()=>p.search(A.value)}),Y=L("search.clear",()=>{A.value="",p.search(""),A.focus()},"×"),_=r("output",{class:"plain-count","aria-live":"polite"}),at=r("div",{class:"plain-query"},A,Y),ut=r("div",{class:"plain-filters"}),ya=r("div",{class:"plain-bar"},at,_,ut),Pt=L("plan.whole",()=>Bt(),"⊡"),Tt=L("picture.closer",()=>lt(1.24),"+"),It=L("picture.further",()=>lt(1/1.24),"−"),ka=r("div",{class:"plain-zoom"},It,Tt,Pt),O=r("aside",{class:"plain-detail",hidden:!0,"aria-label":g("card")}),G=r("div",{class:"plain-detail-body"}),et=L("solved.play",()=>F?U():za(),"▶"),it=L("time.all",()=>{U(),st(e.last)}),ft=r("output",{class:"plain-date",for:"plain-date"}),J=r("input",{type:"range",id:"plain-date",min:e.first,max:e.last,step:1,value:e.to,oninput:()=>{U(),st(Number(J.value))}}),mt=r("div",{class:"plain-months","aria-hidden":"true"}),Wt=r("div",{class:"plain-axis","aria-hidden":"true"}),Ma=r("div",{class:"plain-time"},et,ft,r("div",{class:"plain-scale"},mt,J,Wt),it),nt=r("section",{class:"plain-chart",style:`--card-width:${x.w}px;--card-height:${x.h}px`},ya,r("div",{class:"plain-board"},u,ka),Ma,O),C=l,W=new Set,gt=[],k=0,M=0,m=1,xt=!1,jt=!1,bt,wt,V="",R="",rt=0,ot=0,F=0,vt=-1,Ht="",yt=null,kt=null,Mt={w:0,h:0},Vt=0,Aa=Ra(p.message,c),D=new Map,K=!1;function st(t){e.set(t>=e.last?"":fa(t)),Ft()}function At(){let t=g(F?"solved.pause":"solved.play");et.textContent=F?"Ⅱ":"▶",et.title=S(t),et.setAttribute("aria-label",S(t))}function U(){F&&cancelAnimationFrame(F),F=0,At()}function za(){let t=e.to>=e.last?e.first:e.to,a=performance.now(),s=h=>{let o=Math.min(e.last,t+Math.floor((h-a)/4));o!==vt&&(st(o),vt=o),o>=e.last?U():F=requestAnimationFrame(s)};vt=-1,F=requestAnimationFrame(s),At()}function Ca(){let t=Math.max(1,...e.counts);mt.replaceChildren(...(e.months||[]).map((s,h)=>r("i",{"data-day":s,style:`--bar-height:${100*Math.sqrt((e.counts[h]||0)/t)}%`})));let a=[...new Set((e.months||[]).map(s=>fa(s).slice(0,4)))];Wt.replaceChildren(...a.map(s=>r("span",{},s)))}function Ft(){if(kt!==e.until){kt=e.until;for(let t of mt.children)t.toggleAttribute("data-future",Number(t.dataset.day)>e.to);J.value=e.to,ft.textContent=e.until?tt(e.until):g("time.all"),J.setAttribute("aria-valuetext",S(ft.textContent)),it.hidden=!e.until}}function P(){cancelAnimationFrame(ot),ot=requestAnimationFrame(()=>{ot=0,v.style.transform=`translate3d(${k}px,${M}px,0) scale(${m})`,Vt!==m&&v.style.setProperty("--plain-scale",Vt=m)})}let Nt=()=>Math.min(1,Math.min((u.clientWidth-20)/C.w,(u.clientHeight-20)/C.h));function N(){let t=u.clientWidth,a=u.clientHeight,s=(h,o,$)=>$<o?(o-$)/2:Ot(h,o-$,0);k=s(k,t,C.w*m),M=s(M,a,C.h*m)}function Bt(){m=Math.max(.015,Nt()),k=(u.clientWidth-C.w*m)/2,M=(u.clientHeight-C.h*m)/2,P()}function zt(t,a,s=a){let h=Ot(m*t,Math.max(.015,Nt()),2.5);k=s.x-(a.x-k)*h/m,M=s.y-(a.y-M)*h/m,m=h,N(),P()}let lt=t=>zt(t,{x:u.clientWidth/2,y:u.clientHeight/2});function Gt(){let t=d.find(({id:o})=>o==="printer")||d[0],a=u.clientWidth,s=u.clientHeight;m=1;let h=a<700?l.at.get(t.nodes[Math.floor(t.cols/2)].id).x+x.w/2:t.x+t.w/2;k=a/2-h,M=Math.max(24,s*.08)-t.y,N(),P()}function Rt(t){let a=C.at.get(t);if(!a||!W.has(t))return;let s=O.hidden||matchMedia("(max-width: 700px)").matches?u.clientWidth:u.clientWidth-O.offsetWidth,h=u.clientHeight-(O.hidden||s!==u.clientWidth?0:O.offsetHeight);m=Math.max(m,.92),(a.x*m+k<8||(a.x+x.w)*m+k>s-8)&&(k=Math.max(8,(s-x.w*m)/2)-a.x*m),(a.y*m+M<8||(a.y+x.h)*m+M>h-8)&&(M=Math.max(8,(h-x.h*m)/2)-a.y*m),N(),P()}function X(){let t=W.has(V)?V:W.has(R)?R:"",a=new Set([t]),s=t?gt.filter(({link:h})=>h.from===t||h.to===t):[];for(let{link:h}of s)a.add(h.from).add(h.to);H.setAttribute("d",s.map(({path:h})=>h).join(""));for(let[h,{tile:o}]of z)o.toggleAttribute("data-dim",!!(t&&W.has(t)&&!a.has(h))),o.toggleAttribute("data-chosen",h===R)}function Yt(){let t=i.shown,a=i.narrowed,s=`${a?u.clientWidth:""}|${t.map(({id:o})=>o).join(",")}`,h=i.day;if(yt!==h){for(let o of z.values())o.dress(h);yt=h}if(Ht!==s){Ht=s,a!==jt&&(a?(xt||Gt(),bt={x:k,y:M,z:m},k=M=0,m=1):bt&&({x:k,y:M,z:m}=bt)),jt=a,C=a?Ga(t,u.clientWidth):l,W=new Set(t.map(({id:o})=>o)),gt=(a?ga(C.at,b):y).filter(({link:o})=>W.has(o.from)&&W.has(o.to));for(let o of I)o.hidden=a||!d.find(({id:$})=>$===o.dataset.group).nodes.some(({id:$})=>W.has($));for(let[o,{tile:$}]of z){$.hidden=!W.has(o);let B=C.at.get(o);B&&($.style.cssText=`left:${B.x}px;top:${B.y}px`)}v.style.width=`${C.w}px`,v.style.height=`${C.h}px`,q.setAttribute("viewBox",`0 0 ${C.w} ${C.h}`),T.setAttribute("d",gt.map(({path:o})=>o).join("")),xt?(N(),P()):(xt=!0,a?P():Gt()),X()}}function $a(){ut.replaceChildren(...ja.map(t=>{let a=L(`state.${t}`,()=>{let{states:s}=i.filter;s.has(t)?s.delete(t):s.add(t),p.refresh()});return a.dataset.state=t,a.removeAttribute("title"),a.removeAttribute("aria-label"),a.replaceChildren(r("i",{"aria-hidden":"true"}),r("span",{},pt(t)),r("b")),a}))}function Kt(){(document.activeElement!==A||!i.filter.q)&&(A.value=i.filter.q),Y.hidden=!i.filter.q,_.replaceChildren(na(i.shown.length,"find"));for(let t of ut.children){let a=t.dataset.state,s=i.filter.states.has(a),h=i.counts[a]||0;t.setAttribute("aria-pressed",s),t.lastChild.textContent=ia(h)}Ft(),Yt()}function Sa(t,a){let s=dt(t,i.day),h=r("h2",{tabIndex:-1,title:Lt(t)},j(t.title)),o=r("p",{class:"plain-detail-meta","data-state":s},r("i",{"aria-hidden":"true"}),pt(s),r("span",{},i.day&&t.to>i.day?tt(t.from):Ha(t)));return a.append(h),{title:h,meta:o}}async function Ut(t,{step:a=-1,scroll:s,focus:h}={}){let o=i.at.get(t);if(!o)return;let $=t!==R,B=s??(t===R&&!O.hidden?G.scrollTop:0),Jt=++rt;R=t,X(),O.dataset.find=t;let $t=r("div",{class:"plain-detail-head"}),{title:Oa,meta:La}=Sa(o,$t),Qt=L("card.close",p.close,"×");Qt.classList.add("plain-panel-close");let Da=r("p",{class:"plain-description"},o.id==="ps4_cover"&&j(o.answer)||pa(o)||j(o.answer)||j(o.about)),Pa=va(o,!0),Q=r("p",{role:"status"},g("card.wait"));$t.append(Qt),G.replaceChildren(La,Da,Pa,Q),O.replaceChildren($t,G),G.scrollTop=0,O.hidden=!1,h&&Oa.focus({preventScroll:!0}),B&&(G.scrollTop=B),$&&!matchMedia("(max-width: 700px)").matches&&Rt(t);try{if(await Promise.all([i.ready(),p.messages()]),c.aborted||Jt!==rt)return;let Ta=p.album(o),ta=o.text||o.essence?.kind!=="quote"&&o.essence?.text;ta&&(!i.day||dt(o,i.day)===o.state)&&Q.before(r("details",{class:"plain-raw",open:!0},r("summary",{},g("card.string.text")),r("pre",{"data-raw":""},ta)));let St=o.steps.map((w,Z)=>({step:w,n:Z})).filter(({step:w})=>!i.day||!w.date||w.date.slice(0,10)<=i.day);St.sort((w,Z)=>(w.step.date||"").localeCompare(Z.step.date||"")||w.n-Z.n);let aa=r("ol",{class:"plain-steps"},St.map(({step:w,n:Z})=>r("li",{"data-step":Z+1,"data-message":w.i>=0?w.i:null},r("div",{class:"plain-step-meta"},r("b",{},w.role&&g(`role.${w.label||w.role}`)),w.date&&r("time",{datetime:w.date},tt(w.date)||w.date),Fa(w)),r("p",{},da(w)),ca(w),p.stepMessage(w,Ta,t,Aa))));St.length&&Q.before(r("section",{},r("h3",{},g("card.path")),aa)),Q.remove(),a>=0?aa.querySelector(`[data-step="${a+1}"]`)?.scrollIntoView({block:"start"}):B&&(G.scrollTop=B)}catch{Jt===rt&&!c.aborted&&Q.replaceChildren(L("error.again",()=>Ut(t,{step:a})))}}function Ea(t){rt++,O.hidden=!0,O.replaceChildren(),R=V="",X(),z.get(t)?.tile.focus({preventScroll:!0})}function Xt(){nt.lang=ea(),A.placeholder=S(g("search.hint")),A.setAttribute("aria-label",S(g("search.hint"))),J.setAttribute("aria-label",S(g("time.to"))),O.setAttribute("aria-label",S(g("card"))),u.setAttribute("aria-label",S(g("flow.label")));for(let[t,a]of[[Y,"search.clear"],[Pt,"plan.whole"],[Tt,"picture.closer"],[It,"picture.further"],[it,"time.all"]])t.title=S(g(a)),t.setAttribute("aria-label",t.title);it.textContent=S(g("time.all"));for(let t of d)t.label.replaceChildren(g(`flow.group.${t.id}`));for(let t of z.values())t.relabel();yt=null,kt=null,At(),$a(),Kt()}function Ct(t){let a=u.getBoundingClientRect();return{x:t.clientX-a.left,y:t.clientY-a.top}}let Zt=([t,a])=>({x:(t.x+a.x)/2,y:(t.y+a.y)/2}),_t=([t,a])=>Math.hypot(t.x-a.x,t.y-a.y);u.addEventListener("pointerdown",t=>{if(t.button!==0||D.size>=2)return;let a=Ct(t);D.size||(K=!1),D.set(t.pointerId,{...a,start:a})},{signal:c}),u.addEventListener("pointermove",t=>{let a=D.get(t.pointerId);if(!a)return;let s=Ct(t);if(!K&&D.size===1&&Math.hypot(s.x-a.start.x,s.y-a.start.y)<5)return;let h=[...D.values()];if(D.set(t.pointerId,{...s,start:a.start}),K||(K=!0,V="",X()),u.hasPointerCapture(t.pointerId)||u.setPointerCapture(t.pointerId),D.size===2){let o=[...D.values()];zt(_t(o)/Math.max(1,_t(h)),Zt(h),Zt(o))}else{let o=h[0];k+=s.x-o.x,M+=s.y-o.y,N(),P()}},{signal:c});for(let t of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(t,({pointerId:a})=>D.delete(a),{signal:c});u.addEventListener("click",t=>{K&&t.detail&&(t.preventDefault(),t.stopPropagation()),K=!1},{capture:!0,signal:c}),u.addEventListener("pointermove",t=>{if(D.size||t.pointerType==="touch")return;let a=t.target.closest(".plain-tile")?.dataset.id||"";a!==V&&(V=a,X())},{signal:c}),u.addEventListener("pointerleave",()=>{V&&(V="",X())},{signal:c}),u.addEventListener("wheel",t=>{t.preventDefault();let a=t.deltaY*(t.deltaMode?16:1);zt(Math.exp(Ot(-a*.0026,-.45,.45)),Ct(t))},{passive:!1,signal:c}),u.addEventListener("focusin",({target:t})=>{t.matches(".plain-tile:focus-visible")&&Rt(t.dataset.id)},{signal:c}),u.addEventListener("keydown",t=>{let s={ArrowLeft:[70,0],ArrowRight:[-70,0],ArrowUp:[0,70],ArrowDown:[0,-70]}[t.key];if(s)k+=s[0],M+=s[1],N(),P();else if(t.key==="+"||t.key==="=")lt(1.24);else if(t.key==="-")lt(1/1.24);else if(t.key==="0")Bt();else return;t.preventDefault(),t.stopPropagation()},{signal:c}),A.addEventListener("keydown",t=>{t.key==="Escape"&&A.value&&(Y.click(),t.preventDefault(),t.stopPropagation())},{signal:c});function qa(){U(),A.value="",i.filter.states.clear(),st(e.last),p.search("")}return n.append(nt),document.body.dataset.plainChart="",oa()||nt.animate([{opacity:0},{opacity:1}],{duration:400,easing:"ease-out"}),Ca(),Xt(),wt=new ResizeObserver(()=>{let t=u.clientWidth,a=u.clientHeight;Mt.w===t&&Mt.h===a||(Mt={w:t,h:a},Yt(),N(),P())}),wt.observe(u),{open:Ut,close:Ea,update:Kt,relabel:Xt,reset:qa,seek:()=>A.focus(),get place(){return{x:k,y:M,z:m}},get scroll(){return G.scrollTop},go(t){t&&(k=t.x,M=t.y,m=t.z,N(),P())},leave(){U(),f.abort(),wt.disconnect(),cancelAnimationFrame(ot),nt.remove(),delete document.body.dataset.plainChart}}}export{ue as allowed,me as mount,fe as warning};
