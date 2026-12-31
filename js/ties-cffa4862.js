import{a as P,b as V}from"./chunk-acf234a4.js";import"./shared-64f942ea.js";import"./shared-64f942ea.js";import{_6_s as se}from"./app-64f942ea.js";import"./app-64f942ea.js";import"./app-64f942ea.js";import"./app-64f942ea.js";import"./app-64f942ea.js";import"./app-64f942ea.js";import"./app-64f942ea.js";import{_20_a as H,_20_g as M,_20_h as y}from"./app-64f942ea.js";import"./app-64f942ea.js";import"./app-64f942ea.js";import"./app-64f942ea.js";import"./app-64f942ea.js";import"./app-64f942ea.js";import"./app-64f942ea.js";import"./app-64f942ea.js";import"./app-64f942ea.js";import"./app-64f942ea.js";import"./app-64f942ea.js";import"./app-64f942ea.js";import{_12_T as Z,_12_V as ee,_12_ba as C,_12_ca as R,_12_fa as te,_12_ga as ie,_12_ha as W,_12_ia as ae,_12_ja as re}from"./app-64f942ea.js";import{_13_D as L,_13_H as b,_13_Q as _,_13_R as g,_13_S as U,_13_T as X}from"./app-64f942ea.js";import{_3_u as t}from"./app-64f942ea.js";import{_14_y as T}from"./app-64f942ea.js";import{_4_C as J,_4_E as I,_4_G as K,_4_I as Q,_4_q as h,_4_s as j,_4_w as r}from"./app-64f942ea.js";import"./app-64f942ea.js";var oe=`@layer parts{/* The connections of one find. ties.js puts these rules on when the view is opened. The width of the page decides, not the width of the window: an opened card takes a part of it. */\r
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
}`;var Y=["printer","sticker_backgrounds","acorn_41","z375"],ne=innerHeight>960?4:3,le=3,fe=6,O=8,pe=3,de=new Set(["printer","collectors_edition"]),ue=(e,i="")=>({id:e.idOf(i.replace(/\.way$/,"")),way:i.endsWith(".way")});te("ties",oe);var F=(e,i,a)=>t("span",{class:"meta"},Z(L(e,i)),e.from&&t("span",{},Q(e.from)),se(a,e.id)),N=(e,i)=>L(e,i)===e.state?U(e):g(e.question),z=(e,i,a)=>e&&t("div",{class:"held tie-day",role:"status"},t("p",{},t("b",{},r("card.day",{day:K(e)})),!b(i,e)&&[" ",r("card.day.none")]),t("button",{type:"button",class:"quiet",onclick:a},r("card.day.today"))),B=(e,{day:i,seen:a,said:o=N(e,i),press:n,now:d=!1,sharp:l=!1})=>t("button",{type:"button",class:`tie-card${d?" now":""}`,"data-find":e.id,"data-keep":`tie-${e.id}`,"aria-current":d?"step":null,onclick:n},t("span",{class:"tie-pic","data-state":e.state},ee(e,l)),t("span",{class:"tie-text"},t("b",{},g(e.title)),o&&t("span",{class:"tie-said"},o),F(e,i,a)));function S(e,i,a,{day:o,seen:n,go:d,none:l=""}){if(!i.length&&!l)return null;let[m,p]=X(i,a).map(s=>s.map(({other:c})=>t("li",{},B(c,{day:o,seen:n,press:()=>d(c.id)}))));return t("section",{class:`tie-part tie-${e}`,"aria-labelledby":`tie-${e}`},t("h3",{id:`tie-${e}`},r(`ties.${e}`)),i.length?t("ul",{class:"plainlist"},m):t("p",{class:"tie-none"},l),p.length>0&&t("details",{},t("summary",{},t("span",{},r("ties.more",{n:p.length}))),t("ul",{class:"plainlist"},p)))}function xe(e,i,a,{day:o,go:n}){let d=e.way(i),l=d.map((m,p)=>e.ties.get(m).find(s=>[s.from,s.to].includes(d[p-1])));return d.length<3||!a&&l.includes(void 0,1)?null:t("details",{class:"tie-way",open:a},t("summary",{},t("span",{},r("ties.way",{n:I(d.length,"step")}))),t("ol",{class:"plainlist"},d.map(m=>t("li",{},B(e.at.get(m),{day:o,now:m===i,press:()=>n(m)})))))}function we(e,{day:i,pick:a}){let o=_(e.unlinked),n=de.has(e.id)&&e.part?`${e.picture}-part`:e.picture;return t("section",{class:`tie-now${y(e)?"":" bare"}`,"aria-labelledby":"page-title"},ie(e.group),t("div",{class:`tie-core${b(e,i)?"":" unborn"}`},y(e)&&t("span",{class:"tie-shot","data-state":e.state},M(e,t("img",{src:n&&n!==e.picture?T(n):y(e),alt:H(e),decoding:"async"}))),t("div",{class:"tie-words"},t("div",{class:"tie-name"},t("h2",{id:"page-title",tabIndex:-1},g(e.title)),F(e,i)),t("p",{class:"said"},N(e,i)),o&&t("p",{class:"tie-none"},j(o)),t("button",{type:"button",id:"tie-open",class:"solid",onclick:()=>a(e.id)},r("ties.open")))))}function ce(e){return re(e,()=>{let i=e.querySelector(".tie-core"),a=[],o=[];if(getComputedStyle(e).getPropertyValue("--sides").trim()==="1")for(let[n,d]of[["before",0],["after",1]]){let l=[...e.querySelectorAll(`.tie-${n} .tie-card`)].filter(m=>!m.closest("details:not([open])"));l.forEach((m,p)=>{let s=W(i,e,d,.2+.6*(p+.5)/l.length),c=W(m,e,d?0:1,.5);a.push(ae(s,c)),o.push(c)})}return{ropes:a,pins:o}}),e.querySelectorAll("details").forEach(i=>i.addEventListener("toggle",()=>e.wire())),e}var be=3;function ve(e,i,a,o,n,{finds:d,day:l,pick:m,go:p,seen:s,way:c,onMap:f}){let E=_(e.unlinked),u=de.has(e.id)&&e.part?`${e.picture}-part`:e.picture,x={finds:d,day:l,go:p,seen:s},q=(A,he)=>[h(r(he<0?"ties.before":"ties.after")),A&&(()=>p(A.other.id))],w=t("div",{class:`tie-core${b(e,l)?"":" unborn"}`},t("h2",{id:"page-title",tabIndex:-1},g(e.title)),F(e,l),t("button",{type:"button",id:"tie-open",class:"tie-shot dk-print","data-state":e.state,"aria-label":h(r("ties.open")),title:h(r("ties.open")),onclick:()=>m(e.id)},y(e)?M(e,t("img",{src:u&&u!==e.picture?T(u):y(e),alt:H(e),decoding:"async"})):t("q",{"data-raw":""},e.essence?.text||h(g(e.title))))),k=ce(t("div",{class:`tie-flow tie-board${i.length?"":" first"}${a.length?"":" last"}`},t("section",{class:"tie-now","aria-labelledby":"page-title"},w),S("before",i,le,{...x,none:r("ties.before.none")}),S("after",a,le,{...x,none:r("ties.after.none")}))),$=d.way(e.id).length,v=o.find(A=>A.matches(".tie-way")),D=t("div",{class:"tie-paper"},n.length>0&&t("div",{class:"tie-back"},C(n.at(-1)),R(n.slice(0,-1).slice(-pe))),t("p",{class:"said"},N(e,l)),E&&t("p",{class:"tie-none"},j(E)),o),G=()=>{v.open=!0,v.scrollIntoView({block:"start"})};return c&&v&&setTimeout(G,60),V("ties",{spot:e.id,big:[z(l,e,x.allTime),k],side:D,back:[h(r("ties.all")),()=>p("")],backId:"tie-other",prev:q(i.at(-1),-1),next:q(a[0],1),large:[h(r("ties.open")),()=>m(e.id)],steps:$>=be&&v?[h(r("ties.road")),G]:[h(r("ties.map")),f]})}var ye=(e,i)=>e.nodes.filter(a=>b(a,i)&&!Y.includes(a.id)).map(a=>[a,e.ties.get(a.id).length]).sort(([,a],[,o])=>o-a).slice(0,O);function ke(e,i,a,o){let n=me(e,i,a),[d,l,m]=n.children,p=Y.filter(s=>e.at.has(s));return V("ties",{big:[z(i,{from:""},o),m].filter(Boolean),side:[d,l,t("section",{class:"tie-most","aria-labelledby":"tie-most"},t("h3",{id:"tie-most"},r("ties.most")),t("ol",{class:"plainlist"},ye(e,i).map(([s,c])=>t("li",{},t("button",{type:"button",class:"dk-line","data-find":s.id,"data-keep":`most-${s.id}`,onclick:()=>a(s.id)},t("span",{},g(s.title)),t("em",{},J(c)))))))],back:[h(r("view.more")),"#view=more"],next:[h(g(e.at.get(p[0]).title)),()=>a(p[0])],prev:[h(g(e.at.get(p.at(-1)).title)),()=>a(p.at(-1))],large:[h(r("view.flow")),"#view=flow"],steps:[h(r("view.story")),"#view=story"]})}function me(e,i,a){let o=t("ul",{class:"plainlist tie-found"}),n=t("p",{class:"note",role:"status"}),d=t("input",{type:"search",id:"tie-field",autocomplete:"off",spellcheck:!1,placeholder:h(r("ties.field.hint")),oninput:()=>l()}),l=()=>{let s=d.value.trim(),c=s.length>1?e.match(s,O):[];o.replaceChildren(...c.map(f=>t("li",{},B(f,{day:i,press:()=>a(f.id)})))),n.textContent=s.length<2?"":h(c.length?r(c.all>O?"ties.found.first":"ties.found",{n:I(c.all,"find"),few:O}):r("ties.found.none"))},m=t("ul",{class:"plainlist"},Y.filter(s=>e.at.has(s)&&b(e.at.get(s),i)).map(s=>t("li",{},B(e.at.get(s),{day:i,said:r(`ties.start.${s}`),sharp:!0,press:()=>a(s)})))),p=t("div",{class:"tie-row"},m);return t("div",{class:"tie-choose"},t("header",{class:"page-head"},t("h2",{id:"page-title",tabIndex:-1},r("ties.title")),t("p",{class:"said"},r("ties.about"))),t("form",{class:"tie-search",role:"search",onsubmit:s=>(s.preventDefault(),o.querySelector("button")?.click())},t("label",{for:"tie-field"},r("ties.field")),d,n,o),t("section",{class:"tie-starts","aria-labelledby":"tie-starts"},t("h3",{id:"tie-starts"},r("ties.starts")),p))}function Ve({finds:e,at:i,pick:a,walk:o,came:n=[],seen:d,allTime:l,onMap:m}){let{id:p,way:s}=ue(e,i),{day:c}=e;if(!p&&P("ties"))return[ke(e,c,o,l)];if(!p)return[z(c,{from:""},l),me(e,c,o)].filter(Boolean);let f=e.at.get(p),E=e.neighbours(p),[u,x,q]=["from","to","more"].map(v=>E[v].filter(({other:D})=>b(D,c))),w={finds:e,day:c,go:o,seen:d},k=u.length+x.length>0,$=[S("also",q,fe,w),xe(e,p,s,w)].filter(Boolean);return P("ties")?[ve(f,u,x,$,n,{...w,pick:a,way:s,allTime:l,onMap:m})]:[z(c,f,l),t("div",{class:"tie-top"},n.length>0&&t("div",{class:"tie-back"},C(n.at(-1)),R(n.slice(0,-1).slice(-pe))),t("button",{type:"button",id:"tie-other",class:"quiet",onclick:()=>o("")},r("ties.other"))),ce(t("div",{class:`tie-flow${k?"":" alone"}${u.length?"":" first"}${x.length?"":" last"}`},we(f,{day:c,pick:a}),k&&S("before",u,ne,{...w,none:r("ties.before.none")}),k&&S("after",x,ne,{...w,none:r("ties.after.none")}))),$.length>0&&t("div",{class:"tie-low"},$)].filter(Boolean)}export{ue as parse,Ve as ties};
