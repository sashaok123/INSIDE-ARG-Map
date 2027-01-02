import{_32_b as Me}from"./shared-a10c45d5.js";import{_35_b as Ve}from"./shared-a10c45d5.js";import{_39_a as je}from"./shared-a10c45d5.js";import"./shared-a10c45d5.js";import"./app-a10c45d5.js";import"./app-a10c45d5.js";import{_27_c as $e}from"./app-a10c45d5.js";import{_28_c as Ae}from"./app-a10c45d5.js";import"./app-a10c45d5.js";import"./app-a10c45d5.js";import"./app-a10c45d5.js";import"./app-a10c45d5.js";import{_14_E as re,_14_R as V,_14_S as Se,_14_x as Ce,_14_z as Oe}from"./app-a10c45d5.js";import"./app-a10c45d5.js";import{_3_j as qe,_3_s as i}from"./app-a10c45d5.js";import"./shared-a10c45d5.js";import{_8_s as ke,_8_v as ye}from"./app-a10c45d5.js";import{_4_D as ge,_4_F as xe,_4_J as L,_4_j as ae,_4_q as z,_4_x as c}from"./app-a10c45d5.js";import{_7_c as U}from"./app-a10c45d5.js";var Te=`@layer parts{.plain-bright {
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
  --chart-wire: #65756c;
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
.plain-world { position: absolute; inset: 0 auto auto 0; transform-origin: 0 0; will-change: transform; }
.plain-near { position: absolute; inset: 0; transition: opacity 300ms ease, visibility 0s; }
.plain-overview { position: absolute; inset: 0 auto auto 0; transform-origin: 0 0; opacity: 0; visibility: hidden; pointer-events: none; transition: opacity 300ms ease, visibility 0s 300ms; }
.plain-world[data-overview] .plain-near { opacity: 0; visibility: hidden; pointer-events: none; transition-delay: 0s,300ms; }
.plain-world[data-overview] .plain-overview { opacity: 1; visibility: visible; pointer-events: auto; transition-delay: 0s,0s; }
.plain-overview > svg, .plain-overview-items { position: absolute; inset: 0; width: 100%; height: 100%; }
.plain-overview > svg { overflow: visible; fill: none; stroke-linecap: round; stroke-linejoin: round; }
.plain-overview-road { stroke: #a3262b; stroke-width: calc(4px / var(--overview-scale,1)); }
.plain-overview-trail { stroke: #65756c; stroke-width: calc(2.5px / var(--overview-scale,1)); }
.plain-overview[data-phone] .plain-overview-road { stroke-width: calc(3px / var(--overview-scale,1)); }
.plain-overview[data-phone] .plain-overview-trail { stroke-width: calc(2px / var(--overview-scale,1)); }
.plain-overview-road[data-chosen] { stroke: #7e171c; }
.plain-overview-trail[data-chosen] { stroke: var(--chart-ink); }
.plain-overview .plain-arrows-road[data-chosen] { fill: #7e171c; }
.plain-overview .plain-column h2 { font-size: max(26px,calc(24px / var(--overview-scale,1))); }
.plain-overview[data-phone] .plain-column h2 { font-size: calc(13px / var(--overview-scale,1)); }
.plain-overview[data-phone] :is(.plain-overview-label,.plain-column p,.plain-state-band,.plain-stack-count) { display: none; }
.plain-overview[data-short] .plain-period { display: none; }
.plain-overview[data-short] .plain-column h2 { font-size: calc(19px / var(--overview-scale,1)); }
.plain-overview[data-short] .plain-column p { font-size: calc(15px / var(--overview-scale,1)); }
.plain-overview[data-short] .plain-column-title {
  grid-template-columns: minmax(0,max-content) max-content;
  align-items: baseline;
  gap: 0 calc(8.15px / var(--overview-scale,1));
}
.plain-overview[data-short] .plain-state-band { grid-column: 1 / -1; margin-top: 1px; }
@media (1501px <= width <= 2200px) {
  .plain-overview .plain-period { display: none; }
  .plain-overview .plain-column-title {
    grid-template-columns: minmax(0,max-content) max-content;
    align-items: baseline;
    column-gap: calc(12.15px / var(--overview-scale,1));
  }
  .plain-overview .plain-state-band { grid-column: 1 / -1; margin-top: 1px; }
}
.plain-overview:not([data-short]) .plain-column p { font-size: calc(16px / var(--overview-scale,1)); }
.plain-overview .plain-column-title { row-gap: 2px; }
.plain-overview [data-overview-group="other"] h2 button { white-space: nowrap; }
@media (width > 2200px) {
  .plain-overview .plain-column p { margin-top: calc(14.5px / var(--overview-scale,1)); }
}
.plain-overview :is(.plain-column-title,.plain-column p,.plain-column h2 button) { background: transparent; }
.plain-overview .plain-state-band { width: 120px; height: max(5px,calc(5px / var(--overview-scale,1))); }
.plain-overview .plain-state-band button { height: 100%; }
.plain-overview-half {
  position: absolute; margin: 0;
  font: 650 calc(16px / var(--overview-scale,1))/1.1 'Onest Variable', sans-serif;
}
.plain-chart .plain-overview-card {
  position: absolute; display: block; padding: 0; border: 0; border-radius: 0; min-height: 0;
  color: var(--chart-ink); background: transparent; text-align: center;
}
.plain-chart .plain-overview-card:hover:where(:not([data-selection])) { background: transparent; }
.plain-overview-card[data-muted] { opacity: .25; }
.plain-overview-picture { position: relative; display: block; isolation: isolate; }
.plain-picture-content { position: absolute; inset: 0; display: block; overflow: hidden; }
.plain-picture-content img { position: absolute; top: 0; left: 0; width: 100%; height: 100%; display: block; }
.plain-picture-content::after { content: ''; position: absolute; inset: 0; border: 1px solid var(--chart-edge); pointer-events: none; }
.plain-overview-card .plain-picture-content::after { border-color: var(--chart-state); }
.plain-overview-card:is([data-state=open],[data-state=undecided]) .plain-picture-content::after {
  border: max(2px,calc(2px / var(--overview-scale,1))) solid var(--chart-state);
}
.plain-overview-card[data-sheets="1"] .plain-overview-picture::before,
.plain-overview-card[data-sheets="2"] .plain-overview-picture::before,
.plain-overview-card[data-sheets="2"] .plain-overview-picture::after {
  content: ''; position: absolute; inset: 0; z-index: -1; translate: var(--overview-stack-side,6px) -6px;
  border: 1px solid var(--chart-edge); background: var(--chart-paper);
}
.plain-overview-card[data-sheets="2"] .plain-overview-picture::before { translate: var(--overview-stack-back,12px) -12px; }
.plain-overview:not([data-phone]) .plain-overview-card[data-overview-shelf="3"] { --overview-stack-side: 0px; --overview-stack-back: 0px; }
.plain-stack-count {
  position: absolute; right: calc(1px + var(--overview-rim,0px)); top: 1px; z-index: 3; padding: 0 4px;
  background: var(--chart-paper); border: 1px solid var(--chart-edge);
  font-size: max(12px,calc(12px / var(--overview-scale,1))); line-height: 1.05;
}
.plain-overview-label {
  position: relative; left: 50%; translate: -50% 0; display: block;
  font: 400 calc(12px / var(--overview-scale,1))/1.12 'Onest Variable', sans-serif;
  white-space: pre; overflow-wrap: normal;
  padding-block: 2px 2px;
}
:is(.plain-overview-card,.plain-tile):is([data-wire-caption],[data-hover-caption]) .plain-overview-label { isolation: isolate; }
:is(.plain-overview-card,.plain-tile):is([data-wire-caption],[data-hover-caption]) .plain-overview-label::before {
  content: ''; position: absolute; z-index: -1; left: 50%; top: 50%; translate: -50% -50%;
  --caption-feather: calc(2px / var(--overview-scale, 1));
  width: calc(var(--caption-ink-width, 100%) + 8px / var(--overview-scale, 1));
  height: calc(var(--caption-ink-height, 100%) + 8px / var(--overview-scale, 1));
  background: color-mix(in srgb, var(--chart-ground) 85%, transparent);
  border-radius: var(--caption-feather);
  mask-image:
    linear-gradient(to right, transparent, black var(--caption-feather), black calc(100% - var(--caption-feather)), transparent),
    linear-gradient(to bottom, transparent, black var(--caption-feather), black calc(100% - var(--caption-feather)), transparent);
  mask-composite: intersect;
  pointer-events: none;
}
.plain-column[data-compact] h2 { font-size: clamp(32px,calc(19px / var(--plain-scale,1)),80px); }
.plain-world[data-overview] .plain-overview .plain-column-title { inset: 0 auto auto 0; }
.plain-headings, .plain-captions { position: absolute; inset: 0; pointer-events: none; }
.plain-column, .plain-chapter, .plain-half, .plain-caption { position: absolute; box-sizing: border-box; }
.plain-column-title { position: absolute; inset: auto auto 0 0; width: max-content; max-width: 100%; display: grid; justify-items: start; gap: calc(2px / var(--plain-scale,1)); background: var(--chart-ground); }
.plain-column h2 {
  color: var(--chart-ink);
  font: 700 clamp(calc(24px / var(--plain-scale,1)), 120px, calc(64px / var(--plain-scale,1)))/1 'Sofia Sans Extra Condensed Variable', sans-serif;
}
.plain-chart .plain-column h2 button {
  border: 0; padding: 0; min-height: 0; background: var(--chart-ground); color: inherit;
  text-align: left; font: inherit; pointer-events: auto; white-space: normal; overflow-wrap: normal;
}
.plain-chart .plain-column h2 button:hover:where(:not([data-selection])) { color: var(--link); text-decoration: underline; text-underline-offset: .12em; }
.plain-column p { display: flex; flex-wrap: wrap; column-gap: .45em; color: var(--chart-soft); background: var(--chart-ground); font-size: clamp(calc(14px / var(--plain-scale,1)), 31px, calc(15px / var(--plain-scale,1))); line-height: 1.15; }
.plain-column p span { white-space: nowrap; }
.plain-period::before { content: '·'; margin-inline-end: .35em; }
.plain-state-band { width: 360px; height: max(10px,calc(5px / var(--plain-scale,1))); display: flex; }
.plain-chart .plain-state-band button { min-height: 0; height: 100%; min-width: 0; padding: 0; border: 0; border-radius: 0; background: var(--chart-state); pointer-events: auto; }
.plain-chart .plain-state-band button:hover:where(:not([data-selection])) { filter: brightness(.8); }
.plain-chapter { display: flex; align-items: flex-end; padding-bottom: 8px; font: 650 clamp(calc(15px / var(--plain-scale,1)),44px,calc(36px / var(--plain-scale,1)))/1.1 'Onest Variable',sans-serif; color: var(--chart-soft); }
.plain-chapter span { display: block; min-width: min-content; padding: 0 5px 11px 0;
  overflow-wrap: normal; white-space: normal; background: var(--chart-ground); }
.plain-layer-bracket { position: absolute; box-sizing: border-box; border: solid var(--chart-wire); border-width: 0 4px 4px; }
.plain-world:not([data-subtitles]) .plain-chapter { visibility: hidden; }
.plain-headings > [data-away] { opacity: .22; }
.plain-world[data-chain] .plain-headings > :not([data-chain-area]) { opacity: .25; }
.plain-column[data-filtered-out] { opacity: .25; }
.plain-half { color: var(--chart-soft); font: 670 clamp(calc(16px / var(--plain-scale,1)),95px,calc(38px / var(--plain-scale,1)))/1.08 'Onest Variable',sans-serif; white-space: nowrap; }
.plain-caption {
  display: block; text-align: center; padding-inline: 2px;
  font: 550 20px/24px 'Onest Variable',sans-serif; color: var(--chart-ink); background: var(--chart-ground);
  overflow-wrap: anywhere;
}
.plain-world:not([data-captions]) .plain-captions { visibility: hidden; }
.plain-captions[data-highlight] .plain-caption:not([data-chosen]) { opacity: .25; }
.plain-wire {
  position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none;
  fill: none;
  stroke-linecap: round; stroke-linejoin: round;
}
.plain-base { stroke: #bac5be; stroke-width: max(1.4px,calc(.38px / var(--plain-scale,1))); }
.plain-trail { stroke: var(--chart-ink); stroke-width: max(3px,calc(.48px / var(--plain-scale,1))); }
.plain-arrows { fill: var(--chart-ink); }
.plain-road { stroke: #a3262b; stroke-width: max(9px,calc(3px / var(--plain-scale,1))); }
.plain-arrows-road { fill: #a3262b; }
.plain-away { stroke: #bac5be; stroke-width: max(1.4px,calc(.32px / var(--plain-scale,1))); opacity: .32; }
.plain-wire[data-highlight] > :is(.plain-base,.plain-trail,.plain-arrows,.plain-road,.plain-arrows-road) { opacity: .25; }
.plain-wire .plain-hot { stroke: var(--chart-ink); stroke-width: calc(5px / var(--hot-scale, 1)); }
.plain-wire .plain-hot-tie { stroke: var(--chart-ink); stroke-width: calc(2px / var(--hot-scale, 1)); }
.plain-wire .plain-hot-road { stroke: #a3262b; stroke-width: max(9px,calc(5px / var(--hot-scale, 1))); }
.plain-link-wires g { color: #65756c; }
.plain-link-wires g[data-solution] { color: #a3262b; }
.plain-link-wires g[data-chosen] { color: var(--chart-ink); }
.plain-link-wires g[data-solution][data-chosen] { color: #7e171c; }
.plain-link-stroke { stroke: currentColor; stroke-width: calc(var(--link-width) / var(--plain-scale,1)); }
.plain-link-wires :is(.plain-link-arrow,circle) { fill: currentColor; }
.plain-world[data-link-board] .plain-tile-copy { display: none; }
.plain-world[data-link-board] .plain-tile[data-away] { opacity: 1; }
.plain-world[data-link-board] .plain-tile[data-dim] > .plain-link-title { opacity: 1; }
.plain-world[data-link-board] .plain-column-title { inset: 0 auto auto 0; }
.plain-world[data-link-board] .plain-column h2 { font: 650 var(--link-heading-font)/1.1 'Onest Variable', sans-serif; white-space: nowrap; }
.plain-world[data-link-board] .plain-link-title {
  position: absolute; top: var(--link-frame-height); left: 50%; width: max-content;
  margin-top: calc(9.5px / var(--overview-scale, 1)); padding: 0; text-align: center;
  font: 400 var(--link-caption-font)/1.1 'Onest Variable', sans-serif;
  white-space: pre; color: var(--chart-ink);
}
.plain-world[data-link-board] .plain-tile[data-size=text] .plain-link-title { top: 50%; translate: -50% -50%; }
.plain-world[data-link-board] .plain-step-number { right: 5px; top: 5px; width: min(28px,.4 * var(--photo-width)); height: min(28px,.4 * var(--photo-height)); }
.plain-packed-stack-count {
  position: absolute; bottom: 5px; right: 5px; padding: 0 6px; color: var(--chart-ink); background: var(--chart-paper);
  font: 650 29px/1.15 'Onest Variable', sans-serif;
}
.plain-chart .plain-tile[data-stack-count] .plain-picture { box-shadow: 5px 5px 0 var(--chart-edge); }
.plain-chart .plain-tile[data-stack-count] .plain-step-number { visibility: hidden; }
.plain-link-badge {
  position: absolute; display: grid; place-items: center; color: var(--chart-ink); background: var(--chart-paper);
  font: 650 var(--link-badge-font)/1 'Onest Variable', sans-serif;
}
.plain-world[data-link-board] .plain-captions { opacity: 1; visibility: visible; }
.plain-caption[data-chosen] { color: var(--chart-ink); font-weight: 680; }
.plain-chart .plain-tile {
  position: absolute;
  display: block;
  box-sizing: border-box;
  width: var(--card-width);
  height: var(--card-height);
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--chart-ink);
  text-align: start;
  contain: layout style;
  transition: opacity 150ms ease;
}
.plain-tile-copy { position: absolute; inset: var(--copy-y,0px) 0 0 var(--copy-x,0px);
  display: grid; grid-template-rows: auto minmax(0,1fr) auto; gap: 4px; overflow: hidden;
  padding: 8px 12px 10px; background: var(--chart-paper); border: 1px solid var(--chart-edge); }
.plain-tile-copy .plain-name { align-self: stretch; min-height: 0; }
.plain-tile-copy .plain-tile-foot { position: relative; background: var(--chart-paper); }
.plain-chart .plain-tile[data-size=text] { background: var(--chart-paper); }
.plain-chart .plain-tile[data-size=text] .plain-method { -webkit-line-clamp: 1; }
.plain-chart .plain-tile:is([data-size=major],[data-size=lead]) .plain-name { font-size: 28px; }
.plain-tile .plain-picture-content::after { border-top: 6px solid var(--chart-state); }
.plain-tile[data-state=open] .plain-picture-content::after { border: 5px solid #a52540; }
.plain-tile[data-state=undecided] .plain-picture-content::after { border: 5px solid #b86d20; }
.plain-world[data-shifting] { transition: transform 450ms cubic-bezier(.2,.7,.2,1); }
.plain-world[data-shifting] .plain-tile { transition: opacity 150ms ease; }
.plain-world[data-shifting] :is(.plain-wire,.plain-captions) { animation: plain-new-lines 450ms ease both; }
@keyframes plain-new-lines { 0%,55% { opacity:0; } 100% { opacity:1; } }
.plain-tile[data-pushed] { opacity: 0; pointer-events: none; }
.plain-tile[data-offscreen] { content-visibility: hidden; }
.plain-tile[data-muted] { opacity: .25; pointer-events: none; }
.plain-tile[data-away]:not([data-muted]) { opacity: .23; }
.plain-world[data-picture-only] .plain-tile:not([data-size=text]) .plain-tile-copy { display: none; }
.plain-world[data-picture-only] .plain-tile[data-size=text] .plain-tile-copy { padding: 5px; grid-template-rows: 1fr; }
.plain-world[data-picture-only] .plain-tile[data-size=text] :is(.plain-method,.plain-tile-foot) { display: none; }
.plain-chart .plain-tile:is(:hover:where(:not([data-selection])),[data-chosen]) .plain-picture,
.plain-chart .plain-tile:focus-visible:where(:not([data-selection])) .plain-picture,
.plain-chart .plain-tile[data-size=text]:is(:hover:where(:not([data-selection])),[data-chosen]),
.plain-chart .plain-overview-card:is(:hover:where(:not([data-selection])),:focus-visible:where(:not([data-selection])),[data-chosen]) .plain-overview-picture {
  outline: 3px solid var(--chart-active);
  outline-offset: 5px;
}
.plain-chart .plain-tile:is(:hover:where(:not([data-selection])),[data-chosen]) { background: transparent; }
.plain-chart .plain-tile:not([data-size=text]):focus-visible:where(:not([data-selection])) { outline: 0; }
.plain-tile [data-raw] { overflow-wrap: anywhere; }
.plain-tile[data-dim] > * { opacity: .25; }
.plain-tile[data-dim] .plain-picture-content::after { border-top-color: color-mix(in srgb, var(--chart-state) 35%, var(--chart-paper)); }
.plain-picture { position: absolute; display: block; left: 0; top: 0; width: var(--photo-width); height: var(--photo-height); }
.plain-method { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; max-height: 44px; overflow: hidden; color: var(--chart-soft); font: 400 min(var(--chart-type), 18px)/22px "Onest Variable", sans-serif; overflow-wrap: anywhere; }
.plain-name { align-self: start; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; max-height: 3.24em; overflow: hidden; font-size: var(--chart-name); font-weight: 670; line-height: 1.08; overflow-wrap: anywhere; }
.plain-tile-foot { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 0 6px; color: var(--chart-soft); font-size: min(var(--chart-type), 17px); font-weight: 450; line-height: 1.1; }
.plain-state { display: inline-flex; align-items: center; gap: 5px; }
.plain-state::before { content: ''; }
.plain-card-dates { font-variant-numeric: tabular-nums; white-space: nowrap; }
.plain-zoom { position: absolute; grid-row: 3; grid-column: 1; z-index: 1; top: 50%; left: 12px; transform: translateY(-50%); display: flex; gap: 5px; }
.plain-zoom button { width: 46px; padding: 0; font-size: 24px; }
.plain-step-number {
  position: absolute; z-index: 2; top: 8px; right: 8px; display: grid; place-items: center;
  width: calc(30px / var(--plain-scale,1)); height: calc(30px / var(--plain-scale,1)); border-radius: 50%;
  background: var(--chart-ink); color: white; font-size: calc(15px / var(--plain-scale,1)); font-weight: 700;
}
.plain-world[data-camera] { transition: transform 320ms cubic-bezier(.2,.7,.2,1); }
.plain-minimap {
  position: absolute; right: 14px; bottom: 12px; width: 240px; height: 150px;
  border: 1px solid var(--chart-edge); background: var(--chart-paper); cursor: grab; touch-action: none;
  z-index: 1; box-sizing: border-box;
}
.plain-minimap:active { cursor: grabbing; }
.plain-minimap [data-area] { fill: var(--chart-column); }
.plain-minimap-frame { fill: none; stroke: var(--chart-active); stroke-width: 1.5px; vector-effect: non-scaling-stroke; }
.plain-chart .plain-zoom .plain-mode { width: auto; padding: 4px 16px; font-size: var(--chart-type); white-space: nowrap; }
@media (prefers-reduced-motion: reduce) {
  .plain-world:is([data-shifting],[data-camera]), .plain-world :is(.plain-tile,.plain-near,.plain-overview) { transition: none; }
}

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
.plain-detail-head { display: flex; align-items: start; justify-content: space-between; gap: 12px; padding: 10px 22px; border-bottom: 1px solid var(--chart-edge); background: var(--chart-paper); }
.plain-detail-body { min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 12px 22px 30px; }
.plain-detail .plain-panel-close { flex: 0 0 44px; padding: 0; font-size: 26px; }
.plain-detail .plain-panel-fit { display: none; }
.plain-detail h2 { min-width: 0; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden; overflow-wrap: anywhere; font: 740 clamp(23px, 2vw, 36px)/1.12 'Onest Variable', sans-serif; }
.plain-detail h3 { margin: 22px 0 12px; font: 690 1.14em/1.2 'Onest Variable', sans-serif; }
.plain-detail .plain-detail-meta { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 7px; margin: 0 0 12px; color: var(--chart-soft); }
.plain-detail-method { color: var(--chart-soft); }
.plain-detail-body > .find-book { margin: 16px 0 0; font-size: var(--px15_5, 15.5px); line-height: 1.4; white-space: nowrap; }
.plain-detail-meta span:last-child { font-variant-numeric: tabular-nums; }
.plain-detail-body > img { display: block; max-width: min(100%, var(--native-width, 100%)); max-height: min(360px, var(--native-height, 360px)); width: auto; height: auto; margin: 12px 0; }
.plain-find-links { margin: 8px 0 16px; }
.plain-find-links-chart { position: relative; --plain-scale: 1; --overview-scale: 1; }
.plain-chart .plain-find-links-chart .plain-overview-card { display: block; min-height: 0; min-width: 0; padding: 0; }
.plain-chart .plain-find-links-chart [data-find-stack] { min-height: 0 !important; min-block-size: 0 !important; }
.plain-find-links-chart [data-find-stack] .plain-overview-picture { position: absolute; inset: 0; }
.plain-find-links-chart > svg { position: absolute; inset: 0; width: 100%; height: 100%; fill: none; stroke-linecap: round; }
.plain-find-links-chart .plain-overview-label { width: max-content; max-width: none; margin-top: 3px; white-space: nowrap; }
.plain-find-links-chart [data-find-stack][data-sheets="1"] .plain-overview-picture::before { translate: 3px 3px; }
.plain-find-links-chart [data-find-stack][data-find-side="3"] .plain-overview-picture::before { translate: -3px 3px; }
.plain-find-link-count {
  position: absolute; inset: auto 0 0 auto; padding: 0 2px; color: var(--chart-ink);
  background: var(--chart-paper); font: 650 11px/1.1 'Onest Variable', sans-serif;
}
.plain-find-links-chart [data-find-side="3"] .plain-find-link-count { inset: auto auto 0 0; }
.plain-find-links-list ul { display: grid; gap: 4px; padding: 0; list-style: none; }
.plain-find-links-list li button { display: flex; align-items: center; gap: 10px; width: 100%; text-align: start; }
.plain-stack-members { display: grid; gap: 4px; padding: 0; list-style: none; }
.plain-stack-members li button { display: flex; align-items: center; gap: 10px; width: 100%; text-align: start; }
.plain-stack-inner { display: grid; gap: 6px; padding-inline-start: 22px; }
.plain-find-links-thumb { position: relative; display: block; flex: 0 0 auto; width: 42px; max-height: 42px; }
.plain-detail-picture { display: block; position: relative; margin: 12px 0; }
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

.plain-time { border-top: 1px solid var(--chart-edge); justify-content: flex-start; min-height: 76px; padding-inline-start: clamp(315px, calc(252px + 10.83vw), 460px); }
.plain-time > button:first-child { width: 44px; flex: none; padding: 0; }
.plain-date { min-width: 8em; font-variant-numeric: tabular-nums; white-space: nowrap; }
.plain-scale { position: relative; flex: 1 1 34rem; max-width: 66rem; display: grid; grid-template-rows: 24px 1.15em; row-gap: 10px; padding: 0 8px; }
.plain-months { display: flex; align-items: end; width: 100%; gap: 1px; align-self: stretch; }
.plain-months i { height: var(--bar-height); flex: 1; min-width: 0; background: var(--chart-active); }
.plain-months i[data-future] { background: var(--chart-edge); }
.plain-scale input { position: absolute; inset: 0 0 auto; width: 100%; height: 44px; min-height: 44px; margin: 3px 0 0; padding: 0; border: 0; appearance: none; background: transparent; cursor: pointer; }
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

@media (min-width: 1200px) and (max-width: 1500px) {
  .plain-bar { flex-wrap: nowrap; padding: 4px 10px; gap: 6px; font-size: 15px; }
  .plain-query { flex-basis: 120px; min-width: 108px; }
  .plain-query input { min-height: 38px; padding: 4px 37px 4px 9px; }
  .plain-query button { width: 36px; min-height: 38px; }
  .plain-filters { gap: 4px; flex-wrap: nowrap; }
  .plain-chart .plain-filters button { gap: 4px; min-height: 38px; padding: 4px 6px; }
  .plain-time { min-height: 58px; padding-block: 4px; }
}

@media (max-width: 700px) {
  body[data-plain-chart] #stage { grid-area: 3 / 1 / 5 / -1; }
  .plain-chart { --chart-type: 16px; --chart-name: 20px; }
  .plain-bar { padding: 6px 8px; gap: 5px 8px; }
  .plain-query { flex-basis: calc(100% - 9em); min-width: 120px; }
  .plain-filters { flex: 1 1 100%; flex-wrap: nowrap; overflow-x: auto; padding: 2px 2px 4px; scrollbar-width: thin; }
  .plain-filters button { flex: none; }
  .plain-chart:has(.plain-detail:not([hidden])) > :is(.plain-bar, .plain-board, .plain-time, .plain-zoom) { visibility: hidden; }
  .plain-detail { grid-area: 1 / 1 / -1 / -1; inset: 0; width: 100%; border: 0; }
  .plain-detail-head { padding-inline: 12px; }
  .plain-detail .plain-panel-fit { display: block; flex: 0 0 44px; padding: 0; font-size: 23px; }
  .plain-detail-body { padding: 12px 12px 24px; }
  .plain-chart :is(.msg .acts, .plain-quoted .acts) :is(a.button, button) { min-height: 44px; font-size: 16px; }
  .plain-detail h2 { font-size: 24px; }
  .plain-detail .msg { grid-template-columns: 34px minmax(0, 1fr); padding: 8px; }
  .plain-detail .msg .face { width: 34px; height: 34px; }
  .plain-time { flex-wrap: wrap; justify-content: space-between; gap: 0 7px; padding: 4px 8px 6px; min-height: 0; }
  .plain-time > button:first-child { margin-inline-start: 150px; }
  .plain-date { min-width: 0; }
  .plain-scale { order: 4; flex: 1 1 100%; grid-template-rows: 18px 20px; }
  .plain-scale input { margin-top: -3px; }
  .plain-axis span:nth-child(2n) { display: none; }
  .plain-zoom { grid-area: 3 / 1 / 4 / 2; left: 8px; top: 4px; transform: none; }
  .plain-minimap { display: none; }
}

.plain-quote {
  position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; gap: 4px;
  box-sizing: border-box; padding: 7px 9px; text-align: start; overflow: hidden;
  background: #303238; color: #fafafa; border: 1px solid #535963;
  font: 400 14px/1.12 'Onest Variable', sans-serif;
}
.plain-quote b { color: #b6ccff; font-weight: 650; overflow-wrap: anywhere; }
.plain-quote span { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden; }
.plain-tile:not(:has(.plain-picture)) .plain-quote { z-index: 1; }
.plain-world:not([data-link-board]) .plain-quote { inset: 0 0 auto; min-height: 80px; }
.plain-world[data-filter-board] .plain-column-title { gap: 2px; background: transparent; }
.plain-world[data-filter-board] .plain-column h2 { font-size: 21px; }
.plain-world[data-filter-board] .plain-column p { font-size: 16px; background: transparent; }
.plain-world[data-filter-board] .plain-column h2 button { background: transparent; min-height: 0; padding: 0; line-height: 1.1; }
.plain-world[data-filter-board] .plain-tile[data-dim] > .plain-link-title { opacity: .35; }
.plain-world[data-filter-board] .plain-tile[data-wire-caption] > .plain-link-title { opacity: 1; }
.plain-world[data-filter-board] .plain-packed-stack-count { bottom: 4px; right: 4px; font-size: 17px; }
@media (width < 1501px) {
  .plain-world[data-filter-board] .plain-column h2 { font-size: 18px; }
}
@media (width <= 700px) {
  .plain-world[data-filter-board] .plain-column h2 { font-size: 16px; }
  .plain-world[data-filter-board] .plain-column p { font-size: 13px; }
}
.plain-world[data-filter-board] .plain-column-title[data-inline-title] {
  display: flex; align-items: baseline; gap: 12px;
}
.plain-chart :is(.plain-tile,.plain-overview-card)[data-hover-pale] { opacity: .35; transition: none; }
.plain-chart :is(.plain-tile,.plain-overview-card)[data-hover-link] > :is(.plain-picture,.plain-overview-picture,.plain-quote) { outline: none; }
.plain-chart [data-hover-link] .plain-overview-label {
  z-index: 1;
}
.plain-hover-frames rect { fill: none; stroke: #414844; }
.plain-hover-frames [data-kind=solution] { stroke: #a3262b; }
 :is(.plain-wire,.plain-overview > svg)[data-local-focus] > :not(.plain-hover-wires) { visibility: hidden; }
[data-fixed-hover] .plain-tile[data-dim] > * { opacity: 1; }
[data-hover-restoring] :is(.plain-tile,.plain-overview-card) { transition: none; }
.plain-chart :is(.plain-stack-members,.plain-find-links-list) li button {
  display: grid; justify-items: center; justify-content: center; gap: 6px;
}
.plain-world[data-filter-board] .plain-link-title { line-height: 1; margin-top: 9.5px; }
}`;var Ee=`@layer parts{/* On the map of the links yellow is the colour of what is not solved, and only of that. */\r
.links-chart [data-state=open] { --chart-state: #f2b134; }\r
.links-chart [data-state=undecided] { --chart-state: #b4532a; }\r
.links-chart .plain-board { position: relative; min-height: 0; overflow: hidden; }\r
.links-chart .links-frame { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }\r
.links-chart .plain-detail { inset: auto; grid-area: auto; grid-template-rows: auto auto minmax(0, 1fr); box-sizing: border-box; border-left: 2px solid #141b1a; }\r
.links-chart .plain-detail:not(:has(.links-walk)) { grid-template-rows: auto minmax(0, 1fr); }\r
.links-chart .plain-detail[data-low='1'] { border-left: 0; border-top: 2px solid #141b1a; }\r
.links-walk { padding: 12px 22px; border-bottom: 1px solid var(--chart-edge); background: #e9efeb; font-size: 20px; line-height: 26px; }\r
.links-walk > div { display: flex; align-items: center; justify-content: space-between; gap: 16px; }\r
.links-walk span { display: flex; align-items: center; flex: none; }\r
.links-walk output { padding: 0 14px; white-space: nowrap; font-variant-numeric: tabular-nums; }\r
.links-walk button { width: 48px; height: 48px; padding: 0; display: grid; place-items: center; border: 2px solid #141b1a; border-radius: 0; background: #fff; }\r
.links-walk svg { fill: none; stroke: currentColor; stroke-width: 2.5; }\r
.links-walk p { margin: 10px 0 0; }\r
.links-walk p b { display: block; font-weight: 600; }\r
@media (max-width: 1300px) { .links-walk { font-size: 18px; line-height: 24px; } }\r
@media (max-width: 899px), (max-height: 559px) {\r
  .links-walk { padding: 8px 14px; font-size: 17px; line-height: 22px; }\r
  .links-walk button { width: 44px; height: 44px; }\r
  .links-chart .plain-detail-body { padding: 10px 14px 24px; }\r
}\r
.plain-chart.links-chart:has(.plain-detail:not([hidden])) > :is(.plain-bar, .plain-board, .plain-time) { visibility: visible; }\r
}`;var Pe={inside:{picture:"inside",size:[720,360],preview:[180,90]},rorschach:{picture:"rorschach",size:[720,451],preview:[180,113]},image_wav:{picture:"image_wav",size:[720,328],crop:[8,7,719,320]},climber_picture:{picture:"climber_picture",size:[720,444],preview:[180,111]},printer:{picture:"printer",size:[720,405],preview:[180,101]},signs_a10n7_l08:{picture:"signs_a10n7_l08",size:[1080,387],preview:[360,129]},glass_03:{picture:"glass_03",size:[720,356],preview:[180,89]},glass_04:{picture:"glass_04",size:[1080,608],preview:[360,202]},glass_4:{picture:"glass_4",size:[1080,608],preview:[360,202]},polybius:{picture:"polybius",size:[720,697],crop:[40,16,650,674]},ford_text:{picture:"ford_text",size:[1383,693],asset:"ford_text_places",crop:[1,7,1379,685]},collectors_edition:{picture:"collectors_edition",size:[1e3,1e3],asset:"sticker-59-784d9403",crop:[335,295,679,911]},sticker_backgrounds:{picture:"sticker_backgrounds",size:[720,361],preview:[180,90]},sticker_symbols:{picture:"sticker_symbols",size:[570,720],preview:[180,227]},no_input_answer:{picture:"no_input_answer",size:[720,288],crop:[51,58,669,230]},pc_strings:{picture:"pc_strings",size:[615,720],crop:[15,0,615,705]},acorn_41:{picture:"acorn_41",size:[704,704],preview:[160,160]},pc_short_strings:{picture:"pc_short_strings",size:[720,447],crop:[16,16,702,433]},life_step_41:{picture:"life_step_41",size:[3e3,2100],asset:"life_step_41-0f032a0d",crop:[84,116,2912,1976]},xbox_strings:{picture:"xbox_strings",size:[596,720],crop:[14,13,589,706]},xbox_circle:{picture:"xbox_circle",size:[720,720],preview:[180,180]},braille:{picture:"braille",size:[720,650],crop:[12,12,708,638]},braille_typo:{picture:"braille_typo",size:[720,420],preview:[180,105]},xbox_short_strings:{picture:"xbox_short_strings",size:[720,385],crop:[15,23,703,368]},ios_strings:{picture:"ios_strings",size:[720,680],crop:[13,18,698,674]},switch_string:{picture:"switch_string",size:[720,372],crop:[16,4,704,352]},ctrl_con_discon:{picture:"ctrl_con_discon",size:[720,372],crop:[16,16,702,360]},switch_colour_strings:{picture:"switch_colour_strings",size:[720,324],crop:[14,16,705,296]},macos_strings:{picture:"macos_strings",size:[720,480],crop:[16,17,698,464]},pity_this:{picture:"pity_this",size:[720,480],crop:[32,32,688,448]},busy_monster:{picture:"busy_monster",size:[720,336],crop:[21,20,688,321]},manun_kind:{picture:"manun_kind",size:[720,336],crop:[17,21,546,318]},cummings_poem:{picture:"cummings_poem",size:[720,282],crop:[16,16,704,268]},poem_overlay:{picture:"poem_overlay",size:[720,281],crop:[18,15,702,264]},contributors:{picture:"contributors",size:[720,547],preview:[180,137]},contributors_unknown:{picture:"contributors_unknown",size:[720,337],preview:[180,84]},life_step_42:{picture:"life_step_42",size:[3e3,2100],asset:"life_step_42-2d14aef7",crop:[80,114,2904,1972]},for_cipher:{picture:"for_cipher",size:[2016,2016],asset:"t239-for-cipher-279d2798",preview:[168,168]},exif_author:{picture:"exif_author",size:[720,148],preview:[180,37]},setrinamaire:{picture:"setrinamaire",size:[720,202],crop:[29,26,590,179]},exif_created:{picture:"exif_created",size:[720,193],preview:[180,48]},exif_edited:{picture:"exif_edited",size:[720,282],preview:[180,71]},page_534brn:{picture:"page_534brn",size:[720,248],crop:[8,10,711,240]},html_tags_41:{picture:"html_tags_41",size:[720,386],crop:[16,16,718,366]},corrupted_jpeg:{picture:"corrupted_jpeg",size:[720,494],crop:[12,14,708,483]},upside_down_unsolved:{picture:"upside_down_unsolved",size:[720,264],preview:[180,66]},terminate_41:{picture:"terminate_41",size:[720,372],preview:[180,93]},terminate_confirm:{picture:"terminate_confirm",size:[720,171],crop:[23,61,697,115]},terminate_yes:{picture:"terminate_yes",size:[720,384],preview:[180,96]},terminateall:{picture:"terminateall",size:[720,246],preview:[180,62]},not_found:{picture:"not_found",size:[720,174],preview:[180,43]},site_input:{picture:"site_input",size:[720,289],preview:[180,72]},wrong_input_answer:{picture:"wrong_input_answer",size:[720,288],crop:[52,58,668,230]},lifedetected:{picture:"lifedetected",size:[704,330],preview:[160,75]},newplanetdiscovered:{picture:"newplanetdiscovered",size:[720,634],crop:[11,16,708,619]},braille_other_signs:{picture:"braille_other_signs",size:[720,650],crop:[13,12,708,638]},multipleprobesdispatched:{picture:"multipleprobesdispatched",size:[720,373],crop:[14,14,704,344]},status_005_007:{picture:"status_005_007",size:[720,336],preview:[180,84]},printout_1:{picture:"printout_1",size:[409,557],preview:[102,139]},status_013:{picture:"status_013",size:[720,200],preview:[180,50]},printout_2:{picture:"printout_2",size:[409,557],preview:[102,139]},status_015:{picture:"status_015",size:[720,200],preview:[180,50]},printout_3:{picture:"printout_3",size:[720,360],preview:[180,90]},alpha_channel:{picture:"alpha_channel",size:[720,280],preview:[180,70]},transmission_filename:{picture:"transmission_filename",size:[720,613],crop:[18,16,698,584]},black_pixels:{picture:"black_pixels",size:[648,486],preview:[162,121]},switch_rgb_codes:{picture:"switch_rgb_codes",size:[720,372],preview:[180,93]},status_008_012:{picture:"status_008_012",size:[720,540],crop:[16,13,704,524]},hibernation:{picture:"hibernation",size:[720,302],crop:[12,15,708,288]},layer_020206:{picture:"layer_020206",size:[605,605],preview:[151,151]},layer_030101:{picture:"layer_030101",size:[605,605],preview:[151,151]},layer_030303:{picture:"layer_030303",size:[605,605],preview:[151,151]},planet_48:{picture:"planet_48",size:[720,720],preview:[144,144]},contribution_reg:{picture:"contribution_reg",size:[464,720],preview:[155,240]},saf_reg_address:{picture:"saf_reg_address",size:[720,238],preview:[180,59]},saf_bmp_text:{picture:"saf_bmp_text",size:[720,451],crop:[30,25,689,420]},acorn_42:{picture:"acorn_42",size:[714,714],preview:[168,168]},saf_corrupted:{picture:"saf_corrupted",size:[720,300],preview:[180,75]},saf_rest:{picture:"saf_rest",size:[720,546],preview:[180,136]},saf_gvylm:{picture:"saf_gvylm",size:[720,238],preview:[180,59]},iam8bit_tweet:{picture:"iam8bit_tweet",size:[720,332],crop:[34,32,666,308]},emails:{picture:"emails",size:[720,504],crop:[0,20,720,486]},strip_1:{picture:"strip_1",size:[720,288],crop:[15,0,705,263]},factor_1:{picture:"factor_1",size:[720,346],crop:[3,15,704,335]},tacticallettuce_email:{picture:"tacticallettuce_email",size:[720,496],crop:[35,28,686,468]},status_014:{picture:"status_014",size:[720,309],preview:[180,77]},strip_2:{picture:"strip_2",size:[720,332],crop:[8,9,713,304]},factor_2:{picture:"factor_2",size:[720,346],crop:[16,15,705,335]},youtube_stream:{picture:"youtube_stream",size:[720,355],preview:[180,89]},hidden_voice:{picture:"hidden_voice",size:[720,625],preview:[180,156]},gate_98:{picture:"gate_98",size:[360,720],preview:[120,240]},rick_astley:{picture:"rick_astley",size:[720,546],preview:[180,136]},shutdown_prot_text:{picture:"shutdown_prot_text",size:[720,224],preview:[180,56]},colour_layers:{picture:"colour_layers",size:[720,540],crop:[6,0,720,529]},layer_050105:{picture:"layer_050105",size:[605,605],preview:[151,151]},layer_010401:{picture:"layer_010401",size:[605,605],preview:[151,151]},layer_030300:{picture:"layer_030300",size:[605,605],preview:[151,151]},shutdown_address:{picture:"shutdown_address",size:[605,605],preview:[151,151]},viewgate_002:{picture:"viewgate_002",size:[423,720],preview:[141,240]},viewgate_line:{picture:"viewgate_line",size:[720,321],preview:[180,80]},viewgate_input:{picture:"viewgate_input",size:[720,93],preview:[180,23]},viewgate_graphs:{picture:"viewgate_graphs",size:[720,410],preview:[180,103]},sd_confirmed:{picture:"sd_confirmed",size:[720,171],preview:[180,43]},sd_warning:{picture:"sd_warning",size:[720,623],preview:[180,156]},status_sd:{picture:"status_sd",size:[536,720],preview:[179,240]},status_sd_dots:{picture:"status_sd_dots",size:[720,282],preview:[180,71]},saf_dat_col:{picture:"saf_dat_col",size:[720,594],preview:[180,149]},saf_line_48:{picture:"saf_line_48",size:[720,215],preview:[180,54]},saf_slashes_10:{picture:"saf_slashes_10",size:[720,415],crop:[18,21,704,398]},saf_slashes_15:{picture:"saf_slashes_15",size:[720,480],crop:[16,16,702,460]},saf_dots:{picture:"saf_dots",size:[720,422],crop:[13,12,693,414]},saf_fsd5t355gf:{picture:"saf_fsd5t355gf",size:[720,238],preview:[180,59]},saf_gate_81:{picture:"saf_gate_81",size:[720,200],preview:[180,50]},ps4_cover:{picture:"ps4_cover",size:[3840,2160],asset:"chart-ps4-office-828c1843",preview:[320,180]},cover_details:{picture:"cover_details",size:[720,358],preview:[180,89]},cover_screen_planet:{picture:"cover_screen_planet",size:[720,495],preview:[180,124]},cover_screen_graph:{picture:"cover_screen_graph",size:[720,251],preview:[180,63]},cover_screen_window:{picture:"cover_screen_window",size:[720,268],preview:[180,67]},cover_screen_acorn:{picture:"cover_screen_acorn",size:[720,283],preview:[180,71]},cover_clock:{picture:"cover_clock",size:[720,249],preview:[180,62]},cover_light_spots:{picture:"cover_light_spots",size:[720,376],preview:[180,94]},email_address:{picture:"email_address",size:[720,102],preview:[180,26]},email_reason_input:{picture:"email_reason_input",size:[720,651],preview:[180,163]},email_printer_jpg:{picture:"email_printer_jpg",size:[696,696],preview:[174,174]},email_reason_overload:{picture:"email_reason_overload",size:[720,651],preview:[180,163]},channel_printer:{picture:"channel_printer",size:[720,720],preview:[180,180]},loadsys_pages:{picture:"loadsys_pages",size:[720,622],crop:[34,32,685,592]},aux_hidde:{picture:"aux_hidde",size:[720,303],preview:[180,76]},dirs_sys_dat:{picture:"dirs_sys_dat",size:[720,360],crop:[17,18,704,343]},aux_hi:{picture:"aux_hi",size:[720,264],preview:[180,66]},aux_hidden:{picture:"aux_hidden",size:[720,93],preview:[180,23]},breachlog:{picture:"breachlog",size:[490,720],preview:[163,240]},status_004:{picture:"status_004",size:[720,480],crop:[16,16,704,468]},facility_89b:{picture:"facility_89b",size:[720,628],preview:[180,157]},commit_error:{picture:"commit_error",size:[720,156],preview:[180,39]},commit_pages:{picture:"commit_pages",size:[720,512],crop:[16,19,705,499]},shutdown_confirmed:{picture:"shutdown_confirmed",size:[667,720],preview:[180,194]},all_systems_hibernating:{picture:"all_systems_hibernating",size:[720,315],crop:[0,8,720,214]},module_hibernating:{picture:"module_hibernating",size:[720,182],crop:[0,0,720,138]},status_016:{picture:"status_016",size:[720,309],preview:[180,77]},new_0:{picture:"new_0",size:[720,405],asset:"android_printer_taped",preview:[180,101]},new_1:{picture:"new_1",size:[720,360],asset:"two_android_acorns",crop:[6,1,710,348]},new_2:{picture:"new_2",size:[720,408],asset:"planet_numbers_2511",crop:[0,15,703,394]},new_3:{picture:"new_3",size:[720,388],asset:"secret_type_names",preview:[180,97]},new_4:{picture:"new_4",size:[720,372],asset:"gladblad_morse_sign",preview:[180,93]},new_6:{picture:"new_6",size:[720,360],asset:"print_page_error",preview:[180,90]},new_8:{picture:"new_8",size:[720,313],asset:"stream_thumbnail_relief",preview:[180,78]},new_9:{picture:"new_9",size:[720,200],asset:"black_rectangles",preview:[180,50]},new_10:{picture:"new_10",size:[600,225],asset:"eleven_black_layers",preview:[150,56]},new_11:{picture:"new_11",size:[720,435],asset:"viewgate_countdown_pages",crop:[32,20,695,425]},new_12:{picture:"new_12",size:[720,496],asset:"open_file_lists",preview:[180,124]},new_13:{picture:"new_13",size:[720,714],asset:"unsaved_folders",crop:[11,11,709,703]},new_14:{picture:"new_14",size:[720,264],asset:"expansion_date",crop:[23,16,700,237]},new_16:{picture:"new_16",size:[720,388],asset:"changed_digits",crop:[32,20,692,358]},new_17:{picture:"new_17",size:[720,217],asset:"analytics_counter",preview:[180,54]},new_20:{picture:"new_20",size:[720,504],asset:"number_43_slashes",crop:[0,0,708,492]},new_21:{picture:"new_21",size:[720,433],asset:"slanted_damaged_picture",preview:[180,108]},new_22:{picture:"new_22",size:[720,348],asset:"replaced_author_name",preview:[180,87]},new_23:{picture:"new_23",size:[720,448],asset:"contributor_list_backup",crop:[22,14,698,433]},new_24:{picture:"new_24",size:[720,514],asset:"sticker_154_letter",preview:[180,129]},new_25:{picture:"new_25",size:[480,720],asset:"closing_door_model",preview:[160,240]},new_26:{picture:"new_26",size:[720,485],asset:"head_only_death",preview:[180,121]},new_27:{picture:"new_27",size:[720,570],asset:"huddle_globe",preview:[180,142]},new_28:{picture:"new_28",size:[720,405],asset:"red_orb_light",preview:[180,101]},new_29:{picture:"new_29",size:[720,500],asset:"cut_beach_animals",preview:[180,125]},new_30:{picture:"new_30",size:[720,453],asset:"sorry_room",preview:[180,113]},new_31:{picture:"new_31",size:[720,428],asset:"farm_chicks",preview:[180,107]},new_32:{picture:"new_32",size:[720,444],asset:"red_hatch",preview:[180,111]},new_33:{picture:"new_33",size:[720,521],asset:"red_room_huddle",crop:[0,0,696,521]},new_34:{picture:"new_34",size:[720,348],asset:"hidden_rewards_slide",preview:[180,87]},new_35:{picture:"new_35",size:[720,408],asset:"unplugged_orb",preview:[180,102]},new_37:{picture:"new_37",size:[720,168],asset:"the_end_words",preview:[180,42]},new_38:{picture:"new_38",size:[720,419],asset:"beach_model",preview:[180,105]},new_39:{picture:"new_39",size:[1080,608],asset:"sixth_orb_helmets",preview:[360,202]},new_41:{picture:"new_41",size:[720,215],asset:"vanished_body",preview:[180,54]},z35:{picture:"z35",size:[720,251],asset:"two_equal_codes",crop:[36,8,686,232]},z41:{picture:"z41",size:[720,418],asset:"first_printer_sheet",crop:[0,0,703,418]},z43:{picture:"z43",size:[720,710],asset:"android_printer_room",preview:[180,177]},z47:{picture:"z47",size:[720,336],asset:"acorn_cipher",crop:[0,16,689,308]},z50:{picture:"z50",size:[640,640],asset:"acorn_gaps",preview:[160,160]},z56:{picture:"z56",size:[720,540],asset:"arecibo_and_acorn",preview:[180,135]},z62:{picture:"z62",size:[720,309],asset:"trithemius_cipher",crop:[14,27,707,307]},z63:{picture:"z63",size:[720,357],asset:"canteen_trees",preview:[180,89]},z64:{picture:"z64",size:[720,344],asset:"three_crumpled_papers",preview:[180,86]},z73:{picture:"z73",size:[720,474],asset:"ford_cipher_book",preview:[180,119]},z81:{picture:"z81",size:[720,374],asset:"lost_series",crop:[23,24,697,346]},z83:{picture:"z83",size:[720,306],asset:"ford_and_42",crop:[6,24,697,270]},z115:{picture:"z115",size:[720,336],asset:"rsa_key_acorn",preview:[180,84]},z136:{picture:"z136",size:[720,264],asset:"folder_41",crop:[28,16,692,234]},z137:{picture:"z137",size:[720,435],asset:"signup_field_command",preview:[180,109]},z139:{picture:"z139",size:[720,264],asset:"hidden_website_search",crop:[30,33,696,235]},z142:{picture:"z142",size:[664,720],asset:"security_percentages",preview:[180,195]},z143:{picture:"z143",size:[720,390],asset:"green_picture_pattern",preview:[180,98]},z150:{picture:"z150",size:[720,559],asset:"black_bottom_line",preview:[180,140]},z156:{picture:"z156",size:[588,381],asset:"rover_video_stripes",preview:[392,254]},z162:{picture:"z162",size:[720,405],asset:"glitch_video",preview:[180,101]},z163:{picture:"z163",size:[480,271],asset:"swaying_antenna",preview:[180,102]},z166:{picture:"z166",size:[720,537],asset:"clock_clicks",crop:[0,0,720,528]},z172:{picture:"z172",size:[720,504],asset:"four_column_screen",preview:[180,126]},z179:{picture:"z179",size:[720,480],asset:"symbols_as_levers",crop:[17,16,703,448]},z180:{picture:"z180",size:[720,307],asset:"long_text_claim",preview:[180,77]},z181:{picture:"z181",size:[720,300],asset:"three_symbol_letters",preview:[180,75]},z182:{picture:"z182",size:[720,720],asset:"symbols_over_acorn",crop:[16,19,705,704]},z185:{picture:"z185",size:[720,372],asset:"stickers_as_morse",preview:[180,93]},z187:{picture:"z187",size:[720,648],asset:"sticker_000",crop:[18,15,701,629]},z188:{picture:"z188",size:[1240,1240],asset:"sticker-z188-65df0620"},z190:{picture:"z190",size:[720,165],asset:"double_slash_start",preview:[180,41]},z191:{picture:"z191",size:[720,336],asset:"dots_error_check",preview:[180,84]},z192:{picture:"z192",size:[720,307],asset:"symbol_counts",preview:[180,77]},z194:{picture:"z194",size:[720,458],asset:"separate_key_idea",crop:[30,29,689,427]},z195:{picture:"z195",size:[720,425],asset:"sticker_reading_orders",crop:[12,12,704,420]},z196:{picture:"z196",size:[487,720],asset:"symbols_as_binary",crop:[7,6,456,711]},z197:{picture:"z197",size:[517,176],asset:"matrix_codes",crop:[24,10,478,166]},z198:{picture:"z198",size:[720,420],asset:"text_of_108",preview:[180,105]},z199:{picture:"z199",size:[540,720],asset:"three_by_three",preview:[180,240]},z200:{picture:"z200",size:[374,269],asset:"unclear_sticker_number",preview:[180,129]},z201:{picture:"z201",size:[720,198],asset:"dots_at_end",crop:[16,0,712,188]},z202:{picture:"z202",size:[720,551],asset:"symbol_picture_search",preview:[180,138]},z204:{picture:"z204",size:[720,406],asset:"huffman_code",crop:[29,25,689,383]},z205:{picture:"z205",size:[720,317],asset:"number_108",crop:[0,0,720,309]},z207:{picture:"z207",size:[633,720],asset:"chatbot_guess",preview:[180,205]},z208:{picture:"z208",size:[720,403],asset:"last_puzzle_idea",crop:[24,16,706,369]},z209:{picture:"z209",size:[720,336],asset:"stickers_and_printer",preview:[180,84]},z210:{picture:"z210",size:[637,720],asset:"first_column_ones",crop:[16,15,624,694]},z212:{picture:"z212",size:[720,258],asset:"symbol_distances",preview:[180,65]},z214:{picture:"z214",size:[720,633],asset:"phone_keypad",crop:[17,17,689,624]},z215:{picture:"z215",size:[720,409],asset:"sticker_cubes",preview:[180,102]},z217:{picture:"z217",size:[720,267],asset:"remaining_variants",preview:[180,67]},z218:{picture:"z218",size:[720,300],asset:"braille_rows",preview:[180,75]},z220:{picture:"z220",size:[1200,640],asset:"sticker-z220-f06dd9f0"},z221:{picture:"z221",size:[720,302],asset:"punch_card",preview:[180,76]},z222:{picture:"z222",size:[720,514],asset:"steam_access_code",preview:[180,128]},z223:{picture:"z223",size:[720,368],asset:"code_128_barcode",crop:[5,7,706,368]},z226:{picture:"z226",size:[720,355],asset:"symbol_mask",preview:[180,89]},z227:{picture:"z227",size:[368,60],asset:"column_sums",crop:[4,4,364,55]},z228:{picture:"z228",size:[720,510],asset:"known_place_idea",crop:[24,13,696,510]},z244:{picture:"z244",size:[720,425],asset:"cover_scan_lines",preview:[180,106]},z254:{picture:"z254",size:[720,564],asset:"faint_dot_print",preview:[180,141]},z278:{picture:"z278",size:[720,720],asset:"faint_sticker_marks",preview:[360,360]},z284:{picture:"z284",size:[720,281],asset:"double_art_cards",preview:[180,70]},z292:{picture:"z292",size:[720,259],asset:"art_card_windows",preview:[180,65]},z307:{picture:"z307",size:[720,531],asset:"open_edition_box",preview:[180,133]},z334:{picture:"z334",size:[720,540],asset:"doubled_logo",preview:[180,135]},z352:{picture:"z352",size:[720,400],asset:"sticker_close_up",crop:[14,9,713,400]},z357:{picture:"z357",size:[720,216],asset:"hidden_elevator_screens",preview:[180,54]},z359:{picture:"z359",size:[720,411],asset:"wrist_watch",preview:[180,103]},z360:{picture:"z360",size:[720,438],asset:"giant_orb_counter",preview:[180,110]},z361:{picture:"z361",size:[720,419],asset:"tape_suitcase",preview:[180,105]},z362:{picture:"z362",size:[720,405],asset:"lamp_board",preview:[180,101]},z363:{picture:"z363",size:[720,675],asset:"lamp_board_wires",preview:[180,169]},z364:{picture:"z364",size:[720,323],asset:"kaypro_screen",preview:[180,81]},z366:{picture:"z366",size:[720,546],asset:"lever_code_test",preview:[180,137]},z367:{picture:"z367",size:[720,586],asset:"achievement_name_code",crop:[21,23,704,526]},z368:{picture:"z368",size:[576,720],asset:"helmet_wires",preview:[180,225]},z369:{picture:"z369",size:[720,457],asset:"head_explosion",preview:[180,114]},z370:{picture:"z370",size:[720,720],asset:"bunker_code_circle",crop:[31,26,687,697]},z372:{picture:"z372",size:[720,270],asset:"orb_unplug_order",crop:[16,36,708,238]},z373:{picture:"z373",size:[720,280],asset:"enter_code_sequence",preview:[180,70]},z374:{picture:"z374",size:[720,492],asset:"all_lamps_lit",preview:[180,123]},z375:{picture:"z375",size:[720,405],asset:"cornfield_hatch",preview:[180,101]},z376:{picture:"z376",size:[720,420],asset:"cage_photo",preview:[180,105]},z377:{picture:"z377",size:[1080,608],asset:"blinking_box",preview:[360,202]},z379:{picture:"z379",size:[720,648],asset:"half_pulled_plug",preview:[180,162]},z381:{picture:"z381",size:[720,428],asset:"antenna_orbs",crop:[26,48,693,350]},z384:{picture:"z384",size:[1080,304],asset:"lamp_two_dark",preview:[360,101]},z388:{picture:"z388",size:[693,720],asset:"achievement_clock",preview:[180,187]},z391:{picture:"z391",size:[720,417],asset:"lever_console_model",preview:[180,104]},z392:{picture:"z392",size:[1080,748],asset:"alien_room",preview:[360,249]},z393:{picture:"z393",size:[720,254],asset:"kaypro_and_printer",preview:[180,63]},z395:{picture:"z395",size:[720,162],asset:"four_squares",preview:[180,41]},z396:{picture:"z396",size:[720,298],asset:"wrong_sound_hint",crop:[16,22,704,280]},z404:{picture:"z404",size:[720,415],asset:"counter_23",preview:[180,104]},z405:{picture:"z405",size:[720,409],asset:"third_orb_antenna",preview:[360,204]},z409:{picture:"z409",size:[720,499],asset:"small_button_panels",preview:[180,125]},z426:{picture:"z426",size:[720,304],asset:"reborn_words",preview:[180,76]},z443:{picture:"z443",size:[720,405],asset:"morse_raindrops",preview:[180,101]},z444:{picture:"z444",size:[720,411],asset:"lamp_melody",preview:[180,103]},z496:{picture:"z496",size:[720,279],asset:"hidden_morse_input",crop:[26,26,694,246]},z507:{picture:"z507",size:[720,518],asset:"android_sound_search",preview:[180,129]},z510:{picture:"z510",size:[720,319],asset:"office_clock",preview:[180,80]},z516:{picture:"z516",size:[579,720],asset:"morse_terminal",preview:[360,448]},z517:{picture:"z517",size:[720,552],asset:"floor_numbers",preview:[180,138]},z522:{picture:"z522",size:[720,387],asset:"mark_a10_n7",preview:[180,97]},z523:{picture:"z523",size:[720,591],asset:"blinking_lamps",preview:[180,148]},z543:{picture:"z543",size:[443,720],asset:"odd_file_pictures",preview:[148,240]},z546:{picture:"z546",size:[720,343],asset:"wall_letters",preview:[180,86]},z557:{picture:"z557",size:[720,284],asset:"limbo_mug",preview:[180,71]},z564:{picture:"z564",size:[512,512],asset:"secret_arrow_sign",preview:[180,180]},z597:{picture:"z597",size:[720,455],asset:"tube_bundle",preview:[180,114]},z604:{picture:"z604",size:[720,371],asset:"slumped_people_film",preview:[180,93]},z614:{picture:"z614",size:[720,237],asset:"thirteen_children",preview:[180,59]},z616:{picture:"z616",size:[720,263],asset:"vending_machine_logos",preview:[180,66]},z626:{picture:"z626",size:[720,532],asset:"dark_letter_f",preview:[180,133]},z645:{picture:"z645",size:[720,594],asset:"third_ending_search",preview:[360,297]},z661:{picture:"z661",size:[720,604],asset:"helmet_figure",preview:[180,151]},z691:{picture:"z691",size:[720,466],asset:"toy_rocket",preview:[180,116]},z692:{picture:"z692",size:[720,405],asset:"beach_birth",preview:[180,101]},z694:{picture:"z694",size:[720,405],asset:"vent_lights",preview:[180,101]},z701:{picture:"z701",size:[720,288],asset:"girl_lab_sign",preview:[180,72]},z705:{picture:"z705",size:[614,720],asset:"whiteboard_huddle",preview:[180,211]},z728:{picture:"z728",size:[720,313],asset:"super_secret_folder",preview:[180,78]},z731:{picture:"z731",size:[1080,991],asset:"dead_man_transmitter",preview:[360,330]},z742:{picture:"z742",size:[720,448],asset:"letter_u_sign",preview:[180,112]},z744:{picture:"z744",size:[720,296],asset:"red_buttons",preview:[180,74]},z781:{picture:"z781",size:[720,596],asset:"wall_scribbles",preview:[180,149]},z812:{picture:"z812",size:[720,477],asset:"pin_backs",preview:[180,119]},z813:{picture:"z813",size:[720,238],asset:"sender_name_length",crop:[15,22,681,219]},z823:{picture:"z823",size:[720,404],asset:"noise_layer",preview:[180,101]},z907:{picture:"z907",size:[720,570],asset:"unsolved_chart",crop:[14,0,720,570]},z913:{picture:"z913",size:[720,510],asset:"cover_code",preview:[360,255]},z928:{picture:"z928",size:[554,720],asset:"window_32_panes",preview:[180,234]},z929:{picture:"z929",size:[720,576],asset:"pressure_meter",preview:[180,144]},z930:{picture:"z930",size:[720,149],asset:"sos_post",preview:[180,37]},z931:{picture:"z931",size:[720,306],asset:"torch_orb_cave",preview:[180,76]},z935:{picture:"z935",size:[720,384],asset:"hidden_x_signs",crop:[24,18,700,370]},z936:{picture:"z936",size:[531,720],asset:"voice_message_beep",preview:[177,240]}};function Ie(r,n=!1){if(!r.picture)return null;let p=Pe[r.id],t=p&&(p.picture===r.picture||p.asset===r.picture)?p:null,[v,w]=n&&t?.preview||t?.size||r.size||[1,1],d=t?.crop,s=d?d[2]-d[0]:v,f=d?d[3]-d[1]:w;return{aspect:s/f,w:v,h:w,crop:d,standard:!n||!!d}}var He="plain-chart-brightness",ni=864e5,si=[...Ce,Oe],De=r=>new Date(r*ni).toISOString().slice(0,10),C=(r,n,p="")=>i("button",{type:"button",onclick:n,title:c(r),"aria-label":c(r)},p||c(r)),pi=r=>z(V(r.title)),oi=r=>r.basis?c(`basis.${r.basis}`):r.order?.kind?c(`kind.${r.order.kind}`):"",li=r=>[...new Set([r.from,r.to].filter(Boolean))].map(n=>L(n)||n).join(" – "),ne=!1,Y;function Le(){Y||(Y=new CSSStyleSheet,Y.replaceSync(Te+Ee),document.adoptedStyleSheets=[...document.adoptedStyleSheets,Y])}function Hi(){try{return ne||localStorage.getItem(He)==="1"}catch{return ne}}function Li(){Le();let r=i("h2",{id:"plain-bright-title"},c("chart.bright.title")),n=C("chart.bright.stay",()=>t.close());n.autofocus=!0;let p=C("chart.bright.open",()=>t.close("open")),t=i("dialog",{class:"plain-bright","aria-labelledby":r.id,"aria-describedby":"plain-bright-text"},r,i("p",{id:"plain-bright-text"},c("chart.bright.text")),i("div",{class:"plain-bright-actions"},n,p)),v=new Promise(w=>t.addEventListener("close",()=>{let d=t.returnValue==="open";if(t.remove(),d){ne=!0;try{localStorage.setItem(He,"1")}catch{}}w(d)},{once:!0}));return document.body.append(t),t.showModal(),{result:v,close:()=>t.close()}}function ci(r,n=!1,p=!1){if(!r.picture)return null;let t=!n&&r.id==="ps4_cover",v=!n&&r.id==="ford_text"?"ford_text_places":r.picture,w=t?U["chart-ps4-office"]:ke(v),d=t?U["chart-ps4-office-small"]:/^life_step_4[12]$/.test(v)?w:ye(v),s=i("img",{alt:n?z(V(r.caption)):"",loading:n?"lazy":"eager",decoding:"async"}),f=n&&["ps4_cover","ford_text"].includes(r.id)?null:Ie(r,p);if(s.frameGeometry=f,s.addEventListener("load",()=>{s.style.setProperty("--native-width",`${s.naturalWidth}px`),s.style.setProperty("--native-height",`${s.naturalHeight}px`)},{once:!0}),s.addEventListener("error",()=>{d!==w&&s.getAttribute("src")!==w&&(s.src=w)}),f?.crop){let[O,k,y,u]=f.crop,x=y-O,m=u-k;s.style.cssText=`left:${-O/x*100}%;top:${-k/m*100}%;width:${f.w/x*100}%;height:${f.h/m*100}%`}return n?s.src=w:(s.fullPicture=w,s.frameSource=f.standard?w:d,p&&(s.src=s.frameSource)),s}function di(r){let n=r.address||r.link;return!n||/\/\/[^/]*discord(?:app)?\.com\//i.test(n)?null:je(n)}function ui(r,n){return async function p(t,v){if(!Number.isInteger(t)||!v?.isConnected)return;let w=v.querySelector(".acts button[aria-expanded]"),d=v.nextElementSibling;if(d?.classList.contains("plain-neighbours")){d.remove(),w?.setAttribute("aria-expanded","false");return}let s=i("section",{class:"plain-neighbours","aria-busy":"true"},i("p",{role:"status"},c("card.wait")));v.after(s),w?.setAttribute("aria-expanded","true");try{let{placeOf:f,said:O,briefDay:k}=await import("./talks-d99f8fbf.js"),y=await f(t);if(!y)throw new Error("conversation");let{row:u,one:x,at:m}=y,S=x.members.slice(Math.max(m-3,0),m+4).filter(A=>A!==t),E=S.length?await O(S):[];if(n.aborted||!s.isConnected)return;s.replaceChildren(...E.map((A,J)=>{let b=S[J],q=x.members.indexOf(b);return r({...A,i:b,who:x.names[q],when:k(x.times[q]),place:u.channel,around:p})})),E.length||s.append(i("p",{},c("search.none")))}catch{!n.aborted&&s.isConnected&&s.replaceChildren(C("error.again",()=>{s.remove(),p(t,v)}))}finally{s.removeAttribute("aria-busy")}}}function Bi(r,n){Le();let{finds:p,strip:t}=n,v=new AbortController,{signal:w}=v,d=0,s=0,f=-1,O=null,k="",y=0,u=null,x="",m=i("input",{id:"plain-find-query",type:"search",autocomplete:"off",value:p.filter.q,oninput:()=>{clearTimeout(d),d=setTimeout(()=>n.search(m.value),m.value.trim()?250:0)}}),S=C("search.clear",()=>{m.value="",n.search(""),m.focus()},"×"),E=i("output",{class:"plain-count","aria-live":"polite"}),A=i("div",{class:"plain-filters"}),J=i("div",{class:"plain-bar"},i("div",{class:"plain-query"},m,S),E,A),b=i("aside",{class:"plain-detail links-detail",hidden:!0,"aria-label":c("card")}),q=i("div",{class:"plain-detail-body"}),B=C("solved.play",()=>s?$():Ge(),"▶"),F=C("time.all",()=>{$(),G(t.last)}),K=i("output",{class:"plain-date",for:"plain-date"}),P=i("input",{type:"range",id:"plain-date",min:t.first,max:t.last,step:1,value:t.to,oninput:()=>{$(),G(Number(P.value))}}),Q=i("div",{class:"plain-months","aria-hidden":"true"}),se=i("div",{class:"plain-axis","aria-hidden":"true"}),Be=i("div",{class:"plain-time"},B,K,i("div",{class:"plain-scale"},Q,P,se),F),X=i("div",{class:"plain-board"}),I=i("section",{class:"plain-chart links-chart"},J,X,Be,b),Fe=ui(n.message,w),pe=()=>{let e=u?.api?.place();u?.leave(),u=Me("chart",p,{site:!0,open:a=>a?a!==k&&n.select(a):k&&n.close(),enter:()=>{},escape:()=>{},touched:()=>s&&$()}),X.replaceChildren(u.frame),u.live(),e&&u.ask(a=>a.go(e))};function G(e){t.set(e>=t.last?"":De(e)),oe()}function Z(){let e=c(s?"solved.pause":"solved.play");B.textContent=s?"Ⅱ":"▶",B.title=z(e),B.setAttribute("aria-label",z(e))}function $(){s&&cancelAnimationFrame(s),s=0,Z()}function Ge(){let e=t.to>=t.last?t.first:t.to,a=performance.now(),o=-1/0,g=l=>{let _=Math.min(t.last,e+Math.floor((l-a)/4));_!==f&&(l-o>=90||_>=t.last)&&(o=l,G(_),f=_),_>=t.last?$():s=requestAnimationFrame(g)};f=-1,s=requestAnimationFrame(g),Z()}function Ne(){let e=Math.max(1,...t.counts);Q.replaceChildren(...(t.months||[]).map((o,g)=>i("i",{"data-day":o,style:`--bar-height:${100*Math.sqrt((t.counts[g]||0)/e)}%`})));let a=[...new Set((t.months||[]).map(o=>De(o).slice(0,4)))];se.replaceChildren(...a.map(o=>i("span",{},o)))}function oe(){if(O!==t.until){O=t.until;for(let e of Q.children)e.toggleAttribute("data-future",Number(e.dataset.day)>t.to);P.value=t.to,K.textContent=t.until?L(t.until):c("time.all"),P.setAttribute("aria-valuetext",z(K.textContent)),F.hidden=!t.until}}function Re(){A.replaceChildren(...si.map(e=>{let a=C(`state.${e}`,()=>{let{states:o}=p.filter;o.has(e)?o.delete(e):o.add(e),n.refresh()});return a.dataset.state=e,a.removeAttribute("title"),a.removeAttribute("aria-label"),a.replaceChildren(i("i",{"aria-hidden":"true"}),i("span",{},ae(e)),i("b")),a}))}function le(){(document.activeElement!==m||!p.filter.q)&&(m.value=p.filter.q),S.hidden=!p.filter.q,E.replaceChildren(xe(p.shown.length,"find"));for(let e of A.children){let a=e.dataset.state;e.setAttribute("aria-pressed",p.filter.states.has(a)),e.lastChild.textContent=ge(p.counts[a]||0)}oe(),u.live()}function We(e,a){let o=re(e,p.day),g=i("h2",{tabIndex:-1,title:pi(e)},V(e.title)),l=i("p",{class:"plain-detail-meta","data-state":o},i("i",{"aria-hidden":"true"}),ae(o),i("span",{},p.day&&e.to>p.day?L(e.from):li(e)));return a.append(g),{title:g,meta:l}}function ce(){let e=u.api?.slot(),a=u.frame.getBoundingClientRect(),o=I.getBoundingClientRect();e&&(Object.assign(b.style,{left:`${a.left-o.left+e.left}px`,top:`${a.top-o.top+e.top}px`,width:`${e.width}px`,height:`${e.height}px`}),b.dataset.low=e.width>innerWidth*.8?"1":"")}function de(e){let a=u.api?.around();if(!a||a.all<2)return null;let{words:o}=a,g=e===a.sel?"":u.frame.host.why(a.sel,e),l=j=>`<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="${j}"/></svg>`,_=(j,M,ee)=>{let N=i("button",{type:"button","aria-label":M,title:M,onclick:()=>u.api.step(j)});return N.innerHTML=l(ee),N};return i("div",{class:"links-walk"},i("div",{},i("b",{},`${o.of}: ${a.name}`),i("span",{},_(-1,o.prev,"M14.5 5l-7 7 7 7"),i("output",{},o.count.replace("{n}",a.n).replace("{all}",a.all)),_(1,o.next,"M9.5 5l7 7-7 7"))),g&&i("p",{},i("b",{},`${a.role==="from"?o.why_from:a.role==="to"?o.why_to:o.why_rel} «${a.name}»`),g))}async function ue(e,{step:a=-1,scroll:o,focus:g}={}){let l=p.at.get(e);if(!l)return;let _=o??(e===k&&!b.hidden?q.scrollTop:0),j=++y;k=e,b.dataset.find=e,u.ask(W=>{if(j!==y)return;W.state().open_!==e&&W.show(e),ce();let H=de(e);b.querySelector(".links-walk")?.remove(),H&&b.querySelector(".plain-detail-head")?.after(H)});let M=i("div",{class:"plain-detail-head"}),{title:ee,meta:N}=We(l,M),ve=C("card.close",n.close,"×");ve.classList.add("plain-panel-close"),M.append(ve);let Je=i("p",{class:"plain-description"},l.id==="ps4_cover"&&V(l.answer)||Se(l)||V(l.answer)||V(l.about)),ie=ci(l,!0),R=ie?.frameGeometry,me=R?i("span",{class:"plain-detail-picture",style:`aspect-ratio:${R.aspect};width:min(100%,${Math.min(R.w,380*R.aspect)}px)`},i("span",{class:"plain-picture-content"},ie)):ie,D=i("p",{role:"status"},c("card.wait")),be=z(oi(l)),fe=Ve(e),_e=de(e);q.replaceChildren(N,...be?[i("p",{class:"plain-detail-method"},be)]:[],Je,...me?[me]:[],D,...fe?[fe]:[]),b.replaceChildren(M,..._e?[_e]:[],q),q.scrollTop=0,b.hidden=!1,g&&ee.focus({preventScroll:!0}),_&&(q.scrollTop=_);try{if(await Promise.all([p.ready(),n.messages()]),w.aborted||j!==y)return;let W=n.album(l),H=l.text||l.essence?.kind!=="quote"&&l.essence?.text;H&&(!p.day||re(l,p.day)===l.state)&&D.before(i("details",{class:"plain-raw",open:!0},i("summary",{},c("card.string.text")),i("pre",{"data-raw":""},H)));let te=l.steps.map((h,T)=>({step:h,n:T})).filter(({step:h})=>!p.day||!h.date||h.date.slice(0,10)<=p.day);te.sort((h,T)=>(h.step.date||"").localeCompare(T.step.date||"")||h.n-T.n);let ze=i("ol",{class:"plain-steps"},te.map(({step:h,n:T})=>i("li",{"data-step":T+1,"data-message":h.i>=0?h.i:null},i("div",{class:"plain-step-meta"},i("b",{},h.role&&c(`role.${h.label||h.role}`)),h.date&&i("time",{datetime:h.date},L(h.date)||h.date),di(h)),i("p",{},$e(h)),Ae(h),n.stepMessage(h,W,e,Fe))));te.length&&D.before(i("section",{},i("h3",{},c("card.path")),ze)),D.remove(),a>=0?ze.querySelector(`[data-step="${a+1}"]`)?.scrollIntoView({block:"start"}):_&&(q.scrollTop=_)}catch{j===y&&!w.aborted&&D.replaceChildren(C("error.again",()=>ue(e,{step:a})))}}function Ue(){y++,b.hidden=!0,b.replaceChildren(),k="",u.ask(e=>e.shut())}function he(){let e=document.documentElement.lang;x&&x!==e&&pe(),x=e,I.lang=e,m.placeholder=z(c("search.hint")),m.setAttribute("aria-label",z(c("search.hint"))),P.setAttribute("aria-label",z(c("time.to"))),b.setAttribute("aria-label",z(c("card")));for(let[a,o]of[[S,"search.clear"],[F,"time.all"]])a.title=z(c(o)),a.setAttribute("aria-label",a.title);F.textContent=z(c("time.all")),O=null,Z(),Re(),le()}function Ye(){$(),m.value="",p.filter.states.clear(),G(t.last),n.search("")}r.append(I),document.body.dataset.plainChart="",qe()||I.animate([{opacity:0},{opacity:1}],{duration:200,easing:"ease-out"}),pe(),Ne(),he();let we=new ResizeObserver(()=>requestAnimationFrame(ce));return we.observe(X),{open:ue,close:Ue,update:le,relabel:he,reset:Ye,showAll:()=>u.ask(e=>e.home()),bring:e=>u.ask(a=>a.mark(e)),seek:()=>m.focus(),get scroll(){return q.scrollTop},leave(){$(),v.abort(),clearTimeout(d),we.disconnect(),u.leave(),I.remove(),delete document.body.dataset.plainChart}}}export{Hi as allowed,Bi as mount,Li as warning};
