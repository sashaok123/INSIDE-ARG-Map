import{s as ge,u as he}from"./chunk-222d90ea.js";import{_38_e as ye,_38_f as G,_38_j as D,_38_n as X,_38_o as me,_38_p as _}from"./shared-a0b1d200.js";import{_15_a as W}from"./app-a0b1d200.js";import{_24_c as j}from"./app-a0b1d200.js";import{_25_b as we,_25_c as L,_25_e as ce,_25_f as R}from"./app-a0b1d200.js";import{_11_B as re,_11_D as oe,_11_V as se,_11_W as le,_11__ as de,_11_ha as pe,_11_p as ie}from"./app-a0b1d200.js";import"./app-a0b1d200.js";import"./app-a0b1d200.js";import{_6_f as ae,_6_x as Q,_6_y as g}from"./app-a0b1d200.js";import{_4_k as ne,_4_p as t}from"./app-a0b1d200.js";import{_7_k as P,_7_l as F,_7_v as te}from"./app-a0b1d200.js";import{_5_D as I,_5_j as ee,_5_p as $,_5_r as q,_5_v as r}from"./app-a0b1d200.js";import"./app-a0b1d200.js";var xe=`@layer parts{/* How one find was solved. ways.js puts these rules on when the page is opened. The width of the page decides, not the width of the window. */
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
  .wy-view { gap: 24px 14px; margin-top: 22px; }
  .wy-every { margin-left: 0; min-height: var(--h2); }
  .page-ways .wy-tree .wy-told { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .page-ways .wy-tree .wy-look { order: 2; }
  .wy-row { padding: 10px 12px; }
  .wy-inside { padding: 10px 12px 14px; }
}
@media (prefers-reduced-motion: reduce) { .wy-inside:not([hidden]) { animation: none; } }
:root[data-motion=less] .wy-inside:not([hidden]) { animation: none; }
}`;oe("ways",xe);var Ee=["answer","helped"],Ce=["open","unknown"],Me="deleted user",Te=200,qe=4.5,Ae=3,Be=4,V=14,Ie=15,J=9,Le=[["steamcommunity.com","steam","Steam"],["reddit.com","reddit","Reddit"],["youtube.com","youtube","YouTube"],["youtu.be","youtube","YouTube"],["github.com","github","GitHub"],["twitter.com","twitter","X"],["x.com","twitter","X"]],H=e=>Le.find(([a])=>e===a||e.endsWith(`.${a}`))||[e,"page",e],B=e=>e.length===7?me(e):D(Date.parse(e)/1e3),Y={find:"",ideas:new Set},Re=e=>[...e.querySelectorAll(".wy-shot")].filter(a=>a.offsetParent);function N(e,a,n=""){if(!e)return null;let{file:i,key:y,w:l,h:o}=e,m=i?F(`${i}-large`):P(e,"large"),b=i?F(i):P(e,"small"),w=Math.round(i?l*Math.min(1,640/l,1280/o):Math.min(l,420*Math.min(1,l/o))),h=Q(e.caption)||Q(e.alt)||$(a),p=t("img",{src:w<l?b:m,srcset:w<l?`${b} ${w}w, ${m} ${l}w`:void 0,sizes:"(max-width: 700px) 92vw, 300px",alt:"",width:l,height:o,loading:"lazy",decoding:"async",onerror:({target:v})=>v.src.endsWith(m)||(v.removeAttribute("srcset"),v.src=m)}),s=t("button",{type:"button",class:`wy-shot${Math.max(l,o)<Te?" dots":""}${l/o>qe?" wide":""} ${n}`,"aria-label":`${$(r("picture.enlarge"))}: ${h}`,onclick:()=>{let v=Re(s.closest(".page-ways"));re(v.map(E=>E.view),v.indexOf(s),t)}},t("span",{class:"wy-print"},p),t("span",{class:"wy-glass","aria-hidden":"true"},r("ways.enlarge")));return s.view={src:m,name:$(a),about:h===$(a)?"":h,w:l,h:o,key:y},s}var ve=e=>{let a=[...new Set((e||[]).map(n=>n||Me))];return a.length>0&&t("p",{class:"wy-who"},a.map(n=>t("span",{},we(n),t("span",{},L(n)))))},ue=e=>ee()>0&&/[a-z]{3}/i.test(e)&&!/[а-яё]/i.test(e),fe=(e,a,n)=>Object.assign(t("div",{class:"wy-said",role:"button",tabIndex:0,"aria-label":a,onclick:i=>!i.target.closest("a, .spoiler")&&n(),onkeydown:i=>i.target===i.currentTarget&&["Enter"," "].includes(i.key)&&(i.preventDefault(),n())},e),{act:n});function ke(e,a){if(e.post){let{post:p}=e,[,,s]=H(p.site),v=R({sort:"web",name:s,shown:q(s),when:B(e.day),place:p.who&&t("span",{class:"at","data-raw":""},p.who),body:p.text&&t("div",{class:"body original","data-raw":"",lang:ue(p.text)?"en":void 0},j(p.text))||t("p",{class:"soft"},r("ways.post"))});return p.text?fe([v,t("span",{class:"wy-more","aria-hidden":"true"},r("ways.whole"))],`${s}. ${$(r("ways.whole"))}`,()=>je(e)):t("div",{class:"wy-said bare"},v,$e(p))}let n=a.said[e.message];if(!n)return null;let{who:i,ts:y,place:l,text:o,files:m,quoted:b}=n,w=m.find(({kind:p})=>p==="picture"),h=o?t("div",{class:"body original","data-raw":"",lang:ue(o)?"en":void 0},j(o,b,e.quote?[e.quote]:[])):w&&!e.picture?t("img",{class:"wy-sent",src:P(w,"small"),alt:ie(w),loading:"lazy"}):t("p",{class:"soft"},r(w?"ways.sent":"card.notext"));return fe([R({name:i,shown:L(i),when:D(y),place:ce(l),body:h}),t("span",{class:"wy-more","aria-hidden":"true"},r("ways.context"))],`${$(L(i))}. ${$(r("ways.context"))}`,()=>De(n,a))}var z=null,$e=({link:e,site:a})=>t("a",{class:"button",href:e,target:"_blank",rel:"noopener noreferrer"},r(`out.${H(a)[1]}`));function ze(e,...a){return z||(z=t("dialog",{id:"wy-letter",onclick:n=>n.target===z&&z.close(),onkeydown:n=>n.stopPropagation()}),addEventListener("popstate",()=>z.close()),document.body.append(z)),z.setAttribute("aria-label",$(e)),z.replaceChildren(t("div",{class:"wy-letter-head"},t("b",{},e),pe(()=>z.close(),r("picture.close"))),t("div",{class:"wy-letter-in"},a)),z.open||z.showModal(),z.lastChild}var je=({post:e,day:a})=>ze(q(H(e.site)[2]),R({sort:"web",name:H(e.site)[2],shown:e.who?q(e.who):q(H(e.site)[2]),when:B(a),body:t("div",{class:"body original","data-raw":""},j(e.text))}),t("p",{class:"wy-go"},$e(e)));async function De(e,a){let n=l=>(z.close(),location.hash=`view=messages&at=${l}`),i=t("p",{class:"wy-go"},t("button",{type:"button",class:"solid",onclick:()=>n(e.id)},r("out.around")),e.link&&t("a",{class:"button",href:e.link,target:"_blank",rel:"noopener noreferrer"},r("out.open"))),y=t("div",{class:"tk-flow few wy-flow"},t("p",{class:"soft",role:"status"},r("ways.wait")));ze(q(`#${e.place}`),y,i);try{let l=await ye(e.i),{one:o,at:m}=l,b=Math.max(0,m-Ae),w=o.members.slice(b,m+Be+1),h=await G(w),p=E=>t("p",{class:"pause"},t("span",{},D(E))),s=null,v=w.flatMap((E,M)=>{let S=b+M,c={who:o.names[S],when:o.times[S]},x=h.find(d=>d.i===E);if(!x)return[];let u=!s||_(s.when)!==_(c.when),k=o.answers.get(S),O=ge(x,{...c,stamp:X(c.when),answer:k,read:async d=>{let[f]=await G([d]);n(f.key.slice(2))},same:!!s&&!u&&he(s,c)&&!k&&S!==m});S===m&&(O.classList.add("main"),O.setAttribute("aria-current","true"));let C=u?[p(c.when),O]:[O];return s=c,C});y.replaceChildren(...v)}catch(l){console.error(l),y.replaceChildren(R({name:e.who,shown:L(e.who),when:`${D(e.ts)}, ${X(e.ts)}`,body:t("div",{class:"body original","data-raw":""},j(e.text,e.quoted))}),t("p",{class:"note"},r("error.part")))}y.querySelector(".main")?.scrollIntoView({block:"center"})}var He=({fate:e})=>Ee.includes(e)?"led":Ce.includes(e)?"loose":"ended",Pe=(e,a)=>{let n=a.querySelector(`#wy-step-${e}`);n.scrollIntoView({block:"start",behavior:ne()?"instant":"smooth"}),n.focus({preventScroll:!0})};function Ve(e,a,n){return e.step===void 0?t("li",{class:"wy-try"},t("time",{datetime:e.day},B(e.day)),t("b",{},g(e.out)),t("p",{},g(e.text)),ve(e.who),ke(e,n),N(e.picture,g(e.out)),le(n.find,e)):t("li",{class:"wy-try won"},t("time",{datetime:e.day},B(e.day)),t("b",{},g(a.steps[e.step].head)),t("button",{type:"button",class:"plain",onclick:({target:i})=>Pe(e.step,i.closest(".page-ways"))},r("ways.step",{n:e.step+1})))}function Ye(e,a,n,i){let y=He(e),l=`wy-idea-${a}`,o=t("div",{class:"wy-inside",id:l,hidden:!0}),m=t("button",{type:"button",class:"wy-row","aria-expanded":"false","aria-controls":l,"data-keep":l},t("span",{class:"wy-name"},t("small",{},y==="led"?r("ways.to",{n:e.to+1}):r(`ways.${y}`)),t("b",{},g(e.name)),e.end&&t("span",{},g(e.end))),t("span",{class:"wy-count"},I(e.tries.length,"try"))),b=Object.assign(t("div",{class:`wy-idea ${y}`},m,o),{idea:e,kind:y,row:m});return b.turn=w=>{w&&!o.firstChild&&o.append(t("p",{},g(e.about)),t("ol",{class:"wy-tries"},e.tries.map(h=>Ve(h,n,i)))),m.setAttribute("aria-expanded",String(w)),o.hidden=!w,Y.ideas[w?"add":"delete"](a),w&&U(o)},m.addEventListener("click",()=>{b.turn(o.hidden),b.dispatchEvent(new Event("turned",{bubbles:!0}))}),b}function U(e){for(let a of e.querySelectorAll(".wy-said .msg-body")){let n=a.querySelector("mark");a.scrollTop=0,n&&(a.scrollTop=Math.max(0,n.getBoundingClientRect().top-a.getBoundingClientRect().top-26)),a.classList.toggle("from",a.scrollTop>2),a.classList.toggle("to",a.scrollHeight-a.scrollTop>a.clientHeight+3)}}function Ne(e){let a=[];for(let n of e.filter(({kind:i})=>i==="led").sort((i,y)=>i.idea.to-i.idea.from-y.idea.to+y.idea.from)){let{from:i,to:y}=n.idea,l=a.findIndex(o=>o.every(m=>m.to<=i||m.from>=y));n.lane=l<0?a.push([])-1:l,a[n.lane].push({from:i,to:y})}return a.length}var Se="http://www.w3.org/2000/svg",A=(e,a)=>{let n=document.createElementNS(Se,"path");return n.setAttribute("class",e),n.setAttribute("d",a),n};function be(e,a){let{left:n,top:i,width:y,height:l}=e.getBoundingClientRect(),o=e.querySelector(":scope > svg"),m=getComputedStyle(e),[b,w]=["--lane","--lanes-gap"].map(c=>parseFloat(m.getPropertyValue(c))),h=[...e.querySelectorAll(".wy-dot")].map(c=>{let x=c.getBoundingClientRect();return{x:x.left-n+x.width/2,y:x.top-i+x.height/2}}),[{x:p}]=h,s=c=>{let x=c.row.getBoundingClientRect();return{edge:x.left-n,y:x.top-i+Math.min(x.height/2,38)}},v=a.map(c=>{let{edge:x,y:u}=s(c);return A(c.kind,`M${p} ${u-V}Q${p} ${u} ${p+V} ${u}H${x}`)}),E=a.filter(({kind:c})=>c==="led").flatMap(c=>{let{edge:x,y:u}=s(c),k=p+b+w*c.lane,O=h[c.idea.to],C=u+13,d=p+Ie+1,f=Math.min(V,x-k,k-d-J),T=`M${x} ${C}H${k+f}Q${k} ${C} ${k} ${C+f}V${O.y-f}Q${k} ${O.y} ${k-f} ${O.y}H${d+J-2}`;return[A("halo",T),A("led",T),A("tip",`M${d} ${O.y}l${J} -6v12z`)]}),M=a.filter(({idea:c})=>c.from===h.length-1),S=M.length>0&&A("ended",`M${p} ${h.at(-1).y}V${s(M.at(-1)).y-V}`);o.setAttribute("viewBox",`0 0 ${y} ${l}`),o.replaceChildren(...[S,...v].filter(Boolean),A("main",`M${p} ${h[0].y}V${h.at(-1).y}`),...E)}var Fe=(e,a,n,i)=>t("li",{class:"wy-step",id:`wy-step-${a}`,tabIndex:-1},t("span",{class:`wy-dot${e.decided?" decided":""}`},t("span",{class:"vh"},r("ways.step",{n:a+1})),t("span",{"aria-hidden":"true"},String(a+1))),t("div",{class:"wy-told"},t("div",{class:"wy-look"},N(e.picture,g(e.head))||ke(e,i)),t("div",{class:"wy-say"},t("time",{datetime:e.day},B(e.day)),t("h4",{class:e.decided?"decided":""},g(e.head)),t("p",{},g(e.text)),ve(e.who),se(i.find,e))),n.length>0&&t("div",{class:"wy-ideas"},n)),K=null;async function yt(e){let a=e.finds.idOf(e.at||""),n=e.finds.at.get(a);if(!n||!W[a])return e.unknown(),t("div",{class:"wy-none"},t("h2",{id:"page-title",tabIndex:-1},n?g(n.title):r("error.nofind")),t("p",{},r(n?"ways.none":"error.nofind.about")),t("button",{type:"button",class:"solid",onclick:()=>n?e.pick(a):e.go("flow")},n?r("back.to",{name:g(n.title)}):r("view.flow")));let i=await te("way",{find:a}),y={...e,find:a,said:i.said},{ideas:l,steps:o,pictures:[m,b]}=i;Y.find!==a&&(Y={find:a,ideas:new Set});let w=[o[0].day.slice(0,4),o.at(-1).day.slice(0,4)],h=l.reduce((d,f)=>d+f.tries.length,0),p=i.whole&&e.finds.at.get(i.whole.find),s=l.map((d,f)=>Ye(d,f,i,y)),v=["led","ended","loose"].filter(d=>s.some(({kind:f})=>f===d)),E=()=>s.some(({row:d})=>d.getAttribute("aria-expanded")==="false"),M=t("button",{type:"button",class:"quiet wy-every",onclick:()=>{let d=E();for(let f of s)f.turn(d);S()}}),S=()=>M.replaceChildren(r(E()?"ways.open":"ways.shut")),c=t("section",{class:"wy-asked","aria-label":$(r("ways.question"))},N(m,g(i.question)),t("div",{},t("h3",{},r("ways.question")),t("p",{},g(i.question)))),x=t("section",{class:"wy-answered","aria-label":$(r("puzzle.answer"))},N(b,g(i.answer)),t("div",{},t("h3",{},r("puzzle.answer")),t("p",{class:"wy-answer"},g(i.answer)),i.known.length>0&&t("ul",{},i.known.map(d=>t("li",{},t("b",{},g(d.text)),t("span",{},B(d.day))))))),u=t("ol",{class:`wy-tree${s.length?"":" alone"}`,style:`--lanes:${Ne(s)}`},o.map((d,f)=>Fe(d,f,s.filter(({idea:T})=>T.from===f).sort((T,Z)=>(T.kind==="led")-(Z.kind==="led")||(T.idea.to||0)-(Z.idea.to||0)),y))),k=document.createElementNS(Se,"svg");k.setAttribute("aria-hidden","true"),u.prepend(k),u.addEventListener("turned",S);for(let d of[...Y.ideas])s[d]?.turn(!0);S();let O=[t("header",{class:"wy-head"},t("p",{class:"wy-what"},r(s.length?"ways.button":"ways.title")),t("h2",{id:"page-title",tabIndex:-1},g(i.title)),t("p",{class:"wy-sum"},de(ae(n)),t("span",{},w[0]===w[1]?w[0]:r("ways.years",{from:w[0],to:w[1]})),t("span",{},I(o.length,"step")),s.length>0&&[t("span",{},I(s.length,"idea")),t("span",{},I(h,"try"))]),p&&t("p",{class:"wy-whole"},r("ways.part")," ",t("button",{type:"button",class:"plain",onclick:()=>location.hash=W[p.id]?`view=ways&at=${p.name||p.id}`:`view=flow&find=${p.name||p.id}`},g(i.whole.name)))),t("div",{class:"wy-view"},c,x),t("section",{class:"wy-way","aria-label":$(r("ways.steps"))},t("h3",{class:"wy-title"},r("ways.steps")),s.length>0&&t("div",{class:"wy-press"},t("p",{class:"wy-key"},v.map(d=>t("span",{class:d},r(`ways.${d}`)))),t("p",{},r("ways.press")),M),u),i.unknown&&t("section",{class:"wy-unknown","aria-label":$(r("ways.unknown"))},t("h3",{class:"wy-title"},r("ways.unknown")),t("p",{},g(i.unknown)))].filter(Boolean);K?.disconnect();let C=0;return K=new ResizeObserver(([{contentRect:{width:d}}])=>{d&&(d!==C&&U(u.parentElement),C=d,be(u,s))}),K.observe(u),document.fonts?.ready.then(()=>u.isConnected&&(U(u.parentElement),be(u,s))),O}export{yt as ways};
