import{a as Nt,c as _t}from"./chunk-36620507.js";import{d as aa,e as na,r as ia}from"./chunk-cd4cd38c.js";import{_36_a as ra}from"./shared-5b53030f.js";import{_39_a as Mt,_39_b as ta}from"./shared-5b53030f.js";import{_40_c as Gt}from"./shared-5b53030f.js";import{_43_a as Et}from"./shared-5b53030f.js";import{_44_g as be,_44_i as oe}from"./shared-5b53030f.js";import{_46_b as qt,_46_c as Ht,_46_d as se}from"./shared-5b53030f.js";import{_16_a as ea}from"./app-5b53030f.js";import{_21_a as Vt,_21_b as Ze,_21_d as Ye,_21_k as Xe}from"./app-5b53030f.js";import{_22_b as yt}from"./app-5b53030f.js";import{_14_Na as Qe,_14_Sa as ie,_14_da as Je,_14_ia as re}from"./app-5b53030f.js";import{_3_j as $t,_3_s as e}from"./app-5b53030f.js";import{_4_h as rt,_4_q as It,_4_x as U}from"./app-5b53030f.js";import{_7_g as ne}from"./app-5b53030f.js";var oa=`@layer parts{/* The extra routes share the board. The date and the document share the shelf. */\r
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
.ht-roles { display: grid; grid-template-columns: auto auto; justify-content: space-between; gap: .2em 1em; }\r
.rm[data-room=stickers] .ht-roles button.ht-tab {\r
  text-align: left; color: inherit; font: 700 clamp(18px,5.1cqw,26px)/1.12 var(--head); min-height: 25px;\r
  background: none; border: none; box-shadow: none; text-underline-offset: .13em;\r
}\r
.ht-roles .ht-tab.ht-current::before { content: '› '; }\r
.rm[data-room=stickers] .ht-small .ht-roles button.ht-tab { font-size: 5.1cqw; }\r
.ht-grid.ht-dim .ln-hold.ht-lit.ht-update { filter: brightness(1.15); }\r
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
\r

/* A place with several stickers shows one of them and how many there are. */\r
#page .ht-grid .ht-face { container-type: inline-size; }\r
#page .ht-grid .ht-many { position: absolute; top: 3%; right: 3%; padding: 0.1em 0.22em; background: #14100d; color: #fff; font: 700 max(11px, 27cqw)/1 var(--head); mix-blend-mode: normal; }\r
}`;ie("hunt-read",oa);var St=t=>"#view=stickers&at=hunt&part="+t,ma="#view=people&list=stickers",xe=()=>({en:["People","Raezores’s notes","Source","Entries with photos","Scroll through the hunt","Year","Top"],ru:["Люди","Записки Raezores","Источник","Записи с фото","Прокрутить ленту","Год","Начало"],da:["Personer","Raezores’ noter","Kilde","Poster med foto","Rul gennem jagten","Årstal","Start"]})[rt()],Ct=(t,n)=>e("a",{href:t==="people"?ma:St(t),"data-keep":"hunt-"+t},Mt(St(t),n)),he=()=>Ct("channels",{en:"Channels",ru:"Каналы",da:"Kanaler"}[rt()]);function ga(t){if(!t.full?.length)return null;let n=t.search.find(a=>a.id==="help");return e("nav",{class:"ht-more"},Ct("all",t.full_title[rt()]),t.people?.length&&Ct("people",{en:"Who helped with the sticker hunt",ru:"Кто помог в охоте на стикеры",da:"Hvem hjalp med jagten på klistermærkerne"}[rt()]),n&&e("a",{href:St("search")+"&card=help","data-keep":"hunt-help"},Mt(St("search"),n.title[rt()])),t.credits?.items?.length?Ct("credits",t.credits.short[rt()]):null)}var we=t=>ra(U("stickers.panel.have"),{"data-keep":"hunt-send",onclick:()=>t.add("","",{kind:"sticker"})});function Kt(t){if(!t.research?.link)return null;let n=Gt(t.research.link,Mt(t.research.link,xe()[1]));return n.className="hr-document",n}var Aa={photos:["Sticker in a photo","Mærke med foto","стикер с фото","стикера с фото","стикеров с фото"],places:["Place with a sign","Plads med tegn","место со знаком","места со знаком","мест со знаком"],missing:["Place still empty","Tom plads","пустое место","пустых места","пустых мест"],lost:["Lost sticker","Mistet mærke","потерянный стикер","потерянных стикера","потерянных стикеров"],unknown:["Unknown sticker","Ukendt mærke","неизвестный стикер","неизвестных стикера","неизвестных стикеров"],reported:["Report without a photo","Melding uden foto","сообщение без фото","сообщения без фото","сообщений без фото"],years:["Year of searching","År med søgning","год поисков","года поисков","лет поисков"]};function ye(t,n,a,h){let l=new Intl.PluralRules(h).select(a),[x,u,g,r,o]=Aa[n];return h==="ru"?l==="one"?g:l==="few"?r:o:l==="one"?h==="da"?u:x:t.items[n].label[h]}function Ra(t,n){if(n==="da")return t+" "+(t===1?"klistermærke":"klistermærker")+" på væggen";if(n==="en")return t+(t===1?" sticker":" stickers")+" on the wall";let a=new Intl.PluralRules("ru").select(t);return t+" "+(a==="one"?"стикер":a==="few"?"стикера":"стикеров")+" на стене"}var ve=t=>[...new Set([...t.stickers,...t.updated||[]])];function Zt(t,n=!1){let a=[t.link,...t.links||[]].filter(Boolean);return e("div",{class:"hr-links"},a.length?ta(a,n):null)}function Oa(t){let n=new Map;for(let[u,g]of Object.entries({chapter:t.chapters,search:t.search,record:t.records||[],person:t.people,research:t.research.cards,reported:t.reported,card:t.cards}))for(let r of g)n.set((r.kind||u)+"/"+r.id,r);let a=[{kind:"intro",mark:""}],h=new Set,l="";for(let{kind:u,year:g,id:r}of t.full){let o=n.get(u+"/"+r);if(!o)continue;let i=g?String(g):u==="person"?"people":u==="record"?"records":u,s=!h.has(i);s&&(l=i),h.add(i),(u!=="search"||r!=="help")&&a.push({kind:u,item:o,mark:l,first:s})}let x=n.get("search/help");return x&&a.push({kind:"search",item:x,mark:"help",first:!0}),a}function Ia({data:t,platformBars:n,stamp:a,chapterDate:h,given:l},x){let{kind:u,mark:g,first:r,item:o}=x,i=rt(),s=xe(),p=t.sum,c=f=>e("h3",{class:"hr-section"},f),m=e("article",{class:"hr-piece","data-kind":u});if(u==="intro"){let f=Object.entries(p.numbers_by_year).map(([T,Z])=>({label:T,count:Z}));return m.append(e("h2",{id:"hr-start"},Et()),e("p",{},t.overview.intro[i]),e("figure",{},e("figcaption",{},p.numbers_label[i]),n(f))),m}m.dataset.record=o.id,r&&g!=="help"&&(g==="research"?m.append(c(t.research.title[i]),Kt(t),e("p",{},t.research.text[i])):g==="people"?m.append(c(t.people_title[i]),e("p",{},t.people_note[i])):g==="records"?m.append(c(t.records_title[i])):g==="search"?m.append(c(t.search_title[i])):m.append(c(g)));let v=o.from||o.day,z={lost:t.overview.items.lost,unknown:t.overview.items.unknown,reported:t.overview.items.reported}[u],A=[(o.from?h(o):v&&a(v))?.replace(/\sг\.$/,""),z?.label[i],o.status&&t.status_labels[o.status][i]].filter(Boolean),_=[],w=u==="person"?ve(o):o.stickers||[],L=u==="person"&&w.length>3;for(let f of L?[]:w){let T=String(f).padStart(3,"0"),Z=yt(T);Z&&_.push(e("button",{class:"hr-sticker",type:"button","aria-label":U("sticker.one",{n:T}),"data-number":T,innerHTML:Z,onclick:()=>l.sticker(T)}))}if(!_.length&&(u==="lost"||u==="unknown")){let f=o.symbol==="."?"•":o.symbol;_.push(e("span",{class:"hr-sticker hr-blank","aria-hidden":!0},f&&oe(f)))}let E=/^\d{4}$/.test(g)?g:v?.slice(0,4);E&&!_.length&&(!r||g!==E)&&m.append(c(E));let H=e("div",{class:"hr-copy"},A.length>0&&e("div",{class:"hr-when"},A.join(" · ")),e("h4",{},o.name||o.title[i]),o.text[i].split(/\n\s*\n/).map(f=>e("p",{},f)),Zt(o));return _.length&&H.append(e("div",{class:"hr-stamps"},_)),L&&H.append(e("div",{class:"hr-links"},e("a",{href:St("people")+"&person="+encodeURIComponent(o.id)},Mt(St("people"),Ra(w.length,i))))),o.bars?.length&&H.append(e("figure",{},e("figcaption",{},s[3]),n(o.bars))),g==="help"&&(H.append(we(l)),t.credits?.items?.length&&H.append(Ct("credits",t.credits.title[i]))),m.append(H),m}function Ea(t){return[{mark:""},...t.items.map((n,a)=>({item:n,first:!0,mark:String(a+1).padStart(2,"0")}))]}function Na({credits:t},{item:n,mark:a}){let h=rt();if(n)return e("article",{class:"hr-piece","data-record":n.id},e("h4",{},a,"  ",n.title[h]),e("p",{},n.text[h]),Zt(n));let l=e("button",{class:"ht-open",type:"button","aria-live":"polite","data-keep":"hunt-copy",onclick:()=>ea(t.line,l)},U("card.copy")),x=e("p",{class:"hr-line",lang:"en"});for(let u of t.line.split(/(?<=[^:/]\/)/))x.append(u,e("wbr"));return e("article",{class:"hr-piece","data-kind":"intro"},e("h2",{},t.title[h]),e("p",{},t.intro[h]),x,e("div",{class:"hr-actions"},l,he()))}function _a({paper:t,run:n,slider:a,tabs:h,rows:l,given:x,make:u,page:g,head:r}){let o=x.hunt.part()==="credits",i=new Map([["",0]]);l.forEach((y,C)=>{y.first&&i.set(y.mark,C)});let s=new Map,p=[0],c=[],m=0,v=-1,z=0,k=0,A=x.hunt.mark(),_=0,w=null,L=()=>{for(let y=0;y<l.length;y++)p[y+1]=p[y]+c[y];n.style.height=p.at(-1)+"px"},E=y=>{let C=0,V=l.length;for(;C+1<V;){let it=C+V>>1;p[it]<=y?C=it:V=it}return C},H=y=>{let C=u(l[y]);return s.set(y,C),n.insertBefore(C,s.get(y+1)||null),C},f=y=>{for(let C of h.children)C.setAttribute("aria-pressed",String(y===C.value));if(o)for(let[C,V]of s)V.setAttribute("aria-current",String(l[C].mark===y));else y!==A&&x.hunt.part()==="all"&&x.hunt.set("","all",1,y);A=y};function T(){if(m=0,!t.clientHeight||!t.clientWidth)return;let y=v<0?A==="help":t.scrollTop+t.clientHeight>=n.clientHeight-1,C=t.clientWidth!==z||t.clientHeight!==k,V=v<0?i.get(A)||0:E(t.scrollTop+.5),it=v<0?0:t.scrollTop-p[V];if(C){z=t.clientWidth,k=t.clientHeight;let F=parseFloat(getComputedStyle(n).lineHeight);for(let N=0;N<l.length;N++){let nt=l[N],wt=nt.item?.text[rt()].length||200;c[N]=Math.ceil(F*(5+Math.ceil(wt/(z/(F*.47))))+(nt.first?66:0)+(nt.item?.stickers?.length?95:0))}L()}v=o?0:Math.max(0,V-1);let ut=p[V]+it,tt=V;for(;tt<l.length&&p[tt]<ut+k;)tt++;tt=o?l.length:Math.min(l.length,tt+1);for(let[F,N]of s)(F<v||F>=tt)&&(N.remove(),s.delete(F));for(let F=tt-1;F>=v;F--)s.has(F)||H(F);if(C){let F=r.querySelector(".hr-roller").getBoundingClientRect().bottom,N=Math.max(0,F-t.getBoundingClientRect().top),nt=getComputedStyle(s.get(V));_=N+parseFloat(nt.paddingBottom)+parseFloat(nt.lineHeight)}let q=!1;for(let[F,N]of s){let nt=N.offsetHeight;nt!==c[F]&&(c[F]=nt,q=!0)}q&&L();for(let[F,N]of s)N.style.top=p[F]+"px";let I=Math.max(0,n.clientHeight-k);if(q||C){let F=y?I:p[V]+it;Math.abs(t.scrollTop-F)>.5&&(t.scrollTop=F)}let P=t.scrollTop;a.max=Math.max(1,I),a.value=P,w&&Math.abs(P-w.top)>1&&(w=null);let J=I-P<=1&&i.has("help")?"help":l[E(P+_)].mark;f(w?.key??J),(p[tt]<P+k-1||p[v]>P+1)&&Z()}function Z(){m||(m=requestAnimationFrame(T))}function pt(y){t.scrollTop=p[i.get(y)]||0,o&&(w={key:y,top:t.scrollTop}),T()}h.addEventListener("click",({target:y})=>{let C=y.closest("button");C&&pt(C.value)}),a.addEventListener("input",()=>{t.scrollTop=Number(a.value)}),t.addEventListener("scroll",Z,{passive:!0}),t.addEventListener("keydown",y=>{let C={ArrowDown:55,ArrowUp:-55,PageDown:k*.86,PageUp:-k*.86,Home:-1/0,End:1/0}[y.key];C!=null&&(y.stopPropagation(),y.preventDefault(),t.scrollTop=Math.min(n.clientHeight,Math.max(0,t.scrollTop+C)))}),a.addEventListener("keydown",y=>{["PageDown","PageUp"].includes(y.key)&&(y.preventDefault(),t.scrollTop+=y.key==="PageDown"?k*.86:-k*.86),y.stopPropagation()});let O=new ResizeObserver(Z);O.observe(t);let M=new MutationObserver(()=>{t.isConnected||(O.disconnect(),M.disconnect(),cancelAnimationFrame(m))});M.observe(g,{childList:!0,subtree:!0}),document.fonts.ready.then(Z)}function Ba(){let t=Array.from({length:31},(a,h)=>'<path d="M'+(181+h*11)+' 18v17" stroke="#141212" stroke-width="5"/>').join(""),n=[32,115,891,968].map(a=>'<g transform="translate('+a+' 27)"><circle r="7" fill="#131011"/><circle r="5" fill="#544742"/><path d="M-3 3L3 -3" stroke="#141213" stroke-width="2"/></g>').join("");return e("div",{class:"hr-head","aria-hidden":!0,innerHTML:`<svg viewBox="0 0 1000 100" preserveAspectRatio="none" width="100%" height="100%">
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
    ${t}${n}
  </svg>`})}function fa(t){let{data:n,page:a,cells:h,gridOf:l,first:x,wall:u,given:g,graphic:r,modes:o}=t,i=rt(),s=xe(),p=g.hunt.part()==="credits"?n.credits:null,c=p?Ea(p):Oa(n);return _t(a,(m,v)=>{let z=!Nt(),k=m==="office",A=Ht(()=>g.sticker("hunt"),n.overview.title[i]),_=qt("hunt-people",ma,s[0]),w=p?p.title[i]:n.full_title[i],L=e("div",{class:"hr-run"}),E=e("div",{class:"hr-paper",tabIndex:0,role:"region","aria-label":w},L),H=e("input",{class:"hr-slider",type:"range",min:0,max:1e3,value:0,"aria-label":s[4],"aria-orientation":"vertical"}),f=(q,I)=>e("button",{type:"button",class:"hr-tab",value:q,"data-keep":"hunt-go-"+q},I),T=e("nav",{class:"hr-tabs","aria-label":p?w:s[5]},f("",s[6]));for(let{first:q,mark:I,item:P}of c){if(!q||!p&&!/^\d{4}$/.test(I))continue;let J=f(I,I);p&&(J.title=P.title[i],J.setAttribute("aria-label",I+" "+J.title)),T.append(J)}let Z=Ba(),pt=e("div",{class:"hr-case"},Z,T,E,e("div",{class:"hr-feed"},H)),O=e("div",{class:p?"hr-machine hr-credits":"hr-machine"},pt),M=(q,I,P)=>({on:[q],node:I,quad:P}),y={on:["printer"],kind:"screen",window:(q,I)=>[0,0,q,I],node:O};O.style.setProperty("--hardware",r("office-stickers-back-dark")),O.style.setProperty("--paper",r("office-stickers-paper-dark")),O.style.setProperty("--roller-strap",r("place-map-strap")),_a({paper:E,run:L,slider:H,tabs:T,rows:c,given:g,head:Z,make:q=>p?Na(n,q):Ia(t,q),page:a});let V=e("h1",{id:"page-title",tabIndex:-1},w);if(z)return O.classList.add("hr-phone"),O.style.setProperty("--room-photo",r(k?"office-stickers-back-dark":"place-stickers-back-dark")),O.append(e("div",{class:"hr-foot"},A,V,_)),[y];let it=u(h,l,v,x,q=>g.sticker(x.get(q).id),!1);it.paint(1/0,!1);let ut=e("section",{class:"hr-guide"},V);if(p)for(let{mark:q,item:I}of c.slice(1))ut.append(e("button",{type:"button",class:"ht-open",onclick:()=>T.children[Number(q)].click()},q,"  ",I.title[i]));else ut.append(e("p",{},n.research.text[i]),Kt(n),Ct("people",n.people_title[i]));let tt=[M("lines",it.grid),M("plate-1",A)];if(k){let q=n.arrivals[0],I=e("div",{class:"rs-glass ht-glass"},e("button",{class:"sp-hero",type:"button","aria-label":U("sticker.one",{n:q.number}),onclick:()=>g.sticker(String(q.number).padStart(3,"0"))},e("span",{class:"sp-flat",innerHTML:yt(q.number)})));tt.push(M("glass",I,[[298,155],[669,155],[669,526],[298,526]]),M("glass",e("div",{class:"hr-left"},V,p?Ct("all",n.full_title[i]):Kt(n)),[[291,557],[680,557],[680,749],[291,749]]))}else{let q=p?qt("hunt-all",St("all"),n.full_title[i]):qt("hunt-timeline",St("timeline"),o.timeline);tt.push(M("slide",ut),M("plate-2",q,[[653,793],[880,780],[880,827],[653,841]]));let I=p?e("div",{class:"hr-legend"},e("b",{},Ct("people",n.people_title[i])),e("span",{},n.people_note[i])):e("div",{class:"hr-legend"},e("b",{},n.sum.photos+" "+ye(n.overview,"photos",n.sum.photos,i).toLowerCase()),e("span",{},n.sum.text[i]));tt.push(M("words",I))}return[...tt,y]})}var ke=Date.UTC(2019,11,1),lt=(Date.UTC(2026,11,31)-ke)/864e5,Bt=t=>new Date(ke+t*864e5).toISOString().slice(0,10),At=t=>Math.round((Date.parse(t)-ke)/864e5),le=t=>{let n=At(t);return n>=0&&n<=lt&&t===Bt(n)};function ua({arrivals:t,chapters:n}){let a=t.map(r=>({...r,n:At(r.day),id:String(r.number).padStart(3,"0")})).sort((r,o)=>r.n-o.n),h=new Map;for(let r of a)h.has(r.place)||h.set(r.place,r);let l=n.map(r=>({...r,n:At(r.from)})).sort((r,o)=>r.n-o.n),x=[...new Set([0,...a.map(({n:r})=>r),...l.map(({n:r})=>r),lt])].sort((r,o)=>r-o),u=x.map((r,o)=>3e4*(.3*r/lt+.7*o/(x.length-1)));function g(r,o,i){let s=o.findIndex(p=>p>r);return s<0?i.at(-1):i[s-1]+(i[s]-i[s-1])*(r-o[s-1])/(o[s]-o[s-1])}return{first:h,events:a,story:l,timeAt:r=>g(r,x,u),dayAt:r=>Math.floor(g(r,u,x))}}var ba=`@layer parts{/* The heading and the story use the same board as the other sticker pages. */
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
.ht-info.by-year .ht-event { display: grid; grid-template-columns: 1fr; padding: 0 7%; font: 500 clamp(var(--px14, 14px), 3.4cqw, 19px)/1.13 var(--sans); }
.ht-info.by-year .ht-entry { grid-column: 1 / -1; }
.ht-info.by-year .ht-event:has(.ht-note) { padding-inline: 7%; }
.ht-chapter .ht-line > time { white-space: nowrap; }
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
  grid-template-columns: auto minmax(0,1fr);
  gap: .8em;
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

.ht-event:has(.ht-snapshot) {grid-template-columns:10% 22% 1fr 10%}
.ht-event .ht-snapshot {height:100%; min-height:0; padding:0; border:none; background:none}
.ht-event .ht-snapshot svg {display:block; width:auto; height:100%; max-width:100%; max-height:95px; margin:auto}

.ht-intro:has(.ht-contribution) {grid-template-columns:27% minmax(0,1fr);gap:4%;align-items:center;grid-template-rows:100%}
.rm:not(.ht-small) .ht-intro:has(.ht-contribution) { grid-template-columns:24% minmax(0,1fr); gap:3%; padding-right:5%; }
.rm:not(.ht-small) .ht-intro .ht-contribution b { font-size:.88em; }
.rm:not(.ht-small) .ht-intro:has(.ht-contribution) .ht-detail { font-size:clamp(14px,min(3cqw,9.8cqh),18px); line-height:1.12; }
.rm .ht-contribution {display:grid; grid-template-rows:minmax(0,1fr) auto; grid-template-columns:100%; padding:3%;width:100%;height:100%;box-sizing:border-box;min-height:0;border:0;background:none;color:inherit}
.rm .ht-glass .ht-contribution {padding:0}
.rm .ht-glass .ht-contribution b {display:none}
.rm .ht-glass .ht-contribution svg {mix-blend-mode:multiply}
.rm .ht-contribution :is(span,svg) {display:block;width:100%;height:100%;min-height:0}
.rm .ht-contribution b {font:650 1em/1.04 var(--head);text-align:center}
.rm .ht-grid button[data-selected] {outline:3px solid #f9e7ac;outline-offset:2px}

/* The phone reads one page from top to bottom: the board, the whole wall of 108 places, the ruler and the note. The keys stay below. */
#page .ht-small.ht-flow { display: flex; flex-direction: column; gap: 8px; padding: 6px 6px 0; overflow: auto; overscroll-behavior: contain; scrollbar-width: thin; }
#page .ht-small.ht-flow > * { flex: 0 0 auto; width: 100%; }
#page .ht-flow :is(.ht-board, .ht-info, .ht-text, .ht-event, .ht-count) { height: auto; min-height: 0; }
#page .ht-flow :is(.ht-board, .ht-info, .ht-event) { container-type: inline-size; }
#page .ht-flow .ht-board { display: block; }
#page .ht-flow .ht-board .ht-text { padding: 16px 14px 18px; gap: 10px; justify-content: start; }
#page .ht-flow .ht-text :is(p, .ht-entry p) { line-height: 1.34; }
#page .ht-flow .ht-text h2 { font-size: 1.9em; }
#page .ht-flow .ht-body { overflow: visible; max-height: none; gap: 12px; margin: 0; clip-path: none; }
#page .ht-flow .ht-body article { gap: 8px; }
#page .ht-flow .ht-track { height: 57px; }
#page .ht-flow .ht-track:has(.ht-bars) { height: 84px; }
#page .ht-flow .ht-track:has(.ht-years:not([hidden]) > :nth-child(13)) { height: 92px; }
#page .ht-flow .ht-wall { height: auto; overflow: visible; padding: 2px 0; }
#page .ht-flow .ht-wall .ht-grid.ln { min-width: 0; grid-template-columns: repeat(9, minmax(0, 1fr)); grid-auto-rows: auto; }
#page .ht-flow .ht-grid .ln-hold { aspect-ratio: 1; }
#page .ht-flow .ht-grid .lit .ht-face { inset: 0 0 12px; overflow: hidden; align-items: start; }
#page .ht-flow .ht-grid .lit .ht-face > svg { width: 100%; height: auto; margin-top: -16%; }
#page .ht-flow .ht-info { display: flex; flex-direction: column; gap: 6px; padding: 4px 0; }
#page .ht-flow .ht-info .ht-event { padding: 12px 30px; font-size: 17px; overflow: visible; margin: 0; clip-path: none; }
#page .ht-flow .ht-info .ht-event:has(> .ht-pick) { padding: 8px 4px; grid-template-columns: 44px minmax(0, 1fr) 44px; min-height: 64px; }
#page .ht-flow .ht-info .ht-pick { font-size: 17px; }
#page .ht-flow .ht-info :is(.ht-entry p, .ht-note, .ht-detail) { font: 500 17px/1.34 var(--sans); }
#page .ht-flow .ht-continue { display: none; }
#page .ht-flow .ht-footer { position: sticky; bottom: 0; z-index: 3; min-height: 48px; margin-top: auto; }
#page .ht-flow .source-tag > span { white-space: nowrap; }
#page .ht-flow .ht-line { flex-wrap: wrap; }
#page .ht-small .hc-card > p { margin-top: 10px; }
}`;ie("sticker-hunt",ba);var qe={en:["Timeline","Lost","No number","Play","Pause","Chapter","Source","of 108 places","Photo date unknown","Previous event","Next event","Previous chapter","Next chapter","Previous cards","Next cards","Date unknown","First sticker photo","Read the message","Cards"],ru:["По датам","Потеряны","Без номера","Пуск","Пауза","Глава","Источник","из 108 мест","Дата фото неизвестна","Предыдущее событие","Следующее событие","Предыдущая глава","Следующая глава","Предыдущие карточки","Следующие карточки","Дата неизвестна","Первое фото стикера","Открыть сообщение","Карточки"],da:["Tidslinje","Mistet","Uden nummer","Start","Pause","Kapitel","Kilde","af 108 pladser","Ukendt fotodato","Forrige hændelse","Næste hændelse","Forrige kapitel","Næste kapitel","Forrige kort","Næste kort","Ukendt dato","Første foto af et klistermærke","Læs beskeden","Kort"]},pe=3,Me=(t,n)=>t.cards.filter(a=>a.kind===n).sort((a,h)=>(a.day||"9999").localeCompare(h.day||"9999"));function Zn(t,n){let a=t.cards.find(l=>l.id===n)?.kind;if(!a)return"";let h=Me(t,a).findIndex(l=>l.id===n);return Lt(a)+"&page="+(Math.floor(h/pe)+1)+"&card="+encodeURIComponent(n)}var xa=["platforms","letters","wait296","pair178","box223","again","missing","help"],Fa=["raezores","pitch_bright","dragonslayer875","kobutsu","phoenix","dad3ank","zet","athelas","gsbase","tranceformation","aperson1","darkmatter","bhkr","man","neo","pex","lilalottee","theninjadefuse","colinfrick","kappa","panda","santi","heritage"];function Wa(t=[]){return[...xa.map(a=>t.find(h=>h.id===a)).filter(Boolean),...t.filter(a=>!xa.includes(a.id))]}var Rt=t=>t.replace(/\sг\.$/,""),Ua=t=>Rt(new Intl.DateTimeFormat(rt()==="en"?"en-GB":rt(),{timeZone:"UTC",day:"numeric",month:"short",year:"numeric"}).format(new Date(t))),zt=(t,n,a,...h)=>e("button",{type:"button",class:t,"data-keep":n,onclick:a},h),at=(t,n,a)=>({on:[t],node:n,quad:a}),va=t=>`${t/lt*100}%`,wa=(t,n,a=0)=>{let h=e("i",{class:t,"aria-hidden":!0});return h.style.left=va(n),a&&h.style.setProperty("--rise",String(a)),h},ce=t=>`url("${new URL(ne[t],document.baseURI)}")`;function Va(t,n){let a=e("div",{class:"ht-rail"});for(let r=0;r<85;r++){let o=new Date(Date.UTC(2019,11+r,1)).toISOString().slice(0,10),i=o.endsWith("01-01"),s=wa(i?"ht-year":"ht-month",At(o));i&&s.append(o.slice(0,4)),a.append(s)}let h=[...t.values()].map(({n:r,place:o})=>{let i=wa("ht-notch",r);return i.dataset.place=o,a.append(i),{n:r,tick:i}}),l=e("output",{class:"ht-tag","aria-live":"off"}),x=e("span",{class:"ht-hand"}),u=e("input",{type:"range",min:"0",max:String(lt),step:"1","data-keep":"hunt-day","aria-label":n});a.append(x,l,u);let g=e("div",{class:"ht-metal ht-track"},a);return new ResizeObserver(()=>{let r=a.clientWidth;if(!r)return;let o=[];for(let{n:i,tick:s}of h){let p=r*i/lt,c=0;for(;o[c]!==void 0&&o[c]>p-2.5;)c++;o[c]=p,s.style.setProperty("--row",c)}a.style.setProperty("--rows",Math.max(o.length,3))}).observe(a),{track:g,input:u,paint(r,o){u.value=r,u.setAttribute("aria-valuetext",o),l.textContent=Rt(o),l.classList.toggle("left",r>lt*.55),a.style.setProperty("--day",va(r));for(let i of h)i.tick.classList.toggle("past",i.n<=r)}}}function $a(t,n,a){let h=new Map((n||[]).map(l=>[l.id,l]));return t.map(l=>{if(!l.heard)return l;let x=l.found.map(u=>h.get(u)).find(u=>u&&Je(u.number)===l.n);return x?{...l,report:{id:x.id,n:le(x.day)?At(x.day):lt,open:()=>a.sticker(x.id)}}:l})}function de(t,n,a,h,l,x,u=!1){let g=t.map(({n:c,letter:m,symbol:v,report:z})=>{let k=h.get(c);return z&&!k?{n:c,letter:m,symbol:v,heard:!0,report:z,found:[z.id]}:{n:c,letter:m,blank:u&&!k,found:k?[k.id]:[],symbol:k?.symbol==="."?"•":k?.symbol||""}}),o=n(g,null,{onCell:c=>{let m=g[c-1]?.report;m?m.open():l(c)},face:({n:c,symbol:m})=>e("span",{class:"ht-face","aria-hidden":!0,innerHTML:yt(h.get(c).number,m)})});o.classList.add("ht-grid");let i=g.map(({n:c,symbol:m,report:v})=>{let z=o.querySelector(`[data-cell="${c}"]`),k=h.get(c),A=!v&&m&&(Ye()==="symbols"?Xe(Vt[m],m):Ze[Vt[m]]);return A&&(z.style.cssText=aa(A)),x&&k&&(z.dataset.number=k.id),{key:z,n:c,event:k,paint:A,report:v,symbol:m}});x?(o.classList.add("ln"),o.replaceChildren(...i.map(({key:c})=>e("span",{class:"ln-hold"},c)))):a(g,o);function s(c,m,v){o.classList.toggle("ht-dim",!!c);for(let z of i){let{key:k,event:A,n:_}=z;if(z.report)continue;let w=c?.get(_),L=w||A,E=k.closest(".ln-hold"),H=m?.get(_);if(E.classList.toggle("ht-lit",!!w),E.classList.toggle("ht-update",!!w&&v?.has(L.number)),!L||!H&&!z.stack&&L===(z.shown||A))continue;let f=k.querySelector(".ht-face");z.stack=H,H?.length>1?(f.innerHTML=yt(H[0].id,H[0].symbol),f.append(e("i",{class:"ht-many","aria-hidden":"true"},"×"+H.length)),k.title=H.map(T=>U("sticker.one",{n:T.id})).join(", ")):(f.innerHTML=yt(L.id,L.symbol),k.title=U("stickers.cell.open",{n:L.id})),k.setAttribute("aria-label",k.title),x&&(k.dataset.number=H?.length>1?H[0].id:L.id),z.shown=L}}let p=-1;return{grid:o,highlight:s,paint(c,m){let v=0;for(let{key:z,n:k,event:A,paint:_,report:w,symbol:L}of i){let E=A||w,H=E&&E.n<=c,f=!!(A&&H);if(f&&v++,p>=0&&(!E||H===E.n<=p))continue;let T=z.closest(".ln-hold");T.classList.toggle("lit",f),z.className=f?`cell known${na(_)}`:H?"cell heard":"cell empty",z.disabled=!H,z.title=f?U("stickers.cell.open",{n:A.id}):H?It(U("stickers.cell.reported",{n:k,symbol:It(be(L))}))+" · "+w.id:U("stickers.cell.empty",{n:k}),z.setAttribute("aria-label",z.title),f&&m&&!$t()&&T.animate([{filter:"brightness(2.1)"},{filter:"brightness(1)"}],{duration:600,easing:"ease-out"})}return p=c,v}}}function ze(t,n,a){t.dataset.card=n.id;let h=n.symbol==="."?"•":n.symbol;if(n.kind==="reported")t.replaceChildren(e("span",{class:"hn-report-label"},n.id," · ",U("stickers.legend.told")));else{let l=h?oe(h):e("span",{},"?");l.className="ht-mark "+(Vt[h]||"question"),t.replaceChildren(l)}t.setAttribute("aria-label",n.title[a]+" · "+(h||"?"))}function Ce(t){let n=Math.max(1,...t.map(a=>a.count));return e("ol",{class:"ht-bars"},t.map(({label:a,count:h})=>{let l=e("i",{"aria-hidden":!0});return l.style.setProperty("--share",String(h/n)),l.hidden=!h,e("li",{},e("span",{},a),l,e("b",{},String(h)))}))}function Se(t,n,{board:a,grid:h,glass:l,track:x,info:u,eventBox:g,back:r,start:o,controls:i,legend:s}){let p=m=>m.style.setProperty("--hardware",ce("office-stickers-back-dark"));for(let m of[x,g])p(m);if(n){let m=e("div",{class:"ht-wall"},s?.title,h,s?.key),v=e("div",{class:a.matches(".hc-board, .hn-board")?"ht-small":"ht-small ht-flow"},a,s&&u,m,x,!s&&u,e("div",{class:"ht-footer"},r,o,i));return p(v),v.style.setProperty("--red-room",ce("place-stickers-back-dark")),[{on:["hunt"],kind:"screen",window:(z,k)=>[0,0,z,k],node:v}]}let c=at("lines",h);return t&&s?[at("sheet",a),c,at("glass",l),at("glass",u,[[296,617],[871,617],[871,782],[296,782]]),at("plate-1",r),at("plate-2",o),at("strip",i)]:t?[at("sheet",a),c,at("glass",l),at("strip",x,[[914,186],[1394,186],[1394,292],[914,292]]),at("glass",u,[[291,557],[864,557],[864,779],[291,779]]),at("plate-1",r),at("plate-2",o),at("strip",i)]:[at("slide",a),c,at("words",u),at("words",x,s?[[1128,776],[1930,736],[1930,846],[1128,894]]:[[1128,768],[1935,725],[1935,801],[1128,852]]),at("plate-1",r),at("plate-2",o),at("plate-3",i)]}var ka={en:"Numbers that first appeared in photos",ru:"Номера, которые впервые появились на фото",da:"Numre, der for første gang blev vist på fotos"},za=()=>({en:"Overview",ru:"Обзор",da:"Overblik"})[rt()],Lt=t=>"#view=stickers&at=hunt&part="+t,Ga=()=>({en:["More about the hunt",`Open the box.
A white sticker seals the black paper next to the disc.
Do not unwrap the paper.
Photograph the symbol and number together.`],ru:["Ещё об охоте",`Откройте коробку.
Чёрную бумагу у диска скрепляет белый стикер.
Не разворачивайте бумагу.
Сфотографируйте знак и номер вместе.`],da:["Mere om jagten",`Åbn æsken.
Et hvidt klistermærke lukker det sorte papir ved disken.
Pak ikke papiret ud.
Tag ét foto af tegnet og nummeret.`]})[rt()];function qa(t){return t.filter(n=>n.report).map(({report:n,n:a})=>e("span",{class:"hn-reported"},e("i",{},String(a)),e("span",{},n.id+" · "+U("stickers.legend.told"))))}function Ka(t,n,a,h){let l=[...n.values()],x=Object.keys(Vt).map(c=>{let m=l.filter(v=>(v.symbol==="."?"•":v.symbol)===c).length;return e("span",{class:"hn-sign","aria-label":It(be(c))+" "+m},c==="-"?"–":c," ",String(m))}),u=e("strong",{class:"hn-title"}),g=n.size+" / "+a,r={en:"places",ru:"мест",da:"pladser"}[h],o=g+" "+r,i=a-n.size-t.filter(c=>c.report).length,s=e("div",{class:"hn-legend"},e("div",{class:"hn-totals"},x,e("span",{},U("stickers.empty.name")," ",String(i))),qa(t)),p=c=>{let m={en:"Place",ru:"Место",da:"Plads"}[h];u.textContent=c?It(U("sticker.one",{n:c.id}))+" · "+m+" "+c.place:o};return p(null),{key:s,title:u,update:p}}function Za({page:t,given:n,data:a,cells:h,gridOf:l},{first:x,events:u},g,r){let{overview:o,sum:i}=a,s=rt(),c={photos:new Set(u.map(({number:z})=>z)).size,places:x.size+"/"+i.total,missing:i.total-x.size,lost:g.lost.length,unknown:g.unknown.length,reported:g.reported.length},m={photos:Lt("timeline"),places:"#view=stickers",missing:"#view=stickers&at=missing",lost:Lt("lost"),unknown:Lt("unknown"),reported:Lt("reported")},v=Object.entries(i.numbers_by_year).map(([z,k])=>({label:z,count:k}));return _t(t,(z,k)=>{let A=z==="office",_=!Nt(),L=de(h,l,k,x,P=>{x.has(P)&&n.sticker(x.get(P).id)},_,!0);L.paint(lt,!1);let[,E]=Ga(),H=e("p",{class:"ht-detail","data-raw":!0},E),f=P=>{let{text:J}=o.items[P],F=ye(o,P,P==="places"?i.total:c[P],s),N=e("a",{class:"ht-fact",href:m[P],"data-keep":"hunt-fact-"+P,"aria-description":J[s]},e("b",{},String(c[P])),e("span",{},F," ›"));return N.title=J[s],N},T=Ka(h,x,i.total,s),Z=e("div",{class:"ht-track ht-chart hn-years"},e("strong",{},ka[s]),Ce(v),!_&&qa(h)),pt=e("div",{class:"rs-glass ht-glass hn-lens"},A&&!_&&Z),O=e("h2",{id:"page-title",tabIndex:-1},ia().history),M=ga(a);M.append(he(),Kt(a),e("a",{href:"#view=theories"},U("theories.door")));let y=e("div",{class:"hn-notes",id:"hunt-notes"},M,e("nav",{class:"ht-facts","aria-label":za()},["photos","lost","places","unknown","missing","reported"].map(f))),C=e("section",{class:"ht-board ht-overview hn-board"},e("div",{class:"ht-text"},O,y)),V=e("div",{class:"ht-intro hn-slip"},H),it=e("div",{class:"ht-info ht-since hn-guide"},V),ut=ce("office-stickers-back-dark");C.style.setProperty("--hardware",ut);let tt=Ht(()=>n.sticker(""),U("stickers.all")),q=qt("hunt-search",Lt("search"),r.search),I=qt("hunt-timeline",Lt("timeline"),"▶ ",r.timeline," ›");return I.classList.add("ht-timeline"),Se(A,_,{board:C,grid:L.grid,glass:pt,track:Z,info:it,eventBox:V,back:tt,start:q,controls:I,legend:T})})}function Ya({given:t,page:n,data:a,cells:h,gridOf:l,book:x},{first:u,events:g}){let r=rt(),o=a.people_title[r],i=a.people,{hunt:s,sticker:p}=t,c=s.mark()||Fa[s.page()-1],m=i.find(z=>z.id===c)||i[Math.min(i.length,s.page())-1],v=["search","solve","document","attention"].filter(z=>a.roles?.[z]&&i.some(k=>k.role===z));return _t(n,(z,k)=>{let A=z==="office",_=!Nt(),w=new Map,L=de(h,l,k,u,bt,_);L.paint(lt,!1);let E=e("div",{class:"ht-person","aria-live":"polite"}),H=e("div",{class:"ht-roles",role:"group","aria-label":o},v.map(B=>zt("ht-tab","hunt-role-"+B,()=>y(B),a.roles[B][r]))),f=e("div",{class:"ht-text"},v.length?H:e("h2",{id:"page-title",tabIndex:-1},o),E),T=e("section",{class:"ht-board ht-people"},f),Z=e("select",{"aria-label":o,"data-keep":"hunt-person",onchange:()=>$(Z.selectedIndex),onkeydown:B=>B.stopPropagation()}),pt="",O=i,M=0;function y(B){pt=pt===B?"":B,O=pt?i.filter(R=>R.role===pt):i,Z.replaceChildren(...O.map(({name:R,id:Y})=>e("option",{value:Y},R))),H.querySelectorAll("button").forEach((R,Y)=>R.setAttribute("aria-pressed",String(v[Y]===pt))),$(Math.max(0,O.indexOf(m)))}let C=e("div",{class:"ht-track ht-metal ht-choose"},Z),V=Ht(()=>p("hunt"),a.overview.title[r]),it=qt("hunt-all",Lt("all"),a.full_title[r]),ut=se("hunt-step-1",qe[r][13],()=>$(M-1),"prev"),tt=se("hunt-step1",qe[r][14],()=>$(M+1),"next"),q=e("b"),I=e("div",{class:"ht-controls"},ut,q,tt),P=e("div",{class:"ht-numbers"}),J=e("div",{class:"ht-metal ht-intro"}),F=e("div",{class:"ht-info ht-since ht-proof"},P,J),N=e("div",{class:"rs-glass ht-glass"}),nt,wt=zt("ht-contribution","hunt-contribution",()=>{}),b=e("p",{class:"ht-detail"},a.people_note[r]);function bt(B){let R=w.get(B);if(!R||R.length===1)return p((R?.[0]||u.get(B)).id);let Y=zt("ht-open","hunt-pile-close",()=>{J.replaceChildren(b),nt?.restore(B),L.grid.querySelector('[data-cell="'+B+'"]').focus()},"×");Y.setAttribute("aria-label",U("card.close"));let ct=R.map(({id:dt})=>e("a",{class:"ht-open",href:"#view=stickers&at="+dt,"aria-label":U("sticker.one",{n:dt})},e("span",{innerHTML:yt(dt)}),dt," ›"));J.replaceChildren(e("div",{class:"ht-stack"},ct,Y)),ct[0].focus({preventScroll:!0})}function $(B){M=Math.max(0,Math.min(O.length-1,B));let R=O[M];m=R,H.querySelectorAll("button").forEach((G,st)=>G.classList.toggle("ht-current",v[st]===R.role));let Y=ve(R).map(G=>g.find(st=>st.number===G)).filter(Boolean),ct=new Set((R.updated||[]).filter(G=>!R.stickers.includes(G)));w.clear();for(let G of Y)w.has(G.place)||w.set(G.place,[]),w.get(G.place).push(G);L.highlight(new Map([...w].map(([G,st])=>[G,st[0]])),w,ct),ut.disabled=M===0,tt.disabled=M+1===O.length,q.textContent=M+1+" / "+O.length,Z.selectedIndex=M;let dt=R.text[r].split(/\n\s*\n/).map(G=>e("p",{},G)),Tt=dt.length>1,Yt=Zt(R,!0);if(T.classList.toggle("ht-long",Tt),E.replaceChildren(e("h3",v.length?{id:"page-title",tabIndex:-1}:{},R.name),...dt),Tt||E.append(Yt),J.replaceChildren(Tt?Yt:b),Y.length>3){let G={en:"Numbers from this contributor",ru:"Номера от участника",da:"Numre fra deltageren"};P.replaceChildren(G[r]+" · "+Y.length+" / "+a.sum.photos),Tt||(b.textContent=a.sum.text[r])}else P.replaceChildren(...Y.map(({id:G})=>e("a",{class:"ht-open",href:"#view=stickers&at="+G,"data-keep":"hunt-show-"+G,"aria-label":U("sticker.one",{n:G})},G," ›")));if(R.role==="attention"?P.append(he()):Y.length||P.append(Et()),nt?.destroy(),wt.remove(),N.classList.toggle("none",!Y.length),Y.length||N.replaceChildren(),!_&&Y.length){let G=[...w].map(([st,mt])=>({id:st,node:L.grid.querySelector('[data-cell="'+st+'"]'),event:mt[0]}));nt=re({rows:G,initial:Y[0].place,preview(st){let mt=w.get(st)[0],xt=[It(U("sticker.one",{n:mt.id})),mt.day&&Ua(mt.day)].filter(Boolean).join(" · ");wt.replaceChildren(e("span",{innerHTML:yt(mt.id)}),e("b",{},A?xt:xt.split(" · ")[1]||xt)),wt.setAttribute("aria-label",xt),wt.title=xt,wt.onclick=()=>p(mt.id),A?N.replaceChildren(wt):J.querySelector(".ht-stack")||J.prepend(wt)}})}ot(),s.set("","people",i.indexOf(R)+1,R.id)}function ot(){if(!T.clientWidth)return;if(_)return void(f.style.fontSize="18px");let B=Math.min(22,Math.floor(T.clientWidth/18));do if(f.style.fontSize=B+"px",f.scrollHeight<=T.clientHeight-(_?8:20)&&f.scrollWidth<=T.clientWidth)break;while(--B>=14)}return new ResizeObserver(ot).observe(T),document.fonts.ready.then(ot),y(""),Se(A,_,{board:T,grid:L.grid,glass:N,track:C,info:F,eventBox:J,back:V,start:it,controls:I})})}function ya(t,n){let a={en:["Read more","Back to the start"],da:["Læs videre","Tilbage til starten"],ru:["Читать дальше","К началу"]}[n],h=e("button",{type:"button",class:"ht-continue",hidden:!0});t.after(h);let l=[];function x(){if(!l.length)return;let r=t.scrollTop,o=r+t.clientHeight,i=t.scrollHeight-o>1,s=r,p=o;if(r>1)for(let c of l)c.top<s-.5&&(s=Math.max(s,c.bottom));if(i)for(let c=l.length-1;c>=0;c--)l[c].bottom>p+.5&&(p=Math.min(p,l[c].top));t.style.setProperty("--cap",s-r+"px"),t.style.setProperty("--cut",o-p+"px"),h.toggleAttribute("data-up",!i),h.setAttribute("aria-label",h.title=a[i?0:1])}h.onclick=()=>{t.scrollTop=h.hasAttribute("data-up")?0:t.scrollTop+Math.max(20,t.clientHeight-48),x()},t.addEventListener("scroll",x,{passive:!0});function u(){l=[],h.hidden=!0,t.classList.remove("ht-long-text"),t.removeAttribute("tabindex"),t.style.removeProperty("--cap"),t.style.removeProperty("--cut")}function g(){if(t.scrollHeight<=t.clientHeight+1||!t.clientHeight)return;t.classList.add("ht-long-text"),t.tabIndex=0,h.hidden=!1;let r=t.closest(".rm-page"),o=r?.style.transform;o&&(r.style.transform="none");try{let i=t.getBoundingClientRect().top-t.scrollTop,s=document.createTreeWalker(t,NodeFilter.SHOW_TEXT),p=document.createRange();for(let m=s.nextNode();m;m=s.nextNode())if(!(!m.data.trim()||m.parentElement.closest("svg"))){p.selectNodeContents(m);for(let v of p.getClientRects())v.width&&v.height&&l.push({top:v.top-i,bottom:v.bottom-i})}l.sort((m,v)=>m.top-v.top);let c=t.querySelector(".ht-entry[aria-current=true]");c&&(t.scrollTop=c.getBoundingClientRect().top-i-2)}finally{o&&(r.style.transform=o)}x()}return{reset:u,measure:g}}function Yn({given:t,page:n,data:a,cells:h,gridOf:l,cards:x}){let{story:u,events:g,first:r,timeAt:o,dayAt:i}=ua(a);h=$a(h,a.reported,t);let s=rt(),p=qe[s],c=new Intl.DateTimeFormat(s==="en"?"en-GB":s,{timeZone:"UTC",day:"numeric",month:"short",year:"numeric"}),m=b=>b?c.format(new Date(b)):p[15],v=b=>["first","print"].includes(b.id)&&b.to?Rt(c.formatRange(new Date(b.from),new Date(b.to))):Rt(m(b.from)),z=b=>b.includes("discord.com/")?p[17]:b.includes("github.com/")?{en:"Open in the team’s list",ru:"Открыть в списке команды",da:"Åbn i gruppens liste"}[s]:p[6],k=b=>b.links?.length?Zt(b,!0):b.link&&Gt(b.link,Mt(b.link)),A=(b,bt=!1)=>{let $=b.link?Gt(b.link,""):e("article");$.className="ht-entry",$.dataset.card=b.id,$.title=b.text[s],b.id===w.mark()&&$.setAttribute("aria-current","true"),b.link&&$.append(e("span",{class:"ht-card-link",title:z(b.link)},Mt(b.link)));let ot=a.status_labels?.[b.status]?.[s],R=[b.day&&e("time",{dateTime:b.day},Rt(m(b.day))),ot&&e("strong",{class:"ht-status"},ot)].filter(Boolean);return bt?$.setAttribute("aria-label",b.title[s]):$.append(e("h3",{},R.length&&e("span",{class:"ht-origin"},R.flatMap((Y,ct)=>ct?[" · ",Y]:[Y])),b.title[s])),$.append(e("p",{},b.text[s])),$},{sticker:_,hunt:w}=t,L={timeline:p[0]};a.search?.length&&(L.search=a.search_title[s]),L.lost=p[1],L.unknown=p[2];let E={lost:Me(a,"lost"),unknown:Me(a,"unknown"),search:Wa(a.search),reported:a.reported||[]};if(w.part()==="people"&&a.people?.length)return Ya({given:t,page:n,data:a,cells:h,gridOf:l,book:x},{first:r,events:g});if(w.part()==="all"&&a.full?.length||w.part()==="credits"&&a.credits?.items?.length){let b={...a,sum:{...a.sum,numbers_label:ka}};return fa({given:t,page:n,data:b,cells:h,gridOf:l,first:r,wall:de,platformBars:Ce,graphic:ce,modes:L,stamp:m,chapterDate:v})}if((!w.part()||w.part()==="overview")&&!w.day()&&a.overview)return Za({given:t,page:n,data:a,cells:h,gridOf:l},{first:r,events:g},E,L);let f=w.part()==="reported"&&E.reported.length?"reported":Object.hasOwn(L,w.part())?w.part():"timeline",T=()=>f==="search"?1:pe,Z=Math.ceil((E[f]?.length||1)/T()),pt=f==="search"?E.search.findIndex(b=>b.id===w.mark()):-1,O=pt>=0?pt:(Math.min(w.page(),Z)-1)*T(),M=At(le(w.day())?w.day():g[0]?.day||u[0].from),y=!le(w.day())&&g.length?0:-1,C=!1,V=0;function it(){f==="timeline"?w.set(Bt(M),"timeline"):f==="search"?w.set("",f,O+1,E.search[O].id):w.set("",f,O/T()+1)}(f==="search"||f!=="timeline"&&w.page()>Z)&&it();let ut=()=>g.findLastIndex(b=>b.n<=M),tt=()=>u.findLastIndex(b=>b.n<=M),q,I;function P(b=!0){cancelAnimationFrame(V),C=!1,b&&it()}function J(b,bt=-1,$=!0){P(!1),M=Math.max(0,Math.min(b,lt)),y=bt,$&&w.set(Bt(M),"timeline"),q()}function F(){if(C){P(),q();return}M===lt&&J(0);let b=performance.now()-o(M);C=!0,y=-1,q();let bt=0,$=ot=>{if(!I.isConnected||n.hidden||n.dataset.spot!=="stickers/hunt")return P(!1);if(document.hidden||$t()){P(),q();return}let B=i(Math.max(0,ot-b));B!==M&&(M=B,M>=lt?P():ot-bt>=420&&(w.set(Bt(M),"timeline"),bt=ot),q()),C&&(V=requestAnimationFrame($))};V=requestAnimationFrame($)}function N(b){P(),_(b)}function nt(b,bt=0){P(!1),f=b,O=bt,it(),q()}function wt(b,bt){let $=b==="office",ot=!Nt(),B=null,R=e("nav",{class:"ht-years","aria-label":p[0],hidden:!0}),Y="",ct=()=>y>=0?y:ut(),dt,Tt;function Yt(){if(f!=="timeline"||C){dt?.destroy(),dt=null;return}if(dt&&Tt===M)return;Tt=M,dt?.destroy();let d=[...st.grid.querySelectorAll("button[data-cell]:enabled")].map(K=>({id:+K.dataset.cell,node:K})),j=!0;dt=re({rows:d,initial:g[ct()]?.place,preview(K){if(j||g[ct()]?.place===K)return;let X=g.findLastIndex(W=>W.place===K&&W.n<=M);X>=0&&(y=X,q())}}),j=!1}let st=de(h,l,bt,r,d=>{if(f!=="timeline")return N((B?.get(d)||r.get(d)).id);let j=ct(),K=g[j]?.place===d?g[j]:g.findLast(X=>X.place===d&&X.n<=M);K&&N(K.id)},ot),{input:mt,track:xt,paint:Ma}=Va(r,p[0]);xt.append(R);let Le=d=>J(+mt.value,-1,d);mt.addEventListener("pointerdown",()=>{P(),q()}),mt.addEventListener("input",()=>Le(!1)),mt.addEventListener("change",()=>Le(!0)),mt.addEventListener("keydown",d=>{(d.key.startsWith("Arrow")||["Home","End"].includes(d.key))&&d.stopPropagation()});let Te=Object.entries(L).map(([d,j])=>zt("ht-tab","hunt-"+d,()=>nt(d),j)),vt=e("div",{class:"ht-body"}),Pt=e("div",{class:"ht-text"},e("h2",{id:"page-title",tabIndex:-1},Et()),e("nav",{class:"ht-tabs","aria-label":Et()},Te),vt);I=e("section",{class:"ht-board"},Pt);let Pe=e("strong",{class:"ht-count"}),gt=e("div",{class:"ht-event ht-metal"}),Xt=e("div",{class:"ht-info"},Pe,gt),Ca=a.overview?Ht(()=>N("hunt"),za()):Ht(()=>N(""),U("stickers.all")),Jt=qt("hunt-play",()=>f==="timeline"?F():nt("timeline"),p[3]),je=e("div",{class:"ht-controls"}),Sa=d=>{f==="timeline"?J(u[tt()+d].n):nt(f,O+d*T())},He=d=>{let j=ct()+d;g[j]&&J(g[j].n,j)},Ae=(d,j)=>[-1,1].map((K,X)=>se("hunt-"+d+K,"",()=>j(K),X?"next":"prev")),[me,ge]=Ae("step",Sa),Re=e("b");je.append(me,Re,ge);let[Qt,te]=Ae("event",He),Ot=zt("ht-pick","hunt-number",()=>ct()<0?He(1):N(g[ct()].id));gt.append(Qt,Ot,te);let Oe=e("div",{class:"rs-glass ht-glass"}),Dt=zt("sp-hero","hunt-big",()=>f==="search"?N(B.values().next().value.id):Ot.click()),Ie=e("span",{class:"sp-flat"});Dt.append(Ie);let Ft=e("div",{class:"ht-paper",role:"img",hidden:!0}),Wt=zt("ht-first-photo","hunt-first",()=>Ot.click());Wt.hidden=!0,Oe.append(Dt,Ft,Wt);let Ee=ya(vt,s),Ne=ya(gt,s),ee=d=>d.scrollHeight<=d.clientHeight+1&&d.scrollWidth<=d.clientWidth+1,Ut=()=>{if(!I.clientHeight||!Pt.isConnected)return;Ee.reset(),Ne.reset();let d=ot?17:Math.min(22,Math.max(15,Math.floor(I.clientWidth/24))),j=Array.from({length:d-14},(K,X)=>[d-X,0]);f==="timeline"&&j.push([15,1],[15,2]),j.push([17,3],[16,3],[15,3]);for(let[K,X]of j)if(Pt.style.fontSize=K+"px",X?Pt.dataset.tight=X:delete Pt.dataset.tight,ee(vt)&&ee(Pt))break;if(Ee.measure(),delete gt.dataset.tight,f!=="timeline"&&!ee(gt)){for(let K of[17,16,15])if(gt.dataset.tight=K,ee(gt))break}f!=="timeline"&&Ne.measure()},fe=new ResizeObserver(Ut);fe.observe(I),fe.observe(Xt),document.fonts.ready.then(Ut);let _e=matchMedia("(prefers-reduced-motion: reduce)"),ue=()=>{$t()&&C&&P(),q()},Be=new MutationObserver(ue);_e.addEventListener("change",ue);let De=new MutationObserver(d=>{Pt.isConnected?d.some(({target:j})=>vt.contains(j)&&j.matches?.(".ht-line .source-group"))&&Ut():(fe.disconnect(),_e.removeEventListener("change",ue),Be.disconnect(),De.disconnect())});Be.observe(document.documentElement,{attributes:!0,attributeFilter:["data-motion"]}),De.observe(n,{childList:!0,subtree:!0});let La=d=>e("div",{class:"ht-numbers"},d.map(j=>zt("ht-open","hunt-show-"+j.id,()=>N(j.id),U("sticker.one",{n:j.id})," ›")));function Ta(d){let j=d.stickers.map(D=>g.find(et=>et.number===D)).filter(Boolean);B=new Map(j.map(D=>[D.place,D])),st.highlight(B);let K=A(d);vt.replaceChildren(K);let X={en:"Numbers with photos",ru:"Номера с фото",da:"Numre med foto"}[s],W=j.length?La(j):e("div",{class:"ht-totals"},e("span",{},X," · ",String(a.sum.photos)),e("span",{},a.sum.places+" "+p[7]));if(d.id==="help"&&(W=we(t)),d.bars?.length){let D={en:["Platforms","Entries with photos"],ru:["Площадки","Записи с фото"],da:["Platforme","Poster med foto"]}[s];W=e("div",{class:"ht-totals"},e("span",{},D[0]," · ",String(d.bars.length)),e("span",{},D[1]," · ",String(d.bars.reduce((et,Q)=>et+Q.count,0))))}gt.replaceChildren(W),xt.querySelector(".ht-bars")?.remove(),R.hidden=!!d.bars?.length,R.hidden?xt.append(Ce(d.bars)):R.replaceChildren(...E.search.map((D,et)=>{let Q=zt("ht-tab","hunt-card-"+D.id,()=>nt("search",et),String(et+1));return Q.setAttribute("aria-label",Q.title=D.title[s]),Q.setAttribute("aria-pressed",String(et===O)),Q})),$&&!ot&&!j.length&&ze(Ft,d,s)}let Fe;function Pa(d){let j=new Map(d.map(W=>[W.id,W])),K=d.map(W=>{let D=A(W);return D.tabIndex=0,D.setAttribute("role","button"),D.addEventListener("keydown",et=>{(et.key==="Enter"||et.key===" ")&&(et.preventDefault(),D.click())}),D.classList.add("ht-summary"),D.querySelector("p")?.remove(),D.querySelector(".ht-card-link")?.remove(),{id:W.id,node:D}});vt.replaceChildren(...K.map(W=>W.node));let X=W=>{let D=j.get(W);w.set("",f,O/T()+1,W);let et=e("div",{class:"ht-paper"});ze(et,D,s);let Q=e("dialog",{class:"ht-record-detail","aria-label":D.title[s]},Qe(()=>Q.close()),et,A(D));Q.onkeydown=kt=>kt.stopPropagation(),Q.addEventListener("click",kt=>{if(kt.target!==Q)return;let jt=Q.getBoundingClientRect();(kt.clientX<jt.left||kt.clientX>jt.right||kt.clientY<jt.top||kt.clientY>jt.bottom)&&Q.close()}),Q.onclose=()=>Q.remove(),document.body.append(Q),Q.showModal()};Fe=re({rows:K,initial:w.mark(),open:X,frame:Ft,enlarge:X,preview(W){let D=j.get(W);for(let et of K)et.node.setAttribute("aria-current",String(et.id===W));ze(Ft,D,s),gt.replaceChildren(A(D,!0)),gt.scrollTop=0,requestAnimationFrame(Ut)}})}let We="",Ue="",Ve="";return q=()=>{let d=f==="timeline",j=f==="search",K=st.paint(d?M:lt,C);Yt();let X=E[f],W=d?tt():O/T(),D=d?u.length:Math.ceil(X.length/T()),et=f+"/"+W,Q=d?ct():-1,kt=We!==et;if(kt){if(Fe?.destroy(),We=et,Te.forEach(S=>S.setAttribute("aria-pressed",String(S.dataset.keep==="hunt-"+f))),vt.classList.toggle("ht-cards",!d),vt.classList.toggle("ht-search",j),Y!==f&&(Y==="search"&&(B=null,st.highlight(null),xt.querySelector(".ht-bars")?.remove()),Y=f,xt.classList.toggle("by-year",!d),Xt.classList.toggle("by-year",!d),Xt.classList.toggle("ht-searching",j),R.hidden=d,!d&&!j)){let S=new Map;X.forEach(({day:ht},ft)=>{let ae=ht?.slice(0,4)||"?";S.has(ae)||S.set(ae,ft-ft%pe)}),R.replaceChildren(...Array.from(S,([ht,ft])=>zt("ht-tab","hunt-year-"+ht,()=>nt(f,ft),ht)))}if(j)Ta(X[O]);else if(d){let S=u[W]||u[0],ht=S.who?.filter(ft=>!S.text[s].includes(ft)).join(", ");vt.replaceChildren(e("article",{class:"ht-chapter",title:S.text[s]},e("div",{class:"ht-line"},e("time",{},v(S)),k(S)),e("h3",{},S.title[s]),e("p",{},S.text[s]),ht&&e("div",{class:"ht-source"},ht)))}else{let S=X.slice(O,O+pe);Pa(S);for(let ht of R.children)ht.setAttribute("aria-pressed",String(S.some(({day:ft})=>(ft?.slice(0,4)||"?")===ht.textContent)))}me.disabled=W<1,ge.disabled=W>=D-1;for(let[S,ht]of[me,ge].entries()){let ft=p[(d?11:13)+S];ht.title=ft,ht.setAttribute("aria-label",ft)}Re.textContent=`${d?p[5]:{en:"Page",ru:"Страница",da:"Side"}[s]} ${Math.max(1,W+1)} / ${D}`,vt.scrollTop=gt.scrollTop=0}Jt.disabled=d&&$t();let jt=d?C?"Ⅱ "+p[4]:"▶ "+p[3]:p[0];Jt.textContent!==jt&&(Jt.firstChild.textContent=jt),d&&Ma(M,m(Bt(M)));let ja=f==="reported"?a.overview.items.reported.label[s]:L[f],$e=d?K+" "+p[7]:ja+" · "+X.length;$e!==Ve&&(Pe.textContent=Ve=$e);let Ge=d?f+"/"+Q:et;if(Ge!==Ue){Ue=Ge;let S=d?g[Q]:B?.values().next().value;if(d){let ht=S?U("sticker.one",{n:S.id}):p[16],ft=S&&[S.by,S.where].filter(Boolean).join(" · ");Qt.disabled=Q<=0,te.disabled=Q>=g.length-1;for(let[ae,Ke]of[Qt,te].entries())Ke.setAttribute("aria-label",Ke.title=p[9+ae]);gt.replaceChildren(Qt,Ot,te),Ot.replaceChildren(...[e("strong",{},ht," ›"),S&&e("span",{},Rt(m(S.day))),S&&e("span",{class:"ht-by"},ft,!S.dated&&" · "+p[8])].filter(Boolean))}$&&!ot&&(Wt.hidden=!d||!!S,Wt.hidden||Wt.replaceChildren(e("strong",{},p[16]),e("span",{},Rt(m(g[0].day))," ›")),Ft.hidden=d||!!S,Dt.hidden=!S,S&&(Dt.onclick=()=>N(S.id),Ie.innerHTML=yt(S.id),Dt.setAttribute("aria-label",U("sticker.one",{n:S.id})))),d&&S&&!$&&!ot&&Ot.before(e("button",{type:"button",class:"ht-snapshot",onclick:()=>N(S.id),"aria-label":U("sticker.one",{n:S.id}),innerHTML:yt(S.id)}))}kt&&Ut()},q(),Se($,ot,{board:I,grid:st.grid,glass:Oe,track:xt,info:Xt,eventBox:gt,back:Ca,start:Jt,controls:je})}return _t(n,wt)}export{ma as a,Zn as b,Se as c,Yn as d};
