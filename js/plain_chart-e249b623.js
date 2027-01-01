import{_43_a as pa}from"./shared-6c4ffd5a.js";import"./shared-6c4ffd5a.js";import{_22_c as la}from"./app-6c4ffd5a.js";import"./app-6c4ffd5a.js";import"./app-6c4ffd5a.js";import"./app-6c4ffd5a.js";import{_11_U as $t}from"./app-6c4ffd5a.js";import{_12_E as ct,_12_S as B,_12_T as sa,_12_x as ra,_12_z as oa}from"./app-6c4ffd5a.js";import{_3_l as na,_3_u as r}from"./app-6c4ffd5a.js";import"./shared-6c4ffd5a.js";import{_13_y as ia}from"./app-6c4ffd5a.js";import{_4_C as pt,_4_D as aa,_4_F as ea,_4_J as _,_4_h as ta,_4_j as lt,_4_q as E,_4_x as g}from"./app-6c4ffd5a.js";import"./app-6c4ffd5a.js";var ca=`@layer parts{.plain-bright {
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
  grid-template-rows: 112px 1.15em minmax(0, 1fr) auto;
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
  max-height: min(112px, calc(var(--native-height, 112px) / var(--plain-scale, 1)));
  object-fit: contain;
}
.plain-method { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; color: var(--chart-soft); font-weight: 400; }
.plain-name { align-self: start; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; max-height: 3.24em; overflow: hidden; font-size: var(--chart-name); font-weight: 670; line-height: 1.08; overflow-wrap: anywhere; }
.plain-tile-foot { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 0 6px; color: var(--chart-soft); font-weight: 450; line-height: 1.1; }
.plain-state { display: inline-flex; align-items: center; gap: 5px; }
.plain-state::before { content: ''; }
.plain-card-dates { font-variant-numeric: tabular-nums; white-space: nowrap; }
.plain-zoom { position: absolute; z-index: 1; bottom: 12px; left: 12px; display: flex; gap: 5px; }
.plain-zoom button { width: 46px; padding: 0; font-size: 24px; }

.plain-detail {
  position: absolute;
  z-index: 2;
  inset: 0 0 0 auto;
  width: min(36rem, 42%);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 16px 22px 30px;
  border-left: 1px solid var(--chart-wire);
  background: var(--chart-paper);
  color: var(--chart-ink);
  scrollbar-color: var(--chart-edge) var(--chart-ground);
  overflow-wrap: anywhere;
}
.plain-detail-head { position: relative; padding-right: 50px; margin-bottom: 14px; }
.plain-detail .plain-panel-close { position: sticky; float: right; top: 0; z-index: 1; width: 44px; padding: 0; font-size: 26px; }
.plain-detail h2 { font: 740 clamp(23px, 2vw, 36px)/1.12 'Onest Variable', sans-serif; text-wrap: pretty; }
.plain-detail h3 { margin: 22px 0 12px; font: 690 1.14em/1.2 'Onest Variable', sans-serif; }
.plain-detail .plain-detail-meta { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 7px; margin: 8px 0 0; color: var(--chart-soft); }
.plain-detail-meta span:last-child { font-variant-numeric: tabular-nums; }
.plain-detail > img { display: block; max-width: min(100%, var(--native-width, 100%)); max-height: min(360px, var(--native-height, 360px)); width: auto; height: auto; margin: 12px 0; }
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
  .plain-detail { inset: auto 0 0; width: 100%; max-height: 74%; padding: 12px 12px 24px; border: 0; border-top: 1px solid var(--chart-wire); }
  .plain-detail-head { padding-right: 48px; }
  .plain-detail h2 { font-size: 24px; }
  .plain-detail .msg { grid-template-columns: 34px minmax(0, 1fr); padding: 8px; }
  .plain-detail .msg .face { width: 34px; height: 34px; }
  .plain-time { flex-wrap: wrap; justify-content: space-between; gap: 0 7px; padding: 4px 8px 6px; min-height: 0; }
  .plain-scale { order: 4; flex: 1 1 100%; grid-template-rows: 18px 20px; }
  .plain-scale input { margin-top: -5px; }
  .plain-axis span:nth-child(2n) { display: none; }
  .plain-zoom { left: 8px; bottom: 8px; }
}
}`;var ma="plain-chart-brightness",x={w:292,h:300,gx:42,gy:34},q=20,ga=56,Pa=864e5,Ta=[...ra,oa],St=n=>document.createElementNS("http://www.w3.org/2000/svg",n),Et=(n,p,i)=>Math.max(p,Math.min(i,n)),da=n=>new Date(n*Pa).toISOString().slice(0,10),L=(n,p,i="")=>r("button",{type:"button",onclick:p,title:g(n),"aria-label":g(n)},i||g(n)),ha=n=>E(B(n.title)),ua=n=>n.basis?g(`basis.${n.basis}`):n.order?.kind?g(`kind.${n.order.kind}`):"",Ia=n=>[...new Set([n.from,n.to].filter(Boolean))].map(p=>_(p)||p).join(" – "),qt=!1,dt;function xa(){dt||(dt=new CSSStyleSheet,dt.replaceSync(ca),document.adoptedStyleSheets=[...document.adoptedStyleSheets,dt])}function pe(){try{return qt||localStorage.getItem(ma)==="1"}catch{return qt}}function ce(){xa();let n=r("h2",{id:"plain-bright-title"},g("chart.bright.title")),p=L("chart.bright.stay",()=>e.close());p.autofocus=!0;let i=L("chart.bright.open",()=>e.close("open")),e=r("dialog",{class:"plain-bright","aria-labelledby":n.id,"aria-describedby":"plain-bright-text"},n,r("p",{id:"plain-bright-text"},g("chart.bright.text")),r("div",{class:"plain-bright-actions"},p,i)),f=new Promise(c=>e.addEventListener("close",()=>{let d=e.returnValue==="open";if(e.remove(),d){qt=!0;try{localStorage.setItem(ma,"1")}catch{}}c(d)},{once:!0}));return document.body.append(e),e.showModal(),{result:f,close:()=>e.close()}}function ba(n,p=!1){if(!n.picture)return null;let i=r("img",{alt:p?E(B(n.caption)):"",loading:"lazy",decoding:"async"});return i.addEventListener("load",()=>{i.style.setProperty("--native-width",`${i.naturalWidth}px`),i.style.setProperty("--native-height",`${i.naturalHeight}px`)},{once:!0}),i.src=ia(n.picture),i}function Wa(n,p){let i=r("strong",{class:"plain-name"},pt(B(n.title))),e=r("span",{class:"plain-method"},ua(n)),f=r("span",{class:"plain-state"}),c=r("time",{class:"plain-card-dates"}),d=r("button",{class:"plain-tile",type:"button","data-id":n.id,title:ha(n),onclick:()=>p(n.id)},r("span",{class:"plain-picture"},ba(n)),e,i,r("span",{class:"plain-tile-foot"},f,c));return{tile:d,dress(l){let b=ct(n,l);d.dataset.state=b,d.dataset.from=n.from||"",d.dataset.to=n.to||"",f.replaceChildren(lt(b)),c.textContent=l&&n.to>l?$t({from:n.from}):$t(n)},relabel(){d.title=ha(n),i.replaceChildren(...pt(B(n.title))),e.replaceChildren(...pt(ua(n)))}}}function ja(n){let p=n.address||n.link;return!p||/\/\/[^/]*discord(?:app)?\.com\//i.test(p)?null:pa(p)}function Ha(n){let p=new Map(n.sections.map(i=>[i,[]]));for(let i of n.nodes){let e=i.group||"other";p.has(e)||p.set(e,[]),p.get(e).push(i)}return[...p].filter(([,i])=>i.length).map(([i,e])=>{let f=Math.min(5,Math.max(1,Math.ceil(Math.sqrt(e.length/2)))),c=Math.ceil(e.length/f);return{id:i,nodes:e,cols:f,rows:c,label:r("h2",{},g(`flow.group.${i}`)),w:f*x.w+(f-1)*x.gx+q*2,h:c*x.h+(c-1)*x.gy+ga+q}})}function Va(n){let p=new Map,i=Math.sqrt(n.reduce((l,{w:b,h:y})=>l+(b+42)*(y+42),0)*1.5),e=q,f=q,c=0,d=0;for(let l of n)e>q&&e+l.w>i&&(e=q,f+=c+42,c=0),l.x=e,l.y=f,l.nodes.forEach((b,y)=>p.set(b.id,{x:e+q+y%l.cols*(x.w+x.gx),y:f+ga+Math.floor(y/l.cols)*(x.h+x.gy)})),d=Math.max(d,e+l.w),c=Math.max(c,l.h),e+=l.w+42;return{at:p,w:d+q,h:f+c+q}}function Fa(n,p){let i=x.w+20,e=Math.max(1,Math.floor((p-q*2+20)/i)),f=Math.max(q,Math.round((p-(Math.min(e,n.length)*i-20))/2));return{at:new Map(n.map(({id:d},l)=>[d,{x:f+l%e*i,y:q+Math.floor(l/e)*(x.h+20)}])),w:p,h:q+Math.ceil(n.length/e)*(x.h+20)}}function fa(n,p){let i=[],e=new Map,f=(c,d,l)=>{e.has(c)||e.set(c,{});let b=e.get(c),y={box:c,side:d,other:l};return(b[d]??=[]).push(y),y};for(let c of p){let d=n.get(c.from),l=n.get(c.to);if(!d||!l||d===l)continue;let b=l.x-d.x,y=l.y-d.y,z=Math.abs(b)/x.w>=Math.abs(y)/x.h?b>0?"right":"left":y>0?"bottom":"top",v={right:"left",left:"right",bottom:"top",top:"bottom"}[z];i.push({link:c,a:f(d,z,l),b:f(l,v,d)})}for(let c of e.values())for(let[d,l]of Object.entries(c)){let b=d==="right"||d==="left",y=b?"y":"x",z=b?"x":"y";l.sort((v,O)=>v.other[y]-O.other[y]||v.other[z]-O.other[z]),l.forEach((v,O)=>{let{x:T,y:j}=v.box,I=.12+.76*(O+1)/(l.length+1);v.x=Math.round(T+(b?d==="right"?x.w:0:I*x.w)),v.y=Math.round(j+(b?I*x.h:d==="bottom"?x.h:0))})}return i.map(({link:c,a:d,b:l})=>({link:c,path:`M${d.x} ${d.y}L${l.x} ${l.y}`}))}function Na(n,p){return async function i(e,f){if(!Number.isInteger(e)||!f?.isConnected)return;let c=f.querySelector(".acts button[aria-expanded]"),d=f.nextElementSibling;if(d?.classList.contains("plain-neighbours")){d.remove(),c?.setAttribute("aria-expanded","false");return}let l=r("section",{class:"plain-neighbours","aria-busy":"true"},r("p",{role:"status"},g("card.wait")));f.after(l),c?.setAttribute("aria-expanded","true");try{let{placeOf:b,said:y,briefDay:z}=await import("./talks-d878127e.js"),v=await b(e);if(!v)throw new Error("conversation");let{row:O,one:T,at:j}=v,I=T.members.slice(Math.max(j-3,0),j+4).filter(A=>A!==e),u=I.length?await y(I):[];if(p.aborted||!l.isConnected)return;l.replaceChildren(...u.map((A,R)=>{let Z=I[R],tt=T.members.indexOf(Z);return n({...A,i:Z,who:T.names[tt],when:z(T.times[tt]),place:O.channel,around:i})})),u.length||l.append(r("p",{},g("search.none")))}catch{!p.aborted&&l.isConnected&&l.replaceChildren(L("error.again",()=>{l.remove(),i(e,f)}))}finally{l.removeAttribute("aria-busy")}}}function de(n,p){xa();let{finds:i,strip:e}=p,f=new AbortController,{signal:c}=f,d=Ha(i),l=Va(d),b=[...new Set([...i.ties.values()].flat())],y=fa(l.at,b),z=new Map(i.nodes.map(t=>[t.id,Wa(t,p.select)])),v=r("div",{class:"plain-world"}),O=St("svg"),T=St("path"),j=St("path");O.setAttribute("class","plain-wire"),O.setAttribute("aria-hidden","true"),j.setAttribute("class","plain-hot"),O.append(T,j);let I=d.map(({id:t,x:a,y:s,w:h,h:o,label:S})=>r("section",{class:"plain-column","data-group":t,style:`left:${a}px;top:${s}px;width:${h}px;height:${o}px`},S));v.append(...I,O,...[...z.values()].map(({tile:t})=>t));let u=r("div",{class:"plain-field",tabIndex:0,role:"region","aria-label":g("flow.label")},v),A=r("input",{id:"plain-find-query",type:"search",autocomplete:"off",value:i.filter.q,oninput:()=>p.search(A.value)}),R=L("search.clear",()=>{A.value="",p.search(""),A.focus()},"×"),Z=r("output",{class:"plain-count","aria-live":"polite"}),tt=r("div",{class:"plain-query"},A,R),ht=r("div",{class:"plain-filters"}),wa=r("div",{class:"plain-bar"},tt,Z,ht),Ot=L("plan.whole",()=>Vt(),"⊡"),Lt=L("picture.closer",()=>st(1.24),"+"),Dt=L("picture.further",()=>st(1/1.24),"−"),va=r("div",{class:"plain-zoom"},Dt,Lt,Ot),C=r("aside",{class:"plain-detail",hidden:!0,"aria-label":g("card")}),at=L("solved.play",()=>V?K():Ma(),"▶"),et=L("time.all",()=>{K(),ot(e.last)}),ut=r("output",{class:"plain-date",for:"plain-date"}),J=r("input",{type:"range",id:"plain-date",min:e.first,max:e.last,step:1,value:e.to,oninput:()=>{K(),ot(Number(J.value))}}),ft=r("div",{class:"plain-months","aria-hidden":"true"}),Pt=r("div",{class:"plain-axis","aria-hidden":"true"}),ya=r("div",{class:"plain-time"},at,ut,r("div",{class:"plain-scale"},ft,J,Pt),et),it=r("section",{class:"plain-chart",style:`--card-width:${x.w}px;--card-height:${x.h}px`},wa,r("div",{class:"plain-board"},u,va,C),ya),$=l,W=new Set,mt=[],k=0,M=0,m=1,gt=!1,Tt=!1,xt,bt,H="",G="",nt=0,rt=0,V=0,wt=-1,It="",vt=null,yt=null,kt={w:0,h:0},Wt=0,ka=Na(p.message,c),D=new Map,Y=!1;function ot(t){e.set(t>=e.last?"":da(t)),jt()}function Mt(){let t=g(V?"solved.pause":"solved.play");at.textContent=V?"Ⅱ":"▶",at.title=E(t),at.setAttribute("aria-label",E(t))}function K(){V&&cancelAnimationFrame(V),V=0,Mt()}function Ma(){let t=e.to>=e.last?e.first:e.to,a=performance.now(),s=h=>{let o=Math.min(e.last,t+Math.floor((h-a)/4));o!==wt&&(ot(o),wt=o),o>=e.last?K():V=requestAnimationFrame(s)};wt=-1,V=requestAnimationFrame(s),Mt()}function Aa(){let t=Math.max(1,...e.counts);ft.replaceChildren(...(e.months||[]).map((s,h)=>r("i",{"data-day":s,style:`--bar-height:${100*Math.sqrt((e.counts[h]||0)/t)}%`})));let a=[...new Set((e.months||[]).map(s=>da(s).slice(0,4)))];Pt.replaceChildren(...a.map(s=>r("span",{},s)))}function jt(){if(yt!==e.until){yt=e.until;for(let t of ft.children)t.toggleAttribute("data-future",Number(t.dataset.day)>e.to);J.value=e.to,ut.textContent=e.until?_(e.until):g("time.all"),J.setAttribute("aria-valuetext",E(ut.textContent)),et.hidden=!e.until}}function P(){cancelAnimationFrame(rt),rt=requestAnimationFrame(()=>{rt=0,v.style.transform=`translate3d(${k}px,${M}px,0) scale(${m})`,Wt!==m&&v.style.setProperty("--plain-scale",Wt=m)})}let Ht=()=>Math.min(1,Math.min((u.clientWidth-20)/$.w,(u.clientHeight-20)/$.h));function F(){let t=u.clientWidth,a=u.clientHeight,s=(h,o,S)=>S<o?(o-S)/2:Et(h,o-S,0);k=s(k,t,$.w*m),M=s(M,a,$.h*m)}function Vt(){m=Math.max(.015,Ht()),k=(u.clientWidth-$.w*m)/2,M=(u.clientHeight-$.h*m)/2,P()}function At(t,a,s=a){let h=Et(m*t,Math.max(.015,Ht()),2.5);k=s.x-(a.x-k)*h/m,M=s.y-(a.y-M)*h/m,m=h,F(),P()}let st=t=>At(t,{x:u.clientWidth/2,y:u.clientHeight/2});function Ft(){let t=d.find(({id:o})=>o==="printer")||d[0],a=u.clientWidth,s=u.clientHeight;m=1;let h=a<700?l.at.get(t.nodes[Math.floor(t.cols/2)].id).x+x.w/2:t.x+t.w/2;k=a/2-h,M=Math.max(24,s*.08)-t.y,F(),P()}function Nt(t){let a=$.at.get(t);if(!a||!W.has(t))return;let s=C.hidden||matchMedia("(max-width: 700px)").matches?u.clientWidth:u.clientWidth-C.offsetWidth,h=u.clientHeight-(C.hidden||s!==u.clientWidth?0:C.offsetHeight);m=Math.max(m,.92),(a.x*m+k<8||(a.x+x.w)*m+k>s-8)&&(k=Math.max(8,(s-x.w*m)/2)-a.x*m),(a.y*m+M<8||(a.y+x.h)*m+M>h-8)&&(M=Math.max(8,(h-x.h*m)/2)-a.y*m),F(),P()}function U(){let t=W.has(H)?H:W.has(G)?G:"",a=new Set([t]),s=t?mt.filter(({link:h})=>h.from===t||h.to===t):[];for(let{link:h}of s)a.add(h.from).add(h.to);j.setAttribute("d",s.map(({path:h})=>h).join(""));for(let[h,{tile:o}]of z)o.toggleAttribute("data-dim",!!(t&&W.has(t)&&!a.has(h))),o.toggleAttribute("data-chosen",h===G)}function Bt(){let t=i.shown,a=i.narrowed,s=`${a?u.clientWidth:""}|${t.map(({id:o})=>o).join(",")}`,h=i.day;if(vt!==h){for(let o of z.values())o.dress(h);vt=h}if(It!==s){It=s,a!==Tt&&(a?(gt||Ft(),xt={x:k,y:M,z:m},k=M=0,m=1):xt&&({x:k,y:M,z:m}=xt)),Tt=a,$=a?Fa(t,u.clientWidth):l,W=new Set(t.map(({id:o})=>o)),mt=(a?fa($.at,b):y).filter(({link:o})=>W.has(o.from)&&W.has(o.to));for(let o of I)o.hidden=a||!d.find(({id:S})=>S===o.dataset.group).nodes.some(({id:S})=>W.has(S));for(let[o,{tile:S}]of z){S.hidden=!W.has(o);let N=$.at.get(o);N&&(S.style.cssText=`left:${N.x}px;top:${N.y}px`)}v.style.width=`${$.w}px`,v.style.height=`${$.h}px`,O.setAttribute("viewBox",`0 0 ${$.w} ${$.h}`),T.setAttribute("d",mt.map(({path:o})=>o).join("")),gt?(F(),P()):(gt=!0,a?P():Ft()),U()}}function Ca(){ht.replaceChildren(...Ta.map(t=>{let a=L(`state.${t}`,()=>{let{states:s}=i.filter;s.has(t)?s.delete(t):s.add(t),p.refresh()});return a.dataset.state=t,a.removeAttribute("title"),a.removeAttribute("aria-label"),a.replaceChildren(r("i",{"aria-hidden":"true"}),r("span",{},lt(t)),r("b")),a}))}function Gt(){(document.activeElement!==A||!i.filter.q)&&(A.value=i.filter.q),R.hidden=!i.filter.q,Z.replaceChildren(ea(i.shown.length,"find"));for(let t of ht.children){let a=t.dataset.state,s=i.filter.states.has(a),h=i.counts[a]||0;t.setAttribute("aria-pressed",s),t.lastChild.textContent=aa(h)}jt(),Bt()}function za(t,a){let s=ct(t,i.day),h=r("h2",{tabIndex:-1},B(t.title)),o=r("p",{class:"plain-detail-meta","data-state":s},r("i",{"aria-hidden":"true"}),lt(s),r("span",{},i.day&&t.to>i.day?_(t.from):Ia(t)));return a.append(h,o),h}async function Rt(t,{step:a=-1,scroll:s,focus:h}={}){let o=i.at.get(t);if(!o)return;let S=t!==G,N=s??(t===G&&!C.hidden?C.scrollTop:0),Xt=++nt;G=t,U(),C.dataset.find=t;let Zt=r("div",{class:"plain-detail-head"}),Ea=za(o,Zt),Jt=L("card.close",p.close,"×");Jt.classList.add("plain-panel-close");let qa=r("p",{class:"plain-description"},sa(o)||B(o.answer)||B(o.about)),Oa=ba(o,!0),Q=r("p",{role:"status"},g("card.wait"));C.replaceChildren(Jt,Zt,qa,Oa,Q),C.hidden=!1,h&&Ea.focus({preventScroll:!0}),N&&(C.scrollTop=N),S&&Nt(t);try{if(await Promise.all([i.ready(),p.messages()]),c.aborted||Xt!==nt)return;let La=p.album(o),Qt=o.text||o.essence?.kind!=="quote"&&o.essence?.text;Qt&&(!i.day||ct(o,i.day)===o.state)&&Q.before(r("details",{class:"plain-raw",open:!0},r("summary",{},g("card.string.text")),r("pre",{"data-raw":""},Qt)));let zt=o.steps.map((w,X)=>({step:w,n:X})).filter(({step:w})=>!i.day||!w.date||w.date.slice(0,10)<=i.day);zt.sort((w,X)=>(w.step.date||"").localeCompare(X.step.date||"")||w.n-X.n);let _t=r("ol",{class:"plain-steps"},zt.map(({step:w,n:X})=>r("li",{"data-step":X+1,"data-message":w.i>=0?w.i:null},r("div",{class:"plain-step-meta"},r("b",{},w.role&&g(`role.${w.label||w.role}`)),w.date&&r("time",{datetime:w.date},_(w.date)||w.date),ja(w)),r("p",{},la(w)),p.stepMessage(w,La,t,ka))));zt.length&&Q.before(r("section",{},r("h3",{},g("card.path")),_t)),Q.remove(),a>=0?_t.querySelector(`[data-step="${a+1}"]`)?.scrollIntoView({block:"start"}):N&&(C.scrollTop=N)}catch{Xt===nt&&!c.aborted&&Q.replaceChildren(L("error.again",()=>Rt(t,{step:a})))}}function $a(t){nt++,C.hidden=!0,C.replaceChildren(),G=H="",U(),z.get(t)?.tile.focus({preventScroll:!0})}function Yt(){it.lang=ta(),A.placeholder=E(g("search.hint")),A.setAttribute("aria-label",E(g("search.hint"))),J.setAttribute("aria-label",E(g("time.to"))),C.setAttribute("aria-label",E(g("card"))),u.setAttribute("aria-label",E(g("flow.label")));for(let[t,a]of[[R,"search.clear"],[Ot,"plan.whole"],[Lt,"picture.closer"],[Dt,"picture.further"],[et,"time.all"]])t.title=E(g(a)),t.setAttribute("aria-label",t.title);et.textContent=E(g("time.all"));for(let t of d)t.label.replaceChildren(g(`flow.group.${t.id}`));for(let t of z.values())t.relabel();vt=null,yt=null,Mt(),Ca(),Gt()}function Ct(t){let a=u.getBoundingClientRect();return{x:t.clientX-a.left,y:t.clientY-a.top}}let Kt=([t,a])=>({x:(t.x+a.x)/2,y:(t.y+a.y)/2}),Ut=([t,a])=>Math.hypot(t.x-a.x,t.y-a.y);u.addEventListener("pointerdown",t=>{if(t.button!==0||D.size>=2)return;let a=Ct(t);D.size||(Y=!1),D.set(t.pointerId,{...a,start:a})},{signal:c}),u.addEventListener("pointermove",t=>{let a=D.get(t.pointerId);if(!a)return;let s=Ct(t);if(!Y&&D.size===1&&Math.hypot(s.x-a.start.x,s.y-a.start.y)<5)return;let h=[...D.values()];if(D.set(t.pointerId,{...s,start:a.start}),Y||(Y=!0,H="",U()),u.hasPointerCapture(t.pointerId)||u.setPointerCapture(t.pointerId),D.size===2){let o=[...D.values()];At(Ut(o)/Math.max(1,Ut(h)),Kt(h),Kt(o))}else{let o=h[0];k+=s.x-o.x,M+=s.y-o.y,F(),P()}},{signal:c});for(let t of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(t,({pointerId:a})=>D.delete(a),{signal:c});u.addEventListener("click",t=>{Y&&t.detail&&(t.preventDefault(),t.stopPropagation()),Y=!1},{capture:!0,signal:c}),u.addEventListener("pointermove",t=>{if(D.size||t.pointerType==="touch")return;let a=t.target.closest(".plain-tile")?.dataset.id||"";a!==H&&(H=a,U())},{signal:c}),u.addEventListener("pointerleave",()=>{H&&(H="",U())},{signal:c}),u.addEventListener("wheel",t=>{t.preventDefault();let a=t.deltaY*(t.deltaMode?16:1);At(Math.exp(Et(-a*.0026,-.45,.45)),Ct(t))},{passive:!1,signal:c}),u.addEventListener("focusin",({target:t})=>{t.matches(".plain-tile:focus-visible")&&Nt(t.dataset.id)},{signal:c}),u.addEventListener("keydown",t=>{let s={ArrowLeft:[70,0],ArrowRight:[-70,0],ArrowUp:[0,70],ArrowDown:[0,-70]}[t.key];if(s)k+=s[0],M+=s[1],F(),P();else if(t.key==="+"||t.key==="=")st(1.24);else if(t.key==="-")st(1/1.24);else if(t.key==="0")Vt();else return;t.preventDefault(),t.stopPropagation()},{signal:c}),A.addEventListener("keydown",t=>{t.key==="Escape"&&A.value&&(R.click(),t.preventDefault(),t.stopPropagation())},{signal:c});function Sa(){K(),A.value="",i.filter.states.clear(),ot(e.last),p.search("")}return n.append(it),document.body.dataset.plainChart="",na()||it.animate([{opacity:0},{opacity:1}],{duration:400,easing:"ease-out"}),Aa(),Yt(),bt=new ResizeObserver(()=>{let t=u.clientWidth,a=u.clientHeight;kt.w===t&&kt.h===a||(kt={w:t,h:a},Bt(),F(),P())}),bt.observe(u),{open:Rt,close:$a,update:Gt,relabel:Yt,reset:Sa,seek:()=>A.focus(),get place(){return{x:k,y:M,z:m}},get scroll(){return C.scrollTop},go(t){t&&(k=t.x,M=t.y,m=t.z,F(),P())},leave(){K(),f.abort(),bt.disconnect(),cancelAnimationFrame(rt),it.remove(),delete document.body.dataset.plainChart}}}export{pe as allowed,de as mount,ce as warning};
