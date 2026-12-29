import{_41_a as Ht}from"./shared-4227dfea.js";import{_45_a as Te,_45_b as de,_45_c as Ke,_45_d as Ot}from"./shared-4227dfea.js";import{_46_b as Ft}from"./shared-4227dfea.js";import{f as Rt,k as qt}from"./chunk-91a19a98.js";import{_28_a as D,_28_b as p,_28_c as le,_28_d as Bt}from"./app-4227dfea.js";import{_21_a as Lt}from"./app-4227dfea.js";import"./app-4227dfea.js";import"./app-4227dfea.js";import{_8_e as Pt,_8_k as Dt}from"./app-4227dfea.js";import{_9_a as Ue}from"./app-4227dfea.js";import{_16_b as Nt}from"./app-4227dfea.js";import{_10_J as $t,_10_R as je,_10_W as Ct,_10_g as St,_10_ga as ve,_10_ha as zt,_10_ia as ke,_10_ja as It,_10_ka as Mt,_10_m as At}from"./app-4227dfea.js";import"./app-4227dfea.js";import"./app-4227dfea.js";import{_13_A as Fe,_13_l as _t}from"./app-4227dfea.js";import{_3_l as P,_3_t as Tt,_3_v as r}from"./app-4227dfea.js";import{_14_g as Et,_14_w as se}from"./app-4227dfea.js";import{_4_A as kt,_4_d as we,_4_f as bt,_4_h as Z,_4_q as u,_4_u as wt,_4_v as vt,_4_w as i}from"./app-4227dfea.js";import{_15_a as ie,_15_f as N,_15_g as G}from"./app-4227dfea.js";var jt=`@layer parts{/* The story on the wall of the laboratory (story_room.js). */\r
body[data-view=story] #page:has(> * > [data-room=story]) { right: 0; overflow: hidden; }\r
.rm[data-room=story] .rm-lay[data-way=paint] { --ink: #e4e8e5; --soft: #b3bab7; --faint: #a3aba8; --rule: rgb(228 236 232 / 0.2); --line: rgb(228 236 232 / 0.3); --edge: rgb(228 236 232 / 0.42); }\r
.rm[data-room=story] .rm-page { font-family: var(--sans); }\r
\r
/* The board: the chapter, its finds and messages below, all of one piece that scrolls */\r
.sy-board { position: relative; display: grid; grid-template-rows: minmax(0, 1fr) auto; height: 100%; padding: calc(var(--h) * 0.055) 0 calc(var(--h) * 0.016); font-size: var(--letter, 17px); line-height: 1.5; }\r
.sy-roll { min-height: 0; padding: 0 calc(var(--w) * 0.066); overflow: hidden auto; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: var(--soft) transparent; }\r
.sy-roll.down { mask: linear-gradient(transparent, #000 12px); }\r
.sy-head { display: flex; justify-content: space-between; gap: 1em; margin: 0; color: var(--soft); font-size: max(15px, 0.82em); line-height: 1.3; }\r
.sheet-page .sy-words h2 { margin: 0.16em 0 0.3em; color: var(--ink); font: 650 2.6em/1.02 var(--head); text-wrap: balance; outline: none; }\r
.sheet-page .sy-words .said { margin: 0; font-size: 1em; line-height: 1.5; text-wrap: pretty; }\r
.sheet-page .sy-words .said + .said { margin-top: 0.6em; }\r
.sy-words { padding-bottom: 1.2em; }\r
.rm-page[data-on=board] .sy-words > .sd-row { float: right; zoom: 0.84; margin: 4px 0 6px 18px; }\r
.sy-finds { display: grid; grid-template-columns: repeat(auto-fill, minmax(128px, 1fr)); gap: 16px 14px; padding: 6px 0 20px; }\r
.sy-finds a { min-width: 0; color: var(--ink); font-size: 15px; line-height: 1.25; text-decoration: none; }\r
.sy-finds .thumb { display: grid; width: 100%; height: var(--tall, 96px); border-radius: 0; border-bottom: 3px solid var(--state, var(--thing)); filter: brightness(0.86); }\r
.sy-finds b { display: block; margin-top: 6px; font-weight: 600; text-wrap: balance; overflow-wrap: break-word; }\r
.sy-finds a:hover b { text-decoration: underline; text-underline-offset: 0.16em; }\r
.sy-finds a:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }\r
.sy-talk:not(:empty) { margin-bottom: 20px; padding: 6px 0; border-top: 1px solid var(--rule); }\r
.sy-talk .msg { margin: 0; padding: 10px 0; background: none; font-size: 16px; }\r
.sy-talk .msg .acts { margin-top: 4px; }\r
.sy-talk .msg .acts :is(a, button) { min-height: 0; padding: 0; border: 0; background: none; color: var(--soft); font-size: 15px; font-weight: 500; text-decoration: underline; text-underline-offset: 0.2em; }\r
.sy-talk .msg :is(.at, .channel, .note) { font-size: 15px; }\r
.sheet-page .sy-about { margin: 0; padding: 14px 0 26px; border-top: 1px solid var(--rule); color: var(--soft); font-size: max(15px, 0.86em); line-height: 1.45; }\r
.sy-about b { color: var(--ink); }\r
.sy-rest .tale-end { margin: 0; padding: 16px 0 28px; border-top: 1px solid var(--rule); font-size: 16px; }\r
.sy-below { min-height: 0; padding: 2px calc(var(--w) * 0.066) 0; }\r
.sy-below button { display: inline-flex; align-items: center; gap: 0.6em; min-height: 32px; margin: 0; padding: 0 0.2em 0 0; border: 0; background: none; color: var(--soft); font: 600 max(15px, 0.8em)/1.2 var(--sans); text-align: left; }\r
.sy-below button:hover { color: var(--ink); text-decoration: underline; text-underline-offset: 0.2em; }\r
.sy-below i { width: 0.62em; height: 0.62em; border: solid currentColor; border-width: 0 2.5px 2.5px 0; transform: translateY(-20%) rotate(45deg); }\r
.sy-below .up i { transform: translateY(20%) rotate(225deg); }\r
.sy-below button:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }\r
\r
/* The opened thing hangs on the board, its line stands under it */\r
.sy-board.open { gap: calc(var(--h) * 0.014); padding: calc(var(--h) * 0.036) calc(var(--w) * 0.036) calc(var(--h) * 0.026); }\r
.sy-large { min-height: 0; }\r
.sy-line { color: var(--ink); font-size: max(15px, calc(var(--w) * 0.0235)); line-height: 1.3; text-align: center; text-wrap: balance; }\r
.sy-stage { container-type: size; position: relative; display: flex; align-items: center; justify-content: center; gap: 3cqw; width: 100%; height: 100%; }\r
.sy-stage .tale-big { flex: none; display: block; width: auto; min-height: 0; padding: 0; border: 0; border-radius: 0; background: none; cursor: zoom-in; }\r
.sy-stage .tale-big:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }\r
.sy-stage img { --most: 100cqw; --high: 100cqh; display: block; width: min(var(--most), var(--high) * var(--ratio)); height: auto; aspect-ratio: var(--ratio); border: 0; outline: 1px solid rgb(255 255 255 / 0.14); box-shadow: 0 3px 7px rgb(0 0 0 / 0.55), 0 14px 34px rgb(0 0 0 / 0.45); filter: brightness(0.9); }\r
.sy-stage .px { image-rendering: pixelated; filter: brightness(0.8); }\r
.sy-stage :is(pre, .tale-grid, .tale-decode) { flex: none; box-sizing: border-box; margin: 0; box-shadow: 0 3px 7px rgb(0 0 0 / 0.55), 0 14px 34px rgb(0 0 0 / 0.45); }\r
.sy-stage .tale-screen { width: max-content; padding: 1.1em 1.4em; outline: 1px solid rgb(255 255 255 / 0.14); background: #0a0d0c; color: #cfe6d8; font: 500 min(100cqw / 36, 100cqh / 27)/1.17 var(--mono); }\r
.sy-stage .tale-paper { width: max-content; padding: 1.4em 1.9em 1.6em; background: radial-gradient(120% 90% at 40% 30%, #c3c7c1, #a3a8a2 78%, #8e938e); color: #14191a; font: 600 min(100cqw / 26, 100cqh / 44)/1.2 var(--mono); letter-spacing: 0.09em; transform: rotate(-0.5deg); }\r
.sy-stage .tale-pinned { position: static; width: auto; margin: 0; transform: rotate(0.8deg); }\r
.sy-stage .tale-pinned img { --most: 57cqw; }\r
.sy-stage.sy-game:not(.tiny) { flex-direction: column; gap: 2.4cqh; }\r
.sy-game:not(.tiny) img { --high: 79cqh; }\r
.sy-stage .tale-decode { display: flex; flex-wrap: nowrap; gap: 0.9cqw; width: auto; max-width: none; padding: 0; background: none; box-shadow: none; }\r
.sy-stage .tale-decode div { gap: 0.9cqw; }\r
.sy-stage .tale-decode span { width: 5.6cqw; }\r
.sy-stage .tale-decode i { color: var(--soft); font-size: 15px; line-height: 1.3; }\r
.sy-stage .tale-decode b { background: #8e1b26; color: #f4ebe9; font-size: clamp(22px, 6.6cqh, 34px); line-height: 1.16; }\r
.sy-stage .tale-grid { --cell: min(100cqw / 9.6, 100cqh / 13.2); --first: calc(var(--cell) - 3px); --bend: calc(var(--cell) * .48); grid-template-columns: repeat(9, var(--first)); grid-auto-rows: var(--first); gap: 3px; padding: 6px; background: #101413; }\r
.sy-stage:not(.tiny) .tale-grid { --step: 11.1111%; }\r
.sy-stage .tale-grid span { background: #1d2322; color: #a9b2ae; font: 600 max(15px, var(--cell) * 0.44)/1 var(--head); }\r
.sy-stage .tale-grid .known { background: #b9beb7; color: #12181a; }\r
\r
/* The monitor */\r
.sy-glass { height: 100%; }\r
.sy-glass > button { display: grid; width: 100%; height: 100%; min-height: 0; padding: calc(var(--h) * 0.075) calc(var(--w) * 0.05) calc(var(--h) * 0.04); border: 0; border-radius: 0; background: none; color: #fff3ea; text-shadow: 0 0 9px rgb(255 190 150 / 0.4); cursor: pointer; }\r
.sy-show { grid-template-rows: minmax(0, 1fr) auto; gap: calc(var(--h) * 0.035); cursor: zoom-in !important; }\r
.sy-show > span, .sy-name > span { font-size: clamp(15px, calc(var(--w) * 0.053), 20px); font-weight: 500; line-height: 1.2; text-align: center; text-wrap: balance; }\r
.sy-stage.tiny :is(img, pre, .tale-grid) { outline: 1.5px solid #e2ae8c; box-shadow: 0 0 16px rgb(255 196 158 / 0.22); }\r
.sy-stage.tiny .tale-paper { font-size: min(100cqw / 26, 100cqh / 36); line-height: 1; transform: none; }\r
.sy-words .said wbr { display: none; }\r
.sy-words .said { overflow-wrap: normal; }\r
.sy-android:not(.tiny) img { object-fit: contain; }\r
.sy-stage.tiny .tale-screen { font-size: min(100cqw / 35, 100cqh / 26.6); }\r
.sy-stage.tiny .tale-grid { --cell: min(100cqw / 9.7, 100cqh / 13.2); --first: calc(var(--cell) - 1px); --bend: calc(var(--cell) * .68); grid-template-columns: repeat(9, var(--first)); grid-auto-rows: var(--first); gap: 1px; padding: 2px; }\r
.sy-stage.tiny .tale-grid span:not(.known) { font-size: max(9px, var(--cell) * 0.54); }\r
.sy-name small { margin-top: 0.6em; color: inherit; font-size: max(15px, 0.8em); text-decoration: underline; text-underline-offset: 0.2em; }\r
.sy-glass > .sy-name { align-content: center; justify-items: center; gap: 0.5em; }\r
.sy-name b { font: 650 clamp(23px, calc(var(--w) * 0.122), 46px)/1.06 var(--head); text-wrap: balance; }\r
.sy-glass > button:hover { background: rgb(255 226 206 / 0.08); }\r
.sy-glass > button:focus-visible { outline: 3px solid #fff; outline-offset: -4px; }\r
\r
/* Ten lamps, ten chapters */\r
.sy-lamp { position: relative; height: 100%; }\r
.sy-lamp button { position: absolute; left: 0; top: 0; display: flex; align-items: center; width: 190%; height: 100%; min-height: 0; margin: 0; padding: 0 0 0 calc(var(--w) * 0.5 - var(--w) * 0.1625); border: 0; border-radius: 0; background: none; color: #98a19d; cursor: pointer; }\r
.sy-lamp i { flex: none; width: calc(var(--w) * 0.325); aspect-ratio: 1; border-radius: 50%; }\r
.sy-lamp span { margin-left: calc(var(--w) * 0.17); font: 600 max(15px, calc(var(--w) * 0.235))/1 var(--head); letter-spacing: 0.03em; }\r
.sy-lamp .past i { background: radial-gradient(circle at 42% 36%, #eef2f0, #aab3af 58%, #78817e); box-shadow: 0 0 calc(var(--w) * 0.16) rgb(220 232 228 / 0.34); }\r
.sy-lamp .now i { background: radial-gradient(circle at 42% 36%, #ff9a82, #e23a22 55%, #a81d0e); box-shadow: 0 0 calc(var(--w) * 0.3) calc(var(--w) * 0.06) rgb(235 60 34 / 0.5); }\r
.sy-lamp .past { color: #b9c1bd; }\r
.sy-lamp .now { color: #ffb3a2; }\r
.sy-lamp button:hover span { color: #fff; }\r
.sy-lamp button:hover:not(.now) i { box-shadow: 0 0 0 2px rgb(228 236 232 / 0.75); }\r
.sy-lamp button:focus-visible { outline: none; }\r
.sy-lamp button:focus-visible i { outline: 3px solid #fff; outline-offset: 4px; }\r
\r
/* The plates */\r
.sy-key { height: 100%; }\r
.sy-key .pl { position: relative; padding: 0 calc(var(--h) * 0.4); color: #dce1de; font: 650 clamp(19px, calc(var(--h) * 0.52), 34px)/1 var(--head); letter-spacing: 0.012em; }\r
.sy-key .pl > span { display: flex; align-items: center; justify-content: center; gap: 0.36em; white-space: nowrap; }\r
.sy-key .pl small { color: #a9b0ad; font: inherit; font-weight: 500; }\r
.sy-key .pl b { font-weight: 650; }\r
.sy-key svg { flex: none; width: calc(var(--h) * 0.72); height: calc(var(--h) * 0.72); fill: none; stroke: currentColor; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }\r
.sy-key.sy-prev .pl { padding: 0; }\r
.sy-key .pl:disabled { opacity: 0.3; background: none; cursor: default; }\r
.sy-play .pl { font-size: clamp(19px, calc(var(--h) * 0.44), 29px); }\r
.sy-play .sy-sign, .sy-play .sy-sign svg { display: block; width: calc(var(--h) * 0.4); height: calc(var(--h) * 0.4); }\r
.sy-play .sy-sign svg { fill: currentColor; stroke: none; }\r
.sy-run { position: absolute; left: 6px; right: 6px; bottom: 4px; height: 3px; background: #e23a22; transform-origin: 0 0; animation: sy-run var(--stay) linear both; }\r
@keyframes sy-run { from { transform: scaleX(0); } }\r
\r
/* ---- In the office: the album on the desk ---- */\r
.rm[data-room=story][data-style=office] { --lines: rgb(40 20 8 / 0.3); --stamp: #6d1408; }\r
.rm[data-room=story][data-style=office] .rm-lay[data-way=ink] { --ink: #0c0703; --soft: #241709; --faint: #2c1d0d; --rule: var(--lines); }\r
.rm[data-room=story][data-style=office] .rm-lay[data-way=paint] { --ink: #f0e2c8; --soft: #d6c39f; }\r
.rm[data-room=story]:not(.lit) .rm-glow { visibility: hidden; }\r
.rm-glow > :is(.sy-open, .sy-tabs, .sy-redopen) { position: absolute; user-select: none; }\r
.rm-glow > .sy-open { inset: 0; width: 100%; height: 100%; opacity: 0; transition: opacity 0.42s ease-out; }\r
.rm[data-open] .rm-glow > .sy-open { opacity: 1; }\r
.rm:not([data-open]) .rm-glow > .sy-redopen, .rm[data-open] .rm-glow > .sy-tabs { visibility: hidden; }\r
\r
/* The right page: the text flows round the turned corner, and what lies below the text is as wide as the page left of the corner */\r
.rm-page[data-on=page] .sy-board { --side: calc(var(--w) * 0.055); --up: calc(var(--h) * 0.014); height: 100%; padding: calc(var(--up) + 6px) 0 10px; line-height: 1.4; }\r
.rm-page[data-on=page] .sy-roll { padding: 0 var(--side); }\r
.rm-page[data-on=page] .sy-free { float: right; width: calc(var(--w) * 0.392); height: var(--deep, 100%); margin-right: calc(var(--side) * -1); shape-margin: 12px;\r
  shape-outside: polygon(calc(var(--w) * 0.127) calc(var(--h) * 0.571 - var(--up)), 100% calc(var(--h) * 0.571 - var(--up)), 100% 100%, 0 100%, 0 calc(var(--h) - var(--up)), calc(var(--w) * 0.063) calc(var(--h) * 0.933 - var(--up))); }\r
.rm-page[data-on=page] .sy-words { padding-bottom: 0.6em; }\r
.rm-page[data-on=page] .sy-head { display: block; color: var(--ink); font: 600 max(15px, 1.2em)/1 var(--head); letter-spacing: 0.02em; }\r
.rm-page[data-on=page] .sy-head span:first-child { margin-right: 1.1em; color: var(--stamp); font-weight: 680; }\r
.sheet-page .rm-page[data-on=page] .sy-words h2 { margin: 0.16em 0 0.2em; font: 680 2.4em/0.97 var(--head); }\r
.sheet-page .rm-page[data-on=page] .sy-words .said { line-height: 1.4; }\r
.sheet-page .rm-page[data-on=page] .sy-words .said + .said { margin-top: 0.33em; }\r
.sy-words[data-leaf="0"] .said ~ *, .sy-words[data-leaf="0"] ~ *, .sy-words[data-leaf="1"] .said:not(.said ~ .said) { display: none; }\r
.rm-page[data-on=page] :is(.sy-talk, .sy-rest) { max-width: calc(var(--w) * 0.608 - var(--side)); }\r
.rm-page[data-on=page] .sy-below { padding: 2px var(--side) 0; max-width: 65%; }\r
.rm-page[data-on=page] .sy-below button { min-height: 24px; color: var(--stamp); font-size: max(15px, 0.86em); }\r
.sy-below .off { visibility: hidden; }\r
\r
/* The glued print and its large copy: the light of the lamp lies on the picture */\r
.rm-page[data-on=photo] .sy-glass > button { padding: calc(var(--h) * 0.03) calc(var(--w) * 0.02); text-shadow: none; }\r
.rm-page[data-on=photo] .sy-show { grid-template-rows: minmax(0, 1fr); }\r
.rm-page[data-on=photo] .sy-glass > button:hover { background: none; }\r
.rm-page[data-on=photo] .sy-show:hover .sy-stage > * { outline: 2px solid var(--stamp); outline-offset: 3px; }\r
.rm-page:is([data-on=photo], [data-on=typed], [data-on=page], [data-on=nextpic], [data-on=big]) :is(a, button):focus-visible { outline: 3px solid var(--stamp); outline-offset: 1px; }\r
.rm-page:is([data-on=photo], [data-on=big]) .sy-stage :is(img, pre, .tale-grid) { outline: none; box-shadow: none; filter: contrast(0.92) brightness(1.04); }\r
.rm-page:is([data-on=photo], [data-on=big]) .sy-stage .px { filter: contrast(0.92) saturate(0.86); }\r
.rm-page:is([data-on=photo], [data-on=big]) .sy-stage .tale-paper { background: none; }\r
/* Alpha from Position, 288 x 210 at (1740,540) in 2400 x 960.\r
   Only the existing ink carrier multiplies the print by paper and shadow. */\r
.rm[data-room=story][data-style=office] .rm-lay:has(> [data-on=nextpic]),\r
.rm[data-room=story][data-style=office] .rm-glow::after { mask: var(--fold) 82.386364% 72% / 12% 21.875% no-repeat; }\r
.rm-page[data-on=nextpic], .sy-corner { pointer-events: none; }\r
.sy-corner { position: relative; height: 100%; }\r
.sy-peek { position: absolute; inset: 6.884058% 5.9375%; overflow: hidden; }\r
.sy-peek > img { position: absolute; max-width: none; max-height: none; }\r
.sy-peek > img:not([style]) { visibility: hidden; }\r
.sy-peek .tale-grid { position: absolute; right: 0; bottom: 0; width: 100%; height: 100%; padding: 0; gap: 0;\r
  grid-template-columns: repeat(9, 1fr); grid-auto-rows: 1fr; background: none; box-shadow: none; }\r
.sy-peek .tale-grid span { min-width: 0; min-height: 0; color: #17120e; background: none; font-size: 0; box-shadow: inset 0 0 0 0.5px currentColor; }\r
.sy-peek .tale-grid svg { width: 70%; height: 70%; }\r
.sy-corner > :is(a, button) { position: absolute; inset: 0 0 0 32%; min-height: 0; margin: 0; padding: 0; border: 0; background: none; pointer-events: none; }\r
.sy-corner > :is(a, button) > svg { display: block; width: 100%; height: 100%; }\r
.sy-corner path { pointer-events: fill; cursor: pointer; }\r
.rm-page[data-on=nextpic] .sy-corner > :focus-visible { outline: none; }\r
/* Increase the incident light on the paper, before the ink. */\r
.rm[data-room=story][data-style=office] .rm-plate:has(.sy-corner > :is(:hover, :focus-visible)) .rm-glow::after {\r
  content: ''; position: absolute; inset: 0; background: var(--ground) 0 0 / 100% 100% no-repeat; mix-blend-mode: plus-lighter; opacity: 0.2;\r
}\r
.rm-page[data-on=big] .sy-board.open { grid-template-rows: minmax(0, 1fr); padding: 0 0 calc(var(--h) * 0.02); }\r
.rm-page[data-on=big] .sy-stage .tale-decode i { color: var(--ink); }\r
.rm-page[data-on=bigline] .sy-line { display: grid; place-content: center; height: 100%; font-size: clamp(15px, calc(var(--h) * 0.42), 22px); line-height: 1.12; }\r
\r
/* The typed sheet with the finds */\r
.rm-page[data-on=typed] .sy-sheet { height: 100%; padding: calc(var(--h) * 0.05) calc(var(--w) * 0.035) calc(var(--h) * 0.04) calc(var(--w) * 0.06); overflow: hidden auto; overscroll-behavior: contain; scrollbar-width: none; }\r
.sy-sheet.more { mask: linear-gradient(#000 calc(100% - 26px), transparent); }\r
.sy-sheet > b { display: block; margin-bottom: 0.12em; font: 680 clamp(20px, calc(var(--h) * 0.135), 31px)/1.05 var(--head); }\r
.rm-page[data-on=typed] .sy-finds { display: block; padding: 0; }\r
.rm-page[data-on=typed] .sy-finds a { position: relative; display: flex; align-items: center; min-height: max(21px, calc(var(--h) * 0.145)); border-bottom: 1.5px solid var(--lines); font-size: clamp(14.3px, calc(var(--h) * 0.087), 20px); line-height: 1.08; letter-spacing: -0.012em; }\r
.rm-page[data-on=typed] .sy-finds a::before { content: ''; position: absolute; left: calc(var(--w) * -0.046); top: calc(50% - 0.24em); width: 0.48em; height: 0.48em; border-radius: 50%; background: var(--state, var(--thing)); }\r
.rm-page[data-on=typed] .sy-finds .thumb { display: none; }\r
.rm-page[data-on=typed] .sy-finds b { min-width: 0; margin: 0; font-weight: 500; text-wrap: wrap; }\r
\r
/* The index tabs and the tags before the album */\r
.rm-page[data-on^=tab] .sy-lamp button { display: grid; place-content: center; width: 100%; padding: 0; color: var(--ink); }\r
.sy-lamp b { font: 680 max(17px, calc(var(--h) * 0.66))/1 var(--head); }\r
.rm-page[data-on^=tab] .sy-lamp button:hover { background: rgb(255 226 180 / 0.16); color: #fff; }\r
.rm-page[data-on^=tab] .sy-lamp button:focus-visible { outline: 3px solid #fff; outline-offset: -3px; }\r
[data-style=office] .sy-key .pl { padding: 0 calc(var(--h) * 0.24); color: var(--ink); font-size: clamp(15px, calc(var(--h) * 0.43), 28px); line-height: 1.02; }\r
[data-style=office] .sy-key .pl > span { white-space: normal; text-wrap: balance; }\r
[data-style=office] .sy-key svg { width: calc(var(--h) * 0.4); height: calc(var(--h) * 0.4); stroke-width: 6; }\r
[data-style=office] .sy-key.sy-next:has(.sy-play) { display: grid; grid-template-columns: minmax(0, 0.72fr) minmax(0, 1fr); }\r
[data-style=office] .sy-play { border-right: 2px solid rgb(240 226 200 / 0.26); }\r
[data-style=office] .sy-play .pl { color: var(--soft); font-size: clamp(15px, calc(var(--h) * 0.4), 23px); }\r
[data-style=office] .sy-play .sy-sign, [data-style=office] .sy-play .sy-sign svg { width: calc(var(--h) * 0.36); height: calc(var(--h) * 0.36); }\r
[data-style=office] .sy-play .pl > span { justify-content: start; text-align: left; }\r
[data-style=office] .sy-next > .pl b { text-align: right; }\r
[data-style=office] .sy-prev .pl b { text-align: left; }\r
/* The messages begin on a page of their own, so that no message is cut under the text. */\r
.rm-page[data-on=page] :is(.sy-talk, .sy-rest):not(:empty) { box-sizing: border-box; min-height: var(--screen); margin: var(--left) 0 0; padding: 8px 0 36px; border-top: 0; }\r
.rm-page[data-on=page] .sy-rest > * { padding-top: 0; border-top: 0; }\r
.rm-page[data-on=page] .sy-talk .msg { font-size: max(13.4px, 0.95em); line-height: 1.36; }\r
.rm-page[data-on=page] .sy-talk .msg :is(.at, .channel, .note, .acts a, .acts button) { font-size: max(13.4px, 0.84em); }\r
.sheet-page .rm-page[data-on=page] .sy-about { padding-bottom: 0; font-size: max(13.4px, 0.9em); }\r
.rm-page[data-on=page] .sy-rest .tale-end { padding-bottom: 0; font-size: max(13.4px, 0.95em); }\r
}`;ve("story-room",jt);var Qe="large",_e=15,za=.0268,Ut=.036,Ee=13.4,We=[2400,960],Ia=[1800,180,400,580],Ye=24,et=()=>!Et()&&innerWidth>innerHeight&&Rt("story"),E=(e,t={})=>r("div",{class:e,...t}),S=E("sy-words",{"aria-live":"polite"}),q=E("sy-finds",{role:"group"}),pe=E("sy-talk"),ce=E("sy-rest"),w=E("sy-roll"),tt=E("sy-below"),V=E("sy-board"),he=E("sy-large"),Se=E("sy-line"),at=E("sy-corner"),ot=E("sy-glass"),R=E("sy-sheet"),ee=Object.fromEntries(["back","play","prev","next"].map(e=>[e,E(`sy-key sy-${e}`)])),Vt=p.map(()=>E("sy-lamp")),z=null,C=null,A=null,f=0,y=!1,Je="",Xt=null,Qt=[],Ze=0,O=!1,x=!1,Ae=e=>i(`tour.${p[e]}.when`),H=e=>i(`tour.${p[e]}`),rt=e=>({game:["The number pairs to the right of 4 spell MANUNKIND.","Пары чисел справа от цифры 4 дают MANUNKIND.","Talparrene til højre for 4 giver MANUNKIND."],printer:["The sheet shows the 32 long PC strings. The other nine are short.","На листе 32 длинные строки принтера на ПК. Остальные девять строк короткие.","Arket viser de 32 lange linjer fra pc-printeren. De andre ni er korte."],website:["The acorn and 41. Blue marks a dash, red a slash and orange a dot.","Жёлудь и число 41. Синий обозначает тире, красный косую черту, оранжевый точку.","Agernet og tallet 41. Blå viser en streg, rød en skråstreg og orange en prik."],transmission:["The planet is 48 pixels wide and 48 high. The colors make the six dark shades visible.","Планета размером 48 на 48 пикселей. Цвета помогают различить шесть почти чёрных оттенков.","Planeten måler 48 gange 48 pixels. Farverne gør de seks mørke nuancer synlige."],stickers:["Sticker 059 has a slash.","На стикере 059 косая черта.","Klistermærke 059 har en skråstreg."],android:["One acorn lies on the printer. The other lies beside the crumpled paper.","Один жёлудь лежит на принтере. Второй лежит рядом со смятым листом.","Det ene agern ligger på printeren. Det andet ligger ved siden af det krøllede papir."]})[p[e]]?.[["en","ru","da"].indexOf(Z())]||u(i(`tour.${p[e]}.alt`)),Ma=(e,t=y)=>t?`${p[e]}.${Qe}`:p[e];function F(e,t=y,a=!0){e<0||e>=p.length||e===f&&t===y||(f=e,y=t,C.turn(Ma(e),a),ia())}var $e=e=>(M(),F(f+e));function M(){clearTimeout(Ze),O&&(O=!1,it())}function Na(){O=!0,f===p.length-1&&F(0),Zt()}function Zt(){clearTimeout(Ze),it(),Ze=setTimeout(()=>{if(!O||!z.root.isConnected)return void(O=!1);if(F(f+1,y,!1),f===p.length-1)return M();Zt()},A.stay)}function ea(e,t){let a=A.things(p[e]),n=r("div",{class:`sy-stage sy-${p[e]}${t?" tiny":""}`},t?a[0].matches(".tale-big")?a[0].firstElementChild:a[0]:a);return p[e]==="row"&&A.fillRow(n),p[e]==="android"&&!t&&nt(n),n}function nt(e){let t=C.finds?.at.get("new_1"),a=e.querySelector("img");if(!t?.picture||!a)return;let[n,s]=t.size;a.src=se(t.picture+"-large"),a.alt=rt(f),a.width=n,a.height=s,a.style.setProperty("--ratio",n/s),a.style.setProperty("--wide",n+"px")}function Pa(){let e=f,t=p[e],a=r("span",{},i("tour.count",{n:e+1,all:p.length})),n=r("span",{},Ae(e)),s=r("h2",{id:"page-title",tabIndex:-1},H(e));S.replaceChildren(...x?[r("i",{class:"sy-free","aria-hidden":"true"})]:[],r("p",{class:"sy-head"},a,n),s,...i(`tour.${t}.text`).split(`
`).map(m=>r("p",{class:"said"},m)),...[!x&&A.huntLine(t),A.sounds(t)].filter(Boolean)),x||S.querySelector(".said")?.before(...S.querySelectorAll(".sd-row")),ce.replaceChildren(...[e===p.length-1&&A.end(),!e&&r("p",{class:"sy-about"},r("b",{},i("tour.title"))," ",i(x?"tour.about.sheet":"tour.about"))].filter(Boolean)),he.replaceChildren(y?ea(e):""),Se.replaceChildren(...y?Tt(rt(e)):[]),w.scrollTop=0,X=0,ta()}function Da(){let e=f;ot.replaceChildren(y?r("button",{type:"button",class:"sy-name","data-keep":"story-thing",title:i("story.chapter"),onclick:()=>F(e,!1)},r("b",{},H(e)),r("span",{},Ae(e)),r("small",{},"‹ ",i("story.chapter"))):r("button",{type:"button",class:"sy-show","data-keep":"story-thing",title:i("story.large"),"aria-label":`${u(i("story.large"))}: ${rt(e)}`,onclick:()=>(M(),F(e,!0))},ea(e,!0),!x&&r("span",{},i(`story.thing.${p[e]}`))))}var Ra=[[1579.3,482.4],[1926.1,482.4],[2003.4,735.6],[1619.7,735.6]],qa={printer:[se("printer"),214,123,28],terminal:[se("emails"),267,110,62],website:[N.printer,146,18,24],transmission:[N.transmission,128,42,38],stickers:[G["sticker-59"],125,39,10],shutdown:[se("terminate_yes"),207,39,22],life:[N["story-life"],110,0,5],android:[N["story-android"],212,82,31],flow:[N["use-map"],480,329,106]};function La(e){let t=E("sy-peek",{"aria-hidden":"true",inert:!0});if(e==="row")t.append(A.things(e)[0]),A.fillRow(t);else{let[a,n,s,m]=qa[e],h=r("img",{alt:"",draggable:!1,"data-cm-kind":"print",onload(){let L=n*this.naturalHeight/this.naturalWidth;Object.assign(this.style,{width:`${100*n/141}%`,height:`${100*L/119}%`,right:`${-100*s/141}%`,bottom:`${-100*m/119}%`})},src:a});t.append(h)}return t}function Ba(){let e=f+1,t=e===p.length,a=t?u(i("story.end")):u(i("story.next",{name:H(e)})),n={"data-keep":"story-corner","aria-label":a,title:a},s=t?r("a",{...n,href:"#view=flow"}):r("button",{...n,type:"button",onclick:()=>$e(1)});s.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M28 4 L99 18 L100 100 H4 Q17 94 18 83Z" fill="transparent"/></svg>',at.replaceChildren(La(t?"flow":p[e]),s)}function Ha(){let e=f===p.length-1,t=(m,h)=>u(i(m,{name:H(h)}));ee.back.replaceChildren(y?Ke(()=>(M(),F(f,!1)),i("story.chapter")):Ke("#view=flow",i("view.flow")));let a=(f||p.length)-1,n=()=>f?$e(-1):(M(),F(a));ee.prev.replaceChildren(x?de("story-back",n,Te("prev"),r("b",{},H(a))):Ot("story-back",t("story.back",a),n,"prev"));let s=e?de("story-next","#view=flow",r("b",{},i("story.end")),Te("next")):de("story-next",()=>$e(1),r("small",{},u(i("story.next",{name:""})).trim())," ",r("b",{},H(f+1)),Te("next"));x&&(s.querySelector("small")?.remove(),s.setAttribute("aria-label",e?u(i("story.end")):t("story.next",f+1))),ee.next.replaceChildren(...x?[ee.play,s]:[s]),Vt.forEach((m,h)=>m.replaceChildren(r("button",{type:"button",class:h===f?"now":h<f?"past":"","data-keep":`story-lamp-${h}`,"aria-current":h===f?"step":null,"aria-label":`${h+1}. ${u(H(h))}, ${u(Ae(h))}`,title:`${h+1}. ${u(H(h))}, ${u(Ae(h))}`,onclick:()=>(M(),F(h))},x?r("b",{},String(h+1)):[r("i",{"aria-hidden":"true"}),r("span",{},D[h].day.slice(0,4))])))}function it(){let e=de("story-play",()=>O?M():Na(),r("i",{class:"sy-sign","aria-hidden":"true"}),i(O?"story.pause":"story.play"));e.querySelector(".sy-sign").innerHTML=A.sign(O?"pause":"play"),O&&e.append(r("i",{class:"sy-run","aria-hidden":"true",style:`--stay:${A.stay}ms`})),na(()=>ee.play.replaceChildren(e))}function ta(){let e=f,t=C.finds?A.finds(p[e],e,C.finds):[],a=`${p[e]} ${t.length}`;q.setAttribute("aria-label",u(i("story.ground")));let n=x&&A.huntLine(p[e]);q.replaceChildren(...n?[n,...t]:t),C.finds&&requestAnimationFrame(Ce),p[e]==="android"&&y&&nt(he),Xt=C.finds,pe.replaceChildren(),Kt(),C.finds&&A.said(p[e],C).then(s=>a.startsWith(`${p[f]} `)&&(pe.replaceChildren(...s),x&&Kt()))}function Kt(){let e=x?pe:q,t=x&&ce.childElementCount;tt.replaceChildren(x||e.childElementCount?r("button",{type:"button","data-keep":"story-below",onclick:()=>{let a=aa();if(a.leaf!==void 0&&a.leaf!==X)return ra(a.leaf);w.scrollTo({top:a.top,behavior:P()?"instant":"smooth"})}},r("span",{}),r("i",{"aria-hidden":"true"})):""),Qt=[e.childElementCount&&{node:e,name:i(x?"story.below.talk":"story.below",{n:e.childElementCount})},t&&!e.childElementCount&&{node:ce,name:i(f?"story.below.more":"story.below.on")}].filter(Boolean),st()}function aa(){let{scrollTop:e,clientHeight:t,scrollHeight:a}=w,n=S.offsetHeight-t,s={top:0,leaf:0,name:i("story.above")},[m]=Qt;return lt&&!X?{top:0,leaf:1,name:i("story.below.on")}:x?n>4&&e<n-4?{top:n+10,name:i("story.below.on")}:m&&e<Math.min(m.node.offsetTop-12,a-t)-4?{top:m.node.offsetTop-12,name:m.name}:s:e>40?s:{top:m.node.offsetTop-12,name:m.name}}function st(){let e=tt.querySelector("button");if(w.classList.toggle("down",w.scrollTop>4),!e)return;let{top:t,name:a,leaf:n}=aa(),s=!t&&n!==1;e.classList.toggle("up",s),e.classList.toggle("off",s&&!X&&w.scrollTop<=4),e.firstChild.textContent=u(a)}var oa=()=>R.classList.toggle("more",R.scrollTop+R.clientHeight<R.scrollHeight-2),Ge=[60,130],Ve=64,lt=!1,X=0;function ra(e){X=e,w.scrollTop=0,Ce(),P()||S.animate([{opacity:0},{opacity:1}],{duration:320,easing:"ease-out"})}function Ce(){if(y||!w.clientHeight)return;let e=h=>(lt=h,h?S.dataset.leaf=X:delete S.dataset.leaf);e(!1);let t=Math.max(_e,Math.round(V.clientWidth*(x?Ut:za))),a=!x&&q.childElementCount?Ge[0]+Ve:14,n=()=>(V.style.setProperty("--letter",`${t}px`),S.offsetHeight<=w.clientHeight-a);for(w.style.setProperty("--deep",`${w.clientHeight}px`);!n()&&t>(x?Ee:_e);)t=Math.max(x?Ee:_e,t-1);if(x&&!n()){for(e(!0),t=Math.max(_e,Math.round(V.clientWidth*Ut));!n()&&t>Ee;)t=Math.max(Ee,t-1);n()||w.style.setProperty("--deep",`${S.offsetHeight}px`)}w.style.setProperty("--screen",`${w.clientHeight}px`),w.style.setProperty("--left",`${Math.max(0,w.clientHeight-S.offsetHeight)}px`);let s=w.clientHeight-S.offsetHeight-Ve,m=s>=Ge[0];q.style.marginTop=x||m?"":`${Math.max(0,s+Ve)}px`,q.style.setProperty("--tall",`${m?Math.min(s,Ge[1]):96}px`),st(),oa()}function na(e){let t=z.root.contains(document.activeElement)&&document.activeElement.closest("[data-keep]")?.dataset.keep,a=document.activeElement?.matches(":focus-visible");e(),t&&!z.root.contains(document.activeElement)&&(z.root.querySelector(`[data-keep="${t}"]:not(:disabled)`)||V.querySelector("#page-title")||z.root.querySelector("[data-keep=story-thing], [data-keep=plate-back]"))?.focus({preventScroll:!0,focusVisible:a})}function ia(){let e=`${p[f]} ${y} ${u(H(f))}`;if(e===Je){Xt!==C.finds&&!y&&ta(),y&&p[f]==="android"&&nt(he);return}let t=Je;if(Je=e,na(()=>{z.lay(la),sa()}),Ce(),t&&!P())for(let a of[S,q,pe,ce,he,Se,ot,at])a.animate([{opacity:0},{opacity:1}],{duration:420,easing:"ease-out"});we({chapter:p[f],step:void 0})}function sa(){Pa(),Da(),Ha(),it(),x&&Ba(),Oa()}var Xe=["open","tabs","redopen"].map(e=>Object.assign(new Image,{className:`sy-${e}`,alt:"",draggable:!1}));function Oa(){let{glow:e,root:t,raw:a}=z,[n,s,m,h]=Ia;if(t.toggleAttribute("data-open",y),e.replaceChildren(...x?Xe:[]),!x)return;for(let v of Xe)v.src||=G[`office-story-${v.className.slice(3)}-dark`];let L=p.map((v,ae)=>a(`tab${ae+1}`)),[,[me]]=L[f],[Q]=L[f],$=L[f+1]?.[0][1]??L[f][2][1]+Ye;for(let v of Xe.slice(1))Object.assign(v.style,{left:`${n/We[0]*100}%`,top:`${s/We[1]*100}%`,width:`${m/We[0]*100}%`,clipPath:`inset(${(Q[1]-1-s)/h*100}% ${(n+m-me-Ye)/m*100}% ${(s+h-$+1)/h*100}% ${(Q[0]-Ye-n)/m*100}%)`})}function la({has:e}){let t=e("typed"),a=e("bigline");return x!==t&&(x=t,sa()),R.replaceChildren(...t?[r("b",{},i("story.ground")),q]:[]),w.replaceChildren(S,...t?[]:[q],pe,ce),V.replaceChildren(...y?[he,...a?[]:[Se]]:[w,tt]),V.classList.toggle("open",y),[{on:y?["big","board"]:["board","page"],node:V},y&&a&&{on:["bigline"],node:Se},!(y&&e("big"))&&{on:["screen","photo"],node:ot},t&&!y&&{on:["typed"],node:R},!y&&{on:["nextpic"],node:at,quad:Ra},...Vt.map((n,s)=>({on:[`light_${s+1}`,`tab${s+1}`],node:n})),...Object.entries(ee).map(([n,s])=>({on:[n],node:s}))].filter(Boolean)}function Fa(){z=qt("story",{box:document.getElementById("page"),lay:la});let{root:e}=z;e.style.setProperty("--fold",`url("${N["story-fold"]}")`),e.addEventListener("click",a=>{let n=a.target.closest("[data-find]");if(n&&!(a.ctrlKey||a.metaKey||a.shiftKey))return a.preventDefault(),M(),C.pick(n.dataset.find);y&&!a.composedPath().some(s=>s.matches?.(".rm-page"))&&(M(),F(f,!1))}),e.addEventListener("wheel",a=>{if(M(),!y&&lt&&!X&&!a.ctrlKey&&a.deltaY>0)return ra(1);!y&&!a.ctrlKey&&!w.contains(a.target)&&!(R.contains(a.target)&&R.scrollHeight>R.clientHeight+1)&&(w.scrollTop+=a.deltaY)},{passive:!0}),w.addEventListener("scroll",st,{passive:!0}),R.addEventListener("scroll",oa,{passive:!0});let t=new ResizeObserver(Ce);for(let a of[w,S,q])t.observe(a);document.addEventListener("keydown",a=>{let n={ArrowLeft:-1,ArrowRight:1}[a.key];!n||!e.isConnected||a.altKey||a.ctrlKey||a.metaKey||document.querySelector("dialog[open]")||a.target.closest?.("input, textarea, select, #card, #bar")||(a.preventDefault(),$e(n))})}function da(e,t){C=e,A=t,z||Fa();let a=String(C.at||"");return(le(a)!==f||a.endsWith(`.${Qe}`)!==y)&&M(),f=le(a),y=a.endsWith(`.${Qe}`),ia(),z.root}var pa=()=>document.body.dataset.view==="story"&&document.getElementById("page").dataset.page==="story"&&!!z?.root.isConnected!==et()&&Ft("story");Nt(pa);addEventListener("resize",pa);var ze={strings:["-------------------------/-///-/","----------------------//-//----/","------------////-----//-///-----","---------//-/////////-///-------","--------/----/-////-////--////-/","--------//--//////-/////-/-//---","--------//-//-//-----//-/-//----","--------///-/-///-///--////----/","--------////-//--//-////-------/","------/----/-----///--//-///-/-/","------/---/------/-//////-/-//--","-----/--/------/-----//./-./..--","----.-//////////-------/-/-//--/","----/--/------/----...///.//.--/","---.-///../---////-..--/-/--/---","---/-/.-----/----.-/..--/.--.--/","---//-.----/----.-/--.--/----.--","--.....-.--.-.--------/.--.---.-","--./-...//--.--/.--..//-/.-.-.-/","-.-.././----..----./.--.--...--/","-...//..----.---..//.--.-..-----","/----------------------///------","/---------////-///--//-///-----/","/--------/////--//-////-/////--/","/-------/-//---//-///////-------","/------/----/---///-//--////-/--","/----..-//////---------///--/---","/----/---/------/---/////////--/","/---/-/------/------.---/.-...--","/---//----//-..-///-----.------/","/--/----.-/-----..-...//..--..-/","/--/.-......--.------//....-----"],facility:["[Draw schem][Facility][89B(7hg553)]","+----------------------------------------------------+","|                                                    |","|                     /''''''''/'   /''''/'          |","|                    /        / '  /    / '          |","|                   /        /  '  '''''' /          |","|                   ''''''''''  '  '____'/           |","|     /'''''''/'    '        '  /     U              |","|    /       / '____'        ' / ____ U ________     |","|    ''''''''' --,  '________'/       H         /9 / |","|    '_______'/  /       U            U        /8 /  |","|        /      /    /'''U''''/'    /'U''/'   /7 /   |","|       /      /    /    -   / '   /  - / '  /6 /    |","|      /      '-----'''''''''' /---'''''' / /5 /     |","|     /             '________'/    '____'/ /4 /      |","|    /                                    /3 /       |","|   /                                    /2 /        |","|  /____________________________________/1 /         |","|                                         /          |","| '--------------------------------------'           |","+All schem [Facility 89B(7hg553)]+-------------------+"],macos:["---- -------- -- ------------","------ --.---- ------- --.------ ---- ----.-",".---- ---- --- ------- -- --- ----------","-- --- - ----- -- ..-- --- ---- -.-- -----","- --.-- -- ---.","---- - -----------.-- ------ ------","-- - .--- -------- ---- ----- ----- --","-.-- ------ ------ -.- -.-- ------ ----.--","----------------- -- .------ ----","-- -- --------","---- -..- .--- -----..- --.-------","--- .----- .--- ----- --- ----.-- --- .---- ----","------. -- --- -------","---- -------- -- . ------.---- -.------","- -------- ---- .- --- -----.- ------- - ----","--- -----..-- ----- --- ----------"]};var ca=await bt({"tour.game.when":["June and July 2016","Июнь и июль 2016"],"tour.game.text":[`INSIDE came out on 29 June 2016, and two weeks later players were already reading the laboratory windows. The glass carries pairs of digits: the first is a column in a table of letters, the second is a row.
The windows gave PITY THIS, BUSY MONSTER and MANUNKIND. That is how a poem by E. E. Cummings begins.`,`INSIDE вышла 29 июня 2016 года, а через две недели игроки уже читали окна лаборатории. На стёклах написаны пары цифр: первая указывает столбец в таблице букв, вторая строку.
Из окон сложилось PITY THIS, BUSY MONSTER и MANUNKIND. Так начинается стихотворение Э. Э. Каммингса.`],"tour.game.alt":["The window with the large 4: under it stand the number pairs 33-11-43-15-43 and 13-42-43-41","Окно с большой цифрой 4, под ней пары чисел 33-11-43-15-43 и 13-42-43-41"],"tour.printer.when":["July 2016 to February 2017","С июля 2016 по февраль 2017"],"tour.printer.text":[`At the end of July i_hate_drm asked on Steam what the printer in the laboratory prints. The same day Atøm found its signs in the game files, and a video by Talhante showed the sheets.
By February 2017 the PC list was complete: 41 different strings of dots, dashes and slashes. There was nothing to read them with yet.`,`В конце июля в теме Steam появился вопрос от i_hate_drm: что печатает принтер в лаборатории? В тот же день его знаки нашлись в файлах игры (находка Atøm), а на видео Talhante стали видны сами листы.
К февралю 2017 года список для ПК был полным: 41 разная строка из точек, тире и косых черт. Прочитать их пока было нечем.`],"tour.printer.alt":["A patient at the printer. The lines on the right follow the source text.","Пациент у принтера. Строки справа набраны по источнику."],"tour.terminal.when":["June 2018","Июнь 2018"],"tour.terminal.text":[`On 4 June 2018 TranceFormation noticed a small printer button on playdead.com. The site replied with a strange page, and people who left an address got an email of zeros and ones from Anthony T. Setrinamairé.
A search for that name led to a YouTube stream, and the title of the stream led to terminal41.link: an old terminal with a log of break-in attempts and a drawing of facility 89B.`,`4 июня 2018 года на playdead.com заметили маленькую кнопку с принтером (находка TranceFormation). Сайт отвечал странной страницей, а тем, кто оставил адрес, приходило письмо из нулей и единиц от Anthony T. Setrinamairé.
По этому имени нашли трансляцию на YouTube, а по её названию сайт terminal41.link. Он выглядел как старый терминал: журнал попыток взлома и чертёж объекта 89B.`],"tour.terminal.alt":["The drawing of facility 89B from terminal41.link, made of typed signs","Чертёж объекта 89B с terminal41.link, набранный знаками"],"tour.transmission.when":["13 to 17 April 2019","С 13 по 17 апреля 2019"],"tour.transmission.text":[`The third word was simply guessed: LIFEDETECTED. The site gave out a drawing with a voice hidden in its transparent layer, and the voice named a page with a huge picture that looked like noise.
Six almost black colours in it showed a planet and an address. The page there asked to confirm a shutdown and started a countdown. After 17 April only [all systems hibernating] was left on terminal41.link.`,`Третье слово просто угадали: LIFEDETECTED. Сайт отдал рисунок с голосом в прозрачном слое, а голос назвал страницу с огромной картинкой, похожей на помехи.
Шесть почти чёрных цветов показали в ней планету и адрес. Страница по этому адресу просила подтвердить отключение и запустила обратный отсчёт. 17 апреля на terminal41.link осталась только надпись [all systems hibernating].`],"tour.transmission.alt":["The planet of 48 by 48 squares that was hidden in the noise","Планета из 48 на 48 клеток, спрятанная в шуме"],"tour.shutdown.when":["21 April 2020","21 апреля 2020"],"tour.shutdown.text":[`Panda found the full address in an open file list on terminal41.link, and Santi recognised it from the stickers. The pages behind it led to one question with two answers, y and n: shut the terminal down, yes or no?
aperson1 posted the link with the answer y in the chat. Seven hours later the site showed only “Not Found”.`,`Полный адрес нашёлся в открытом списке файлов на terminal41.link (находка Panda). То, что это адрес со стикеров, стало ясно благодаря Santi. Страницы за ним вели к одному вопросу с двумя ответами, y и n: отключить терминал, да или нет?
В чате появилась ссылка с ответом y от aperson1. Через семь часов вместо сайта осталась надпись «Not Found».`],"tour.shutdown.alt":["Photo of a screen: terminal41.link asks to confirm the shutdown with y or n","Фото экрана: terminal41.link просит подтвердить отключение, y или n"],"tour.stickers.when":["December 2019 to March 2020","С декабря 2019 по март 2020"],"tour.stickers.text":[`In December the first owners opened their Collector’s Editions. The wrapping of the game is sealed with a white sticker: a number, a symbol (a slash, a dash or a dot) and a faint piece of a picture.
There turned out to be nine different pieces. The last one was found in March, and together they showed a printer and signs that looked like an address.`,`В декабре первые владельцы открыли коллекционные издания. Упаковку игры скрепляет белый стикер. На нём номер, знак (косая черта, тире или точка) и едва заметный фрагмент картинки.
Разных фрагментов оказалось девять. Последний нашёлся в марте, и вместе они показали принтер и знаки, похожие на адрес.`],"tour.stickers.alt":["Sticker 059 with a slash on the wrapping of the game","Стикер 059 с косой чертой на упаковке игры"],"tour.android.when":["2026","2026"],"tour.android.text":[`In spring 2026, a sound in the game files revealed a picture of a person in a spacesuit at a cliff.
INSIDE came to Android on 20 November.
On 24 November Kappa showed two acorns, one on the taped printer and one under it.
Both use the model Acorn43.
What does 43 mean?
Do the sticker symbols form a message?`,`Весной 2026 года в звуке из файлов игры нашли рисунок человека в скафандре на краю обрыва.
20 ноября INSIDE вышла на Android.
24 ноября Kappa показал два жёлудя.
Один лежит на заклеенном принтере, другой под ним.
Что значит число 43 в имени общей модели Acorn43?
Есть ли послание в ряду знаков на стикерах?`],"tour.android.alt":["The printer in the Android version: red tape over the slot for paper and an acorn on top","Принтер в версии для Android: щель для бумаги заклеена красной лентой, сверху лежит жёлудь"],"tour.website.when":["July 2018","Июль 2018"],"tour.website.text":[`On 1 July playdead.com accepted MULTIPLEPROBESDISPATCHED from the iPhone printer.
Six days later it accepted NEWPLANETDISCOVERED, hidden in the Xbox strings in Braille.
Each time the site returned a picture with a coloured stripe.
The PC strings formed an acorn marked 41.
In June 2021, 4987372 and Pitch Bright showed how the dots gave LIFEDETECTED.`,`1 июля сайт playdead.com принял слово MULTIPLEPROBESDISPATCHED с принтера на iPhone.
Через шесть дней подошло NEWPLANETDISCOVERED, записанное шрифтом Брайля в строках Xbox.
Оба раза сайт выдавал картинку с цветной полосой.
Строки с ПК сложились в жёлудь с числом 41.
В июне 2021 года 4987372 и Pitch Bright показали, как из точек получилось LIFEDETECTED.`],"tour.website.alt":["An acorn of red and orange squares on blue, with the number 41 in the corner","Жёлудь из красных и оранжевых клеток на синем, в углу число 41"],"tour.life.when":["June 2020 and June 2021","Июнь 2020 и июнь 2021"],"tour.life.text":[`In June 2020 INSIDE came to the Mac. The 16 strings of its printer were laid over the Cummings poem, and a phrase came out: HIBERNATION IN PROGRESS REBOOT PENDING.
A year later the acorn was solved too. “Acorn” is a pattern in the Game of Life, and its 41st step laid over the picture gives the words LIFE DETECTED. The word that was guessed in 2019 really was in the printer.`,`В июне 2020 года INSIDE вышла на Mac. Шестнадцать строк её принтера наложили на стихотворение Каммингса, и вышла фраза HIBERNATION IN PROGRESS REBOOT PENDING.
Через год поддался и жёлудь. «Жёлудем» называют фигуру из игры «Жизнь», и её 41-й шаг, наложенный на картинку, даёт слова LIFE DETECTED. То есть слово, которое угадали в 2019 году, и правда было в принтере.`],"tour.life.alt":["Step 41 of the Game of Life laid over the acorn: the orange squares read LIFE DETECTED","Шаг 41 игры «Жизнь» поверх жёлудя: оранжевые клетки складываются в LIFE DETECTED"],"tour.row.when":["2021 to 2025","С 2021 по 2025"],"tour.row.text":[`In March 2021 members checked if the row of symbols on the stickers repeats. The shortest length that fits is 108: stickers whose numbers are 108 apart carry the same symbol.
Since then the missing symbols have turned up one at a time, in eBay offers, in unboxing videos and in the boxes of owners. Sticker 470, found in June 2025, fits this row too.`,`В марте 2021 года проверили, повторяется ли ряд знаков на стикерах. Самая короткая длина, которая подходит, это 108: если между номерами стикеров разница в 108, то и знак у них один.
С тех пор недостающие знаки находятся по одному: в объявлениях на eBay, в видео с распаковкой, в коробках у владельцев. Стикер 470, найденный в июне 2025 года, тоже вписался в этот ряд.`],"tour.row.alt":["The 108 places of the sticker row with every known symbol","Ряд стикеров из 108 мест со всеми известными знаками"]},()=>import("./lang-40170264.js"));var ha=`@layer parts{/* The tab Story. tour.js puts these rules on. */\r
body[data-view=story] #page { background: none; overflow-anchor: auto; }\r
.sheet-page.page-story { display: block; max-width: none; padding: 0; }\r
.tale-reel { position: relative; isolation: isolate; }\r
.tale-reel > .ropes { z-index: 2; }\r
.tale-open { position: relative; z-index: 3; display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 8px 36px; align-items: baseline; padding: 11px clamp(28px, 4.2vw, 84px) 12px; background: var(--page); }\r
.sheet-page .tale-open h2 { font: var(--panel-name); outline: none; }\r
.sheet-page .tale-open p { margin: 0; font-size: 17px; line-height: 1.5; color: var(--ink); text-wrap: pretty; }\r
\r
.story-step { position: relative; isolation: isolate; display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: clamp(36px, 4vw, 80px); align-items: center; min-height: calc(100dvh - var(--top) - var(--strip)); padding: clamp(24px, 4vh, 56px) clamp(28px, 4.2vw, 84px); overflow: clip; }\r
.story-step.turned { grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr); }\r
.story-step.turned .tale-hold { order: 2; }\r
.tale .soil[data-print]::after { left: 46px; top: 18px; font-size: 21px; line-height: 1.24; }\r
.tale-game > .soil { background: radial-gradient(60% 70% at 32% 46%, #c4cfd0, #98a7a9 78%); }\r
:root[data-theme=dark] .tale-game > .soil { background: radial-gradient(60% 70% at 32% 46%, #33434a, #0d1214 78%); }\r
.tale-game > .soil[data-print]::after { color: color-mix(in srgb, var(--ink) 6%, transparent); font-size: 34px; line-height: 1.7; }\r
.tale-life > .soil[data-print]::after { font-size: 19px; }\r
.tale-website > .soil { color: #cdd3ce; }\r
.tale :is(.tale-stickers, .tale-row) > .soil { background-size: cover; }\r
.tale-android > .soil { background: radial-gradient(70% 80% at 34% 46%, #d0d6d5, #99a6a7 82%); }\r
:root[data-theme=dark] .tale-android > .soil { background: radial-gradient(70% 80% at 34% 46%, #6b6466, #231f20 82%); }\r
\r
.tale-hold { position: relative; justify-self: center; max-width: 100%; }\r
.tale-hold:has(> .tale-big) { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: center; width: 100%; }\r
.tale-big { display: grid; justify-items: center; width: 100%; min-height: 0; padding: 0; border: 0; border-radius: 0; background: none; cursor: zoom-in; }\r
.tale-hold img { --tall: min(66dvh, 820px); display: block; box-sizing: content-box; width: min(100% - 20px, var(--wide), var(--tall) * var(--ratio)); height: auto; aspect-ratio: var(--ratio); border: 10px solid var(--note); background: #0b0e0f; box-shadow: var(--deep); }\r
.tale-hold .px { --tall: min(64dvh, 820px); image-rendering: pixelated; }\r
.tale-game .tale-hold img { --tall: min(56dvh, 720px); }\r
.tale-decode { position: relative; display: flex; flex-wrap: wrap; justify-content: center; gap: 12px 34px; width: max-content; max-width: calc(100% - 40px); margin: -34px auto 0; padding: 15px 22px 17px; background: var(--note); box-shadow: var(--deep); }\r
.tale-decode div { display: flex; gap: 7px; }\r
.tale-decode span { width: clamp(36px, 3vw, 56px); text-align: center; }\r
.tale-decode i { display: block; font: 600 15px/1.5 var(--sans); color: #3a4547; }\r
.tale-decode b { display: block; background: #a81e2b; color: #ffffff; font: 750 clamp(28px, 2.4vw, 44px)/1.18 var(--head); }\r
.tale-paper { margin: 0; padding: 26px 34px 30px; background: #f6f7f3; color: #171c1d; font: 600 clamp(12px, 1.62vh, 18px)/1.22 var(--mono); letter-spacing: 0.09em; box-shadow: var(--deep); transform: rotate(-0.6deg); }\r
.tale-printer .tale-hold { margin-left: -14%; }\r
.tale-pinned { position: absolute; right: -34%; bottom: -50px; width: 60%; transform: rotate(1.1deg); }\r
.tale-hold .tale-pinned img { width: calc(100% - 16px); border-width: 8px; }\r
@media (min-width: 1001px) and (max-height: 820px) { .tale-pinned { bottom: -14px; width: 48%; } }\r
.tale-screen { margin: 0; padding: 26px 30px; background: #030605; color: #d5f3e0; font: 500 clamp(12px, 1.02vw, 20px)/1.2 var(--mono); box-shadow: 0 0 0 2px #1d3a2a, var(--deep); }\r
.tale-grid { display: grid; grid-template-columns: repeat(9, clamp(26px, min(5.4dvh, 3.2vw), 58px)); grid-auto-rows: clamp(26px, min(5.4dvh, 3.2vw), 58px); gap: 3px; padding: 10px; background: var(--tray); box-shadow: var(--deep); }\r
.tale-grid span { display: grid; place-items: center; background: var(--hole); color: var(--hole-ink); font: 500 13px/1 var(--sans); font-variant-numeric: tabular-nums; }\r
.tale-grid .known { background: #e6e6df; color: #12181a; }\r
.tale-grid span.heard { background: repeating-linear-gradient(135deg, #66572d 0 3px, #352f1e 3px 6px); color: #fff; }\r
.tale-grid svg { width: 62%; fill: currentColor; }\r
:is(.tale, .sy-stage) .tale-grid { --turn: #ffc66d; --step: 11.1111%; grid-template-rows: var(--first, auto) var(--bend, 14px); }\r
.tale .tale-grid span { aspect-ratio: 1; min-width: 0; }\r
:is(.tale, .sy-stage) .tale-grid span:first-child { position: relative; box-shadow: inset 0 0 0 clamp(2px, var(--cell, 32px) * .09, 4px) var(--turn); }\r
:is(.tale, .sy-stage) .tale-grid span:first-child::before { content: ''; position: absolute; inset: 0 auto 0 0; width: 24%; background: var(--turn); clip-path: polygon(0 22%, 100% 50%, 0 78%); }\r
:is(.tale, .sy-stage) .tale-grid::before {\r
  content: ''; grid-row: 2; grid-column: 1 / -1; background: var(--turn);\r
  --start: calc(var(--step) / 2); --finish: calc(100% - var(--start));\r
  clip-path: polygon(calc(var(--finish) - 1px) 0, calc(var(--finish) + 1px) 0,\r
    calc(var(--finish) + 1px) 43%, calc(var(--start) + 1px) 43%, calc(var(--start) + 1px) 60%,\r
    calc(var(--start) + var(--step) * .19) 60%, var(--start) 100%, calc(var(--start) - var(--step) * .19) 60%,\r
    calc(var(--start) - 1px) 60%, calc(var(--start) - 1px) 22%, calc(var(--finish) - 1px) 22%);\r
}\r
\r
.tale-text { position: relative; z-index: 3; min-width: 0; padding: clamp(18px, 2.8vh, 34px) clamp(22px, 1.8vw, 36px); background: var(--page); box-shadow: var(--deep); }\r
.sheet-page .tale-when { margin: 0; font-size: 16px; font-weight: 600; color: var(--soft); }\r
.sheet-page .tale-text h2 { margin: 4px 0 clamp(8px, 1.5vh, 16px); font: var(--page-name); text-wrap: balance; }\r
.sheet-page .tale-text .said { margin: 0; font-size: 17px; line-height: 1.5; text-wrap: pretty; }\r
.sheet-page .tale-text .said + .said { margin-top: 0.75em; }\r
.tale-talk { min-height: calc(var(--said) * 80px); margin-top: clamp(10px, 1.8vh, 20px); border-radius: 6px; background: var(--chat); }\r
.tale-talk .msg { margin: 0; padding: 11px 14px 10px; background: none; } .tale-talk .msg + .msg { padding-top: 0; }\r
.tale-talk .msg .acts { margin-top: 4px; } .tale-talk .msg .acts :is(a, button) { min-height: 0; padding: 0; border: 0; background: none; color: var(--soft); font-size: 14px; font-weight: 500; text-decoration: underline; text-underline-offset: 0.2em; }\r
.tale-finds { display: grid; grid-template-columns: repeat(var(--sum), minmax(0, 1fr)); gap: 12px; min-height: 130px; margin-top: clamp(12px, 2vh, 22px); }\r
.tale-finds a { min-width: 0; text-decoration: none; font-size: 14px; line-height: 1.25; }\r
:is(.sy-finds, .tale-finds) .thumb { grid-template: minmax(0, 1fr) / minmax(0, 1fr); }\r
:is(.sy-finds, .tale-finds) .thumb img { min-width: 0; min-height: 0; object-fit: contain; object-position: center; }\r
.tale-finds .thumb { display: grid; width: 100%; height: clamp(56px, 8.4vh, 96px); border-radius: 0; border-bottom: 4px solid var(--state, var(--thing)); }\r
:is(.sy-finds, .tale-finds) [data-find="collectors_edition"] .thumb { width: auto; max-width: 100%; aspect-ratio: 1; margin-inline: auto; grid-template: minmax(0, 1fr) / minmax(0, 1fr); filter: none; border-bottom: 0; box-shadow: 0 3px var(--state, var(--thing)); }\r
:is(.sy-finds, .tale-finds) [data-find="collectors_edition"] .thumb::after { display: none; }\r
:is(.sy-finds, .tale-finds) [data-find="collectors_edition"] .thumb img { object-fit: contain; object-position: center; min-height: 0; }\r
.tale-finds b { display: -webkit-box; text-wrap: balance; margin-top: 6px; overflow: hidden; font-weight: 600; overflow-wrap: break-word; -webkit-box-orient: vertical; -webkit-line-clamp: 4; }\r
.tale-finds a:hover b { text-decoration: underline; }\r
.tale-end { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; margin-top: 18px; padding-top: 14px; border-top: 1px solid var(--line); }\r
.sheet-page .tale-end > p { flex: 1 0 100%; margin: 0; }\r
.tale-end .quiet { min-height: 42px; padding: 0 18px; color: var(--ink); }\r
\r
.story-go { position: sticky; bottom: 0; z-index: 6; display: grid; grid-template-columns: auto auto minmax(0, 1fr) minmax(0, 17rem) auto auto; align-items: center; gap: 0 28px; height: var(--strip); padding: 0 var(--pad); background: var(--page); box-shadow: 0 -2px 14px var(--fall); }\r
.story-go button { min-height: 0; }\r
.tale-play { display: grid; place-items: center; width: 46px; height: 46px; margin-right: -13px; padding: 0; border: 0; border-radius: 50%; background: var(--ink); color: var(--page); }\r
.tale-play { position: relative; }\r
.tale-play[style*='--done']::after { content: ''; position: absolute; inset: -6px; border-radius: 50%; background: conic-gradient(var(--red) var(--done), var(--page3) 0); -webkit-mask: radial-gradient(closest-side, transparent calc(100% - 4px), #000 calc(100% - 3px)); mask: radial-gradient(closest-side, transparent calc(100% - 4px), #000 calc(100% - 3px)); }\r
.tale-talk:not([hidden]), .tale-finds > a { animation: tale-in 0.5s; }\r
@keyframes tale-in { from { opacity: 0; } }\r
.tale-play:hover { background: var(--red); color: var(--on); }\r
.tale-when-now { min-width: 11.5rem; }\r
.tale-count { display: block; font-size: 13px; line-height: 1.25; color: var(--soft); }\r
.tale-when-now strong { display: block; font: 750 27px/1.05 var(--head); white-space: nowrap; }\r
.story-go > b { font: 750 25px/1.02 var(--head); text-wrap: balance; }\r
.story-go > .sq { width: 44px; height: 44px; background: var(--page2); color: var(--ink); }\r
.story-go > .sq:hover:not(:disabled) { background: var(--page3); }\r
.story-go > .sq:disabled { opacity: 0.35; border: 0; }\r
.story-go > .main { width: 58px; height: 44px; margin-left: -22px; padding: 0; }\r
.tale-rail { position: relative; height: 72px; cursor: pointer; touch-action: none; }\r
.tale-bars { position: absolute; inset: 0 0 auto; height: 33px; color: var(--barless); }\r
.tale-bars svg { display: block; width: 100%; height: 100%; fill: currentColor; }\r
.tale-line, .tale-past { position: absolute; left: 0; top: 37px; height: 4px; border-radius: 2px; }\r
.tale-line { right: 0; background: var(--page3); }\r
.tale-past { background: var(--red); }\r
.tale-mark { position: absolute; top: 39px; width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px; border-radius: 50%; background: var(--ink); box-shadow: 0 0 0 2px var(--page); }\r
.tale-knob { position: absolute; top: 39px; width: 22px; height: 22px; margin: -11px 0 0 -11px; border-radius: 50%; background: var(--red); box-shadow: inset 0 0 0 2px var(--red), inset 0 0 0 4px var(--page); }\r
.tale-rail:has(input:focus-visible) .tale-knob { box-shadow: 0 0 0 2px var(--page), 0 0 0 5px var(--ink); }\r
.tale-rail input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; pointer-events: none; }\r
.tale-years span { position: absolute; top: 50px; padding-left: 7px; border-left: 1px solid var(--line); font-size: 14px; line-height: 1.5; color: var(--soft); font-variant-numeric: tabular-nums; }\r
.slim .tale-years span:nth-child(even) { display: none; }\r
.slim .story-go { grid-template-columns: auto auto minmax(0, 1fr) auto auto; } .slim .story-go > b { display: none; }\r
[data-motion=less] :is(.tale-knob, .tale-past) { transition: none; }\r
\r
@media (max-width: 1500px) {\r
  .story-step { gap: 36px; padding-block: 24px; }\r
  .sheet-page .tale-open p { font-size: 16px; } .sheet-page .tale-text .said { font-size: 16px; line-height: 1.45; }\r
  .sheet-page .tale-text h2 { font-size: clamp(36px, 3.1vw, 48px); margin: 2px 0 8px; }\r
  .story-go { column-gap: 20px; grid-template-columns: auto auto minmax(0, 1fr) minmax(0, 12.5rem) auto auto; } .story-go > b { font-size: 21px; } .story-go > .main { margin-left: -14px; }\r
  .tale-when-now { min-width: 9.6rem; } .tale-when-now strong { font-size: 22px; } .tale-play { width: 42px; height: 42px; margin-right: -8px; }\r
  .tale-finds { min-height: 112px; gap: 10px; } .tale-finds a { font-size: 13px; }\r
}\r
@media (max-width: 1179.9px) {\r
  .tale-open { grid-template-columns: minmax(0, 1fr); gap: 4px; }\r
  .story-step, .story-step.turned { grid-template-columns: minmax(0, 1fr); gap: 28px; min-height: 0; padding-block: 48px 56px; }\r
  .story-step.turned .tale-hold { order: 0; }\r
  .tale-hold img { --tall: 62dvh; } .tale-printer .tale-hold { margin-left: 0; } .tale-pinned { right: -8%; }\r
  .story-go { grid-template-columns: auto auto minmax(0, 1fr) auto auto; } .story-go > b { display: none; }\r
  .tale-screen { font-size: clamp(9px, 1.8vw, 18px); }\r
  .tale-grid { grid-template-columns: repeat(9, clamp(30px, 5.4vw, 58px)); grid-auto-rows: clamp(30px, 5.4vw, 58px); }\r
}\r
@media (max-width: 860px), (max-height: 520px) {\r
  .tale-open { padding: 14px 16px; }\r
  .sheet-page .tale-open h2 { font-size: 38px; } .sheet-page .tale-open p { font-size: 16px; line-height: 1.4; }\r
  .story-step, .story-step.turned { padding: 40px 12px 44px; gap: 0; }\r
  .tale-hold { margin-bottom: 26px; }\r
  .tale-hold img { border-width: 6px; } .tale-hold .px { --tall: min(60dvh, 400px); }\r
  .tale-decode { padding: 10px 14px 12px; gap: 8px 22px; } .tale-decode span { width: 30px; } .tale-decode b { font-size: 26px; } .tale-decode i { font-size: 13px; }\r
  .tale-stickers .tale-hold img { --tall: 56dvh; }\r
  .tale-paper { width: max-content; margin-inline: auto; padding: 16px 18px 20px; font-size: min(3.4vw, 14px); } .tale-pinned { position: relative; right: auto; bottom: auto; width: auto; margin: -22px 0 0 18%; } .tale-hold .tale-pinned img { border-width: 5px; }\r
  .tale-screen { padding: 14px 12px; font-size: min(2.55vw, 14px); }\r
  .tale-grid { grid-template-columns: repeat(9, minmax(0, 1fr)); grid-auto-rows: auto; width: min(86vw, 52dvh); gap: 2px; padding: 6px; } .tale-grid span { aspect-ratio: 1; font-size: 11px; }\r
  .tale-text { padding: 20px 16px 22px; }\r
  .sheet-page .tale-text h2 { font-size: 38px; margin: 4px 0 10px; } .sheet-page .tale-text .said { font-size: 17px; }\r
  .tale-finds { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 12px; min-height: calc(var(--rows) * 142px); } .tale-finds a { font-size: 14px; } .tale-finds .thumb { height: 92px; } .tale-finds > :first-child:nth-last-child(odd) { grid-column: 1 / -1; }\r
  .tale-end > a { flex: 1 0 40%; justify-content: center; min-height: 44px; } .tale-end > .plain { display: inline-flex; align-items: center; }\r
  .tale-talk { min-height: calc(var(--said) * 156px); } .tale-talk .msg .acts :is(a, button) { min-height: 44px; }\r
  .tale .soil[data-print]::after { left: 22px; font-size: 14px; } .tale-game > .soil[data-print]::after { font-size: 24px; }\r
  .tale .story-go { grid-template-columns: auto minmax(0, 1fr) auto auto; gap: 0 10px; height: 64px; padding: 0 10px 0 12px; }\r
  .tale-play { width: 44px; height: 44px; margin: 0; }\r
  .tale-rail, .tale-when-now strong { display: none; }\r
  .tale-when-now { min-width: 0; grid-area: 1 / 2; } .tale-count { font-size: 13px; }\r
  .tale .story-go > b { display: block; grid-area: 1 / 2; align-self: start; margin-top: 28px; font-size: 18px; line-height: 0.95; }\r
  .story-go > .tale-when-now { align-self: start; margin-top: 9px; }\r
  .story-go > .main { width: 56px; margin: 0; }\r
}\r
@media (max-height: 520px) and (min-width: 700px) {\r
  .story-step, .story-step.turned { grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); gap: 18px; align-items: start; padding: 24px 16px 28px; }\r
  .story-step .tale-text { grid-column: 2; grid-row: 1; } .story-step .tale-hold { grid-column: 1; grid-row: 1; margin: 0; }\r
  .tale-hold img, .tale-hold .px, .tale-stickers .tale-hold img, .tale-game .tale-hold img { --tall: 60dvh; } .tale-paper { font-size: 8px; } .tale-pinned { margin-top: -40px; } .tale-screen { font-size: 6.4px; }\r
  .tale-grid { width: 46dvh; } .tale-grid span { font-size: 0; }\r
  .story-go { height: 52px; }\r
}\r
}`;vt(ca);ve("tour",ha);var pt={...N,"story-sticker":G["sticker-59"],"step-edition":G["sticker-59"]},ge=Date.parse("2016-06-01"),Ne=Date.now(),Ka=108,Pe=9500,ga=.3,Ie=.64,Wa=1120,dt=e=>e*e*e*(e*(6*e-15)+10),Ya="14-42-54-55   54-32-42-44   21-15-44-55   33-53-43-44-54-51-34   33-11-43-15-43   13-42-43-41   ",Ja={play:"M6 3.500 16.500 10 6 16.500z",pause:"M5 4h3.500v12H5zM11.500 4H15v12h-3.500z",back:"M12 5 7 10l5 5",next:"M8 5.500 12.500 10 8 14.500"},Ga="https://discord.gg/dS7uYDNzrw",T=()=>document.getElementById("page"),te=e=>100*((typeof e=="string"?Date.parse(e):e)-ge)/(Ne-ge),ct=(e,t=!1)=>`<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="${Ja[e]}" ${t?'fill="currentColor"':'fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"'}/></svg>`,ma=e=>e==="stickers"?Lt(59):u(i(`tour.${e}.alt`)),W=(e,t,a,n,s="")=>r("button",{type:"button",class:"tale-big",title:i("picture.enlarge"),onclick:()=>$t([{src:pt[e],name:u(i(`tour.${t}`)),about:ma(t),w:a,h:n}],0,r)},r("img",{class:s,style:`--wide:${a}px;--ratio:${(a/n).toFixed(4)}`,src:pt[e],alt:ma(t),width:a,height:n,loading:"lazy",decoding:"async"})),fa=(e,t,a)=>r("pre",{class:a,role:"img","aria-label":u(i(`tour.${t}.alt`))},e.join(`
`)),Va=e=>r("div",{class:"tale-decode",role:"img","aria-label":e.map(t=>t.map(([,a])=>a).join("")).join(" ")},e.map(t=>r("div",{},t.map(([a,n])=>r("span",{},r("i",{},a),r("b",{},n)))))),Xa={m2023_01_chart:"chart",m2026_09_oddheader:"video"},Y={game:{ground:"game_world",under:Array.from({length:24},(e,t)=>Ya.repeat(5).slice(t*7)).join(`
`),big:()=>[W("game","game",1120,689),Va([[["33","M"],["11","A"],["43","N"],["15","U"],["43","N"]],[["13","K"],["42","I"],["43","N"],["41","D"]]])],finds:["glass_4","polybius","busy_monster","pity_this","cummings_poem"]},printer:{ground:"printer",big:()=>[fa(ze.strings,"printer","tale-paper"),r("div",{class:"tale-pinned"},W("story-room","printer",4800,2160))],finds:["printer","pc_strings","pc_short_strings","xbox_strings"]},terminal:{ground:"terminal41",big:()=>fa(ze.facility,"terminal","tale-screen"),said:["460642907284570134"],finds:["site_input","emails","youtube_stream","breachlog","viewgate_input"]},website:{ground:"website",big:()=>W("printer","website",640,640,"px"),said:["465923213243842560","465941575164493824"],finds:["ios_strings","xbox_circle","braille","acorn_41"]},transmission:{ground:"transmission",big:()=>W("transmission","transmission",720,720,"px"),said:["566447964415983616"],sounds:["hidden_voice"],finds:["lifedetected","hidden_voice","gate_98","planet_48","sd_warning"]},stickers:{ground:"stickers",big:()=>W("story-sticker","stickers",880,880),said:["655544476131000339"],finds:["collectors_edition","sticker_symbols","sticker_backgrounds","cover_details"]},shutdown:{ground:"shutdown",big:()=>W("shutdown","shutdown",860,461),said:["702049654040166451"],finds:["page_534brn","terminate_41","terminate_confirm","not_found"]},life:{ground:"printer",under:Array.from({length:48},(e,t)=>Array(3).fill(ze.macos[t%16].padEnd(62)).join("")).join(`
`),big:()=>W("story-life","life",640,640,"px"),said:["852614217034104892"],finds:["macos_strings","poem_overlay","life_step_41","hibernation"]},row:{ground:"stickers",big:()=>r("div",{class:"tale-grid",role:"img","aria-label":u(i("tour.row.alt"))},Array.from({length:Ka},(e,t)=>r("span",{},String(t+1)))),finds:["z192","z201","m2023_01_chart","z334","sticker_symbols"]},android:{ground:"android",big:()=>W("story-android","android",1120,630),finds:["climber_picture","m2026_09_oddheader","new_0","new_1","sticker_symbols"]}},Qa=({ground:e,under:t})=>{let a=zt(e);return t&&(a.dataset.print=t),a},ua=e=>e==="stickers"&&ie&&r("a",{class:"story-hunt",href:"#view=stickers&at=hunt","data-keep":"story-hunt",title:ie[Z()]},Ht()," ›"),ya=(e,t,a)=>{let n=a.at.get(e),s=Xa[e];return s?r("a",{href:`#view=news&at=${e}`,"data-event":e,"data-keep":`story-${t}-${e}`},r("span",{class:"thumb"},r("img",{src:pt[`step-${s}`],alt:"",loading:"lazy",decoding:"async"})),r("b",{},i(`story.${s}`))):n&&r("a",{href:`#view=flow&find=${e}`,"data-find":e,"data-keep":`story-${t}-${e}`,"data-state":_t(n,""),title:Fe(n.title)},Ct({...n,part:!1,focus:null},!0),r("b",{},kt(wt(`story.at.${e}`)?u(i(`story.at.${e}`)):Fe(n.title))))},xa=()=>r("div",{class:"tale-end"},r("p",{},i("story.join")),r("a",{class:"solid",href:"#view=flow"},i("story.end")),r("a",{class:"quiet",href:"#view=stickers"},i("view.stickers")),r("a",{class:"plain",href:"#view=open"},i("story.open")),r("a",{class:"plain",href:Ga,target:"_blank",rel:"noopener noreferrer"},i("story.discord"))),ba=(e,t)=>Promise.all((Y[e].said||[]).map(a=>t.message(a).catch(()=>null))).then(a=>a.filter(Boolean)),wa=e=>St().then(()=>{let t=At(),a=[...e.querySelectorAll(".tale-grid span")];if(!(!t||!a.length))for(let{n,symbol:s,heard:m}of Dt(t)){let h=a[n-1];!h||!Ue[s]||(m?(h.className="heard",h.title=n+" · "+u(i("stickers.legend.told"))):(h.className="known",h.innerHTML=`<svg viewBox="0 0 24 24">${Pt[Ue[s]]}</svg>`))}});function Za({name:e},t,a){let n=Y[e],s=r("div",{class:"tale-text"},r("p",{class:"tale-when"},i(`tour.${e}.when`)),r("h2",{},i(`tour.${e}`)),i(`tour.${e}.text`).split(`
`).map(m=>r("p",{class:"said"},m)),ua(e),n.sounds&&je(n.sounds),n.said&&r("div",{class:"tale-talk","aria-busy":"true",style:`--said:${n.said.length}`}),r("div",{class:"tale-finds",role:"group","aria-label":i("story.ground"),style:`--sum:${n.finds.length};--rows:${Math.ceil(n.finds.length/2)}`}),t===D.length-1&&xa());return s.addEventListener("click",m=>{let h=m.target.closest("[data-find]");!h||m.ctrlKey||m.metaKey||m.shiftKey||(m.preventDefault(),a(h.dataset.find))}),r("section",{class:`story-step tale-${e}${t%2?" turned":""}`,"data-chapter":e,"aria-label":`${t+1}. ${u(i(`tour.${e}`))}`},Qa(n),r("div",{class:"tale-hold"},n.big()),s)}function eo(){let e=null,t=-1,a=0,n=0,s=0,m=0,h=0,L=0,me=null,Q=new Set,$=D.map((o,l)=>Za(o,l,g=>e.pick(g))),v=r("div",{class:"tale-reel"},r("header",{class:"tale-open"},r("h2",{id:"page-title",tabIndex:-1},i("tour.title")),r("p",{},i("tour.about"))),$),ae=(o,l,g)=>{let d=r("button",{type:"button",class:l,"data-keep":`story-${o}`,onclick:g});return d.innerHTML=ct(o,o==="play"),d},J=ae("play","tale-play",()=>h?K():Ta()),oe=ae("back","sq",()=>ne(t-1)),fe=ae("next","main",()=>t===p.length-1?e.go("flow"):ne(t+1)),De=r("span",{class:"tale-count"}),Re=r("strong",{}),ue=r("b",{"aria-live":"polite"}),ht=r("i",{class:"tale-knob"}),gt=r("i",{class:"tale-past"}),mt=r("div",{class:"tale-bars"}),j=r("input",{type:"range",min:0,max:p.length-1,step:1,"aria-label":i("story.steps"),"data-keep":"story-days",oninput:()=>(K(),ne(+j.value))}),ft=D.map(({day:o})=>r("i",{class:"tale-mark",style:`left:${te(o)}%`})),va=Array.from({length:new Date(Ne).getUTCFullYear()-2015},(o,l)=>r("span",{style:`left:${Math.max(0,te(`${2016+l}-01-01`))}%`},l?String(2016+l):"’16")),ut=r("div",{class:"tale-rail",onpointerdown:o=>{let l=ut.getBoundingClientRect(),g=100*(o.clientX-l.left)/l.width,d=D.map(({day:b},k)=>[Math.abs(te(b)-g),k]).sort((b,k)=>b[0]-k[0])[0],c=new Date(ge+g/100*(Ne-ge)).toISOString().slice(0,10);o.preventDefault(),K(),j.focus({preventScroll:!0}),ne(d[0]<1.4?d[1]:Bt(c))}},mt,r("i",{class:"tale-line"}),gt,ft,ht,r("div",{class:"tale-years","aria-hidden":"true"},va),j),ka=r("nav",{class:"story-go","aria-label":i("story.steps")},J,r("div",{class:"tale-when-now"},De,Re),ut,ue,oe,fe),_=r("div",{class:"tale"},v,ka),ye=o=>o?$[o].getBoundingClientRect().top-T().getBoundingClientRect().top+T().scrollTop:0;function qe(o){if(o===t)return;t=o;let{name:l}=D[o],g=o===p.length-1;if($.forEach((d,c)=>d.classList.toggle("now",c===o)),De.textContent=u(i("tour.count",{n:o+1,all:p.length})),Re.textContent=u(i(`tour.${l}.when`)),ue.textContent=u(i(`tour.${l}`)),h)for(let d of[Re,ue])d.animate([{opacity:0},{opacity:1}],500);j.value=o,j.setAttribute("aria-valuetext",`${De.textContent}: ${ue.textContent}`),ft.forEach((d,c)=>d.classList.toggle("now",c===o)),oe.disabled=!o,oe.setAttribute("aria-label",u(o?i("story.back",{name:i(`tour.${p[o-1]}`)}):i("tour.back"))),fe.setAttribute("aria-label",u(g?i("story.end"):i("story.next",{name:i(`tour.${p[o+1]}`)}))),fe.title=fe.getAttribute("aria-label"),oe.title=oe.getAttribute("aria-label"),we({chapter:l,step:void 0})}function Le(o=0){let l=T().scrollTop+1,g=$.map((k,I)=>ye(I)),d=Math.max(0,g.findLastIndex(k=>k<=l)),c=te(D[d].day),b=d===g.length-1?c:c+(te(D[d+1].day)-c)*Math.min(1,Math.max(o,(l-1-g[d])/(g[d+1]-g[d])));ht.style.left=gt.style.width=`${Math.max(b,c)}%`}let U=o=>Math.min(ye(o),T().scrollHeight-T().clientHeight);function re(o){a=performance.now()+200,T().scrollTo({top:o,behavior:"instant"}),Le()}let xe=null,Be=()=>(xe=null,T().style.overflowAnchor=""),He=o=>(re(U(o)),xe=T().scrollTop);new ResizeObserver(()=>{if(!(xe===null||!_.isConnected)){if(Math.abs(T().scrollTop-xe)>3)return Be();He(t)}}).observe(v);function yt(o,l){if(cancelAnimationFrame(n),Be(),s=0,!l||P()){T().style.overflowAnchor="none",He(o),n=requestAnimationFrame(()=>_.isConnected&&t===o&&He(o));return}let g=T().scrollTop,d=performance.now(),c=Math.min(1500,700+Math.abs(U(o)-g)/6),b=k=>{let I=Math.min(1,Math.max(0,(k-d)/c));!_.isConnected||t!==o||(re(g+(U(o)-g)*dt(I)),I<1&&(n=requestAnimationFrame(b)))};n=requestAnimationFrame(b)}new ResizeObserver(([{contentRect:o}])=>{if(o.width===m||!_.isConnected)return;let l=!m;m=o.width,_.classList.toggle("slim",m<Wa),!(l||t<0)&&(a=performance.now()+200,T().scrollTop=ye(t)+(Math.abs(s)<4?0:Math.max(-120,Math.min(s,$[t].offsetHeight*.4))))}).observe(_);function xt(){cancelAnimationFrame(n),Be(),a=0,h&&K()}function ne(o,l=!0){let g=Math.max(0,Math.min(p.length-1,o));g!==t&&(qe(g),e.turn(p[g],l)),yt(g,!0)}function Oe(o){J.innerHTML=ct(o?"pause":"play",!0),J.setAttribute("aria-label",u(i(o?"story.pause":"story.play"))),J.title=J.getAttribute("aria-label")}function K(){cancelAnimationFrame(h),h=0,J.style.removeProperty("--done"),Oe(!1)}function Ta(){cancelAnimationFrame(n);let o=t,l=T().scrollTop,g=performance.now(),d=t===p.length-1,c=!1,b=Pe;d||(b*=1-.7*Math.min(1,Math.max(0,(l-U(o))/Math.max(1,U(o+1)-U(o))))),Oe(!0);let k=I=>{if(!_.isConnected)return K();h=requestAnimationFrame(k);let B=Math.min(1,Math.max(0,(I-g)/(d?2800:b)));if(d){re(l*(1-dt(B))),B===1&&(d=!1,o=0,l=0,g=I,be(0));return}J.style.setProperty("--done",`${B*360}deg`),P()?Le(B):re(l+(U(o+1)-l)*(ga*B+(1-ga)*dt(Math.max(0,(B-Ie)/(1-Ie))))),P()&&B>.96&&!c&&(c=!0,v.animate([{opacity:1},{opacity:0}],{duration:Pe*.04,fill:"forwards"})),B>Ie+(1-Ie)*.5&&!P()&&be(o+1),!(B<1)&&(P()&&(be(o+1),re(U(o+1)),v.getAnimations().forEach($a=>$a.cancel()),v.animate([{opacity:0},{opacity:1}],600),c=!1),o++,l=T().scrollTop,g=I,b=Pe,o===p.length-1&&K())};h=requestAnimationFrame(k)}function be(o){o!==t&&(qe(o),clearTimeout(L),L=setTimeout(()=>_.isConnected&&t===o&&e.turn(p[o],!1),260))}function _a(){if(!_.isConnected||performance.now()<a)return;Le();let o=T().getBoundingClientRect().top+T().clientHeight*.45,l=Math.max(0,$.findLastIndex(g=>g.getBoundingClientRect().top<=o));s=T().scrollTop-ye(l),be(l)}_.addEventListener("wheel",xt,{passive:!0}),_.addEventListener("touchmove",xt,{passive:!0}),_.addEventListener("keydown",o=>{let l={ArrowRight:1,ArrowLeft:-1,PageDown:o.target===j&&1,PageUp:o.target===j&&-1}[o.key]||o.target===j&&{ArrowUp:1,ArrowDown:-1}[o.key];!l||o.altKey||o.ctrlKey||o.metaKey||(o.preventDefault(),o.stopPropagation(),K(),ne(t+l))});let Ea=()=>{v.querySelector(":scope > .ropes")?.remove(),Mt(v,()=>{let o=$.map(d=>d.querySelector(".tale-hold")),l=$.map((d,c)=>{let b=d.querySelector(".tale-text"),k=b.getBoundingClientRect(),{x:I}=ke(o[c],v,.5,1);return I>k.left-v.getBoundingClientRect().left&&I<k.right-v.getBoundingClientRect().left?b:o[c]}),g=o.slice(1).map((d,c)=>[ke(l[c],v,.5,1),ke(d,v,.5,0),$[c+1].offsetTop]);return{ropes:g.map(([d,c,b])=>{let k=Math.max(70,(c.y-d.y)*.34);return It(d,c,[{x:d.x,y:Math.max(d.y+k,b+10)},{x:c.x,y:Math.min(c.y-k,b-10)}])}),pins:g.flatMap(([d,c])=>[d,c])}})};async function Sa(o){let l=p[o],{said:g}=Y[l],d=$[o].querySelector(".tale-talk");if(!g||!d||!e.finds||Q.has(o))return;Q.add(o);let c=await ba(l,e);if(d.removeAttribute("aria-busy"),!c.length)return Q.delete(o),d.hidden=!0;d.replaceChildren(...c),d.hidden=!1}function Aa(){let{finds:o}=e;if(!o||me===o)return;me=o,$.forEach((c,b)=>{c.querySelector(".tale-finds").replaceChildren(...Y[p[b]].finds.map(k=>ya(k,b,o)).filter(Boolean)),Sa(b)});let l=new Map;for(let{from:c}of o.nodes)c&&l.set(c.slice(0,7),(l.get(c.slice(0,7))||0)+1);let g=Math.max(...l.values()),d=100/((Ne-ge)/26298e5);mt.innerHTML=`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${[...l].map(([c,b])=>[te(`${c}-01`),Math.max(6,Math.sqrt(b/g)*100)]).filter(([c])=>c>=0).map(([c,b])=>`M${c.toFixed(2)} 100V${(100-b).toFixed(1)}h${(d*.84).toFixed(3)}V100z`).join("")}"/></svg>`}return wa(v),Oe(!1),{speech:Z(),root:_,take(o){let l=!_.isConnected;e=o,Aa(),requestAnimationFrame(()=>{if(!_.isConnected)return;l&&(T().addEventListener("scroll",_a,{passive:!0}),Ea());let g=le(e.at);!l&&!(g!==t)||(l||K(),qe(g),yt(g,!1))})}}}var to={huntLine:ua,things:e=>[Y[e].big()].flat(),finds:(e,t,a)=>Y[e].finds.map(n=>ya(n,t,a)).filter(Boolean),said:ba,sounds:e=>Y[e].sounds&&je(Y[e].sounds),end:xa,fillRow:wa,sign:e=>ct(e,!0),stay:Pe},Me=null;function or(e){return et()?da(e,to):(Me?.speech!==Z()&&(Me=eo()),Me.take(e),Me.root)}export{or as story};
