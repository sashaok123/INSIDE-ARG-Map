import{a as Ct,c as St}from"./chunk-d6d5534e.js";import{_39_a as kt}from"./shared-1b9a2738.js";import{_40_b as bt,_40_c as yt,_40_d as Wt}from"./shared-1b9a2738.js";import{c as vt,i as Oe,j as Re}from"./chunk-a079a2d0.js";import{_17_b as pt}from"./app-1b9a2738.js";import{_20_a as Ie}from"./app-1b9a2738.js";import{_12_i as Vt}from"./app-1b9a2738.js";import{_13_a as Ut,_13_d as je,_13_f as Ae,_13_p as Ee}from"./app-1b9a2738.js";import{_3_ga as $t}from"./app-1b9a2738.js";import{_8_l as At,_8_r as t}from"./app-1b9a2738.js";import{_5_h as J,_5_v as K}from"./app-1b9a2738.js";import{_10_e as Bt}from"./app-1b9a2738.js";var _e=`@layer parts{/* The extra routes share the board. The date and the document share the shelf. */
.ht-overview:has(.ht-more) .ht-text { gap: 1.6cqh; }
.ht-overview:has(.ht-more) h2 { font-size: min(9.5cqw,14.5cqh); }
.ht-overview:has(.ht-more) .ht-facts { row-gap: 1.6cqh; }
.ht-overview:has(.ht-more) .ht-facts b { font-size: min(11.7cqw,17cqh); }
.ht-overview:has(.ht-more) .ht-facts .ht-fact:nth-child(3) b { font-size: min(8.6cqw,13cqh); }
.ht-more, .ht-date { display: flex; justify-content: space-between; align-items: center; }
.ht-more { gap: 0.33em; font: 750 clamp(16px,min(5.7cqw,10cqh),30px)/1.16 var(--head); white-space: nowrap; }
.rm[data-style=office] .ht-more { font-size: clamp(16px,5.45cqw,29px); }
.ht-date { padding-right: 2%; }
.ht-date > a, .ht-proof .ht-numbers > a, .hr-actions > a {
  color: inherit; font: 700 min(5.5cqw,17cqh)/1.12 var(--head); text-decoration: underline; text-underline-offset: .14em;
}
.ht-small .ht-date > a, .ht-small .ht-proof .ht-numbers > a { font-size: 18px; }
.hr-actions { display: flex; gap: .6em; align-items: center; justify-content: space-between; }
.hr-actions > a { font: 750 1.23em/1.15 var(--head); }
/* Leave a fingertip of space per number on the narrow rail. */
@container (width < 440px) {
  .ht-years:not([hidden]):has(> :nth-child(13)) { display: grid; grid-template-columns: repeat(8,1fr); }
  .rm[data-room=stickers] .ht-years:has(> :nth-child(13)) .ht-tab { font-size: 17px; text-underline-offset: 0.12em; }
}
.ht-small .ht-searching .ht-numbers:has(> :nth-child(3)) { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); }
.ht-small .ht-searching .ht-numbers:has(> :nth-child(3)) .ht-open { white-space: normal; font-size: 18px; line-height: 1.35; }
.ht-small:has(.ht-years:not([hidden]) > :nth-child(13)) { grid-template-rows: minmax(0,1fr) min(36vw,21%) 88px 105px 44px; }
.ht-date .hr-document { font: 700 min(5.75cqw,18cqh)/1.1 var(--head); }
.ht-more a, .hr-document, .hr-guide a, .hr-links a { color: inherit; text-decoration: underline; text-underline-offset: 0.13em; }
.ht-more a:hover, .hr-document:hover, .hr-guide a:hover, .hr-links a:hover { color: inherit; text-decoration-thickness: 0.115em; }
.ht-small .ht-date .hr-document { font-size: 18px; }

/* Paper in the near foreground, parallel to the glass. */
.rm[data-band] .rm-plate:has(.hr-machine) { mask: none; }
.rm-page[data-on=printer] { pointer-events: none; }
.hr-machine { position: relative; width: 100%; height: 100%; container-type: size; color: #f7e3c9; }
.hr-case { --year: clamp(63px,4.5cqw,99px); --feed: clamp(31px,2.6cqw,54px);
  position: absolute; inset: 0 auto 0 32.4%; width: min(48%,1080px); display: grid;
  grid-template-columns: var(--year) minmax(0,1fr) var(--feed); grid-template-rows: 6.8% 1fr;
  pointer-events: auto; isolation: isolate; filter: drop-shadow(2px 10px 12px rgb(7 3 3 / 72%)); }
.rm[data-style=office] .hr-case { left: 23.65%; width: min(47.35%,1080px); }
/* Continue the existing Timeline plaque up to the printer. Take its edges,
   texture and light from x 640–800, y 768–858 in the 2400 × 960 room. */
.rm[data-style=place] .rm-plate:has(.hr-machine:not(.hr-phone)) .rm-back::after {
  content: ''; position: absolute; left: 26.666667%; top: 80%; width: 6.666667%; height: 9.375%;
  background: var(--ground) 28.571429% 88.275862% / 1500% 1066.666667% no-repeat;
  transform-origin: left top; transform: matrix(1.74,-.042,0,1,0,0); pointer-events: none;
}
.hr-head { position: absolute; inset: -0.2% -0.7% auto; height: 10.2%; pointer-events: none; z-index: 2; }
.hr-head svg { display: block; }
.hr-paper { grid-area: 2 / 2; min-width: 0; min-height: 0; position: relative; overflow: hidden auto;
  overscroll-behavior: contain; overflow-anchor: none; touch-action: pan-y; scrollbar-width: none; container-type: inline-size;
  /* Keep a lower bound on paper luminance behind the ink, including at the edges. */
  color: #040201; background: linear-gradient(#b39270,#b39270), var(--paper) 45% 60% / 190% 142% no-repeat #b58f6d;
  background-blend-mode: lighten, soft-light; }
.hr-paper:focus-visible { outline: 2px solid #f2bf86; outline-offset: -3px; }
.hr-case::after { content: ''; position: absolute; inset: 6.8% var(--feed) 0 var(--year); z-index: 1; pointer-events: none;
  background: linear-gradient(#0e0908e0, transparent 0.9%),
    linear-gradient(90deg,#26100850,transparent 2.5% 97%,#26100866); }
.hr-run { position: relative; line-height: 1.42; font-family: var(--sans); font-size: clamp(17px,2.6cqw,23px);
  background: radial-gradient(ellipse at top,#e9c79710,transparent 80%) top center / 100% 60vh repeat-y; }
.hr-run::before,.hr-run::after { content: ''; position: absolute; top: 0; bottom: 0; width: 2%; min-width: 7px;
  background: radial-gradient(circle,#211510 0 33%,#473025 34% 38%,#d5b28b 40% 45%,transparent 47%) 50% 0 / 100% 1.3em repeat-y; }
.hr-run::before { left: 1%; }
.hr-run::after { right: 1%; }
.hr-piece { position: absolute; inset: 0 0 auto; padding: 1.05em 7% 0.9em; margin: 0; overflow-wrap: anywhere; color: inherit; }
.hr-piece::after { content: ''; position: absolute; bottom: 0; inset-inline: 4%; height: 1px;
  background: repeating-linear-gradient(90deg,#46271577 0 7px,transparent 7px 12px); }
.hr-piece :is(h2,h3,h4,p,figure) { margin: 0; color: inherit; }
.hr-piece h2 { font: 800 2.24em/1 var(--head); margin-bottom: 0.23em; }
.hr-piece h3.hr-section { font: 800 2.16em/1 var(--head); color: #100000; margin-bottom: 0.3em; }
.hr-piece h4 { font: 800 1.62em/1.05 var(--head); margin-bottom: 0.26em; }
.hr-piece p { font: inherit; }
.hr-piece[data-kind=intro] { padding-top: 1.65em; }
.hr-piece figure { margin-top: 0.8em; container-type: inline-size; }
.hr-piece figcaption { font: 700 1em/1.22 var(--sans); }
.hr-piece .ht-bars { height: clamp(92px,17cqw,131px); gap: 0 0.6%; padding-top: 0.38em; font-size: clamp(15px,3.35cqw,22px); }
.hr-piece .ht-bars li { padding-bottom: 0.15em; }
.hr-piece[data-kind=intro] .ht-bars { grid-template-columns: repeat(8,minmax(0,1fr)); grid-template-rows: 1fr; }
.hr-piece[data-kind=intro] .ht-bars li { grid-template: 1em 1fr 1em / 1fr; gap: 2px; }
.hr-piece[data-kind=intro] .ht-bars span { grid-area: 3 / 1; justify-self: center; }
.hr-piece[data-kind=intro] .ht-bars b { grid-area: 1 / 1; }
.hr-piece[data-kind=intro] .ht-bars i { grid-area: 2 / 1; width: 44%; height: max(1.5px,calc(100% * var(--share))); place-self: end center; }
.hr-when, .hr-links { font: 700 max(14px,0.86em)/1.35 var(--sans); }
.hr-when { color: #0d0100; margin-bottom: 0.22em; }
.hr-links { display: flex; align-items: baseline; flex-wrap: wrap; gap: 0.22em 1.12em; margin-top: 0.5em; }
.hr-links a.plain { color: inherit; font: inherit; text-decoration: underline; }
.hr-piece .hr-document { display: inline-block; font: 750 1.4em/1.2 var(--head); margin-bottom: 0.52em; }
.hr-piece > p + .hr-copy { margin-top: 0.85em; }
.hr-stamps { display: flex; flex-wrap: wrap; gap: 0.52em; margin-top: 0.8em; }
.hr-stamps:not(:has(> :nth-child(3))) { grid-column: 2; grid-row: 1 / 3; margin: 0 0 0.6em 0.4em; }
.hr-copy:has(.hr-stamps):not(:has(.hr-stamps > :nth-child(3))) { display: grid; grid-template-columns: 1fr auto; align-items: start; }
.hr-copy:has(.hr-stamps):not(:has(.hr-stamps > :nth-child(3))) :is(p,.hr-links) { grid-column: 1 / -1; }
.hr-copy .hr-stamps:not(:has(> :nth-child(3))) .hr-sticker { width: clamp(45px,11cqw,84px); }
.hr-stamps .hr-sticker { display: block; width: clamp(58px,15cqw,112px); aspect-ratio: 1; background: none;
  margin: 0; padding: 0; min-height: 0; border: 0; border-radius: 0; color: inherit; }
.hr-stamps .hr-sticker svg { width: 100%; height: 100%; display: block; opacity: 0.82; }
.hr-stamps .hr-sticker:hover svg { opacity: 1; }
.hr-stamps .hr-sticker.hr-blank { display: grid; place-items: center; color: #0b0705; background: #fffcf4d1; }
.hr-blank .sym { display: block; width: 54%; }
.hr-blank .sym svg { display: block; opacity: 1; fill: currentColor; }
.hr-piece[data-record=help] { padding-bottom: 1.6em; }
.hr-piece[data-record=help] .ht-open { display: block; margin-top: .52em; padding: 0; color: inherit; font: 750 1.4em/1.15 var(--head); }
.hr-stamps .hr-sticker:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }

.hr-tabs, .hr-feed, .hr-foot { background: var(--hardware) 47.7% 89.3% / 547% 1610% no-repeat; }
.hr-tabs { grid-area: 2 / 1; display: grid; grid-template-rows: repeat(9,1fr); padding: 0.9em 0 1em; }
.hr-tabs button.hr-tab { position: relative; display: block; width: 100%; min-height: 0; border-radius: 0; border: 0; margin: 0;
  padding: 0; background: none; color: #e5c7ac; font: 700 clamp(19px,min(1.5vw,4cqh),30px)/1 var(--head);
  box-shadow: none; }
.hr-tabs button.hr-tab:hover, .hr-tabs button.hr-tab[aria-pressed=true] { color: #fff2d1; text-decoration: underline; text-underline-offset: 0.18em; }
.hr-tab[aria-pressed=true]::before { content: ''; position: absolute; width: 5px; height: 5px; inset: 49% auto auto 7%; border-radius: 50%; background: #ffc58d; box-shadow: 0 0 7px #ff8641; }
.hr-feed { grid-area: 2 / 3; display: grid; justify-content: center; padding: 2.2em 0 1em; }
.hr-slider { appearance: none; writing-mode: vertical-lr; direction: ltr; margin: 0; padding: 0; min-height: 0;
  width: var(--feed); height: 100%; border: none; border-radius: 0; background: linear-gradient(90deg,transparent 42%,#060505 42% 54%,#5a4b40 54% 56%,transparent 56%); cursor: grab; touch-action: none; }
.hr-slider::-webkit-slider-thumb { appearance: none; width: calc(var(--feed) * .78); height: 49px; border: 1px solid #372f27; border-radius: 3px; background: repeating-linear-gradient(#8a7561 0 3px,#d0b490 3px 5px,#574338 5px 7px); }
.hr-slider::-moz-range-thumb { width: calc(var(--feed) * .78); height: 49px; background: #b4987b; }
.hr-slider:active { cursor: grabbing; }
.hr-guide, .hr-legend, .hr-left { height: 100%; display: flex; align-items: start; justify-content: center; flex-direction: column; gap: .65em; font: 500 clamp(16px,1.19vw,24px)/1.33 var(--sans); padding: 0 5%; }
.hr-guide h1, .hr-left h1, .hr-foot h1 { font: 800 2.3em/1 var(--head); margin: 0; }
.hr-guide p { margin: 0; color: inherit; }
.hr-guide a, .hr-left a { font: 750 1.43em/1.1 var(--head); }
.hr-legend b { font: 750 1.56em/1 var(--head); }
.hr-left { color: #fff0e0; }
.hr-left h1 { font-size: 1.8em; }
.hr-phone { background: var(--room-photo) 54% 56% / cover no-repeat; }
.hr-machine.hr-phone .hr-case { --year: 44px; --feed: 25px; inset: 0 1.5% 44px; width: auto; }
.hr-phone .hr-foot { position: absolute; inset: auto 1.5% 0; height: 44px; display: grid; grid-template-columns: 1fr 1.5fr 1fr; text-align: center; align-items: center; pointer-events: auto; }
.hr-phone .hr-foot .pl, .hr-phone .hr-foot h1 { font: 750 18px/1.05 var(--head); color: #fff1e0; padding: 0 2px; }
.hr-phone .hr-tabs .hr-tab { font-size: 17px; }
.hr-phone .hr-tab[aria-pressed=true]::before { width: 3px; height: 3px; left: 3px; }
.hr-phone .hr-run { font-size: 15px; line-height: 1.29; }
.hr-phone .hr-piece { padding-left: 6%; padding-right: 6%; }
.hr-phone .hr-piece .ht-bars { height: 78px; }
.hr-piece[data-kind=search] .ht-bars { grid-template: 1fr 1fr / repeat(4, minmax(0,1fr)); gap: 0.32em 3%; height: auto; }
.hr-piece[data-kind=search] .ht-bars li { grid-template: 1em 1em / 1fr 1em; gap: 0 .18em; align-items: center; }
.hr-piece[data-kind=search] .ht-bars span { grid-area: 1 / 1 / 2 / -1; justify-self: start; }
.hr-piece[data-kind=search] .ht-bars b { grid-area: 2 / 2; }
.hr-piece[data-kind=search] .ht-bars i { grid-area: 2 / 1; width: max(1px,calc(100% * var(--share))); height: .54em; justify-self: start; }
@container (width < 410px) {
  .hr-piece[data-kind=search] .ht-bars { grid-template: repeat(4,1fr) / 1fr 1fr; }
}
.hr-phone .hr-piece h2 { font-size: 2em; }
.hr-phone .hr-when, .hr-phone .hr-links { font-family: var(--head); font-size: 17px; }

.ht-people .ht-text { gap: 0.6em; }
.ht-people .ht-text h2 { font-size: 1.4em; }
.ht-person { display: grid; gap: 0.36em; }
.ht-people .ht-person h3 { font: 800 2em/1 var(--head); }
.ht-people .hr-links { margin: 0; gap: .16em .88em; font: 700 max(17px,1.07em)/1.28 var(--head); }
.ht-choose { display: grid; align-items: center; }
.rm[data-room=stickers] .ht-choose select { box-shadow: none; min-width: 0; width: 100%; border: 0; min-height: 0; color: inherit; background: transparent; font: 750 clamp(19px,5cqw,28px)/1 var(--head); padding: 0; text-align: center; cursor: pointer; }
.ht-choose option { background: #201a16; color: #fff1dd; }
.ht-proof .ht-numbers { text-align: center; font: 700 clamp(16px,5.8cqw,26px)/1 var(--head); }
.ht-proof .ht-numbers .ht-open { min-height: 0; padding-block: 0 0.14em; font: inherit; }
.ht-small .ht-info.ht-proof .ht-numbers .ht-open { font-size: 18px; padding: 0; line-height: 1.12; }
.ht-small:has(.ht-people) { grid-template-rows: minmax(0,1fr) min(40vw,25%) 45px 108px 44px; }
.ht-small:has(.ht-people) .ht-footer { grid-template-columns: 28% 35% 37%; }

/* The four groups share the same painted board as the selected name. */
.ht-board.ht-people { display: grid; grid-template: 100% / minmax(0,1fr); align-items: center; }
.ht-people .ht-text { height: auto; }
.ht-people .ht-text:has(.ht-roles) { gap: .38em; }
.ht-roles { display: grid; grid-template-columns: auto auto; justify-content: space-between; gap: .08em .42em; }
.rm[data-room=stickers] .ht-roles button.ht-tab {
  text-align: left; color: inherit; font: 700 clamp(18px,6.15cqw,30px)/1.12 var(--head); min-height: 25px;
  background: none; border: none; box-shadow: none; text-underline-offset: .13em;
}
.ht-roles .ht-tab.ht-current::before { content: '› '; }
.rm[data-room=stickers] .ht-small .ht-roles button.ht-tab { font-size: 5.1cqw; }
.ht-grid.ht-dim .ln-hold.ht-lit.ht-update { filter: brightness(1.15); }
.ht-grid.ht-dim .ht-face:has(.ht-slip) { display: flex; flex-wrap: wrap; justify-content: center; align-content: center; gap: 3%; }
.ht-face .ht-slip { width: 47%; }
.ht-grid .ht-face .ht-slip svg { width: 100%; height: auto; }
.ht-face .ht-slip.ht-later { filter: brightness(.68); }
.ht-stack { display: flex; align-items: center; justify-content: space-evenly; }
.ht-stack a.ht-open { display: grid; justify-items: center; gap: 4px; font-size: clamp(17px,5cqw,25px); }
.ht-stack svg { display: block; width: min(15cqw,40cqh); height: auto; }
.ht-small .ht-stack svg { width: 35px; }
.ht-small .ht-stack a.ht-open { font-size: 17px; }
.ht-people .ht-person .hr-links { gap: .12em .78em; }
.ht-people .ht-person:has(#page-title) { gap: .26em; }
.ht-people .ht-person #page-title { font-size: 1.86em; }
.ht-proof .ht-intro .hr-links { margin: 0; gap: .2em .85em; font: 700 clamp(17px,min(5cqw,16cqh),25px)/1.15 var(--head); }
.ht-proof .hr-links a { color: inherit; }
.ht-long .ht-person p { line-height: 1.16; }
.ht-small:has(.ht-long) { grid-template-rows: minmax(0,1fr) min(29vw,19%) 45px 100px 44px; }
.ht-small .ht-proof .ht-intro .hr-links { font-size: 17px; }

.ht-overview .ht-more:has(> :nth-child(4)) { font-size: clamp(16px,4.75cqw,27px); }
.rm[data-style=office]:not(:has(.ht-small)) .ht-overview .ht-more:has(> :nth-child(4)) {
  display: grid; grid-template-columns: auto auto; justify-items: start; row-gap: .48em; font-size: 6.2cqw;
}
.hr-piece p + p { margin-top: .52em; }
.hr-piece[data-record=help] .hr-copy > a { display: inline-block; margin-top: .4em; font: 750 1.4em/1.15 var(--head); color: inherit; text-decoration: underline; }
.hr-credits .hr-tabs { grid-template-rows: none; grid-auto-rows: 1fr; }
.hr-credits .hr-line { user-select: text; white-space: pre-wrap; font-weight: 650; }
.hr-credits .hr-piece[aria-current=true] h4 { text-decoration: underline; text-underline-offset: .12em; }
.hr-legend a { color: inherit; text-decoration: underline; text-underline-offset: .14em; }
.hr-credits .hr-piece .ht-open { padding: 0; color: inherit; font: 750 1.35em/1.25 var(--head); }
.hr-guide:has(button) { gap: .42em; }
.hr-guide button.ht-open { text-align: left; min-height: 0; font: 700 1.28em/1.18 var(--head); padding: 0; }
.hr-guide:has(button) h1 { font-size: 1.9em; margin-bottom: .2em; }

/* Keep the first line clear of the fittings on both surfaces. */
.rm-page:is([data-on=glass],[data-on=words]) .ht-info:is(.by-year,.ht-since) { padding-top: 7px; }
.rm-page .ht-info .ht-date { padding-left: 1.8%; white-space: nowrap; gap: 2%; }
.rm-page .ht-date .ht-fact { font-size: min(5.7cqw,18cqh); padding-left: 0; }
.rm-page .ht-date > a { font-size: min(5.18cqw,16.5cqh); }
.rm-page[data-on=slide] .ht-people .ht-text { padding-inline: 3.65%; }
@container (height < 285px) {
  .ht-board .ht-cards .ht-entry p { line-height: 1.12; }
  .ht-board .ht-text:has(.ht-cards) h2 { font-size: 1.55em; }
  .ht-board .ht-cards .ht-entry h3 { line-height: 1; }
}
}`;$t("hunt-read",_e);var Ht=e=>"#view=stickers&at=hunt&part="+e,It=()=>({en:["People","Raezores’s notes","Source","Sticker numbers","Scroll through the hunt","Year","Top"],ru:["Люди","Записки Raezores","Источник","Номера стикеров","Прокрутить ленту","Год","Начало"],da:["Personer","Raezores’ noter","Kilde","Mærkenumre","Rul gennem jagten","Årstal","Start"]})[J()],wt=(e,r)=>t("a",{href:Ht(e),"data-keep":"hunt-"+e},r," ›"),Gt=()=>wt("channels",{en:"Channels",ru:"Каналы",da:"Kanaler"}[J()]);function $e(e){if(!e.full?.length)return null;let r=e.search.find(n=>n.id==="help");return t("nav",{class:"ht-more"},wt("all",e.full_title[J()]),e.people?.length&&wt("people",It()[0]),r&&t("a",{href:Ht("search")+"&card=help","data-keep":"hunt-help"},r.title[J()]," ›"),e.credits?.items?.length?wt("credits",e.credits.short[J()]):null)}var ae=e=>t("button",{type:"button",class:"ht-open","data-keep":"hunt-send",onclick:()=>e.add("","",{kind:"sticker"})},K("stickers.panel.have")," ›");function Et(e){if(!e.research?.link)return null;let r=vt(e.research.link,It()[1]+" ↗");return r.className="hr-document",r}var ln={photos:["Sticker in a photo","Mærke med foto","стикер с фото","стикера с фото","стикеров с фото"],places:["Place with a sign","Plads med tegn","место со знаком","места со знаком","мест со знаком"],missing:["Place still empty","Tom plads","пустое место","пустых места","пустых мест"],lost:["Lost sticker","Mistet mærke","потерянный стикер","потерянных стикера","потерянных стикеров"],unknown:["Unknown sticker","Ukendt mærke","неизвестный стикер","неизвестных стикера","неизвестных стикеров"],reported:["Report without a photo","Melding uden foto","сообщение без фото","сообщения без фото","сообщений без фото"],years:["Year of searching","År med søgning","год поисков","года поисков","лет поисков"]};function ie(e,r,n,p){let f=new Intl.PluralRules(p).select(n),[u,l,h,i,s]=ln[r];return p==="ru"?f==="one"?h:f==="few"?i:s:f==="one"?p==="da"?l:u:e.items[r].label[p]}function oe(e,r){if(r==="da")return e+" "+(e===1?"klistermærke":"klistermærker")+" på væggen";if(r==="en")return e+(e===1?" sticker":" stickers")+" on the wall";let n=new Intl.PluralRules("ru").select(e);return e+" "+(n==="one"?"стикер":n==="few"?"стикера":"стикеров")+" на стене"}var se=e=>[...new Set([...e.stickers,...e.updated||[]])];function Kt(e){return t("div",{class:"hr-links"},e.link&&vt(e.link,It()[2]+" ›"),(e.links||[]).map(({label:r,url:n})=>vt(n,r[J()]+" ›")))}function hn(e){let r=new Map;for(let[l,h]of Object.entries({chapter:e.chapters,search:e.search,record:e.records||[],person:e.people,research:e.research.cards,reported:e.reported,card:e.cards}))for(let i of h)r.set((i.kind||l)+"/"+i.id,i);let n=[{kind:"intro",mark:""}],p=new Set,f="";for(let{kind:l,year:h,id:i}of e.full){let s=r.get(l+"/"+i);if(!s)continue;let a=h?String(h):l==="person"?"people":l==="record"?"records":l,o=!p.has(a);o&&(f=a),p.add(a),(l!=="search"||i!=="help")&&n.push({kind:l,item:s,mark:f,first:o})}let u=r.get("search/help");return u&&n.push({kind:"search",item:u,mark:"help",first:!0}),n}function cn({data:e,platformBars:r,stamp:n,chapterDate:p,given:f},u){let{kind:l,mark:h,first:i,item:s}=u,a=J(),o=It(),d=e.sum,c=H=>t("h3",{class:"hr-section"},H),v=t("article",{class:"hr-piece","data-kind":l});if(l==="intro"){let H=Object.entries(d.numbers_by_year).map(([N,B])=>({label:N,count:B}));return v.append(t("h2",{id:"hr-start"},kt()),t("p",{},e.overview.intro[a]),t("figure",{},t("figcaption",{},d.numbers_label[a]),r(H))),v}v.dataset.record=s.id,i&&h!=="help"&&(h==="research"?v.append(c(e.research.title[a]),Et(e),t("p",{},e.research.text[a])):h==="people"?v.append(c(e.people_title[a]),t("p",{},e.people_note[a])):h==="records"?v.append(c(e.records_title[a])):h==="search"?v.append(c(e.search_title[a])):v.append(c(h)));let k=s.from||s.day,I={lost:e.overview.items.lost,unknown:e.overview.items.unknown,reported:e.overview.items.reported}[l],j=[(s.from?p(s):k&&n(k))?.replace(/\sг\.$/,""),I?.label[a],s.status&&e.status_labels[s.status][a]].filter(Boolean),x=[],S=l==="person"?se(s):s.stickers||[],O=l==="person"&&S.length>3;for(let H of O?[]:S){let N=String(H).padStart(3,"0"),B=pt(N);B&&x.push(t("button",{class:"hr-sticker",type:"button","aria-label":K("sticker.one",{n:N}),innerHTML:B,onclick:()=>f.sticker(N)}))}if(!x.length&&(l==="lost"||l==="unknown")){let H=s.symbol==="."?"•":s.symbol;x.push(t("span",{class:"hr-sticker hr-blank","aria-hidden":!0},H&&Vt(H)))}let G=/^\d{4}$/.test(h)?h:k?.slice(0,4);G&&!x.length&&(!i||h!==G)&&v.append(c(G));let w=t("div",{class:"hr-copy"},j.length>0&&t("div",{class:"hr-when"},j.join(" · ")),t("h4",{},s.name||s.title[a]),s.text[a].split(/\n\s*\n/).map(H=>t("p",{"data-raw":!0},H)),Kt(s));return x.length&&w.append(t("div",{class:"hr-stamps"},x)),O&&w.append(t("div",{class:"hr-links"},t("a",{href:Ht("people")+"&person="+encodeURIComponent(s.id)},oe(S.length,a)," ›"))),s.bars?.length&&w.append(t("figure",{},t("figcaption",{},o[3]),r(s.bars))),h==="help"&&(w.append(ae(f)),e.credits?.items?.length&&w.append(wt("credits",e.credits.title[a]))),v.append(w),v}function pn(e){return[{mark:""},...e.items.map((r,n)=>({item:r,first:!0,mark:String(n+1).padStart(2,"0")}))]}function dn({credits:e},{item:r,mark:n}){let p=J();if(r)return t("article",{class:"hr-piece","data-record":r.id},t("h4",{},n,"  ",r.title[p]),t("p",{"data-raw":!0},r.text[p]),Kt(r));let f=t("button",{class:"ht-open",type:"button","aria-live":"polite","data-keep":"hunt-copy",onclick:()=>Ie(e.line,f)},K("card.copy")),u=t("p",{class:"hr-line",lang:"en"});for(let l of e.line.split(/(?<=[^:/]\/)/))u.append(l,t("wbr"));return t("article",{class:"hr-piece","data-kind":"intro"},t("h2",{},e.title[p]),t("p",{"data-raw":!0},e.intro[p]),u,t("div",{class:"hr-actions"},f,Gt()))}function mn({paper:e,run:r,slider:n,tabs:p,rows:f,given:u,make:l,page:h,head:i}){let s=u.hunt.part()==="credits",a=new Map([["",0]]);f.forEach((g,M)=>{g.first&&a.set(g.mark,M)});let o=new Map,d=[0],c=[],v=0,k=-1,I=0,T=0,j=u.hunt.mark(),x=0,S=null,O=()=>{for(let g=0;g<f.length;g++)d[g+1]=d[g]+c[g];r.style.height=d.at(-1)+"px"},G=g=>{let M=0,A=f.length;for(;M+1<A;){let Z=M+A>>1;d[Z]<=g?M=Z:A=Z}return M},w=g=>{let M=l(f[g]);return o.set(g,M),r.insertBefore(M,o.get(g+1)||null),M},H=g=>{for(let M of p.children)M.setAttribute("aria-pressed",String(g===M.value));if(s)for(let[M,A]of o)A.setAttribute("aria-current",String(f[M].mark===g));else g!==j&&u.hunt.part()==="all"&&u.hunt.set("","all",1,g);j=g};function N(){if(v=0,!e.clientHeight||!e.clientWidth)return;let g=k<0?j==="help":e.scrollTop+e.clientHeight>=r.clientHeight-1,M=e.clientWidth!==I||e.clientHeight!==T,A=k<0?a.get(j)||0:G(e.scrollTop+.5),Z=k<0?0:e.scrollTop-d[A];if(M){I=e.clientWidth,T=e.clientHeight;let C=parseFloat(getComputedStyle(r).lineHeight);for(let W=0;W<f.length;W++){let at=f[W],b=at.item?.text[J()].length||200;c[W]=Math.ceil(C*(5+Math.ceil(b/(I/(C*.47))))+(at.first?66:0)+(at.item?.stickers?.length?95:0))}O()}k=s?0:Math.max(0,A-1);let rt=d[A]+Z,P=A;for(;P<f.length&&d[P]<rt+T;)P++;P=s?f.length:Math.min(f.length,P+1);for(let[C,W]of o)(C<k||C>=P)&&(W.remove(),o.delete(C));for(let C=P-1;C>=k;C--)o.has(C)||w(C);if(M){let C=i.querySelector(".hr-roller").getBoundingClientRect().bottom,W=Math.max(0,C-e.getBoundingClientRect().top),at=getComputedStyle(o.get(A));x=W+parseFloat(at.paddingBottom)+parseFloat(at.lineHeight)}let y=!1;for(let[C,W]of o){let at=W.offsetHeight;at!==c[C]&&(c[C]=at,y=!0)}y&&O();for(let[C,W]of o)W.style.top=d[C]+"px";let q=Math.max(0,r.clientHeight-T);if(y||M){let C=g?q:d[A]+Z;Math.abs(e.scrollTop-C)>.5&&(e.scrollTop=C)}let V=e.scrollTop;n.max=Math.max(1,q),n.value=V,S&&Math.abs(V-S.top)>1&&(S=null);let dt=q-V<=1&&a.has("help")?"help":f[G(V+x)].mark;H(S?.key??dt),(d[P]<V+T-1||d[k]>V+1)&&B()}function B(){v||(v=requestAnimationFrame(N))}function D(g){e.scrollTop=d[a.get(g)]||0,s&&(S={key:g,top:e.scrollTop}),N()}p.addEventListener("click",({target:g})=>{let M=g.closest("button");M&&D(M.value)}),n.addEventListener("input",()=>{e.scrollTop=Number(n.value)}),e.addEventListener("scroll",B,{passive:!0}),e.addEventListener("keydown",g=>{let M={ArrowDown:55,ArrowUp:-55,PageDown:T*.86,PageUp:-T*.86,Home:-1/0,End:1/0}[g.key];M!=null&&(g.stopPropagation(),g.preventDefault(),e.scrollTop=Math.min(r.clientHeight,Math.max(0,e.scrollTop+M)))}),n.addEventListener("keydown",g=>{["PageDown","PageUp"].includes(g.key)&&(g.preventDefault(),e.scrollTop+=g.key==="PageDown"?T*.86:-T*.86),g.stopPropagation()});let z=new ResizeObserver(B);z.observe(e);let U=new MutationObserver(()=>{e.isConnected||(z.disconnect(),U.disconnect(),cancelAnimationFrame(v))});U.observe(h,{childList:!0,subtree:!0}),document.fonts.ready.then(B)}function fn(){let e=Array.from({length:31},(n,p)=>'<path d="M'+(181+p*11)+' 18v17" stroke="#141212" stroke-width="5"/>').join(""),r=[32,115,891,968].map(n=>'<g transform="translate('+n+' 27)"><circle r="7" fill="#131011"/><circle r="5" fill="#544742"/><path d="M-3 3L3 -3" stroke="#141213" stroke-width="2"/></g>').join("");return t("div",{class:"hr-head","aria-hidden":!0,innerHTML:`<svg viewBox="0 0 1000 100" preserveAspectRatio="none" width="100%" height="100%">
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
    ${e}${r}
  </svg>`})}function Ue(e){let{data:r,page:n,cells:p,gridOf:f,first:u,wall:l,given:h,graphic:i,modes:s}=e,a=J(),o=It(),d=h.hunt.part()==="credits"?r.credits:null,c=d?pn(d):hn(r);return St(n,(v,k)=>{let I=!Ct(),T=v==="office",j=yt(()=>h.sticker("hunt"),r.overview.title[a]),x=bt("hunt-people",Ht("people"),o[0]),S=d?d.title[a]:r.full_title[a],O=t("div",{class:"hr-run"}),G=t("div",{class:"hr-paper",tabIndex:0,role:"region","aria-label":S},O),w=t("input",{class:"hr-slider",type:"range",min:0,max:1e3,value:0,"aria-label":o[4],"aria-orientation":"vertical"}),H=(y,q)=>t("button",{type:"button",class:"hr-tab",value:y,"data-keep":"hunt-go-"+y},q),N=t("nav",{class:"hr-tabs","aria-label":d?S:o[5]},H("",o[6]));for(let{first:y,mark:q,item:V}of c){if(!y||!d&&!/^\d{4}$/.test(q))continue;let dt=H(q,q);d&&(dt.title=V.title[a],dt.setAttribute("aria-label",q+" "+dt.title)),N.append(dt)}let B=fn(),D=t("div",{class:"hr-case"},B,N,G,t("div",{class:"hr-feed"},w)),z=t("div",{class:d?"hr-machine hr-credits":"hr-machine"},D),U=(y,q,V)=>({on:[y],node:q,quad:V}),g={on:["printer"],kind:"screen",window:(y,q)=>[0,0,y,q],node:z};z.style.setProperty("--hardware",i("office-stickers-back-dark")),z.style.setProperty("--paper",i("office-stickers-paper-dark")),mn({paper:G,run:O,slider:w,tabs:N,rows:c,given:h,head:B,make:y=>d?dn(r,y):cn(e,y),page:n});let A=t("h1",{id:"page-title",tabIndex:-1},S);if(I)return z.classList.add("hr-phone"),z.style.setProperty("--room-photo",i(T?"office-stickers-back-dark":"place-stickers-back-dark")),z.append(t("div",{class:"hr-foot"},j,A,x)),[g];let Z=l(p,f,k,u,y=>h.sticker(u.get(y).id),!1);Z.paint(1/0,!1);let rt=t("section",{class:"hr-guide"},A);if(d)for(let{mark:y,item:q}of c.slice(1))rt.append(t("button",{type:"button",class:"ht-open",onclick:()=>N.children[Number(y)].click()},y,"  ",q.title[a]));else rt.append(t("p",{},r.research.text[a]),Et(r),wt("people",r.people_title[a]));let P=[U("lines",Z.grid),U("plate-1",j)];if(T){let y=r.arrivals[0],q=t("div",{class:"rs-glass ht-glass"},t("button",{class:"sp-hero",type:"button","aria-label":K("sticker.one",{n:y.number}),onclick:()=>h.sticker(String(y.number).padStart(3,"0"))},t("span",{class:"sp-flat",innerHTML:pt(y.number)})));P.push(U("glass",q,[[298,155],[669,155],[669,526],[298,526]]),U("glass",t("div",{class:"hr-left"},A,d?wt("all",r.full_title[a]):Et(r)),[[291,557],[680,557],[680,749],[291,749]]))}else{let y=d?bt("hunt-all",Ht("all"),r.full_title[a]):bt("hunt-timeline",Ht("timeline"),s.timeline);P.push(U("slide",rt),U("plate-2",y,[[653,793],[880,780],[880,827],[653,841]]));let q=d?t("div",{class:"hr-legend"},t("b",{},wt("people",r.people_title[a])),t("span",{},r.people_note[a])):t("div",{class:"hr-legend"},t("b",{},r.sum.photos+" "+ie(r.overview,"photos",r.sum.photos,a).toLowerCase()),t("span",{},r.sum.text[a]));P.push(U("words",q))}return[...P,g]})}var le=Date.UTC(2019,11,1),et=(Date.UTC(2026,11,31)-le)/864e5,Tt=e=>new Date(le+e*864e5).toISOString().slice(0,10),Pt=e=>Math.round((Date.parse(e)-le)/864e5),Ve=e=>{let r=Pt(e);return r>=0&&r<=et&&e===Tt(r)};function We({arrivals:e,chapters:r}){let n=e.map(i=>({...i,n:Pt(i.day),id:String(i.number).padStart(3,"0")})).sort((i,s)=>i.n-s.n),p=new Map;for(let i of n)p.has(i.place)||p.set(i.place,i);let f=r.map(i=>({...i,n:Pt(i.from)})).sort((i,s)=>i.n-s.n),u=[...new Set([0,...n.map(({n:i})=>i),...f.map(({n:i})=>i),et])].sort((i,s)=>i-s),l=u.map((i,s)=>3e4*(.3*i/et+.7*s/(u.length-1)));function h(i,s,a){let o=s.findIndex(d=>d>i);return o<0?a.at(-1):a[o-1]+(a[o]-a[o-1])*(i-s[o-1])/(s[o]-s[o-1])}return{first:p,events:n,story:f,timeAt:i=>h(i,u,l),dayAt:i=>Math.floor(h(i,l,u))}}var Ge=`@layer parts{/* The heading and the story use the same board as the other sticker pages. */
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
}`;$t("sticker-hunt",Ge);var he={en:["Timeline","Lost","Unknown","Play","Pause","Chapter","Source","of 108 places","Date of the photo not known","Previous event","Next event","Previous chapter","Next chapter","Previous cards","Next cards","Date not known","First sticker","Read the message","Cards"],ru:["По датам","Потеряны","Без номера","Пуск","Пауза","Глава","Источник","из 108 мест","Дата фото неизвестна","Предыдущее событие","Следующее событие","Предыдущая глава","Следующая глава","Предыдущие карточки","Следующие карточки","Дата неизвестна","Первый стикер","Открыть сообщение","Карточки"],da:["Tidslinje","Mistet","Ukendt","Start","Pause","Kapitel","Kilde","af 108 pladser","Ukendt fotodato","Forrige hændelse","Næste hændelse","Forrige kapitel","Næste kapitel","Forrige kort","Næste kort","Ukendt dato","Første klistermærke","Læs beskeden","Kort"]},Zt=3,ce=(e,r)=>e.cards.filter(n=>n.kind===r).sort((n,p)=>(n.day||"9999").localeCompare(p.day||"9999"));function sr(e,r){let n=e.cards.find(f=>f.id===r)?.kind;if(!n)return"";let p=ce(e,n).findIndex(f=>f.id===r);return xt(n)+"&page="+(Math.floor(p/Zt)+1)}var Ke=["platforms","letters","wait296","pair178","box223","again","missing","help"],un=["raezores","pitch_bright","dragonslayer875","kobutsu","phoenix","dad3ank","zet","athelas","gsbase","tranceformation","aperson1","darkmatter","bhkr","man","neo","pex","lilalottee","theninjadefuse","colinfrick","kappa","panda","santi","heritage"];function bn(e=[]){return[...Ke.map(n=>e.find(p=>p.id===n)).filter(Boolean),...e.filter(n=>!Ke.includes(n.id))]}var Xe=e=>e.replace(/\sг\.$/,""),ft=(e,r,n,...p)=>t("button",{type:"button",class:e,"data-keep":r,onclick:n},p),nt=(e,r,n)=>({on:[e],node:r,quad:n}),Je=e=>`${e/et*100}%`,Ze=(e,r,n=0)=>{let p=t("i",{class:e,"aria-hidden":!0});return p.style.left=Je(r),n&&p.style.setProperty("--rise",String(n)),p},pe=e=>`url("${new URL(Bt[e],document.baseURI)}")`;function xn(e,r){let n=t("div",{class:"ht-rail"});for(let i=0;i<85;i++){let s=new Date(Date.UTC(2019,11+i,1)).toISOString().slice(0,10),a=s.endsWith("01-01"),o=Ze(a?"ht-year":"ht-month",Pt(s));a&&o.append(s.slice(0,4)),n.append(o)}let p=[...e.values()].map(({n:i,place:s})=>{let a=Ze("ht-notch",i);return a.dataset.place=s,n.append(a),{n:i,tick:a}}),f=t("output",{class:"ht-tag","aria-live":"off"}),u=t("span",{class:"ht-hand"}),l=t("input",{type:"range",min:"0",max:String(et),step:"1","data-keep":"hunt-day","aria-label":r});n.append(u,f,l);let h=t("div",{class:"ht-metal ht-track"},n);return new ResizeObserver(()=>{let i=n.clientWidth;if(!i)return;let s=[];for(let{n:a,tick:o}of p){let d=i*a/et,c=0;for(;s[c]!==void 0&&s[c]>d-2.5;)c++;s[c]=d,o.style.setProperty("--row",c)}n.style.setProperty("--rows",Math.max(s.length,3))}).observe(n),{track:h,input:l,paint(i,s){l.value=i,l.setAttribute("aria-valuetext",s),f.textContent=Xe(s),f.classList.toggle("left",i>et*.55),n.style.setProperty("--day",Je(i));for(let a of p)a.tick.classList.toggle("past",a.n<=i)}}}function Yt(e,r,n,p,f,u){let l=e.map(({n:o,letter:d})=>{let c=p.get(o);return{n:o,letter:d,found:c?[c.id]:[],symbol:c?.symbol==="."?"•":c?.symbol||""}}),h=r(l,null,{onCell:f,face:({n:o,symbol:d})=>t("span",{class:"ht-face","aria-hidden":!0,innerHTML:pt(p.get(o).number,d)})});h.classList.add("ht-grid");let i=l.map(({n:o,symbol:d})=>{let c=h.querySelector(`[data-cell="${o}"]`),v=p.get(o),k=d&&(Ae()==="symbols"?Ee(Ut[d],d):je[Ut[d]]);return k&&(c.style.cssText=Oe(k)),{key:c,n:o,event:v,paint:k}});n(l,h);for(let{key:o,n:d}of i){let c=o.closest(".ln-hold");if(u){let v=d-1,k=parseFloat(c.style.left),I=parseFloat(c.style.top),T=v%18>=9;c.style.left=`${k/2+(T?50:0)}%`,c.style.top=`${I-(T?8.098:0)+1.4}%`,c.style.width=`${parseFloat(c.style.width)/2}%`,c.style.height=`${parseFloat(c.style.height)*2}%`}}function s(o,d,c){h.classList.toggle("ht-dim",!!o);for(let v of i){let{key:k,event:I,n:T}=v,j=o?.get(T),x=j||I,S=k.closest(".ln-hold"),O=d?.get(T);if(S.classList.toggle("ht-lit",!!j),S.classList.toggle("ht-update",!!j&&c?.has(x.number)),!x||!O&&!v.stack&&x===(v.shown||I))continue;let G=k.querySelector(".ht-face");v.stack=O,O?.length>1?(G.replaceChildren(...O.map(w=>t("span",{class:c.has(w.number)?"ht-slip ht-later":"ht-slip",innerHTML:pt(w.id,w.symbol)}))),k.title=O.map(w=>K("sticker.one",{n:w.id})).join(", ")):(G.innerHTML=pt(x.id,x.symbol),k.title=K("stickers.cell.open",{n:x.id})),k.setAttribute("aria-label",k.title),v.shown=x}}let a=-1;return{grid:h,highlight:s,paint(o,d){let c=0;for(let{key:v,n:k,event:I,paint:T}of i){let j=I&&I.n<=o;if(j&&c++,a>=0&&(!I||j===I.n<=a))continue;let x=v.closest(".ln-hold");x.classList.toggle("lit",!!j),v.className=j?`cell known${Re(T)}`:"cell empty",v.disabled=!j,v.title=j?K("stickers.cell.open",{n:I.id}):K("stickers.cell.empty",{n:k}),v.setAttribute("aria-label",v.title),j&&d&&!At()&&x.animate([{filter:"brightness(2.1)"},{filter:"brightness(1)"}],{duration:600,easing:"ease-out"})}return a=o,c}}}function Ye(e,r,n,p){let f=r.find(l=>l.symbol)||r[0];function u(l){if(e.dataset.card===l.id)return;e.dataset.card=l.id;let h=l.symbol==="."?"•":l.symbol,i=h?Vt(h):t("span",{},"?");i.className="ht-mark "+(Ut[h]||"question"),e.replaceChildren(i),e.setAttribute("aria-label",l.title[p]+" · "+(h||"?"))}u(f);for(let[l,h]of n.entries()){let i=()=>u(r[n.findIndex(s=>s.matches(":focus, :hover"))]||f);h.addEventListener("pointermove",()=>u(r[l])),h.addEventListener("focus",()=>u(r[l])),h.addEventListener("pointerleave",i),h.addEventListener("blur",i)}}function de(e){let r=Math.max(1,...e.map(n=>n.count));return t("ol",{class:"ht-bars"},e.map(({label:n,count:p})=>{let f=t("i",{"aria-hidden":!0});return f.style.setProperty("--share",String(p/r)),t("li",{},t("span",{},n),f,t("b",{},String(p)))}))}function me(e,r,{board:n,grid:p,glass:f,track:u,info:l,eventBox:h,back:i,start:s,controls:a}){let o=c=>c.style.setProperty("--hardware",pe("office-stickers-back-dark"));for(let c of[u,h])o(c);if(r){let c=t("div",{class:"ht-small"},n,t("div",{class:"ht-wall"},p),u,l,t("div",{class:"ht-footer"},i,s,a));return o(c),c.style.setProperty("--red-room",pe("place-stickers-back-dark")),[{on:["hunt"],kind:"screen",window:(v,k)=>[0,0,v,k],node:c}]}let d=nt("lines",p);return e?[nt("sheet",n),d,nt("glass",f),nt("strip",u,[[914,u.classList.contains("ht-chart")?129:186],[1394,u.classList.contains("ht-chart")?129:186],[1394,292],[914,292]]),nt("glass",l,[[291,557],[864,557],[864,779],[291,779]]),nt("plate-1",i),nt("plate-2",s),nt("strip",a)]:[nt("slide",n),d,nt("words",l),nt("words",u,[[1128,768],[1935,725],[1935,801],[1128,852]]),nt("plate-1",i),nt("plate-2",s),nt("plate-3",a)]}var Qe=()=>({en:"Overview",ru:"Обзор",da:"Overblik"})[J()],xt=e=>"#view=stickers&at=hunt&part="+e;function wn({page:e,given:r,data:n,cells:p,gridOf:f},{first:u,events:l},h,i){let{overview:s,sum:a}=n,o=J(),c={photos:new Set(l.map(({number:I})=>I)).size,places:u.size+"/"+a.total,missing:a.total-u.size,lost:h.lost.length,unknown:h.unknown.length,reported:h.reported.length,years:a.years},v={photos:xt("timeline"),places:"#view=stickers",missing:"#view=stickers&at=missing",lost:xt("lost"),unknown:xt("unknown"),reported:xt("reported"),years:xt("timeline")},k=Object.entries(a.numbers_by_year).map(([I,T])=>({label:I,count:T}));return St(e,(I,T)=>{let j=I==="office",x=!Ct(),S=Yt(p,f,T,u,A=>r.sticker(u.get(A).id),x&&j);S.paint(et,!1);let O=t("p",{class:"ht-detail","data-raw":!0},s.intro[o]),G=A=>{let{text:Z}=s.items[A],rt=ie(s,A,A==="places"?a.total:c[A],o),P=t("a",{class:"ht-fact",href:v[A],"data-keep":"hunt-fact-"+A,"aria-description":Z[o]},t("b",{},String(c[A])),t("span",{},rt," ›")),y=()=>{O.textContent=Z[o]},q=()=>{O.textContent=s.intro[o]};return P.addEventListener("pointerenter",y),P.addEventListener("pointerleave",q),P.addEventListener("focus",y),P.addEventListener("blur",q),P},w=t("section",{class:"ht-board ht-overview"},t("div",{class:"ht-text"},t("h2",{id:"page-title",tabIndex:-1},kt()),t("nav",{class:"ht-facts","aria-label":Qe()},["photos","lost","places","unknown","missing","reported"].map(G)),$e(n))),H=t("div",{class:"ht-metal ht-intro"},O),N=t("div",{class:"ht-info ht-since"},t("div",{class:"ht-date"},G("years"),Gt(),Et(n)),H),B=t("div",{class:"ht-track ht-chart ht-metal"},t("strong",{},a.numbers_label[o]),de(k)),D=yt(()=>r.sticker(""),K("stickers.all")),z=bt("hunt-search",xt("search"),i.search),U=bt("hunt-timeline",xt("timeline"),"▶ ",i.timeline," ›");U.classList.add("ht-timeline");let g=l.at(-1),M=t("div",{class:"rs-glass ht-glass"},ft("sp-hero","hunt-big",()=>r.sticker(g.id),t("span",{class:"sp-flat",innerHTML:pt(g.id,g.symbol)})));return M.firstChild.setAttribute("aria-label",K("sticker.one",{n:g.id})),me(j,x,{board:w,grid:S.grid,glass:M,track:B,info:N,eventBox:H,back:D,start:z,controls:U})})}function vn({given:e,page:r,data:n,cells:p,gridOf:f},{first:u,events:l}){let h=J(),i=n.people_title[h],s=n.people,{hunt:a,sticker:o}=e,d=a.mark()||un[a.page()-1],c=s.find(k=>k.id===d)||s[Math.min(s.length,a.page())-1],v=["search","solve","document","attention"].filter(k=>n.roles?.[k]&&s.some(I=>I.role===k));return St(r,(k,I)=>{let T=k==="office",j=!Ct(),x=new Map,S=Yt(p,f,I,u,at,j&&T);S.paint(et,!1);let O=t("div",{class:"ht-person","aria-live":"polite"}),G=t("div",{class:"ht-roles",role:"group","aria-label":i},v.map(_=>ft("ht-tab","hunt-role-"+_,()=>U(_),n.roles[_][h]))),w=t("div",{class:"ht-text"},v.length?G:t("h2",{id:"page-title",tabIndex:-1},i),O),H=t("section",{class:"ht-board ht-people"},w),N=t("select",{"aria-label":i,"data-keep":"hunt-person",onchange:()=>b(N.selectedIndex),onkeydown:_=>_.stopPropagation()}),B="",D=s,z=0;function U(_){B=B===_?"":_,D=B?s.filter(E=>E.role===B):s,N.replaceChildren(...D.map(({name:E,id:$})=>t("option",{value:$},E))),G.querySelectorAll("button").forEach((E,$)=>E.setAttribute("aria-pressed",String(v[$]===B))),b(Math.max(0,D.indexOf(c)))}let g=t("div",{class:"ht-track ht-metal ht-choose"},N),M=yt(()=>o("hunt"),n.overview.title[h]),A=bt("hunt-all",xt("all"),n.full_title[h]),Z=Wt("hunt-step-1",he[h][13],()=>b(z-1),"prev"),rt=Wt("hunt-step1",he[h][14],()=>b(z+1),"next"),P=t("b"),y=t("div",{class:"ht-controls"},Z,P,rt),q=t("div",{class:"ht-numbers"}),V=t("div",{class:"ht-metal ht-intro"}),dt=t("div",{class:"ht-info ht-since ht-proof"},q,V),C=t("div",{class:"rs-glass ht-glass"}),W=t("p",{class:"ht-detail","data-raw":!0},n.people_note[h]);function at(_){let E=x.get(_);if(!E||E.length===1)return o((E?.[0]||u.get(_)).id);let $=ft("ht-open","hunt-pile-close",()=>{V.replaceChildren(W),S.grid.querySelector('[data-cell="'+_+'"]').focus()},"×");$.setAttribute("aria-label",K("card.close"));let ot=E.map(({id:lt})=>t("a",{class:"ht-open",href:"#view=stickers&at="+lt,"aria-label":K("sticker.one",{n:lt})},t("span",{innerHTML:pt(lt)}),lt," ›"));V.replaceChildren(t("div",{class:"ht-stack"},ot,$)),ot[0].focus({preventScroll:!0})}function b(_){z=Math.max(0,Math.min(D.length-1,_));let E=D[z];c=E,G.querySelectorAll("button").forEach((R,Q)=>R.classList.toggle("ht-current",v[Q]===E.role));let $=se(E).map(R=>l.find(Q=>Q.number===R)).filter(Boolean),ot=new Set((E.updated||[]).filter(R=>!E.stickers.includes(R)));x.clear();for(let R of $)x.has(R.place)||x.set(R.place,[]),x.get(R.place).push(R);S.highlight(new Map([...x].map(([R,Q])=>[R,Q[0]])),x,ot),Z.disabled=z===0,rt.disabled=z+1===D.length,P.textContent=z+1+" / "+D.length,N.selectedIndex=z;let lt=E.text[h].split(/\n\s*\n/).map(R=>t("p",{"data-raw":!0},R)),gt=lt.length>1,Xt=Kt(E);if(H.classList.toggle("ht-long",gt),O.replaceChildren(t("h3",v.length?{id:"page-title",tabIndex:-1}:{},E.name),...lt),gt||O.append(Xt),V.replaceChildren(gt?Xt:W),$.length>3?q.replaceChildren(oe($.length,h)):q.replaceChildren(...$.map(({id:R})=>t("a",{class:"ht-open",href:"#view=stickers&at="+R,"data-keep":"hunt-show-"+R,"aria-label":K("sticker.one",{n:R})},R," ›"))),E.role==="attention"?q.append(Gt()):$.length||q.append(kt()),T&&!j){let R=$[0];if(C.classList.toggle("none",!R),C.replaceChildren(),R){let Q=ft("sp-hero","hunt-big",()=>o(R.id),t("span",{class:"sp-flat",innerHTML:pt(R.id)}));Q.setAttribute("aria-label",K("sticker.one",{n:R.id})),C.append(Q)}}Y(),a.set("","people",s.indexOf(E)+1,E.id)}function Y(){if(!H.clientWidth)return;let _=Math.min(22,Math.floor(H.clientWidth/18));do if(w.style.fontSize=_+"px",w.scrollHeight<=H.clientHeight-(j?8:20)&&w.scrollWidth<=H.clientWidth)break;while(--_>=14)}return new ResizeObserver(Y).observe(H),document.fonts.ready.then(Y),U(""),me(T,j,{board:H,grid:S.grid,glass:C,track:g,info:dt,eventBox:V,back:M,start:A,controls:y})})}function lr({given:e,page:r,data:n,cells:p,gridOf:f}){let{story:u,events:l,first:h,timeAt:i,dayAt:s}=We(n),a=J(),o=he[a],d=new Intl.DateTimeFormat(a==="en"?"en-GB":a,{timeZone:"UTC",day:"numeric",month:"short",year:"numeric"}),c=b=>b?d.format(new Date(b)):o[15],v=b=>b.id==="print"&&b.to?d.formatRange(new Date(b.from),new Date(b.to)):c(b.from),k=b=>b.includes("discord.com/")?o[17]:b.includes("github.com/")?{en:"Open in the team’s list",ru:"Открыть в списке команды",da:"Åbn i gruppens liste"}[a]:o[6],I=({link:b})=>b&&vt(b,k(b)+" ›"),T=b=>{let Y=b.link?vt(b.link,""):t("article");return Y.className="ht-entry",Y.dataset.card=b.id,Y.append(t("h3",{},b.day&&[t("time",{dateTime:b.day},Xe(c(b.day)))," · "],b.title[a]),t("p",{"data-raw":!0},b.text[a],n.status_labels?.[b.status]&&[" ",t("strong",{class:"ht-status"},n.status_labels[b.status][a])," ·"],b.link&&[" ",t("span",{class:"ht-card-link"},k(b.link)," ›")])),Y},{sticker:j,hunt:x}=e,S={timeline:o[0]};n.search?.length&&(S.search=n.search_title[a]),S.lost=o[1],S.unknown=o[2];let O={lost:ce(n,"lost"),unknown:ce(n,"unknown"),search:bn(n.search),reported:n.reported||[]};if(x.part()==="people"&&n.people?.length)return vn({given:e,page:r,data:n,cells:p,gridOf:f},{first:h,events:l});if(x.part()==="all"&&n.full?.length||x.part()==="credits"&&n.credits?.items?.length)return Ue({given:e,page:r,data:n,cells:p,gridOf:f,first:h,wall:Yt,platformBars:de,graphic:pe,modes:S,stamp:c,chapterDate:v});if(!x.part()&&!x.day()&&n.overview)return wn({given:e,page:r,data:n,cells:p,gridOf:f},{first:h,events:l},O,S);let w=x.part()==="reported"&&O.reported.length?"reported":Object.hasOwn(S,x.part())?x.part():"timeline",H=()=>w==="search"?1:Zt,N=Math.ceil((O[w]?.length||1)/H()),B=w==="search"?O.search.findIndex(b=>b.id===x.mark()):-1,D=B>=0?B:(Math.min(x.page(),N)-1)*H(),z=Pt(Ve(x.day())?x.day():u[0].from),U=-1,g=!1,M=0;function A(){w==="timeline"?x.set(Tt(z),"timeline"):w==="search"?x.set("",w,D+1,O.search[D].id):x.set("",w,D/H()+1)}(w==="search"||w!=="timeline"&&x.page()>N)&&A();let Z=()=>l.findLastIndex(b=>b.n<=z),rt=()=>u.findLastIndex(b=>b.n<=z),P,y;function q(b=!0){cancelAnimationFrame(M),g=!1,b&&A()}function V(b,Y=-1,_=!0){q(!1),z=Math.max(0,Math.min(b,et)),U=Y,_&&x.set(Tt(z),"timeline"),P()}function dt(){if(g){q(),P();return}z===et&&V(0);let b=performance.now()-i(z);g=!0,U=-1,P();let Y=0,_=E=>{if(!y.isConnected||r.hidden||r.dataset.spot!=="stickers/hunt")return q(!1);if(document.hidden||At()){q(),P();return}let $=s(Math.max(0,E-b));$!==z&&(z=$,z>=et?q():E-Y>=420&&(x.set(Tt(z),"timeline"),Y=E),P()),g&&(M=requestAnimationFrame(_))};M=requestAnimationFrame(_)}function C(b){q(),j(b)}function W(b,Y=0){q(!1),w=b,D=Y,A(),P()}function at(b,Y){let _=b==="office",E=!Ct(),$=null,ot=t("nav",{class:"ht-years","aria-label":o[0],hidden:!0}),lt="",gt=()=>U>=0?U:Z(),R=Yt(p,f,Y,h,m=>{if(w!=="timeline")return C(($?.get(m)||h.get(m)).id);let F=gt(),mt=l[F]?.place===m?l[F]:l.findLast(st=>st.place===m&&st.n<=z);mt&&C(mt.id)},E&&_),{input:Q,track:qt,paint:tn}=xn(h,o[0]);qt.append(ot);let fe=m=>V(+Q.value,-1,m);Q.addEventListener("pointerdown",()=>{q(),P()}),Q.addEventListener("input",()=>fe(!1)),Q.addEventListener("change",()=>fe(!0)),Q.addEventListener("keydown",m=>{(m.key.startsWith("Arrow")||["Home","End"].includes(m.key))&&m.stopPropagation()});let ge=Object.entries(S).map(([m,F])=>ft("ht-tab","hunt-"+m,()=>W(m),F)),zt=t("div",{class:"ht-body"}),jt=t("div",{class:"ht-text"},t("h2",{id:"page-title",tabIndex:-1},kt()),t("nav",{class:"ht-tabs","aria-label":kt()},ge),zt);y=t("section",{class:"ht-board"},jt);let ue=t("strong",{class:"ht-count"}),Mt=t("div",{class:"ht-event ht-metal"}),Jt=t("div",{class:"ht-info"},ue,Mt),en=n.overview?yt(()=>C("hunt"),Qe()):yt(()=>C(""),K("stickers.all")),Ot=bt("hunt-play",()=>w==="timeline"?dt():W("timeline"),o[3]),be=t("div",{class:"ht-controls"}),nn=m=>{w==="timeline"?V(u[rt()+m].n):W(w,D+m*H())},xe=m=>{let F=gt()+m;l[F]&&V(l[F].n,F)},we=(m,F)=>[-1,1].map((mt,st)=>Wt("hunt-"+m+mt,"",()=>F(mt),st?"next":"prev")),[Qt,te]=we("step",nn),ve=t("b");be.append(Qt,ve,te);let[Rt,_t]=we("event",xe),Dt=ft("ht-pick","hunt-number",()=>gt()<0?xe(1):C(l[gt()].id));Mt.append(Rt,Dt,_t);let ee=t("div",{class:"rs-glass ht-glass"}),Ft=ft("sp-hero","hunt-big",()=>w==="search"?C($.values().next().value.id):Dt.click()),ke=t("span",{class:"sp-flat"});Ft.append(ke);let Nt=t("div",{class:"ht-paper",role:"img",hidden:!0});ee.append(Ft,Nt);let ne=()=>{if(!y.clientHeight)return;let m=Math.min(22,Math.max(14,Math.floor(y.clientWidth/24)));do if(jt.style.fontSize=m+"px",jt.scrollHeight<=y.clientHeight&&jt.scrollWidth<=y.clientWidth)break;while(--m>=14)};new ResizeObserver(ne).observe(y),document.fonts.ready.then(ne);let ye=matchMedia("(prefers-reduced-motion: reduce)"),re=()=>{At()&&g&&q(),P()},qe=new MutationObserver(re);ye.addEventListener("change",re);let ze=new MutationObserver(()=>{jt.isConnected||(ye.removeEventListener("change",re),qe.disconnect(),ze.disconnect())});qe.observe(document.documentElement,{attributes:!0,attributeFilter:["data-motion"]}),ze.observe(r,{childList:!0,subtree:!0});let rn=m=>t("div",{class:"ht-numbers"},m.map(F=>ft("ht-open","hunt-show-"+F.id,()=>C(F.id),K("sticker.one",{n:F.id})," ›")));function an(m){let F=m.stickers.map(it=>l.find(ht=>ht.number===it)).filter(Boolean);$=new Map(F.map(it=>[it.place,it])),R.highlight($);let mt=T(m);zt.replaceChildren(mt);let st={en:"Numbers with photos",ru:"Номера с фото",da:"Numre med foto"}[a],ut=F.length?rn(F):t("div",{class:"ht-totals"},t("span",{},st," · ",String(n.sum.photos)),t("span",{},n.sum.places+" "+o[7]));if(m.id==="help"&&(ut=ae(e)),m.bars?.length){let it={en:["Platforms","Sticker numbers"],ru:["Площадки","Номера стикеров"],da:["Platforme","Mærkenumre"]}[a];ut=t("div",{class:"ht-totals"},t("span",{},it[0]," · ",String(m.bars.length)),t("span",{},it[1]," · ",String(m.bars.reduce((ht,ct)=>ht+ct.count,0))))}Mt.replaceChildren(ut),qt.querySelector(".ht-bars")?.remove(),ot.hidden=!!m.bars?.length,ot.hidden?qt.append(de(m.bars)):ot.replaceChildren(...O.search.map((it,ht)=>{let ct=ft("ht-tab","hunt-card-"+it.id,()=>W("search",ht),String(ht+1));return ct.setAttribute("aria-label",ct.title=it.title[a]),ct.setAttribute("aria-pressed",String(ht===D)),ct})),_&&!E&&!F.length&&Ye(Nt,[m],[mt],a)}let Me="",Le="",Ce="";return P=()=>{let m=w==="timeline",F=w==="search",mt=R.paint(m?z:et,g),st=O[w],ut=m?rt():D/H(),it=m?u.length:Math.ceil(st.length/H()),ht=w+"/"+ut,ct=m?gt():-1;if(Me!==ht){if(Me=ht,ge.forEach(L=>L.setAttribute("aria-pressed",String(L.dataset.keep==="hunt-"+w))),zt.classList.toggle("ht-cards",!m),zt.classList.toggle("ht-search",F),lt!==w&&(lt==="search"&&($=null,R.highlight(null),qt.querySelector(".ht-bars")?.remove()),lt=w,qt.classList.toggle("by-year",!m),Jt.classList.toggle("by-year",!m),Jt.classList.toggle("ht-searching",F),ot.hidden=m,!m&&!F)){let L=new Map;st.forEach(({day:X},tt)=>{let Lt=X?.slice(0,4)||"?";L.has(Lt)||L.set(Lt,tt-tt%Zt)}),ot.replaceChildren(...Array.from(L,([X,tt])=>ft("ht-tab","hunt-year-"+X,()=>W(w,tt),X)))}if(F)an(st[D]);else if(m){let L=u[ut]||u[0],X=L.who?.filter(tt=>!L.text[a].includes(tt)).join(", ");zt.replaceChildren(t("article",{},t("div",{class:"ht-line"},t("time",{},v(L)),I(L)),t("h3",{},L.title[a]),t("p",{"data-raw":!0},L.text[a]),X&&t("div",{class:"ht-source"},X)))}else{let L=st.slice(D,D+Zt),X=L.map(T);zt.replaceChildren(...X.slice(0,2)),Mt.replaceChildren(X[2]||t("span",{class:"ht-note"},n.sum.text[a])),_&&!E&&X.length&&Ye(Nt,L,X,a);for(let tt of ot.children)tt.setAttribute("aria-pressed",String(L.some(({day:Lt})=>(Lt?.slice(0,4)||"?")===tt.textContent)))}Qt.disabled=ut<1,te.disabled=ut>=it-1;for(let[L,X]of[Qt,te].entries()){let tt=o[(m?11:13)+L];X.title=tt,X.setAttribute("aria-label",tt)}ve.textContent=`${o[m?5:18]} ${Math.max(1,ut+1)} / ${it}`,ne()}Ot.disabled=m&&At();let Se=m?g?"Ⅱ "+o[4]:"▶ "+o[3]:o[0];Ot.textContent!==Se&&(Ot.firstChild.textContent=Se),m&&tn(z,c(Tt(z)));let on=w==="reported"?n.overview.items.reported.label[a]:S[w],He=m?mt+" "+o[7]:on+" · "+st.length;He!==Ce&&(ue.textContent=Ce=He);let Pe=m?w+"/"+ct:ht;if(Pe!==Le){Le=Pe;let L=m?l[ct]:$?.values().next().value;if(m){let X=L?K("sticker.one",{n:L.id}):o[16],tt=L&&[L.by,L.where].filter(Boolean).join(" · ");Rt.disabled=ct<=0,_t.disabled=ct>=l.length-1;for(let[Lt,Te]of[Rt,_t].entries())Te.setAttribute("aria-label",Te.title=o[9+Lt]);Mt.replaceChildren(Rt,Dt,_t),Dt.replaceChildren(...[t("strong",{},X," ›"),L&&t("span",{},c(L.day)),L&&t("span",{class:"ht-by"},tt,!L.dated&&" · "+o[8])].filter(Boolean))}_&&!E&&(ee.classList.toggle("none",m&&!L),Nt.hidden=m||!!L,Ft.hidden=!L,L&&(ke.innerHTML=pt(L.id),Ft.setAttribute("aria-label",K("sticker.one",{n:L.id}))))}},P(),me(_,E,{board:y,grid:R.grid,glass:ee,track:qt,info:Jt,eventBox:Mt,back:en,start:Ot,controls:be})}return St(r,at)}export{sr as a,me as b,lr as c};
