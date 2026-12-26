import{_35_a as Tt}from"./shared-eb200e23.js";import{a as ge,c as ue}from"./chunk-5fbc62fa.js";import{_40_b as pe,_40_c as me,_40_d as fe}from"./shared-eb200e23.js";import{c as jt,i as ce,j as de}from"./chunk-38d91d90.js";import"./chunk-05663e6d.js";import{_17_b as vt}from"./app-eb200e23.js";import"./app-eb200e23.js";import"./app-eb200e23.js";import"./app-eb200e23.js";import{_12_i as he}from"./app-eb200e23.js";import{_13_a as xt,_13_d as se,_13_f as oe,_13_p as le}from"./app-eb200e23.js";import"./app-eb200e23.js";import"./app-eb200e23.js";import{_3_ga as re}from"./app-eb200e23.js";import"./app-eb200e23.js";import"./app-eb200e23.js";import"./app-eb200e23.js";import{_8_l as ct,_8_r as n}from"./app-eb200e23.js";import"./shared-eb200e23.js";import"./app-eb200e23.js";import{_5_h as ie,_5_v as W}from"./app-eb200e23.js";import{_10_d as Pt}from"./app-eb200e23.js";var Et=Date.UTC(2019,11,1),E=(Date.UTC(2026,11,31)-Et)/864e5,at=l=>new Date(Et+l*864e5).toISOString().slice(0,10),nt=l=>Math.round((Date.parse(l)-Et)/864e5),ye=l=>{let p=nt(l);return p>=0&&p<=E&&l===at(p)};function be({arrivals:l,chapters:p}){let i=l.map(e=>({...e,n:nt(e.day),id:String(e.number).padStart(3,"0")})).sort((e,d)=>e.n-d.n),g=new Map;for(let e of i)g.has(e.place)||g.set(e.place,e);let k=p.map(e=>({...e,n:nt(e.from)})).sort((e,d)=>e.n-d.n),b=[...new Set([0,...i.map(({n:e})=>e),...k.map(({n:e})=>e),E])].sort((e,d)=>e-d),c=b.map((e,d)=>3e4*(.3*e/E+.7*d/(b.length-1)));function f(e,d,s){let a=d.findIndex(u=>u>e);return a<0?s.at(-1):s[a-1]+(s[a]-s[a-1])*(e-d[a-1])/(d[a]-d[a-1])}return{first:g,events:i,story:k,timeAt:e=>f(e,b,c),dayAt:e=>Math.floor(f(e,c,b))}}var xe=`@layer parts{/* The heading and the story use the same board as the other sticker pages. */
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
.rm[data-room=stickers] .ht-tabs:has(> :nth-child(4)) .ht-tab[aria-pressed] { font: 700 clamp(16px, 5.8cqw, 25px)/1.45 var(--head); white-space: nowrap; }
.ht-tab:is([aria-pressed=true],:hover) { text-decoration: underline; text-decoration-thickness: 0.12em; text-underline-offset: 0.3em; }
.ht-body { display: grid; gap: 0.55em; }
.ht-body article { display: grid; gap: 0.23em; }
.ht-body time, .ht-source, .ht-line a { font-size: max(14px, 0.86em); line-height: 1.22; }
.ht-body time { font-weight: 600; }
.ht-source span { font-weight: 550; }
.ht-text:has(.ht-cards) { gap: 0.2em; }
.ht-entry { display: block; white-space: normal; color: inherit; text-align: left; font: inherit; text-decoration: none; line-height: 1.16; }
.ht-entry:hover { color: inherit; }
.ht-entry h3, .ht-entry p { margin: 0; color: inherit; }
.ht-entry h3, .ht-text .ht-entry h3 { font: 750 clamp(15px, 5.65cqw, 1.24em)/1.1 var(--head); }
.ht-entry h3 time { display: inline-block; white-space: nowrap; font: inherit; font-weight: 550; }
.ht-entry p { font: inherit; }
.ht-card-link { display: inline-block; white-space: nowrap; text-decoration: underline; text-underline-offset: 2px; font-weight: 600; font-size: max(14px, 0.88em); }
.ht-entry:hover .ht-card-link { text-decoration-thickness: 2px; }
.ht-track.by-year .ht-rail { display: none; }
.ht-years:not([hidden]) { display: flex; height: 100%; justify-content: space-around; align-items: stretch; }
.rm[data-room=stickers] .ht-years .ht-tab { flex: 1; min-height: 0; background: none; color: inherit; box-shadow: none; font: 700 clamp(16px, 5.2cqw, 26px)/1 var(--head); }
.ht-info.by-year { grid-template-rows: 18% 82%; padding-inline: 1.5%; }
.ht-info.by-year .ht-count { font-size: min(6.5cqw, 17cqh); padding-inline-start: 2%; }
.ht-info.by-year .ht-event { display: grid; grid-template-columns: 1fr; padding: 0 4%; font: 500 clamp(14px, 3.4cqw, 19px)/1.13 var(--sans); }
.ht-info.by-year .ht-entry { grid-column: 1 / -1; }
.ht-info.by-year .ht-event:has(.ht-note) { padding-inline: 3%; }
.ht-body .ht-entry p { line-height: 1.16; }
.ht-small .ht-text .ht-entry h3 { font-size: 1.2em; }
.ht-small .ht-text .ht-entry p { line-height: 1.12; }
.ht-small .ht-entry .ht-card-link { line-height: 1.16; text-underline-offset: 1px; }
.ht-small .ht-entry p { padding-bottom: 2px; }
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
.ht-paper:not([hidden]) { display: grid; place-items: center; height: 100%; color: #000; mix-blend-mode: multiply; }
.ht-mark { display: block; width: 52%; }
.ht-mark svg { display: block; width: 100%; fill: currentColor; }
.ht-mark.dash { width: 56%; }
.ht-mark.dot { width: 41%; }
.ht-mark.question { width: auto; font: 650 calc(var(--h) * 0.5)/1 var(--sans); }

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
.ht-small:has(.ht-cards) { grid-template-rows: minmax(0,1fr) min(36vw,18%) 44px 130px 44px; }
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

/* One search story at a time. The wall keeps all 108 positions in view. */
.ht-board:has(.ht-search) .ht-text { gap: 0.58em; }
.ht-board:has(.ht-search) .ht-entry { line-height: 1.28; }
.ht-board .ht-search .ht-entry h3 { font-size: 1.43em; margin-bottom: 0.3em; }
.ht-board .ht-search .ht-entry p { line-height: 1.3; }
.ht-search .ht-card-link { margin-top: 0.22em; }
.ht-grid.ht-dim .ln-hold:not(.ht-lit, :hover, :focus-within) { opacity: 0.36; }
.ht-grid.ht-dim .ln-hold.ht-lit { filter: brightness(1.65); z-index: 1; }
.ht-grid.ht-dim .ln-hold.ht-lit:hover { z-index: 4; }
.ht-totals, .ht-numbers { display: flex; align-items: center; justify-content: space-evenly; gap: 0.3em; flex-wrap: wrap; }
.ht-open, .ht-totals { color: inherit; font: 700 clamp(19px, 5.7cqw, 32px)/1.05 var(--head); }
.ht-open { min-height: 42px; padding-inline: 0.12em; background: none; border: 0; text-decoration: underline; text-underline-offset: 0.18em; text-decoration-thickness: 1px; }
.ht-open:hover, .ht-open:focus-visible { text-decoration-thickness: 3px; }
.ht-bars { display: grid; grid-template-columns: repeat(8,minmax(max-content,1fr)); gap: 1%; height: 100%; margin: 0; padding: 0.25em 0; list-style: none; font: 650 clamp(14px, 2.56cqw, 20px)/1 var(--head); }
.ht-bars li { display: grid; grid-template-rows: 1em 1fr 1em; align-items: end; justify-items: center; margin: 0; padding: 0; gap: 2px; }
.ht-bars b { grid-row: 1; font-weight: 800; font-variant-numeric: tabular-nums; }
.ht-bars span { grid-row: 3; white-space: nowrap; }
.ht-bars i { grid-row: 2; width: 40%; height: max(1px, calc(100% * var(--share))); background: currentColor; }
@container (aspect-ratio < 7/1) {
  .ht-bars { grid-template-columns: repeat(4,minmax(0,1fr)); grid-template-rows: 1fr 1fr; gap: 0.13em 3%; font-size: clamp(14px, 3.8cqw, 18px); }
  .ht-bars li { grid-template-rows: 1em 1em; grid-template-columns: 1fr 1em; gap: 0 0.18em; align-content: center; align-items: center; }
  .ht-bars span { grid-row: 1; grid-column: 1 / -1; justify-self: start; }
  .ht-bars b { grid-column: 2; grid-row: 2; }
  .ht-bars i { grid-row: 2; grid-column: 1; width: max(1px, calc(100% * var(--share))); height: 0.48em; justify-self: start; }
}
.ht-small:has(.ht-search) { grid-template-rows: minmax(0,1fr) min(42vw,26%) 44px 105px 44px; }
.ht-small:has(.ht-bars) { grid-template-rows: minmax(0,1fr) min(41vw,25%) 80px 90px 44px; }
.ht-small .ht-board:has(.ht-search) .ht-text { gap: 0.16em; }
.ht-small .ht-board .ht-search .ht-entry h3 { margin-bottom: 0.12em; font-size: 1.27em; }
.ht-small .ht-board .ht-search .ht-entry p { line-height: 1.18; }
.ht-small .ht-info.ht-searching .ht-count { font-size: 19px; }
.ht-small .ht-info.ht-searching .ht-event { padding-inline: 3%; }
}`;re("sticker-hunt",xe);var Ne={en:["Timeline","Lost","Unknown","Play","Pause","Chapter","Source","of 108 places","Date of the photo not known","Previous event","Next event","Previous chapter","Next chapter","Previous cards","Next cards","Date not known","First sticker","Read the message","Cards"],ru:["По датам","Потеряны","Без номера","Пуск","Пауза","Глава","Источник","из 108 мест","Дата фото неизвестна","Предыдущее событие","Следующее событие","Предыдущая глава","Следующая глава","Предыдущие карточки","Следующие карточки","Дата неизвестна","Первый стикер","Открыть сообщение","Карточки"],da:["Tidslinje","Mistet","Ukendt","Start","Pause","Kapitel","Kilde","af 108 pladser","Ukendt fotodato","Forrige hændelse","Næste hændelse","Forrige kapitel","Næste kapitel","Forrige kort","Næste kort","Ukendt dato","Første klistermærke","Læs beskeden","Kort"]},Ft=3,Ce=l=>l.replace(/\sг\.$/,""),_=(l,p,i,...g)=>n("button",{type:"button",class:l,"data-keep":p,onclick:i},g),L=(l,p,i)=>({on:[l],node:p,quad:i}),Se=l=>`${l/E*100}%`,ve=(l,p,i=0)=>{let g=n("i",{class:l,"aria-hidden":!0});return g.style.left=Se(p),i&&g.style.setProperty("--rise",String(i)),g},we=l=>`url("${new URL(Pt[l],document.baseURI)}")`;function De(l,p){let i=n("div",{class:"ht-rail"});for(let e=0;e<85;e++){let d=new Date(Date.UTC(2019,11+e,1)).toISOString().slice(0,10),s=d.endsWith("01-01"),a=ve(s?"ht-year":"ht-month",nt(d));s&&a.append(d.slice(0,4)),i.append(a)}let g=[...l.values()].map(({n:e,place:d})=>{let s=ve("ht-notch",e);return s.dataset.place=d,i.append(s),{n:e,tick:s}}),k=n("output",{class:"ht-tag","aria-live":"off"}),b=n("span",{class:"ht-hand"}),c=n("input",{type:"range",min:"0",max:String(E),step:"1","data-keep":"hunt-day","aria-label":p});i.append(b,k,c);let f=n("div",{class:"ht-metal ht-track"},i);return new ResizeObserver(()=>{let e=i.clientWidth;if(!e)return;let d=[];for(let{n:s,tick:a}of g){let u=e*s/E,o=0;for(;d[o]!==void 0&&d[o]>u-2.5;)o++;d[o]=u,a.style.setProperty("--row",o)}i.style.setProperty("--rows",Math.max(d.length,3))}).observe(i),{track:f,input:c,paint(e,d){c.value=e,c.setAttribute("aria-valuetext",d),k.textContent=Ce(d),k.classList.toggle("left",e>E*.55),i.style.setProperty("--day",Se(e));for(let s of g)s.tick.classList.toggle("past",s.n<=e)}}}function Ie(l,p,i,g,k,b){let c=l.map(({n:a,letter:u})=>{let o=g.get(a);return{n:a,letter:u,found:o?[o.id]:[],symbol:o?.symbol==="."?"•":o?.symbol||""}}),f=p(c,null,{onCell:k,face:({n:a,symbol:u})=>n("span",{class:"ht-face","aria-hidden":!0,innerHTML:vt(g.get(a).number,u)})});f.classList.add("ht-grid");let e=c.map(({n:a,symbol:u})=>{let o=f.querySelector(`[data-cell="${a}"]`),C=g.get(a),F=u&&(oe()==="symbols"?le(xt[u],u):se[xt[u]]);return F&&(o.style.cssText=ce(F)),{key:o,n:a,event:C,paint:F}});i(c,f);for(let{key:a,n:u}of e){let o=a.closest(".ln-hold");if(b){let C=u-1,F=parseFloat(o.style.left),M=parseFloat(o.style.top),q=C%18>=9;o.style.left=`${F/2+(q?50:0)}%`,o.style.top=`${M-(q?8.098:0)+1.4}%`,o.style.width=`${parseFloat(o.style.width)/2}%`,o.style.height=`${parseFloat(o.style.height)*2}%`}}function d(a){f.classList.toggle("ht-dim",!!a);for(let u of e){let{key:o,event:C,n:F}=u,M=a?.get(F),q=M||C;o.closest(".ln-hold").classList.toggle("ht-lit",!!M),!(!q||q===(u.shown||C))&&(o.querySelector(".ht-face").innerHTML=vt(q.id,q.symbol),o.title=W("stickers.cell.open",{n:q.id}),o.setAttribute("aria-label",o.title),u.shown=q)}}let s=-1;return{grid:f,highlight:d,paint(a,u){let o=0;for(let{key:C,n:F,event:M,paint:q}of e){let x=M&&M.n<=a;if(x&&o++,s>=0&&(!M||x===M.n<=s))continue;let $=C.closest(".ln-hold");$.classList.toggle("lit",!!x),C.className=x?`cell known${de(q)}`:"cell empty",C.disabled=!x,C.title=x?W("stickers.cell.open",{n:M.id}):W("stickers.cell.empty",{n:F}),C.setAttribute("aria-label",C.title),x&&u&&!ct()&&$.animate([{filter:"brightness(2.1)"},{filter:"brightness(1)"}],{duration:600,easing:"ease-out"})}return s=a,o}}}function ke(l,p,i,g){let k=p.find(c=>c.symbol)||p[0];function b(c){if(l.dataset.card===c.id)return;l.dataset.card=c.id;let f=c.symbol==="."?"•":c.symbol,e=f?he(f):n("span",{},"?");e.className="ht-mark "+(xt[f]||"question"),l.replaceChildren(e),l.setAttribute("aria-label",c.title[g]+" · "+(f||"?"))}b(k);for(let[c,f]of i.entries()){let e=()=>b(p[i.findIndex(d=>d.matches(":focus, :hover"))]||k);f.addEventListener("pointermove",()=>b(p[c])),f.addEventListener("focus",()=>b(p[c])),f.addEventListener("pointerleave",e),f.addEventListener("blur",e)}}function $e(l){let p=Math.max(1,...l.map(i=>i.count));return n("ol",{class:"ht-bars"},l.map(({label:i,count:g})=>{let k=n("i",{"aria-hidden":!0});return k.style.setProperty("--share",String(g/p)),n("li",{},n("span",{},i),k,n("b",{},String(g)))}))}function ln({given:l,page:p,data:i,cells:g,gridOf:k}){let{story:b,events:c,first:f,timeAt:e,dayAt:d}=be(i),s=ie(),a=Ne[s],u=new Intl.DateTimeFormat(s==="en"?"en-GB":s,{timeZone:"UTC",day:"numeric",month:"short",year:"numeric"}),o=r=>r?u.format(new Date(r)):a[15],C=r=>r.includes("discord.com/")?a[17]:r.includes("github.com/")?{en:"Open in the team’s list",ru:"Открыть в списке команды",da:"Åbn i gruppens liste"}[s]:a[6],F=({link:r})=>r&&jt(r,C(r)+" ›"),M=r=>{let v=r.link?jt(r.link,""):n("article");return v.className="ht-entry",v.dataset.card=r.id,v.append(n("h3",{},r.day&&[n("time",{dateTime:r.day},Ce(o(r.day)))," · "],r.title[s]),n("p",{"data-raw":!0},r.text[s],r.link&&[" ",n("span",{class:"ht-card-link"},C(r.link)," ›")])),v},{sticker:q,hunt:x}=l,$={timeline:a[0]};i.search?.length&&($.search=i.search_title[s]),$.lost=a[1],$.unknown=a[2];let Ot=r=>i.cards.filter(v=>v.kind===r).sort((v,P)=>(v.day||"9999").localeCompare(P.day||"9999")),Nt={lost:Ot("lost"),unknown:Ot("unknown"),search:i.search},y=Object.hasOwn($,x.part())?x.part():"timeline",J=()=>y==="search"?1:Ft,Dt=Math.ceil((Nt[y]?.length||1)/J()),G=(Math.min(x.page(),Dt)-1)*J(),S=nt(ye(x.day())?x.day():b[0].from),dt=-1,X=!1,wt=0;function kt(){y==="timeline"?x.set(at(S)):x.set("",y,G/J()+1)}y!=="timeline"&&x.page()>Dt&&kt();let ze=()=>c.findLastIndex(r=>r.n<=S),It=()=>b.findLastIndex(r=>r.n<=S),D,I;function U(r=!0){cancelAnimationFrame(wt),X=!1,r&&kt()}function pt(r,v=-1,P=!0){U(!1),S=Math.max(0,Math.min(r,E)),dt=v,P&&x.set(at(S)),D()}function Le(){if(X){U(),D();return}S===E&&pt(0);let r=performance.now()-e(S);X=!0,dt=-1,D();let v=0,P=B=>{if(!I.isConnected||p.hidden||p.dataset.spot!=="stickers/hunt")return U(!1);if(document.hidden||ct()){U(),D();return}let R=d(Math.max(0,B-r));R!==S&&(S=R,S>=E?U():B-v>=420&&(x.set(at(S)),v=B),D()),X&&(wt=requestAnimationFrame(P))};wt=requestAnimationFrame(P)}function Q(r){U(),q(r)}function it(r,v=0){U(!1),y=r,G=v,kt(),D()}function Me(r,v){let P=r==="office",B=!ge(),R=null,Z=n("nav",{class:"ht-years","aria-label":a[0],hidden:!0}),Ct="",rt=()=>dt>=0?dt:ze(),st=Ie(g,k,v,f,t=>{if(y==="search")return Q((R?.get(t)||f.get(t)).id);let m=rt(),j=c[m]?.place===t?c[m]:c.findLast(T=>T.place===t&&T.n<=S);j&&Q(j.id)},B&&P),{input:ot,track:H,paint:qe}=De(f,a[0]);H.append(Z);let $t=t=>pt(+ot.value,-1,t);ot.addEventListener("pointerdown",()=>{U(),D()}),ot.addEventListener("input",()=>$t(!1)),ot.addEventListener("change",()=>$t(!0)),ot.addEventListener("keydown",t=>{(t.key.startsWith("Arrow")||["Home","End"].includes(t.key))&&t.stopPropagation()});let Ut=Object.entries($).map(([t,m])=>_("ht-tab","hunt-"+t,()=>it(t),m)),V=n("div",{class:"ht-body"}),lt=n("div",{class:"ht-text"},n("h2",{id:"page-title",tabIndex:-1},Tt()),n("nav",{class:"ht-tabs","aria-label":Tt()},Ut),V);I=n("section",{class:"ht-board"},lt);let Bt=n("strong",{class:"ht-count"}),Y=n("div",{class:"ht-event ht-metal"}),ht=n("div",{class:"ht-info"},Bt,Y),St=me(()=>Q(""),W("stickers.all")),tt=pe("hunt-play",()=>y==="timeline"?Le():it("timeline"),a[3]),mt=n("div",{class:"ht-controls"}),Ae=t=>{y==="timeline"?pt(b[It()+t].n):it(y,G+t*J())},Rt=t=>{let m=rt()+t;c[m]&&pt(c[m].n,m)},Ht=(t,m)=>[-1,1].map((j,T)=>fe("hunt-"+t+j,"",()=>m(j),T?"next":"prev")),[zt,Lt]=Ht("step",Ae),Kt=n("b");mt.append(zt,Kt,Lt);let[ft,gt]=Ht("event",Rt),ut=_("ht-pick","hunt-number",()=>rt()<0?Rt(1):Q(c[rt()].id));Y.append(ft,ut,gt);let Mt=n("div",{class:"rs-glass ht-glass"}),yt=_("sp-hero","hunt-big",()=>y==="search"?Q(R.values().next().value.id):ut.click()),Wt=n("span",{class:"sp-flat"});yt.append(Wt);let bt=n("div",{class:"ht-paper",role:"img",hidden:!0});Mt.append(yt,bt);let qt=()=>{if(!I.clientHeight)return;let t=Math.min(22,Math.max(14,Math.floor(I.clientWidth/24)));do if(lt.style.fontSize=t+"px",lt.scrollHeight<=I.clientHeight&&lt.scrollWidth<=I.clientWidth)break;while(--t>=14)};new ResizeObserver(qt).observe(I),document.fonts.ready.then(qt);let Gt=matchMedia("(prefers-reduced-motion: reduce)"),At=()=>{ct()&&X&&U(),D()},Xt=new MutationObserver(At);Gt.addEventListener("change",At);let Zt=new MutationObserver(()=>{lt.isConnected||(Gt.removeEventListener("change",At),Xt.disconnect(),Zt.disconnect())});Xt.observe(document.documentElement,{attributes:!0,attributeFilter:["data-motion"]}),Zt.observe(p,{childList:!0,subtree:!0});let Pe=t=>n("div",{class:"ht-numbers"},t.map(m=>_("ht-open","hunt-show-"+m.id,()=>Q(m.id),W("sticker.one",{n:m.id})," ›")));function je(t){let m=t.stickers.map(A=>c.find(O=>O.number===A)).filter(Boolean);R=new Map(m.map(A=>[A.place,A])),st.highlight(R);let j=M(t);V.replaceChildren(j);let T={en:"Numbers with photos",ru:"Номера с фото",da:"Numre med foto"}[s],K=m.length?Pe(m):n("div",{class:"ht-totals"},n("span",{},T," · ",String(i.sum.photos)),n("span",{},i.sum.places+" "+a[7]));if(t.id==="help"&&(K=_("ht-open","hunt-send",()=>l.add("","",{kind:"sticker"}),W("stickers.panel.have")," ›")),t.bars?.length){let A={en:["Platforms","Sticker numbers"],ru:["Площадки","Номера стикеров"],da:["Platforme","Klistermærkenumre"]}[s];K=n("div",{class:"ht-totals"},n("span",{},A[0]," · ",String(t.bars.length)),n("span",{},A[1]," · ",String(t.bars.reduce((O,N)=>O+N.count,0))))}Y.replaceChildren(K),H.querySelector(".ht-bars")?.remove(),Z.hidden=!!t.bars?.length,Z.hidden?H.append($e(t.bars)):Z.replaceChildren(...i.search.map((A,O)=>{let N=_("ht-tab","hunt-card-"+A.id,()=>it("search",O),String(O+1));return N.setAttribute("aria-label",N.title=A.title[s]),N.setAttribute("aria-pressed",String(O===G)),N})),P&&!B&&!m.length&&ke(bt,[t],[j],s)}let _t="",Jt="",Qt="";D=()=>{let t=y==="timeline",m=y==="search",j=st.paint(t?S:E,X),T=Nt[y],K=t?It():G/J(),A=t?b.length:Math.ceil(T.length/J()),O=y+"/"+K,N=t?rt():-1;if(_t!==O){if(_t=O,Ut.forEach(h=>h.setAttribute("aria-pressed",String(h.dataset.keep==="hunt-"+y))),V.classList.toggle("ht-cards",!t),V.classList.toggle("ht-search",m),Ct!==y&&(Ct==="search"&&(R=null,st.highlight(null),H.querySelector(".ht-bars")?.remove()),Ct=y,H.classList.toggle("by-year",!t),ht.classList.toggle("by-year",!t),ht.classList.toggle("ht-searching",m),Z.hidden=t,!t&&!m)){let h=new Map;T.forEach(({day:w},z)=>{let et=w?.slice(0,4)||"?";h.has(et)||h.set(et,z-z%Ft)}),Z.replaceChildren(...Array.from(h,([w,z])=>_("ht-tab","hunt-year-"+w,()=>it(y,z),w)))}if(m)je(T[G]);else if(t){let h=b[K]||b[0],w=h.who?.filter(z=>!h.text[s].includes(z)).join(", ");V.replaceChildren(n("article",{},n("div",{class:"ht-line"},n("time",{},o(h.from)),F(h)),n("h3",{},h.title[s]),n("p",{"data-raw":!0},h.text[s]),w&&n("div",{class:"ht-source"},w)))}else{let h=T.slice(G,G+Ft),w=h.map(M);V.replaceChildren(...w.slice(0,2)),Y.replaceChildren(w[2]||n("span",{class:"ht-note"},i.sum.text[s])),P&&!B&&w.length&&ke(bt,h,w,s);for(let z of Z.children)z.setAttribute("aria-pressed",String(h.some(({day:et})=>(et?.slice(0,4)||"?")===z.textContent)))}zt.disabled=K<1,Lt.disabled=K>=A-1;for(let[h,w]of[zt,Lt].entries()){let z=a[(t?11:13)+h];w.title=z,w.setAttribute("aria-label",z)}Kt.textContent=`${a[t?5:18]} ${Math.max(1,K+1)} / ${A}`,qt()}tt.disabled=t&&ct();let te=t?X?"Ⅱ "+a[4]:"▶ "+a[3]:a[0];tt.textContent!==te&&(tt.firstChild.textContent=te),t&&qe(S,o(at(S)));let ee=t?j+" "+a[7]:$[y]+" · "+T.length;ee!==Qt&&(Bt.textContent=Qt=ee);let ne=t?y+"/"+N:O;if(ne!==Jt){Jt=ne;let h=t?c[N]:R?.values().next().value;if(t){let w=h?W("sticker.one",{n:h.id}):a[16],z=h&&[h.by,h.where].filter(Boolean).join(" · ");ft.disabled=N<=0,gt.disabled=N>=c.length-1;for(let[et,ae]of[ft,gt].entries())ae.setAttribute("aria-label",ae.title=a[9+et]);Y.replaceChildren(ft,ut,gt),ut.replaceChildren(...[n("strong",{},w," ›"),h&&n("span",{},o(h.day)),h&&n("span",{class:"ht-by"},z,!h.dated&&" · "+a[8])].filter(Boolean))}P&&!B&&(Mt.classList.toggle("none",t&&!h),bt.hidden=t||!!h,yt.hidden=!h,h&&(Wt.innerHTML=vt(h.id),yt.setAttribute("aria-label",W("sticker.one",{n:h.id}))))}},D();let Vt=t=>t.style.setProperty("--hardware",we("office-stickers-back-dark"));for(let t of[H,Y])Vt(t);if(B){let t=n("div",{class:"ht-small"},I,n("div",{class:"ht-wall"},st.grid),H,ht,n("div",{class:"ht-footer"},St,tt,mt));return Vt(t),t.style.setProperty("--red-room",we("place-stickers-back-dark")),[{on:["hunt"],kind:"screen",window:(m,j)=>[0,0,m,j],node:t}]}let Yt=L("lines",st.grid);return P?[L("sheet",I),Yt,L("glass",Mt),L("strip",H,[[914,186],[1394,186],[1394,292],[914,292]]),L("glass",ht,[[291,557],[864,557],[864,749],[291,749]]),L("plate-1",St),L("plate-2",tt),L("strip",mt)]:[L("slide",I),Yt,L("words",ht),L("words",H,[[1128,768],[1935,725],[1935,801],[1128,852]]),L("plate-1",St),L("plate-2",tt),L("plate-3",mt)]}return ue(p,Me)}export{ln as huntPage};
