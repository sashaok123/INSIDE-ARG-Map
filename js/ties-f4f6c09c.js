import"./chunk-27c2fdf1.js";import"./shared-a10c45d5.js";import"./chunk-71ddef5f.js";import"./shared-a10c45d5.js";import"./shared-a10c45d5.js";import"./chunk-2e2b17f3.js";import"./shared-a10c45d5.js";import{a as Y,b as F,c as G}from"./chunk-f8a0ff5b.js";import"./shared-a10c45d5.js";import"./shared-a10c45d5.js";import"./shared-a10c45d5.js";import"./shared-a10c45d5.js";import"./shared-a10c45d5.js";import{_50_a as M,_50_g as P,_50_h as k}from"./shared-a10c45d5.js";import"./chunk-256dab0d.js";import"./shared-a10c45d5.js";import"./shared-a10c45d5.js";import{_11_c as ne}from"./app-a10c45d5.js";import"./app-a10c45d5.js";import"./app-a10c45d5.js";import"./app-a10c45d5.js";import"./app-a10c45d5.js";import"./app-a10c45d5.js";import"./app-a10c45d5.js";import"./app-a10c45d5.js";import"./app-a10c45d5.js";import"./app-a10c45d5.js";import"./app-a10c45d5.js";import"./app-a10c45d5.js";import{_6_a as V}from"./app-a10c45d5.js";import"./app-a10c45d5.js";import{_14_E as R,_14_Ea as te,_14_Ga as ie,_14_I as y,_14_Oa as N,_14_Pa as _,_14_Q as H,_14_R as x,_14_S as Z,_14_Sa as ae,_14_T as ee,_14_Ta as re,_14_Ua as W,_14_Va as oe,_14_Wa as se}from"./app-a10c45d5.js";import"./app-a10c45d5.js";import{_3_s as t}from"./app-a10c45d5.js";import{_8_s as L}from"./app-a10c45d5.js";import{_4_D as Q,_4_F as C,_4_J as U,_4_L as X,_4_q as h,_4_s as T,_4_x as o}from"./app-a10c45d5.js";import"./app-a10c45d5.js";var le=`@layer parts{/* The connections of one find. ties.js puts these rules on when the view is opened. The width of the page decides, not the width of the window: an opened card takes a part of it. */\r
.sheet-page.page-ties { container-type: inline-size; --edge-in: var(--pad); }\r
.page-ties ul, .page-ties ol { margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: minmax(0, 1fr); gap: clamp(14px, 2vh, 24px); }\r
.page-ties summary { width: fit-content; min-height: 44px; display: flex; align-items: center; gap: var(--s3); padding: 0 16px; border-radius: var(--round); background: var(--page); color: var(--ink); cursor: pointer; font-weight: 620; }\r
.page-ties summary:hover:where(:not([data-selection])) { background: var(--page3); }\r
.tie-low summary { background: var(--page2); }\r
.page-ties summary::-webkit-details-marker { display: none; }\r
.page-ties summary::after { content: ''; flex: none; width: 0.42rem; height: 0.42rem; margin-top: -3px; border: solid currentColor; border-width: 0 1.5px 1.5px 0; transform: rotate(45deg); }\r
.page-ties details[open] > summary::after { margin-top: 3px; transform: rotate(225deg); }\r
.page-ties details[open] > summary { margin-bottom: var(--s4); }\r
\r
/* a neighbour: a card of paper */\r
.tie-card, .tie-card:hover:where(:not([data-selection])) { width: 100%; display: grid; grid-template-columns: clamp(6.4rem, 9vw, 11rem) minmax(0, 1fr); align-items: stretch; gap: 0; min-height: 0; padding: 0; text-align: left; background: var(--note); color: var(--paper-ink); border: 0; border-radius: 0; box-shadow: var(--deep); transition: transform 0.16s; }\r
.tie-card:hover:where(:not([data-selection])) { transform: translateY(-3px); }\r
.tie-pic { position: relative; display: block; min-height: clamp(6.6rem, 13vh, 9rem); background: #0c1011; border-right: 5px solid var(--state, #8a9490); overflow: hidden; }\r
.tie-pic .thumb { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; border-radius: 0; grid-template: minmax(0, 1fr) / minmax(0, 1fr); }\r
.tie-pic .thumb img { min-width: 0; min-height: 0; object-fit: contain; object-position: center; }\r
.tie-text { display: grid; align-content: start; gap: 4px; min-width: 0; padding: 11px 14px 13px; overflow-wrap: anywhere; }\r
.tie-text b { font: 650 1.06rem/1.22 var(--sans); }\r
.tie-card:hover:where(:not([data-selection])) b { text-decoration: underline; }\r
.tie-text .meta { order: 1; }\r
.tie-text .tie-said { order: 2; font-size: 0.94rem; font-weight: 400; line-height: 1.4; }\r
.tie-card .meta, .tie-card .meta * { color: var(--paper-soft); }\r
html[data-look=table] .tie-card .glyph.solved circle { fill: #0c5a31; stroke: #0c5a31; }\r
html[data-look=table] .tie-card .glyph:is(.solved, .refuted) path { stroke: #fbf8f1; }\r
.tie-card.now { outline: 4px solid var(--thread); outline-offset: 4px; }\r
\r
/* the find in the middle on the ground of its part, what came before it and after it at its sides */\r
.tie-flow { --sides: 0; position: relative; display: grid; grid-template: 'now' auto 'before' auto 'after' auto / minmax(0, 1fr); gap: 24px; padding: 0 14px 24px; }\r
.tie-now { grid-area: now; position: relative; isolation: isolate; display: grid; align-items: center; min-width: 0; margin: 0 -14px; padding: 28px 20px 34px; }\r
.tie-now > .soil { box-shadow: var(--deep); }\r
.tie-core { display: grid; min-width: 0; background: var(--page); outline: 4px solid var(--thread); outline-offset: 6px; box-shadow: var(--deep); }\r
.tie-shot { display: block; border-bottom: 7px solid var(--state, #8a9490); background: #0b0e0f; }\r
.tie-shot img { display: block; width: 100%; height: clamp(13rem, 40vh, 29rem); object-fit: contain; }\r
.tie-words { display: grid; justify-items: start; gap: var(--s3); padding: 20px clamp(18px, 1.7vw, 32px) 26px; }\r
.tie-name { display: grid; gap: var(--s3); min-width: 0; }\r
.page-ties .tie-now h2 { font: var(--panel-name); overflow-wrap: anywhere; text-wrap: balance; }\r
.tie-now h2:focus:not(:focus-visible:where(:not([data-selection]))) { outline: none; }\r
.tie-none { margin: 0; }\r
.tie-before { grid-area: before; }\r
.tie-after { grid-area: after; }\r
.tie-part { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); align-content: center; gap: 14px; min-width: 0; }\r
.page-ties .tie-part > h3 { font: 750 clamp(1.8rem, 2.1vw, 2.6rem)/1 var(--head); }\r
.tie-part > .tie-none { max-width: 24em; padding: 16px 18px; background: var(--page); }\r
@container (min-width: 60rem) {\r
  .tie-flow { --sides: 1; grid-template: 'before now after' auto / minmax(0, 1fr) minmax(0, 1.12fr) minmax(0, 1fr); gap: clamp(48px, 5.4vw, 112px); padding: 0 var(--edge-in); min-height: calc(var(--page-high, 88vh) - 68px); }\r
  @media (max-height: 800px) { .tie-flow > .tie-now { align-items: start; } .tie-flow > .tie-part { align-content: start; } }\r
  .tie-core.unborn { opacity: 0.5; }\r
  .tie-flow.alone { --sides: 0; grid-template: 'now' auto / minmax(0, 44rem); justify-content: center; }\r
  .tie-flow > .tie-part { padding: 4px 0 40px; }\r
  .tie-flow > .tie-now { margin: -84px 0 0; padding: 104px clamp(18px, 2.2vw, 42px) 40px; }\r
  .tie-after ul > li:nth-child(even) { margin: 0 -14px 0 14px; }\r
}\r
\r
/* below: what else belongs to it and the whole way */\r
.tie-low { position: relative; z-index: 4; display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--s6); padding: 28px var(--edge-in) 48px; background: var(--page); }\r
.tie-also > ul, .tie-also > details > ul { grid-template-columns: repeat(auto-fill, minmax(min(100%, 24rem), 1fr)); }\r
.tie-low .tie-card { height: 100%; box-shadow: var(--shade); }\r
.page-ties .tie-way ol { grid-template-columns: repeat(auto-fill, minmax(min(100%, 24rem), 1fr)); padding: 4px; }\r
\r
/* the way back and another find */\r
.tie-day { padding: 12px var(--edge-in) 0; }\r
.tie-top { position: relative; z-index: 4; display: flex; flex-wrap: wrap; align-items: center; gap: var(--s2) var(--s4); min-height: 68px; padding: 12px var(--edge-in); }\r
.tie-top #tie-other { min-height: 44px; background: var(--page); color: var(--ink); }\r
.tie-top #tie-other:hover:where(:not([data-selection])) { background: var(--page3); }\r
.tie-back { display: grid; min-width: 0; max-width: min(30%, 26rem); background: var(--page); }\r
.tie-back .came { padding: 5px 14px 5px 8px; } .tie-back .earlier { padding: 0 12px 6px; }\r
@media (min-width: 1180px) { body:has(#card:not([hidden])) .tie-back { display: none; } }\r
\r
/* the first screen: four finds on one thread, and a field for every other one */\r
.tie-choose { display: grid; grid-template-columns: minmax(0, 1fr); gap: 26px; padding: var(--above) var(--pad) 60px; }\r
.page-ties .tie-choose h2 { font: var(--page-name); }\r
.tie-choose .said { max-width: 44em; margin-top: 18px; font-size: var(--t3); color: var(--ink); }\r
.tie-search { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--s2); max-width: 42rem; }\r
.tie-search label { font: 750 1.6rem/1.1 var(--head); }\r
.tie-search input { width: 100%; height: 56px; padding: 0 18px; background: var(--page); font-size: 1.1rem; box-shadow: var(--shade); }\r
.tie-search .note { justify-self: start; padding: 4px 10px; background: var(--page); color: var(--ink); }\r
.tie-search .note:empty { display: none; }\r
.page-ties .tie-found { gap: 4px; }\r
.tie-starts > h3 { font: 750 1.6rem/1.1 var(--head); }\r
.tie-row { position: relative; margin-top: 26px; }\r
.tie-row > ul { grid-template-columns: 1.6fr 1fr 1.2fr 1.3fr; gap: clamp(20px, 2.6vw, 50px); align-items: start; }\r
.tie-row li:nth-child(even) { margin-top: 30px; }\r
.tie-row .tie-card { grid-template-columns: minmax(0, 1fr); padding: 10px 10px 14px; }\r
.tie-row .tie-pic { min-height: 0; height: clamp(11rem, 26vh, 21rem); border-right: 0; border-bottom: 6px solid var(--state, #8a9490); }\r
.tie-row li:nth-child(even) .tie-pic { height: clamp(9.6rem, 21vh, 17rem); }\r
.tie-row .tie-text { padding: 13px 6px 0; }\r
.tie-row .tie-text b { font: 750 2rem/1 var(--head); }\r
.tie-row .tie-said { font-size: 1rem; }\r
\r
/* beside an open card three columns are narrow: the picture stands above its words */\r
@container (min-width: 60rem) and (max-width: 78rem) {\r
  .tie-flow { gap: 38px; }\r
  .tie-flow .tie-card { grid-template-columns: minmax(0, 1fr); }\r
  .tie-flow .tie-pic { min-height: 0; height: 7rem; border-right: 0; border-bottom: 5px solid var(--state, #8a9490); }\r
  .tie-flow > .tie-now { margin-top: -84px; padding: 104px 14px 34px; }\r
  .tie-shot img { height: clamp(9rem, 27vh, 16rem); }\r
  .page-ties .tie-now h2 { font-size: clamp(1.5rem, 11cqw / 4, 2.2rem); }\r
  .tie-words { padding: 16px 16px 20px; }\r
}\r
@container (max-width: 60rem) {\r
  .sheet-page.page-ties { --edge-in: 14px; }\r
  .tie-row > ul { grid-template-columns: repeat(2, minmax(0, 1fr)); }\r
  .tie-back { max-width: 100%; }\r
  .tie-row li:nth-child(even) { margin-top: 0; }\r
}\r
@container (max-width: 40rem) {\r
  .tie-shot img { height: clamp(11rem, 58cqw, 20rem); }\r
  .tie-row > ul { grid-template-columns: minmax(0, 1fr); }\r
  .tie-row .tie-pic, .tie-row li:nth-child(even) .tie-pic { height: 12rem; }\r
  .tie-choose { padding: 18px 14px 40px; gap: 20px; }\r
  .tie-low { padding: 22px 14px 32px; }\r
  .tie-card, .tie-card:hover:where(:not([data-selection])) { grid-template-columns: 7rem minmax(0, 1fr); }\r
  .tie-row .tie-card { grid-template-columns: minmax(0, 1fr); }\r
}\r
}`;var j=["printer","sticker_backgrounds","acorn_41","z375"],pe=innerHeight>960?4:3,de=3,xe=6,B=8,ce=3,me=new Set(["printer","collectors_edition"]),we=(e,i="")=>({id:e.idOf(i.replace(/\.way$/,"")),way:i.endsWith(".way")});ae("ties",le);var J=(e,i,r)=>t("span",{class:"meta"},te(R(e,i)),e.from&&t("span",{},X(e.from)),ne(r,e.id)),K=(e,i)=>R(e,i)===e.state?Z(e):x(e.question),D=(e,i,r)=>e&&t("div",{class:"held tie-day",role:"status"},t("p",{},t("b",{},o("card.day",{day:U(e)})),!y(i,e)&&[" ",o("card.day.none")]),t("button",{type:"button",class:"quiet",onclick:r},o("card.day.today"))),I=(e,{day:i,seen:r,said:a=K(e,i),press:l,now:p=!1,sharp:s=!1})=>t("button",{type:"button",class:`tie-card${p?" now":""}`,"data-find":e.id,"data-keep":`tie-${e.id}`,"aria-current":p?"step":null,onclick:l},t("span",{class:"tie-pic","data-state":e.state},ie(e,s)),t("span",{class:"tie-text"},t("b",{},x(e.title)),a&&t("span",{class:"tie-said"},a),J(e,i,r)));function q(e,i,r,{day:a,seen:l,go:p,none:s=""}){if(!i.length&&!s)return null;let[c,d]=ee(i,r).map(n=>n.map(({other:m})=>t("li",{},I(m,{day:a,seen:l,press:()=>p(m.id)}))));return t("section",{class:`tie-part tie-${e}`,"aria-labelledby":`tie-${e}`},t("h3",{id:`tie-${e}`},o(`ties.${e}`)),i.length?t("ul",{class:"plainlist"},c):t("p",{class:"tie-none"},s),d.length>0&&t("details",{},t("summary",{},t("span",{},o("ties.more",{n:d.length}))),t("ul",{class:"plainlist"},d)))}function be(e,i,r,{day:a,go:l}){let p=e.way(i),s=p.map((c,d)=>e.ties.get(c).find(n=>[n.from,n.to].includes(p[d-1])));return p.length<3||!r&&s.includes(void 0,1)?null:t("details",{class:"tie-way",open:r},t("summary",{},t("span",{},o("ties.way",{n:C(p.length,"step")}))),t("ol",{class:"plainlist"},p.map(c=>t("li",{},I(e.at.get(c),{day:a,now:c===i,press:()=>l(c)})))))}function ve(e,{day:i,pick:r}){let a=H(e.unlinked),l=me.has(e.id)&&e.part?`${e.picture}-part`:e.picture;return t("section",{class:`tie-now${k(e)?"":" bare"}`,"aria-labelledby":"page-title"},re(e.group),t("div",{class:`tie-core${y(e,i)?"":" unborn"}`},k(e)&&t("span",{class:"tie-shot","data-state":e.state},P(e,t("img",{src:l&&l!==e.picture?L(l):k(e),alt:M(e),decoding:"async"}))),t("div",{class:"tie-words"},t("div",{class:"tie-name"},t("h2",{id:"page-title",tabIndex:-1},x(e.title)),J(e,i)),t("p",{class:"said"},K(e,i)),a&&t("p",{class:"tie-none"},T(a)),t("button",{type:"button",id:"tie-open",class:"solid","data-next":e.id,onclick:()=>r(e.id)},o("ties.open")))))}function he(e){return se(e,()=>{let i=e.querySelector(".tie-core"),r=[],a=[];if(getComputedStyle(e).getPropertyValue("--sides").trim()==="1")for(let[l,p]of[["before",0],["after",1]]){let s=[...e.querySelectorAll(`.tie-${l} .tie-card`)].filter(c=>!c.closest("details:not([open])"));s.forEach((c,d)=>{let n=W(i,e,p,.2+.6*(d+.5)/s.length),m=W(c,e,p?0:1,.5);r.push(oe(n,m)),a.push(m)})}return{ropes:r,pins:a}}),e.querySelectorAll("details").forEach(i=>i.addEventListener("toggle",()=>e.wire())),e}var ye=3;function ke(e,i,r,a,l,{finds:p,day:s,pick:c,go:d,seen:n,way:m,onMap:w}){let E=H(e.unlinked),g=me.has(e.id)&&e.part?`${e.picture}-part`:e.picture,f={finds:p,day:s,go:d,seen:n},A=(z,fe)=>[h(o(fe<0?"ties.before":"ties.after")),z&&(()=>d(z.other.id))],b=t("div",{class:`tie-core${y(e,s)?"":" unborn"}`},t("h2",{id:"page-title",tabIndex:-1},x(e.title)),J(e,s),t("button",{type:"button",id:"tie-open",class:"tie-shot dk-print","data-state":e.state,"aria-label":h(o("ties.open")),title:h(o("ties.open")),"data-next":e.id,onclick:()=>c(e.id)},k(e)?P(e,t("img",{src:g&&g!==e.picture?L(g):k(e),alt:M(e),decoding:"async"})):t("q",{"data-raw":""},e.essence?.text||h(x(e.title))))),$=he(t("div",{class:`tie-flow tie-board${i.length?"":" first"}${r.length?"":" last"}`},t("section",{class:"tie-now","aria-labelledby":"page-title"},b),q("before",i,de,{...f,none:o("ties.before.none")}),q("after",r,de,{...f,none:o("ties.after.none")}))),S=p.way(e.id).length,u=a.find(z=>z.matches(".tie-way")),v=t("div",{class:"tie-paper"},l.length>0&&t("div",{class:"tie-back"},N(l.at(-1)),_(l.slice(0,-1).slice(-ce))),t("p",{class:"said"},K(e,s)),E&&t("p",{class:"tie-none"},T(E)),a),O=()=>{u.open=!0,u.scrollIntoView({block:"start"})};return m&&u&&setTimeout(O,60),G("ties",{spot:e.id,big:[D(s,e,f.allTime),$],side:v,back:[h(o("ties.all")),()=>d("")],backId:"tie-other",prev:A(i.at(-1),-1),next:A(r[0],1),large:[h(o("ties.open")),()=>c(e.id)],steps:S>=ye&&u?[h(o("ties.road")),O]:[h(o("ties.map")),w]})}function $e(e){let i=[...e.querySelectorAll(".tie-text")].map(a=>({text:a,said:a.querySelector(".tie-said")})).filter(({said:a})=>a).map(a=>({...a,all:[...a.said.childNodes]})),r=()=>i.forEach(({text:a,said:l,all:p})=>{let s=p;for(l.replaceChildren(...s);s.length&&a.clientHeight&&a.scrollHeight>a.clientHeight+1;)s=s.slice(0,Math.max(0,s.findLastIndex(c=>c.nodeName==="BR"))),l.replaceChildren(...s)});new ResizeObserver(r).observe(e),document.fonts.ready.then(r)}var Se=(e,i)=>e.nodes.filter(r=>y(r,i)&&!j.includes(r.id)).map(r=>[r,e.ties.get(r.id).length]).sort(([,r],[,a])=>a-r).slice(0,B);function qe(e,i,r,a){let l=ge(e,i,r),[p,s,c]=l.children,d=j.filter(n=>e.at.has(n));return $e(c),G("ties",{big:[D(i,{from:""},a),c].filter(Boolean),side:[p,s,t("section",{class:"tie-most","aria-labelledby":"tie-most"},t("h3",{id:"tie-most"},o("ties.most")),t("ol",{class:"plainlist"},Se(e,i).map(([n,m])=>t("li",{},t("button",{type:"button",class:"dk-line","data-find":n.id,"data-keep":`most-${n.id}`,onclick:()=>r(n.id)},t("span",{},x(n.title)),t("em",{},Q(m)))))))],back:[h(o("view.more")),"#view=more"],next:[h(x(e.at.get(d[0]).title)),()=>r(d[0])],prev:[h(x(e.at.get(d.at(-1)).title)),()=>r(d.at(-1))],large:[h(o("view.flow")),"#view=flow"],steps:[h(o("view.story")),"#view=story"]})}function ge(e,i,r){let a=t("ul",{class:"plainlist tie-found"}),l=t("p",{class:"note",role:"status"}),p=t("input",{type:"search",id:"tie-field",autocomplete:"off",spellcheck:!1,placeholder:h(o("ties.field.hint")),oninput:()=>s()}),s=()=>{let n=p.value.trim(),m=n.length>1?e.match(n,B):[];a.replaceChildren(...m.map(w=>t("li",{},I(w,{day:i,press:()=>r(w.id)})))),l.textContent=n.length<2?"":h(m.length?o(m.all>B?"ties.found.first":"ties.found",{n:C(m.all,"find"),few:B}):o("ties.found.none"))},c=t("ul",{class:"plainlist"},j.filter(n=>e.at.has(n)&&y(e.at.get(n),i)).map(n=>t("li",{},I(e.at.get(n),{day:i,said:o(`ties.start.${n}`),sharp:!0,press:()=>r(n)})))),d=t("div",{class:"tie-row"},c);return t("div",{class:"tie-choose"},t("header",{class:"page-head"},t("h2",{id:"page-title",tabIndex:-1},o("ties.title")),t("p",{class:"said"},o("ties.about"))),t("form",{class:"tie-search",role:"search",onsubmit:n=>(n.preventDefault(),a.querySelector("button")?.click())},t("label",{for:"tie-field"},o("ties.field")),p,l,a),t("section",{class:"tie-starts","aria-labelledby":"tie-starts"},t("h3",{id:"tie-starts"},o("ties.starts")),d))}function Je({finds:e,at:i,pick:r,walk:a,came:l=[],seen:p,allTime:s,onMap:c}){let{id:d,way:n}=we(e,i),{day:m}=e;if(!d&&F("ties"))return[qe(e,m,a,s)];if(!d){let u=ge(e,m,a),v=j.filter(O=>e.at.has(O));return V()==="table"&&v.length&&u.querySelector(".page-head")?.after(Y(()=>a(v.at(-1)),()=>a(v[0]))),[D(m,{from:""},s),u].filter(Boolean)}let w=e.at.get(d),E=e.neighbours(d),[g,f,A]=["from","to","more"].map(u=>E[u].filter(({other:v})=>y(v,m))),b={finds:e,day:m,go:a,seen:p},$=g.length+f.length>0,S=[q("also",A,xe,b),be(e,d,n,b)].filter(Boolean);return F("ties")?[ke(w,g,f,S,l,{...b,pick:r,way:n,allTime:s,onMap:c})]:[D(m,w,s),t("div",{class:"tie-top"},l.length>0&&t("div",{class:"tie-back"},N(l.at(-1)),_(l.slice(0,-1).slice(-ce))),t("button",{type:"button",id:"tie-other",class:"quiet",onclick:()=>a("")},o("ties.other"))),he(t("div",{class:`tie-flow${$?"":" alone"}${g.length?"":" first"}${f.length?"":" last"}`},ve(w,{day:m,pick:r}),$&&q("before",g,pe,{...b,none:o("ties.before.none")}),$&&q("after",f,pe,{...b,none:o("ties.after.none")}))),S.length>0&&t("div",{class:"tie-low"},S),V()==="table"&&Y(!!g.length&&(()=>a(g.at(-1).other.id)),!!f.length&&(()=>a(f[0].other.id)))].filter(Boolean)}export{we as parse,Je as ties};
