import{_35_a as Mt}from"./shared-f352d607.js";import{a as re,c as se}from"./chunk-4cffde63.js";import{_40_b as ae,_40_c as ie,_40_d as oe}from"./shared-f352d607.js";import{c as Ct,i as ee,j as ne}from"./chunk-df1d5d07.js";import"./chunk-dc5402e6.js";import{_17_b as zt}from"./app-f352d607.js";import"./app-f352d607.js";import"./app-f352d607.js";import"./app-f352d607.js";import"./app-f352d607.js";import{_13_a as kt,_13_d as Yt,_13_f as _t,_13_p as te}from"./app-f352d607.js";import"./app-f352d607.js";import"./app-f352d607.js";import{_3_ga as Vt}from"./app-f352d607.js";import"./app-f352d607.js";import"./app-f352d607.js";import"./app-f352d607.js";import{_8_l as Q,_8_r as a}from"./app-f352d607.js";import"./shared-f352d607.js";import"./app-f352d607.js";import{_5_h as Qt,_5_v as J}from"./app-f352d607.js";import{_10_d as wt}from"./app-f352d607.js";var St=Date.UTC(2019,11,1),M=(Date.UTC(2026,11,31)-St)/864e5,W=d=>new Date(St+d*864e5).toISOString().slice(0,10),H=d=>Math.round((Date.parse(d)-St)/864e5),le=d=>{let m=H(d);return m>=0&&m<=M&&d===W(m)};function he({arrivals:d,chapters:m}){let c=d.map(t=>({...t,n:H(t.day),id:String(t.number).padStart(3,"0")})).sort((t,o)=>t.n-o.n),u=new Map;for(let t of c)u.has(t.place)||u.set(t.place,t);let L=m.map(t=>({...t,n:H(t.from)})).sort((t,o)=>t.n-o.n),b=[...new Set([0,...c.map(({n:t})=>t),...L.map(({n:t})=>t),M])].sort((t,o)=>t-o),p=b.map((t,o)=>3e4*(.3*t/M+.7*o/(b.length-1)));function C(t,o,n){let e=o.findIndex(h=>h>t);return e<0?n.at(-1):n[e-1]+(n[e]-n[e-1])*(t-o[e-1])/(o[e]-o[e-1])}return{first:u,events:c,story:L,timeAt:t=>C(t,b,p),dayAt:t=>Math.floor(C(t,p,b))}}var ce=`@layer parts{/* The heading and the story use the same board as the other sticker pages. */
.ht-board, .ht-info, .ht-controls, .ht-track { height: 100%; }
.ht-board { container-type: size; }
.ht-text { display: flex; flex-direction: column; justify-content: center; height: 100%; padding: 0 3%; gap: 0.35em; font-family: var(--sans); line-height: 1.21; }
.ht-text :is(h2,h3,p) { margin: 0; color: inherit; }
.ht-text h2 { font: 800 2.12em/1 var(--head); }
.ht-text h3 { font: 750 1.51em/1.04 var(--head); }
.ht-text p { font: inherit; line-height: 1.27; }
.ht-tabs, .ht-source, .ht-line { display: flex; align-items: baseline; gap: 0.4em; justify-content: space-between; }
.ht-text .ht-line a, .ht-text a.plain { color: inherit; white-space: nowrap; font-weight: 650; text-underline-offset: 0.16em; text-decoration: underline; }
.ht-tab, .ht-pick { background: none; color: inherit; border: 0; min-height: 0; padding: 0; border-radius: 0; }
.rm[data-room=stickers] .ht-tabs .ht-tab[aria-pressed] { background: none; box-shadow: none; color: inherit; font: 650 1em/1.65 var(--sans); }
.ht-tab:is([aria-pressed=true],:hover) { text-decoration: underline; text-decoration-thickness: 0.12em; text-underline-offset: 0.3em; }
.ht-body { display: grid; gap: 0.55em; }
.ht-body article { display: grid; gap: 0.23em; }
.ht-body time, .ht-source, .ht-line a { font-size: max(14px, 0.86em); line-height: 1.22; }
.ht-body time { font-weight: 600; }
.ht-source span { font-weight: 550; }
.ht-text:has(.ht-cards) { gap: 0.2em; }
.ht-entry { display: block; white-space: normal; color: inherit; text-align: left; font: inherit; text-decoration: none; line-height: 1.16; }
.ht-entry:hover { color: inherit; }
.ht-entry .ht-line { font-size: max(14px, 0.86em); line-height: 1.14; }
.ht-entry .ht-line time { font-size: inherit; }
.ht-entry .ht-line span { text-decoration: underline; text-underline-offset: 2px; font-weight: 600; }
.ht-entry:hover .ht-line span { text-decoration-thickness: 2px; }
.ht-entry h3, .ht-entry p { margin: 0; color: inherit; display: inline; }
.ht-entry h3 { font: 750 1.24em/1.03 var(--head); margin-right: 0.38em; }
.ht-entry p { font: inherit; }
.ht-track.by-year .ht-rail { display: none; }
.ht-years:not([hidden]) { display: flex; height: 100%; justify-content: space-around; align-items: stretch; }
.rm[data-room=stickers] .ht-years .ht-tab { flex: 1; background: none; color: inherit; box-shadow: none; font: 700 clamp(16px, 5.2cqw, 26px)/1 var(--head); }
.ht-info.by-year { grid-template-rows: 18% 82%; padding-inline: 1.5%; }
.ht-info.by-year .ht-count { font-size: min(6.5cqw, 17cqh); padding-inline-start: 2%; }
.ht-info.by-year .ht-event { display: grid; grid-template-columns: 1fr; padding: 0 4%; font: 500 clamp(14px, 3.4cqw, 19px)/1.13 var(--sans); }
.ht-info.by-year .ht-entry { grid-column: 1 / -1; }
.ht-info.by-year .ht-event:has(.ht-note) { padding-inline: 3%; }
.ht-body .ht-entry p { line-height: 1.16; }
.ht-small .ht-text .ht-entry h3 { font-size: 1.19em; }
.ht-small .ht-text .ht-entry p { line-height: 1.12; }
@container (height < 285px) {
  .ht-text:has(.ht-cards) .ht-tabs .ht-tab { line-height: 1.52; min-height: 24px; }
  .ht-text:has(.ht-cards) .ht-body { gap: 0.32em; }
}
.ht-text:has(.ht-cards) h2 { font-size: 1.75em; }
.ht-body.ht-cards { gap: 0.5em; }
.rm[data-style=place] .ht-body time { color: #ffc7af; }
.rm .ht-text button:focus-visible, .rm .ht-pick:focus-visible { outline: 2px solid currentColor; outline-offset: 1px; }
.ht-grid .ln-hold:not(.lit) :is(.ht-face,.ln-paper) { display: none; }
.ht-grid .ht-face { position: absolute; inset: 0; display: grid; align-items: center; mix-blend-mode: multiply; }
.ht-face svg { display: block; width: 100%; height: auto; }
.ht-grid .cell:disabled { opacity: 1; cursor: default; }
.ht-grid .ln-hold:not(.lit):hover { scale: 1; }

/* A strip of black metal and the punched paper tag from the desk. Crop the
   original hardware before the room projects the ruler onto the skirting. */
.ht-metal { background: var(--hardware) 47.7% 89.3% / 547% 1610% no-repeat; color: #fff0df; }
.ht-info { display: grid; grid-template-rows: 41% 55%; align-content: space-between; padding: 0 3%; container-type: size; }
.ht-count { display: flex; align-items: center; font: 800 clamp(28px, 8.1cqw, 56px)/1 var(--head); }
.ht-event, .ht-controls { display: grid; align-items: center; grid-template-columns: 11% 1fr 11%; text-align: center; }
.ht-event { padding: 1% 2%; }
.ht-controls { grid-template-columns: 21% 1fr 21%; font: 750 clamp(17px, calc(var(--h) * 0.47), 25px)/1 var(--head); white-space: nowrap; }
.ht-controls .pl, .ht-event .pl { padding: 0 !important; place-content: center; color: inherit; }
:is(.ht-controls,.ht-event) .pl svg { display: block; width: clamp(28px, 2.1vw, 46px); height: 30px; stroke: currentColor; fill: none; stroke-width: 6; }
:is(.ht-controls,.ht-event) .pl:disabled { opacity: 0.32; cursor: default; }
.ht-pick { display: flex; height: 100%; flex-wrap: wrap; gap: 0 0.7em; align-items: center; align-content: center; justify-content: center; font: 500 clamp(14px, 3.25cqw, 21px)/1.12 var(--sans); }
.ht-pick strong { font: 750 1.65em/1.06 var(--head); }
.ht-pick:hover strong { text-decoration: underline; }
.ht-by { width: 100%; }
.ht-note { grid-column: 1 / -1; font: 500 clamp(14px, 3.1cqw, 19px)/1.23 var(--sans); padding-inline: 3%; }
.ht-glass.none { background: none; }
.ht-glass .sp-hero[hidden] { display: none; }

/* Calendar marks remain linear, including the years with no new position. */
.ht-track { position: relative; container-type: size; padding-inline: 4%; }
.ht-track[hidden] { display: none; }
.ht-rail { position: relative; width: 100%; height: 100%; font: 600 clamp(14px, 2.65cqw, 22px)/1 var(--sans); font-variant-numeric: tabular-nums; }
.ht-rail::before { content: ''; position: absolute; top: 57%; width: 100%; height: 1px; background: #ddc9b5; }
.ht-rail i { position: absolute; display: block; pointer-events: none; font-style: normal; }
.ht-rail .ht-year { top: 64%; padding-top: 1cqh; transform: translateX(-20%); font: 650 clamp(14px, 2.6cqw, 21px)/1 var(--head); }
.ht-year::before, .ht-month { width: 1px; height: 7%; background: currentColor; top: 57%; }
.ht-year::before { content: ''; position: absolute; top: -5cqh; left: 20%; height: 9cqh; }
.ht-notch { bottom: calc(44% + 47% * var(--row, 0) / var(--rows)); width: 2px; height: calc(45% / var(--rows)); background: #e99176; }
.ht-notch.past { background: #fff0d6; }
.ht-hand { position: absolute; top: 6%; left: var(--day); height: 62%; width: 3px; background: #ff8264; transform: translateX(-50%); }
.ht-tag { position: absolute; top: 3%; white-space: nowrap; width: 9.3em; left: min(100% - 9.3em, max(14%, var(--day) + 0.5em)); padding-inline-start: 1em; height: 44%; display: grid; place-items: center; color: #100c08; font: inherit; font-size: clamp(14px, 2.5cqw, 2.8cqw); font-weight: 750; background: var(--hardware) 12.4% 90% / 775% 1412% no-repeat; }
.ht-rail input[type=range] { position: absolute; inset: 0; width: 100%; height: 100%; min-height: 0; opacity: 0; cursor: ew-resize; padding: 0; margin: 0; border: 0; touch-action: none; }
.ht-track:focus-within { outline: 2px solid #ffedcc; outline-offset: -3px; }
.ht-tag.left { left: max(0px, var(--day) - 9.8em); }
.rm[data-band] .rm-plate:has(.ht-small) { mask: none; }
.rm[data-style=office] .ht-board .ht-text { padding: 0; }
.rm[data-style=office] .ht-info { color: #fff3e0; }
.rm[data-style=office] .ht-controls { color: #fff0df; }
.rm[data-style=office] .ht-track { font-family: var(--sans); }

/* The phone uses the same board, rail and paper, viewed from the front. */
.ht-small { position: relative; height: 100%; width: 100%; isolation: isolate; display: grid; grid-template-rows: minmax(0,1fr) min(44vw,27%) 57px 76px 44px; padding: 4px 6px; gap: 3px; font: 500 14px/1.15 var(--sans); color: #fff0df; background: var(--red-room) 20% 84% / 620% 360% no-repeat; }
.ht-small .ht-board { background: var(--red-room) 18.5% 33% / 508% 290% no-repeat; }
.ht-small .ht-text { padding-inline: 2.5%; gap: 0.22em; }
.ht-small .ht-text h2 { font-size: 1.75em; }
.ht-small .ht-line { line-height: 1; }
.ht-small .ht-body time, .ht-small .ht-body a { color: inherit; }
.ht-small .ht-body article { gap: 0.15em; }
.ht-small .ht-text h3 { font-size: 1.35em; }
.ht-small .ht-text p { line-height: 1.17; }
.ht-small .ht-wall { position: relative; container-type: inline-size; background: var(--red-room) 66.7% 45% / 235% 173% no-repeat; }
.ht-small .ht-grid .cell-n { font: 650 14px/1 var(--head) !important; }
.ht-small .ht-info { grid-template-rows: 100%; grid-template-columns: 23% 76%; justify-content: space-between; padding: 0; }
.ht-small .ht-count { text-align: center; font-size: 22px; justify-content: center; text-wrap: balance; }
.ht-small .ht-pick { font-size: 14px; gap: 0 0.35em; }
.ht-small .ht-pick strong { font-size: 20px; }
.ht-small .ht-note { font-size: 14px; line-height: 1.13; padding: 0; }
.ht-small .ht-rail .ht-year { font-size: 15px; }
.ht-small .ht-tag { font-size: 14px; }
.ht-footer { display: grid; grid-template-columns: 37% 23% 40%; align-items: stretch; background: var(--hardware) 47.65% 89.95% / 537% 1412% no-repeat; }
.ht-small .ht-footer .pl, .ht-small .ht-controls { font: 750 17px/1 var(--head); color: #fff0df; padding: 0; }
.ht-small .ht-footer .pl { min-height: 36px; }
.ht-small:has(.ht-cards) { grid-template-rows: minmax(0,1fr) min(36vw,20%) 38px 130px 44px; }
.ht-small .ht-info.by-year { grid-template-columns: 100%; grid-template-rows: 21% 79%; }
.ht-small .ht-info.by-year .ht-count { font-size: 21px; }
.ht-small .ht-info.by-year .ht-event { font-size: 14px; }
.ht-small .ht-info.by-year .ht-entry { line-height: 1.12; }
.ht-small .ht-info.by-year .ht-note { padding-inline: 4%; }
.ht-small .ht-grid .ht-face svg { height: 100%; }
.rm[data-room=stickers] .ht-grid .deep .ht-face { mix-blend-mode: normal; }
.rm[data-room=stickers] .ht-grid .deep .ht-face svg > rect { fill: var(--paint); }
.rm[data-room=stickers] .ht-grid .deep .ht-face svg g { fill: white; }
.rm[data-style=office] .ht-small { background: var(--hardware) 10% 80% / 820% 290% no-repeat; }
.rm[data-style=office] .ht-small .ht-board { color: #15110d; background: var(--hardware) 47.65% 63% / 525% 210% no-repeat; }
.rm[data-style=office] .ht-small .ht-wall { background: var(--hardware) 83.8% 60% / 360% 125% no-repeat; }
.rm[data-style=office] .ht-small .ht-grid { top: 14%; height: 72%; }
.rm[data-style=office] .ht-small .ht-board .ht-text { padding: 0 2.5%; }
.rm[data-style=office] .ht-small:has(.ht-cards) .ht-grid { height: 99%; top: 0; }
.ht-small:has(.ht-cards) .ht-grid .cell-n { inset: 0; }
.ht-small .ht-info.by-year { padding: 0; }
@media (min-width: 650px) {
  .ht-small { grid-template-columns: minmax(0,1fr) minmax(0,1fr); grid-template-rows: minmax(0,1fr) 82px 94px 52px !important; }
  .ht-small > :is(.ht-track,.ht-info,.ht-footer) { grid-column: 1 / -1; }
}
}`;Vt("sticker-hunt",ce);var ze={en:["Timeline","Lost","Unknown","Play","Pause","Chapter","Source","of 108 places","Date of the photo not known","Previous event","Next event","Previous chapter","Next chapter","Previous cards","Next cards","Date not known","First sticker","Read the message","Cards"],ru:["По датам","Потеряны","Без номера","Пуск","Пауза","Глава","Источник","из 108 мест","Дата фото неизвестна","Предыдущее событие","Следующее событие","Предыдущая глава","Следующая глава","Предыдущие карточки","Следующие карточки","Дата неизвестна","Первый стикер","Открыть сообщение","Карточки"],da:["Tidslinje","Mistet","Ukendt","Start","Pause","Kapitel","Kilde","af 108 pladser","Ukendt fotodato","Forrige hændelse","Næste hændelse","Forrige kapitel","Næste kapitel","Forrige kort","Næste kort","Ukendt dato","Første klistermærke","Læs beskeden","Kort"]},de=["timeline","lost","unknown"],V=3,dt=(d,m,c,...u)=>a("button",{type:"button",class:d,"data-keep":m,onclick:c},u),v=(d,m,c)=>({on:[d],node:m,quad:c}),me=d=>`${d/M*100}%`,pe=(d,m,c=0)=>{let u=a("i",{class:d,"aria-hidden":!0});return u.style.left=me(m),c&&u.style.setProperty("--rise",String(c)),u},fe=d=>`url("${new URL(wt[d],document.baseURI)}")`;function Me(d,m){let c=a("div",{class:"ht-rail"});for(let t=0;t<85;t++){let o=new Date(Date.UTC(2019,11+t,1)).toISOString().slice(0,10),n=o.endsWith("01-01"),e=pe(n?"ht-year":"ht-month",H(o));n&&e.append(o.slice(0,4)),c.append(e)}let u=[...d.values()].map(({n:t,place:o})=>{let n=pe("ht-notch",t);return n.dataset.place=o,c.append(n),{n:t,tick:n}}),L=a("output",{class:"ht-tag","aria-live":"off"}),b=a("span",{class:"ht-hand"}),p=a("input",{type:"range",min:"0",max:String(M),step:"1","data-keep":"hunt-day","aria-label":m});c.append(b,L,p);let C=a("div",{class:"ht-metal ht-track"},c);return new ResizeObserver(()=>{let t=c.clientWidth;if(!t)return;let o=[];for(let{n,tick:e}of u){let h=t*n/M,f=0;for(;o[f]!==void 0&&o[f]>h-2.5;)f++;o[f]=h,e.style.setProperty("--row",f)}c.style.setProperty("--rows",Math.max(o.length,3))}).observe(c),{track:C,input:p,paint(t,o){p.value=t,p.setAttribute("aria-valuetext",o),L.textContent=o.replace(/ г\.$/,""),L.classList.toggle("left",t>M*.55),c.style.setProperty("--day",me(t));for(let n of u)n.tick.classList.toggle("past",n.n<=t)}}}function Se(d,m,c,u,L,b){let p=d.map(({n,letter:e})=>{let h=u.get(n);return{n,letter:e,found:h?[h.id]:[],symbol:h?.symbol==="."?"•":h?.symbol||""}}),C=m(p,null,{onCell:L,face:({n,symbol:e})=>a("span",{class:"ht-face","aria-hidden":!0,innerHTML:zt(u.get(n).number,e)})});C.classList.add("ht-grid");let t=p.map(({n,symbol:e})=>{let h=C.querySelector(`[data-cell="${n}"]`),f=u.get(n),A=e&&(_t()==="symbols"?te(kt[e],e):Yt[kt[e]]);return A&&(h.style.cssText=ee(A)),{key:h,n,event:f,paint:A}});c(p,C);for(let{key:n,n:e}of t){let h=n.closest(".ln-hold");if(b){let f=e-1,A=parseFloat(h.style.left),P=parseFloat(h.style.top),E=f%18>=9;h.style.left=`${A/2+(E?50:0)}%`,h.style.top=`${P-(E?8.098:0)+1.4}%`,h.style.width=`${parseFloat(h.style.width)/2}%`,h.style.height=`${parseFloat(h.style.height)*2}%`}}let o=-1;return{grid:C,paint(n,e){let h=0;for(let{key:f,n:A,event:P,paint:E}of t){let F=P&&P.n<=n;if(F&&h++,o>=0&&(!P||F===P.n<=o))continue;let $=f.closest(".ln-hold");$.classList.toggle("lit",!!F),f.className=F?`cell known${ne(E)}`:"cell empty",f.disabled=!F,f.title=F?J("stickers.cell.open",{n:P.id}):J("stickers.cell.empty",{n:A}),f.setAttribute("aria-label",f.title),F&&e&&!Q()&&$.animate([{filter:"brightness(2.1)"},{filter:"brightness(1)"}],{duration:600,easing:"ease-out"})}return o=n,h}}}function Xe({given:d,page:m,data:c,cells:u,gridOf:L}){let{story:b,events:p,first:C,timeAt:t,dayAt:o}=he(c),n=Qt(),e=ze[n],h=new Intl.DateTimeFormat(n==="en"?"en-GB":n,{timeZone:"UTC",day:"numeric",month:"short",year:"numeric"}),f=r=>r?h.format(new Date(r)):e[15],A=r=>r.includes("discord.com/")?e[17]:r.includes("github.com/")?{en:"Open in the team’s list",ru:"Открыть в списке команды",da:"Åbn i gruppens liste"}[n]:e[6],P=({link:r})=>r&&Ct(r,A(r)+" ›"),E=r=>{let S=Ct(r.link,"");return S.className="ht-entry",S.dataset.card=r.id,S.append(a("div",{class:"ht-line"},a("time",{},f(r.day)),a("span",{},A(r.link)," ›")),a("h3",{},r.title[n]),a("p",{"data-raw":!0},r.text[n])),S},{sticker:F,hunt:$}=d,x=H(le($.day())?$.day():b[0].from),l=0,U=0,Y=-1,I=!1,pt=0,ge=()=>p.findLastIndex(r=>r.n<=x),Lt=()=>b.findLastIndex(r=>r.n<=x),z,q;function T(r=!0){cancelAnimationFrame(pt),I=!1,r&&$.set(W(x))}function _(r,S=-1,j=!0){T(!1),x=Math.max(0,Math.min(r,M)),Y=S,j&&$.set(W(x)),z()}function ue(){if(I){T(),z();return}x===M&&_(0);let r=performance.now()-t(x);I=!0,Y=-1,z();let S=0,j=N=>{if(!q.isConnected||m.hidden||m.dataset.spot!=="stickers/hunt")return T(!1);if(document.hidden||Q()){T(),z();return}let tt=o(Math.max(0,N-r));tt!==x&&(x=tt,x>=M?T():N-S>=420&&($.set(W(x)),S=N),z()),I&&(pt=requestAnimationFrame(j))};pt=requestAnimationFrame(j)}function ft(r){T(),F(r)}function At(r){T(),l=r,U=0,z()}function ye(r,S){let j=r==="office",N=!re(),tt=()=>c.cards.filter(i=>i.kind===de[l]).sort((i,g)=>(i.day||"9999").localeCompare(g.day||"9999")),et=a("nav",{class:"ht-years","aria-label":e[0],hidden:!0}),qt=-1,K=()=>Y>=0?Y:ge(),mt=Se(u,L,S,C,i=>{let g=K(),w=p[g]?.place===i?p[g]:p.findLast(O=>O.place===i&&O.n<=x);w&&ft(w.id)},N&&j),{input:G,track:R,paint:be}=Me(C,e[0]);R.append(et);let Pt=i=>_(+G.value,-1,i);G.addEventListener("pointerdown",()=>{T(),z()}),G.addEventListener("input",()=>Pt(!1)),G.addEventListener("change",()=>Pt(!0)),G.addEventListener("keydown",i=>{(i.key.startsWith("Arrow")||["Home","End"].includes(i.key))&&i.stopPropagation()});let Ft=de.map((i,g)=>dt("ht-tab","hunt-"+i,()=>At(g),e[g])),nt=a("div",{class:"ht-body"}),X=a("div",{class:"ht-text"},a("h2",{id:"page-title",tabIndex:-1},Mt()),a("nav",{class:"ht-tabs","aria-label":Mt()},Ft),nt);q=a("section",{class:"ht-board"},X);let Tt=a("strong",{class:"ht-count"}),Z=a("div",{class:"ht-event ht-metal"}),at=a("div",{class:"ht-info"},Tt,Z),gt=ie(()=>ft(""),J("stickers.all")),B=ae("hunt-play",()=>l?At(0):ue(),e[3]),it=a("div",{class:"ht-controls"}),xe=i=>{l?(U+=i*V,z()):_(b[Lt()+i].n)},$t=i=>{let g=K()+i;p[g]&&_(p[g].n,g)},jt=(i,g)=>[-1,1].map((w,O)=>oe("hunt-"+i+w,"",()=>g(w),O?"next":"prev")),[ut,yt]=jt("step",xe),Dt=a("b");it.append(ut,Dt,yt);let[ot,rt]=jt("event",$t),st=dt("ht-pick","hunt-number",()=>K()<0?$t(1):ft(p[K()].id));Z.append(ot,st,rt);let bt=a("div",{class:"rs-glass ht-glass"}),lt=dt("sp-hero","hunt-big",()=>st.click()),Et=a("span",{class:"sp-flat"});lt.append(Et),bt.append(lt);let xt=()=>{if(!q.clientHeight)return;let i=Math.min(22,Math.max(14,Math.floor(q.clientWidth/24)));do if(X.style.fontSize=i+"px",X.scrollHeight<=q.clientHeight&&X.scrollWidth<=q.clientWidth)break;while(--i>=14)};new ResizeObserver(xt).observe(q),document.fonts.ready.then(xt);let It=matchMedia("(prefers-reduced-motion: reduce)"),vt=()=>{Q()&&I&&T(),z()},Nt=new MutationObserver(vt);It.addEventListener("change",vt);let Ot=new MutationObserver(()=>{X.isConnected||(It.removeEventListener("change",vt),Nt.disconnect(),Ot.disconnect())});Nt.observe(document.documentElement,{attributes:!0,attributeFilter:["data-motion"]}),Ot.observe(m,{childList:!0,subtree:!0});let Ut="",Rt="",Bt="";z=()=>{let i=mt.paint(l?M:x,I),g=l&&tt(),w=l?U/V:Lt(),O=l?Math.ceil(g.length/V):b.length,Kt=l+"/"+w,ht=l?p.length-1:K();if(Ut!==Kt){if(Ut=Kt,Ft.forEach((s,y)=>s.setAttribute("aria-pressed",String(y===l))),nt.classList.toggle("ht-cards",!!l),qt!==l&&(qt=l,R.classList.toggle("by-year",!!l),at.classList.toggle("by-year",!!l),et.hidden=!l,l)){let s=new Map;g.forEach(({day:y},k)=>{let ct=y?.slice(0,4)||"?";s.has(ct)||s.set(ct,k-k%V)}),et.replaceChildren(...Array.from(s,([y,k])=>dt("ht-tab","hunt-year-"+y,()=>{U=k,z()},y)))}if(l){let s=g.slice(U,U+V);nt.replaceChildren(...s.slice(0,2).map(E)),Z.replaceChildren(s[2]?E(s[2]):a("span",{class:"ht-note"},c.sum.text[n]));for(let y of et.children)y.setAttribute("aria-pressed",String(s.some(({day:k})=>(k?.slice(0,4)||"?")===y.textContent)))}else{let s=b[w]||b[0],y=s.who?.filter(k=>!s.text[n].includes(k)).join(", ");nt.replaceChildren(a("article",{},a("div",{class:"ht-line"},a("time",{},f(s.from)),P(s)),a("h3",{},s.title[n]),a("p",{"data-raw":!0},s.text[n]),y&&a("div",{class:"ht-source"},y)))}ut.disabled=w<1,yt.disabled=w>=O-1;for(let[s,y]of[ut,yt].entries()){let k=e[(l?13:11)+s];y.title=k,y.setAttribute("aria-label",k)}Dt.textContent=`${e[l?18:5]} ${Math.max(1,w+1)} / ${O}`,xt()}B.disabled=!l&&Q();let Gt=l?e[0]:I?"Ⅱ "+e[4]:"▶ "+e[3];B.textContent!==Gt&&(B.firstChild.textContent=Gt),l||be(x,f(W(x)));let Xt=l?`${e[l]} · ${g.length}`:i+" "+e[7];Xt!==Bt&&(Tt.textContent=Bt=Xt);let Zt=l+"/"+ht;if(Zt!==Rt){Rt=Zt;let s=p[ht],y=s?J("sticker.one",{n:s.id}):e[16],k=s&&[s.by,s.where].filter(Boolean).join(" · ");ot.disabled=ht<=0,rt.disabled=ht>=p.length-1;for(let[D,Jt]of[ot,rt].entries())Jt.setAttribute("aria-label",Jt.title=e[9+D]);let ct=[a("strong",{},y," ›"),s&&a("span",{},f(s.day)),s&&a("span",{class:"ht-by"},k,!s.dated&&" · "+e[8])];if(l||(Z.replaceChildren(ot,st,rt),st.replaceChildren(...ct.filter(Boolean))),j&&!N){let D=l?null:s;bt.classList.toggle("none",!D),lt.hidden=!D,D&&(Et.innerHTML=zt(D.number,D.symbol==="."?"•":D.symbol),lt.setAttribute("aria-label",y))}}},z();let Ht=i=>i.style.setProperty("--hardware",fe("office-stickers-back-dark"));for(let i of[R,Z])Ht(i);if(N){let i=a("div",{class:"ht-small"},q,a("div",{class:"ht-wall"},mt.grid),R,at,a("div",{class:"ht-footer"},gt,B,it));return Ht(i),i.style.setProperty("--red-room",fe("place-stickers-back-dark")),[{on:["hunt"],kind:"screen",window:(g,w)=>[0,0,g,w],node:i}]}let Wt=v("lines",mt.grid);return j?[v("sheet",q),Wt,v("glass",bt),v("strip",R,[[914,186],[1394,186],[1394,292],[914,292]]),v("glass",at,[[291,557],[864,557],[864,749],[291,749]]),v("plate-1",gt),v("plate-2",B),v("strip",it)]:[v("slide",q),Wt,v("words",at),v("words",R,[[1128,768],[1935,725],[1935,801],[1128,852]]),v("plate-1",gt),v("plate-2",B),v("plate-3",it)]}return se(m,ye)}export{Xe as huntPage};
