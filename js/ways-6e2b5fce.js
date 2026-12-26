import{s as Me,u as qe}from"./chunk-2fe379ab.js";import{_42_e as Ce,_42_f as ee,_42_j as H,_42_n as te,_42_o as Te,_42_p as ae}from"./shared-ac7d68f5.js";import"./app-ac7d68f5.js";import{_14_a as ke}from"./app-ac7d68f5.js";import"./app-ac7d68f5.js";import{_16_b as Oe}from"./app-ac7d68f5.js";import{_18_a as Z,_18_b as $e,_18_c as Se}from"./app-ac7d68f5.js";import{_26_c as V}from"./app-ac7d68f5.js";import{_27_b as ze,_27_c as j,_27_e as Ee,_27_f as D}from"./app-ac7d68f5.js";import{_29_a as ve}from"./app-ac7d68f5.js";import{_10_$ as ue,_10_H as ge,_10_J as he,_10_aa as xe,_10_ea as fe,_10_na as be,_10_v as me}from"./app-ac7d68f5.js";import"./app-ac7d68f5.js";import"./app-ac7d68f5.js";import{_13_f as ce,_13_x as U,_13_y as g}from"./app-ac7d68f5.js";import{_4_k as K,_4_p as ye,_4_q as t}from"./app-ac7d68f5.js";import{_6_F as we,_6_r as _,_6_t as J,_6_y as pe}from"./app-ac7d68f5.js";import{_5_D as P,_5_j as de,_5_p as k,_5_r as I,_5_v as s}from"./app-ac7d68f5.js";import{_7_d as le}from"./app-ac7d68f5.js";var Ae=`@layer parts{/* How one find was solved. ways.js puts these rules on when the page is opened. The width of the page decides, not the width of the window. */
[data-view=ways] #way-back { max-width: 100%; flex-shrink: 1; }
#page .page-ways { container-type: inline-size; max-width: 1580px; padding: 0 clamp(16px, 2.6vw, 44px) 80px; display: block; }
.page-ways { overflow-wrap: anywhere; }
.page-ways :is(ol, ul) { margin: 0; padding: 0; list-style: none; }
.page-ways h3 { font: 500 0.94rem/1.4 var(--sans); color: var(--ink); }
.page-ways .wy-title { font: 750 clamp(1.8rem, 2vw, 2.3rem)/1.05 var(--head); margin: 60px 0 20px; }

.wy-head { padding-top: 18px; }
.wy-what { margin-bottom: 6px; font-weight: 600; }
.page-ways .wy-head h2 { font: 800 clamp(2.3rem, 3.3vw, 3.6rem)/1 var(--head); overflow-wrap: anywhere; text-wrap: balance; }
.wy-head h2:focus:not(:focus-visible) { outline: none; }
.wy-sum { display: flex; flex-wrap: wrap; gap: 4px 18px; margin-top: 12px; }
.wy-sum .sign { font-weight: 650; }
.wy-whole { margin-top: 6px; }
.wy-none { display: grid; justify-items: start; gap: var(--s4); padding-top: 40px; }

/* a picture lies on paper, its lower edge says that it opens */
.wy-shot { position: relative; display: block; width: 100%; padding: 5px 5px 0; border: 0; border-radius: 2px; background: var(--paper); color: var(--paper-ink); box-shadow: var(--shade); cursor: zoom-in; text-align: right; }
.wy-shot:hover { background: var(--paper); }
.wy-print { display: grid; place-items: center; background: var(--night); overflow: hidden; }
.wy-print img { display: block; width: 100%; height: auto; }
:is(.wy-asked, .wy-answered, .wy-try) .wy-print img { max-height: 400px; object-fit: contain; }
.wy-shot.dots img { image-rendering: pixelated; }
.wy-glass { display: inline-flex; align-items: center; gap: 6px; height: 27px; padding: 0 4px; font: 600 14px/1 var(--sans); }
.wy-glass::after { content: ''; width: 16px; height: 16px; background: currentColor; mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.6' stroke-linecap='round'%3E%3Ccircle cx='10.5' cy='10.5' r='6.5'/%3E%3Cpath d='m15.5 15.5 5.5 5.5M10.5 7.5v6M7.5 10.5h6'/%3E%3C/svg%3E") 50% / contain no-repeat; }
.wy-shot:hover .wy-glass { text-decoration: underline; text-underline-offset: 3px; }

/* the question and the answer stand side by side, the way between them follows below */
.wy-view { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px 44px; align-items: start; margin-top: 26px; }
:is(.wy-asked, .wy-answered) { display: grid; grid-template-columns: minmax(0, 250px) minmax(0, 1fr); gap: 20px; align-items: start; }
:is(.wy-asked, .wy-answered):not(:has(.wy-shot)) { grid-template-columns: minmax(0, 1fr); }
:is(.wy-asked, .wy-answered) .wy-print img { max-height: 220px; object-fit: contain; }
.wy-asked p { margin-top: 6px; font-size: 1.15rem; font-weight: 600; line-height: 1.35; }
.wy-answer { margin-top: 6px; font: 750 clamp(1.7rem, 2vw, 2.1rem)/1.08 var(--head); color: var(--red); overflow-wrap: anywhere; }
.wy-open, .wy-open ul { display: grid; gap: 12px; }
.wy-open button { text-align: start; text-decoration: underline; text-underline-offset: 0.2em; }
.wy-open h3, .wy-answered .wy-unknown h3 { margin: 0 0 6px; font-weight: 650; }
.wy-answered .wy-unknown { margin-top: 16px; }
.wy-answered li { margin-top: 10px; line-height: 1.35; }
.wy-answered li b { display: block; font-weight: 600; }
.wy-answered li span { font-size: 0.94rem; }

/* what the colours of the lines mean, and the button that opens everything */
.wy-press { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 28px; margin: -6px 0 26px; }
.wy-key { display: flex; flex-wrap: wrap; gap: 6px 22px; font-weight: 600; }
.wy-key span { display: inline-flex; align-items: center; gap: 9px; }
.wy-key span::before { content: ''; width: 30px; border-top: 4px solid var(--thread); }
.wy-key .ended::before { border-color: var(--field); }
.wy-key .loose::before { border-top-style: dashed; border-color: var(--field); }
.wy-every { margin-left: auto; color: var(--ink); }

/* the way: the steps at the left of the red line, the ideas at its right. drawLines() puts the lines into the gap between them. */
.page-ways .wy-tree { --lane: 42; --lanes-gap: 20; --gap: calc(66px + var(--lanes) * 20px); position: relative; }
.wy-tree > svg { position: absolute; inset: 0; z-index: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
.wy-tree path { fill: none; stroke: var(--field); stroke-width: 3; }
.wy-tree path:is(.main, .led) { stroke: var(--thread); }
.wy-tree path.main { stroke-width: 5; }
.wy-tree path.loose { stroke-dasharray: 6 5; }
.wy-tree path.halo { stroke: var(--page); stroke-width: 9; }
.wy-tree path.tip { fill: var(--thread); stroke: none; }
.wy-step { position: relative; display: grid; grid-template-columns: minmax(0, 46fr) 30px minmax(0, 54fr); padding-bottom: 46px; scroll-margin-top: 18px; }
.wy-step:last-child { padding-bottom: 0; }
.wy-step:focus { outline: none; }
.wy-step:focus .wy-dot { box-shadow: 0 0 0 5px color-mix(in srgb, var(--ink) 34%, transparent); }
.wy-dot { grid-area: 1 / 2; z-index: 1; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: var(--red); color: var(--on); font: 700 15px/1 var(--sans); }
.wy-told { grid-area: 1 / 1; display: grid; grid-template-columns: minmax(0, 44fr) minmax(0, 56fr); gap: 22px; align-items: start; align-self: start; position: sticky; top: 14px; padding-right: 26px; }
.wy-say time { display: block; font-size: 15px; line-height: 30px; }
.wy-say h4 { margin: 0 0 8px; font: 680 1.15rem/1.3 var(--sans); overflow-wrap: break-word; }
.wy-say h4.decided { color: var(--red); }
.wy-look .wy-print img { max-height: 250px; object-fit: contain; }
.wy-look .wy-said .msg > .msg-body { max-height: 140px; }
.wy-ideas { grid-area: 1 / 3; z-index: 1; display: grid; gap: 10px; align-content: start; padding-left: calc(var(--gap) - 15px); }
.wy-tree.alone .wy-step { grid-template-columns: 30px minmax(0, 1fr); }
.wy-tree.alone .wy-dot { grid-area: 1 / 1; }
.wy-tree.alone .wy-told { grid-area: 1 / 2; grid-template-columns: minmax(0, 340px) minmax(0, 620px); padding: 0 0 0 26px; }

/* an idea: how it ended, its name, what came of it, and the number of attempts */
.wy-idea { border-radius: var(--round); background: var(--page2); }
.wy-row { width: 100%; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 0 16px; align-items: center; min-height: 76px; padding: 10px 14px 12px 18px; border: 0; border-radius: var(--round); background: none; text-align: left; }
.wy-row:is(:hover, [aria-expanded=true]) { background: var(--page3); }
.wy-name small { display: block; font-size: 14px; font-weight: 500; line-height: 1.3; }
.wy-name b { display: block; margin-top: 1px; font-size: 1.08rem; font-weight: 650; line-height: 1.25; overflow-wrap: break-word; }
.wy-name > span { display: block; margin-top: 2px; font-weight: 400; line-height: 1.3; overflow-wrap: break-word; }
.led .wy-name small { color: var(--red); font-weight: 650; }
.wy-count { display: flex; align-items: center; gap: 9px; font-size: 15px; font-weight: 600; white-space: nowrap; }
.wy-count::after { content: ''; width: 8px; height: 8px; border: solid currentColor; border-width: 0 2px 2px 0; transform: translateY(-2px) rotate(45deg); transition: transform var(--quick); }
[aria-expanded=true] .wy-count::after { transform: translateY(2px) rotate(225deg); }

/* the attempts of one idea */
.wy-inside { padding: 14px 18px 20px; }
.wy-inside:not([hidden]) { animation: wy-open var(--calm) ease-out; }
@keyframes wy-open { from { opacity: 0; transform: translateY(-6px); } }
.wy-inside > p { max-width: 760px; margin-bottom: 16px; }
.wy-tries { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 250px), 1fr)); gap: 14px; align-items: start; }
.wy-try { padding: 14px 16px 16px; border-radius: var(--round); background: var(--page); }
.wy-try.won { box-shadow: inset 0 4px 0 var(--thread); }
.wy-try > time { font-size: 15px; }
.wy-try > b { display: block; margin: 2px 0 6px; font-weight: 650; line-height: 1.3; }
.wy-try :is(.wy-shot, .wy-said) { margin-top: 12px; }
.wy-who { display: flex; flex-wrap: wrap; gap: 5px 14px; margin-top: 10px; font-weight: 600; }
.wy-who > span { display: inline-flex; align-items: center; gap: 7px; min-width: 0; overflow-wrap: anywhere; }
.wy-who .face { width: 24px; height: 24px; font-size: 13px; }

/* a message in short: the whole card is one button */
.wy-said { display: flex; flex-direction: column; border: 1px solid var(--rule); border-radius: 6px; background: var(--chat); overflow: hidden; cursor: pointer; }
.wy-said:hover { border-color: var(--ink); }
.wy-said > .msg { grid-template: auto auto / 36px minmax(0, 1fr); gap: 7px 10px; align-items: center; margin: 0; padding: 11px 13px 4px; border: 0; background: none; }
.wy-said .msg > .face { grid-row: 1; width: 36px; height: 36px; }
.wy-said .msg-head { display: block; line-height: 1.25; }
.wy-said .msg-head > .who { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wy-said .msg-head > :is(.at, .channel) { margin-right: 8px; font-size: 14px; }
.wy-said .msg-head > :is(.channel, .at:last-child) { white-space: nowrap; }
.wy-said .msg > .msg-body { grid-column: 1 / -1; align-self: start; max-height: 92px; overflow: hidden; }
.wy-said .msg-body.to { mask-image: linear-gradient(#000 62%, transparent); }
.wy-said .msg-body.from { mask-image: linear-gradient(transparent, #000 26%); }
.wy-said .msg-body.from.to { mask-image: linear-gradient(transparent, #000 26% 66%, transparent); }
.wy-said .body { margin: 0; }
.wy-said mark { background: none; }
.wy-sent { display: block; max-width: 100%; max-height: 92px; border-radius: 6px; }
.wy-more { padding: 4px 13px 10px; color: var(--red); font-size: 14px; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
.wy-said.bare { cursor: default; padding-bottom: 12px; }
.wy-said.bare > .button { align-self: start; margin: 8px 13px 0; }

.wy-unknown p { max-width: 760px; font-size: 1.08rem; }

/* the message inside its conversation */
#wy-letter { width: min(780px, calc(100vw - 32px)); max-height: calc(100dvh - 48px); padding: 0; border: 0; border-radius: 10px; background: var(--chat); color: var(--ink); box-shadow: var(--deep); overflow: hidden; }
#wy-letter[open] { display: grid; grid-template-rows: auto minmax(0, 1fr); }
#wy-letter::backdrop { background: var(--dim); }
.wy-letter-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 10px 10px 20px; border-bottom: 1px solid var(--rule); }
.wy-letter-in { overflow-y: auto; overscroll-behavior: contain; padding: 6px 8px 0; }
.wy-letter-in > .msg { margin: 6px 0; }
#wy-letter .wy-flow { background: none; padding: 0; }
.wy-go { position: sticky; z-index: 2; bottom: 0; display: flex; flex-wrap: wrap; gap: 8px; padding: 12px; background: var(--chat); border-top: 1px solid var(--rule); }

/* On a wide page the attempts stand in three columns: a long idea leaves less empty space beside its step. */
@container (min-width: 1380px) {
  .wy-tree:not(.alone) .wy-step { grid-template-columns: minmax(0, 40fr) 30px minmax(0, 60fr); }
  .wy-tree:not(.alone) .wy-told { grid-template-columns: minmax(0, 40fr) minmax(0, 60fr); gap: 20px; }
  .wy-tries { grid-template-columns: repeat(auto-fill, minmax(min(100%, 225px), 1fr)); }
}
@container (max-width: 1240px) {
  .wy-told { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .wy-look { order: 2; }
  .wy-tree.alone .wy-told { grid-template-columns: minmax(0, 300px) minmax(0, 1fr); }
  .wy-tree.alone .wy-look { order: 0; }
}
@container (max-width: 1010px) {
  :is(.wy-asked, .wy-answered) { grid-template-columns: minmax(0, 1fr); gap: 12px; }
}
@container (max-width: 860px) {
  .page-ways .wy-tree { --lane: 27; --lanes-gap: 13; --gap: calc(34px + var(--lanes) * 13px); }
  .page-ways .wy-tree .wy-step { grid-template-columns: 30px minmax(0, 1fr); }
  .page-ways .wy-tree .wy-dot { grid-area: 1 / 1; }
  .page-ways .wy-tree .wy-told { grid-area: 1 / 2; grid-template-columns: minmax(0, 260px) minmax(0, 1fr); gap: 20px; position: static; padding: 0 0 0 calc(var(--gap) - 15px); }
  .page-ways .wy-tree .wy-look { order: 0; }
  .wy-ideas { grid-area: 2 / 2; margin-top: 20px; }
}
@container (max-width: 640px) {
  .page-ways .wy-title { margin-top: 44px; }
  .wy-view { grid-template-columns: minmax(0, 1fr); gap: 24px 14px; margin-top: 22px; }
  .wy-every { margin-left: 0; min-height: var(--h2); }
  .page-ways .wy-tree .wy-told { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .page-ways .wy-tree .wy-look { order: 2; }
  .wy-row { padding: 10px 12px; }
  .wy-inside { padding: 10px 12px 14px; }
}
@media (prefers-reduced-motion: reduce) { .wy-inside:not([hidden]) { animation: none; } }
:root[data-motion=less] .wy-inside:not([hidden]) { animation: none; }
}`;he("ways",Ae);var Qe=["answer","helped"],Ge=["open","unknown"],Xe="deleted user",Je=200,Ke=4.5,Ue=3,Ze=4,F=14,et=15,ne=9,tt=[["steamcommunity.com","steam","Steam"],["reddit.com","reddit","Reddit"],["youtube.com","youtube","YouTube"],["youtu.be","youtube","YouTube"],["github.com","github","GitHub"],["twitter.com","twitter","X"],["x.com","twitter","X"]],N=e=>tt.find(([a])=>e===a||e.endsWith(`.${a}`))||[e,"page",e],R=e=>e.length===7?Te(e):H(Date.parse(e)/1e3),G={find:"",ideas:new Set},at=e=>[...e.querySelectorAll(".wy-shot")].filter(a=>a.offsetParent);function X(e,a,o=""){if(!e)return null;let n=pe(e),{file:d,key:h,game:l,single:u,w:p,h:i}=n||e,{src:c,small:y,narrow:x}=n?{src:n.src,narrow:p}:l?Oe({file:l,w:p,h:i}):d?{src:J(u?d:`${d}-large`),small:J(d),narrow:u?p:Math.round(p*Math.min(1,640/p,1280/i))}:{src:_(e,"large"),small:_(e,"small"),narrow:Math.round(Math.min(p,420*Math.min(1,p/i)))},b=n?ke(n.number):U(e.caption)||U(e.alt)||k(a),T=t("img",{src:x<p?y:c,srcset:x<p?`${y} ${x}w, ${c} ${p}w`:void 0,sizes:"(max-width: 700px) 92vw, 300px",alt:"",width:p,height:i,loading:"lazy",decoding:"async",onerror:({target:v})=>v.src.endsWith(c)||(v.removeAttribute("srcset"),v.src=c)}),m=t("button",{type:"button",class:`wy-shot${Math.max(p,i)<Je?" dots":""}${p/i>Ke?" wide":""} ${o}`,"aria-label":`${k(s("picture.enlarge"))}: ${b}`,onclick:()=>{let v=at(m.closest(".page-ways"));ge(v.map(w=>w.view),v.indexOf(m),t)}},t("span",{class:"wy-print"},T),t("span",{class:"wy-glass","aria-hidden":"true"},s("ways.enlarge")));return m.view={src:c,name:k(a),about:b===k(a)?"":b,w:p,h:i,key:h},m}var Pe=e=>{let a=[...new Set((e||[]).map(o=>o||Xe))];return a.length>0&&t("p",{class:"wy-who"},a.map(o=>t("span",{},ze(o),t("span",{},j(o)))))},Ie=e=>de()>0&&/[a-z]{3}/i.test(e)&&!/[а-яё]/i.test(e),Le=(e,a,o)=>Object.assign(t("div",{class:"wy-said",role:"button",tabIndex:0,"aria-label":a,onclick:n=>!ye(n,"a, button, .spoiler")&&o(),onkeydown:n=>n.target===n.currentTarget&&["Enter"," "].includes(n.key)&&(n.preventDefault(),o())},e),{act:o});function je(e,a){if(e.post){let{post:y}=e,[,,x]=N(y.site),b=D({sort:"web",name:x,shown:I(x),when:R(e.day),place:y.who&&t("span",{class:"at","data-raw":""},y.who),body:y.text&&t("div",{class:"body original","data-raw":"",lang:Ie(y.text)?"en":void 0},V(y.text))||t("p",{class:"soft"},s("ways.post"))});return y.text?Le([b,t("span",{class:"wy-more","aria-hidden":"true"},s("ways.whole"))],`${x}. ${k(s("ways.whole"))}`,()=>He(e)):t("div",{class:"wy-said bare"},b,De(y))}let o=a.said[e.message];if(!o)return null;let{who:n,ts:d,place:h,text:l,files:u,quoted:p}=o,i=u.find(({kind:y})=>y==="picture"),c=l?t("div",{class:"body original","data-raw":"",lang:Ie(l)?"en":void 0},V(l,p,e.quote?[e.quote]:[])):i&&!e.picture?t("img",{class:"wy-sent",src:_(i,"small"),alt:me(i),loading:"lazy"}):t("p",{class:"soft"},s(i?"ways.sent":"card.notext"));return Le([D({name:n,shown:j(n),when:H(d),place:Ee(h),body:c}),t("span",{class:"wy-more","aria-hidden":"true"},s("ways.context"))],`${k(j(n))}. ${k(s("ways.context"))}`,()=>Ne(o,a))}var O=null,De=({link:e,site:a})=>t("a",{class:"button",href:e,target:"_blank",rel:"noopener noreferrer"},s(`out.${N(a)[1]}`));function Ve(e,...a){return O||(O=t("dialog",{id:"wy-letter",onclick:o=>o.target===O&&O.close(),onkeydown:o=>o.stopPropagation()}),addEventListener("popstate",()=>O.close()),document.body.append(O)),O.setAttribute("aria-label",k(e)),O.replaceChildren(t("div",{class:"wy-letter-head"},t("b",{},e),be(()=>O.close(),s("picture.close"))),t("div",{class:"wy-letter-in"},a)),O.open||O.showModal(),O.lastChild}var He=({post:e,day:a})=>Ve(I(N(e.site)[2]),D({sort:"web",name:N(e.site)[2],shown:e.who?I(e.who):I(N(e.site)[2]),when:R(a),body:t("div",{class:"body original","data-raw":""},V(e.text))}),t("p",{class:"wy-go"},De(e)));async function Ne(e,a){let o=h=>(O.close(),location.hash=`view=messages&at=${h}`),n=t("p",{class:"wy-go"},t("button",{type:"button",class:"solid",onclick:()=>o(e.id)},s("out.around")),e.link&&t("a",{class:"button",href:e.link,target:"_blank",rel:"noopener noreferrer"},s("out.open"))),d=t("div",{class:"tk-flow few wy-flow"},t("p",{class:"soft",role:"status"},s("ways.wait")));Ve(I(`#${e.place}`),d,n);try{let h=await Ce(e.i),{one:l,at:u}=h,p=Math.max(0,u-Ue),i=l.members.slice(p,u+Ze+1),c=await ee(i),y=T=>t("p",{class:"pause"},t("span",{},H(T))),x=null,b=i.flatMap((T,m)=>{let v=p+m,w={who:l.names[v],when:l.times[v]},f=c.find(C=>C.i===T);if(!f)return[];let $=!x||ae(x.when)!==ae(w.when),z=l.answers.get(v),E=Me(f,{...w,stamp:te(w.when),answer:z,read:async C=>{let[B]=await ee([C]);o(B.key.slice(2))},same:!!x&&!$&&qe(x,w)&&!z&&v!==u});v===u&&(E.classList.add("main"),E.setAttribute("aria-current","true"));let A=$?[y(w.when),E]:[E];return x=w,A});d.replaceChildren(...b)}catch(h){console.error(h),d.replaceChildren(D({name:e.who,shown:j(e.who),when:`${H(e.ts)}, ${te(e.ts)}`,body:t("div",{class:"body original","data-raw":""},V(e.text,e.quoted))}),t("p",{class:"note"},s("error.part")))}d.querySelector(".main")?.scrollIntoView({block:"center"})}var nt=({fate:e})=>Qe.includes(e)?"led":Ge.includes(e)?"loose":"ended",ot=(e,a)=>{let o=a.querySelector(`#wy-step-${e}`);o.scrollIntoView({block:"start",behavior:K()?"instant":"smooth"}),o.focus({preventScroll:!0})};function rt(e,a,o){return e.step===void 0?t("li",{class:"wy-try"},t("time",{datetime:e.day},R(e.day)),t("b",{},g(e.out)),t("p",{},g(e.text)),Pe(e.who),je(e,o),X(e.picture,g(e.out)),xe(o.find,e)):t("li",{class:"wy-try won"},t("time",{datetime:e.day},R(e.day)),t("b",{},g(a.steps[e.step].head)),t("button",{type:"button",class:"plain",onclick:({target:n})=>ot(e.step,n.closest(".page-ways"))},s("ways.step",{n:e.step+1})))}function st(e,a,o,n){let d=nt(e),h=`wy-idea-${a}`,l=t("div",{class:"wy-inside",id:h,hidden:!0}),u=t("button",{type:"button",class:"wy-row","aria-expanded":"false","aria-controls":h,"data-keep":h},t("span",{class:"wy-name"},t("small",{},d==="led"?s("ways.to",{n:e.to+1}):s(`ways.${d}`)),t("b",{},g(e.name)),e.end&&t("span",{},g(e.end))),t("span",{class:"wy-count"},P(e.tries.length,"try"))),p=Object.assign(t("div",{class:`wy-idea ${d}`},u,l),{idea:e,kind:d,row:u});return p.turn=i=>{i&&!l.firstChild&&l.append(t("p",{},g(e.about)),t("ol",{class:"wy-tries"},e.tries.map(c=>rt(c,o,n)))),u.setAttribute("aria-expanded",String(i)),l.hidden=!i,G.ideas[i?"add":"delete"](a),i&&oe(l)},u.addEventListener("click",()=>{p.turn(l.hidden),p.dispatchEvent(new Event("turned",{bubbles:!0}))}),p}function oe(e){for(let a of e.querySelectorAll(".wy-said .msg-body")){let o=a.querySelector("mark");a.scrollTop=0,o&&(a.scrollTop=Math.max(0,o.getBoundingClientRect().top-a.getBoundingClientRect().top-26)),a.classList.toggle("from",a.scrollTop>2),a.classList.toggle("to",a.scrollHeight-a.scrollTop>a.clientHeight+3)}}function it(e){let a=[];for(let o of e.filter(({kind:n})=>n==="led").sort((n,d)=>n.idea.to-n.idea.from-d.idea.to+d.idea.from)){let{from:n,to:d}=o.idea,h=a.findIndex(l=>l.every(u=>u.to<=n||u.from>=d));o.lane=h<0?a.push([])-1:h,a[o.lane].push({from:n,to:d})}return a.length}var Ye="http://www.w3.org/2000/svg",L=(e,a)=>{let o=document.createElementNS(Ye,"path");return o.setAttribute("class",e),o.setAttribute("d",a),o};function Re(e,a){let{left:o,top:n,width:d,height:h}=e.getBoundingClientRect(),l=e.querySelector(":scope > svg"),u=getComputedStyle(e),[p,i]=["--lane","--lanes-gap"].map(w=>parseFloat(u.getPropertyValue(w))),c=[...e.querySelectorAll(".wy-dot")].map(w=>{let f=w.getBoundingClientRect();return{x:f.left-o+f.width/2,y:f.top-n+f.height/2}}),[{x:y}]=c,x=w=>{let f=w.row.getBoundingClientRect();return{edge:f.left-o,y:f.top-n+Math.min(f.height/2,38)}},b=a.map(w=>{let{edge:f,y:$}=x(w);return L(w.kind,`M${y} ${$-F}Q${y} ${$} ${y+F} ${$}H${f}`)}),T=a.filter(({kind:w})=>w==="led").flatMap(w=>{let{edge:f,y:$}=x(w),z=y+p+i*w.lane,E=c[w.idea.to],A=$+13,C=y+et+1,B=Math.min(F,f-z,z-C-ne),Y=`M${f} ${A}H${z+B}Q${z} ${A} ${z} ${A+B}V${E.y-B}Q${z} ${E.y} ${z-B} ${E.y}H${C+ne-2}`;return[L("halo",Y),L("led",Y),L("tip",`M${C} ${E.y}l${ne} -6v12z`)]}),m=a.filter(({idea:w})=>w.from===c.length-1),v=m.length>0&&L("ended",`M${y} ${c.at(-1).y}V${x(m.at(-1)).y-F}`);l.setAttribute("viewBox",`0 0 ${d} ${h}`),l.replaceChildren(...[v,...b].filter(Boolean),L("main",`M${y} ${c[0].y}V${c.at(-1).y}`),...T)}var lt=(e,a,o,n)=>t("li",{class:"wy-step",id:`wy-step-${a}`,tabIndex:-1},t("span",{class:`wy-dot${e.decided?" decided":""}`},t("span",{class:"vh"},s("ways.step",{n:a+1})),t("span",{"aria-hidden":"true"},String(a+1))),t("div",{class:"wy-told"},t("div",{class:"wy-look"},X(e.picture,g(e.head))||je(e,n)),t("div",{class:"wy-say"},t("time",{datetime:e.day},R(e.day)),t("h4",{class:e.decided?"decided":""},g(e.head)),t("p",{},g(e.text)),Pe(e.who),ue(n.find,e))),o.length>0&&t("div",{class:"wy-ideas"},o)),Q=null;async function It(e){let a=e.finds.idOf(e.at||""),o=e.finds.at.get(a);if(!o||!Z(a))return e.unknown(),t("div",{class:"wy-none"},t("h2",{id:"page-title",tabIndex:-1},o?g(o.title):s("error.nofind")),t("p",{},s(o?"ways.none":"error.nofind.about")),t("button",{type:"button",class:"solid",onclick:()=>o?e.pick(a):e.go("flow")},o?s("back.to",{name:g(o.title)}):s("view.flow")));let n=await we("way",{find:a}),d={...e,find:a,said:n.said},{ideas:h,steps:l,pictures:[u,p]}=n,i=n.state||$e(a),c=n.whole&&e.finds.at.get(n.whole.find),y=c&&(()=>location.hash=Z(c.id)?`view=ways&at=${c.name||c.id}`:`view=flow&find=${c.name||c.id}`),x=r=>le[r];if(null){let{waysScene:r}=await null();Q?.disconnect();let S=r({given:e,id:a,way:n,state:i,asset:x,openParent:y,onBack:()=>e.pick(a),onChange:(q,W)=>S.dispatchEvent(new CustomEvent("wayschange",{bubbles:!0,detail:W})),openSource:q=>q.post?He(q):Ne(n.said[q.message],d)});return S}G.find!==a&&(G={find:a,ideas:new Set});let b=[l[0].day.slice(0,4),l.at(-1).day.slice(0,4)],T=h.reduce((r,S)=>r+S.tries.length,0),m=h.map((r,S)=>st(r,S,n,d)),v=["led","ended","loose"].filter(r=>m.some(({kind:S})=>S===r)),w=()=>m.some(({row:r})=>r.getAttribute("aria-expanded")==="false"),f=t("button",{type:"button",class:"quiet wy-every",onclick:()=>{let r=w();for(let S of m)S.turn(r);$()}}),$=()=>f.replaceChildren(s(w()?"ways.open":"ways.shut")),z=t("section",{class:"wy-asked","aria-label":k(s("ways.question"))},X(u,g(n.question)),t("div",{},t("h3",{},s("ways.question")),t("p",{},g(n.question)))),E=s(i==="partial"?"ways.best":i==="refuted"?"ways.disproof":"puzzle.answer"),A=r=>n.unknown&&t("section",{class:"wy-unknown","aria-label":k(s(r))},t("h3",{},s(r)),t("p",{},g(n.unknown))),C=m.filter(({kind:r})=>r==="loose"),B=r=>t("button",{type:"button",class:"plain",onclick:()=>{r.turn(!0),$(),r.row.focus({preventScroll:!0}),r.row.scrollIntoView({block:"start",behavior:K()?"instant":"smooth"})}},g(r.idea.name)),Y=i==="open"?t("div",{class:"wy-open"},A("ways.remaining"),C.length>0&&t("section",{"aria-label":k(s("ways.branches"))},t("h3",{},s("ways.branches")),t("ul",{},C.map(r=>t("li",{},B(r)))))):t("section",{class:"wy-answered","aria-label":k(E)},X(p,g(n.answer)),t("div",{},t("h3",{},E),t("p",{class:"wy-answer"},g(n.answer)),n.known.length>0&&t("ul",{},n.known.map(r=>t("li",{},t("b",{},g(r.text)),t("span",{},R(r.day))))),i==="partial"&&A("ways.missing"))),re=s(i==="solved"?"ways.steps":"ways.checked"),We=i==="partial"?"answered":i==="solved"?ce(o):i,M=t("ol",{class:`wy-tree${m.length?"":" alone"}`,style:`--lanes:${it(m)}`},l.map((r,S)=>lt(r,S,m.filter(({idea:q})=>q.from===S).sort((q,W)=>(q.kind==="led")-(W.kind==="led")||(q.idea.to||0)-(W.idea.to||0)),d))),se=document.createElementNS(Ye,"svg");if(se.setAttribute("aria-hidden","true"),M.prepend(se),M.addEventListener("turned",$),i==="open")for(let r of C)r.turn(!0);for(let r of[...G.ideas])m[r]?.turn(!0);$();let _e=[t("header",{class:"wy-head"},t("p",{class:"wy-what"},Se(a)),t("h2",{id:"page-title",tabIndex:-1},g(n.title)),t("p",{class:"wy-sum"},fe(We),t("span",{},b[0]===b[1]?b[0]:s("ways.years",{from:b[0],to:b[1]})),t("span",{},P(l.length,"step")),m.length>0&&[t("span",{},P(m.length,"idea")),t("span",{},P(T,"try"))]),c&&t("p",{class:"wy-whole"},s("ways.part")," ",t("button",{type:"button",class:"plain",onclick:y},g(n.whole.name)))),t("div",{class:"wy-view"},z,Y),t("section",{class:"wy-way","aria-label":k(re)},t("h3",{class:"wy-title"},re),m.length>0&&t("div",{class:"wy-press"},t("p",{class:"wy-key"},v.map(r=>t("span",{class:r},s(r==="led"&&i!=="solved"?"ways.helped":`ways.${r}`)))),t("p",{},s("ways.press")),f),M),!["partial","open"].includes(i)&&n.unknown&&t("section",{class:"wy-unknown","aria-label":k(s("ways.unknown"))},t("h3",{class:"wy-title"},s("ways.unknown")),t("p",{},g(n.unknown)))].filter(Boolean);Q?.disconnect();let ie=0;return Q=new ResizeObserver(([{contentRect:{width:r}}])=>{r&&(r!==ie&&oe(M.parentElement),ie=r,Re(M,m))}),Q.observe(M),document.fonts?.ready.then(()=>M.isConnected&&(oe(M.parentElement),Re(M,m))),_e}export{It as ways};
