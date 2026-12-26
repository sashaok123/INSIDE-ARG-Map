import{_33_c as Qt}from"./shared-ac7d68f5.js";import{_34_a as Be,_34_b as ae,_34_c as Ht,_34_f as xe,_34_g as He,_34_h as Dt,_34_i as De,_34_l as Nt,_34_o as Wt,_34_p as Ut,_34_q as Gt,_34_r as _t}from"./shared-ac7d68f5.js";import{_37_b as L,_37_c as se,_37_d as Ne}from"./shared-ac7d68f5.js";import{b as be,c as ye,f as Vt,j as Ft}from"./chunk-ae0557d4.js";import{_40_b as Jt}from"./shared-ac7d68f5.js";import{_42_f as Kt,_42_l as Yt,_42_t as We}from"./shared-ac7d68f5.js";import{_21_b as Bt}from"./app-ac7d68f5.js";import{_3_a as Ie}from"./app-ac7d68f5.js";import{_8_a as ue}from"./app-ac7d68f5.js";import{_15_a as J,_15_b as qt,_15_c as me,_15_d as Re,_15_e as Q,_15_f as te,_15_g as Le,_15_h as $t,_15_i as St,_15_l as Ot,_15_m as jt,_15_p as Tt,_15_q as fe,_15_s as Pt}from"./app-ac7d68f5.js";import{_26_b as Rt,_26_c as Lt,_26_d as It}from"./app-ac7d68f5.js";import{_27_c as At,_27_e as Ct,_27_f as Mt}from"./app-ac7d68f5.js";import{_19_d as Et}from"./app-ac7d68f5.js";import{_29_a as Me,_29_b as zt}from"./app-ac7d68f5.js";import{_10_B as Ee,_10_C as Ae,_10_H as Ce,_10_I as yt,_10_J as ge,_10_n as ut,_10_na as wt,_10_q as xt,_10_qa as vt,_10_r as bt,_10_ra as kt}from"./app-ac7d68f5.js";import{_11_b as ft}from"./app-ac7d68f5.js";import{_13_m as ct}from"./app-ac7d68f5.js";import{_4_d as W,_4_e as gt,_4_k as Pe,_4_o as mt,_4_q as a}from"./app-ac7d68f5.js";import{_6_F as ht,_6_a as ee,_6_b as pt,_6_m as dt,_6_r as he,_6_t as ce}from"./app-ac7d68f5.js";import{_5_F as N,_5_h as rt,_5_l as nt,_5_p as P,_5_r as ot,_5_s as lt,_5_v as r}from"./app-ac7d68f5.js";import{_7_d as Y}from"./app-ac7d68f5.js";var wa=420,va="600px 0px",Xt=/discord(?:app)?\.com\/channels\/\d+\/\d+\/(\d{15,20})/,re=new Map,we=e=>Xt.test(e||"")?`#view=messages&at=${Xt.exec(e)[1]}`:"",Ue=e=>new URL(e).hostname.replace(/^www\./,""),_e=(e,...t)=>a("a",{href:e,target:"_blank",rel:"noopener noreferrer",class:"plain"},...t),H=lt,Ve=e=>e&&(we(e)?a("a",{href:we(e),class:"plain"},r("stickers.panel.proof")):_e(e,r("stickers.panel.proof"))),ka=(e,t)=>we(e)?a("a",{href:we(e),class:"plain"},t):_e(e,t),ie=e=>Array.isArray(e.by)?P(H(e.by)):e.by||e.who||"";function Zt({first:e,history:t}){let{steps:i,now:n,bought:s,reported:d,links:u}=t,m=i.filter(({kind:o})=>o==="photo"),h=m[0],f=i.find(({kind:o})=>o==="report"),c=o=>r("stickers.panel.person",{who:ie(o),day:N(o.day)}),l=(o,w)=>a("div",{},a("dt",{},r(`stickers.panel.${o}`)),a("dd",{},w)),y=m.filter((o,w)=>ie(o)!==ie(h)&&m.findIndex(g=>ie(g)===ie(o))===w),x=[e.link&&[e.link,e.where?H([e.where,e.where_ru,e.where_da]):r("stickers.panel.page",{site:Ue(e.link)})],...u.map(o=>[o,r("stickers.panel.page",{site:Ue(o)})])].filter(Boolean),p=[h&&l("first",c(h)),(d||f&&(!h||f.day<h.day))&&l("reported",d?H(d):c(f)),s&&l("bought",[r(s.where?"stickers.panel.bought.at":"stickers.panel.bought.by",{who:s.by,where:s.where?P(H(s.where)):"",day:N(s.day)})]),x.length>0&&l("described",x.map(([o,w],g)=>[g?", ":"",ka(o,w)])),y.length>0&&l("others",y.map(o=>a("span",{class:"sp-line"},c(o)))),n&&l("now",n.text?H(n.text):r("stickers.panel.with",{who:n.who,day:N(n.day)}))].filter(Boolean);return p.length>0&&a("dl",{class:"sp-facts"},p)}function ea(e){let t=re.get(e.i),i=t.text.length>wa,n=t.text&&a("div",{class:`body original${i?" short":""}`,"data-raw":""},Lt(t.text,t.quoted)),s=i&&a("button",{type:"button",class:"plain",onclick:()=>(n.classList.remove("short"),s.remove())},r("puzzle.whole"));return Mt({name:e.who,shown:At(e.who),when:Yt(t.when),place:Ct(e.place),body:(n||t.quoted)&&[n,s,Rt(t.text,t.quoted).map(d=>It(d,{bytes:We,open:()=>location.hash=`#view=messages&at=${e.id}`}))],media:t.files.length>0&&yt(t.files,a,We),acts:[a("a",{class:"button",href:`#view=messages&at=${e.id}`},r("talk.read")),t.link&&a("a",{class:"button",href:t.link,target:"_blank",rel:"noopener noreferrer"},r("out.open"))]})}async function Ge(e){let t=[...new Set([...e.values()].map(({i})=>i).filter(i=>!re.has(i)))];try{if(t.length)for(let i of await Kt(t))re.set(i.i,i);for(let[i,n]of e)re.has(n.i)?i.replaceChildren(ea(n)):i.remove()}catch{for(let i of e.keys())i.replaceChildren(a("p",{class:"note"},r("stickers.panel.messages.off")),a("button",{type:"button",onclick:()=>Ge(e)},r("error.again")))}}function ta({how:e,history:t},i){let{steps:n,also:s}=t,d=new Map,u=c=>{let l=a("div",{class:"sp-message"},a("p",{class:"note",role:"status"},r("proof.read")));return re.has(c.i)?l.replaceChildren(ea(c)):d.set(l,c),l},m=a("ol",{class:"sp-steps"},n.flatMap((c,l)=>{let y=l>0&&Et({date:n[l-1].day},{date:c.day});return[y&&a("li",{class:"sp-pause"},r("stickers.panel.pause",{n:y})),a("li",{},a("span",{class:"disc","aria-hidden":"true"},String(l+1)),a("div",{class:"sp-step"},a("span",{class:"sp-day"},ot(N(c.day))),a("p",{},H(c.text),c.more&&[" ",H(c.more)]),c.photo!==null&&i(c.photo),c.id?u(c):a("p",{class:"note"},_e(c.link,r("stickers.panel.open",{site:Ue(c.link)})))))].filter(Boolean)})),h=s.length>0&&a("button",{type:"button",onclick:()=>{let c=s.map(u),l=a("div",{class:"sp-messages",tabIndex:-1},a("h5",{},r("stickers.panel.also")),c);h.replaceWith(l),l.focus({preventScroll:!0}),Ge(new Map(c.filter(y=>d.has(y)).map(y=>[y,d.get(y)])))}},r("stickers.panel.also.more",{n:s.length})),f=new IntersectionObserver(c=>{c.some(({isIntersecting:l})=>l)&&(f.disconnect(),Ge(new Map([...d].filter(([l])=>m.contains(l)))))},{rootMargin:va});return d.size&&f.observe(m),[e&&a("p",{class:"sp-how"},H(e)),n.length>0&&m,h].filter(Boolean)}var za="sashaok123.github.io/INSIDE-ARG-Map",pe=Object.fromEntries(Object.entries(J).map(([e,t])=>[t,e])),X="told",ze="empty",A="",aa=(e,t)=>a("i",{class:`swatch${e?t?" lined":"":" none"}`,"aria-hidden":"true",style:e?`--paint:${e}`:""}),Fe=e=>r(e===X?"stickers.told.name":e===ze?"stickers.empty.name":Q()==="count"?`colour.count.${e}`:J[pe[e]]?`stickers.${e}`:"colour.plain",{n:e}),ve=()=>["off","symbols"].includes(Q()),de=e=>e?`--paint:${e};--paint-ink:${fe(e)}`:"",qe=e=>e?` painted${fe(e)==="#ffffff"?" deep":""}`:"",Ke=e=>e?" lined":"";function qa(){let e=new URLSearchParams(location.hash.slice(1));return e.set("colour",St(!0)),`${location.href.split("#")[0]}#${e}`}function $a(e,t){return Q()!=="off"?Tt(e,t):Object.entries(J).map(([i,n])=>({group:n,n:e.filter(s=>s.symbol===i&&!s.heard).length,colour:""}))}function Sa(e){let t=e.filter(s=>s.heard),i=e.filter(s=>!s.symbol).length,n=Q()==="symbols";return[t.length&&{group:X,n:t.length,symbol:t[0].symbol,colour:n?Le(t[0].symbol):""},i&&{group:ze,n:i,colour:n?te(ze):""}].filter(Boolean)}var ke=e=>r(J[pe[e]]?"colour.of":"colour.of.place",{sign:P(Fe(e))});function zs({cells:e,cards:t,only:i,choose:n,again:s,save:d,close:u}){let m=a("section",{class:"st-part st-paint","aria-label":r("colour")}),h=o=>(Ot(o),s()),f=e.find(o=>o.heard)?.symbol,c=o=>o===X?Le(f):te(o),l=o=>Gt(e.find(w=>w.symbol===pe[o]&&!w.heard&&w.found.length)||{n:0,found:[],symbol:pe[o]}),y=o=>a("button",{type:"button",class:"paint-dot","data-keep":`colour-${o}`,"aria-expanded":String(A===o),"aria-label":ke(o),title:ke(o),onclick:()=>(A=A===o?"":o,m.paint())},aa(c(o),o===X)),x=({group:o,n:w,colour:g})=>{let k=[pe[o]?a("span",{class:`st-mini${qe(g)}`,style:de(g)},l(o)):o===X?a("span",{class:`st-mini heard${Ke(g)}`,style:de(g)}):o===ze?a("span",{class:`st-mini empty${qe(g)}`,style:de(g)}):a("span",{class:"st-mini flat",style:`--paint:${g}`}),a("span",{},a("b",{},Fe(o)),a("span",{class:"num"},String(w)))];return a("li",{class:ve()?"sign":""},n?a("button",{type:"button",class:"st-key","data-keep":`kind-${o}`,"aria-pressed":String(i()===o),onclick:()=>n(i()===o?"":o)},k):a("span",{class:"st-key"},k),ve()&&y(o))},p=()=>{let o=te(A),w=A===X,g=Object.entries({none:"",...w?{same:me}:{},...Re}),q=()=>{let b=A;A="",m.paint(),m.querySelector(`[data-keep="colour-${b}"]`)?.focus()};return a("div",{class:"paint-pick",role:"group","aria-label":ke(A),onkeydown:b=>b.key==="Escape"&&(b.stopPropagation(),q())},a("b",{},ke(A)),a("button",{type:"button",class:"quiet paint-done","data-keep":"colour-done",onclick:q},r("colour.done")),a("div",{class:"paint-row"},g.map(([b,k])=>a("button",{type:"button",class:"paint-one","data-keep":`colour-good-${b}`,"aria-pressed":String(k===o),"aria-label":r(`colour.good.${b}`),title:r(`colour.good.${b}`),onclick:()=>h({mode:"symbols",own:{[A]:k}})},aa(k===me?te(J[f]):k,w))),a("label",{class:"paint-own"},a("input",{type:"color",value:(o===me?c(A):o)||Re.grey,"data-keep":"colour-own",onchange:b=>h({mode:"symbols",own:{[A]:b.currentTarget.value}})}),a("span",{},r("colour.own")))))};return m.paint=()=>{let o=m.contains(document.activeElement)&&document.activeElement.dataset.keep,w=$a(e,t());ve()||(A="");let g=b=>a("button",{type:"button",class:"quiet","data-keep":`colour-mode-${b}`,"aria-pressed":String(Q()===b),onclick:()=>(A="",n?.(""),h({mode:b}))},r(`colour.${b}`)),q=[...w,...n?Sa(e):[]];m.replaceChildren(a("h3",{},a("span",{},r("colour")),u&&Object.assign(wt(u),{title:""})),a("div",{class:"st-body"},a("div",{class:"st-modes",role:"group","aria-label":r("colour.what")},qt.map(g)),(n||Q()!=="off")&&a("ul",{class:`legend${ve()?"":" keys"}`,"aria-label":r(n?"colour.filter":"colour.key")},q.map(x)),A?p():a("div",{class:"st-row"},a("button",{type:"button",class:"quiet","data-keep":"colour-link",onclick:b=>ue(qa(),b.currentTarget)},r("colour.link")),d&&a("button",{type:"button",class:"quiet","data-keep":"colour-save",onclick:d},r("colour.save")),(!$t()||i?.())&&a("button",{type:"button",class:"quiet","data-keep":"colour-reset",onclick:()=>(n?.(""),jt(),s())},r("colour.reset"))))),o&&(m.querySelector(`[data-keep="${CSS.escape(o)}"]`)||m.querySelector('[data-keep="colour-link"]'))?.focus({preventScroll:!0})},m.paint(),m}var Oa={slash:e=>e.fill(new Path2D("M14.6 3h5.2L9.4 21H4.2z")),dash:e=>e.fill(new Path2D("M2.5 9.9h19v4.2h-19z")),dot:e=>(e.beginPath(),e.arc(12,12,5.2,0,7),e.fill())};function sa(e,t,i,n,s){e.save(),e.beginPath(),e.rect(t,i,n,n),e.clip(),e.fillStyle=e.strokeStyle=s,e.globalAlpha=.16,e.fillRect(t,i,n,n),e.globalAlpha=.42,e.lineWidth=n/13,e.beginPath();for(let d=-n;d<n;d+=n/4.6)e.moveTo(t+d,i+n),e.lineTo(t+d+n,i);e.stroke(),e.restore()}var ja=async e=>{let t=new Image;return t.src=e,await t.decode(),t};async function qs(e,t,i,n){let[s]=await Promise.all([ja(Nt(!0)),document.fonts.ready]),d=getComputedStyle(document.documentElement),u=(v,E,$="sans")=>`${v} ${E}px ${d.getPropertyValue(`--${$}`)}`,m=getComputedStyle(document.querySelector(".st-board, .rm")).getPropertyValue("--paper").trim(),h=104,f=8,c=48,l=156,y=c*2+ae*(h+f)-f,x=document.createElement("canvas"),p=x.getContext("2d"),o=s.naturalWidth/Ut[0],w=v=>`${P(Fe(v.group))}  ${v.n}`,g=t.filter(v=>v.colour);p.font=u(620,22);let q=[[]],b=0;for(let v of g){let E=p.measureText(w(v)).width+62;b+E>y-c*2&&(q.push([]),b=0),q.at(-1).push({...v,x:b}),b+=E}let k=l+12*(h+f)+20,O=k+(g.length?q.length*40:0)+(n?34:0)+72;x.width=y,x.height=O,p.fillStyle=W.ground,p.fillRect(0,0,y,O),p.textBaseline="middle",p.fillStyle=W.ink,p.font=u(750,48,"head"),p.fillText(P(r("colour.picture")),c,58),p.fillStyle=W.soft,p.font=u(400,22),p.fillText(i,c,104);for(let{n:v,symbol:E,heard:$,paint:z,many:M,face:V}of e){let F=(v-1)%ae,T=c+F*(h+f),j=l+Math.floor((v-1)/ae)*(h+f),K=E&&!$,B=z?fe(z):"#000000",S=V,st=B==="#ffffff";if(v<=ae&&(p.fillStyle=W.soft,p.textAlign="center",p.font=u(700,24,"head"),p.fillText("ABCDEFGHI"[F],T+h/2,l-18)),K){if(p.fillStyle=m,p.fillRect(T,j,h,h),z&&(p.fillStyle=z,p.fillRect(T,j,h,h)),S){let[it,ya]=Wt(v);z&&(p.filter=`grayscale(1) ${st?"invert(1) ":""}contrast(1.12)`,p.globalCompositeOperation=st?"screen":"multiply"),p.drawImage(s,it*o,ya*o,o,o,T,j,h,h),p.filter="none",p.globalCompositeOperation="source-over"}}else z&&$?sa(p,T,j,h,z):z&&(p.fillStyle=z,p.fillRect(T,j,h,h)),p.setLineDash($?[7,5]:[]),p.strokeStyle=$&&z?z:z?B:W.edge,p.lineWidth=$?3:1.5,p.strokeRect(T+1.5,j+1.5,h-3,h-3),p.setLineDash([]);K&&!S&&(p.save(),p.translate(T+(h-78)/2,j+(h-78)/2),p.scale(78/24,78/24),p.fillStyle=B,Oa[J[E]](p),p.restore()),p.fillStyle=K||z&&!$?B:$?W.ink:W.soft,p.textAlign="left",p.font=u(650,16),p.fillText(String(v),T+7,j+14),M>1&&(p.textAlign="right",p.fillText(`×${M}`,T+h-7,j+14),p.textAlign="left")}p.textAlign="left",p.font=u(620,22),q.forEach((v,E)=>v.forEach($=>{let z=c+$.x,M=k+20+E*40;p.fillStyle=$.colour,$.group===X?sa(p,z,M-13,26,$.colour):p.fillRect(z,M-13,26,26),p.fillStyle=W.ink,p.fillText(w($),z+36,M+1)}));let C=new Date().toISOString().slice(0,10);p.fillStyle=W.soft,p.font=u(400,20),n&&p.fillText(n,c,O-72),p.fillText(P(N(C)),c,O-34),p.textAlign="right",p.fillText(za,y-c,O-34);let D=await new Promise(v=>x.toBlob(v,"image/png")),R=URL.createObjectURL(D);a("a",{href:R,download:`inside-arg-stickers-${C}.png`}).click(),setTimeout(()=>URL.revokeObjectURL(R),1e4)}var Ye={"002":{photo:"large/discord_raezores_2020-07-11_2",size:[1276,1427],quad:[[321.1,381.4],[982.4,370.5],[990.7,987.9],[260.7,987.9]],light:1.36},"003":{photo:"flow/sticker_003",size:[380,383],quad:[[73.7,76.6],[288.7,78.1],[304.2,304.2],[86.2,297.6]],light:1.12},"020":{photo:"large/discord_callmekayd_2020-03-19",size:[1200,1600],quad:[[160,379.4],[1024.7,402.6],[1019.5,1249.2],[144.5,1233.7]],light:1.12},"021":{photo:"large/discord_bhkr_2025-02-04",size:[1199,1599],quad:[[159.9,452],[907.1,448.9],[928.6,1220.8],[119.9,1211.5]],light:1.09},"032":{photo:"flow/sticker_032",size:[1218,1600],quad:[[163.1,366.2],[1033.8,366.2],[1021.5,1255.4],[132.3,1258.5]],light:1.14},"037":{photo:"large/discord_annathered_2020-04-16",size:[1600,1600],quad:[[440,458.5],[1138.5,470.8],[1132.3,1169.2],[424.6,1156.9]],light:1.07},"038":{photo:"flow/sticker_038",size:[364,307],quad:[[116.2,85.4],[253.4,85.4],[247.8,226.1],[107.1,226.1]],light:1.06},"039":{photo:"large/discord_vhbalmana_2020-04-09",size:[1600,1200],quad:[[495.4,301.5],[1169.2,313.8],[1172.3,990.8],[476.9,981.5]],light:1.33},"043":{photo:"large/discord_raezores_2026-10-04",size:[332,252],quad:[[116.8,61.9],[203,83],[184.5,173.7],[94.5,153.9]],light:1.19},"047":{photo:"large/discord_raezores_2025-06-13_4",size:[563,520],quad:[[61.7,29.2],[500.2,23.8],[505.6,468.8],[61.7,467.7]],light:1.14},"053":{photo:"large/discord_tylercushing_2020-03-19",size:[1200,1600],quad:[[0,283.9],[1200.2,283.9],[1200.2,1484.1],[0,1484.1]],light:1.28},"059":{photo:"large/discord_phoenix_2019-12-15",size:[1200,1600],quad:[[320,673.8],[910.8,680],[947.7,1304.6],[289.2,1295.4]],light:1.15},"063":{photo:"large/discord_raezores_2026-08-21",size:[1206,892],quad:[[322.4,204.1],[899.9,220.3],[939.3,767.7],[317.7,749.1]],light:1.23},"065":{photo:"large/discord_raezores_2020-04-05_2",size:[138,168],quad:[[27.5,42],[123.4,44.3],[110.5,159.6],[11.6,151.5]],light:1.1},"066":{photo:"large/discord_boognish_2020-03-20",size:[1600,1200],quad:[[504.6,350.8],[1083.1,350.8],[1092.3,935.4],[498.5,938.5]],light:1.04},"072":{photo:"large/discord_colinfrick_2025-12-23",size:[1200,1600],quad:[[295.4,578.5],[864.6,566.2],[880,1135.4],[298.5,1150.8]],light:1.32},"092":{photo:"flow/sticker_092",size:[1600,1357],quad:[[600,486.2],[978.5,486.2],[993.8,880],[584.6,880]],light:1.04},"095":{photo:"large/discord_zet_2020-01-05_3",size:[1600,1200],quad:[[190.8,86.2],[1116.9,36.9],[1175.4,963.1],[166.2,1015.4]],light:1.59},"097":{photo:"large/discord_raezores_2021-03-22",size:[1200,1600],quad:[[255.4,424.6],[1061.5,424.6],[1052.3,1236.9],[243.1,1224.6]],light:1.43},"118":{photo:"large/discord_raezores_2020-11-10_2",size:[1380,1116],quad:[[347.7,201.7],[976.6,199],[974,828],[345,828]],light:1.33},"123":{photo:"large/discord_raezores_2020-06-04_2",size:[1600,1200],quad:[[566.2,400],[1070.8,403.1],[1120,904.6],[516.9,904.6]],light:1.24},"125":{photo:"large/discord_matttop94_2020-04-14",size:[1200,1600],quad:[[101.5,310.8],[1e3,292.3],[1021.5,1200],[98.5,1203.1]],light:1.95},"126":{photo:"flow/sticker_126",size:[1600,1083],quad:[[550.8,301.5],[1040,298.5],[1052.3,809.2],[547.7,806.2]],light:1.02},"132":{photo:"flow/sticker_132",size:[1576,1600],quad:[[135,183],[1414,182],[1414,1459],[134,1463]],light:1},"154":{photo:"large/discord_raezores_2020-02-07",size:[1200,1600],quad:[[258.5,581.5],[944.6,578.5],[950.8,1264.6],[264.6,1264.6]],light:1.05},"156":{photo:"flow/sticker_156",size:[1199,1600],quad:[[203.1,363.1],[996.9,344.6],[1015.4,1156.9],[169.2,1150.8]],light:1.37},"164":{photo:"flow/sticker_164",size:[1600,1330],quad:[[443.1,298.5],[1169.2,298.5],[1190.8,1033.8],[427.7,1024.6]],light:1.71},"171":{photo:"flow/sticker_171",size:[1200,1600],quad:[[40,378.5],[1083.1,347.7],[1120,1498.5],[55.4,1510.8]],light:1.27},"178":{photo:"large/discord_raezores_2022-01-29",size:[625,589],quad:[[97.4,80.5],[510.8,74.5],[526.4,496.4],[95,491.6]],light:1.12},"179":{photo:"large/discord_raezores_2022-01-29_2",size:[595,608],quad:[[71.3,76],[508.6,77.2],[516.8,511],[66.6,512.1]],light:1.11},"182":{photo:"large/discord_midmelon_2020-02-19",size:[900,1600],quad:[[126.2,486.2],[775.4,483.1],[787.7,1132.3],[123.1,1135.4]],light:1.08},"183":{photo:"large/discord_raezores_2020-08-19",size:[423,326],quad:[[120.4,54.5],[264.4,62.6],[288.8,218.8],[135,218]],light:1},"184":{photo:"large/discord_midmelon_2020-02-19_2",size:[900,1600],quad:[[101.5,560],[787.7,572.3],[803.1,1243.1],[98.5,1243.1]],light:1.12},"187":{photo:"large/discord_mistergladstone_2020-04-11_2",size:[1200,1600],quad:[[280,403.1],[886.2,403.1],[910.8,1009.2],[267.7,1021.5]],light:1.09},"193":{photo:"large/discord_pitch-bright_2020-01-16_8",size:[239,209],quad:[[65.7,31.3],[194.4,26.2],[214.6,166.8],[81.4,174.2]],light:1.05},"194":{photo:"large/discord_raezores_2023-10-12_4",size:[363,418],quad:[[121.4,153.5],[242.8,152.7],[246.8,267.7],[121.4,267.7]],light:1.08},"206":{photo:"large/discord_raezores_2020-03-24",size:[1200,1600],quad:[[267.7,363.1],[1003.1,301.5],[984.6,1027.7],[273.8,1030.8]],light:1.18},"221":{photo:"flow/sticker_221",size:[262,314],quad:[[64.6,39.2],[237.3,91.2],[190.8,272.9],[13.3,224.6]],light:1},"223":{photo:"large/discord_raezores_2026-01-04",size:[1104,1314],quad:[[181.9,449.8],[831.4,404.3],[912.2,1119.4],[146.6,1144.7]],light:1.51},"231":{photo:"flow/sticker_231",size:[730,894],quad:[[174.9,261.6],[561.2,254],[565.8,649.5],[174.9,643.4]],light:1.1},"242":{photo:"large/discord_depunked_2020-01-28_2",size:[1200,1600],quad:[[55.4,298.5],[1144.6,273.8],[1178.5,1363.1],[55.4,1403.1]],light:1.35},"245":{photo:"flow/sticker_245",size:[900,1600],quad:[[141.5,443.1],[680,424.6],[695.4,984.6],[147.7,978.5]],light:1.18},"247":{photo:"flow/sticker_247",size:[1600,908],quad:[[375.4,46.2],[1172.3,30.8],[1187.7,833.8],[363.1,840]],light:1.41},"248":{photo:"flow/sticker_248",size:[1600,1018],quad:[[427.7,178.5],[1104.6,184.6],[1113.8,876.9],[409.2,873.8]],light:1.57},"252":{photo:"large/discord_randomisedtv_2023-10-12_2",size:[374,269],quad:[[129.5,77.7],[251.7,75.5],[241.7,197.1],[114.4,197.8]],light:1.06},"258":{photo:"large/discord_silverfish_2020-04-04",size:[1200,1600],quad:[[196.9,553.8],[960,516.9],[1015.4,1273.8],[249.2,1323.1]],light:1.15},"263":{photo:"flow/sticker_263",size:[1200,530],quad:[[470.8,115.4],[786.9,131.5],[777.7,445.4],[463.8,440.8]],light:1.25},"267":{photo:"large/discord_faded-echo_2020-04-13",size:[1200,1600],quad:[[273.8,572.3],[1046.2,532.3],[1043.1,1320],[255.4,1329.2]],light:1.47},"282":{photo:"large/discord_raezores_2020-07-04",size:[1057,1225],quad:[[150.8,183.8],[881.1,193.2],[892.8,925.8],[134.3,925.8]],light:1.18},"296":{photo:"large/discord_raezores_2020-08-16_2",size:[750,1e3],quad:[[203.8,409.6],[498.1,409.6],[498.1,700],[207.7,703.8]],light:1.08},"300":{photo:"flow/sticker_300",size:[1206,698],quad:[[567,381],[770,366],[802,556],[580,574]],light:1.06},"306":{photo:"large/discord_dragonslayer875_2020-02-26",size:[750,843],quad:[[3.2,76.2],[620.9,81.1],[612.8,768.4],[0,778.2]],light:1.32},"312":{photo:"flow/sticker_312",size:[395,382],quad:[[12.9,8.4],[357.8,6.8],[365.4,357],[16,357]],light:1.25},"317":{photo:"large/discord_colinfrick_2025-12-24",size:[1179,1564],quad:[[351.9,604.5],[351.9,917.3],[30.1,911.3],[33.1,595.5]],light:1.08},"324":{photo:"large/discord_raezores_2020-05-29_2",size:[1200,1600],quad:[[40,172.3],[1160,190.8],[1147.7,1273.8],[52.3,1292.3]],light:1.29},"328":{photo:"flow/sticker_328",size:[1243,1600],quad:[[113.8,304.6],[1116.9,283.1],[1129.2,1304.6],[120,1292.3]],light:1.09},"333":{photo:"large/discord_raezores_2021-09-01",size:[333,274],quad:[[90.3,55.7],[242.7,56.4],[247.2,206.2],[85.8,206.8]],light:1.05},"334":{photo:"large/discord_midway23_2020-04-13",size:[1600,1600],quad:[[418.5,501.5],[1083.1,516.9],[1156.9,1184.6],[446.2,1224.6]],light:1.24},"336":{photo:"large/discord_deleted-user_2020-06-03",size:[500,500],quad:[[30.8,22.1],[473.1,24],[478.8,470.2],[15.4,483.7]],light:1.12},"338":{photo:"large/discord_raezores_2020-06-05_2",size:[1600,1200],quad:[[486.2,298.5],[1120,286.2],[1138.5,935.4],[476.9,935.4]],light:1.09},"339":{photo:"large/discord_raezores_2020-08-12",size:[994,1226],quad:[[226.3,301.8],[759.2,301.8],[771,844.1],[214.6,841.7]],light:1.06},"343":{photo:"large/discord_raezores_2020-03-18",size:[1200,1600],quad:[[172.3,276.9],[1064.6,292.3],[1049.2,1172.3],[163.1,1166.2]],light:1.08},"347":{photo:"flow/sticker_347",size:[288,453],quad:[[18.3,91.5],[265.7,89.7],[268.3,338],[14.8,339.8]],light:1.13},"354":{photo:"large/discord_scenicstump_2020-05-09_2",size:[900,1600],quad:[[116.9,421.5],[741.5,427.7],[732.3,1043.1],[116.9,1036.9]],light:1.15},"362":{photo:"large/discord_slimjim_2020-06-19",size:[1600,778],quad:[[623.3,443.3],[853.2,440],[859.9,673.3],[613.3,673.3]],light:1.13},"364":{photo:"large/discord_coney_2022-04-11_4",size:[430,513],quad:[[74,141.1],[324.6,138.1],[338.4,392.6],[67.1,399.5]],light:1.38},"366":{photo:"large/discord_raezores_2020-06-18",size:[1200,1600],quad:[[243.1,492.3],[960,486.2],[1015.4,1246.2],[178.5,1240]],light:1.33},"375":{photo:"flow/sticker_375",size:[1600,1303],quad:[[261.5,83.1],[1316.9,92.3],[1387.7,1175.4],[187.7,1181.5]],light:1.08},"384":{photo:"large/discord_raezores_2020-05-09",size:[750,1334],quad:[[164.2,418.2],[623.4,413],[626,869.7],[156.5,885.1]],light:1},"393":{photo:"flow/sticker_393",size:[816,823],quad:[[118.7,118.7],[710.6,117.1],[710.6,715.4],[107.6,709]],light:1.05},"402":{photo:"large/discord_otanim_2021-07-23",size:[1600,1200],quad:[[455.4,436.9],[975.4,430.8],[1049.2,953.8],[409.2,972.3]],light:1.08},"405":{photo:"flow/sticker_405",size:[1199,1600],quad:[[218.5,452.3],[941.5,433.8],[941.5,1150.8],[233.8,1135.4]],light:1.41},"413":{photo:"large/discord_raezores_2021-12-10",size:[535,584],quad:[[108.9,112.3],[426.8,125.8],[421.2,447],[74.1,456]],light:1.17},"436":{photo:"large/discord_raezores_2024-06-23",size:[462,451],quad:[[74.6,52.4],[378.5,60.4],[379.4,353.6],[74.6,355.4]],light:1},"444":{photo:"large/discord_raezores_2025-03-23",size:[664,567],quad:[[121.3,120],[569.5,143],[561.8,435.4],[77.9,425.2]],light:1.12},"445":{photo:"flow/sticker_445",size:[1600,1200],quad:[[673.8,609.2],[996.9,618.5],[1027.7,956.9],[643.1,950.8]],light:1.06},"449":{photo:"large/discord_telemon_2024-08-02_2",size:[1585,1600],quad:[[212.3,169.2],[1372.3,169.2],[1360,1307.7],[221.5,1304.6]],light:1.29},"450":{photo:"large/discord_kshpoople_2022-04-21",size:[1200,1600],quad:[[230.8,741.5],[843.1,760],[843.1,1366.2],[206.2,1350.8]],light:1.26},"469":{photo:"large/discord_thescentofpaper_2021-01-11",size:[1600,900],quad:[[566.2,295.4],[852.3,292.3],[880,541.5],[547.7,560]],light:1.14},"470":{photo:"large/discord_raezores_2025-06-13",size:[750,996],quad:[[275.8,457.8],[478.8,452],[490.3,657],[272,660.8]],light:1.05},"475":{photo:"large/discord_greatwhiteheist_2021-01-30",size:[1200,1600],quad:[[245.2,730.4],[678.8,725.3],[686.5,1158.9],[242.6,1166.6]],light:1.09},"476":{photo:"large/discord_theninjadefuse_2025-12-23",size:[901,1600],quad:[[77.5,317.6],[777.2,364.1],[826.2,1068.9],[67.1,1087]],light:1.46},"478":{photo:"large/discord_nintendo-james_2023-06-12",size:[1553,1600],quad:[[329.2,227.7],[1326.2,310.8],[1212.3,1323.1],[113.8,1196.9]],light:1.07},"597":{photo:"large/discord_pitch-bright_2020-01-16_4",size:[306,246],quad:[[83,38.8],[260.7,62.4],[247.7,241.3],[70.6,216]],light:1}};var ia=new WeakMap,Pa=new ResizeObserver(e=>e.forEach(({target:t})=>ia.get(t)?.()));function Je(e,t){ia.set(e,t),Pa.observe(e),t()}function Ea(e,t,i){let{a:n,b:s,c:d,d:u,e:m,f:h,g:f,k:c}=be(e,t,i),l=n*m-s*u;return{a:(m-h*c)/l,b:(d*c-s)/l,c:(s*h-d*m)/l,d:(h*f-u)/l,e:(n-d*f)/l,f:(d*u-n*h)/l,g:(u*c-m*f)/l,k:(s*f-n*c)/l}}var $e=e=>Ye[e];function ra(e,t=""){let i=Number(e)===300,{photo:n,size:[s,d],quad:u,light:m}=Ye[e],[h,f]=n.split("/"),c=a("img",{src:h==="flow"?ce(f):he({key:f},h),alt:t,decoding:"async",draggable:!1,style:`width:${s}px;height:${d}px;filter:brightness(${m}) saturate(0.5)`}),l=a("span",{class:"sp-flat"},c);return Je(l,()=>{let y=l.clientWidth,x=l.clientHeight;if(!y||!x)return;if(!i){c.style.transform=ye(Ea(y,x,u));return}let p=l.getBoundingClientRect(),o=Math.min(1,y/460,x/460,y/p.width,x/p.height);c.style.left=y/2-684*o+"px",c.style.top=Math.max(x-d*o,x/2-462*o)+"px",c.style.setProperty("transform","none","important"),c.style.scale=String(o)}),l}var Aa=1500,Ca=260,Z=-1,Se=null,Oe=null,_={id:"",n:0};async function ri(e,t){Se||(Oe??=ht("stickers").then(d=>Se=d.cards?d:{cards:{},leads:{}},()=>Oe=null),await Promise.race([Oe,new Promise(d=>setTimeout(d,Aa,"late"))])==="late"&&Oe?.then(()=>Se&&t?.()));let{cards:i,leads:n}=Se||{cards:{},leads:{}},s=Object.keys(e.list).filter(d=>/^\d+$/.test(d)&&!i[d]).map(d=>[d,Ma(e,d)]);return{cards:{...Object.fromEntries(s),...i},leads:n}}var Ma=(e,t)=>({place:xt(Number(t)),symbol:e.list[t].symbol||"",state:ct(e.list[t])?"photo":"told",sure:"high",doubt:null,how:null,said:e.list[t].text,photos:[],first:{},history:{steps:[],also:[],notes:[],links:[],now:null,bought:null,reported:null}}),Ra=e=>Array.from({length:Math.floor((Ht-e)/Be)+1},(t,i)=>xe(e+i*Be));function ni({cards:e},t,i,n){let s=Object.keys(e).filter(u=>e[u].place===t.n).sort(),d=s.find(u=>e[u].photos.length)||s[0]||"";return{here:s,id:n?"":e[i]?i:d}}var La=(e,t)=>`https://raw.githubusercontent.com/${e.source.split("/").slice(-2).join("/")}/${e.commit}/${e.list[t].picture}`,la=(e,t)=>e.photos.map((i,n,s)=>({...i,name:[P(r("sticker.one",{n:t})),s.length>1&&P(r("stickers.panel.photo.n",{n:n+1,all:s.length}))].filter(Boolean).join(". "),origin:i.from||(i.origin==="GitHub list"?Ae(t):{type:"physical",part:"sticker",place:i.origin==="Discord"?null:i.origin,source:null,sure:"known",changed:null}),...i.file&&{src:ce(i.file)}})),Qe=(e,t)=>e.src||he(e,t),Ia=(e,t)=>a("button",{type:"button",class:"sp-print","aria-label":`${e[t].name}: ${P(r("picture.enlarge"))}`,onclick:()=>Ce(e,t,a)},a("img",{src:Qe(e[t],"large"),alt:e[t].name,decoding:"async"}));function na(e,t,i,n=""){let s=la(e,t),d=_t(t);if(!s.length&&i.list[t]?.picture&&s.push({src:La(i,t),name:P(r("sticker.one",{n:t})),origin:Ae(t),readable:!0,far:!0}),!s.length)return null;let u=d?Math.max(0,s.findIndex(({key:y,file:x})=>d.photo.endsWith(`/${y||x}`))):0,m=[...d?[Z]:[],...s.keys()],h=a("div",{class:"sp-big"}),f=Object.assign(a("div",{class:"sp-photo"}),{big:h}),c=$e(t);_.id!==t&&(_={id:t,n:m[0]});let l=()=>{let y=_.n===Z?u:_.n,x=s[y],p=Ve(x.link),o=[x.day&&r("stickers.panel.photo.day",{day:N(x.day)||x.day}),x.side==="back"&&r("stickers.panel.back"),x.light==="uv"&&r("stickers.panel.uv"),!x.readable&&r("stickers.panel.unreadable")].filter(Boolean),w=()=>a("p",{class:"note sp-off"},r("stickers.photo.off")," ",Dt(ut(i.commit,i.list[t].picture),r("news.picture.open"))),g=a("button",{type:"button",class:`sp-hero${_.n===Z?"":" whole"}`,"data-keep":"sticker-photo","aria-label":`${x.name}: ${P(r("picture.enlarge"))}`,onclick:()=>Ce(s,y,a)},_.n===Z?Ie(d,x.name):a("img",{src:Qe(x,"large"),alt:x.name,decoding:"async",onerror:()=>x.far&&g.replaceWith(w())}),c&&(_.n===Z||!d&&c.photo.endsWith(`/${x.key||x.file}`))&&ra(t,x.name));h.replaceChildren(g);let q=m.length>2&&a("div",{class:"sp-strip",role:"group","aria-label":r("stickers.panel.photos")},m.map((b,k)=>a("button",{type:"button","data-keep":`sticker-photo-${b}`,"aria-pressed":String(b===_.n),"aria-label":b===Z?r("stickers.panel.near"):[P(r("stickers.panel.photo.n",{n:b+1,all:s.length})),s[b].origin?.place,s[b].day&&N(s[b].day)].filter(Boolean).join(", "),onclick:()=>{_.n=b,l(),f.querySelectorAll(".sp-strip button")[k].focus({preventScroll:!0})}},b===Z?Ie(d,""):a("img",{src:Qe(s[b],"small"),alt:"",loading:"lazy",decoding:"async"}))));f.replaceChildren(...[!h.closest(".rs-glass")&&h,q,a("div",{class:"sp-from"},Ee(a("span",{}),x.origin),(o.length>0||p)&&a("p",{class:"note"},o.flatMap((b,k)=>k?[", ",b]:[b]),p&&[o.length?". ":"",p]),n&&a("p",{class:"note"},n))].filter(Boolean))};return l(),f}var oa=e=>a("ul",{class:"sp-lines"},e.map(({text:t,link:i})=>a("li",{},H(t),i&&[" ",Ve(i)]))),je=(e,...t)=>a("section",{class:`sp-part ${e}`},a("h3",{},r(`stickers.panel.${e}`)),...t);function Ba(e,{here:t,id:i},n,{sticker:s,highest:d,mine:u}){let m=[...new Set([...Ra(e.n),...t,...u?[u]:[]])].sort(),h=t.filter(l=>n[l].state==="photo"&&n[l].symbol),f=new Set(h.map(l=>n[l].symbol)),c=f.size>1?r("stickers.panel.same.differ"):h.length>2?r("stickers.panel.same.many",{n:h.length}):r(["stickers.panel.same.told","stickers.panel.same.one","stickers.panel.same.two"][h.length]);return[a("p",{class:f.size>1?"sp-differ":""},t.length?c:r("stickers.panel.deciding.about")),a("div",{class:"st-numbers",role:"group","aria-label":r("stickers.numbers")},m.map(l=>t.includes(l)?a("button",{type:"button","aria-current":l===i?"true":null,"data-keep":`number-${l}`,onclick:()=>s(l)},n[l].state!=="told"&&n[l].symbol&&De(n[l].symbol),l):a("span",{class:`${l===u?"now":""}${+l>d?" maybe":""}`.trim()},l))),m.some(l=>+l>d&&!t.includes(l))&&a("p",{class:"note"},r("stickers.panel.maybe",{n:xe(d)}))]}function Ha(e,t){let i=new URL(location.href);return dt&&t?new URL(`sticker/${e}${nt[rt()]}.html`,i.origin+i.pathname.replace(/[^/]*$/,"")).href:(i.hash=new URLSearchParams({view:"stickers",at:e}),i.href)}function Xe({name:e,back:t,prev:i,next:n,close:s,speak:d},u,...m){let h=vt({back:t,title:e,prev:i,next:n,close:s,more:d&&ee()?[Bt(d)]:[]}),f=a("aside",{class:`sp ${u}`,"aria-label":e},h,...m);h.querySelector(".where button").dataset.keep="sp-back";for(let[c,l]of[...h.querySelectorAll(".corner .sq")].slice(i?-3:-1).entries())l.dataset.keep=`sp-${i?["prev","next","close"][c]:"close"}`;return f.addEventListener("keydown",c=>c.key==="Escape"&&(c.stopPropagation(),s())),kt(f),f}var Ze=e=>a("h2",{id:"sticker-title",class:"sp-name",tabIndex:-1,"data-keep":"sticker-title"},e);function oi(e,t,i){let{live:n,mine:s,asked:d,highest:u,after:m,add:h,pick:f,near:c,sticker:l,owner:y,cards:{cards:x,leads:p}}=i,{id:o,here:w}=t,g=x[o],q=s||d,b=g?g.state:"empty",k=b==="told",O=!!e.symbol&&!e.heard,C=k&&!e.heard&&!O,D=C?"":g?.symbol||(s&&O?e.symbol:""),R=!g&&!s,v=s||o?r("sticker.one",{n:s||o}):r("stickers.panel.empty"),E=g&&na(g,o,n),$=g&&la(g,o),z=!g&&w.find(S=>x[S]?.state==="photo"),M=z&&na(x[z],z,n,r("stickers.panel.twin",{n:z})),V=D&&a("span",{class:"sp-chip"},!k&&De(D),He(D)),F=q&&(O?s||k?"new":"known":"empty"),T=!!F||!O,j=p[e.n]?.filter(S=>!g?.first.link||S.link!==g.first.link),K=a("div",{class:"sp-send"},a("p",{},a("b",{},r(F?`stickers.answer.${F}`:O?"stickers.send.again":"stickers.send.any",{n:q}))),s&&+s>u&&a("p",{class:"note"},r("stickers.high",{n:xe(u)})),a("p",{},r("stickers.send.how")),a("div",{class:"sp-acts"},a("button",{type:"button",class:"strong","data-keep":"sticker-send",onclick:()=>h("","",{kind:"sticker",number:s||o})},r(o||s?"stickers.panel.have":"stickers.panel.have.any")),a("button",{type:"button","data-keep":"sticker-link",onclick:S=>ue(Ha(q||o||bt(e.n),g),S.currentTarget)},r("card.share.link"))),a("p",{class:"note"},Qt(r("stickers.send.note")," "),r("stickers.send.only"))),B=Xe({...c,name:v},E||M?"":"void",a("div",{class:"sp-body"},E||M||a("div",{class:"sp-none"},a("b",{"aria-hidden":"true"},String(s||o||e.n)),k&&a("p",{},a("b",{},r(C?"stickers.panel.unknown":"stickers.panel.nophoto"),".")," ",C&&e.claim?r("stickers.panel.unknown.about",{symbol:P(He(e.claim))}):r("stickers.panel.nophoto.about"))),a("div",{class:"sp-words"},Ze(v),a("p",{class:"sp-mark"},V,a("span",{},r("stickers.cell",{n:e.n})),g&&b!=="photo"&&a("span",{},r(`stickers.panel.${C?"doubted":b}`))),w.length+(s?1:0)>1&&a("div",{class:"st-numbers sp-turn",role:"group","aria-label":r("stickers.panel.turn")},a("span",{class:"sp-turn-name"},r("stickers.panel.turn")),[...w,...s?[s]:[]].sort().map(S=>a("button",{type:"button","aria-current":S===(o||s)?"true":null,"data-keep":`turn-${S}`,onclick:()=>l(S)},S))),T&&K,g&&Zt(g),g?.said&&pa(g.said),g&&(g.how||g.history.steps.length>0||g.history.also.length>0)&&je("history",ta(g,S=>a("div",{class:"sp-shot"},Ee(Ia($,S),$[S].origin))),g.history.notes.length>0&&oa(g.history.notes)),je(w.length||s?"same":"deciding",...Ba(e,t,x,i)),j&&(j.length>0||!w.length&&!p[e.n].length)&&je("leads",j.length?oa(j):a("p",{},r("stickers.panel.leads.none"))),R&&a("div",{class:"sp-owner"},a("p",{},r("stickers.owner.about")),y()),g&&(g.doubt||["medium","low"].includes(g.sure))&&je("doubt",a("p",{},g.doubt?H(g.doubt):r(`stickers.panel.sure.${g.sure}`))),m.length>0&&a("div",{class:"sp-after"},m),a("p",{class:"sp-piece"},r("stickers.piece",{letter:e.letter})," ",a("button",{type:"button",class:"plain",onclick:()=>f("sticker_backgrounds")},r("stickers.piece.how"))),!T&&K)));return B.dataset.sticker=q||o,B.big=(E||M)?.big,B.paint=S=>{V&&(V.className=`sp-chip${k?` told${Ke(S)}`:qe(S)}`,V.style.cssText=de(S))},B}var li=(e,t)=>Xe({...e,prev:null,next:null,name:r("stickers.missing")},"missing",Ze(r("stickers.missing")),...t);function pi(e,t,i){let n=t.list[e],s=r("sticker.one",{n:e});return Xe({...i,prev:null,next:null,name:s},"void",Ze(s),a("p",{class:"sp-mark"},a("span",{},r(`stickers.list.${n.state}`))),pa(n.text))}function pa(e){let t=a("div",{class:"body","data-raw":""},ft(e));if(e.length<=Ca)return t;t.classList.add("cut");let i=a("button",{type:"button",class:"plain",onclick:()=>(t.classList.remove("cut"),i.remove())},r("news.all"));return a("div",{},t,i)}var di=e=>document.getElementById("sticker-title")?.focus({preventScroll:!0,...e===!1&&{focusVisible:!1}});var da={size:[1017,568],print:[50.4,70.5],columns:18,rim:.015,prints:[[[.659,2.682],[5.665,2.878],[5.552,15.248],[.543,15.035]],[[6.206,3.054],[11.101,3.164],[11.16,15.495],[6.257,15.395]],[[11.709,3.239],[16.583,3.558],[16.601,15.853],[11.713,15.546]],[[17.209,3.74],[22.071,3.551],[22.302,15.891],[17.434,16.095]],[[22.607,4.023],[27.667,3.679],[28.019,16.006],[22.947,16.331]],[[28.085,3.993],[33.177,4.039],[33.16,16.415],[28.065,16.347]],[[33.621,4.196],[38.626,4.084],[38.832,16.424],[33.818,16.529]],[[39.108,4.09],[44.126,4.352],[44.21,16.662],[39.178,16.388]],[[44.665,4.234],[49.553,4.291],[49.652,16.64],[44.758,16.589]],[[50.05,4.456],[55.16,4.068],[55.6,16.395],[50.476,16.764]],[[55.627,4.307],[60.567,4.137],[60.746,16.5],[55.803,16.671]],[[61.123,4.294],[66.058,3.985],[66.452,16.315],[61.508,16.626]],[[66.698,4.114],[71.468,3.917],[71.966,16.213],[67.182,16.428]],[[72.167,3.979],[76.987,3.722],[77.321,16.063],[72.496,16.332]],[[77.635,3.677],[82.507,3.613],[82.861,15.932],[77.978,16.003]],[[83.069,3.3],[88.061,3.495],[88.025,15.861],[83.029,15.66]],[[88.513,2.975],[93.608,3.245],[93.664,15.582],[88.561,15.298]],[[94.164,2.874],[98.938,2.687],[99.499,14.98],[94.712,15.182]],[[.667,18.667],[5.656,18.877],[5.582,31.249],[.586,31.028]],[[6.221,19.215],[11.084,18.989],[11.382,31.333],[6.509,31.577]],[[11.627,19.267],[16.672,19.513],[16.543,31.893],[11.495,31.628]],[[17.14,19.529],[22.145,19.745],[22.125,32.112],[17.111,31.884]],[[22.625,19.823],[27.648,19.863],[27.827,32.221],[22.789,32.169]],[[28.187,19.994],[33.068,20.021],[33.163,32.387],[28.275,32.369]],[[33.699,20.08],[38.543,20.181],[38.699,32.534],[33.844,32.446]],[[39.066,20.254],[44.171,20.173],[44.259,32.56],[39.15,32.619]],[[44.721,20.203],[49.494,20.306],[49.629,32.66],[44.846,32.579]],[[50.169,20.184],[55.035,20.324],[55.256,32.672],[50.377,32.543]],[[55.702,20.322],[60.489,20.103],[60.777,32.462],[55.986,32.7]],[[61.017,20.058],[66.169,20.204],[66.318,32.572],[61.153,32.404]],[[66.581,19.883],[71.589,20.133],[71.509,32.509],[66.497,32.251]],[[72.206,19.693],[76.946,19.992],[77.006,32.342],[72.257,32.063]],[[77.617,19.789],[82.525,19.485],[83.087,31.829],[78.168,32.136]],[[83.137,19.34],[87.992,19.438],[88.108,31.804],[83.246,31.715]],[[88.674,19.121],[93.441,19.081],[93.809,31.43],[89.032,31.486]],[[94.209,18.79],[98.891,18.752],[99.041,31.118],[94.356,31.177]],[[.673,34.757],[5.649,34.77],[5.735,47.165],[.751,47.144]],[[6.185,34.964],[11.123,35.222],[11.138,47.613],[6.186,47.356]],[[11.633,35.25],[16.666,35.514],[16.577,47.907],[11.539,47.625]],[[17.223,35.52],[22.056,35.736],[22.095,48.12],[17.251,47.922]],[[22.646,35.88],[27.626,35.789],[27.73,48.18],[22.746,48.262]],[[28.15,36.031],[33.108,35.968],[33.293,48.361],[28.324,48.423]],[[33.63,36.126],[38.616,36.119],[38.867,48.52],[33.867,48.521]],[[39.216,36.071],[44.013,36.338],[43.968,48.716],[39.165,48.467]],[[44.628,36.408],[49.591,36.083],[50.017,48.474],[45.042,48.796]],[[50.194,36.201],[55.009,36.291],[55.03,48.669],[50.213,48.597]],[[55.555,36.137],[60.643,36.275],[60.745,48.674],[55.648,48.519]],[[61.158,35.971],[66.021,36.274],[66.164,48.663],[61.288,48.368]],[[66.673,35.847],[71.493,36.15],[71.458,48.529],[66.632,48.237]],[[72,35.905],[77.16,35.763],[77.528,48.168],[72.357,48.288]],[[77.672,35.753],[82.468,35.503],[82.716,47.879],[77.916,48.144]],[[83.015,35.549],[88.118,35.213],[88.559,47.606],[83.446,47.926]],[[88.474,35.032],[93.648,35.153],[93.969,47.558],[88.779,47.416]],[[94.144,34.729],[98.958,34.798],[99.101,47.18],[94.281,47.124]],[[.679,50.845],[5.643,50.665],[5.882,63.094],[.909,63.27]],[[6.131,50.955],[11.182,51.214],[11.072,63.619],[6.018,63.337]],[[11.715,51.214],[16.577,51.531],[16.493,63.936],[11.622,63.634]],[[17.124,51.598],[22.162,51.642],[22.345,64.092],[17.293,64.03]],[[22.601,51.779],[27.673,51.872],[27.718,64.292],[22.639,64.176]],[[28.118,52.132],[33.142,51.85],[33.512,64.28],[28.475,64.552]],[[33.58,52.249],[38.668,51.979],[38.903,64.383],[33.812,64.631]],[[39.145,52.209],[44.087,52.185],[44.265,64.605],[39.316,64.63]],[[44.563,52.308],[49.661,52.167],[50.037,64.618],[44.925,64.741]],[[50.148,52.341],[55.058,52.133],[55.31,64.538],[50.394,64.75]],[[55.66,52.318],[60.532,52.075],[60.929,64.5],[56.047,64.75]],[[61.034,52.086],[66.15,52.142],[66.201,64.549],[61.082,64.475]],[[66.623,52.007],[71.546,51.975],[71.775,64.394],[66.845,64.428]],[[72.052,51.819],[77.105,51.833],[77.458,64.281],[72.391,64.256]],[[77.531,51.76],[82.614,51.478],[82.953,63.889],[77.863,64.158]],[[83.106,51.374],[88.024,51.373],[88.337,63.801],[83.408,63.805]],[[88.552,51.23],[93.568,50.94],[93.844,63.334],[88.824,63.618]],[[94.037,50.793],[99.069,50.717],[99.378,63.137],[94.338,63.208]],[[.683,66.872],[5.639,66.621],[5.956,79.103],[.984,79.351]],[[6.211,67.111],[11.095,67.042],[11.197,79.463],[6.307,79.545]],[[11.65,67.434],[16.647,67.296],[16.897,79.765],[11.889,79.894]],[[17.203,67.575],[22.077,67.649],[22.066,80.051],[17.189,79.988]],[[22.677,67.887],[27.593,67.747],[27.808,80.192],[22.884,80.336]],[[28.113,68.047],[33.148,67.917],[33.479,80.409],[28.43,80.526]],[[33.687,68.137],[38.556,68.075],[38.688,80.497],[33.814,80.571]],[[39.178,68.12],[44.053,68.256],[44.171,80.719],[39.285,80.59]],[[44.568,68.056],[49.655,68.404],[49.53,80.816],[44.439,80.448]],[[50.132,68.156],[55.076,68.303],[55.168,80.75],[50.216,80.604]],[[55.555,68.039],[60.643,68.338],[60.791,80.829],[55.688,80.515]],[[61.022,67.925],[66.164,68.287],[66.11,80.72],[60.96,80.337]],[[66.703,68.143],[71.462,67.821],[71.912,80.274],[67.143,80.615]],[[72.182,67.893],[76.97,67.743],[77.128,80.142],[72.337,80.308]],[[77.491,67.565],[82.657,67.658],[82.856,80.115],[77.682,80.003]],[[83.138,67.425],[87.991,67.304],[88.442,79.785],[83.576,79.915]],[[88.64,67.099],[93.476,67.054],[93.665,79.476],[88.824,79.531]],[[94.07,66.688],[99.035,66.805],[99.303,79.271],[94.327,79.151]],[[.704,82.69],[5.616,82.787],[5.578,95.202],[.664,95.111]],[[6.133,83.196],[11.18,82.94],[11.488,95.419],[6.431,95.653]],[[11.64,83.392],[16.658,83.321],[16.917,95.857],[11.885,95.913]],[[17.211,83.665],[22.069,83.542],[22.203,95.981],[17.338,96.119]],[[22.712,83.802],[27.555,83.817],[27.689,96.312],[22.835,96.313]],[[28.194,84.069],[33.062,83.879],[33.21,96.291],[28.339,96.493]],[[33.68,84.08],[38.563,84.115],[38.679,96.587],[33.786,96.56]],[[39.199,84.113],[44.031,84.247],[44.183,96.77],[39.337,96.651]],[[44.574,84.053],[49.65,84.388],[49.597,96.841],[44.515,96.487]],[[50.111,84.086],[55.097,84.356],[55.18,96.86],[50.182,96.584]],[[55.535,84.047],[60.664,84.313],[60.616,96.741],[55.485,96.453]],[[61.213,83.985],[65.965,84.211],[65.985,96.672],[61.224,96.463]],[[66.578,83.894],[71.592,84.056],[71.848,96.59],[66.82,96.419]],[[72.082,83.903],[77.075,83.715],[77.353,96.162],[72.353,96.346]],[[77.516,83.434],[82.63,83.773],[82.755,96.279],[77.628,95.922]],[[83.203,83.518],[87.925,83.196],[88.174,95.6],[83.449,95.942]],[[88.518,83.18],[93.603,82.955],[94.016,95.43],[88.921,95.645]],[[93.993,82.783],[99.115,82.693],[99.619,95.228],[94.482,95.303]]]};var ha=`@layer parts{/* The red room of the stickers (sticker_room.js). */\r
.rm[data-room=stickers] .rm-page { font-family: var(--sans); }\r
.rs-sheet { height: 100%; }\r
.rs-sheet:not(.open) { display: grid; align-content: space-between; gap: 1em; padding: 2% 4% 1%; }\r
.rs-sheet .rs-words h2 { margin: 0; font: 800 2.7em/0.98 var(--head); text-wrap: balance; }\r
.rs-sheet:not(.open) p { margin: 0; line-height: 1.5; text-wrap: pretty; }\r
.rs-words { display: grid; gap: 0.9em; }\r
.rs-sheet .st-mine { display: grid; gap: 0.5em; margin: 0; padding: 0; border: 0; background: none; box-shadow: none; }\r
.rs-sheet .st-mine label { font-weight: 650; }\r
.rs-sheet .st-mine-row { grid-column: 1 / -1; display: flex; gap: 14px; align-items: end; }\r
.rs-sheet .st-mine input { width: 5.2em; min-height: 46px; padding: 0 4px; border: 0; border-bottom: 2px solid var(--field); border-radius: 0; background: none; color: var(--ink); font: 700 1.5em/1 var(--head); }\r
.rs-sheet .st-mine button { flex: none; white-space: nowrap; min-height: 46px; padding: 0 1.1em; border: 2px solid var(--ink); border-radius: 0; background: none; color: var(--ink); font: 650 1em/1.1 var(--sans); }\r
.rs-sheet .st-mine button:hover { background: var(--ink); color: #15110d; }\r
.rs-sheet .st-mine > span { font-size: max(15px, 0.86em); color: var(--soft); }\r
.rs-sheet .st-signs { display: flex; flex-wrap: wrap; gap: 4px 20px; margin: 0; padding: 0; list-style: none; }\r
.rs-sheet .st-signs .st-key { min-height: 44px; padding: 0; border: 0; background: none; color: var(--ink); font-size: 1em; }\r
.rs-sheet .st-signs [aria-pressed=true] b { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.2em; }\r
.rs-words .rs-hint { padding-top: 0.6em; color: var(--soft); }\r
\r
/* The lines */\r
.rm-page[data-on=lines] { container-type: inline-size; }\r
.cells.ln { position: absolute; inset: 0; display: block; }\r
.ln-hold { position: absolute; isolation: isolate; transition: scale var(--quick); }\r
.ln-paper { position: absolute; inset: 0; background-image: var(--prints); background-repeat: no-repeat; }\r
.rm[data-style=office][data-light=dark] .ln-paper::after { content: ''; position: absolute; inset: 0; background: inherit; clip-path: inset(var(--rim)); filter: brightness(var(--gain)); }\r
.ln .cell { position: absolute; inset: var(--rim, 7%); display: block; width: auto; height: auto; min-width: 0; min-height: 0; padding: 0; border: 0; border-radius: 0; background: none; rotate: var(--turn); color: #d9d0c2; line-height: 1; cursor: pointer; }\r
.ln .lit .cell { mix-blend-mode: multiply; }\r
.rm .cells.ln .cell.painted { background: color-mix(in srgb, oklch(from var(--paint) calc(l + (1 - l) * (1 - min(1, c * 9))) c h) 86%, #fff); }\r
.ln .st-face { position: absolute; inset: 0; width: auto; aspect-ratio: 1; mix-blend-mode: multiply; }\r
.rs-glass .sp-flat > svg { display: block; width: 100%; height: 100%; mix-blend-mode: multiply; }\r
.ln .st-face.drawn { display: grid; place-items: center; background: none; color: #15110d; }\r
.ln .cell-n { position: absolute; inset: 14% 0 0; display: grid; place-items: center; font: 600 clamp(12px, 1.5cqw, 17px)/1 var(--sans); letter-spacing: 0; opacity: 0.62; }\r
.rm[data-light=light] .ln .cell-n { color: #fff; opacity: 1; font-weight: 700; text-shadow: 0 0 5px rgb(0 0 0 / 0.75), 0 0 2px rgb(0 0 0 / 0.6); }\r
.ln .lit .cell-n, .ln .cell-many, .ln .pin { display: none; }\r
.ln .cell.heard { outline: 1.5px dashed rgb(255 240 215 / 0.5); outline-offset: -3px; }\r
.ln-hold:is(:hover, :focus-within) { z-index: 3; scale: 1.5; }\r
.ln-hold:has([aria-current]) { z-index: 2; scale: 1.28; }\r
.ln-hold:not(.bent):has([aria-current])::after { content: ""; position: absolute; inset: 5%; rotate: var(--turn); outline: 3px solid #fff; box-shadow: 0 0 26px 8px rgb(255 225 215 / 0.55); pointer-events: none; }\r
.ln .cell:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }\r
.ln .cell.dim { opacity: 0.12; }\r
.ln-hold:has(.dim) .ln-paper { opacity: 0.25; }\r
\r
/* The plates */\r
.rm-page[data-on^=plate] { display: grid; }\r
\r
.rm[data-room=stickers] .pl-turn svg { width: 34px; height: 34px; fill: none; stroke: currentColor; stroke-width: 6; }\r
\r
/* The opened sticker: large on the sheet, the rest follows below */\r
.rs-sheet.open { overflow: hidden auto; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: rgb(255 240 215 / 0.4) transparent; mask: linear-gradient(#000 calc(100% - 44px), transparent); }\r
.rs-sheet .sp { --pad: 14px; position: static; height: auto; padding: 0 14px 64px; overflow: visible; background: none; box-shadow: none; container: none; font-size: 17px; }\r
.rs-sheet .sp > .fix { display: none; }\r
.rs-sheet .sp .sp-body { display: block; padding: 0; }\r
.rs-sheet .sp .sp-photo { position: static; margin: 0; }\r
.rs-sheet .sp .sp-hero { --tall: min(calc(var(--h) * 0.56), calc(var(--h) - 250px)); height: var(--tall); background: none; }\r
.rs-sheet .sp .sp-words { margin-top: 14px; }\r
.rs-sheet .sp .sp-send .strong { display: none; }\r
.rm .cells.ln .st-face:not(.drawn) { filter: grayscale(1) brightness(1.2) contrast(1.15); }\r
.rm .cells.ln .painted.deep > .st-face:not(.drawn) { filter: grayscale(1) invert(1) contrast(1.12); }\r
.rm[data-light=light] .ln-hold:not(.lit) .cell:not(.lined) { background: rgb(52 50 48 / 0.5); }\r
.rs-sheet .st-paint { padding: 24px 14px; border: 0; background: none; box-shadow: none; }\r
.rs-sheet .st-paint > :first-child { background: none; font-size: 1.5em; }\r
.rs-sheet .st-paint > :first-child button { display: none; }\r
@property --rs-up { syntax: '<length>'; inherits: false; initial-value: 0px; }\r
@keyframes rs-up { to { --rs-up: 30px; } }\r
.rs-doors, .rs-keys > button, .sp-flat { display: none; }\r
.rs-keys { display: contents; }\r
\r
/* A place whose lines go into the depth: the button is bent on its four corners */\r
.ln-bend { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\r
.lit > .ln-bend:not(.ln-mark) { mix-blend-mode: multiply; }\r
.ln-mark { outline: 3px solid #fff; box-shadow: 0 0 26px 8px rgb(255 225 215 / 0.55); pointer-events: none; }\r
\r
/* ---- The place: the slide, the wall below it and the lines that go into the depth ---- */\r
@property --rs-down { syntax: '<length>'; inherits: false; initial-value: 0px; }\r
@keyframes rs-both { to { --rs-up: 30px; --rs-down: 40px; } }\r
.rm[data-room=stickers][data-style=place] {\r
  --lamp: linear-gradient(80deg, #86504a, #cf9087);\r
  --lit: grayscale(0.5) sepia(0.6) hue-rotate(-40deg) saturate(1.5) brightness(0.72);\r
  .ln .cell-n { inset: 12% 0 0; font: 700 max(17px, 1.9cqw)/1 var(--head); color: #e8cfc6; opacity: 0.72; }\r
  .ln-hold:not(.lit):hover .cell-n { color: #fff; opacity: 1; }\r
  .ln .cell { overflow: hidden; }\r
  .ln .painted { background: color-mix(in oklab, var(--paint) 52%, oklch(from var(--paint) calc(l + (1 - l) * (1 - min(1, c * 9))) c h)) !important; }\r
  .ln .cell.lined { opacity: 0.8; }\r
  .ln-hold:has([aria-current]) { scale: 1.16; }\r
  .rm-lay[data-way=paint] { --ink: #f8e6df; --soft: #e2c6bd; --faint: #d8bab0; }\r
  .pl { color: #f8e6df; text-wrap: balance; }\r
  .rm-page[data-on^=plate-] .pl { font: 750 clamp(17px, calc(var(--h) * 0.48), 26px)/1 var(--head); }\r
\r
  .rs-sheet { padding: 0; }\r
  .rs-sheet:not(.open) { align-content: center; gap: 0.45em; padding: 1% 5% 1% 6%; }\r
  .rs-sheet:not(.open) p { line-height: 1.42; }\r
  .rs-sheet .rs-words { gap: 0.4em; }\r
  .rs-sheet .rs-words h2 { font-size: 2.4em; }\r
  .rs-words .rs-hint { padding: 0; }\r
  .rs-doors { display: block; }\r
  .rs-doors button { min-height: 32px; font-weight: 650; }\r
\r
  .rs-wall { display: grid; align-content: space-between; height: 100%; padding-bottom: 10px; color: var(--ink); line-height: 1.35; }\r
  .rs-wall .st-signs { display: flex; flex-wrap: wrap; gap: 0 1.5em; margin: 0; padding: 0; list-style: none; }\r
  .rs-wall .st-signs .st-key { min-height: 34px; padding: 0; gap: 8px; border: 0; background: none; color: var(--ink); font-size: 1em; }\r
  .rs-wall .st-signs .st-mini { width: 1.5em; height: 1.5em; }\r
  :is(.st-mini, .sp-chip) { filter: brightness(0.86); }\r
  .rs-wall .st-signs [aria-pressed=true] { box-shadow: none; }\r
  .rs-wall .st-signs [aria-pressed=true] b { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.2em; }\r
  .rs-wall .st-signs .st-key:hover b { text-decoration: underline; text-underline-offset: 0.2em; }\r
  .rs-wall.painting { align-content: start; }\r
  .rs-wall.painting .rs-keys { display: none; }\r
  .rs-wall .st-mine { display: grid; grid-template-columns: minmax(0, max-content) auto; justify-content: start; align-items: center; gap: 0.15em 0.9em; margin: 0; padding: 0; border: 0; background: none; box-shadow: none; }\r
  .rs-wall .st-mine label { font-size: 1em; font-weight: 650; line-height: 1.15; text-wrap: balance; }\r
  .rs-wall .st-mine-row { grid-column: auto; display: flex; gap: 0.8em; align-items: center; }\r
  .rs-wall .st-mine input { flex: none; width: 4.2em; height: 2em; min-height: 40px; padding: 0 4px; border: 0; border-bottom: 2px solid var(--field); border-radius: 0; background: rgb(0 0 0 / 0.28); color: var(--ink); font: 700 1.4em/1 var(--head); text-align: center; }\r
  .rs-wall .st-mine button { flex: none; min-height: 40px; padding: 0 1em; border: 1.5px solid var(--edge); border-radius: 0; background: none; color: var(--ink); font: 650 1em/1.1 var(--sans); white-space: nowrap; }\r
  .rs-wall .st-mine button:hover { background: rgb(255 225 215 / 0.16); }\r
  .rs-wall .st-mine > span { grid-column: 1 / -1; font-size: max(15px, 0.86em); color: var(--soft); }\r
\r
  .rs-wall.named { padding-top: 3px; display: flex; flex-wrap: wrap; align-content: start; align-items: center; gap: 0.35em 1.1em; }\r
  .rs-wall .sp-name { order: -2; margin: 0; font: 800 2.7em/1 var(--head); outline: none; }\r
  .rs-wall .sp-name:focus-visible { outline: 2px solid var(--ink); outline-offset: 4px; }\r
  .rs-wall .sp-mark { flex: 1 0 100%; margin: 0; }\r
  .rs-wall .sp-turn { flex: 1 0 100%; margin: 0; }\r
  .rs-wall .sp-turn > button { min-height: 34px; border-radius: 0; background: none; color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); font-size: 1.25em; }\r
  .rs-wall .sp-turn > button:hover { background: rgb(255 225 215 / 0.16); }\r
  .rs-wall .sp-turn > button[aria-current] { outline: 0; box-shadow: inset 0 0 0 2.5px var(--ink); }\r
  .rs-more { order: -1; min-height: 34px; margin-left: auto; padding: 0 1em; border: 1.5px solid var(--edge); border-radius: 0; background: none; color: var(--ink); font: 650 1em/1.1 var(--sans); }\r
  .rs-more:hover { background: rgb(255 225 215 / 0.16); }\r
\r
  .rs-sheet.open { --rs-down: 40px; mask: linear-gradient(transparent, #000 var(--rs-up), #000 calc(100% - var(--rs-down)), transparent); animation: rs-both linear both; animation-timeline: scroll(self); animation-range: 0 40px; }\r
  .rs-sheet.open.print { --rs-down: 0px; }\r
  .rs-sheet .sp { padding: 12px 26px 60px; }\r
  .rs-sheet .sp > .sp-name { margin-top: 0; font-size: 2.4em; line-height: 1; }\r
  .rs-sheet .st-modes .quiet { min-height: 34px; padding: 0 0.7em; border: 1px solid var(--line); border-radius: 0; }\r
  .rs-sheet .st-modes [aria-pressed=true] { box-shadow: inset 0 0 0 2px var(--ink); }\r
  .rs-sheet .st-row .quiet { border-radius: 0; }\r
  .rs-sheet .sp:has(.sp-big) { padding-top: 0; }\r
  .rs-sheet .sp :is(.sp-strip, .sp-from) { padding-inline: 0; }\r
  .rs-sheet .sp .sp-strip { flex-wrap: wrap; overflow: visible; padding-top: 14px; }\r
  .rs-sheet .sp .sp-big { height: var(--h); margin-inline: -26px; }\r
  .rs-sheet .sp .sp-hero { --tall: calc(var(--h) - 16px); height: var(--h); isolation: isolate; background: none; }\r
  .sp-hero:has(.sp-flat) > :not(.sp-flat) { display: none; }\r
  .sp-hero .sp-flat { position: relative; display: block; width: var(--tall); height: var(--tall); overflow: hidden; background: var(--lamp); }\r
  .sp-hero .sp-flat > img { position: absolute; left: 0; top: 0; max-width: none; transform-origin: 0 0; mix-blend-mode: multiply; }\r
  .sp-hero > img { width: 100%; height: 100%; max-width: none; padding: 8px; object-fit: contain; }\r
  :is(.sp-hero > img, .sp-near, .sp-strip img, .sp-print img, .rs-sheet .msg img) { filter: var(--lit); }\r
  .sp-hero:focus-visible { outline: 3px solid #fff; outline-offset: -4px; }\r
  .rs-sheet .sp-none { display: block; min-height: 0; margin: 0; padding: 0; background: none; color: inherit; text-align: left; }\r
  .rs-sheet .sp-none > b, .rs-sheet .sp-none:not(:has(p)) { display: none; }\r
  .rs-sheet .sp-none p { max-width: none; text-wrap: pretty; }\r
  .rs-sheet .sp :is(.sp-send, .sp-part.doubt) { padding: 14px 0 0; outline: 0; border-top: 1px solid var(--rule); background: none; }\r
  .rs-sheet .sp .sp-body:not(:has(.sp-photo)) .sp-send { padding-top: 0; border-top: 0; }\r
  .rs-sheet .sp :is(.st-numbers > *, .sp-acts button, .st-holes .have) { border-radius: 0; background: none; color: var(--ink); box-shadow: inset 0 0 0 1px var(--line); }\r
  .rs-sheet .sp :is(.st-numbers > button, .sp-acts button, .st-holes .have):hover { background: rgb(255 225 215 / 0.16); }\r
  .rs-sheet .st-paint { padding: 14px 26px 60px; }\r
  .rs-sheet .st-paint > h3 { min-height: 0; padding: 0 0 8px; }\r
  .rs-sheet :is(.disc, .cell-many, .st-key b) { font-size: 15px; }\r
  .rs-sheet .st-paint .st-body { padding: 0; }\r
}\r
@media (max-width: 1560px), (max-height: 800px) {\r
  .rm[data-room=stickers][data-style=place] {\r
    .rs-hint { display: none; }\r
    .rs-sheet .sp { padding-inline: 18px; font-size: 16px; }\r
    .rs-sheet .sp .sp-big { margin-inline: -18px; }\r
    .rs-sheet .st-paint { padding-inline: 18px; }\r
    .rs-sheet .rs-words h2 { font-size: 2.2em; }\r
    .rs-sheet:not(.open) p { line-height: 1.34; }\r
    .rs-wall.named { gap: 0.3em 1em; }\r
    .rs-wall { padding-bottom: 0; }\r
    .rs-wall .sp-name { font-size: 2.2em; }\r
    .rs-wall .rs-more { min-height: 32px; padding: 0 0.7em; }\r
    .rs-wall .sp-chip { padding-block: 2px; }\r
    .rs-wall .sp-turn { gap: 6px; }\r
    .rs-wall .sp-turn > button { min-height: 32px; }\r
    .rs-wall .st-mine { grid-template-columns: minmax(0, 1fr) max-content; gap: 0 0.7em; }\r
    .rs-wall .st-mine :is(input, button) { min-height: 34px; }\r
    .rs-wall .st-mine input { width: 3.2em; height: 34px; font-size: 1.25em; }\r
    .rs-wall .st-mine button { padding: 0 0.7em; }\r
    .rs-wall .st-mine > span { line-height: 1.25; }\r
    .rs-wall .st-signs { gap: 0 0.8em; }\r
    .rs-wall .st-signs .st-key { min-height: 25px; gap: 6px; }\r
    .pl { padding: 0 4px; line-height: 1.04; }\r
  }\r
}\r
\r
/* ---- The office: the sheet, the magnifier, the card and the tags on the desk ---- */\r
.rm[data-room=stickers][data-style=office] {\r
  .ln .cell-n { inset: 0; font: 550 max(15px, 2.6cqw)/1 var(--sans); color: #c9bca4; opacity: 1; }\r
  .ln .cell:is(.empty, .heard):not(.painted, .lined) { box-shadow: inset 0 0 0 1.5px rgb(201 188 164 / 0.3); }\r
  .ln .cell.heard { outline: 1.5px dashed rgb(222 206 178 / 0.75); outline-offset: -3px; box-shadow: none; }\r
  .ln .st-face { inset: 0; }\r
  .ln-hold:is(:hover, :focus-within) { scale: 1.22; }\r
  .ln-hold:not(.lit):hover .cell-n { color: #f3ecdf; }\r
  .ln-hold:has([aria-current]) { scale: 1; }\r
  .ln-hold:has([aria-current])::after { inset: 2%; outline: max(3px, 0.6cqw) solid #d8523c; box-shadow: none; }\r
  .ln .cell:focus-visible { outline: 3px solid #f3ecdf; outline-offset: 2px; }\r
\r
  .rm-page[data-on=glass] { mask: none; }\r
  .rs-sheet.open { mask: linear-gradient(transparent, #000 var(--rs-up), #000 calc(100% - 44px), transparent); animation: rs-up linear both; animation-timeline: scroll(self); animation-range: 0 40px; }\r
  .rs-glass { position: relative; height: 100%; isolation: isolate; }\r
  .rs-glass:not(.none) { background: var(--sheet) 0 0 / 100% 100%; }\r
  .rs-glass .sp-hero { position: absolute; inset: 0.7%; width: auto; height: auto; max-height: none; background: none; mix-blend-mode: multiply; }\r
  .rs-glass .sp-hero:has(.sp-flat) > :not(.sp-flat) { display: none; }\r
  .rs-glass .sp-hero > img { width: 100%; height: 100%; padding: 4%; object-fit: contain; }\r
  .rs-glass .sp-flat { position: absolute; inset: 0; display: block; overflow: hidden; }\r
  .rs-glass .sp-flat > img { position: absolute; left: 0; top: 0; max-width: none; transform-origin: 0 0; }\r
  .rs-glass .sp-hero:focus-visible { outline: 3px solid #98101b; outline-offset: -5px; }\r
  .rs-glass.none { display: grid; place-items: center; }\r
  .rs-glass.none > b { font: 800 calc(var(--h) * 0.5)/0.8 var(--head); color: #8d806c; }\r
\r
  .rm-lay[data-way=ink] .pl { place-content: center start; padding: 0 4% 0 0; color: var(--ink); text-align: left; }\r
  .rm-lay[data-way=ink] .pl:hover:not(:disabled) { background: none; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.2em; }\r
  .rm-lay[data-way=ink] .pl:focus-visible { outline-color: var(--ink); }\r
  .rm-lay[data-way=ink] .pl-turn .pl { place-content: center; padding: 0; }\r
  .pl-turn .pl:hover svg { stroke-width: 9; }\r
  .rm-page[data-on=strip] .pl { font-size: clamp(16px, 1.24vw, 24px); }\r
  .rs-sheet .sp-steps .disc { font-size: 15px; }\r
\r
  .rs-sheet:not(.open) { gap: 0.45em; padding: 0; overflow: hidden auto; scrollbar-width: none; }\r
  .rs-sheet .rs-words { gap: 0.5em; }\r
  .rs-sheet .rs-words h2 { font-size: 2.3em; }\r
  .rs-sheet:not(.open) p { line-height: 1.38; }\r
  .rs-hint, .st-mine button { display: none; }\r
  .rs-sheet .st-mine { grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 0.3em 0.8em; }\r
  .rs-sheet .st-mine-row { grid-column: auto; }\r
  .rs-sheet .st-mine input { width: 4.6em; min-height: 44px; border: 2px solid var(--field); text-align: center; }\r
  .rs-sheet .st-mine > span { grid-column: 1 / -1; line-height: 1.3; }\r
  .rs-keys { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0 14px; }\r
  .rs-sheet .st-signs { display: contents; }\r
  .rs-keys > button { display: block; min-height: 36px; font-weight: 650; }\r
  .rs-sheet .st-signs .st-key { gap: 6px; }\r
  .rs-doors { display: block; }\r
  .rs-doors button { min-height: 32px; font-weight: 650; }\r
\r
  .rs-sheet .sp { padding: 0 6px 44px 0; }\r
  .rs-sheet .sp > .sp-name { margin-top: 0; }\r
  .rs-sheet .sp-none { display: block; min-height: 0; margin-inline: 0; padding: 0; background: none; color: inherit; text-align: left; }\r
  .rs-sheet .sp-none p { max-width: none; text-wrap: pretty; }\r
  .rs-sheet .sp :is(.sp-send, .sp-part.doubt) { padding: 14px 0 0; outline: 0; border-top: 1px solid var(--rule); background: none; }\r
  .rs-sheet .sp :is(.st-numbers > *, .sp-acts button, .st-holes .have) { border-radius: 0; }\r
  .rs-sheet .st-holes .have { background: none; box-shadow: inset 0 0 0 1px var(--rule); }\r
  .rs-sheet .st-holes .have:hover { background: var(--ink); color: #fff; }\r
  .rs-sheet .st-paint { padding: 0 0 44px; }\r
  .rs-sheet .st-paint > h3 { min-height: 0; padding: 0 0 10px; font-size: 2em; }\r
  .rs-sheet .st-paint .st-body { padding: 0; }\r
  .rs-sheet .sp .sp-body { display: flex; flex-direction: column; }\r
  .rs-sheet .sp .sp-words { display: contents; }\r
  .rs-sheet .sp :is(.sp-name, .sp-mark, .sp-turn) { order: -2; }\r
  .rs-sheet .sp :is(.sp-photo, .sp-none) { order: -1; margin-top: 14px; }\r
  .rs-sheet .sp :is(.sp-strip, .sp-from) { padding-inline: 0; }\r
  .rs-sheet .sp-none > b, .rs-sheet .sp-none:not(:has(p)) { display: none; }\r
  .rs-sheet.open { scrollbar-color: rgb(40 28 16 / 0.5) transparent; }\r
}\r
@media (max-width: 1560px), (max-height: 800px) {\r
  .rm[data-room=stickers][data-style=office] {\r
    .rs-sheet .rs-words h2 { font-size: 2.05em; }\r
    .rs-sheet:not(.open) p { line-height: 1.3; }\r
    .rs-keys { gap: 0 6px; }\r
    .rs-sheet .st-signs .st-key { gap: 5px; min-height: 36px; }\r
    .rs-sheet .st-signs .st-mini { width: 23px; height: 23px; }\r
    .rs-sheet .st-signs .st-key b { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }\r
    .rs-sheet .st-signs .st-key[aria-pressed=true] .num { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.2em; }\r
    .rs-sheet .st-mine label { line-height: 1.15; }\r
    .rs-sheet .sp { font-size: 16px; }\r
    .rm-page[data-on=strip] .pl { padding: 0 4px; font-size: 16px; text-wrap: nowrap; }\r
    .rs-sheet .sp .sp-name { font-size: 2.7em; }\r
    .rs-sheet .sp .sp-words > * + * { margin-top: 10px; }\r
  }\r
}\r
/* The lamp stands on the left, so the sheet at the right gets light of its own. */\r
.rm[data-room=stickers][data-style=office] .cells.ln { filter: brightness(1.45) saturate(1.05); }\r
}`;var ca={size:[694,852],print:[61,61],columns:9,prints:[[7.089,5.458,-1.18],[17.81,5.458,1.01],[28.53,5.458,1.22],[39.251,5.458,-.37],[49.971,5.458,-.71],[60.692,5.458,-.97],[71.412,5.458,-1.34],[82.133,5.458,-.91],[92.853,5.458,-.95],[7.089,13.556,1.13],[17.81,13.556,-.99],[28.53,13.556,-.99],[39.251,13.556,1.37],[49.971,13.556,1.33],[60.692,13.556,-1.27],[71.412,13.556,-.57],[82.133,13.556,1.56],[92.853,13.556,-.35],[7.089,21.655,.41],[17.81,21.655,.61],[28.53,21.655,.47],[39.251,21.655,-1.42],[49.971,21.655,.71],[60.692,21.655,1],[71.412,21.655,-.17],[82.133,21.655,-.49],[92.853,21.655,.71],[7.089,29.754,1.57],[17.81,29.754,1.42],[28.53,29.754,-.96],[39.251,29.754,.83],[49.971,29.754,-.03],[60.692,29.754,1.56],[71.412,29.754,1.51],[82.133,29.754,-.05],[92.853,29.754,1.29],[7.089,37.852,1.23],[17.81,37.852,-1.24],[28.53,37.852,-.3],[39.251,37.852,1.43],[49.971,37.852,-.85],[60.692,37.852,-.2],[71.412,37.852,.41],[82.133,37.852,-.47],[92.853,37.852,.91],[7.089,45.951,-1.02],[17.81,45.951,.31],[28.53,45.951,.17],[39.251,45.951,-1.51],[49.971,45.951,.93],[60.692,45.951,.93],[71.412,45.951,1.13],[82.133,45.951,-.99],[92.853,45.951,.1],[7.089,54.049,-1.12],[17.81,54.049,.75],[28.53,54.049,.37],[39.251,54.049,1.25],[49.971,54.049,-1.16],[60.692,54.049,-.79],[71.412,54.049,-1.37],[82.133,54.049,1.37],[92.853,54.049,.46],[7.089,62.148,-1.15],[17.81,62.148,.76],[28.53,62.148,-.17],[39.251,62.148,-.31],[49.971,62.148,.9],[60.692,62.148,.74],[71.412,62.148,-.05],[82.133,62.148,-.66],[92.853,62.148,-.36],[7.089,70.246,-.36],[17.81,70.246,-1.01],[28.53,70.246,-1.05],[39.251,70.246,.19],[49.971,70.246,1.51],[60.692,70.246,.27],[71.412,70.246,-.31],[82.133,70.246,-1.5],[92.853,70.246,1.34],[7.089,78.345,-.58],[17.81,78.345,-.66],[28.53,78.345,.7],[39.251,78.345,1.22],[49.971,78.345,-1.25],[60.692,78.345,-1.37],[71.412,78.345,-.91],[82.133,78.345,1.58],[92.853,78.345,.04],[7.089,86.444,-1.27],[17.81,86.444,.48],[28.53,86.444,0],[39.251,86.444,-1.26],[49.971,86.444,-1.39],[60.692,86.444,-.41],[71.412,86.444,1.5],[82.133,86.444,-.23],[92.853,86.444,1.57],[7.089,94.542,-.4],[17.81,94.542,-.56],[28.53,94.542,-1.28],[39.251,94.542,.34],[49.971,94.542,-1.08],[60.692,94.542,1.44],[71.412,94.542,.4],[82.133,94.542,-1.53],[92.853,94.542,.38]],gain:[1.004,1.202,1.288,1.581,1.736,1.799,1.947,2.23,2.468,.98,1.129,1.249,1.342,1.647,1.747,1.942,2.053,2.179,.968,1.142,1.177,1.297,1.638,1.672,1.96,2.107,2.319,1.05,1.054,1.256,1.455,1.625,1.68,1.916,1.936,2.384,.964,1.06,1.146,1.311,1.629,1.622,2.013,2.136,2.403,1.094,1.108,1.183,1.421,1.463,1.684,2.018,2.074,2.135,1.051,1.26,1.375,1.497,1.623,1.702,2.018,1.948,2.334,1.113,1.18,1.269,1.505,1.656,1.928,1.92,2.004,2.334,1.229,1.386,1.396,1.586,1.642,1.83,2.069,2.026,2.2,1.301,1.309,1.574,1.749,1.692,1.899,2.127,2.195,2.623,1.293,1.393,1.684,1.653,1.98,1.971,2.362,2.351,2.548,1.579,1.688,1.655,1.995,2.095,2.208,2.335,2.656,2.846]};ge("sticker-room",ha);var U=5,Ua=.07,Ga="154",_a=64,Va=.67,Fa=.35,I=null,Te=Ga,ga=e=>e==="office"?ca:da,Ka=()=>Me()==="table"||Math.min(innerWidth/1885,(innerHeight-_a)/800)>=Va,ma=()=>!ee()&&innerWidth>innerHeight&&Vt("stickers")&&Ka(),Ai=()=>ga(Me()==="table"?"office":"place").columns;function et(){if(I?.style)for(let[e,t]of[["--prints","prints"],["--sheet","paper"]]){let i=Y[`${I.style}-stickers-${t}-${gt()}`];i?I.root.style.setProperty(e,`url("${new URL(i,document.baseURI)}")`):I.root.style.removeProperty(e)}}mt(et);var G=(e,t)=>`${e/t*100}%`;function Ya(e,{size:[t,i],print:[n,s]}){if(!Array.isArray(e[0]))return{left:e[0]/100*t-n/2-U,top:e[1]/100*i-s/2-U,wide:n+U*2,high:s+U*2,turn:e[2]};let d=e.map(([c,l])=>[c/100*t,l/100*i]),u=d.map(([c])=>c),m=d.map(([,c])=>c),h=Math.min(...u)-U,f=Math.min(...m)-U;return{left:h,top:f,wide:Math.max(...u)+U-h,high:Math.max(...m)+U-f,turn:0,quad:d}}function Ja({left:e,top:t,wide:i,high:n,quad:s}){let d=s.reduce((m,[h])=>m+h,0)/4,u=s.reduce((m,[,h])=>m+h,0)/4;return`;clip-path:polygon(${s.map(([m,h])=>`${G(m+Math.sign(m-d)*U-e,i)} ${G(h+Math.sign(h-u)*U-t,n)}`).join()})`}function Qa(e,t,i){let{size:[n,s],print:[d,u],prints:m,rim:h=Ua}=i,f=[],c=e.map((l,y)=>{let x=Ya(m[y],i),{left:p,top:o,wide:w,high:g,turn:q,quad:b}=x,k=l.symbol&&!l.heard,O=t.querySelector(`[data-cell="${l.n}"]`),C=b&&a("span",{class:"ln-bend"},O),D=b&&O.matches("[aria-current]")&&a("i",{class:"ln-bend ln-mark","aria-hidden":"true"});for(let R of[C,D])R&&f.push([R,x]);return a("span",{class:`ln-hold${k?" lit":""}${C?" bent":""}`,style:`left:${G(p,n)};top:${G(o,s)};width:${G(w,n)};height:${G(g,s)};--turn:${q}deg;--rim:${h*100}%`},k&&a("i",{class:"ln-paper","aria-hidden":"true",style:`background-size:${G(n,w)} ${G(s,g)};background-position:${G(p,n-w)} ${G(o,s-g)}${b?Ja(x):""};--gain:${i.gain?.[y]||1}`}),C||O,D)});return t.replaceChildren(...c),t.classList.add("ln"),Je(t,()=>{let l=t.clientWidth/n,y=t.clientHeight/s;if(l)for(let[x,{left:p,top:o,quad:w}]of f)Object.assign(x.style,{width:`${d*l}px`,height:`${u*y}px`,transform:ye(be(d*l,u*y,w.map(([g,q])=>[(g-p)*l,(q-o)*y])))})}),t}var fa=(e,t)=>e&&a("div",{class:"pl-turn"},Ne("plate-prev",r("stickers.prev"),e,"prev"),Ne("plate-next",r("stickers.next"),t,"next")),Xa=({open:e,painting:t,home:i,back:n,prev:s,next:d,ideas:u,colours:m,missing:h,have:f})=>e?[se(n,r("stickers.all")),fa(s,d)||(t?L("missing",h,r("stickers.missing.short")):L("colours",m,r("colour"))),f?L("plate-have",f.act,f.words):L("theories",u,r("theories.door"))]:[se(i,r("view.flow")),L("colours",m,r("colour")),L("missing",h,r("stickers.missing"))];function Za({open:e,painting:t,home:i,back:n,prev:s,next:d,ideas:u,colours:m,missing:h,have:f}){let c=t||!e?L("missing",h,r("stickers.missing.short")):L("colours",m,r("colour"));return e?[f?L("plate-have",f.act,f.words):L("theories",u,r("theories.door")),se(n,r("stickers.all")),fa(s,d)||c]:[L("plate-go",()=>I.root.querySelector(".st-mine").requestSubmit(),r("stickers.mine.go")),se(i,r("view.flow")),c]}function es({big:e,cell:t,example:i,sticker:n,panel:s}){if(t&&!e)return a("div",{class:"rs-glass none"},a("b",{"aria-hidden":"true"},s?.querySelector(".sp-none b")?.textContent||String(t.n)));let d=P(r("stickers.cell.open",{n:Te}));return(e||i)&&a("div",{class:"rs-glass"},e||a("button",{type:"button",class:"sp-hero","data-keep":"sticker-example","aria-label":d,title:d,onclick:()=>n(Te)},a("span",{class:"sp-flat",innerHTML:Pt(Te)})))}function ts(e){let t=a("button",{type:"button",class:"rs-more","data-keep":"sticker-more",onclick:()=>e.scrollTo({top:i()?0:e.clientHeight,behavior:Pe()?"instant":"smooth"})}),i=()=>e.scrollTop>e.clientHeight*Fa,n=()=>t.replaceChildren(r(i()?"stickers.panel.tophoto":"stickers.panel.below"));return e.addEventListener("scroll",n,{passive:!0}),e.addEventListener("click",({target:s})=>s.closest(".sp-strip button")&&e.querySelector(".sp-big")&&e.scrollTo({top:0,behavior:Pe()?"instant":"smooth"})),n(),t}function Ci({box:e,sheet:t,tools:i,doors:n,panel:s,open:d,cell:u,id:m,cells:h,grid:f,ways:c,example:l,sticker:y,close:x}){let p=a("div",{class:`rs-sheet${d?" open":""}${s?.big?" print":""}`}),o=s?.big,w=o?.parentNode,g=s?[...s.querySelectorAll(".sp-name, .sp-mark, .sp-turn")]:[],q=g[0]?.parentNode,b=o&&ts(p);$e(m)&&(Te=m);let k=({style:R})=>{let v=R==="office",E=(v?Za:Xa)(c);Qa(h,f,ga(R)),o&&!v&&w.prepend(o),v&&q?.prepend(...g),p.replaceChildren(...[t,v?!d&&i:null,!d&&n].flat().filter(Boolean));let $={on:["sheet"],node:p,fit:!d&&21},z={on:["lines"],node:f};if(!v){let T={on:["words"],node:a("div",{class:`rs-wall${g.length?" named":""}${c.painting?" painting":""}`},g.length?[g,b]:i),fit:20},j={...$,on:["slide"]};return[...g.length?[T,j]:[j,T],z,...E.map((K,B)=>({on:[`plate-${B+1}`],node:K}))]}let M=es({big:o,cell:u,example:l,sticker:y,panel:s}),[V,...F]=E;return[M&&{on:["glass"],node:M},$,{on:["strip"],node:V},...F.map((T,j)=>({on:[`plate-${j+1}`],node:T})),z]},O=document.activeElement,C=I?.root.contains(O)&&O.closest("[data-keep]")?.dataset.keep,D=O?.matches(":focus-visible");return I?I.lay(k):I=Ft("stickers",{box:e,lay:k,drawn:et}),C&&I.root.querySelector(`[data-keep="${CSS.escape(C)}"]`)?.focus({preventScroll:!0,focusVisible:D}),I.root.onclick=R=>{d&&!R.composedPath().some(v=>v.matches?.(".rm-page"))&&x()},et(),I.root}var ua=`@layer parts{/* The tab Stickers and the ideas about the signs: at the right the grid made of the real stickers, at the left the photo with the field, or what was opened. sticker_wear.js puts these rules on. */\r
body:is([data-view=stickers], [data-view=theories]) #page { background: none; --high: var(--page-high, calc(100dvh - var(--top) - var(--foot))); }\r
body[data-view=theories] #page .sheet-page { padding: 0; }\r
.sheet-page:is(.page-stickers, .page-theories) { display: block; max-width: none; padding: 0; }\r
.st-wait { max-width: 46rem; padding: var(--s6) var(--pad); display: grid; gap: var(--s4); }\r
.st-board { --rest: 212px; --cell: clamp(30px, min(calc((var(--high) - var(--rest)) / 12 - 4px), calc((100vw - 620px) / 9 - 4px)), 96px); display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: start; }\r
.theory-board { grid-template-columns: minmax(0, 1fr) var(--side); }\r
:where(.st-board, .st-cloth) p { margin: 0; }\r
\r
.sym { display: inline-block; flex: none; width: 1.4rem; height: 1.4rem; }\r
.sym svg { display: block; width: 100%; height: 100%; fill: currentColor; }\r
\r
/* ---- a box on the ground ---- */\r
.st-part { position: relative; min-width: 0; background: var(--page); box-shadow: var(--shade); }\r
.sheet-page .st-part > h3 { display: flex; align-items: center; gap: var(--s3); min-height: 44px; margin: 0; padding: 0 14px; background: var(--page2); font: 750 var(--t5)/1 var(--head); }\r
.st-part > h3 > small { margin-left: auto; font: 500 var(--t1)/1.2 var(--sans); color: var(--soft); }\r
.st-body { padding: 14px; }\r
.hand-sign { flex: none; display: inline-grid; }\r
.hand-sign svg { display: block; }\r
.st-part > h3 > .press-hint { display: flex; align-items: center; gap: 6px; font-weight: 600; color: var(--ink); }\r
\r
/* ---- left: the photo, what the stickers are, the number of the visitor ---- */\r
.st-left { position: sticky; top: 0; isolation: isolate; display: grid; align-content: end; justify-items: start; gap: clamp(14px, 2.4vh, 26px); height: var(--high); padding: 0 clamp(24px, 3.6vw, 72px) clamp(26px, 5vh, 56px); background: var(--page); overflow: hidden; }\r
.st-scene { position: absolute; z-index: -1; inset: 0; background: var(--night) center / contain no-repeat; }\r
.st-scene::after { content: ''; position: absolute; inset: 0; background: linear-gradient(transparent 34%, color-mix(in srgb, var(--page) 88%, transparent) 62%, var(--page) 76%); }\r
.st-words { display: grid; gap: clamp(10px, 1.6vh, 18px); max-width: 44rem; }\r
.sheet-page .st-words h2 { font: var(--page-name); outline: none; text-wrap: balance; }\r
.st-words p { max-width: 36em; font-size: clamp(17px, 1.02vw, 20px); line-height: 1.5; text-wrap: pretty; }\r
\r
.st-mine { display: grid; grid-template-columns: auto auto; align-items: center; gap: 6px var(--s4); }\r
.st-mine label { grid-column: 1; font-size: 17px; font-weight: 650; line-height: 1.25; }\r
.st-mine > span { grid-column: 1 / -1; font-size: 15px; line-height: 1.35; color: var(--soft); font-variant-numeric: tabular-nums; }\r
.st-mine > .wrong { color: var(--red); }\r
.st-mine-row { grid-column: 2; display: flex; gap: var(--s2); }\r
.st-mine input { width: 6.4rem; height: 50px; min-height: 0; padding: 0 var(--s2); border: 0; box-shadow: inset 0 0 0 1px var(--field); border-radius: var(--round); background: var(--page2); font: 750 1.8rem/1 var(--head); text-align: center; }\r
.st-mine input::placeholder { color: var(--soft); opacity: 0.8; }\r
.st-mine button { min-height: 50px; padding: 0 22px; font-size: 16px; }\r
\r
/* ---- right: the grid in full height, above it what a press does and the three signs, below it two ways on ---- */\r
.st-sheet { align-self: center; display: grid; justify-items: stretch; gap: 10px; margin: 14px clamp(14px, 3.6vw, 90px); padding: 12px 14px 14px; }\r
.st-bar { display: flex; align-items: center; justify-content: space-between; gap: var(--s3); min-height: 36px; }\r
.press-hint { display: flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 600; line-height: 1.25; }\r
.st-bar .quiet { flex: none; min-height: 36px; padding: 0 14px; font-weight: 600; }\r
.st-bar .quiet[aria-expanded=true] { background: var(--ink); color: var(--page); }\r
.st-signs { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px; margin: 0; padding: 0; list-style: none; }\r
.st-signs .st-key { min-height: 36px; padding: 3px 8px 3px 3px; gap: 8px; font-size: 16px; }\r
.st-signs .st-key b { font-size: 1em; } .st-signs .st-key .num { font: 500 1em/1 var(--sans); font-variant-numeric: tabular-nums; }\r
.st-signs .st-mini.flat { width: 18px; height: 18px; }\r
.st-sheet .cells { display: grid; grid-template-columns: repeat(9, var(--cell)); justify-content: center; gap: 4px; }\r
.st-sheet .letter { height: 22px; display: grid; place-items: center; padding: 0; font: 700 1.1rem/1 var(--head); color: var(--soft); }\r
.st-sheet .letter.now { color: var(--ink); }\r
.cells:not([data-mode=piece]) > .letter, .cells:not([data-mode=count]) .cell-many { display: none; }\r
.st-doors { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }\r
.st-door { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 44px; padding: 5px 12px 5px 14px; background: var(--page2); font-size: 16px; font-weight: 600; line-height: 1.15; text-align: left; }\r
.st-door:hover { background: var(--page3); } .st-door svg { flex: none; color: var(--soft); }\r
.st-door[aria-expanded=true] { background: var(--ink); color: var(--page); }\r
.st-board .cell { position: relative; display: block; isolation: isolate; width: var(--cell); height: var(--cell); min-width: 0; min-height: 0; padding: 0; border: 0; border-radius: 0; background: var(--paper); color: var(--paper-ink); line-height: 1; transition: transform var(--quick); }\r
.st-board .cell:is(.empty, .heard) { background: color-mix(in srgb, var(--ink) 4%, transparent); box-shadow: inset 0 0 0 1px var(--line); color: var(--soft); }\r
.st-board .cell.heard { box-shadow: none; outline: 2px dashed var(--field); outline-offset: -2px; }\r
.st-face { position: absolute; inset: 0; background: var(--faces) 0 0 / 1200% 900%; }\r
.st-face.drawn { display: grid; place-items: center; background: var(--paper); }\r
.st-face.drawn .sym { width: 58%; height: 58%; }\r
.painted { background: var(--paint) !important; color: var(--paint-ink) !important; }\r
.painted > .st-face:not(.drawn) { mix-blend-mode: multiply; filter: grayscale(1) contrast(1.12); }\r
.painted.deep > .st-face:not(.drawn) { mix-blend-mode: screen; filter: grayscale(1) invert(1) contrast(1.12); }\r
.painted > .st-face.drawn { background: none; }\r
.lined { --pale: color-mix(in srgb, var(--paint) 16%, transparent); --stripe: color-mix(in srgb, var(--paint) 42%, transparent); background: repeating-linear-gradient(135deg, var(--stripe) 0 0.24em, var(--pale) 0.24em 0.68em) !important; }\r
.st-board .cell.heard.lined { color: var(--ink); outline-color: color-mix(in srgb, var(--paint) 78%, var(--ink)); }\r
.cell-n { position: absolute; left: 5px; top: 4px; letter-spacing: -0.02em; font: 650 max(13px, 0.76rem)/1 var(--sans); font-variant-numeric: tabular-nums; }\r
.cell-many { position: absolute; right: 4px; top: 4px; letter-spacing: -0.04em; font: 650 max(13px, 0.76rem)/1 var(--sans); }\r
.st-sheet .cell { container-type: size; }\r
.st-sheet .cell:is(.empty, .heard) .cell-n { inset: 0; display: grid; place-items: center; font-weight: 500; letter-spacing: 0; } .st-sheet .known .cell-n { display: none; }\r
.st-sheet .cell-many { right: 3px; top: 3px; padding: 1px 3px; background: var(--paint, var(--paper)); }\r
.st-board .cell .sym { position: absolute; inset: 24%; width: auto; height: auto; }\r
.st-board .cell .st-face .sym { position: static; width: 58%; height: 58%; }\r
.st-board button.cell:is(:hover, :focus-visible) { z-index: 4; transform: scale(1.14); }\r
.st-board .cell.dim { opacity: 0.16; }\r
.st-board .cell[aria-current], .st-board .cell.heard.lined[aria-current] { z-index: 5; opacity: 1; outline: 3px solid var(--ink); outline-offset: 2px; }\r
.st-board .cell .pin { left: 50%; top: -3px; }\r
\r
/* ---- colours and legend ---- */\r
.st-modes { display: flex; flex-wrap: wrap; gap: 6px; }\r
.quiet[aria-pressed=true] { background: var(--ink); color: var(--page); }\r
.st-paint .legend { display: flex; flex-wrap: wrap; gap: var(--s2) 18px; margin: 12px 0; padding: 0; list-style: none; }\r
.st-paint .legend.keys { display: grid; grid-template-columns: repeat(auto-fill, minmax(7.2rem, 1fr)); }\r
.st-paint .legend li { position: relative; display: flex; } .st-paint .legend .sign { padding-bottom: 8px; }\r
.st-key { flex: 1; display: flex; align-items: center; gap: 10px; min-height: 40px; padding: 4px; border: 0; background: none; text-align: left; line-height: 1.15; }\r
.st-key[aria-pressed=true] { background: none; color: var(--ink); box-shadow: 0 0 0 2px var(--ink); }\r
button.st-key:hover { background: var(--page3); }\r
.st-key b { display: block; font-size: 0.93rem; font-weight: 650; }\r
.st-key b::first-letter { text-transform: uppercase; }\r
.st-key .num { font: 750 1.4rem/1 var(--head); color: var(--soft); }\r
.st-mini { position: relative; isolation: isolate; flex: none; display: grid; place-items: center; width: 30px; height: 30px; background: var(--paper); color: var(--paper-ink); }\r
.st-mini .sym { width: 74%; height: 74%; }\r
.sign .st-mini { width: 48px; height: 48px; margin-right: 6px; }\r
.st-mini.flat { background: var(--paint); }\r
.st-mini.empty { background: color-mix(in srgb, var(--ink) 4%, transparent); box-shadow: inset 0 0 0 1px var(--field); }\r
.st-mini.heard { background: none; color: var(--soft); outline: 2px dashed var(--field); outline-offset: -2px; }\r
.st-mini.heard.lined { color: var(--ink); outline-color: color-mix(in srgb, var(--paint) 78%, var(--ink)); }\r
.swatch { flex: none; display: inline-block; width: 1rem; height: 1rem; border-radius: 50%; background: var(--paint); }\r
.swatch.lined { background: linear-gradient(135deg, var(--paint) 30%, var(--page) 31% 44%, var(--paint) 45% 58%, var(--page) 59% 72%, var(--paint) 73%) !important; }\r
.swatch.none { background: linear-gradient(135deg, var(--page) 44%, var(--ink) 45% 55%, var(--page) 56%); }\r
.paint-one .swatch.none { box-shadow: inset 0 0 0 1.5px var(--field); }\r
.paint-dot { position: absolute; left: 33px; top: 33px; display: grid; place-items: center; width: 32px; height: 32px; min-height: 0; padding: 0; border: 0; background: none; }\r
.paint-dot .swatch { width: 20px; height: 20px; box-shadow: 0 0 0 2px var(--page), 0 0 0 3.5px var(--soft); }\r
.paint-dot:is(:hover, [aria-expanded=true]) { background: none; }\r
.paint-dot:is(:hover, [aria-expanded=true]) .swatch { box-shadow: 0 0 0 2px var(--page), 0 0 0 4.5px var(--ink); }\r
.st-row { display: flex; flex-wrap: wrap; gap: 6px; }\r
.paint-pick { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: var(--s2); padding: var(--s3); background: var(--page2); }\r
.paint-pick b { font-weight: 650; }\r
.paint-row { grid-column: 1 / -1; display: flex; flex-wrap: wrap; align-items: center; gap: 4px; }\r
.paint-one { display: grid; place-items: center; width: 34px; height: 34px; min-height: 0; padding: 0; border: 0; background: none; }\r
.paint-one .swatch { width: 22px; height: 22px; }\r
.paint-one:hover { background: var(--page3); }\r
.paint-one[aria-pressed=true] { background: none; }\r
.paint-one[aria-pressed=true] .swatch { box-shadow: 0 0 0 2px var(--page2), 0 0 0 4.5px var(--ink); }\r
.paint-own { display: inline-flex; align-items: center; gap: var(--s2); margin-left: var(--s1); font-size: var(--t1); cursor: pointer; }\r
.paint-own input { width: 34px; height: 34px; padding: 2px; border: 0; border-radius: var(--round); background: var(--page3); cursor: pointer; }\r
\r
.st-left > .st-paint, .st-sheet > .st-paint { background: var(--page2); box-shadow: none; }\r
.st-left > .st-paint { width: min(100%, 54rem); box-shadow: var(--deep); }\r
.st-paint > h3 > .close { margin: 0 -10px 0 auto; }\r
\r
.st-left > .st-paint .legend:not(.keys) { gap: 8px 4px; justify-content: space-between; }\r
.st-left.colouring > :is(.st-words, .st-mine) { display: none; }\r
\r
/* ---- one idea as a card ---- */\r
.theory { display: flex; flex-direction: column; align-items: stretch; min-width: 0; min-height: 0; padding: 0; border: 0; border-radius: 0; background: var(--page); color: var(--ink); box-shadow: var(--shade); text-align: left; transition: transform var(--calm); }\r
.theory:hover { background: var(--page2); transform: translateY(-3px); }\r
.theory:hover b { text-decoration: underline; text-underline-offset: 0.15em; }\r
.theory .theory-pic { flex: 1 1 auto; min-height: 0; padding: 9px; border-bottom: 5px solid var(--weight); }\r
.theory .theory-name { flex: none; padding: 7px 10px 9px; }\r
.theory .theory-name > b { display: block; font-size: 0.9rem; font-weight: 650; line-height: 1.24; text-wrap: pretty; }\r
.theory .theory-name > span { display: block; margin-top: 6px; font-size: 0.88rem; line-height: 1.36; color: var(--soft); }\r
[data-weight] { --weight: var(--closed); } [data-weight=open] { --weight: var(--open); } [data-weight=refuted] { --weight: var(--refuted); }\r
\r
/* ---- drawings: the signs keep their colours in both themes, the ground, the empty places and the words change ---- */\r
.theory-pic { display: grid; place-items: center; background: var(--tray); --words: var(--ink); }\r
.theory-pic > svg { display: block; width: 100%; height: 100%; min-width: 0; min-height: 0; }\r
.d-known, .d-paper { fill: #e7e5df; } .d-print { fill: #12181a; } .d-empty { fill: var(--hole); stroke: var(--hole-line); stroke-width: 0.03; } .d-asked { fill: light-dark(#eccfcf, #43191d); stroke: var(--thread); stroke-width: 0.07; }\r
.d-frame { fill: none; stroke: var(--thread); stroke-width: 0.11; } .d-red { fill: var(--thread); } .d-ink { fill: var(--words); } .d-soft { fill: var(--soft); } .d-faint { fill: var(--faint); } .d-mark { fill: light-dark(#7c0f17, #ffd0ce); }\r
.d-colour-slash { fill: #737d7e; } .d-colour-dash { fill: #e2464b; } .d-colour-dot { fill: #f4cc3a; } .d-hole { fill: #c3c8c0; } .d-outline { fill: #aab2ab; } .d-speck { fill: #8b958e; }\r
.d-lit { fill: #f2cf4a; } .d-shut { fill: light-dark(#8b9899, #2a3335); } .d-black { fill: #0a0d0e; stroke: #4e5a5b; stroke-width: 0.03; } .d-white { fill: #eceae4; stroke: #4e5a5b; stroke-width: 0.03; }\r
.theory-pic text { font-family: var(--sans); font-weight: 700; }\r
.tinted image { filter: grayscale(1) contrast(1.12); } .tinted rect { mix-blend-mode: multiply; }\r
\r
/* ---- what is missing ---- */\r
.st-holes { display: flex; flex-wrap: wrap; gap: 7px; }\r
.st-holes .have { display: grid; place-items: center; min-width: 48px; min-height: 42px; padding: 0 8px; border-radius: 3px; background: var(--page2); font: 750 1.4rem/1 var(--head); }\r
.st-holes .have:hover { background: var(--ink); color: var(--page); } .st-holes .told { outline: 1.5px dashed var(--field); outline-offset: -1.5px; }\r
.st-more { display: grid; gap: var(--s5); }\r
.st-more .st-body { display: grid; gap: var(--s3); padding: var(--s3) 0 0; font-size: var(--t2); line-height: 1.45; }\r
.sheet-page .st-more .st-part { padding-top: var(--s4); border-top: 1px solid var(--rule); background: none; box-shadow: none; }\r
.sheet-page .st-more .st-part > h3 { min-height: 0; padding: 0; background: none; }\r
.st-need { width: 100%; display: grid; grid-template-columns: 5.4rem minmax(0, 1fr); align-items: center; gap: var(--s3); padding: 9px 0; border: 0; border-bottom: 1px solid var(--rule); border-radius: 0; background: none; text-align: left; }\r
.st-need:hover { background: none; }\r
.st-need:hover strong { text-decoration: underline; text-underline-offset: 0.15em; }\r
.st-need > b { font: 800 3.6rem/0.82 var(--head); }\r
.st-need strong { display: block; font-weight: 650; font-variant-numeric: tabular-nums; }\r
.st-need small { font-size: var(--t1); color: var(--soft); }\r
.st-owner, .sp-owner { display: grid; justify-items: start; gap: var(--s2); }\r
.st-owner { margin-top: var(--s4); }\r
.sheet-page .st-wanted .deciding { display: grid; gap: var(--s3); margin: 0; padding: 0; border: 0; }\r
.st-keys { display: grid; gap: var(--s2); margin: 0; padding: 0; list-style: none; }\r
.st-keys li { display: flex; align-items: center; gap: var(--s3); }\r
.st-keys .cell { --cell: 52px; flex: none; }\r
.deciding-next .numbers { display: flex; flex-wrap: wrap; gap: 9px; }\r
.deciding-next .numbers button { min-width: 44px; min-height: 38px; padding: 0 12px; font: 750 1.4rem/1 var(--head); }\r
.st-nine > .st-body { display: grid; grid-template-columns: minmax(0, 44rem) minmax(0, 1fr); gap: var(--s6); align-items: center; padding: var(--s4) 0 0; font-size: var(--t3); line-height: 1.5; }\r
.nine-picture { position: relative; display: block; width: 100%; padding: 0; border: 0; border-radius: 0; overflow: hidden; cursor: zoom-in; }\r
.nine-picture img { display: block; width: 100%; height: auto; }\r
.st-nine .st-body > div { display: grid; gap: var(--s3); justify-items: start; max-width: 46rem; }\r
.st-rest .entry { display: grid; grid-template-columns: 3rem minmax(0, 1fr); padding: var(--s2) var(--s1); border-top: 1px solid var(--line); line-height: 1.45; }\r
.st-rest .entry > b { font-weight: 650; }\r
\r
/* ---- the panel: one sticker, one empty place, or what is missing ---- */\r
.sp { position: sticky; top: 0; z-index: 4; align-self: start; height: var(--high); overflow-y: auto; overscroll-behavior: contain; padding: 0 var(--pad) 32px; background: var(--page); box-shadow: -10px 0 30px var(--fall); scrollbar-width: thin; scrollbar-color: var(--page3) transparent; overflow-wrap: anywhere; line-height: 1.48; }\r
.st-board:not(.theory-board) > .sp { container: sticker / inline-size; box-shadow: 10px 0 30px var(--fall); }\r
@media (min-width: 860.1px) and (min-height: 520.1px) { .st-board.chosen:not(.theory-board) > .st-left { display: none; } }\r
\r
.sheet-page .sp-body > .sp-words { margin-top: var(--s4); }\r
@container sticker (min-width: 640px) {\r
  .sp-body { display: grid; grid-template-columns: minmax(0, 0.92fr) minmax(0, 1fr); gap: clamp(24px, 2.4vw, 48px); align-items: start; padding-top: var(--s4); }\r
  .sp-body > :is(.sp-photo, .sp-none) { position: sticky; top: 76px; margin-inline: 0; }\r
  .sp-body .sp-hero { --tall: min(calc(var(--high) - 230px), 620px); height: auto; aspect-ratio: 1; max-height: var(--tall); }\r
  .sheet-page .sp-body > .sp-words { margin-top: 0; } .sp-body .sp-strip, .sp-body .sp-from { padding-inline: 0; }\r
  .sp-body > .sp-none { min-height: 0; aspect-ratio: 1; }\r
  .st-wanted .st-owner { margin: 0; }\r
  .st-rest .entries { columns: 2; column-gap: clamp(28px, 2.6vw, 52px); } .st-rest .entry { break-inside: avoid; }\r
  .st-about > .st-body { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: var(--s3) clamp(28px, 2.6vw, 52px); align-items: start; } .st-about .st-keys { grid-area: 1 / 2 / 3; }\r
\r
}\r
.sp > .fix { margin: 0 calc(-1 * var(--pad)); padding: 0 calc(var(--pad) - 9px) 0 var(--pad); }\r
.sheet-page :is(.sp, .sp-words) > * + * { margin-top: var(--s4); }\r
.sheet-page .sp > .fix + * { margin-top: 0; }\r
.sheet-page .sp h2 { outline: none; }\r
.sheet-page .sp h2:focus-visible { outline: 2px solid var(--ink); outline-offset: 4px; }\r
.sheet-page .sp-name { position: relative; font: var(--page-name); }\r
.sp-photo { margin-inline: calc(-1 * var(--pad)); }\r
.sp-hero { position: relative; display: grid; place-items: center; width: 100%; --tall: clamp(230px, calc(var(--high) * 0.42), 430px); height: var(--tall); padding: 0; border: 0; border-radius: 0; background: var(--night); overflow: hidden; cursor: zoom-in; }\r
.sp-hero:hover { background: var(--night); }\r
.sp-hero > img { max-width: 100%; max-height: 100%; min-height: 0; object-fit: contain; }\r
.sp-near { position: relative; display: block; width: 100%; max-width: var(--w); aspect-ratio: var(--r); overflow: hidden; }\r
.sp-near img { position: absolute; max-width: none; }\r
.sp-hero > .sp-near { justify-self: center; max-width: min(var(--w), calc(var(--tall) * var(--r))); }\r
.sp-strip { display: flex; gap: 7px; overflow-x: auto; scrollbar-width: thin; padding: 10px var(--pad) 3px; }\r
.sp-strip button { flex: none; display: grid; place-items: center; width: 60px; height: 60px; min-height: 0; padding: 0; border: 0; border-radius: 0; background: var(--night); overflow: hidden; opacity: 0.74; }\r
.sp-strip button:is(:hover, [aria-pressed=true]) { opacity: 1; background: var(--night); }\r
.sp-strip button[aria-pressed=true] { outline: 3px solid var(--ink); }\r
.sp-strip :is(img:not(.sp-near img), .sp-near) { width: 100%; height: 100%; aspect-ratio: auto; object-fit: cover; }\r
.sp-strip button > span.sp-near { width: auto; max-width: none; aspect-ratio: var(--r); }\r
.sp-from { display: flex; flex-wrap: wrap; align-items: center; gap: 0 var(--s3); padding: 6px var(--pad) 0; }\r
.sp-from .origin-box > span:empty { display: none; }\r
.sp-from .origin-box > button.origin { margin-top: 0; }\r
.sp-none { display: grid; place-items: center; align-content: center; gap: var(--s3); min-height: clamp(150px, calc(var(--high) * 0.24), 230px); margin-inline: calc(-1 * var(--pad)); padding: var(--s4); background: var(--page2); color: var(--soft); text-align: center; }\r
.sp-none > b { font: 800 clamp(130px, 21vh, 190px)/0.8 var(--head); color: color-mix(in srgb, var(--ink) 24%, transparent); }\r
.sp-none:has(p) > b { font-size: 84px; line-height: 0.9; }\r
.sp-none p { max-width: 34ch; text-wrap: balance; }\r
.sp-none p b { color: var(--ink); }\r
.sp-chip.told { padding-left: 12px; background: none; color: var(--ink); outline: 1.5px dashed var(--field); outline-offset: -1.5px; }\r
.sp-chip.told.lined { outline-color: color-mix(in srgb, var(--paint) 78%, var(--ink)); }\r
.sp-off { padding: var(--s5) var(--pad); }\r
.sp-mark { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 16px; font-weight: 600; color: var(--soft); }\r
.sp-chip { display: inline-flex; align-items: center; gap: 8px; padding: 4px 12px 4px 7px; border-radius: 3px; background: var(--paper); color: var(--paper-ink); }\r
.sp-chip .sym { width: 24px; height: 24px; }\r
.sheet-page :is(.sp, .sp-words) > :is(h3, .sp-part) { margin-top: var(--s6); }\r
.sheet-page .sp.missing > .sp-name { margin-top: var(--s5); }\r
.sheet-page .sp h3 {  font: 750 var(--t5)/1.05 var(--head); }\r
.sheet-page .sp h3 + * { margin-top: var(--s2); }\r
.sp .sp-part > * + * { margin-top: var(--s3); }\r
.sp-send { padding: var(--s4); background: var(--page2); display: grid; gap: var(--s2); }\r
.sp-send > p:first-child { font-size: var(--t3); line-height: 1.35; }\r
.sp-acts { display: flex; flex-wrap: wrap; gap: var(--s2); margin-block: var(--s1); }\r
.sp-acts button { min-height: 42px; padding-inline: var(--s4); font-weight: 650; }\r
.st-numbers { display: flex; flex-wrap: wrap; align-items: center; gap: 9px; }\r
.st-numbers > :is(button, span:not(.sp-turn-name)) { display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-width: 44px; min-height: 38px; padding: 0 12px; border: 0; border-radius: 3px; font: 750 1.4rem/1 var(--head); }\r
.st-numbers > button { background: var(--paper); color: var(--paper-ink); box-shadow: 0 0 0 1px var(--rule), var(--shade); }\r
.st-numbers > button:hover { background: var(--note); }\r
.st-numbers > button[aria-current] { outline: 3px solid var(--thread); outline-offset: 2px; }\r
.st-numbers > span:not(.sp-turn-name) { box-shadow: inset 0 0 0 1.5px var(--field); color: var(--soft); }\r
.st-numbers > span.maybe { box-shadow: none; outline: 1.5px dashed var(--field); outline-offset: -1.5px; }\r
.st-numbers > span.now { box-shadow: inset 0 0 0 2px var(--red); outline: 0; color: var(--ink); }\r
.st-numbers > .asked, .st-numbers > .asked:hover { background: none; box-shadow: inset 0 0 0 2px var(--red); color: var(--red); }\r
.st-numbers .sym { width: 18px; height: 18px; }\r
.sp-facts { display: block; border-top: 1px solid var(--rule); }\r
.sp-facts > div { display: grid; grid-template-columns: 8.6rem minmax(0, 1fr); gap: 14px; padding: 9px 0; border-bottom: 1px solid var(--rule); line-height: 1.42; }\r
.sp-facts dt { color: var(--soft); }\r
.sp-facts dd { margin: 0; }\r
.sp-facts .sp-line { display: block; }\r
.sp-lines { margin: 0; padding: 0; list-style: none; display: grid; gap: var(--s2); }\r
.sp-lines li { position: relative; padding-left: var(--s4); }\r
.sp-lines li::before { content: ''; position: absolute; left: 2px; top: 0.6em; width: 5px; height: 5px; background: var(--soft); }\r
.sp-differ { font-weight: 650; }\r
.sp-steps { list-style: none; margin: 0; padding: 0; display: grid; }\r
.sp-steps > li { position: relative; display: grid; grid-template-columns: 1.9rem minmax(0, 1fr); gap: 0 var(--s3); padding-bottom: var(--s5); }\r
.sp-steps > li:last-child { padding-bottom: 0; }\r
.sp-steps > li:not(:last-child)::before { content: ''; position: absolute; top: 0; bottom: 0; left: calc(0.95rem - 1px); width: 2px; background: var(--rule); }\r
.sp-steps .disc { position: relative; display: grid; place-items: center; width: 1.9rem; height: 1.9rem; border: 0; border-radius: 50%; background: var(--ink); color: var(--page); font: 650 0.93rem/1 var(--sans); }\r
.sp-step { display: grid; gap: var(--s2); align-content: start; min-width: 0; }\r
.sp-day { min-height: 1.9rem; display: flex; align-items: center; font-weight: 700; font-size: 1.05rem; }\r
.sp-steps > .sp-pause { display: block; padding: 0 0 var(--s5) calc(1.9rem + var(--s3)); color: var(--soft); font-weight: 600; }\r
.sp-steps > .sp-pause::before { background: none !important; border-left: 3px dotted var(--field); }\r
.sp-print { display: block; width: fit-content; max-width: 100%; min-height: 0; padding: 0; border: 0; border-radius: 6px; background: var(--night); overflow: hidden; cursor: zoom-in; }\r
.sp-print img { display: block; max-width: 100%; max-height: 260px; }\r
.sp-messages { display: grid; gap: var(--s4); outline: none; }\r
.sp-messages h5 { margin: var(--s3) 0 0; font: 700 var(--t3)/1.1 var(--head); }\r
.sp-message { display: grid; justify-items: stretch; gap: var(--s1); }\r
.sp-message > .msg { margin: 0; }\r
.sp-message > button { justify-self: start; }\r
.sp-part.doubt { padding: var(--s4); outline: 2px dashed var(--field); outline-offset: -2px; }\r
.sheet-page .sp-part.doubt h3 { margin: 0; }\r
.sp-owner, .sp-after { display: grid; gap: var(--s2); }\r
.sp-piece { color: var(--soft); }\r
.sp .body.cut { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 4; overflow: hidden; }\r
.entry .body.cut { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 4; overflow: hidden; }\r
.body.cut.cut:has(> :nth-child(2)) { display: flow-root; max-height: 4lh; mask-image: linear-gradient(#000 2.6lh, transparent 4lh); }\r
.sp-lead { font-size: var(--t3); line-height: 1.45; }\r
\r
/* ---- all ideas, one idea, what the solved puzzles teach ---- */\r
.theory-all, .habits { padding: var(--s5) var(--pad) var(--s7); background: color-mix(in srgb, var(--page) 78%, transparent); min-height: var(--high); }\r
.sheet-page :is(.theory-all, .habits) > h2, .sheet-page .theory-all > header h2 { font: var(--page-name); text-wrap: balance; }\r
.theory-all > header { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--s3) var(--s6); align-items: end; }\r
.theory-all > header > * { grid-column: 1; } .theory-all > header > .habit-door { grid-area: 1 / 2 / 4; }\r
.theory-all > header > p, .habits-about { max-width: 46em; font-size: var(--t3); font-weight: 500; line-height: 1.45; }\r
.theory-all > header > .theory-checked, .habits-note { font-size: var(--t2); font-weight: 400; color: var(--soft); }\r
.habit-door { display: flex; align-items: center; text-align: left; gap: var(--s4); min-height: 56px; margin-top: var(--s2); padding: 6px 18px 6px 14px; font-weight: 650; }\r
.theory-group { margin-top: var(--s6); }\r
.sheet-page .theory-group > h3 { display: flex; align-items: center; gap: 10px; font: 750 var(--t5)/1.05 var(--head); }\r
.theory-group > h3 i, .theory-list h4 i { width: 12px; height: 12px; border-radius: 2px; background: var(--weight); }\r
.theory-group > h3 small { font: 500 var(--t2)/1 var(--sans); color: var(--soft); }\r
.theory-cards { display: flex; flex-wrap: wrap; gap: var(--s4); margin-top: var(--s4); }\r
.theory-cards > .theory { flex: 1 1 22%; } .theory-cards[data-sum='6'] > .theory { flex-basis: 14%; } .theory-cards[data-sum='7'] > .theory { flex-basis: 12%; }\r
@media (max-width: 1800px) { .theory-cards[data-sum='7'] > .theory { flex-basis: 22%; } }\r
@media (max-width: 1500px) { .theory-cards[data-sum='6'] > .theory { flex-basis: 30%; } }\r
.st-finds .tiles { grid-template-columns: repeat(6, minmax(0, 1fr)); margin-top: var(--s4); }\r
@media (max-width: 1340px) { .st-finds .tiles { grid-template-columns: repeat(3, minmax(0, 1fr)); } }\r
.theory-cards .theory-pic { flex: none; height: 13rem; }\r
.theory-cards .theory .theory-name { padding: 11px 13px 14px; }\r
.theory-cards .theory .theory-name > b { font: 750 1.6rem/1.02 var(--head); }\r
.theory-cards .theory .theory-name > span { font-size: 0.95rem; line-height: 1.42; }\r
.theory-desk { display: grid; grid-template-columns: clamp(250px, 17.5vw, 336px) minmax(0, 1fr); gap: 12px; height: var(--high); padding: 14px 14px 14px var(--pad); }\r
.theory-nav { display: grid; grid-template-rows: auto minmax(0, 1fr); min-height: 0; }\r
.theory-list { overflow-y: auto; padding: 4px 0 10px; scrollbar-width: thin; scrollbar-color: var(--page3) transparent; }\r
.theory-list h4 { display: flex; align-items: center; gap: 9px; margin: 0; padding: 14px 12px 6px; font: 750 1.35rem/1 var(--head); }\r
.theory-line { width: 100%; display: grid; grid-template-columns: 62px minmax(0, 1fr); align-items: center; gap: 12px; padding: 5px 12px; border: 0; border-radius: 0; background: none; text-align: left; font-size: 0.93rem; line-height: 1.25; }\r
.theory-line b { font-weight: 600; }\r
.theory-line:hover { background: var(--page3); }\r
.theory-line[aria-current] { background: var(--ink); color: var(--page); }\r
.theory-line .theory-pic { height: 52px; padding: 3px; border-left: 4px solid var(--weight); }\r
.habit-line { grid-template-columns: minmax(0, 1fr); margin-top: 12px; padding-block: 14px 8px; border-top: 1px solid var(--rule); }\r
.theory-big { display: grid; grid-template-rows: minmax(0, 1fr) auto auto; gap: 12px; min-height: 0; }\r
.theory-stage { min-height: 0; padding: 4px 8px; display: grid; }\r
.theory-stage .theory-pic { min-height: 0; background: none; --words: var(--ink); }\r
.theory-stage .theory-pic > svg { filter: drop-shadow(0 14px 22px rgb(0 0 0 / 0.5)); }\r
.theory-under { padding: 12px 18px; background: var(--page); box-shadow: var(--shade); line-height: 1.45; }\r
.asked-key { display: flex; align-items: center; gap: 10px; margin-top: 6px !important; color: var(--soft); }\r
.asked-key i { flex: none; width: 18px; height: 18px; background: color-mix(in srgb, var(--red) 20%, transparent); box-shadow: inset 0 0 0 2px var(--red); }\r
.theory-big .st-paint { grid-area: auto; }\r
.theory-big .st-paint > h3, .theory-big .st-paint .st-row { display: none; }\r
.theory-big .st-paint .st-body { display: flex; flex-wrap: wrap; align-items: center; gap: 6px var(--s5); padding: 9px 14px; }\r
.theory-big .st-paint .legend, .theory-big .st-paint .legend.keys { display: flex; flex-wrap: wrap; gap: 0 var(--s4); margin: 0; }\r
.theory-big .st-key { min-height: 0; padding: 0; gap: 7px; }\r
.theory-big .st-key > span:last-child { display: flex; gap: 6px; align-items: baseline; }\r
.theory-big .st-key .num { font-size: 1.15rem; }\r
.theory-big .legend .st-mini { width: 20px; height: 20px; margin: 0; }\r
.theory-big .st-mini .st-face { display: none; }\r
.theory-big .paint-dot { display: none; } .theory-big .st-paint .legend .sign { padding-bottom: 0; }\r
.idea .side-top { margin-bottom: var(--s4); }\r
.idea .side-top p b.theory-weight { color: var(--weight); }\r
.theory-about { color: var(--soft); }\r
.sp .theory-points { display: grid; gap: 12px; margin-top: var(--s3) !important; padding: 0; list-style: none; }\r
.theory-points li { position: relative; padding-left: 32px; text-wrap: pretty; }\r
.theory-points li::before { position: absolute; left: 0; top: 0.1em; width: 21px; height: 21px; border-radius: 50%; display: grid; place-items: center; font: 800 17px/1 var(--sans); color: var(--page); }\r
.theory-points.pro li::before { content: '+'; background: var(--solved); } .theory-points.con li::before { content: '\\2212'; background: var(--refuted); }\r
.habits-about { margin-top: var(--s4) !important; }\r
.habits ol { list-style: none; margin: var(--s6) 0 0; padding: 0; }\r
.habits li { display: grid; grid-template-columns: clamp(180px, 14vw, 270px) minmax(0, 1fr) clamp(360px, 32vw, 620px); gap: clamp(24px, 3vw, 56px); align-items: center; padding: 26px 0; border-top: 1px solid var(--rule); line-height: 1.45; }\r
.habit-sum b { font: 800 clamp(90px, 8vw, 150px)/0.76 var(--head); }\r
.habit-sum span { font: 750 2.3rem/1 var(--head); color: var(--soft); }\r
.pips { display: flex; gap: 4px; margin-top: 18px; }\r
.pips i { flex: 1; max-width: 14px; height: 9px; background: var(--page3); }\r
.pips .on { background: var(--ink); }\r
.sheet-page .habits h3 { margin-bottom: 8px; font: 750 clamp(26px, 2vw, 38px)/1.08 var(--head); text-wrap: balance; }\r
.habit-except { color: var(--soft); }\r
.habits li p + p { margin-top: 8px; }\r
.habit-finds { display: flex; gap: 18px; justify-content: flex-end; }\r
.habit-finds button { flex: 1 1 0; max-width: 210px; align-self: start; padding: 0; border: 0; border-radius: 0; background: none; text-align: left; }\r
.habit-finds button:hover { background: none; }\r
.habit-finds button:hover b { text-decoration: underline; }\r
.habit-finds button > span { position: relative; display: block; aspect-ratio: 4 / 3; border: 5px solid var(--note); background: var(--night); box-shadow: var(--deep); }\r
.habit-finds button:nth-child(odd) > span { transform: rotate(-1deg); } .habit-finds button:nth-child(even) > span { transform: rotate(0.9deg); }\r
.habit-finds img { display: block; width: 100%; height: 100%; object-fit: cover; }\r
.habit-finds img.whole { object-fit: contain; }\r
.habit-finds .pin { left: 50%; top: -1px; }\r
.habit-finds button > b { display: block; margin-top: 9px; font-size: 0.9rem; font-weight: 600; line-height: 1.3; }\r
.habits-note { margin-top: var(--s5) !important; }\r
\r
/* ---- smaller computers ---- */\r
@media (max-width: 1500px) {\r
  .sheet-page .st-part > h3 { min-height: 38px; font-size: 1.55rem; }\r
  .st-body { padding: 11px 12px; }\r
  .st-modes { gap: 5px; } .st-paint .quiet { min-height: 36px; padding: 0 11px; font-size: 14px; }\r
  .st-paint .legend { margin: 9px 0; gap: 4px 12px; }\r
  .st-key { gap: 8px; min-height: 36px; padding: 3px; } .st-key .num { font-size: 1.25rem; } .sign .st-mini { width: 42px; height: 42px; }\r
  .paint-dot { left: 26px; top: 26px; } .paint-dot .swatch { width: 17px; height: 17px; }\r
  .press-hint, .st-signs .st-key, .st-door, .st-bar .quiet { font-size: 15px; }\r
}\r
@media (min-width: 860.1px) and (max-height: 800px) {\r
  .st-board { --rest: 166px; }\r
  .st-sheet { gap: 6px; margin-block: 8px; padding: 8px 12px 10px; } .st-sheet .cells { gap: 3px; }\r
  .st-bar, .st-bar .quiet { min-height: 32px; } .st-signs .st-key { min-height: 32px; } .st-signs .st-mini { width: 26px; height: 26px; } .st-door { min-height: 36px; }\r
}\r
\r
/* An opened find takes the place of the panel, as on the other pages. The panel is there again when the find is closed. */\r
body:has(#card:not([hidden])) .st-board.st-board:not(.theory-board) { grid-template-columns: minmax(0, 1fr); justify-items: center; }\r
body:has(#card:not([hidden])) .st-board:not(.theory-board) > :is(.sp, .st-left) { display: none; }\r
@media (min-width: 1180px) {\r
  body:has(#card:not([hidden])) .theory-board { grid-template-columns: minmax(0, 1fr); }\r
  body:has(#card:not([hidden])) .theory-board .sp { display: none; }\r
}\r
\r
/* ---- half a window: the field, the grid, then the photo with the words. A chosen sticker stands beside the grid ---- */\r
@media (max-width: 1179.9px) {\r
  .st-board:not(.theory-board, .chosen) { --cell: clamp(34px, min(calc((var(--high) - 290px) / 12 - 4px), calc((100vw - 90px) / 9 - 4px)), 72px); display: flex; flex-direction: column; align-items: stretch; }\r
  .st-board.chosen:not(.theory-board) { --cell: clamp(30px, calc((100vw * 0.5 - 60px) / 9 - 4px), 60px); }\r
  .theory-board { grid-template-columns: minmax(0, 1fr); }\r
  .st-board:not(.chosen) > .st-left, .st-board.chosen > .st-left { display: contents; }\r
  .st-left > .st-mine { order: 1; padding: 14px var(--pad); background: var(--page); grid-template-columns: auto auto minmax(0, 1fr); } .st-mine > span { grid-column: 3; }\r
  .st-sheet { order: 2; align-self: center; margin: 12px; }\r
  .st-left > .st-words { order: 3; max-width: none; padding: var(--s5) var(--pad) var(--s4); background: var(--page); }\r
  .st-scene { order: 4; position: static; height: 62vw; background-position: 50% 40%; } .st-scene::after { content: none; }\r
  .theory-board .sp { position: static; height: auto; max-width: 52rem; width: 100%; margin: 0 auto; overflow: visible; box-shadow: none; }\r
  .theory-board .sp > .fix { position: sticky; top: 0; }\r
  .theory-board .theory-big { display: block; margin-inline: calc(-1 * var(--pad)); padding: var(--s4) var(--pad); background: var(--page2); }\r
  .theory-board .theory-stage { padding: 0; } .theory-board .theory-pic { padding: 14px; }\r
  .theory-board .theory-stage .theory-pic > svg { filter: none; height: auto; max-height: 62vh; }\r
  .theory-board :is(.theory-under, .st-paint) { box-shadow: none; background: none; padding-inline: 0; } .theory-board .st-paint .st-body { padding-inline: 0; }\r
  .habits li { grid-template-columns: 11rem minmax(0, 1fr); } .habit-finds { grid-column: 1 / -1; justify-content: flex-start; }\r
}\r
\r
/* ---- phone ---- */\r
@media (max-width: 860px), (max-height: 520px) {\r
  .st-board, .st-board.chosen:not(.theory-board), .st-board:not(.theory-board, .chosen) { --cell: calc((100vw - 32px) / 9); display: flex; flex-direction: column; align-items: stretch; }\r
  .theory-board.st-board { display: grid; grid-template-columns: minmax(0, 1fr); }\r
  .st-left > .st-mine { grid-template-columns: minmax(0, 1fr) auto; gap: 0 var(--s3); padding: 8px 16px; }\r
  .st-mine label { font-size: 15px; } .st-mine label { line-height: 1.15; align-self: center; } .st-mine > span { grid-column: 1 / -1; font-size: 13px; } .st-mine-row { grid-column: 2; grid-row: 1; }\r
  .st-mine input { width: 74px; } .st-mine input, .st-mine button { height: 44px; min-height: 44px; } .st-mine button { padding: 0 13px; font-size: 14.5px; }\r
  .st-sheet { align-self: stretch; gap: 5px; margin: 0; padding: 4px 8px 10px; background: var(--page); box-shadow: none; }\r
  .st-bar { min-height: 44px; } .press-hint { font-size: 14px; line-height: 1.2; text-wrap: balance; } .st-bar .quiet { min-height: 44px; font-size: 14px; }\r
  .st-signs { row-gap: 0; } .st-told { flex: 1 0 100%; } .st-signs .st-told .st-key { min-height: 28px; } .st-signs .st-told .st-mini { width: 20px; height: 20px; } .st-signs .st-key { min-height: 44px; gap: 6px; padding: 2px 6px 2px 2px; font-size: 14px; white-space: nowrap; }\r
  .st-sheet .cells { gap: 2px; grid-template-columns: repeat(9, minmax(0, 1fr)); justify-content: stretch; }\r
  .st-sheet .cell { width: auto; height: clamp(32px, calc((var(--high) - 228px) / 12 - 2px), 48px); overflow: hidden; }\r
  .st-sheet .st-face { inset: auto; left: 50%; top: 50%; translate: -50% -50%; aspect-ratio: 1; width: auto; height: 100%; }\r
  .st-sheet .cell-n { font-size: 13px; }\r
  .st-sheet button.cell:is(:hover, :focus-visible) { transform: none; }\r
  .st-doors { gap: 8px; margin-top: 4px; } .st-door { min-height: 52px; padding: 6px 10px 6px 12px; font-size: 15px; }\r
  .st-scene { height: 78vw; }\r
  .st-paint .legend, .st-paint .legend.keys { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }\r
  .st-key { min-height: 52px; } .paint-dot { left: 24px; top: 22px; width: 44px; height: 44px; } .paint-one, .paint-own input { width: 44px; height: 44px; }\r
  .st-paint .quiet { min-height: 44px; padding: 0 13px; font-size: 14.5px; }\r
  .st-nine > .st-body { grid-template-columns: minmax(0, 1fr); }\r
  .st-need { min-height: 64px; }\r
  .sp:not(.idea) { position: fixed; z-index: 12; inset: 0; align-self: stretch; height: auto; padding-bottom: calc(24px + env(safe-area-inset-bottom)); box-shadow: none; }\r
  .sp > .fix { padding-right: 8px; }\r
  .sp-hero { height: clamp(210px, 38vh, 340px); }\r
  .sp-facts > div { grid-template-columns: 7.4rem minmax(0, 1fr); gap: 10px; }\r
  .st-numbers > :is(button, span:not(.sp-turn-name)) { min-height: 44px; }\r
  .sp-acts button, .sp-owner button, .st-owner button, .st-more button:not(.plain) { min-height: 44px; }\r
  .sp .sp-steps > li { grid-template-columns: 1.7rem minmax(0, 1fr); gap: 0 10px; } .sp-steps .disc { width: 1.7rem; height: 1.7rem; } .sp-steps > li:not(:last-child)::before { left: calc(0.85rem - 1px); }\r
  :is(.theory-all, .habits) { padding: var(--s4) var(--pad) var(--s6); }\r
  .theory-all > header { grid-template-columns: minmax(0, 1fr); } .theory-all > header > .habit-door { grid-area: auto; }\r
  .theory-cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; } .st-finds .tiles { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; } .theory-cards .theory-pic { height: 8.5rem; } .theory-cards .theory .theory-name { padding: 8px 10px 10px; } .theory-cards .theory .theory-name > b { font-size: 1.3rem; } .theory-cards .theory .theory-name > span { display: none; } .theory-cards > .theory:last-child:nth-child(odd) { grid-column: 1 / -1; }\r
  .habits li { grid-template-columns: minmax(0, 1fr); gap: var(--s4); } .habit-finds { gap: 12px; } .habit-sum b { font-size: 5.2rem; }\r
}\r
@media (max-width: 480px) and (max-height: 700px) {\r
  .st-left > .st-mine { padding: 4px 16px; align-items: center; } .st-mine label { font-size: 13.5px; line-height: 1.15; } .st-mine > span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); } .st-mine-row { grid-row: 1; }\r
  .st-sheet { gap: 2px; padding-top: 0; } .st-sheet .cell { height: clamp(27px, calc((var(--high) - 160px) / 12 - 2px), 48px); } .st-sheet .st-face { min-width: 0; min-height: 0; height: 100%; width: auto; }\r
}\r
@media (max-width: 410px) {\r
  .st-signs { justify-content: space-between; } .st-signs .st-key { font-size: 13.5px; } .st-signs .st-mini { width: 26px; height: 26px; }\r
}\r
@media (min-width: 600px) and (max-width: 860px) and (min-height: 520.1px) {\r
  .st-sheet .cell { height: clamp(40px, calc((var(--high) - 176px) / 12 - 2px), 72px); }\r
}\r
@media (max-height: 520px) and (min-width: 561px) {\r
  .st-sheet .cell { height: 44px; }\r
  .sp:not(.idea) { left: auto; top: var(--top); width: 50%; } .st-board.chosen > .st-sheet { margin-right: 50vw; } .st-board.chosen > .st-left, .st-board.chosen .st-signs .num { display: none; }\r
}\r
@media (prefers-reduced-motion: reduce) { .st-board .cell, .theory { transition: none; } }\r
:root[data-motion=less] :is(.st-board .cell, .theory) { transition: none; }\r
@media (max-width: 389.9px) { .st-signs { column-gap: 4px; } .st-signs .st-key { gap: 4px; padding: 2px 2px 2px 0; font-size: 13px; } .st-signs .st-mini { width: 22px; height: 22px; } }\r
}`;ge("stickers",ua);var ss=["stickers","theories"],xa=()=>`${ee()?"phone":pt()?"half":"wide"} ${ma()}`,ba=null,tt="",at=null;function Vi(e){let t=()=>{!e.clientHeight||!ss.includes(e.dataset.page)||(e.style.setProperty("--page-high",`${e.clientHeight}px`),tt&&tt!==xa()&&Jt(e.dataset.page),tt=xa())};t(),at||zt(()=>at()),at=t,ba??=new ResizeObserver(t),ba.observe(e)}export{ka as a,X as b,ze as c,Fe as d,de as e,qe as f,Ke as g,$a as h,Sa as i,zs as j,qs as k,ri as l,ni as m,oi as n,li as o,pi as p,pa as q,di as r,ma as s,Ai as t,Ci as u,Vi as v};
