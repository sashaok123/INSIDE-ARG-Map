import{_40_c as q}from"./shared-6ace96e0.js";import{_41_b as j}from"./shared-6ace96e0.js";import"./app-6ace96e0.js";import{_26_p as B,_26_q as P}from"./app-6ace96e0.js";import"./app-6ace96e0.js";import{_12_fa as L}from"./app-6ace96e0.js";import"./app-6ace96e0.js";import{_3_u as d}from"./app-6ace96e0.js";import"./app-6ace96e0.js";import{_4_k as F,_4_q as k,_4_w as b}from"./app-6ace96e0.js";import{_15_g as W}from"./app-6ace96e0.js";var H={hall:{glass:[333.5,629.8,364.8,52.2],circle:[789.6,629.8,364.8,52.2],acorn:[1245.6,629.8,364.8,52.2],life:[1701.6,629.8,364.8,52.2],noise:[610.7,292.7,248.1,41.4],stickers:[920.9,292.7,248.1,41.4],poem:[1231,292.7,248.1,41.4],sound:[1541.2,292.7,248.1,41.4],back:[278,797.4,287.4,78.7],title:[1514.7,797.4,570.6,78.7]},desk:{acorn:[623.7,782.3,875.2,97.7],hold:[751.2,97.8,537.5,537.5],page:[1409.2,178.7,565.8,435.5],back:[275.9,788,280.6,92.3],left:[660.5,686.5,90.9,59.3],play:[800.3,686.5,338.2,59.3],right:[1187.5,686.5,90.9,59.3]},portrait:{glass:[130.5,1021.6,310.7,57.5],circle:[518.8,1021.6,310.7,57.5],acorn:[170.7,755,274.9,55.4],life:[514.4,755,274.9,55.4],noise:[202.6,543.4,246.5,53.7],stickers:[510.8,543.4,246.5,53.7],poem:[228.6,371.4,223.5,52.3],sound:[507.9,371.4,223.5,52.3],back:[117.8,1221,246.6,83.5],title:[537,1221,326.7,83.5]},station:{hold:[211.2,153,537.5,537.5],page:[124.3,886,711.4,298.8],back:[124.8,1197.6,274.1,85.7],acorn:[422.7,1197.6,413.1,85.7],left:[173,788.5,115.5,83.4],play:[308.7,788.5,342.6,83.4],right:[671.5,788.5,115.5,83.4]}};var D=`@layer parts{#page[data-page=solved]:has(.sv-room), #page .page-solved:has(>.sv-room) {\r
  padding: 0 !important;\r
  margin: 0 !important;\r
  max-width: none !important;\r
  width: 100% !important;\r
  overflow: hidden !important;\r
}\r
#page .page-solved:has(>.sv-room) { height: 100% !important; min-height: 0 !important; display: block !important }\r
.sv-room {\r
  width: 100%;\r
  height: 100%;\r
  isolation: isolate;\r
  position: relative;\r
  overflow: hidden;\r
  color: #dfdfd4;\r
  background: #090a0a;\r
  --sv-font: 'Sofia Sans Extra Condensed Variable',sans-serif;\r
}\r
.sv-stage { position: absolute; top: 0; left: 0; transform-origin: 0 0 }\r
.sv-room .sv-frame, .sv-room .sv-strips, .sv-room .sv-lamp img {\r
  display: block; position: absolute; width: 100%; height: 100%; max-width: none; max-height: none;\r
  inset: 0; object-fit: fill; pointer-events: none; user-select: none;\r
}\r
.sv-room .sv-frame { mask-image: linear-gradient(to right, transparent, #000 9%, #000 91%, transparent) }\r
.sv-room .sv-stage [hidden] { display: none !important }\r
.sv-room .sv-stage :where(button,h2) {\r
  background: none; border: 0; box-shadow: none; color: inherit; text-transform: none;\r
  margin: 0; min-width: 0; min-height: 0; max-width: none; max-height: none;\r
  padding: 0; letter-spacing: normal; line-height: 1; border-radius: 0;\r
}\r
.sv-room .sv-stage button { cursor: pointer; touch-action: manipulation }\r
.sv-room .sv-stage button:disabled { opacity: .39; cursor: default }\r
.sv-room .sv-stage button:not(:disabled):hover:where(:not([data-selection])) { color: #fff0c3; text-shadow: 0 0 14px #ffd89066 }\r
\r
.sv-room .sv-stage button::before, .sv-room .sv-stage button::after { content: none }\r
.sv-room .sv-stage .sv-sign {\r
  display: flex; align-items: center; justify-content: center; box-sizing: border-box; position: absolute;\r
  padding-top: var(--raise); white-space: nowrap; text-align: center;\r
  font: 650 var(--size)/1.12 var(--sv-font); color: #e1e1d6;\r
}\r
.sv-room .sv-sign span { flex: none; max-width: none }\r
.sv-room .sv-sign i { font-style: normal }\r
.sv-room [data-table]:hover:where(:not([data-selection])) span, .sv-room [data-table]:focus-visible:where(:not([data-selection])) span { color: #ffe1a4 }\r
.sv-room[data-scene=portrait] .sv-stage h2.sv-sign,\r
.sv-room[data-scene=station] .sv-stage h2.sv-sign { white-space: normal; text-wrap: balance; padding-inline: 16px; line-height: .95 }\r
.sv-room .sv-board {\r
  position: absolute; box-sizing: border-box;\r
  display: grid; grid-template-rows: 60px minmax(0,1fr) 62px;\r
  gap: 5px; padding: 26px 33px; letter-spacing: 0; color: #e6e4d9;\r
  text-align: left; white-space: normal; word-break: normal;\r
}\r
.sv-room .sv-head, .sv-room .sv-foot {\r
  display: flex; align-items: center; gap: 12px; justify-content: space-between; min-width: 0;\r
  font: 620 39px/1 var(--sv-font);\r
}\r
.sv-room .sv-head strong { color: #eee9dd; font: 680 49px/1 var(--sv-font); white-space: nowrap }\r
.sv-room .sv-stage .sv-result, .sv-room .sv-stage .solve-find {\r
  display: block; text-align: left; color: #e7bf89; font: 580 36px/1.16 var(--sv-font);\r
  overflow-wrap: anywhere; text-wrap: balance; text-decoration: none;\r
}\r
.sv-room .sv-stage .solve-find { flex: 0 1 auto; min-width: 0; white-space: nowrap; text-wrap: nowrap }\r
.sv-room .sv-stage .solve-find::after { content: '  ›' }\r
.sv-room .sv-year { flex: none; color: #b5b7af; font: 530 34px/1 var(--sv-font) }\r
.sv-room .sv-words {\r
  min-height: 0; min-width: 0; display: flex; align-items: safe center;\r
  font: 485 35px/1.19 'Onest Variable',sans-serif; overflow-wrap: anywhere;\r
}\r
.sv-room .sv-words > span { max-width: 100%; padding-block: 3px; box-sizing: border-box }\r
.sv-room .sv-board[data-fit=closer] .sv-words { font-size: 32px; line-height: 1.14 }\r
.sv-room .sv-board[data-fit=narrow] .sv-words { font: 500 39px/1.14 var(--sv-font) }\r
.sv-room .sv-board[data-fit=long] .sv-words { font: 510 35px/1.13 var(--sv-font) }\r
.sv-room .sv-code { font: 640 40px/1.2 var(--sv-font); overflow-wrap: anywhere }\r
.sv-room[data-scene=station] .sv-board { grid-template-rows: 47px minmax(0,1fr) 51px; padding: 15px 29px; gap: 1px }\r
.sv-room[data-scene=station] .sv-board .sv-head strong { font-size: 41px }\r
.sv-room[data-scene=station] .sv-board .sv-words { font: 510 38px/1.14 var(--sv-font) }\r
.sv-room[data-scene=station] .sv-board[data-fit=closer] .sv-words { font-size: 36px; line-height: 1.11 }\r
.sv-room[data-scene=station] .sv-board[data-fit=narrow] .sv-words { font-size: 34px; line-height: 1.11 }\r
.sv-room[data-scene=station] .sv-board[data-fit=long] .sv-words { font-size: 32px; line-height: 1.09 }\r
.sv-room .sv-stage .sv-lamp, .sv-room .sv-paper { position: absolute }\r
.sv-room[data-scene=station] .sv-strips {\r
  clip-path: polygon(58px 14px,596px 14px,596px 251px,646px 251px,646px 266px,596px 266px,596px 547px,58px 547px,58px 360px,26px 360px,26px 346px,58px 346px,58px 172px,7px 172px,7px 157px,58px 157px);\r
}\r
.sv-room[data-scene=station] .sv-lamp img { clip-path: ellipse(43% 48% at 50% 50%) }\r
\r
.sv-room .sv-stage .sv-lamp[aria-current] img { filter: brightness(1.13) }\r
.sv-room .sv-stage .sv-lamp:focus-visible:where(:not([data-selection])) { z-index: 2 }\r
.sv-room .sv-paper { mix-blend-mode: multiply }\r
.sv-room .sv-paper canvas.solve-canvas { display: block; width: 100%; height: 100%; max-width: none; max-height: none; background: transparent; cursor: pointer }\r
.sv-room .sv-stage input[type=range] { position: absolute; margin: 0; opacity: 0; cursor: ew-resize; accent-color: #b76630; z-index: 1 }\r
.sv-room .sv-stage input[type=range]:is(:focus-visible:where(:not([data-selection])),:active) { opacity: 1 }\r
}`;L("solved-place",D);var M={glass:["Three windows","Три окна","Tre vinduer"],circle:["Braille","Брайль","Punktskrift"],acorn:["The acorn","Жёлудь","Agernet"],life:["Game of Life","«Жизнь»","Liv"],noise:["Six colours","Шесть цветов","Seks farver"],stickers:["Nine backgrounds","Девять фонов","Ni baggrunde"],poem:["The poem","Стихотворение","Digtet"],sound:["Image in sound","Картинка в звуке","Billede i lyd"],archive:["Archive","Архив","Arkiv"],hall:["All tables","Весь зал","Alle borde"]},N=c=>M[c][F()],S=c=>W["solved-"+c],I={ink:"#151512",soft:"#484536",faint:"#736E5F",edge:"#726E66",accent:"#952D1E",raised:"#FAF6E6",on:"#FFFBE8",link0:"#182924",link1:"#7B305F",link2:"#B63620",barless:"#ADA898",solved:"#286136",open:"#826105","ch-inside":"#184B74"};function y(c,[t,v,l,o]){Object.assign(c.style,{left:t+"px",top:v+"px",width:l+"px",height:o+"px"})}function A(c,t,v,l=0){let[o,n,a,e]=t;c.classList.add("sv-sign"),c.style.setProperty("--size",v+"px"),c.style.setProperty("--raise",l+"px"),y(c,[o,n-l,a,e+l])}function K(c,t){let v=Object.keys(H.hall).filter(l=>M[l]).map(l=>{let o=b("solved."+l),n=d("button",{type:"button","data-keep":"sv-"+l,"data-table":l,"aria-label":o,title:o,onclick:()=>t(l)},d("span",{},N(l)));return c.append(n),n});return(l,o)=>{for(let n of v){let a=l[n.dataset.table],e=a[2];A(n,a,o?34:e>300?41:33,e*(o?.47:.43))}}}function V(c,t){let v=t.ends.length,l=t.items.map(s=>s.querySelector(".solve-find")),o=t.node.querySelector("header .note").textContent,n=d("strong"),a=d("button",{type:"button",class:"sv-result","aria-pressed":!1,onclick:()=>{t.stop(),h(!m)}}),e=d("div",{class:"sv-words"}),i=d("div",{class:"sv-foot"}),p=d("div",{class:"sv-board","aria-live":"polite"},d("div",{class:"sv-head"},n,a),e,i);c.append(p);let m=!1;function r(){if(!e.clientHeight)return;let s=i.querySelector(".solve-find");s&&(s.textContent=s.title,(s.scrollWidth>s.clientWidth+1||s.offsetHeight>i.clientHeight)&&(s.textContent=k(b("link.open")))),p.removeAttribute("data-fit");for(let f of["closer","narrow","long"]){if(e.scrollHeight<=e.clientHeight&&e.scrollWidth<=e.clientWidth)break;p.dataset.fit=f}}function h(s=!1){let f=t.step;m=s,a.setAttribute("aria-pressed",m);let u=k(b("solved.at",{n:f+1,all:v})),w=k(b("solved.result"));n.textContent=m?w:u,a.textContent=m?"‹ "+u:w+" ›",e.replaceChildren(m?d("span",{class:"sv-code","data-raw":""},t.scene.result):d("span",{},b("solved."+t.name+"."+(f+1))));let g=l[m?v-1:f];g&&!g.title&&(g.title=g.textContent,g.setAttribute("aria-label",g.title)),i.replaceChildren(...g?[g]:[],d("span",{class:"sv-year"},o)),r()}return{panel:p,fit:r,update:h}}function G(c,t){t.paper=I;let v=V(c,t),l=d("div",{class:"sv-paper"},t.canvas),o=t.name==="acorn"&&d("img",{class:"sv-strips",alt:"",src:S("strips")}),n=t.items.map((a,e)=>{let i=a.querySelector(".solve-step"),p=k(b("solved.at",{n:e+1,all:t.items.length}))+". "+k(b("solved."+t.name+"."+(e+1)));return i.className="sv-lamp",i.setAttribute("aria-label",p),i.title=p,i.replaceChildren(d("img",{alt:""})),i.dataset.keep="sv-step-"+e,i});return c.append(l,...n,t.back,t.play,t.next,t.bar),o&&(c.append(o),t.painted=(a,e)=>{let i=a===1&&e>.999;o.hidden=!i,t.canvas.style.opacity=i?"0":"1"}),t.changed=a=>{n.forEach((e,i)=>{e.firstElementChild.src=S(i<=a?"lamp":"dark"),i===a?e.setAttribute("aria-current","step"):e.removeAttribute("aria-current")}),v.update()},t.said=-1,t.show(0),(a,e)=>{let[i,p,m,r]=a.hold,h=t.scene.tall||1,s=Math.min(m-25,(r-44)/h);y(l,[i+(m-s)/2,p+(r-s*h)/2+10,s,s*h]),o&&y(o,e?[i-58,p-14,652,547]:[693,84,652,547]),A(t.back,a.left,e?60:50),A(t.play,a.play,e?49:44),A(t.next,a.right,e?60:50);let f=e?480:970.5,u=e?82:59;n.forEach((w,g)=>y(w,[f+(g-Math.floor(n.length/2)-.5)*u,e?699:632,u,e?76.4:55])),y(t.bar,e?[211,676,538,18]:[749,613,540,18]),y(v.panel,a.page),v.fit(),document.fonts.ready.then(v.fit)}}function lt(c,t){let v=d("img",{class:"sv-frame",alt:"",draggable:!1}),l=d("h2",{id:"page-title",tabIndex:-1},t?b("solved."+t.name):b("guide.solved")),o=d("div",{class:"sv-stage"},v,l),n=d("section",{class:"sv-room","aria-label":b("guide.solved")},o),a=r=>{c.turn(r),j("solved",{at:r})},e=t?G(o,t):K(o,a),i=q(()=>t?a(""):c.go("more"),N(t?"hall":"archive"));i.className="sv-back",o.append(i),t&&n.addEventListener("keydown",r=>{r.target===t.bar||r.altKey||r.ctrlKey||r.metaKey||["ArrowLeft","ArrowRight","Home","End"].includes(r.key)&&(r.preventDefault(),r.key==="ArrowLeft"?t.back.click():r.key==="ArrowRight"?t.next.click():t.show(r.key==="Home"?0:t.ends.length-1))});let p,m=new ResizeObserver(()=>{if(!n.isConnected)return m.disconnect();let r=n.clientWidth,h=n.clientHeight;if(!r||!h)return;let s=r/h<1.12,f=s?t?"station":"portrait":t?"desk":"hall",u=s?Math.min(r/795,h/1182):Math.min(r/1920,h/900),w=r/2-(s?480:1200)*u,g=h/2-(s?t?717:756:450)*u;if(o.style.transform="translate("+w+"px,"+g+"px) scale("+u+")",f===p)return;p=f,n.dataset.scene=f,o.style.width=s?"960px":"2400px",o.style.height=s?"1512px":"960px",v.src=S(f);let z=H[f];A(l,t?z.acorn:z.title,s?t?39:38:t?57:52),A(i,z.back,s?43:46),e(z,s),document.fonts.ready.then(()=>{if(n.isConnected)for(let x of o.querySelectorAll(".sv-sign")){let C=x.firstElementChild||x,E=parseFloat(x.style.getPropertyValue("--size"));if(x.dataset.table&&E===33){P(x,C,{target:B(),fraction:.85});continue}let O=()=>C===x?x.scrollWidth>x.clientWidth+1||x.scrollHeight>x.clientHeight+1:C.scrollWidth>x.clientWidth-18;for(;O()&&E>29;)x.style.setProperty("--size",--E+"px")}})});return m.observe(n),n}export{lt as solveRoom};
