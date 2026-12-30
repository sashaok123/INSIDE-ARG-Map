import{_46_b as _,_46_c as q,_46_d as m}from"./shared-24ce812c.js";import{_47_b as C}from"./shared-24ce812c.js";import{h as z,m as j}from"./chunk-f432b061.js";import{_31_a as E}from"./app-24ce812c.js";import{_16_a as v,_16_b as y}from"./app-24ce812c.js";import{_10_ja as w}from"./app-24ce812c.js";import{_3_u as k}from"./app-24ce812c.js";import{_14_g as u}from"./app-24ce812c.js";import{_15_g as g}from"./app-24ce812c.js";var S=`@layer parts{/* The pages that lie on the things of a borrowed room (desk.js). Everything here is measured by the carrier (--w, --h of room.js), so it keeps its shape in every window. */\r
#page .sheet-page:has(> .rm.dk) { display: block; container-type: normal; max-width: none; min-height: 0; margin: 0; padding: 0; background: none; box-shadow: none; }\r
.dk { font-family: var(--sans); }\r
.rm.dk.low { display: grid; align-content: center; min-height: var(--room, 100%); background: #050505; }\r
.dk.low > .rm-run { mask: linear-gradient(transparent, #000 36px calc(100% - 36px), transparent); }\r
.dk :is(.dk-big, .dk-side) { box-sizing: border-box; height: 100%; overflow: hidden auto; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: color-mix(in srgb, var(--ink) 42%, transparent) transparent; font-size: var(--read); line-height: 1.42; --read: clamp(15px, calc(var(--w) * 0.037), 18px); }\r
.dk .dk-big { --read: clamp(15px, calc(var(--w) * 0.0185), 18px); padding: calc(var(--h) * 0.03) calc(var(--w) * 0.022); }\r
.dk .dk-side { display: grid; align-content: start; gap: 0.8em; padding: 2px 6px 14px 2px; }\r
.dk [data-down] { mask: linear-gradient(#000 calc(100% - 44px), transparent); }\r
.dk [data-up] { mask: linear-gradient(transparent, #000 34px); }\r
.dk [data-up][data-down] { mask: linear-gradient(transparent, #000 34px calc(100% - 44px), transparent); }\r
.dk .dk-side > * { min-width: 0; }\r
.dk .dk-side[data-down], .dk .dk-big[data-down] { mask: none; }\r
.dk-of-about .dk-big .about-sources p { color: var(--ink); }\r
.dk-of-about .dk-big .about-sources { row-gap: 0.75em; }\r
.dk-of-about .dk-big .about-part > :not(h3) + :not(h3) { margin-top: 8px; }\r
.dk-of-theories .dk-side .dk-weights li { min-height: 0; }\r
.dk-of-theories .dk-side { gap: 0.3em; line-height: 1.22; font-size: clamp(15px, calc(var(--w) * 0.033), 17px); }\r
.dk-of-theories .dk-side :is(p, h3) { margin-block: 0; }\r
.dk-of-theories .dk-side .dk-line { min-height: 28px; padding-block: 0.23em; }\r
.dk-of-theories .dk-side .page-head { gap: 0.3em; }\r
.dk-of-theories .dk-side .dk-weights { gap: 3px; }\r
.dk-of-theories .dk-side .dk-weights p { font-size: 15px; }\r
.dk-of-theories .dk-side .page-head h2 { font-size: 2em; }\r
.dk-of-theories .dk-side .dk-weights li { gap: 0 0.4em; }\r
.dk-of-theories .dk-side .dk-weights p { line-height: 1.16; }\r
.dk-of-theories .dk-side .page-head .said { line-height: 1.2; }\r
.dk-of-theories .dk-side section:has(.dk-line) { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 1em; }\r
.dk-of-theories .dk-side section:has(.dk-line) h3 { grid-column: 1 / -1; }\r
.dk .dk-side :is(p, ul, ol, h3, h4) { margin: 0; }\r
.dk .dk-side h2 { margin: 0; font: 750 clamp(26px, calc(var(--w) * 0.088), 44px)/1 var(--head); text-wrap: balance; overflow-wrap: anywhere; }\r
.dk .dk-side h2:focus:not(:focus-visible) { outline: 0; }\r
.dk .dk-side h3 { font: 700 clamp(19px, calc(var(--w) * 0.05), 25px)/1.1 var(--head); }\r
.dk .page-head { display: grid; gap: 0.7em; margin: 0; padding: 0; }\r
.dk .page-head .said { max-width: none; margin: 0; font-size: 1em; color: var(--ink); }\r
.dk :is(.note, .meta, .label, small) { font-size: max(15px, 0.88em); color: var(--soft); }\r
.dk .dk-side :where(button, .button):where(:not(.plain, .find-row, .months button)) { min-height: 38px; border-radius: 0; box-shadow: none; font-size: max(15px, 0.94em); }\r
.dk .dk-side :where(button, .button):where(:not(.plain, .strong, .solid, .dk-line, .find-row, .months button)) { border: 1.5px solid var(--edge); background: none; color: var(--ink); }\r
.dk .dk-side :where(button, .button):where(:not(.plain, .strong, .solid, .dk-line, .find-row, .months button)):hover { background: var(--page3); }\r
.dk .dk-side :where(button:not(.months button))[aria-pressed=true] { border: 1.5px solid var(--strong); background: var(--strong); color: var(--strong-on); }\r
.dk .actions { display: flex; flex-wrap: wrap; gap: 8px; }\r
.dk :is(input:not([type=checkbox], [type=range], [type=color]), select) { box-sizing: border-box; width: 100%; max-width: 100%; min-height: 40px; }\r
.dk :focus-visible { outline: 3px solid var(--ink); outline-offset: 2px; }\r
\r
/* the plates */\r
.dk-key { height: 100%; }\r
.dk .pl { min-height: 32px; padding: 0 4%; font: 650 clamp(18px, min(calc(var(--h) * 0.52), calc(var(--w) * 0.105)), 30px)/1 var(--head); letter-spacing: 0.01em; }\r
.dk [data-on=steps] .pl { font-size: clamp(17px, min(calc(var(--h) * 0.52), calc(var(--w) * 0.078)), 30px); }\r
.dk .pl svg { width: auto; height: clamp(17px, calc(var(--h) * 0.52), 34px); fill: none; stroke: currentColor; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }\r
.dk .pl:disabled { opacity: 0.32; background: none; cursor: default; }\r
.dk .pl:focus-visible { outline: 3px solid #fff; outline-offset: -3px; }\r
\r
/* a print: paper in the light of the lamp in the office, a slide with a thin edge in the place */\r
.dk { --print: #cfc3a9; --print-ink: #17120c; --print-soft: #3a3024; --print-lift: 0 1px 0 rgb(255 246 222 / 0.35) inset, 0 7px 15px rgb(0 0 0 / 0.55); }\r
.dk[data-style=place] { --print: rgb(214 232 240 / 0.09); --print-ink: #eef2f1; --print-soft: #cdd6d6; --print-lift: 0 0 0 1px rgb(222 236 242 / 0.28), 0 8px 18px rgb(0 0 0 / 0.5); }\r
.dk .dk-print { background: var(--print); color: var(--print-ink); --ink: var(--print-ink); --soft: var(--print-soft); --faint: var(--print-soft); box-shadow: var(--print-lift); border: 0; border-radius: 0; }\r
\r
/* ---- how the finds are connected ---- */\r
.dk .tie-choose, .dk .tie-row { margin: 0; padding: 0; }\r
.dk-of-ties .tie-starts { position: relative; height: 100%; }\r
.dk .tie-starts > h3 { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }\r
.dk .tie-row { height: 100%; }\r
.dk .tie-row > ul { grid-template: repeat(2, minmax(0, 1fr)) / repeat(2, minmax(0, 1fr)); align-items: stretch; gap: calc(var(--h) * 0.05) calc(var(--w) * 0.05); height: 100%; box-sizing: border-box; padding: calc(var(--h) * 0.025) calc(var(--w) * 0.012) 0; }\r
.dk .tie-row li, .dk .tie-row li:nth-child(even) { margin: 0; min-height: 0; overflow: hidden; }\r
.dk .tie-row li { display: grid; grid-template-rows: minmax(0, 1fr); }\r
.dk .tie-row .tie-card { grid-template: minmax(0, 1fr) / minmax(0, 0.8fr) minmax(0, 1fr); height: 100%; overflow: hidden; padding: calc(var(--h) * 0.018); }\r
.dk .tie-row :is(.tie-pic, li:nth-child(even) .tie-pic) { height: 100%; min-height: 0; border: 0; }\r
.dk .tie-row .tie-text { align-content: center; gap: 3px; min-height: 0; padding: 0 2px 0 14px; }\r
.dk .tie-row li:nth-child(odd) .tie-text { padding-right: 16px; }\r
.dk .tie-row .tie-text b { font-size: clamp(19px, calc(var(--w) * 0.026), 25px); }\r
.dk .tie-row .tie-said { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 5; overflow: hidden; font-size: clamp(15px, calc(var(--w) * 0.0172), 16px); line-height: 1.3; }\r
.dk .tie-card, .dk .tie-card:hover { background: var(--print); color: var(--print-ink); --paper-soft: var(--print-soft); box-shadow: var(--print-lift); }\r
.dk .dk-side .tie-card, .dk .dk-side .tie-card:hover { grid-template-columns: 84px minmax(0, 1fr); border: 0; background: var(--page2); box-shadow: none; }\r
.dk .dk-side .tie-card:hover { background: var(--page3); }\r
.dk .dk-side .tie-pic { min-height: 74px; }\r
.dk .dk-side .tie-text { padding: 7px 10px 9px; }\r
.dk .dk-side .tie-text b { font-size: 1em; }\r
.dk .dk-side .tie-text .tie-said { display: none; }\r
.dk .tie-search { max-width: none; }\r
.dk .tie-search label { font-size: clamp(19px, calc(var(--w) * 0.05), 25px); }\r
.dk .tie-search input { height: 48px; padding: 0 12px; border: 1.5px solid var(--edge); background: transparent; box-shadow: none; color: var(--ink); }\r
.dk .tie-search .note { padding: 0; background: none; }\r
.tie-paper { display: grid; gap: 1em; }\r
.tie-paper .said { margin: 0; font-size: 1.08em; line-height: 1.42; color: var(--ink); }\r
.dk .tie-paper .tie-back { max-width: none; background: none; }\r
.dk .dk-side ul, .dk .dk-side ol { gap: 8px; }\r
.dk .dk-side summary { padding: 0; background: none; }\r
.dk .dk-side .tie-part { gap: 10px; }\r
.dk .dk-side .tie-part > h3 { font-size: clamp(19px, calc(var(--w) * 0.05), 25px); }\r
.dk .dk-side :is(.tie-also, .tie-way) :is(ul, ol) { grid-template-columns: minmax(0, 1fr); padding: 0; }\r
.dk .tie-board { --sides: 1; display: grid; grid-template: 'before now after' minmax(100%, auto) / minmax(0, 0.94fr) minmax(0, 1.42fr) minmax(0, 0.94fr); gap: calc(var(--w) * 0.045); height: 100%; min-height: 0; padding: 0; }\r
.dk .tie-board > .tie-now { align-self: center; margin: 0; padding: 0; }\r
.dk .tie-board .tie-core { display: grid; justify-items: center; gap: calc(var(--h) * 0.022); background: none; outline: 0; box-shadow: none; }\r
.dk .tie-board .tie-core h2 { margin: 0; font: 750 clamp(24px, calc(var(--w) * 0.04), 40px)/1 var(--head); text-align: center; text-wrap: balance; }\r
.dk .tie-board .tie-core > .meta { justify-content: center; }\r
.dk .tie-board .tie-shot { width: 100%; min-height: 0; padding: calc(var(--h) * 0.018); border: 0; cursor: pointer; }\r
.dk .tie-board .tie-shot img { width: 100%; height: auto; max-height: calc(var(--h) * 0.66); object-fit: contain; }\r
.dk .tie-board .tie-shot q { display: block; padding: 1.4em 0.8em; quotes: none; font: 500 1.1em/1.4 var(--mono); overflow-wrap: anywhere; }\r
.dk .tie-board > .tie-part { align-content: center; gap: calc(var(--h) * 0.02); padding: 0; }\r
.dk .tie-board .tie-part > h3 { font-size: clamp(18px, calc(var(--w) * 0.025), 24px); }\r
.dk .tie-board .tie-part ul { gap: calc(var(--h) * 0.03); }\r
.dk .tie-board .tie-part ul > li:nth-child(even) { margin: 0; }\r
.dk .tie-board .tie-card { grid-template-columns: minmax(0, 0.62fr) minmax(0, 1fr); }\r
.dk .tie-board .tie-pic { min-height: calc(var(--h) * 0.19); border: 0; }\r
.dk .tie-board .tie-text { align-content: center; padding: 6px 8px 7px 11px; }\r
.dk .tie-board .tie-text b { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 4; overflow: hidden; font-size: clamp(15px, calc(var(--w) * 0.0178), 17px); line-height: 1.16; }\r
@media (max-width: 1600px), (max-height: 800px) { .dk .tie-row .tie-said { display: none; } .dk .tie-row .tie-card { grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); } .dk .tie-board { grid-template-columns: minmax(0, 1.1fr) minmax(0, 1.25fr) minmax(0, 1.1fr); gap: calc(var(--w) * 0.035); } .dk .tie-board .tie-card { grid-template-columns: minmax(0, 0.4fr) minmax(0, 1fr); } .dk .tie-board .tie-text { padding: 4px 3px 5px 7px; } }\r
.dk .tie-board .tie-before .tie-text { padding-right: 15px; }\r
.dk .tie-board .tie-after .tie-pic { min-width: 0; }\r
.dk .tie-board .tie-text :is(.tie-said, .meta) { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }\r
.dk .tie-board .tie-part > .tie-none { padding: 0; background: none; color: var(--soft); }\r
.dk .tie-board summary { min-height: 34px; padding: 0; background: none; font-size: 15px; }\r
.tie-most { display: grid; gap: 8px; }\r
.dk .dk-side .tie-most ol { gap: 0; }\r
.dk .dk-line { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: baseline; gap: 12px; width: 100%; min-height: 34px; padding: 6px 0; border: 0; border-top: 1px solid var(--rule); border-radius: 0; background: none; color: var(--ink); font: 500 1em/1.25 var(--sans); text-align: left; white-space: normal; box-shadow: none; }\r
.dk .dk-line:hover span { text-decoration: underline; text-underline-offset: 0.16em; }\r
.dk .dk-line em { font-style: normal; font-variant-numeric: tabular-nums; color: var(--soft); }\r
.dk .dk-line[aria-current=true] { font-weight: 700; }\r
\r
/* ---- ideas about the symbols: slides on the light table ---- */\r
.dk .dk-cloth { background: none; min-height: 100%; }\r
.dk-ideas { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: calc(var(--h) * 0.022) calc(var(--w) * 0.014); }\r
.dk .dk-ideas .theory { min-height: calc(var(--h) * 0.297); background: none; box-shadow: none; }\r
.dk .dk-ideas .theory:hover { background: var(--page3); transform: none; }\r
.dk .dk-ideas .theory-pic { flex: none; height: calc(var(--h) * 0.18); padding: 0; background: none; border: 0; }\r
.dk .dk-ideas .theory-name { display: flex; gap: 7px; padding: 6px 2px 0; border-top: 4px solid var(--weight); }\r
.dk .dk-ideas .theory-name > b { font-size: clamp(15px, calc(var(--w) * 0.0162), 16px); font-weight: 600; line-height: 1.1; }\r
.dk .dk-habits { --weight: var(--soft); }\r
.dk-tally { display: grid; align-content: center; gap: 0; height: calc(var(--h) * 0.18); padding-left: 8%; font: 700 calc(var(--h) * 0.036)/1.1 var(--head); color: var(--soft); }\r
.dk-tally b { font-size: 1.25em; color: var(--ink); }\r
@media (max-width: 1600px), (max-height: 800px) { .dk-ideas { grid-template-columns: repeat(3, minmax(0, 1fr)); } .dk .dk-ideas .theory { min-height: calc(var(--h) * 0.462); } .dk .dk-ideas :is(.theory-pic, .dk-tally) { height: calc(var(--h) * 0.315); } }\r
.dk .dk-weights { display: grid; gap: 10px; }\r
.dk-weights li { display: grid; grid-template-columns: 14px minmax(0, 1fr) auto; align-items: baseline; gap: 2px 10px; }\r
.dk-weights i { width: 14px; height: 14px; background: var(--weight); }\r
.dk-weights b { font: 700 clamp(18px, calc(var(--w) * 0.046), 23px)/1.1 var(--head); }\r
.dk-weights p { grid-column: 2 / -1; }\r
.dk-of-theories .theory-big { grid-template-rows: minmax(0, 1fr) auto auto; gap: calc(var(--h) * 0.02); height: calc(var(--h) * 0.94); }\r
.dk-of-theories .theory-stage { padding: 0; }\r
.dk-of-theories .theory-big.high { grid-template: 'pic .' minmax(0, 1fr) 'pic words' auto 'pic paint' auto 'pic .' minmax(0, 1fr) / minmax(0, 1.12fr) minmax(0, 1fr); gap: calc(var(--h) * 0.03) calc(var(--w) * 0.04); height: calc(var(--h) * 0.94); }\r
.dk-of-theories .high > .theory-stage { grid-area: pic; }\r
.dk-of-theories .theory-big.high > .theory-under { grid-area: words; text-align: left; font-size: clamp(16px, calc(var(--w) * 0.024), 21px); }\r
.dk-of-theories .theory-big.high > .st-paint { grid-area: paint; text-align: left; }\r
.dk-of-theories .theory-big.high .st-paint .st-body { display: grid; justify-content: stretch; gap: calc(var(--h) * 0.03); }\r
.dk-of-theories .theory-big.high .st-paint .legend { gap: 4px var(--s4); }\r
.dk-of-theories .high > .theory-under:last-child { grid-row: 1 / -1; align-self: center; }\r
.dk-of-theories .theory-big.high:has(> .theory-under:last-child) { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); }\r
.dk-of-theories .theory-big :is(.theory-under, .st-paint) { padding: 0; background: none; box-shadow: none; text-align: center; }\r
.dk-of-theories .theory-big .theory-under p { margin: 0; }\r
.dk-of-theories .theory-big .st-paint .st-body { justify-content: center; padding: 0; }\r
@media (max-width: 1600px), (max-height: 800px) { .dk-of-theories .theory-big.high { gap: calc(var(--h) * 0.018) calc(var(--w) * 0.035); } .dk-of-theories .theory-big.high > .theory-under { font-size: 15px; line-height: 1.32; } .dk-of-theories .theory-big.high .st-paint .st-body { gap: 9px; } .dk-of-theories .theory-big.high .st-paint .quiet { min-height: 32px; } .dk-of-theories .theory-big:not(.high) { grid-template-rows: minmax(0, 1fr) auto auto; gap: 8px; } .dk-of-theories .theory-big:not(.high) .st-paint .st-body { gap: 6px 8px; } .dk-of-theories .theory-big:not(.high) .st-paint .quiet { min-height: 30px; padding: 2px 9px; font-size: 14px; } .dk-of-theories .theory-big:not(.high) > .theory-under { font-size: 15px; line-height: 1.32; } }\r
.dk .dk-idea { display: grid; gap: 0.8em; }\r
.dk .dk-idea :is(.side-top, h2, p) { margin-inline: 0; }\r
.dk .dk-idea .side-top { width: auto; margin: 0; padding: 0; }\r
.dk .dk-idea .side-top p { display: flex; gap: 12px; margin-top: 8px; color: var(--soft); }\r
.dk .dk-idea :is(.sp-lead) { font-size: 1.12em; line-height: 1.4; }\r
.dk .dk-idea .theory-points { display: grid; gap: 10px; margin: 0 !important; padding: 0; list-style: none; }\r
.dk .dk-idea .theory-points li::before { color: #f6efe0; }\r
.dk[data-style=place] .dk-idea .theory-points li::before { color: #0c1013; }\r
.dk .dk-idea h3 { margin-top: 6px; }\r
.dk .st-numbers { display: flex; flex-wrap: wrap; gap: 6px; }\r
\r
/* ---- the habits ---- */\r
.dk .habits { min-height: 0; padding: 0; background: none; }\r
.dk .habits ol { margin: 0; }\r
.dk .habits li { grid-template-columns: calc(var(--w) * 0.15) minmax(0, 1fr) calc(var(--w) * 0.31); gap: calc(var(--w) * 0.024); padding: calc(var(--h) * 0.04) 0; }\r
.dk .habits li:first-child { padding-top: 0; border-top: 0; }\r
.dk .habit-sum b { font-size: calc(var(--w) * 0.082); }\r
.dk .habit-sum span { font-size: calc(var(--w) * 0.028); }\r
.dk .habit-sum p { margin: 0; }\r
.dk .habits h3 { font-size: clamp(20px, calc(var(--w) * 0.027), 28px); }\r
.dk .habit-finds { gap: 12px; }\r
.dk .habit-finds button > span { border-width: 3px; }\r
@media (max-width: 1600px), (max-height: 800px) { .dk .habit-finds button:nth-child(n + 3), .dk .compare-from { display: none; } }\r
.dk .habit-finds button > b { overflow-wrap: anywhere; hyphens: auto; font-size: 15px; line-height: 1.18; font-weight: 550; }\r
\r
/* ---- two pictures over each other ---- */\r
.dk-compare { display: grid; grid-template-columns: calc(var(--w) * 0.33) minmax(0, 1fr); gap: calc(var(--w) * 0.035); height: 100%; }\r
.rm[data-style=place] .dk-compare { padding-left: calc(var(--w) * 0.045); }\r
.dk-compare .compare-from button.origin::before { background: #151718; }\r
.dk-compare .compare-from button.origin { color: #f6f4eb; }\r
.dk .compare-pick { grid-template: repeat(2, minmax(0, 1fr)) / minmax(0, 1fr); gap: calc(var(--h) * 0.03); min-height: 0; }\r
.dk .compare-side { grid-template: minmax(0, 1fr) auto auto auto / minmax(0, 1fr); gap: 5px; align-self: stretch; min-height: 0; }\r
.dk .compare-thumb { grid-row: 1; width: 100%; height: 100%; min-height: 0; border: 0; background: #050607; box-shadow: var(--print-lift); }\r
.dk .compare-thumb img { min-height: 0; }\r
.dk .compare-side label { font-size: 15px; }\r
.dk .compare-side select { min-height: 38px; padding: 0 6px; border: 1.5px solid var(--edge); border-radius: 0; background: #14110d; color: var(--ink); font-size: 15px; }\r
.dk[data-style=place] .compare-side select { background: #12181b; }\r
.dk .compare-stage { display: grid; place-items: center; min-height: 0; }\r
.dk .compare-field { width: auto; height: auto; min-width: 0; max-width: 100%; max-height: calc(var(--h) * 0.94); box-shadow: 0 0 0 1px rgb(255 255 255 / 0.22), 0 10px 26px rgb(0 0 0 / 0.55); }\r
.dk .compare-tools { gap: 0.62em; }\r
.dk .compare-sums { min-height: 0; font-size: 1.06em; font-weight: 600; }\r
.dk .compare-move .step { width: 40px; min-height: 40px; height: 40px; padding: 0; font-size: 19px; }\r
@media (max-width: 1600px), (max-height: 800px) { .dk .compare-move { flex-wrap: nowrap; gap: 6px; } .dk .compare-move .step { flex: none; width: 34px; min-height: 34px; height: 34px; } .dk .compare-move output { margin-left: 2px; white-space: nowrap; } .dk .compare-tools { gap: 0.4em; } }\r
.dk .compare-chip.compare-chip { min-height: 0; border-radius: 0; }\r
\r
/* ---- the check of a phone, on the monitor ---- */\r
.dk-check { height: 100%; font: 500 clamp(17px, calc(var(--w) * 0.026), 27px)/1.2 var(--mono); }\r
.dk .check-list { display: grid; grid-auto-rows: 1fr; max-width: none; height: 100%; margin: 0; padding: 0; border: 0; list-style: none; counter-reset: screen; }\r
.dk .check-list li { align-items: center; padding: 0 1%; border-color: var(--rule); counter-increment: screen; }\r
.dk .check-list li::before { content: counter(screen); width: 1.6em; color: var(--soft); }\r
.dk .check-list li > span:first-child { flex: 1; }\r
.dk .check-list li:last-child { border: 0; }\r
.dk .check-list .note { font-size: 0.85em; }\r
.dk-check:has(pre) .check-list { height: auto; grid-auto-rows: 2.5em; }\r
.dk .check-report { margin-top: 20px; background: none; border-radius: 0; }\r
\r
/* ---- a find that was sent ---- */\r
.dk-sent { display: grid; align-content: center; text-align: center; min-height: 100%; padding: 0 9%; }\r
.dk .sent-state { gap: calc(var(--h) * 0.06); justify-items: center; }\r
.dk .sent-state .said { margin: 0; font: 700 clamp(30px, calc(var(--w) * 0.078), 84px)/1.06 var(--head); text-wrap: balance; }\r
.dk .sent-state .said + .note { margin-top: -0.8em; }\r
.dk .sent-state :is(button, .button) { min-height: clamp(46px, calc(var(--h) * 0.1), 64px); padding: 0 1.4em; border-radius: 0; font-size: clamp(17px, calc(var(--w) * 0.02), 22px); }\r
.dk .sent-state :is(.field, .stages) { width: 100%; }\r
.dk .dk-stages { display: grid; gap: 0; }\r
.dk-of-sent .dk-side:has(> .dk-stages:last-child) .dk-stages li { padding-block: calc(var(--h) * .03); }\r
.dk-stages li { display: grid; grid-template-columns: 1.4em minmax(0, 1fr); align-items: baseline; gap: calc(var(--h) * 0.018) 12px; padding: calc(var(--h) * 0.04) 0; border-top: 1px solid var(--rule); font: 700 clamp(20px, calc(var(--w) * 0.062), 32px)/1.1 var(--head); }\r
.dk-stages b { color: var(--red); }\r
.dk-stages p.note.note { grid-column: 2; margin: 0; font: 400 clamp(15px, calc(var(--w) * 0.044), 20px)/1.4 var(--sans); }\r
\r
/* ---- about this map ---- */\r
.dk .dk-side .dk-lines { display: grid; gap: 0; }\r
.dk-of-about .dk-lines .dk-line { padding: calc(var(--h) * 0.026) 0; font-size: clamp(16px, calc(var(--w) * 0.05), 23px); }\r
.dk:is(.dk-of-about, .dk-of-sent, .dk-of-check) .dk-side { --read: clamp(15px, calc(var(--w) * 0.044), 20px); }\r
.dk-facts pre { margin: 8px 0 0; font: 500 clamp(15px, calc(var(--w) * 0.037), 18px)/1.95 var(--mono); white-space: pre-wrap; overflow-wrap: anywhere; color: var(--soft); }\r
.dk .dk-of-about, .dk .about-part { display: block; padding: 0; border: 0; }\r
.dk .about-part[hidden] { display: none; }\r
.dk .about-part > h3 { margin: 0 0 0.45em; font: 750 clamp(28px, calc(var(--w) * 0.042), 44px)/1 var(--head); }\r
.dk .about-part p { max-width: none; margin: 0; }\r
.dk .about-part > :not(h3) + :not(h3) { margin-top: 16px; }\r
.dk .about-part :is(.about-reasons, .about-sources, .about-files) { gap: calc(var(--h) * 0.03) calc(var(--w) * 0.035); }\r
.dk .about-part :is(button, a.button) { min-height: 42px; border-radius: 0; box-shadow: none; }\r
.dk .about-trust { grid-template-columns: minmax(0, 1fr); gap: calc(var(--h) * 0.04); }\r
.dk .about-trust > div { padding-top: calc(var(--h) * 0.03); border-top: 1px solid var(--rule); }\r
.dk .about-trust dt b { font: 700 1.5em/1 var(--head); }\r
.dk .about-head .actions { display: none; }\r
\r
/* ---- versions of the game ---- */\r
.dk-prints { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); grid-template-rows: minmax(0, 1fr) auto auto; gap: calc(var(--h) * 0.018) calc(var(--w) * 0.018); height: 100%; }\r
.dk .mv-printer { display: grid; grid-template-rows: subgrid; grid-row: span 3; gap: inherit; min-height: 0; }\r
.dk .mv-sheet { min-height: 0; padding: 12px 15px; box-shadow: var(--print-lift); filter: sepia(0.22) brightness(0.84); }\r
.dk[data-style=place] .mv-sheet { filter: brightness(0.78); }\r
.dk .mv-sheet.of-photo { padding: 0; border: 0; }\r
.dk .mv-sheet.of-photo img { height: 100%; object-fit: contain; }\r
.dk .mv-printer h3 { margin: 0; font: 600 clamp(15px, calc(var(--w) * 0.0162), 17px)/1.15 var(--sans); color: var(--soft); }\r
.dk .mv-read { margin: 0; }\r
.dk .mv-read b { font: 750 clamp(18px, calc(var(--w) * 0.0235), 25px)/1 var(--head); overflow-wrap: normal; }\r
.dk .mv-list { columns: auto; padding: 0; background: none; box-shadow: none; }\r
.dk .mv-list section { padding-bottom: 10px; }\r
.dk .mv-row { grid-template-columns: min(40%, 6.9rem) minmax(0, 1fr); margin: 0; padding: 6px 0 6px 11px; }\r
.dk .mv-row :is(time, b) { font-size: 15px; }\r
.dk .dk-side .side-top { display: grid; gap: 8px; padding: 0; }\r
.dk .dk-side .side-top p { display: flex; gap: 12px; color: var(--soft); }\r
.dk .dk-side .side-lead { font-size: 1.1em; }\r
.dk .dk-side .rows { display: grid; gap: 4px; }\r
\r
/* ---- the changes day by day ---- */\r
.dk .mm-by-day .groups { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 calc(var(--h) * 0.03); padding: 0; border: 0; }\r
.dk .mm-by-day .groups button { display: inline-flex; align-items: center; min-height: 38px; padding: 0 14px; border: 1.5px solid var(--edge); border-radius: 0; background: none; color: var(--ink); font-size: 15px; box-shadow: none; }\r
.dk .mm-by-day .groups button:hover { background: var(--page3); }\r
.dk .mm-by-day .groups button[aria-pressed=true] { background: var(--strong); color: var(--strong-on); }\r
.dk .mm-day { grid-template-columns: calc(var(--w) * 0.17) minmax(0, 1fr); }\r
.dk .mm-day > h3 { padding-top: 12px; font: 500 1em/1.38 var(--sans); }\r
.dk .up-row { grid-template-columns: minmax(0, 1fr) auto; align-items: baseline; gap: 2px 18px; padding: 12px 34px 12px 0; box-shadow: none; color: var(--ink); font-size: 1em; font-weight: 400; }\r
.dk .up-row .what { font-weight: 400; }\r
.dk .up-row .when { font-size: 15px; }\r
.dk .up-row::after { top: 1.1rem; }\r
.dk .mm-beside { position: static; gap: 1em; }\r
.dk .news-journal h3:first-child { display: none; }\r
.dk .fold > summary { min-height: 32px; align-content: center; }\r
\r
/* ---- the whole chat, its pictures, its search and the map of its subjects ---- */\r
.dk .msgs { min-height: 0; padding: 0; background: none; }\r
.dk .msgs-side { display: flex; flex-direction: column; gap: 1em; }\r
.dk .msgs-side > * { flex: none; }\r
.dk .msgs-side > .tk-said { order: 9; }\r
.dk .msgs-side .tk-top { display: grid; gap: 10px; min-height: max-content; margin: 0; padding: 0; background: none; container-type: normal; }\r
.dk .msgs-side .tk-top > h2 { font: 750 clamp(26px, calc(var(--w) * 0.088), 44px)/1 var(--head); white-space: normal; }\r
.dk .msgs-side .talk-tabs { flex-wrap: wrap; gap: 0 14px; }\r
.dk .msgs-side .talk-tabs button[role=tab] { min-height: 36px; margin: 0; padding: 0; border: 0; background: none; color: var(--soft); font-size: 15px; letter-spacing: 0; }\r
.dk .msgs-side .talk-tabs [role=tab][aria-selected=true] { color: var(--ink); }\r
.dk .msgs-side .talk-tabs [aria-selected=true]::after { left: 0; right: 0; height: 3px; }\r
.dk .msgs-side .tk-find { flex: none; margin: 0; }\r
.dk .msgs-side .tk-find button { display: block; }\r
.dk .msgs-side .tk-find input { height: 40px; border: 1.5px solid var(--edge); background: transparent; box-shadow: none; color: var(--ink); }\r
.dk .msgs-side .mo-notes, .dk .msgs-side .mo-note { display: none; }\r
.dk .msgs-side .mo-years button { padding-left: 2px; font: 600 15px/1 var(--head); letter-spacing: 0; }\r
.dk .msgs-side .mo-years :is(.tight, .long) { display: none; }\r
.dk .msgs-side .mo-years .brief { display: inline; }\r
@media (max-width: 1600px), (max-height: 800px) { .dk .msgs-side .talk-tabs { display: grid; grid-template-columns: repeat(2, max-content); justify-content: start; } .rm.dk[data-style]:not([data-phone]) .msgs-side .tk-top .talk-tabs { gap: 2px 26px; } .dk .msgs-side .talk-tabs button[role=tab] { justify-self: start; min-height: 32px; } }\r
.dk .msgs-side .time-foot { font-size: 15px; }\r
.dk .msgs-side .time-foot > .note { flex-basis: 100%; }\r
.dk .msgs-side .sieve-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 12px; }\r
.dk .msgs-side .sieve-row > :only-child, .dk .msgs-side .sieve-row > .choose:first-child:nth-last-child(odd), .dk .msgs-side .sieve-row > .check { grid-column: 1 / -1; }\r
.dk .msgs-side .choose { display: grid; gap: 2px; min-width: 0; }\r
.dk .msgs-side select { background: #1b1711; color-scheme: dark; color: #fff7e8; border: 1.5px solid var(--edge); border-radius: 0; }\r
.dk[data-style=place] .msgs-side select { background: #12181b; }\r
.dk .talk-sum { margin: 0; font-size: 1em; }\r
.dk .talk-wait { display: grid; place-items: center; height: calc(var(--h) * 0.9); margin: 0; font: 700 clamp(24px, calc(var(--w) * 0.034), 38px)/1.1 var(--head); color: var(--soft); }\r
.dk .talk-rows, .dk .hits { grid-template-columns: minmax(0, 1fr); gap: 0; }\r
.dk .msgs :is(.talk-row, .hit) { border: 0; border-top: 1px solid var(--rule); border-radius: 0; background: none; box-shadow: none; padding: 13px 4px; }\r
.dk .talk-rows > li:first-child .talk-row, .dk .hits > li:first-child .hit { border-top: 0; padding-top: 2px; }\r
.dk .msgs :is(.talk-row, .hit):hover { background: var(--page3); }\r
.dk .talk-rows { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: calc(var(--w) * 0.045); }\r
.dk .talk-rows > li { display: grid; }\r
.dk .talk-rows > li:nth-child(2) .talk-row { border-top: 0; padding-top: 2px; }\r
.dk .talk-row { display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: auto 1fr auto; align-items: start; align-content: start; gap: 6px; }\r
.dk .talk-row .row-day { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 10px; }\r
.dk .talk-row .row-pics { grid-column: 1; grid-row: auto; }\r
.dk .talk-row .row-pics:empty { display: none; }\r
.dk .talk-row .row-pics img { height: calc(var(--h) * 0.13); width: auto; max-width: 31%; }\r
.dk .talk-row .row-sums { grid-column: 1; display: flex; flex-wrap: wrap; gap: 2px 14px; text-align: left; }\r
.dk .talk-more { width: 100%; min-height: 46px; margin-top: 14px; border-radius: 0; }\r
.dk .wall-tiles { grid-template-columns: repeat(5, minmax(0, 1fr)); gap: calc(var(--w) * 0.014); }\r
@media (max-width: 1600px), (max-height: 800px) { .dk .wall-tiles { grid-template-columns: repeat(4, minmax(0, 1fr)); } .dk .wall-tile.wall-tile img { height: calc(var(--h) * 0.25); } }\r
.dk .wall-tile { border: 0; border-radius: 0; background: var(--print); color: var(--print-ink); --soft: var(--print-soft); --ink: var(--print-ink); box-shadow: var(--print-lift); padding: 6px 6px 0; }\r
.dk .wall-tile img { height: calc(var(--h) * 0.2); object-fit: contain; background: #0b0c0c; }\r
.dk .wall-tile > span { min-height: 28px; font-size: 15px; }\r
.dk #page-title ~ *, .dk .wall-month.wall-month { background: none; }\r
.dk .wall-month.wall-month { align-content: start; padding: 0 4px 8px; }\r
.dk .wall-month b { font-size: clamp(22px, calc(var(--w) * 0.03), 34px); overflow-wrap: anywhere; }\r
.dk .wall-month span { font-size: 15px; }\r
.dk-of-subjects .dk-big { padding: 0; overflow: hidden; }\r
#page .dk .view-map, #page .dk .subjects, #page .dk .subject-map { display: block; height: 100%; min-height: 0; border: 0; }\r
.dk .subject-map { --tall: var(--h); background: transparent; }\r
.dk .subject-side { max-height: none; padding: 0; border: 0; overflow: visible; background: none; }\r
.dk .msgs-side .hit { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 6px 12px; padding: 0; border: 0; }\r
.dk .msgs-side .hit-text { grid-column: 1 / -1; }\r
.dk .subject-side .subject-list button { justify-content: space-between; }\r
.dk .subject-side .num { margin-left: auto; }\r
.dk .msgs-side .firsthit { display: grid; gap: 8px; padding: 0; background: none; border: 0; }\r
\r
.dk[data-style=place] .dk-prints .mv-sheet:not(.of-photo) {\r
  background-image: url("__grain__");\r
  background-size: 100% 100%;\r
  background-blend-mode: multiply;\r
  filter: drop-shadow(2px 5px 4px #040606cc);\r
}\r
.dk[data-style=place] .dk-prints .mv-printer:nth-child(2n) .mv-sheet:not(.of-photo) { background-position: 50% 62%; background-size: 111% 107% }\r
\r
.dk[data-style=place] .dk-prints .mv-sheet:not(.of-photo) { background-color:#524c40; color:#fff8dc }\r
.dk[data-style=place] .dk-prints .mv-sheet pre { -webkit-text-stroke:.46px currentColor }\r
.dk[data-style=place] .dk-prints .mv-bits path:not(.blank) { fill:#ffecc9 }\r
.dk[data-style=place] .dk-prints .mv-bits .blank { fill:none; stroke:#b1a991 }\r
\r
/* A short result and a pair of choices share the conversation room. */\r
.dk .dk-big .msgs:has(> .talk-empty:only-child),\r
.dk .dk-big .view-link:has(> .link-box:only-child) {\r
  display: grid;\r
  align-content: safe center;\r
  min-height: 100%;\r
}\r
.dk .dk-big .talk-empty:only-child {\r
  justify-items: center;\r
  gap: 1em;\r
  text-align: center;\r
  font: 650 clamp(32px, 3vw, 60px)/1.12 var(--head);\r
}\r
.dk .dk-big .talk-empty:only-child > p {\r
  max-width: 24ch;\r
  color: var(--ink);\r
  font: inherit;\r
  overflow-wrap: anywhere;\r
  text-wrap: balance;\r
}\r
.dk .dk-big .talk-empty:only-child button,\r
.dk .link-slot > button {\r
  min-height: 2.6em;\r
  height: auto;\r
  padding: .6em 1em;\r
  font: 650 clamp(19px, 1.3vw, 26px)/1.2 var(--sans);\r
  color: var(--strong-on);\r
  background: var(--strong);\r
}\r
.dk .dk-big .talk-empty:only-child button:hover,\r
.dk .link-slot > button:hover { text-decoration: underline; text-underline-offset: .2em; }\r
.dk .view-link .link-box { max-width: none; gap: clamp(22px, 2vw, 40px); }\r
.dk .view-link .link-box > p {\r
  color: var(--ink);\r
  font: 600 clamp(22px, 1.72vw, 34px)/1.25 var(--sans);\r
  text-wrap: balance;\r
}\r
.dk .link-slots { grid-template-columns: 1fr; gap: clamp(14px, 1.3vw, 26px); }\r
.dk .link-slot {\r
  padding: clamp(12px, 1.3vw, 26px) 0;\r
  gap: clamp(10px, .9vw, 18px);\r
  border: 0;\r
  border-top: 2px solid var(--rule);\r
  background: none;\r
}\r
.dk .link-slot .link-letter { font: 700 clamp(30px, 2.4vw, 46px)/1 var(--head); width: 1.4em; height: 1.4em; }\r
.dk .link-slot input[type=text] {\r
  background: transparent;\r
  color: var(--ink);\r
  border: 2px solid var(--edge);\r
  height: clamp(52px, 3.4vw, 66px);\r
  padding: 0 .65em;\r
  font: 500 clamp(16px, 1.17vw, 23px)/1.2 var(--sans);\r
}\r
.dk .link-slot input::placeholder { color: var(--soft); opacity: 1; }\r
.dk .view-link .link-answer { margin-top: 1em; }\r
\r
@media (min-width: 1640px) and (min-height: 920px) {\r
  .dk-of-talks:has(.view-link, .view-q > .talk-empty) .msgs-side {\r
    & .tk-top { gap: 22px; }\r
    & .tk-top > h2 { font-size: 46px; line-height: 1.04; text-wrap: balance; }\r
    & .talk-tabs { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0; }\r
    & .talk-tabs button[role=tab] {\r
      display: flex;\r
      justify-content: start;\r
      text-align: left;\r
      min-height: 54px;\r
      font: 640 27px/1.12 var(--sans);\r
      border-top: 1px solid var(--rule);\r
      white-space: normal;\r
    }\r
    & .talk-tabs button[role=tab]:hover { color: var(--ink); text-decoration: underline; }\r
    & .tk-find { display: grid; grid-template-columns: minmax(0,1fr); gap: 10px; }\r
    & .tk-find input { height: 58px; font-size: 23px; padding-inline: 12px; }\r
    & .tk-find button { min-height: 54px; font: 650 24px/1.2 var(--sans); }\r
  }\r
}\r
\r
/* The wall includes two sockets for year keys. In the pair chooser the rail continues without keys. */\r
.dk-of-talks[data-style=place]:has(.of-link) .rm-back::after {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  background: url("__chatWall__") center / 100% 100% no-repeat;\r
  clip-path: inset(69.8% 67.5% 22.2% 22.6%);\r
  transform: translateX(-11.5%);\r
  pointer-events: none;\r
}\r
\r
.dk-of-versions .dk-side:has(> .dk-years) {\r
  grid-template-rows: auto auto auto minmax(0, 1fr);\r
  min-height: 0; align-content: stretch; gap: .4em; overflow: clip; padding-block-end: 4px;\r
}\r
.dk-of-versions .dk-side:has(> .dk-years) .mv-release-title { min-height: 3.75em; }\r
.dk .dk-years { display: grid; grid-template-rows: minmax(0, 1fr) auto; min-height: 0; min-width: 0; }\r
.dk .dk-years .mv-list {\r
  position: relative; min-width: 0; height: 100%; min-height: 0; overflow: hidden;\r
  column-count: 1; column-fill: auto; column-gap: 24px; scroll-behavior: auto;\r
}\r
.dk .dk-years .mv-list section, .dk .dk-years .mv-list ul { display: block; break-inside: auto; }\r
.dk .dk-years .mv-list li, .dk .dk-years .mv-more { break-inside: avoid; }\r
.dk .mv-turn { display: flex; align-items: center; justify-content: center; gap: .8em; font-variant-numeric: tabular-nums; }\r
.dk .dk-side .mv-turn button {\r
  font: 700 32px/1 var(--sans); width: 50px; min-height: 44px; padding: 0;\r
  border: 1px solid var(--edge); border-radius: 4px; background: none; color: inherit; cursor: pointer;\r
}\r
.dk .mv-turn button:disabled { visibility: hidden; }\r
}`;w("desk",S.replace("__grain__",g["office-map-sheet"]).replace("__chatWall__",g["place-m8-back-dark"]));var B={ties:["k6","m12"],versions:["k1","m7"],theories:["k2","m6"],habits:["k2","m6"],check:["k4","m13"],sent:["k1","m14"],compare:["k2","m3"],about:["k5","m9"],talks:["k1","m8"],pictures:["k6","m13"],subjects:["k4","m11"],changes:["k1","m7"]},T=[1920,900],N=.62,R=.5,A=4,l=()=>document.getElementById("page"),F=()=>v()==="place",h={},H=new Map,x=null,G=()=>document.getElementById("bar")?.offsetHeight||60,X=e=>!u()&&innerWidth>innerHeight&&z(B[e][Number(F())])&&Math.min((l().clientWidth||innerWidth)/T[0],(innerHeight-G())/T[1])>=N,f=e=>{let t=e.scrollHeight-e.clientHeight;e.toggleAttribute("data-up",e.scrollTop>A),e.toggleAttribute("data-down",t-e.scrollTop>A)};function Y(e){let t=k("div",{class:`dk-${e}`,"data-holder":e}),r=new ResizeObserver(()=>{f(t),t.closest(".dk-of-about, .dk-of-subjects, .dk-of-changes, .dk-of-theories, .dk-of-ties, .dk-of-compare, .dk-of-talks, .dk-of-check, .dk-of-sent, .dk-of-pictures, .dk-of-habits")&&E(t),t.isConnected&&t.querySelectorAll(".ropes").forEach(a=>a.parentElement.wire?.())});return t.addEventListener("scroll",()=>f(t),{passive:!0}),r.observe(t),Object.assign(t,{fill(a){r.disconnect(),r.observe(t),t.replaceChildren(...a),a.forEach(i=>i.nodeType===1&&r.observe(i))}})}function Z({root:e,box:t},r){let a=Math.round(r*R),i=t.clientHeight,o=a<i;return e.classList.toggle("low",o),o?a:i}function J(e){if(h[e])return h[e];let[t,r]=B[e],a=Object.fromEntries(["big","side","large","steps","prev","next","back"].map(d=>[d,["big","side"].includes(d)?Y(d):k("div",{class:`dk-key dk-${d}`})])),i=()=>{let d=[{on:["words"],node:a.side},{on:["picture"],node:a.big}];return[...a.big.querySelector("#page-title")?d.reverse():d,...["large","steps","prev","next","back"].filter(n=>e!=="talks"||a[n].childElementCount).map(n=>({on:[["prev","next"].includes(n)?`turn-${n}`:n],node:a[n]}))]},o=j(`desk-${e}`,{box:l(),lay:i,high:Z,borrow:{office:t,place:r}});return o.root.classList.add("dk",`dk-of-${e}`),o.root.addEventListener("wheel",d=>{d.ctrlKey||d.composedPath().some(n=>n.matches?.(".rm-page"))||a.big.scrollBy({top:d.deltaY})},{passive:!0}),h[e]={scene:o,lay:i,parts:a,root:o.root}}var L=(e,t)=>t?[_(e,t[1],t[0])]:[];function me(e,{big:t,side:r,back:a,prev:i,next:o,large:d,steps:n,spot:$="",kind:P="",backId:I=""}){let c=J(e),{parts:s,root:p}=c,K=`${e}/${$}`,b=p.dataset.spot;return b&&p.isConnected&&H.set(b,[s.big.scrollTop,s.side.scrollTop]),p.dataset.spot=K,p.dataset.kind=P,s.big.fill([t].flat().filter(Boolean)),s.side.fill([r].flat().filter(Boolean)),s.back.replaceChildren(Object.assign(q(a[1],a[0]),{id:I})),s.large.replaceChildren(...L("plate-large",d)),s.steps.replaceChildren(...L("plate-steps",n)),s.prev.replaceChildren(...i?[m("plate-prev",i[0],i[1],"prev")]:[]),s.next.replaceChildren(...o?[m("plate-next",o[0],o[1],"next")]:[]),p.onclick=W=>W.composedPath().some(D=>D.matches?.(".rm-page"))||s.back.querySelector(".pl").click(),x={name:e,root:p,turn:{ArrowLeft:i?.[1],ArrowRight:o?.[1]}},requestAnimationFrame(()=>Q(e)),c.scene.lay(c.lay),c.scene.settle(),p}function Q(e){let{parts:t,root:r}=h[e],[a,i]=H.get(r.dataset.spot)||[0,0];t.big.scrollTop=a,t.side.scrollTop=i,[t.big,t.side].forEach(f)}addEventListener("keydown",e=>{let t=x?.root.isConnected&&x.turn[e.key];!t||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!document.getElementById("card").hidden||e.target.closest?.("input, select, textarea, canvas, [role=tablist], dialog, pre")||(e.preventDefault(),t())});var U={ties:()=>"ties",theories:()=>"theories",check:()=>"check",sent:()=>"sent",compare:()=>"compare",about:()=>"about",news:()=>document.querySelector("#page :is(.dk-of-versions, .mv)")&&"versions"||document.querySelector("#page :is(.dk-of-changes, .mm-stream)")&&"changes",messages:()=>l().querySelector(".msgs:is(.view-all, .view-q, .view-link, .view-pictures, .view-map)")&&"talks"},O=()=>{let{page:e}=l().dataset,t=U[e]?.();t&&l().childElementCount&&X(t)!==!!l().querySelector(".rm.dk")&&C(e)};addEventListener("resize",O);y(()=>setTimeout(O));export{X as a,me as b,Q as c};
