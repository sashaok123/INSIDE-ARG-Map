import{_37_a as Yt}from"./shared-5c1e82b9.js";import{_38_a as Ot,_38_b as Ke}from"./shared-5c1e82b9.js";import{a as jt,c as Pt}from"./chunk-a29941d2.js";import{_39_a as yt,_39_b as $e}from"./shared-5c1e82b9.js";import{_41_a as wt}from"./shared-5c1e82b9.js";import{_44_b as xt,_44_c as Mt,_44_d as Zt}from"./shared-5c1e82b9.js";import{d as We,e as Ve}from"./chunk-522d4c83.js";import{_45_c as Dt}from"./shared-5c1e82b9.js";import{_19_b as ft}from"./app-5c1e82b9.js";import{_22_a as Ue}from"./app-5c1e82b9.js";import{_4_f as Rt,_4_i as Gt}from"./app-5c1e82b9.js";import{_5_a as Kt,_5_d as Ne,_5_f as Be,_5_p as Fe}from"./app-5c1e82b9.js";import{_6_ga as $t,_6_q as he}from"./app-5c1e82b9.js";import{_11_l as It,_11_v as t}from"./app-5c1e82b9.js";import{_8_h as Q,_8_w as J}from"./app-5c1e82b9.js";import{_13_e as Et}from"./app-5c1e82b9.js";function gn(e,{place:n,id:r,exact:p,match:d,highest:c}){return+r>c?{en:"The highest number we have seen is "+c+`.
Check the number in your photo.`,ru:"Самый большой известный номер "+c+`.
Сверьте номер со снимком.`,da:"Det højeste nummer, vi har set, er "+c+`.
Tjek nummeret på dit foto.`}[e]:p?{en:"We have a photo of "+r+" at place "+n+`.
You can send a clearer photo.`,ru:"Фото №"+r+" уже есть на месте "+n+`.
Можно прислать более чёткий снимок.`,da:"Vi har et foto af "+r+" på plads "+n+`.
Du kan sende et tydeligere foto.`}[e]:d?{en:"Sticker "+d.id+" shows the sign at place "+n+`.
Your photo can confirm it.`,ru:"На месте "+n+" уже есть знак со стикера "+d.id+`.
Ваше фото поможет его подтвердить.`,da:"Klistermærke "+d.id+" viser tegnet på plads "+n+`.
Dit foto kan bekræfte det.`}[e]:{en:"Place "+n+` is empty.
Your photo will fill it.`,ru:"Место "+n+` пустует.
Ваше фото его заполнит.`,da:"Plads "+n+` er tom.
Dit foto vil udfylde den.`}[e]}function Ge({given:e,first:n,events:r,light:p}){let d=Q(),c=Ke(d),m=Math.max(...r.map(l=>l.number)),s=e.hunt.mark(),a=t("input",{id:"hunt-number","data-keep":"hunt-check",type:"text",inputMode:"numeric",maxLength:4,autocomplete:"off",value:Ot(s)?Rt(+s):s.slice(0,12),placeholder:"001","aria-describedby":"hunt-result"}),o=t("div",{id:"hunt-result",role:"status","aria-live":"polite",hidden:!0}),i=t("button",{type:"button",class:"hn-reset",hidden:!0,onclick:()=>{a.value="",u(),a.focus()}},c[5]),h=()=>{let l=Ot(a.value);if(!l&&a.value.trim()){u(),a.focus();return}e.add("","",{kind:"sticker",number:l?Rt(l):""})},f=t("form",{class:"hn-check",onsubmit:l=>{l.preventDefault(),h()}},t("div",{class:"hn-row"},t("label",{htmlFor:a.id},c[0]),a,i),o,Yt(c[2],{type:"submit","data-keep":"hunt-photo"}),t("div",{class:"hn-links"},t("button",{type:"button",class:"hn-link","data-keep":"hunt-sighting",onclick:()=>e.add("","",{kind:"sighting"})},c[3]," ›")));function u(){let l=a.value.trim(),y=Ot(l),L=y?{id:Rt(y),place:he(y),exact:r.find(A=>A.number===y),match:n.get(he(y)),highest:m}:null;a.setAttribute("aria-invalid",String(!!(l&&!y))),i.hidden=o.hidden=!l,o.textContent=L?gn(d,L):l?c[4]:"",f.classList.toggle("hn-active",!!l),p(L),e.hunt.set("","",1,L?.id||"")}return a.addEventListener("input",u),a.addEventListener("keydown",l=>{l.key==="Escape"&&a.value&&(l.stopPropagation(),l.preventDefault(),i.click())}),a.addEventListener("focus",()=>a.select()),a.addEventListener("blur",()=>{let l=Ot(a.value);l&&(a.value=Rt(l))}),s&&u(),f}var Ze=`@layer parts{/* The extra routes share the board. The date and the document share the shelf. */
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
.ht-more a:not(.hr-document), .hr-guide a:not(.hr-document), .hr-links > a { color: inherit; text-decoration: underline; text-underline-offset: 0.13em; }
.ht-more a:not(.hr-document):hover, .hr-guide a:not(.hr-document):hover, .hr-links > a:hover { color: inherit; text-decoration-thickness: 0.115em; }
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
#page .rm a.hr-document, #page .rm .hr-links .source-labels a { text-decoration: none; }
.hr-links:empty { display: none; }
.hr-links .source-labels { max-width: 100%; }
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
.hr-stamps .hr-sticker[data-number] { height: auto; aspect-ratio: auto; font: inherit; }
.hr-stamps .hr-sticker[data-number] svg { height: auto; aspect-ratio: 1; }
.hr-stamps .hr-sticker[data-number]::after { content: attr(data-number); display: block; margin-top: .15em; text-align: center; font-variant-numeric: tabular-nums; }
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
.rm-page[data-on=slide] .ht-people .ht-text { padding: 0.32em 4%; }
.rm-page[data-on=slide] .ht-people:not(.ht-long) .ht-person p { line-height: 1.18; }
.rm-page[data-on=slide] .ht-text:has(.ht-body:not(.ht-cards)) { gap: 0.17em; }
.rm-page[data-on=slide] .ht-body:not(.ht-cards) article { gap: 0.14em; }
.rm-page[data-on=slide] .ht-body.ht-cards:not(.ht-search) { gap: 0.24em; }
.rm-page[data-on=slide] .ht-text:has(.ht-body:not(.ht-search)) .ht-tabs .ht-tab[aria-pressed] {
  line-height: 1.2; min-height: 24px; text-underline-offset: 0.13em;
}
@container (height < 285px) {
  .ht-board .ht-cards .ht-entry p { line-height: 1.12; }
  .ht-board .ht-text:has(.ht-cards) h2 { font-size: 1.55em; }
  .ht-board .ht-cards .ht-entry h3 { line-height: 1; }
}

.rm-page:is([data-on=glass],[data-on=words]) .ht-info.ht-since { padding-bottom: 9px; }
.rm-page:is([data-on=glass],[data-on=words]) .ht-info.by-year { padding-bottom: 9px; }
.rm-page:is([data-on=glass],[data-on=words]) .hr-legend { gap: .32em; line-height: 1.16; }
.rm-page:is([data-on=glass],[data-on=words]) .ht-info.by-year .ht-entry { line-height: 1.1; }

#page :is(.ht-more,.hr-guide,.hr-left,.hr-actions,.hr-links,.ht-numbers,.ht-info) a:has(>.source-tag) { text-decoration:none; display:inline-flex; align-items:center; min-width:0; max-width:100% }
#page :is(.ht-more,.hr-guide,.hr-left,.hr-actions,.hr-links,.ht-numbers,.ht-info) > a > .source-tag { white-space:normal; line-height:1.03; text-wrap:balance }
#page .ht-more .source-tag {font:inherit; padding-inline:4px; gap:3px}
#page .ht-more .source-tag > i {width:14px;height:14px}
#page .hr-links .source-tag {white-space:normal;line-height:1.05}
#page .hr-links .source-tag > span {min-width:0;overflow-wrap:break-word}
#page .ht-info.by-year:has(.ht-card-link) .ht-event {padding-inline:2%}
#page .ht-info.by-year:has(.ht-card-link) .ht-entry p {line-height:1.08}
#page .ht-text:has(.ht-cards:not(.ht-search)) .ht-entry p {line-height:1.12}
#page .ht-text:has(.ht-cards:not(.ht-search)) .ht-card-link .source-tag,
#page .ht-info.by-year .ht-card-link .source-tag {font-size:18px;gap:3px;padding-inline:5px}
#page .hr-guide .ht-open,#page .hr-actions .ht-open,#page .ht-event .ht-open,#page .ht-numbers .ht-open {
  display:inline-flex;justify-content:center;align-items:center;min-height:31px;padding:3px 7px;border:1px solid #7e694f;
  color:#291f15;background:linear-gradient(95deg,#e9d4a8,#f5e7c9);text-decoration:none;box-shadow:0 1px 2px #20140555
}
#page .hr-guide .ht-open {min-height:0;line-height:1.08}
#page .ht-small .ht-open, #page .hr-phone .ht-open {min-height:44px}
#page .ht-info .source-labels {margin-block:1px}
#page .hr-links .source-labels .source-group > .source-link {flex:1;min-width:0;text-decoration:none}
#page .hr-links .source-labels .source-group > .source-turn {flex:none}

#page .hn-board:has(.hn-notes:not([hidden])) .ht-text {padding:8px 3.6%;justify-content:center}
#page .hn-board:has(.hn-notes:not([hidden])) h2,
#page .ht-board .ht-text:has(.ht-cards:not(.ht-search)) > h2,
#page .hc-board .ht-text > h2 {position:absolute;clip-path:inset(50%);overflow:hidden;white-space:nowrap;inline-size:1px;block-size:1px;margin:0;padding:0}
#page .hn-notes .ht-more > a .source-tag {width:100%;padding-inline:3px;line-height:1.03}
#page .hn-notes {gap:2cqh}
#page .hn-notes .ht-facts .ht-fact {text-decoration:none}
#page .ht-small:has(.hn-notes:not([hidden])) {grid-template-rows:minmax(0,1fr) min(24vw,15%) 69px 117px 44px}
#page .ht-small:has(.ht-people) {grid-template-rows:minmax(0,1fr) min(29vw,18%) 44px 125px 44px}
#page .ht-small .ht-info.ht-proof {grid-template-rows:45px minmax(0,1fr)}
#page .ht-people .hr-links .source-labels {margin:2px 0}
#page .ht-people .hr-links .source-tag {white-space:normal}
#page .ht-info.by-year .ht-card-link {margin-bottom:0}
#page .ht-info.by-year:has(.ht-card-link) .ht-event {padding-inline:1%}
#page .ht-info.by-year .ht-entry .ht-card-link .source-tag {padding-inline:3px}
#page .hr-phone .source-tag {box-sizing:border-box}
#page .ht-small :is(.hr-links,.ht-numbers,.ht-event,.ht-more) .source-tag {min-height:44px}
#page .rm-page[data-on=slide] .ht-text:has(.ht-body.ht-cards:not(.ht-search)) {height:100%;padding-inline:3%;justify-content:center}

#page .ht-entry .ht-origin {display:block;line-height:1.12}
#page .ht-entry .ht-origin .ht-status {font:inherit;color:inherit;white-space:normal}
#page .ht-text:has(.ht-cards:not(.ht-search)) .ht-body {row-gap:.3em}
#page .ht-event:has(.ht-entry) .ht-entry {min-width:0}
#page .ht-info.by-year .ht-event:has(.ht-entry) {align-items:safe center}

#page .ht-info.by-year .ht-entry .ht-origin {display:inline}
#page .ht-info.by-year .ht-entry .ht-origin::after {content:' · '}
#page .ht-info.by-year:has(.ht-origin) .ht-entry h3 {line-height:1.04}
#page .ht-text:has(.ht-origin) .ht-tabs .ht-tab[aria-pressed] {line-height:1.17;min-height:28px}
#page .ht-text:has(.ht-origin) .ht-entry p br.thought,#page .ht-info .ht-entry:has(.ht-origin) p br.thought {margin-top:.12em}
#page .hc-board .hc-card p {white-space:normal}
}`;$t("hunt-read",Ze);var qt=e=>"#view=stickers&at=hunt&part="+e,Ye="#view=people&list=stickers",me=()=>({en:["People","Raezores’s notes","Source","Sticker numbers","Scroll through the hunt","Year","Top"],ru:["Люди","Записки Raezores","Источник","Номера стикеров","Прокрутить ленту","Год","Начало"],da:["Personer","Raezores’ noter","Kilde","Mærkenumre","Rul gennem jagten","Årstal","Start"]})[Q()],vt=(e,n)=>t("a",{href:e==="people"?Ye:qt(e),"data-keep":"hunt-"+e},yt(qt(e),n)),Xt=()=>vt("channels",{en:"Channels",ru:"Каналы",da:"Kanaler"}[Q()]);function Xe(e){if(!e.full?.length)return null;let n=e.search.find(r=>r.id==="help");return t("nav",{class:"ht-more"},vt("all",e.full_title[Q()]),e.people?.length&&vt("people",{en:"Who helped with the sticker hunt",ru:"Кто помог в охоте на стикеры",da:"Hvem hjalp med jagten på klistermærkerne"}[Q()]),n&&t("a",{href:qt("search")+"&card=help","data-keep":"hunt-help"},yt(qt("search"),n.title[Q()])),e.credits?.items?.length?vt("credits",e.credits.short[Q()]):null)}var fe=e=>Yt(J("stickers.panel.have"),{"data-keep":"hunt-send",onclick:()=>e.add("","",{kind:"sticker"})});function _t(e){if(!e.research?.link)return null;let n=Dt(e.research.link,yt(e.research.link,me()[1]));return n.className="hr-document",n}var bn={photos:["Sticker in a photo","Mærke med foto","стикер с фото","стикера с фото","стикеров с фото"],places:["Place with a sign","Plads med tegn","место со знаком","места со знаком","мест со знаком"],missing:["Place still empty","Tom plads","пустое место","пустых места","пустых мест"],lost:["Lost sticker","Mistet mærke","потерянный стикер","потерянных стикера","потерянных стикеров"],unknown:["Unknown sticker","Ukendt mærke","неизвестный стикер","неизвестных стикера","неизвестных стикеров"],reported:["Report without a photo","Melding uden foto","сообщение без фото","сообщения без фото","сообщений без фото"],years:["Year of searching","År med søgning","год поисков","года поисков","лет поисков"]};function ge(e,n,r,p){let d=new Intl.PluralRules(p).select(r),[c,m,s,a,o]=bn[n];return p==="ru"?d==="one"?s:d==="few"?a:o:d==="one"?p==="da"?m:c:e.items[n].label[p]}function xn(e,n){if(n==="da")return e+" "+(e===1?"klistermærke":"klistermærker")+" på væggen";if(n==="en")return e+(e===1?" sticker":" stickers")+" on the wall";let r=new Intl.PluralRules("ru").select(e);return e+" "+(r==="one"?"стикер":r==="few"?"стикера":"стикеров")+" на стене"}var ue=e=>[...new Set([...e.stickers,...e.updated||[]])];function Jt(e,n=!1){let r=[e.link,...e.links||[]].filter(Boolean);return t("div",{class:"hr-links"},r.length?$e(r,n):null)}function kn(e){let n=new Map;for(let[m,s]of Object.entries({chapter:e.chapters,search:e.search,record:e.records||[],person:e.people,research:e.research.cards,reported:e.reported,card:e.cards}))for(let a of s)n.set((a.kind||m)+"/"+a.id,a);let r=[{kind:"intro",mark:""}],p=new Set,d="";for(let{kind:m,year:s,id:a}of e.full){let o=n.get(m+"/"+a);if(!o)continue;let i=s?String(s):m==="person"?"people":m==="record"?"records":m,h=!p.has(i);h&&(d=i),p.add(i),(m!=="search"||a!=="help")&&r.push({kind:m,item:o,mark:d,first:h})}let c=n.get("search/help");return c&&r.push({kind:"search",item:c,mark:"help",first:!0}),r}function wn({data:e,platformBars:n,stamp:r,chapterDate:p,given:d},c){let{kind:m,mark:s,first:a,item:o}=c,i=Q(),h=me(),f=e.sum,u=S=>t("h3",{class:"hr-section"},S),l=t("article",{class:"hr-piece","data-kind":m});if(m==="intro"){let S=Object.entries(f.numbers_by_year).map(([B,$])=>({label:B,count:$}));return l.append(t("h2",{id:"hr-start"},wt()),t("p",{},e.overview.intro[i]),t("figure",{},t("figcaption",{},f.numbers_label[i]),n(S))),l}l.dataset.record=o.id,a&&s!=="help"&&(s==="research"?l.append(u(e.research.title[i]),_t(e),t("p",{},e.research.text[i])):s==="people"?l.append(u(e.people_title[i]),t("p",{},e.people_note[i])):s==="records"?l.append(u(e.records_title[i])):s==="search"?l.append(u(e.search_title[i])):l.append(u(s)));let y=o.from||o.day,L={lost:e.overview.items.lost,unknown:e.overview.items.unknown,reported:e.overview.items.reported}[m],N=[(o.from?p(o):y&&r(y))?.replace(/\sг\.$/,""),L?.label[i],o.status&&e.status_labels[o.status][i]].filter(Boolean),x=[],q=m==="person"?ue(o):o.stickers||[],O=m==="person"&&q.length>3;for(let S of O?[]:q){let B=String(S).padStart(3,"0"),$=ft(B);$&&x.push(t("button",{class:"hr-sticker",type:"button","aria-label":J("sticker.one",{n:B}),"data-number":B,innerHTML:$,onclick:()=>d.sticker(B)}))}if(!x.length&&(m==="lost"||m==="unknown")){let S=o.symbol==="."?"•":o.symbol;x.push(t("span",{class:"hr-sticker hr-blank","aria-hidden":!0},S&&Gt(S)))}let D=/^\d{4}$/.test(s)?s:y?.slice(0,4);D&&!x.length&&(!a||s!==D)&&l.append(u(D));let v=t("div",{class:"hr-copy"},N.length>0&&t("div",{class:"hr-when"},N.join(" · ")),t("h4",{},o.name||o.title[i]),o.text[i].split(/\n\s*\n/).map(S=>t("p",{},S)),Jt(o));return x.length&&v.append(t("div",{class:"hr-stamps"},x)),O&&v.append(t("div",{class:"hr-links"},t("a",{href:qt("people")+"&person="+encodeURIComponent(o.id)},yt(qt("people"),xn(q.length,i))))),o.bars?.length&&v.append(t("figure",{},t("figcaption",{},h[3]),n(o.bars))),s==="help"&&(v.append(fe(d)),e.credits?.items?.length&&v.append(vt("credits",e.credits.title[i]))),l.append(v),l}function yn(e){return[{mark:""},...e.items.map((n,r)=>({item:n,first:!0,mark:String(r+1).padStart(2,"0")}))]}function vn({credits:e},{item:n,mark:r}){let p=Q();if(n)return t("article",{class:"hr-piece","data-record":n.id},t("h4",{},r,"  ",n.title[p]),t("p",{},n.text[p]),Jt(n));let d=t("button",{class:"ht-open",type:"button","aria-live":"polite","data-keep":"hunt-copy",onclick:()=>Ue(e.line,d)},J("card.copy")),c=t("p",{class:"hr-line",lang:"en"});for(let m of e.line.split(/(?<=[^:/]\/)/))c.append(m,t("wbr"));return t("article",{class:"hr-piece","data-kind":"intro"},t("h2",{},e.title[p]),t("p",{},e.intro[p]),c,t("div",{class:"hr-actions"},d,Xt()))}function qn({paper:e,run:n,slider:r,tabs:p,rows:d,given:c,make:m,page:s,head:a}){let o=c.hunt.part()==="credits",i=new Map([["",0]]);d.forEach((w,H)=>{w.first&&i.set(w.mark,H)});let h=new Map,f=[0],u=[],l=0,y=-1,L=0,A=0,N=c.hunt.mark(),x=0,q=null,O=()=>{for(let w=0;w<d.length;w++)f[w+1]=f[w]+u[w];n.style.height=f.at(-1)+"px"},D=w=>{let H=0,_=d.length;for(;H+1<_;){let tt=H+_>>1;f[tt]<=w?H=tt:_=tt}return H},v=w=>{let H=m(d[w]);return h.set(w,H),n.insertBefore(H,h.get(w+1)||null),H},S=w=>{for(let H of p.children)H.setAttribute("aria-pressed",String(w===H.value));if(o)for(let[H,_]of h)_.setAttribute("aria-current",String(d[H].mark===w));else w!==N&&c.hunt.part()==="all"&&c.hunt.set("","all",1,w);N=w};function B(){if(l=0,!e.clientHeight||!e.clientWidth)return;let w=y<0?N==="help":e.scrollTop+e.clientHeight>=n.clientHeight-1,H=e.clientWidth!==L||e.clientHeight!==A,_=y<0?i.get(N)||0:D(e.scrollTop+.5),tt=y<0?0:e.scrollTop-f[_];if(H){L=e.clientWidth,A=e.clientHeight;let j=parseFloat(getComputedStyle(n).lineHeight);for(let W=0;W<d.length;W++){let nt=d[W],b=nt.item?.text[Q()].length||200;u[W]=Math.ceil(j*(5+Math.ceil(b/(L/(j*.47))))+(nt.first?66:0)+(nt.item?.stickers?.length?95:0))}O()}y=o?0:Math.max(0,_-1);let rt=f[_]+tt,E=_;for(;E<d.length&&f[E]<rt+A;)E++;E=o?d.length:Math.min(d.length,E+1);for(let[j,W]of h)(j<y||j>=E)&&(W.remove(),h.delete(j));for(let j=E-1;j>=y;j--)h.has(j)||v(j);if(H){let j=a.querySelector(".hr-roller").getBoundingClientRect().bottom,W=Math.max(0,j-e.getBoundingClientRect().top),nt=getComputedStyle(h.get(_));x=W+parseFloat(nt.paddingBottom)+parseFloat(nt.lineHeight)}let M=!1;for(let[j,W]of h){let nt=W.offsetHeight;nt!==u[j]&&(u[j]=nt,M=!0)}M&&O();for(let[j,W]of h)W.style.top=f[j]+"px";let z=Math.max(0,n.clientHeight-A);if(M||H){let j=w?z:f[_]+tt;Math.abs(e.scrollTop-j)>.5&&(e.scrollTop=j)}let U=e.scrollTop;r.max=Math.max(1,z),r.value=U,q&&Math.abs(U-q.top)>1&&(q=null);let ht=z-U<=1&&i.has("help")?"help":d[D(U+x)].mark;S(q?.key??ht),(f[E]<U+A-1||f[y]>U+1)&&$()}function $(){l||(l=requestAnimationFrame(B))}function F(w){e.scrollTop=f[i.get(w)]||0,o&&(q={key:w,top:e.scrollTop}),B()}p.addEventListener("click",({target:w})=>{let H=w.closest("button");H&&F(H.value)}),r.addEventListener("input",()=>{e.scrollTop=Number(r.value)}),e.addEventListener("scroll",$,{passive:!0}),e.addEventListener("keydown",w=>{let H={ArrowDown:55,ArrowUp:-55,PageDown:A*.86,PageUp:-A*.86,Home:-1/0,End:1/0}[w.key];H!=null&&(w.stopPropagation(),w.preventDefault(),e.scrollTop=Math.min(n.clientHeight,Math.max(0,e.scrollTop+H)))}),r.addEventListener("keydown",w=>{["PageDown","PageUp"].includes(w.key)&&(w.preventDefault(),e.scrollTop+=w.key==="PageDown"?A*.86:-A*.86),w.stopPropagation()});let C=new ResizeObserver($);C.observe(e);let G=new MutationObserver(()=>{e.isConnected||(C.disconnect(),G.disconnect(),cancelAnimationFrame(l))});G.observe(s,{childList:!0,subtree:!0}),document.fonts.ready.then($)}function zn(){let e=Array.from({length:31},(r,p)=>'<path d="M'+(181+p*11)+' 18v17" stroke="#141212" stroke-width="5"/>').join(""),n=[32,115,891,968].map(r=>'<g transform="translate('+r+' 27)"><circle r="7" fill="#131011"/><circle r="5" fill="#544742"/><path d="M-3 3L3 -3" stroke="#141213" stroke-width="2"/></g>').join("");return t("div",{class:"hr-head","aria-hidden":!0,innerHTML:`<svg viewBox="0 0 1000 100" preserveAspectRatio="none" width="100%" height="100%">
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
    ${e}${n}
  </svg>`})}function Je(e){let{data:n,page:r,cells:p,gridOf:d,first:c,wall:m,given:s,graphic:a,modes:o}=e,i=Q(),h=me(),f=s.hunt.part()==="credits"?n.credits:null,u=f?yn(f):kn(n);return Pt(r,(l,y)=>{let L=!jt(),A=l==="office",N=Mt(()=>s.sticker("hunt"),n.overview.title[i]),x=xt("hunt-people",Ye,h[0]),q=f?f.title[i]:n.full_title[i],O=t("div",{class:"hr-run"}),D=t("div",{class:"hr-paper",tabIndex:0,role:"region","aria-label":q},O),v=t("input",{class:"hr-slider",type:"range",min:0,max:1e3,value:0,"aria-label":h[4],"aria-orientation":"vertical"}),S=(M,z)=>t("button",{type:"button",class:"hr-tab",value:M,"data-keep":"hunt-go-"+M},z),B=t("nav",{class:"hr-tabs","aria-label":f?q:h[5]},S("",h[6]));for(let{first:M,mark:z,item:U}of u){if(!M||!f&&!/^\d{4}$/.test(z))continue;let ht=S(z,z);f&&(ht.title=U.title[i],ht.setAttribute("aria-label",z+" "+ht.title)),B.append(ht)}let $=zn(),F=t("div",{class:"hr-case"},$,B,D,t("div",{class:"hr-feed"},v)),C=t("div",{class:f?"hr-machine hr-credits":"hr-machine"},F),G=(M,z,U)=>({on:[M],node:z,quad:U}),w={on:["printer"],kind:"screen",window:(M,z)=>[0,0,M,z],node:C};C.style.setProperty("--hardware",a("office-stickers-back-dark")),C.style.setProperty("--paper",a("office-stickers-paper-dark")),qn({paper:D,run:O,slider:v,tabs:B,rows:u,given:s,head:$,make:M=>f?vn(n,M):wn(e,M),page:r});let _=t("h1",{id:"page-title",tabIndex:-1},q);if(L)return C.classList.add("hr-phone"),C.style.setProperty("--room-photo",a(A?"office-stickers-back-dark":"place-stickers-back-dark")),C.append(t("div",{class:"hr-foot"},N,_,x)),[w];let tt=m(p,d,y,c,M=>s.sticker(c.get(M).id),!1);tt.paint(1/0,!1);let rt=t("section",{class:"hr-guide"},_);if(f)for(let{mark:M,item:z}of u.slice(1))rt.append(t("button",{type:"button",class:"ht-open",onclick:()=>B.children[Number(M)].click()},M,"  ",z.title[i]));else rt.append(t("p",{},n.research.text[i]),_t(n),vt("people",n.people_title[i]));let E=[G("lines",tt.grid),G("plate-1",N)];if(A){let M=n.arrivals[0],z=t("div",{class:"rs-glass ht-glass"},t("button",{class:"sp-hero",type:"button","aria-label":J("sticker.one",{n:M.number}),onclick:()=>s.sticker(String(M.number).padStart(3,"0"))},t("span",{class:"sp-flat",innerHTML:ft(M.number)})));E.push(G("glass",z,[[298,155],[669,155],[669,526],[298,526]]),G("glass",t("div",{class:"hr-left"},_,f?vt("all",n.full_title[i]):_t(n)),[[291,557],[680,557],[680,749],[291,749]]))}else{let M=f?xt("hunt-all",qt("all"),n.full_title[i]):xt("hunt-timeline",qt("timeline"),o.timeline);E.push(G("slide",rt),G("plate-2",M,[[653,793],[880,780],[880,827],[653,841]]));let z=f?t("div",{class:"hr-legend"},t("b",{},vt("people",n.people_title[i])),t("span",{},n.people_note[i])):t("div",{class:"hr-legend"},t("b",{},n.sum.photos+" "+ge(n.overview,"photos",n.sum.photos,i).toLowerCase()),t("span",{},n.sum.text[i]));E.push(G("words",z))}return[...E,w]})}var be=Date.UTC(2019,11,1),ot=(Date.UTC(2026,11,31)-be)/864e5,Ht=e=>new Date(be+e*864e5).toISOString().slice(0,10),Tt=e=>Math.round((Date.parse(e)-be)/864e5),Qe=e=>{let n=Tt(e);return n>=0&&n<=ot&&e===Ht(n)};function tn({arrivals:e,chapters:n}){let r=e.map(a=>({...a,n:Tt(a.day),id:String(a.number).padStart(3,"0")})).sort((a,o)=>a.n-o.n),p=new Map;for(let a of r)p.has(a.place)||p.set(a.place,a);let d=n.map(a=>({...a,n:Tt(a.from)})).sort((a,o)=>a.n-o.n),c=[...new Set([0,...r.map(({n:a})=>a),...d.map(({n:a})=>a),ot])].sort((a,o)=>a-o),m=c.map((a,o)=>3e4*(.3*a/ot+.7*o/(c.length-1)));function s(a,o,i){let h=o.findIndex(f=>f>a);return h<0?i.at(-1):i[h-1]+(i[h]-i[h-1])*(a-o[h-1])/(o[h]-o[h-1])}return{first:p,events:r,story:d,timeAt:a=>s(a,c,m),dayAt:a=>Math.floor(s(a,m,c))}}var en=`@layer parts{/* The heading and the story use the same board as the other sticker pages. */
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
.ht-card-link { float: right; display: flex; margin: 0 0 .2em .48em; }
#page .rm .ht-line a:has(.source-tag) { display: inline-flex; text-decoration: none; }
.ht-text .ht-line:has(.source-tag) { align-items: center; }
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
.ht-tag { position: absolute; top: 3%; white-space: nowrap; width: 9.3em; left: min(100% - 9.3em, max(0px, var(--day) + 0.5em)); padding-inline-start: 1em; height: 44%; display: grid; place-items: center; color: #100c08; font: inherit; font-size: clamp(14px, 2.5cqw, 2.8cqw); font-weight: 750; background: var(--hardware) 12.4% 90% / 775% 1412% no-repeat; }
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
.rm .ht-small .ht-wall { min-height: 0; overflow: auto; overscroll-behavior-y: contain; scrollbar-width: thin; scrollbar-color: #e1d2b9 #211810; }
.rm .ht-small .ht-wall .ht-grid.ln { position: relative; inset: auto; display: grid; width: 100%; min-width: 308px; height: auto; padding: 3px 5px; grid-template-columns: repeat(9, minmax(32px, 1fr)); grid-auto-rows: clamp(32px, 9.9cqw, 48px); gap: 2px; }
.rm .ht-small .ht-grid .ln-hold { position: relative; scale: 1; background: #211714b5; }
.rm .ht-small .ht-grid .ln-hold.lit { background: #f5eee0; }
.rm .ht-small .ht-grid .ln-hold .cell { inset: 0; width: 100%; height: 100%; rotate: none; mix-blend-mode: normal; }
.rm .ht-small .ht-grid .ln-hold .cell-n { inset: 0; opacity: 1; color: #f6efdd; }
.rm .ht-small .ht-grid .ln-hold.hn-spot { outline: 3px solid #fff; outline-offset: -2px; scale: 1; }
.rm .ht-small .ht-grid .lit .cell[data-number]:not([data-number=""])::after { content: attr(data-number); position: absolute; inset: auto 0 0; background: #1a1613; color: #fff; font: 650 12px/1.1 var(--sans); text-align: center; }
.rm .ht-small .ht-grid .lit .cell[data-number]:not([data-number=""]) .ht-face { inset: 0 0 8px; }
.rm .ht-small .ht-chart .ht-bars i { height: calc(2px + (100% - 2px) * var(--share)); }
.rm .ht-small .ht-chart .ht-bars i[hidden] { display: none; }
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
  .ht-board:has(.ht-search) .ht-text .ht-entry .ht-card-link { font-size: 15px; }

  .ht-board:has(.ht-search) .ht-text .ht-entry h3 { font-size: 1.17em; margin-bottom: 0.12em; }
  .ht-board:has(.ht-search) .ht-text .ht-entry p { line-height: 1.16; }
}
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

/* The labels use the hole, edge and surface of the right tag on the desk.
   The metal strip below the slide holds the four instructions. */
.rm .ht-overview.hn-board .ht-text {
  box-sizing: border-box; justify-content: space-evenly; gap: 0; padding: 3.7cqh 5cqw;
}
.rm .ht-overview.hn-board .ht-text h2 { font-size: clamp(24px,min(10.3cqw,13cqh),52px); }
.rm .hn-board [hidden] { display: none; }
.hn-check { margin: 0; display: grid; gap: 3cqh; font: 700 clamp(20px,min(7.6cqw,10cqh),38px)/1.1 var(--head); }
.hn-row,.hn-links { display: flex; align-items: center; gap: .5em; }
.rm[data-room=stickers] .hn-check :is(input,.hn-link,.hn-reset) {
  display: block; margin: 0; min-height: 0; min-width: 0; border: 0; border-radius: 0; box-shadow: none;
  padding: 0; color: inherit; background: none; font: inherit; text-align: center;
}
#page .hn-check button, #page .sticker-routes button { min-height: 0; }
#page .hn-check[hidden], #page .hn-check [hidden] { display: none; }
.rm[data-room=stickers] .hn-check input {
  width: 25cqw; border-bottom: 2px solid currentColor; font-weight: 800;
  font-size: 1.46em; line-height: 1; letter-spacing: .09em;
}
.rm .hn-check input::placeholder { color: inherit; opacity: .55; }
.rm[data-room=stickers] .hn-check .hn-reset { font-size: .73em; margin-left: auto; }
.rm[data-room=stickers] .hn-check :is(.hn-link,.hn-reset) { text-decoration: underline; text-underline-offset: .14em; }
.rm[data-room=stickers] .hn-check :is(.hn-link,.hn-reset):hover { text-decoration-thickness: .12em; }
.hn-links { font-size: .89em; }
#hunt-result { white-space: pre-line; font: 680 clamp(17px,min(5.7cqw,8.4cqh),30px)/1.16 var(--head); }
.hn-check .sticker-routes {
  grid-template-columns: repeat(3,minmax(0,1fr)); gap: 1.6cqh 1.55cqw; font: inherit;
}
.hn-check .sticker-routes > span { grid-column: 1/-1; font-size: .87em; }
#page .hn-check .sticker-routes > :is(button,a), #page .ht-info .hn-index {
  display: grid; place-items: center; height: clamp(32px,15cqh,65px); margin: 0; min-height: 0;
  border: 0; box-shadow: none; padding: 0 0 0 9%; border-radius: 0;
  background: var(--hardware) 30.85% 90.42% / 1044.76% 1371.88% no-repeat;
  clip-path: polygon(7% 0,100% 0,100% 100%,7% 100%,0 78%,0 22%);
  color: #211308; text-decoration: none; font: 760 clamp(18px,5.9cqw,32px)/1 var(--head);
}
#page .hn-check .sticker-routes > :is(button,a):is(:hover,:focus-visible),
#page .ht-info .hn-index:is(:hover,:focus-visible) { filter: brightness(1.22); text-decoration: underline; }
#page .ht-info .hn-index { justify-self: center; align-self: center; height: 92%; width: 59%; padding-left: 4%;
  font-size: clamp(17px,min(6.3cqw,18cqh),30px); }
.rm .hn-guide.ht-since { grid-template-rows: 29% 70%; }
.hn-guide .ht-intro .ht-detail { white-space: pre-line; font: 620 clamp(16px,min(5.35cqw,14.45cqh),26px)/1.12 var(--head); }
.hn-notes { display: grid; gap: 4cqh; }
#page .hn-notes .ht-more {
  display: grid; grid-template-columns: 47fr 53fr; justify-content: stretch; gap: .85cqh 2.8cqw;
  white-space: normal; font: 700 clamp(16px,min(5.4cqw,7.2cqh),31px)/1.09 var(--head);
}
#page .hn-notes .ht-more a { color: inherit; font: inherit; text-align: left; white-space: normal; }
.rm .ht-overview.hn-board .ht-facts { row-gap: 1.1cqh; }
.rm .ht-overview.hn-board .ht-facts .ht-fact { font-size: clamp(15px,min(5cqw,6.95cqh),34px); gap: 1.4cqw; }
.rm .ht-overview.hn-board .ht-facts b { font-size: min(8.1cqw,10.8cqh); line-height: 1; }
.rm .ht-overview.hn-board .ht-facts .ht-fact:nth-child(3) b { font-size: min(7cqw,10cqh); padding-right: .12em; }
.ht-small:has(.hn-board) { grid-template-rows: minmax(0,1fr) min(32vw,21%) 73px 117px 44px; }
.rm .ht-small .ht-overview.hn-board .ht-text { padding: 2.5cqh 4cqw; }
.ht-small .hn-check { gap: 2.4cqh; }
#page .ht-small .hn-check .sticker-routes > :is(button,a) { height: 36px; }
#page .ht-small .hn-check :is(.hn-reset,.hn-link) { min-height: 24px; }
.rm .ht-small .hn-guide .ht-detail { font-size: 17px; line-height: 1.12; }
.ht-small .hn-notes { gap: 3cqh; }
.ht-grid.ht-dim .ln-hold.hn-spot { z-index: 4; scale: 1.27; opacity: 1; filter: brightness(1.7) drop-shadow(0 0 6px #ffc578); }
.ht-grid.ht-dim .ln-hold.hn-spot .ln-paper { display: block; }
.ht-grid.ht-dim .ln-hold.hn-spot .cell-n { color: #110d0a; opacity: 1; text-shadow: none; }
.ht-grid.ht-dim:has(.hn-spot) .ln-hold:not(.hn-spot,:hover,:focus-within) { opacity: .29; }
.hn-blank { position: absolute; inset: 75% 0 auto; color: #1e150d; font: 650 24px/1 var(--sans); }

#page .ht-entry[aria-current=true] h3 {text-decoration:underline; text-underline-offset:.12em}
}`;$t("sticker-hunt",en);var xe={en:["Timeline","Lost","Unknown","Play","Pause","Chapter","Source","of 108 places","Date of the photo not known","Previous event","Next event","Previous chapter","Next chapter","Previous cards","Next cards","Date not known","First sticker","Read the message","Cards"],ru:["По датам","Потеряны","Без номера","Пуск","Пауза","Глава","Источник","из 108 мест","Дата фото неизвестна","Предыдущее событие","Следующее событие","Предыдущая глава","Следующая глава","Предыдущие карточки","Следующие карточки","Дата неизвестна","Первый стикер","Открыть сообщение","Карточки"],da:["Tidslinje","Mistet","Ukendt","Start","Pause","Kapitel","Kilde","af 108 pladser","Ukendt fotodato","Forrige hændelse","Næste hændelse","Forrige kapitel","Næste kapitel","Forrige kort","Næste kort","Ukendt dato","Første klistermærke","Læs beskeden","Kort"]},Qt=3,ke=(e,n)=>e.cards.filter(r=>r.kind===n).sort((r,p)=>(r.day||"9999").localeCompare(p.day||"9999"));function Er(e,n){let r=e.cards.find(d=>d.id===n)?.kind;if(!r)return"";let p=ke(e,r).findIndex(d=>d.id===n);return zt(r)+"&page="+(Math.floor(p/Qt)+1)+"&card="+encodeURIComponent(n)}var nn=["platforms","letters","wait296","pair178","box223","again","missing","help"],Ln=["raezores","pitch_bright","dragonslayer875","kobutsu","phoenix","dad3ank","zet","athelas","gsbase","tranceformation","aperson1","darkmatter","bhkr","man","neo","pex","lilalottee","theninjadefuse","colinfrick","kappa","panda","santi","heritage"];function Sn(e=[]){return[...nn.map(r=>e.find(p=>p.id===r)).filter(Boolean),...e.filter(r=>!nn.includes(r.id))]}var on=e=>e.replace(/\sг\.$/,""),gt=(e,n,r,...p)=>t("button",{type:"button",class:e,"data-keep":n,onclick:r},p),st=(e,n,r)=>({on:[e],node:n,quad:r}),sn=e=>`${e/ot*100}%`,rn=(e,n,r=0)=>{let p=t("i",{class:e,"aria-hidden":!0});return p.style.left=sn(n),r&&p.style.setProperty("--rise",String(r)),p},te=e=>`url("${new URL(Et[e],document.baseURI)}")`;function Cn(e,n){let r=t("div",{class:"ht-rail"});for(let a=0;a<85;a++){let o=new Date(Date.UTC(2019,11+a,1)).toISOString().slice(0,10),i=o.endsWith("01-01"),h=rn(i?"ht-year":"ht-month",Tt(o));i&&h.append(o.slice(0,4)),r.append(h)}let p=[...e.values()].map(({n:a,place:o})=>{let i=rn("ht-notch",a);return i.dataset.place=o,r.append(i),{n:a,tick:i}}),d=t("output",{class:"ht-tag","aria-live":"off"}),c=t("span",{class:"ht-hand"}),m=t("input",{type:"range",min:"0",max:String(ot),step:"1","data-keep":"hunt-day","aria-label":n});r.append(c,d,m);let s=t("div",{class:"ht-metal ht-track"},r);return new ResizeObserver(()=>{let a=r.clientWidth;if(!a)return;let o=[];for(let{n:i,tick:h}of p){let f=a*i/ot,u=0;for(;o[u]!==void 0&&o[u]>f-2.5;)u++;o[u]=f,h.style.setProperty("--row",u)}r.style.setProperty("--rows",Math.max(o.length,3))}).observe(r),{track:s,input:m,paint(a,o){m.value=a,m.setAttribute("aria-valuetext",o),d.textContent=on(o),d.classList.toggle("left",a>ot*.55),r.style.setProperty("--day",sn(a));for(let i of p)i.tick.classList.toggle("past",i.n<=a)}}}function ee(e,n,r,p,d,c,m=!1){let s=e.map(({n:f,letter:u})=>{let l=p.get(f);return{n:f,letter:u,blank:m&&!l,found:l?[l.id]:[],symbol:l?.symbol==="."?"•":l?.symbol||""}}),a=n(s,null,{onCell:d,face:({n:f,symbol:u})=>t("span",{class:"ht-face","aria-hidden":!0,innerHTML:ft(p.get(f).number,u)})});a.classList.add("ht-grid");let o=s.map(({n:f,symbol:u})=>{let l=a.querySelector(`[data-cell="${f}"]`),y=p.get(f),L=u&&(Be()==="symbols"?Fe(Kt[u],u):Ne[Kt[u]]);return L&&(l.style.cssText=We(L)),c&&y&&(l.dataset.number=y.id),{key:l,n:f,event:y,paint:L}});c?(a.classList.add("ln"),a.replaceChildren(...o.map(({key:f})=>t("span",{class:"ln-hold"},f)))):r(s,a);function i(f,u,l){a.classList.toggle("ht-dim",!!f);for(let y of o){let{key:L,event:A,n:N}=y,x=f?.get(N),q=x||A,O=L.closest(".ln-hold"),D=u?.get(N);if(O.classList.toggle("ht-lit",!!x),O.classList.toggle("ht-update",!!x&&l?.has(q.number)),!q||!D&&!y.stack&&q===(y.shown||A))continue;let v=L.querySelector(".ht-face");y.stack=D,D?.length>1?(v.replaceChildren(...D.map(S=>t("span",{class:l.has(S.number)?"ht-slip ht-later":"ht-slip",innerHTML:ft(S.id,S.symbol)}))),L.title=D.map(S=>J("sticker.one",{n:S.id})).join(", ")):(v.innerHTML=ft(q.id,q.symbol),L.title=J("stickers.cell.open",{n:q.id})),L.setAttribute("aria-label",L.title),c&&(L.dataset.number=D?.length>1?"":q.id),y.shown=q}}let h=-1;return{grid:a,highlight:i,paint(f,u){let l=0;for(let{key:y,n:L,event:A,paint:N}of o){let x=A&&A.n<=f;if(x&&l++,h>=0&&(!A||x===A.n<=h))continue;let q=y.closest(".ln-hold");q.classList.toggle("lit",!!x),y.className=x?`cell known${Ve(N)}`:"cell empty",y.disabled=!x,y.title=x?J("stickers.cell.open",{n:A.id}):J("stickers.cell.empty",{n:L}),y.setAttribute("aria-label",y.title),x&&u&&!It()&&q.animate([{filter:"brightness(2.1)"},{filter:"brightness(1)"}],{duration:600,easing:"ease-out"})}return h=f,l}}}function an(e,n,r,p,d){let c=n.find(s=>s.id===d)||n.find(s=>s.symbol)||n[0];function m(s){if(e.dataset.card===s.id)return;e.dataset.card=s.id;let a=s.symbol==="."?"•":s.symbol,o=a?Gt(a):t("span",{},"?");o.className="ht-mark "+(Kt[a]||"question"),e.replaceChildren(o),e.setAttribute("aria-label",s.title[p]+" · "+(a||"?"))}m(c);for(let[s,a]of r.entries()){let o=()=>m(n[r.findIndex(i=>i.matches(":focus, :hover"))]||c);a.addEventListener("pointermove",()=>m(n[s])),a.addEventListener("focus",()=>m(n[s])),a.addEventListener("pointerleave",o),a.addEventListener("blur",o)}}function we(e){let n=Math.max(1,...e.map(r=>r.count));return t("ol",{class:"ht-bars"},e.map(({label:r,count:p})=>{let d=t("i",{"aria-hidden":!0});return d.style.setProperty("--share",String(p/n)),d.hidden=!p,t("li",{},t("span",{},r),d,t("b",{},String(p)))}))}function ye(e,n,{board:r,grid:p,glass:d,track:c,info:m,eventBox:s,back:a,start:o,controls:i}){let h=u=>u.style.setProperty("--hardware",te("office-stickers-back-dark"));for(let u of[c,s])h(u);if(n){let u=t("div",{class:"ht-small"},r,t("div",{class:"ht-wall"},p),c,m,t("div",{class:"ht-footer"},a,o,i));return h(u),u.style.setProperty("--red-room",te("place-stickers-back-dark")),[{on:["hunt"],kind:"screen",window:(l,y)=>[0,0,l,y],node:u}]}let f=st("lines",p);return e?[st("sheet",r),f,st("glass",d),st("strip",c,[[914,c.classList.contains("ht-chart")?129:186],[1394,c.classList.contains("ht-chart")?129:186],[1394,292],[914,292]]),st("glass",m,[[291,557],[864,557],[864,779],[291,779]]),st("plate-1",a),st("plate-2",o),st("strip",i)]:[st("slide",r),f,st("words",m),st("words",c,[[1128,768],[1935,725],[1935,801],[1128,852]]),st("plate-1",a),st("plate-2",o),st("plate-3",i)]}var hn=()=>({en:"Overview",ru:"Обзор",da:"Overblik"})[Q()],zt=e=>"#view=stickers&at=hunt&part="+e,jn=()=>({en:["More about the hunt","Check a number",`Open the box.
A white sticker holds the black paper by the disc.
Leave the paper sealed.
Photograph the sign and number together.`],ru:["Ещё об охоте","К проверке номера",`Откройте коробку.
Чёрную бумагу у диска держит белый стикер.
Не разворачивайте бумагу.
Снимите знак и номер на одном фото.`],da:["Mere om jagten","Tjek et nummer",`Åbn æsken.
Et hvidt mærke holder papiret ved disken lukket.
Lad det sorte papir være lukket.
Tag ét foto af tegnet og nummeret.`]})[Q()];function Pn({page:e,given:n,data:r,cells:p,gridOf:d},{first:c,events:m},s,a){let{overview:o,sum:i}=r,h=Q(),u={photos:new Set(m.map(({number:L})=>L)).size,places:c.size+"/"+i.total,missing:i.total-c.size,lost:s.lost.length,unknown:s.unknown.length,reported:s.reported.length},l={photos:zt("timeline"),places:"#view=stickers",missing:"#view=stickers&at=missing",lost:zt("lost"),unknown:zt("unknown"),reported:zt("reported")},y=Object.entries(i.numbers_by_year).map(([L,A])=>({label:L,count:A}));return Pt(e,(L,A)=>{let N=L==="office",x=!jt(),q=null;function O(g){if(g===q?.place){if(q.exact)return n.sticker(q.id);if(!q.match)return n.add("","",{kind:"sticker",number:q.id})}c.has(g)&&n.sticker(c.get(g).id)}let D=ee(p,d,A,c,O,x,!0);D.paint(ot,!1);let[v,S,B]=jn(),$=t("p",{class:"ht-detail"},B),F=g=>{let{text:K}=o.items[g],Y=ge(o,g,g==="places"?i.total:u[g],h),X=t("a",{class:"ht-fact",href:l[g],"data-keep":"hunt-fact-"+g,"aria-description":K[h]},t("b",{},String(u[g])),t("span",{},Y," ›"));return X.title=K[h],X},C=m.at(-1),G=gt("sp-hero","hunt-big",()=>O(q?.place||C.place)),w=t("div",{class:"rs-glass ht-glass"},G);function H(g){let K=g?.exact||g?.match,Y=D.grid.querySelector(".hn-spot");if(Y){Y.classList.remove("hn-spot");let pt=Y.querySelector(".cell");c.has(+pt.dataset.cell)||(pt.disabled=!0)}if(q=g,D.highlight(g?new Map(K?[[g.place,K]]:[]):null),g){let pt=D.grid.querySelector('[data-cell="'+g.place+'"]');pt.disabled=!1,pt.closest(".ln-hold").classList.add("hn-spot"),x&&requestAnimationFrame(()=>{pt.isConnected&&q===g&&pt.scrollIntoView({block:"nearest",inline:"nearest"})})}if(!N||x)return;let X=g?K:C;G.setAttribute("aria-label",J("sticker.one",{n:X?.id||g.id})),G.replaceChildren(X?t("span",{class:"sp-flat",innerHTML:ft(X.id,X.symbol)}):t("span",{class:"hn-blank"},g.id))}H(null);let _=Ge({given:n,first:c,events:m,light:H}),tt=t("h2",{id:"page-title",tabIndex:-1},wt()),rt=Xe(r);rt.append(Xt(),_t(r));let E=t("div",{class:"hn-notes",id:"hunt-notes",hidden:!0},rt,t("nav",{class:"ht-facts","aria-label":hn()},["photos","lost","places","unknown","missing","reported"].map(F))),M=t("section",{class:"ht-board ht-overview hn-board"},t("div",{class:"ht-text"},tt,_,E)),z=gt("hn-index","hunt-more",()=>U(E.hidden),v," ›");z.setAttribute("aria-expanded","false"),z.setAttribute("aria-controls",E.id);function U(g){_.hidden=g,E.hidden=!g,tt.textContent=g?v:wt(),z.setAttribute("aria-expanded",String(g)),z.textContent=g?"‹ "+S:v+" ›",(g?rt.querySelector("a"):_.querySelector("input"))?.focus({preventScroll:!0})}let ht=g=>{!E.hidden&&g.key==="Escape"&&(g.preventDefault(),g.stopPropagation(),U(!1))};M.addEventListener("keydown",ht),z.addEventListener("keydown",ht);let j=t("div",{class:"ht-metal ht-intro"},$),W=t("div",{class:"ht-info ht-since hn-guide"},z,j),nt=te("office-stickers-back-dark");M.style.setProperty("--hardware",nt),z.style.setProperty("--hardware",nt);let b=t("div",{class:"ht-track ht-chart ht-metal"},t("strong",{},i.numbers_label[h]),we(y)),Z=Mt(()=>n.sticker(""),J("stickers.all")),I=xt("hunt-search",zt("search"),a.search),P=xt("hunt-timeline",zt("timeline"),"▶ ",a.timeline," ›");return P.classList.add("ht-timeline"),ye(N,x,{board:M,grid:D.grid,glass:w,track:b,info:W,eventBox:j,back:Z,start:I,controls:P})})}function Tn({given:e,page:n,data:r,cells:p,gridOf:d},{first:c,events:m}){let s=Q(),a=r.people_title[s],o=r.people,{hunt:i,sticker:h}=e,f=i.mark()||Ln[i.page()-1],u=o.find(y=>y.id===f)||o[Math.min(o.length,i.page())-1],l=["search","solve","document","attention"].filter(y=>r.roles?.[y]&&o.some(L=>L.role===y));return Pt(n,(y,L)=>{let A=y==="office",N=!jt(),x=new Map,q=ee(p,d,L,c,nt,N);q.paint(ot,!1);let O=t("div",{class:"ht-person","aria-live":"polite"}),D=t("div",{class:"ht-roles",role:"group","aria-label":a},l.map(I=>gt("ht-tab","hunt-role-"+I,()=>G(I),r.roles[I][s]))),v=t("div",{class:"ht-text"},l.length?D:t("h2",{id:"page-title",tabIndex:-1},a),O),S=t("section",{class:"ht-board ht-people"},v),B=t("select",{"aria-label":a,"data-keep":"hunt-person",onchange:()=>b(B.selectedIndex),onkeydown:I=>I.stopPropagation()}),$="",F=o,C=0;function G(I){$=$===I?"":I,F=$?o.filter(P=>P.role===$):o,B.replaceChildren(...F.map(({name:P,id:g})=>t("option",{value:g},P))),D.querySelectorAll("button").forEach((P,g)=>P.setAttribute("aria-pressed",String(l[g]===$))),b(Math.max(0,F.indexOf(u)))}let w=t("div",{class:"ht-track ht-metal ht-choose"},B),H=Mt(()=>h("hunt"),r.overview.title[s]),_=xt("hunt-all",zt("all"),r.full_title[s]),tt=Zt("hunt-step-1",xe[s][13],()=>b(C-1),"prev"),rt=Zt("hunt-step1",xe[s][14],()=>b(C+1),"next"),E=t("b"),M=t("div",{class:"ht-controls"},tt,E,rt),z=t("div",{class:"ht-numbers"}),U=t("div",{class:"ht-metal ht-intro"}),ht=t("div",{class:"ht-info ht-since ht-proof"},z,U),j=t("div",{class:"rs-glass ht-glass"}),W=t("p",{class:"ht-detail"},r.people_note[s]);function nt(I){let P=x.get(I);if(!P||P.length===1)return h((P?.[0]||c.get(I)).id);let g=gt("ht-open","hunt-pile-close",()=>{U.replaceChildren(W),q.grid.querySelector('[data-cell="'+I+'"]').focus()},"×");g.setAttribute("aria-label",J("card.close"));let K=P.map(({id:Y})=>t("a",{class:"ht-open",href:"#view=stickers&at="+Y,"aria-label":J("sticker.one",{n:Y})},t("span",{innerHTML:ft(Y)}),Y," ›"));U.replaceChildren(t("div",{class:"ht-stack"},K,g)),K[0].focus({preventScroll:!0})}function b(I){C=Math.max(0,Math.min(F.length-1,I));let P=F[C];u=P,D.querySelectorAll("button").forEach((R,at)=>R.classList.toggle("ht-current",l[at]===P.role));let g=ue(P).map(R=>m.find(at=>at.number===R)).filter(Boolean),K=new Set((P.updated||[]).filter(R=>!P.stickers.includes(R)));x.clear();for(let R of g)x.has(R.place)||x.set(R.place,[]),x.get(R.place).push(R);q.highlight(new Map([...x].map(([R,at])=>[R,at[0]])),x,K),tt.disabled=C===0,rt.disabled=C+1===F.length,E.textContent=C+1+" / "+F.length,B.selectedIndex=C;let Y=P.text[s].split(/\n\s*\n/).map(R=>t("p",{},R)),X=Y.length>1,pt=Jt(P,!0);if(S.classList.toggle("ht-long",X),O.replaceChildren(t("h3",l.length?{id:"page-title",tabIndex:-1}:{},P.name),...Y),X||O.append(pt),U.replaceChildren(X?pt:W),g.length>3){let R={en:"Numbers from this contributor",ru:"Номера от участника",da:"Numre fra deltageren"};z.replaceChildren(R[s]+" · "+g.length+" / "+r.sum.photos),X||(W.textContent=r.sum.text[s])}else z.replaceChildren(...g.map(({id:R})=>t("a",{class:"ht-open",href:"#view=stickers&at="+R,"data-keep":"hunt-show-"+R,"aria-label":J("sticker.one",{n:R})},R," ›")));if(P.role==="attention"?z.append(Xt()):g.length||z.append(wt()),A&&!N){let R=g[0];if(j.classList.toggle("none",!R),j.replaceChildren(),R){let at=gt("sp-hero","hunt-big",()=>h(R.id),t("span",{class:"sp-flat",innerHTML:ft(R.id)}));at.setAttribute("aria-label",J("sticker.one",{n:R.id})),j.append(at)}}Z(),i.set("","people",o.indexOf(P)+1,P.id)}function Z(){if(!S.clientWidth)return;let I=Math.min(22,Math.floor(S.clientWidth/18));do if(v.style.fontSize=I+"px",v.scrollHeight<=S.clientHeight-(N?8:20)&&v.scrollWidth<=S.clientWidth)break;while(--I>=14)}return new ResizeObserver(Z).observe(S),document.fonts.ready.then(Z),G(""),ye(A,N,{board:S,grid:q.grid,glass:j,track:w,info:ht,eventBox:U,back:H,start:_,controls:M})})}function Ir({given:e,page:n,data:r,cells:p,gridOf:d}){let{story:c,events:m,first:s,timeAt:a,dayAt:o}=tn(r),i=Q(),h=xe[i],f=new Intl.DateTimeFormat(i==="en"?"en-GB":i,{timeZone:"UTC",day:"numeric",month:"short",year:"numeric"}),u=b=>b?f.format(new Date(b)):h[15],l=b=>["first","print"].includes(b.id)&&b.to?f.formatRange(new Date(b.from),new Date(b.to)):u(b.from),y=b=>b.includes("discord.com/")?h[17]:b.includes("github.com/")?{en:"Open in the team’s list",ru:"Открыть в списке команды",da:"Åbn i gruppens liste"}[i]:h[6],L=({link:b})=>b&&Dt(b,yt(b)),A=b=>{let Z=b.link?Dt(b.link,""):t("article");Z.className="ht-entry",Z.dataset.card=b.id,Z.title=b.text[i],b.id===x.mark()&&Z.setAttribute("aria-current","true"),b.link&&Z.append(t("span",{class:"ht-card-link",title:y(b.link)},yt(b.link)));let I=r.status_labels?.[b.status]?.[i],P=/^[LU]\d+$/.test(b.id)?b.id:"",g=b.day&&t("time",{dateTime:b.day},on(u(b.day))),K=[P,g,I&&t("strong",{class:"ht-status"},I)].filter(Boolean);return Z.append(t("h3",{},K.length&&t("span",{class:"ht-origin"},K.flatMap((Y,X)=>X?[" · ",Y]:[Y])),b.title[i]),t("p",{},b.text[i])),Z},{sticker:N,hunt:x}=e,q={timeline:h[0]};r.search?.length&&(q.search=r.search_title[i]),q.lost=h[1],q.unknown=h[2];let O={lost:ke(r,"lost"),unknown:ke(r,"unknown"),search:Sn(r.search),reported:r.reported||[]};if(x.part()==="people"&&r.people?.length)return Tn({given:e,page:n,data:r,cells:p,gridOf:d},{first:s,events:m});if(x.part()==="all"&&r.full?.length||x.part()==="credits"&&r.credits?.items?.length)return Je({given:e,page:n,data:r,cells:p,gridOf:d,first:s,wall:ee,platformBars:we,graphic:te,modes:q,stamp:u,chapterDate:l});if(!x.part()&&!x.day()&&r.overview)return Pn({given:e,page:n,data:r,cells:p,gridOf:d},{first:s,events:m},O,q);let v=x.part()==="reported"&&O.reported.length?"reported":Object.hasOwn(q,x.part())?x.part():"timeline",S=()=>v==="search"?1:Qt,B=Math.ceil((O[v]?.length||1)/S()),$=v==="search"?O.search.findIndex(b=>b.id===x.mark()):-1,F=$>=0?$:(Math.min(x.page(),B)-1)*S(),C=Tt(Qe(x.day())?x.day():c[0].from),G=-1,w=!1,H=0;function _(){v==="timeline"?x.set(Ht(C),"timeline"):v==="search"?x.set("",v,F+1,O.search[F].id):x.set("",v,F/S()+1)}(v==="search"||v!=="timeline"&&x.page()>B)&&_();let tt=()=>m.findLastIndex(b=>b.n<=C),rt=()=>c.findLastIndex(b=>b.n<=C),E,M;function z(b=!0){cancelAnimationFrame(H),w=!1,b&&_()}function U(b,Z=-1,I=!0){z(!1),C=Math.max(0,Math.min(b,ot)),G=Z,I&&x.set(Ht(C),"timeline"),E()}function ht(){if(w){z(),E();return}C===ot&&U(0);let b=performance.now()-a(C);w=!0,G=-1,E();let Z=0,I=P=>{if(!M.isConnected||n.hidden||n.dataset.spot!=="stickers/hunt")return z(!1);if(document.hidden||It()){z(),E();return}let g=o(Math.max(0,P-b));g!==C&&(C=g,C>=ot?z():P-Z>=420&&(x.set(Ht(C),"timeline"),Z=P),E()),w&&(H=requestAnimationFrame(I))};H=requestAnimationFrame(I)}function j(b){z(),N(b)}function W(b,Z=0){z(!1),v=b,F=Z,_(),E()}function nt(b,Z){let I=b==="office",P=!jt(),g=null,K=t("nav",{class:"ht-years","aria-label":h[0],hidden:!0}),Y="",X=()=>G>=0?G:tt(),R=ee(p,d,Z,s,k=>{if(v!=="timeline")return j((g?.get(k)||s.get(k)).id);let V=X(),ut=m[V]?.place===k?m[V]:m.findLast(ct=>ct.place===k&&ct.n<=C);ut&&j(ut.id)},P),{input:at,track:Lt,paint:ln}=Cn(s,h[0]);Lt.append(K);let ve=k=>U(+at.value,-1,k);at.addEventListener("pointerdown",()=>{z(),E()}),at.addEventListener("input",()=>ve(!1)),at.addEventListener("change",()=>ve(!0)),at.addEventListener("keydown",k=>{(k.key.startsWith("Arrow")||["Home","End"].includes(k.key))&&k.stopPropagation()});let qe=Object.entries(q).map(([k,V])=>gt("ht-tab","hunt-"+k,()=>W(k),V)),kt=t("div",{class:"ht-body"}),At=t("div",{class:"ht-text"},t("h2",{id:"page-title",tabIndex:-1},wt()),t("nav",{class:"ht-tabs","aria-label":wt()},qe),kt);M=t("section",{class:"ht-board"},At);let ze=t("strong",{class:"ht-count"}),St=t("div",{class:"ht-event ht-metal"}),ne=t("div",{class:"ht-info"},ze,St),cn=r.overview?Mt(()=>j("hunt"),hn()):Mt(()=>j(""),J("stickers.all")),Nt=xt("hunt-play",()=>v==="timeline"?ht():W("timeline"),h[3]),Me=t("div",{class:"ht-controls"}),pn=k=>{v==="timeline"?U(c[rt()+k].n):W(v,F+k*S())},Le=k=>{let V=X()+k;m[V]&&U(m[V].n,V)},Se=(k,V)=>[-1,1].map((ut,ct)=>Zt("hunt-"+k+ut,"",()=>V(ut),ct?"next":"prev")),[re,ae]=Se("step",pn),Ce=t("b");Me.append(re,Ce,ae);let[Bt,Ft]=Se("event",Le),Ut=gt("ht-pick","hunt-number",()=>X()<0?Le(1):j(m[X()].id));St.append(Bt,Ut,Ft);let ie=t("div",{class:"rs-glass ht-glass"}),Wt=gt("sp-hero","hunt-big",()=>v==="search"?j(g.values().next().value.id):Ut.click()),je=t("span",{class:"sp-flat"});Wt.append(je);let Vt=t("div",{class:"ht-paper",role:"img",hidden:!0});ie.append(Wt,Vt);let oe=()=>{if(!M.clientHeight)return;let k=Math.min(22,Math.max(15,Math.floor(M.clientWidth/24)));do if(At.style.fontSize=k+"px",kt.scrollHeight<=kt.clientHeight+1&&At.scrollHeight<=M.clientHeight+1&&At.scrollWidth<=M.clientWidth+1)break;while(--k>=15)};new ResizeObserver(oe).observe(M),document.fonts.ready.then(oe);let Pe=matchMedia("(prefers-reduced-motion: reduce)"),se=()=>{It()&&w&&z(),E()},Te=new MutationObserver(se);Pe.addEventListener("change",se);let He=new MutationObserver(()=>{At.isConnected||(Pe.removeEventListener("change",se),Te.disconnect(),He.disconnect())});Te.observe(document.documentElement,{attributes:!0,attributeFilter:["data-motion"]}),He.observe(n,{childList:!0,subtree:!0});let dn=k=>t("div",{class:"ht-numbers"},k.map(V=>gt("ht-open","hunt-show-"+V.id,()=>j(V.id),J("sticker.one",{n:V.id})," ›")));function mn(k){let V=k.stickers.map(lt=>m.find(dt=>dt.number===lt)).filter(Boolean);g=new Map(V.map(lt=>[lt.place,lt])),R.highlight(g);let ut=A(k);kt.replaceChildren(ut);let ct={en:"Numbers with photos",ru:"Номера с фото",da:"Numre med foto"}[i],bt=V.length?dn(V):t("div",{class:"ht-totals"},t("span",{},ct," · ",String(r.sum.photos)),t("span",{},r.sum.places+" "+h[7]));if(k.id==="help"&&(bt=fe(e)),k.bars?.length){let lt={en:["Platforms","Sticker numbers"],ru:["Площадки","Номера стикеров"],da:["Platforme","Mærkenumre"]}[i];bt=t("div",{class:"ht-totals"},t("span",{},lt[0]," · ",String(k.bars.length)),t("span",{},lt[1]," · ",String(k.bars.reduce((dt,mt)=>dt+mt.count,0))))}St.replaceChildren(bt),Lt.querySelector(".ht-bars")?.remove(),K.hidden=!!k.bars?.length,K.hidden?Lt.append(we(k.bars)):K.replaceChildren(...O.search.map((lt,dt)=>{let mt=gt("ht-tab","hunt-card-"+lt.id,()=>W("search",dt),String(dt+1));return mt.setAttribute("aria-label",mt.title=lt.title[i]),mt.setAttribute("aria-pressed",String(dt===F)),mt})),I&&!P&&!V.length&&an(Vt,[k],[ut],i)}let Ae="",Ee="",Ie="";return E=()=>{let k=v==="timeline",V=v==="search",ut=R.paint(k?C:ot,w),ct=O[v],bt=k?rt():F/S(),lt=k?c.length:Math.ceil(ct.length/S()),dt=v+"/"+bt,mt=k?X():-1;if(Ae!==dt){if(Ae=dt,qe.forEach(T=>T.setAttribute("aria-pressed",String(T.dataset.keep==="hunt-"+v))),kt.classList.toggle("ht-cards",!k),kt.classList.toggle("ht-search",V),Y!==v&&(Y==="search"&&(g=null,R.highlight(null),Lt.querySelector(".ht-bars")?.remove()),Y=v,Lt.classList.toggle("by-year",!k),ne.classList.toggle("by-year",!k),ne.classList.toggle("ht-searching",V),K.hidden=k,!k&&!V)){let T=new Map;ct.forEach(({day:et},it)=>{let Ct=et?.slice(0,4)||"?";T.has(Ct)||T.set(Ct,it-it%Qt)}),K.replaceChildren(...Array.from(T,([et,it])=>gt("ht-tab","hunt-year-"+et,()=>W(v,it),et)))}if(V)mn(ct[F]);else if(k){let T=c[bt]||c[0],et=T.who?.filter(it=>!T.text[i].includes(it)).join(", ");kt.replaceChildren(t("article",{class:"ht-chapter",title:T.text[i]},t("div",{class:"ht-line"},t("time",{},l(T)),L(T)),t("h3",{},T.title[i]),t("p",{},T.text[i]),et&&t("div",{class:"ht-source"},et)))}else{let T=ct.slice(F,F+Qt),et=T.map(A);kt.replaceChildren(...et.slice(0,2)),St.replaceChildren(et[2]||t("span",{class:"ht-note"},r.sum.text[i])),I&&!P&&et.length&&an(Vt,T,et,i,x.mark());for(let it of K.children)it.setAttribute("aria-pressed",String(T.some(({day:Ct})=>(Ct?.slice(0,4)||"?")===it.textContent)))}re.disabled=bt<1,ae.disabled=bt>=lt-1;for(let[T,et]of[re,ae].entries()){let it=h[(k?11:13)+T];et.title=it,et.setAttribute("aria-label",it)}Ce.textContent=`${k?h[5]:{en:"Page",ru:"Страница",da:"Side"}[i]} ${Math.max(1,bt+1)} / ${lt}`,oe()}Nt.disabled=k&&It();let Re=k?w?"Ⅱ "+h[4]:"▶ "+h[3]:h[0];Nt.textContent!==Re&&(Nt.firstChild.textContent=Re),k&&ln(C,u(Ht(C)));let fn=v==="reported"?r.overview.items.reported.label[i]:q[v],De=k?ut+" "+h[7]:fn+" · "+ct.length;De!==Ie&&(ze.textContent=Ie=De);let Oe=k?v+"/"+mt:dt;if(Oe!==Ee){Ee=Oe;let T=k?m[mt]:g?.values().next().value;if(k){let et=T?J("sticker.one",{n:T.id}):h[16],it=T&&[T.by,T.where].filter(Boolean).join(" · ");Bt.disabled=mt<=0,Ft.disabled=mt>=m.length-1;for(let[Ct,_e]of[Bt,Ft].entries())_e.setAttribute("aria-label",_e.title=h[9+Ct]);St.replaceChildren(Bt,Ut,Ft),Ut.replaceChildren(...[t("strong",{},et," ›"),T&&t("span",{},u(T.day)),T&&t("span",{class:"ht-by"},it,!T.dated&&" · "+h[8])].filter(Boolean))}I&&!P&&(ie.classList.toggle("none",k&&!T),Vt.hidden=k||!!T,Wt.hidden=!T,T&&(je.innerHTML=ft(T.id),Wt.setAttribute("aria-label",J("sticker.one",{n:T.id}))))}},E(),ye(I,P,{board:M,grid:R.grid,glass:ie,track:Lt,info:ne,eventBox:St,back:cn,start:Nt,controls:Me})}return Pt(n,nt)}export{Ye as a,Er as b,ye as c,Ir as d};
