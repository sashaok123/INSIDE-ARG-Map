import{a as wt,c as yt}from"./chunk-55028575.js";import{_39_a as ft}from"./shared-fa03ae5e.js";import{_40_b as ht,_40_c as gt,_40_d as Bt}from"./shared-fa03ae5e.js";import{c as mt,i as He,j as Pe}from"./chunk-bd50e901.js";import"./chunk-05e0cc96.js";import{_17_b as lt}from"./app-fa03ae5e.js";import"./app-fa03ae5e.js";import"./app-fa03ae5e.js";import"./app-fa03ae5e.js";import{_12_i as Nt}from"./app-fa03ae5e.js";import{_13_a as Dt,_13_d as Le,_13_f as Ce,_13_p as Se}from"./app-fa03ae5e.js";import"./app-fa03ae5e.js";import"./app-fa03ae5e.js";import{_3_ga as _t}from"./app-fa03ae5e.js";import"./app-fa03ae5e.js";import"./app-fa03ae5e.js";import"./app-fa03ae5e.js";import{_8_l as St,_8_r as t}from"./app-fa03ae5e.js";import"./shared-fa03ae5e.js";import"./app-fa03ae5e.js";import{_5_h as X,_5_v as V}from"./app-fa03ae5e.js";import{_10_e as Ft}from"./app-fa03ae5e.js";var Te=`@layer parts{/* The extra routes share the board. The date and the document share the shelf. */
.ht-overview:has(.ht-more) .ht-text { gap: 1.6cqh; }
.ht-overview:has(.ht-more) h2 { font-size: min(9.5cqw,14.5cqh); }
.ht-overview:has(.ht-more) .ht-facts { row-gap: 1.6cqh; }
.ht-overview:has(.ht-more) .ht-facts b { font-size: min(11.7cqw,17cqh); }
.ht-overview:has(.ht-more) .ht-facts .ht-fact:nth-child(3) b { font-size: min(8.6cqw,13cqh); }
.ht-more, .ht-date { display: flex; justify-content: space-between; align-items: center; }
.ht-more { gap: 0.33em; font: 750 clamp(16px,min(5.7cqw,10cqh),30px)/1.16 var(--head); white-space: nowrap; }
.rm[data-style=office] .ht-more { font-size: clamp(16px,5.45cqw,29px); }
.ht-date { padding-right: 2%; }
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
}`;_t("hunt-read",Te);var $t=e=>"#view=stickers&at=hunt&part="+e,Pt=()=>({en:["People","Raezores’s notes","Source","Sticker numbers","Scroll through the hunt","Year","Top"],ru:["Люди","Записки Raezores","Источник","Номера стикеров","Прокрутить ленту","Год","Начало"],da:["Personer","Raezores’ noter","Kilde","Mærkenumre","Rul gennem jagten","Årstal","Start"]})[X()],Jt=(e,i)=>t("a",{href:$t(e),"data-keep":"hunt-"+e},i," ›");function Ie(e){if(!e.full?.length)return null;let i=e.search.find(r=>r.id==="help");return t("nav",{class:"ht-more"},Jt("all",e.full_title[X()]),e.people?.length&&Jt("people",Pt()[0]),i&&t("a",{href:$t("search")+"&card=help","data-keep":"hunt-help"},i.title[X()]," ›"))}var Qt=e=>t("button",{type:"button",class:"ht-open","data-keep":"hunt-send",onclick:()=>e.add("","",{kind:"sticker"})},V("stickers.panel.have")," ›");function Ht(e){if(!e.research?.link)return null;let i=mt(e.research.link,Pt()[1]+" ↗");return i.className="hr-document",i}var en={photos:["Sticker in a photo","Mærke med foto","стикер с фото","стикера с фото","стикеров с фото"],places:["Place with a sign","Plads med tegn","место со знаком","места со знаком","мест со знаком"],missing:["Place still empty","Tom plads","пустое место","пустых места","пустых мест"],lost:["Lost sticker","Mistet mærke","потерянный стикер","потерянных стикера","потерянных стикеров"],unknown:["Unknown sticker","Ukendt mærke","неизвестный стикер","неизвестных стикера","неизвестных стикеров"],reported:["Report without a photo","Melding uden foto","сообщение без фото","сообщения без фото","сообщений без фото"],years:["Year of searching","År med søgning","год поисков","года поисков","лет поисков"]};function te(e,i,r,m){let u=new Intl.PluralRules(m).select(r),[f,l,p,n,s]=en[i];return m==="ru"?u==="one"?p:u==="few"?n:s:u==="one"?m==="da"?l:f:e.items[i].label[m]}function ee(e){return t("div",{class:"hr-links"},mt(e.link,Pt()[2]+" ›"),(e.links||[]).map(({label:i,url:r})=>mt(r,i[X()]+" ›")))}function nn(e){let i=new Map;for(let[l,p]of Object.entries({chapter:e.chapters,search:e.search,person:e.people,research:e.research.cards,reported:e.reported,card:e.cards}))for(let n of p)i.set((n.kind||l)+"/"+n.id,n);let r=[{kind:"intro",mark:""}],m=new Set,u="";for(let{kind:l,year:p,id:n}of e.full){let s=i.get(l+"/"+n);if(!s)continue;let o=p?String(p):l==="person"?"people":l,a=!m.has(o);a&&(u=o),m.add(o),(l!=="search"||n!=="help")&&r.push({kind:l,item:s,mark:u,first:a})}let f=i.get("search/help");return f&&r.push({kind:"search",item:f,mark:"help",first:!0}),r}function rn({data:e,platformBars:i,stamp:r,given:m},u){let{kind:f,mark:l,first:p,item:n}=u,s=X(),o=Pt(),a=e.sum,g=E=>t("h3",{class:"hr-section"},E),h=t("article",{class:"hr-piece","data-kind":f});if(f==="intro"){let E=Object.entries(a.numbers_by_year).map(([P,B])=>({label:P,count:B}));return h.append(t("h2",{id:"hr-start"},ft()),t("p",{},e.overview.intro[s]),t("figure",{},t("figcaption",{},a.numbers_label[s]),i(E))),h}h.dataset.record=n.id,p&&l!=="help"&&(l==="research"?h.append(g(e.research.title[s]),Ht(e),t("p",{},e.research.text[s])):l==="people"?h.append(g(e.people_title[s]),t("p",{},e.people_note[s])):l==="search"?h.append(g(e.search_title[s])):h.append(g(l)));let y=n.from||n.day,j={lost:e.overview.items.lost,unknown:e.overview.items.unknown,reported:e.overview.items.reported}[f],w=[y&&r(y).replace(/\sг\.$/,""),j?.label[s],n.status&&e.status_labels[n.status][s]].filter(Boolean),k=[];for(let E of n.stickers||[]){let P=String(E).padStart(3,"0"),B=lt(P);B&&k.push(t("button",{class:"hr-sticker",type:"button","aria-label":V("sticker.one",{n:P}),innerHTML:B,onclick:()=>m.sticker(P)}))}if(!k.length&&(f==="lost"||f==="unknown")){let E=n.symbol==="."?"•":n.symbol;k.push(t("span",{class:"hr-sticker hr-blank","aria-hidden":!0},E&&Nt(E)))}let x=/^\d{4}$/.test(l)?l:y?.slice(0,4);x&&!k.length&&(!p||l!==x)&&h.append(g(x));let T=t("div",{class:"hr-copy"},w.length>0&&t("div",{class:"hr-when"},w.join(" · ")),t("h4",{},n.name||n.title[s]),t("p",{"data-raw":!0},n.text[s]),ee(n));return k.length&&T.append(t("div",{class:"hr-stamps"},k)),n.bars?.length&&T.append(t("figure",{},t("figcaption",{},o[3]),i(n.bars))),l==="help"&&T.append(Qt(m)),h.append(T),h}function an({paper:e,run:i,slider:r,tabs:m,rows:u,given:f,make:l,page:p,head:n}){let s=new Map([["",0]]);u.forEach((c,z)=>{c.first&&s.set(c.mark,z)});let o=new Map,a=[0],g=[],h=0,y=-1,j=0,w=0,k=f.hunt.mark(),x=0,T=()=>{for(let c=0;c<u.length;c++)a[c+1]=a[c]+g[c];i.style.height=a.at(-1)+"px"},E=c=>{let z=0,S=u.length;for(;z+1<S;){let D=z+S>>1;a[D]<=c?z=D:S=D}return z},P=c=>{let z=l(u[c]);return o.set(c,z),i.insertBefore(z,o.get(c+1)||null),z},B=c=>{for(let z of m.children)z.setAttribute("aria-pressed",String(c===z.value));c!==k&&f.hunt.set("","all",1,c),k=c};function M(){if(h=0,!e.clientHeight||!e.clientWidth)return;let c=y<0?k==="help":e.scrollTop+e.clientHeight>=i.clientHeight-1,z=e.clientWidth!==j||e.clientHeight!==w,S=y<0?s.get(k)||0:E(e.scrollTop+.5),D=y<0?0:e.scrollTop-a[S];if(z){j=e.clientWidth,w=e.clientHeight;let v=parseFloat(getComputedStyle(i).lineHeight);for(let F=0;F<u.length;F++){let A=u[F],W=A.item?.text[X()].length||200;g[F]=Math.ceil(v*(5+Math.ceil(W/(j/(v*.47))))+(A.first?66:0)+(A.item?.stickers?.length?95:0))}T()}y=Math.max(0,S-1);let N=a[S]+D,R=S;for(;R<u.length&&a[R]<N+w;)R++;R=Math.min(u.length,R+1);for(let[v,F]of o)(v<y||v>=R)&&(F.remove(),o.delete(v));for(let v=R-1;v>=y;v--)o.has(v)||P(v);if(z){let v=n.querySelector(".hr-roller").getBoundingClientRect().bottom,F=Math.max(0,v-e.getBoundingClientRect().top),A=getComputedStyle(o.get(S));x=F+parseFloat(A.paddingBottom)+parseFloat(A.lineHeight)}let q=!1;for(let[v,F]of o){let A=F.offsetHeight;A!==g[v]&&(g[v]=A,q=!0)}q&&T();for(let[v,F]of o)F.style.top=a[v]+"px";let C=Math.max(0,i.clientHeight-w);if(q||z){let v=c?C:a[S]+D;Math.abs(e.scrollTop-v)>.5&&(e.scrollTop=v)}let H=e.scrollTop;r.max=Math.max(1,C),r.value=H,B(C-H<=1&&s.has("help")?"help":u[E(H+x)].mark),(a[R]<H+w-1||a[y]>H+1)&&_()}function _(){h||(h=requestAnimationFrame(M))}function et(c){e.scrollTop=a[s.get(c)]||0,M()}m.addEventListener("click",({target:c})=>{let z=c.closest("button");z&&et(z.value)}),r.addEventListener("input",()=>{e.scrollTop=Number(r.value)}),e.addEventListener("scroll",_,{passive:!0}),e.addEventListener("keydown",c=>{let z={ArrowDown:55,ArrowUp:-55,PageDown:w*.86,PageUp:-w*.86,Home:-1/0,End:1/0}[c.key];z!=null&&(c.stopPropagation(),c.preventDefault(),e.scrollTop=Math.min(i.clientHeight,Math.max(0,e.scrollTop+z)))}),r.addEventListener("keydown",c=>{["PageDown","PageUp"].includes(c.key)&&(c.preventDefault(),e.scrollTop+=c.key==="PageDown"?w*.86:-w*.86),c.stopPropagation()});let J=new ResizeObserver(_);J.observe(e);let O=new MutationObserver(()=>{e.isConnected||(J.disconnect(),O.disconnect(),cancelAnimationFrame(h))});O.observe(p,{childList:!0,subtree:!0}),document.fonts.ready.then(_)}function on(){let e=Array.from({length:31},(r,m)=>'<path d="M'+(181+m*11)+' 18v17" stroke="#141212" stroke-width="5"/>').join(""),i=[32,115,891,968].map(r=>'<g transform="translate('+r+' 27)"><circle r="7" fill="#131011"/><circle r="5" fill="#544742"/><path d="M-3 3L3 -3" stroke="#141213" stroke-width="2"/></g>').join("");return t("div",{class:"hr-head","aria-hidden":!0,innerHTML:`<svg viewBox="0 0 1000 100" preserveAspectRatio="none" width="100%" height="100%">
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
    ${e}${i}
  </svg>`})}function Re(e){let{data:i,page:r,cells:m,gridOf:u,first:f,wall:l,given:p,graphic:n,modes:s}=e,o=X(),a=Pt(),g=nn(i);return yt(r,(h,y)=>{let j=!wt(),w=h==="office",k=gt(()=>p.sticker("hunt"),i.overview.title[o]),x=ht("hunt-people",$t("people"),a[0]),T=i.full_title[o],E=t("div",{class:"hr-run"}),P=t("div",{class:"hr-paper",tabIndex:0,role:"region","aria-label":T},E),B=t("input",{class:"hr-slider",type:"range",min:0,max:1e3,value:0,"aria-label":a[4],"aria-orientation":"vertical"}),M=(q,C)=>t("button",{type:"button",class:"hr-tab",value:q,"data-keep":"hunt-go-"+q},C),_=t("nav",{class:"hr-tabs","aria-label":a[5]},M("",a[6]),g.filter(({first:q,mark:C})=>q&&/^\d{4}$/.test(C)).map(({mark:q})=>M(q,q))),et=on(),J=t("div",{class:"hr-case"},et,_,P,t("div",{class:"hr-feed"},B)),O=t("div",{class:"hr-machine"},J),c=(q,C,H)=>({on:[q],node:C,quad:H}),z={on:["printer"],kind:"screen",window:(q,C)=>[0,0,q,C],node:O};O.style.setProperty("--hardware",n("office-stickers-back-dark")),O.style.setProperty("--paper",n("office-stickers-paper-dark")),an({paper:P,run:E,slider:B,tabs:_,rows:g,given:p,head:et,make:q=>rn(e,q),page:r});let S=t("h1",{id:"page-title",tabIndex:-1},T);if(j)return O.classList.add("hr-phone"),O.style.setProperty("--room-photo",n(w?"office-stickers-back-dark":"place-stickers-back-dark")),O.append(t("div",{class:"hr-foot"},k,S,x)),[z];let D=l(m,u,y,f,q=>p.sticker(f.get(q).id),!1);D.paint(1/0,!1);let N=t("section",{class:"hr-guide"},S,t("p",{},i.research.text[o]),Ht(i),Jt("people",i.people_title[o])),R=[c("lines",D.grid),c("plate-1",k)];if(w){let q=i.arrivals[0],C=t("div",{class:"rs-glass ht-glass"},t("button",{class:"sp-hero",type:"button","aria-label":V("sticker.one",{n:q.number}),onclick:()=>p.sticker(String(q.number).padStart(3,"0"))},t("span",{class:"sp-flat",innerHTML:lt(q.number)})));R.push(c("glass",C,[[298,155],[669,155],[669,526],[298,526]]),c("glass",t("div",{class:"hr-left"},S,Ht(i)),[[291,557],[680,557],[680,749],[291,749]]))}else{R.push(c("slide",N),c("plate-2",ht("hunt-timeline",$t("timeline"),s.timeline),[[653,793],[880,780],[880,827],[653,841]]));let q=t("div",{class:"hr-legend"},t("b",{},i.sum.photos+" "+te(i.overview,"photos",i.sum.photos,o).toLowerCase()),t("span",{},i.sum.text[o]));R.push(c("words",q))}return[...R,z]})}var ne=Date.UTC(2019,11,1),K=(Date.UTC(2026,11,31)-ne)/864e5,Mt=e=>new Date(ne+e*864e5).toISOString().slice(0,10),kt=e=>Math.round((Date.parse(e)-ne)/864e5),Fe=e=>{let i=kt(e);return i>=0&&i<=K&&e===Mt(i)};function _e({arrivals:e,chapters:i}){let r=e.map(n=>({...n,n:kt(n.day),id:String(n.number).padStart(3,"0")})).sort((n,s)=>n.n-s.n),m=new Map;for(let n of r)m.has(n.place)||m.set(n.place,n);let u=i.map(n=>({...n,n:kt(n.from)})).sort((n,s)=>n.n-s.n),f=[...new Set([0,...r.map(({n})=>n),...u.map(({n})=>n),K])].sort((n,s)=>n-s),l=f.map((n,s)=>3e4*(.3*n/K+.7*s/(f.length-1)));function p(n,s,o){let a=s.findIndex(g=>g>n);return a<0?o.at(-1):o[a-1]+(o[a]-o[a-1])*(n-s[a-1])/(s[a]-s[a-1])}return{first:m,events:r,story:u,timeAt:n=>p(n,f,l),dayAt:n=>Math.floor(p(n,l,f))}}var De=`@layer parts{/* The heading and the story use the same board as the other sticker pages. */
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
}`;_t("sticker-hunt",De);var ae={en:["Timeline","Lost","Unknown","Play","Pause","Chapter","Source","of 108 places","Date of the photo not known","Previous event","Next event","Previous chapter","Next chapter","Previous cards","Next cards","Date not known","First sticker","Read the message","Cards"],ru:["По датам","Потеряны","Без номера","Пуск","Пауза","Глава","Источник","из 108 мест","Дата фото неизвестна","Предыдущее событие","Следующее событие","Предыдущая глава","Следующая глава","Предыдущие карточки","Следующие карточки","Дата неизвестна","Первый стикер","Открыть сообщение","Карточки"],da:["Tidslinje","Mistet","Ukendt","Start","Pause","Kapitel","Kilde","af 108 pladser","Ukendt fotodato","Forrige hændelse","Næste hændelse","Forrige kapitel","Næste kapitel","Forrige kort","Næste kort","Ukendt dato","Første klistermærke","Læs beskeden","Kort"]},re=3,Ne=["platforms","letters","wait296","pair178","box223","again","missing","help"];function ln(e=[]){return[...Ne.map(r=>e.find(m=>m.id===r)).filter(Boolean),...e.filter(r=>!Ne.includes(r.id))]}var Ue=e=>e.replace(/\sг\.$/,""),pt=(e,i,r,...m)=>t("button",{type:"button",class:e,"data-keep":i,onclick:r},m),Z=(e,i,r)=>({on:[e],node:i,quad:r}),Ve=e=>`${e/K*100}%`,Be=(e,i,r=0)=>{let m=t("i",{class:e,"aria-hidden":!0});return m.style.left=Ve(i),r&&m.style.setProperty("--rise",String(r)),m},ie=e=>`url("${new URL(Ft[e],document.baseURI)}")`;function hn(e,i){let r=t("div",{class:"ht-rail"});for(let n=0;n<85;n++){let s=new Date(Date.UTC(2019,11+n,1)).toISOString().slice(0,10),o=s.endsWith("01-01"),a=Be(o?"ht-year":"ht-month",kt(s));o&&a.append(s.slice(0,4)),r.append(a)}let m=[...e.values()].map(({n,place:s})=>{let o=Be("ht-notch",n);return o.dataset.place=s,r.append(o),{n,tick:o}}),u=t("output",{class:"ht-tag","aria-live":"off"}),f=t("span",{class:"ht-hand"}),l=t("input",{type:"range",min:"0",max:String(K),step:"1","data-keep":"hunt-day","aria-label":i});r.append(f,u,l);let p=t("div",{class:"ht-metal ht-track"},r);return new ResizeObserver(()=>{let n=r.clientWidth;if(!n)return;let s=[];for(let{n:o,tick:a}of m){let g=n*o/K,h=0;for(;s[h]!==void 0&&s[h]>g-2.5;)h++;s[h]=g,a.style.setProperty("--row",h)}r.style.setProperty("--rows",Math.max(s.length,3))}).observe(r),{track:p,input:l,paint(n,s){l.value=n,l.setAttribute("aria-valuetext",s),u.textContent=Ue(s),u.classList.toggle("left",n>K*.55),r.style.setProperty("--day",Ve(n));for(let o of m)o.tick.classList.toggle("past",o.n<=n)}}}function Ut(e,i,r,m,u,f){let l=e.map(({n:a,letter:g})=>{let h=m.get(a);return{n:a,letter:g,found:h?[h.id]:[],symbol:h?.symbol==="."?"•":h?.symbol||""}}),p=i(l,null,{onCell:u,face:({n:a,symbol:g})=>t("span",{class:"ht-face","aria-hidden":!0,innerHTML:lt(m.get(a).number,g)})});p.classList.add("ht-grid");let n=l.map(({n:a,symbol:g})=>{let h=p.querySelector(`[data-cell="${a}"]`),y=m.get(a),j=g&&(Ce()==="symbols"?Se(Dt[g],g):Le[Dt[g]]);return j&&(h.style.cssText=He(j)),{key:h,n:a,event:y,paint:j}});r(l,p);for(let{key:a,n:g}of n){let h=a.closest(".ln-hold");if(f){let y=g-1,j=parseFloat(h.style.left),w=parseFloat(h.style.top),k=y%18>=9;h.style.left=`${j/2+(k?50:0)}%`,h.style.top=`${w-(k?8.098:0)+1.4}%`,h.style.width=`${parseFloat(h.style.width)/2}%`,h.style.height=`${parseFloat(h.style.height)*2}%`}}function s(a){p.classList.toggle("ht-dim",!!a);for(let g of n){let{key:h,event:y,n:j}=g,w=a?.get(j),k=w||y;h.closest(".ln-hold").classList.toggle("ht-lit",!!w),!(!k||k===(g.shown||y))&&(h.querySelector(".ht-face").innerHTML=lt(k.id,k.symbol),h.title=V("stickers.cell.open",{n:k.id}),h.setAttribute("aria-label",h.title),g.shown=k)}}let o=-1;return{grid:p,highlight:s,paint(a,g){let h=0;for(let{key:y,n:j,event:w,paint:k}of n){let x=w&&w.n<=a;if(x&&h++,o>=0&&(!w||x===w.n<=o))continue;let T=y.closest(".ln-hold");T.classList.toggle("lit",!!x),y.className=x?`cell known${Pe(k)}`:"cell empty",y.disabled=!x,y.title=x?V("stickers.cell.open",{n:w.id}):V("stickers.cell.empty",{n:j}),y.setAttribute("aria-label",y.title),x&&g&&!St()&&T.animate([{filter:"brightness(2.1)"},{filter:"brightness(1)"}],{duration:600,easing:"ease-out"})}return o=a,h}}}function $e(e,i,r,m){let u=i.find(l=>l.symbol)||i[0];function f(l){if(e.dataset.card===l.id)return;e.dataset.card=l.id;let p=l.symbol==="."?"•":l.symbol,n=p?Nt(p):t("span",{},"?");n.className="ht-mark "+(Dt[p]||"question"),e.replaceChildren(n),e.setAttribute("aria-label",l.title[m]+" · "+(p||"?"))}f(u);for(let[l,p]of r.entries()){let n=()=>f(i[r.findIndex(s=>s.matches(":focus, :hover"))]||u);p.addEventListener("pointermove",()=>f(i[l])),p.addEventListener("focus",()=>f(i[l])),p.addEventListener("pointerleave",n),p.addEventListener("blur",n)}}function oe(e){let i=Math.max(1,...e.map(r=>r.count));return t("ol",{class:"ht-bars"},e.map(({label:r,count:m})=>{let u=t("i",{"aria-hidden":!0});return u.style.setProperty("--share",String(m/i)),t("li",{},t("span",{},r),u,t("b",{},String(m)))}))}function se(e,i,{board:r,grid:m,glass:u,track:f,info:l,eventBox:p,back:n,start:s,controls:o}){let a=h=>h.style.setProperty("--hardware",ie("office-stickers-back-dark"));for(let h of[f,p])a(h);if(i){let h=t("div",{class:"ht-small"},r,t("div",{class:"ht-wall"},m),f,l,t("div",{class:"ht-footer"},n,s,o));return a(h),h.style.setProperty("--red-room",ie("place-stickers-back-dark")),[{on:["hunt"],kind:"screen",window:(y,j)=>[0,0,y,j],node:h}]}let g=Z("lines",m);return e?[Z("sheet",r),g,Z("glass",u),Z("strip",f,[[914,f.classList.contains("ht-chart")?129:186],[1394,f.classList.contains("ht-chart")?129:186],[1394,292],[914,292]]),Z("glass",l,[[291,557],[864,557],[864,749],[291,749]]),Z("plate-1",n),Z("plate-2",s),Z("strip",o)]:[Z("slide",r),g,Z("words",l),Z("words",f,[[1128,768],[1935,725],[1935,801],[1128,852]]),Z("plate-1",n),Z("plate-2",s),Z("plate-3",o)]}var We=()=>({en:"Overview",ru:"Обзор",da:"Overblik"})[X()],ct=e=>"#view=stickers&at=hunt&part="+e;function cn({page:e,given:i,data:r,cells:m,gridOf:u},{first:f,events:l},p,n){let{overview:s,sum:o}=r,a=X(),h={photos:new Set(l.map(({number:w})=>w)).size,places:f.size+"/"+o.total,missing:o.total-f.size,lost:p.lost.length,unknown:p.unknown.length,reported:p.reported.length,years:o.years},y={photos:ct("timeline"),places:"#view=stickers",missing:"#view=stickers&at=missing",lost:ct("lost"),unknown:ct("unknown"),reported:ct("reported"),years:ct("timeline")},j=Object.entries(o.numbers_by_year).map(([w,k])=>({label:w,count:k}));return yt(e,(w,k)=>{let x=w==="office",T=!wt(),E=Ut(m,u,k,f,N=>i.sticker(f.get(N).id),T&&x);E.paint(K,!1);let P=t("p",{class:"ht-detail","data-raw":!0},s.intro[a]),B=N=>{let{text:R}=s.items[N],q=te(s,N,N==="places"?o.total:h[N],a),C=t("a",{class:"ht-fact",href:y[N],"data-keep":"hunt-fact-"+N,"aria-description":R[a]},t("b",{},String(h[N])),t("span",{},q," ›")),H=()=>{P.textContent=R[a]},v=()=>{P.textContent=s.intro[a]};return C.addEventListener("pointerenter",H),C.addEventListener("pointerleave",v),C.addEventListener("focus",H),C.addEventListener("blur",v),C},M=t("section",{class:"ht-board ht-overview"},t("div",{class:"ht-text"},t("h2",{id:"page-title",tabIndex:-1},ft()),t("nav",{class:"ht-facts","aria-label":We()},["photos","lost","places","unknown","missing","reported"].map(B)),Ie(r))),_=t("div",{class:"ht-metal ht-intro"},P),et=t("div",{class:"ht-info ht-since"},t("div",{class:"ht-date"},B("years"),Ht(r)),_),J=t("div",{class:"ht-track ht-chart ht-metal"},t("strong",{},o.numbers_label[a]),oe(j)),O=gt(()=>i.sticker(""),V("stickers.all")),c=ht("hunt-search",ct("search"),n.search),z=ht("hunt-timeline",ct("timeline"),"▶ ",n.timeline," ›");z.classList.add("ht-timeline");let S=l.at(-1),D=t("div",{class:"rs-glass ht-glass"},pt("sp-hero","hunt-big",()=>i.sticker(S.id),t("span",{class:"sp-flat",innerHTML:lt(S.id,S.symbol)})));return D.firstChild.setAttribute("aria-label",V("sticker.one",{n:S.id})),se(x,T,{board:M,grid:E.grid,glass:D,track:J,info:et,eventBox:_,back:O,start:c,controls:z})})}function pn({given:e,page:i,data:r,cells:m,gridOf:u},{first:f,events:l}){let p=X(),n=r.people_title[p],s=r.people,{hunt:o,sticker:a}=e,g=Math.min(s.length,o.page())-1;return yt(i,(h,y)=>{let j=h==="office",w=!wt(),k=new Map,x=Ut(m,u,y,f,H=>a((k.get(H)||f.get(H)).id),w&&j);x.paint(K,!1);let T=t("div",{class:"ht-person","aria-live":"polite"}),E=t("div",{class:"ht-text"},t("h2",{id:"page-title",tabIndex:-1},n),T),P=t("section",{class:"ht-board ht-people"},E),B=t("select",{"aria-label":n,"data-keep":"hunt-person",onchange:()=>q(B.selectedIndex),onkeydown:H=>H.stopPropagation()},s.map(({name:H,id:v})=>t("option",{value:v},H))),M=t("div",{class:"ht-track ht-metal ht-choose"},B),_=gt(()=>a("hunt"),r.overview.title[p]),et=ht("hunt-all",ct("all"),r.full_title[p]),J=Bt("hunt-step-1",ae[p][13],()=>q(g-1),"prev"),O=Bt("hunt-step1",ae[p][14],()=>q(g+1),"next"),c=t("b"),z=t("div",{class:"ht-controls"},J,c,O),S=t("div",{class:"ht-numbers"}),D=t("div",{class:"ht-metal ht-intro"},t("p",{class:"ht-detail","data-raw":!0},r.people_note[p])),N=t("div",{class:"ht-info ht-since ht-proof"},S,D),R=t("div",{class:"rs-glass ht-glass"});function q(H){g=Math.max(0,Math.min(s.length-1,H));let v=s[g],F=v.stickers.map(A=>l.find(W=>W.number===A)).filter(Boolean);if(k=new Map(F.map(A=>[A.place,A])),x.highlight(k),J.disabled=g===0,O.disabled=g+1===s.length,c.textContent=g+1+" / "+s.length,B.selectedIndex=g,T.replaceChildren(t("h3",{},v.name),t("p",{"data-raw":!0},v.text[p]),ee(v)),S.replaceChildren(...F.map(({id:A})=>t("a",{class:"ht-open",href:"#view=stickers&at="+A,"data-keep":"hunt-show-"+A,"aria-label":V("sticker.one",{n:A})},A," ›"))),F.length||S.append(ft()),j&&!w){let A=F[0];if(R.classList.toggle("none",!A),R.replaceChildren(),A){let W=pt("sp-hero","hunt-big",()=>a(A.id),t("span",{class:"sp-flat",innerHTML:lt(A.id)}));W.setAttribute("aria-label",V("sticker.one",{n:A.id})),R.append(W)}}C(),o.set("","people",g+1)}function C(){if(!P.clientWidth)return;let H=Math.min(22,Math.floor(P.clientWidth/18));do if(E.style.fontSize=H+"px",E.scrollHeight<=P.clientHeight&&E.scrollWidth<=P.clientWidth)break;while(--H>=14)}return new ResizeObserver(C).observe(P),document.fonts.ready.then(C),q(g),se(j,w,{board:P,grid:x.grid,glass:R,track:M,info:N,eventBox:D,back:_,start:et,controls:z})})}function Jn({given:e,page:i,data:r,cells:m,gridOf:u}){let{story:f,events:l,first:p,timeAt:n,dayAt:s}=_e(r),o=X(),a=ae[o],g=new Intl.DateTimeFormat(o==="en"?"en-GB":o,{timeZone:"UTC",day:"numeric",month:"short",year:"numeric"}),h=b=>b?g.format(new Date(b)):a[15],y=b=>b.includes("discord.com/")?a[17]:b.includes("github.com/")?{en:"Open in the team’s list",ru:"Открыть в списке команды",da:"Åbn i gruppens liste"}[o]:a[6],j=({link:b})=>b&&mt(b,y(b)+" ›"),w=b=>{let $=b.link?mt(b.link,""):t("article");return $.className="ht-entry",$.dataset.card=b.id,$.append(t("h3",{},b.day&&[t("time",{dateTime:b.day},Ue(h(b.day)))," · "],b.title[o]),t("p",{"data-raw":!0},b.text[o],r.status_labels?.[b.status]&&[" ",t("strong",{class:"ht-status"},r.status_labels[b.status][o])," ·"],b.link&&[" ",t("span",{class:"ht-card-link"},y(b.link)," ›")])),$},{sticker:k,hunt:x}=e,T={timeline:a[0]};r.search?.length&&(T.search=r.search_title[o]),T.lost=a[1],T.unknown=a[2];let E=b=>r.cards.filter($=>$.kind===b).sort(($,Q)=>($.day||"9999").localeCompare(Q.day||"9999")),P={lost:E("lost"),unknown:E("unknown"),search:ln(r.search),reported:r.reported||[]};if(x.part()==="people"&&r.people?.length)return pn({given:e,page:i,data:r,cells:m,gridOf:u},{first:p,events:l});if(x.part()==="all"&&r.full?.length)return Re({given:e,page:i,data:r,cells:m,gridOf:u,first:p,wall:Ut,platformBars:oe,graphic:ie,modes:T,stamp:h});if(!x.part()&&!x.day()&&r.overview)return cn({given:e,page:i,data:r,cells:m,gridOf:u},{first:p,events:l},P,T);let M=x.part()==="reported"&&P.reported.length?"reported":Object.hasOwn(T,x.part())?x.part():"timeline",_=()=>M==="search"?1:re,et=Math.ceil((P[M]?.length||1)/_()),J=M==="search"?P.search.findIndex(b=>b.id===x.mark()):-1,O=J>=0?J:(Math.min(x.page(),et)-1)*_(),c=kt(Fe(x.day())?x.day():f[0].from),z=-1,S=!1,D=0;function N(){M==="timeline"?x.set(Mt(c),"timeline"):M==="search"?x.set("",M,O+1,P.search[O].id):x.set("",M,O/_()+1)}(M==="search"||M!=="timeline"&&x.page()>et)&&N();let R=()=>l.findLastIndex(b=>b.n<=c),q=()=>f.findLastIndex(b=>b.n<=c),C,H;function v(b=!0){cancelAnimationFrame(D),S=!1,b&&N()}function F(b,$=-1,Q=!0){v(!1),c=Math.max(0,Math.min(b,K)),z=$,Q&&x.set(Mt(c),"timeline"),C()}function A(){if(S){v(),C();return}c===K&&F(0);let b=performance.now()-n(c);S=!0,z=-1,C();let $=0,Q=it=>{if(!H.isConnected||i.hidden||i.dataset.spot!=="stickers/hunt")return v(!1);if(document.hidden||St()){v(),C();return}let ot=s(Math.max(0,it-b));ot!==c&&(c=ot,c>=K?v():it-$>=420&&(x.set(Mt(c),"timeline"),$=it),C()),S&&(D=requestAnimationFrame(Q))};D=requestAnimationFrame(Q)}function W(b){v(),k(b)}function zt(b,$=0){v(!1),M=b,O=$,N(),C()}function Ge(b,$){let Q=b==="office",it=!wt(),ot=null,dt=t("nav",{class:"ht-years","aria-label":a[0],hidden:!0}),Vt="",qt=()=>z>=0?z:R(),Tt=Ut(m,u,$,p,d=>{if(M!=="timeline")return W((ot?.get(d)||p.get(d)).id);let I=qt(),at=l[I]?.place===d?l[I]:l.findLast(tt=>tt.place===d&&tt.n<=c);at&&W(at.id)},it&&Q),{input:Lt,track:ut,paint:Ke}=hn(p,a[0]);ut.append(dt);let le=d=>F(+Lt.value,-1,d);Lt.addEventListener("pointerdown",()=>{v(),C()}),Lt.addEventListener("input",()=>le(!1)),Lt.addEventListener("change",()=>le(!0)),Lt.addEventListener("keydown",d=>{(d.key.startsWith("Arrow")||["Home","End"].includes(d.key))&&d.stopPropagation()});let he=Object.entries(T).map(([d,I])=>pt("ht-tab","hunt-"+d,()=>zt(d),I)),bt=t("div",{class:"ht-body"}),Ct=t("div",{class:"ht-text"},t("h2",{id:"page-title",tabIndex:-1},ft()),t("nav",{class:"ht-tabs","aria-label":ft()},he),bt);H=t("section",{class:"ht-board"},Ct);let ce=t("strong",{class:"ht-count"}),xt=t("div",{class:"ht-event ht-metal"}),Wt=t("div",{class:"ht-info"},ce,xt),Ze=r.overview?gt(()=>W("hunt"),We()):gt(()=>W(""),V("stickers.all")),jt=ht("hunt-play",()=>M==="timeline"?A():zt("timeline"),a[3]),pe=t("div",{class:"ht-controls"}),Ye=d=>{M==="timeline"?F(f[q()+d].n):zt(M,O+d*_())},de=d=>{let I=qt()+d;l[I]&&F(l[I].n,I)},me=(d,I)=>[-1,1].map((at,tt)=>Bt("hunt-"+d+at,"",()=>I(at),tt?"next":"prev")),[Gt,Kt]=me("step",Ye),fe=t("b");pe.append(Gt,fe,Kt);let[At,Et]=me("event",de),Ot=pt("ht-pick","hunt-number",()=>qt()<0?de(1):W(l[qt()].id));xt.append(At,Ot,Et);let Zt=t("div",{class:"rs-glass ht-glass"}),It=pt("sp-hero","hunt-big",()=>M==="search"?W(ot.values().next().value.id):Ot.click()),ge=t("span",{class:"sp-flat"});It.append(ge);let Rt=t("div",{class:"ht-paper",role:"img",hidden:!0});Zt.append(It,Rt);let Yt=()=>{if(!H.clientHeight)return;let d=Math.min(22,Math.max(14,Math.floor(H.clientWidth/24)));do if(Ct.style.fontSize=d+"px",Ct.scrollHeight<=H.clientHeight&&Ct.scrollWidth<=H.clientWidth)break;while(--d>=14)};new ResizeObserver(Yt).observe(H),document.fonts.ready.then(Yt);let ue=matchMedia("(prefers-reduced-motion: reduce)"),Xt=()=>{St()&&S&&v(),C()},be=new MutationObserver(Xt);ue.addEventListener("change",Xt);let xe=new MutationObserver(()=>{Ct.isConnected||(ue.removeEventListener("change",Xt),be.disconnect(),xe.disconnect())});be.observe(document.documentElement,{attributes:!0,attributeFilter:["data-motion"]}),xe.observe(i,{childList:!0,subtree:!0});let Xe=d=>t("div",{class:"ht-numbers"},d.map(I=>pt("ht-open","hunt-show-"+I.id,()=>W(I.id),V("sticker.one",{n:I.id})," ›")));function Je(d){let I=d.stickers.map(Y=>l.find(nt=>nt.number===Y)).filter(Boolean);ot=new Map(I.map(Y=>[Y.place,Y])),Tt.highlight(ot);let at=w(d);bt.replaceChildren(at);let tt={en:"Numbers with photos",ru:"Номера с фото",da:"Numre med foto"}[o],st=I.length?Xe(I):t("div",{class:"ht-totals"},t("span",{},tt," · ",String(r.sum.photos)),t("span",{},r.sum.places+" "+a[7]));if(d.id==="help"&&(st=Qt(e)),d.bars?.length){let Y={en:["Platforms","Sticker numbers"],ru:["Площадки","Номера стикеров"],da:["Platforme","Mærkenumre"]}[o];st=t("div",{class:"ht-totals"},t("span",{},Y[0]," · ",String(d.bars.length)),t("span",{},Y[1]," · ",String(d.bars.reduce((nt,rt)=>nt+rt.count,0))))}xt.replaceChildren(st),ut.querySelector(".ht-bars")?.remove(),dt.hidden=!!d.bars?.length,dt.hidden?ut.append(oe(d.bars)):dt.replaceChildren(...P.search.map((Y,nt)=>{let rt=pt("ht-tab","hunt-card-"+Y.id,()=>zt("search",nt),String(nt+1));return rt.setAttribute("aria-label",rt.title=Y.title[o]),rt.setAttribute("aria-pressed",String(nt===O)),rt})),Q&&!it&&!I.length&&$e(Rt,[d],[at],o)}let ve="",we="",ye="";return C=()=>{let d=M==="timeline",I=M==="search",at=Tt.paint(d?c:K,S),tt=P[M],st=d?q():O/_(),Y=d?f.length:Math.ceil(tt.length/_()),nt=M+"/"+st,rt=d?qt():-1;if(ve!==nt){if(ve=nt,he.forEach(L=>L.setAttribute("aria-pressed",String(L.dataset.keep==="hunt-"+M))),bt.classList.toggle("ht-cards",!d),bt.classList.toggle("ht-search",I),Vt!==M&&(Vt==="search"&&(ot=null,Tt.highlight(null),ut.querySelector(".ht-bars")?.remove()),Vt=M,ut.classList.toggle("by-year",!d),Wt.classList.toggle("by-year",!d),Wt.classList.toggle("ht-searching",I),dt.hidden=d,!d&&!I)){let L=new Map;tt.forEach(({day:U},G)=>{let vt=U?.slice(0,4)||"?";L.has(vt)||L.set(vt,G-G%re)}),dt.replaceChildren(...Array.from(L,([U,G])=>pt("ht-tab","hunt-year-"+U,()=>zt(M,G),U)))}if(I)Je(tt[O]);else if(d){let L=f[st]||f[0],U=L.who?.filter(G=>!L.text[o].includes(G)).join(", ");bt.replaceChildren(t("article",{},t("div",{class:"ht-line"},t("time",{},h(L.from)),j(L)),t("h3",{},L.title[o]),t("p",{"data-raw":!0},L.text[o]),U&&t("div",{class:"ht-source"},U)))}else{let L=tt.slice(O,O+re),U=L.map(w);bt.replaceChildren(...U.slice(0,2)),xt.replaceChildren(U[2]||t("span",{class:"ht-note"},r.sum.text[o])),Q&&!it&&U.length&&$e(Rt,L,U,o);for(let G of dt.children)G.setAttribute("aria-pressed",String(L.some(({day:vt})=>(vt?.slice(0,4)||"?")===G.textContent)))}Gt.disabled=st<1,Kt.disabled=st>=Y-1;for(let[L,U]of[Gt,Kt].entries()){let G=a[(d?11:13)+L];U.title=G,U.setAttribute("aria-label",G)}fe.textContent=`${a[d?5:18]} ${Math.max(1,st+1)} / ${Y}`,Yt()}jt.disabled=d&&St();let ke=d?S?"Ⅱ "+a[4]:"▶ "+a[3]:a[0];jt.textContent!==ke&&(jt.firstChild.textContent=ke),d&&Ke(c,h(Mt(c)));let Qe=M==="reported"?r.overview.items.reported.label[o]:T[M],Me=d?at+" "+a[7]:Qe+" · "+tt.length;Me!==ye&&(ce.textContent=ye=Me);let ze=d?M+"/"+rt:nt;if(ze!==we){we=ze;let L=d?l[rt]:ot?.values().next().value;if(d){let U=L?V("sticker.one",{n:L.id}):a[16],G=L&&[L.by,L.where].filter(Boolean).join(" · ");At.disabled=rt<=0,Et.disabled=rt>=l.length-1;for(let[vt,qe]of[At,Et].entries())qe.setAttribute("aria-label",qe.title=a[9+vt]);xt.replaceChildren(At,Ot,Et),Ot.replaceChildren(...[t("strong",{},U," ›"),L&&t("span",{},h(L.day)),L&&t("span",{class:"ht-by"},G,!L.dated&&" · "+a[8])].filter(Boolean))}Q&&!it&&(Zt.classList.toggle("none",d&&!L),Rt.hidden=d||!!L,It.hidden=!L,L&&(ge.innerHTML=lt(L.id),It.setAttribute("aria-label",V("sticker.one",{n:L.id}))))}},C(),se(Q,it,{board:H,grid:Tt.grid,glass:Zt,track:ut,info:Wt,eventBox:xt,back:Ze,start:jt,controls:pe})}return yt(i,Ge)}export{Jn as huntPage};
