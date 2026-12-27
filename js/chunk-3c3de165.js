import{_36_a as Xt}from"./shared-7c3e6a5d.js";import{_37_a as _t,_37_b as Xe}from"./shared-7c3e6a5d.js";import{a as Tt,c as Ht}from"./chunk-03370fe5.js";import{_38_a as qt,_38_b as Ye}from"./shared-7c3e6a5d.js";import{_43_a as vt}from"./shared-7c3e6a5d.js";import{_44_b as yt,_44_c as St,_44_d as Yt}from"./shared-7c3e6a5d.js";import{d as Ke,e as Ze}from"./chunk-dc2c01d3.js";import{_45_c as Ot}from"./shared-7c3e6a5d.js";import{_18_b as ft}from"./app-7c3e6a5d.js";import{_21_a as Ge}from"./app-7c3e6a5d.js";import{_4_f as It,_4_i as Zt}from"./app-7c3e6a5d.js";import{_5_a as Kt,_5_d as We,_5_f as $e,_5_p as Ve}from"./app-7c3e6a5d.js";import{_6_ga as Gt,_6_q as pe}from"./app-7c3e6a5d.js";import{_11_l as Dt,_11_r as Ue,_11_t as ce,_11_v as t}from"./app-7c3e6a5d.js";import{_8_h as Q,_8_v as X}from"./app-7c3e6a5d.js";import{_13_e as Rt}from"./app-7c3e6a5d.js";function kn(e,{place:n,id:r,exact:c,match:m,highest:p}){return+r>p?{en:"The highest number we have seen is "+p+`.
Check the number in your photo.`,ru:"Самый большой известный номер "+p+`.
Сверьте номер со снимком.`,da:"Det højeste nummer, vi har set, er "+p+`.
Tjek nummeret på dit foto.`}[e]:c?{en:"We have a photo of "+r+" at place "+n+`.
You can send a clearer photo.`,ru:"Фото №"+r+" уже есть на месте "+n+`.
Можно прислать более чёткий снимок.`,da:"Vi har et foto af "+r+" på plads "+n+`.
Du kan sende et tydeligere foto.`}[e]:m?{en:"Sticker "+m.id+" shows the sign at place "+n+`.
Your photo can confirm it.`,ru:"На месте "+n+" уже есть знак со стикера "+m.id+`.
Ваше фото поможет его подтвердить.`,da:"Klistermærke "+m.id+" viser tegnet på plads "+n+`.
Dit foto kan bekræfte det.`}[e]:{en:"Place "+n+` is empty.
Your photo will fill it.`,ru:"Место "+n+` пустует.
Ваше фото его заполнит.`,da:"Plads "+n+` er tom.
Dit foto vil udfylde den.`}[e]}function Je({given:e,first:n,events:r,light:c}){let m=Q(),p=Xe(m),d=Math.max(...r.map(s=>s.number)),h=e.hunt.mark(),a=t("input",{id:"hunt-number","data-keep":"hunt-check",type:"text",inputMode:"numeric",maxLength:4,autocomplete:"off",value:_t(h)?It(+h):h.slice(0,12),placeholder:"001","aria-describedby":"hunt-result"}),o=t("div",{id:"hunt-result",role:"status","aria-live":"polite",hidden:!0}),i=t("button",{type:"button",class:"hn-reset",hidden:!0,onclick:()=>{a.value="",u(),a.focus()}},p[5]),l=()=>{let s=_t(a.value);if(!s&&a.value.trim()){u(),a.focus();return}e.add("","",{kind:"sticker",number:s?It(s):""})},f=t("form",{class:"hn-check",onsubmit:s=>{s.preventDefault(),l()}},t("div",{class:"hn-row"},t("label",{htmlFor:a.id},p[0]),a,i),o,Xt(p[2],{type:"submit","data-keep":"hunt-photo"}),t("div",{class:"hn-links"},t("button",{type:"button",class:"hn-link","data-keep":"hunt-sighting",onclick:()=>e.add("","",{kind:"sighting"})},p[3]," ›")));function u(){let s=a.value.trim(),w=_t(s),L=w?{id:It(w),place:pe(w),exact:r.find(j=>j.number===w),match:n.get(pe(w)),highest:d}:null;a.setAttribute("aria-invalid",String(!!(s&&!w))),i.hidden=o.hidden=!s,o.textContent=L?kn(m,L):s?p[4]:"",f.classList.toggle("hn-active",!!s),c(L),e.hunt.set("","",1,L?.id||"")}return a.addEventListener("input",u),a.addEventListener("keydown",s=>{s.key==="Escape"&&a.value&&(s.stopPropagation(),s.preventDefault(),i.click())}),a.addEventListener("focus",()=>a.select()),a.addEventListener("blur",()=>{let s=_t(a.value);s&&(a.value=It(s))}),h&&u(),f}var Qe=`@layer parts{/* The extra routes share the board. The date and the document share the shelf. */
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
}`;Gt("hunt-read",Qe);var Mt=e=>"#view=stickers&at=hunt&part="+e,tn="#view=people&list=stickers",ue=()=>({en:["People","Raezores’s notes","Source","Sticker numbers","Scroll through the hunt","Year","Top"],ru:["Люди","Записки Raezores","Источник","Номера стикеров","Прокрутить ленту","Год","Начало"],da:["Personer","Raezores’ noter","Kilde","Mærkenumre","Rul gennem jagten","Årstal","Start"]})[Q()],zt=(e,n)=>t("a",{href:e==="people"?tn:Mt(e),"data-keep":"hunt-"+e},qt(Mt(e),n)),Jt=()=>zt("channels",{en:"Channels",ru:"Каналы",da:"Kanaler"}[Q()]);function en(e){if(!e.full?.length)return null;let n=e.search.find(r=>r.id==="help");return t("nav",{class:"ht-more"},zt("all",e.full_title[Q()]),e.people?.length&&zt("people",{en:"Who helped with the sticker hunt",ru:"Кто помог в охоте на стикеры",da:"Hvem hjalp med jagten på klistermærkerne"}[Q()]),n&&t("a",{href:Mt("search")+"&card=help","data-keep":"hunt-help"},qt(Mt("search"),n.title[Q()])),e.credits?.items?.length?zt("credits",e.credits.short[Q()]):null)}var be=e=>Xt(X("stickers.panel.have"),{"data-keep":"hunt-send",onclick:()=>e.add("","",{kind:"sticker"})});function Ft(e){if(!e.research?.link)return null;let n=Ot(e.research.link,qt(e.research.link,ue()[1]));return n.className="hr-document",n}var wn={photos:["Sticker in a photo","Mærke med foto","стикер с фото","стикера с фото","стикеров с фото"],places:["Place with a sign","Plads med tegn","место со знаком","места со знаком","мест со знаком"],missing:["Place still empty","Tom plads","пустое место","пустых места","пустых мест"],lost:["Lost sticker","Mistet mærke","потерянный стикер","потерянных стикера","потерянных стикеров"],unknown:["Unknown sticker","Ukendt mærke","неизвестный стикер","неизвестных стикера","неизвестных стикеров"],reported:["Report without a photo","Melding uden foto","сообщение без фото","сообщения без фото","сообщений без фото"],years:["Year of searching","År med søgning","год поисков","года поисков","лет поисков"]};function xe(e,n,r,c){let m=new Intl.PluralRules(c).select(r),[p,d,h,a,o]=wn[n];return c==="ru"?m==="one"?h:m==="few"?a:o:m==="one"?c==="da"?d:p:e.items[n].label[c]}function ke(e,n){if(n==="da")return e+" "+(e===1?"klistermærke":"klistermærker")+" på væggen";if(n==="en")return e+(e===1?" sticker":" stickers")+" on the wall";let r=new Intl.PluralRules("ru").select(e);return e+" "+(r==="one"?"стикер":r==="few"?"стикера":"стикеров")+" на стене"}var ye=e=>[...new Set([...e.stickers,...e.updated||[]])];function Qt(e,n=!1){let r=[e.link,...e.links||[]].filter(Boolean);return t("div",{class:"hr-links"},r.length?Ye(r,n):null)}function vn(e){let n=new Map;for(let[d,h]of Object.entries({chapter:e.chapters,search:e.search,record:e.records||[],person:e.people,research:e.research.cards,reported:e.reported,card:e.cards}))for(let a of h)n.set((a.kind||d)+"/"+a.id,a);let r=[{kind:"intro",mark:""}],c=new Set,m="";for(let{kind:d,year:h,id:a}of e.full){let o=n.get(d+"/"+a);if(!o)continue;let i=h?String(h):d==="person"?"people":d==="record"?"records":d,l=!c.has(i);l&&(m=i),c.add(i),(d!=="search"||a!=="help")&&r.push({kind:d,item:o,mark:m,first:l})}let p=n.get("search/help");return p&&r.push({kind:"search",item:p,mark:"help",first:!0}),r}function qn({data:e,platformBars:n,stamp:r,chapterDate:c,given:m},p){let{kind:d,mark:h,first:a,item:o}=p,i=Q(),l=ue(),f=e.sum,u=x=>t("h3",{class:"hr-section"},x),s=t("article",{class:"hr-piece","data-kind":d});if(d==="intro"){let x=Object.entries(f.numbers_by_year).map(([B,K])=>({label:B,count:K}));return s.append(t("h2",{id:"hr-start"},vt()),t("p",{},e.overview.intro[i]),t("figure",{},t("figcaption",{},f.numbers_label[i]),n(x))),s}s.dataset.record=o.id,a&&h!=="help"&&(h==="research"?s.append(u(e.research.title[i]),Ft(e),t("p",{},e.research.text[i])):h==="people"?s.append(u(e.people_title[i]),t("p",{},e.people_note[i])):h==="records"?s.append(u(e.records_title[i])):h==="search"?s.append(u(e.search_title[i])):s.append(u(h)));let w=o.from||o.day,L={lost:e.overview.items.lost,unknown:e.overview.items.unknown,reported:e.overview.items.reported}[d],O=[(o.from?c(o):w&&r(w))?.replace(/\sг\.$/,""),L?.label[i],o.status&&e.status_labels[o.status][i]].filter(Boolean),T=[],b=d==="person"?ye(o):o.stickers||[],F=d==="person"&&b.length>3;for(let x of F?[]:b){let B=String(x).padStart(3,"0"),K=ft(B);K&&T.push(t("button",{class:"hr-sticker",type:"button","aria-label":X("sticker.one",{n:B}),innerHTML:K,onclick:()=>m.sticker(B)}))}if(!T.length&&(d==="lost"||d==="unknown")){let x=o.symbol==="."?"•":o.symbol;T.push(t("span",{class:"hr-sticker hr-blank","aria-hidden":!0},x&&Zt(x)))}let P=/^\d{4}$/.test(h)?h:w?.slice(0,4);P&&!T.length&&(!a||h!==P)&&s.append(u(P));let G=t("div",{class:"hr-copy"},O.length>0&&t("div",{class:"hr-when"},O.join(" · ")),t("h4",{},o.name||o.title[i]),o.text[i].split(/\n\s*\n/).map(x=>t("p",{},x)),Qt(o));return T.length&&G.append(t("div",{class:"hr-stamps"},T)),F&&G.append(t("div",{class:"hr-links"},t("a",{href:Mt("people")+"&person="+encodeURIComponent(o.id)},qt(Mt("people"),ke(b.length,i))))),o.bars?.length&&G.append(t("figure",{},t("figcaption",{},l[3]),n(o.bars))),h==="help"&&(G.append(be(m)),e.credits?.items?.length&&G.append(zt("credits",e.credits.title[i]))),s.append(G),s}function zn(e){return[{mark:""},...e.items.map((n,r)=>({item:n,first:!0,mark:String(r+1).padStart(2,"0")}))]}function Mn({credits:e},{item:n,mark:r}){let c=Q();if(n)return t("article",{class:"hr-piece","data-record":n.id},t("h4",{},r,"  ",n.title[c]),t("p",{},n.text[c]),Qt(n));let m=t("button",{class:"ht-open",type:"button","aria-live":"polite","data-keep":"hunt-copy",onclick:()=>Ge(e.line,m)},X("card.copy")),p=t("p",{class:"hr-line",lang:"en"});for(let d of e.line.split(/(?<=[^:/]\/)/))p.append(d,t("wbr"));return t("article",{class:"hr-piece","data-kind":"intro"},t("h2",{},e.title[c]),t("p",{},e.intro[c]),p,t("div",{class:"hr-actions"},m,Jt()))}function Ln({paper:e,run:n,slider:r,tabs:c,rows:m,given:p,make:d,page:h,head:a}){let o=p.hunt.part()==="credits",i=new Map([["",0]]);m.forEach((v,S)=>{v.first&&i.set(v.mark,S)});let l=new Map,f=[0],u=[],s=0,w=-1,L=0,j=0,O=p.hunt.mark(),T=0,b=null,F=()=>{for(let v=0;v<m.length;v++)f[v+1]=f[v]+u[v];n.style.height=f.at(-1)+"px"},P=v=>{let S=0,U=m.length;for(;S+1<U;){let J=S+U>>1;f[J]<=v?S=J:U=J}return S},G=v=>{let S=d(m[v]);return l.set(v,S),n.insertBefore(S,l.get(v+1)||null),S},x=v=>{for(let S of c.children)S.setAttribute("aria-pressed",String(v===S.value));if(o)for(let[S,U]of l)U.setAttribute("aria-current",String(m[S].mark===v));else v!==O&&p.hunt.part()==="all"&&p.hunt.set("","all",1,v);O=v};function B(){if(s=0,!e.clientHeight||!e.clientWidth)return;let v=w<0?O==="help":e.scrollTop+e.clientHeight>=n.clientHeight-1,S=e.clientWidth!==L||e.clientHeight!==j,U=w<0?i.get(O)||0:P(e.scrollTop+.5),J=w<0?0:e.scrollTop-f[U];if(S){L=e.clientWidth,j=e.clientHeight;let D=parseFloat(getComputedStyle(n).lineHeight);for(let V=0;V<m.length;V++){let Y=m[V],ut=Y.item?.text[Q()].length||200;u[V]=Math.ceil(D*(5+Math.ceil(ut/(L/(D*.47))))+(Y.first?66:0)+(Y.item?.stickers?.length?95:0))}F()}w=o?0:Math.max(0,U-1);let at=f[U]+J,$=U;for(;$<m.length&&f[$]<at+j;)$++;$=o?m.length:Math.min(m.length,$+1);for(let[D,V]of l)(D<w||D>=$)&&(V.remove(),l.delete(D));for(let D=$-1;D>=w;D--)l.has(D)||G(D);if(S){let D=a.querySelector(".hr-roller").getBoundingClientRect().bottom,V=Math.max(0,D-e.getBoundingClientRect().top),Y=getComputedStyle(l.get(U));T=V+parseFloat(Y.paddingBottom)+parseFloat(Y.lineHeight)}let z=!1;for(let[D,V]of l){let Y=V.offsetHeight;Y!==u[D]&&(u[D]=Y,z=!0)}z&&F();for(let[D,V]of l)V.style.top=f[D]+"px";let q=Math.max(0,n.clientHeight-j);if(z||S){let D=v?q:f[U]+J;Math.abs(e.scrollTop-D)>.5&&(e.scrollTop=D)}let _=e.scrollTop;r.max=Math.max(1,q),r.value=_,b&&Math.abs(_-b.top)>1&&(b=null);let nt=q-_<=1&&i.has("help")?"help":m[P(_+T)].mark;x(b?.key??nt),(f[$]<_+j-1||f[w]>_+1)&&K()}function K(){s||(s=requestAnimationFrame(B))}function et(v){e.scrollTop=f[i.get(v)]||0,o&&(b={key:v,top:e.scrollTop}),B()}c.addEventListener("click",({target:v})=>{let S=v.closest("button");S&&et(S.value)}),r.addEventListener("input",()=>{e.scrollTop=Number(r.value)}),e.addEventListener("scroll",K,{passive:!0}),e.addEventListener("keydown",v=>{let S={ArrowDown:55,ArrowUp:-55,PageDown:j*.86,PageUp:-j*.86,Home:-1/0,End:1/0}[v.key];S!=null&&(v.stopPropagation(),v.preventDefault(),e.scrollTop=Math.min(n.clientHeight,Math.max(0,e.scrollTop+S)))}),r.addEventListener("keydown",v=>{["PageDown","PageUp"].includes(v.key)&&(v.preventDefault(),e.scrollTop+=v.key==="PageDown"?j*.86:-j*.86),v.stopPropagation()});let E=new ResizeObserver(K);E.observe(e);let A=new MutationObserver(()=>{e.isConnected||(E.disconnect(),A.disconnect(),cancelAnimationFrame(s))});A.observe(h,{childList:!0,subtree:!0}),document.fonts.ready.then(K)}function Sn(){let e=Array.from({length:31},(r,c)=>'<path d="M'+(181+c*11)+' 18v17" stroke="#141212" stroke-width="5"/>').join(""),n=[32,115,891,968].map(r=>'<g transform="translate('+r+' 27)"><circle r="7" fill="#131011"/><circle r="5" fill="#544742"/><path d="M-3 3L3 -3" stroke="#141213" stroke-width="2"/></g>').join("");return t("div",{class:"hr-head","aria-hidden":!0,innerHTML:`<svg viewBox="0 0 1000 100" preserveAspectRatio="none" width="100%" height="100%">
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
  </svg>`})}function nn(e){let{data:n,page:r,cells:c,gridOf:m,first:p,wall:d,given:h,graphic:a,modes:o}=e,i=Q(),l=ue(),f=h.hunt.part()==="credits"?n.credits:null,u=f?zn(f):vn(n);return Ht(r,(s,w)=>{let L=!Tt(),j=s==="office",O=St(()=>h.sticker("hunt"),n.overview.title[i]),T=yt("hunt-people",tn,l[0]),b=f?f.title[i]:n.full_title[i],F=t("div",{class:"hr-run"}),P=t("div",{class:"hr-paper",tabIndex:0,role:"region","aria-label":b},F),G=t("input",{class:"hr-slider",type:"range",min:0,max:1e3,value:0,"aria-label":l[4],"aria-orientation":"vertical"}),x=(z,q)=>t("button",{type:"button",class:"hr-tab",value:z,"data-keep":"hunt-go-"+z},q),B=t("nav",{class:"hr-tabs","aria-label":f?b:l[5]},x("",l[6]));for(let{first:z,mark:q,item:_}of u){if(!z||!f&&!/^\d{4}$/.test(q))continue;let nt=x(q,q);f&&(nt.title=_.title[i],nt.setAttribute("aria-label",q+" "+nt.title)),B.append(nt)}let K=Sn(),et=t("div",{class:"hr-case"},K,B,P,t("div",{class:"hr-feed"},G)),E=t("div",{class:f?"hr-machine hr-credits":"hr-machine"},et),A=(z,q,_)=>({on:[z],node:q,quad:_}),v={on:["printer"],kind:"screen",window:(z,q)=>[0,0,z,q],node:E};E.style.setProperty("--hardware",a("office-stickers-back-dark")),E.style.setProperty("--paper",a("office-stickers-paper-dark")),Ln({paper:P,run:F,slider:G,tabs:B,rows:u,given:h,head:K,make:z=>f?Mn(n,z):qn(e,z),page:r});let U=t("h1",{id:"page-title",tabIndex:-1},b);if(L)return E.classList.add("hr-phone"),E.style.setProperty("--room-photo",a(j?"office-stickers-back-dark":"place-stickers-back-dark")),E.append(t("div",{class:"hr-foot"},O,U,T)),[v];let J=d(c,m,w,p,z=>h.sticker(p.get(z).id),!1);J.paint(1/0,!1);let at=t("section",{class:"hr-guide"},U);if(f)for(let{mark:z,item:q}of u.slice(1))at.append(t("button",{type:"button",class:"ht-open",onclick:()=>B.children[Number(z)].click()},z,"  ",q.title[i]));else at.append(t("p",{},n.research.text[i]),Ft(n),zt("people",n.people_title[i]));let $=[A("lines",J.grid),A("plate-1",O)];if(j){let z=n.arrivals[0],q=t("div",{class:"rs-glass ht-glass"},t("button",{class:"sp-hero",type:"button","aria-label":X("sticker.one",{n:z.number}),onclick:()=>h.sticker(String(z.number).padStart(3,"0"))},t("span",{class:"sp-flat",innerHTML:ft(z.number)})));$.push(A("glass",q,[[298,155],[669,155],[669,526],[298,526]]),A("glass",t("div",{class:"hr-left"},U,f?zt("all",n.full_title[i]):Ft(n)),[[291,557],[680,557],[680,749],[291,749]]))}else{let z=f?yt("hunt-all",Mt("all"),n.full_title[i]):yt("hunt-timeline",Mt("timeline"),o.timeline);$.push(A("slide",at),A("plate-2",z,[[653,793],[880,780],[880,827],[653,841]]));let q=f?t("div",{class:"hr-legend"},t("b",{},zt("people",n.people_title[i])),t("span",{},n.people_note[i])):t("div",{class:"hr-legend"},t("b",{},n.sum.photos+" "+xe(n.overview,"photos",n.sum.photos,i).toLowerCase()),t("span",{},n.sum.text[i]));$.push(A("words",q))}return[...$,v]})}var we=Date.UTC(2019,11,1),st=(Date.UTC(2026,11,31)-we)/864e5,At=e=>new Date(we+e*864e5).toISOString().slice(0,10),Pt=e=>Math.round((Date.parse(e)-we)/864e5),rn=e=>{let n=Pt(e);return n>=0&&n<=st&&e===At(n)};function an({arrivals:e,chapters:n}){let r=e.map(a=>({...a,n:Pt(a.day),id:String(a.number).padStart(3,"0")})).sort((a,o)=>a.n-o.n),c=new Map;for(let a of r)c.has(a.place)||c.set(a.place,a);let m=n.map(a=>({...a,n:Pt(a.from)})).sort((a,o)=>a.n-o.n),p=[...new Set([0,...r.map(({n:a})=>a),...m.map(({n:a})=>a),st])].sort((a,o)=>a-o),d=p.map((a,o)=>3e4*(.3*a/st+.7*o/(p.length-1)));function h(a,o,i){let l=o.findIndex(f=>f>a);return l<0?i.at(-1):i[l-1]+(i[l]-i[l-1])*(a-o[l-1])/(o[l]-o[l-1])}return{first:c,events:r,story:m,timeAt:a=>h(a,p,d),dayAt:a=>Math.floor(h(a,d,p))}}var on=`@layer parts{/* The heading and the story use the same board as the other sticker pages. */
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
}`;Gt("sticker-hunt",on);var ve={en:["Timeline","Lost","Unknown","Play","Pause","Chapter","Source","of 108 places","Date of the photo not known","Previous event","Next event","Previous chapter","Next chapter","Previous cards","Next cards","Date not known","First sticker","Read the message","Cards"],ru:["По датам","Потеряны","Без номера","Пуск","Пауза","Глава","Источник","из 108 мест","Дата фото неизвестна","Предыдущее событие","Следующее событие","Предыдущая глава","Следующая глава","Предыдущие карточки","Следующие карточки","Дата неизвестна","Первый стикер","Открыть сообщение","Карточки"],da:["Tidslinje","Mistet","Ukendt","Start","Pause","Kapitel","Kilde","af 108 pladser","Ukendt fotodato","Forrige hændelse","Næste hændelse","Forrige kapitel","Næste kapitel","Forrige kort","Næste kort","Ukendt dato","Første klistermærke","Læs beskeden","Kort"]},te=3,qe=(e,n)=>e.cards.filter(r=>r.kind===n).sort((r,c)=>(r.day||"9999").localeCompare(c.day||"9999"));function Ir(e,n){let r=e.cards.find(m=>m.id===n)?.kind;if(!r)return"";let c=qe(e,r).findIndex(m=>m.id===n);return Lt(r)+"&page="+(Math.floor(c/te)+1)+"&card="+encodeURIComponent(n)}var sn=["platforms","letters","wait296","pair178","box223","again","missing","help"],jn=["raezores","pitch_bright","dragonslayer875","kobutsu","phoenix","dad3ank","zet","athelas","gsbase","tranceformation","aperson1","darkmatter","bhkr","man","neo","pex","lilalottee","theninjadefuse","colinfrick","kappa","panda","santi","heritage"];function Tn(e=[]){return[...sn.map(r=>e.find(c=>c.id===r)).filter(Boolean),...e.filter(r=>!sn.includes(r.id))]}var cn=e=>e.replace(/\sг\.$/,""),gt=(e,n,r,...c)=>t("button",{type:"button",class:e,"data-keep":n,onclick:r},c),ht=(e,n,r)=>({on:[e],node:n,quad:r}),pn=e=>`${e/st*100}%`,hn=(e,n,r=0)=>{let c=t("i",{class:e,"aria-hidden":!0});return c.style.left=pn(n),r&&c.style.setProperty("--rise",String(r)),c},ee=e=>`url("${new URL(Rt[e],document.baseURI)}")`;function Hn(e,n){let r=t("div",{class:"ht-rail"});for(let a=0;a<85;a++){let o=new Date(Date.UTC(2019,11+a,1)).toISOString().slice(0,10),i=o.endsWith("01-01"),l=hn(i?"ht-year":"ht-month",Pt(o));i&&l.append(o.slice(0,4)),r.append(l)}let c=[...e.values()].map(({n:a,place:o})=>{let i=hn("ht-notch",a);return i.dataset.place=o,r.append(i),{n:a,tick:i}}),m=t("output",{class:"ht-tag","aria-live":"off"}),p=t("span",{class:"ht-hand"}),d=t("input",{type:"range",min:"0",max:String(st),step:"1","data-keep":"hunt-day","aria-label":n});r.append(p,m,d);let h=t("div",{class:"ht-metal ht-track"},r);return new ResizeObserver(()=>{let a=r.clientWidth;if(!a)return;let o=[];for(let{n:i,tick:l}of c){let f=a*i/st,u=0;for(;o[u]!==void 0&&o[u]>f-2.5;)u++;o[u]=f,l.style.setProperty("--row",u)}r.style.setProperty("--rows",Math.max(o.length,3))}).observe(r),{track:h,input:d,paint(a,o){d.value=a,d.setAttribute("aria-valuetext",o),m.textContent=cn(o),m.classList.toggle("left",a>st*.55),r.style.setProperty("--day",pn(a));for(let i of c)i.tick.classList.toggle("past",i.n<=a)}}}function ne(e,n,r,c,m,p,d=!1){let h=e.map(({n:f,letter:u})=>{let s=c.get(f);return{n:f,letter:u,blank:d&&!s,found:s?[s.id]:[],symbol:s?.symbol==="."?"•":s?.symbol||""}}),a=n(h,null,{onCell:m,face:({n:f,symbol:u})=>t("span",{class:"ht-face","aria-hidden":!0,innerHTML:ft(c.get(f).number,u)})});a.classList.add("ht-grid");let o=h.map(({n:f,symbol:u})=>{let s=a.querySelector(`[data-cell="${f}"]`),w=c.get(f),L=u&&($e()==="symbols"?Ve(Kt[u],u):We[Kt[u]]);return L&&(s.style.cssText=Ke(L)),{key:s,n:f,event:w,paint:L}});r(h,a);for(let{key:f,n:u}of o){let s=f.closest(".ln-hold");if(p){let w=u-1,L=parseFloat(s.style.left),j=parseFloat(s.style.top),O=w%18>=9;s.style.left=`${L/2+(O?50:0)}%`,s.style.top=`${j-(O?8.098:0)+1.4}%`,s.style.width=`${parseFloat(s.style.width)/2}%`,s.style.height=`${parseFloat(s.style.height)*2}%`}}function i(f,u,s){a.classList.toggle("ht-dim",!!f);for(let w of o){let{key:L,event:j,n:O}=w,T=f?.get(O),b=T||j,F=L.closest(".ln-hold"),P=u?.get(O);if(F.classList.toggle("ht-lit",!!T),F.classList.toggle("ht-update",!!T&&s?.has(b.number)),!b||!P&&!w.stack&&b===(w.shown||j))continue;let G=L.querySelector(".ht-face");w.stack=P,P?.length>1?(G.replaceChildren(...P.map(x=>t("span",{class:s.has(x.number)?"ht-slip ht-later":"ht-slip",innerHTML:ft(x.id,x.symbol)}))),L.title=P.map(x=>X("sticker.one",{n:x.id})).join(", ")):(G.innerHTML=ft(b.id,b.symbol),L.title=X("stickers.cell.open",{n:b.id})),L.setAttribute("aria-label",L.title),w.shown=b}}let l=-1;return{grid:a,highlight:i,paint(f,u){let s=0;for(let{key:w,n:L,event:j,paint:O}of o){let T=j&&j.n<=f;if(T&&s++,l>=0&&(!j||T===j.n<=l))continue;let b=w.closest(".ln-hold");b.classList.toggle("lit",!!T),w.className=T?`cell known${Ze(O)}`:"cell empty",w.disabled=!T,w.title=T?X("stickers.cell.open",{n:j.id}):X("stickers.cell.empty",{n:L}),w.setAttribute("aria-label",w.title),T&&u&&!Dt()&&b.animate([{filter:"brightness(2.1)"},{filter:"brightness(1)"}],{duration:600,easing:"ease-out"})}return l=f,s}}}function ln(e,n,r,c,m){let p=n.find(h=>h.id===m)||n.find(h=>h.symbol)||n[0];function d(h){if(e.dataset.card===h.id)return;e.dataset.card=h.id;let a=h.symbol==="."?"•":h.symbol,o=a?Zt(a):t("span",{},"?");o.className="ht-mark "+(Kt[a]||"question"),e.replaceChildren(o),e.setAttribute("aria-label",h.title[c]+" · "+(a||"?"))}d(p);for(let[h,a]of r.entries()){let o=()=>d(n[r.findIndex(i=>i.matches(":focus, :hover"))]||p);a.addEventListener("pointermove",()=>d(n[h])),a.addEventListener("focus",()=>d(n[h])),a.addEventListener("pointerleave",o),a.addEventListener("blur",o)}}function ze(e){let n=Math.max(1,...e.map(r=>r.count));return t("ol",{class:"ht-bars"},e.map(({label:r,count:c})=>{let m=t("i",{"aria-hidden":!0});return m.style.setProperty("--share",String(c/n)),t("li",{},t("span",{},r),m,t("b",{},String(c)))}))}function Me(e,n,{board:r,grid:c,glass:m,track:p,info:d,eventBox:h,back:a,start:o,controls:i}){let l=u=>u.style.setProperty("--hardware",ee("office-stickers-back-dark"));for(let u of[p,h])l(u);if(n){let u=t("div",{class:"ht-small"},r,t("div",{class:"ht-wall"},c),p,d,t("div",{class:"ht-footer"},a,o,i));return l(u),u.style.setProperty("--red-room",ee("place-stickers-back-dark")),[{on:["hunt"],kind:"screen",window:(s,w)=>[0,0,s,w],node:u}]}let f=ht("lines",c);return e?[ht("sheet",r),f,ht("glass",m),ht("strip",p,[[914,p.classList.contains("ht-chart")?129:186],[1394,p.classList.contains("ht-chart")?129:186],[1394,292],[914,292]]),ht("glass",d,[[291,557],[864,557],[864,779],[291,779]]),ht("plate-1",a),ht("plate-2",o),ht("strip",i)]:[ht("slide",r),f,ht("words",d),ht("words",p,[[1128,768],[1935,725],[1935,801],[1128,852]]),ht("plate-1",a),ht("plate-2",o),ht("plate-3",i)]}var dn=()=>({en:"Overview",ru:"Обзор",da:"Overblik"})[Q()],Lt=e=>"#view=stickers&at=hunt&part="+e,Pn=()=>({en:["More about the hunt","Check a number",`Open the box.
A white sticker holds the black paper by the disc.
Leave the paper sealed.
Photograph the sign and number together.`],ru:["Ещё об охоте","К проверке номера",`Откройте коробку.
Чёрную бумагу у диска держит белый стикер.
Не разворачивайте бумагу.
Снимите знак и номер на одном фото.`],da:["Mere om jagten","Tjek et nummer",`Åbn æsken.
Et hvidt mærke holder papiret ved disken lukket.
Lad det sorte papir være lukket.
Tag ét foto af tegnet og nummeret.`]})[Q()];function An({page:e,given:n,data:r,cells:c,gridOf:m},{first:p,events:d},h,a){let{overview:o,sum:i}=r,l=Q(),u={photos:new Set(d.map(({number:L})=>L)).size,places:p.size+"/"+i.total,missing:i.total-p.size,lost:h.lost.length,unknown:h.unknown.length,reported:h.reported.length},s={photos:Lt("timeline"),places:"#view=stickers",missing:"#view=stickers&at=missing",lost:Lt("lost"),unknown:Lt("unknown"),reported:Lt("reported")},w=Object.entries(i.numbers_by_year).map(([L,j])=>({label:L,count:j}));return Ht(e,(L,j)=>{let O=L==="office",T=!Tt(),b=null;function F(g){if(g===b?.place){if(b.exact)return n.sticker(b.id);if(!b.match)return n.add("","",{kind:"sticker",number:b.id})}p.has(g)&&n.sticker(p.get(g).id)}let P=ne(c,m,j,p,F,T&&O,!0);P.paint(st,!1);let[G,x,B]=Pn(),K=t("p",{class:"ht-detail"},B),et=g=>{let{text:R}=o.items[g],I=xe(o,g,g==="places"?i.total:u[g],l),Z=t("a",{class:"ht-fact",href:s[g],"data-keep":"hunt-fact-"+g,"aria-description":R[l]},t("b",{},String(u[g])),t("span",{},I," ›"));return Z.title=R[l],Z},E=d.at(-1),A=gt("sp-hero","hunt-big",()=>F(b?.place||E.place)),v=t("div",{class:"rs-glass ht-glass"},A);function S(g){let R=g?.exact||g?.match,I=P.grid.querySelector(".hn-spot");if(I){I.classList.remove("hn-spot");let rt=I.querySelector(".cell");p.has(+rt.dataset.cell)||(rt.disabled=!0)}if(b=g,P.highlight(g?new Map(R?[[g.place,R]]:[]):null),g){let rt=P.grid.querySelector('[data-cell="'+g.place+'"]');rt.disabled=!1,rt.closest(".ln-hold").classList.add("hn-spot")}if(!O||T)return;let Z=g?R:E;A.setAttribute("aria-label",X("sticker.one",{n:Z?.id||g.id})),A.replaceChildren(Z?t("span",{class:"sp-flat",innerHTML:ft(Z.id,Z.symbol)}):t("span",{class:"hn-blank"},g.id))}S(null);let U=Je({given:n,first:p,events:d,light:S}),J=t("h2",{id:"page-title",tabIndex:-1},vt()),at=en(r);at.append(Jt(),Ft(r));let $=t("div",{class:"hn-notes",id:"hunt-notes",hidden:!0},at,t("nav",{class:"ht-facts","aria-label":dn()},["photos","lost","places","unknown","missing","reported"].map(et))),z=t("section",{class:"ht-board ht-overview hn-board"},t("div",{class:"ht-text"},J,U,$)),q=gt("hn-index","hunt-more",()=>_($.hidden),G," ›");q.setAttribute("aria-expanded","false"),q.setAttribute("aria-controls",$.id);function _(g){U.hidden=g,$.hidden=!g,J.textContent=g?G:vt(),q.setAttribute("aria-expanded",String(g)),q.textContent=g?"‹ "+x:G+" ›",(g?at.querySelector("a"):U.querySelector("input"))?.focus({preventScroll:!0})}let nt=g=>{!$.hidden&&g.key==="Escape"&&(g.preventDefault(),g.stopPropagation(),_(!1))};z.addEventListener("keydown",nt),q.addEventListener("keydown",nt);let D=t("div",{class:"ht-metal ht-intro"},K),V=t("div",{class:"ht-info ht-since hn-guide"},q,D),Y=ee("office-stickers-back-dark");z.style.setProperty("--hardware",Y),q.style.setProperty("--hardware",Y);let ut=t("div",{class:"ht-track ht-chart ht-metal"},t("strong",{},i.numbers_label[l]),ze(w)),k=St(()=>n.sticker(""),X("stickers.all")),C=yt("hunt-search",Lt("search"),a.search),M=yt("hunt-timeline",Lt("timeline"),"▶ ",a.timeline," ›");return M.classList.add("ht-timeline"),Me(O,T,{board:z,grid:P.grid,glass:v,track:ut,info:V,eventBox:D,back:k,start:C,controls:M})})}function En({given:e,page:n,data:r,cells:c,gridOf:m},{first:p,events:d}){let h=Q(),a=r.people_title[h],o=r.people,{hunt:i,sticker:l}=e,f=i.mark()||jn[i.page()-1],u=o.find(w=>w.id===f)||o[Math.min(o.length,i.page())-1],s=["search","solve","document","attention"].filter(w=>r.roles?.[w]&&o.some(L=>L.role===w));return Ht(n,(w,L)=>{let j=w==="office",O=!Tt(),T=new Map,b=ne(c,m,L,p,Y,O&&j);b.paint(st,!1);let F=t("div",{class:"ht-person","aria-live":"polite"}),P=t("div",{class:"ht-roles",role:"group","aria-label":a},s.map(C=>gt("ht-tab","hunt-role-"+C,()=>A(C),r.roles[C][h]))),G=t("div",{class:"ht-text"},s.length?P:t("h2",{id:"page-title",tabIndex:-1},a),F),x=t("section",{class:"ht-board ht-people"},G),B=t("select",{"aria-label":a,"data-keep":"hunt-person",onchange:()=>ut(B.selectedIndex),onkeydown:C=>C.stopPropagation()}),K="",et=o,E=0;function A(C){K=K===C?"":C,et=K?o.filter(M=>M.role===K):o,B.replaceChildren(...et.map(({name:M,id:g})=>t("option",{value:g},M))),P.querySelectorAll("button").forEach((M,g)=>M.setAttribute("aria-pressed",String(s[g]===K))),ut(Math.max(0,et.indexOf(u)))}let v=t("div",{class:"ht-track ht-metal ht-choose"},B),S=St(()=>l("hunt"),r.overview.title[h]),U=yt("hunt-all",Lt("all"),r.full_title[h]),J=Yt("hunt-step-1",ve[h][13],()=>ut(E-1),"prev"),at=Yt("hunt-step1",ve[h][14],()=>ut(E+1),"next"),$=t("b"),z=t("div",{class:"ht-controls"},J,$,at),q=t("div",{class:"ht-numbers"}),_=t("div",{class:"ht-metal ht-intro"}),nt=t("div",{class:"ht-info ht-since ht-proof"},q,_),D=t("div",{class:"rs-glass ht-glass"}),V=t("p",{class:"ht-detail"},r.people_note[h]);function Y(C){let M=T.get(C);if(!M||M.length===1)return l((M?.[0]||p.get(C)).id);let g=gt("ht-open","hunt-pile-close",()=>{_.replaceChildren(V),b.grid.querySelector('[data-cell="'+C+'"]').focus()},"×");g.setAttribute("aria-label",X("card.close"));let R=M.map(({id:I})=>t("a",{class:"ht-open",href:"#view=stickers&at="+I,"aria-label":X("sticker.one",{n:I})},t("span",{innerHTML:ft(I)}),I," ›"));_.replaceChildren(t("div",{class:"ht-stack"},R,g)),R[0].focus({preventScroll:!0})}function ut(C){E=Math.max(0,Math.min(et.length-1,C));let M=et[E];u=M,P.querySelectorAll("button").forEach((W,lt)=>W.classList.toggle("ht-current",s[lt]===M.role));let g=ye(M).map(W=>d.find(lt=>lt.number===W)).filter(Boolean),R=new Set((M.updated||[]).filter(W=>!M.stickers.includes(W)));T.clear();for(let W of g)T.has(W.place)||T.set(W.place,[]),T.get(W.place).push(W);b.highlight(new Map([...T].map(([W,lt])=>[W,lt[0]])),T,R),J.disabled=E===0,at.disabled=E+1===et.length,$.textContent=E+1+" / "+et.length,B.selectedIndex=E;let I=M.text[h].split(/\n\s*\n/).map(W=>t("p",{},W)),Z=I.length>1,rt=Qt(M,!0);if(x.classList.toggle("ht-long",Z),F.replaceChildren(t("h3",s.length?{id:"page-title",tabIndex:-1}:{},M.name),...I),Z||F.append(rt),_.replaceChildren(Z?rt:V),g.length>3?q.replaceChildren(ke(g.length,h)):q.replaceChildren(...g.map(({id:W})=>t("a",{class:"ht-open",href:"#view=stickers&at="+W,"data-keep":"hunt-show-"+W,"aria-label":X("sticker.one",{n:W})},W," ›"))),M.role==="attention"?q.append(Jt()):g.length||q.append(vt()),j&&!O){let W=g[0];if(D.classList.toggle("none",!W),D.replaceChildren(),W){let lt=gt("sp-hero","hunt-big",()=>l(W.id),t("span",{class:"sp-flat",innerHTML:ft(W.id)}));lt.setAttribute("aria-label",X("sticker.one",{n:W.id})),D.append(lt)}}k(),i.set("","people",o.indexOf(M)+1,M.id)}function k(){if(!x.clientWidth)return;let C=Math.min(22,Math.floor(x.clientWidth/18));do if(G.style.fontSize=C+"px",G.scrollHeight<=x.clientHeight-(O?8:20)&&G.scrollWidth<=x.clientWidth)break;while(--C>=14)}return new ResizeObserver(k).observe(x),document.fonts.ready.then(k),A(""),Me(j,O,{board:x,grid:b.grid,glass:D,track:v,info:nt,eventBox:_,back:S,start:U,controls:z})})}function Or({given:e,page:n,data:r,cells:c,gridOf:m}){let{story:p,events:d,first:h,timeAt:a,dayAt:o}=an(r),i=Q(),l=ve[i],f=new Intl.DateTimeFormat(i==="en"?"en-GB":i,{timeZone:"UTC",day:"numeric",month:"short",year:"numeric"}),u=k=>k?f.format(new Date(k)):l[15],s=k=>k.id==="print"&&k.to?f.formatRange(new Date(k.from),new Date(k.to)):u(k.from),w=k=>k.includes("discord.com/")?l[17]:k.includes("github.com/")?{en:"Open in the team’s list",ru:"Открыть в списке команды",da:"Åbn i gruppens liste"}[i]:l[6],L=({link:k})=>k&&Ot(k,qt(k));function j(k,C,M){if(!C.length||M<=0)return;let g=C.map(R=>{let I=R.querySelector("p"),Z=Ue(R.title);return I.replaceChildren(...ce(Z)),{p:I,lines:Z}});for(;k.scrollHeight>M;){let R=g.filter(I=>I.lines.length>1).sort((I,Z)=>Z.p.offsetHeight-I.p.offsetHeight)[0];if(!R)break;R.lines.pop(),R.p.replaceChildren(...ce(R.lines)," …")}}let O=k=>{let C=k.link?Ot(k.link,""):t("article");C.className="ht-entry",C.dataset.card=k.id,C.title=k.text[i],k.id===b.mark()&&C.setAttribute("aria-current","true"),k.link&&C.append(t("span",{class:"ht-card-link",title:w(k.link)},qt(k.link)));let M=r.status_labels?.[k.status]?.[i],g=/^[LU]\d+$/.test(k.id)?k.id:"",R=k.day&&t("time",{dateTime:k.day},cn(u(k.day))),I=[g,R,M&&t("strong",{class:"ht-status"},M)].filter(Boolean);return C.append(t("h3",{},I.length&&t("span",{class:"ht-origin"},I.flatMap((Z,rt)=>rt?[" · ",Z]:[Z])),k.title[i]),t("p",{},k.text[i])),C},{sticker:T,hunt:b}=e,F={timeline:l[0]};r.search?.length&&(F.search=r.search_title[i]),F.lost=l[1],F.unknown=l[2];let P={lost:qe(r,"lost"),unknown:qe(r,"unknown"),search:Tn(r.search),reported:r.reported||[]};if(b.part()==="people"&&r.people?.length)return En({given:e,page:n,data:r,cells:c,gridOf:m},{first:h,events:d});if(b.part()==="all"&&r.full?.length||b.part()==="credits"&&r.credits?.items?.length)return nn({given:e,page:n,data:r,cells:c,gridOf:m,first:h,wall:ne,platformBars:ze,graphic:ee,modes:F,stamp:u,chapterDate:s});if(!b.part()&&!b.day()&&r.overview)return An({given:e,page:n,data:r,cells:c,gridOf:m},{first:h,events:d},P,F);let x=b.part()==="reported"&&P.reported.length?"reported":Object.hasOwn(F,b.part())?b.part():"timeline",B=()=>x==="search"?1:te,K=Math.ceil((P[x]?.length||1)/B()),et=x==="search"?P.search.findIndex(k=>k.id===b.mark()):-1,E=et>=0?et:(Math.min(b.page(),K)-1)*B(),A=Pt(rn(b.day())?b.day():p[0].from),v=-1,S=!1,U=0;function J(){x==="timeline"?b.set(At(A),"timeline"):x==="search"?b.set("",x,E+1,P.search[E].id):b.set("",x,E/B()+1)}(x==="search"||x!=="timeline"&&b.page()>K)&&J();let at=()=>d.findLastIndex(k=>k.n<=A),$=()=>p.findLastIndex(k=>k.n<=A),z,q;function _(k=!0){cancelAnimationFrame(U),S=!1,k&&J()}function nt(k,C=-1,M=!0){_(!1),A=Math.max(0,Math.min(k,st)),v=C,M&&b.set(At(A),"timeline"),z()}function D(){if(S){_(),z();return}A===st&&nt(0);let k=performance.now()-a(A);S=!0,v=-1,z();let C=0,M=g=>{if(!q.isConnected||n.hidden||n.dataset.spot!=="stickers/hunt")return _(!1);if(document.hidden||Dt()){_(),z();return}let R=o(Math.max(0,g-k));R!==A&&(A=R,A>=st?_():g-C>=420&&(b.set(At(A),"timeline"),C=g),z()),S&&(U=requestAnimationFrame(M))};U=requestAnimationFrame(M)}function V(k){_(),T(k)}function Y(k,C=0){_(!1),x=k,E=C,J(),z()}function ut(k,C){let M=k==="office",g=!Tt(),R=null,I=t("nav",{class:"ht-years","aria-label":l[0],hidden:!0}),Z="",rt=()=>v>=0?v:at(),lt=ne(c,m,C,h,y=>{if(x!=="timeline")return V((R?.get(y)||h.get(y)).id);let N=rt(),pt=d[N]?.place===y?d[N]:d.findLast(it=>it.place===y&&it.n<=A);pt&&V(pt.id)},g&&M),{input:Et,track:Ct,paint:mn}=Hn(h,l[0]);Ct.append(I);let Le=y=>nt(+Et.value,-1,y);Et.addEventListener("pointerdown",()=>{_(),z()}),Et.addEventListener("input",()=>Le(!1)),Et.addEventListener("change",()=>Le(!0)),Et.addEventListener("keydown",y=>{(y.key.startsWith("Arrow")||["Home","End"].includes(y.key))&&y.stopPropagation()});let re=Object.entries(F).map(([y,N])=>gt("ht-tab","hunt-"+y,()=>Y(y),N)),bt=t("div",{class:"ht-body"}),wt=t("div",{class:"ht-text"},t("h2",{id:"page-title",tabIndex:-1},vt()),t("nav",{class:"ht-tabs","aria-label":vt()},re),bt);q=t("section",{class:"ht-board"},wt);let Se=t("strong",{class:"ht-count"}),xt=t("div",{class:"ht-event ht-metal"}),ae=t("div",{class:"ht-info"},Se,xt),fn=r.overview?St(()=>V("hunt"),dn()):St(()=>V(""),X("stickers.all")),Bt=yt("hunt-play",()=>x==="timeline"?D():Y("timeline"),l[3]),Ce=t("div",{class:"ht-controls"}),gn=y=>{x==="timeline"?nt(p[$()+y].n):Y(x,E+y*B())},je=y=>{let N=rt()+y;d[N]&&nt(d[N].n,N)},Te=(y,N)=>[-1,1].map((pt,it)=>Yt("hunt-"+y+pt,"",()=>N(pt),it?"next":"prev")),[ie,oe]=Te("step",gn),He=t("b");Ce.append(ie,He,oe);let[Nt,Ut]=Te("event",je),Wt=gt("ht-pick","hunt-number",()=>rt()<0?je(1):V(d[rt()].id));xt.append(Nt,Wt,Ut);let se=t("div",{class:"rs-glass ht-glass"}),$t=gt("sp-hero","hunt-big",()=>x==="search"?V(R.values().next().value.id):Wt.click()),Pe=t("span",{class:"sp-flat"});$t.append(Pe);let Vt=t("div",{class:"ht-paper",role:"img",hidden:!0});se.append($t,Vt);let he=()=>{if(!q.clientHeight)return;let y=bt.querySelector("article.ht-chapter");if(y||bt.querySelector(".ht-entry .ht-origin")){wt.style.fontSize=Math.min(22,Math.max(14,Math.floor(q.clientWidth/24)))+"px";let pt=y?wt.firstElementChild.offsetHeight+2*parseFloat(getComputedStyle(wt).rowGap):0,it=q.clientHeight-re[0].parentElement.offsetHeight-pt-(g?10:22);j(bt,[...bt.children],it),j(xt,[...xt.querySelectorAll(".ht-entry")],xt.clientHeight);return}let N=Math.min(22,Math.max(14,Math.floor(q.clientWidth/24)));do if(wt.style.fontSize=N+"px",wt.scrollHeight<=q.clientHeight&&wt.scrollWidth<=q.clientWidth)break;while(--N>=14)};new ResizeObserver(he).observe(q),document.fonts.ready.then(he);let Ae=matchMedia("(prefers-reduced-motion: reduce)"),le=()=>{Dt()&&S&&_(),z()},Ee=new MutationObserver(le);Ae.addEventListener("change",le);let Re=new MutationObserver(()=>{wt.isConnected||(Ae.removeEventListener("change",le),Ee.disconnect(),Re.disconnect())});Ee.observe(document.documentElement,{attributes:!0,attributeFilter:["data-motion"]}),Re.observe(n,{childList:!0,subtree:!0});let un=y=>t("div",{class:"ht-numbers"},y.map(N=>gt("ht-open","hunt-show-"+N.id,()=>V(N.id),X("sticker.one",{n:N.id})," ›")));function bn(y){let N=y.stickers.map(ct=>d.find(dt=>dt.number===ct)).filter(Boolean);R=new Map(N.map(ct=>[ct.place,ct])),lt.highlight(R);let pt=O(y);bt.replaceChildren(pt);let it={en:"Numbers with photos",ru:"Номера с фото",da:"Numre med foto"}[i],kt=N.length?un(N):t("div",{class:"ht-totals"},t("span",{},it," · ",String(r.sum.photos)),t("span",{},r.sum.places+" "+l[7]));if(y.id==="help"&&(kt=be(e)),y.bars?.length){let ct={en:["Platforms","Sticker numbers"],ru:["Площадки","Номера стикеров"],da:["Platforme","Mærkenumre"]}[i];kt=t("div",{class:"ht-totals"},t("span",{},ct[0]," · ",String(y.bars.length)),t("span",{},ct[1]," · ",String(y.bars.reduce((dt,mt)=>dt+mt.count,0))))}xt.replaceChildren(kt),Ct.querySelector(".ht-bars")?.remove(),I.hidden=!!y.bars?.length,I.hidden?Ct.append(ze(y.bars)):I.replaceChildren(...P.search.map((ct,dt)=>{let mt=gt("ht-tab","hunt-card-"+ct.id,()=>Y("search",dt),String(dt+1));return mt.setAttribute("aria-label",mt.title=ct.title[i]),mt.setAttribute("aria-pressed",String(dt===E)),mt})),M&&!g&&!N.length&&ln(Vt,[y],[pt],i)}let De="",Ie="",Oe="";return z=()=>{let y=x==="timeline",N=x==="search",pt=lt.paint(y?A:st,S),it=P[x],kt=y?$():E/B(),ct=y?p.length:Math.ceil(it.length/B()),dt=x+"/"+kt,mt=y?rt():-1;if(De!==dt){if(De=dt,re.forEach(H=>H.setAttribute("aria-pressed",String(H.dataset.keep==="hunt-"+x))),bt.classList.toggle("ht-cards",!y),bt.classList.toggle("ht-search",N),Z!==x&&(Z==="search"&&(R=null,lt.highlight(null),Ct.querySelector(".ht-bars")?.remove()),Z=x,Ct.classList.toggle("by-year",!y),ae.classList.toggle("by-year",!y),ae.classList.toggle("ht-searching",N),I.hidden=y,!y&&!N)){let H=new Map;it.forEach(({day:tt},ot)=>{let jt=tt?.slice(0,4)||"?";H.has(jt)||H.set(jt,ot-ot%te)}),I.replaceChildren(...Array.from(H,([tt,ot])=>gt("ht-tab","hunt-year-"+tt,()=>Y(x,ot),tt)))}if(N)bn(it[E]);else if(y){let H=p[kt]||p[0],tt=H.who?.filter(ot=>!H.text[i].includes(ot)).join(", ");bt.replaceChildren(t("article",{class:"ht-chapter",title:H.text[i]},t("div",{class:"ht-line"},t("time",{},s(H)),L(H)),t("h3",{},H.title[i]),t("p",{},H.text[i]),tt&&t("div",{class:"ht-source"},tt)))}else{let H=it.slice(E,E+te),tt=H.map(O);bt.replaceChildren(...tt.slice(0,2)),xt.replaceChildren(tt[2]||t("span",{class:"ht-note"},r.sum.text[i])),M&&!g&&tt.length&&ln(Vt,H,tt,i,b.mark());for(let ot of I.children)ot.setAttribute("aria-pressed",String(H.some(({day:jt})=>(jt?.slice(0,4)||"?")===ot.textContent)))}ie.disabled=kt<1,oe.disabled=kt>=ct-1;for(let[H,tt]of[ie,oe].entries()){let ot=l[(y?11:13)+H];tt.title=ot,tt.setAttribute("aria-label",ot)}He.textContent=`${l[y?5:18]} ${Math.max(1,kt+1)} / ${ct}`,he()}Bt.disabled=y&&Dt();let _e=y?S?"Ⅱ "+l[4]:"▶ "+l[3]:l[0];Bt.textContent!==_e&&(Bt.firstChild.textContent=_e),y&&mn(A,u(At(A)));let xn=x==="reported"?r.overview.items.reported.label[i]:F[x],Fe=y?pt+" "+l[7]:xn+" · "+it.length;Fe!==Oe&&(Se.textContent=Oe=Fe);let Be=y?x+"/"+mt:dt;if(Be!==Ie){Ie=Be;let H=y?d[mt]:R?.values().next().value;if(y){let tt=H?X("sticker.one",{n:H.id}):l[16],ot=H&&[H.by,H.where].filter(Boolean).join(" · ");Nt.disabled=mt<=0,Ut.disabled=mt>=d.length-1;for(let[jt,Ne]of[Nt,Ut].entries())Ne.setAttribute("aria-label",Ne.title=l[9+jt]);xt.replaceChildren(Nt,Wt,Ut),Wt.replaceChildren(...[t("strong",{},tt," ›"),H&&t("span",{},u(H.day)),H&&t("span",{class:"ht-by"},ot,!H.dated&&" · "+l[8])].filter(Boolean))}M&&!g&&(se.classList.toggle("none",y&&!H),Vt.hidden=y||!!H,$t.hidden=!H,H&&(Pe.innerHTML=ft(H.id),$t.setAttribute("aria-label",X("sticker.one",{n:H.id}))))}},z(),Me(M,g,{board:q,grid:lt.grid,glass:se,track:Ct,info:ae,eventBox:xt,back:fn,start:Bt,controls:Ce})}return Ht(n,ut)}export{tn as a,Ir as b,Me as c,Or as d};
