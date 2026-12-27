import{a as P,b as V}from"./chunk-c732c555.js";import"./shared-7c3e6a5d.js";import"./chunk-04dddd02.js";import"./shared-7c3e6a5d.js";import{_2_k as ae}from"./app-7c3e6a5d.js";import"./app-7c3e6a5d.js";import{_14_a as M}from"./app-7c3e6a5d.js";import"./app-7c3e6a5d.js";import"./app-7c3e6a5d.js";import"./app-7c3e6a5d.js";import"./app-7c3e6a5d.js";import"./app-7c3e6a5d.js";import"./app-7c3e6a5d.js";import"./app-7c3e6a5d.js";import"./app-7c3e6a5d.js";import"./app-7c3e6a5d.js";import"./app-7c3e6a5d.js";import"./app-7c3e6a5d.js";import"./app-7c3e6a5d.js";import"./app-7c3e6a5d.js";import"./app-7c3e6a5d.js";import{_6_U as Z,_6_W as ee,_6_ca as R,_6_da as W,_6_ga as te,_6_ha as ie,_6_ia as S,_6_ja as O,_6_ka as H}from"./app-7c3e6a5d.js";import"./app-7c3e6a5d.js";import"./app-7c3e6a5d.js";import{_10_A as U,_10_B as X,_10_f as L,_10_j as v,_10_y as C,_10_z as x}from"./app-7c3e6a5d.js";import{_11_v as t}from"./app-7c3e6a5d.js";import{_12_w as _}from"./app-7c3e6a5d.js";import{_8_B as J,_8_D as T,_8_F as K,_8_H as Q,_8_p as g,_8_r as I,_8_v as s}from"./app-7c3e6a5d.js";import"./app-7c3e6a5d.js";var re=`@layer parts{/* The connections of one find. ties.js puts these rules on when the view is opened. The width of the page decides, not the width of the window: an opened card takes a part of it. */\r
.sheet-page.page-ties { container-type: inline-size; --edge-in: var(--pad); }\r
.page-ties ul, .page-ties ol { margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: minmax(0, 1fr); gap: clamp(14px, 2vh, 24px); }\r
.page-ties summary { width: fit-content; min-height: 44px; display: flex; align-items: center; gap: var(--s3); padding: 0 16px; border-radius: var(--round); background: var(--page); color: var(--ink); cursor: pointer; font-weight: 620; }\r
.page-ties summary:hover { background: var(--page3); }\r
.tie-low summary { background: var(--page2); }\r
.page-ties summary::-webkit-details-marker { display: none; }\r
.page-ties summary::after { content: ''; flex: none; width: 0.42rem; height: 0.42rem; margin-top: -3px; border: solid currentColor; border-width: 0 1.5px 1.5px 0; transform: rotate(45deg); }\r
.page-ties details[open] > summary::after { margin-top: 3px; transform: rotate(225deg); }\r
.page-ties details[open] > summary { margin-bottom: var(--s4); }\r
\r
/* a neighbour: a card of paper */\r
.tie-card, .tie-card:hover { width: 100%; display: grid; grid-template-columns: clamp(6.4rem, 9vw, 11rem) minmax(0, 1fr); align-items: stretch; gap: 0; min-height: 0; padding: 0; text-align: left; background: var(--note); color: var(--paper-ink); border: 0; border-radius: 0; box-shadow: var(--deep); transition: transform 0.16s; }\r
.tie-card:hover { transform: translateY(-3px); }\r
.tie-pic { position: relative; display: block; min-height: clamp(6.6rem, 13vh, 9rem); background: #0c1011; border-right: 5px solid var(--state, #8a9490); overflow: hidden; }\r
.tie-pic .thumb { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; border-radius: 0; object-fit: cover; object-position: 50% 20%; }\r
.tie-text { display: grid; align-content: start; gap: 4px; min-width: 0; padding: 11px 14px 13px; overflow-wrap: anywhere; }\r
.tie-text b { font: 650 1.06rem/1.22 var(--sans); }\r
.tie-card:hover b { text-decoration: underline; }\r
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
.tie-now h2:focus:not(:focus-visible) { outline: none; }\r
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
.tie-top #tie-other:hover { background: var(--page3); }\r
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
  .tie-card, .tie-card:hover { grid-template-columns: 7rem minmax(0, 1fr); }\r
  .tie-row .tie-card { grid-template-columns: minmax(0, 1fr); }\r
}\r
}`;var Y=["printer","sticker_backgrounds","acorn_41","z375"],se=innerHeight>960?4:3,oe=3,he=6,z=8,ne=3,le=new Set(["printer","collectors_edition"]),ge=(e,i="")=>({id:e.idOf(i.replace(/\.way$/,"")),way:i.endsWith(".way")});te("ties",re);var F=(e,i,r)=>t("span",{class:"meta"},Z(L(e,i)),e.from&&t("span",{},Q(e.from)),ae(r,e.id)),N=(e,i)=>L(e,i)===e.state?U(e):x(e.question),B=(e,i,r)=>e&&t("div",{class:"held tie-day",role:"status"},t("p",{},t("b",{},s("card.day",{day:K(e)})),!v(i,e)&&[" ",s("card.day.none")]),t("button",{type:"button",class:"quiet",onclick:r},s("card.day.today"))),j=(e,{day:i,seen:r,said:o=N(e,i),press:d,now:c=!1,sharp:p=!1})=>t("button",{type:"button",class:`tie-card${c?" now":""}`,"data-find":e.id,"data-keep":`tie-${e.id}`,"aria-current":c?"step":null,onclick:d},t("span",{class:"tie-pic","data-state":e.state},ee(e,p)),t("span",{class:"tie-text"},t("b",{},x(e.title)),o&&t("span",{class:"tie-said"},o),F(e,i,r)));function q(e,i,r,{day:o,seen:d,go:c,none:p=""}){if(!i.length&&!p)return null;let[m,n]=X(i,r).map(a=>a.map(({other:l})=>t("li",{},j(l,{day:o,seen:d,press:()=>c(l.id)}))));return t("section",{class:`tie-part tie-${e}`,"aria-labelledby":`tie-${e}`},t("h3",{id:`tie-${e}`},s(`ties.${e}`)),i.length?t("ul",{class:"plainlist"},m):t("p",{class:"tie-none"},p),n.length>0&&t("details",{},t("summary",{},t("span",{},s("ties.more",{n:n.length}))),t("ul",{class:"plainlist"},n)))}function fe(e,i,r,{day:o,go:d}){let c=e.way(i),p=c.map((m,n)=>e.ties.get(m).find(a=>[a.from,a.to].includes(c[n-1])));return c.length<3||!r&&p.includes(void 0,1)?null:t("details",{class:"tie-way",open:r},t("summary",{},t("span",{},s("ties.way",{n:T(c.length,"step")}))),t("ol",{class:"plainlist"},c.map(m=>t("li",{},j(e.at.get(m),{day:o,now:m===i,press:()=>d(m)})))))}function ue(e,{day:i,pick:r}){let o=C(e.unlinked),d=le.has(e.id)&&e.part?`${e.picture}-part`:e.picture;return t("section",{class:`tie-now${e.picture?"":" bare"}`,"aria-labelledby":"page-title"},ie(e.group),t("div",{class:`tie-core${v(e,i)?"":" unborn"}`},e.picture&&t("span",{class:"tie-shot","data-state":e.state},t("img",{src:_(d),alt:M(e),decoding:"async"})),t("div",{class:"tie-words"},t("div",{class:"tie-name"},t("h2",{id:"page-title",tabIndex:-1},x(e.title)),F(e,i)),t("p",{class:"said"},N(e,i)),o&&t("p",{class:"tie-none"},I(o)),t("button",{type:"button",id:"tie-open",class:"solid",onclick:()=>r(e.id)},s("ties.open")))))}function pe(e){return H(e,()=>{let i=e.querySelector(".tie-core"),r=[],o=[];if(getComputedStyle(e).getPropertyValue("--sides").trim()==="1")for(let[d,c]of[["before",0],["after",1]]){let p=[...e.querySelectorAll(`.tie-${d} .tie-card`)].filter(m=>!m.closest("details:not([open])"));p.forEach((m,n)=>{let a=S(i,e,c,.2+.6*(n+.5)/p.length),l=S(m,e,c?0:1,.5);r.push(O(a,l)),o.push(l)})}return{ropes:r,pins:o}}),e.querySelectorAll("details").forEach(i=>i.addEventListener("toggle",()=>e.wire())),e}var xe=3;function we(e,i,r,o,d,{finds:c,day:p,pick:m,go:n,seen:a,way:l,onMap:h}){let f=C(e.unlinked),w=le.has(e.id)&&e.part?`${e.picture}-part`:e.picture,u={finds:c,day:p,go:n,seen:a},A=(E,ce)=>[g(s(ce<0?"ties.before":"ties.after")),E&&(()=>n(E.other.id))],b=t("div",{class:`tie-core${v(e,p)?"":" unborn"}`},t("h2",{id:"page-title",tabIndex:-1},x(e.title)),F(e,p),t("button",{type:"button",id:"tie-open",class:"tie-shot dk-print","data-state":e.state,"aria-label":g(s("ties.open")),title:g(s("ties.open")),onclick:()=>m(e.id)},e.picture?t("img",{src:_(w),alt:M(e),decoding:"async"}):t("q",{"data-raw":""},e.essence?.text||g(x(e.title))))),k=pe(t("div",{class:`tie-flow tie-board${i.length?"":" first"}${r.length?"":" last"}`},t("section",{class:"tie-now","aria-labelledby":"page-title"},b),q("before",i,oe,{...u,none:s("ties.before.none")}),q("after",r,oe,{...u,none:s("ties.after.none")}))),$=c.way(e.id).length,y=o.find(E=>E.matches(".tie-way")),D=t("div",{class:"tie-paper"},d.length>0&&t("div",{class:"tie-back"},R(d.at(-1)),W(d.slice(0,-1).slice(-ne))),t("p",{class:"said"},N(e,p)),f&&t("p",{class:"tie-none"},I(f)),o),G=()=>{y.open=!0,y.scrollIntoView({block:"start"})};return l&&y&&setTimeout(G,60),V("ties",{spot:e.id,big:[B(p,e,u.allTime),k],side:D,back:[g(s("ties.all")),()=>n("")],backId:"tie-other",prev:A(i.at(-1),-1),next:A(r[0],1),large:[g(s("ties.open")),()=>m(e.id)],steps:$>=xe&&y?[g(s("ties.road")),G]:[g(s("ties.map")),h]})}var be=(e,i)=>e.nodes.filter(r=>v(r,i)&&!Y.includes(r.id)).map(r=>[r,e.ties.get(r.id).length]).sort(([,r],[,o])=>o-r).slice(0,z);function ve(e,i,r,o){let d=de(e,i,r),[c,p,m]=d.children,n=Y.filter(a=>e.at.has(a));return V("ties",{big:[B(i,{from:""},o),m].filter(Boolean),side:[c,p,t("section",{class:"tie-most","aria-labelledby":"tie-most"},t("h3",{id:"tie-most"},s("ties.most")),t("ol",{class:"plainlist"},be(e,i).map(([a,l])=>t("li",{},t("button",{type:"button",class:"dk-line","data-find":a.id,"data-keep":`most-${a.id}`,onclick:()=>r(a.id)},t("span",{},x(a.title)),t("em",{},J(l)))))))],back:[g(s("view.more")),"#view=more"],next:[g(x(e.at.get(n[0]).title)),()=>r(n[0])],prev:[g(x(e.at.get(n.at(-1)).title)),()=>r(n.at(-1))],large:[g(s("view.flow")),"#view=flow"],steps:[g(s("view.story")),"#view=story"]})}function de(e,i,r){let o=t("ul",{class:"plainlist tie-found"}),d=t("p",{class:"note",role:"status"}),c=t("input",{type:"search",id:"tie-field",autocomplete:"off",spellcheck:!1,placeholder:g(s("ties.field.hint")),oninput:()=>p()}),p=()=>{let a=c.value.trim(),l=a.length>1?e.match(a,z):[];o.replaceChildren(...l.map(h=>t("li",{},j(h,{day:i,press:()=>r(h.id)})))),d.textContent=a.length<2?"":g(l.length?s(l.all>z?"ties.found.first":"ties.found",{n:T(l.all,"find"),few:z}):s("ties.found.none"))},m=t("ul",{class:"plainlist"},Y.filter(a=>e.at.has(a)&&v(e.at.get(a),i)).map(a=>t("li",{},j(e.at.get(a),{day:i,said:s(`ties.start.${a}`),sharp:!0,press:()=>r(a)})))),n=t("div",{class:"tie-row"},m);return H(n,()=>{let a=[...m.querySelectorAll(".tie-card")].map(h=>S(h,n,.5,0)),l=a.length>1&&a.at(-1).y-a[0].y<90;if(a.length===4&&!l&&m.closest(".dk")){let h=[[0,1,.3],[1,0,.3],[3,0,.6],[2,1,.6]].map(([f,w,u])=>S(m.querySelectorAll(".tie-card")[f],n,w,u));return{pins:h,ropes:[0,2].map(f=>O(h[f],h[f+1]))}}return{pins:a,ropes:l?a.slice(1).map((h,f)=>O(a[f],h,[{x:a[f].x+90,y:a[f].y+46},{x:h.x-90,y:h.y+46}])):[]}}),t("div",{class:"tie-choose"},t("header",{class:"page-head"},t("h2",{id:"page-title",tabIndex:-1},s("ties.title")),t("p",{class:"said"},s("ties.about"))),t("form",{class:"tie-search",role:"search",onsubmit:a=>(a.preventDefault(),o.querySelector("button")?.click())},t("label",{for:"tie-field"},s("ties.field")),c,d,o),t("section",{class:"tie-starts","aria-labelledby":"tie-starts"},t("h3",{id:"tie-starts"},s("ties.starts")),n))}function We({finds:e,at:i,pick:r,walk:o,came:d=[],seen:c,allTime:p,onMap:m}){let{id:n,way:a}=ge(e,i),{day:l}=e;if(!n&&P("ties"))return[ve(e,l,o,p)];if(!n)return[B(l,{from:""},p),de(e,l,o)].filter(Boolean);let h=e.at.get(n),f=e.neighbours(n),[w,u,A]=["from","to","more"].map(y=>f[y].filter(({other:D})=>v(D,l))),b={finds:e,day:l,go:o,seen:c},k=w.length+u.length>0,$=[q("also",A,he,b),fe(e,n,a,b)].filter(Boolean);return P("ties")?[we(h,w,u,$,d,{...b,pick:r,way:a,allTime:p,onMap:m})]:[B(l,h,p),t("div",{class:"tie-top"},d.length>0&&t("div",{class:"tie-back"},R(d.at(-1)),W(d.slice(0,-1).slice(-ne))),t("button",{type:"button",id:"tie-other",class:"quiet",onclick:()=>o("")},s("ties.other"))),pe(t("div",{class:`tie-flow${k?"":" alone"}${w.length?"":" first"}${u.length?"":" last"}`},ue(h,{day:l,pick:r}),k&&q("before",w,se,{...b,none:s("ties.before.none")}),k&&q("after",u,se,{...b,none:s("ties.after.none")}))),$.length>0&&t("div",{class:"tie-low"},$)].filter(Boolean)}export{ge as parse,We as ties};
