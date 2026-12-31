import{a as N,b as P}from"./chunk-91e0a5db.js";import"./shared-ccda5206.js";import"./shared-ccda5206.js";import"./shared-ccda5206.js";import{_6_t as se}from"./app-ccda5206.js";import"./app-ccda5206.js";import"./app-ccda5206.js";import"./app-ccda5206.js";import"./app-ccda5206.js";import"./app-ccda5206.js";import"./app-ccda5206.js";import"./app-ccda5206.js";import"./app-ccda5206.js";import"./app-ccda5206.js";import"./app-ccda5206.js";import"./app-ccda5206.js";import{_23_a as W,_23_g as M,_23_h as y}from"./app-ccda5206.js";import"./app-ccda5206.js";import"./app-ccda5206.js";import"./app-ccda5206.js";import"./app-ccda5206.js";import"./app-ccda5206.js";import"./app-ccda5206.js";import"./app-ccda5206.js";import"./app-ccda5206.js";import{_11_T as Z,_11_V as ee,_11_ba as R,_11_ca as H,_11_fa as te,_11_ga as ie,_11_ha as _,_11_ia as ae,_11_ja as re}from"./app-ccda5206.js";import{_12_D as C,_12_H as b,_12_Q as L,_12_R as g,_12_S as U,_12_T as X}from"./app-ccda5206.js";import{_3_u as t}from"./app-ccda5206.js";import{_13_y as T}from"./app-ccda5206.js";import{_4_D as J,_4_F as j,_4_J as K,_4_L as Q,_4_q as h,_4_s as I,_4_x as s}from"./app-ccda5206.js";import"./app-ccda5206.js";var oe=`@layer parts{/* The connections of one find. ties.js puts these rules on when the view is opened. The width of the page decides, not the width of the window: an opened card takes a part of it. */\r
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
}`;var V=["printer","sticker_backgrounds","acorn_41","z375"],ne=innerHeight>960?4:3,le=3,fe=6,O=8,pe=3,de=new Set(["printer","collectors_edition"]),ue=(e,i="")=>({id:e.idOf(i.replace(/\.way$/,"")),way:i.endsWith(".way")});te("ties",oe);var Y=(e,i,a)=>t("span",{class:"meta"},Z(C(e,i)),e.from&&t("span",{},Q(e.from)),se(a,e.id)),F=(e,i)=>C(e,i)===e.state?U(e):g(e.question),z=(e,i,a)=>e&&t("div",{class:"held tie-day",role:"status"},t("p",{},t("b",{},s("card.day",{day:K(e)})),!b(i,e)&&[" ",s("card.day.none")]),t("button",{type:"button",class:"quiet",onclick:a},s("card.day.today"))),B=(e,{day:i,seen:a,said:r=F(e,i),press:l,now:p=!1,sharp:o=!1})=>t("button",{type:"button",class:`tie-card${p?" now":""}`,"data-find":e.id,"data-keep":`tie-${e.id}`,"aria-current":p?"step":null,onclick:l},t("span",{class:"tie-pic","data-state":e.state},ee(e,o)),t("span",{class:"tie-text"},t("b",{},g(e.title)),r&&t("span",{class:"tie-said"},r),Y(e,i,a)));function S(e,i,a,{day:r,seen:l,go:p,none:o=""}){if(!i.length&&!o)return null;let[c,d]=X(i,a).map(n=>n.map(({other:m})=>t("li",{},B(m,{day:r,seen:l,press:()=>p(m.id)}))));return t("section",{class:`tie-part tie-${e}`,"aria-labelledby":`tie-${e}`},t("h3",{id:`tie-${e}`},s(`ties.${e}`)),i.length?t("ul",{class:"plainlist"},c):t("p",{class:"tie-none"},o),d.length>0&&t("details",{},t("summary",{},t("span",{},s("ties.more",{n:d.length}))),t("ul",{class:"plainlist"},d)))}function xe(e,i,a,{day:r,go:l}){let p=e.way(i),o=p.map((c,d)=>e.ties.get(c).find(n=>[n.from,n.to].includes(p[d-1])));return p.length<3||!a&&o.includes(void 0,1)?null:t("details",{class:"tie-way",open:a},t("summary",{},t("span",{},s("ties.way",{n:j(p.length,"step")}))),t("ol",{class:"plainlist"},p.map(c=>t("li",{},B(e.at.get(c),{day:r,now:c===i,press:()=>l(c)})))))}function we(e,{day:i,pick:a}){let r=L(e.unlinked),l=de.has(e.id)&&e.part?`${e.picture}-part`:e.picture;return t("section",{class:`tie-now${y(e)?"":" bare"}`,"aria-labelledby":"page-title"},ie(e.group),t("div",{class:`tie-core${b(e,i)?"":" unborn"}`},y(e)&&t("span",{class:"tie-shot","data-state":e.state},M(e,t("img",{src:l&&l!==e.picture?T(l):y(e),alt:W(e),decoding:"async"}))),t("div",{class:"tie-words"},t("div",{class:"tie-name"},t("h2",{id:"page-title",tabIndex:-1},g(e.title)),Y(e,i)),t("p",{class:"said"},F(e,i)),r&&t("p",{class:"tie-none"},I(r)),t("button",{type:"button",id:"tie-open",class:"solid",onclick:()=>a(e.id)},s("ties.open")))))}function ce(e){return re(e,()=>{let i=e.querySelector(".tie-core"),a=[],r=[];if(getComputedStyle(e).getPropertyValue("--sides").trim()==="1")for(let[l,p]of[["before",0],["after",1]]){let o=[...e.querySelectorAll(`.tie-${l} .tie-card`)].filter(c=>!c.closest("details:not([open])"));o.forEach((c,d)=>{let n=_(i,e,p,.2+.6*(d+.5)/o.length),m=_(c,e,p?0:1,.5);a.push(ae(n,m)),r.push(m)})}return{ropes:a,pins:r}}),e.querySelectorAll("details").forEach(i=>i.addEventListener("toggle",()=>e.wire())),e}var be=3;function ve(e,i,a,r,l,{finds:p,day:o,pick:c,go:d,seen:n,way:m,onMap:f}){let q=L(e.unlinked),u=de.has(e.id)&&e.part?`${e.picture}-part`:e.picture,x={finds:p,day:o,go:d,seen:n},E=(A,he)=>[h(s(he<0?"ties.before":"ties.after")),A&&(()=>d(A.other.id))],w=t("div",{class:`tie-core${b(e,o)?"":" unborn"}`},t("h2",{id:"page-title",tabIndex:-1},g(e.title)),Y(e,o),t("button",{type:"button",id:"tie-open",class:"tie-shot dk-print","data-state":e.state,"aria-label":h(s("ties.open")),title:h(s("ties.open")),onclick:()=>c(e.id)},y(e)?M(e,t("img",{src:u&&u!==e.picture?T(u):y(e),alt:W(e),decoding:"async"})):t("q",{"data-raw":""},e.essence?.text||h(g(e.title))))),k=ce(t("div",{class:`tie-flow tie-board${i.length?"":" first"}${a.length?"":" last"}`},t("section",{class:"tie-now","aria-labelledby":"page-title"},w),S("before",i,le,{...x,none:s("ties.before.none")}),S("after",a,le,{...x,none:s("ties.after.none")}))),$=p.way(e.id).length,v=r.find(A=>A.matches(".tie-way")),D=t("div",{class:"tie-paper"},l.length>0&&t("div",{class:"tie-back"},R(l.at(-1)),H(l.slice(0,-1).slice(-pe))),t("p",{class:"said"},F(e,o)),q&&t("p",{class:"tie-none"},I(q)),r),G=()=>{v.open=!0,v.scrollIntoView({block:"start"})};return m&&v&&setTimeout(G,60),P("ties",{spot:e.id,big:[z(o,e,x.allTime),k],side:D,back:[h(s("ties.all")),()=>d("")],backId:"tie-other",prev:E(i.at(-1),-1),next:E(a[0],1),large:[h(s("ties.open")),()=>c(e.id)],steps:$>=be&&v?[h(s("ties.road")),G]:[h(s("ties.map")),f]})}function ye(e){let i=[...e.querySelectorAll(".tie-text")].map(r=>({text:r,said:r.querySelector(".tie-said")})).filter(({said:r})=>r).map(r=>({...r,all:[...r.said.childNodes]})),a=()=>i.forEach(({text:r,said:l,all:p})=>{let o=p;for(l.replaceChildren(...o);o.length&&r.clientHeight&&r.scrollHeight>r.clientHeight+1;)o=o.slice(0,Math.max(0,o.findLastIndex(c=>c.nodeName==="BR"))),l.replaceChildren(...o)});new ResizeObserver(a).observe(e),document.fonts.ready.then(a)}var ke=(e,i)=>e.nodes.filter(a=>b(a,i)&&!V.includes(a.id)).map(a=>[a,e.ties.get(a.id).length]).sort(([,a],[,r])=>r-a).slice(0,O);function $e(e,i,a,r){let l=me(e,i,a),[p,o,c]=l.children,d=V.filter(n=>e.at.has(n));return ye(c),P("ties",{big:[z(i,{from:""},r),c].filter(Boolean),side:[p,o,t("section",{class:"tie-most","aria-labelledby":"tie-most"},t("h3",{id:"tie-most"},s("ties.most")),t("ol",{class:"plainlist"},ke(e,i).map(([n,m])=>t("li",{},t("button",{type:"button",class:"dk-line","data-find":n.id,"data-keep":`most-${n.id}`,onclick:()=>a(n.id)},t("span",{},g(n.title)),t("em",{},J(m)))))))],back:[h(s("view.more")),"#view=more"],next:[h(g(e.at.get(d[0]).title)),()=>a(d[0])],prev:[h(g(e.at.get(d.at(-1)).title)),()=>a(d.at(-1))],large:[h(s("view.flow")),"#view=flow"],steps:[h(s("view.story")),"#view=story"]})}function me(e,i,a){let r=t("ul",{class:"plainlist tie-found"}),l=t("p",{class:"note",role:"status"}),p=t("input",{type:"search",id:"tie-field",autocomplete:"off",spellcheck:!1,placeholder:h(s("ties.field.hint")),oninput:()=>o()}),o=()=>{let n=p.value.trim(),m=n.length>1?e.match(n,O):[];r.replaceChildren(...m.map(f=>t("li",{},B(f,{day:i,press:()=>a(f.id)})))),l.textContent=n.length<2?"":h(m.length?s(m.all>O?"ties.found.first":"ties.found",{n:j(m.all,"find"),few:O}):s("ties.found.none"))},c=t("ul",{class:"plainlist"},V.filter(n=>e.at.has(n)&&b(e.at.get(n),i)).map(n=>t("li",{},B(e.at.get(n),{day:i,said:s(`ties.start.${n}`),sharp:!0,press:()=>a(n)})))),d=t("div",{class:"tie-row"},c);return t("div",{class:"tie-choose"},t("header",{class:"page-head"},t("h2",{id:"page-title",tabIndex:-1},s("ties.title")),t("p",{class:"said"},s("ties.about"))),t("form",{class:"tie-search",role:"search",onsubmit:n=>(n.preventDefault(),r.querySelector("button")?.click())},t("label",{for:"tie-field"},s("ties.field")),p,l,r),t("section",{class:"tie-starts","aria-labelledby":"tie-starts"},t("h3",{id:"tie-starts"},s("ties.starts")),d))}function Ve({finds:e,at:i,pick:a,walk:r,came:l=[],seen:p,allTime:o,onMap:c}){let{id:d,way:n}=ue(e,i),{day:m}=e;if(!d&&N("ties"))return[$e(e,m,r,o)];if(!d)return[z(m,{from:""},o),me(e,m,r)].filter(Boolean);let f=e.at.get(d),q=e.neighbours(d),[u,x,E]=["from","to","more"].map(v=>q[v].filter(({other:D})=>b(D,m))),w={finds:e,day:m,go:r,seen:p},k=u.length+x.length>0,$=[S("also",E,fe,w),xe(e,d,n,w)].filter(Boolean);return N("ties")?[ve(f,u,x,$,l,{...w,pick:a,way:n,allTime:o,onMap:c})]:[z(m,f,o),t("div",{class:"tie-top"},l.length>0&&t("div",{class:"tie-back"},R(l.at(-1)),H(l.slice(0,-1).slice(-pe))),t("button",{type:"button",id:"tie-other",class:"quiet",onclick:()=>r("")},s("ties.other"))),ce(t("div",{class:`tie-flow${k?"":" alone"}${u.length?"":" first"}${x.length?"":" last"}`},we(f,{day:m,pick:a}),k&&S("before",u,ne,{...w,none:s("ties.before.none")}),k&&S("after",x,ne,{...w,none:s("ties.after.none")}))),$.length>0&&t("div",{class:"tie-low"},$)].filter(Boolean)}export{ue as parse,Ve as ties};
