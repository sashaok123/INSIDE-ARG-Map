import{a as M,b as P}from"./chunk-7e45723c.js";import"./shared-2e913bdb.js";import"./chunk-29485ca5.js";import"./shared-2e913bdb.js";import{_8_d as ie}from"./app-2e913bdb.js";import"./app-2e913bdb.js";import{_10_a as H}from"./app-2e913bdb.js";import"./app-2e913bdb.js";import"./app-2e913bdb.js";import"./app-2e913bdb.js";import"./app-2e913bdb.js";import"./app-2e913bdb.js";import"./app-2e913bdb.js";import"./app-2e913bdb.js";import"./app-2e913bdb.js";import{_11_D as X,_11_E as Z,_11_F as S,_11_G as E,_11_H as C,_11__ as ee,_11_aa as te,_11_ia as R,_11_ja as W}from"./app-2e913bdb.js";import"./app-2e913bdb.js";import"./app-2e913bdb.js";import{_6_A as U,_6_f as L,_6_j as b,_6_x as _,_6_y as x,_6_z as Q}from"./app-2e913bdb.js";import{_4_p as t}from"./app-2e913bdb.js";import{_7_l as T}from"./app-2e913bdb.js";import{_5_B as G,_5_D as I,_5_F as J,_5_H as K,_5_p as f,_5_r as D,_5_v as s}from"./app-2e913bdb.js";import"./app-2e913bdb.js";var ae=`@layer parts{/* The connections of one find. ties.js puts these rules on when the view is opened. The width of the page decides, not the width of the window: an opened card takes a part of it. */\r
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
}`;var V=["printer","sticker_backgrounds","acorn_41","z375"],re=innerHeight>960?4:3,se=3,me=6,O=8,oe=3,ne=new Set(["printer","collectors_edition"]),he=(e,a="")=>({id:e.idOf(a.replace(/\.way$/,"")),way:a.endsWith(".way")});X("ties",ae);var Y=(e,a,r)=>t("span",{class:"meta"},ee(L(e,a)),e.from&&t("span",{},K(e.from)),ie(r,e.id)),F=(e,a)=>L(e,a)===e.state?Q(e):x(e.question),z=(e,a,r)=>e&&t("div",{class:"held tie-day",role:"status"},t("p",{},t("b",{},s("card.day",{day:J(e)})),!b(a,e)&&[" ",s("card.day.none")]),t("button",{type:"button",class:"quiet",onclick:r},s("card.day.today"))),B=(e,{day:a,seen:r,said:o=F(e,a),press:d,now:c=!1,sharp:l=!1})=>t("button",{type:"button",class:`tie-card${c?" now":""}`,"data-find":e.id,"data-keep":`tie-${e.id}`,"aria-current":c?"step":null,onclick:d},t("span",{class:"tie-pic","data-state":e.state},te(e,l)),t("span",{class:"tie-text"},t("b",{},x(e.title)),o&&t("span",{class:"tie-said"},o),Y(e,a,r)));function q(e,a,r,{day:o,seen:d,go:c,none:l=""}){if(!a.length&&!l)return null;let[n,p]=U(a,r).map(i=>i.map(({other:m})=>t("li",{},B(m,{day:o,seen:d,press:()=>c(m.id)}))));return t("section",{class:`tie-part tie-${e}`,"aria-labelledby":`tie-${e}`},t("h3",{id:`tie-${e}`},s(`ties.${e}`)),a.length?t("ul",{class:"plainlist"},n):t("p",{class:"tie-none"},l),p.length>0&&t("details",{},t("summary",{},t("span",{},s("ties.more",{n:p.length}))),t("ul",{class:"plainlist"},p)))}function ge(e,a,r,{day:o,go:d}){let c=e.way(a),l=c.map((n,p)=>e.ties.get(n).find(i=>[i.from,i.to].includes(c[p-1])));return c.length<3||!r&&l.includes(void 0,1)?null:t("details",{class:"tie-way",open:r},t("summary",{},t("span",{},s("ties.way",{n:I(c.length,"step")}))),t("ol",{class:"plainlist"},c.map(n=>t("li",{},B(e.at.get(n),{day:o,now:n===a,press:()=>d(n)})))))}function fe(e,{day:a,pick:r}){let o=_(e.unlinked),d=ne.has(e.id)&&e.part?`${e.picture}-part`:e.picture;return t("section",{class:`tie-now${e.picture?"":" bare"}`,"aria-labelledby":"page-title"},Z(e.group),t("div",{class:`tie-core${b(e,a)?"":" unborn"}`},e.picture&&t("span",{class:"tie-shot","data-state":e.state},t("img",{src:T(d),alt:H(e),decoding:"async"})),t("div",{class:"tie-words"},t("div",{class:"tie-name"},t("h2",{id:"page-title",tabIndex:-1},x(e.title)),Y(e,a)),t("p",{class:"said"},F(e,a)),o&&t("p",{class:"tie-none"},D(o)),t("button",{type:"button",id:"tie-open",class:"solid",onclick:()=>r(e.id)},s("ties.open")))))}function le(e){return C(e,()=>{let a=e.querySelector(".tie-core"),r=[],o=[];if(getComputedStyle(e).getPropertyValue("--sides").trim()==="1")for(let[d,c]of[["before",0],["after",1]]){let l=[...e.querySelectorAll(`.tie-${d} .tie-card`)].filter(n=>!n.closest("details:not([open])"));l.forEach((n,p)=>{let i=S(a,e,c,.2+.6*(p+.5)/l.length),m=S(n,e,c?0:1,.5);r.push(E(i,m)),o.push(m)})}return{ropes:r,pins:o}}),e.querySelectorAll("details").forEach(a=>a.addEventListener("toggle",()=>e.wire())),e}var ue=3;function xe(e,a,r,o,d,{finds:c,day:l,pick:n,go:p,seen:i,way:m}){let h=_(e.unlinked),g=ne.has(e.id)&&e.part?`${e.picture}-part`:e.picture,u={finds:c,day:l,go:p,seen:i},v=(A,de)=>[f(s(de<0?"ties.before":"ties.after")),A&&(()=>p(A.other.id))],w=t("div",{class:`tie-core${b(e,l)?"":" unborn"}`},t("h2",{id:"page-title",tabIndex:-1},x(e.title)),Y(e,l),t("button",{type:"button",id:"tie-open",class:"tie-shot dk-print","data-state":e.state,"aria-label":f(s("ties.open")),title:f(s("ties.open")),onclick:()=>n(e.id)},e.picture?t("img",{src:T(g),alt:H(e),decoding:"async"}):t("q",{"data-raw":""},e.essence?.text||f(x(e.title))))),k=le(t("div",{class:`tie-flow tie-board${a.length?"":" first"}${r.length?"":" last"}`},t("section",{class:"tie-now","aria-labelledby":"page-title"},w),q("before",a,se,{...u,none:s("ties.before.none")}),q("after",r,se,{...u,none:s("ties.after.none")}))),$=c.way(e.id).length,y=o.find(A=>A.matches(".tie-way")),j=t("div",{class:"tie-paper"},d.length>0&&t("div",{class:"tie-back"},R(d.at(-1)),W(d.slice(0,-1).slice(-oe))),t("p",{class:"said"},F(e,l)),h&&t("p",{class:"tie-none"},D(h)),o),N=()=>{y.open=!0,y.scrollIntoView({block:"start"})};return m&&y&&setTimeout(N,60),P("ties",{spot:e.id,big:[z(l,e,u.allTime),k],side:j,back:[f(s("ties.all")),()=>p("")],backId:"tie-other",prev:v(a.at(-1),-1),next:v(r[0],1),large:[f(s("ties.open")),()=>n(e.id)],steps:$>=ue&&y&&[f(s("ties.road")),N]})}var we=(e,a)=>e.nodes.filter(r=>b(r,a)&&!V.includes(r.id)).map(r=>[r,e.ties.get(r.id).length]).sort(([,r],[,o])=>o-r).slice(0,O);function be(e,a,r,o){let d=pe(e,a,r),[c,l,n]=d.children,p=V.filter(i=>e.at.has(i));return P("ties",{big:[z(a,{from:""},o),n].filter(Boolean),side:[c,l,t("section",{class:"tie-most","aria-labelledby":"tie-most"},t("h3",{id:"tie-most"},s("ties.most")),t("ol",{class:"plainlist"},we(e,a).map(([i,m])=>t("li",{},t("button",{type:"button",class:"dk-line","data-find":i.id,"data-keep":`most-${i.id}`,onclick:()=>r(i.id)},t("span",{},x(i.title)),t("em",{},G(m)))))))],back:[f(s("view.more")),"#view=more"],next:[f(x(e.at.get(p[0]).title)),()=>r(p[0])],prev:[f(x(e.at.get(p.at(-1)).title)),()=>r(p.at(-1))],large:[f(s("view.flow")),"#view=flow"],steps:[f(s("view.story")),"#view=story"]})}function pe(e,a,r){let o=t("ul",{class:"plainlist tie-found"}),d=t("p",{class:"note",role:"status"}),c=t("input",{type:"search",id:"tie-field",autocomplete:"off",spellcheck:!1,placeholder:f(s("ties.field.hint")),oninput:()=>l()}),l=()=>{let i=c.value.trim(),m=i.length>1?e.match(i,O):[];o.replaceChildren(...m.map(h=>t("li",{},B(h,{day:a,press:()=>r(h.id)})))),d.textContent=i.length<2?"":f(m.length?s(m.all>O?"ties.found.first":"ties.found",{n:I(m.all,"find"),few:O}):s("ties.found.none"))},n=t("ul",{class:"plainlist"},V.filter(i=>e.at.has(i)&&b(e.at.get(i),a)).map(i=>t("li",{},B(e.at.get(i),{day:a,said:s(`ties.start.${i}`),sharp:!0,press:()=>r(i)})))),p=t("div",{class:"tie-row"},n);return C(p,()=>{let i=[...n.querySelectorAll(".tie-card")].map(h=>S(h,p,.5,0)),m=i.length>1&&i.at(-1).y-i[0].y<90;if(i.length===4&&!m&&n.closest(".dk")){let h=[[0,1,.3],[1,0,.3],[3,0,.6],[2,1,.6]].map(([g,u,v])=>S(n.querySelectorAll(".tie-card")[g],p,u,v));return{pins:h,ropes:[0,2].map(g=>E(h[g],h[g+1]))}}return{pins:i,ropes:m?i.slice(1).map((h,g)=>E(i[g],h,[{x:i[g].x+90,y:i[g].y+46},{x:h.x-90,y:h.y+46}])):[]}}),t("div",{class:"tie-choose"},t("header",{class:"page-head"},t("h2",{id:"page-title",tabIndex:-1},s("ties.title")),t("p",{class:"said"},s("ties.about"))),t("form",{class:"tie-search",role:"search",onsubmit:i=>(i.preventDefault(),o.querySelector("button")?.click())},t("label",{for:"tie-field"},s("ties.field")),c,d,o),t("section",{class:"tie-starts","aria-labelledby":"tie-starts"},t("h3",{id:"tie-starts"},s("ties.starts")),p))}function Ce({finds:e,at:a,pick:r,walk:o,came:d=[],seen:c,allTime:l}){let{id:n,way:p}=he(e,a),{day:i}=e;if(!n&&M("ties"))return[be(e,i,o,l)];if(!n)return[z(i,{from:""},l),pe(e,i,o)].filter(Boolean);let m=e.at.get(n),h=e.neighbours(n),[g,u,v]=["from","to","more"].map(y=>h[y].filter(({other:j})=>b(j,i))),w={finds:e,day:i,go:o,seen:c},k=g.length+u.length>0,$=[q("also",v,me,w),ge(e,n,p,w)].filter(Boolean);return M("ties")?[xe(m,g,u,$,d,{...w,pick:r,way:p,allTime:l})]:[z(i,m,l),t("div",{class:"tie-top"},d.length>0&&t("div",{class:"tie-back"},R(d.at(-1)),W(d.slice(0,-1).slice(-oe))),t("button",{type:"button",id:"tie-other",class:"quiet",onclick:()=>o("")},s("ties.other"))),le(t("div",{class:`tie-flow${k?"":" alone"}${g.length?"":" first"}${u.length?"":" last"}`},fe(m,{day:i,pick:r}),k&&q("before",g,re,{...w,none:s("ties.before.none")}),k&&q("after",u,re,{...w,none:s("ties.after.none")}))),$.length>0&&t("div",{class:"tie-low"},$)].filter(Boolean)}export{he as parse,Ce as ties};
