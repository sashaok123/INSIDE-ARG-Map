import{_46_b as z}from"./shared-27977be2.js";import"./app-27977be2.js";import{_16_a as y,_16_b as k}from"./app-27977be2.js";import{_10_a as u,_10_e as b,_10_f as q,_10_ga as v}from"./app-27977be2.js";import"./app-27977be2.js";import"./app-27977be2.js";import"./app-27977be2.js";import{_3_l as f,_3_v as o}from"./app-27977be2.js";import"./app-27977be2.js";import{_4_h as w,_4_w as c}from"./app-27977be2.js";import{_15_g as h}from"./app-27977be2.js";var j=`@layer parts{#page .sheet-page.page-tools:has(> .tool-scene) {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 0;
  max-width: none;
  padding: 0;
  margin: 0;
  background: none;
  box-shadow: none;
}
.tool-scene { height: 100%; width: 100%; }
.tool-list { display: grid; gap: 0; }
.tool-list .tool-link { display: block; padding: .46em .25em; text-align: left; font: 650 clamp(22px, 1.95vw, 38px)/1.14 var(--head); color: inherit; white-space: normal; }
.tool-list .tool-sample { display: block; margin-top: .22em; font: 500 clamp(15px, 1.08vw, 22px)/1.25 var(--sans); }
.tool-list .tool-sample code { margin-inline-start: .55em; font: 700 1.12em/1 monospace; letter-spacing: .08em; }
.tool-list .tool-link + .tool-link { border-top: 1px solid color-mix(in srgb, currentColor 28%, transparent); }
.tool-list .tool-link:hover { text-decoration: underline; text-underline-offset: .15em; }

@media (min-width: 1640px) and (min-height: 920px) {
  .rm .ar-in.ar-tools { padding-block: 14px; }
  .rm .ar-tools .tool-list { grid-auto-rows: 1fr; min-height: calc(var(--h) - 32px); }
  .rm .tool-list .tool-link {
    width: 100%;
    height: auto;
    padding: .2em .28em;
    font-size: clamp(38px, 2.55vw, 54px);
  }
  .rm .tool-list .tool-sample { margin-top: .28em; font-size: clamp(24px, 1.5vw, 32px); }
}
}`;var C=`@layer parts{.t12{container:t12 / size;position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;display:grid;grid-template:100%/100%;place-items:center;background:#0d1011;color:#f5f1e6;font-family:var(--sans);font-weight:400;font-size:16px;line-height:1.28;text-align:left;--gold:#ffd278;--mint:#a1ecd9;--paper:#f6f1df;--ink:#20160c;--red:#6b1d0b}
.t12 *{box-sizing:border-box}
.t12 .t12-world{position:relative;grid-area:1/1;flex:none;width:min(250cqh,122cqw);aspect-ratio:2.5;container:world / inline-size}
.t12 .t12-bg{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;pointer-events:none;user-select:none}
.t12 .t12-box{position:absolute;display:flex;flex-direction:column;justify-content:center;align-items:stretch;gap:.75cqw;padding:.6cqw 1cqw;font-size:max(16px,1.48cqw);--action:var(--gold)}
.t12 button,.t12 input,.t12 select{color:inherit;background:none;font:inherit;line-height:inherit;border:0;padding:0;margin:0;border-radius:0;min-width:0;box-shadow:none;letter-spacing:normal}
.t12 button{cursor:pointer;min-height:30px;text-align:inherit;color:var(--action);font-weight:600;touch-action:manipulation}
.t12 button:hover:not(:disabled){text-decoration:underline;text-underline-offset:.17em}
.t12 :focus-visible{outline:2px solid currentColor;outline-offset:3px}
.t12 button:disabled{cursor:default;opacity:.65}
.t12 [hidden]{display:none!important}
.t12 .t12-back{align-items:center;padding:0;--action:var(--paper);font:700 max(18px,1.92cqw)/1 var(--head)}
.t12[data-look=table] .paper,.t12 .paper{color:var(--ink);--action:var(--red)}
.t12 .hd{font:700 max(24px,2.6cqw)/1.04 var(--head);margin:0;color:inherit;letter-spacing:normal;text-transform:none}
.t12 .mono{font-family:var(--mono)}
.t12 .center{text-align:center}
.t12 .strip{background:#e8d8ad;color:#401404;border:1px solid #755a38;box-shadow:1px 3px 4px #170c048c;position:relative}
.t12 .strip::before,.t12 .strip::after{content:"";width:10px;position:absolute;top:0;bottom:0;background:radial-gradient(circle,#60441ea8 2px,transparent 2.5px) center / 10px 11px repeat-y;left:2px}
.t12 .strip::after{left:auto;right:2px}
.t12 .lift{animation:t12-lift .34s ease-out}
@keyframes t12-lift{from{opacity:.1;translate:0 8px}to{opacity:1;translate:0 0}}
@media(prefers-reduced-motion:reduce){.t12 *{animation:none!important;transition:none!important}}
.t12[data-calm] *{animation:none!important;transition:none!important}
@container t12 (aspect-ratio < 8/5){
.t12 .t12-world{width:100cqw;height:100cqh;aspect-ratio:auto;overflow:auto;display:flex;flex-direction:column;justify-content:safe center;padding:12px;gap:12px;align-items:center}
.t12 .t12-bg{object-position:55% center;filter:brightness(.74)}
.t12 .t12-box{position:relative;inset:auto!important;width:min(100%,550px)!important;height:auto!important;flex:none;background:linear-gradient(125deg,#292e2fef,#131818fa);box-shadow:0 4px 13px #0009,inset 0 0 0 2px #434746;padding:18px;gap:12px}
.t12 .paper{background:linear-gradient(110deg,#bf9e6d,#e1c998 46%,#c8a772);box-shadow:0 4px 14px #0009,inset 0 0 0 3px #85653d}
.t12 .t12-back{order:10;padding:6px 12px;width:145px!important;background:#181717ed}
.t12 button{min-height:40px}
}
}`;var L=`@layer parts{@container t12 (aspect-ratio >= 8/5){
.t12.solve[data-look=place] .guide{border:0 solid;border-image:var(--slip) 22 72 fill / .48cqw 1.7cqw stretch;box-shadow:0 4px 7px #000b;color:#fff9ee;padding-inline: 2.2cqw; font-size: max(17px,1.55cqw);}
}
.t12 .film{padding:0;justify-content:center;align-items:center;touch-action:none;cursor:ew-resize;user-select:none}
.t12 .frame{height:100%;max-width:100%;object-fit:contain;position:relative;box-shadow:0 0 0 2px #100f0a99,0 2px 5px #0a0c0c7a}
.t12 .film.colour .frame{width:100%;box-shadow:none}
.t12 .film.colour .signal{display:none}
.t12 .signal{position:absolute;width:100%;height:100%;inset:0}
.t12 .tuner{gap:.68cqw;padding:.65cqw 1cqw;text-align:center}
.t12 .tuner>.mono{font-size:max(16px,1.52cqw);color:#c6d6d6;border-bottom:1px solid #545f5e;padding-bottom:.52cqw}
.t12 .adjust{display:flex;align-items:center;justify-content:space-evenly;color:var(--mint);font-size:max(23px,2.85cqw)}
.t12 .adjust button{min-width:3.65cqw;font-weight:600;text-align:center}
.t12 .adjust button:active{background:#ffde9e25}
.t12 .tuner .slider{appearance:auto;accent-color:var(--gold);cursor:ew-resize;height:1.6cqw;min-height:20px;width:94%;margin:0 auto}
.t12 .tuner .hd{font-size:max(21px,2.18cqw)}
.t12 .tuner button.hd{color:var(--gold)}
.t12 .result{font-size:max(16px,1.39cqw);line-height:1.18}
.t12 .reveal{text-align:center;color:var(--mint);font:700 max(19px,1.94cqw)/1.05 var(--head);min-height:0}
.t12 .tuner:has(.reveal:not([hidden])){gap:.38cqw}
.t12 .result:empty{display:none}
.t12 .guide{font:700 max(18px,1.76cqw)/1.1 var(--head);color:var(--paper);text-shadow:0 1px 3px black}
.t12 .t12-world[data-step=done] output{font-size:max(22px,2.37cqw)}
@container t12 (aspect-ratio < 8/5){
.t12 .film{height:min(55cqw,35cqh)!important;width:min(92cqw,56cqh)!important;background:#b6b3a2}
.t12 .tuner{padding:16px;gap:7px}
.t12 .adjust button{width:62px}
.t12 .guide{padding:9px}
}
}`;var _=`@layer parts{.t12 .monitor-left,.t12 .monitor-right,.t12 .drawer-card{padding:.55cqw;gap:.7cqw}
.t12 .monitor-left .hd{font-size:2.28cqw;color:var(--gold)}
.t12 .ask{display:flex;gap:.5cqw;align-items:center;flex:none}
.t12 .idea{appearance:none;flex:1;border-bottom:2px solid currentColor;caret-color:#9efbe7;padding:.3em .08em;font-size:max(16px,1.52cqw);color:inherit}
.t12 .idea::placeholder{color:inherit;opacity:.76}
.t12 .idea:focus{outline:none;border-color:var(--action)}
.t12 .monitor-left .ask{flex-wrap:wrap}
.t12 .monitor-left .idea{flex:0 0 100%}
.t12 .monitor-left .ask button{font:700 2cqw var(--head)}
.t12 .sample,.t12 .ask button{font:700 max(20px,1.95cqw)/1.1 var(--head)}
.t12 .reply,.t12 .exhibit{min-height:0;display:flex;flex-direction:column;justify-content:center;gap:.5cqw;flex:1}
.t12 .printer{height:100%;min-height:0;width:100%;object-fit:contain}
.t12 small,.t12 time,.t12 .summary{font-size:max(16px,1.34cqw);font-weight:400}
.t12 .hit{height:auto;display:grid;gap:.17em .35em;grid-template-columns:1fr auto;align-items:baseline;overflow:hidden;min-height:0;padding:.32em .15em;text-align:left;flex:0 1 auto}
.t12 .hit+.hit{border-top:1px solid #8095938c}
.t12 .summary,.t12 time,.t12 .by{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.t12 .summary{grid-column:1/-1;color:var(--paper)}
.t12 .drawer-card .summary{color:var(--ink)}
.t12 .author{font-weight:600;color:var(--action);overflow-wrap:anywhere}
.t12 .quote{border:0;background:none;padding:0;font-size:max(16px,1.44cqw)}
.t12 .meaning,.t12 .author{min-height:0;overflow:auto}
.t12 .code{display:block;font:600 2.85cqw/1.21 var(--mono);letter-spacing:.2em;text-align:center;color:var(--mint);text-shadow:0 0 12px #8de9cb78}
.t12 .exhibit button{font:700 max(19px,2.05cqw)/1.1 var(--head)}
.t12 .drawer-card{gap:.5cqw}
.t12 .drawer-card .idea{caret-color:var(--red)}
.t12 .drawer-card .reply{flex:1}
.t12 .drawer-card .printer{max-height:10cqw}
.t12 .drawer-card small{display:none}
.t12 .drawer-card .sample:before{content:'› '}
.t12 .drawer-card .code{color:var(--red);font-size:2.45cqw}
.t12 .drawer-card .hit+.hit{border-color:#6347248c}
.t12 .date-tab{align-items:center;padding:0;background:#8b6038;border:3px solid #ceac72;box-shadow:1px 4px 5px #0f0806c4;--action:white}
.t12 .date-tab.picked{background:#842b17;translate:0 -100%;animation:t12-tab .38s ease-out}
@keyframes t12-tab{from{translate:0 0}to{translate:0 -100%}}
.t12 .drawer-label{text-align:center;font:700 max(18px,1.92cqw)/1 var(--head)}
.t12 .turn{display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:max(16px,1.32cqw)}
.t12 .turn button{width:25%;min-height:26px;text-align:center}
@container t12 (aspect-ratio < 8/5){
.t12 .monitor-left,.t12 .monitor-right,.t12 .drawer-card{padding:18px;gap:12px}
.t12 .monitor-left .hd,.t12 .monitor-left .ask button{font-size:24px}
.t12 .drawer-card .printer,.t12 .printer{max-height:24cqh}
.t12 .exhibit,.t12 .reply{gap:10px;flex:auto}
.t12 .drawer-card .code,.t12 .code{font-size:29px}
.t12 .date-tab,.t12 .drawer-label{display:none}
.t12 .monitor-left .idea{flex:1}
.t12 .hit{overflow:visible;min-height:44px;grid-template-columns:minmax(0,1fr) auto}
.t12 .reply{min-height:75px}
.t12 .meaning{max-height:25cqh}
}
}`;var O=`@layer parts{.t12 .slide{text-align:center;align-items:center}
.t12 .sticker-photo{min-height:0;max-width:100%;width:auto;height:68%;aspect-ratio:1;object-fit:contain;filter:brightness(.91) sepia(.12)}
.t12 .kinds{margin:0;justify-content:center;gap:1.06cqw;padding:.66cqw}
.t12 .kinds button,.t12 .paging button,.t12 .slide button{font:700 max(20px,2.1cqw)/1 var(--head);text-align:center}
.t12 .kinds .need-key{display:flex;flex-direction:column;align-items:flex-start;gap:.22cqw;text-align:left;color:inherit;font-size:max(20px,1.88cqw)}
.t12 .need-key .total{font:400 max(15px,1.27cqw)/1.2 var(--sans)}
.t12 .kinds.extended{gap:.68cqw}
.t12 .extended .need-key{font-size:max(19px,1.78cqw)}
.t12 .need-key[aria-pressed=true],.t12 .kinds .need-key[data-type=photo]{color:var(--action)}
.t12 .kinds .need-more{border-top:1px solid #a38e67;padding-top:.58cqw;text-align:left}
.t12 .clue{display:grid;gap:.7em;overflow:auto}
.t12 .paging{display:flex;width:76%;align-items:center;justify-content:space-evenly}
.t12 .paging button{width:30%}
.t12 .result-board{text-align:center;gap:.39cqw;padding:.25cqw;font-size:max(16px,1.45cqw)}
.t12 .result-board .hd{color:var(--action);font-size:max(20px,2.13cqw)}
.t12 .numbers{font-size:max(17px,1.74cqw);max-width:12cqw;align-self:center;line-height:1.24}
.t12 .later{border-top:1px solid #a68865;padding:.44cqw 0 0;font:700 max(17px,1.54cqw)/1.05 var(--head)}
.t12 .glass-sample{text-align:center;font-size:max(17px,1.88cqw)}
.t12 .glass-sample strong{color:var(--red);font-size:5.7cqw;line-height:1.02}
.t12 .slots{position:absolute;inset:0;pointer-events:none}
.t12 .slots .piece{position:absolute;display:grid;place-items:center;font:700 max(16px,1.55cqw)/1 var(--head);text-align:center;color:#fff4d6;min-height:0;white-space:nowrap}
.t12 .slots button:not(.chosen):hover{outline:2px solid #ffdf9f;outline-offset:1px}
.t12 .piece:is(button){pointer-events:auto;background-color:#210c07a6}
.t12 .piece.reported{background:repeating-linear-gradient(130deg,#4b371b,#4b371b 4px,#70502e 4px,#70502e 8px)}
.t12 .piece[data-sign="/"]{color:#190c08;font:600 max(19px,1.84cqw) var(--mono);background:#ffc5aa50}
.t12 .piece[data-sign="-"]{background:#960400c9;color:#ffedd7;font:600 max(19px,1.9cqw) var(--mono)}
.t12 .piece[data-sign="•"]{background:#cf8320ed;color:#221008;font:700 max(23px,2.25cqw)/1 var(--mono)}
.t12 .slots button.suggest{background:#ffd884;color:#200e07;outline:2px solid #ffd884;outline-offset:2px}
.t12 .slots button.chosen{background:#91e2cd;color:#120d0a}
.t12 .request,.t12 .all-needs{padding:0;text-align:center;font:700 max(17px,1.84cqw)/1.05 var(--head)}
.t12[data-look=table] .request{font-size:max(16px,1.53cqw)}
.t12 .tag{color:#2d180d;box-shadow:0 .26cqw .28cqw #1d0709a8,inset 0 0 0 1px #6b382a8c;background:linear-gradient(105deg,#cf945d,#f0cb91 55%,#ce945a);clip-path:polygon(0 50%,6% 0,100% 0,100% 100%,6% 100%);padding-left:1.55cqw;rotate:-1deg;font-size:max(16px,1.64cqw)}
.t12 .tag::before{content:'';position:absolute;left:6%;top:40%;width:.53cqw;height:.53cqw;border-radius:50%;background:#250d04;box-shadow:0 0 0 .14cqw #a97a40}
.t12[data-look=table] .all-needs{font-size:max(16px,1.39cqw)}
.t12 .photo-list{padding:0;text-align:center;font:700 max(17px,1.66cqw)/1 var(--head);text-shadow:0 1px 3px #211}
.t12 .photo-list button{min-height:0}
.t12 .pegs{display:flex;flex-direction:row;justify-content:space-evenly;padding:.1cqw;align-items:flex-start}
.t12 .peg{width:4.5cqw;height:5.35cqw;position:relative;display:flex;flex-direction:column;justify-content:center;align-items:center;font:400 1.84cqw var(--mono);background:#d4ad79;color:#241309;border:1px solid #e4c290;box-shadow:.28cqw .5cqw .25cqw #0b000494;rotate:-2deg}
.t12 .peg[data-sign="•"]{background:#a96c1e}
.t12 .peg::before{content:"";position:absolute;width:.74cqw;height:1.25cqw;top:-.56cqw;left:42%;background:linear-gradient(90deg,#21100c,#653026,#24100b)}
.t12 .peg.down{background:#9ddac7;translate:0 .95cqw;animation:t12-drop .46s ease-out}
@keyframes t12-drop{from{translate:0 -.4cqw}to{translate:0 .95cqw}}
@container t12 (aspect-ratio < 8/5){
.t12 .slide,.t12 .kinds,.t12 .result-board,.t12 .request,.t12 .all-needs{padding:12px;gap:9px}
.t12 .sticker-photo{max-height:25cqh}
.t12 .numbers{max-width:11em}
.t12 .pegs,.t12 .glass-sample{display:none}
.t12 .slots{position:relative;display:grid;grid-template-columns:repeat(9,1fr);gap:4px;width:min(100%,480px);flex:none;padding:8px;background:#301c16e6}
.t12 .slots .piece{position:relative;inset:auto!important;width:auto!important;height:32px!important}
.t12 .photo-list{padding:7px 10px}
.t12 .photo-list button{min-height:32px}
.t12 .request{order:-1;z-index:1}
.t12 .request.tag{padding-left:32px}
.t12 .kinds .need-key{flex-direction:row;align-items:center;justify-content:space-between;gap:6px}
.t12 .kinds .total{white-space:nowrap}
.t12 .kinds.extended{gap:9px}
.t12 .result-board{order:-2;z-index:1}
.t12 .all-needs{order:2}
.t12 .piece[data-sign="/"]{background:#c59f83}
}

@container t12 (aspect-ratio >= 8/5) {
 .t12.needs[data-look=place] .sticker-photo {
   filter: brightness(.74) drop-shadow(1px 4px 2px #000a);
   opacity: .96;
 }
}
}`;var S=`@layer parts{@container t12 (aspect-ratio >= 8/5){
.t12.lines[data-look=place] .row-report{background: #232c31; border: 2px outset #525b5e; padding: 1.2cqw 1.6cqw;box-shadow:0 5px 10px #000b}
.t12.lines[data-look=place] .t12-back{border:0 solid;border-image:var(--slip) 22 72 fill / .48cqw 1.7cqw stretch;box-shadow:0 4px 7px #000b;color:#fff9ee;}
}
.t12 .row-board{padding:1cqw 1.65cqw;gap:1cqw}
.t12 .row-board.strip{background:linear-gradient(90deg,#b1b2a7,#d6d6ca 50%,#bdc1b6);box-shadow:0 .45cqw .3cqw #0a0d1070;border:1px solid #92958c;--action:#551908}
.t12 .row-report{gap:1.2cqw;font-size:max(16px,1.6cqw);line-height:1.3}
.t12 .row-report:not(.paper){text-shadow:0 2px 5px #05080a}
.t12 .row-report .status{display:flex;flex-direction:column;gap:.45cqw;overflow-wrap:anywhere}
.t12 .row-report strong{color:var(--action);font-size:max(22px,2.3cqw)}
.t12 .row-bar{display:flex;gap:1em;align-items:center;justify-content:space-between}
.t12 .row-bar button{font:700 max(23px,2.6cqw)/1 var(--head);text-align:center;min-width:2em}
.t12 .row-bar.tools button{font-size:max(19px,1.9cqw)}
.t12 .row-number{font:700 max(21px,2.25cqw)/1.1 var(--head);cursor:pointer}
.t12 option{background:#e0d2b4;color:var(--ink)}
.t12 .row-input,.t12 .row-text{font:400 max(15px,1.51cqw)/1.37 var(--mono);font-variant-ligatures:none;white-space:pre;display:flex;align-items:center}
.t12 .row-input{padding:.28em .32em;width:100%;color:#191408;background:#ebdfc7;border-bottom:2px solid currentColor}
.t12 .row-input::placeholder{color:#463421}
.t12 .row-text{min-height:1.4em;justify-content:center}
.t12 .row-text span{width:1ch;text-align:center}
.t12 .fault{background:#812711;color:#fff;outline:1px solid #ffb88b;animation:t12-lift .22s ease-out}
.t12 .exact .row-text{color:#a1ecbd}
.t12 .exact .paper .row-text{color:#124827}
.t12 .row-report:has(.contrast-row){gap:.66cqw}
.t12 .contrast-row{display:grid;grid-template-columns:1fr 40%;align-items:center}
.t12 .contrast-row b{display:block;text-align:center;font-size:max(26px,3cqw);line-height:1.06}
.t12 .contrast-row b.word{font-size:max(14px,1.15cqw);overflow-wrap:anywhere}
.t12 .contrast-row:last-child b{color:var(--action)}
.t12 .contrast-row+.contrast-row{border-top:1px solid #927f68}
@container t12 (aspect-ratio < 8/5){
.t12 .row-board,.t12 .row-report{padding:16px 10px;gap:13px}
.t12 .row-text{font-size:clamp(12px,4.15cqw,22px)}
.t12 .row-board.strip{padding-inline:14px}
.t12 .row-report .status{gap:5px}
}
}`;var $=`@layer parts{@container t12 (aspect-ratio >= 8/5){
.t12.continuation[data-look=place] .t12-bg{filter:saturate(.32) brightness(.60)}
.t12.continuation[data-look=place] .evidence-image{filter:brightness(.65)}
}
.t12.continuation .evidence,.t12.continuation .proposal{gap:.6cqw;text-align:center;align-items:center;padding:1cqw 1.1cqw}
.t12.continuation .hd{font-size:max(21px,2.25cqw);line-height:1.02;color:inherit}
.t12.continuation .credit{display:block;color:inherit}
.t12.continuation .credit:focus{outline:0}
.t12.continuation .prompt{font:700 max(18px,1.77cqw)/1.08 var(--head)}
.t12.continuation .evidence-image,.t12.continuation .proof{flex:1;width:100%;min-height:0;object-fit:contain}
.t12.continuation .proposal{gap:.9cqw;padding:1.16cqw}
.t12.continuation .proposal .hd{font-size:max(21px,2.12cqw)}
.t12.continuation .own-step{width:100%;background:none;border:none;border-block:1px solid #6d8580;resize:none;padding:.55em .06em;min-height:0;flex:1;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere;text-align:left;color:inherit;font:400 max(16px,1.42cqw)/1.38 var(--sans);caret-color:currentColor}
.t12.continuation .own-step::placeholder{color:inherit;opacity:.82}
.t12.continuation textarea.own-step:focus{outline:0;border-bottom:2px solid currentColor}
.t12.continuation .compare{display:block;font:700 max(19px,1.95cqw)/1.05 var(--head);text-decoration:underline;text-underline-offset:.18em}
.t12.continuation .proof{padding:0;display:grid;grid-template-columns:30% 1fr;grid-template-rows:100%;gap:.7cqw}
.t12.continuation .earlier{color:inherit;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.32cqw;font:700 max(16px,1.44cqw)/1.06 var(--head)}
.t12.continuation .minor,.t12.continuation .major{width:100%;height:100%;min-height:0;object-fit:contain}
.t12.continuation .minor{height:auto;max-height:58%}
@container t12 (aspect-ratio < 8/5){
.t12.continuation .evidence,.t12.continuation .proposal{padding:15px;gap:10px;border-radius:9px}
.t12.continuation .own-step{min-height:75px;max-height:100px;flex:auto}
.t12.continuation .evidence-image,.t12.continuation .proof{flex:auto;height:22cqh;max-height:210px}
.t12.continuation .proof{gap:10px}
.t12.continuation .earlier{gap:5px}
.t12.continuation .t12-back{padding:0}
}
}`;v("tools",[j,C,L,_,O,S,$].join(`
`));var I={solve:()=>import("./solve-d9bbf048.js"),search:()=>import("./search-06d2b472.js"),needs:()=>import("./needs-08ec46c5.js"),line:()=>import("./line-49632918.js"),continuation:()=>import("./continuation-5806df38.js")},a=document.getElementById("page"),P=t=>h[`tool-${t.replace(/\.\w+$/,"")}`],d;function A(){d?.abort(),d=null}new MutationObserver(()=>{(a.hidden||a.dataset.page!=="tools")&&(A(),a.querySelector(".tool-scene")?.remove())}).observe(a,{attributes:!0,attributeFilter:["hidden","data-page"]});k(()=>{!a.hidden&&a.dataset.page==="tools"&&d&&z("tools")});var s="-.-./";function D(t){let p=c(`tools.${t}.example`),l=b(t,t==="line"?s:t==="search"?p:"");return l.append(o("span",{class:"tool-sample"},p,t==="line"&&o("code",{},s))),l}async function ut({at:t,single:p,unknown:l}){A();let[n,g]=(t||"").split(".");if(!Object.hasOwn(I,n)||n==="continuation"&&!["image_wav","life_step_41","glass_03"].includes(g))return t&&l(),[o("h2",{id:"page-title",class:p?"vh":"",tabIndex:-1},c("view.tools")),o("nav",{class:"tool-list","aria-label":c("view.tools")},Object.keys(u).map(D))];let i=d=new AbortController,r=o("div",{class:"tool-scene"}),x={story:g,message:e=>location.hash=new URLSearchParams({view:"messages",at:e}),post:e=>{let m=new URL(e);m.origin==="https://steamcommunity.com"&&window.open(m.href,"_blank","noopener,noreferrer")},lang:w(),look:y(),calm:f(),signal:i.signal,asset:P,...q(t)};n==="line"&&x.query===s&&(x.shortLine=s);try{let e=await I[n]();return i.signal.aborted?[]:(await e[n](r,x),i.signal.aborted?[]:(matchMedia("(pointer: coarse)").matches||requestAnimationFrame(()=>{r.isConnected&&!a.hidden&&!i.signal.aborted&&r.querySelector("textarea, input[type=search]")?.focus({preventScroll:!0})}),r.prepend(o("h2",{id:"page-title",class:"vh",tabIndex:-1},c(`tools.${n}`))),r))}catch(e){if(!i.signal.aborted)throw e;return[]}}export{ut as tools};
