import{_37_a as ne}from"./shared-4f59b442.js";import{_38_a as Bt,_38_b as rn}from"./shared-4f59b442.js";import{a as Ht,c as At}from"./chunk-824bba08.js";import{_39_a as qt,_39_b as an}from"./shared-4f59b442.js";import{_40_a as vt}from"./shared-4f59b442.js";import{_44_b as yt,_44_c as St,_44_d as ee}from"./shared-4f59b442.js";import{d as en,e as nn}from"./chunk-8ab27443.js";import{_46_c as _t}from"./shared-4f59b442.js";import{_20_b as gt}from"./app-4f59b442.js";import{_24_a as tn}from"./app-4f59b442.js";import{_4_f as Dt,_4_g as de,_4_i as te}from"./app-4f59b442.js";import{_5_a as Nt,_5_d as Xe,_5_f as Je,_5_p as Qe}from"./app-4f59b442.js";import{_14_a as Ze}from"./app-4f59b442.js";import{_6_ga as Qt,_6_q as jt}from"./app-4f59b442.js";import{_11_l as It,_11_v as e}from"./app-4f59b442.js";import{_8_h as tt,_8_q as Rt,_8_w as U}from"./app-4f59b442.js";import{_13_g as Ot}from"./app-4f59b442.js";function Sn(t,{place:n,id:a,exact:s,match:l,highest:d,report:c}){return+a>d?{en:"The highest number we have seen is "+d+`.
Check the number in your photo.`,ru:"Самый большой известный номер "+d+`.
Сверьте номер со снимком.`,da:"Det højeste nummer, vi har set, er "+d+`.
Tjek nummeret på dit foto.`}[t]:c?{en:"Place "+n+" · "+c.id+` · Only reported.
A photo can confirm the sign.`,ru:"Место "+n+" · "+c.id+` · Только со слов.
Подтвердите знак на фото.`,da:"Plads "+n+" · "+c.id+` · Kun omtalt.
Et foto kan bekræfte tegnet.`}[t]:s?{en:"We have a photo of "+a+" at place "+n+`.
You can send a clearer photo.`,ru:"Фото №"+a+" уже есть на месте "+n+`.
Можно прислать более чёткий снимок.`,da:"Vi har et foto af "+a+" på plads "+n+`.
Du kan sende et tydeligere foto.`}[t]:l?{en:"Sticker "+l.id+" shows the sign at place "+n+`.
Your photo can confirm it.`,ru:"На месте "+n+" уже есть знак со стикера "+l.id+`.
Ваше фото поможет его подтвердить.`,da:"Klistermærke "+l.id+" viser tegnet på plads "+n+`.
Dit foto kan bekræfte det.`}[t]:{en:"Place "+n+` is empty.
Your photo will fill it.`,ru:"Место "+n+` пустует.
Ваше фото его заполнит.`,da:"Plads "+n+` er tom.
Dit foto vil udfylde den.`}[t]}function on({given:t,first:n,events:a,light:s,cells:l}){let d=tt(),c=rn(d),p=Math.max(...a.map(z=>z.number)),o=t.hunt.mark(),i=e("input",{id:"hunt-number","data-keep":"hunt-check",type:"text",inputMode:"numeric",maxLength:4,autocomplete:"off",value:Bt(o)?Dt(+o):o.slice(0,12),placeholder:{en:"Number",da:"Nummer",ru:"Номер"}[d],"aria-describedby":"hunt-result"}),r=e("div",{id:"hunt-result",role:"status","aria-live":"polite",hidden:!0}),h=e("button",{type:"button",class:"hn-reset",hidden:!0,onclick:()=>{i.value="",y(),i.focus()}},c[5]),w=()=>{let z=Bt(i.value);if(!z&&i.value.trim()){y(),i.focus();return}t.add("","",{kind:"sticker",number:z?Dt(z):""})},f=e("form",{class:"hn-check",onsubmit:z=>{z.preventDefault(),w()}},e("div",{class:"hn-row"},e("label",{htmlFor:i.id},c[0]),i,h),r,ne(c[2],{type:"submit","data-keep":"hunt-photo"}),e("div",{class:"hn-links"},e("button",{type:"button",class:"hn-link","data-keep":"hunt-sighting",onclick:()=>t.add("","",{kind:"sighting"})},c[3]," ›"),e("button",{type:"button",class:"hn-link","data-keep":"hunt-theories",onclick:()=>t.go("theories")},U("theories.door")," ›"))),m=null;function y(){let z=i.value.trim(),v=Bt(z),M=v?{id:Dt(v),place:jt(v),exact:a.find(I=>I.number===v),match:n.get(jt(v)),report:l[jt(v)-1]?.report,highest:p}:null;i.setAttribute("aria-invalid",String(!!(z&&!v))),h.hidden=r.hidden=!z,r.textContent=M?Sn(d,M):z?c[4]:"",f.classList.toggle("hn-active",!!z);let g=document.activeElement===i,L=g&&globalThis.visualViewport?.height<globalThis.innerHeight*.8;m=g&&(L||z.length<3)?M:null,s(M,!m),t.hunt.set("","",1,M?.id||"")}return i.addEventListener("input",y),i.addEventListener("keydown",z=>{z.key==="Escape"&&i.value&&(z.stopPropagation(),z.preventDefault(),h.click())}),i.addEventListener("focus",()=>i.select()),i.addEventListener("blur",()=>{let z=Bt(i.value);z&&(i.value=Dt(z)),m&&s(m),m=null}),o&&y(),f}var sn=`@layer parts{/* The extra routes share the board. The date and the document share the shelf. */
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

.rm[data-style=place] .hr-machine .hr-head {
  overflow: visible;
  filter: drop-shadow(2px 7px 5px #120806b8);
}
.rm[data-style=place] .hr-machine .hr-head::before {
  content:''; position:absolute; inset: 0 -2% -16%; z-index:-1;
  background: var(--roller-strap) left top / auto 100% no-repeat,var(--roller-strap) right top / auto 100% no-repeat;
  filter: sepia(.48);
}
.rm[data-style=place] .hr-machine .hr-paper {
  background: var(--paper) 45% 60% / 190% 142% no-repeat #433331;
  background-blend-mode:multiply;
  color:#fff4d9;
}
.rm[data-style=place] .hr-machine .hr-piece :is(h3.hr-section,.hr-when,.hr-links a,.ht-bars b,.ht-bars span,figcaption,.hr-document) { color:#ffebc9 }
.rm[data-style=place] .hr-machine .hr-piece .ht-bars i { background-color:#efc584 }
.rm[data-style=place] .hr-machine .hr-case::after {
  background:linear-gradient(#110807f0,transparent 2.3%),linear-gradient(90deg,#17090888,transparent 4% 96%,#100707aa);
}
}`;Qt("hunt-read",sn);var Mt=t=>"#view=stickers&at=hunt&part="+t,hn="#view=people&list=stickers",ye=()=>({en:["People","Raezores’s notes","Source","Entries with photos","Scroll through the hunt","Year","Top"],ru:["Люди","Записки Raezores","Источник","Записи с фото","Прокрутить ленту","Год","Начало"],da:["Personer","Raezores’ noter","Kilde","Poster med foto","Rul gennem jagten","Årstal","Start"]})[tt()],zt=(t,n)=>e("a",{href:t==="people"?hn:Mt(t),"data-keep":"hunt-"+t},qt(Mt(t),n)),ae=()=>zt("channels",{en:"Channels",ru:"Каналы",da:"Kanaler"}[tt()]);function ln(t){if(!t.full?.length)return null;let n=t.search.find(a=>a.id==="help");return e("nav",{class:"ht-more"},zt("all",t.full_title[tt()]),t.people?.length&&zt("people",{en:"Who helped with the sticker hunt",ru:"Кто помог в охоте на стикеры",da:"Hvem hjalp med jagten på klistermærkerne"}[tt()]),n&&e("a",{href:Mt("search")+"&card=help","data-keep":"hunt-help"},qt(Mt("search"),n.title[tt()])),t.credits?.items?.length?zt("credits",t.credits.short[tt()]):null)}var we=t=>ne(U("stickers.panel.have"),{"data-keep":"hunt-send",onclick:()=>t.add("","",{kind:"sticker"})});function Ft(t){if(!t.research?.link)return null;let n=_t(t.research.link,qt(t.research.link,ye()[1]));return n.className="hr-document",n}var Pn={photos:["Sticker in a photo","Mærke med foto","стикер с фото","стикера с фото","стикеров с фото"],places:["Place with a sign","Plads med tegn","место со знаком","места со знаком","мест со знаком"],missing:["Place still empty","Tom plads","пустое место","пустых места","пустых мест"],lost:["Lost sticker","Mistet mærke","потерянный стикер","потерянных стикера","потерянных стикеров"],unknown:["Unknown sticker","Ukendt mærke","неизвестный стикер","неизвестных стикера","неизвестных стикеров"],reported:["Report without a photo","Melding uden foto","сообщение без фото","сообщения без фото","сообщений без фото"],years:["Year of searching","År med søgning","год поисков","года поисков","лет поисков"]};function ke(t,n,a,s){let l=new Intl.PluralRules(s).select(a),[d,c,p,o,i]=Pn[n];return s==="ru"?l==="one"?p:l==="few"?o:i:l==="one"?s==="da"?c:d:t.items[n].label[s]}function jn(t,n){if(n==="da")return t+" "+(t===1?"klistermærke":"klistermærker")+" på væggen";if(n==="en")return t+(t===1?" sticker":" stickers")+" on the wall";let a=new Intl.PluralRules("ru").select(t);return t+" "+(a==="one"?"стикер":a==="few"?"стикера":"стикеров")+" на стене"}var ve=t=>[...new Set([...t.stickers,...t.updated||[]])];function Wt(t,n=!1){let a=[t.link,...t.links||[]].filter(Boolean);return e("div",{class:"hr-links"},a.length?an(a,n):null)}function Hn(t){let n=new Map;for(let[c,p]of Object.entries({chapter:t.chapters,search:t.search,record:t.records||[],person:t.people,research:t.research.cards,reported:t.reported,card:t.cards}))for(let o of p)n.set((o.kind||c)+"/"+o.id,o);let a=[{kind:"intro",mark:""}],s=new Set,l="";for(let{kind:c,year:p,id:o}of t.full){let i=n.get(c+"/"+o);if(!i)continue;let r=p?String(p):c==="person"?"people":c==="record"?"records":c,h=!s.has(r);h&&(l=r),s.add(r),(c!=="search"||o!=="help")&&a.push({kind:c,item:i,mark:l,first:h})}let d=n.get("search/help");return d&&a.push({kind:"search",item:d,mark:"help",first:!0}),a}function An({data:t,platformBars:n,stamp:a,chapterDate:s,given:l},d){let{kind:c,mark:p,first:o,item:i}=d,r=tt(),h=ye(),w=t.sum,f=C=>e("h3",{class:"hr-section"},C),m=e("article",{class:"hr-piece","data-kind":c});if(c==="intro"){let C=Object.entries(w.numbers_by_year).map(([R,D])=>({label:R,count:D}));return m.append(e("h2",{id:"hr-start"},vt()),e("p",{},t.overview.intro[r]),e("figure",{},e("figcaption",{},w.numbers_label[r]),n(C))),m}m.dataset.record=i.id,o&&p!=="help"&&(p==="research"?m.append(f(t.research.title[r]),Ft(t),e("p",{},t.research.text[r])):p==="people"?m.append(f(t.people_title[r]),e("p",{},t.people_note[r])):p==="records"?m.append(f(t.records_title[r])):p==="search"?m.append(f(t.search_title[r])):m.append(f(p)));let y=i.from||i.day,z={lost:t.overview.items.lost,unknown:t.overview.items.unknown,reported:t.overview.items.reported}[c],M=[(i.from?s(i):y&&a(y))?.replace(/\sг\.$/,""),z?.label[r],i.status&&t.status_labels[i.status][r]].filter(Boolean),g=[],L=c==="person"?ve(i):i.stickers||[],I=c==="person"&&L.length>3;for(let C of I?[]:L){let R=String(C).padStart(3,"0"),D=gt(R);D&&g.push(e("button",{class:"hr-sticker",type:"button","aria-label":U("sticker.one",{n:R}),"data-number":R,innerHTML:D,onclick:()=>l.sticker(R)}))}if(!g.length&&(c==="lost"||c==="unknown")){let C=i.symbol==="."?"•":i.symbol;g.push(e("span",{class:"hr-sticker hr-blank","aria-hidden":!0},C&&te(C)))}let N=/^\d{4}$/.test(p)?p:y?.slice(0,4);N&&!g.length&&(!o||p!==N)&&m.append(f(N));let k=e("div",{class:"hr-copy"},M.length>0&&e("div",{class:"hr-when"},M.join(" · ")),e("h4",{},i.name||i.title[r]),i.text[r].split(/\n\s*\n/).map(C=>e("p",{},C)),Wt(i));return g.length&&k.append(e("div",{class:"hr-stamps"},g)),I&&k.append(e("div",{class:"hr-links"},e("a",{href:Mt("people")+"&person="+encodeURIComponent(i.id)},qt(Mt("people"),jn(L.length,r))))),i.bars?.length&&k.append(e("figure",{},e("figcaption",{},h[3]),n(i.bars))),p==="help"&&(k.append(we(l)),t.credits?.items?.length&&k.append(zt("credits",t.credits.title[r]))),m.append(k),m}function En(t){return[{mark:""},...t.items.map((n,a)=>({item:n,first:!0,mark:String(a+1).padStart(2,"0")}))]}function On({credits:t},{item:n,mark:a}){let s=tt();if(n)return e("article",{class:"hr-piece","data-record":n.id},e("h4",{},a,"  ",n.title[s]),e("p",{},n.text[s]),Wt(n));let l=e("button",{class:"ht-open",type:"button","aria-live":"polite","data-keep":"hunt-copy",onclick:()=>tn(t.line,l)},U("card.copy")),d=e("p",{class:"hr-line",lang:"en"});for(let c of t.line.split(/(?<=[^:/]\/)/))d.append(c,e("wbr"));return e("article",{class:"hr-piece","data-kind":"intro"},e("h2",{},t.title[s]),e("p",{},t.intro[s]),d,e("div",{class:"hr-actions"},l,ae()))}function Rn({paper:t,run:n,slider:a,tabs:s,rows:l,given:d,make:c,page:p,head:o}){let i=d.hunt.part()==="credits",r=new Map([["",0]]);l.forEach((q,O)=>{q.first&&r.set(q.mark,O)});let h=new Map,w=[0],f=[],m=0,y=-1,z=0,v=0,M=d.hunt.mark(),g=0,L=null,I=()=>{for(let q=0;q<l.length;q++)w[q+1]=w[q]+f[q];n.style.height=w.at(-1)+"px"},N=q=>{let O=0,V=l.length;for(;O+1<V;){let et=O+V>>1;w[et]<=q?O=et:V=et}return O},k=q=>{let O=c(l[q]);return h.set(q,O),n.insertBefore(O,h.get(q+1)||null),O},C=q=>{for(let O of s.children)O.setAttribute("aria-pressed",String(q===O.value));if(i)for(let[O,V]of h)V.setAttribute("aria-current",String(l[O].mark===q));else q!==M&&d.hunt.part()==="all"&&d.hunt.set("","all",1,q);M=q};function R(){if(m=0,!t.clientHeight||!t.clientWidth)return;let q=y<0?M==="help":t.scrollTop+t.clientHeight>=n.clientHeight-1,O=t.clientWidth!==z||t.clientHeight!==v,V=y<0?r.get(M)||0:N(t.scrollTop+.5),et=y<0?0:t.scrollTop-w[V];if(O){z=t.clientWidth,v=t.clientHeight;let H=parseFloat(getComputedStyle(n).lineHeight);for(let $=0;$<l.length;$++){let it=l[$],b=it.item?.text[tt()].length||200;f[$]=Math.ceil(H*(5+Math.ceil(b/(z/(H*.47))))+(it.first?66:0)+(it.item?.stickers?.length?95:0))}I()}y=i?0:Math.max(0,V-1);let ht=w[V]+et,B=V;for(;B<l.length&&w[B]<ht+v;)B++;B=i?l.length:Math.min(l.length,B+1);for(let[H,$]of h)(H<y||H>=B)&&($.remove(),h.delete(H));for(let H=B-1;H>=y;H--)h.has(H)||k(H);if(O){let H=o.querySelector(".hr-roller").getBoundingClientRect().bottom,$=Math.max(0,H-t.getBoundingClientRect().top),it=getComputedStyle(h.get(V));g=$+parseFloat(it.paddingBottom)+parseFloat(it.lineHeight)}let S=!1;for(let[H,$]of h){let it=$.offsetHeight;it!==f[H]&&(f[H]=it,S=!0)}S&&I();for(let[H,$]of h)$.style.top=w[H]+"px";let T=Math.max(0,n.clientHeight-v);if(S||O){let H=q?T:w[V]+et;Math.abs(t.scrollTop-H)>.5&&(t.scrollTop=H)}let W=t.scrollTop;a.max=Math.max(1,T),a.value=W,L&&Math.abs(W-L.top)>1&&(L=null);let ct=T-W<=1&&r.has("help")?"help":l[N(W+g)].mark;C(L?.key??ct),(w[B]<W+v-1||w[y]>W+1)&&D()}function D(){m||(m=requestAnimationFrame(R))}function K(q){t.scrollTop=w[r.get(q)]||0,i&&(L={key:q,top:t.scrollTop}),R()}s.addEventListener("click",({target:q})=>{let O=q.closest("button");O&&K(O.value)}),a.addEventListener("input",()=>{t.scrollTop=Number(a.value)}),t.addEventListener("scroll",D,{passive:!0}),t.addEventListener("keydown",q=>{let O={ArrowDown:55,ArrowUp:-55,PageDown:v*.86,PageUp:-v*.86,Home:-1/0,End:1/0}[q.key];O!=null&&(q.stopPropagation(),q.preventDefault(),t.scrollTop=Math.min(n.clientHeight,Math.max(0,t.scrollTop+O)))}),a.addEventListener("keydown",q=>{["PageDown","PageUp"].includes(q.key)&&(q.preventDefault(),t.scrollTop+=q.key==="PageDown"?v*.86:-v*.86),q.stopPropagation()});let j=new ResizeObserver(D);j.observe(t);let G=new MutationObserver(()=>{t.isConnected||(j.disconnect(),G.disconnect(),cancelAnimationFrame(m))});G.observe(p,{childList:!0,subtree:!0}),document.fonts.ready.then(D)}function In(){let t=Array.from({length:31},(a,s)=>'<path d="M'+(181+s*11)+' 18v17" stroke="#141212" stroke-width="5"/>').join(""),n=[32,115,891,968].map(a=>'<g transform="translate('+a+' 27)"><circle r="7" fill="#131011"/><circle r="5" fill="#544742"/><path d="M-3 3L3 -3" stroke="#141213" stroke-width="2"/></g>').join("");return e("div",{class:"hr-head","aria-hidden":!0,innerHTML:`<svg viewBox="0 0 1000 100" preserveAspectRatio="none" width="100%" height="100%">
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
  </svg>`})}function cn(t){let{data:n,page:a,cells:s,gridOf:l,first:d,wall:c,given:p,graphic:o,modes:i}=t,r=tt(),h=ye(),w=p.hunt.part()==="credits"?n.credits:null,f=w?En(w):Hn(n);return At(a,(m,y)=>{let z=!Ht(),v=m==="office",M=St(()=>p.sticker("hunt"),n.overview.title[r]),g=yt("hunt-people",hn,h[0]),L=w?w.title[r]:n.full_title[r],I=e("div",{class:"hr-run"}),N=e("div",{class:"hr-paper",tabIndex:0,role:"region","aria-label":L},I),k=e("input",{class:"hr-slider",type:"range",min:0,max:1e3,value:0,"aria-label":h[4],"aria-orientation":"vertical"}),C=(S,T)=>e("button",{type:"button",class:"hr-tab",value:S,"data-keep":"hunt-go-"+S},T),R=e("nav",{class:"hr-tabs","aria-label":w?L:h[5]},C("",h[6]));for(let{first:S,mark:T,item:W}of f){if(!S||!w&&!/^\d{4}$/.test(T))continue;let ct=C(T,T);w&&(ct.title=W.title[r],ct.setAttribute("aria-label",T+" "+ct.title)),R.append(ct)}let D=In(),K=e("div",{class:"hr-case"},D,R,N,e("div",{class:"hr-feed"},k)),j=e("div",{class:w?"hr-machine hr-credits":"hr-machine"},K),G=(S,T,W)=>({on:[S],node:T,quad:W}),q={on:["printer"],kind:"screen",window:(S,T)=>[0,0,S,T],node:j};j.style.setProperty("--hardware",o("office-stickers-back-dark")),j.style.setProperty("--paper",o("office-stickers-paper-dark")),j.style.setProperty("--roller-strap",o("place-map-strap")),Rn({paper:N,run:I,slider:k,tabs:R,rows:f,given:p,head:D,make:S=>w?On(n,S):An(t,S),page:a});let V=e("h1",{id:"page-title",tabIndex:-1},L);if(z)return j.classList.add("hr-phone"),j.style.setProperty("--room-photo",o(v?"office-stickers-back-dark":"place-stickers-back-dark")),j.append(e("div",{class:"hr-foot"},M,V,g)),[q];let et=c(s,l,y,d,S=>p.sticker(d.get(S).id),!1);et.paint(1/0,!1);let ht=e("section",{class:"hr-guide"},V);if(w)for(let{mark:S,item:T}of f.slice(1))ht.append(e("button",{type:"button",class:"ht-open",onclick:()=>R.children[Number(S)].click()},S,"  ",T.title[r]));else ht.append(e("p",{},n.research.text[r]),Ft(n),zt("people",n.people_title[r]));let B=[G("lines",et.grid),G("plate-1",M)];if(v){let S=n.arrivals[0],T=e("div",{class:"rs-glass ht-glass"},e("button",{class:"sp-hero",type:"button","aria-label":U("sticker.one",{n:S.number}),onclick:()=>p.sticker(String(S.number).padStart(3,"0"))},e("span",{class:"sp-flat",innerHTML:gt(S.number)})));B.push(G("glass",T,[[298,155],[669,155],[669,526],[298,526]]),G("glass",e("div",{class:"hr-left"},V,w?zt("all",n.full_title[r]):Ft(n)),[[291,557],[680,557],[680,749],[291,749]]))}else{let S=w?yt("hunt-all",Mt("all"),n.full_title[r]):yt("hunt-timeline",Mt("timeline"),i.timeline);B.push(G("slide",ht),G("plate-2",S,[[653,793],[880,780],[880,827],[653,841]]));let T=w?e("div",{class:"hr-legend"},e("b",{},zt("people",n.people_title[r])),e("span",{},n.people_note[r])):e("div",{class:"hr-legend"},e("b",{},n.sum.photos+" "+ke(n.overview,"photos",n.sum.photos,r).toLowerCase()),e("span",{},n.sum.text[r]));B.push(G("words",T))}return[...B,q]})}var qe=Date.UTC(2019,11,1),st=(Date.UTC(2026,11,31)-qe)/864e5,Et=t=>new Date(qe+t*864e5).toISOString().slice(0,10),Tt=t=>Math.round((Date.parse(t)-qe)/864e5),ze=t=>{let n=Tt(t);return n>=0&&n<=st&&t===Et(n)};function pn({arrivals:t,chapters:n}){let a=t.map(o=>({...o,n:Tt(o.day),id:String(o.number).padStart(3,"0")})).sort((o,i)=>o.n-i.n),s=new Map;for(let o of a)s.has(o.place)||s.set(o.place,o);let l=n.map(o=>({...o,n:Tt(o.from)})).sort((o,i)=>o.n-i.n),d=[...new Set([0,...a.map(({n:o})=>o),...l.map(({n:o})=>o),st])].sort((o,i)=>o-i),c=d.map((o,i)=>3e4*(.3*o/st+.7*i/(d.length-1)));function p(o,i,r){let h=i.findIndex(w=>w>o);return h<0?r.at(-1):r[h-1]+(r[h]-r[h-1])*(o-i[h-1])/(i[h]-i[h-1])}return{first:s,events:a,story:l,timeAt:o=>p(o,d,c),dayAt:o=>Math.floor(p(o,c,d))}}var dn=`@layer parts{/* The heading and the story use the same board as the other sticker pages. */\r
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
.ht-grid.ht-dim .ln-hold:not(.ht-lit, :hover, :focus-within) { opacity: 0.36; }\r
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
.ht-grid.ht-dim:has(.hn-spot) .ln-hold:not(.hn-spot,:hover,:focus-within) { opacity: .29; }\r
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
}`;Qt("sticker-hunt",dn);var Me={en:["Timeline","Lost","Unknown","Play","Pause","Chapter","Source","of 108 places","Date of the photo not known","Previous event","Next event","Previous chapter","Next chapter","Previous cards","Next cards","Date not known","First sticker photo","Read the message","Cards"],ru:["По датам","Потеряны","Без номера","Пуск","Пауза","Глава","Источник","из 108 мест","Дата фото неизвестна","Предыдущее событие","Следующее событие","Предыдущая глава","Следующая глава","Предыдущие карточки","Следующие карточки","Дата неизвестна","Первое фото стикера","Открыть сообщение","Карточки"],da:["Tidslinje","Mistet","Ukendt","Start","Pause","Kapitel","Kilde","af 108 pladser","Ukendt fotodato","Forrige hændelse","Næste hændelse","Forrige kapitel","Næste kapitel","Forrige kort","Næste kort","Ukendt dato","Første foto af et klistermærke","Læs beskeden","Kort"]},re=3,Le=(t,n)=>t.cards.filter(a=>a.kind===n).sort((a,s)=>(a.day||"9999").localeCompare(s.day||"9999"));function ar(t,n){let a=t.cards.find(l=>l.id===n)?.kind;if(!a)return"";let s=Le(t,a).findIndex(l=>l.id===n);return Lt(a)+"&page="+(Math.floor(s/re)+1)+"&card="+encodeURIComponent(n)}var mn=["platforms","letters","wait296","pair178","box223","again","missing","help"],Dn=["raezores","pitch_bright","dragonslayer875","kobutsu","phoenix","dad3ank","zet","athelas","gsbase","tranceformation","aperson1","darkmatter","bhkr","man","neo","pex","lilalottee","theninjadefuse","colinfrick","kappa","panda","santi","heritage"];function _n(t=[]){return[...mn.map(a=>t.find(s=>s.id===a)).filter(Boolean),...t.filter(a=>!mn.includes(a.id))]}var bn=t=>t.replace(/\sг\.$/,""),ut=(t,n,a,...s)=>e("button",{type:"button",class:t,"data-keep":n,onclick:a},s),J=(t,n,a)=>({on:[t],node:n,quad:a}),xn=t=>`${t/st*100}%`,fn=(t,n,a=0)=>{let s=e("i",{class:t,"aria-hidden":!0});return s.style.left=xn(n),a&&s.style.setProperty("--rise",String(a)),s},ie=t=>`url("${new URL(Ot[t],document.baseURI)}")`;function Bn(t,n){let a=e("div",{class:"ht-rail"});for(let o=0;o<85;o++){let i=new Date(Date.UTC(2019,11+o,1)).toISOString().slice(0,10),r=i.endsWith("01-01"),h=fn(r?"ht-year":"ht-month",Tt(i));r&&h.append(i.slice(0,4)),a.append(h)}let s=[...t.values()].map(({n:o,place:i})=>{let r=fn("ht-notch",o);return r.dataset.place=i,a.append(r),{n:o,tick:r}}),l=e("output",{class:"ht-tag","aria-live":"off"}),d=e("span",{class:"ht-hand"}),c=e("input",{type:"range",min:"0",max:String(st),step:"1","data-keep":"hunt-day","aria-label":n});a.append(d,l,c);let p=e("div",{class:"ht-metal ht-track"},a);return new ResizeObserver(()=>{let o=a.clientWidth;if(!o)return;let i=[];for(let{n:r,tick:h}of s){let w=o*r/st,f=0;for(;i[f]!==void 0&&i[f]>w-2.5;)f++;i[f]=w,h.style.setProperty("--row",f)}a.style.setProperty("--rows",Math.max(i.length,3))}).observe(a),{track:p,input:c,paint(o,i){c.value=o,c.setAttribute("aria-valuetext",i),l.textContent=bn(i),l.classList.toggle("left",o>st*.55),a.style.setProperty("--day",xn(o));for(let r of s)r.tick.classList.toggle("past",r.n<=o)}}}function Fn(t,n,a){let s=new Map((n||[]).map(l=>[l.id,l]));return t.map(l=>{if(!l.heard)return l;let d=l.found.map(c=>s.get(c)).find(c=>c&&jt(c.number)===l.n);return d?{...l,report:{id:d.id,n:ze(d.day)?Tt(d.day):st,open:()=>a.sticker(d.id)}}:l})}function oe(t,n,a,s,l,d,c=!1){let p=Ze()==="table",o=t.map(({n:m,letter:y,symbol:z,report:v})=>{let M=s.get(m);return v&&!M?{n:m,letter:y,symbol:z,heard:!0,report:v,found:[v.id]}:{n:m,letter:y,blank:c&&!M,found:M?[M.id]:[],symbol:M?.symbol==="."?"•":M?.symbol||""}}),r=n(o,null,{onCell:m=>{let y=o[m-1]?.report;y?y.open():l(m)},face:({n:m,symbol:y})=>e("span",{class:"ht-face","aria-hidden":!0,innerHTML:gt(s.get(m).number,y)})});r.classList.add("ht-grid");let h=o.map(({n:m,symbol:y,report:z})=>{let v=r.querySelector(`[data-cell="${m}"]`),M=s.get(m),g=p&&!z&&y&&(Je()==="symbols"?Qe(Nt[y],y):Xe[Nt[y]]);return g&&(v.style.cssText=en(g)),d&&M&&(v.dataset.number=M.id),{key:v,n:m,event:M,paint:g,report:z,symbol:y}});d?(r.classList.add("ln"),r.replaceChildren(...h.map(({key:m})=>e("span",{class:"ln-hold"},m)))):a(o,r);function w(m,y,z){r.classList.toggle("ht-dim",!!m);for(let v of h){let{key:M,event:g,n:L}=v;if(v.report)continue;let I=m?.get(L),N=I||g,k=M.closest(".ln-hold"),C=y?.get(L);if(k.classList.toggle("ht-lit",!!I),k.classList.toggle("ht-update",!!I&&z?.has(N.number)),!N||!C&&!v.stack&&N===(v.shown||g))continue;let R=M.querySelector(".ht-face");v.stack=C,C?.length>1?(R.replaceChildren(...C.map(D=>e("span",{class:z.has(D.number)?"ht-slip ht-later":"ht-slip",innerHTML:gt(D.id,D.symbol)}))),M.title=C.map(D=>U("sticker.one",{n:D.id})).join(", ")):(R.innerHTML=gt(N.id,N.symbol),M.title=U("stickers.cell.open",{n:N.id})),M.setAttribute("aria-label",M.title),d&&(M.dataset.number=C?.length>1?"":N.id),v.shown=N}}let f=-1;return{grid:r,highlight:w,paint(m,y){let z=0;for(let{key:v,n:M,event:g,paint:L,report:I,symbol:N}of h){let k=g||I,C=k&&k.n<=m,R=!!(g&&C);if(R&&z++,f>=0&&(!k||C===k.n<=f))continue;let D=v.closest(".ln-hold");D.classList.toggle("lit",R),v.className=R?`cell known${nn(L)}`:C?"cell heard":"cell empty",v.disabled=!C,v.title=R?U("stickers.cell.open",{n:g.id}):C?Rt(U("stickers.cell.reported",{n:M,symbol:Rt(de(N))}))+" · "+I.id:U("stickers.cell.empty",{n:M}),v.setAttribute("aria-label",v.title),R&&y&&!It()&&D.animate([{filter:"brightness(2.1)"},{filter:"brightness(1)"}],{duration:600,easing:"ease-out"})}return f=m,z}}}function gn(t,n,a,s,l){let d=n.find(p=>p.id===l)||n.find(p=>p.symbol)||n[0];function c(p){if(t.dataset.card===p.id)return;t.dataset.card=p.id;let o=p.symbol==="."?"•":p.symbol;if(p.kind==="reported"){t.replaceChildren(e("span",{class:"hn-report-label"},p.id," · ",U("stickers.legend.told"))),t.setAttribute("aria-label",p.title[s]);return}let i=o?te(o):e("span",{},"?");i.className="ht-mark "+(Nt[o]||"question"),t.replaceChildren(i),t.setAttribute("aria-label",p.title[s]+" · "+(o||"?"))}c(d);for(let[p,o]of a.entries()){let i=()=>c(n[a.findIndex(r=>r.matches(":focus, :hover"))]||d);o.addEventListener("pointermove",()=>c(n[p])),o.addEventListener("focus",()=>c(n[p])),o.addEventListener("pointerleave",i),o.addEventListener("blur",i)}}function Ce(t){let n=Math.max(1,...t.map(a=>a.count));return e("ol",{class:"ht-bars"},t.map(({label:a,count:s})=>{let l=e("i",{"aria-hidden":!0});return l.style.setProperty("--share",String(s/n)),l.hidden=!s,e("li",{},e("span",{},a),l,e("b",{},String(s)))}))}function Se(t,n,{board:a,grid:s,glass:l,track:d,info:c,eventBox:p,back:o,start:i,controls:r,legend:h}){let w=m=>m.style.setProperty("--hardware",ie("office-stickers-back-dark"));for(let m of[d,p])w(m);if(n){let m=e("div",{class:"ht-wall"},h?.title,s,h?.key),y=e("div",{class:"ht-small"},a,h&&c,m,d,!h&&c,e("div",{class:"ht-footer"},o,i,r));return w(y),y.style.setProperty("--red-room",ie("place-stickers-back-dark")),[{on:["hunt"],kind:"screen",window:(z,v)=>[0,0,z,v],node:y}]}let f=J("lines",s);return t&&h?[J("sheet",a),f,J("glass",l),J("glass",c,[[296,617],[871,617],[871,782],[296,782]]),J("plate-1",o),J("plate-2",i),J("strip",r)]:t?[J("sheet",a),f,J("glass",l),J("strip",d,[[914,186],[1394,186],[1394,292],[914,292]]),J("glass",c,[[291,557],[864,557],[864,779],[291,779]]),J("plate-1",o),J("plate-2",i),J("strip",r)]:[J("slide",a),f,J("words",c),J("words",d,h?[[1128,776],[1930,736],[1930,846],[1128,894]]:[[1128,768],[1935,725],[1935,801],[1128,852]]),J("plate-1",o),J("plate-2",i),J("plate-3",r)]}var yn={en:"Numbers that first appeared in photos",ru:"Номера, которые впервые появились на фото",da:"Numre, der for første gang blev vist på fotos"},wn=()=>({en:"Overview",ru:"Обзор",da:"Overblik"})[tt()],Lt=t=>"#view=stickers&at=hunt&part="+t,Wn=()=>({en:["More about the hunt","Check a number",`Open the box.
A white sticker holds the black paper by the disc.
Leave the paper sealed.
Photograph the sign and number together.`],ru:["Ещё об охоте","К проверке номера",`Откройте коробку.
Чёрную бумагу у диска держит белый стикер.
Не разворачивайте бумагу.
Снимите знак и номер на одном фото.`],da:["Mere om jagten","Tjek et nummer",`Åbn æsken.
Et hvidt mærke holder papiret ved disken lukket.
Lad det sorte papir være lukket.
Tag ét foto af tegnet og nummeret.`]})[tt()];function kn(t){return t.filter(n=>n.report).map(({report:n,n:a})=>e("span",{class:"hn-reported"},e("i",{},String(a)),e("span",{},n.id+" · "+U("stickers.legend.told"))))}function Un(t,n,a,s){let l=[...n.values()],d=Object.keys(Nt).map(f=>{let m=l.filter(y=>(y.symbol==="."?"•":y.symbol)===f).length;return e("span",{class:"hn-sign","aria-label":Rt(de(f))+" "+m},f==="-"?"–":f," ",String(m))}),c=e("strong",{class:"hn-title"}),p=n.size+" / "+a,o={en:"places",ru:"мест",da:"pladser"}[s],i=p+" "+o,r=a-n.size-t.filter(f=>f.report).length,h=e("div",{class:"hn-legend"},e("div",{class:"hn-totals"},d,e("span",{},U("stickers.empty.name")," ",String(r))),kn(t)),w=f=>{let m={en:"Place",ru:"Место",da:"Plads"}[s];c.textContent=f?Rt(U("sticker.one",{n:f.id}))+" · "+m+" "+f.place:i};return w(null),{key:h,title:c,update:w}}function Vn({page:t,given:n,data:a,cells:s,gridOf:l},{first:d,events:c},p,o){let{overview:i,sum:r}=a,h=tt(),f={photos:new Set(c.map(({number:z})=>z)).size,places:d.size+"/"+r.total,missing:r.total-d.size,lost:p.lost.length,unknown:p.unknown.length,reported:p.reported.length},m={photos:Lt("timeline"),places:"#view=stickers",missing:"#view=stickers&at=missing",lost:Lt("lost"),unknown:Lt("unknown"),reported:Lt("reported")},y=Object.entries(r.numbers_by_year).map(([z,v])=>({label:z,count:v}));return At(t,(z,v)=>{let M=z==="office",g=!Ht(),L=null;function I(u){if(u===L?.place){if(L.exact)return n.sticker(L.id);if(!L.match)return n.add("","",{kind:"sticker",number:L.id})}d.has(u)&&n.sticker(d.get(u).id)}let N=oe(s,l,v,d,I,g,!0);N.paint(st,!1);let[k,C,R]=Wn(),D=e("p",{class:"ht-detail","data-raw":!0},R),K=u=>{let{text:Z}=i.items[u],X=ke(i,u,u==="places"?r.total:f[u],h),Q=e("a",{class:"ht-fact",href:m[u],"data-keep":"hunt-fact-"+u,"aria-description":Z[h]},e("b",{},String(f[u])),e("span",{},X," ›"));return Q.title=Z[h],Q},j=Un(s,d,r.total,h),G=e("div",{class:"ht-track ht-chart hn-years"},e("strong",{},yn[h]),Ce(y),!g&&kn(s)),q=ut("sp-hero","hunt-big",()=>L?.report?L.report.open():I(L.place)),O=e("div",{class:"rs-glass ht-glass hn-lens"},q,M&&!g&&G);function V(u,Z=!0){let X=u?.exact||u?.match,Q=N.grid.querySelector(".hn-spot");if(Q){Q.classList.remove("hn-spot");let P=Q.querySelector(".cell");P.disabled=P.classList.contains("empty")}if(L=u,g&&j.update(u),N.highlight(u?new Map(X?[[u.place,X]]:[]):null),u){let P=N.grid.querySelector('[data-cell="'+u.place+'"]');P.disabled=!1,P.closest(".ln-hold").classList.add("hn-spot"),g&&Z&&requestAnimationFrame(()=>{if(!P.isConnected||L!==u)return;let nt=N.grid.closest(".ht-wall"),kt=nt.closest(".ht-small");nt.offsetHeight<=kt.clientHeight?nt.scrollIntoView({block:"start",inline:"nearest"}):P.scrollIntoView({block:"center",inline:"nearest"})})}if(!M||g||(q.hidden=!u,G.hidden=!!u,!u))return;let wt=X;if(q.setAttribute("aria-label",U("sticker.one",{n:wt?.id||u.id})),u.report){q.replaceChildren(e("span",{class:"sp-flat hn-report-label"},u.report.id+" · "+U("stickers.legend.told")));return}q.replaceChildren(wt?e("span",{class:"sp-flat",innerHTML:gt(wt.id,wt.symbol)}):e("span",{class:"hn-blank"},u.id))}V(null);let et=on({given:n,first:d,events:c,light:V,cells:s}),ht=e("h2",{id:"page-title",tabIndex:-1},vt()),B=ln(a);B.append(ae(),Ft(a));let S=e("div",{class:"hn-notes",id:"hunt-notes",hidden:!0},B,e("nav",{class:"ht-facts","aria-label":wn()},["photos","lost","places","unknown","missing","reported"].map(K))),T=e("section",{class:"ht-board ht-overview hn-board"},e("div",{class:"ht-text"},ht,et,S)),W=ut("hn-index","hunt-more",()=>ct(S.hidden),k," ›");W.setAttribute("aria-expanded","false"),W.setAttribute("aria-controls",S.id);function ct(u){et.hidden=u,S.hidden=!u,ht.textContent=u?k:vt(),W.setAttribute("aria-expanded",String(u)),W.textContent=u?"‹ "+C:k+" ›",(u?B.querySelector("a"):et.querySelector("input"))?.focus({preventScroll:!0})}let H=u=>{!S.hidden&&u.key==="Escape"&&(u.preventDefault(),u.stopPropagation(),ct(!1))};T.addEventListener("keydown",H),(!M||g)&&W.addEventListener("keydown",H);let $=e("div",{class:"ht-intro hn-slip"},D),it=e("div",{class:"ht-info ht-since hn-guide"},(!M||g)&&W,$);M&&!g&&T.firstChild.append(W);let b=ie("office-stickers-back-dark");T.style.setProperty("--hardware",b),W.style.setProperty("--hardware",b);let Y=St(()=>n.sticker(""),U("stickers.all")),_=yt("hunt-search",Lt("search"),o.search),A=yt("hunt-timeline",Lt("timeline"),"▶ ",o.timeline," ›");return A.classList.add("ht-timeline"),Se(M,g,{board:T,grid:N.grid,glass:O,track:G,info:it,eventBox:$,back:Y,start:_,controls:A,legend:j})})}function $n({given:t,page:n,data:a,cells:s,gridOf:l},{first:d,events:c}){let p=tt(),o=a.people_title[p],i=a.people,{hunt:r,sticker:h}=t,w=r.mark()||Dn[r.page()-1],f=i.find(y=>y.id===w)||i[Math.min(i.length,r.page())-1],m=["search","solve","document","attention"].filter(y=>a.roles?.[y]&&i.some(z=>z.role===y));return At(n,(y,z)=>{let v=y==="office",M=!Ht(),g=new Map,L=oe(s,l,z,d,it,M);L.paint(st,!1);let I=e("div",{class:"ht-person","aria-live":"polite"}),N=e("div",{class:"ht-roles",role:"group","aria-label":o},m.map(_=>ut("ht-tab","hunt-role-"+_,()=>G(_),a.roles[_][p]))),k=e("div",{class:"ht-text"},m.length?N:e("h2",{id:"page-title",tabIndex:-1},o),I),C=e("section",{class:"ht-board ht-people"},k),R=e("select",{"aria-label":o,"data-keep":"hunt-person",onchange:()=>b(R.selectedIndex),onkeydown:_=>_.stopPropagation()}),D="",K=i,j=0;function G(_){D=D===_?"":_,K=D?i.filter(A=>A.role===D):i,R.replaceChildren(...K.map(({name:A,id:u})=>e("option",{value:u},A))),N.querySelectorAll("button").forEach((A,u)=>A.setAttribute("aria-pressed",String(m[u]===D))),b(Math.max(0,K.indexOf(f)))}let q=e("div",{class:"ht-track ht-metal ht-choose"},R),O=St(()=>h("hunt"),a.overview.title[p]),V=yt("hunt-all",Lt("all"),a.full_title[p]),et=ee("hunt-step-1",Me[p][13],()=>b(j-1),"prev"),ht=ee("hunt-step1",Me[p][14],()=>b(j+1),"next"),B=e("b"),S=e("div",{class:"ht-controls"},et,B,ht),T=e("div",{class:"ht-numbers"}),W=e("div",{class:"ht-metal ht-intro"}),ct=e("div",{class:"ht-info ht-since ht-proof"},T,W),H=e("div",{class:"rs-glass ht-glass"}),$=e("p",{class:"ht-detail"},a.people_note[p]);function it(_){let A=g.get(_);if(!A||A.length===1)return h((A?.[0]||d.get(_)).id);let u=ut("ht-open","hunt-pile-close",()=>{W.replaceChildren($),L.grid.querySelector('[data-cell="'+_+'"]').focus()},"×");u.setAttribute("aria-label",U("card.close"));let Z=A.map(({id:X})=>e("a",{class:"ht-open",href:"#view=stickers&at="+X,"aria-label":U("sticker.one",{n:X})},e("span",{innerHTML:gt(X)}),X," ›"));W.replaceChildren(e("div",{class:"ht-stack"},Z,u)),Z[0].focus({preventScroll:!0})}function b(_){j=Math.max(0,Math.min(K.length-1,_));let A=K[j];f=A,N.querySelectorAll("button").forEach((P,nt)=>P.classList.toggle("ht-current",m[nt]===A.role));let u=ve(A).map(P=>c.find(nt=>nt.number===P)).filter(Boolean),Z=new Set((A.updated||[]).filter(P=>!A.stickers.includes(P)));g.clear();for(let P of u)g.has(P.place)||g.set(P.place,[]),g.get(P.place).push(P);L.highlight(new Map([...g].map(([P,nt])=>[P,nt[0]])),g,Z),et.disabled=j===0,ht.disabled=j+1===K.length,B.textContent=j+1+" / "+K.length,R.selectedIndex=j;let X=A.text[p].split(/\n\s*\n/).map(P=>e("p",{},P)),Q=X.length>1,wt=Wt(A,!0);if(C.classList.toggle("ht-long",Q),I.replaceChildren(e("h3",m.length?{id:"page-title",tabIndex:-1}:{},A.name),...X),Q||I.append(wt),W.replaceChildren(Q?wt:$),u.length>3){let P={en:"Numbers from this contributor",ru:"Номера от участника",da:"Numre fra deltageren"};T.replaceChildren(P[p]+" · "+u.length+" / "+a.sum.photos),Q||($.textContent=a.sum.text[p])}else T.replaceChildren(...u.map(({id:P})=>e("a",{class:"ht-open",href:"#view=stickers&at="+P,"data-keep":"hunt-show-"+P,"aria-label":U("sticker.one",{n:P})},P," ›")));if(A.role==="attention"?T.append(ae()):u.length||T.append(vt()),v&&!M){let P=u[0];if(H.classList.toggle("none",!P),H.replaceChildren(),P){let nt=ut("sp-hero","hunt-big",()=>h(P.id),e("span",{class:"sp-flat",innerHTML:gt(P.id)}));nt.setAttribute("aria-label",U("sticker.one",{n:P.id})),H.append(nt)}}Y(),r.set("","people",i.indexOf(A)+1,A.id)}function Y(){if(!C.clientWidth)return;let _=Math.min(22,Math.floor(C.clientWidth/18));do if(k.style.fontSize=_+"px",k.scrollHeight<=C.clientHeight-(M?8:20)&&k.scrollWidth<=C.clientWidth)break;while(--_>=14)}return new ResizeObserver(Y).observe(C),document.fonts.ready.then(Y),G(""),Se(v,M,{board:C,grid:L.grid,glass:H,track:q,info:ct,eventBox:W,back:O,start:V,controls:S})})}function un(t,n){let a={en:["Read more","Back to the start"],da:["Læs videre","Tilbage til starten"],ru:["Читать дальше","К началу"]}[n],s=e("button",{type:"button",class:"ht-continue",hidden:!0});t.after(s);let l=[];function d(){if(!l.length)return;let o=t.scrollTop,i=o+t.clientHeight,r=t.scrollHeight-i>1,h=o,w=i;if(o>1)for(let f of l)f.top<h-.5&&(h=Math.max(h,f.bottom));if(r)for(let f=l.length-1;f>=0;f--)l[f].bottom>w+.5&&(w=Math.min(w,l[f].top));t.style.setProperty("--cap",h-o+"px"),t.style.setProperty("--cut",i-w+"px"),s.toggleAttribute("data-up",!r),s.setAttribute("aria-label",s.title=a[r?0:1])}s.onclick=()=>{t.scrollTop=s.hasAttribute("data-up")?0:t.scrollTop+Math.max(20,t.clientHeight-48),d()},t.addEventListener("scroll",d,{passive:!0});function c(){l=[],s.hidden=!0,t.classList.remove("ht-long-text"),t.removeAttribute("tabindex"),t.style.removeProperty("--cap"),t.style.removeProperty("--cut")}function p(){if(t.scrollHeight<=t.clientHeight+1||!t.clientHeight)return;t.classList.add("ht-long-text"),t.tabIndex=0,s.hidden=!1;let o=t.closest(".rm-page"),i=o?.style.transform;i&&(o.style.transform="none");try{let r=t.getBoundingClientRect().top-t.scrollTop,h=document.createTreeWalker(t,NodeFilter.SHOW_TEXT),w=document.createRange();for(let m=h.nextNode();m;m=h.nextNode())if(!(!m.data.trim()||m.parentElement.closest("svg"))){w.selectNodeContents(m);for(let y of w.getClientRects())y.width&&y.height&&l.push({top:y.top-r,bottom:y.bottom-r})}l.sort((m,y)=>m.top-y.top);let f=t.querySelector(".ht-entry[aria-current=true]");f&&(t.scrollTop=f.getBoundingClientRect().top-r-2)}finally{i&&(o.style.transform=i)}d()}return{reset:c,measure:p}}function rr({given:t,page:n,data:a,cells:s,gridOf:l}){let{story:d,events:c,first:p,timeAt:o,dayAt:i}=pn(a);s=Fn(s,a.reported,t);let r=tt(),h=Me[r],w=new Intl.DateTimeFormat(r==="en"?"en-GB":r,{timeZone:"UTC",day:"numeric",month:"short",year:"numeric"}),f=b=>b?w.format(new Date(b)):h[15],m=b=>["first","print"].includes(b.id)&&b.to?w.formatRange(new Date(b.from),new Date(b.to)):f(b.from),y=b=>b.includes("discord.com/")?h[17]:b.includes("github.com/")?{en:"Open in the team’s list",ru:"Открыть в списке команды",da:"Åbn i gruppens liste"}[r]:h[6],z=b=>b.links?.length?Wt(b,!0):b.link&&_t(b.link,qt(b.link)),v=b=>{let Y=b.link?_t(b.link,""):e("article");Y.className="ht-entry",Y.dataset.card=b.id,Y.title=b.text[r],b.id===g.mark()&&Y.setAttribute("aria-current","true"),b.link&&Y.append(e("span",{class:"ht-card-link",title:y(b.link)},qt(b.link)));let _=a.status_labels?.[b.status]?.[r],A=/^[LU]\d+$/.test(b.id)?b.id:"",u=b.day&&e("time",{dateTime:b.day},bn(f(b.day))),Z=[A,u,_&&e("strong",{class:"ht-status"},_)].filter(Boolean);return Y.append(e("h3",{},Z.length&&e("span",{class:"ht-origin"},Z.flatMap((X,Q)=>Q?[" · ",X]:[X])),b.title[r]),e("p",{},b.text[r])),Y},{sticker:M,hunt:g}=t,L={timeline:h[0]};a.search?.length&&(L.search=a.search_title[r]),L.lost=h[1],L.unknown=h[2];let I={lost:Le(a,"lost"),unknown:Le(a,"unknown"),search:_n(a.search),reported:a.reported||[]};if(g.part()==="people"&&a.people?.length)return $n({given:t,page:n,data:a,cells:s,gridOf:l},{first:p,events:c});if(g.part()==="all"&&a.full?.length||g.part()==="credits"&&a.credits?.items?.length){let b={...a,sum:{...a.sum,numbers_label:yn}};return cn({given:t,page:n,data:b,cells:s,gridOf:l,first:p,wall:oe,platformBars:Ce,graphic:ie,modes:L,stamp:f,chapterDate:m})}if(!g.part()&&!g.day()&&a.overview)return Vn({given:t,page:n,data:a,cells:s,gridOf:l},{first:p,events:c},I,L);let k=g.part()==="reported"&&I.reported.length?"reported":Object.hasOwn(L,g.part())?g.part():"timeline",C=()=>k==="search"?1:re,R=Math.ceil((I[k]?.length||1)/C()),D=k==="search"?I.search.findIndex(b=>b.id===g.mark()):-1,K=D>=0?D:(Math.min(g.page(),R)-1)*C(),j=Tt(ze(g.day())?g.day():d[0].from),G=-1,q=!1,O=0;function V(){k==="timeline"?g.set(Et(j),"timeline"):k==="search"?g.set("",k,K+1,I.search[K].id):g.set("",k,K/C()+1)}(k==="search"||k!=="timeline"&&g.page()>R)&&V();let et=()=>c.findLastIndex(b=>b.n<=j),ht=()=>d.findLastIndex(b=>b.n<=j),B,S;function T(b=!0){cancelAnimationFrame(O),q=!1,b&&V()}function W(b,Y=-1,_=!0){T(!1),j=Math.max(0,Math.min(b,st)),G=Y,_&&g.set(Et(j),"timeline"),B()}function ct(){if(q){T(),B();return}j===st&&W(0);let b=performance.now()-o(j);q=!0,G=-1,B();let Y=0,_=A=>{if(!S.isConnected||n.hidden||n.dataset.spot!=="stickers/hunt")return T(!1);if(document.hidden||It()){T(),B();return}let u=i(Math.max(0,A-b));u!==j&&(j=u,j>=st?T():A-Y>=420&&(g.set(Et(j),"timeline"),Y=A),B()),q&&(O=requestAnimationFrame(_))};O=requestAnimationFrame(_)}function H(b){T(),M(b)}function $(b,Y=0){T(!1),k=b,K=Y,V(),B()}function it(b,Y){let _=b==="office",A=!Ht(),u=null,Z=e("nav",{class:"ht-years","aria-label":h[0],hidden:!0}),X="",Q=()=>G>=0?G:et(),P=oe(s,l,Y,p,x=>{if(k!=="timeline")return H((u?.get(x)||p.get(x)).id);let F=Q(),ot=c[F]?.place===x?c[F]:c.findLast(at=>at.place===x&&at.n<=j);ot&&H(ot.id)},A),{input:nt,track:kt,paint:vn}=Bn(p,h[0]);kt.append(Z);let Te=x=>W(+nt.value,-1,x);nt.addEventListener("pointerdown",()=>{T(),B()}),nt.addEventListener("input",()=>Te(!1)),nt.addEventListener("change",()=>Te(!0)),nt.addEventListener("keydown",x=>{(x.key.startsWith("Arrow")||["Home","End"].includes(x.key))&&x.stopPropagation()});let Pe=Object.entries(L).map(([x,F])=>ut("ht-tab","hunt-"+x,()=>$(x),F)),bt=e("div",{class:"ht-body"}),Ct=e("div",{class:"ht-text"},e("h2",{id:"page-title",tabIndex:-1},vt()),e("nav",{class:"ht-tabs","aria-label":vt()},Pe),bt);S=e("section",{class:"ht-board"},Ct);let je=e("strong",{class:"ht-count"}),dt=e("div",{class:"ht-event ht-metal"}),Ut=e("div",{class:"ht-info"},je,dt),qn=a.overview?St(()=>H("hunt"),wn()):St(()=>H(""),U("stickers.all")),Vt=yt("hunt-play",()=>k==="timeline"?ct():$("timeline"),h[3]),He=e("div",{class:"ht-controls"}),zn=x=>{k==="timeline"?W(d[ht()+x].n):$(k,K+x*C())},Ae=x=>{let F=Q()+x;c[F]&&W(c[F].n,F)},Ee=(x,F)=>[-1,1].map((ot,at)=>ee("hunt-"+x+ot,"",()=>F(ot),at?"next":"prev")),[se,he]=Ee("step",zn),Oe=e("b");He.append(se,Oe,he);let[$t,Kt]=Ee("event",Ae),Gt=ut("ht-pick","hunt-number",()=>Q()<0?Ae(1):H(c[Q()].id));dt.append($t,Gt,Kt);let le=e("div",{class:"rs-glass ht-glass"}),Yt=ut("sp-hero","hunt-big",()=>k==="search"?H(u.values().next().value.id):Gt.click()),Re=e("span",{class:"sp-flat"});Yt.append(Re);let Zt=e("div",{class:"ht-paper",role:"img",hidden:!0});le.append(Yt,Zt);let Ie=un(bt,r),Ne=un(dt,r),Xt=x=>x.scrollHeight<=x.clientHeight+1&&x.scrollWidth<=x.clientWidth+1,Jt=()=>{if(!S.clientHeight||!Ct.isConnected)return;Ie.reset(),Ne.reset();let x=Math.min(22,Math.max(15,Math.floor(S.clientWidth/24))),F=Array.from({length:x-14},(ot,at)=>[x-at,0]);k==="timeline"&&F.push([15,1],[15,2]),F.push([17,3],[16,3],[15,3]);for(let[ot,at]of F)if(Ct.style.fontSize=ot+"px",at?Ct.dataset.tight=at:delete Ct.dataset.tight,Xt(bt)&&Xt(Ct))break;if(Ie.measure(),delete dt.dataset.tight,k!=="timeline"&&!Xt(dt)){for(let ot of[17,16,15])if(dt.dataset.tight=ot,Xt(dt))break}k!=="timeline"&&Ne.measure()},ce=new ResizeObserver(Jt);ce.observe(S),ce.observe(Ut),document.fonts.ready.then(Jt);let De=matchMedia("(prefers-reduced-motion: reduce)"),pe=()=>{It()&&q&&T(),B()},_e=new MutationObserver(pe);De.addEventListener("change",pe);let Be=new MutationObserver(x=>{Ct.isConnected?x.some(({target:F})=>bt.contains(F)&&F.matches?.(".ht-line .source-group"))&&Jt():(ce.disconnect(),De.removeEventListener("change",pe),_e.disconnect(),Be.disconnect())});_e.observe(document.documentElement,{attributes:!0,attributeFilter:["data-motion"]}),Be.observe(n,{childList:!0,subtree:!0});let Mn=x=>e("div",{class:"ht-numbers"},x.map(F=>ut("ht-open","hunt-show-"+F.id,()=>H(F.id),U("sticker.one",{n:F.id})," ›")));function Ln(x){let F=x.stickers.map(pt=>c.find(mt=>mt.number===pt)).filter(Boolean);u=new Map(F.map(pt=>[pt.place,pt])),P.highlight(u);let ot=v(x);bt.replaceChildren(ot);let at={en:"Numbers with photos",ru:"Номера с фото",da:"Numre med foto"}[r],xt=F.length?Mn(F):e("div",{class:"ht-totals"},e("span",{},at," · ",String(a.sum.photos)),e("span",{},a.sum.places+" "+h[7]));if(x.id==="help"&&(xt=we(t)),x.bars?.length){let pt={en:["Platforms","Entries with photos"],ru:["Площадки","Записи с фото"],da:["Platforme","Poster med foto"]}[r];xt=e("div",{class:"ht-totals"},e("span",{},pt[0]," · ",String(x.bars.length)),e("span",{},pt[1]," · ",String(x.bars.reduce((mt,ft)=>mt+ft.count,0))))}dt.replaceChildren(xt),kt.querySelector(".ht-bars")?.remove(),Z.hidden=!!x.bars?.length,Z.hidden?kt.append(Ce(x.bars)):Z.replaceChildren(...I.search.map((pt,mt)=>{let ft=ut("ht-tab","hunt-card-"+pt.id,()=>$("search",mt),String(mt+1));return ft.setAttribute("aria-label",ft.title=pt.title[r]),ft.setAttribute("aria-pressed",String(mt===K)),ft})),_&&!A&&!F.length&&gn(Zt,[x],[ot],r)}let Fe="",We="",Ue="";return B=()=>{let x=k==="timeline",F=k==="search",ot=P.paint(x?j:st,q),at=I[k],xt=x?ht():K/C(),pt=x?d.length:Math.ceil(at.length/C()),mt=k+"/"+xt,ft=x?Q():-1,Ve=Fe!==mt;if(Ve){if(Fe=mt,Pe.forEach(E=>E.setAttribute("aria-pressed",String(E.dataset.keep==="hunt-"+k))),bt.classList.toggle("ht-cards",!x),bt.classList.toggle("ht-search",F),X!==k&&(X==="search"&&(u=null,P.highlight(null),kt.querySelector(".ht-bars")?.remove()),X=k,kt.classList.toggle("by-year",!x),Ut.classList.toggle("by-year",!x),Ut.classList.toggle("ht-searching",F),Z.hidden=x,!x&&!F)){let E=new Map;at.forEach(({day:rt},lt)=>{let Pt=rt?.slice(0,4)||"?";E.has(Pt)||E.set(Pt,lt-lt%re)}),Z.replaceChildren(...Array.from(E,([rt,lt])=>ut("ht-tab","hunt-year-"+rt,()=>$(k,lt),rt)))}if(F)Ln(at[K]);else if(x){let E=d[xt]||d[0],rt=E.who?.filter(lt=>!E.text[r].includes(lt)).join(", ");bt.replaceChildren(e("article",{class:"ht-chapter",title:E.text[r]},e("div",{class:"ht-line"},e("time",{},m(E)),z(E)),e("h3",{},E.title[r]),e("p",{},E.text[r]),rt&&e("div",{class:"ht-source"},rt)))}else{let E=at.slice(K,K+re),rt=E.map(v);bt.replaceChildren(...rt.slice(0,2)),dt.replaceChildren(rt[2]||e("span",{class:"ht-note"},a.sum.text[r])),_&&!A&&rt.length&&gn(Zt,E,rt,r,g.mark());for(let lt of Z.children)lt.setAttribute("aria-pressed",String(E.some(({day:Pt})=>(Pt?.slice(0,4)||"?")===lt.textContent)))}se.disabled=xt<1,he.disabled=xt>=pt-1;for(let[E,rt]of[se,he].entries()){let lt=h[(x?11:13)+E];rt.title=lt,rt.setAttribute("aria-label",lt)}Oe.textContent=`${x?h[5]:{en:"Page",ru:"Страница",da:"Side"}[r]} ${Math.max(1,xt+1)} / ${pt}`,bt.scrollTop=dt.scrollTop=0}Vt.disabled=x&&It();let $e=x?q?"Ⅱ "+h[4]:"▶ "+h[3]:h[0];Vt.textContent!==$e&&(Vt.firstChild.textContent=$e),x&&vn(j,f(Et(j)));let Cn=k==="reported"?a.overview.items.reported.label[r]:L[k],Ke=x?ot+" "+h[7]:Cn+" · "+at.length;Ke!==Ue&&(je.textContent=Ue=Ke);let Ge=x?k+"/"+ft:mt;if(Ge!==We){We=Ge;let E=x?c[ft]:u?.values().next().value;if(x){let rt=E?U("sticker.one",{n:E.id}):h[16],lt=E&&[E.by,E.where].filter(Boolean).join(" · ");$t.disabled=ft<=0,Kt.disabled=ft>=c.length-1;for(let[Pt,Ye]of[$t,Kt].entries())Ye.setAttribute("aria-label",Ye.title=h[9+Pt]);dt.replaceChildren($t,Gt,Kt),Gt.replaceChildren(...[e("strong",{},rt," ›"),E&&e("span",{},f(E.day)),E&&e("span",{class:"ht-by"},lt,!E.dated&&" · "+h[8])].filter(Boolean))}_&&!A&&(le.classList.toggle("none",x&&!E),Zt.hidden=x||!!E,Yt.hidden=!E,E&&(Re.innerHTML=gt(E.id),Yt.setAttribute("aria-label",U("sticker.one",{n:E.id}))))}Ve&&Jt()},B(),Se(_,A,{board:S,grid:P.grid,glass:le,track:kt,info:Ut,eventBox:dt,back:qn,start:Vt,controls:He})}return At(n,it)}export{hn as a,ar as b,Se as c,rr as d};
