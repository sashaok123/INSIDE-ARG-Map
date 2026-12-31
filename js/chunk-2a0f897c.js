import{a as Wt,c as Ut}from"./chunk-bfb0ebd3.js";import{_40_a as Ft}from"./shared-28a7f0c0.js";import{_41_a as Lt,_41_b as dn}from"./shared-28a7f0c0.js";import{_42_b as Ct,_42_c as Ot,_42_d as me}from"./shared-28a7f0c0.js";import{d as hn,e as ln,n as Ce,u as pn}from"./chunk-c7f05651.js";import{_47_a as cn}from"./shared-28a7f0c0.js";import{_48_c as Jt}from"./shared-28a7f0c0.js";import{_21_b as zt}from"./app-28a7f0c0.js";import{_26_a as sn}from"./app-28a7f0c0.js";import{_10_h as Me,_10_j as de}from"./app-28a7f0c0.js";import{_11_a as Xt,_11_b as an,_11_d as rn,_11_k as on}from"./app-28a7f0c0.js";import{_12_I as qe,_12_aa as nn,_12_fa as pe,_12_m as en,_12_r as le,_12_s as ce}from"./app-28a7f0c0.js";import{_3_l as Zt,_3_u as e}from"./app-28a7f0c0.js";import{_4_h as st,_4_q as Dt,_4_x as $}from"./app-28a7f0c0.js";import{_15_g as he}from"./app-28a7f0c0.js";var mn=`@layer parts{/* The extra routes share the board. The date and the document share the shelf. */\r
.ht-overview:has(.ht-more) .ht-text { gap: 1.6cqh; }\r
.ht-overview:has(.ht-more) h2 { font-size: min(9.5cqw,14.5cqh); }\r
.ht-overview:has(.ht-more) .ht-facts { row-gap: 1.6cqh; }\r
.ht-overview:has(.ht-more) .ht-facts b { font-size: min(11.7cqw,17cqh); }\r
.ht-overview:has(.ht-more) .ht-facts .ht-fact:nth-child(3) b { font-size: min(8.6cqw,13cqh); }\r
.ht-more, .ht-date { display: flex; justify-content: space-between; align-items: center; }\r
.ht-more { gap: 0.33em; font: 750 clamp(var(--px16, 16px),min(5.7cqw,10cqh),30px)/1.16 var(--head); white-space: nowrap; }\r
.rm[data-style=office] .ht-more { font-size: clamp(var(--px16, 16px),5.45cqw,29px); }\r
.ht-date { padding-right: 2%; }\r
.ht-date > a, .ht-proof .ht-numbers > a, .hr-actions > a {\r
  color: inherit; font: 700 min(5.5cqw,17cqh)/1.12 var(--head); text-decoration: underline; text-underline-offset: .14em;\r
}\r
.ht-small .ht-date > a, .ht-small .ht-proof .ht-numbers > a { font-size: 18px; }\r
.hr-actions { display: flex; gap: .6em; align-items: center; justify-content: space-between; }\r
.hr-actions > a { font: 750 1.23em/1.15 var(--head); }\r
/* Leave a fingertip of space per number on the narrow rail. */\r
@container (width < 440px) {\r
  .ht-years:not([hidden]):has(> :nth-child(13)) { display: grid; grid-template-columns: repeat(8,1fr); }\r
  .rm[data-room=stickers] .ht-years:has(> :nth-child(13)) .ht-tab { font-size: var(--px17, 17px); text-underline-offset: 0.12em; }\r
}\r
.ht-small .ht-searching .ht-numbers:has(> :nth-child(3)) { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); }\r
.ht-small .ht-searching .ht-numbers:has(> :nth-child(3)) .ht-open { white-space: normal; font-size: 18px; line-height: 1.35; }\r
.ht-small:has(.ht-years:not([hidden]) > :nth-child(13)) { grid-template-rows: minmax(0,1fr) min(36vw,21%) 88px 105px 44px; }\r
.ht-date .hr-document { font: 700 min(5.75cqw,18cqh)/1.1 var(--head); }\r
.ht-more a:not(.hr-document), .hr-guide a:not(.hr-document), .hr-links > a { color: inherit; text-decoration: underline; text-underline-offset: 0.13em; }\r
.ht-more a:not(.hr-document):hover:where(:not([data-selection])), .hr-guide a:not(.hr-document):hover:where(:not([data-selection])), .hr-links > a:hover:where(:not([data-selection])) { color: inherit; text-decoration-thickness: 0.115em; }\r
.ht-small .ht-date .hr-document { font-size: 18px; }\r
\r
/* Paper in the near foreground, parallel to the glass. */\r
.rm[data-band] .rm-plate:has(.hr-machine) { mask: none; }\r
.rm-page[data-on=printer] { pointer-events: none; }\r
.hr-machine { position: relative; width: 100%; height: 100%; container-type: size; color: #f7e3c9; }\r
.hr-case { --year: clamp(63px,4.5cqw,99px); --feed: clamp(31px,2.6cqw,54px);\r
  position: absolute; inset: 0 auto 0 32.4%; width: min(48%,1080px); display: grid;\r
  grid-template-columns: var(--year) minmax(0,1fr) var(--feed); grid-template-rows: 6.8% 1fr;\r
  pointer-events: auto; isolation: isolate; filter: drop-shadow(2px 10px 12px rgb(7 3 3 / 72%)); }\r
.rm[data-style=office] .hr-case { left: 23.65%; width: min(47.35%,1080px); }\r
/* Continue the existing Timeline plaque up to the printer. Take its edges,\r
   texture and light from x 640–800, y 768–858 in the 2400 × 960 room. */\r
.rm[data-style=place] .rm-plate:has(.hr-machine:not(.hr-phone)) .rm-back::after {\r
  content: ''; position: absolute; left: 26.666667%; top: 80%; width: 6.666667%; height: 9.375%;\r
  background: var(--ground) 28.571429% 88.275862% / 1500% 1066.666667% no-repeat;\r
  transform-origin: left top; transform: matrix(1.74,-.042,0,1,0,0); pointer-events: none;\r
}\r
.hr-head { position: absolute; inset: -0.2% -0.7% auto; height: 10.2%; pointer-events: none; z-index: 2; }\r
.hr-head svg { display: block; }\r
.hr-paper { grid-area: 2 / 2; min-width: 0; min-height: 0; position: relative; overflow: hidden auto;\r
  overscroll-behavior: contain; overflow-anchor: none; touch-action: pan-y; scrollbar-width: none; container-type: inline-size;\r
  /* Keep a lower bound on paper luminance behind the ink, including at the edges. */\r
  color: #040201; background: linear-gradient(#b39270,#b39270), var(--paper) 45% 60% / 190% 142% no-repeat #b58f6d;\r
  background-blend-mode: lighten, soft-light; }\r
.hr-paper:focus-visible:where(:not([data-selection])) { outline: 2px solid #f2bf86; outline-offset: -3px; }\r
.hr-case::after { content: ''; position: absolute; inset: 6.8% var(--feed) 0 var(--year); z-index: 1; pointer-events: none;\r
  background: linear-gradient(#0e0908e0, transparent 0.9%),\r
    linear-gradient(90deg,#26100850,transparent 2.5% 97%,#26100866); }\r
.hr-run { position: relative; line-height: 1.42; font-family: var(--sans); font-size: clamp(var(--px17, 17px),2.6cqw,23px);\r
  background: radial-gradient(ellipse at top,#e9c79710,transparent 80%) top center / 100% 60vh repeat-y; }\r
.hr-run::before,.hr-run::after { content: ''; position: absolute; top: 0; bottom: 0; width: 2%; min-width: 7px;\r
  background: radial-gradient(circle,#211510 0 33%,#473025 34% 38%,#d5b28b 40% 45%,transparent 47%) 50% 0 / 100% 1.3em repeat-y; }\r
.hr-run::before { left: 1%; }\r
.hr-run::after { right: 1%; }\r
.hr-piece { position: absolute; inset: 0 0 auto; padding: 1.05em 7% 0.9em; margin: 0; overflow-wrap: anywhere; color: inherit; }\r
.hr-piece::after { content: ''; position: absolute; bottom: 0; inset-inline: 4%; height: 1px;\r
  background: repeating-linear-gradient(90deg,#46271577 0 7px,transparent 7px 12px); }\r
.hr-piece :is(h2,h3,h4,p,figure) { margin: 0; color: inherit; }\r
.hr-piece h2 { font: 800 2.24em/1 var(--head); margin-bottom: 0.23em; }\r
.hr-piece h3.hr-section { font: 800 2.16em/1 var(--head); color: #100000; margin-bottom: 0.3em; }\r
.hr-piece h4 { font: 800 1.62em/1.05 var(--head); margin-bottom: 0.26em; }\r
.hr-piece p { font: inherit; }\r
.hr-piece[data-kind=intro] { padding-top: 1.65em; }\r
.hr-piece figure { margin-top: 0.8em; container-type: inline-size; }\r
.hr-piece figcaption { font: 700 1em/1.22 var(--sans); }\r
.hr-piece .ht-bars { height: clamp(92px,17cqw,131px); gap: 0 0.6%; padding-top: 0.38em; font-size: clamp(var(--px15, 15px),3.35cqw,22px); }\r
.hr-piece .ht-bars li { padding-bottom: 0.15em; }\r
.hr-piece[data-kind=intro] .ht-bars { grid-template-columns: repeat(8,minmax(0,1fr)); grid-template-rows: 1fr; }\r
.hr-piece[data-kind=intro] .ht-bars li { grid-template: 1em 1fr 1em / 1fr; gap: 2px; }\r
.hr-piece[data-kind=intro] .ht-bars span { grid-area: 3 / 1; justify-self: center; }\r
.hr-piece[data-kind=intro] .ht-bars b { grid-area: 1 / 1; }\r
.hr-piece[data-kind=intro] .ht-bars i { grid-area: 2 / 1; width: 44%; height: max(1.5px,calc(100% * var(--share))); place-self: end center; }\r
.hr-when, .hr-links { font: 700 max(var(--px14, 14px),0.86em)/1.35 var(--sans); }\r
.hr-when { color: #0d0100; margin-bottom: 0.22em; }\r
.hr-links { display: flex; align-items: baseline; flex-wrap: wrap; gap: 0.22em 1.12em; margin-top: 0.5em; }\r
#page .rm a.hr-document, #page .rm .hr-links .source-labels a { text-decoration: none; }\r
.hr-links:empty { display: none; }\r
.hr-links .source-labels { max-width: 100%; }\r
.hr-piece .hr-document { display: inline-block; font: 750 1.4em/1.2 var(--head); margin-bottom: 0.52em; }\r
.hr-piece > p + .hr-copy { margin-top: 0.85em; }\r
.hr-stamps { display: flex; flex-wrap: wrap; gap: 0.52em; margin-top: 0.8em; }\r
.hr-stamps:not(:has(> :nth-child(3))) { grid-column: 2; grid-row: 1 / 3; margin: 0 0 0.6em 0.4em; }\r
.hr-copy:has(.hr-stamps):not(:has(.hr-stamps > :nth-child(3))) { display: grid; grid-template-columns: 1fr auto; align-items: start; }\r
.hr-copy:has(.hr-stamps):not(:has(.hr-stamps > :nth-child(3))) :is(p,.hr-links) { grid-column: 1 / -1; }\r
.hr-copy .hr-stamps:not(:has(> :nth-child(3))) .hr-sticker { width: clamp(45px,11cqw,84px); }\r
.hr-stamps .hr-sticker { display: block; width: clamp(58px,15cqw,112px); aspect-ratio: 1; background: none;\r
  margin: 0; padding: 0; min-height: 0; border: 0; border-radius: 0; color: inherit; }\r
.hr-stamps .hr-sticker svg { width: 100%; height: 100%; display: block; opacity: 0.82; }\r
.hr-stamps .hr-sticker[data-number] { height: auto; aspect-ratio: auto; font: inherit; }\r
.hr-stamps .hr-sticker[data-number] svg { height: auto; aspect-ratio: 1; }\r
.hr-stamps .hr-sticker[data-number]::after { content: attr(data-number); display: block; margin-top: .15em; text-align: center; font-variant-numeric: tabular-nums; }\r
.hr-stamps .hr-sticker:hover:where(:not([data-selection])) svg { opacity: 1; }\r
.hr-stamps .hr-sticker.hr-blank { display: grid; place-items: center; color: #0b0705; background: #fffcf4d1; }\r
.hr-blank .sym { display: block; width: 54%; }\r
.hr-blank .sym svg { display: block; opacity: 1; fill: currentColor; }\r
.hr-piece[data-record=help] { padding-bottom: 1.6em; }\r
.hr-piece[data-record=help] .ht-open { display: block; margin-top: .52em; padding: 0; color: inherit; font: 750 1.4em/1.15 var(--head); }\r
.hr-stamps .hr-sticker:focus-visible:where(:not([data-selection])) { outline: 2px solid currentColor; outline-offset: 2px; }\r
\r
.hr-tabs, .hr-feed, .hr-foot { background: var(--hardware) 47.7% 89.3% / 547% 1610% no-repeat; }\r
.hr-tabs { grid-area: 2 / 1; display: grid; grid-template-rows: repeat(9,1fr); padding: 0.9em 0 1em; }\r
.hr-tabs button.hr-tab { position: relative; display: block; width: 100%; min-height: 0; border-radius: 0; border: 0; margin: 0;\r
  padding: 0; background: none; color: #e5c7ac; font: 700 clamp(19px,min(1.5vw,4cqh),30px)/1 var(--head);\r
  box-shadow: none; }\r
.hr-tabs button.hr-tab:hover:where(:not([data-selection])), .hr-tabs button.hr-tab[aria-pressed=true] { color: #fff2d1; text-decoration: underline; text-underline-offset: 0.18em; }\r
.hr-tab[aria-pressed=true]::before { content: ''; position: absolute; width: 5px; height: 5px; inset: 49% auto auto 7%; border-radius: 50%; background: #ffc58d; box-shadow: 0 0 7px #ff8641; }\r
.hr-feed { grid-area: 2 / 3; display: grid; justify-content: center; padding: 2.2em 0 1em; }\r
.hr-slider { appearance: none; writing-mode: vertical-lr; direction: ltr; margin: 0; padding: 0; min-height: 0;\r
  width: var(--feed); height: 100%; border: none; border-radius: 0; background: linear-gradient(90deg,transparent 42%,#060505 42% 54%,#5a4b40 54% 56%,transparent 56%); cursor: grab; touch-action: none; }\r
.hr-slider::-webkit-slider-thumb { appearance: none; width: calc(var(--feed) * .78); height: 49px; border: 1px solid #372f27; border-radius: 3px; background: repeating-linear-gradient(#8a7561 0 3px,#d0b490 3px 5px,#574338 5px 7px); }\r
.hr-slider::-moz-range-thumb { width: calc(var(--feed) * .78); height: 49px; background: #b4987b; }\r
.hr-slider:active { cursor: grabbing; }\r
.hr-guide, .hr-legend, .hr-left { height: 100%; display: flex; align-items: start; justify-content: center; flex-direction: column; gap: .65em; font: 500 clamp(var(--px16, 16px),1.19vw,24px)/1.33 var(--sans); padding: 0 5%; }\r
.hr-legend { font-size: clamp(var(--px15,15px),.95vw,19px); gap: .45em; }\r
.hr-guide h1, .hr-left h1, .hr-foot h1 { font: 800 2.3em/1 var(--head); margin: 0; }\r
.hr-guide p { margin: 0; color: inherit; }\r
.hr-guide a, .hr-left a { font: 750 1.43em/1.1 var(--head); }\r
.hr-legend b { font: 750 1.56em/1 var(--head); }\r
.hr-left { color: #fff0e0; }\r
.hr-left h1 { font-size: 1.8em; }\r
.hr-phone { background: var(--room-photo) 54% 56% / cover no-repeat; }\r
.hr-machine.hr-phone .hr-case { --year: 44px; --feed: 25px; inset: 0 1.5% 44px; width: auto; }\r
.hr-phone .hr-foot { position: absolute; inset: auto 1.5% 0; height: 44px; display: grid; grid-template-columns: 1fr 1.5fr 1fr; text-align: center; align-items: center; pointer-events: auto; }\r
.hr-phone .hr-foot .pl, .hr-phone .hr-foot h1 { font: 750 18px/1.05 var(--head); color: #fff1e0; padding: 0 2px; }\r
.hr-phone .hr-tabs .hr-tab { font-size: var(--px17, 17px); }\r
.hr-phone .hr-tab[aria-pressed=true]::before { width: 3px; height: 3px; left: 3px; }\r
.hr-phone .hr-run { font-size: var(--px15, 15px); line-height: 1.29; }\r
.hr-phone .hr-piece { padding-left: 6%; padding-right: 6%; }\r
.hr-phone .hr-piece .ht-bars { height: 78px; }\r
.hr-piece[data-kind=search] .ht-bars { grid-template: 1fr 1fr / repeat(4, minmax(0,1fr)); gap: 0.32em 3%; height: auto; }\r
.hr-piece[data-kind=search] .ht-bars li { grid-template: 1em 1em / 1fr 1em; gap: 0 .18em; align-items: center; }\r
.hr-piece[data-kind=search] .ht-bars span { grid-area: 1 / 1 / 2 / -1; justify-self: start; }\r
.hr-piece[data-kind=search] .ht-bars b { grid-area: 2 / 2; }\r
.hr-piece[data-kind=search] .ht-bars i { grid-area: 2 / 1; width: max(1px,calc(100% * var(--share))); height: .54em; justify-self: start; }\r
@container (width < 410px) {\r
  .hr-piece[data-kind=search] .ht-bars { grid-template: repeat(4,1fr) / 1fr 1fr; }\r
}\r
.hr-phone .hr-piece h2 { font-size: 2em; }\r
.hr-phone .hr-when, .hr-phone .hr-links { font-family: var(--head); font-size: var(--px17, 17px); }\r
\r
.ht-people .ht-text { gap: 0.6em; }\r
.ht-people .ht-text h2 { font-size: 1.4em; }\r
.ht-person { display: grid; gap: 0.36em; }\r
.ht-people .ht-person h3 { font: 800 2em/1 var(--head); }\r
.ht-people .hr-links { margin: 0; gap: .16em .88em; font: 700 max(var(--px17, 17px),1.07em)/1.28 var(--head); }\r
.ht-choose { display: grid; align-items: center; }\r
.rm[data-room=stickers] .ht-choose select { box-shadow: none; min-width: 0; width: 100%; border: 0; min-height: 0; color: inherit; background: transparent; font: 750 clamp(19px,5cqw,28px)/1 var(--head); padding: 0; text-align: center; cursor: pointer; }\r
.ht-choose option { background: #201a16; color: #fff1dd; }\r
.ht-proof .ht-numbers { text-align: center; font: 700 clamp(var(--px16, 16px),5.8cqw,26px)/1 var(--head); }\r
.ht-proof .ht-numbers .ht-open { min-height: 0; padding-block: 0 0.14em; font: inherit; }\r
.ht-small .ht-info.ht-proof .ht-numbers .ht-open { font-size: 18px; padding: 0; line-height: 1.12; }\r
.ht-small:has(.ht-people) { grid-template-rows: minmax(0,1fr) min(40vw,25%) 45px 108px 44px; }\r
.ht-small:has(.ht-people) .ht-footer { grid-template-columns: 28% 35% 37%; }\r
\r
/* The four groups share the same painted board as the selected name. */\r
.ht-board.ht-people { display: grid; grid-template: 100% / minmax(0,1fr); align-items: center; }\r
.ht-people .ht-text { height: auto; }\r
.ht-people .ht-text:has(.ht-roles) { gap: .38em; }\r
.ht-roles { display: grid; grid-template-columns: auto auto; justify-content: space-between; gap: .08em .42em; }\r
.rm[data-room=stickers] .ht-roles button.ht-tab {\r
  text-align: left; color: inherit; font: 700 clamp(18px,6.15cqw,30px)/1.12 var(--head); min-height: 25px;\r
  background: none; border: none; box-shadow: none; text-underline-offset: .13em;\r
}\r
.ht-roles .ht-tab.ht-current::before { content: '› '; }\r
.rm[data-room=stickers] .ht-small .ht-roles button.ht-tab { font-size: 5.1cqw; }\r
.ht-grid.ht-dim .ln-hold.ht-lit.ht-update { filter: brightness(1.15); }\r
.ht-grid.ht-dim .ht-face:has(.ht-slip) { display: flex; flex-wrap: wrap; justify-content: center; align-content: center; gap: 3%; }\r
.ht-face .ht-slip { width: 47%; }\r
.ht-grid .ht-face .ht-slip svg { width: 100%; height: auto; }\r
.ht-face .ht-slip.ht-later { filter: brightness(.68); }\r
.ht-stack { display: flex; align-items: center; justify-content: space-evenly; }\r
.ht-stack a.ht-open { display: grid; justify-items: center; gap: 4px; font-size: clamp(var(--px17, 17px),5cqw,25px); }\r
.ht-stack svg { display: block; width: min(15cqw,40cqh); height: auto; }\r
.ht-small .ht-stack svg { width: 35px; }\r
.ht-small .ht-stack a.ht-open { font-size: var(--px17, 17px); }\r
.ht-people .ht-person .hr-links { gap: .12em .78em; }\r
.ht-people .ht-person:has(#page-title) { gap: .26em; }\r
.ht-people .ht-person #page-title { font-size: 1.86em; }\r
.ht-proof .ht-intro .hr-links { margin: 0; gap: .2em .85em; font: 700 clamp(var(--px17, 17px),min(5cqw,16cqh),25px)/1.15 var(--head); }\r
.ht-proof .hr-links a { color: inherit; }\r
.ht-long .ht-person p { line-height: 1.16; }\r
.ht-small:has(.ht-long) { grid-template-rows: minmax(0,1fr) min(29vw,19%) 45px 100px 44px; }\r
.ht-small .ht-proof .ht-intro .hr-links { font-size: var(--px17, 17px); }\r
\r
.ht-overview .ht-more:has(> :nth-child(4)) { font-size: clamp(var(--px16, 16px),4.75cqw,27px); }\r
.rm[data-style=office]:not(:has(.ht-small)) .ht-overview .ht-more:has(> :nth-child(4)) {\r
  display: grid; grid-template-columns: auto auto; justify-items: start; row-gap: .48em; font-size: 6.2cqw;\r
}\r
.hr-piece p + p { margin-top: .52em; }\r
.hr-piece[data-record=help] .hr-copy > a { display: inline-block; margin-top: .4em; font: 750 1.4em/1.15 var(--head); color: inherit; text-decoration: underline; }\r
.hr-credits .hr-tabs { grid-template-rows: none; grid-auto-rows: 1fr; }\r
.hr-credits .hr-line { user-select: text; white-space: pre-wrap; font-weight: 650; }\r
.hr-credits .hr-piece[aria-current=true] h4 { text-decoration: underline; text-underline-offset: .12em; }\r
.hr-legend a { color: inherit; text-decoration: underline; text-underline-offset: .14em; }\r
.hr-credits .hr-piece .ht-open { padding: 0; color: inherit; font: 750 1.35em/1.25 var(--head); }\r
.hr-guide:has(button) { gap: .42em; }\r
.hr-guide button.ht-open { text-align: left; min-height: 0; font: 700 1.28em/1.18 var(--head); padding: 0; }\r
.hr-guide:has(button) h1 { font-size: 1.9em; margin-bottom: .2em; }\r
\r
/* Keep the first line clear of the fittings on both surfaces. */\r
.rm-page:is([data-on=glass],[data-on=words]) .ht-info:is(.by-year,.ht-since) { padding-top: 7px; }\r
.rm-page .ht-info .ht-date { padding-left: 1.8%; white-space: nowrap; gap: 2%; }\r
.rm-page .ht-date .ht-fact { font-size: min(5.7cqw,18cqh); padding-left: 0; }\r
.rm-page .ht-date > a { font-size: min(5.18cqw,16.5cqh); }\r
.rm-page[data-on=slide] .ht-people .ht-text { padding: 0.32em 4%; }\r
.rm-page[data-on=slide] .ht-people:not(.ht-long) .ht-person p { line-height: 1.18; }\r
.rm-page[data-on=slide] .ht-text:has(.ht-body:not(.ht-cards)) { gap: 0.17em; }\r
.rm-page[data-on=slide] .ht-body:not(.ht-cards) article { gap: 0.14em; }\r
.rm-page[data-on=slide] .ht-body.ht-cards:not(.ht-search) { gap: 0.24em; }\r
.rm-page[data-on=slide] .ht-text:has(.ht-body:not(.ht-search)) .ht-tabs .ht-tab[aria-pressed] {\r
  line-height: 1.2; min-height: 24px; text-underline-offset: 0.13em;\r
}\r
@container (height < 285px) {\r
  .ht-board .ht-cards .ht-entry p { line-height: 1.12; }\r
  .ht-board .ht-text:has(.ht-cards) h2 { font-size: 1.55em; }\r
  .ht-board .ht-cards .ht-entry h3 { line-height: 1; }\r
}\r
\r
.rm-page:is([data-on=glass],[data-on=words]) .ht-info.ht-since { padding-bottom: 9px; }\r
.rm-page:is([data-on=glass],[data-on=words]) .ht-info.by-year { padding-bottom: 9px; }\r
.rm-page:is([data-on=glass],[data-on=words]) .hr-legend { gap: .32em; line-height: 1.16; }\r
.rm-page:is([data-on=glass],[data-on=words]) .ht-info.by-year .ht-entry { line-height: 1.1; }\r
\r
#page :is(.ht-more,.hr-guide,.hr-left,.hr-actions,.hr-links,.ht-numbers,.ht-info) a:has(>.source-tag) { text-decoration:none; display:inline-flex; align-items:center; min-width:0; max-width:100% }\r
#page :is(.ht-more,.hr-guide,.hr-left,.hr-actions,.hr-links,.ht-numbers,.ht-info) > a > .source-tag { white-space:normal; line-height:1.03; text-wrap:balance }\r
#page .ht-more .source-tag {font:inherit; padding-inline:4px; gap:3px}\r
#page .ht-more .source-tag > i {width:14px;height:14px}\r
#page .hr-links .source-tag {white-space:normal;line-height:1.05}\r
#page .hr-links .source-tag > span {min-width:0;overflow-wrap:break-word}\r
#page .ht-info.by-year:has(.ht-card-link) .ht-event {padding-inline:2%}\r
#page .ht-info.by-year:has(.ht-card-link) .ht-entry p {line-height:1.08}\r
#page .ht-text:has(.ht-cards:not(.ht-search)) .ht-entry p {line-height:1.12}\r
#page .ht-text:has(.ht-cards:not(.ht-search)) .ht-card-link .source-tag,\r
#page .ht-info.by-year .ht-card-link .source-tag {font-size:18px;gap:3px;padding-inline:5px}\r
#page .hr-guide .ht-open,#page .hr-actions .ht-open,#page .ht-event .ht-open,#page .ht-numbers .ht-open {\r
  display:inline-flex;justify-content:center;align-items:center;min-height:31px;padding:3px 7px;border:1px solid #7e694f;\r
  color:#291f15;background:linear-gradient(95deg,#e9d4a8,#f5e7c9);text-decoration:none;box-shadow:0 1px 2px #20140555\r
}\r
#page .hr-guide .ht-open {min-height:0;line-height:1.08}\r
#page .ht-small .ht-open, #page .hr-phone .ht-open {min-height:44px}\r
#page .ht-info .source-labels {margin-block:1px}\r
#page .hr-links .source-labels .source-group > .source-link {flex:1;min-width:0;text-decoration:none}\r
#page .hr-links .source-labels .source-group > .source-turn {flex:none}\r
\r
#page .hn-board:has(.hn-notes:not([hidden])) .ht-text {padding:8px 3.6%;justify-content:center}\r
#page .hn-board:has(.hn-notes:not([hidden])) h2,\r
#page .ht-board .ht-text:has(.ht-cards:not(.ht-search)) > h2,\r
#page .hc-board .ht-text > h2 {position:absolute;clip-path:inset(50%);overflow:hidden;white-space:nowrap;inline-size:1px;block-size:1px;margin:0;padding:0}\r
#page .hn-notes .ht-more > a .source-tag {width:100%;padding-inline:3px;line-height:1.03}\r
#page .hn-notes {gap:2cqh}\r
#page .hn-notes .ht-facts .ht-fact {text-decoration:none}\r
#page .ht-small:has(.hn-notes:not([hidden])) {grid-template-rows:minmax(0,1fr) min(24vw,15%) 69px 117px 44px}\r
#page .ht-small:has(.ht-people) {grid-template-rows:minmax(0,1fr) min(29vw,18%) 44px 125px 44px}\r
#page .ht-small .ht-info.ht-proof {grid-template-rows:45px minmax(0,1fr)}\r
#page .ht-people .hr-links .source-labels {margin:2px 0}\r
#page .ht-people .hr-links .source-tag {white-space:normal}\r
#page .ht-info.by-year .ht-card-link {margin-bottom:0}\r
#page .ht-info.by-year:has(.ht-card-link) .ht-event {padding-inline:1%}\r
#page .ht-info.by-year .ht-entry .ht-card-link .source-tag {padding-inline:3px}\r
#page .hr-phone .source-tag {box-sizing:border-box}\r
#page .ht-small :is(.hr-links,.ht-numbers,.ht-event,.ht-more) .source-tag {min-height:44px}\r
#page .rm-page[data-on=slide] .ht-text:has(.ht-body.ht-cards:not(.ht-search)) {height:100%;padding-inline:3%;justify-content:center}\r
\r
#page .ht-entry .ht-origin {display:block;line-height:1.12}\r
#page .ht-entry .ht-origin .ht-status {font:inherit;color:inherit;white-space:normal}\r
#page .ht-text:has(.ht-cards:not(.ht-search)) .ht-body {row-gap:.3em}\r
#page .ht-event:has(.ht-entry) .ht-entry {min-width:0}\r
#page .ht-info.by-year .ht-event:has(.ht-entry) {align-items:safe center}\r
\r
#page .ht-info.by-year .ht-entry .ht-origin {display:inline}\r
#page .ht-info.by-year .ht-entry .ht-origin::after {content:' · '}\r
#page .ht-info.by-year:has(.ht-origin) .ht-entry h3 {line-height:1.04}\r
#page .ht-text:has(.ht-origin) .ht-tabs .ht-tab[aria-pressed] {line-height:1.17;min-height:28px}\r
#page .ht-text:has(.ht-origin) .ht-entry p br.thought,#page .ht-info .ht-entry:has(.ht-origin) p br.thought {margin-top:.12em}\r
#page .hc-board .hc-card p {white-space:normal}\r
\r
.rm[data-style=place] .hr-machine .hr-head {\r
  overflow: visible;\r
  filter: drop-shadow(2px 7px 5px #120806b8);\r
}\r
.rm[data-style=place] .hr-machine .hr-head::before {\r
  content:''; position:absolute; inset: 0 -2% -16%; z-index:-1;\r
  background: var(--roller-strap) left top / auto 100% no-repeat,var(--roller-strap) right top / auto 100% no-repeat;\r
  filter: sepia(.48);\r
}\r
.rm[data-style=place] .hr-machine .hr-paper {\r
  background: var(--paper) 45% 60% / 190% 142% no-repeat #433331;\r
  background-blend-mode:multiply;\r
  color:#fff4d9;\r
}\r
.rm[data-style=place] .hr-machine .hr-piece :is(h3.hr-section,.hr-when,.hr-links a,.ht-bars b,.ht-bars span,figcaption,.hr-document) { color:#ffebc9 }\r
.rm[data-style=place] .hr-machine .hr-piece .ht-bars i { background-color:#efc584 }\r
.rm[data-style=place] .hr-machine .hr-case::after {\r
  background:linear-gradient(#110807f0,transparent 2.3%),linear-gradient(90deg,#17090888,transparent 4% 96%,#100707aa);\r
}\r
}`;pe("hunt-read",mn);var Tt=t=>"#view=stickers&at=hunt&part="+t,vn="#view=people&list=stickers",Se=()=>({en:["People","Raezores’s notes","Source","Entries with photos","Scroll through the hunt","Year","Top"],ru:["Люди","Записки Raezores","Источник","Записи с фото","Прокрутить ленту","Год","Начало"],da:["Personer","Raezores’ noter","Kilde","Poster med foto","Rul gennem jagten","Årstal","Start"]})[st()],Pt=(t,a)=>e("a",{href:t==="people"?vn:Tt(t),"data-keep":"hunt-"+t},Lt(Tt(t),a)),ge=()=>Pt("channels",{en:"Channels",ru:"Каналы",da:"Kanaler"}[st()]);function wn(t){if(!t.full?.length)return null;let a=t.search.find(n=>n.id==="help");return e("nav",{class:"ht-more"},Pt("all",t.full_title[st()]),t.people?.length&&Pt("people",{en:"Who helped with the sticker hunt",ru:"Кто помог в охоте на стикеры",da:"Hvem hjalp med jagten på klistermærkerne"}[st()]),a&&e("a",{href:Tt("search")+"&card=help","data-keep":"hunt-help"},Lt(Tt("search"),a.title[st()])),t.credits?.items?.length?Pt("credits",t.credits.short[st()]):null)}var Le=t=>cn($("stickers.panel.have"),{"data-keep":"hunt-send",onclick:()=>t.add("","",{kind:"sticker"})});function Qt(t){if(!t.research?.link)return null;let a=Jt(t.research.link,Lt(t.research.link,Se()[1]));return a.className="hr-document",a}var Bn={photos:["Sticker in a photo","Mærke med foto","стикер с фото","стикера с фото","стикеров с фото"],places:["Place with a sign","Plads med tegn","место со знаком","места со знаком","мест со знаком"],missing:["Place still empty","Tom plads","пустое место","пустых места","пустых мест"],lost:["Lost sticker","Mistet mærke","потерянный стикер","потерянных стикера","потерянных стикеров"],unknown:["Unknown sticker","Ukendt mærke","неизвестный стикер","неизвестных стикера","неизвестных стикеров"],reported:["Report without a photo","Melding uden foto","сообщение без фото","сообщения без фото","сообщений без фото"],years:["Year of searching","År med søgning","год поисков","года поисков","лет поисков"]};function Pe(t,a,n,h){let l=new Intl.PluralRules(h).select(n),[x,u,g,r,o]=Bn[a];return h==="ru"?l==="one"?g:l==="few"?r:o:l==="one"?h==="da"?u:x:t.items[a].label[h]}function Dn(t,a){if(a==="da")return t+" "+(t===1?"klistermærke":"klistermærker")+" på væggen";if(a==="en")return t+(t===1?" sticker":" stickers")+" on the wall";let n=new Intl.PluralRules("ru").select(t);return t+" "+(n==="one"?"стикер":n==="few"?"стикера":"стикеров")+" на стене"}var Te=t=>[...new Set([...t.stickers,...t.updated||[]])];function te(t,a=!1){let n=[t.link,...t.links||[]].filter(Boolean);return e("div",{class:"hr-links"},n.length?dn(n,a):null)}function Fn(t){let a=new Map;for(let[u,g]of Object.entries({chapter:t.chapters,search:t.search,record:t.records||[],person:t.people,research:t.research.cards,reported:t.reported,card:t.cards}))for(let r of g)a.set((r.kind||u)+"/"+r.id,r);let n=[{kind:"intro",mark:""}],h=new Set,l="";for(let{kind:u,year:g,id:r}of t.full){let o=a.get(u+"/"+r);if(!o)continue;let i=g?String(g):u==="person"?"people":u==="record"?"records":u,s=!h.has(i);s&&(l=i),h.add(i),(u!=="search"||r!=="help")&&n.push({kind:u,item:o,mark:l,first:s})}let x=a.get("search/help");return x&&n.push({kind:"search",item:x,mark:"help",first:!0}),n}function Wn({data:t,platformBars:a,stamp:n,chapterDate:h,given:l},x){let{kind:u,mark:g,first:r,item:o}=x,i=st(),s=Se(),c=t.sum,p=f=>e("h3",{class:"hr-section"},f),m=e("article",{class:"hr-piece","data-kind":u});if(u==="intro"){let f=Object.entries(c.numbers_by_year).map(([M,G])=>({label:M,count:G}));return m.append(e("h2",{id:"hr-start"},Ft()),e("p",{},t.overview.intro[i]),e("figure",{},e("figcaption",{},c.numbers_label[i]),a(f))),m}m.dataset.record=o.id,r&&g!=="help"&&(g==="research"?m.append(p(t.research.title[i]),Qt(t),e("p",{},t.research.text[i])):g==="people"?m.append(p(t.people_title[i]),e("p",{},t.people_note[i])):g==="records"?m.append(p(t.records_title[i])):g==="search"?m.append(p(t.search_title[i])):m.append(p(g)));let w=o.from||o.day,z={lost:t.overview.items.lost,unknown:t.overview.items.unknown,reported:t.overview.items.reported}[u],A=[(o.from?h(o):w&&n(w))?.replace(/\sг\.$/,""),z?.label[i],o.status&&t.status_labels[o.status][i]].filter(Boolean),D=[],y=u==="person"?Te(o):o.stickers||[],P=u==="person"&&y.length>3;for(let f of P?[]:y){let M=String(f).padStart(3,"0"),G=zt(M);G&&D.push(e("button",{class:"hr-sticker",type:"button","aria-label":$("sticker.one",{n:M}),"data-number":M,innerHTML:G,onclick:()=>l.sticker(M)}))}if(!D.length&&(u==="lost"||u==="unknown")){let f=o.symbol==="."?"•":o.symbol;D.push(e("span",{class:"hr-sticker hr-blank","aria-hidden":!0},f&&de(f)))}let N=/^\d{4}$/.test(g)?g:w?.slice(0,4);N&&!D.length&&(!r||g!==N)&&m.append(p(N));let I=e("div",{class:"hr-copy"},A.length>0&&e("div",{class:"hr-when"},A.join(" · ")),e("h4",{},o.name||o.title[i]),o.text[i].split(/\n\s*\n/).map(f=>e("p",{},f)),te(o));return D.length&&I.append(e("div",{class:"hr-stamps"},D)),P&&I.append(e("div",{class:"hr-links"},e("a",{href:Tt("people")+"&person="+encodeURIComponent(o.id)},Lt(Tt("people"),Dn(y.length,i))))),o.bars?.length&&I.append(e("figure",{},e("figcaption",{},s[3]),a(o.bars))),g==="help"&&(I.append(Le(l)),t.credits?.items?.length&&I.append(Pt("credits",t.credits.title[i]))),m.append(I),m}function Un(t){return[{mark:""},...t.items.map((a,n)=>({item:a,first:!0,mark:String(n+1).padStart(2,"0")}))]}function Vn({credits:t},{item:a,mark:n}){let h=st();if(a)return e("article",{class:"hr-piece","data-record":a.id},e("h4",{},n,"  ",a.title[h]),e("p",{},a.text[h]),te(a));let l=e("button",{class:"ht-open",type:"button","aria-live":"polite","data-keep":"hunt-copy",onclick:()=>sn(t.line,l)},$("card.copy")),x=e("p",{class:"hr-line",lang:"en"});for(let u of t.line.split(/(?<=[^:/]\/)/))x.append(u,e("wbr"));return e("article",{class:"hr-piece","data-kind":"intro"},e("h2",{},t.title[h]),e("p",{},t.intro[h]),x,e("div",{class:"hr-actions"},l,ge()))}function $n({paper:t,run:a,slider:n,tabs:h,rows:l,given:x,make:u,page:g,head:r}){let o=x.hunt.part()==="credits",i=new Map([["",0]]);l.forEach((v,S)=>{v.first&&i.set(v.mark,S)});let s=new Map,c=[0],p=[],m=0,w=-1,z=0,k=0,A=x.hunt.mark(),D=0,y=null,P=()=>{for(let v=0;v<l.length;v++)c[v+1]=c[v]+p[v];a.style.height=c.at(-1)+"px"},N=v=>{let S=0,V=l.length;for(;S+1<V;){let it=S+V>>1;c[it]<=v?S=it:V=it}return S},I=v=>{let S=u(l[v]);return s.set(v,S),a.insertBefore(S,s.get(v+1)||null),S},f=v=>{for(let S of h.children)S.setAttribute("aria-pressed",String(v===S.value));if(o)for(let[S,V]of s)V.setAttribute("aria-current",String(l[S].mark===v));else v!==A&&x.hunt.part()==="all"&&x.hunt.set("","all",1,v);A=v};function M(){if(m=0,!t.clientHeight||!t.clientWidth)return;let v=w<0?A==="help":t.scrollTop+t.clientHeight>=a.clientHeight-1,S=t.clientWidth!==z||t.clientHeight!==k,V=w<0?i.get(A)||0:N(t.scrollTop+.5),it=w<0?0:t.scrollTop-c[V];if(S){z=t.clientWidth,k=t.clientHeight;let F=parseFloat(getComputedStyle(a).lineHeight);for(let _=0;_<l.length;_++){let at=l[_],vt=at.item?.text[st()].length||200;p[_]=Math.ceil(F*(5+Math.ceil(vt/(z/(F*.47))))+(at.first?66:0)+(at.item?.stickers?.length?95:0))}P()}w=o?0:Math.max(0,V-1);let ut=c[V]+it,Q=V;for(;Q<l.length&&c[Q]<ut+k;)Q++;Q=o?l.length:Math.min(l.length,Q+1);for(let[F,_]of s)(F<w||F>=Q)&&(_.remove(),s.delete(F));for(let F=Q-1;F>=w;F--)s.has(F)||I(F);if(S){let F=r.querySelector(".hr-roller").getBoundingClientRect().bottom,_=Math.max(0,F-t.getBoundingClientRect().top),at=getComputedStyle(s.get(V));D=_+parseFloat(at.paddingBottom)+parseFloat(at.lineHeight)}let q=!1;for(let[F,_]of s){let at=_.offsetHeight;at!==p[F]&&(p[F]=at,q=!0)}q&&P();for(let[F,_]of s)_.style.top=c[F]+"px";let O=Math.max(0,a.clientHeight-k);if(q||S){let F=v?O:c[V]+it;Math.abs(t.scrollTop-F)>.5&&(t.scrollTop=F)}let T=t.scrollTop;n.max=Math.max(1,O),n.value=T,y&&Math.abs(T-y.top)>1&&(y=null);let X=O-T<=1&&i.has("help")?"help":l[N(T+D)].mark;f(y?.key??X),(c[Q]<T+k-1||c[w]>T+1)&&G()}function G(){m||(m=requestAnimationFrame(M))}function pt(v){t.scrollTop=c[i.get(v)]||0,o&&(y={key:v,top:t.scrollTop}),M()}h.addEventListener("click",({target:v})=>{let S=v.closest("button");S&&pt(S.value)}),n.addEventListener("input",()=>{t.scrollTop=Number(n.value)}),t.addEventListener("scroll",G,{passive:!0}),t.addEventListener("keydown",v=>{let S={ArrowDown:55,ArrowUp:-55,PageDown:k*.86,PageUp:-k*.86,Home:-1/0,End:1/0}[v.key];S!=null&&(v.stopPropagation(),v.preventDefault(),t.scrollTop=Math.min(a.clientHeight,Math.max(0,t.scrollTop+S)))}),n.addEventListener("keydown",v=>{["PageDown","PageUp"].includes(v.key)&&(v.preventDefault(),t.scrollTop+=v.key==="PageDown"?k*.86:-k*.86),v.stopPropagation()});let R=new ResizeObserver(G);R.observe(t);let C=new MutationObserver(()=>{t.isConnected||(R.disconnect(),C.disconnect(),cancelAnimationFrame(m))});C.observe(g,{childList:!0,subtree:!0}),document.fonts.ready.then(G)}function Kn(){let t=Array.from({length:31},(n,h)=>'<path d="M'+(181+h*11)+' 18v17" stroke="#141212" stroke-width="5"/>').join(""),a=[32,115,891,968].map(n=>'<g transform="translate('+n+' 27)"><circle r="7" fill="#131011"/><circle r="5" fill="#544742"/><path d="M-3 3L3 -3" stroke="#141213" stroke-width="2"/></g>').join("");return e("div",{class:"hr-head","aria-hidden":!0,innerHTML:`<svg viewBox="0 0 1000 100" preserveAspectRatio="none" width="100%" height="100%">
    <defs>
      <linearGradient id="hr-metal" x2="0" y2="1">
        <stop stop-color="#322a28"/><stop offset=".065" stop-color="#554741"/><stop offset=".12" stop-color="#3f3432"/><stop offset=".6" stop-color="#241f1f"/><stop offset=".68" stop-color="#151214"/><stop offset="1" stop-color="#100e10"/>
      </linearGradient>
      <linearGradient id="hr-steel" x2="0" y2="1"><stop stop-color="#150f0f"/><stop offset=".3" stop-color="#a28370"/><stop offset=".41" stop-color="#685348"/><stop offset="1" stop-color="#191417"/></linearGradient>
      <radialGradient id="hr-bulb"><stop stop-color="#fff6c2"/><stop offset=".25" stop-color="#ffb44b"/><stop offset=".48" stop-color="#cd5b22"/><stop offset="1" stop-color="#601702" stop-opacity="0"/></radialGradient>
    </defs>
    <path d="M0 18L15 0H985L1000 18V97H940V77H122V97H0Z" fill="url(#hr-metal)" stroke="#0c090a" stroke-width="3"/>
    <path d="M12 12H982M10 49H987" stroke="#d7a58b" stroke-opacity=".19" stroke-width="2"/>
    <path d="M30 54H969V81H30Z" fill="#090809"/><rect x="47" y="56" width="915" height="17" rx="6" fill="url(#hr-steel)"/>
    <path class="hr-roller" d="M135 60H925V76H135Z" fill="#121011" opacity=".92"/>
    <path d="M93 51H143V88H93ZM909 51H957V88H909Z" fill="url(#hr-metal)" stroke="#100e0e" stroke-width="2"/>
    <path d="M105 52V80M111 52V80M117 52V80M922 52V80M928 52V80M934 52V80" stroke="#100e0f" stroke-width="3"/>
    <path d="M550 18H735V34H550Z" fill="#1c1818"/><path d="M554 22H680M554 27H630M554 31H710" stroke="#72594e" stroke-width="2"/>
    <circle cx="822" cy="26" r="10" fill="#100e0e"/><circle cx="822" cy="26" r="14" fill="url(#hr-bulb)"/>
    <circle cx="855" cy="26" r="8" fill="#151010"/><circle cx="855" cy="26" r="5" fill="#5c2619"/>
    ${t}${a}
  </svg>`})}function kn(t){let{data:a,page:n,cells:h,gridOf:l,first:x,wall:u,given:g,graphic:r,modes:o}=t,i=st(),s=Se(),c=g.hunt.part()==="credits"?a.credits:null,p=c?Un(c):Fn(a);return Ut(n,(m,w)=>{let z=!Wt(),k=m==="office",A=Ot(()=>g.sticker("hunt"),a.overview.title[i]),D=Ct("hunt-people",vn,s[0]),y=c?c.title[i]:a.full_title[i],P=e("div",{class:"hr-run"}),N=e("div",{class:"hr-paper",tabIndex:0,role:"region","aria-label":y},P),I=e("input",{class:"hr-slider",type:"range",min:0,max:1e3,value:0,"aria-label":s[4],"aria-orientation":"vertical"}),f=(q,O)=>e("button",{type:"button",class:"hr-tab",value:q,"data-keep":"hunt-go-"+q},O),M=e("nav",{class:"hr-tabs","aria-label":c?y:s[5]},f("",s[6]));for(let{first:q,mark:O,item:T}of p){if(!q||!c&&!/^\d{4}$/.test(O))continue;let X=f(O,O);c&&(X.title=T.title[i],X.setAttribute("aria-label",O+" "+X.title)),M.append(X)}let G=Kn(),pt=e("div",{class:"hr-case"},G,M,N,e("div",{class:"hr-feed"},I)),R=e("div",{class:c?"hr-machine hr-credits":"hr-machine"},pt),C=(q,O,T)=>({on:[q],node:O,quad:T}),v={on:["printer"],kind:"screen",window:(q,O)=>[0,0,q,O],node:R};R.style.setProperty("--hardware",r("office-stickers-back-dark")),R.style.setProperty("--paper",r("office-stickers-paper-dark")),R.style.setProperty("--roller-strap",r("place-map-strap")),$n({paper:N,run:P,slider:I,tabs:M,rows:p,given:g,head:G,make:q=>c?Vn(a,q):Wn(t,q),page:n});let V=e("h1",{id:"page-title",tabIndex:-1},y);if(z)return R.classList.add("hr-phone"),R.style.setProperty("--room-photo",r(k?"office-stickers-back-dark":"place-stickers-back-dark")),R.append(e("div",{class:"hr-foot"},A,V,D)),[v];let it=u(h,l,w,x,q=>g.sticker(x.get(q).id),!1);it.paint(1/0,!1);let ut=e("section",{class:"hr-guide"},V);if(c)for(let{mark:q,item:O}of p.slice(1))ut.append(e("button",{type:"button",class:"ht-open",onclick:()=>M.children[Number(q)].click()},q,"  ",O.title[i]));else ut.append(e("p",{},a.research.text[i]),Qt(a),Pt("people",a.people_title[i]));let Q=[C("lines",it.grid),C("plate-1",A)];if(k){let q=a.arrivals[0],O=e("div",{class:"rs-glass ht-glass"},e("button",{class:"sp-hero",type:"button","aria-label":$("sticker.one",{n:q.number}),onclick:()=>g.sticker(String(q.number).padStart(3,"0"))},e("span",{class:"sp-flat",innerHTML:zt(q.number)})));Q.push(C("glass",O,[[298,155],[669,155],[669,526],[298,526]]),C("glass",e("div",{class:"hr-left"},V,c?Pt("all",a.full_title[i]):Qt(a)),[[291,557],[680,557],[680,749],[291,749]]))}else{let q=c?Ct("hunt-all",Tt("all"),a.full_title[i]):Ct("hunt-timeline",Tt("timeline"),o.timeline);Q.push(C("slide",ut),C("plate-2",q,[[653,793],[880,780],[880,827],[653,841]]));let O=c?e("div",{class:"hr-legend"},e("b",{},Pt("people",a.people_title[i])),e("span",{},a.people_note[i])):e("div",{class:"hr-legend"},e("b",{},a.sum.photos+" "+Pe(a.overview,"photos",a.sum.photos,i).toLowerCase()),e("span",{},a.sum.text[i]));Q.push(C("words",O))}return[...Q,v]})}var je=Date.UTC(2019,11,1),ct=(Date.UTC(2026,11,31)-je)/864e5,Vt=t=>new Date(je+t*864e5).toISOString().slice(0,10),Nt=t=>Math.round((Date.parse(t)-je)/864e5),fe=t=>{let a=Nt(t);return a>=0&&a<=ct&&t===Vt(a)};function zn({arrivals:t,chapters:a}){let n=t.map(r=>({...r,n:Nt(r.day),id:String(r.number).padStart(3,"0")})).sort((r,o)=>r.n-o.n),h=new Map;for(let r of n)h.has(r.place)||h.set(r.place,r);let l=a.map(r=>({...r,n:Nt(r.from)})).sort((r,o)=>r.n-o.n),x=[...new Set([0,...n.map(({n:r})=>r),...l.map(({n:r})=>r),ct])].sort((r,o)=>r-o),u=x.map((r,o)=>3e4*(.3*r/ct+.7*o/(x.length-1)));function g(r,o,i){let s=o.findIndex(c=>c>r);return s<0?i.at(-1):i[s-1]+(i[s]-i[s-1])*(r-o[s-1])/(o[s]-o[s-1])}return{first:h,events:n,story:l,timeAt:r=>g(r,x,u),dayAt:r=>Math.floor(g(r,u,x))}}var qn=`@layer parts{/* The heading and the story use the same board as the other sticker pages. */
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
.rm[data-room=stickers] .ht-tabs:has(> :nth-child(4)) .ht-tab[aria-pressed] { font: 700 clamp(var(--px16, 16px), 5.8cqw, 25px)/1.45 var(--head); white-space: nowrap; }
.ht-tab[aria-pressed=true] { text-decoration: underline; text-decoration-thickness: 0.12em; text-underline-offset: 0.3em; }
.ht-body { display: grid; gap: 0.55em; }
.ht-text[data-tight] { gap: 0.15em; }
.ht-text[data-tight] h2 { font-size: 1.5em; }
.ht-text[data-tight] .ht-chapter { gap: 0.1em; }
.ht-text[data-tight] .ht-chapter p { line-height: 1.16; }
.ht-text[data-tight] .ht-chapter h3 { font-size: 1.25em; }
.ht-text[data-tight="2"] h2 { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.ht-body article { display: grid; gap: 0.23em; }
.ht-body time, .ht-source, .ht-line a { font-size: max(var(--px14, 14px), 0.86em); line-height: 1.22; }
.ht-body time { font-weight: 600; }
.ht-source span { font-weight: 550; }
.ht-text:has(.ht-cards) { gap: 0.2em; }
.ht-entry { display: block; white-space: normal; color: inherit; text-align: left; font: inherit; text-decoration: none; line-height: 1.16; }
.ht-summary { padding: .36em .5em; border-inline-start: 5px solid transparent; }
.ht-summary[data-selected] { border-color: currentColor; background: #a57d4233; }
.ht-glass .ht-paper[data-card] { cursor: zoom-in; }
.ht-record-detail { padding: 26px; max-width: min(90vw, 680px); }
.ht-record-detail > button { margin-inline-start: auto; }
.ht-record-detail .ht-paper { position: relative; display: grid; place-items: center; margin: 1em auto; width: min(44vw, 32vh); aspect-ratio: 1; background: #f2e6d0; color: #241e15; }
.ht-record-detail .ht-mark { font-size: min(28vw, 22vh); line-height: 1; }
.ht-record-detail .ht-entry { color: var(--ink); font-size: 19px; }
.ht-record-detail .ht-entry p { line-height: 1.45; margin-top: .5em; }
.ht-entry:hover:where(:not([data-selection])) { color: inherit; }
.ht-entry h3, .ht-entry p { margin: 0; color: inherit; }
.ht-entry h3, .ht-text .ht-entry h3 { font: 750 clamp(var(--px15, 15px), 5.65cqw, 1.24em)/1.1 var(--head); }
.ht-entry h3 time { display: inline-block; white-space: nowrap; font: inherit; font-weight: 550; }
.ht-entry p { font: inherit; }
.ht-card-link { float: right; display: flex; margin: 0 0 .2em .48em; }
#page .rm .ht-line a:has(.source-tag) { display: inline-flex; text-decoration: none; }
.ht-text .ht-line:has(.source-tag) { align-items: center; }
.ht-track.by-year .ht-rail { display: none; }
.ht-years:not([hidden]) { display: flex; height: 100%; justify-content: space-around; align-items: stretch; }
.rm[data-room=stickers] .ht-years .ht-tab { flex: 1; min-height: 0; background: none; color: inherit; box-shadow: none; font: 700 clamp(var(--px16, 16px), 5.2cqw, 26px)/1 var(--head); }
.ht-info.by-year { grid-template-rows: 18% 82%; padding-inline: 1.5%; }
.ht-info.by-year .ht-count { font-size: min(6.5cqw, 17cqh); padding-inline-start: 2%; }
.ht-info.by-year .ht-event { display: grid; grid-template-columns: 1fr; padding: 0 4%; font: 500 clamp(var(--px14, 14px), 3.4cqw, 19px)/1.13 var(--sans); }
.ht-info.by-year .ht-entry { grid-column: 1 / -1; }
.ht-info.by-year .ht-event:has(.ht-note) { padding-inline: 3%; }
.ht-body .ht-entry p { line-height: 1.16; }
.ht-small .ht-text .ht-entry h3 { font-size: 1.2em; }
.ht-small .ht-text .ht-entry p { line-height: 1.12; }
.ht-small .ht-entry .ht-card-link { min-height: 44px; }
.ht-small .ht-entry p { padding-bottom: 2px; }
@container (height < 285px) {
  .ht-text:has(.ht-cards) .ht-tabs .ht-tab { line-height: 1.52; min-height: 24px; }
  .ht-text:has(.ht-cards) .ht-body { gap: 0.28em; }
  .ht-text:has(.ht-status) { gap: 0.05em; }
}
.ht-text:has(.ht-cards) h2 { font-size: 1.75em; }
.ht-body.ht-cards { gap: 0.5em; }
.ht-text > .ht-body:is(.ht-cards, :has(.ht-chapter)) { min-height: 0; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; padding-block: 2px; }
.ht-text:has(.ht-cards, .ht-chapter) > :is(h2, nav) { flex-shrink: 0; }
.ht-event:has(.ht-entry) { overflow-y: auto; align-content: safe center; scrollbar-width: thin; }
.rm[data-style=place] .ht-body time { color: #ffc7af; }
.ht-grid .ln-hold:not(.lit) :is(.ht-face,.ln-paper) { display: none; }
.ht-grid .ht-face { position: absolute; inset: 0; display: grid; align-items: center; mix-blend-mode: multiply; }
.ht-face svg { display: block; width: 100%; height: auto; }
.ht-grid .cell:disabled { opacity: 1; cursor: default; }

/* A strip of black metal and the punched paper tag from the desk. Crop the
   original hardware before the room projects the ruler onto the skirting. */
.ht-metal { background: var(--hardware) 47.7% 89.3% / 547% 1610% no-repeat; color: #fff0df; }
.ht-info { display: grid; grid-template-rows: 41% 55%; align-content: space-between; padding: 0 3%; container-type: size; }
.ht-count { display: flex; align-items: center; font: 800 clamp(28px, 8.1cqw, 56px)/1 var(--head); }
.ht-event, .ht-controls { display: grid; align-items: center; grid-template-columns: 11% 1fr 11%; text-align: center; }
.ht-event { padding: 1% 2%; }
.ht-controls { grid-template-columns: 21% 1fr 21%; font: 750 clamp(var(--px17, 17px), calc(var(--h) * 0.47), 25px)/1 var(--head); white-space: nowrap; }
.ht-controls .pl, .ht-event .pl { padding: 0 !important; place-content: center; color: inherit; }
:is(.ht-controls,.ht-event) .pl svg { display: block; width: clamp(28px, 2.1vw, 46px); height: 30px; stroke: currentColor; fill: none; stroke-width: 6; }
:is(.ht-controls,.ht-event) .pl:disabled { opacity: 0.32; cursor: default; }
.ht-pick { display: flex; height: 100%; flex-wrap: wrap; gap: 0 0.7em; align-items: center; align-content: center; justify-content: center; font: 500 clamp(var(--px14, 14px), 3.25cqw, 21px)/1.12 var(--sans); }
.ht-pick strong { font: 750 1.65em/1.06 var(--head); }
.ht-by { width: 100%; }
.ht-note { grid-column: 1 / -1; font: 500 clamp(var(--px14, 14px), 3.1cqw, 19px)/1.23 var(--sans); padding-inline: 3%; }
.ht-glass .ht-first-photo:not([hidden]) {
  display: grid; place-content: center; gap: .5em; background: none; color: #271a11;
  width: 100%; height: 100%; padding: 8%; border: 0; text-wrap: balance;
  font: 600 calc(var(--h) * .102)/1.07 var(--head);
}
.ht-first-photo span { font: 600 .6em/1.2 var(--sans); text-decoration: underline; }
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
.ht-rail { position: relative; width: 100%; height: 100%; font: 600 clamp(var(--px14, 14px), 2.65cqw, 22px)/1 var(--sans); font-variant-numeric: tabular-nums; }
.ht-rail::before { content: ''; position: absolute; top: 57%; width: 100%; height: 1px; background: #ddc9b5; }
.ht-rail i { position: absolute; display: block; pointer-events: none; font-style: normal; }
.ht-rail .ht-year { top: 64%; padding-top: 1cqh; transform: translateX(-20%); font: 650 clamp(var(--px14, 14px), 2.6cqw, 21px)/1 var(--head); }
.ht-year::before, .ht-month { width: 1px; height: 7%; background: currentColor; top: 57%; }
.ht-year::before { content: ''; position: absolute; top: -5cqh; left: 20%; height: 9cqh; }
.ht-notch { bottom: calc(44% + 47% * var(--row, 0) / var(--rows)); width: 2px; height: calc(45% / var(--rows)); background: #e99176; }
.ht-notch.past { background: #fff0d6; }
.ht-hand { position: absolute; top: 6%; left: var(--day); height: 62%; width: 3px; background: #ff8264; transform: translateX(-50%); }
.ht-tag { position: absolute; top: 3%; white-space: nowrap; width: 9.3em; left: min(100% - 9.3em, max(0px, var(--day) + 0.5em)); padding-inline-start: 1em; height: 44%; display: grid; place-items: center; color: #100c08; font: inherit; font-size: clamp(var(--px14, 14px), 2.5cqw, 2.8cqw); font-weight: 750; background: var(--hardware) 12.4% 90% / 775% 1412% no-repeat; }
.ht-rail input[type=range] { position: absolute; inset: 0; width: 100%; height: 100%; min-height: 0; opacity: 0; cursor: ew-resize; padding: 0; margin: 0; border: 0; touch-action: none; }
.ht-track:focus-within { outline: 2px solid #ffedcc; outline-offset: -3px; }
.ht-tag.left { left: max(0px, var(--day) - 9.8em); }
.rm[data-band] .rm-plate:has(.ht-small) { mask: none; }
.rm[data-style=office] .ht-board .ht-text { padding: 0; }
.rm[data-style=office] .ht-info { color: #fff3e0; }
.rm[data-style=office] .ht-controls { color: #fff0df; }
.rm[data-style=office] .ht-track { font-family: var(--sans); }

/* The phone uses the same board, rail and paper, viewed from the front. */
.ht-small { position: relative; height: 100%; width: 100%; isolation: isolate; display: grid; grid-template-rows: minmax(0,1fr) min(44vw,27%) 57px 76px 44px; padding: 4px 6px; gap: 3px; font: 500 var(--px14, 14px)/1.15 var(--sans); color: #fff0df; background: var(--red-room) 20% 84% / 620% 360% no-repeat; }
.ht-small .ht-board { background: var(--red-room) 18.5% 33% / 508% 290% no-repeat; }
.ht-small .ht-text { padding-inline: 2.5%; gap: 0.22em; }
.ht-small .ht-text h2 { font-size: 1.75em; }
.ht-small .ht-line { line-height: 1; }
.ht-small .ht-body time, .ht-small .ht-body a { color: inherit; }
.ht-small .ht-body article { gap: 0.15em; }
.ht-small .ht-text h3 { font-size: 1.35em; }
.ht-small .ht-text p { line-height: 1.17; }
.ht-small .ht-wall { position: relative; container-type: inline-size; background: var(--red-room) 66.7% 45% / 235% 173% no-repeat; }
.ht-small .ht-grid .cell-n { font: 650 var(--px14, 14px)/1 var(--head) !important; }
.ht-small .ht-info { grid-template-rows: 100%; grid-template-columns: 23% 76%; justify-content: space-between; padding: 0; }
.ht-small .ht-count { text-align: center; font-size: 22px; justify-content: center; text-wrap: balance; }
.ht-small .ht-pick { font-size: var(--px14, 14px); gap: 0 0.35em; }
.ht-small .ht-pick strong { font-size: 20px; }
.ht-small .ht-note { font-size: var(--px14, 14px); line-height: 1.13; padding: 0; }
.ht-small .ht-rail .ht-year { font-size: var(--px15, 15px); }
.ht-small .ht-tag { font-size: var(--px14, 14px); }
.ht-footer { display: grid; grid-template-columns: 37% 23% 40%; align-items: stretch; background: var(--hardware) 47.65% 89.95% / 537% 1412% no-repeat; }
.ht-small .ht-footer .pl, .ht-small .ht-controls { font: 750 var(--px17, 17px)/1 var(--head); color: #fff0df; padding: 0; }
.ht-small .ht-footer .pl { min-height: 36px; }
.ht-small:has(.ht-cards) { grid-template-rows: minmax(0,1fr) min(36vw,18%) 44px 130px 44px; }
.ht-small .ht-info.by-year { grid-template-columns: 100%; grid-template-rows: 21% 79%; }
.ht-small .ht-info.by-year .ht-count { font-size: 21px; }
.ht-small .ht-info.by-year .ht-event { font-size: var(--px14, 14px); }
.ht-small .ht-info.by-year .ht-entry { line-height: 1.12; }
.ht-small .ht-info.by-year .ht-note { padding-inline: 4%; }
.ht-small .ht-grid .ht-face svg { height: 100%; }
.rm[data-room=stickers] .ht-grid .deep .ht-face { mix-blend-mode: normal; }
.rm[data-room=stickers] .ht-grid .deep .ht-face svg > rect { fill: var(--paint); }
.rm[data-room=stickers] .ht-grid .deep .ht-face svg g { fill: white; }
.rm[data-style=office] .ht-small { background: var(--hardware) 10% 80% / 820% 290% no-repeat; }
.rm[data-style=office] .ht-small .ht-board { color: #15110d; background: var(--hardware) 47.65% 63% / 525% 210% no-repeat; }
.rm[data-style=office] .ht-small .ht-wall { background: var(--hardware) 83.8% 60% / 360% 125% no-repeat; }
.rm .ht-small .ht-wall { min-height: 0; overflow: auto; overscroll-behavior-y: contain; scrollbar-width: thin; scrollbar-color: #e1d2b9 #211810; }
.rm .ht-small .ht-wall .ht-grid.ln { position: relative; inset: auto; display: grid; width: 100%; min-width: 308px; height: auto; padding: 3px 5px; grid-template-columns: repeat(9, minmax(32px, 1fr)); grid-auto-rows: clamp(32px, 9.9cqw, 48px); gap: 2px; }
.rm .ht-small .ht-grid .ln-hold { position: relative; scale: 1; background: #211714b5; }
.rm .ht-small .ht-grid .ln-hold.lit { background: #f5eee0; }
.rm .ht-small .ht-grid .ln-hold .cell { inset: 0; width: 100%; height: 100%; rotate: none; mix-blend-mode: normal; }
.rm .ht-small .ht-grid .ln-hold .cell-n { inset: 0; opacity: 1; color: #f6efdd; }

.rm .ht-small .ht-grid .lit .cell[data-number]:not([data-number=""])::after { content: attr(data-number); position: absolute; inset: auto 0 0; background: #1a1613; color: #fff; font: 650 var(--px12, 12px)/1.1 var(--sans); text-align: center; }
.rm .ht-small .ht-grid .lit .cell[data-number]:not([data-number=""]) .ht-face { inset: 0 0 8px; }
.rm[data-style=office] .ht-small .ht-board .ht-text { padding: 0 2.5%; }
.ht-small:has(.ht-cards) .ht-grid .cell-n { inset: 0; }
.ht-small .ht-info.by-year { padding: 0; }
@media (min-width: 650px) {
  .ht-small { grid-template-columns: minmax(0,1fr) minmax(0,1fr); grid-template-rows: minmax(0,1fr) 82px 94px 52px !important; }
  .ht-small > :is(.ht-track,.ht-info,.ht-footer) { grid-column: 1 / -1; }
}

/* One search story at a time. The wall keeps all 108 positions in view. */
.ht-board:has(.ht-search) .ht-text { gap: 0.38em; }
@container (max-height: 310px) {
  .ht-board:has(.ht-search) .ht-text { padding: 10px 2%; gap: 0.1em; }
  .ht-board:has(.ht-search) .ht-text h2 { font-size: 1.42em; }
  .ht-board:has(.ht-search) .ht-text .ht-tabs .ht-tab { line-height: 1.1; min-height: 26px; }
  .ht-board:has(.ht-search) .ht-text .ht-entry { font: 600 1.07em/1.06 var(--head); }
  .ht-board:has(.ht-search) .ht-text .ht-entry .ht-card-link { font-size: var(--px15, 15px); }

  .ht-board:has(.ht-search) .ht-text .ht-entry h3 { font-size: 1.17em; margin-bottom: 0.12em; }
  .ht-board:has(.ht-search) .ht-text .ht-entry p { line-height: 1.16; }
}
.ht-board:has(.ht-search) .ht-entry { line-height: 1.28; }
.ht-board .ht-search .ht-entry h3 { font-size: 1.43em; margin-bottom: 0.3em; }
.ht-board .ht-search .ht-entry p { line-height: 1.3; }
.ht-search .ht-card-link { margin-top: 0.22em; }

.ht-grid.ht-dim .ln-hold.ht-lit { filter: brightness(1.65); z-index: 1; }
.ht-grid.ht-dim .ln-hold.ht-lit:hover:where(:not([data-selection])) { z-index: 4; }
.ht-totals, .ht-numbers { display: flex; align-items: center; justify-content: space-evenly; gap: 0.3em; flex-wrap: wrap; }
.ht-open, .ht-totals { color: inherit; font: 700 clamp(19px, 5.7cqw, 32px)/1.05 var(--head); }
.ht-open { min-height: 42px; padding-inline: 0.12em; background: none; border: 0; text-decoration: underline; text-underline-offset: 0.18em; text-decoration-thickness: 1px; }
.ht-bars { display: grid; grid-template-columns: repeat(8,minmax(max-content,1fr)); gap: 1%; height: 100%; margin: 0; padding: 0.25em 0; list-style: none; font: 650 clamp(var(--px14, 14px), 2.56cqw, 20px)/1 var(--head); }
.ht-bars li { display: grid; grid-template-rows: 1em 1fr 1em; align-items: end; justify-items: center; margin: 0; padding: 0; gap: 2px; }
.ht-bars b { grid-row: 1; font-weight: 800; font-variant-numeric: tabular-nums; }
.ht-bars span { grid-row: 3; white-space: nowrap; }
.ht-bars i { grid-row: 2; width: 40%; height: max(1px, calc(100% * var(--share))); background: currentColor; }
@container (aspect-ratio < 7/1) {
  .ht-bars { grid-template-columns: repeat(4,minmax(0,1fr)); grid-template-rows: 1fr 1fr; gap: 0.13em 3%; font-size: clamp(var(--px14, 14px), 3.8cqw, 18px); }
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
.ht-fact { display: flex; gap: 1.8cqw; align-items: center; color: inherit; font: 650 clamp(var(--px17, 17px),min(5.7cqw,9.8cqh),38px)/1.02 var(--head); text-decoration: none; }
.ht-fact b { font: 800 min(12cqw,19.5cqh)/1 var(--head); letter-spacing: -0.025em; }
.ht-fact b { white-space: nowrap; margin-right: 0.09em; line-height: 1.17; }
.ht-fact span { line-height: 1.1; text-wrap: balance; }
.ht-facts .ht-fact b { flex: none; }
.ht-facts .ht-fact:nth-child(3) b { padding-right: 0.27em; }
.ht-since .ht-fact span { text-transform: lowercase; }
.ht-facts .ht-fact:nth-child(3) b { font-size: min(8.7cqw,15cqh); }
.ht-fact:hover:where(:not([data-selection])), .ht-fact:focus-visible:where(:not([data-selection])) { color: inherit; }
.ht-info.ht-since { padding-inline: 1.5%; grid-template-rows: 26% 74%; }
.ht-since .ht-fact { padding-left: 2%; font-size: min(7.3cqw,22cqh); }
.ht-since .ht-fact b { font-size: 1em; }
.ht-intro { display: grid; align-content: center; padding: 0 4%; }
.ht-intro .ht-detail { font: 500 clamp(var(--px14, 14px),min(3.94cqw,12.6cqh),24px)/1.21 var(--sans); margin: 0; color: inherit; }
.rm[data-room=stickers] .pl.ht-timeline { color: #fff3d8; font: 800 clamp(20px,calc(var(--h) * 0.63),42px)/1 var(--head); text-align: center; justify-content: center; }
.ht-small .ht-footer:has(.ht-timeline) { grid-template-columns: 32% 31% 37%; }
.ht-small .ht-info.ht-since { grid-template-columns: 100%; grid-template-rows: 24% 76%; padding-inline: 0; }
.ht-small .ht-since .ht-fact { justify-content: center; font-size: 21px; }
.rm[data-room=stickers] .ht-small .pl.ht-timeline { font-size: 23px; }
.rm[data-room=stickers] .pl.ht-timeline span { font: 800 clamp(23px,2vw,36px)/1 var(--head); }
.ht-entry:has(.ht-status) p { padding-bottom: 2px; }
.ht-status { white-space: nowrap; }
.ht-small .ht-intro .ht-detail { font-size: var(--px14, 14px); line-height: 1.14; }
.ht-status { font: 750 max(var(--px15, 15px),1.06em)/1 var(--head); }
.ht-entry:has(.ht-status) .ht-card-link { font: 600 max(var(--px15, 15px),1.05em)/1 var(--head); }

.hn-notes { display: grid; gap: 4cqh; }
#page .hn-notes .ht-more {
  display: grid; grid-template-columns: 47fr 53fr; justify-content: stretch; gap: .85cqh 2.8cqw;
  white-space: normal; font: 700 clamp(var(--px16, 16px),min(5.4cqw,7.2cqh),31px)/1.09 var(--head);
}
#page .hn-notes .ht-more a { color: inherit; font: inherit; text-align: left; white-space: normal; }
.rm .ht-overview.hn-board .ht-facts { row-gap: 1.1cqh; }
.rm .ht-overview.hn-board .ht-facts .ht-fact { font-size: clamp(var(--px15, 15px),min(5cqw,6.95cqh),34px); gap: 1.4cqw; }
.rm .ht-overview.hn-board .ht-facts b { font-size: min(8.1cqw,10.8cqh); line-height: 1; }
.rm .ht-overview.hn-board .ht-facts .ht-fact:nth-child(3) b { font-size: min(7cqw,10cqh); padding-right: .12em; }



.rm[data-style=place] .ht-grid .painted .ht-face svg > rect { fill: var(--paint); }


#page .ht-entry[aria-current=true] h3 {text-decoration:underline; text-underline-offset:.12em}

/* A field on the mounted board, a row of punched shipping labels and two metal plates. */
.rm[data-room=stickers] {
  --hn-tack: radial-gradient(circle at 35% 21%, #f8dbab 0 5%, #a2876a 24%, #473b2f 57%, #17130f 77%);
}
.rm :is(.hn-board, .hn-slip, .hn-years, .ht-small) {
  --hn-paper: var(--hardware) 47.6% 59.4% / 600% 1200% no-repeat;
  --hn-metal: var(--hardware) 47.65% 89.9% / 575% 1730% no-repeat;
}

.rm[data-room=stickers] .rm-lay[data-way=ink]:has(.hn-board) { mix-blend-mode: normal; }
.rm .ht-overview.hn-board .ht-text {
  box-sizing: border-box; justify-content: space-evenly; align-items: stretch; gap: 1.5cqh;
  padding: 1.6cqh 2.5cqw; font: 700 clamp(var(--px17, 17px),min(6cqw,8.4cqh),36px)/1 var(--head);
}
.rm .ht-overview.hn-board .ht-text h2 { font-size: clamp(24px,min(10cqw,12cqh),52px); text-align: center; }
.rm .hn-board [hidden] { display: none; }



.hn-links { display: grid; gap: 1.55cqh; }







#hunt-result { white-space: pre-line; font: 650 clamp(var(--px16, 16px),min(5.4cqw,7.35cqh),28px)/1.08 var(--head); }
.rm .ht-overview.hn-board:has(.hn-active) .ht-text { gap: .65cqh; }
.rm .ht-overview.hn-board:has(.hn-active) h2 { font-size: clamp(20px,min(8.5cqw,9cqh),38px); }

.hn-guide, .hn-links { filter: drop-shadow(1px 3px 2px rgb(0 0 0/.48)); }
.hn-slip::before, .hn-slip::after {
  content: ''; position: absolute; left: 8%; top: 49%; translate: -50% -50%;
  width: clamp(8px,2.25cqw,15px); aspect-ratio: 1; background: var(--hn-tack);
  box-shadow: 1px 2px 2px #110a05c2; border-radius: 50%; pointer-events: none;
}





.rm .hn-guide.ht-info.ht-since { grid-template-rows: 100%; padding: 0; container-type: size; }
.rm[data-style=office] .rm-page[data-on=glass] .hn-guide.ht-info.ht-since { grid-template-rows: 100%; }

.hn-slip {
  position: relative; padding: 1.8% 5%; background: linear-gradient(109deg,#5d2f0b24,transparent 34%,transparent 76%,#4c321629),var(--hn-paper);
  color: #120e09; container-type: size; box-shadow: inset 0 0 1px 1px #1e140d38,1px 4px 6px #14070370;
}
.hn-slip::before, .hn-slip::after { top: 8%; left: 2.7%; }
.hn-slip::after { left: 97.3%; }
.hn-guide .ht-intro .ht-detail { white-space: pre-line; font: 620 clamp(var(--px15, 15px),min(5.04cqw,21.3cqh),27px)/1.1 var(--head); }
.hn-notes { overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; padding-block: 2px; }

/* A position without a photo has a number and stripes. A dated report never counts as a photo. */
.rm .ht-grid .ln-hold .cell.heard, .hn-reported i {
  color: #fff4df; background: repeating-linear-gradient(135deg,#382d27 0 4px,#876e54 4px 7px);
  outline: 1px dashed #ffe6be; outline-offset: -1px;
}
.rm .ht-grid .ln-hold .cell.heard .cell-n {
  inset: 0; opacity: 1; text-shadow: 1px 1px 2px #100700; color: #fff;
  background: linear-gradient(transparent 26%,#1f120ae8 26% 74%,transparent 74%);
}
.rm .ht-grid .ln-hold:has(.cell.heard) .ln-paper { display: none; }
.hn-reported { display: flex; gap: .48em; align-items: center; justify-content: center; font: 650 clamp(var(--px16, 16px),5.5cqw,25px)/1.06 var(--head); }
.hn-reported i { font: inherit; font-style: normal; font-variant-numeric: tabular-nums; text-shadow: 1px 1px 2px #130900; padding: .16em .27em; }

.rm[data-style=place] .ht-grid .lit :is(.ln-bend,.cell,.ht-face) { mix-blend-mode: normal; }
.rm[data-style=place] .ht-grid .ht-face { justify-items: center; }
.rm[data-style=place] .ht-grid .ht-face svg { aspect-ratio: 1; background: white; }
/* The printed sign stays square. The pocket follows its four original corners.
   Multiply the room's light over the whole pocket, including its white margins. */
.rm[data-style=place] .ht-grid .lit.bent .cell.known { inset: 0; }
.rm[data-style=place] .ht-grid .lit.bent .ln-paper {
  z-index: 1; pointer-events: none; mix-blend-mode: multiply;
  filter: contrast(.235) brightness(1.36);
}
.rm[data-style=place] .ht-grid.ht-dim .lit.bent.ht-lit { filter: drop-shadow(0 0 5px #ffca7a); }

/* Keep each count next to the end of its bar. */
.rm[data-style=office] .rs-glass.hn-lens:has(.hn-years:not([hidden])) {
  background: linear-gradient(90deg,#bea780d9,#bea881a6 60%,#bca27b63),var(--sheet) center / 100% 100% no-repeat;
}
.hn-years:not([hidden]) {
  display: grid; grid-template-rows: 17% 70% 13%; grid-template-columns: 100%; align-items: center; padding: 3% 5%;
  font-family: var(--head); color: #140e08; text-align: center; font-variant-numeric: tabular-nums;
}
.hn-years strong { font: 730 clamp(var(--px17, 17px),7cqw,35px)/1.04 var(--head); text-wrap: balance; }
.hn-years .ht-bars {
  display: grid; grid-template-columns: minmax(0,1fr); grid-template-rows: repeat(8, minmax(0,1fr));
  align-content: stretch; gap: 0; padding: 0; width: 100%; font: 650 clamp(var(--px15, 15px),min(6.4cqw,8.5cqh),28px)/1 var(--sans);
}
.hn-years .ht-bars li { display: flex; align-items: center; gap: .4em; min-width: 0; }
.hn-years .ht-bars span { flex: 0 0 2.5em; text-align: left; }
.hn-years .ht-bars i:not([hidden]) { flex: none; width: max(1.5px,calc((100% - 4.95em) * var(--share))); height: .48em; }
.hn-years .ht-bars i[hidden] { display: none; }
.hn-years .ht-bars b { flex: none; }
.rm-page[data-on=words] .hn-years, .ht-small .hn-years {
  background: linear-gradient(160deg,#24160e58,transparent 18%,transparent 84%,#3c28154d),var(--hn-paper);
  box-shadow: inset 0 0 0 2px #775d41,inset 0 1px 0 3px #ffdeaf5e,0 3px 4px #100400bd;
  border: 3px solid #291d15;
}
.rm-page[data-on=words] .hn-years {
  grid-template: 'title bars' 62% 'note bars' 38% / 29% 1fr; column-gap: 2%; padding: .5% 1.1%;
}
.rm-page[data-on=words] .hn-years strong { grid-area: title; font-size: clamp(var(--px15, 15px),min(3.2cqw,23cqh),26px); }
.rm-page[data-on=words] .hn-years .ht-bars {
  grid-area: bars; grid-auto-flow: column; grid-template-columns: repeat(2,minmax(0,1fr));
  grid-template-rows: repeat(4,minmax(0,1fr)); column-gap: 11%; font: 630 clamp(var(--px15, 15px),min(3cqw,23cqh),26px)/1 var(--head);
}
.rm-page[data-on=words] .hn-reported { grid-area: note; font-size: clamp(var(--px14, 14px),min(2.85cqw,22cqh),24px); }

/* One phone scroll surface for the board, note, entire sheet and scale. */
.rm[data-room=stickers] .ht-small:has(.hn-board) {
  display: flex; flex-direction: column; align-items: center; padding: 6px; gap: 9px;
  overflow: auto; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: #977b61 #170f0b;
}
.rm[data-room=stickers] .ht-small:has(.hn-board) > * { flex: 0 0 auto; width: min(100%,520px); }
.rm .ht-small .ht-overview.hn-board { height: 371px; }
.rm .ht-small .ht-overview.hn-board:has(.hn-active,.hn-notes:not([hidden])) { height: 433px; }
.rm .ht-small .ht-overview.hn-board .ht-text { padding: 9px 12px; }




#page .ht-small .hn-guide.ht-info { height: 132px; grid-template: 100% / 100%; }

.rm .ht-small .hn-guide .ht-detail { font-size: clamp(var(--px16, 16px),6.1cqw,22px); line-height: 1.12; }
.rm .ht-small:has(.hn-board) .ht-wall {
  display: grid; justify-items: center; align-content: center; width: 100%; height: auto; min-height: min(592px,100%);
  padding: 8px 0; overflow: visible; background: linear-gradient(#160d08b8,#110e0b99),var(--hn-metal);
  box-shadow: inset 0 0 0 2px #8e755f65,0 3px 5px #170a0580; color: #fff2df;
}
.rm .ht-small:has(.hn-board) .ht-wall .ht-grid.ln {
  width: min(100%,340px); min-width: 304px; height: auto; padding: 0;
  grid-auto-rows: auto; grid-template-columns: repeat(9,minmax(32px,1fr)); gap: 2px;
}
.rm .ht-small:has(.hn-board) .ht-grid .ln-hold { aspect-ratio: 1; min-height: 32px; min-width: 32px; }
.rm .ht-small:has(.hn-board) .ht-grid .ln-hold .cell { box-shadow: inset 0 0 0 1px #b8a58c63; }


.hn-title { font: 720 24px/1.14 var(--head); margin-bottom: 8px; }
.hn-legend { width: min(100%,340px); margin-top: 7px; font: 620 18px/1.2 var(--head); }
.hn-totals { display: flex; align-items: center; justify-content: space-evenly; gap: .4em; }
.hn-sign { font-family: var(--sans); font-size: var(--px17, 17px); }
.hn-legend .hn-reported { margin-top: .38em; font-size: 19px; }
.ht-small .hn-years:not([hidden]) { grid-template: 21% 79% / 100%; height: 277px; padding: 5px 16px 12px; }
.ht-small .hn-years strong { font-size: 22px; }
.ht-small .hn-years .ht-bars { font-size: var(--px17, 17px); }
.rm .ht-small:has(.hn-board) .ht-footer { grid-template-columns: 1fr 1fr; gap: 7px; padding-bottom: 8px; background: none; }
#page .ht-small:has(.hn-board) .ht-footer .pl { min-height: 46px; background: var(--hn-metal); box-shadow: 0 2px 3px #1007019c; font-size: 21px; }
#page .ht-small:has(.hn-board) .ht-footer .pl:first-child { grid-column: 1 / -1; background: var(--hn-paper); color: #1a1009; }


.rm[data-style=place] .ht-small .ht-grid .lit .cell[data-number]:not([data-number=""])::after { background:#fff; color:#141414; }
.rm[data-style=office] .ht-small .ht-grid .lit .cell[data-number]:not([data-number=""])::after { background:var(--paint,#ebd6ab); color:var(--paint-ink,#16100c); }
.rm .ht-small .ht-grid .lit .cell[data-number]:not([data-number=""]) .ht-face { inset:0 0 4px; }
.rm .ht-small .ht-grid .lit .cell[data-number]:not([data-number=""])::after { font-weight:650; line-height:1.04; }

/* Keep the four routes clear of the frame on both boards. */
#page .ht-board .ht-text:has(> .ht-tabs) {
  position: relative;
  box-sizing: border-box;
  padding: 7px 3.5%;
  justify-content: safe center;
}
#page .ht-text:has(> .ht-tabs) .ht-tabs {
  align-items: center;
  flex-wrap: wrap;
  gap: 0 .24em;
}
#page .ht-text:has(> .ht-tabs) .ht-tabs .ht-tab[aria-pressed] {
  font-size: clamp(var(--px15, 15px),5.45cqw,25px);
  min-height: 28px;
  line-height: 1.27;
  text-underline-offset: .14em;
}
.ht-body:has(.ht-chapter) :is(time, .ht-source, .ht-line a) { font-size: max(var(--px15, 15px),.86em); }
.ht-text:has(> .ht-tabs) .ht-body { grid-template-columns: minmax(0,1fr); overflow-wrap: anywhere; }
.ht-info:has(> .ht-continue) { position: relative; }
.ht-info.by-year:has(> .ht-continue) .ht-event {
  min-height: 0;
  grid-template-columns: minmax(0,1fr);
  overflow-y: auto;
  align-content: safe center;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  font-size: clamp(var(--px15, 15px),3.4cqw,19px);
  padding-block: 2px;
}
.ht-info.by-year:has(> .ht-continue) .ht-note { font-size: inherit; }
.ht-info:has(> .ht-continue) .ht-pick { font-size: clamp(var(--px15, 15px),3.25cqw,21px); }

/* On a short board, use the narrower face already used in Search. */
#page .ht-board .ht-text[data-tight="3"] { gap: .12em; }
#page .ht-board .ht-text[data-tight="3"]:has(.ht-chapter) h2 {
  position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%);
}
#page .ht-board .ht-text[data-tight="3"] :is(.ht-entry,.ht-chapter),
#page .ht-info.by-year .ht-event[data-tight] { font: 580 1em/1.12 var(--head); }
#page .ht-info.by-year .ht-event[data-tight="17"] { font-size: var(--px17, 17px); }
#page .ht-info.by-year .ht-event[data-tight="16"] { font-size: var(--px16, 16px); }
#page .ht-info.by-year .ht-event[data-tight="15"] { font-size: var(--px15, 15px); }
#page .ht-board .ht-text[data-tight="3"] :is(.ht-entry,.ht-chapter) h3,
#page .ht-info.by-year .ht-entry h3 { margin-bottom: .2em; }
#page .ht-info.by-year .ht-event[data-tight] .ht-entry h3 { font-size: 1.08em; line-height: 1.06; }
#page .ht-board .ht-text[data-tight="3"] .ht-body p,
#page .ht-info.by-year .ht-event[data-tight] .ht-entry p { line-height: 1.12; }
#page .ht-board .ht-text[data-tight="3"] .ht-body p br.thought,
#page .ht-info.by-year .ht-event[data-tight] .ht-entry p br.thought { margin-top: 0; }
#page .ht-info.by-year .ht-event[data-tight] .ht-note { font: inherit; }
#page .ht-info.ht-searching .ht-event[data-tight] :is(.ht-open,.ht-totals) { font-size: inherit; }

/* Only a board with more lines gets a scroll key. */
.ht-long-text {
  margin-inline-end: 34px;
  clip-path: inset(var(--cap,0px) 0 var(--cut,0px));
}
#page .ht-continue[hidden] { display: none; }
#page .ht-continue:not([hidden]) {
  position: absolute; right: 1%; bottom: 8px;
  width: 34px; height: 38px; min-height: 0; display: grid; place-items: center;
  border: 1px solid; background: transparent; color: inherit; padding: 0;
}
#page .ht-continue::before {
  content: ''; width: 10px; height: 10px; border: solid currentColor; border-width: 0 3px 3px 0;
  transform: translateY(-3px) rotate(45deg);
}
#page .ht-continue[data-up]::before { transform: translateY(3px) rotate(225deg); }
.ht-small .ht-long-text { margin-inline-end: 48px; }
#page .ht-small .ht-continue:not([hidden]) { width: 44px; height: 44px; }

/* A chapter can have several sources, each with its own caption. */
#page .ht-chapter .ht-line:has(.source-group) {
  display: grid;
  grid-template-columns: minmax(0,1fr) minmax(0,2.2fr);
  align-items: center;
}
#page .ht-chapter .ht-line .hr-links,
#page .ht-chapter .ht-line .source-labels,
#page .ht-chapter .ht-line .source-group {
  margin: 0;
  min-width: 0;
  width: 100%;
}
#page .ht-chapter .ht-line .source-count { font-size: var(--px15, 15px); }
#page .ht-chapter .ht-line .hr-links .source-tag { font-size: var(--px17, 17px); padding-inline: 3px; gap: 3px; }
#page .ht-chapter .ht-line .source-tag > span { overflow-wrap: anywhere; }

.ht-info.by-year:has(> .ht-continue) .ht-count { font-size: clamp(var(--px15, 15px), min(6.5cqw,14cqh), 30px); }
.ht-small .ht-info.by-year:has(> .ht-continue) { grid-template-rows: 30px minmax(0,1fr); }
.ht-small .ht-info.by-year:has(> .ht-continue) .ht-count { font-size: 19px; }
#page .ht-board .ht-text[data-tight="3"]:has(.ht-cards:not(.ht-search)) { padding: 6px 3%; gap: 0; }
#page .ht-board .ht-text[data-tight="3"] .ht-cards:not(.ht-search) h3 { font-size: 1em; line-height: 1.12; }

/* Leave a gap between the line boxes where the scroll window can end. */
#page .ht-board .ht-text .ht-body.ht-long-text :is(.ht-entry,.ht-chapter) :is(p,h3,.ht-origin),
#page .ht-info.by-year .ht-event.ht-long-text .ht-entry :is(p,h3,.ht-origin) { line-height: 1.35; }
#page .ht-board .ht-text .ht-body.ht-long-text,
#page .ht-info.by-year .ht-event.ht-long-text { padding-block: 4px; }

.rm .ht-glass .sp-flat > img.ht-original {position:static; width:100%; height:100%; object-fit:contain}
.ht-event:has(.ht-snapshot) {grid-template-columns:10% 22% 1fr 10%}
.ht-event .ht-snapshot {height:100%; min-height:0; padding:0; border:none; background:none; cursor:zoom-in}
.ht-event .ht-snapshot img {display:block; width:100%; height:100%; object-fit:contain; max-height:95px}

.ht-intro:has(.ht-contribution) {grid-template-columns:27% minmax(0,1fr);gap:4%;align-items:center;grid-template-rows:100%}
.rm:not(.ht-small) .ht-intro:has(.ht-contribution) { grid-template-columns:24% minmax(0,1fr); gap:3%; padding-right:5%; }
.rm:not(.ht-small) .ht-intro .ht-contribution b { font-size:.88em; }
.rm:not(.ht-small) .ht-intro:has(.ht-contribution) .ht-detail { font-size:clamp(14px,min(3cqw,9.8cqh),18px); line-height:1.12; }
.rm .ht-contribution {display:grid; grid-template-rows:minmax(0,1fr) auto; grid-template-columns:100%; padding:3%;width:100%;height:100%;box-sizing:border-box;min-height:0;border:0;background:none;color:inherit;cursor:zoom-in}
.rm .ht-glass .ht-contribution {color:#281f16;font-size:20px;padding:7%}
.rm .ht-contribution :is(img,span,svg) {display:block;width:100%;height:100%;min-height:0;object-fit:contain}
.rm .ht-contribution b {font:650 1em/1.04 var(--head);text-align:center}
.rm .ht-grid button[data-selected] {outline:3px solid #f9e7ac;outline-offset:2px}
}`;pe("sticker-hunt",qn);var Ae={en:["Timeline","Lost","No number","Play","Pause","Chapter","Source","of 108 places","Photo date unknown","Previous event","Next event","Previous chapter","Next chapter","Previous cards","Next cards","Date unknown","First sticker photo","Read the message","Cards"],ru:["По датам","Потеряны","Без номера","Пуск","Пауза","Глава","Источник","из 108 мест","Дата фото неизвестна","Предыдущее событие","Следующее событие","Предыдущая глава","Следующая глава","Предыдущие карточки","Следующие карточки","Дата неизвестна","Первое фото стикера","Открыть сообщение","Карточки"],da:["Tidslinje","Mistet","Uden nummer","Start","Pause","Kapitel","Kilde","af 108 pladser","Ukendt fotodato","Forrige hændelse","Næste hændelse","Forrige kapitel","Næste kapitel","Forrige kort","Næste kort","Ukendt dato","Første foto af et klistermærke","Læs beskeden","Kort"]},ue=3,Re=(t,a)=>t.cards.filter(n=>n.kind===a).sort((n,h)=>(n.day||"9999").localeCompare(h.day||"9999"));function nr(t,a){let n=t.cards.find(l=>l.id===a)?.kind;if(!n)return"";let h=Re(t,n).findIndex(l=>l.id===a);return jt(n)+"&page="+(Math.floor(h/ue)+1)+"&card="+encodeURIComponent(a)}var Mn=["platforms","letters","wait296","pair178","box223","again","missing","help"],Yn=["raezores","pitch_bright","dragonslayer875","kobutsu","phoenix","dad3ank","zet","athelas","gsbase","tranceformation","aperson1","darkmatter","bhkr","man","neo","pex","lilalottee","theninjadefuse","colinfrick","kappa","panda","santi","heritage"];function Zn(t=[]){return[...Mn.map(n=>t.find(h=>h.id===n)).filter(Boolean),...t.filter(n=>!Mn.includes(n.id))]}var Ln=t=>t.replace(/\sг\.$/,""),qt=(t,a,n,...h)=>e("button",{type:"button",class:t,"data-keep":a,onclick:n},h),nt=(t,a,n)=>({on:[t],node:a,quad:n}),Pn=t=>`${t/ct*100}%`,Cn=(t,a,n=0)=>{let h=e("i",{class:t,"aria-hidden":!0});return h.style.left=Pn(a),n&&h.style.setProperty("--rise",String(n)),h},be=t=>`url("${new URL(he[t],document.baseURI)}")`;function Xn(t,a){let n=e("div",{class:"ht-rail"});for(let r=0;r<85;r++){let o=new Date(Date.UTC(2019,11+r,1)).toISOString().slice(0,10),i=o.endsWith("01-01"),s=Cn(i?"ht-year":"ht-month",Nt(o));i&&s.append(o.slice(0,4)),n.append(s)}let h=[...t.values()].map(({n:r,place:o})=>{let i=Cn("ht-notch",r);return i.dataset.place=o,n.append(i),{n:r,tick:i}}),l=e("output",{class:"ht-tag","aria-live":"off"}),x=e("span",{class:"ht-hand"}),u=e("input",{type:"range",min:"0",max:String(ct),step:"1","data-keep":"hunt-day","aria-label":a});n.append(x,l,u);let g=e("div",{class:"ht-metal ht-track"},n);return new ResizeObserver(()=>{let r=n.clientWidth;if(!r)return;let o=[];for(let{n:i,tick:s}of h){let c=r*i/ct,p=0;for(;o[p]!==void 0&&o[p]>c-2.5;)p++;o[p]=c,s.style.setProperty("--row",p)}n.style.setProperty("--rows",Math.max(o.length,3))}).observe(n),{track:g,input:u,paint(r,o){u.value=r,u.setAttribute("aria-valuetext",o),l.textContent=Ln(o),l.classList.toggle("left",r>ct*.55),n.style.setProperty("--day",Pn(r));for(let i of h)i.tick.classList.toggle("past",i.n<=r)}}}function Jn(t,a,n){let h=new Map((a||[]).map(l=>[l.id,l]));return t.map(l=>{if(!l.heard)return l;let x=l.found.map(u=>h.get(u)).find(u=>u&&en(u.number)===l.n);return x?{...l,report:{id:x.id,n:fe(x.day)?Nt(x.day):ct,open:()=>n.sticker(x.id)}}:l})}function xe(t,a,n,h,l,x,u=!1){let g=t.map(({n:p,letter:m,symbol:w,report:z})=>{let k=h.get(p);return z&&!k?{n:p,letter:m,symbol:w,heard:!0,report:z,found:[z.id]}:{n:p,letter:m,blank:u&&!k,found:k?[k.id]:[],symbol:k?.symbol==="."?"•":k?.symbol||""}}),o=a(g,null,{onCell:p=>{let m=g[p-1]?.report;m?m.open():l(p)},face:({n:p,symbol:m})=>e("span",{class:"ht-face","aria-hidden":!0,innerHTML:zt(h.get(p).number,m)})});o.classList.add("ht-grid");let i=g.map(({n:p,symbol:m,report:w})=>{let z=o.querySelector(`[data-cell="${p}"]`),k=h.get(p),A=!w&&m&&(rn()==="symbols"?on(Xt[m],m):an[Xt[m]]);return A&&(z.style.cssText=hn(A)),x&&k&&(z.dataset.number=k.id),{key:z,n:p,event:k,paint:A,report:w,symbol:m}});x?(o.classList.add("ln"),o.replaceChildren(...i.map(({key:p})=>e("span",{class:"ln-hold"},p)))):n(g,o);function s(p,m,w){o.classList.toggle("ht-dim",!!p);for(let z of i){let{key:k,event:A,n:D}=z;if(z.report)continue;let y=p?.get(D),P=y||A,N=k.closest(".ln-hold"),I=m?.get(D);if(N.classList.toggle("ht-lit",!!y),N.classList.toggle("ht-update",!!y&&w?.has(P.number)),!P||!I&&!z.stack&&P===(z.shown||A))continue;let f=k.querySelector(".ht-face");z.stack=I,I?.length>1?(f.replaceChildren(...I.map(M=>e("span",{class:w.has(M.number)?"ht-slip ht-later":"ht-slip",innerHTML:zt(M.id,M.symbol)}))),k.title=I.map(M=>$("sticker.one",{n:M.id})).join(", ")):(f.innerHTML=zt(P.id,P.symbol),k.title=$("stickers.cell.open",{n:P.id})),k.setAttribute("aria-label",k.title),x&&(k.dataset.number=I?.length>1?"":P.id),z.shown=P}}let c=-1;return{grid:o,highlight:s,paint(p,m){let w=0;for(let{key:z,n:k,event:A,paint:D,report:y,symbol:P}of i){let N=A||y,I=N&&N.n<=p,f=!!(A&&I);if(f&&w++,c>=0&&(!N||I===N.n<=c))continue;let M=z.closest(".ln-hold");M.classList.toggle("lit",f),z.className=f?`cell known${ln(D)}`:I?"cell heard":"cell empty",z.disabled=!I,z.title=f?$("stickers.cell.open",{n:A.id}):I?Dt($("stickers.cell.reported",{n:k,symbol:Dt(Me(P))}))+" · "+y.id:$("stickers.cell.empty",{n:k}),z.setAttribute("aria-label",z.title),f&&m&&!Zt()&&M.animate([{filter:"brightness(2.1)"},{filter:"brightness(1)"}],{duration:600,easing:"ease-out"})}return c=p,w}}}function He(t,a,n){t.dataset.card=a.id;let h=a.symbol==="."?"•":a.symbol;if(a.kind==="reported")t.replaceChildren(e("span",{class:"hn-report-label"},a.id," · ",$("stickers.legend.told")));else{let l=h?de(h):e("span",{},"?");l.className="ht-mark "+(Xt[h]||"question"),t.replaceChildren(l)}t.setAttribute("aria-label",a.title[n]+" · "+(h||"?"))}function Oe(t){let a=Math.max(1,...t.map(n=>n.count));return e("ol",{class:"ht-bars"},t.map(({label:n,count:h})=>{let l=e("i",{"aria-hidden":!0});return l.style.setProperty("--share",String(h/a)),l.hidden=!h,e("li",{},e("span",{},n),l,e("b",{},String(h)))}))}function Ne(t,a,{board:n,grid:h,glass:l,track:x,info:u,eventBox:g,back:r,start:o,controls:i,legend:s}){let c=m=>m.style.setProperty("--hardware",be("office-stickers-back-dark"));for(let m of[x,g])c(m);if(a){let m=e("div",{class:"ht-wall"},s?.title,h,s?.key),w=e("div",{class:"ht-small"},n,s&&u,m,x,!s&&u,e("div",{class:"ht-footer"},r,o,i));return c(w),w.style.setProperty("--red-room",be("place-stickers-back-dark")),[{on:["hunt"],kind:"screen",window:(z,k)=>[0,0,z,k],node:w}]}let p=nt("lines",h);return t&&s?[nt("sheet",n),p,nt("glass",l),nt("glass",u,[[296,617],[871,617],[871,782],[296,782]]),nt("plate-1",r),nt("plate-2",o),nt("strip",i)]:t?[nt("sheet",n),p,nt("glass",l),nt("strip",x,[[914,186],[1394,186],[1394,292],[914,292]]),nt("glass",u,[[291,557],[864,557],[864,779],[291,779]]),nt("plate-1",r),nt("plate-2",o),nt("strip",i)]:[nt("slide",n),p,nt("words",u),nt("words",x,s?[[1128,776],[1930,736],[1930,846],[1128,894]]:[[1128,768],[1935,725],[1935,801],[1128,852]]),nt("plate-1",r),nt("plate-2",o),nt("plate-3",i)]}var Tn={en:"Numbers that first appeared in photos",ru:"Номера, которые впервые появились на фото",da:"Numre, der for første gang blev vist på fotos"},jn=()=>({en:"Overview",ru:"Обзор",da:"Overblik"})[st()],jt=t=>"#view=stickers&at=hunt&part="+t,Qn=()=>({en:["More about the hunt",`Open the box.
A white sticker seals the black paper next to the disc.
Do not unwrap the paper.
Photograph the symbol and number together.`],ru:["Ещё об охоте",`Откройте коробку.
Чёрную бумагу у диска скрепляет белый стикер.
Не разворачивайте бумагу.
Сфотографируйте знак и номер вместе.`],da:["Mere om jagten",`Åbn æsken.
Et hvidt klistermærke lukker det sorte papir ved disken.
Pak ikke papiret ud.
Tag ét foto af tegnet og nummeret.`]})[st()];function Hn(t){return t.filter(a=>a.report).map(({report:a,n})=>e("span",{class:"hn-reported"},e("i",{},String(n)),e("span",{},a.id+" · "+$("stickers.legend.told"))))}function ta(t,a,n,h){let l=[...a.values()],x=Object.keys(Xt).map(p=>{let m=l.filter(w=>(w.symbol==="."?"•":w.symbol)===p).length;return e("span",{class:"hn-sign","aria-label":Dt(Me(p))+" "+m},p==="-"?"–":p," ",String(m))}),u=e("strong",{class:"hn-title"}),g=a.size+" / "+n,r={en:"places",ru:"мест",da:"pladser"}[h],o=g+" "+r,i=n-a.size-t.filter(p=>p.report).length,s=e("div",{class:"hn-legend"},e("div",{class:"hn-totals"},x,e("span",{},$("stickers.empty.name")," ",String(i))),Hn(t)),c=p=>{let m={en:"Place",ru:"Место",da:"Plads"}[h];u.textContent=p?Dt($("sticker.one",{n:p.id}))+" · "+m+" "+p.place:o};return c(null),{key:s,title:u,update:c}}function ea({page:t,given:a,data:n,cells:h,gridOf:l},{first:x,events:u},g,r){let{overview:o,sum:i}=n,s=st(),p={photos:new Set(u.map(({number:z})=>z)).size,places:x.size+"/"+i.total,missing:i.total-x.size,lost:g.lost.length,unknown:g.unknown.length,reported:g.reported.length},m={photos:jt("timeline"),places:"#view=stickers",missing:"#view=stickers&at=missing",lost:jt("lost"),unknown:jt("unknown"),reported:jt("reported")},w=Object.entries(i.numbers_by_year).map(([z,k])=>({label:z,count:k}));return Ut(t,(z,k)=>{let A=z==="office",D=!Wt(),P=xe(h,l,k,x,T=>{x.has(T)&&a.sticker(x.get(T).id)},D,!0);P.paint(ct,!1);let[,N]=Qn(),I=e("p",{class:"ht-detail","data-raw":!0},N),f=T=>{let{text:X}=o.items[T],F=Pe(o,T,T==="places"?i.total:p[T],s),_=e("a",{class:"ht-fact",href:m[T],"data-keep":"hunt-fact-"+T,"aria-description":X[s]},e("b",{},String(p[T])),e("span",{},F," ›"));return _.title=X[s],_},M=ta(h,x,i.total,s),G=e("div",{class:"ht-track ht-chart hn-years"},e("strong",{},Tn[s]),Oe(w),!D&&Hn(h)),pt=e("div",{class:"rs-glass ht-glass hn-lens"},A&&!D&&G),R=e("h2",{id:"page-title",tabIndex:-1},pn().history),C=wn(n);C.append(ge(),Qt(n),e("a",{href:"#view=theories"},$("theories.door")));let v=e("div",{class:"hn-notes",id:"hunt-notes"},C,e("nav",{class:"ht-facts","aria-label":jn()},["photos","lost","places","unknown","missing","reported"].map(f))),S=e("section",{class:"ht-board ht-overview hn-board"},e("div",{class:"ht-text"},R,v)),V=e("div",{class:"ht-intro hn-slip"},I),it=e("div",{class:"ht-info ht-since hn-guide"},V),ut=be("office-stickers-back-dark");S.style.setProperty("--hardware",ut);let Q=Ot(()=>a.sticker(""),$("stickers.all")),q=Ct("hunt-search",jt("search"),r.search),O=Ct("hunt-timeline",jt("timeline"),"▶ ",r.timeline," ›");return O.classList.add("ht-timeline"),Ne(A,D,{board:S,grid:P.grid,glass:pt,track:G,info:it,eventBox:V,back:Q,start:q,controls:O,legend:M})})}function na({given:t,page:a,data:n,cells:h,gridOf:l,book:x},{first:u,events:g}){let r=st(),o=n.people_title[r],i=n.people,{hunt:s,sticker:c}=t,p=s.mark()||Yn[s.page()-1],m=i.find(z=>z.id===p)||i[Math.min(i.length,s.page())-1],w=["search","solve","document","attention"].filter(z=>n.roles?.[z]&&i.some(k=>k.role===z));return Ut(a,(z,k)=>{let A=z==="office",D=!Wt(),y=new Map,P=xe(h,l,k,u,rt,D);P.paint(ct,!1);let N=e("div",{class:"ht-person","aria-live":"polite"}),I=e("div",{class:"ht-roles",role:"group","aria-label":o},w.map(E=>qt("ht-tab","hunt-role-"+E,()=>v(E),n.roles[E][r]))),f=e("div",{class:"ht-text"},w.length?I:e("h2",{id:"page-title",tabIndex:-1},o),N),M=e("section",{class:"ht-board ht-people"},f),G=e("select",{"aria-label":o,"data-keep":"hunt-person",onchange:()=>ot(G.selectedIndex),onkeydown:E=>E.stopPropagation()}),pt="",R=i,C=0;function v(E){pt=pt===E?"":E,R=pt?i.filter(H=>H.role===pt):i,G.replaceChildren(...R.map(({name:H,id:Y})=>e("option",{value:Y},H))),I.querySelectorAll("button").forEach((H,Y)=>H.setAttribute("aria-pressed",String(w[Y]===pt))),ot(Math.max(0,R.indexOf(m)))}let S=e("div",{class:"ht-track ht-metal ht-choose"},G),V=Ot(()=>c("hunt"),n.overview.title[r]),it=Ct("hunt-all",jt("all"),n.full_title[r]),ut=me("hunt-step-1",Ae[r][13],()=>ot(C-1),"prev"),Q=me("hunt-step1",Ae[r][14],()=>ot(C+1),"next"),q=e("b"),O=e("div",{class:"ht-controls"},ut,q,Q),T=e("div",{class:"ht-numbers"}),X=e("div",{class:"ht-metal ht-intro"}),F=e("div",{class:"ht-info ht-since ht-proof"},T,X),_=e("div",{class:"rs-glass ht-glass"}),at,vt=qt("ht-contribution","hunt-contribution",()=>{}),b=e("p",{class:"ht-detail"},n.people_note[r]);function rt(E){let H=y.get(E);if(!H||H.length===1)return c((H?.[0]||u.get(E)).id);let Y=qt("ht-open","hunt-pile-close",()=>{X.replaceChildren(b),at?.restore(E),P.grid.querySelector('[data-cell="'+E+'"]').focus()},"×");Y.setAttribute("aria-label",$("card.close"));let dt=H.map(({id:mt})=>e("a",{class:"ht-open",href:"#view=stickers&at="+mt,"aria-label":$("sticker.one",{n:mt})},e("span",{innerHTML:zt(mt)}),mt," ›"));X.replaceChildren(e("div",{class:"ht-stack"},dt,Y)),dt[0].focus({preventScroll:!0})}function ot(E){C=Math.max(0,Math.min(R.length-1,E));let H=R[C];m=H,I.querySelectorAll("button").forEach((W,Mt)=>W.classList.toggle("ht-current",w[Mt]===H.role));let Y=Te(H).map(W=>g.find(Mt=>Mt.number===W)).filter(Boolean),dt=new Set((H.updated||[]).filter(W=>!H.stickers.includes(W)));y.clear();for(let W of Y)y.has(W.place)||y.set(W.place,[]),y.get(W.place).push(W);P.highlight(new Map([...y].map(([W,Mt])=>[W,Mt[0]])),y,dt),ut.disabled=C===0,Q.disabled=C+1===R.length,q.textContent=C+1+" / "+R.length,G.selectedIndex=C;let mt=H.text[r].split(/\n\s*\n/).map(W=>e("p",{},W)),Ht=mt.length>1,$t=te(H,!0);if(M.classList.toggle("ht-long",Ht),N.replaceChildren(e("h3",w.length?{id:"page-title",tabIndex:-1}:{},H.name),...mt),Ht||N.append($t),X.replaceChildren(Ht?$t:b),Y.length>3){let W={en:"Numbers from this contributor",ru:"Номера от участника",da:"Numre fra deltageren"};T.replaceChildren(W[r]+" · "+Y.length+" / "+n.sum.photos),Ht||(b.textContent=n.sum.text[r])}else T.replaceChildren(...Y.map(({id:W})=>e("a",{class:"ht-open",href:"#view=stickers&at="+W,"data-keep":"hunt-show-"+W,"aria-label":$("sticker.one",{n:W})},W," ›")));if(H.role==="attention"?T.append(ge()):Y.length||T.append(Ft()),at?.destroy(),vt.remove(),_.classList.toggle("none",!Y.length),Y.length||_.replaceChildren(),!D&&Y.length){let W=[...y].map(([lt,bt])=>({id:lt,node:P.grid.querySelector('[data-cell="'+lt+'"]'),event:bt[0]})),Mt=new Map(W.map(({id:lt,event:bt})=>[lt,Ce(x,bt)]));at=le({rows:W,initial:Y[0].place,preload(lt){ce(Mt.get(lt)?.src)},async preview(lt,bt){let xt=y.get(lt)[0],It=Mt.get(lt),St=It&&await ce(It.src);if(!bt())return;let Et=[Dt($("sticker.one",{n:xt.id})),xt.day].filter(Boolean).join(" · ");St&&(St.alt=Et,St.className="ht-original"),vt.replaceChildren(St||e("span",{innerHTML:zt(xt.id)}),e("b",{},Et.replaceAll("-","‑").replace(" ·"," ·"))),vt.setAttribute("aria-label",Et),vt.onclick=()=>St?qe(It.list,It.at,e):c(xt.id),A?_.replaceChildren(vt):X.querySelector(".ht-stack")||X.prepend(vt)}})}ht(),s.set("","people",i.indexOf(H)+1,H.id)}function ht(){if(!M.clientWidth)return;let E=Math.min(22,Math.floor(M.clientWidth/18));do if(f.style.fontSize=E+"px",f.scrollHeight<=M.clientHeight-(D?8:20)&&f.scrollWidth<=M.clientWidth)break;while(--E>=14)}return new ResizeObserver(ht).observe(M),document.fonts.ready.then(ht),v(""),Ne(A,D,{board:M,grid:P.grid,glass:_,track:S,info:F,eventBox:X,back:V,start:it,controls:O})})}function Sn(t,a){let n={en:["Read more","Back to the start"],da:["Læs videre","Tilbage til starten"],ru:["Читать дальше","К началу"]}[a],h=e("button",{type:"button",class:"ht-continue",hidden:!0});t.after(h);let l=[];function x(){if(!l.length)return;let r=t.scrollTop,o=r+t.clientHeight,i=t.scrollHeight-o>1,s=r,c=o;if(r>1)for(let p of l)p.top<s-.5&&(s=Math.max(s,p.bottom));if(i)for(let p=l.length-1;p>=0;p--)l[p].bottom>c+.5&&(c=Math.min(c,l[p].top));t.style.setProperty("--cap",s-r+"px"),t.style.setProperty("--cut",o-c+"px"),h.toggleAttribute("data-up",!i),h.setAttribute("aria-label",h.title=n[i?0:1])}h.onclick=()=>{t.scrollTop=h.hasAttribute("data-up")?0:t.scrollTop+Math.max(20,t.clientHeight-48),x()},t.addEventListener("scroll",x,{passive:!0});function u(){l=[],h.hidden=!0,t.classList.remove("ht-long-text"),t.removeAttribute("tabindex"),t.style.removeProperty("--cap"),t.style.removeProperty("--cut")}function g(){if(t.scrollHeight<=t.clientHeight+1||!t.clientHeight)return;t.classList.add("ht-long-text"),t.tabIndex=0,h.hidden=!1;let r=t.closest(".rm-page"),o=r?.style.transform;o&&(r.style.transform="none");try{let i=t.getBoundingClientRect().top-t.scrollTop,s=document.createTreeWalker(t,NodeFilter.SHOW_TEXT),c=document.createRange();for(let m=s.nextNode();m;m=s.nextNode())if(!(!m.data.trim()||m.parentElement.closest("svg"))){c.selectNodeContents(m);for(let w of c.getClientRects())w.width&&w.height&&l.push({top:w.top-i,bottom:w.bottom-i})}l.sort((m,w)=>m.top-w.top);let p=t.querySelector(".ht-entry[aria-current=true]");p&&(t.scrollTop=p.getBoundingClientRect().top-i-2)}finally{o&&(r.style.transform=o)}x()}return{reset:u,measure:g}}function ar({given:t,page:a,data:n,cells:h,gridOf:l,cards:x}){let{story:u,events:g,first:r,timeAt:o,dayAt:i}=zn(n);h=Jn(h,n.reported,t);let s=st(),c=Ae[s],p=new Intl.DateTimeFormat(s==="en"?"en-GB":s,{timeZone:"UTC",day:"numeric",month:"short",year:"numeric"}),m=b=>b?p.format(new Date(b)):c[15],w=b=>["first","print"].includes(b.id)&&b.to?p.formatRange(new Date(b.from),new Date(b.to)):m(b.from),z=b=>b.includes("discord.com/")?c[17]:b.includes("github.com/")?{en:"Open in the team’s list",ru:"Открыть в списке команды",da:"Åbn i gruppens liste"}[s]:c[6],k=b=>b.links?.length?te(b,!0):b.link&&Jt(b.link,Lt(b.link)),A=b=>{let rt=b.link?Jt(b.link,""):e("article");rt.className="ht-entry",rt.dataset.card=b.id,rt.title=b.text[s],b.id===y.mark()&&rt.setAttribute("aria-current","true"),b.link&&rt.append(e("span",{class:"ht-card-link",title:z(b.link)},Lt(b.link)));let ot=n.status_labels?.[b.status]?.[s],ht=/^[LU]\d+$/.test(b.id)?b.id:"",E=b.day&&e("time",{dateTime:b.day},Ln(m(b.day))),H=[ht,E,ot&&e("strong",{class:"ht-status"},ot)].filter(Boolean);return rt.append(e("h3",{},H.length&&e("span",{class:"ht-origin"},H.flatMap((Y,dt)=>dt?[" · ",Y]:[Y])),b.title[s]),e("p",{},b.text[s])),rt},{sticker:D,hunt:y}=t,P={timeline:c[0]};n.search?.length&&(P.search=n.search_title[s]),P.lost=c[1],P.unknown=c[2];let N={lost:Re(n,"lost"),unknown:Re(n,"unknown"),search:Zn(n.search),reported:n.reported||[]};if(y.part()==="people"&&n.people?.length)return na({given:t,page:a,data:n,cells:h,gridOf:l,book:x},{first:r,events:g});if(y.part()==="all"&&n.full?.length||y.part()==="credits"&&n.credits?.items?.length){let b={...n,sum:{...n.sum,numbers_label:Tn}};return kn({given:t,page:a,data:b,cells:h,gridOf:l,first:r,wall:xe,platformBars:Oe,graphic:be,modes:P,stamp:m,chapterDate:w})}if((!y.part()||y.part()==="overview")&&!y.day()&&n.overview)return ea({given:t,page:a,data:n,cells:h,gridOf:l},{first:r,events:g},N,P);let f=y.part()==="reported"&&N.reported.length?"reported":Object.hasOwn(P,y.part())?y.part():"timeline",M=()=>f==="search"?1:ue,G=Math.ceil((N[f]?.length||1)/M()),pt=f==="search"?N.search.findIndex(b=>b.id===y.mark()):-1,R=pt>=0?pt:(Math.min(y.page(),G)-1)*M(),C=Nt(fe(y.day())?y.day():g[0]?.day||u[0].from),v=!fe(y.day())&&g.length?0:-1,S=!1,V=0;function it(){f==="timeline"?y.set(Vt(C),"timeline"):f==="search"?y.set("",f,R+1,N.search[R].id):y.set("",f,R/M()+1)}(f==="search"||f!=="timeline"&&y.page()>G)&&it();let ut=()=>g.findLastIndex(b=>b.n<=C),Q=()=>u.findLastIndex(b=>b.n<=C),q,O;function T(b=!0){cancelAnimationFrame(V),S=!1,b&&it()}function X(b,rt=-1,ot=!0){T(!1),C=Math.max(0,Math.min(b,ct)),v=rt,ot&&y.set(Vt(C),"timeline"),q()}function F(){if(S){T(),q();return}C===ct&&X(0);let b=performance.now()-o(C);S=!0,v=-1,q();let rt=0,ot=ht=>{if(!O.isConnected||a.hidden||a.dataset.spot!=="stickers/hunt")return T(!1);if(document.hidden||Zt()){T(),q();return}let E=i(Math.max(0,ht-b));E!==C&&(C=E,C>=ct?T():ht-rt>=420&&(y.set(Vt(C),"timeline"),rt=ht),q()),S&&(V=requestAnimationFrame(ot))};V=requestAnimationFrame(ot)}function _(b){T(),D(b)}function at(b,rt=0){T(!1),f=b,R=rt,it(),q()}function vt(b,rt){let ot=b==="office",ht=!Wt(),E=null,H=e("nav",{class:"ht-years","aria-label":c[0],hidden:!0}),Y="",dt=()=>v>=0?v:ut(),mt,Ht,$t=0;function W(){if(f!=="timeline"||S){mt?.destroy(),mt=null;return}if(mt&&Ht===C)return;Ht=C,mt?.destroy();let d=[...lt.grid.querySelectorAll("button[data-cell]:enabled")].map(K=>({id:+K.dataset.cell,node:K})),j=!0;mt=le({rows:d,initial:g[dt()]?.place,preview(K){if(j||g[dt()]?.place===K)return;let Z=g.findLastIndex(U=>U.place===K&&U.n<=C);Z>=0&&(v=Z,q())}}),j=!1}let lt=xe(h,l,rt,r,d=>{if(f!=="timeline")return _((E?.get(d)||r.get(d)).id);let j=dt(),K=g[j]?.place===d?g[j]:g.findLast(Z=>Z.place===d&&Z.n<=C);K&&_(K.id)},ht),{input:bt,track:xt,paint:It}=Xn(r,c[0]);xt.append(H);let St=d=>X(+bt.value,-1,d);bt.addEventListener("pointerdown",()=>{T(),q()}),bt.addEventListener("input",()=>St(!1)),bt.addEventListener("change",()=>St(!0)),bt.addEventListener("keydown",d=>{(d.key.startsWith("Arrow")||["Home","End"].includes(d.key))&&d.stopPropagation()});let Et=Object.entries(P).map(([d,j])=>qt("ht-tab","hunt-"+d,()=>at(d),j)),wt=e("div",{class:"ht-body"}),At=e("div",{class:"ht-text"},e("h2",{id:"page-title",tabIndex:-1},Ft()),e("nav",{class:"ht-tabs","aria-label":Ft()},Et),wt);O=e("section",{class:"ht-board"},At);let Ie=e("strong",{class:"ht-count"}),gt=e("div",{class:"ht-event ht-metal"}),ee=e("div",{class:"ht-info"},Ie,gt),An=n.overview?Ot(()=>_("hunt"),jn()):Ot(()=>_(""),$("stickers.all")),ne=Ct("hunt-play",()=>f==="timeline"?F():at("timeline"),c[3]),Ee=e("div",{class:"ht-controls"}),Rn=d=>{f==="timeline"?X(u[Q()+d].n):at(f,R+d*M())},_e=d=>{let j=dt()+d;g[j]&&X(g[j].n,j)},Be=(d,j)=>[-1,1].map((K,Z)=>me("hunt-"+d+K,"",()=>j(K),Z?"next":"prev")),[ye,ve]=Be("step",Rn),De=e("b");Ee.append(ye,De,ve);let[ae,re]=Be("event",_e),_t=qt("ht-pick","hunt-number",()=>dt()<0?_e(1):_(g[dt()].id));gt.append(ae,_t,re);let Fe=e("div",{class:"rs-glass ht-glass"}),Bt=qt("sp-hero","hunt-big",()=>f==="search"?_(E.values().next().value.id):_t.click()),ie=e("span",{class:"sp-flat"});Bt.append(ie);let Kt=e("div",{class:"ht-paper",role:"img",hidden:!0}),Gt=qt("ht-first-photo","hunt-first",()=>_t.click());Gt.hidden=!0,Fe.append(Bt,Kt,Gt);let We=Sn(wt,s),Ue=Sn(gt,s),oe=d=>d.scrollHeight<=d.clientHeight+1&&d.scrollWidth<=d.clientWidth+1,Yt=()=>{if(!O.clientHeight||!At.isConnected)return;We.reset(),Ue.reset();let d=Math.min(22,Math.max(15,Math.floor(O.clientWidth/24))),j=Array.from({length:d-14},(K,Z)=>[d-Z,0]);f==="timeline"&&j.push([15,1],[15,2]),j.push([17,3],[16,3],[15,3]);for(let[K,Z]of j)if(At.style.fontSize=K+"px",Z?At.dataset.tight=Z:delete At.dataset.tight,oe(wt)&&oe(At))break;if(We.measure(),delete gt.dataset.tight,f!=="timeline"&&!oe(gt)){for(let K of[17,16,15])if(gt.dataset.tight=K,oe(gt))break}f!=="timeline"&&Ue.measure()},we=new ResizeObserver(Yt);we.observe(O),we.observe(ee),document.fonts.ready.then(Yt);let Ve=matchMedia("(prefers-reduced-motion: reduce)"),ke=()=>{Zt()&&S&&T(),q()},$e=new MutationObserver(ke);Ve.addEventListener("change",ke);let Ke=new MutationObserver(d=>{At.isConnected?d.some(({target:j})=>wt.contains(j)&&j.matches?.(".ht-line .source-group"))&&Yt():(we.disconnect(),Ve.removeEventListener("change",ke),$e.disconnect(),Ke.disconnect())});$e.observe(document.documentElement,{attributes:!0,attributeFilter:["data-motion"]}),Ke.observe(a,{childList:!0,subtree:!0});let On=d=>e("div",{class:"ht-numbers"},d.map(j=>qt("ht-open","hunt-show-"+j.id,()=>_(j.id),$("sticker.one",{n:j.id})," ›")));function Nn(d){let j=d.stickers.map(B=>g.find(tt=>tt.number===B)).filter(Boolean);E=new Map(j.map(B=>[B.place,B])),lt.highlight(E);let K=A(d);wt.replaceChildren(K);let Z={en:"Numbers with photos",ru:"Номера с фото",da:"Numre med foto"}[s],U=j.length?On(j):e("div",{class:"ht-totals"},e("span",{},Z," · ",String(n.sum.photos)),e("span",{},n.sum.places+" "+c[7]));if(d.id==="help"&&(U=Le(t)),d.bars?.length){let B={en:["Platforms","Entries with photos"],ru:["Площадки","Записи с фото"],da:["Platforme","Poster med foto"]}[s];U=e("div",{class:"ht-totals"},e("span",{},B[0]," · ",String(d.bars.length)),e("span",{},B[1]," · ",String(d.bars.reduce((tt,J)=>tt+J.count,0))))}gt.replaceChildren(U),xt.querySelector(".ht-bars")?.remove(),H.hidden=!!d.bars?.length,H.hidden?xt.append(Oe(d.bars)):H.replaceChildren(...N.search.map((B,tt)=>{let J=qt("ht-tab","hunt-card-"+B.id,()=>at("search",tt),String(tt+1));return J.setAttribute("aria-label",J.title=B.title[s]),J.setAttribute("aria-pressed",String(tt===R)),J})),ot&&!ht&&!j.length&&He(Kt,d,s)}let Ge;function In(d){let j=new Map(d.map(U=>[U.id,U])),K=d.map(U=>{let B=A(U);return B.tabIndex=0,B.setAttribute("role","button"),B.addEventListener("keydown",tt=>{(tt.key==="Enter"||tt.key===" ")&&(tt.preventDefault(),B.click())}),B.classList.add("ht-summary"),B.querySelector("p")?.remove(),B.querySelector(".ht-card-link")?.remove(),{id:U.id,node:B}});wt.replaceChildren(...K.map(U=>U.node));let Z=U=>{let B=j.get(U);y.set("",f,R/M()+1,U);let tt=e("div",{class:"ht-paper"});He(tt,B,s);let J=e("dialog",{class:"ht-record-detail","aria-label":B.title[s]},nn(()=>J.close()),tt,A(B));J.onkeydown=kt=>kt.stopPropagation(),J.addEventListener("click",kt=>{if(kt.target!==J)return;let Rt=J.getBoundingClientRect();(kt.clientX<Rt.left||kt.clientX>Rt.right||kt.clientY<Rt.top||kt.clientY>Rt.bottom)&&J.close()}),J.onclose=()=>J.remove(),document.body.append(J),J.showModal()};Ge=le({rows:K,initial:y.mark(),open:Z,frame:Kt,enlarge:Z,preview(U){let B=j.get(U);for(let tt of K)tt.node.setAttribute("aria-current",String(tt.id===U));He(Kt,B,s),gt.replaceChildren(A(B)),gt.scrollTop=0,requestAnimationFrame(Yt)}})}let Ye="",Ze="",Xe="";return q=()=>{let d=f==="timeline",j=f==="search",K=lt.paint(d?C:ct,S);W();let Z=N[f],U=d?Q():R/M(),B=d?u.length:Math.ceil(Z.length/M()),tt=f+"/"+U,J=d?dt():-1,kt=Ye!==tt;if(kt){if(Ge?.destroy(),Ye=tt,Et.forEach(L=>L.setAttribute("aria-pressed",String(L.dataset.keep==="hunt-"+f))),wt.classList.toggle("ht-cards",!d),wt.classList.toggle("ht-search",j),Y!==f&&(Y==="search"&&(E=null,lt.highlight(null),xt.querySelector(".ht-bars")?.remove()),Y=f,xt.classList.toggle("by-year",!d),ee.classList.toggle("by-year",!d),ee.classList.toggle("ht-searching",j),H.hidden=d,!d&&!j)){let L=new Map;Z.forEach(({day:et},ft)=>{let yt=et?.slice(0,4)||"?";L.has(yt)||L.set(yt,ft-ft%ue)}),H.replaceChildren(...Array.from(L,([et,ft])=>qt("ht-tab","hunt-year-"+et,()=>at(f,ft),et)))}if(j)Nn(Z[R]);else if(d){let L=u[U]||u[0],et=L.who?.filter(ft=>!L.text[s].includes(ft)).join(", ");wt.replaceChildren(e("article",{class:"ht-chapter",title:L.text[s]},e("div",{class:"ht-line"},e("time",{},w(L)),k(L)),e("h3",{},L.title[s]),e("p",{},L.text[s]),et&&e("div",{class:"ht-source"},et)))}else{let L=Z.slice(R,R+ue);In(L);for(let et of H.children)et.setAttribute("aria-pressed",String(L.some(({day:ft})=>(ft?.slice(0,4)||"?")===et.textContent)))}ye.disabled=U<1,ve.disabled=U>=B-1;for(let[L,et]of[ye,ve].entries()){let ft=c[(d?11:13)+L];et.title=ft,et.setAttribute("aria-label",ft)}De.textContent=`${d?c[5]:{en:"Page",ru:"Страница",da:"Side"}[s]} ${Math.max(1,U+1)} / ${B}`,wt.scrollTop=gt.scrollTop=0}ne.disabled=d&&Zt();let Rt=d?S?"Ⅱ "+c[4]:"▶ "+c[3]:c[0];ne.textContent!==Rt&&(ne.firstChild.textContent=Rt),d&&It(C,m(Vt(C)));let En=f==="reported"?n.overview.items.reported.label[s]:P[f],Je=d?K+" "+c[7]:En+" · "+Z.length;Je!==Xe&&(Ie.textContent=Xe=Je);let Qe=d?f+"/"+J:tt;if(Qe!==Ze){Ze=Qe;let L=d?g[J]:E?.values().next().value,et=L&&Ce(x,L),ft=++$t;if(d){let yt=L?$("sticker.one",{n:L.id}):c[16],se=L&&[L.by,L.where].filter(Boolean).join(" · ");ae.disabled=J<=0,re.disabled=J>=g.length-1;for(let[ze,tn]of[ae,re].entries())tn.setAttribute("aria-label",tn.title=c[9+ze]);gt.replaceChildren(ae,_t,re),_t.replaceChildren(...[e("strong",{},yt," ›"),L&&e("span",{},m(L.day)),L&&e("span",{class:"ht-by"},se,!L.dated&&" · "+c[8])].filter(Boolean))}ot&&!ht&&(Gt.hidden=!d||!!L,Gt.hidden||Gt.replaceChildren(e("strong",{},c[16]),e("span",{},m(g[0].day)," ›")),Kt.hidden=d||!!L,Bt.hidden=!L,L&&(Bt.onclick=()=>_(L.id),(!et||!ie.childNodes.length)&&(ie.innerHTML=zt(L.id)),Bt.setAttribute("aria-label",$("sticker.one",{n:L.id})))),et&&!ht&&ce(et.src).then(yt=>{if(!yt||ft!==$t)return;yt.alt=et.list[et.at].name;let se=()=>qe(et.list,et.at,e);if(ot)ie.replaceChildren(yt),yt.className="ht-original",Bt.onclick=se;else if(d){let ze=e("button",{type:"button",class:"ht-snapshot",onclick:se,"aria-label":yt.alt},yt);_t.before(ze)}})}kt&&Yt()},q(),Ne(ot,ht,{board:O,grid:lt.grid,glass:Fe,track:xt,info:ee,eventBox:gt,back:An,start:ne,controls:Ee})}return Ut(a,vt)}export{vn as a,nr as b,Ne as c,ar as d};
