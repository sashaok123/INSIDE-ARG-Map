import{a as Ut,c as Rt}from"./chunk-e3aa6beb.js";import{_39_a as Mt}from"./shared-defaf50c.js";import{_40_b as Pt,_40_c as jt,_40_d as ue}from"./shared-defaf50c.js";import{c as Bt,i as fe,j as ge}from"./chunk-2b30a357.js";import"./chunk-eb774704.js";import{_17_b as ut}from"./app-defaf50c.js";import"./app-defaf50c.js";import"./app-defaf50c.js";import"./app-defaf50c.js";import{_12_i as me}from"./app-defaf50c.js";import{_13_a as St,_13_d as ce,_13_f as de,_13_p as pe}from"./app-defaf50c.js";import"./app-defaf50c.js";import"./app-defaf50c.js";import{_3_ga as he}from"./app-defaf50c.js";import"./app-defaf50c.js";import"./app-defaf50c.js";import"./app-defaf50c.js";import{_8_l as gt,_8_r as t}from"./app-defaf50c.js";import"./shared-defaf50c.js";import"./app-defaf50c.js";import{_5_h as Lt,_5_v as B}from"./app-defaf50c.js";import{_10_e as $t}from"./app-defaf50c.js";var Ht=Date.UTC(2019,11,1),O=(Date.UTC(2026,11,31)-Ht)/864e5,ht=o=>new Date(Ht+o*864e5).toISOString().slice(0,10),lt=o=>Math.round((Date.parse(o)-Ht)/864e5),be=o=>{let d=lt(o);return d>=0&&d<=O&&o===ht(d)};function xe({arrivals:o,chapters:d}){let i=o.map(e=>({...e,n:lt(e.day),id:String(e.number).padStart(3,"0")})).sort((e,h)=>e.n-h.n),g=new Map;for(let e of i)g.has(e.place)||g.set(e.place,e);let v=d.map(e=>({...e,n:lt(e.from)})).sort((e,h)=>e.n-h.n),m=[...new Set([0,...i.map(({n:e})=>e),...v.map(({n:e})=>e),O])].sort((e,h)=>e-h),l=m.map((e,h)=>3e4*(.3*e/O+.7*h/(m.length-1)));function f(e,h,r){let n=h.findIndex(u=>u>e);return n<0?r.at(-1):r[n-1]+(r[n]-r[n-1])*(e-h[n-1])/(h[n]-h[n-1])}return{first:g,events:i,story:v,timeAt:e=>f(e,m,l),dayAt:e=>Math.floor(f(e,l,m))}}var ye=`@layer parts{/* The heading and the story use the same board as the other sticker pages. */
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
  .ht-text:has(.ht-cards) .ht-body { gap: 0.28em; }
  .ht-text:has(.ht-status) { gap: 0.05em; }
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

/* Large values on the slide. The rail counts numbers, not positions. */
.ht-overview .ht-text { gap: 3cqh; }
.ht-overview .ht-text h2 { font-size: min(10.5cqw, 16cqh); }
.ht-facts { display: grid; grid-template-columns: 48fr 52fr; gap: 2.8cqh 3%; }
.ht-fact { display: flex; gap: 1.8cqw; align-items: center; color: inherit; font: 650 clamp(17px,min(5.7cqw,9.8cqh),38px)/1.02 var(--head); text-decoration: none; }
.ht-fact b { font: 800 min(12cqw,19.5cqh)/1 var(--head); letter-spacing: -0.025em; }
.ht-fact b { white-space: nowrap; margin-right: 0.09em; line-height: 1.17; }
.ht-fact span { line-height: 1.1; text-wrap: balance; }
.ht-facts .ht-fact b { flex: none; }
.ht-facts .ht-fact:nth-child(3) b { padding-right: 0.27em; }
.ht-since .ht-fact span { text-transform: lowercase; }
.ht-facts .ht-fact:nth-child(3) b { font-size: min(8.7cqw,15cqh); }
.ht-fact:hover, .ht-fact:focus-visible { color: inherit; }
.ht-fact:is(:hover,:focus-visible) span { text-decoration: underline; text-underline-offset: 0.14em; }
.ht-info.ht-since { padding-inline: 1.5%; grid-template-rows: 26% 74%; }
.ht-since .ht-fact { padding-left: 2%; font-size: min(7.3cqw,22cqh); }
.ht-since .ht-fact b { font-size: 1em; }
.ht-intro { display: grid; align-content: center; padding: 0 4%; }
.ht-intro .ht-detail { font: 500 clamp(14px,min(3.94cqw,12.6cqh),24px)/1.21 var(--sans); margin: 0; color: inherit; }
.ht-chart { display: grid; grid-template-columns: 25% 1fr; gap: 2%; }
.ht-chart strong { align-self: center; font: 700 clamp(14px,min(3.6cqw,29cqh),24px)/1 var(--head); }
.ht-chart .ht-bars { grid-template-columns: repeat(8,minmax(0,1fr)); grid-template-rows: 1fr; }
.ht-chart .ht-bars li { grid-template-columns: 1fr; grid-template-rows: 1em 1fr 1em; gap: 1px; }
.ht-chart .ht-bars span { grid-area: 3 / 1; justify-self: center; }
.ht-chart .ht-bars b { grid-area: 1 / 1; }
.ht-chart .ht-bars i { grid-area: 2 / 1; width: 48%; height: max(1.5px,calc(100% * var(--share))); justify-self: center; align-self: end; }
.rm[data-style=office] .ht-chart, .ht-small .ht-chart { grid-template-columns: 1fr; grid-template-rows: 26% 74%; text-align: center; gap: 0; }
.rm[data-style=office] .ht-chart strong, .ht-small .ht-chart strong { font-size: clamp(15px,5.6cqw,24px); }
.rm[data-room=stickers] .pl.ht-timeline { color: #fff3d8; font: 800 clamp(20px,calc(var(--h) * 0.63),42px)/1 var(--head); text-align: center; justify-content: center; }
.ht-small:has(.ht-overview) { grid-template-rows: minmax(0,1fr) min(40vw,25%) 84px 108px 44px; }
.ht-small .ht-overview .ht-text h2 { font-size: min(10cqw,17cqh); }
.ht-small .ht-footer:has(.ht-timeline) { grid-template-columns: 32% 31% 37%; }
.ht-small .ht-info.ht-since { grid-template-columns: 100%; grid-template-rows: 24% 76%; padding-inline: 0; }
.ht-small .ht-since .ht-fact { justify-content: center; font-size: 21px; }
.rm[data-room=stickers] .ht-small .pl.ht-timeline { font-size: 23px; }
.rm[data-room=stickers] .pl.ht-timeline span { font: 800 clamp(23px,2vw,36px)/1 var(--head); }
.ht-entry:has(.ht-status) p { padding-bottom: 2px; }
.ht-status { white-space: nowrap; }
.ht-small .ht-intro .ht-detail { font-size: 14px; line-height: 1.14; }
.ht-status { font: 750 max(15px,1.06em)/1 var(--head); }
.ht-entry:has(.ht-status) .ht-card-link { font: 600 max(15px,1.05em)/1 var(--head); }
}`;he("sticker-hunt",ye);var Re={en:["Timeline","Lost","Unknown","Play","Pause","Chapter","Source","of 108 places","Date of the photo not known","Previous event","Next event","Previous chapter","Next chapter","Previous cards","Next cards","Date not known","First sticker","Read the message","Cards"],ru:["По датам","Потеряны","Без номера","Пуск","Пауза","Глава","Источник","из 108 мест","Дата фото неизвестна","Предыдущее событие","Следующее событие","Предыдущая глава","Следующая глава","Предыдущие карточки","Следующие карточки","Дата неизвестна","Первый стикер","Открыть сообщение","Карточки"],da:["Tidslinje","Mistet","Ukendt","Start","Pause","Kapitel","Kilde","af 108 pladser","Ukendt fotodato","Forrige hændelse","Næste hændelse","Forrige kapitel","Næste kapitel","Forrige kort","Næste kort","Ukendt dato","Første klistermærke","Læs beskeden","Kort"]},Kt=3,qe=o=>o.replace(/\sг\.$/,""),Q=(o,d,i,...g)=>t("button",{type:"button",class:o,"data-keep":d,onclick:i},g),j=(o,d,i)=>({on:[o],node:d,quad:i}),ze=o=>`${o/O*100}%`,ve=(o,d,i=0)=>{let g=t("i",{class:o,"aria-hidden":!0});return g.style.left=ze(d),i&&g.style.setProperty("--rise",String(i)),g},we=o=>`url("${new URL($t[o],document.baseURI)}")`;function He(o,d){let i=t("div",{class:"ht-rail"});for(let e=0;e<85;e++){let h=new Date(Date.UTC(2019,11+e,1)).toISOString().slice(0,10),r=h.endsWith("01-01"),n=ve(r?"ht-year":"ht-month",lt(h));r&&n.append(h.slice(0,4)),i.append(n)}let g=[...o.values()].map(({n:e,place:h})=>{let r=ve("ht-notch",e);return r.dataset.place=h,i.append(r),{n:e,tick:r}}),v=t("output",{class:"ht-tag","aria-live":"off"}),m=t("span",{class:"ht-hand"}),l=t("input",{type:"range",min:"0",max:String(O),step:"1","data-keep":"hunt-day","aria-label":d});i.append(m,v,l);let f=t("div",{class:"ht-metal ht-track"},i);return new ResizeObserver(()=>{let e=i.clientWidth;if(!e)return;let h=[];for(let{n:r,tick:n}of g){let u=e*r/O,s=0;for(;h[s]!==void 0&&h[s]>u-2.5;)s++;h[s]=u,n.style.setProperty("--row",s)}i.style.setProperty("--rows",Math.max(h.length,3))}).observe(i),{track:f,input:l,paint(e,h){l.value=e,l.setAttribute("aria-valuetext",h),v.textContent=qe(h),v.classList.toggle("left",e>O*.55),i.style.setProperty("--day",ze(e));for(let r of g)r.tick.classList.toggle("past",r.n<=e)}}}function Ce(o,d,i,g,v,m){let l=o.map(({n,letter:u})=>{let s=g.get(n);return{n,letter:u,found:s?[s.id]:[],symbol:s?.symbol==="."?"•":s?.symbol||""}}),f=d(l,null,{onCell:v,face:({n,symbol:u})=>t("span",{class:"ht-face","aria-hidden":!0,innerHTML:ut(g.get(n).number,u)})});f.classList.add("ht-grid");let e=l.map(({n,symbol:u})=>{let s=f.querySelector(`[data-cell="${n}"]`),w=g.get(n),S=u&&(de()==="symbols"?pe(St[u],u):ce[St[u]]);return S&&(s.style.cssText=fe(S)),{key:s,n,event:w,paint:S}});i(l,f);for(let{key:n,n:u}of e){let s=n.closest(".ln-hold");if(m){let w=u-1,S=parseFloat(s.style.left),k=parseFloat(s.style.top),q=w%18>=9;s.style.left=`${S/2+(q?50:0)}%`,s.style.top=`${k-(q?8.098:0)+1.4}%`,s.style.width=`${parseFloat(s.style.width)/2}%`,s.style.height=`${parseFloat(s.style.height)*2}%`}}function h(n){f.classList.toggle("ht-dim",!!n);for(let u of e){let{key:s,event:w,n:S}=u,k=n?.get(S),q=k||w;s.closest(".ln-hold").classList.toggle("ht-lit",!!k),!(!q||q===(u.shown||w))&&(s.querySelector(".ht-face").innerHTML=ut(q.id,q.symbol),s.title=B("stickers.cell.open",{n:q.id}),s.setAttribute("aria-label",s.title),u.shown=q)}}let r=-1;return{grid:f,highlight:h,paint(n,u){let s=0;for(let{key:w,n:S,event:k,paint:q}of e){let b=k&&k.n<=n;if(b&&s++,r>=0&&(!k||b===k.n<=r))continue;let A=w.closest(".ln-hold");A.classList.toggle("lit",!!b),w.className=b?`cell known${ge(q)}`:"cell empty",w.disabled=!b,w.title=b?B("stickers.cell.open",{n:k.id}):B("stickers.cell.empty",{n:S}),w.setAttribute("aria-label",w.title),b&&u&&!gt()&&A.animate([{filter:"brightness(2.1)"},{filter:"brightness(1)"}],{duration:600,easing:"ease-out"})}return r=n,s}}}function ke(o,d,i,g){let v=d.find(l=>l.symbol)||d[0];function m(l){if(o.dataset.card===l.id)return;o.dataset.card=l.id;let f=l.symbol==="."?"•":l.symbol,e=f?me(f):t("span",{},"?");e.className="ht-mark "+(St[f]||"question"),o.replaceChildren(e),o.setAttribute("aria-label",l.title[g]+" · "+(f||"?"))}m(v);for(let[l,f]of i.entries()){let e=()=>m(d[i.findIndex(h=>h.matches(":focus, :hover"))]||v);f.addEventListener("pointermove",()=>m(d[l])),f.addEventListener("focus",()=>m(d[l])),f.addEventListener("pointerleave",e),f.addEventListener("blur",e)}}function Le(o){let d=Math.max(1,...o.map(i=>i.count));return t("ol",{class:"ht-bars"},o.map(({label:i,count:g})=>{let v=t("i",{"aria-hidden":!0});return v.style.setProperty("--share",String(g/d)),t("li",{},t("span",{},i),v,t("b",{},String(g)))}))}function Se(o,d,{board:i,grid:g,glass:v,track:m,info:l,eventBox:f,back:e,start:h,controls:r}){let n=s=>s.style.setProperty("--hardware",we("office-stickers-back-dark"));for(let s of[m,f])n(s);if(d){let s=t("div",{class:"ht-small"},i,t("div",{class:"ht-wall"},g),m,l,t("div",{class:"ht-footer"},e,h,r));return n(s),s.style.setProperty("--red-room",we("place-stickers-back-dark")),[{on:["hunt"],kind:"screen",window:(w,S)=>[0,0,w,S],node:s}]}let u=j("lines",g);return o?[j("sheet",i),u,j("glass",v),j("strip",m,[[914,m.classList.contains("ht-chart")?129:186],[1394,m.classList.contains("ht-chart")?129:186],[1394,292],[914,292]]),j("glass",l,[[291,557],[864,557],[864,749],[291,749]]),j("plate-1",e),j("plate-2",h),j("strip",r)]:[j("slide",i),u,j("words",l),j("words",m,[[1128,768],[1935,725],[1935,801],[1128,852]]),j("plate-1",e),j("plate-2",h),j("plate-3",r)]}var Me=()=>({en:"Overview",ru:"Обзор",da:"Overblik"})[Lt()],et=o=>"#view=stickers&at=hunt&part="+o;function Ke({page:o,given:d,data:i,cells:g,gridOf:v},{first:m,events:l},f,e){let{overview:h,sum:r}=i,n=Lt(),s={photos:new Set(l.map(({number:k})=>k)).size,places:m.size+"/"+r.total,missing:r.total-m.size,lost:f.lost.length,unknown:f.unknown.length,reported:f.reported.length,years:r.years},w={photos:et("timeline"),places:"#view=stickers",missing:"#view=stickers&at=missing",lost:et("lost"),unknown:et("unknown"),reported:et("reported"),years:et("timeline")},S=Object.entries(r.numbers_by_year).map(([k,q])=>({label:k,count:q}));return Rt(o,(k,q)=>{let b=k==="office",A=!Ut(),ct=Ce(g,v,q,m,J=>d.sticker(m.get(J).id),A&&b);ct.paint(O,!1);let X=t("p",{class:"ht-detail","data-raw":!0},h.intro[n]),At=J=>{let{label:xt,text:T}=h.items[J],M=t("a",{class:"ht-fact",href:w[J],"data-keep":"hunt-fact-"+J,"aria-description":T[n]},t("b",{},String(s[J])),t("span",{},xt[n]," ›")),F=()=>{X.textContent=T[n]},V=()=>{X.textContent=h.intro[n]};return M.addEventListener("pointerenter",F),M.addEventListener("pointerleave",V),M.addEventListener("focus",F),M.addEventListener("blur",V),M},x=t("section",{class:"ht-board ht-overview"},t("div",{class:"ht-text"},t("h2",{id:"page-title",tabIndex:-1},Mt()),t("nav",{class:"ht-facts","aria-label":Me()},["photos","lost","places","unknown","missing","reported"].map(At)))),K=t("div",{class:"ht-metal ht-intro"},X),bt=t("div",{class:"ht-info ht-since"},At("years"),K),U=t("div",{class:"ht-track ht-chart ht-metal"},t("strong",{},r.numbers_label[n]),Le(S)),z=jt(()=>d.sticker(""),B("stickers.all")),nt=Pt("hunt-search",et("search"),e.search),R=Pt("hunt-timeline",et("timeline"),"▶ ",e.timeline," ›");R.classList.add("ht-timeline");let Z=l.at(-1),at=t("div",{class:"rs-glass ht-glass"},Q("sp-hero","hunt-big",()=>d.sticker(Z.id),t("span",{class:"sp-flat",innerHTML:ut(Z.id,Z.symbol)})));return at.firstChild.setAttribute("aria-label",B("sticker.one",{n:Z.id})),Se(b,A,{board:x,grid:ct.grid,glass:at,track:U,info:bt,eventBox:K,back:z,start:nt,controls:R})})}function fn({given:o,page:d,data:i,cells:g,gridOf:v}){let{story:m,events:l,first:f,timeAt:e,dayAt:h}=xe(i),r=Lt(),n=Re[r],u=new Intl.DateTimeFormat(r==="en"?"en-GB":r,{timeZone:"UTC",day:"numeric",month:"short",year:"numeric"}),s=c=>c?u.format(new Date(c)):n[15],w=c=>c.includes("discord.com/")?n[17]:c.includes("github.com/")?{en:"Open in the team’s list",ru:"Открыть в списке команды",da:"Åbn i gruppens liste"}[r]:n[6],S=({link:c})=>c&&Bt(c,w(c)+" ›"),k=c=>{let C=c.link?Bt(c.link,""):t("article");return C.className="ht-entry",C.dataset.card=c.id,C.append(t("h3",{},c.day&&[t("time",{dateTime:c.day},qe(s(c.day)))," · "],c.title[r]),t("p",{"data-raw":!0},c.text[r],i.status_labels?.[c.status]&&[" ",t("strong",{class:"ht-status"},i.status_labels[c.status][r])," ·"],c.link&&[" ",t("span",{class:"ht-card-link"},w(c.link)," ›")])),C},{sticker:q,hunt:b}=o,A={timeline:n[0]};i.search?.length&&(A.search=i.search_title[r]),A.lost=n[1],A.unknown=n[2];let ct=c=>i.cards.filter(C=>C.kind===c).sort((C,N)=>(C.day||"9999").localeCompare(N.day||"9999")),X={lost:ct("lost"),unknown:ct("unknown"),search:i.search,reported:i.reported||[]};if(!b.part()&&!b.day()&&i.overview)return Ke({given:o,page:d,data:i,cells:g,gridOf:v},{first:f,events:l},X,A);let x=b.part()==="reported"&&X.reported.length?"reported":Object.hasOwn(A,b.part())?b.part():"timeline",K=()=>x==="search"?1:Kt,bt=Math.ceil((X[x]?.length||1)/K()),U=(Math.min(b.page(),bt)-1)*K(),z=lt(be(b.day())?b.day():m[0].from),nt=-1,R=!1,Z=0;function at(){x==="timeline"?b.set(ht(z),"timeline"):b.set("",x,U/K()+1)}x!=="timeline"&&b.page()>bt&&at();let J=()=>l.findLastIndex(c=>c.n<=z),xt=()=>m.findLastIndex(c=>c.n<=z),T,M;function F(c=!0){cancelAnimationFrame(Z),R=!1,c&&at()}function V(c,C=-1,N=!0){F(!1),z=Math.max(0,Math.min(c,O)),nt=C,N&&b.set(ht(z),"timeline"),T()}function Pe(){if(R){F(),T();return}z===O&&V(0);let c=performance.now()-e(z);R=!0,nt=-1,T();let C=0,N=W=>{if(!M.isConnected||d.hidden||d.dataset.spot!=="stickers/hunt")return F(!1);if(document.hidden||gt()){F(),T();return}let _=h(Math.max(0,W-c));_!==z&&(z=_,z>=O?F():W-C>=420&&(b.set(ht(z),"timeline"),C=W),T()),R&&(Z=requestAnimationFrame(N))};Z=requestAnimationFrame(N)}function Y(c){F(),q(c)}function dt(c,C=0){F(!1),x=c,U=C,at(),T()}function je(c,C){let N=c==="office",W=!Ut(),_=null,tt=t("nav",{class:"ht-years","aria-label":n[0],hidden:!0}),Tt="",pt=()=>nt>=0?nt:J(),yt=Ce(g,v,C,f,a=>{if(x!=="timeline")return Y((_?.get(a)||f.get(a)).id);let y=pt(),H=l[y]?.place===a?l[y]:l.findLast(D=>D.place===a&&D.n<=z);H&&Y(H.id)},W&&N),{input:mt,track:it,paint:Ae}=He(f,n[0]);it.append(tt);let Wt=a=>V(+mt.value,-1,a);mt.addEventListener("pointerdown",()=>{F(),T()}),mt.addEventListener("input",()=>Wt(!1)),mt.addEventListener("change",()=>Wt(!0)),mt.addEventListener("keydown",a=>{(a.key.startsWith("Arrow")||["Home","End"].includes(a.key))&&a.stopPropagation()});let _t=Object.entries(A).map(([a,y])=>Q("ht-tab","hunt-"+a,()=>dt(a),y)),rt=t("div",{class:"ht-body"}),ft=t("div",{class:"ht-text"},t("h2",{id:"page-title",tabIndex:-1},Mt()),t("nav",{class:"ht-tabs","aria-label":Mt()},_t),rt);M=t("section",{class:"ht-board"},ft);let Gt=t("strong",{class:"ht-count"}),st=t("div",{class:"ht-event ht-metal"}),Et=t("div",{class:"ht-info"},Gt,st),Te=i.overview?jt(()=>Y("hunt"),Me()):jt(()=>Y(""),B("stickers.all")),vt=Pt("hunt-play",()=>x==="timeline"?Pe():dt("timeline"),n[3]),Xt=t("div",{class:"ht-controls"}),Ee=a=>{x==="timeline"?V(m[xt()+a].n):dt(x,U+a*K())},Zt=a=>{let y=pt()+a;l[y]&&V(l[y].n,y)},Jt=(a,y)=>[-1,1].map((H,D)=>ue("hunt-"+a+H,"",()=>y(H),D?"next":"prev")),[Ot,Ft]=Jt("step",Ee),Qt=t("b");Xt.append(Ot,Qt,Ft);let[wt,kt]=Jt("event",Zt),qt=Q("ht-pick","hunt-number",()=>pt()<0?Zt(1):Y(l[pt()].id));st.append(wt,qt,kt);let Nt=t("div",{class:"rs-glass ht-glass"}),zt=Q("sp-hero","hunt-big",()=>x==="search"?Y(_.values().next().value.id):qt.click()),Vt=t("span",{class:"sp-flat"});zt.append(Vt);let Ct=t("div",{class:"ht-paper",role:"img",hidden:!0});Nt.append(zt,Ct);let Dt=()=>{if(!M.clientHeight)return;let a=Math.min(22,Math.max(14,Math.floor(M.clientWidth/24)));do if(ft.style.fontSize=a+"px",ft.scrollHeight<=M.clientHeight&&ft.scrollWidth<=M.clientWidth)break;while(--a>=14)};new ResizeObserver(Dt).observe(M),document.fonts.ready.then(Dt);let Yt=matchMedia("(prefers-reduced-motion: reduce)"),It=()=>{gt()&&R&&F(),T()},te=new MutationObserver(It);Yt.addEventListener("change",It);let ee=new MutationObserver(()=>{ft.isConnected||(Yt.removeEventListener("change",It),te.disconnect(),ee.disconnect())});te.observe(document.documentElement,{attributes:!0,attributeFilter:["data-motion"]}),ee.observe(d,{childList:!0,subtree:!0});let Oe=a=>t("div",{class:"ht-numbers"},a.map(y=>Q("ht-open","hunt-show-"+y.id,()=>Y(y.id),B("sticker.one",{n:y.id})," ›")));function Fe(a){let y=a.stickers.map(E=>l.find(I=>I.number===E)).filter(Boolean);_=new Map(y.map(E=>[E.place,E])),yt.highlight(_);let H=k(a);rt.replaceChildren(H);let D={en:"Numbers with photos",ru:"Номера с фото",da:"Numre med foto"}[r],G=y.length?Oe(y):t("div",{class:"ht-totals"},t("span",{},D," · ",String(i.sum.photos)),t("span",{},i.sum.places+" "+n[7]));if(a.id==="help"&&(G=Q("ht-open","hunt-send",()=>o.add("","",{kind:"sticker"}),B("stickers.panel.have")," ›")),a.bars?.length){let E={en:["Platforms","Sticker numbers"],ru:["Площадки","Номера стикеров"],da:["Platforme","Klistermærkenumre"]}[r];G=t("div",{class:"ht-totals"},t("span",{},E[0]," · ",String(a.bars.length)),t("span",{},E[1]," · ",String(a.bars.reduce((I,$)=>I+$.count,0))))}st.replaceChildren(G),it.querySelector(".ht-bars")?.remove(),tt.hidden=!!a.bars?.length,tt.hidden?it.append(Le(a.bars)):tt.replaceChildren(...i.search.map((E,I)=>{let $=Q("ht-tab","hunt-card-"+E.id,()=>dt("search",I),String(I+1));return $.setAttribute("aria-label",$.title=E.title[r]),$.setAttribute("aria-pressed",String(I===U)),$})),N&&!W&&!y.length&&ke(Ct,[a],[H],r)}let ne="",ae="",ie="";return T=()=>{let a=x==="timeline",y=x==="search",H=yt.paint(a?z:O,R),D=X[x],G=a?xt():U/K(),E=a?m.length:Math.ceil(D.length/K()),I=x+"/"+G,$=a?pt():-1;if(ne!==I){if(ne=I,_t.forEach(p=>p.setAttribute("aria-pressed",String(p.dataset.keep==="hunt-"+x))),rt.classList.toggle("ht-cards",!a),rt.classList.toggle("ht-search",y),Tt!==x&&(Tt==="search"&&(_=null,yt.highlight(null),it.querySelector(".ht-bars")?.remove()),Tt=x,it.classList.toggle("by-year",!a),Et.classList.toggle("by-year",!a),Et.classList.toggle("ht-searching",y),tt.hidden=a,!a&&!y)){let p=new Map;D.forEach(({day:L},P)=>{let ot=L?.slice(0,4)||"?";p.has(ot)||p.set(ot,P-P%Kt)}),tt.replaceChildren(...Array.from(p,([L,P])=>Q("ht-tab","hunt-year-"+L,()=>dt(x,P),L)))}if(y)Fe(D[U]);else if(a){let p=m[G]||m[0],L=p.who?.filter(P=>!p.text[r].includes(P)).join(", ");rt.replaceChildren(t("article",{},t("div",{class:"ht-line"},t("time",{},s(p.from)),S(p)),t("h3",{},p.title[r]),t("p",{"data-raw":!0},p.text[r]),L&&t("div",{class:"ht-source"},L)))}else{let p=D.slice(U,U+Kt),L=p.map(k);rt.replaceChildren(...L.slice(0,2)),st.replaceChildren(L[2]||t("span",{class:"ht-note"},i.sum.text[r])),N&&!W&&L.length&&ke(Ct,p,L,r);for(let P of tt.children)P.setAttribute("aria-pressed",String(p.some(({day:ot})=>(ot?.slice(0,4)||"?")===P.textContent)))}Ot.disabled=G<1,Ft.disabled=G>=E-1;for(let[p,L]of[Ot,Ft].entries()){let P=n[(a?11:13)+p];L.title=P,L.setAttribute("aria-label",P)}Qt.textContent=`${n[a?5:18]} ${Math.max(1,G+1)} / ${E}`,Dt()}vt.disabled=a&&gt();let re=a?R?"Ⅱ "+n[4]:"▶ "+n[3]:n[0];vt.textContent!==re&&(vt.firstChild.textContent=re),a&&Ae(z,s(ht(z)));let Ne=x==="reported"?i.overview.items.reported.label[r]:A[x],se=a?H+" "+n[7]:Ne+" · "+D.length;se!==ie&&(Gt.textContent=ie=se);let oe=a?x+"/"+$:I;if(oe!==ae){ae=oe;let p=a?l[$]:_?.values().next().value;if(a){let L=p?B("sticker.one",{n:p.id}):n[16],P=p&&[p.by,p.where].filter(Boolean).join(" · ");wt.disabled=$<=0,kt.disabled=$>=l.length-1;for(let[ot,le]of[wt,kt].entries())le.setAttribute("aria-label",le.title=n[9+ot]);st.replaceChildren(wt,qt,kt),qt.replaceChildren(...[t("strong",{},L," ›"),p&&t("span",{},s(p.day)),p&&t("span",{class:"ht-by"},P,!p.dated&&" · "+n[8])].filter(Boolean))}N&&!W&&(Nt.classList.toggle("none",a&&!p),Ct.hidden=a||!!p,zt.hidden=!p,p&&(Vt.innerHTML=ut(p.id),zt.setAttribute("aria-label",B("sticker.one",{n:p.id}))))}},T(),Se(N,W,{board:M,grid:yt.grid,glass:Nt,track:it,info:Et,eventBox:st,back:Te,start:vt,controls:Xt})}return Rt(d,je)}export{fn as huntPage};
