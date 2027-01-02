import{_46_a as A,_46_b as B,_46_c as L,_46_d as O}from"./shared-a10c45d5.js";import{_48_b as R}from"./shared-a10c45d5.js";import{n as $,s as H}from"./chunk-256dab0d.js";import{_51_a as T}from"./shared-a10c45d5.js";import{_13_a as P}from"./app-a10c45d5.js";import{_6_a as q,_6_b as S}from"./app-a10c45d5.js";import{_14_Sa as _}from"./app-a10c45d5.js";import{_3_s as c}from"./app-a10c45d5.js";import{_4_h as C}from"./app-a10c45d5.js";import{_7_g as b}from"./app-a10c45d5.js";var ae={en:{prev:"Previous topic",next:"Next topic"},ru:{prev:"Предыдущая тема",next:"Следующая тема"},da:{prev:"Forrige emne",next:"Næste emne"}},p,u;function w(e,t,o){let a=ae[C()][e],r=()=>{u===i&&(p.remove(),u=p=null)},n=()=>{if(u===i)return;p?.remove(),p=c("span",{class:"topic-tip","aria-hidden":"true"},a),u=i,document.body.append(p);let d=i.getBoundingClientRect(),{width:k,height:x}=p.getBoundingClientRect();p.style.left=Math.max(8,Math.min(innerWidth-k-8,d.left+(d.width-k)/2))+"px",p.style.top=(d.top>x+16?d.top-x-8:d.bottom+8)+"px"},i=c("button",{type:"button",class:"pl topic-turn","data-keep":o,"aria-label":a,disabled:!t,onpointerenter:n,onpointerleave:r,onfocus:n,onblur:r,onkeydown:d=>{["Escape","ArrowLeft","ArrowRight"].includes(d.key)&&r()},onclick:t&&(()=>{r(),t()})},A(e));return i}function xe(e,t){return c("div",{class:"topic-nav"},e&&w("prev",e),t&&w("next",t))}var W=`@layer parts{/* The pages that lie on the things of a borrowed room (desk.js). Everything here is measured by the carrier (--w, --h of room.js), so it keeps its shape in every window. */
#page .sheet-page:has(> .rm.dk) { display: block; container-type: normal; max-width: none; min-height: 0; margin: 0; padding: 0; background: none; box-shadow: none; }
.dk { font-family: var(--sans); }
.rm.dk.low { display: grid; align-content: center; min-height: var(--room, 100%); background: #050505; }
.dk.low > .rm-run { mask: linear-gradient(transparent, #000 36px calc(100% - 36px), transparent); }
.dk :is(.dk-big, .dk-side) { box-sizing: border-box; height: 100%; overflow: hidden auto; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: color-mix(in srgb, var(--ink) 42%, transparent) transparent; font-size: var(--read); line-height: 1.42; --read: clamp(var(--px15, 15px), calc(var(--w) * 0.037), 18px); }
.dk .dk-big { --read: clamp(var(--px15, 15px), calc(var(--w) * 0.0185), 18px); padding: calc(var(--h) * 0.03) calc(var(--w) * 0.022); }
.dk .dk-side { display: grid; align-content: start; gap: 0.8em; padding: 2px 6px 14px 2px; }
.dk [data-down] { mask: linear-gradient(#000 calc(100% - 44px), transparent); }
.dk [data-up] { mask: linear-gradient(transparent, #000 34px); }
.dk [data-up][data-down] { mask: linear-gradient(transparent, #000 34px calc(100% - 44px), transparent); }
.dk .dk-side > * { min-width: 0; }
.dk .dk-side[data-down], .dk .dk-big[data-down] { mask: none; }
.dk-of-about .dk-big .about-sources p { color: var(--ink); }
.dk-of-about .dk-big .about-sources { row-gap: 0.75em; }
.dk-of-about .dk-big .about-part > :not(h3) + :not(h3) { margin-top: 8px; }
.dk-of-theories .dk-side .dk-weights li { min-height: 0; }
.dk-of-theories .dk-side { gap: 0.3em; line-height: 1.22; font-size: clamp(var(--px15, 15px), calc(var(--w) * 0.033), var(--px17, 17px)); }
.dk-of-theories .dk-side :is(p, h3) { margin-block: 0; }
.dk-of-theories .dk-side .dk-line { min-height: 28px; padding-block: 0.23em; }
.dk-of-theories .dk-side .page-head { gap: 0.3em; }
.dk-of-theories .dk-side .dk-weights { gap: 3px; }
.dk-of-theories .dk-side .dk-weights p { font-size: var(--px15, 15px); }
.dk-of-theories .dk-side .page-head h2 { font-size: 2em; }
.dk-of-theories .dk-side .dk-weights li { gap: 0 0.4em; }
.dk-of-theories .dk-side .dk-weights p { line-height: 1.16; }
.dk-of-theories .dk-side .page-head .said { line-height: 1.2; }
.dk-of-theories .dk-side section:has(.dk-line) { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 1em; }
.dk-of-theories .dk-side section:has(.dk-line) h3 { grid-column: 1 / -1; }
.dk .dk-side :is(p, ul, ol, h3, h4) { margin: 0; }
.dk .dk-side h2 { margin: 0; font: 750 clamp(26px, calc(var(--w) * 0.088), 44px)/1 var(--head); text-wrap: balance; overflow-wrap: anywhere; }
.dk .dk-side h2:focus:not(:focus-visible:where(:not([data-selection]))) { outline: 0; }
.dk .dk-side h3 { font: 700 clamp(19px, calc(var(--w) * 0.05), 25px)/1.1 var(--head); }
.dk .page-head { display: grid; gap: 0.7em; margin: 0; padding: 0; }
.dk .page-head .said { max-width: none; margin: 0; font-size: 1em; color: var(--ink); }
.dk :is(.note, .meta, .label, small) { font-size: max(var(--px15, 15px), 0.88em); color: var(--soft); }
.dk .dk-side :where(button, .button):where(:not(.plain, .find-row, .months button)) { min-height: 38px; border-radius: 0; box-shadow: none; font-size: max(var(--px15, 15px), 0.94em); }
.dk .dk-side :where(button, .button):where(:not(.plain, .strong, .solid, .dk-line, .find-row, .months button)) { border: 1.5px solid var(--edge); background: none; color: var(--ink); }

.dk .dk-side :where(button:not(.months button))[aria-pressed=true] { border: 1.5px solid var(--strong); background: var(--strong); color: var(--strong-on); }
.dk .actions { display: flex; flex-wrap: wrap; gap: 8px; }
.dk :is(input:not([type=checkbox], [type=range], [type=color]), select) { box-sizing: border-box; width: 100%; max-width: 100%; min-height: 40px; }


/* the plates */
.dk-key { height: 100%; }
.dk .pl { min-height: 32px; padding: 0 4%; font: 650 clamp(18px, min(calc(var(--h) * 0.52), calc(var(--w) * 0.105)), 30px)/1 var(--head); letter-spacing: 0.01em; }
.dk [data-on=steps] .pl { font-size: clamp(var(--px17, 17px), min(calc(var(--h) * 0.52), calc(var(--w) * 0.078)), 30px); }
.pl.topic-turn, .dk .pl.topic-turn { display: grid; place-items: center; padding: 0; }
.pl.topic-turn > svg, .dk .pl.topic-turn > svg { width: 39.6px; height: 39.6px; fill: none; stroke: currentColor; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }
.topic-tip { position: fixed; z-index: 100; pointer-events: none; padding: 4px 10px; border: 1px solid var(--edge); border-radius: 3px; background: var(--page); color: var(--ink); font: 400 20px/1.2 var(--sans); letter-spacing: normal; }
.topic-nav .pl.topic-turn > svg { width: 24px; height: 24px; }\r
@media (max-width: 1500px) { .dk .pl.topic-turn > svg { width: 28.2px; height: 28.2px; } }
.topic-nav { display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0; }
.topic-nav .pl.topic-turn { width: auto; min-width: 44px; min-height: 44px; padding: 0 10px; background: var(--page2); color: inherit; }
.dk .pl svg { width: auto; height: clamp(17px, calc(var(--h) * 0.52), 34px); fill: none; stroke: currentColor; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }
.dk .pl:disabled { opacity: 0.32; background: none; cursor: default; }


/* a print: paper in the light of the lamp in the office, a slide with a thin edge in the place */
.dk { --print: #cfc3a9; --print-ink: #17120c; --print-soft: #3a3024; --print-lift: 0 1px 0 rgb(255 246 222 / 0.35) inset, 0 7px 15px rgb(0 0 0 / 0.55); }
.dk[data-style=place] { --print: rgb(214 232 240 / 0.09); --print-ink: #eef2f1; --print-soft: #cdd6d6; --print-lift: 0 0 0 1px rgb(222 236 242 / 0.28), 0 8px 18px rgb(0 0 0 / 0.5); }
.dk .dk-print { background: var(--print); color: var(--print-ink); --ink: var(--print-ink); --soft: var(--print-soft); --faint: var(--print-soft); box-shadow: var(--print-lift); border: 0; border-radius: 0; }

/* ---- how the finds are connected ---- */
.dk .tie-choose, .dk .tie-row { margin: 0; padding: 0; }
.dk-of-ties .tie-starts { position: relative; height: 100%; }
.dk .tie-starts > h3 { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.dk .tie-row { height: 100%; }
.dk .tie-row > ul { grid-template: repeat(2, minmax(0, 1fr)) / repeat(2, minmax(0, 1fr)); align-items: stretch; gap: calc(var(--h) * 0.05) calc(var(--w) * 0.05); height: 100%; box-sizing: border-box; padding: calc(var(--h) * 0.025) calc(var(--w) * 0.012) 0; }
.dk .tie-row li, .dk .tie-row li:nth-child(even) { margin: 0; min-height: 0; overflow: hidden; }
.dk .tie-row li { display: grid; grid-template-rows: minmax(0, 1fr); }
.dk .tie-row .tie-card { grid-template: minmax(0, 1fr) / minmax(0, 0.6fr) minmax(0, 1fr); height: 100%; overflow: hidden; padding: calc(var(--h) * 0.018); }
.dk .tie-row :is(.tie-pic, li:nth-child(even) .tie-pic) { height: 100%; min-height: 0; border: 0; }
.dk .tie-row .tie-text { align-content: center; gap: 3px; min-height: 0; padding: 0 2px 0 14px; }
.dk .tie-row li:nth-child(odd) .tie-text { padding-right: 16px; }
.dk .tie-row .tie-text b { font-size: clamp(19px, calc(var(--w) * 0.026), 25px); }
.dk .tie-row .tie-said { font-size: var(--px15, 15px); line-height: 1.22; }
.dk .tie-card { background: var(--print); color: var(--print-ink); --paper-soft: var(--print-soft); box-shadow: var(--print-lift); }
.dk .dk-side .tie-card { grid-template-columns: 84px minmax(0, 1fr); border: 0; background: var(--page2); box-shadow: none; }

.dk .dk-side .tie-pic { min-height: 74px; }
.dk .dk-side .tie-text { padding: 7px 10px 9px; }
.dk .dk-side .tie-text b { font-size: 1em; }
.dk .dk-side .tie-text .tie-said { display: none; }
.dk .tie-search { max-width: none; }
.dk .tie-search label { font-size: clamp(19px, calc(var(--w) * 0.05), 25px); }
.dk .tie-search input { height: 48px; padding: 0 12px; border: 1.5px solid var(--edge); background: transparent; box-shadow: none; color: var(--ink); }
.dk .tie-search .note { padding: 0; background: none; }
.tie-paper { display: grid; gap: 1em; }
.tie-paper .said { margin: 0; font-size: 1.08em; line-height: 1.42; color: var(--ink); }
.dk .tie-paper .tie-back { max-width: none; background: none; }
.dk .dk-side ul, .dk .dk-side ol { gap: 8px; }
.dk .dk-side summary { padding: 0; background: none; }
.dk .dk-side .tie-part { gap: 10px; }
.dk .dk-side .tie-part > h3 { font-size: clamp(19px, calc(var(--w) * 0.05), 25px); }
.dk .dk-side :is(.tie-also, .tie-way) :is(ul, ol) { grid-template-columns: minmax(0, 1fr); padding: 0; }
.dk .tie-board { --sides: 1; display: grid; grid-template: 'before now after' minmax(100%, auto) / minmax(0, 0.94fr) minmax(0, 1.42fr) minmax(0, 0.94fr); gap: calc(var(--w) * 0.045); height: 100%; min-height: 0; padding: 0; }
.dk .tie-board > .tie-now { align-self: center; margin: 0; padding: 0; }
.dk .tie-board .tie-core { display: grid; justify-items: center; gap: calc(var(--h) * 0.022); background: none; outline: 0; box-shadow: none; }
.dk .tie-board .tie-core h2 { margin: 0; font: 750 clamp(24px, calc(var(--w) * 0.04), 40px)/1 var(--head); text-align: center; text-wrap: balance; }
.dk .tie-board .tie-core > .meta { justify-content: center; }
.dk .tie-board .tie-shot { width: 100%; min-height: 0; padding: calc(var(--h) * 0.018); border: 0; cursor: pointer; }
.dk .tie-board .tie-shot img { width: 100%; height: auto; max-height: calc(var(--h) * 0.66); object-fit: contain; }
.dk .tie-board .tie-shot q { display: block; padding: 1.4em 0.8em; quotes: none; font: 500 1.1em/1.4 var(--mono); overflow-wrap: anywhere; }
.dk .tie-board > .tie-part { align-content: center; gap: calc(var(--h) * 0.02); padding: 0; }
.dk .tie-board .tie-part > h3 { font-size: clamp(18px, calc(var(--w) * 0.025), 24px); }
.dk .tie-board .tie-part ul { gap: calc(var(--h) * 0.03); }
.dk .tie-board .tie-part ul > li:nth-child(even) { margin: 0; }
.dk .tie-board .tie-card { grid-template-columns: minmax(0, 0.62fr) minmax(0, 1fr); }
.dk .tie-board .tie-pic { min-height: calc(var(--h) * 0.19); border: 0; }
.dk .tie-board .tie-text { align-content: center; padding: 6px 8px 7px 11px; }
.dk .tie-board .tie-text b { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 4; overflow: hidden; font-size: clamp(var(--px15, 15px), calc(var(--w) * 0.0178), var(--px17, 17px)); line-height: 1.16; }
@media (max-width: 1760px) { .dk .tie-row .tie-card { grid-template-columns: minmax(0, 0.45fr) minmax(0, 1fr); } }
@media (max-width: 1600px), (max-height: 800px) { .dk .tie-row .tie-said { display: none; } .dk .tie-row .tie-card { grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); } .dk .tie-board { grid-template-columns: minmax(0, 1.1fr) minmax(0, 1.25fr) minmax(0, 1.1fr); gap: calc(var(--w) * 0.035); } .dk .tie-board .tie-card { grid-template-columns: minmax(0, 0.4fr) minmax(0, 1fr); } .dk .tie-board .tie-text { padding: 4px 3px 5px 7px; } }
.dk .tie-board .tie-before .tie-text { padding-right: 15px; }
.dk .tie-board .tie-after .tie-pic { min-width: 0; }
.dk .tie-board .tie-text :is(.tie-said, .meta) { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.dk .tie-board .tie-part > .tie-none { padding: 0; background: none; color: var(--soft); }
.dk .tie-board summary { min-height: 34px; padding: 0; background: none; font-size: var(--px15, 15px); }
.tie-most { display: grid; gap: 8px; }
.dk .dk-side .tie-most ol { gap: 0; }
.dk .dk-line { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: baseline; gap: 12px; width: 100%; min-height: 34px; padding: 6px 0; border: 0; border-top: 1px solid var(--rule); border-radius: 0; background: none; color: var(--ink); font: 500 1em/1.25 var(--sans); text-align: left; white-space: normal; box-shadow: none; }
.dk .dk-line:hover:where(:not([data-selection])) span { text-decoration: underline; text-underline-offset: 0.16em; }
.dk .dk-line em { font-style: normal; font-variant-numeric: tabular-nums; color: var(--soft); }
.dk .dk-line[aria-current=true] { font-weight: 700; }

/* ---- ideas about the symbols: slides on the light table ---- */
.dk .dk-cloth { background: none; min-height: 100%; }
.dk-ideas { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: calc(var(--h) * 0.022) calc(var(--w) * 0.014); }
.dk .dk-ideas .theory { min-height: calc(var(--h) * 0.297); background: none; box-shadow: none; }

.dk .dk-ideas .theory-pic { flex: none; height: calc(var(--h) * 0.18); padding: 0; background: none; border: 0; }
.dk .dk-ideas .theory-name { display: flex; gap: 7px; padding: 6px 2px 0; border-top: 4px solid var(--weight); }
.dk .dk-ideas .theory-name > b { font-size: clamp(var(--px15, 15px), calc(var(--w) * 0.0162), var(--px16, 16px)); font-weight: 600; line-height: 1.1; }
.dk .dk-habits { --weight: var(--soft); }
.dk-tally { display: grid; align-content: center; gap: 0; height: calc(var(--h) * 0.18); padding-left: 8%; font: 700 calc(var(--h) * 0.036)/1.1 var(--head); color: var(--soft); }
.dk-tally b { font-size: 1.25em; color: var(--ink); }
@media (max-width: 1600px), (max-height: 800px) { .dk-ideas { grid-template-columns: repeat(3, minmax(0, 1fr)); } .dk .dk-ideas .theory { min-height: calc(var(--h) * 0.462); } .dk .dk-ideas :is(.theory-pic, .dk-tally) { height: calc(var(--h) * 0.315); } }
.dk .dk-weights { display: grid; gap: 10px; }
.dk-weights li { display: grid; grid-template-columns: 14px minmax(0, 1fr) auto; align-items: baseline; gap: 2px 10px; }
.dk-weights i { width: 14px; height: 14px; background: var(--weight); }
.dk-of-theories[data-style=office] .rm-lay[data-way=ink]:has(.dk-weights) { mix-blend-mode: normal; }
.dk[data-style=office] .dk-weights i { border: 1px solid #30271e; background: var(--swatch); }
.dk[data-style=office] .dk-weights [data-weight=open] { --swatch: #ffc56a; }
.dk[data-style=office] .dk-weights [data-weight=weak] { --swatch: #b9c4c6; }
.dk[data-style=office] .dk-weights [data-weight=refuted] { --swatch: #cfb0ff; }
.dk-weights b { font: 700 clamp(18px, calc(var(--w) * 0.046), 23px)/1.1 var(--head); }
.dk-weights p { grid-column: 2 / -1; }
.dk-of-theories .theory-big { grid-template-rows: minmax(0, 1fr) auto auto; gap: calc(var(--h) * 0.02); height: calc(var(--h) * 0.94); }
.dk-of-theories .theory-stage { padding: 0; }
.dk-of-theories .theory-big.high { grid-template: 'pic .' minmax(0, 1fr) 'pic words' auto 'pic paint' auto 'pic .' minmax(0, 1fr) / minmax(0, 1.12fr) minmax(0, 1fr); gap: calc(var(--h) * 0.03) calc(var(--w) * 0.04); height: calc(var(--h) * 0.94); }
.dk-of-theories .high > .theory-stage { grid-area: pic; }
.dk-of-theories .theory-big.high > .theory-under { grid-area: words; text-align: left; font-size: clamp(var(--px16, 16px), calc(var(--w) * 0.024), 21px); }
.dk-of-theories .theory-big.high > .st-paint { grid-area: paint; text-align: left; }
.dk-of-theories .theory-big.high .st-paint .st-body { display: grid; justify-content: stretch; gap: calc(var(--h) * 0.03); }
.dk-of-theories .theory-big.high .st-paint .legend { gap: 4px var(--s4); }
.dk-of-theories .high > .theory-under:last-child { grid-row: 1 / -1; align-self: center; }
.dk-of-theories .theory-big.high:has(> .theory-under:last-child) { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); }
.dk-of-theories .theory-big :is(.theory-under, .st-paint) { padding: 0; background: none; box-shadow: none; text-align: center; }
.dk-of-theories .theory-big .theory-under p { margin: 0; }
.dk-of-theories .theory-big .st-paint .st-body { justify-content: center; padding: 0; }
@media (max-width: 1600px), (max-height: 800px) { .dk-of-theories .theory-big.high { gap: calc(var(--h) * 0.018) calc(var(--w) * 0.035); } .dk-of-theories .theory-big.high > .theory-under { font-size: var(--px15, 15px); line-height: 1.32; } .dk-of-theories .theory-big.high .st-paint .st-body { gap: 9px; } .dk-of-theories .theory-big.high .st-paint .quiet { min-height: 32px; } .dk-of-theories .theory-big:not(.high) { grid-template-rows: minmax(0, 1fr) auto auto; gap: 8px; } .dk-of-theories .theory-big:not(.high) .st-paint .st-body { gap: 6px 8px; } .dk-of-theories .theory-big:not(.high) .st-paint .quiet { min-height: 30px; padding: 2px 9px; font-size: var(--px14, 14px); } .dk-of-theories .theory-big:not(.high) > .theory-under { font-size: var(--px15, 15px); line-height: 1.32; } }
.dk .dk-idea { display: grid; gap: 0.8em; }
.dk .dk-idea :is(.side-top, h2, p) { margin-inline: 0; }
.dk .dk-idea .side-top { width: auto; margin: 0; padding: 0; }
.dk .dk-idea .side-top p { display: flex; gap: 12px; margin-top: 8px; color: var(--soft); }
.dk .dk-idea :is(.sp-lead) { font-size: 1.12em; line-height: 1.4; }
.dk .dk-idea .theory-points { display: grid; gap: 10px; margin: 0 !important; padding: 0; list-style: none; }
.dk .dk-idea .theory-points li::before { color: #f6efe0; }
.dk[data-style=place] .dk-idea .theory-points li::before { color: #0c1013; }
.dk .dk-idea h3 { margin-top: 6px; }
.dk .st-numbers { display: flex; flex-wrap: wrap; gap: 6px; }

/* ---- the habits ---- */
.dk .habits { min-height: 0; padding: 0; background: none; }
.dk .habits ol { margin: 0; }
.dk .habits li { grid-template-columns: calc(var(--w) * 0.15) minmax(0, 1fr) calc(var(--w) * 0.31); gap: calc(var(--w) * 0.024); padding: calc(var(--h) * 0.04) 0; }
.dk .habits li:first-child { padding-top: 0; border-top: 0; }
.dk .habit-sum b { font-size: calc(var(--w) * 0.082); }
.dk .habit-sum span { font-size: calc(var(--w) * 0.028); }
.dk .habit-sum p { margin: 0; }
.dk .habits h3 { font-size: clamp(20px, calc(var(--w) * 0.027), 28px); }
.dk .habit-finds { gap: 12px; }
.dk .habit-finds button > span { border-width: 3px; }
@media (max-width: 1600px), (max-height: 800px) { .dk .habit-finds button:nth-child(n + 3), .dk .compare-from { display: none; } }
.dk .habit-finds button > b { overflow-wrap: anywhere; hyphens: auto; font-size: var(--px15, 15px); line-height: 1.18; font-weight: 550; }

/* ---- two pictures over each other ---- */
.dk-compare { display: grid; grid-template-columns: calc(var(--w) * 0.33) minmax(0, 1fr); gap: calc(var(--w) * 0.035); height: 100%; }
.rm[data-style=place] .dk-compare { padding-left: calc(var(--w) * 0.045); }
.dk-compare .compare-from button.origin::before { background: #151718; }
.dk-compare .compare-from button.origin { color: #f6f4eb; }
.dk .compare-pick { grid-template: repeat(2, minmax(0, 1fr)) / minmax(0, 1fr); gap: calc(var(--h) * 0.03); min-height: 0; }
.dk .compare-side { grid-template: minmax(0, 1fr) auto auto auto / minmax(0, 1fr); gap: 5px; align-self: stretch; min-height: 0; }
.dk .compare-thumb { grid-row: 1; width: 100%; height: 100%; min-height: 0; border: 0; background: #050607; box-shadow: var(--print-lift); }
.dk .compare-thumb img { min-height: 0; }
.dk .compare-side label { font-size: var(--px15, 15px); }
.dk[data-style=place] .compare-side select { background: #12181b; }
.dk .compare-stage { display: grid; place-items: center; min-height: 0; }
.dk .compare-field { width: auto; height: auto; min-width: 0; max-width: 100%; max-height: calc(var(--h) * 0.94); box-shadow: 0 0 0 1px rgb(255 255 255 / 0.22), 0 10px 26px rgb(0 0 0 / 0.55); }
.dk .compare-tools { gap: 0.62em; }
.dk .compare-sums { min-height: 0; font-size: 1.06em; font-weight: 600; }

/* ---- the check of a phone, on the monitor ---- */
.dk-check { height: 100%; font: 500 clamp(var(--px17, 17px), calc(var(--w) * 0.026), 27px)/1.2 var(--mono); }
.dk .check-list { display: grid; grid-auto-rows: 1fr; max-width: none; height: 100%; margin: 0; padding: 0; border: 0; list-style: none; counter-reset: screen; }
.dk .check-list li { align-items: center; padding: 0 1%; border-color: var(--rule); counter-increment: screen; }
.dk .check-list li::before { content: counter(screen); width: 1.6em; color: var(--soft); }
.dk .check-list li > span:first-child { flex: 1; }
.dk .check-list li:last-child { border: 0; }
.dk .check-list .note { font-size: 1em; }
.dk-check:has(pre) .check-list { height: auto; grid-auto-rows: 2.5em; }
.dk .check-report { margin-top: 20px; background: none; border-radius: 0; }

/* ---- a find that was sent ---- */
.dk-sent { display: grid; align-content: center; text-align: center; min-height: 100%; padding: 0 9%; }
.dk .sent-state { gap: calc(var(--h) * 0.06); justify-items: center; }
.dk .sent-state .said { margin: 0; font: 700 clamp(30px, calc(var(--w) * 0.078), 84px)/1.06 var(--head); text-wrap: balance; }
.dk .sent-state .said + .note { margin-top: -0.8em; }
.dk .sent-state :is(button, .button) { min-height: clamp(46px, calc(var(--h) * 0.1), 64px); padding: 0 1.4em; border-radius: 0; font-size: clamp(var(--px17, 17px), calc(var(--w) * 0.02), 22px); }
.dk .sent-state :is(.field, .stages) { width: 100%; }
.dk .dk-stages { display: grid; gap: 0; }
.dk-of-sent .dk-side:has(> .dk-stages:last-child) .dk-stages li { padding-block: calc(var(--h) * .03); }
.dk-stages li { display: grid; grid-template-columns: 1.4em minmax(0, 1fr); align-items: baseline; gap: calc(var(--h) * 0.018) 12px; padding: calc(var(--h) * 0.04) 0; border-top: 1px solid var(--rule); font: 700 clamp(20px, calc(var(--w) * 0.062), 32px)/1.1 var(--head); }
.dk-stages b { color: var(--red); }
.dk-stages p.note.note { grid-column: 2; margin: 0; font: 400 clamp(var(--px15, 15px), calc(var(--w) * 0.044), 20px)/1.4 var(--sans); }

/* ---- about this map ---- */
.dk .dk-side .dk-lines { display: grid; gap: 0; }
.dk-of-about .dk-lines .dk-line { padding: calc(var(--h) * 0.026) 0; font-size: clamp(var(--px16, 16px), calc(var(--w) * 0.05), 23px); }
.dk:is(.dk-of-about, .dk-of-sent, .dk-of-check) .dk-side { --read: clamp(var(--px15, 15px), calc(var(--w) * 0.044), 20px); }
.dk-facts pre { margin: 8px 0 0; font: 500 clamp(var(--px15, 15px), calc(var(--w) * 0.037), 18px)/1.95 var(--mono); white-space: pre-wrap; overflow-wrap: anywhere; color: var(--soft); }
.dk .dk-of-about, .dk .about-part { display: block; padding: 0; border: 0; }
.dk .about-part[hidden] { display: none; }
.dk .about-part > h3 { margin: 0 0 0.45em; font: 750 clamp(28px, calc(var(--w) * 0.042), 44px)/1 var(--head); }
.dk .about-part p { max-width: none; margin: 0; }
.dk .about-part > :not(h3) + :not(h3) { margin-top: 16px; }
.dk .about-part :is(.about-reasons, .about-sources, .about-files) { gap: calc(var(--h) * 0.03) calc(var(--w) * 0.035); }
.dk .about-part :is(button, a.button) { min-height: 42px; border-radius: 0; box-shadow: none; }
.dk .about-trust { grid-template-columns: minmax(0, 1fr); gap: calc(var(--h) * 0.04); }
.dk .about-trust > div { padding-top: calc(var(--h) * 0.03); border-top: 1px solid var(--rule); }
.dk .about-trust dt b { font: 700 1.5em/1 var(--head); }
.dk .about-head .actions { display: none; }

/* ---- versions of the game ---- */
.dk-prints { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); grid-template-rows: minmax(0, 1fr) auto auto; gap: calc(var(--h) * 0.018) calc(var(--w) * 0.018); height: 100%; }
.dk .mv-printer { display: grid; grid-template-rows: subgrid; grid-row: span 3; gap: inherit; min-height: 0; }
.dk .mv-sheet { min-height: 0; padding: 12px 15px; box-shadow: var(--print-lift); filter: sepia(0.22) brightness(0.84); }
.dk[data-style=place] .mv-sheet { filter: brightness(0.78); }
.dk .mv-sheet.of-photo { padding: 0; border: 0; }
.dk .mv-sheet.of-photo img { height: 100%; object-fit: contain; }
.dk .mv-printer h3 { margin: 0; font: 600 clamp(var(--px15, 15px), calc(var(--w) * 0.0162), var(--px17, 17px))/1.15 var(--sans); color: var(--soft); }
.dk .mv-read { margin: 0; }
.dk .mv-read b { font: 750 clamp(18px, calc(var(--w) * 0.0235), 25px)/1 var(--head); overflow-wrap: normal; }
.dk .mv-list { columns: auto; padding: 0; background: none; box-shadow: none; }
.dk .mv-list section { padding-bottom: 10px; }
.dk .mv-row { grid-template-columns: min(40%, 6.9rem) minmax(0, 1fr); margin: 0; padding: 6px 0 6px 11px; }
.dk .mv-row :is(time, b) { font-size: var(--px15, 15px); }
.dk .dk-side .side-top { display: grid; gap: 8px; padding: 0; }
.dk .dk-side .side-top p { display: flex; gap: 12px; color: var(--soft); }
.dk .dk-side .side-lead { font-size: 1.1em; }
.dk .dk-side .rows { display: grid; gap: 4px; }

/* ---- the changes day by day ---- */
.dk .mm-by-day .groups { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 calc(var(--h) * 0.03); padding: 0; border: 0; }
.dk .mm-by-day .groups button { display: inline-flex; align-items: center; min-height: 38px; padding: 0 14px; border: 1.5px solid var(--edge); border-radius: 0; background: none; color: var(--ink); font-size: var(--px15, 15px); box-shadow: none; }

.dk .mm-by-day .groups button[aria-pressed=true] { background: var(--strong); color: var(--strong-on); }
.dk .mm-day { grid-template-columns: calc(var(--w) * 0.17) minmax(0, 1fr); }
.dk .mm-day > h3 { padding-top: 12px; font: 500 1em/1.38 var(--sans); }
.dk .up-row { grid-template-columns: minmax(0, 1fr) auto; align-items: baseline; gap: 2px 18px; padding: 12px 34px 12px 0; box-shadow: none; color: var(--ink); font-size: 1em; font-weight: 400; }
.dk .up-row .what { font-weight: 400; }
.dk .up-row .when { font-size: var(--px15, 15px); }
.dk .up-row::after { top: 1.1rem; }
.dk .mm-beside { position: static; gap: 1em; }
.dk .news-journal h3:first-child { display: none; }
.dk .fold > summary { min-height: 32px; align-content: center; }

/* ---- the whole chat, its pictures, its search and the map of its subjects ---- */
.dk .msgs { min-height: 0; padding: 0; background: none; }
.dk .msgs-side { display: flex; flex-direction: column; gap: 1em; }
.dk .msgs-side > * { flex: none; }
.dk .msgs-side > .tk-said { order: 9; }
.dk .msgs-side .tk-top { display: grid; gap: 10px; min-height: max-content; margin: 0; padding: 0; background: none; container-type: normal; }
.dk .msgs-side .tk-top > h2 { font: 750 clamp(26px, calc(var(--w) * 0.088), 44px)/1 var(--head); white-space: normal; }
.dk .msgs-side .talk-tabs { flex-wrap: wrap; gap: 0 14px; }
.dk .msgs-side .talk-tabs button[role=tab] { min-height: 36px; margin: 0; padding: 0; border: 0; background: none; color: var(--soft); font-size: var(--px15, 15px); letter-spacing: 0; }
.dk .msgs-side .talk-tabs [role=tab][aria-selected=true] { color: var(--ink); }
.dk .msgs-side .talk-tabs [aria-selected=true]::after { left: 0; right: 0; height: 3px; }
.dk .msgs-side .tk-find { flex: none; margin: 0; }
.dk .msgs-side .tk-find button { display: block; }
.dk .msgs-side .tk-find input { height: 40px; border: 1.5px solid var(--edge); background: transparent; box-shadow: none; color: var(--ink); }
.dk .msgs-side .mo-notes, .dk .msgs-side .mo-note { display: none; }
.dk .msgs-side .mo-years button { padding-left: 2px; font: 600 var(--px15, 15px)/1 var(--head); letter-spacing: 0; }
.dk .msgs-side .mo-years :is(.tight, .long) { display: none; }
.dk .msgs-side .mo-years .brief { display: inline; }
@media (max-width: 1600px), (max-height: 800px) { .dk .msgs-side .talk-tabs { display: grid; grid-template-columns: repeat(2, max-content); justify-content: start; } .rm.dk[data-style]:not([data-phone]) .msgs-side .tk-top .talk-tabs { gap: 2px 26px; } .dk .msgs-side .talk-tabs button[role=tab] { justify-self: start; min-height: 32px; } }
.dk .msgs-side .time-foot { font-size: var(--px15, 15px); }
.dk .msgs-side .time-foot > .note { flex-basis: 100%; }
.dk .msgs-side .sieve-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 12px; }
.dk .msgs-side .sieve-row > :only-child, .dk .msgs-side .sieve-row > .choose:first-child:nth-last-child(odd), .dk .msgs-side .sieve-row > .check { grid-column: 1 / -1; }
.dk .msgs-side .choose { display: grid; gap: 2px; min-width: 0; }
.dk .msgs-side select { background: #1b1711; color-scheme: dark; color: #fff7e8; border: 1.5px solid var(--edge); border-radius: 0; }
.dk[data-style=place] .msgs-side select { background: #12181b; }
.dk .talk-sum { margin: 0; font-size: 1em; }
.dk .talk-wait { display: grid; place-items: center; height: calc(var(--h) * 0.9); margin: 0; font: 700 clamp(24px, calc(var(--w) * 0.034), 38px)/1.1 var(--head); color: var(--soft); }
.dk .talk-rows, .dk .hits { grid-template-columns: minmax(0, 1fr); gap: 0; }
.dk .msgs :is(.talk-row, .hit) { border: 0; border-top: 1px solid var(--rule); border-radius: 0; background: none; box-shadow: none; padding: 13px 4px; }
.dk .talk-rows > li:first-child .talk-row, .dk .hits > li:first-child .hit { border-top: 0; padding-top: 2px; }

.dk .talk-rows { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: calc(var(--w) * 0.045); }
.dk .talk-rows > li { display: grid; }
.dk .talk-rows > li:nth-child(2) .talk-row { border-top: 0; padding-top: 2px; }
.dk .talk-row { display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: auto 1fr auto; align-items: start; align-content: start; gap: 6px; }
.dk .talk-row .row-day { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 10px; }
.dk .talk-row .row-pics { grid-column: 1; grid-row: auto; }
.dk .talk-row .row-pics:empty { display: none; }
.dk .talk-row .row-pics img { height: calc(var(--h) * 0.13); width: auto; max-width: 31%; }
.dk .talk-row .row-sums { grid-column: 1; display: flex; flex-wrap: wrap; gap: 2px 14px; text-align: left; }
.dk .talk-more { width: 100%; min-height: 46px; margin-top: 14px; border-radius: 0; }
.dk .wall-tiles { grid-template-columns: repeat(5, minmax(0, 1fr)); gap: calc(var(--w) * 0.014); }
@media (max-width: 1600px), (max-height: 800px) { .dk .wall-tiles { grid-template-columns: repeat(4, minmax(0, 1fr)); } .dk .wall-tile.wall-tile img { height: calc(var(--h) * 0.25); } }
.dk .wall-tile { border: 0; border-radius: 0; background: var(--print); color: var(--print-ink); --soft: var(--print-soft); --ink: var(--print-ink); box-shadow: var(--print-lift); padding: 6px 6px 0; }
.dk .wall-tile img { height: calc(var(--h) * 0.2); object-fit: contain; background: #0b0c0c; }
.dk .wall-tile > span { min-height: 28px; font-size: var(--px15, 15px); }
.dk #page-title ~ *, .dk .wall-month.wall-month { background: none; }
.dk .wall-month.wall-month { align-content: start; padding: 0 4px 8px; }
.dk .wall-month b { font-size: clamp(22px, calc(var(--w) * 0.03), 34px); overflow-wrap: anywhere; }
.dk .wall-month span { font-size: var(--px15, 15px); }
.dk-of-subjects .dk-big { padding: 0; overflow: hidden; }
#page .dk .view-map, #page .dk .subjects, #page .dk .subject-map { display: block; height: 100%; min-height: 0; border: 0; }
.dk .subject-map { --tall: var(--h); background: transparent; }
.dk .subject-side { max-height: none; padding: 0; border: 0; overflow: visible; background: none; }
.dk .msgs-side .hit { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 6px 12px; padding: 0; border: 0; }
.dk .msgs-side .hit-text { grid-column: 1 / -1; }
.dk .subject-side .subject-list button { justify-content: space-between; }
.dk .subject-side .num { margin-left: auto; }
.dk .msgs-side .firsthit { display: grid; gap: 8px; padding: 0; background: none; border: 0; }

.dk[data-style=place] .dk-prints .mv-sheet:not(.of-photo) {
  background-image: url("__grain__");
  background-size: 100% 100%;
  background-blend-mode: multiply;
  filter: drop-shadow(2px 5px 4px #040606cc);
}
.dk[data-style=place] .dk-prints .mv-printer:nth-child(2n) .mv-sheet:not(.of-photo) { background-position: 50% 62%; background-size: 111% 107% }

.dk[data-style=place] .dk-prints .mv-sheet:not(.of-photo) { background-color:#524c40; color:#fff8dc }
.dk[data-style=place] .dk-prints .mv-sheet pre { -webkit-text-stroke:.46px currentColor }
.dk[data-style=place] .dk-prints .mv-bits path:not(.blank) { fill:#ffecc9 }
.dk[data-style=place] .dk-prints .mv-bits .blank { fill:none; stroke:#b1a991 }

/* A short result and a pair of choices share the conversation room. */
.dk .dk-big .msgs:has(> .talk-empty:only-child),
.dk .dk-big .view-link:has(> .link-box:only-child) {
  display: grid;
  align-content: safe center;
  min-height: 100%;
}
.dk .dk-big .talk-empty:only-child {
  justify-items: center;
  gap: 1em;
  text-align: center;
  font: 650 clamp(32px, 3vw, 60px)/1.12 var(--head);
}
.dk .dk-big .talk-empty:only-child > p {
  max-width: 24ch;
  color: var(--ink);
  font: inherit;
  overflow-wrap: anywhere;
  text-wrap: balance;
}
.dk .dk-big .talk-empty:only-child button,
.dk .link-slot > button {
  min-height: 2.6em;
  height: auto;
  padding: .6em 1em;
  font: 650 clamp(19px, 1.3vw, 26px)/1.2 var(--sans);
  color: var(--strong-on);
  background: var(--strong);
}
.dk .dk-big .talk-empty:only-child button:hover:where(:not([data-selection])),
.dk .link-slot > button:hover:where(:not([data-selection])) { text-decoration: underline; text-underline-offset: .2em; }
.dk .view-link .link-box { max-width: none; gap: clamp(22px, 2vw, 40px); }
.dk .view-link .link-box > p {
  color: var(--ink);
  font: 600 clamp(22px, 1.72vw, 34px)/1.25 var(--sans);
  text-wrap: balance;
}
.dk .link-slots { grid-template-columns: 1fr; gap: clamp(14px, 1.3vw, 26px); }
.dk .link-slot {
  padding: clamp(12px, 1.3vw, 26px) 0;
  gap: clamp(10px, .9vw, 18px);
  border: 0;
  border-top: 2px solid var(--rule);
  background: none;
}
.dk .link-slot .link-letter { font: 700 clamp(30px, 2.4vw, 46px)/1 var(--head); width: 1.4em; height: 1.4em; }
.dk .link-slot input[type=text] {
  background: transparent;
  color: var(--ink);
  border: 2px solid var(--edge);
  height: clamp(52px, 3.4vw, 66px);
  padding: 0 .65em;
  font: 500 clamp(var(--px16, 16px), 1.17vw, 23px)/1.2 var(--sans);
}
.dk .link-slot input::placeholder { color: var(--soft); opacity: 1; }
.dk .view-link .link-answer { margin-top: 1em; }

@media (min-width: 1640px) and (min-height: 920px) {
  .dk-of-talks:has(.view-link, .view-q > .talk-empty) .msgs-side {
    & .tk-top { gap: 22px; }
    & .tk-top > h2 { font-size: 46px; line-height: 1.04; text-wrap: balance; }
    & .talk-tabs { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0; }
    & .talk-tabs button[role=tab] {
      display: flex;
      justify-content: start;
      text-align: left;
      min-height: 54px;
      font: 640 27px/1.12 var(--sans);
      border-top: 1px solid var(--rule);
      white-space: normal;
    }
    & .talk-tabs button[role=tab]:hover:where(:not([data-selection])) { color: var(--ink); text-decoration: underline; }
    & .tk-find { display: grid; grid-template-columns: minmax(0,1fr); gap: 10px; }
    & .tk-find input { height: 58px; font-size: 23px; padding-inline: 12px; }
    & .tk-find button { min-height: 54px; font: 650 24px/1.2 var(--sans); }
  }
}

/* The wall includes two sockets for year keys. In the pair chooser the rail continues without keys. */
.dk-of-talks[data-style=place]:has(.of-link) .rm-back::after {
  content: '';
  position: absolute;
  inset: 0;
  background: url("__chatWall__") center / 100% 100% no-repeat;
  clip-path: inset(69.8% 67.5% 22.2% 22.6%);
  transform: translateX(-11.5%);
  pointer-events: none;
}

.dk-of-versions .dk-side:has(> .dk-years) {
  grid-template-rows: auto auto auto minmax(0, 1fr);
  min-height: 0; align-content: stretch; gap: .4em; overflow: clip; padding-block-end: 4px;
}
.dk-of-versions .dk-side:has(> .dk-years) .mv-release-title { min-height: 3.75em; }
.dk .dk-years { display: grid; grid-template-rows: minmax(0, 1fr) auto; min-height: 0; min-width: 0; }
.dk .dk-years .mv-list {
  position: relative; min-width: 0; height: 100%; min-height: 0; overflow: hidden;
  column-count: 1; column-fill: auto; column-gap: 24px; scroll-behavior: auto;
}
.dk .dk-years .mv-list section, .dk .dk-years .mv-list ul { display: block; break-inside: auto; }
.dk .dk-years .mv-list li, .dk .dk-years .mv-more { break-inside: avoid; }
.dk .mv-turn { display: flex; align-items: center; justify-content: center; gap: .8em; font-variant-numeric: tabular-nums; }
.dk .dk-side .mv-turn button {
  font: 700 32px/1 var(--sans); width: 50px; min-height: 44px; padding: 0;
  border: 1px solid var(--edge); border-radius: 4px; background: none; color: inherit; cursor: pointer;
}
.dk .mv-turn button:disabled { visibility: hidden; }
\r
.dk .tie-row .tie-pic { background: none; }\r
.dk .tie-row .tie-pic .thumb { background: none; }\r
.dk .tie-row .tie-pic .thumb img { background: none; }\r
}`;_("desk",W.replace("__grain__",b["office-map-sheet"]).replace("__chatWall__",b["place-m8-back-dark"]));var M={ties:["k6","m12"],versions:["k1","m7"],theories:["k2","m6"],habits:["k2","m6"],check:["k4","m13"],sent:["k1","m14"],compare:["k2","m3"],about:["k5","m9"],talks:["k1","m8"],pictures:["k6","m13"],subjects:["k4","m11"],changes:["k1","m7"]},N=[1920,900],re=.62,de=.5,I=4,m=()=>document.getElementById("page"),D=()=>q()==="place",v={},F=new Map,y=null,oe=()=>document.getElementById("bar")?.offsetHeight||60,ne=e=>!P()&&innerWidth>innerHeight&&$(M[e][Number(D())])&&Math.min((m().clientWidth||innerWidth)/N[0],(innerHeight-oe())/N[1])>=re,z=e=>{let t=e.scrollHeight-e.clientHeight;e.toggleAttribute("data-up",e.scrollTop>I),e.toggleAttribute("data-down",t-e.scrollTop>I)};function se(e){let t=c("div",{class:`dk-${e}`,"data-holder":e}),o=new ResizeObserver(()=>{z(t),t.closest(".dk-of-about, .dk-of-subjects, .dk-of-changes, .dk-of-theories, .dk-of-ties, .dk-of-compare, .dk-of-talks, .dk-of-check, .dk-of-sent, .dk-of-pictures, .dk-of-habits")&&T(t),t.isConnected&&t.querySelectorAll(".ropes").forEach(a=>a.parentElement.wire?.())});return t.addEventListener("scroll",()=>z(t),{passive:!0}),o.observe(t),Object.assign(t,{fill(a){o.disconnect(),o.observe(t),t.replaceChildren(...a),a.forEach(r=>r.nodeType===1&&o.observe(r))}})}function pe({root:e,box:t},o){let a=Math.round(o*de),r=t.clientHeight,n=a<r;return e.classList.toggle("low",n),n?a:r}function le(e){if(v[e])return v[e];let[t,o]=M[e],a=Object.fromEntries(["big","side","large","steps","prev","next","back"].map(i=>[i,["big","side"].includes(i)?se(i):c("div",{class:`dk-key dk-${i}`})])),r=()=>{let i=[{on:["words"],node:a.side},{on:["picture"],node:a.big}];return[...a.big.querySelector("#page-title")?i.reverse():i,...["large","steps","prev","next","back"].filter(d=>e!=="talks"||a[d].childElementCount).map(d=>({on:[["prev","next"].includes(d)?`turn-${d}`:d],node:a[d]}))]},n=H(`desk-${e}`,{box:m(),lay:r,high:pe,borrow:{office:t,place:o}});return n.root.classList.add("dk",`dk-of-${e}`),n.root.addEventListener("wheel",i=>{i.ctrlKey||i.composedPath().some(d=>d.matches?.(".rm-page"))||a.big.scrollBy({top:i.deltaY})},{passive:!0}),v[e]={scene:n,lay:r,parts:a,root:n.root}}var K=(e,t)=>{if(!t)return[];let o=B(e,t[1],t[0]);return t[1].next&&(o.dataset.next=t[1].next),[o]};function He(e,{big:t,side:o,back:a,prev:r,next:n,large:i,steps:d,spot:k="",kind:x="",backId:X=""}){let f=le(e),{parts:s,root:l}=f,Y=`${e}/${k}`,j=l.dataset.spot;j&&l.isConnected&&F.set(j,[s.big.scrollTop,s.side.scrollTop]),l.dataset.spot=Y,l.dataset.kind=x,s.big.fill([t].flat().filter(Boolean)),s.side.fill([o].flat().filter(Boolean)),s.back.replaceChildren(Object.assign(L(a[1],a[0]),{id:X})),s.large.replaceChildren(...K("plate-large",i)),s.steps.replaceChildren(...K("plate-steps",d));let Z=!D()&&["ties","theories"].includes(e);for(let[h,g]of[["prev",r],["next",n]]){let E=`plate-${h}`;s[h].replaceChildren(...g?.[0]?[Z?w(h,g[1],E):O(E,g[0],g[1],h)]:[])}return l.onclick=h=>h.composedPath().some(g=>g.matches?.(".rm-page, .lf-foot"))||s.back.querySelector(".pl").click(),y={name:e,root:l,turn:{ArrowLeft:r?.[1],ArrowRight:n?.[1]}},requestAnimationFrame(()=>ce(e)),f.scene.lay(f.lay),f.scene.settle(),l}function ce(e){let{parts:t,root:o}=v[e],[a,r]=F.get(o.dataset.spot)||[0,0];t.big.scrollTop=a,t.side.scrollTop=r,[t.big,t.side].forEach(z)}addEventListener("keydown",e=>{let t=y?.root.isConnected&&y.turn[e.key];!t||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!document.getElementById("card").hidden||e.target.closest?.("input, select, textarea, canvas, [role=tablist], dialog, pre")||(e.preventDefault(),t())});var he={ties:()=>"ties",theories:()=>"theories",check:()=>"check",sent:()=>"sent",compare:()=>"compare",about:()=>"about",news:()=>document.querySelector("#page :is(.dk-of-versions, .mv)")&&"versions"||document.querySelector("#page :is(.dk-of-changes, .mm-stream)")&&"changes",messages:()=>m().querySelector(".msgs:is(.view-all, .view-q, .view-link, .view-pictures, .view-map)")&&"talks"},G=()=>{let{page:e}=m().dataset,t=he[e]?.();t&&m().childElementCount&&ne(t)!==!!m().querySelector(".rm.dk")&&R(e)};addEventListener("resize",G);S(()=>setTimeout(G));export{xe as a,ne as b,He as c,ce as d};
