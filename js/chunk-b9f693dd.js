import{_37_a as ne}from"./shared-dbed9fa2.js";import{_38_a as Bt,_38_b as an}from"./shared-dbed9fa2.js";import{a as Ht,c as At}from"./chunk-a9d284a5.js";import{_39_a as qt,_39_b as nn}from"./shared-dbed9fa2.js";import{_40_a as vt}from"./shared-dbed9fa2.js";import{_44_b as yt,_44_c as St,_44_d as ee}from"./shared-dbed9fa2.js";import{d as tn,e as en}from"./chunk-221e2be6.js";import{_46_c as _t}from"./shared-dbed9fa2.js";import{_20_b as gt}from"./app-dbed9fa2.js";import{_24_a as Qe}from"./app-dbed9fa2.js";import{_4_f as Dt,_4_g as de,_4_i as te}from"./app-dbed9fa2.js";import{_5_a as Nt,_5_d as Ze,_5_f as Xe,_5_p as Je}from"./app-dbed9fa2.js";import{_6_ga as Qt,_6_q as jt}from"./app-dbed9fa2.js";import{_11_l as It,_11_v as e}from"./app-dbed9fa2.js";import{_8_h as tt,_8_q as Rt,_8_w as W}from"./app-dbed9fa2.js";import{_13_g as Ot}from"./app-dbed9fa2.js";function Cn(t,{place:n,id:a,exact:s,match:h,highest:m,report:c}){return+a>m?{en:"The highest known number is "+m+`.
Check the number in your photo.`,ru:"Самый большой известный номер "+m+`.
Сверьте номер со снимком.`,da:"Det højeste kendte nummer er "+m+`.
Tjek nummeret på dit foto.`}[t]:c?{en:"Place "+n+" · "+c.id+` · Only reported.
A photo can confirm the sign.`,ru:"Место "+n+" · "+c.id+` · Только со слов.
Подтвердите знак на фото.`,da:"Plads "+n+" · "+c.id+` · Kun omtalt.
Et foto kan bekræfte tegnet.`}[t]:s?{en:"There is a photo of "+a+" at place "+n+`.
You can send a clearer photo.`,ru:"Фото №"+a+" уже есть на месте "+n+`.
Можно прислать более чёткий снимок.`,da:"Der er et foto af "+a+" på plads "+n+`.
Du kan sende et tydeligere foto.`}[t]:h?{en:"Sticker "+h.id+" shows the sign at place "+n+`.
Your photo can confirm it.`,ru:"На месте "+n+" уже есть знак со стикера "+h.id+`.
Ваше фото поможет его подтвердить.`,da:"Klistermærke "+h.id+" viser tegnet på plads "+n+`.
Dit foto kan bekræfte det.`}[t]:{en:"Place "+n+` is empty.
Your photo will fill it.`,ru:"Место "+n+` пустует.
Ваше фото его заполнит.`,da:"Plads "+n+` er tom.
Dit foto vil udfylde den.`}[t]}function rn({given:t,first:n,events:a,light:s,cells:h}){let m=tt(),c=an(m),d=Math.max(...a.map(g=>g.number)),o=t.hunt.mark(),r=e("input",{id:"hunt-number","data-keep":"hunt-check",type:"text",inputMode:"numeric",maxLength:4,autocomplete:"off",value:Bt(o)?Dt(+o):o.slice(0,12),placeholder:{en:"Number",da:"Nummer",ru:"Номер"}[m],"aria-describedby":"hunt-result"}),i=e("div",{id:"hunt-result",role:"status","aria-live":"polite",hidden:!0}),l=e("button",{type:"button",class:"hn-reset",hidden:!0,onclick:()=>{r.value="",z(),r.focus()}},c[5]),w=()=>{let g=Bt(r.value);if(!g&&r.value.trim()){z(),r.focus();return}t.add("","",{kind:"sticker",number:g?Dt(g):""})},p=e("form",{class:"hn-check",onsubmit:g=>{g.preventDefault(),w()}},e("div",{class:"hn-row"},e("label",{htmlFor:r.id},c[0]),r,l),i,ne(c[2],{type:"submit","data-keep":"hunt-photo"}),e("div",{class:"hn-links"},e("button",{type:"button",class:"hn-link","data-keep":"hunt-sighting",onclick:()=>t.add("","",{kind:"sighting"})},c[3]," ›"),e("button",{type:"button",class:"hn-link","data-keep":"hunt-theories",onclick:()=>t.go("theories")},W("theories.door")," ›"))),f=null;function z(){let g=r.value.trim(),v=Bt(g),L=v?{id:Dt(v),place:jt(v),exact:a.find(E=>E.number===v),match:n.get(jt(v)),report:h[jt(v)-1]?.report,highest:d}:null;r.setAttribute("aria-invalid",String(!!(g&&!v))),l.hidden=i.hidden=!g,i.textContent=L?Cn(m,L):g?c[4]:"",p.classList.toggle("hn-active",!!g);let k=document.activeElement===r,M=k&&globalThis.visualViewport?.height<globalThis.innerHeight*.8;f=k&&(M||g.length<3)?L:null,s(L,!f),t.hunt.set("","",1,L?.id||"")}return r.addEventListener("input",z),r.addEventListener("keydown",g=>{g.key==="Escape"&&r.value&&(g.stopPropagation(),g.preventDefault(),l.click())}),r.addEventListener("focus",()=>r.select()),r.addEventListener("blur",()=>{let g=Bt(r.value);g&&(r.value=Dt(g)),f&&s(f),f=null}),o&&z(),p}var on=`@layer parts{/* The extra routes share the board. The date and the document share the shelf. */\r
.ht-overview:has(.ht-more) .ht-text { gap: 1.6cqh; }\r
.ht-overview:has(.ht-more) h2 { font-size: min(9.5cqw,14.5cqh); }\r
.ht-overview:has(.ht-more) .ht-facts { row-gap: 1.6cqh; }\r
.ht-overview:has(.ht-more) .ht-facts b { font-size: min(11.7cqw,17cqh); }\r
.ht-overview:has(.ht-more) .ht-facts .ht-fact:nth-child(3) b { font-size: min(8.6cqw,13cqh); }\r
.ht-more, .ht-date { display: flex; justify-content: space-between; align-items: center; }\r
.ht-more { gap: 0.33em; font: 750 clamp(16px,min(5.7cqw,10cqh),30px)/1.16 var(--head); white-space: nowrap; }\r
.rm[data-style=office] .ht-more { font-size: clamp(16px,5.45cqw,29px); }\r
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
  .rm[data-room=stickers] .ht-years:has(> :nth-child(13)) .ht-tab { font-size: 17px; text-underline-offset: 0.12em; }\r
}\r
.ht-small .ht-searching .ht-numbers:has(> :nth-child(3)) { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); }\r
.ht-small .ht-searching .ht-numbers:has(> :nth-child(3)) .ht-open { white-space: normal; font-size: 18px; line-height: 1.35; }\r
.ht-small:has(.ht-years:not([hidden]) > :nth-child(13)) { grid-template-rows: minmax(0,1fr) min(36vw,21%) 88px 105px 44px; }\r
.ht-date .hr-document { font: 700 min(5.75cqw,18cqh)/1.1 var(--head); }\r
.ht-more a:not(.hr-document), .hr-guide a:not(.hr-document), .hr-links > a { color: inherit; text-decoration: underline; text-underline-offset: 0.13em; }\r
.ht-more a:not(.hr-document):hover, .hr-guide a:not(.hr-document):hover, .hr-links > a:hover { color: inherit; text-decoration-thickness: 0.115em; }\r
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
.hr-paper:focus-visible { outline: 2px solid #f2bf86; outline-offset: -3px; }\r
.hr-case::after { content: ''; position: absolute; inset: 6.8% var(--feed) 0 var(--year); z-index: 1; pointer-events: none;\r
  background: linear-gradient(#0e0908e0, transparent 0.9%),\r
    linear-gradient(90deg,#26100850,transparent 2.5% 97%,#26100866); }\r
.hr-run { position: relative; line-height: 1.42; font-family: var(--sans); font-size: clamp(17px,2.6cqw,23px);\r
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
.hr-piece .ht-bars { height: clamp(92px,17cqw,131px); gap: 0 0.6%; padding-top: 0.38em; font-size: clamp(15px,3.35cqw,22px); }\r
.hr-piece .ht-bars li { padding-bottom: 0.15em; }\r
.hr-piece[data-kind=intro] .ht-bars { grid-template-columns: repeat(8,minmax(0,1fr)); grid-template-rows: 1fr; }\r
.hr-piece[data-kind=intro] .ht-bars li { grid-template: 1em 1fr 1em / 1fr; gap: 2px; }\r
.hr-piece[data-kind=intro] .ht-bars span { grid-area: 3 / 1; justify-self: center; }\r
.hr-piece[data-kind=intro] .ht-bars b { grid-area: 1 / 1; }\r
.hr-piece[data-kind=intro] .ht-bars i { grid-area: 2 / 1; width: 44%; height: max(1.5px,calc(100% * var(--share))); place-self: end center; }\r
.hr-when, .hr-links { font: 700 max(14px,0.86em)/1.35 var(--sans); }\r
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
.hr-stamps .hr-sticker:hover svg { opacity: 1; }\r
.hr-stamps .hr-sticker.hr-blank { display: grid; place-items: center; color: #0b0705; background: #fffcf4d1; }\r
.hr-blank .sym { display: block; width: 54%; }\r
.hr-blank .sym svg { display: block; opacity: 1; fill: currentColor; }\r
.hr-piece[data-record=help] { padding-bottom: 1.6em; }\r
.hr-piece[data-record=help] .ht-open { display: block; margin-top: .52em; padding: 0; color: inherit; font: 750 1.4em/1.15 var(--head); }\r
.hr-stamps .hr-sticker:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }\r
\r
.hr-tabs, .hr-feed, .hr-foot { background: var(--hardware) 47.7% 89.3% / 547% 1610% no-repeat; }\r
.hr-tabs { grid-area: 2 / 1; display: grid; grid-template-rows: repeat(9,1fr); padding: 0.9em 0 1em; }\r
.hr-tabs button.hr-tab { position: relative; display: block; width: 100%; min-height: 0; border-radius: 0; border: 0; margin: 0;\r
  padding: 0; background: none; color: #e5c7ac; font: 700 clamp(19px,min(1.5vw,4cqh),30px)/1 var(--head);\r
  box-shadow: none; }\r
.hr-tabs button.hr-tab:hover, .hr-tabs button.hr-tab[aria-pressed=true] { color: #fff2d1; text-decoration: underline; text-underline-offset: 0.18em; }\r
.hr-tab[aria-pressed=true]::before { content: ''; position: absolute; width: 5px; height: 5px; inset: 49% auto auto 7%; border-radius: 50%; background: #ffc58d; box-shadow: 0 0 7px #ff8641; }\r
.hr-feed { grid-area: 2 / 3; display: grid; justify-content: center; padding: 2.2em 0 1em; }\r
.hr-slider { appearance: none; writing-mode: vertical-lr; direction: ltr; margin: 0; padding: 0; min-height: 0;\r
  width: var(--feed); height: 100%; border: none; border-radius: 0; background: linear-gradient(90deg,transparent 42%,#060505 42% 54%,#5a4b40 54% 56%,transparent 56%); cursor: grab; touch-action: none; }\r
.hr-slider::-webkit-slider-thumb { appearance: none; width: calc(var(--feed) * .78); height: 49px; border: 1px solid #372f27; border-radius: 3px; background: repeating-linear-gradient(#8a7561 0 3px,#d0b490 3px 5px,#574338 5px 7px); }\r
.hr-slider::-moz-range-thumb { width: calc(var(--feed) * .78); height: 49px; background: #b4987b; }\r
.hr-slider:active { cursor: grabbing; }\r
.hr-guide, .hr-legend, .hr-left { height: 100%; display: flex; align-items: start; justify-content: center; flex-direction: column; gap: .65em; font: 500 clamp(16px,1.19vw,24px)/1.33 var(--sans); padding: 0 5%; }\r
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
.hr-phone .hr-tabs .hr-tab { font-size: 17px; }\r
.hr-phone .hr-tab[aria-pressed=true]::before { width: 3px; height: 3px; left: 3px; }\r
.hr-phone .hr-run { font-size: 15px; line-height: 1.29; }\r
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
.hr-phone .hr-when, .hr-phone .hr-links { font-family: var(--head); font-size: 17px; }\r
\r
.ht-people .ht-text { gap: 0.6em; }\r
.ht-people .ht-text h2 { font-size: 1.4em; }\r
.ht-person { display: grid; gap: 0.36em; }\r
.ht-people .ht-person h3 { font: 800 2em/1 var(--head); }\r
.ht-people .hr-links { margin: 0; gap: .16em .88em; font: 700 max(17px,1.07em)/1.28 var(--head); }\r
.ht-choose { display: grid; align-items: center; }\r
.rm[data-room=stickers] .ht-choose select { box-shadow: none; min-width: 0; width: 100%; border: 0; min-height: 0; color: inherit; background: transparent; font: 750 clamp(19px,5cqw,28px)/1 var(--head); padding: 0; text-align: center; cursor: pointer; }\r
.ht-choose option { background: #201a16; color: #fff1dd; }\r
.ht-proof .ht-numbers { text-align: center; font: 700 clamp(16px,5.8cqw,26px)/1 var(--head); }\r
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
.ht-stack a.ht-open { display: grid; justify-items: center; gap: 4px; font-size: clamp(17px,5cqw,25px); }\r
.ht-stack svg { display: block; width: min(15cqw,40cqh); height: auto; }\r
.ht-small .ht-stack svg { width: 35px; }\r
.ht-small .ht-stack a.ht-open { font-size: 17px; }\r
.ht-people .ht-person .hr-links { gap: .12em .78em; }\r
.ht-people .ht-person:has(#page-title) { gap: .26em; }\r
.ht-people .ht-person #page-title { font-size: 1.86em; }\r
.ht-proof .ht-intro .hr-links { margin: 0; gap: .2em .85em; font: 700 clamp(17px,min(5cqw,16cqh),25px)/1.15 var(--head); }\r
.ht-proof .hr-links a { color: inherit; }\r
.ht-long .ht-person p { line-height: 1.16; }\r
.ht-small:has(.ht-long) { grid-template-rows: minmax(0,1fr) min(29vw,19%) 45px 100px 44px; }\r
.ht-small .ht-proof .ht-intro .hr-links { font-size: 17px; }\r
\r
.ht-overview .ht-more:has(> :nth-child(4)) { font-size: clamp(16px,4.75cqw,27px); }\r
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
}`;Qt("hunt-read",on);var Mt=t=>"#view=stickers&at=hunt&part="+t,sn="#view=people&list=stickers",ye=()=>({en:["People","Raezores’s notes","Source","Entries with photos","Scroll through the hunt","Year","Top"],ru:["Люди","Записки Raezores","Источник","Записи с фото","Прокрутить ленту","Год","Начало"],da:["Personer","Raezores’ noter","Kilde","Poster med foto","Rul gennem jagten","Årstal","Start"]})[tt()],zt=(t,n)=>e("a",{href:t==="people"?sn:Mt(t),"data-keep":"hunt-"+t},qt(Mt(t),n)),ae=()=>zt("channels",{en:"Channels",ru:"Каналы",da:"Kanaler"}[tt()]);function hn(t){if(!t.full?.length)return null;let n=t.search.find(a=>a.id==="help");return e("nav",{class:"ht-more"},zt("all",t.full_title[tt()]),t.people?.length&&zt("people",{en:"Who helped with the sticker hunt",ru:"Кто помог в охоте на стикеры",da:"Hvem hjalp med jagten på klistermærkerne"}[tt()]),n&&e("a",{href:Mt("search")+"&card=help","data-keep":"hunt-help"},qt(Mt("search"),n.title[tt()])),t.credits?.items?.length?zt("credits",t.credits.short[tt()]):null)}var we=t=>ne(W("stickers.panel.have"),{"data-keep":"hunt-send",onclick:()=>t.add("","",{kind:"sticker"})});function Ft(t){if(!t.research?.link)return null;let n=_t(t.research.link,qt(t.research.link,ye()[1]));return n.className="hr-document",n}var Tn={photos:["Sticker in a photo","Mærke med foto","стикер с фото","стикера с фото","стикеров с фото"],places:["Place with a sign","Plads med tegn","место со знаком","места со знаком","мест со знаком"],missing:["Place still empty","Tom plads","пустое место","пустых места","пустых мест"],lost:["Lost sticker","Mistet mærke","потерянный стикер","потерянных стикера","потерянных стикеров"],unknown:["Unknown sticker","Ukendt mærke","неизвестный стикер","неизвестных стикера","неизвестных стикеров"],reported:["Report without a photo","Melding uden foto","сообщение без фото","сообщения без фото","сообщений без фото"],years:["Year of searching","År med søgning","год поисков","года поисков","лет поисков"]};function ke(t,n,a,s){let h=new Intl.PluralRules(s).select(a),[m,c,d,o,r]=Tn[n];return s==="ru"?h==="one"?d:h==="few"?o:r:h==="one"?s==="da"?c:m:t.items[n].label[s]}function Pn(t,n){if(n==="da")return t+" "+(t===1?"klistermærke":"klistermærker")+" på væggen";if(n==="en")return t+(t===1?" sticker":" stickers")+" on the wall";let a=new Intl.PluralRules("ru").select(t);return t+" "+(a==="one"?"стикер":a==="few"?"стикера":"стикеров")+" на стене"}var ve=t=>[...new Set([...t.stickers,...t.updated||[]])];function Wt(t,n=!1){let a=[t.link,...t.links||[]].filter(Boolean);return e("div",{class:"hr-links"},a.length?nn(a,n):null)}function jn(t){let n=new Map;for(let[c,d]of Object.entries({chapter:t.chapters,search:t.search,record:t.records||[],person:t.people,research:t.research.cards,reported:t.reported,card:t.cards}))for(let o of d)n.set((o.kind||c)+"/"+o.id,o);let a=[{kind:"intro",mark:""}],s=new Set,h="";for(let{kind:c,year:d,id:o}of t.full){let r=n.get(c+"/"+o);if(!r)continue;let i=d?String(d):c==="person"?"people":c==="record"?"records":c,l=!s.has(i);l&&(h=i),s.add(i),(c!=="search"||o!=="help")&&a.push({kind:c,item:r,mark:h,first:l})}let m=n.get("search/help");return m&&a.push({kind:"search",item:m,mark:"help",first:!0}),a}function Hn({data:t,platformBars:n,stamp:a,chapterDate:s,given:h},m){let{kind:c,mark:d,first:o,item:r}=m,i=tt(),l=ye(),w=t.sum,p=C=>e("h3",{class:"hr-section"},C),f=e("article",{class:"hr-piece","data-kind":c});if(c==="intro"){let C=Object.entries(w.numbers_by_year).map(([I,K])=>({label:I,count:K}));return f.append(e("h2",{id:"hr-start"},vt()),e("p",{},t.overview.intro[i]),e("figure",{},e("figcaption",{},w.numbers_label[i]),n(C))),f}f.dataset.record=r.id,o&&d!=="help"&&(d==="research"?f.append(p(t.research.title[i]),Ft(t),e("p",{},t.research.text[i])):d==="people"?f.append(p(t.people_title[i]),e("p",{},t.people_note[i])):d==="records"?f.append(p(t.records_title[i])):d==="search"?f.append(p(t.search_title[i])):f.append(p(d)));let z=r.from||r.day,g={lost:t.overview.items.lost,unknown:t.overview.items.unknown,reported:t.overview.items.reported}[c],L=[(r.from?s(r):z&&a(z))?.replace(/\sг\.$/,""),g?.label[i],r.status&&t.status_labels[r.status][i]].filter(Boolean),k=[],M=c==="person"?ve(r):r.stickers||[],E=c==="person"&&M.length>3;for(let C of E?[]:M){let I=String(C).padStart(3,"0"),K=gt(I);K&&k.push(e("button",{class:"hr-sticker",type:"button","aria-label":W("sticker.one",{n:I}),"data-number":I,innerHTML:K,onclick:()=>h.sticker(I)}))}if(!k.length&&(c==="lost"||c==="unknown")){let C=r.symbol==="."?"•":r.symbol;k.push(e("span",{class:"hr-sticker hr-blank","aria-hidden":!0},C&&te(C)))}let F=/^\d{4}$/.test(d)?d:z?.slice(0,4);F&&!k.length&&(!o||d!==F)&&f.append(p(F));let y=e("div",{class:"hr-copy"},L.length>0&&e("div",{class:"hr-when"},L.join(" · ")),e("h4",{},r.name||r.title[i]),r.text[i].split(/\n\s*\n/).map(C=>e("p",{},C)),Wt(r));return k.length&&y.append(e("div",{class:"hr-stamps"},k)),E&&y.append(e("div",{class:"hr-links"},e("a",{href:Mt("people")+"&person="+encodeURIComponent(r.id)},qt(Mt("people"),Pn(M.length,i))))),r.bars?.length&&y.append(e("figure",{},e("figcaption",{},l[3]),n(r.bars))),d==="help"&&(y.append(we(h)),t.credits?.items?.length&&y.append(zt("credits",t.credits.title[i]))),f.append(y),f}function An(t){return[{mark:""},...t.items.map((n,a)=>({item:n,first:!0,mark:String(a+1).padStart(2,"0")}))]}function En({credits:t},{item:n,mark:a}){let s=tt();if(n)return e("article",{class:"hr-piece","data-record":n.id},e("h4",{},a,"  ",n.title[s]),e("p",{},n.text[s]),Wt(n));let h=e("button",{class:"ht-open",type:"button","aria-live":"polite","data-keep":"hunt-copy",onclick:()=>Qe(t.line,h)},W("card.copy")),m=e("p",{class:"hr-line",lang:"en"});for(let c of t.line.split(/(?<=[^:/]\/)/))m.append(c,e("wbr"));return e("article",{class:"hr-piece","data-kind":"intro"},e("h2",{},t.title[s]),e("p",{},t.intro[s]),m,e("div",{class:"hr-actions"},h,ae()))}function On({paper:t,run:n,slider:a,tabs:s,rows:h,given:m,make:c,page:d,head:o}){let r=m.hunt.part()==="credits",i=new Map([["",0]]);h.forEach((q,R)=>{q.first&&i.set(q.mark,R)});let l=new Map,w=[0],p=[],f=0,z=-1,g=0,v=0,L=m.hunt.mark(),k=0,M=null,E=()=>{for(let q=0;q<h.length;q++)w[q+1]=w[q]+p[q];n.style.height=w.at(-1)+"px"},F=q=>{let R=0,U=h.length;for(;R+1<U;){let et=R+U>>1;w[et]<=q?R=et:U=et}return R},y=q=>{let R=c(h[q]);return l.set(q,R),n.insertBefore(R,l.get(q+1)||null),R},C=q=>{for(let R of s.children)R.setAttribute("aria-pressed",String(q===R.value));if(r)for(let[R,U]of l)U.setAttribute("aria-current",String(h[R].mark===q));else q!==L&&m.hunt.part()==="all"&&m.hunt.set("","all",1,q);L=q};function I(){if(f=0,!t.clientHeight||!t.clientWidth)return;let q=z<0?L==="help":t.scrollTop+t.clientHeight>=n.clientHeight-1,R=t.clientWidth!==g||t.clientHeight!==v,U=z<0?i.get(L)||0:F(t.scrollTop+.5),et=z<0?0:t.scrollTop-w[U];if(R){g=t.clientWidth,v=t.clientHeight;let H=parseFloat(getComputedStyle(n).lineHeight);for(let V=0;V<h.length;V++){let it=h[V],b=it.item?.text[tt()].length||200;p[V]=Math.ceil(H*(5+Math.ceil(b/(g/(H*.47))))+(it.first?66:0)+(it.item?.stickers?.length?95:0))}E()}z=r?0:Math.max(0,U-1);let ht=w[U]+et,D=U;for(;D<h.length&&w[D]<ht+v;)D++;D=r?h.length:Math.min(h.length,D+1);for(let[H,V]of l)(H<z||H>=D)&&(V.remove(),l.delete(H));for(let H=D-1;H>=z;H--)l.has(H)||y(H);if(R){let H=o.querySelector(".hr-roller").getBoundingClientRect().bottom,V=Math.max(0,H-t.getBoundingClientRect().top),it=getComputedStyle(l.get(U));k=V+parseFloat(it.paddingBottom)+parseFloat(it.lineHeight)}let S=!1;for(let[H,V]of l){let it=V.offsetHeight;it!==p[H]&&(p[H]=it,S=!0)}S&&E();for(let[H,V]of l)V.style.top=w[H]+"px";let T=Math.max(0,n.clientHeight-v);if(S||R){let H=q?T:w[U]+et;Math.abs(t.scrollTop-H)>.5&&(t.scrollTop=H)}let B=t.scrollTop;a.max=Math.max(1,T),a.value=B,M&&Math.abs(B-M.top)>1&&(M=null);let ct=T-B<=1&&i.has("help")?"help":h[F(B+k)].mark;C(M?.key??ct),(w[D]<B+v-1||w[z]>B+1)&&K()}function K(){f||(f=requestAnimationFrame(I))}function $(q){t.scrollTop=w[i.get(q)]||0,r&&(M={key:q,top:t.scrollTop}),I()}s.addEventListener("click",({target:q})=>{let R=q.closest("button");R&&$(R.value)}),a.addEventListener("input",()=>{t.scrollTop=Number(a.value)}),t.addEventListener("scroll",K,{passive:!0}),t.addEventListener("keydown",q=>{let R={ArrowDown:55,ArrowUp:-55,PageDown:v*.86,PageUp:-v*.86,Home:-1/0,End:1/0}[q.key];R!=null&&(q.stopPropagation(),q.preventDefault(),t.scrollTop=Math.min(n.clientHeight,Math.max(0,t.scrollTop+R)))}),a.addEventListener("keydown",q=>{["PageDown","PageUp"].includes(q.key)&&(q.preventDefault(),t.scrollTop+=q.key==="PageDown"?v*.86:-v*.86),q.stopPropagation()});let j=new ResizeObserver(K);j.observe(t);let G=new MutationObserver(()=>{t.isConnected||(j.disconnect(),G.disconnect(),cancelAnimationFrame(f))});G.observe(d,{childList:!0,subtree:!0}),document.fonts.ready.then(K)}function Rn(){let t=Array.from({length:31},(a,s)=>'<path d="M'+(181+s*11)+' 18v17" stroke="#141212" stroke-width="5"/>').join(""),n=[32,115,891,968].map(a=>'<g transform="translate('+a+' 27)"><circle r="7" fill="#131011"/><circle r="5" fill="#544742"/><path d="M-3 3L3 -3" stroke="#141213" stroke-width="2"/></g>').join("");return e("div",{class:"hr-head","aria-hidden":!0,innerHTML:`<svg viewBox="0 0 1000 100" preserveAspectRatio="none" width="100%" height="100%">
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
  </svg>`})}function ln(t){let{data:n,page:a,cells:s,gridOf:h,first:m,wall:c,given:d,graphic:o,modes:r}=t,i=tt(),l=ye(),w=d.hunt.part()==="credits"?n.credits:null,p=w?An(w):jn(n);return At(a,(f,z)=>{let g=!Ht(),v=f==="office",L=St(()=>d.sticker("hunt"),n.overview.title[i]),k=yt("hunt-people",sn,l[0]),M=w?w.title[i]:n.full_title[i],E=e("div",{class:"hr-run"}),F=e("div",{class:"hr-paper",tabIndex:0,role:"region","aria-label":M},E),y=e("input",{class:"hr-slider",type:"range",min:0,max:1e3,value:0,"aria-label":l[4],"aria-orientation":"vertical"}),C=(S,T)=>e("button",{type:"button",class:"hr-tab",value:S,"data-keep":"hunt-go-"+S},T),I=e("nav",{class:"hr-tabs","aria-label":w?M:l[5]},C("",l[6]));for(let{first:S,mark:T,item:B}of p){if(!S||!w&&!/^\d{4}$/.test(T))continue;let ct=C(T,T);w&&(ct.title=B.title[i],ct.setAttribute("aria-label",T+" "+ct.title)),I.append(ct)}let K=Rn(),$=e("div",{class:"hr-case"},K,I,F,e("div",{class:"hr-feed"},y)),j=e("div",{class:w?"hr-machine hr-credits":"hr-machine"},$),G=(S,T,B)=>({on:[S],node:T,quad:B}),q={on:["printer"],kind:"screen",window:(S,T)=>[0,0,S,T],node:j};j.style.setProperty("--hardware",o("office-stickers-back-dark")),j.style.setProperty("--paper",o("office-stickers-paper-dark")),j.style.setProperty("--roller-strap",o("place-map-strap")),On({paper:F,run:E,slider:y,tabs:I,rows:p,given:d,head:K,make:S=>w?En(n,S):Hn(t,S),page:a});let U=e("h1",{id:"page-title",tabIndex:-1},M);if(g)return j.classList.add("hr-phone"),j.style.setProperty("--room-photo",o(v?"office-stickers-back-dark":"place-stickers-back-dark")),j.append(e("div",{class:"hr-foot"},L,U,k)),[q];let et=c(s,h,z,m,S=>d.sticker(m.get(S).id),!1);et.paint(1/0,!1);let ht=e("section",{class:"hr-guide"},U);if(w)for(let{mark:S,item:T}of p.slice(1))ht.append(e("button",{type:"button",class:"ht-open",onclick:()=>I.children[Number(S)].click()},S,"  ",T.title[i]));else ht.append(e("p",{},n.research.text[i]),Ft(n),zt("people",n.people_title[i]));let D=[G("lines",et.grid),G("plate-1",L)];if(v){let S=n.arrivals[0],T=e("div",{class:"rs-glass ht-glass"},e("button",{class:"sp-hero",type:"button","aria-label":W("sticker.one",{n:S.number}),onclick:()=>d.sticker(String(S.number).padStart(3,"0"))},e("span",{class:"sp-flat",innerHTML:gt(S.number)})));D.push(G("glass",T,[[298,155],[669,155],[669,526],[298,526]]),G("glass",e("div",{class:"hr-left"},U,w?zt("all",n.full_title[i]):Ft(n)),[[291,557],[680,557],[680,749],[291,749]]))}else{let S=w?yt("hunt-all",Mt("all"),n.full_title[i]):yt("hunt-timeline",Mt("timeline"),r.timeline);D.push(G("slide",ht),G("plate-2",S,[[653,793],[880,780],[880,827],[653,841]]));let T=w?e("div",{class:"hr-legend"},e("b",{},zt("people",n.people_title[i])),e("span",{},n.people_note[i])):e("div",{class:"hr-legend"},e("b",{},n.sum.photos+" "+ke(n.overview,"photos",n.sum.photos,i).toLowerCase()),e("span",{},n.sum.text[i]));D.push(G("words",T))}return[...D,q]})}var qe=Date.UTC(2019,11,1),st=(Date.UTC(2026,11,31)-qe)/864e5,Et=t=>new Date(qe+t*864e5).toISOString().slice(0,10),Tt=t=>Math.round((Date.parse(t)-qe)/864e5),ze=t=>{let n=Tt(t);return n>=0&&n<=st&&t===Et(n)};function cn({arrivals:t,chapters:n}){let a=t.map(o=>({...o,n:Tt(o.day),id:String(o.number).padStart(3,"0")})).sort((o,r)=>o.n-r.n),s=new Map;for(let o of a)s.has(o.place)||s.set(o.place,o);let h=n.map(o=>({...o,n:Tt(o.from)})).sort((o,r)=>o.n-r.n),m=[...new Set([0,...a.map(({n:o})=>o),...h.map(({n:o})=>o),st])].sort((o,r)=>o-r),c=m.map((o,r)=>3e4*(.3*o/st+.7*r/(m.length-1)));function d(o,r,i){let l=r.findIndex(w=>w>o);return l<0?i.at(-1):i[l-1]+(i[l]-i[l-1])*(o-r[l-1])/(r[l]-r[l-1])}return{first:s,events:a,story:h,timeAt:o=>d(o,m,c),dayAt:o=>Math.floor(d(o,c,m))}}var pn=`@layer parts{/* The heading and the story use the same board as the other sticker pages. */\r
.ht-board, .ht-info, .ht-controls, .ht-track { height: 100%; }\r
.ht-board { container-type: size; }\r
.ht-text { display: flex; flex-direction: column; justify-content: center; height: 100%; padding: 0 3%; gap: 0.35em; font-family: var(--sans); line-height: 1.21; }\r
.ht-text :is(h2,h3,p) { margin: 0; color: inherit; }\r
.ht-text h2 { font: 800 2.12em/1 var(--head); }\r
.ht-text h3 { font: 750 1.51em/1.04 var(--head); }\r
.ht-text p { font: inherit; line-height: 1.27; }\r
.ht-tabs, .ht-source, .ht-line { display: flex; align-items: baseline; gap: 0.4em; justify-content: space-between; }\r
.ht-text .ht-line a, .ht-text a.plain { color: inherit; white-space: nowrap; font-weight: 650; text-underline-offset: 0.16em; text-decoration: underline; }\r
.ht-tab, .ht-pick { background: none; color: inherit; border: 0; min-height: 0; padding: 0; border-radius: 0; }\r
.rm[data-room=stickers] .ht-tabs .ht-tab[aria-pressed] { background: none; box-shadow: none; color: inherit; font: 650 1em/1.65 var(--sans); }\r
.rm[data-room=stickers] .ht-tabs:has(> :nth-child(4)) .ht-tab[aria-pressed] { font: 700 clamp(16px, 5.8cqw, 25px)/1.45 var(--head); white-space: nowrap; }\r
.ht-tab:is([aria-pressed=true],:hover) { text-decoration: underline; text-decoration-thickness: 0.12em; text-underline-offset: 0.3em; }\r
.ht-body { display: grid; gap: 0.55em; }\r
.ht-text[data-tight] { gap: 0.15em; }\r
.ht-text[data-tight] h2 { font-size: 1.5em; }\r
.ht-text[data-tight] .ht-chapter { gap: 0.1em; }\r
.ht-text[data-tight] .ht-chapter p { line-height: 1.16; }\r
.ht-text[data-tight] .ht-chapter h3 { font-size: 1.25em; }\r
.ht-text[data-tight="2"] h2 { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }\r
.ht-body article { display: grid; gap: 0.23em; }\r
.ht-body time, .ht-source, .ht-line a { font-size: max(14px, 0.86em); line-height: 1.22; }\r
.ht-body time { font-weight: 600; }\r
.ht-source span { font-weight: 550; }\r
.ht-text:has(.ht-cards) { gap: 0.2em; }\r
.ht-entry { display: block; white-space: normal; color: inherit; text-align: left; font: inherit; text-decoration: none; line-height: 1.16; }\r
.ht-entry:hover { color: inherit; }\r
.ht-entry h3, .ht-entry p { margin: 0; color: inherit; }\r
.ht-entry h3, .ht-text .ht-entry h3 { font: 750 clamp(15px, 5.65cqw, 1.24em)/1.1 var(--head); }\r
.ht-entry h3 time { display: inline-block; white-space: nowrap; font: inherit; font-weight: 550; }\r
.ht-entry p { font: inherit; }\r
.ht-card-link { float: right; display: flex; margin: 0 0 .2em .48em; }\r
#page .rm .ht-line a:has(.source-tag) { display: inline-flex; text-decoration: none; }\r
.ht-text .ht-line:has(.source-tag) { align-items: center; }\r
.ht-track.by-year .ht-rail { display: none; }\r
.ht-years:not([hidden]) { display: flex; height: 100%; justify-content: space-around; align-items: stretch; }\r
.rm[data-room=stickers] .ht-years .ht-tab { flex: 1; min-height: 0; background: none; color: inherit; box-shadow: none; font: 700 clamp(16px, 5.2cqw, 26px)/1 var(--head); }\r
.ht-info.by-year { grid-template-rows: 18% 82%; padding-inline: 1.5%; }\r
.ht-info.by-year .ht-count { font-size: min(6.5cqw, 17cqh); padding-inline-start: 2%; }\r
.ht-info.by-year .ht-event { display: grid; grid-template-columns: 1fr; padding: 0 4%; font: 500 clamp(14px, 3.4cqw, 19px)/1.13 var(--sans); }\r
.ht-info.by-year .ht-entry { grid-column: 1 / -1; }\r
.ht-info.by-year .ht-event:has(.ht-note) { padding-inline: 3%; }\r
.ht-body .ht-entry p { line-height: 1.16; }\r
.ht-small .ht-text .ht-entry h3 { font-size: 1.2em; }\r
.ht-small .ht-text .ht-entry p { line-height: 1.12; }\r
.ht-small .ht-entry .ht-card-link { min-height: 44px; }\r
.ht-small .ht-entry p { padding-bottom: 2px; }\r
@container (height < 285px) {\r
  .ht-text:has(.ht-cards) .ht-tabs .ht-tab { line-height: 1.52; min-height: 24px; }\r
  .ht-text:has(.ht-cards) .ht-body { gap: 0.28em; }\r
  .ht-text:has(.ht-status) { gap: 0.05em; }\r
}\r
.ht-text:has(.ht-cards) h2 { font-size: 1.75em; }\r
.ht-body.ht-cards { gap: 0.5em; }\r
.ht-text > .ht-body:is(.ht-cards, :has(.ht-chapter)) { min-height: 0; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; padding-block: 2px; }\r
.ht-text:has(.ht-cards, .ht-chapter) > :is(h2, nav) { flex-shrink: 0; }\r
.ht-event:has(.ht-entry) { overflow-y: auto; align-content: safe center; scrollbar-width: thin; }\r
.rm[data-style=place] .ht-body time { color: #ffc7af; }\r
.rm .ht-text button:focus-visible, .rm .ht-pick:focus-visible { outline: 2px solid currentColor; outline-offset: 1px; }\r
.ht-grid .ln-hold:not(.lit) :is(.ht-face,.ln-paper) { display: none; }\r
.ht-grid .ht-face { position: absolute; inset: 0; display: grid; align-items: center; mix-blend-mode: multiply; }\r
.ht-face svg { display: block; width: 100%; height: auto; }\r
.ht-grid .cell:disabled { opacity: 1; cursor: default; }\r
.ht-grid .ln-hold:not(.lit):hover { scale: 1; }\r
\r
/* A strip of black metal and the punched paper tag from the desk. Crop the\r
   original hardware before the room projects the ruler onto the skirting. */\r
.ht-metal { background: var(--hardware) 47.7% 89.3% / 547% 1610% no-repeat; color: #fff0df; }\r
.ht-info { display: grid; grid-template-rows: 41% 55%; align-content: space-between; padding: 0 3%; container-type: size; }\r
.ht-count { display: flex; align-items: center; font: 800 clamp(28px, 8.1cqw, 56px)/1 var(--head); }\r
.ht-event, .ht-controls { display: grid; align-items: center; grid-template-columns: 11% 1fr 11%; text-align: center; }\r
.ht-event { padding: 1% 2%; }\r
.ht-controls { grid-template-columns: 21% 1fr 21%; font: 750 clamp(17px, calc(var(--h) * 0.47), 25px)/1 var(--head); white-space: nowrap; }\r
.ht-controls .pl, .ht-event .pl { padding: 0 !important; place-content: center; color: inherit; }\r
:is(.ht-controls,.ht-event) .pl svg { display: block; width: clamp(28px, 2.1vw, 46px); height: 30px; stroke: currentColor; fill: none; stroke-width: 6; }\r
:is(.ht-controls,.ht-event) .pl:disabled { opacity: 0.32; cursor: default; }\r
.ht-pick { display: flex; height: 100%; flex-wrap: wrap; gap: 0 0.7em; align-items: center; align-content: center; justify-content: center; font: 500 clamp(14px, 3.25cqw, 21px)/1.12 var(--sans); }\r
.ht-pick strong { font: 750 1.65em/1.06 var(--head); }\r
.ht-pick:hover strong { text-decoration: underline; }\r
.ht-by { width: 100%; }\r
.ht-note { grid-column: 1 / -1; font: 500 clamp(14px, 3.1cqw, 19px)/1.23 var(--sans); padding-inline: 3%; }\r
.ht-glass.none { background: none; }\r
.ht-glass .sp-hero[hidden] { display: none; }\r
.ht-paper:not([hidden]) { display: grid; place-items: center; height: 100%; color: #000; mix-blend-mode: multiply; }\r
.ht-mark { display: block; width: 52%; }\r
.ht-mark svg { display: block; width: 100%; fill: currentColor; }\r
.ht-mark.dash { width: 56%; }\r
.ht-mark.dot { width: 41%; }\r
.ht-mark.question { width: auto; font: 650 calc(var(--h) * 0.5)/1 var(--sans); }\r
\r
/* Calendar marks remain linear, including the years with no new position. */\r
.ht-track { position: relative; container-type: size; padding-inline: 4%; }\r
.ht-track[hidden] { display: none; }\r
.ht-rail { position: relative; width: 100%; height: 100%; font: 600 clamp(14px, 2.65cqw, 22px)/1 var(--sans); font-variant-numeric: tabular-nums; }\r
.ht-rail::before { content: ''; position: absolute; top: 57%; width: 100%; height: 1px; background: #ddc9b5; }\r
.ht-rail i { position: absolute; display: block; pointer-events: none; font-style: normal; }\r
.ht-rail .ht-year { top: 64%; padding-top: 1cqh; transform: translateX(-20%); font: 650 clamp(14px, 2.6cqw, 21px)/1 var(--head); }\r
.ht-year::before, .ht-month { width: 1px; height: 7%; background: currentColor; top: 57%; }\r
.ht-year::before { content: ''; position: absolute; top: -5cqh; left: 20%; height: 9cqh; }\r
.ht-notch { bottom: calc(44% + 47% * var(--row, 0) / var(--rows)); width: 2px; height: calc(45% / var(--rows)); background: #e99176; }\r
.ht-notch.past { background: #fff0d6; }\r
.ht-hand { position: absolute; top: 6%; left: var(--day); height: 62%; width: 3px; background: #ff8264; transform: translateX(-50%); }\r
.ht-tag { position: absolute; top: 3%; white-space: nowrap; width: 9.3em; left: min(100% - 9.3em, max(0px, var(--day) + 0.5em)); padding-inline-start: 1em; height: 44%; display: grid; place-items: center; color: #100c08; font: inherit; font-size: clamp(14px, 2.5cqw, 2.8cqw); font-weight: 750; background: var(--hardware) 12.4% 90% / 775% 1412% no-repeat; }\r
.ht-rail input[type=range] { position: absolute; inset: 0; width: 100%; height: 100%; min-height: 0; opacity: 0; cursor: ew-resize; padding: 0; margin: 0; border: 0; touch-action: none; }\r
.ht-track:focus-within { outline: 2px solid #ffedcc; outline-offset: -3px; }\r
.ht-tag.left { left: max(0px, var(--day) - 9.8em); }\r
.rm[data-band] .rm-plate:has(.ht-small) { mask: none; }\r
.rm[data-style=office] .ht-board .ht-text { padding: 0; }\r
.rm[data-style=office] .ht-info { color: #fff3e0; }\r
.rm[data-style=office] .ht-controls { color: #fff0df; }\r
.rm[data-style=office] .ht-track { font-family: var(--sans); }\r
\r
/* The phone uses the same board, rail and paper, viewed from the front. */\r
.ht-small { position: relative; height: 100%; width: 100%; isolation: isolate; display: grid; grid-template-rows: minmax(0,1fr) min(44vw,27%) 57px 76px 44px; padding: 4px 6px; gap: 3px; font: 500 14px/1.15 var(--sans); color: #fff0df; background: var(--red-room) 20% 84% / 620% 360% no-repeat; }\r
.ht-small .ht-board { background: var(--red-room) 18.5% 33% / 508% 290% no-repeat; }\r
.ht-small .ht-text { padding-inline: 2.5%; gap: 0.22em; }\r
.ht-small .ht-text h2 { font-size: 1.75em; }\r
.ht-small .ht-line { line-height: 1; }\r
.ht-small .ht-body time, .ht-small .ht-body a { color: inherit; }\r
.ht-small .ht-body article { gap: 0.15em; }\r
.ht-small .ht-text h3 { font-size: 1.35em; }\r
.ht-small .ht-text p { line-height: 1.17; }\r
.ht-small .ht-wall { position: relative; container-type: inline-size; background: var(--red-room) 66.7% 45% / 235% 173% no-repeat; }\r
.ht-small .ht-grid .cell-n { font: 650 14px/1 var(--head) !important; }\r
.ht-small .ht-info { grid-template-rows: 100%; grid-template-columns: 23% 76%; justify-content: space-between; padding: 0; }\r
.ht-small .ht-count { text-align: center; font-size: 22px; justify-content: center; text-wrap: balance; }\r
.ht-small .ht-pick { font-size: 14px; gap: 0 0.35em; }\r
.ht-small .ht-pick strong { font-size: 20px; }\r
.ht-small .ht-note { font-size: 14px; line-height: 1.13; padding: 0; }\r
.ht-small .ht-rail .ht-year { font-size: 15px; }\r
.ht-small .ht-tag { font-size: 14px; }\r
.ht-footer { display: grid; grid-template-columns: 37% 23% 40%; align-items: stretch; background: var(--hardware) 47.65% 89.95% / 537% 1412% no-repeat; }\r
.ht-small .ht-footer .pl, .ht-small .ht-controls { font: 750 17px/1 var(--head); color: #fff0df; padding: 0; }\r
.ht-small .ht-footer .pl { min-height: 36px; }\r
.ht-small:has(.ht-cards) { grid-template-rows: minmax(0,1fr) min(36vw,18%) 44px 130px 44px; }\r
.ht-small .ht-info.by-year { grid-template-columns: 100%; grid-template-rows: 21% 79%; }\r
.ht-small .ht-info.by-year .ht-count { font-size: 21px; }\r
.ht-small .ht-info.by-year .ht-event { font-size: 14px; }\r
.ht-small .ht-info.by-year .ht-entry { line-height: 1.12; }\r
.ht-small .ht-info.by-year .ht-note { padding-inline: 4%; }\r
.ht-small .ht-grid .ht-face svg { height: 100%; }\r
.rm[data-room=stickers] .ht-grid .deep .ht-face { mix-blend-mode: normal; }\r
.rm[data-room=stickers] .ht-grid .deep .ht-face svg > rect { fill: var(--paint); }\r
.rm[data-room=stickers] .ht-grid .deep .ht-face svg g { fill: white; }\r
.rm[data-style=office] .ht-small { background: var(--hardware) 10% 80% / 820% 290% no-repeat; }\r
.rm[data-style=office] .ht-small .ht-board { color: #15110d; background: var(--hardware) 47.65% 63% / 525% 210% no-repeat; }\r
.rm[data-style=office] .ht-small .ht-wall { background: var(--hardware) 83.8% 60% / 360% 125% no-repeat; }\r
.rm .ht-small .ht-wall { min-height: 0; overflow: auto; overscroll-behavior-y: contain; scrollbar-width: thin; scrollbar-color: #e1d2b9 #211810; }\r
.rm .ht-small .ht-wall .ht-grid.ln { position: relative; inset: auto; display: grid; width: 100%; min-width: 308px; height: auto; padding: 3px 5px; grid-template-columns: repeat(9, minmax(32px, 1fr)); grid-auto-rows: clamp(32px, 9.9cqw, 48px); gap: 2px; }\r
.rm .ht-small .ht-grid .ln-hold { position: relative; scale: 1; background: #211714b5; }\r
.rm .ht-small .ht-grid .ln-hold.lit { background: #f5eee0; }\r
.rm .ht-small .ht-grid .ln-hold .cell { inset: 0; width: 100%; height: 100%; rotate: none; mix-blend-mode: normal; }\r
.rm .ht-small .ht-grid .ln-hold .cell-n { inset: 0; opacity: 1; color: #f6efdd; }\r
.rm .ht-small .ht-grid .ln-hold.hn-spot { outline: 3px solid #fff; outline-offset: -2px; scale: 1; }\r
.rm .ht-small .ht-grid .lit .cell[data-number]:not([data-number=""])::after { content: attr(data-number); position: absolute; inset: auto 0 0; background: #1a1613; color: #fff; font: 650 12px/1.1 var(--sans); text-align: center; }\r
.rm .ht-small .ht-grid .lit .cell[data-number]:not([data-number=""]) .ht-face { inset: 0 0 8px; }\r
.rm[data-style=office] .ht-small .ht-board .ht-text { padding: 0 2.5%; }\r
.ht-small:has(.ht-cards) .ht-grid .cell-n { inset: 0; }\r
.ht-small .ht-info.by-year { padding: 0; }\r
@media (min-width: 650px) {\r
  .ht-small { grid-template-columns: minmax(0,1fr) minmax(0,1fr); grid-template-rows: minmax(0,1fr) 82px 94px 52px !important; }\r
  .ht-small > :is(.ht-track,.ht-info,.ht-footer) { grid-column: 1 / -1; }\r
}\r
\r
/* One search story at a time. The wall keeps all 108 positions in view. */\r
.ht-board:has(.ht-search) .ht-text { gap: 0.38em; }\r
@container (max-height: 310px) {\r
  .ht-board:has(.ht-search) .ht-text { padding: 10px 2%; gap: 0.1em; }\r
  .ht-board:has(.ht-search) .ht-text h2 { font-size: 1.42em; }\r
  .ht-board:has(.ht-search) .ht-text .ht-tabs .ht-tab { line-height: 1.1; min-height: 26px; }\r
  .ht-board:has(.ht-search) .ht-text .ht-entry { font: 600 1.07em/1.06 var(--head); }\r
  .ht-board:has(.ht-search) .ht-text .ht-entry .ht-card-link { font-size: 15px; }\r
\r
  .ht-board:has(.ht-search) .ht-text .ht-entry h3 { font-size: 1.17em; margin-bottom: 0.12em; }\r
  .ht-board:has(.ht-search) .ht-text .ht-entry p { line-height: 1.16; }\r
}\r
.ht-board:has(.ht-search) .ht-entry { line-height: 1.28; }\r
.ht-board .ht-search .ht-entry h3 { font-size: 1.43em; margin-bottom: 0.3em; }\r
.ht-board .ht-search .ht-entry p { line-height: 1.3; }\r
.ht-search .ht-card-link { margin-top: 0.22em; }\r
.ht-grid.ht-dim:not(:has(.hn-spot)) .ln-hold:not(.ht-lit, :hover, :focus-within) { opacity: 0.36; }\r
.ht-grid.ht-dim .ln-hold.ht-lit { filter: brightness(1.65); z-index: 1; }\r
.ht-grid.ht-dim .ln-hold.ht-lit:hover { z-index: 4; }\r
.ht-totals, .ht-numbers { display: flex; align-items: center; justify-content: space-evenly; gap: 0.3em; flex-wrap: wrap; }\r
.ht-open, .ht-totals { color: inherit; font: 700 clamp(19px, 5.7cqw, 32px)/1.05 var(--head); }\r
.ht-open { min-height: 42px; padding-inline: 0.12em; background: none; border: 0; text-decoration: underline; text-underline-offset: 0.18em; text-decoration-thickness: 1px; }\r
.ht-open:hover, .ht-open:focus-visible { text-decoration-thickness: 3px; }\r
.ht-bars { display: grid; grid-template-columns: repeat(8,minmax(max-content,1fr)); gap: 1%; height: 100%; margin: 0; padding: 0.25em 0; list-style: none; font: 650 clamp(14px, 2.56cqw, 20px)/1 var(--head); }\r
.ht-bars li { display: grid; grid-template-rows: 1em 1fr 1em; align-items: end; justify-items: center; margin: 0; padding: 0; gap: 2px; }\r
.ht-bars b { grid-row: 1; font-weight: 800; font-variant-numeric: tabular-nums; }\r
.ht-bars span { grid-row: 3; white-space: nowrap; }\r
.ht-bars i { grid-row: 2; width: 40%; height: max(1px, calc(100% * var(--share))); background: currentColor; }\r
@container (aspect-ratio < 7/1) {\r
  .ht-bars { grid-template-columns: repeat(4,minmax(0,1fr)); grid-template-rows: 1fr 1fr; gap: 0.13em 3%; font-size: clamp(14px, 3.8cqw, 18px); }\r
  .ht-bars li { grid-template-rows: 1em 1em; grid-template-columns: 1fr 1em; gap: 0 0.18em; align-content: center; align-items: center; }\r
  .ht-bars span { grid-row: 1; grid-column: 1 / -1; justify-self: start; }\r
  .ht-bars b { grid-column: 2; grid-row: 2; }\r
  .ht-bars i { grid-row: 2; grid-column: 1; width: max(1px, calc(100% * var(--share))); height: 0.48em; justify-self: start; }\r
}\r
.ht-small:has(.ht-search) { grid-template-rows: minmax(0,1fr) min(42vw,26%) 44px 105px 44px; }\r
.ht-small:has(.ht-bars) { grid-template-rows: minmax(0,1fr) min(41vw,25%) 80px 90px 44px; }\r
.ht-small .ht-board:has(.ht-search) .ht-text { gap: 0.16em; }\r
.ht-small .ht-board .ht-search .ht-entry h3 { margin-bottom: 0.12em; font-size: 1.27em; }\r
.ht-small .ht-board .ht-search .ht-entry p { line-height: 1.18; }\r
.ht-small .ht-info.ht-searching .ht-count { font-size: 19px; }\r
.ht-small .ht-info.ht-searching .ht-event { padding-inline: 3%; }\r
\r
/* Large values on the slide. The rail counts numbers, not positions. */\r
.ht-overview .ht-text { gap: 3cqh; }\r
.ht-overview .ht-text h2 { font-size: min(10.5cqw, 16cqh); }\r
.ht-facts { display: grid; grid-template-columns: 48fr 52fr; gap: 2.8cqh 3%; }\r
.ht-fact { display: flex; gap: 1.8cqw; align-items: center; color: inherit; font: 650 clamp(17px,min(5.7cqw,9.8cqh),38px)/1.02 var(--head); text-decoration: none; }\r
.ht-fact b { font: 800 min(12cqw,19.5cqh)/1 var(--head); letter-spacing: -0.025em; }\r
.ht-fact b { white-space: nowrap; margin-right: 0.09em; line-height: 1.17; }\r
.ht-fact span { line-height: 1.1; text-wrap: balance; }\r
.ht-facts .ht-fact b { flex: none; }\r
.ht-facts .ht-fact:nth-child(3) b { padding-right: 0.27em; }\r
.ht-since .ht-fact span { text-transform: lowercase; }\r
.ht-facts .ht-fact:nth-child(3) b { font-size: min(8.7cqw,15cqh); }\r
.ht-fact:hover, .ht-fact:focus-visible { color: inherit; }\r
.ht-fact:is(:hover,:focus-visible) span { text-decoration: underline; text-underline-offset: 0.14em; }\r
.ht-info.ht-since { padding-inline: 1.5%; grid-template-rows: 26% 74%; }\r
.ht-since .ht-fact { padding-left: 2%; font-size: min(7.3cqw,22cqh); }\r
.ht-since .ht-fact b { font-size: 1em; }\r
.ht-intro { display: grid; align-content: center; padding: 0 4%; }\r
.ht-intro .ht-detail { font: 500 clamp(14px,min(3.94cqw,12.6cqh),24px)/1.21 var(--sans); margin: 0; color: inherit; }\r
.rm[data-room=stickers] .pl.ht-timeline { color: #fff3d8; font: 800 clamp(20px,calc(var(--h) * 0.63),42px)/1 var(--head); text-align: center; justify-content: center; }\r
.ht-small .ht-footer:has(.ht-timeline) { grid-template-columns: 32% 31% 37%; }\r
.ht-small .ht-info.ht-since { grid-template-columns: 100%; grid-template-rows: 24% 76%; padding-inline: 0; }\r
.ht-small .ht-since .ht-fact { justify-content: center; font-size: 21px; }\r
.rm[data-room=stickers] .ht-small .pl.ht-timeline { font-size: 23px; }\r
.rm[data-room=stickers] .pl.ht-timeline span { font: 800 clamp(23px,2vw,36px)/1 var(--head); }\r
.ht-entry:has(.ht-status) p { padding-bottom: 2px; }\r
.ht-status { white-space: nowrap; }\r
.ht-small .ht-intro .ht-detail { font-size: 14px; line-height: 1.14; }\r
.ht-status { font: 750 max(15px,1.06em)/1 var(--head); }\r
.ht-entry:has(.ht-status) .ht-card-link { font: 600 max(15px,1.05em)/1 var(--head); }\r
\r
.hn-notes { display: grid; gap: 4cqh; }\r
#page .hn-notes .ht-more {\r
  display: grid; grid-template-columns: 47fr 53fr; justify-content: stretch; gap: .85cqh 2.8cqw;\r
  white-space: normal; font: 700 clamp(16px,min(5.4cqw,7.2cqh),31px)/1.09 var(--head);\r
}\r
#page .hn-notes .ht-more a { color: inherit; font: inherit; text-align: left; white-space: normal; }\r
.rm .ht-overview.hn-board .ht-facts { row-gap: 1.1cqh; }\r
.rm .ht-overview.hn-board .ht-facts .ht-fact { font-size: clamp(15px,min(5cqw,6.95cqh),34px); gap: 1.4cqw; }\r
.rm .ht-overview.hn-board .ht-facts b { font-size: min(8.1cqw,10.8cqh); line-height: 1; }\r
.rm .ht-overview.hn-board .ht-facts .ht-fact:nth-child(3) b { font-size: min(7cqw,10cqh); padding-right: .12em; }\r
.ht-grid.ht-dim .ln-hold.hn-spot { z-index: 4; scale: 1.27; opacity: 1; filter: brightness(1.7) drop-shadow(0 0 6px #ffc578); }\r
.ht-grid.ht-dim .ln-hold.hn-spot .ln-paper { display: block; }\r
.ht-grid.ht-dim .ln-hold.hn-spot .cell-n { color: #110d0a; opacity: 1; text-shadow: none; }\r
.rm[data-style=place] .ht-grid .painted .ht-face svg > rect { fill: var(--paint); }\r
.hn-blank { position: absolute; inset: 75% 0 auto; color: #1e150d; font: 650 24px/1 var(--sans); }\r
\r
#page .ht-entry[aria-current=true] h3 {text-decoration:underline; text-underline-offset:.12em}\r
\r
/* A field on the mounted board, a row of punched shipping labels and two metal plates. */\r
.rm[data-room=stickers] {\r
  --hn-tack: radial-gradient(circle at 35% 21%, #f8dbab 0 5%, #a2876a 24%, #473b2f 57%, #17130f 77%);\r
}\r
.rm :is(.hn-board, .hn-slip, .hn-index, .hn-years, .ht-small) {\r
  --hn-paper: var(--hardware) 47.6% 59.4% / 600% 1200% no-repeat;\r
  --hn-metal: var(--hardware) 47.65% 89.9% / 575% 1730% no-repeat;\r
}\r
.rm[data-room=stickers] .rm-lay[data-way=ink]:has(.hn-board) { mix-blend-mode: normal; }\r
.rm .ht-overview.hn-board .ht-text {\r
  box-sizing: border-box; justify-content: space-evenly; align-items: stretch; gap: 1.5cqh;\r
  padding: 1.6cqh 2.5cqw; font: 700 clamp(17px,min(6cqw,8.4cqh),36px)/1 var(--head);\r
}\r
.rm .ht-overview.hn-board .ht-text h2 { font-size: clamp(24px,min(10cqw,12cqh),52px); text-align: center; }\r
.rm .hn-board [hidden], #page .hn-check[hidden], #page .hn-check [hidden] { display: none; }\r
.hn-check { display: grid; margin: 0; gap: 1.7cqh; font: inherit; }\r
.hn-row { display: flex; align-items: center; justify-content: space-between; gap: .25em; }\r
.hn-row label { flex: 1; min-width: 0; }\r
.hn-links { display: grid; gap: 1.55cqh; }\r
.rm[data-room=stickers] .hn-check :is(input,.hn-reset) {\r
  min-height: 0; min-width: 0; padding: 0; margin: 0; color: inherit; background: none;\r
  font: inherit; line-height: 1; border: 0; box-shadow: none;\r
}\r
#page .hn-check input {\r
  width: 28cqw; height: clamp(32px,12.5cqh,61px); background: #251a15; color: #fff4df;\r
  box-sizing: border-box; border: 1.5px solid #ae9373;\r
  box-shadow: inset 0 2px 6px #080501c4, 0 1px 1px #eaccac80; border-radius: 2px;\r
  text-align: center; font: 730 clamp(18px,min(6.6cqw,9cqh),32px)/1.1 var(--sans);\r
  font-variant-numeric: tabular-nums; letter-spacing: .08em;\r
}\r
#page .hn-check input:focus-visible { outline: 2px solid currentColor; outline-offset: -4px; }\r
#page .hn-check input::placeholder {\r
  color: #b9a893; opacity: 1; letter-spacing: 0; font: 520 clamp(16px,5.7cqw,27px)/1 var(--head);\r
}\r
#page .hn-check .hn-reset { font: inherit; font-size: max(16px,.79em); min-height: 31px; text-decoration: underline; text-underline-offset: .14em; }\r
.hn-check .sticker-routes { grid-template-columns: repeat(3,minmax(0,1fr)); gap: 1cqh 1.6cqw; font: inherit; }\r
.hn-check .sticker-routes > span { grid-column: 1/-1; }\r
#hunt-result { white-space: pre-line; font: 650 clamp(16px,min(5.4cqw,7.35cqh),28px)/1.08 var(--head); }\r
.rm .ht-overview.hn-board:has(.hn-active) .ht-text { gap: .65cqh; }\r
.rm .ht-overview.hn-board:has(.hn-active) h2 { font-size: clamp(20px,min(8.5cqw,9cqh),38px); }\r
.hn-check.hn-active { gap: 1cqh; }\r
#page .hn-check .sticker-routes > :is(button,a), #page .hn-index, #page .hn-check .hn-link {\r
  position: relative; display: grid; place-items: center; box-sizing: border-box; margin: 0;\r
  border-radius: 1px; border: 0; padding: 0 2% 0 12%; min-width: 0; min-height: 0;\r
  height: clamp(32px,min(13cqh,13cqw),62px); font: 730 clamp(17px,min(6.5cqw,8.2cqh),34px)/1.04 var(--head);\r
  text-decoration: none; background: var(--hardware) 31.94% 90.13% / 1308% 1480% no-repeat;\r
  color: #170e06; clip-path: polygon(7% 0,100% 0,100% 100%,7% 100%,0 78%,0 22%);\r
}\r
.hn-check .sticker-routes, .hn-guide, .hn-links { filter: drop-shadow(1px 3px 2px rgb(0 0 0/.48)); }\r
#page .hn-check .sticker-routes > :is(button,a)::before, #page .hn-index::before,\r
#page .hn-check .hn-link::before, .hn-slip::before, .hn-slip::after {\r
  content: ''; position: absolute; left: 8%; top: 49%; translate: -50% -50%;\r
  width: clamp(8px,2.25cqw,15px); aspect-ratio: 1; background: var(--hn-tack);\r
  box-shadow: 1px 2px 2px #110a05c2; border-radius: 50%; pointer-events: none;\r
}\r
#page .hn-check .hn-link, #page .hn-index {\r
  width: 100%; height: clamp(32px,min(12cqw,13.5cqh),64px); padding: 0 3% 0 8%; clip-path: none;\r
  font-size: clamp(18px,min(6.9cqw,9cqh),36px); color: #fff1d5; background: var(--hn-metal);\r
  box-shadow: inset 0 1px 1px #ebcfaa60, inset 0 -2px 2px #0d080460, 0 2px 3px #14090466;\r
}\r
#page .hn-check .hn-link::before, #page .hn-index::before { left: 4%; }\r
#page .hn-check.hn-active :is(.hn-link,.sticker-routes > button,.sticker-routes > a),\r
#page .hn-board:has(.hn-active) .hn-index { height: clamp(29px,min(11cqw,11.4cqh),52px); font-size: clamp(17px,min(6.3cqw,7.9cqh),32px); }\r
#page .hn-check :is(button,a):is(:hover,:focus-visible), #page .hn-index:is(:hover,:focus-visible) {\r
  filter: brightness(1.18); text-decoration: underline; text-underline-offset: .13em;\r
}\r
#page .hn-index { color: #180f08; background: var(--hn-paper); }\r
#page .hn-board .hn-index { color: #fff1d5; background: var(--hn-metal); }\r
.rm .hn-guide.ht-info.ht-since { grid-template-rows: 26% 71%; padding: 0; container-type: size; }\r
.rm[data-style=office] .rm-page[data-on=glass] .hn-guide.ht-info.ht-since { grid-template-rows: 100%; }\r
#page .hn-guide .hn-index { width: 78%; height: 100%; justify-self: center; font-size: clamp(17px,min(6.3cqw,18cqh),33px); }\r
.hn-slip {\r
  position: relative; padding: 1.8% 5%; background: linear-gradient(109deg,#5d2f0b24,transparent 34%,transparent 76%,#4c321629),var(--hn-paper);\r
  color: #120e09; container-type: size; box-shadow: inset 0 0 1px 1px #1e140d38,1px 4px 6px #14070370;\r
}\r
.hn-slip::before, .hn-slip::after { top: 8%; left: 2.7%; }\r
.hn-slip::after { left: 97.3%; }\r
.hn-guide .ht-intro .ht-detail { white-space: pre-line; font: 620 clamp(15px,min(5.04cqw,21.3cqh),27px)/1.1 var(--head); }\r
.hn-notes { overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; padding-block: 2px; }\r
\r
/* A position without a photo has a number and stripes. A dated report never counts as a photo. */\r
.rm .ht-grid .ln-hold .cell.heard, .hn-reported i {\r
  color: #fff4df; background: repeating-linear-gradient(135deg,#382d27 0 4px,#876e54 4px 7px);\r
  outline: 1px dashed #ffe6be; outline-offset: -1px;\r
}\r
.rm .ht-grid .ln-hold .cell.heard .cell-n {\r
  inset: 0; opacity: 1; text-shadow: 1px 1px 2px #100700; color: #fff;\r
  background: linear-gradient(transparent 26%,#1f120ae8 26% 74%,transparent 74%);\r
}\r
.rm .ht-grid .ln-hold .cell.heard:focus-visible { outline: 3px solid #ffe8c5; }\r
.rm .ht-grid .ln-hold:has(.cell.heard) .ln-paper { display: none; }\r
.hn-reported { display: flex; gap: .48em; align-items: center; justify-content: center; font: 650 clamp(16px,5.5cqw,25px)/1.06 var(--head); }\r
.hn-reported i { font: inherit; font-style: normal; font-variant-numeric: tabular-nums; text-shadow: 1px 1px 2px #130900; padding: .16em .27em; }\r
.rm .ht-glass .hn-report-label {\r
  display: grid; place-items: center; color: #160c04; font: 750 clamp(19px,2vw,44px)/1.1 var(--head);\r
  background: repeating-linear-gradient(135deg,#876e542f 0 7px,transparent 7px 14px);\r
}\r
.rm[data-style=place] .ht-grid .lit :is(.ln-bend,.cell,.ht-face) { mix-blend-mode: normal; }\r
.rm[data-style=place] .ht-grid .ht-face { justify-items: center; }\r
.rm[data-style=place] .ht-grid .ht-face svg { aspect-ratio: 1; background: white; }\r
/* The printed sign stays square. The pocket follows its four original corners.\r
   Multiply the room's light over the whole pocket, including its white margins. */\r
.rm[data-style=place] .ht-grid .lit.bent .cell.known { inset: 0; }\r
.rm[data-style=place] .ht-grid .lit.bent .ln-paper {\r
  z-index: 1; pointer-events: none; mix-blend-mode: multiply;\r
  filter: contrast(.235) brightness(1.36);\r
}\r
.rm[data-style=place] .ht-grid.ht-dim .lit.bent.ht-lit { filter: drop-shadow(0 0 5px #ffca7a); }\r
\r
/* Keep each count next to the end of its bar. */\r
.rm[data-style=office] .rs-glass.hn-lens:has(.hn-years:not([hidden])) {\r
  background: linear-gradient(90deg,#bea780d9,#bea881a6 60%,#bca27b63),var(--sheet) center / 100% 100% no-repeat;\r
}\r
.hn-years:not([hidden]) {\r
  display: grid; grid-template-rows: 17% 70% 13%; grid-template-columns: 100%; align-items: center; padding: 3% 5%;\r
  font-family: var(--head); color: #140e08; text-align: center; font-variant-numeric: tabular-nums;\r
}\r
.hn-years strong { font: 730 clamp(17px,7cqw,35px)/1.04 var(--head); text-wrap: balance; }\r
.hn-years .ht-bars {\r
  display: grid; grid-template-columns: minmax(0,1fr); grid-template-rows: repeat(8, minmax(0,1fr));\r
  align-content: stretch; gap: 0; padding: 0; width: 100%; font: 650 clamp(15px,min(6.4cqw,8.5cqh),28px)/1 var(--sans);\r
}\r
.hn-years .ht-bars li { display: flex; align-items: center; gap: .4em; min-width: 0; }\r
.hn-years .ht-bars span { flex: 0 0 2.5em; text-align: left; }\r
.hn-years .ht-bars i:not([hidden]) { flex: none; width: max(1.5px,calc((100% - 4.95em) * var(--share))); height: .48em; }\r
.hn-years .ht-bars i[hidden] { display: none; }\r
.hn-years .ht-bars b { flex: none; }\r
.rm-page[data-on=words] .hn-years, .ht-small .hn-years {\r
  background: linear-gradient(160deg,#24160e58,transparent 18%,transparent 84%,#3c28154d),var(--hn-paper);\r
  box-shadow: inset 0 0 0 2px #775d41,inset 0 1px 0 3px #ffdeaf5e,0 3px 4px #100400bd;\r
  border: 3px solid #291d15;\r
}\r
.rm-page[data-on=words] .hn-years {\r
  grid-template: 'title bars' 62% 'note bars' 38% / 29% 1fr; column-gap: 2%; padding: .5% 1.1%;\r
}\r
.rm-page[data-on=words] .hn-years strong { grid-area: title; font-size: clamp(15px,min(3.2cqw,23cqh),26px); }\r
.rm-page[data-on=words] .hn-years .ht-bars {\r
  grid-area: bars; grid-auto-flow: column; grid-template-columns: repeat(2,minmax(0,1fr));\r
  grid-template-rows: repeat(4,minmax(0,1fr)); column-gap: 11%; font: 630 clamp(15px,min(3cqw,23cqh),26px)/1 var(--head);\r
}\r
.rm-page[data-on=words] .hn-reported { grid-area: note; font-size: clamp(14px,min(2.85cqw,22cqh),24px); }\r
\r
/* One phone scroll surface for the board, note, entire sheet and scale. */\r
.rm[data-room=stickers] .ht-small:has(.hn-board) {\r
  display: flex; flex-direction: column; align-items: center; padding: 6px; gap: 9px;\r
  overflow: auto; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: #977b61 #170f0b;\r
}\r
.rm[data-room=stickers] .ht-small:has(.hn-board) > * { flex: 0 0 auto; width: min(100%,520px); }\r
.rm .ht-small .ht-overview.hn-board { height: 371px; }\r
.rm .ht-small .ht-overview.hn-board:has(.hn-active,.hn-notes:not([hidden])) { height: 433px; }\r
.rm .ht-small .ht-overview.hn-board .ht-text { padding: 9px 12px; }\r
#page .ht-small .hn-check .sticker-routes > :is(button,a), #page .ht-small .hn-check .hn-link { height: 44px; font-size: clamp(18px,6.6cqw,26px); }\r
#page .ht-small .hn-check input { height: 44px; width: 25cqw; }\r
#page .ht-small .hn-check .hn-reset { min-height: 44px; }\r
#page .ht-small .hn-check label { font-size: min(7cqw,24px); }\r
#page .ht-small .hn-guide.ht-info { height: 204px; grid-template: 44px 151px / 100%; }\r
#page .ht-small .hn-guide .hn-index { width: 92%; font-size: 23px; }\r
.rm .ht-small .hn-guide .ht-detail { font-size: clamp(16px,6.1cqw,22px); line-height: 1.12; }\r
.rm .ht-small:has(.hn-board) .ht-wall {\r
  display: grid; justify-items: center; align-content: center; width: 100%; height: auto; min-height: min(592px,100%);\r
  padding: 8px 0; overflow: visible; background: linear-gradient(#160d08b8,#110e0b99),var(--hn-metal);\r
  box-shadow: inset 0 0 0 2px #8e755f65,0 3px 5px #170a0580; color: #fff2df;\r
}\r
.rm .ht-small:has(.hn-board) .ht-wall .ht-grid.ln {\r
  width: min(100%,340px); min-width: 304px; height: auto; padding: 0;\r
  grid-auto-rows: auto; grid-template-columns: repeat(9,minmax(32px,1fr)); gap: 2px;\r
}\r
.rm .ht-small:has(.hn-board) .ht-grid .ln-hold { aspect-ratio: 1; min-height: 32px; min-width: 32px; }\r
.rm .ht-small:has(.hn-board) .ht-grid .ln-hold .cell { box-shadow: inset 0 0 0 1px #b8a58c63; }\r
.rm .ht-small:has(.hn-board) .ht-grid .ln-hold.hn-spot { scale: 1; outline: 2px solid #fff; outline-offset: 0; filter: drop-shadow(0 0 3px #ffdf99); }\r
.rm .ht-small:has(.hn-board) .ht-grid .ln-hold.hn-spot .cell.empty .cell-n { color: #fff; }\r
.hn-title { font: 720 24px/1.14 var(--head); margin-bottom: 8px; }\r
.hn-legend { width: min(100%,340px); margin-top: 7px; font: 620 18px/1.2 var(--head); }\r
.hn-totals { display: flex; align-items: center; justify-content: space-evenly; gap: .4em; }\r
.hn-sign { font-family: var(--sans); font-size: 17px; }\r
.hn-legend .hn-reported { margin-top: .38em; font-size: 19px; }\r
.ht-small .hn-years:not([hidden]) { grid-template: 21% 79% / 100%; height: 277px; padding: 5px 16px 12px; }\r
.ht-small .hn-years strong { font-size: 22px; }\r
.ht-small .hn-years .ht-bars { font-size: 17px; }\r
.rm .ht-small:has(.hn-board) .ht-footer { grid-template-columns: 1fr 1fr; gap: 7px; padding-bottom: 8px; background: none; }\r
#page .ht-small:has(.hn-board) .ht-footer .pl { min-height: 46px; background: var(--hn-metal); box-shadow: 0 2px 3px #1007019c; font-size: 21px; }\r
#page .ht-small:has(.hn-board) .ht-footer .pl:first-child { grid-column: 1 / -1; background: var(--hn-paper); color: #1a1009; }\r
\r
\r
.rm[data-style=place] .ht-small .ht-grid .lit .cell[data-number]:not([data-number=""])::after { background:#fff; color:#141414; }\r
.rm[data-style=office] .ht-small .ht-grid .lit .cell[data-number]:not([data-number=""])::after { background:var(--paint,#ebd6ab); color:var(--paint-ink,#16100c); }\r
.rm .ht-small .ht-grid .lit .cell[data-number]:not([data-number=""]) .ht-face { inset:0 0 4px; }\r
.rm .ht-small .ht-grid .lit .cell[data-number]:not([data-number=""])::after { font-weight:650; line-height:1.04; }\r
\r
/* Keep the four routes clear of the frame on both boards. */\r
#page .ht-board .ht-text:has(> .ht-tabs) {\r
  position: relative;\r
  box-sizing: border-box;\r
  padding: 7px 3.5%;\r
  justify-content: safe center;\r
}\r
#page .ht-text:has(> .ht-tabs) .ht-tabs {\r
  align-items: center;\r
  flex-wrap: wrap;\r
  gap: 0 .24em;\r
}\r
#page .ht-text:has(> .ht-tabs) .ht-tabs .ht-tab[aria-pressed] {\r
  font-size: clamp(15px,5.45cqw,25px);\r
  min-height: 28px;\r
  line-height: 1.27;\r
  text-underline-offset: .14em;\r
}\r
.ht-body:has(.ht-chapter) :is(time, .ht-source, .ht-line a) { font-size: max(15px,.86em); }\r
.ht-text:has(> .ht-tabs) .ht-body { grid-template-columns: minmax(0,1fr); overflow-wrap: anywhere; }\r
.ht-info:has(> .ht-continue) { position: relative; }\r
.ht-info.by-year:has(> .ht-continue) .ht-event {\r
  min-height: 0;\r
  grid-template-columns: minmax(0,1fr);\r
  overflow-y: auto;\r
  align-content: safe center;\r
  overscroll-behavior: contain;\r
  scrollbar-width: thin;\r
  font-size: clamp(15px,3.4cqw,19px);\r
  padding-block: 2px;\r
}\r
.ht-info.by-year:has(> .ht-continue) .ht-note { font-size: inherit; }\r
.ht-info:has(> .ht-continue) .ht-pick { font-size: clamp(15px,3.25cqw,21px); }\r
\r
/* On a short board, use the narrower face already used in Search. */\r
#page .ht-board .ht-text[data-tight="3"] { gap: .12em; }\r
#page .ht-board .ht-text[data-tight="3"]:has(.ht-chapter) h2 {\r
  position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%);\r
}\r
#page .ht-board .ht-text[data-tight="3"] :is(.ht-entry,.ht-chapter),\r
#page .ht-info.by-year .ht-event[data-tight] { font: 580 1em/1.12 var(--head); }\r
#page .ht-info.by-year .ht-event[data-tight="17"] { font-size: 17px; }\r
#page .ht-info.by-year .ht-event[data-tight="16"] { font-size: 16px; }\r
#page .ht-info.by-year .ht-event[data-tight="15"] { font-size: 15px; }\r
#page .ht-board .ht-text[data-tight="3"] :is(.ht-entry,.ht-chapter) h3,\r
#page .ht-info.by-year .ht-event[data-tight] .ht-entry h3 { font-size: 1.08em; line-height: 1.06; }\r
#page .ht-board .ht-text[data-tight="3"] .ht-body p,\r
#page .ht-info.by-year .ht-event[data-tight] .ht-entry p { line-height: 1.12; }\r
#page .ht-board .ht-text[data-tight="3"] .ht-body p br.thought,\r
#page .ht-info.by-year .ht-event[data-tight] .ht-entry p br.thought { margin-top: 0; }\r
#page .ht-info.by-year .ht-event[data-tight] .ht-note { font: inherit; }\r
#page .ht-info.ht-searching .ht-event[data-tight] :is(.ht-open,.ht-totals) { font-size: inherit; }\r
\r
/* Only a board with more lines gets a scroll key. */\r
.ht-long-text {\r
  margin-inline-end: 34px;\r
  clip-path: inset(var(--cap,0px) 0 var(--cut,0px));\r
}\r
#page .ht-continue[hidden] { display: none; }\r
#page .ht-continue:not([hidden]) {\r
  position: absolute; right: 1%; bottom: 8px;\r
  width: 34px; height: 38px; min-height: 0; display: grid; place-items: center;\r
  border: 1px solid; background: transparent; color: inherit; padding: 0;\r
}\r
#page .ht-continue::before {\r
  content: ''; width: 10px; height: 10px; border: solid currentColor; border-width: 0 3px 3px 0;\r
  transform: translateY(-3px) rotate(45deg);\r
}\r
#page .ht-continue[data-up]::before { transform: translateY(3px) rotate(225deg); }\r
.ht-small .ht-long-text { margin-inline-end: 48px; }\r
#page .ht-small .ht-continue:not([hidden]) { width: 44px; height: 44px; }\r
\r
/* A chapter can have several sources, each with its own caption. */\r
#page .ht-chapter .ht-line:has(.source-group) {\r
  display: grid;\r
  grid-template-columns: minmax(0,1fr) minmax(0,2.2fr);\r
  align-items: center;\r
}\r
#page .ht-chapter .ht-line .hr-links,\r
#page .ht-chapter .ht-line .source-labels,\r
#page .ht-chapter .ht-line .source-group {\r
  margin: 0;\r
  min-width: 0;\r
  width: 100%;\r
}\r
#page .ht-chapter .ht-line .source-count { font-size: 15px; }\r
#page .ht-chapter .ht-line .hr-links .source-tag { font-size: 17px; padding-inline: 3px; gap: 3px; }\r
#page .ht-chapter .ht-line .source-tag > span { overflow-wrap: anywhere; }\r
\r
.ht-info.by-year:has(> .ht-continue) .ht-count { font-size: clamp(15px, min(6.5cqw,14cqh), 30px); }\r
.ht-small .ht-info.by-year:has(> .ht-continue) { grid-template-rows: 30px minmax(0,1fr); }\r
.ht-small .ht-info.by-year:has(> .ht-continue) .ht-count { font-size: 19px; }\r
#page .ht-board .ht-text[data-tight="3"]:has(.ht-cards:not(.ht-search)) { padding: 6px 3%; gap: 0; }\r
#page .ht-board .ht-text[data-tight="3"] .ht-cards:not(.ht-search) h3 { font-size: 1em; line-height: 1.12; }\r
\r
/* Leave a gap between the line boxes where the scroll window can end. */\r
#page .ht-board .ht-text .ht-body.ht-long-text :is(.ht-entry,.ht-chapter) :is(p,h3,.ht-origin),\r
#page .ht-info.by-year .ht-event.ht-long-text .ht-entry :is(p,h3,.ht-origin) { line-height: 1.35; }\r
#page .ht-board .ht-text .ht-body.ht-long-text,\r
#page .ht-info.by-year .ht-event.ht-long-text { padding-block: 4px; }\r
}`;Qt("sticker-hunt",pn);var Me={en:["Timeline","Lost","Unknown","Play","Pause","Chapter","Source","of 108 places","Date of the photo not known","Previous event","Next event","Previous chapter","Next chapter","Previous cards","Next cards","Date not known","First sticker photo","Read the message","Cards"],ru:["По датам","Потеряны","Без номера","Пуск","Пауза","Глава","Источник","из 108 мест","Дата фото неизвестна","Предыдущее событие","Следующее событие","Предыдущая глава","Следующая глава","Предыдущие карточки","Следующие карточки","Дата неизвестна","Первое фото стикера","Открыть сообщение","Карточки"],da:["Tidslinje","Mistet","Ukendt","Start","Pause","Kapitel","Kilde","af 108 pladser","Ukendt fotodato","Forrige hændelse","Næste hændelse","Forrige kapitel","Næste kapitel","Forrige kort","Næste kort","Ukendt dato","Første foto af et klistermærke","Læs beskeden","Kort"]},re=3,Le=(t,n)=>t.cards.filter(a=>a.kind===n).sort((a,s)=>(a.day||"9999").localeCompare(s.day||"9999"));function er(t,n){let a=t.cards.find(h=>h.id===n)?.kind;if(!a)return"";let s=Le(t,a).findIndex(h=>h.id===n);return Lt(a)+"&page="+(Math.floor(s/re)+1)+"&card="+encodeURIComponent(n)}var dn=["platforms","letters","wait296","pair178","box223","again","missing","help"],Nn=["raezores","pitch_bright","dragonslayer875","kobutsu","phoenix","dad3ank","zet","athelas","gsbase","tranceformation","aperson1","darkmatter","bhkr","man","neo","pex","lilalottee","theninjadefuse","colinfrick","kappa","panda","santi","heritage"];function Dn(t=[]){return[...dn.map(a=>t.find(s=>s.id===a)).filter(Boolean),...t.filter(a=>!dn.includes(a.id))]}var un=t=>t.replace(/\sг\.$/,""),ut=(t,n,a,...s)=>e("button",{type:"button",class:t,"data-keep":n,onclick:a},s),J=(t,n,a)=>({on:[t],node:n,quad:a}),bn=t=>`${t/st*100}%`,mn=(t,n,a=0)=>{let s=e("i",{class:t,"aria-hidden":!0});return s.style.left=bn(n),a&&s.style.setProperty("--rise",String(a)),s},ie=t=>`url("${new URL(Ot[t],document.baseURI)}")`;function _n(t,n){let a=e("div",{class:"ht-rail"});for(let o=0;o<85;o++){let r=new Date(Date.UTC(2019,11+o,1)).toISOString().slice(0,10),i=r.endsWith("01-01"),l=mn(i?"ht-year":"ht-month",Tt(r));i&&l.append(r.slice(0,4)),a.append(l)}let s=[...t.values()].map(({n:o,place:r})=>{let i=mn("ht-notch",o);return i.dataset.place=r,a.append(i),{n:o,tick:i}}),h=e("output",{class:"ht-tag","aria-live":"off"}),m=e("span",{class:"ht-hand"}),c=e("input",{type:"range",min:"0",max:String(st),step:"1","data-keep":"hunt-day","aria-label":n});a.append(m,h,c);let d=e("div",{class:"ht-metal ht-track"},a);return new ResizeObserver(()=>{let o=a.clientWidth;if(!o)return;let r=[];for(let{n:i,tick:l}of s){let w=o*i/st,p=0;for(;r[p]!==void 0&&r[p]>w-2.5;)p++;r[p]=w,l.style.setProperty("--row",p)}a.style.setProperty("--rows",Math.max(r.length,3))}).observe(a),{track:d,input:c,paint(o,r){c.value=o,c.setAttribute("aria-valuetext",r),h.textContent=un(r),h.classList.toggle("left",o>st*.55),a.style.setProperty("--day",bn(o));for(let i of s)i.tick.classList.toggle("past",i.n<=o)}}}function Bn(t,n,a){let s=new Map((n||[]).map(h=>[h.id,h]));return t.map(h=>{if(!h.heard)return h;let m=h.found.map(c=>s.get(c)).find(c=>c&&jt(c.number)===h.n);return m?{...h,report:{id:m.id,n:ze(m.day)?Tt(m.day):st,open:()=>a.sticker(m.id)}}:h})}function oe(t,n,a,s,h,m,c=!1){let d=t.map(({n:p,letter:f,symbol:z,report:g})=>{let v=s.get(p);return g&&!v?{n:p,letter:f,symbol:z,heard:!0,report:g,found:[g.id]}:{n:p,letter:f,blank:c&&!v,found:v?[v.id]:[],symbol:v?.symbol==="."?"•":v?.symbol||""}}),r=n(d,null,{onCell:p=>{let f=d[p-1]?.report;f?f.open():h(p)},face:({n:p,symbol:f})=>e("span",{class:"ht-face","aria-hidden":!0,innerHTML:gt(s.get(p).number,f)})});r.classList.add("ht-grid");let i=d.map(({n:p,symbol:f,report:z})=>{let g=r.querySelector(`[data-cell="${p}"]`),v=s.get(p),L=!z&&f&&(Xe()==="symbols"?Je(Nt[f],f):Ze[Nt[f]]);return L&&(g.style.cssText=tn(L)),m&&v&&(g.dataset.number=v.id),{key:g,n:p,event:v,paint:L,report:z,symbol:f}});m?(r.classList.add("ln"),r.replaceChildren(...i.map(({key:p})=>e("span",{class:"ln-hold"},p)))):a(d,r);function l(p,f,z){r.classList.toggle("ht-dim",!!p);for(let g of i){let{key:v,event:L,n:k}=g;if(g.report)continue;let M=p?.get(k),E=M||L,F=v.closest(".ln-hold"),y=f?.get(k);if(F.classList.toggle("ht-lit",!!M),F.classList.toggle("ht-update",!!M&&z?.has(E.number)),!E||!y&&!g.stack&&E===(g.shown||L))continue;let C=v.querySelector(".ht-face");g.stack=y,y?.length>1?(C.replaceChildren(...y.map(I=>e("span",{class:z.has(I.number)?"ht-slip ht-later":"ht-slip",innerHTML:gt(I.id,I.symbol)}))),v.title=y.map(I=>W("sticker.one",{n:I.id})).join(", ")):(C.innerHTML=gt(E.id,E.symbol),v.title=W("stickers.cell.open",{n:E.id})),v.setAttribute("aria-label",v.title),m&&(v.dataset.number=y?.length>1?"":E.id),g.shown=E}}let w=-1;return{grid:r,highlight:l,paint(p,f){let z=0;for(let{key:g,n:v,event:L,paint:k,report:M,symbol:E}of i){let F=L||M,y=F&&F.n<=p,C=!!(L&&y);if(C&&z++,w>=0&&(!F||y===F.n<=w))continue;let I=g.closest(".ln-hold");I.classList.toggle("lit",C),g.className=C?`cell known${en(k)}`:y?"cell heard":"cell empty",g.disabled=!y,g.title=C?W("stickers.cell.open",{n:L.id}):y?Rt(W("stickers.cell.reported",{n:v,symbol:Rt(de(E))}))+" · "+M.id:W("stickers.cell.empty",{n:v}),g.setAttribute("aria-label",g.title),C&&f&&!It()&&I.animate([{filter:"brightness(2.1)"},{filter:"brightness(1)"}],{duration:600,easing:"ease-out"})}return w=p,z}}}function fn(t,n,a,s,h){let m=n.find(d=>d.id===h)||n.find(d=>d.symbol)||n[0];function c(d){if(t.dataset.card===d.id)return;t.dataset.card=d.id;let o=d.symbol==="."?"•":d.symbol;if(d.kind==="reported"){t.replaceChildren(e("span",{class:"hn-report-label"},d.id," · ",W("stickers.legend.told"))),t.setAttribute("aria-label",d.title[s]);return}let r=o?te(o):e("span",{},"?");r.className="ht-mark "+(Nt[o]||"question"),t.replaceChildren(r),t.setAttribute("aria-label",d.title[s]+" · "+(o||"?"))}c(m);for(let[d,o]of a.entries()){let r=()=>c(n[a.findIndex(i=>i.matches(":focus, :hover"))]||m);o.addEventListener("pointermove",()=>c(n[d])),o.addEventListener("focus",()=>c(n[d])),o.addEventListener("pointerleave",r),o.addEventListener("blur",r)}}function Ce(t){let n=Math.max(1,...t.map(a=>a.count));return e("ol",{class:"ht-bars"},t.map(({label:a,count:s})=>{let h=e("i",{"aria-hidden":!0});return h.style.setProperty("--share",String(s/n)),h.hidden=!s,e("li",{},e("span",{},a),h,e("b",{},String(s)))}))}function Se(t,n,{board:a,grid:s,glass:h,track:m,info:c,eventBox:d,back:o,start:r,controls:i,legend:l}){let w=f=>f.style.setProperty("--hardware",ie("office-stickers-back-dark"));for(let f of[m,d])w(f);if(n){let f=e("div",{class:"ht-wall"},l?.title,s,l?.key),z=e("div",{class:"ht-small"},a,l&&c,f,m,!l&&c,e("div",{class:"ht-footer"},o,r,i));return w(z),z.style.setProperty("--red-room",ie("place-stickers-back-dark")),[{on:["hunt"],kind:"screen",window:(g,v)=>[0,0,g,v],node:z}]}let p=J("lines",s);return t&&l?[J("sheet",a),p,J("glass",h),J("glass",c,[[296,617],[871,617],[871,782],[296,782]]),J("plate-1",o),J("plate-2",r),J("strip",i)]:t?[J("sheet",a),p,J("glass",h),J("strip",m,[[914,186],[1394,186],[1394,292],[914,292]]),J("glass",c,[[291,557],[864,557],[864,779],[291,779]]),J("plate-1",o),J("plate-2",r),J("strip",i)]:[J("slide",a),p,J("words",c),J("words",m,l?[[1128,776],[1930,736],[1930,846],[1128,894]]:[[1128,768],[1935,725],[1935,801],[1128,852]]),J("plate-1",o),J("plate-2",r),J("plate-3",i)]}var xn={en:"Numbers that first appeared in photos",ru:"Номера, которые впервые появились на фото",da:"Numre, der for første gang blev vist på fotos"},yn=()=>({en:"Overview",ru:"Обзор",da:"Overblik"})[tt()],Lt=t=>"#view=stickers&at=hunt&part="+t,Fn=()=>({en:["More about the hunt","Check a number",`Open the box.
A white sticker holds the black paper by the disc.
Leave the paper sealed.
Photograph the sign and number together.`],ru:["Ещё об охоте","К проверке номера",`Откройте коробку.
Чёрную бумагу у диска держит белый стикер.
Не разворачивайте бумагу.
Снимите знак и номер на одном фото.`],da:["Mere om jagten","Tjek et nummer",`Åbn æsken.
Et hvidt mærke holder papiret ved disken lukket.
Lad det sorte papir være lukket.
Tag ét foto af tegnet og nummeret.`]})[tt()];function wn(t){return t.filter(n=>n.report).map(({report:n,n:a})=>e("span",{class:"hn-reported"},e("i",{},String(a)),e("span",{},n.id+" · "+W("stickers.legend.told"))))}function Wn(t,n,a,s){let h=[...n.values()],m=Object.keys(Nt).map(p=>{let f=h.filter(z=>(z.symbol==="."?"•":z.symbol)===p).length;return e("span",{class:"hn-sign","aria-label":Rt(de(p))+" "+f},p==="-"?"–":p," ",String(f))}),c=e("strong",{class:"hn-title"}),d=n.size+" / "+a,o={en:"places",ru:"мест",da:"pladser"}[s],r=d+" "+o,i=a-n.size-t.filter(p=>p.report).length,l=e("div",{class:"hn-legend"},e("div",{class:"hn-totals"},m,e("span",{},W("stickers.empty.name")," ",String(i))),wn(t)),w=p=>{let f={en:"Place",ru:"Место",da:"Plads"}[s];c.textContent=p?Rt(W("sticker.one",{n:p.id}))+" · "+f+" "+p.place:r};return w(null),{key:l,title:c,update:w}}function Un({page:t,given:n,data:a,cells:s,gridOf:h},{first:m,events:c},d,o){let{overview:r,sum:i}=a,l=tt(),p={photos:new Set(c.map(({number:g})=>g)).size,places:m.size+"/"+i.total,missing:i.total-m.size,lost:d.lost.length,unknown:d.unknown.length,reported:d.reported.length},f={photos:Lt("timeline"),places:"#view=stickers",missing:"#view=stickers&at=missing",lost:Lt("lost"),unknown:Lt("unknown"),reported:Lt("reported")},z=Object.entries(i.numbers_by_year).map(([g,v])=>({label:g,count:v}));return At(t,(g,v)=>{let L=g==="office",k=!Ht(),M=null;function E(u){if(u===M?.place){if(M.exact)return n.sticker(M.id);if(!M.match)return n.add("","",{kind:"sticker",number:M.id})}m.has(u)&&n.sticker(m.get(u).id)}let F=oe(s,h,v,m,E,k,!0);F.paint(st,!1);let[y,C,I]=Fn(),K=e("p",{class:"ht-detail","data-raw":!0},I),$=u=>{let{text:Z}=r.items[u],X=ke(r,u,u==="places"?i.total:p[u],l),Q=e("a",{class:"ht-fact",href:f[u],"data-keep":"hunt-fact-"+u,"aria-description":Z[l]},e("b",{},String(p[u])),e("span",{},X," ›"));return Q.title=Z[l],Q},j=Wn(s,m,i.total,l),G=e("div",{class:"ht-track ht-chart hn-years"},e("strong",{},xn[l]),Ce(z),!k&&wn(s)),q=ut("sp-hero","hunt-big",()=>M?.report?M.report.open():E(M.place)),R=e("div",{class:"rs-glass ht-glass hn-lens"},q,L&&!k&&G);function U(u,Z=!0){let X=u?.exact||u?.match,Q=F.grid.querySelector(".hn-spot");if(Q){Q.classList.remove("hn-spot");let P=Q.querySelector(".cell");P.disabled=P.classList.contains("empty")}if(M=u,k&&j.update(u),F.highlight(u?new Map(X?[[u.place,X]]:[]):null),u){let P=F.grid.querySelector('[data-cell="'+u.place+'"]');P.disabled=!1,P.closest(".ln-hold").classList.add("hn-spot"),k&&Z&&requestAnimationFrame(()=>{if(!P.isConnected||M!==u)return;let nt=F.grid.closest(".ht-wall"),kt=nt.closest(".ht-small");nt.offsetHeight<=kt.clientHeight?nt.scrollIntoView({block:"start",inline:"nearest"}):P.scrollIntoView({block:"center",inline:"nearest"})})}if(!L||k||(q.hidden=!u,G.hidden=!!u,!u))return;let wt=X;if(q.setAttribute("aria-label",W("sticker.one",{n:wt?.id||u.id})),u.report){q.replaceChildren(e("span",{class:"sp-flat hn-report-label"},u.report.id+" · "+W("stickers.legend.told")));return}q.replaceChildren(wt?e("span",{class:"sp-flat",innerHTML:gt(wt.id,wt.symbol)}):e("span",{class:"hn-blank"},u.id))}U(null);let et=rn({given:n,first:m,events:c,light:U,cells:s}),ht=e("h2",{id:"page-title",tabIndex:-1},vt()),D=hn(a);D.append(ae(),Ft(a));let S=e("div",{class:"hn-notes",id:"hunt-notes",hidden:!0},D,e("nav",{class:"ht-facts","aria-label":yn()},["photos","lost","places","unknown","missing","reported"].map($))),T=e("section",{class:"ht-board ht-overview hn-board"},e("div",{class:"ht-text"},ht,et,S)),B=ut("hn-index","hunt-more",()=>ct(S.hidden),y," ›");B.setAttribute("aria-expanded","false"),B.setAttribute("aria-controls",S.id);function ct(u){et.hidden=u,S.hidden=!u,ht.textContent=u?y:vt(),B.setAttribute("aria-expanded",String(u)),B.textContent=u?"‹ "+C:y+" ›",(u?D.querySelector("a"):et.querySelector("input"))?.focus({preventScroll:!0})}let H=u=>{!S.hidden&&u.key==="Escape"&&(u.preventDefault(),u.stopPropagation(),ct(!1))};T.addEventListener("keydown",H),(!L||k)&&B.addEventListener("keydown",H);let V=e("div",{class:"ht-intro hn-slip"},K),it=e("div",{class:"ht-info ht-since hn-guide"},(!L||k)&&B,V);L&&!k&&T.firstChild.append(B);let b=ie("office-stickers-back-dark");T.style.setProperty("--hardware",b),B.style.setProperty("--hardware",b);let Y=St(()=>n.sticker(""),W("stickers.all")),N=yt("hunt-search",Lt("search"),o.search),A=yt("hunt-timeline",Lt("timeline"),"▶ ",o.timeline," ›");return A.classList.add("ht-timeline"),Se(L,k,{board:T,grid:F.grid,glass:R,track:G,info:it,eventBox:V,back:Y,start:N,controls:A,legend:j})})}function Vn({given:t,page:n,data:a,cells:s,gridOf:h},{first:m,events:c}){let d=tt(),o=a.people_title[d],r=a.people,{hunt:i,sticker:l}=t,w=i.mark()||Nn[i.page()-1],p=r.find(z=>z.id===w)||r[Math.min(r.length,i.page())-1],f=["search","solve","document","attention"].filter(z=>a.roles?.[z]&&r.some(g=>g.role===z));return At(n,(z,g)=>{let v=z==="office",L=!Ht(),k=new Map,M=oe(s,h,g,m,it,L);M.paint(st,!1);let E=e("div",{class:"ht-person","aria-live":"polite"}),F=e("div",{class:"ht-roles",role:"group","aria-label":o},f.map(N=>ut("ht-tab","hunt-role-"+N,()=>G(N),a.roles[N][d]))),y=e("div",{class:"ht-text"},f.length?F:e("h2",{id:"page-title",tabIndex:-1},o),E),C=e("section",{class:"ht-board ht-people"},y),I=e("select",{"aria-label":o,"data-keep":"hunt-person",onchange:()=>b(I.selectedIndex),onkeydown:N=>N.stopPropagation()}),K="",$=r,j=0;function G(N){K=K===N?"":N,$=K?r.filter(A=>A.role===K):r,I.replaceChildren(...$.map(({name:A,id:u})=>e("option",{value:u},A))),F.querySelectorAll("button").forEach((A,u)=>A.setAttribute("aria-pressed",String(f[u]===K))),b(Math.max(0,$.indexOf(p)))}let q=e("div",{class:"ht-track ht-metal ht-choose"},I),R=St(()=>l("hunt"),a.overview.title[d]),U=yt("hunt-all",Lt("all"),a.full_title[d]),et=ee("hunt-step-1",Me[d][13],()=>b(j-1),"prev"),ht=ee("hunt-step1",Me[d][14],()=>b(j+1),"next"),D=e("b"),S=e("div",{class:"ht-controls"},et,D,ht),T=e("div",{class:"ht-numbers"}),B=e("div",{class:"ht-metal ht-intro"}),ct=e("div",{class:"ht-info ht-since ht-proof"},T,B),H=e("div",{class:"rs-glass ht-glass"}),V=e("p",{class:"ht-detail"},a.people_note[d]);function it(N){let A=k.get(N);if(!A||A.length===1)return l((A?.[0]||m.get(N)).id);let u=ut("ht-open","hunt-pile-close",()=>{B.replaceChildren(V),M.grid.querySelector('[data-cell="'+N+'"]').focus()},"×");u.setAttribute("aria-label",W("card.close"));let Z=A.map(({id:X})=>e("a",{class:"ht-open",href:"#view=stickers&at="+X,"aria-label":W("sticker.one",{n:X})},e("span",{innerHTML:gt(X)}),X," ›"));B.replaceChildren(e("div",{class:"ht-stack"},Z,u)),Z[0].focus({preventScroll:!0})}function b(N){j=Math.max(0,Math.min($.length-1,N));let A=$[j];p=A,F.querySelectorAll("button").forEach((P,nt)=>P.classList.toggle("ht-current",f[nt]===A.role));let u=ve(A).map(P=>c.find(nt=>nt.number===P)).filter(Boolean),Z=new Set((A.updated||[]).filter(P=>!A.stickers.includes(P)));k.clear();for(let P of u)k.has(P.place)||k.set(P.place,[]),k.get(P.place).push(P);M.highlight(new Map([...k].map(([P,nt])=>[P,nt[0]])),k,Z),et.disabled=j===0,ht.disabled=j+1===$.length,D.textContent=j+1+" / "+$.length,I.selectedIndex=j;let X=A.text[d].split(/\n\s*\n/).map(P=>e("p",{},P)),Q=X.length>1,wt=Wt(A,!0);if(C.classList.toggle("ht-long",Q),E.replaceChildren(e("h3",f.length?{id:"page-title",tabIndex:-1}:{},A.name),...X),Q||E.append(wt),B.replaceChildren(Q?wt:V),u.length>3){let P={en:"Numbers from this contributor",ru:"Номера от участника",da:"Numre fra deltageren"};T.replaceChildren(P[d]+" · "+u.length+" / "+a.sum.photos),Q||(V.textContent=a.sum.text[d])}else T.replaceChildren(...u.map(({id:P})=>e("a",{class:"ht-open",href:"#view=stickers&at="+P,"data-keep":"hunt-show-"+P,"aria-label":W("sticker.one",{n:P})},P," ›")));if(A.role==="attention"?T.append(ae()):u.length||T.append(vt()),v&&!L){let P=u[0];if(H.classList.toggle("none",!P),H.replaceChildren(),P){let nt=ut("sp-hero","hunt-big",()=>l(P.id),e("span",{class:"sp-flat",innerHTML:gt(P.id)}));nt.setAttribute("aria-label",W("sticker.one",{n:P.id})),H.append(nt)}}Y(),i.set("","people",r.indexOf(A)+1,A.id)}function Y(){if(!C.clientWidth)return;let N=Math.min(22,Math.floor(C.clientWidth/18));do if(y.style.fontSize=N+"px",y.scrollHeight<=C.clientHeight-(L?8:20)&&y.scrollWidth<=C.clientWidth)break;while(--N>=14)}return new ResizeObserver(Y).observe(C),document.fonts.ready.then(Y),G(""),Se(v,L,{board:C,grid:M.grid,glass:H,track:q,info:ct,eventBox:B,back:R,start:U,controls:S})})}function gn(t,n){let a={en:["Read more","Back to the start"],da:["Læs videre","Tilbage til starten"],ru:["Читать дальше","К началу"]}[n],s=e("button",{type:"button",class:"ht-continue",hidden:!0});t.after(s);let h=[];function m(){if(!h.length)return;let o=t.scrollTop,r=o+t.clientHeight,i=t.scrollHeight-r>1,l=o,w=r;if(o>1)for(let p of h)p.top<l-.5&&(l=Math.max(l,p.bottom));if(i)for(let p=h.length-1;p>=0;p--)h[p].bottom>w+.5&&(w=Math.min(w,h[p].top));t.style.setProperty("--cap",l-o+"px"),t.style.setProperty("--cut",r-w+"px"),s.toggleAttribute("data-up",!i),s.setAttribute("aria-label",s.title=a[i?0:1])}s.onclick=()=>{t.scrollTop=s.hasAttribute("data-up")?0:t.scrollTop+Math.max(20,t.clientHeight-48),m()},t.addEventListener("scroll",m,{passive:!0});function c(){h=[],s.hidden=!0,t.classList.remove("ht-long-text"),t.removeAttribute("tabindex"),t.style.removeProperty("--cap"),t.style.removeProperty("--cut")}function d(){if(t.scrollHeight<=t.clientHeight+1||!t.clientHeight)return;t.classList.add("ht-long-text"),t.tabIndex=0,s.hidden=!1;let o=t.closest(".rm-page"),r=o?.style.transform;r&&(o.style.transform="none");try{let i=t.getBoundingClientRect().top-t.scrollTop,l=document.createTreeWalker(t,NodeFilter.SHOW_TEXT),w=document.createRange();for(let f=l.nextNode();f;f=l.nextNode())if(!(!f.data.trim()||f.parentElement.closest("svg"))){w.selectNodeContents(f);for(let z of w.getClientRects())z.width&&z.height&&h.push({top:z.top-i,bottom:z.bottom-i})}h.sort((f,z)=>f.top-z.top);let p=t.querySelector(".ht-entry[aria-current=true]");p&&(t.scrollTop=p.getBoundingClientRect().top-i-2)}finally{r&&(o.style.transform=r)}m()}return{reset:c,measure:d}}function nr({given:t,page:n,data:a,cells:s,gridOf:h}){let{story:m,events:c,first:d,timeAt:o,dayAt:r}=cn(a);s=Bn(s,a.reported,t);let i=tt(),l=Me[i],w=new Intl.DateTimeFormat(i==="en"?"en-GB":i,{timeZone:"UTC",day:"numeric",month:"short",year:"numeric"}),p=b=>b?w.format(new Date(b)):l[15],f=b=>["first","print"].includes(b.id)&&b.to?w.formatRange(new Date(b.from),new Date(b.to)):p(b.from),z=b=>b.includes("discord.com/")?l[17]:b.includes("github.com/")?{en:"Open in the team’s list",ru:"Открыть в списке команды",da:"Åbn i gruppens liste"}[i]:l[6],g=b=>b.links?.length?Wt(b,!0):b.link&&_t(b.link,qt(b.link)),v=b=>{let Y=b.link?_t(b.link,""):e("article");Y.className="ht-entry",Y.dataset.card=b.id,Y.title=b.text[i],b.id===k.mark()&&Y.setAttribute("aria-current","true"),b.link&&Y.append(e("span",{class:"ht-card-link",title:z(b.link)},qt(b.link)));let N=a.status_labels?.[b.status]?.[i],A=/^[LU]\d+$/.test(b.id)?b.id:"",u=b.day&&e("time",{dateTime:b.day},un(p(b.day))),Z=[A,u,N&&e("strong",{class:"ht-status"},N)].filter(Boolean);return Y.append(e("h3",{},Z.length&&e("span",{class:"ht-origin"},Z.flatMap((X,Q)=>Q?[" · ",X]:[X])),b.title[i]),e("p",{},b.text[i])),Y},{sticker:L,hunt:k}=t,M={timeline:l[0]};a.search?.length&&(M.search=a.search_title[i]),M.lost=l[1],M.unknown=l[2];let E={lost:Le(a,"lost"),unknown:Le(a,"unknown"),search:Dn(a.search),reported:a.reported||[]};if(k.part()==="people"&&a.people?.length)return Vn({given:t,page:n,data:a,cells:s,gridOf:h},{first:d,events:c});if(k.part()==="all"&&a.full?.length||k.part()==="credits"&&a.credits?.items?.length){let b={...a,sum:{...a.sum,numbers_label:xn}};return ln({given:t,page:n,data:b,cells:s,gridOf:h,first:d,wall:oe,platformBars:Ce,graphic:ie,modes:M,stamp:p,chapterDate:f})}if(!k.part()&&!k.day()&&a.overview)return Un({given:t,page:n,data:a,cells:s,gridOf:h},{first:d,events:c},E,M);let y=k.part()==="reported"&&E.reported.length?"reported":Object.hasOwn(M,k.part())?k.part():"timeline",C=()=>y==="search"?1:re,I=Math.ceil((E[y]?.length||1)/C()),K=y==="search"?E.search.findIndex(b=>b.id===k.mark()):-1,$=K>=0?K:(Math.min(k.page(),I)-1)*C(),j=Tt(ze(k.day())?k.day():m[0].from),G=-1,q=!1,R=0;function U(){y==="timeline"?k.set(Et(j),"timeline"):y==="search"?k.set("",y,$+1,E.search[$].id):k.set("",y,$/C()+1)}(y==="search"||y!=="timeline"&&k.page()>I)&&U();let et=()=>c.findLastIndex(b=>b.n<=j),ht=()=>m.findLastIndex(b=>b.n<=j),D,S;function T(b=!0){cancelAnimationFrame(R),q=!1,b&&U()}function B(b,Y=-1,N=!0){T(!1),j=Math.max(0,Math.min(b,st)),G=Y,N&&k.set(Et(j),"timeline"),D()}function ct(){if(q){T(),D();return}j===st&&B(0);let b=performance.now()-o(j);q=!0,G=-1,D();let Y=0,N=A=>{if(!S.isConnected||n.hidden||n.dataset.spot!=="stickers/hunt")return T(!1);if(document.hidden||It()){T(),D();return}let u=r(Math.max(0,A-b));u!==j&&(j=u,j>=st?T():A-Y>=420&&(k.set(Et(j),"timeline"),Y=A),D()),q&&(R=requestAnimationFrame(N))};R=requestAnimationFrame(N)}function H(b){T(),L(b)}function V(b,Y=0){T(!1),y=b,$=Y,U(),D()}function it(b,Y){let N=b==="office",A=!Ht(),u=null,Z=e("nav",{class:"ht-years","aria-label":l[0],hidden:!0}),X="",Q=()=>G>=0?G:et(),P=oe(s,h,Y,d,x=>{if(y!=="timeline")return H((u?.get(x)||d.get(x)).id);let _=Q(),ot=c[_]?.place===x?c[_]:c.findLast(at=>at.place===x&&at.n<=j);ot&&H(ot.id)},A),{input:nt,track:kt,paint:kn}=_n(d,l[0]);kt.append(Z);let Te=x=>B(+nt.value,-1,x);nt.addEventListener("pointerdown",()=>{T(),D()}),nt.addEventListener("input",()=>Te(!1)),nt.addEventListener("change",()=>Te(!0)),nt.addEventListener("keydown",x=>{(x.key.startsWith("Arrow")||["Home","End"].includes(x.key))&&x.stopPropagation()});let Pe=Object.entries(M).map(([x,_])=>ut("ht-tab","hunt-"+x,()=>V(x),_)),bt=e("div",{class:"ht-body"}),Ct=e("div",{class:"ht-text"},e("h2",{id:"page-title",tabIndex:-1},vt()),e("nav",{class:"ht-tabs","aria-label":vt()},Pe),bt);S=e("section",{class:"ht-board"},Ct);let je=e("strong",{class:"ht-count"}),dt=e("div",{class:"ht-event ht-metal"}),Ut=e("div",{class:"ht-info"},je,dt),vn=a.overview?St(()=>H("hunt"),yn()):St(()=>H(""),W("stickers.all")),Vt=yt("hunt-play",()=>y==="timeline"?ct():V("timeline"),l[3]),He=e("div",{class:"ht-controls"}),qn=x=>{y==="timeline"?B(m[ht()+x].n):V(y,$+x*C())},Ae=x=>{let _=Q()+x;c[_]&&B(c[_].n,_)},Ee=(x,_)=>[-1,1].map((ot,at)=>ee("hunt-"+x+ot,"",()=>_(ot),at?"next":"prev")),[se,he]=Ee("step",qn),Oe=e("b");He.append(se,Oe,he);let[$t,Kt]=Ee("event",Ae),Gt=ut("ht-pick","hunt-number",()=>Q()<0?Ae(1):H(c[Q()].id));dt.append($t,Gt,Kt);let le=e("div",{class:"rs-glass ht-glass"}),Yt=ut("sp-hero","hunt-big",()=>y==="search"?H(u.values().next().value.id):Gt.click()),Re=e("span",{class:"sp-flat"});Yt.append(Re);let Zt=e("div",{class:"ht-paper",role:"img",hidden:!0});le.append(Yt,Zt);let Ie=gn(bt,i),Ne=gn(dt,i),Xt=x=>x.scrollHeight<=x.clientHeight+1&&x.scrollWidth<=x.clientWidth+1,Jt=()=>{if(!S.clientHeight||!Ct.isConnected)return;Ie.reset(),Ne.reset();let x=Math.min(22,Math.max(15,Math.floor(S.clientWidth/24))),_=Array.from({length:x-14},(ot,at)=>[x-at,0]);y==="timeline"&&_.push([15,1],[15,2]),_.push([17,3],[16,3],[15,3]);for(let[ot,at]of _)if(Ct.style.fontSize=ot+"px",at?Ct.dataset.tight=at:delete Ct.dataset.tight,Xt(bt)&&Xt(Ct))break;if(Ie.measure(),delete dt.dataset.tight,y!=="timeline"&&!Xt(dt)){for(let ot of[17,16,15])if(dt.dataset.tight=ot,Xt(dt))break}y!=="timeline"&&Ne.measure()},ce=new ResizeObserver(Jt);ce.observe(S),ce.observe(Ut),document.fonts.ready.then(Jt);let De=matchMedia("(prefers-reduced-motion: reduce)"),pe=()=>{It()&&q&&T(),D()},_e=new MutationObserver(pe);De.addEventListener("change",pe);let Be=new MutationObserver(x=>{Ct.isConnected?x.some(({target:_})=>bt.contains(_)&&_.matches?.(".ht-line .source-group"))&&Jt():(ce.disconnect(),De.removeEventListener("change",pe),_e.disconnect(),Be.disconnect())});_e.observe(document.documentElement,{attributes:!0,attributeFilter:["data-motion"]}),Be.observe(n,{childList:!0,subtree:!0});let zn=x=>e("div",{class:"ht-numbers"},x.map(_=>ut("ht-open","hunt-show-"+_.id,()=>H(_.id),W("sticker.one",{n:_.id})," ›")));function Mn(x){let _=x.stickers.map(pt=>c.find(mt=>mt.number===pt)).filter(Boolean);u=new Map(_.map(pt=>[pt.place,pt])),P.highlight(u);let ot=v(x);bt.replaceChildren(ot);let at={en:"Numbers with photos",ru:"Номера с фото",da:"Numre med foto"}[i],xt=_.length?zn(_):e("div",{class:"ht-totals"},e("span",{},at," · ",String(a.sum.photos)),e("span",{},a.sum.places+" "+l[7]));if(x.id==="help"&&(xt=we(t)),x.bars?.length){let pt={en:["Platforms","Entries with photos"],ru:["Площадки","Записи с фото"],da:["Platforme","Poster med foto"]}[i];xt=e("div",{class:"ht-totals"},e("span",{},pt[0]," · ",String(x.bars.length)),e("span",{},pt[1]," · ",String(x.bars.reduce((mt,ft)=>mt+ft.count,0))))}dt.replaceChildren(xt),kt.querySelector(".ht-bars")?.remove(),Z.hidden=!!x.bars?.length,Z.hidden?kt.append(Ce(x.bars)):Z.replaceChildren(...E.search.map((pt,mt)=>{let ft=ut("ht-tab","hunt-card-"+pt.id,()=>V("search",mt),String(mt+1));return ft.setAttribute("aria-label",ft.title=pt.title[i]),ft.setAttribute("aria-pressed",String(mt===$)),ft})),N&&!A&&!_.length&&fn(Zt,[x],[ot],i)}let Fe="",We="",Ue="";return D=()=>{let x=y==="timeline",_=y==="search",ot=P.paint(x?j:st,q),at=E[y],xt=x?ht():$/C(),pt=x?m.length:Math.ceil(at.length/C()),mt=y+"/"+xt,ft=x?Q():-1,Ve=Fe!==mt;if(Ve){if(Fe=mt,Pe.forEach(O=>O.setAttribute("aria-pressed",String(O.dataset.keep==="hunt-"+y))),bt.classList.toggle("ht-cards",!x),bt.classList.toggle("ht-search",_),X!==y&&(X==="search"&&(u=null,P.highlight(null),kt.querySelector(".ht-bars")?.remove()),X=y,kt.classList.toggle("by-year",!x),Ut.classList.toggle("by-year",!x),Ut.classList.toggle("ht-searching",_),Z.hidden=x,!x&&!_)){let O=new Map;at.forEach(({day:rt},lt)=>{let Pt=rt?.slice(0,4)||"?";O.has(Pt)||O.set(Pt,lt-lt%re)}),Z.replaceChildren(...Array.from(O,([rt,lt])=>ut("ht-tab","hunt-year-"+rt,()=>V(y,lt),rt)))}if(_)Mn(at[$]);else if(x){let O=m[xt]||m[0],rt=O.who?.filter(lt=>!O.text[i].includes(lt)).join(", ");bt.replaceChildren(e("article",{class:"ht-chapter",title:O.text[i]},e("div",{class:"ht-line"},e("time",{},f(O)),g(O)),e("h3",{},O.title[i]),e("p",{},O.text[i]),rt&&e("div",{class:"ht-source"},rt)))}else{let O=at.slice($,$+re),rt=O.map(v);bt.replaceChildren(...rt.slice(0,2)),dt.replaceChildren(rt[2]||e("span",{class:"ht-note"},a.sum.text[i])),N&&!A&&rt.length&&fn(Zt,O,rt,i,k.mark());for(let lt of Z.children)lt.setAttribute("aria-pressed",String(O.some(({day:Pt})=>(Pt?.slice(0,4)||"?")===lt.textContent)))}se.disabled=xt<1,he.disabled=xt>=pt-1;for(let[O,rt]of[se,he].entries()){let lt=l[(x?11:13)+O];rt.title=lt,rt.setAttribute("aria-label",lt)}Oe.textContent=`${x?l[5]:{en:"Page",ru:"Страница",da:"Side"}[i]} ${Math.max(1,xt+1)} / ${pt}`,bt.scrollTop=dt.scrollTop=0}Vt.disabled=x&&It();let $e=x?q?"Ⅱ "+l[4]:"▶ "+l[3]:l[0];Vt.textContent!==$e&&(Vt.firstChild.textContent=$e),x&&kn(j,p(Et(j)));let Ln=y==="reported"?a.overview.items.reported.label[i]:M[y],Ke=x?ot+" "+l[7]:Ln+" · "+at.length;Ke!==Ue&&(je.textContent=Ue=Ke);let Ge=x?y+"/"+ft:mt;if(Ge!==We){We=Ge;let O=x?c[ft]:u?.values().next().value;if(x){let rt=O?W("sticker.one",{n:O.id}):l[16],lt=O&&[O.by,O.where].filter(Boolean).join(" · ");$t.disabled=ft<=0,Kt.disabled=ft>=c.length-1;for(let[Pt,Ye]of[$t,Kt].entries())Ye.setAttribute("aria-label",Ye.title=l[9+Pt]);dt.replaceChildren($t,Gt,Kt),Gt.replaceChildren(...[e("strong",{},rt," ›"),O&&e("span",{},p(O.day)),O&&e("span",{class:"ht-by"},lt,!O.dated&&" · "+l[8])].filter(Boolean))}N&&!A&&(le.classList.toggle("none",x&&!O),Zt.hidden=x||!!O,Yt.hidden=!O,O&&(Re.innerHTML=gt(O.id),Yt.setAttribute("aria-label",W("sticker.one",{n:O.id}))))}Ve&&Jt()},D(),Se(N,A,{board:S,grid:P.grid,glass:le,track:kt,info:Ut,eventBox:dt,back:vn,start:Vt,controls:He})}return At(n,it)}export{sn as a,er as b,Se as c,nr as d};
