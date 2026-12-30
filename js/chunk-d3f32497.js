import{_39_a as be}from"./shared-3fe3916e.js";import{_40_a as ne,_40_b as wn}from"./shared-3fe3916e.js";import{a as Vt,c as $t}from"./chunk-04a71c6e.js";import{_41_a as Pt,_41_b as yn}from"./shared-3fe3916e.js";import{_42_a as Tt}from"./shared-3fe3916e.js";import{_46_b as Lt,_46_c as Nt,_46_d as ue}from"./shared-3fe3916e.js";import{d as bn,e as xn,o as Pe}from"./chunk-487a29c1.js";import{_48_c as ee}from"./shared-3fe3916e.js";import{_21_b as qt}from"./app-3fe3916e.js";import{_26_a as un}from"./app-3fe3916e.js";import{_8_f as te,_8_g as Te,_8_i as ge}from"./app-3fe3916e.js";import{_9_a as Qt,_9_d as mn,_9_f as fn,_9_p as gn}from"./app-3fe3916e.js";import{_10_M as Se,_10_ea as dn,_10_ja as fe,_10_q as Ut,_10_v as de,_10_w as me}from"./app-3fe3916e.js";import{_3_l as Jt,_3_u as e}from"./app-3fe3916e.js";import{_4_h as ct,_4_q as Wt,_4_w as V}from"./app-3fe3916e.js";import{_15_g as Xt}from"./app-3fe3916e.js";function Fn(t,{place:n,id:r,exact:h,match:l,highest:b,report:d}){return+r>b?{en:"The highest known number is "+b+`.
Check the number in your photo.`,ru:"Самый большой известный номер "+b+`.
Сверьте номер со снимком.`,da:"Det højeste kendte nummer er "+b+`.
Tjek nummeret på dit foto.`}[t]:d?{en:"Place "+n+" · "+d.id+` · Only reported.
A photo can confirm the sign.`,ru:"Место "+n+" · "+d.id+` · Только со слов.
Подтвердите знак на фото.`,da:"Plads "+n+" · "+d.id+` · Kun omtalt.
Et foto kan bekræfte tegnet.`}[t]:h?{en:"There is a photo of "+r+" at place "+n+`.
You can send a clearer photo.`,ru:"Фото №"+r+" уже есть на месте "+n+`.
Можно прислать более чёткий снимок.`,da:"Der er et foto af "+r+" på plads "+n+`.
Du kan sende et tydeligere foto.`}[t]:l?{en:"Sticker "+l.id+" shows the sign at place "+n+`.
Your photo can confirm it.`,ru:"На месте "+n+" уже есть знак со стикера "+l.id+`.
Ваше фото поможет его подтвердить.`,da:"Klistermærke "+l.id+" viser tegnet på plads "+n+`.
Dit foto kan bekræfte det.`}[t]:{en:"Place "+n+` is empty.
Your photo will fill it.`,ru:"Место "+n+` пустует.
Ваше фото его заполнит.`,da:"Plads "+n+` er tom.
Dit foto vil udfylde den.`}[t]}function kn({given:t,first:n,events:r,light:h,cells:l}){let b=ct(),d=wn(b),g=Math.max(...r.map(u=>u.number)),i=t.hunt.mark(),a=e("input",{id:"hunt-number","data-keep":"hunt-check",type:"text",inputMode:"numeric",maxLength:4,autocomplete:"off",value:ne(i)?te(+i):i.slice(0,12),placeholder:{en:"Number",da:"Nummer",ru:"Номер"}[b],"aria-describedby":"hunt-result"}),o=e("div",{id:"hunt-result",role:"status","aria-live":"polite",hidden:!0}),s=e("button",{type:"button",class:"hn-reset",hidden:!0,onclick:()=>{a.value="",q(),a.focus()}},d[5]),c=()=>{let u=ne(a.value);if(!u&&a.value.trim()){q(),a.focus();return}t.add("","",{kind:"sticker",number:u?te(u):""})},p=e("form",{class:"hn-check",onsubmit:u=>{u.preventDefault(),c()}},e("div",{class:"hn-row"},e("label",{htmlFor:a.id},d[0]),a,s),o,be(d[2],{type:"submit","data-keep":"hunt-photo"}),e("div",{class:"hn-links"},e("button",{type:"button",class:"hn-link","data-keep":"hunt-sighting",onclick:()=>t.add("","",{kind:"sighting"})},d[3]," ›"),e("button",{type:"button",class:"hn-link","data-keep":"hunt-theories",onclick:()=>t.go("theories")},V("theories.door")," ›"))),m=null;function q(){let u=a.value.trim(),k=ne(u),C=k?{id:te(k),place:Ut(k),exact:r.find(T=>T.number===k),match:n.get(Ut(k)),report:l[Ut(k)-1]?.report,highest:g}:null;a.setAttribute("aria-invalid",String(!!(u&&!k))),s.hidden=o.hidden=!u,o.textContent=C?Fn(b,C):u?d[4]:"",p.classList.toggle("hn-active",!!u);let H=document.activeElement===a,x=H&&globalThis.visualViewport?.height<globalThis.innerHeight*.8;m=H&&(x||u.length<3)?C:null,h(C,!m),t.hunt.set("","",1,C?.id||"")}return a.addEventListener("input",q),a.addEventListener("keydown",u=>{u.key==="Escape"&&a.value&&(u.stopPropagation(),u.preventDefault(),s.click())}),a.addEventListener("focus",()=>a.select()),a.addEventListener("blur",()=>{let u=ne(a.value);u&&(a.value=te(u)),m&&h(m),m=null}),i&&q(),p}var vn=`@layer parts{/* The extra routes share the board. The date and the document share the shelf. */\r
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
}`;fe("hunt-read",vn);var At=t=>"#view=stickers&at=hunt&part="+t,qn="#view=people&list=stickers",Ne=()=>({en:["People","Raezores’s notes","Source","Entries with photos","Scroll through the hunt","Year","Top"],ru:["Люди","Записки Raezores","Источник","Записи с фото","Прокрутить ленту","Год","Начало"],da:["Personer","Raezores’ noter","Kilde","Poster med foto","Rul gennem jagten","Årstal","Start"]})[ct()],jt=(t,n)=>e("a",{href:t==="people"?qn:At(t),"data-keep":"hunt-"+t},Pt(At(t),n)),xe=()=>jt("channels",{en:"Channels",ru:"Каналы",da:"Kanaler"}[ct()]);function zn(t){if(!t.full?.length)return null;let n=t.search.find(r=>r.id==="help");return e("nav",{class:"ht-more"},jt("all",t.full_title[ct()]),t.people?.length&&jt("people",{en:"Who helped with the sticker hunt",ru:"Кто помог в охоте на стикеры",da:"Hvem hjalp med jagten på klistermærkerne"}[ct()]),n&&e("a",{href:At("search")+"&card=help","data-keep":"hunt-help"},Pt(At("search"),n.title[ct()])),t.credits?.items?.length?jt("credits",t.credits.short[ct()]):null)}var Ie=t=>be(V("stickers.panel.have"),{"data-keep":"hunt-send",onclick:()=>t.add("","",{kind:"sticker"})});function re(t){if(!t.research?.link)return null;let n=ee(t.research.link,Pt(t.research.link,Ne()[1]));return n.className="hr-document",n}var Un={photos:["Sticker in a photo","Mærke med foto","стикер с фото","стикера с фото","стикеров с фото"],places:["Place with a sign","Plads med tegn","место со знаком","места со знаком","мест со знаком"],missing:["Place still empty","Tom plads","пустое место","пустых места","пустых мест"],lost:["Lost sticker","Mistet mærke","потерянный стикер","потерянных стикера","потерянных стикеров"],unknown:["Unknown sticker","Ukendt mærke","неизвестный стикер","неизвестных стикера","неизвестных стикеров"],reported:["Report without a photo","Melding uden foto","сообщение без фото","сообщения без фото","сообщений без фото"],years:["Year of searching","År med søgning","год поисков","года поисков","лет поисков"]};function De(t,n,r,h){let l=new Intl.PluralRules(h).select(r),[b,d,g,i,a]=Un[n];return h==="ru"?l==="one"?g:l==="few"?i:a:l==="one"?h==="da"?d:b:t.items[n].label[h]}function Vn(t,n){if(n==="da")return t+" "+(t===1?"klistermærke":"klistermærker")+" på væggen";if(n==="en")return t+(t===1?" sticker":" stickers")+" on the wall";let r=new Intl.PluralRules("ru").select(t);return t+" "+(r==="one"?"стикер":r==="few"?"стикера":"стикеров")+" на стене"}var Be=t=>[...new Set([...t.stickers,...t.updated||[]])];function ae(t,n=!1){let r=[t.link,...t.links||[]].filter(Boolean);return e("div",{class:"hr-links"},r.length?yn(r,n):null)}function $n(t){let n=new Map;for(let[d,g]of Object.entries({chapter:t.chapters,search:t.search,record:t.records||[],person:t.people,research:t.research.cards,reported:t.reported,card:t.cards}))for(let i of g)n.set((i.kind||d)+"/"+i.id,i);let r=[{kind:"intro",mark:""}],h=new Set,l="";for(let{kind:d,year:g,id:i}of t.full){let a=n.get(d+"/"+i);if(!a)continue;let o=g?String(g):d==="person"?"people":d==="record"?"records":d,s=!h.has(o);s&&(l=o),h.add(o),(d!=="search"||i!=="help")&&r.push({kind:d,item:a,mark:l,first:s})}let b=n.get("search/help");return b&&r.push({kind:"search",item:b,mark:"help",first:!0}),r}function Kn({data:t,platformBars:n,stamp:r,chapterDate:h,given:l},b){let{kind:d,mark:g,first:i,item:a}=b,o=ct(),s=Ne(),c=t.sum,p=y=>e("h3",{class:"hr-section"},y),m=e("article",{class:"hr-piece","data-kind":d});if(d==="intro"){let y=Object.entries(c.numbers_by_year).map(([S,J])=>({label:S,count:J}));return m.append(e("h2",{id:"hr-start"},Tt()),e("p",{},t.overview.intro[o]),e("figure",{},e("figcaption",{},c.numbers_label[o]),n(y))),m}m.dataset.record=a.id,i&&g!=="help"&&(g==="research"?m.append(p(t.research.title[o]),re(t),e("p",{},t.research.text[o])):g==="people"?m.append(p(t.people_title[o]),e("p",{},t.people_note[o])):g==="records"?m.append(p(t.records_title[o])):g==="search"?m.append(p(t.search_title[o])):m.append(p(g)));let q=a.from||a.day,u={lost:t.overview.items.lost,unknown:t.overview.items.unknown,reported:t.overview.items.reported}[d],C=[(a.from?h(a):q&&r(q))?.replace(/\sг\.$/,""),u?.label[o],a.status&&t.status_labels[a.status][o]].filter(Boolean),H=[],x=d==="person"?Be(a):a.stickers||[],T=d==="person"&&x.length>3;for(let y of T?[]:x){let S=String(y).padStart(3,"0"),J=qt(S);J&&H.push(e("button",{class:"hr-sticker",type:"button","aria-label":V("sticker.one",{n:S}),"data-number":S,innerHTML:J,onclick:()=>l.sticker(S)}))}if(!H.length&&(d==="lost"||d==="unknown")){let y=a.symbol==="."?"•":a.symbol;H.push(e("span",{class:"hr-sticker hr-blank","aria-hidden":!0},y&&ge(y)))}let O=/^\d{4}$/.test(g)?g:q?.slice(0,4);O&&!H.length&&(!i||g!==O)&&m.append(p(O));let D=e("div",{class:"hr-copy"},C.length>0&&e("div",{class:"hr-when"},C.join(" · ")),e("h4",{},a.name||a.title[o]),a.text[o].split(/\n\s*\n/).map(y=>e("p",{},y)),ae(a));return H.length&&D.append(e("div",{class:"hr-stamps"},H)),T&&D.append(e("div",{class:"hr-links"},e("a",{href:At("people")+"&person="+encodeURIComponent(a.id)},Pt(At("people"),Vn(x.length,o))))),a.bars?.length&&D.append(e("figure",{},e("figcaption",{},s[3]),n(a.bars))),g==="help"&&(D.append(Ie(l)),t.credits?.items?.length&&D.append(jt("credits",t.credits.title[o]))),m.append(D),m}function Gn(t){return[{mark:""},...t.items.map((n,r)=>({item:n,first:!0,mark:String(r+1).padStart(2,"0")}))]}function Yn({credits:t},{item:n,mark:r}){let h=ct();if(n)return e("article",{class:"hr-piece","data-record":n.id},e("h4",{},r,"  ",n.title[h]),e("p",{},n.text[h]),ae(n));let l=e("button",{class:"ht-open",type:"button","aria-live":"polite","data-keep":"hunt-copy",onclick:()=>un(t.line,l)},V("card.copy")),b=e("p",{class:"hr-line",lang:"en"});for(let d of t.line.split(/(?<=[^:/]\/)/))b.append(d,e("wbr"));return e("article",{class:"hr-piece","data-kind":"intro"},e("h2",{},t.title[h]),e("p",{},t.intro[h]),b,e("div",{class:"hr-actions"},l,xe()))}function Zn({paper:t,run:n,slider:r,tabs:h,rows:l,given:b,make:d,page:g,head:i}){let a=b.hunt.part()==="credits",o=new Map([["",0]]);l.forEach((z,P)=>{z.first&&o.set(z.mark,P)});let s=new Map,c=[0],p=[],m=0,q=-1,u=0,k=0,C=b.hunt.mark(),H=0,x=null,T=()=>{for(let z=0;z<l.length;z++)c[z+1]=c[z]+p[z];n.style.height=c.at(-1)+"px"},O=z=>{let P=0,G=l.length;for(;P+1<G;){let ht=P+G>>1;c[ht]<=z?P=ht:G=ht}return P},D=z=>{let P=d(l[z]);return s.set(z,P),n.insertBefore(P,s.get(z+1)||null),P},y=z=>{for(let P of h.children)P.setAttribute("aria-pressed",String(z===P.value));if(a)for(let[P,G]of s)G.setAttribute("aria-current",String(l[P].mark===z));else z!==C&&b.hunt.part()==="all"&&b.hunt.set("","all",1,z);C=z};function S(){if(m=0,!t.clientHeight||!t.clientWidth)return;let z=q<0?C==="help":t.scrollTop+t.clientHeight>=n.clientHeight-1,P=t.clientWidth!==u||t.clientHeight!==k,G=q<0?o.get(C)||0:O(t.scrollTop+.5),ht=q<0?0:t.scrollTop-c[G];if(P){u=t.clientWidth,k=t.clientHeight;let U=parseFloat(getComputedStyle(n).lineHeight);for(let F=0;F<l.length;F++){let et=l[F],gt=et.item?.text[ct()].length||200;p[F]=Math.ceil(U*(5+Math.ceil(gt/(u/(U*.47))))+(et.first?66:0)+(et.item?.stickers?.length?95:0))}T()}q=a?0:Math.max(0,G-1);let ft=c[G]+ht,Z=G;for(;Z<l.length&&c[Z]<ft+k;)Z++;Z=a?l.length:Math.min(l.length,Z+1);for(let[U,F]of s)(U<q||U>=Z)&&(F.remove(),s.delete(U));for(let U=Z-1;U>=q;U--)s.has(U)||D(U);if(P){let U=i.querySelector(".hr-roller").getBoundingClientRect().bottom,F=Math.max(0,U-t.getBoundingClientRect().top),et=getComputedStyle(s.get(G));H=F+parseFloat(et.paddingBottom)+parseFloat(et.lineHeight)}let M=!1;for(let[U,F]of s){let et=F.offsetHeight;et!==p[U]&&(p[U]=et,M=!0)}M&&T();for(let[U,F]of s)F.style.top=c[U]+"px";let I=Math.max(0,n.clientHeight-k);if(M||P){let U=z?I:c[G]+ht;Math.abs(t.scrollTop-U)>.5&&(t.scrollTop=U)}let N=t.scrollTop;r.max=Math.max(1,I),r.value=N,x&&Math.abs(N-x.top)>1&&(x=null);let Q=I-N<=1&&o.has("help")?"help":l[O(N+H)].mark;y(x?.key??Q),(c[Z]<N+k-1||c[q]>N+1)&&J()}function J(){m||(m=requestAnimationFrame(S))}function mt(z){t.scrollTop=c[o.get(z)]||0,a&&(x={key:z,top:t.scrollTop}),S()}h.addEventListener("click",({target:z})=>{let P=z.closest("button");P&&mt(P.value)}),r.addEventListener("input",()=>{t.scrollTop=Number(r.value)}),t.addEventListener("scroll",J,{passive:!0}),t.addEventListener("keydown",z=>{let P={ArrowDown:55,ArrowUp:-55,PageDown:k*.86,PageUp:-k*.86,Home:-1/0,End:1/0}[z.key];P!=null&&(z.stopPropagation(),z.preventDefault(),t.scrollTop=Math.min(n.clientHeight,Math.max(0,t.scrollTop+P)))}),r.addEventListener("keydown",z=>{["PageDown","PageUp"].includes(z.key)&&(z.preventDefault(),t.scrollTop+=z.key==="PageDown"?k*.86:-k*.86),z.stopPropagation()});let B=new ResizeObserver(J);B.observe(t);let L=new MutationObserver(()=>{t.isConnected||(B.disconnect(),L.disconnect(),cancelAnimationFrame(m))});L.observe(g,{childList:!0,subtree:!0}),document.fonts.ready.then(J)}function Xn(){let t=Array.from({length:31},(r,h)=>'<path d="M'+(181+h*11)+' 18v17" stroke="#141212" stroke-width="5"/>').join(""),n=[32,115,891,968].map(r=>'<g transform="translate('+r+' 27)"><circle r="7" fill="#131011"/><circle r="5" fill="#544742"/><path d="M-3 3L3 -3" stroke="#141213" stroke-width="2"/></g>').join("");return e("div",{class:"hr-head","aria-hidden":!0,innerHTML:`<svg viewBox="0 0 1000 100" preserveAspectRatio="none" width="100%" height="100%">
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
  </svg>`})}function Mn(t){let{data:n,page:r,cells:h,gridOf:l,first:b,wall:d,given:g,graphic:i,modes:a}=t,o=ct(),s=Ne(),c=g.hunt.part()==="credits"?n.credits:null,p=c?Gn(c):$n(n);return $t(r,(m,q)=>{let u=!Vt(),k=m==="office",C=Nt(()=>g.sticker("hunt"),n.overview.title[o]),H=Lt("hunt-people",qn,s[0]),x=c?c.title[o]:n.full_title[o],T=e("div",{class:"hr-run"}),O=e("div",{class:"hr-paper",tabIndex:0,role:"region","aria-label":x},T),D=e("input",{class:"hr-slider",type:"range",min:0,max:1e3,value:0,"aria-label":s[4],"aria-orientation":"vertical"}),y=(M,I)=>e("button",{type:"button",class:"hr-tab",value:M,"data-keep":"hunt-go-"+M},I),S=e("nav",{class:"hr-tabs","aria-label":c?x:s[5]},y("",s[6]));for(let{first:M,mark:I,item:N}of p){if(!M||!c&&!/^\d{4}$/.test(I))continue;let Q=y(I,I);c&&(Q.title=N.title[o],Q.setAttribute("aria-label",I+" "+Q.title)),S.append(Q)}let J=Xn(),mt=e("div",{class:"hr-case"},J,S,O,e("div",{class:"hr-feed"},D)),B=e("div",{class:c?"hr-machine hr-credits":"hr-machine"},mt),L=(M,I,N)=>({on:[M],node:I,quad:N}),z={on:["printer"],kind:"screen",window:(M,I)=>[0,0,M,I],node:B};B.style.setProperty("--hardware",i("office-stickers-back-dark")),B.style.setProperty("--paper",i("office-stickers-paper-dark")),B.style.setProperty("--roller-strap",i("place-map-strap")),Zn({paper:O,run:T,slider:D,tabs:S,rows:p,given:g,head:J,make:M=>c?Yn(n,M):Kn(t,M),page:r});let G=e("h1",{id:"page-title",tabIndex:-1},x);if(u)return B.classList.add("hr-phone"),B.style.setProperty("--room-photo",i(k?"office-stickers-back-dark":"place-stickers-back-dark")),B.append(e("div",{class:"hr-foot"},C,G,H)),[z];let ht=d(h,l,q,b,M=>g.sticker(b.get(M).id),!1);ht.paint(1/0,!1);let ft=e("section",{class:"hr-guide"},G);if(c)for(let{mark:M,item:I}of p.slice(1))ft.append(e("button",{type:"button",class:"ht-open",onclick:()=>S.children[Number(M)].click()},M,"  ",I.title[o]));else ft.append(e("p",{},n.research.text[o]),re(n),jt("people",n.people_title[o]));let Z=[L("lines",ht.grid),L("plate-1",C)];if(k){let M=n.arrivals[0],I=e("div",{class:"rs-glass ht-glass"},e("button",{class:"sp-hero",type:"button","aria-label":V("sticker.one",{n:M.number}),onclick:()=>g.sticker(String(M.number).padStart(3,"0"))},e("span",{class:"sp-flat",innerHTML:qt(M.number)})));Z.push(L("glass",I,[[298,155],[669,155],[669,526],[298,526]]),L("glass",e("div",{class:"hr-left"},G,c?jt("all",n.full_title[o]):re(n)),[[291,557],[680,557],[680,749],[291,749]]))}else{let M=c?Lt("hunt-all",At("all"),n.full_title[o]):Lt("hunt-timeline",At("timeline"),a.timeline);Z.push(L("slide",ft),L("plate-2",M,[[653,793],[880,780],[880,827],[653,841]]));let I=c?e("div",{class:"hr-legend"},e("b",{},jt("people",n.people_title[o])),e("span",{},n.people_note[o])):e("div",{class:"hr-legend"},e("b",{},n.sum.photos+" "+De(n.overview,"photos",n.sum.photos,o).toLowerCase()),e("span",{},n.sum.text[o]));Z.push(L("words",I))}return[...Z,z]})}var _e=Date.UTC(2019,11,1),dt=(Date.UTC(2026,11,31)-_e)/864e5,Kt=t=>new Date(_e+t*864e5).toISOString().slice(0,10),It=t=>Math.round((Date.parse(t)-_e)/864e5),ye=t=>{let n=It(t);return n>=0&&n<=dt&&t===Kt(n)};function Cn({arrivals:t,chapters:n}){let r=t.map(i=>({...i,n:It(i.day),id:String(i.number).padStart(3,"0")})).sort((i,a)=>i.n-a.n),h=new Map;for(let i of r)h.has(i.place)||h.set(i.place,i);let l=n.map(i=>({...i,n:It(i.from)})).sort((i,a)=>i.n-a.n),b=[...new Set([0,...r.map(({n:i})=>i),...l.map(({n:i})=>i),dt])].sort((i,a)=>i-a),d=b.map((i,a)=>3e4*(.3*i/dt+.7*a/(b.length-1)));function g(i,a,o){let s=a.findIndex(c=>c>i);return s<0?o.at(-1):o[s-1]+(o[s]-o[s-1])*(i-a[s-1])/(a[s]-a[s-1])}return{first:h,events:r,story:l,timeAt:i=>g(i,b,d),dayAt:i=>Math.floor(g(i,d,b))}}var Ln=`@layer parts{/* The heading and the story use the same board as the other sticker pages. */\r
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
.ht-summary { padding: .36em .5em; border-inline-start: 5px solid transparent; }\r
.ht-summary[data-selected] { border-color: currentColor; background: #a57d4233; }\r
.ht-glass .ht-paper[data-card] { cursor: zoom-in; }\r
.ht-record-detail { padding: 26px; max-width: min(90vw, 680px); }\r
.ht-record-detail > button { margin-inline-start: auto; }\r
.ht-record-detail .ht-paper { position: relative; display: grid; place-items: center; margin: 1em auto; width: min(44vw, 32vh); aspect-ratio: 1; background: #f2e6d0; color: #241e15; }\r
.ht-record-detail .ht-mark { font-size: min(28vw, 22vh); line-height: 1; }\r
.ht-record-detail .ht-entry { color: var(--ink); font-size: 19px; }\r
.ht-record-detail .ht-entry p { line-height: 1.45; margin-top: .5em; }\r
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
.ht-glass .ht-first-photo:not([hidden]) {\r
  display: grid; place-content: center; gap: .5em; background: none; color: #271a11;\r
  width: 100%; height: 100%; padding: 8%; border: 0; text-wrap: balance;\r
  font: 600 calc(var(--h) * .102)/1.07 var(--head);\r
}\r
.ht-first-photo span { font: 600 .6em/1.2 var(--sans); text-decoration: underline; }\r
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
\r
.rm .ht-glass .sp-flat > img.ht-original {position:static; width:100%; height:100%; object-fit:contain}\r
.ht-event:has(.ht-snapshot) {grid-template-columns:10% 22% 1fr 10%}\r
.ht-event .ht-snapshot {height:100%; min-height:0; padding:0; border:none; background:none; cursor:zoom-in}\r
.ht-event .ht-snapshot img {display:block; width:100%; height:100%; object-fit:contain; max-height:95px}\r

.ht-intro:has(.ht-contribution) {grid-template-columns:27% minmax(0,1fr);gap:4%;align-items:center;grid-template-rows:100%}
.rm .ht-contribution {display:grid; grid-template-rows:minmax(0,1fr) auto; grid-template-columns:100%; padding:3%;width:100%;height:100%;box-sizing:border-box;min-height:0;border:0;background:none;color:inherit;cursor:zoom-in}
.rm .ht-glass .ht-contribution {color:#281f16;font-size:20px;padding:7%}
.rm .ht-contribution :is(img,span,svg) {display:block;width:100%;height:100%;min-height:0;object-fit:contain}
.rm .ht-contribution b {font:650 1em/1.04 var(--head);text-align:center}
.rm .ht-grid button[data-selected] {outline:3px solid #f9e7ac;outline-offset:2px}
}`;fe("sticker-hunt",Ln);var We={en:["Timeline","Lost","Unknown","Play","Pause","Chapter","Source","of 108 places","Date of the photo not known","Previous event","Next event","Previous chapter","Next chapter","Previous cards","Next cards","Date not known","First sticker photo","Read the message","Cards"],ru:["По датам","Потеряны","Без номера","Пуск","Пауза","Глава","Источник","из 108 мест","Дата фото неизвестна","Предыдущее событие","Следующее событие","Предыдущая глава","Следующая глава","Предыдущие карточки","Следующие карточки","Дата неизвестна","Первое фото стикера","Открыть сообщение","Карточки"],da:["Tidslinje","Mistet","Ukendt","Start","Pause","Kapitel","Kilde","af 108 pladser","Ukendt fotodato","Forrige hændelse","Næste hændelse","Forrige kapitel","Næste kapitel","Forrige kort","Næste kort","Ukendt dato","Første foto af et klistermærke","Læs beskeden","Kort"]},we=3,Ue=(t,n)=>t.cards.filter(r=>r.kind===n).sort((r,h)=>(r.day||"9999").localeCompare(h.day||"9999"));function wa(t,n){let r=t.cards.find(l=>l.id===n)?.kind;if(!r)return"";let h=Ue(t,r).findIndex(l=>l.id===n);return Ht(r)+"&page="+(Math.floor(h/we)+1)+"&card="+encodeURIComponent(n)}var Sn=["platforms","letters","wait296","pair178","box223","again","missing","help"],Qn=["raezores","pitch_bright","dragonslayer875","kobutsu","phoenix","dad3ank","zet","athelas","gsbase","tranceformation","aperson1","darkmatter","bhkr","man","neo","pex","lilalottee","theninjadefuse","colinfrick","kappa","panda","santi","heritage"];function tr(t=[]){return[...Sn.map(r=>t.find(h=>h.id===r)).filter(Boolean),...t.filter(r=>!Sn.includes(r.id))]}var jn=t=>t.replace(/\sг\.$/,""),xt=(t,n,r,...h)=>e("button",{type:"button",class:t,"data-keep":n,onclick:r},h),st=(t,n,r)=>({on:[t],node:n,quad:r}),An=t=>`${t/dt*100}%`,Tn=(t,n,r=0)=>{let h=e("i",{class:t,"aria-hidden":!0});return h.style.left=An(n),r&&h.style.setProperty("--rise",String(r)),h},ke=t=>`url("${new URL(Xt[t],document.baseURI)}")`;function er(t,n){let r=e("div",{class:"ht-rail"});for(let i=0;i<85;i++){let a=new Date(Date.UTC(2019,11+i,1)).toISOString().slice(0,10),o=a.endsWith("01-01"),s=Tn(o?"ht-year":"ht-month",It(a));o&&s.append(a.slice(0,4)),r.append(s)}let h=[...t.values()].map(({n:i,place:a})=>{let o=Tn("ht-notch",i);return o.dataset.place=a,r.append(o),{n:i,tick:o}}),l=e("output",{class:"ht-tag","aria-live":"off"}),b=e("span",{class:"ht-hand"}),d=e("input",{type:"range",min:"0",max:String(dt),step:"1","data-keep":"hunt-day","aria-label":n});r.append(b,l,d);let g=e("div",{class:"ht-metal ht-track"},r);return new ResizeObserver(()=>{let i=r.clientWidth;if(!i)return;let a=[];for(let{n:o,tick:s}of h){let c=i*o/dt,p=0;for(;a[p]!==void 0&&a[p]>c-2.5;)p++;a[p]=c,s.style.setProperty("--row",p)}r.style.setProperty("--rows",Math.max(a.length,3))}).observe(r),{track:g,input:d,paint(i,a){d.value=i,d.setAttribute("aria-valuetext",a),l.textContent=jn(a),l.classList.toggle("left",i>dt*.55),r.style.setProperty("--day",An(i));for(let o of h)o.tick.classList.toggle("past",o.n<=i)}}}function nr(t,n,r){let h=new Map((n||[]).map(l=>[l.id,l]));return t.map(l=>{if(!l.heard)return l;let b=l.found.map(d=>h.get(d)).find(d=>d&&Ut(d.number)===l.n);return b?{...l,report:{id:b.id,n:ye(b.day)?It(b.day):dt,open:()=>r.sticker(b.id)}}:l})}function ve(t,n,r,h,l,b,d=!1){let g=t.map(({n:p,letter:m,symbol:q,report:u})=>{let k=h.get(p);return u&&!k?{n:p,letter:m,symbol:q,heard:!0,report:u,found:[u.id]}:{n:p,letter:m,blank:d&&!k,found:k?[k.id]:[],symbol:k?.symbol==="."?"•":k?.symbol||""}}),a=n(g,null,{onCell:p=>{let m=g[p-1]?.report;m?m.open():l(p)},face:({n:p,symbol:m})=>e("span",{class:"ht-face","aria-hidden":!0,innerHTML:qt(h.get(p).number,m)})});a.classList.add("ht-grid");let o=g.map(({n:p,symbol:m,report:q})=>{let u=a.querySelector(`[data-cell="${p}"]`),k=h.get(p),C=!q&&m&&(fn()==="symbols"?gn(Qt[m],m):mn[Qt[m]]);return C&&(u.style.cssText=bn(C)),b&&k&&(u.dataset.number=k.id),{key:u,n:p,event:k,paint:C,report:q,symbol:m}});b?(a.classList.add("ln"),a.replaceChildren(...o.map(({key:p})=>e("span",{class:"ln-hold"},p)))):r(g,a);function s(p,m,q){a.classList.toggle("ht-dim",!!p);for(let u of o){let{key:k,event:C,n:H}=u;if(u.report)continue;let x=p?.get(H),T=x||C,O=k.closest(".ln-hold"),D=m?.get(H);if(O.classList.toggle("ht-lit",!!x),O.classList.toggle("ht-update",!!x&&q?.has(T.number)),!T||!D&&!u.stack&&T===(u.shown||C))continue;let y=k.querySelector(".ht-face");u.stack=D,D?.length>1?(y.replaceChildren(...D.map(S=>e("span",{class:q.has(S.number)?"ht-slip ht-later":"ht-slip",innerHTML:qt(S.id,S.symbol)}))),k.title=D.map(S=>V("sticker.one",{n:S.id})).join(", ")):(y.innerHTML=qt(T.id,T.symbol),k.title=V("stickers.cell.open",{n:T.id})),k.setAttribute("aria-label",k.title),b&&(k.dataset.number=D?.length>1?"":T.id),u.shown=T}}let c=-1;return{grid:a,highlight:s,paint(p,m){let q=0;for(let{key:u,n:k,event:C,paint:H,report:x,symbol:T}of o){let O=C||x,D=O&&O.n<=p,y=!!(C&&D);if(y&&q++,c>=0&&(!O||D===O.n<=c))continue;let S=u.closest(".ln-hold");S.classList.toggle("lit",y),u.className=y?`cell known${xn(H)}`:D?"cell heard":"cell empty",u.disabled=!D,u.title=y?V("stickers.cell.open",{n:C.id}):D?Wt(V("stickers.cell.reported",{n:k,symbol:Wt(Te(T))}))+" · "+x.id:V("stickers.cell.empty",{n:k}),u.setAttribute("aria-label",u.title),y&&m&&!Jt()&&S.animate([{filter:"brightness(2.1)"},{filter:"brightness(1)"}],{duration:600,easing:"ease-out"})}return c=p,q}}}function Fe(t,n,r){t.dataset.card=n.id;let h=n.symbol==="."?"•":n.symbol;if(n.kind==="reported")t.replaceChildren(e("span",{class:"hn-report-label"},n.id," · ",V("stickers.legend.told")));else{let l=h?ge(h):e("span",{},"?");l.className="ht-mark "+(Qt[h]||"question"),t.replaceChildren(l)}t.setAttribute("aria-label",n.title[r]+" · "+(h||"?"))}function Ve(t){let n=Math.max(1,...t.map(r=>r.count));return e("ol",{class:"ht-bars"},t.map(({label:r,count:h})=>{let l=e("i",{"aria-hidden":!0});return l.style.setProperty("--share",String(h/n)),l.hidden=!h,e("li",{},e("span",{},r),l,e("b",{},String(h)))}))}function $e(t,n,{board:r,grid:h,glass:l,track:b,info:d,eventBox:g,back:i,start:a,controls:o,legend:s}){let c=m=>m.style.setProperty("--hardware",ke("office-stickers-back-dark"));for(let m of[b,g])c(m);if(n){let m=e("div",{class:"ht-wall"},s?.title,h,s?.key),q=e("div",{class:"ht-small"},r,s&&d,m,b,!s&&d,e("div",{class:"ht-footer"},i,a,o));return c(q),q.style.setProperty("--red-room",ke("place-stickers-back-dark")),[{on:["hunt"],kind:"screen",window:(u,k)=>[0,0,u,k],node:q}]}let p=st("lines",h);return t&&s?[st("sheet",r),p,st("glass",l),st("glass",d,[[296,617],[871,617],[871,782],[296,782]]),st("plate-1",i),st("plate-2",a),st("strip",o)]:t?[st("sheet",r),p,st("glass",l),st("strip",b,[[914,186],[1394,186],[1394,292],[914,292]]),st("glass",d,[[291,557],[864,557],[864,779],[291,779]]),st("plate-1",i),st("plate-2",a),st("strip",o)]:[st("slide",r),p,st("words",d),st("words",b,s?[[1128,776],[1930,736],[1930,846],[1128,894]]:[[1128,768],[1935,725],[1935,801],[1128,852]]),st("plate-1",i),st("plate-2",a),st("plate-3",o)]}var Hn={en:"Numbers that first appeared in photos",ru:"Номера, которые впервые появились на фото",da:"Numre, der for første gang blev vist på fotos"},En=()=>({en:"Overview",ru:"Обзор",da:"Overblik"})[ct()],Ht=t=>"#view=stickers&at=hunt&part="+t,rr=()=>({en:["More about the hunt","Check a number",`Open the box.
A white sticker holds the black paper by the disc.
Leave the paper sealed.
Photograph the sign and number together.`],ru:["Ещё об охоте","К проверке номера",`Откройте коробку.
Чёрную бумагу у диска держит белый стикер.
Не разворачивайте бумагу.
Снимите знак и номер на одном фото.`],da:["Mere om jagten","Tjek et nummer",`Åbn æsken.
Et hvidt mærke holder papiret ved disken lukket.
Lad det sorte papir være lukket.
Tag ét foto af tegnet og nummeret.`]})[ct()];function On(t){return t.filter(n=>n.report).map(({report:n,n:r})=>e("span",{class:"hn-reported"},e("i",{},String(r)),e("span",{},n.id+" · "+V("stickers.legend.told"))))}function ar(t,n,r,h){let l=[...n.values()],b=Object.keys(Qt).map(p=>{let m=l.filter(q=>(q.symbol==="."?"•":q.symbol)===p).length;return e("span",{class:"hn-sign","aria-label":Wt(Te(p))+" "+m},p==="-"?"–":p," ",String(m))}),d=e("strong",{class:"hn-title"}),g=n.size+" / "+r,i={en:"places",ru:"мест",da:"pladser"}[h],a=g+" "+i,o=r-n.size-t.filter(p=>p.report).length,s=e("div",{class:"hn-legend"},e("div",{class:"hn-totals"},b,e("span",{},V("stickers.empty.name")," ",String(o))),On(t)),c=p=>{let m={en:"Place",ru:"Место",da:"Plads"}[h];d.textContent=p?Wt(V("sticker.one",{n:p.id}))+" · "+m+" "+p.place:a};return c(null),{key:s,title:d,update:c}}function ir({page:t,given:n,data:r,cells:h,gridOf:l},{first:b,events:d},g,i){let{overview:a,sum:o}=r,s=ct(),p={photos:new Set(d.map(({number:u})=>u)).size,places:b.size+"/"+o.total,missing:o.total-b.size,lost:g.lost.length,unknown:g.unknown.length,reported:g.reported.length},m={photos:Ht("timeline"),places:"#view=stickers",missing:"#view=stickers&at=missing",lost:Ht("lost"),unknown:Ht("unknown"),reported:Ht("reported")},q=Object.entries(o.numbers_by_year).map(([u,k])=>({label:u,count:k}));return $t(t,(u,k)=>{let C=u==="office",H=!Vt(),x=null;function T(v){if(v===x?.place){if(x.exact)return n.sticker(x.id);if(!x.match)return n.add("","",{kind:"sticker",number:x.id})}b.has(v)&&n.sticker(b.get(v).id)}let O=ve(h,l,k,b,T,H,!0);O.paint(dt,!1);let[D,y,S]=rr(),J=e("p",{class:"ht-detail","data-raw":!0},S),mt=v=>{let{text:R}=a.items[v],j=De(a,v,v==="places"?o.total:p[v],s),_=e("a",{class:"ht-fact",href:m[v],"data-keep":"hunt-fact-"+v,"aria-description":R[s]},e("b",{},String(p[v])),e("span",{},j," ›"));return _.title=R[s],_},B=ar(h,b,o.total,s),L=e("div",{class:"ht-track ht-chart hn-years"},e("strong",{},Hn[s]),Ve(q),!H&&On(h)),z=xt("sp-hero","hunt-big",()=>x?.report?x.report.open():T(x.place)),P=e("div",{class:"rs-glass ht-glass hn-lens"},z,C&&!H&&L);function G(v,R=!0){let j=v?.exact||v?.match,_=O.grid.querySelector(".hn-spot");if(_){_.classList.remove("hn-spot");let nt=_.querySelector(".cell");nt.disabled=nt.classList.contains("empty")}if(x=v,H&&B.update(v),O.highlight(v?new Map(j?[[v.place,j]]:[]):null),v){let nt=O.grid.querySelector('[data-cell="'+v.place+'"]');nt.disabled=!1,nt.closest(".ln-hold").classList.add("hn-spot"),H&&R&&requestAnimationFrame(()=>{if(!nt.isConnected||x!==v)return;let yt=O.grid.closest(".ht-wall"),Et=yt.closest(".ht-small");yt.offsetHeight<=Et.clientHeight?yt.scrollIntoView({block:"start",inline:"nearest"}):nt.scrollIntoView({block:"center",inline:"nearest"})})}if(!C||H||(z.hidden=!v,L.hidden=!!v,!v))return;let lt=j;if(z.setAttribute("aria-label",V("sticker.one",{n:lt?.id||v.id})),v.report){z.replaceChildren(e("span",{class:"sp-flat hn-report-label"},v.report.id+" · "+V("stickers.legend.told")));return}z.replaceChildren(lt?e("span",{class:"sp-flat",innerHTML:qt(lt.id,lt.symbol)}):e("span",{class:"hn-blank"},v.id))}G(null);let ht=kn({given:n,first:b,events:d,light:G,cells:h}),ft=e("h2",{id:"page-title",tabIndex:-1},Tt()),Z=zn(r);Z.append(xe(),re(r));let M=e("div",{class:"hn-notes",id:"hunt-notes",hidden:!0},Z,e("nav",{class:"ht-facts","aria-label":En()},["photos","lost","places","unknown","missing","reported"].map(mt))),I=e("section",{class:"ht-board ht-overview hn-board"},e("div",{class:"ht-text"},ft,ht,M)),N=xt("hn-index","hunt-more",()=>Q(M.hidden),D," ›");N.setAttribute("aria-expanded","false"),N.setAttribute("aria-controls",M.id);function Q(v){ht.hidden=v,M.hidden=!v,ft.textContent=v?D:Tt(),N.setAttribute("aria-expanded",String(v)),N.textContent=v?"‹ "+y:D+" ›",(v?Z.querySelector("a"):ht.querySelector("input"))?.focus({preventScroll:!0})}let U=v=>{!M.hidden&&v.key==="Escape"&&(v.preventDefault(),v.stopPropagation(),Q(!1))};I.addEventListener("keydown",U),(!C||H)&&N.addEventListener("keydown",U);let F=e("div",{class:"ht-intro hn-slip"},J),et=e("div",{class:"ht-info ht-since hn-guide"},(!C||H)&&N,F);C&&!H&&I.firstChild.append(N);let gt=ke("office-stickers-back-dark");I.style.setProperty("--hardware",gt),N.style.setProperty("--hardware",gt);let w=Nt(()=>n.sticker(""),V("stickers.all")),it=Lt("hunt-search",Ht("search"),i.search),ot=Lt("hunt-timeline",Ht("timeline"),"▶ ",i.timeline," ›");return ot.classList.add("ht-timeline"),$e(C,H,{board:I,grid:O.grid,glass:P,track:L,info:et,eventBox:F,back:w,start:it,controls:ot,legend:B})})}function or({given:t,page:n,data:r,cells:h,gridOf:l,book:b},{first:d,events:g}){let i=ct(),a=r.people_title[i],o=r.people,{hunt:s,sticker:c}=t,p=s.mark()||Qn[s.page()-1],m=o.find(u=>u.id===p)||o[Math.min(o.length,s.page())-1],q=["search","solve","document","attention"].filter(u=>r.roles?.[u]&&o.some(k=>k.role===u));return $t(n,(u,k)=>{let C=u==="office",H=!Vt(),x=new Map,T=ve(h,l,k,d,it,H);T.paint(dt,!1);let O=e("div",{class:"ht-person","aria-live":"polite"}),D=e("div",{class:"ht-roles",role:"group","aria-label":a},q.map(R=>xt("ht-tab","hunt-role-"+R,()=>z(R),r.roles[R][i]))),y=e("div",{class:"ht-text"},q.length?D:e("h2",{id:"page-title",tabIndex:-1},a),O),S=e("section",{class:"ht-board ht-people"},y),J=e("select",{"aria-label":a,"data-keep":"hunt-person",onchange:()=>ot(J.selectedIndex),onkeydown:R=>R.stopPropagation()}),mt="",B=o,L=0;function z(R){mt=mt===R?"":R,B=mt?o.filter(j=>j.role===mt):o,J.replaceChildren(...B.map(({name:j,id:_})=>e("option",{value:_},j))),D.querySelectorAll("button").forEach((j,_)=>j.setAttribute("aria-pressed",String(q[_]===mt))),ot(Math.max(0,B.indexOf(m)))}let P=e("div",{class:"ht-track ht-metal ht-choose"},J),G=Nt(()=>c("hunt"),r.overview.title[i]),ht=Lt("hunt-all",Ht("all"),r.full_title[i]),ft=ue("hunt-step-1",We[i][13],()=>ot(L-1),"prev"),Z=ue("hunt-step1",We[i][14],()=>ot(L+1),"next"),M=e("b"),I=e("div",{class:"ht-controls"},ft,M,Z),N=e("div",{class:"ht-numbers"}),Q=e("div",{class:"ht-metal ht-intro"}),U=e("div",{class:"ht-info ht-since ht-proof"},N,Q),F=e("div",{class:"rs-glass ht-glass"}),et,gt=xt("ht-contribution","hunt-contribution",()=>{}),w=e("p",{class:"ht-detail"},r.people_note[i]);function it(R){let j=x.get(R);if(!j||j.length===1)return c((j?.[0]||d.get(R)).id);let _=xt("ht-open","hunt-pile-close",()=>{Q.replaceChildren(w),et?.restore(R),T.grid.querySelector('[data-cell="'+R+'"]').focus()},"×");_.setAttribute("aria-label",V("card.close"));let lt=j.map(({id:nt})=>e("a",{class:"ht-open",href:"#view=stickers&at="+nt,"aria-label":V("sticker.one",{n:nt})},e("span",{innerHTML:qt(nt)}),nt," ›"));Q.replaceChildren(e("div",{class:"ht-stack"},lt,_)),lt[0].focus({preventScroll:!0})}function ot(R){L=Math.max(0,Math.min(B.length-1,R));let j=B[L];m=j,D.querySelectorAll("button").forEach(($,Ct)=>$.classList.toggle("ht-current",q[Ct]===j.role));let _=Be(j).map($=>g.find(Ct=>Ct.number===$)).filter(Boolean),lt=new Set((j.updated||[]).filter($=>!j.stickers.includes($)));x.clear();for(let $ of _)x.has($.place)||x.set($.place,[]),x.get($.place).push($);T.highlight(new Map([...x].map(([$,Ct])=>[$,Ct[0]])),x,lt),ft.disabled=L===0,Z.disabled=L+1===B.length,M.textContent=L+1+" / "+B.length,J.selectedIndex=L;let nt=j.text[i].split(/\n\s*\n/).map($=>e("p",{},$)),yt=nt.length>1,Et=ae(j,!0);if(S.classList.toggle("ht-long",yt),O.replaceChildren(e("h3",q.length?{id:"page-title",tabIndex:-1}:{},j.name),...nt),yt||O.append(Et),Q.replaceChildren(yt?Et:w),_.length>3){let $={en:"Numbers from this contributor",ru:"Номера от участника",da:"Numre fra deltageren"};N.replaceChildren($[i]+" · "+_.length+" / "+r.sum.photos),yt||(w.textContent=r.sum.text[i])}else N.replaceChildren(..._.map(({id:$})=>e("a",{class:"ht-open",href:"#view=stickers&at="+$,"data-keep":"hunt-show-"+$,"aria-label":V("sticker.one",{n:$})},$," ›")));if(j.role==="attention"?N.append(xe()):_.length||N.append(Tt()),et?.destroy(),gt.remove(),F.classList.toggle("none",!_.length),_.length||F.replaceChildren(),!H&&_.length){let $=[...x].map(([pt,wt])=>({id:pt,node:T.grid.querySelector('[data-cell="'+pt+'"]'),event:wt[0]})),Ct=new Map($.map(({id:pt,event:wt})=>[pt,Pe(b,wt)]));et=de({rows:$,initial:_[0].place,preload(pt){me(Ct.get(pt)?.src)},async preview(pt,wt){let kt=x.get(pt)[0],Dt=Ct.get(pt),St=Dt&&await me(Dt.src);if(!wt())return;let Bt=[Wt(V("sticker.one",{n:kt.id})),kt.day].filter(Boolean).join(" · ");St&&(St.alt=Bt,St.className="ht-original"),gt.replaceChildren(St||e("span",{innerHTML:qt(kt.id)}),e("b",{},Bt)),gt.setAttribute("aria-label",Bt),gt.onclick=()=>St?Se(Dt.list,Dt.at,e):c(kt.id),C?F.replaceChildren(gt):Q.querySelector(".ht-stack")||Q.prepend(gt)}})}v(),s.set("","people",o.indexOf(j)+1,j.id)}function v(){if(!S.clientWidth)return;let R=Math.min(22,Math.floor(S.clientWidth/18));do if(y.style.fontSize=R+"px",y.scrollHeight<=S.clientHeight-(H?8:20)&&y.scrollWidth<=S.clientWidth)break;while(--R>=14)}return new ResizeObserver(v).observe(S),document.fonts.ready.then(v),z(""),$e(C,H,{board:S,grid:T.grid,glass:F,track:P,info:U,eventBox:Q,back:G,start:ht,controls:I})})}function Pn(t,n){let r={en:["Read more","Back to the start"],da:["Læs videre","Tilbage til starten"],ru:["Читать дальше","К началу"]}[n],h=e("button",{type:"button",class:"ht-continue",hidden:!0});t.after(h);let l=[];function b(){if(!l.length)return;let i=t.scrollTop,a=i+t.clientHeight,o=t.scrollHeight-a>1,s=i,c=a;if(i>1)for(let p of l)p.top<s-.5&&(s=Math.max(s,p.bottom));if(o)for(let p=l.length-1;p>=0;p--)l[p].bottom>c+.5&&(c=Math.min(c,l[p].top));t.style.setProperty("--cap",s-i+"px"),t.style.setProperty("--cut",a-c+"px"),h.toggleAttribute("data-up",!o),h.setAttribute("aria-label",h.title=r[o?0:1])}h.onclick=()=>{t.scrollTop=h.hasAttribute("data-up")?0:t.scrollTop+Math.max(20,t.clientHeight-48),b()},t.addEventListener("scroll",b,{passive:!0});function d(){l=[],h.hidden=!0,t.classList.remove("ht-long-text"),t.removeAttribute("tabindex"),t.style.removeProperty("--cap"),t.style.removeProperty("--cut")}function g(){if(t.scrollHeight<=t.clientHeight+1||!t.clientHeight)return;t.classList.add("ht-long-text"),t.tabIndex=0,h.hidden=!1;let i=t.closest(".rm-page"),a=i?.style.transform;a&&(i.style.transform="none");try{let o=t.getBoundingClientRect().top-t.scrollTop,s=document.createTreeWalker(t,NodeFilter.SHOW_TEXT),c=document.createRange();for(let m=s.nextNode();m;m=s.nextNode())if(!(!m.data.trim()||m.parentElement.closest("svg"))){c.selectNodeContents(m);for(let q of c.getClientRects())q.width&&q.height&&l.push({top:q.top-o,bottom:q.bottom-o})}l.sort((m,q)=>m.top-q.top);let p=t.querySelector(".ht-entry[aria-current=true]");p&&(t.scrollTop=p.getBoundingClientRect().top-o-2)}finally{a&&(i.style.transform=a)}b()}return{reset:d,measure:g}}function ka({given:t,page:n,data:r,cells:h,gridOf:l,cards:b}){let{story:d,events:g,first:i,timeAt:a,dayAt:o}=Cn(r);h=nr(h,r.reported,t);let s=ct(),c=We[s],p=new Intl.DateTimeFormat(s==="en"?"en-GB":s,{timeZone:"UTC",day:"numeric",month:"short",year:"numeric"}),m=w=>w?p.format(new Date(w)):c[15],q=w=>["first","print"].includes(w.id)&&w.to?p.formatRange(new Date(w.from),new Date(w.to)):m(w.from),u=w=>w.includes("discord.com/")?c[17]:w.includes("github.com/")?{en:"Open in the team’s list",ru:"Открыть в списке команды",da:"Åbn i gruppens liste"}[s]:c[6],k=w=>w.links?.length?ae(w,!0):w.link&&ee(w.link,Pt(w.link)),C=w=>{let it=w.link?ee(w.link,""):e("article");it.className="ht-entry",it.dataset.card=w.id,it.title=w.text[s],w.id===x.mark()&&it.setAttribute("aria-current","true"),w.link&&it.append(e("span",{class:"ht-card-link",title:u(w.link)},Pt(w.link)));let ot=r.status_labels?.[w.status]?.[s],v=/^[LU]\d+$/.test(w.id)?w.id:"",R=w.day&&e("time",{dateTime:w.day},jn(m(w.day))),j=[v,R,ot&&e("strong",{class:"ht-status"},ot)].filter(Boolean);return it.append(e("h3",{},j.length&&e("span",{class:"ht-origin"},j.flatMap((_,lt)=>lt?[" · ",_]:[_])),w.title[s]),e("p",{},w.text[s])),it},{sticker:H,hunt:x}=t,T={timeline:c[0]};r.search?.length&&(T.search=r.search_title[s]),T.lost=c[1],T.unknown=c[2];let O={lost:Ue(r,"lost"),unknown:Ue(r,"unknown"),search:tr(r.search),reported:r.reported||[]};if(x.part()==="people"&&r.people?.length)return or({given:t,page:n,data:r,cells:h,gridOf:l,book:b},{first:i,events:g});if(x.part()==="all"&&r.full?.length||x.part()==="credits"&&r.credits?.items?.length){let w={...r,sum:{...r.sum,numbers_label:Hn}};return Mn({given:t,page:n,data:w,cells:h,gridOf:l,first:i,wall:ve,platformBars:Ve,graphic:ke,modes:T,stamp:m,chapterDate:q})}if(!x.part()&&!x.day()&&r.overview)return ir({given:t,page:n,data:r,cells:h,gridOf:l},{first:i,events:g},O,T);let y=x.part()==="reported"&&O.reported.length?"reported":Object.hasOwn(T,x.part())?x.part():"timeline",S=()=>y==="search"?1:we,J=Math.ceil((O[y]?.length||1)/S()),mt=y==="search"?O.search.findIndex(w=>w.id===x.mark()):-1,B=mt>=0?mt:(Math.min(x.page(),J)-1)*S(),L=It(ye(x.day())?x.day():g[0]?.day||d[0].from),z=!ye(x.day())&&g.length?0:-1,P=!1,G=0;function ht(){y==="timeline"?x.set(Kt(L),"timeline"):y==="search"?x.set("",y,B+1,O.search[B].id):x.set("",y,B/S()+1)}(y==="search"||y!=="timeline"&&x.page()>J)&&ht();let ft=()=>g.findLastIndex(w=>w.n<=L),Z=()=>d.findLastIndex(w=>w.n<=L),M,I;function N(w=!0){cancelAnimationFrame(G),P=!1,w&&ht()}function Q(w,it=-1,ot=!0){N(!1),L=Math.max(0,Math.min(w,dt)),z=it,ot&&x.set(Kt(L),"timeline"),M()}function U(){if(P){N(),M();return}L===dt&&Q(0);let w=performance.now()-a(L);P=!0,z=-1,M();let it=0,ot=v=>{if(!I.isConnected||n.hidden||n.dataset.spot!=="stickers/hunt")return N(!1);if(document.hidden||Jt()){N(),M();return}let R=o(Math.max(0,v-w));R!==L&&(L=R,L>=dt?N():v-it>=420&&(x.set(Kt(L),"timeline"),it=v),M()),P&&(G=requestAnimationFrame(ot))};G=requestAnimationFrame(ot)}function F(w){N(),H(w)}function et(w,it=0){N(!1),y=w,B=it,ht(),M()}function gt(w,it){let ot=w==="office",v=!Vt(),R=null,j=e("nav",{class:"ht-years","aria-label":c[0],hidden:!0}),_="",lt=()=>z>=0?z:ft(),nt,yt,Et=0;function $(){if(y!=="timeline"||P){nt?.destroy(),nt=null;return}if(nt&&yt===L)return;yt=L,nt?.destroy();let f=[...pt.grid.querySelectorAll("button[data-cell]:enabled")].map(Y=>({id:+Y.dataset.cell,node:Y})),E=!0;nt=de({rows:f,initial:g[lt()]?.place,preview(Y){if(E||g[lt()]?.place===Y)return;let X=g.findLastIndex(K=>K.place===Y&&K.n<=L);X>=0&&(z=X,M())}}),E=!1}let pt=ve(h,l,it,i,f=>{if(y!=="timeline")return F((R?.get(f)||i.get(f)).id);let E=lt(),Y=g[E]?.place===f?g[E]:g.findLast(X=>X.place===f&&X.n<=L);Y&&F(Y.id)},v),{input:wt,track:kt,paint:Dt}=er(i,c[0]);kt.append(j);let St=f=>Q(+wt.value,-1,f);wt.addEventListener("pointerdown",()=>{N(),M()}),wt.addEventListener("input",()=>St(!1)),wt.addEventListener("change",()=>St(!0)),wt.addEventListener("keydown",f=>{(f.key.startsWith("Arrow")||["Home","End"].includes(f.key))&&f.stopPropagation()});let Bt=Object.entries(T).map(([f,E])=>xt("ht-tab","hunt-"+f,()=>et(f),E)),zt=e("div",{class:"ht-body"}),Ot=e("div",{class:"ht-text"},e("h2",{id:"page-title",tabIndex:-1},Tt()),e("nav",{class:"ht-tabs","aria-label":Tt()},Bt),zt);I=e("section",{class:"ht-board"},Ot);let Ke=e("strong",{class:"ht-count"}),ut=e("div",{class:"ht-event ht-metal"}),ie=e("div",{class:"ht-info"},Ke,ut),Rn=r.overview?Nt(()=>F("hunt"),En()):Nt(()=>F(""),V("stickers.all")),oe=Lt("hunt-play",()=>y==="timeline"?U():et("timeline"),c[3]),Ge=e("div",{class:"ht-controls"}),Nn=f=>{y==="timeline"?Q(d[Z()+f].n):et(y,B+f*S())},Ye=f=>{let E=lt()+f;g[E]&&Q(g[E].n,E)},Ze=(f,E)=>[-1,1].map((Y,X)=>ue("hunt-"+f+Y,"",()=>E(Y),X?"next":"prev")),[qe,ze]=Ze("step",Nn),Xe=e("b");Ge.append(qe,Xe,ze);let[se,he]=Ze("event",Ye),_t=xt("ht-pick","hunt-number",()=>lt()<0?Ye(1):F(g[lt()].id));ut.append(se,_t,he);let Je=e("div",{class:"rs-glass ht-glass"}),Ft=xt("sp-hero","hunt-big",()=>y==="search"?F(R.values().next().value.id):_t.click()),le=e("span",{class:"sp-flat"});Ft.append(le);let Gt=e("div",{class:"ht-paper",role:"img",hidden:!0}),Yt=xt("ht-first-photo","hunt-first",()=>_t.click());Yt.hidden=!0,Je.append(Ft,Gt,Yt);let Qe=Pn(zt,s),tn=Pn(ut,s),ce=f=>f.scrollHeight<=f.clientHeight+1&&f.scrollWidth<=f.clientWidth+1,Zt=()=>{if(!I.clientHeight||!Ot.isConnected)return;Qe.reset(),tn.reset();let f=Math.min(22,Math.max(15,Math.floor(I.clientWidth/24))),E=Array.from({length:f-14},(Y,X)=>[f-X,0]);y==="timeline"&&E.push([15,1],[15,2]),E.push([17,3],[16,3],[15,3]);for(let[Y,X]of E)if(Ot.style.fontSize=Y+"px",X?Ot.dataset.tight=X:delete Ot.dataset.tight,ce(zt)&&ce(Ot))break;if(Qe.measure(),delete ut.dataset.tight,y!=="timeline"&&!ce(ut)){for(let Y of[17,16,15])if(ut.dataset.tight=Y,ce(ut))break}y!=="timeline"&&tn.measure()},Me=new ResizeObserver(Zt);Me.observe(I),Me.observe(ie),document.fonts.ready.then(Zt);let en=matchMedia("(prefers-reduced-motion: reduce)"),Ce=()=>{Jt()&&P&&N(),M()},nn=new MutationObserver(Ce);en.addEventListener("change",Ce);let rn=new MutationObserver(f=>{Ot.isConnected?f.some(({target:E})=>zt.contains(E)&&E.matches?.(".ht-line .source-group"))&&Zt():(Me.disconnect(),en.removeEventListener("change",Ce),nn.disconnect(),rn.disconnect())});nn.observe(document.documentElement,{attributes:!0,attributeFilter:["data-motion"]}),rn.observe(n,{childList:!0,subtree:!0});let In=f=>e("div",{class:"ht-numbers"},f.map(E=>xt("ht-open","hunt-show-"+E.id,()=>F(E.id),V("sticker.one",{n:E.id})," ›")));function Dn(f){let E=f.stickers.map(W=>g.find(rt=>rt.number===W)).filter(Boolean);R=new Map(E.map(W=>[W.place,W])),pt.highlight(R);let Y=C(f);zt.replaceChildren(Y);let X={en:"Numbers with photos",ru:"Номера с фото",da:"Numre med foto"}[s],K=E.length?In(E):e("div",{class:"ht-totals"},e("span",{},X," · ",String(r.sum.photos)),e("span",{},r.sum.places+" "+c[7]));if(f.id==="help"&&(K=Ie(t)),f.bars?.length){let W={en:["Platforms","Entries with photos"],ru:["Площадки","Записи с фото"],da:["Platforme","Poster med foto"]}[s];K=e("div",{class:"ht-totals"},e("span",{},W[0]," · ",String(f.bars.length)),e("span",{},W[1]," · ",String(f.bars.reduce((rt,tt)=>rt+tt.count,0))))}ut.replaceChildren(K),kt.querySelector(".ht-bars")?.remove(),j.hidden=!!f.bars?.length,j.hidden?kt.append(Ve(f.bars)):j.replaceChildren(...O.search.map((W,rt)=>{let tt=xt("ht-tab","hunt-card-"+W.id,()=>et("search",rt),String(rt+1));return tt.setAttribute("aria-label",tt.title=W.title[s]),tt.setAttribute("aria-pressed",String(rt===B)),tt})),ot&&!v&&!E.length&&Fe(Gt,f,s)}let an;function Bn(f){let E=new Map(f.map(K=>[K.id,K])),Y=f.map(K=>{let W=C(K);return W.tabIndex=0,W.setAttribute("role","button"),W.addEventListener("keydown",rt=>{(rt.key==="Enter"||rt.key===" ")&&(rt.preventDefault(),W.click())}),W.classList.add("ht-summary"),W.querySelector("p")?.remove(),W.querySelector(".ht-card-link")?.remove(),{id:K.id,node:W}});zt.replaceChildren(...Y.map(K=>K.node));let X=K=>{let W=E.get(K);x.set("",y,B/S()+1,K);let rt=e("div",{class:"ht-paper"});Fe(rt,W,s);let tt=e("dialog",{class:"ht-record-detail","aria-label":W.title[s]},dn(()=>tt.close()),rt,C(W));tt.onkeydown=Mt=>Mt.stopPropagation(),tt.addEventListener("click",Mt=>{if(Mt.target!==tt)return;let Rt=tt.getBoundingClientRect();(Mt.clientX<Rt.left||Mt.clientX>Rt.right||Mt.clientY<Rt.top||Mt.clientY>Rt.bottom)&&tt.close()}),tt.onclose=()=>tt.remove(),document.body.append(tt),tt.showModal()};an=de({rows:Y,initial:x.mark(),open:X,frame:Gt,enlarge:X,preview(K){let W=E.get(K);for(let rt of Y)rt.node.setAttribute("aria-current",String(rt.id===K));Fe(Gt,W,s),ut.replaceChildren(C(W)),ut.scrollTop=0,requestAnimationFrame(Zt)}})}let on="",sn="",hn="";return M=()=>{let f=y==="timeline",E=y==="search",Y=pt.paint(f?L:dt,P);$();let X=O[y],K=f?Z():B/S(),W=f?d.length:Math.ceil(X.length/S()),rt=y+"/"+K,tt=f?lt():-1,Mt=on!==rt;if(Mt){if(an?.destroy(),on=rt,Bt.forEach(A=>A.setAttribute("aria-pressed",String(A.dataset.keep==="hunt-"+y))),zt.classList.toggle("ht-cards",!f),zt.classList.toggle("ht-search",E),_!==y&&(_==="search"&&(R=null,pt.highlight(null),kt.querySelector(".ht-bars")?.remove()),_=y,kt.classList.toggle("by-year",!f),ie.classList.toggle("by-year",!f),ie.classList.toggle("ht-searching",E),j.hidden=f,!f&&!E)){let A=new Map;X.forEach(({day:at},bt)=>{let vt=at?.slice(0,4)||"?";A.has(vt)||A.set(vt,bt-bt%we)}),j.replaceChildren(...Array.from(A,([at,bt])=>xt("ht-tab","hunt-year-"+at,()=>et(y,bt),at)))}if(E)Dn(X[B]);else if(f){let A=d[K]||d[0],at=A.who?.filter(bt=>!A.text[s].includes(bt)).join(", ");zt.replaceChildren(e("article",{class:"ht-chapter",title:A.text[s]},e("div",{class:"ht-line"},e("time",{},q(A)),k(A)),e("h3",{},A.title[s]),e("p",{},A.text[s]),at&&e("div",{class:"ht-source"},at)))}else{let A=X.slice(B,B+we);Bn(A);for(let at of j.children)at.setAttribute("aria-pressed",String(A.some(({day:bt})=>(bt?.slice(0,4)||"?")===at.textContent)))}qe.disabled=K<1,ze.disabled=K>=W-1;for(let[A,at]of[qe,ze].entries()){let bt=c[(f?11:13)+A];at.title=bt,at.setAttribute("aria-label",bt)}Xe.textContent=`${f?c[5]:{en:"Page",ru:"Страница",da:"Side"}[s]} ${Math.max(1,K+1)} / ${W}`,zt.scrollTop=ut.scrollTop=0}oe.disabled=f&&Jt();let Rt=f?P?"Ⅱ "+c[4]:"▶ "+c[3]:c[0];oe.textContent!==Rt&&(oe.firstChild.textContent=Rt),f&&Dt(L,m(Kt(L)));let _n=y==="reported"?r.overview.items.reported.label[s]:T[y],ln=f?Y+" "+c[7]:_n+" · "+X.length;ln!==hn&&(Ke.textContent=hn=ln);let cn=f?y+"/"+tt:rt;if(cn!==sn){sn=cn;let A=f?g[tt]:R?.values().next().value,at=A&&Pe(b,A),bt=++Et;if(f){let vt=A?V("sticker.one",{n:A.id}):c[16],pe=A&&[A.by,A.where].filter(Boolean).join(" · ");se.disabled=tt<=0,he.disabled=tt>=g.length-1;for(let[Le,pn]of[se,he].entries())pn.setAttribute("aria-label",pn.title=c[9+Le]);ut.replaceChildren(se,_t,he),_t.replaceChildren(...[e("strong",{},vt," ›"),A&&e("span",{},m(A.day)),A&&e("span",{class:"ht-by"},pe,!A.dated&&" · "+c[8])].filter(Boolean))}ot&&!v&&(Yt.hidden=!f||!!A,Yt.hidden||Yt.replaceChildren(e("strong",{},c[16]),e("span",{},m(g[0].day)," ›")),Gt.hidden=f||!!A,Ft.hidden=!A,A&&(Ft.onclick=()=>F(A.id),(!at||!le.childNodes.length)&&(le.innerHTML=qt(A.id)),Ft.setAttribute("aria-label",V("sticker.one",{n:A.id})))),at&&!v&&me(at.src).then(vt=>{if(!vt||bt!==Et)return;vt.alt=at.list[at.at].name;let pe=()=>Se(at.list,at.at,e);if(ot)le.replaceChildren(vt),vt.className="ht-original",Ft.onclick=pe;else if(f){let Le=e("button",{type:"button",class:"ht-snapshot",onclick:pe,"aria-label":vt.alt},vt);_t.before(Le)}})}Mt&&Zt()},M(),$e(ot,v,{board:I,grid:pt.grid,glass:Je,track:kt,info:ie,eventBox:ut,back:Rn,start:oe,controls:Ge})}return $t(n,gt)}export{qn as a,wa as b,$e as c,ka as d};
