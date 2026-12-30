import{_42_a as Jt}from"./shared-270258f6.js";import{_46_a as $e,_46_b as fe,_46_c as Xe,_46_d as Gt}from"./shared-270258f6.js";import{_47_b as Vt}from"./shared-270258f6.js";import{h as Ft,m as Ut}from"./chunk-d833899a.js";import{_28_a as j,_28_b as p,_28_c as me,_28_d as Yt}from"./app-270258f6.js";import{_20_a as Kt}from"./app-270258f6.js";import"./app-270258f6.js";import{_22_d as Wt}from"./app-270258f6.js";import"./app-270258f6.js";import{_8_e as Ot,_8_k as jt}from"./app-270258f6.js";import{_9_a as Ve}from"./app-270258f6.js";import{_16_b as Bt}from"./app-270258f6.js";import{_10_M as Ce,_10_U as Ge,_10_Z as Pt,_10_g as Rt,_10_ja as Ae,_10_ka as Lt,_10_la as ze,_10_m as Nt,_10_ma as Dt,_10_na as Ht,_10_v as Je}from"./app-270258f6.js";import"./app-270258f6.js";import"./app-270258f6.js";import{_13_A as Ye,_13_l as Mt}from"./app-270258f6.js";import{_3_l as O,_3_s as It,_3_u as n}from"./app-270258f6.js";import{_14_i as qt,_14_y as ge}from"./app-270258f6.js";import{_4_A as zt,_4_G as $t,_4_d as Se,_4_f as St,_4_h as ne,_4_q as b,_4_u as Ct,_4_v as At,_4_w as r}from"./app-270258f6.js";import{_15_a as he,_15_f as B,_15_g as oe}from"./app-270258f6.js";var Xt=`@layer parts{/* The story on the wall of the laboratory (story_room.js). */\r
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
.sy-glass:has(.sy-document) { display: grid; grid-template-rows: minmax(0, 1fr) auto; }\r
.sy-glass > .sy-document { display: grid; grid-template-rows: minmax(0, 1fr) auto; gap: 5px; padding: 6px; cursor: zoom-in; }\r
.sy-glass > .sy-document > img { width: 100%; height: 100%; min-height: 0; object-fit: contain; }\r
.sy-document > span { font: 550 16px/1.12 var(--head); text-wrap: balance; }\r
.sy-glass > .sy-whole { padding: 4px; height: auto; color: inherit; font: 650 16px/1.1 var(--sans); text-decoration: underline; }\r
.rm-page[data-on=photo] .sy-glass > :is(.sy-document,.sy-whole) { color: #211b13; padding: 3px; }\r
.sy-finds a[data-selected] { background: #efc19130; box-shadow: inset 4px 0 #c94e35; padding-inline-start: 7px; }\r
.rm-page[data-on=typed] .sy-finds a[data-selected] { background: #9e421421; }\r
.sy-lamp button[data-selected] { outline: 2px solid #da9c66; outline-offset: -2px; }\r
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
/* On the monitor the first lines identify the sheet. Open it for all 32 lines. */\r
.sy-stage.tiny .tale-paper, .sy-stage .sy-command {\r
  padding: .2em .35em; font: 700 min(100cqw / 20.5, 100cqh / 12.5)/1.08 var(--mono); letter-spacing: 0;\r
}\r
.sy-stage .sy-command { color: #111413; background: #e6e6db; text-align: left; line-height: 1.55; }\r
.sy-stage.sy-printer:not(.tiny) { gap: 2cqw; }\r
.sy-stage:not(.tiny) .tale-paper {\r
  display: flex; gap: 1.25em; padding: .55em; letter-spacing: 0; text-align: left;\r
  font: 700 min(58cqw / 41.5, 100cqh / 20)/1.15 var(--mono);\r
}\r
.sy-stage.sy-printer .tale-pinned img { --most: 39cqw; }\r
.rm[data-style=place] .sy-stage.sy-printer:not(.tiny) .tale-paper {\r
  flex-direction: column; gap: 0; font-size: min(48cqw / 20.5, 100cqh / 33.5); line-height: 1;\r
}\r
.rm[data-style=place] .sy-stage.sy-printer .tale-pinned img { --most: 47cqw; }\r
.sy-stage.tiny .tale-screen { padding: .22em; font: 700 min(100cqw / 33, 100cqh / 22)/1.01 var(--mono); color: #f2fff4; }\r
.sy-stage.sy-row.tiny .tale-grid {\r
  --first: calc((100cqh - 15px) / 11.68); --bend: calc(var(--first) * .68);\r
  grid-template-columns: repeat(9, min((100cqw - 12px) / 9, 2.5 * var(--first)));\r
}\r
.sy-stage.sy-row.tiny .tale-grid span { font-size: calc(var(--first) * .89); }\r
.sy-stage.sy-row.tiny .tale-grid svg { height: calc(var(--first) * .97); width: auto; }\r
\r
/* Ten lamps, ten chapters */\r
.sy-lamp span b { font: 680 1.25em/1 var(--head); margin-right: .38em; color: #f2e6d6; }\r
.sy-lamp .now span b { color: #ffb3a2; }\r
.sy-lamp { position: relative; height: 100%; }\r
.sy-lamp button { position: absolute; left: 0; top: 0; display: flex; align-items: center; width: 190%; height: 100%; min-height: 0; margin: 0; padding: 0 0 0 calc(var(--w) * 0.5 - var(--w) * 0.1625); border: 0; border-radius: 0; background: none; color: #98a19d; cursor: pointer; }\r
.sy-lamp i { flex: none; width: calc(var(--w) * 0.325); aspect-ratio: 1; border-radius: 50%; }\r
.rm[data-style=place] .sy-lamp button:is(:hover,:focus-visible,[data-selected]) { outline: none; }\r
.rm[data-style=place] .sy-lamp i { position: relative; }\r
.rm[data-style=place] .sy-lamp button:is(:hover,:focus-visible,[data-selected]) i::after {\r
  content: ''; position: absolute; inset: -7px; border-radius: 50%;\r
  border: 3px solid #f3ecdf; outline: 1px solid #17130e; pointer-events: none;\r
}\r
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
\r
.sy-roll[data-intro="0"] > :is(.sy-finds,.sy-rest,.sy-talk),\r
.sy-roll[data-intro="1"] > .sy-words {display:none}\r
.sy-roll[data-intro] + .sy-below {display:flex;align-items:center}\r
.sy-roll[data-intro] + .sy-below button {min-height:44px;font-size:clamp(16px,1.15vw,23px)}\r
.sheet-page .sy-roll[data-intro="0"] .sy-words .said {line-height:1.35;text-wrap:pretty}\r
.sheet-page .sy-roll[data-intro="0"] .sy-words h2 {font-size:2.28em;margin-block:.13em .25em}\r
.sy-roll[data-intro="0"] .sy-words {padding:0}\r
.sy-roll[data-intro="1"] {\r
 display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(2,calc(50% - 8px));\r
 gap:12px 18px;padding-inline:4%;align-items:stretch;\r
}\r
.sy-roll[data-intro="1"] .sy-finds {display:contents}\r
.sy-roll[data-intro="1"] .sy-finds a {\r
 display:grid;grid-template-rows:minmax(0,1fr) auto;min-height:0; font:650 21px/1.08 var(--head);\r
}\r
.sy-roll[data-intro="1"] .sy-finds b {font:inherit}\r
.sy-roll[data-intro="1"] .sy-finds .thumb {height:100%; min-height:0;box-sizing:border-box}\r
.sy-roll[data-intro="1"] :is(.sy-talk,.sy-rest):empty {display:none}\r
.sy-roll[data-intro="1"] .sy-rest {align-self:center}\r
.sheet-page .sy-roll[data-intro="1"] .sy-rest .sy-about {padding:0;border:0;font-size:20px;line-height:1.24;color:var(--ink)}\r
@media (max-height:919px), (max-width:1639px) {\r
 .sy-roll[data-intro="1"] .sy-finds a {font-size:17px}\r
 .sheet-page .sy-roll[data-intro="1"] .sy-rest .sy-about {font-size:16px}\r
}\r
\r
.sy-roll[data-intro="1"]:has(.sy-finds > a:nth-child(4):last-child, .sy-finds > a:nth-child(2):last-child) {\r
 grid-template-columns:repeat(2,minmax(0,1fr));\r
}\r
}`;Ae("story-room",Xt);var it="large",ue=15,Pa=.0268,Qt=.036,Ie=13.4,Qe=[2400,960],La=[1800,180,400,580],Ze=24,lt=()=>!qt()&&innerWidth>innerHeight&&Ft("story"),I=(e,t={})=>n("div",{class:e,...t}),C=I("sy-words",{"aria-live":"polite"}),$=I("sy-finds",{role:"group"}),re=I("sy-talk"),se=I("sy-rest"),x=I("sy-roll"),dt=I("sy-below"),G=I("sy-board"),ye=I("sy-large"),qe=I("sy-line"),pt=I("sy-corner"),xe=I("sy-glass"),F=I("sy-sheet"),ie=Object.fromEntries(["back","play","prev","next"].map(e=>[e,I(`sy-key sy-${e}`)])),ct=p.map(()=>I("sy-lamp")),N=null,M=null,q=null,u=0,v=!1,et="",na=null,ia=[],rt=0,V=!1,w=!1,be=e=>r(`tour.${p[e]}.when`),L=e=>r(`tour.${p[e]}`),Pe=e=>({game:["The number pairs to the right of 4 spell MANUNKIND.","Пары чисел справа от цифры 4 дают MANUNKIND.","Talparrene til højre for 4 giver MANUNKIND."],printer:["The sheet shows the 32 long PC strings. The other nine are short.","На листе 32 длинные строки принтера на ПК. Остальные девять строк короткие.","Arket viser de 32 lange linjer fra pc-printeren. De andre ni er korte."],website:["The acorn and 41. Blue marks a dash, red a slash and orange a dot.","Жёлудь и число 41. Синий обозначает тире, красный косую черту, оранжевый точку.","Agernet og tallet 41. Blå viser en streg, rød en skråstreg og orange en prik."],transmission:["The planet is 48 pixels wide and 48 high. The colors make the six dark shades visible.","Планета размером 48 на 48 пикселей. Цвета помогают различить шесть почти чёрных оттенков.","Planeten måler 48 gange 48 pixels. Farverne gør de seks mørke nuancer synlige."],stickers:["Sticker 059 has a slash.","На стикере 059 косая черта.","Klistermærke 059 har en skråstreg."],android:["One acorn lies on the printer. The other lies beside the crumpled paper.","Один жёлудь лежит на принтере. Второй лежит рядом со смятым листом.","Det ene agern ligger på printeren. Det andet ligger ved siden af det krøllede papir."]})[p[e]]?.[["en","ru","da"].indexOf(ne())]||b(r(`tour.${p[e]}.alt`)),Da=(e,t=v)=>t?`${p[e]}.${it}`:p[e];function D(e,t=v,a=!0){e<0||e>=p.length||e===u&&t===v||(u=e,v=t,M.turn(Da(e),a),ha())}var Re=e=>(R(),D(u+e));function R(){clearTimeout(rt),V&&(V=!1,mt())}function Ha(){V=!0,u===p.length-1&&D(0),ra()}function ra(){clearTimeout(rt),mt(),rt=setTimeout(()=>{if(!V||!N.root.isConnected)return void(V=!1);if(D(u+1,v,!1),u===p.length-1)return R();ra()},q.stay)}function ht(e,t){let a=q.things(p[e]),i=n("div",{class:`sy-stage sy-${p[e]}${t?" tiny":""}`},t?a[0].matches(".tale-big")?a[0].firstElementChild:a[0]:a);if(p[e]==="row"&&q.fillRow(i),p[e]==="printer"){let s=i.querySelector(".tale-paper"),g=s.textContent.split(`
`);t?s.textContent=g.slice(0,10).join(`
`)+`
…`:s.replaceChildren(...[0,16].map(l=>n("span",{},g.slice(l,l+16).join(`
`))))}return t&&p[e]==="shutdown"&&i.replaceChildren(n("pre",{class:"sy-command","data-raw":""},`[terminate emergency TERMINAL41]
[confirm(input)]
[/y/].[/n/]`)),p[e]==="android"&&!t&&gt(i),i}function gt(e){let t=M.finds?.at.get("new_1"),a=e.querySelector("img");if(!t?.picture||!a)return;let[i,s]=t.size;a.src=ge(t.picture+"-large"),a.alt=Pe(u),a.width=i,a.height=s,a.style.setProperty("--ratio",i/s),a.style.setProperty("--wide",i+"px")}function Ba(){let e=u,t=p[e],a=n("span",{},r("tour.count",{n:e+1,all:p.length})),i=n("span",{},be(e)),s=n("h2",{id:"page-title",tabIndex:-1},L(e));C.replaceChildren(...w?[n("i",{class:"sy-free","aria-hidden":"true"})]:[],n("p",{class:"sy-head"},a,i),s,...r(`tour.${t}.text`).split(`
`).map(g=>n("p",{class:"said"},g)),...[!w&&q.huntLine(t),q.sounds(t)].filter(Boolean)),w||C.querySelector(".said")?.before(...C.querySelectorAll(".sd-row")),se.replaceChildren(...[e===p.length-1&&q.end(),!e&&n("p",{class:"sy-about"},n("b",{},r("tour.title"))," ",r(w?"tour.about.sheet":"tour.about"))].filter(Boolean)),ye.replaceChildren(v?ht(e):""),qe.replaceChildren(...v?It(Pe(e)):[]),x.scrollTop=0,H=!w&&history.state?.storyLeaf===t?1:0,la()}var Me,tt;function sa(){if(Me?.destroy(),tt?.destroy(),v||!M.finds)return;let e=[...$.querySelectorAll("a[data-find], a[data-event]")].map(h=>({id:h.dataset.find||h.dataset.event,node:h}));if(!e.length)return;let t=u,a=n("button",{type:"button",class:"sy-document",title:r("picture.enlarge")}),i=n("button",{type:"button",class:"sy-whole","data-keep":"story-thing",title:Pe(u),onclick:()=>(R(),D(t,!0))},{en:"Open chapter illustration",ru:"Открыть иллюстрацию главы",da:"Vis kapitlets illustration"}[ne()]," ›"),s=xe.querySelector(".sy-document img");s&&a.append(s),xe.replaceChildren(a,i);let g=new Map,l=h=>{if(g.has(h))return g.get(h);let y=e.find(de=>de.id===h)?.node,S=M.finds.at.get(h),T=S?.picture?Wt(S):{src:y?.querySelector("img")?.src,name:y?.textContent},W=S?$t(S.from):h.slice(1,8).replace("_","-"),Y={img:T.src&&n("img",{src:T.src,alt:T.name,draggable:!1,decoding:"async"}),image:T,date:W,name:y?.querySelector("b")?.textContent||T.name};return g.set(h,Y),Y},A=0;async function U(h,y){let S=++A,{img:T,date:W,name:ae}=l(h);if(T&&await T.decode().catch(()=>{}),!y()||S!==A||t!==u||v)return;let Y=[W,ae].filter(Boolean).join(" · ");delete a.dataset.chapter,a.dataset.find=h,a.setAttribute("aria-label",Y),a.replaceChildren(...T?.naturalWidth?[T]:[],n("span",{},Y))}let K=history.state?.storyRow;Me=Je({rows:e,initial:K?.chapter===t?K.id:void 0,frame:a,preview:U,preload:l,enlarge(h){if(a.dataset.chapter!=null){R(),D(Number(a.dataset.chapter),!0);return}let{image:y,img:S}=l(h);y.src&&(!S.complete||S.naturalWidth)?Ce([y],0,n):e.find(T=>T.id===h)?.node.click()}});for(let{id:h,node:y}of e)y.addEventListener("click",()=>{history.replaceState({...history.state,storyRow:{chapter:t,id:h}},"")},!0);tt=Je({rows:ct.map((h,y)=>({id:y,node:h.firstElementChild})),initial:t,preview(h){if(h===t){a.dataset.chapter!=null&&Me.restore(Me.id),delete a.dataset.chapter;return}++A,delete a.dataset.find,a.dataset.chapter=h,a.setAttribute("aria-label",b(L(h))),a.replaceChildren(ht(h,!0),n("span",{},be(h)," · ",L(h)))}});for(let{node:h}of e){let y=()=>tt.select(t);h.addEventListener("pointerenter",S=>{S.pointerType!=="touch"&&y()}),h.addEventListener("focus",y),h.addEventListener("click",y,!0)}}function Oa(){let e=u;xe.replaceChildren(v?n("button",{type:"button",class:"sy-name","data-keep":"story-thing",title:r("story.chapter"),onclick:()=>D(e,!1)},n("b",{},L(e)),n("span",{},be(e)),n("small",{},"‹ ",r("story.chapter"))):n("button",{type:"button",class:"sy-show","data-keep":"story-thing",title:r("story.large"),"aria-label":`${b(r("story.large"))}: ${Pe(e)}`,onclick:()=>(R(),D(e,!0))},ht(e,!0),!w&&n("span",{},r(`story.thing.${p[e]}`))))}var ja=[[1579.3,482.4],[1926.1,482.4],[2003.4,735.6],[1619.7,735.6]],Fa={printer:[ge("printer"),214,123,28],terminal:[ge("emails"),267,110,62],website:[B.printer,146,18,24],transmission:[B.transmission,128,42,38],stickers:[oe["sticker-59"],125,39,10],shutdown:[ge("terminate_yes"),207,39,22],life:[B["story-life"],110,0,5],android:[B["story-android"],212,82,31],flow:[B["use-map"],480,329,106]};function Ua(e){let t=I("sy-peek",{"aria-hidden":"true",inert:!0});if(e==="row")t.append(q.things(e)[0]),q.fillRow(t);else{let[a,i,s,g]=Fa[e],l=n("img",{alt:"",draggable:!1,"data-cm-kind":"print",onload(){let A=i*this.naturalHeight/this.naturalWidth;Object.assign(this.style,{width:`${100*i/141}%`,height:`${100*A/119}%`,right:`${-100*s/141}%`,bottom:`${-100*g/119}%`})},src:a});t.append(l)}return t}function Ka(){let e=u+1,t=e===p.length,a=t?b(r("story.end")):b(r("story.next",{name:L(e)})),i={"data-keep":"story-corner","aria-label":a,title:a},s=t?n("a",{...i,href:"#view=flow"}):n("button",{...i,type:"button",onclick:()=>Re(1)});s.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M28 4 L99 18 L100 100 H4 Q17 94 18 83Z" fill="transparent"/></svg>',pt.replaceChildren(Ua(t?"flow":p[e]),s)}function Wa(){let e=u===p.length-1,t=(g,l)=>b(r(g,{name:L(l)}));ie.back.replaceChildren(v?Xe(()=>(R(),D(u,!1)),r("story.chapter")):Xe("#view=flow",r("view.flow")));let a=(u||p.length)-1,i=()=>u?Re(-1):(R(),D(a));ie.prev.replaceChildren(w?fe("story-back",i,$e("prev"),n("b",{},L(a))):Gt("story-back",t("story.back",a),i,"prev"));let s=e?fe("story-next","#view=flow",n("b",{},r("story.end")),$e("next")):fe("story-next",()=>Re(1),n("small",{},b(r("story.next",{name:""})).trim())," ",n("b",{},L(u+1)),$e("next"));w&&(s.querySelector("small")?.remove(),s.setAttribute("aria-label",e?b(r("story.end")):t("story.next",u+1))),ie.next.replaceChildren(...w?[ie.play,s]:[s]),ct.forEach((g,l)=>g.replaceChildren(n("button",{type:"button",class:l===u?"now":l<u?"past":"","data-keep":`story-lamp-${l}`,"aria-current":l===u?"step":null,"aria-label":`${l+1}. ${b(L(l))}, ${b(be(l))}`,title:`${l+1}. ${b(L(l))}, ${b(be(l))}`,onclick:()=>(R(),D(l))},w?n("b",{},String(l+1)):[n("i",{"aria-hidden":"true"}),n("span",{},n("b",{},String(l+1)),j[l].day.slice(0,4))])))}function mt(){let e=fe("story-play",()=>V?R():Ha(),n("i",{class:"sy-sign","aria-hidden":"true"}),r(V?"story.pause":"story.play"));e.querySelector(".sy-sign").innerHTML=q.sign(V?"pause":"play"),V&&e.append(n("i",{class:"sy-run","aria-hidden":"true",style:`--stay:${q.stay}ms`})),ca(()=>ie.play.replaceChildren(e))}function la(){let e=u,t=M.finds?q.finds(p[e],e,M.finds):[],a=`${p[e]} ${t.length}`;$.setAttribute("aria-label",b(r("story.ground")));let i=w&&q.huntLine(p[e]);$.replaceChildren(...i?[i,...t]:t),M.finds&&requestAnimationFrame(we),p[e]==="android"&&v&&gt(ye),na=M.finds,re.replaceChildren(),Zt(),M.finds&&q.said(p[e],M).then(s=>a.startsWith(`${p[u]} `)&&(re.replaceChildren(...s),w?Zt():we()))}function Zt(){let e=w?re:$,t=w&&se.childElementCount;dt.replaceChildren(w||e.childElementCount?n("button",{type:"button","data-keep":"story-below",onclick:()=>{let a=da();if(a.leaf!==void 0&&a.leaf!==H)return st(a.leaf);x.scrollTo({top:a.top,behavior:O()?"instant":"smooth"})}},n("span",{}),n("i",{"aria-hidden":"true"})):""),ia=[e.childElementCount&&{node:e,name:r(w?"story.below.talk":"story.below",{n:e.childElementCount})},t&&!e.childElementCount&&{node:se,name:r(u?"story.below.more":"story.below.on")}].filter(Boolean),ft()}function da(){let{scrollTop:e,clientHeight:t,scrollHeight:a}=x,i=C.offsetHeight-t,s={top:0,leaf:0,name:r("story.above")},[g]=ia;return x.hasAttribute("data-intro")?H?s:{top:0,leaf:1,name:r("story.below.on")}:Ne&&!H?{top:0,leaf:1,name:r("story.below.on")}:w?i>4&&e<i-4?{top:i+10,name:r("story.below.on")}:g&&e<Math.min(g.node.offsetTop-12,a-t)-4?{top:g.node.offsetTop-12,name:g.name}:s:e>40?s:{top:g.node.offsetTop-12,name:g.name}}function ft(){let e=dt.querySelector("button");if(x.classList.toggle("down",x.scrollTop>4),!e)return;let{top:t,name:a,leaf:i}=da(),s=!t&&i!==1;e.classList.toggle("up",s),e.classList.toggle("off",s&&!H&&x.scrollTop<=4),e.firstChild.textContent=b(a)}var pa=()=>F.classList.toggle("more",F.scrollTop+F.clientHeight<F.scrollHeight-2),at=[60,130],ot=64,Ne=!1,H=0;function st(e){x.hasAttribute("data-intro")&&history.replaceState({...history.state,storyLeaf:e?p[u]:null},""),H=e,x.scrollTop=0,we(),O()||C.animate([{opacity:0},{opacity:1}],{duration:320,easing:"ease-out"})}function we(){if(v||!x.clientHeight)return;let e=U=>(Ne=U,U?C.dataset.leaf=H:delete C.dataset.leaf);e(!1),x.removeAttribute("data-intro");let t=Math.max(ue,Math.round(G.clientWidth*(w?Qt:Pa))),a=!w&&$.childElementCount?at[0]+ot:14,i=()=>(G.style.setProperty("--letter",`${t}px`),C.offsetHeight<=x.clientHeight-a);for(x.style.setProperty("--deep",`${x.clientHeight}px`);!i()&&t>(w?Ie:ue);)t=Math.max(w?Ie:ue,t-1);if(w&&!i()){for(e(!0),t=Math.max(ue,Math.round(G.clientWidth*Qt));!i()&&t>Ie;)t=Math.max(Ie,t-1);i()||x.style.setProperty("--deep",`${C.offsetHeight}px`)}x.style.setProperty("--screen",`${x.clientHeight}px`),x.style.setProperty("--left",`${Math.max(0,x.clientHeight-C.offsetHeight)}px`);let s=x.clientHeight-C.offsetHeight-ot,g=s>=at[0];$.style.marginTop=w||g?"":`${Math.max(0,s+ot)}px`,$.style.setProperty("--tall",`${g?Math.min(s,at[1]):96}px`);let l=$.childElementCount,A=!w&&l&&C.offsetHeight+$.offsetHeight>x.clientHeight;if(A&&($.style.marginTop=Math.max(0,x.clientHeight-C.offsetHeight)+"px"),!w&&l&&(!u||A)&&l+se.childElementCount<=6&&!re.childElementCount){if($.style.marginTop="",Ne=!0,x.dataset.intro=H,!H)for(t=Math.min(34,Math.round(G.clientWidth/28));G.style.setProperty("--letter",t+"px"),!(Math.ceil(C.getBoundingClientRect().height)<=Math.floor(x.getBoundingClientRect().height)-4&&x.scrollHeight<=x.clientHeight||t<=ue);)t--;x.scrollTop=0}ft(),pa()}function ca(e){let t=N.root.contains(document.activeElement)&&document.activeElement.closest("[data-keep]")?.dataset.keep,a=document.activeElement?.matches(":focus-visible");e(),t&&!N.root.contains(document.activeElement)&&(N.root.querySelector(`[data-keep="${t}"]:not(:disabled)`)||G.querySelector("#page-title")||N.root.querySelector("[data-keep=story-thing], [data-keep=plate-back]"))?.focus({preventScroll:!0,focusVisible:a})}function ha(){let e=`${p[u]} ${v} ${b(L(u))}`;if(e===et){na!==M.finds&&!v&&(la(),sa()),v&&p[u]==="android"&&gt(ye);return}let t=et;if(et=e,ca(()=>{N.lay(ma),ga()}),we(),t&&!O())for(let a of[C,$,re,se,ye,qe,xe,pt])a.animate([{opacity:0},{opacity:1}],{duration:420,easing:"ease-out"});Se({chapter:p[u],step:void 0})}function ga(){Ba(),Oa(),Wa(),sa(),mt(),w&&Ka(),Ya()}var nt=["open","tabs","redopen"].map(e=>Object.assign(new Image,{className:`sy-${e}`,alt:"",draggable:!1}));function Ya(){let{glow:e,root:t,raw:a}=N,[i,s,g,l]=La;if(t.toggleAttribute("data-open",v),e.replaceChildren(...w?nt:[]),!w)return;for(let y of nt)y.src||=oe[`office-story-${y.className.slice(3)}-dark`];let A=p.map((y,S)=>a(`tab${S+1}`)),[,[U]]=A[u],[K]=A[u],h=A[u+1]?.[0][1]??A[u][2][1]+Ze;for(let y of nt.slice(1))Object.assign(y.style,{left:`${i/Qe[0]*100}%`,top:`${s/Qe[1]*100}%`,width:`${g/Qe[0]*100}%`,clipPath:`inset(${(K[1]-1-s)/l*100}% ${(i+g-U-Ze)/g*100}% ${(s+l-h+1)/l*100}% ${(K[0]-Ze-i)/g*100}%)`})}function ma({has:e}){let t=e("typed"),a=e("bigline");return w!==t&&(w=t,ga()),F.replaceChildren(...t?[n("b",{},r("story.ground")),$]:[]),x.replaceChildren(C,...t?[]:[$],re,se),G.replaceChildren(...v?[ye,...a?[]:[qe]]:[x,dt]),G.classList.toggle("open",v),[{on:v?["big","board"]:["board","page"],node:G},v&&a&&{on:["bigline"],node:qe},!(v&&e("big"))&&{on:["screen","photo"],node:xe},t&&!v&&{on:["typed"],node:F},!v&&{on:["nextpic"],node:pt,quad:ja},...ct.map((i,s)=>({on:[`light_${s+1}`,`tab${s+1}`],node:i})),...Object.entries(ie).map(([i,s])=>({on:[i],node:s}))].filter(Boolean)}function Ja(){N=Ut("story",{box:document.getElementById("page"),lay:ma});let{root:e}=N;e.style.setProperty("--fold",`url("${B["story-fold"]}")`),e.addEventListener("click",a=>{let i=a.target.closest("a[data-find]");if(i&&!(a.ctrlKey||a.metaKey||a.shiftKey))return a.preventDefault(),R(),M.pick(i.dataset.find);v&&!a.composedPath().some(s=>s.matches?.(".rm-page"))&&(R(),D(u,!1))}),e.addEventListener("wheel",a=>{if(R(),!v&&H&&x.hasAttribute("data-intro")&&!a.ctrlKey&&a.deltaY<0)return st(0);if(!v&&Ne&&!H&&!a.ctrlKey&&a.deltaY>0)return st(1);!v&&!a.ctrlKey&&!x.contains(a.target)&&!(F.contains(a.target)&&F.scrollHeight>F.clientHeight+1)&&(x.scrollTop+=a.deltaY)},{passive:!0}),x.addEventListener("scroll",ft,{passive:!0}),F.addEventListener("scroll",pa,{passive:!0});let t=new ResizeObserver(we);for(let a of[x,C,$])t.observe(a);document.addEventListener("keydown",a=>{let i={ArrowLeft:-1,ArrowRight:1}[a.key];!i||!e.isConnected||a.altKey||a.ctrlKey||a.metaKey||document.querySelector("dialog[open]")||a.target.closest?.("input, textarea, select, #card, #bar")||(a.preventDefault(),Re(i))})}function fa(e,t){M=e,q=t,N||Ja();let a=String(M.at||"");return(me(a)!==u||a.endsWith(`.${it}`)!==v)&&R(),u=me(a),v=a.endsWith(`.${it}`),ha(),N.root}var ua=()=>document.body.dataset.view==="story"&&document.getElementById("page").dataset.page==="story"&&!!N?.root.isConnected!==lt()&&Vt("story");Bt(ua);addEventListener("resize",ua);var Le={strings:["-------------------------/-///-/","----------------------//-//----/","------------////-----//-///-----","---------//-/////////-///-------","--------/----/-////-////--////-/","--------//--//////-/////-/-//---","--------//-//-//-----//-/-//----","--------///-/-///-///--////----/","--------////-//--//-////-------/","------/----/-----///--//-///-/-/","------/---/------/-//////-/-//--","-----/--/------/-----//./-./..--","----.-//////////-------/-/-//--/","----/--/------/----...///.//.--/","---.-///../---////-..--/-/--/---","---/-/.-----/----.-/..--/.--.--/","---//-.----/----.-/--.--/----.--","--.....-.--.-.--------/.--.---.-","--./-...//--.--/.--..//-/.-.-.-/","-.-.././----..----./.--.--...--/","-...//..----.---..//.--.-..-----","/----------------------///------","/---------////-///--//-///-----/","/--------/////--//-////-/////--/","/-------/-//---//-///////-------","/------/----/---///-//--////-/--","/----..-//////---------///--/---","/----/---/------/---/////////--/","/---/-/------/------.---/.-...--","/---//----//-..-///-----.------/","/--/----.-/-----..-...//..--..-/","/--/.-......--.------//....-----"],facility:["[Draw schem][Facility][89B(7hg553)]","+----------------------------------------------------+","|                                                    |","|                     /''''''''/'   /''''/'          |","|                    /        / '  /    / '          |","|                   /        /  '  '''''' /          |","|                   ''''''''''  '  '____'/           |","|     /'''''''/'    '        '  /     U              |","|    /       / '____'        ' / ____ U ________     |","|    ''''''''' --,  '________'/       H         /9 / |","|    '_______'/  /       U            U        /8 /  |","|        /      /    /'''U''''/'    /'U''/'   /7 /   |","|       /      /    /    -   / '   /  - / '  /6 /    |","|      /      '-----'''''''''' /---'''''' / /5 /     |","|     /             '________'/    '____'/ /4 /      |","|    /                                    /3 /       |","|   /                                    /2 /        |","|  /____________________________________/1 /         |","|                                         /          |","| '--------------------------------------'           |","+All schem [Facility 89B(7hg553)]+-------------------+"],macos:["---- -------- -- ------------","------ --.---- ------- --.------ ---- ----.-",".---- ---- --- ------- -- --- ----------","-- --- - ----- -- ..-- --- ---- -.-- -----","- --.-- -- ---.","---- - -----------.-- ------ ------","-- - .--- -------- ---- ----- ----- --","-.-- ------ ------ -.- -.-- ------ ----.--","----------------- -- .------ ----","-- -- --------","---- -..- .--- -----..- --.-------","--- .----- .--- ----- --- ----.-- --- .---- ----","------. -- --- -------","---- -------- -- . ------.---- -.------","- -------- ---- .- --- -----.- ------- - ----","--- -----..-- ----- --- ----------"]};var ya=await St({"tour.game.when":["June and July 2016","Июнь и июль 2016"],"tour.game.text":[`INSIDE came out on 29 June 2016, and two weeks later players were already reading the laboratory windows. The glass carries pairs of digits: the first is a column in a table of letters, the second is a row.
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
С тех пор недостающие знаки находятся по одному: в объявлениях на eBay, в видео с распаковкой, в коробках у владельцев. Стикер 470, найденный в июне 2025 года, тоже вписался в этот ряд.`],"tour.row.alt":["The 108 places of the sticker row with every known symbol","Ряд стикеров из 108 мест со всеми известными знаками"]},()=>import("./lang-8987db11.js"));var xa=`@layer parts{/* The tab Story. tour.js puts these rules on. */\r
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
}`;At(ya);Ae("tour",xa);var yt={...B,"story-sticker":oe["sticker-59"],"step-edition":oe["sticker-59"]},ve=Date.parse("2016-06-01"),Be=Date.now(),Xa=108,Oe=9500,ba=.3,De=.64,Qa=1120,ut=e=>e*e*e*(e*(6*e-15)+10),Za="14-42-54-55   54-32-42-44   21-15-44-55   33-53-43-44-54-51-34   33-11-43-15-43   13-42-43-41   ",eo={play:"M6 3.500 16.500 10 6 16.500z",pause:"M5 4h3.500v12H5zM11.500 4H15v12h-3.500z",back:"M12 5 7 10l5 5",next:"M8 5.500 12.500 10 8 14.500"},to="https://discord.gg/dS7uYDNzrw",E=()=>document.getElementById("page"),le=e=>100*((typeof e=="string"?Date.parse(e):e)-ve)/(Be-ve),xt=(e,t=!1)=>`<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="${eo[e]}" ${t?'fill="currentColor"':'fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"'}/></svg>`,wa=e=>e==="stickers"?Kt(59):b(r(`tour.${e}.alt`)),ee=(e,t,a,i,s="")=>n("button",{type:"button",class:"tale-big",title:r("picture.enlarge"),onclick:()=>Ce([{src:yt[e],name:b(r(`tour.${t}`)),about:wa(t),w:a,h:i}],0,n)},n("img",{class:s,style:`--wide:${a}px;--ratio:${(a/i).toFixed(4)}`,src:yt[e],alt:wa(t),width:a,height:i,loading:"lazy",decoding:"async"})),va=(e,t,a)=>n("pre",{class:a,role:"img","aria-label":b(r(`tour.${t}.alt`))},e.join(`
`)),ao=e=>n("div",{class:"tale-decode",role:"img","aria-label":e.map(t=>t.map(([,a])=>a).join("")).join(" ")},e.map(t=>n("div",{},t.map(([a,i])=>n("span",{},n("i",{},a),n("b",{},i)))))),oo={m2023_01_chart:"chart",m2026_09_oddheader:"video"},te={game:{ground:"game_world",under:Array.from({length:24},(e,t)=>Za.repeat(5).slice(t*7)).join(`
`),big:()=>[ee("game","game",1120,689),ao([[["33","M"],["11","A"],["43","N"],["15","U"],["43","N"]],[["13","K"],["42","I"],["43","N"],["41","D"]]])],finds:["glass_4","polybius","busy_monster","pity_this","cummings_poem"]},printer:{ground:"printer",big:()=>[va(Le.strings,"printer","tale-paper"),n("div",{class:"tale-pinned"},ee("story-room","printer",4800,2160))],finds:["printer","pc_strings","pc_short_strings","xbox_strings"]},terminal:{ground:"terminal41",big:()=>va(Le.facility,"terminal","tale-screen"),said:["460642907284570134"],finds:["site_input","emails","youtube_stream","breachlog","viewgate_input"]},website:{ground:"website",big:()=>ee("printer","website",640,640,"px"),said:["465923213243842560","465941575164493824"],finds:["ios_strings","xbox_circle","braille","acorn_41"]},transmission:{ground:"transmission",big:()=>ee("transmission","transmission",720,720,"px"),said:["566447964415983616"],sounds:["hidden_voice"],finds:["lifedetected","hidden_voice","gate_98","planet_48","sd_warning"]},stickers:{ground:"stickers",big:()=>ee("story-sticker","stickers",880,880),said:["655544476131000339"],finds:["collectors_edition","sticker_symbols","sticker_backgrounds","cover_details"]},shutdown:{ground:"shutdown",big:()=>ee("shutdown","shutdown",860,461),said:["702049654040166451"],finds:["page_534brn","terminate_41","terminate_confirm","not_found"]},life:{ground:"printer",under:Array.from({length:48},(e,t)=>Array(3).fill(Le.macos[t%16].padEnd(62)).join("")).join(`
`),big:()=>ee("story-life","life",640,640,"px"),said:["852614217034104892"],finds:["macos_strings","poem_overlay","life_step_41","hibernation"]},row:{ground:"stickers",big:()=>n("div",{class:"tale-grid",role:"img","aria-label":b(r("tour.row.alt"))},Array.from({length:Xa},(e,t)=>n("span",{},String(t+1)))),finds:["z192","z201","m2023_01_chart","z334","sticker_symbols"]},android:{ground:"android",big:()=>ee("story-android","android",1120,630),finds:["climber_picture","m2026_09_oddheader","new_0","new_1","sticker_symbols"]}},no=({ground:e,under:t})=>{let a=Lt(e);return t&&(a.dataset.print=t),a},ka=e=>e==="stickers"&&he&&n("a",{class:"story-hunt",href:"#view=stickers&at=hunt","data-keep":"story-hunt",title:he[ne()]},Jt()," ›"),Ta=(e,t,a)=>{let i=a.at.get(e),s=oo[e];return s?n("a",{href:`#view=news&at=${e}`,"data-event":e,"data-keep":`story-${t}-${e}`},n("span",{class:"thumb"},n("img",{src:yt[`step-${s}`],alt:"",loading:"lazy",decoding:"async"})),n("b",{},r(`story.${s}`))):i&&n("a",{href:`#view=flow&find=${e}`,"data-find":e,"data-keep":`story-${t}-${e}`,"data-state":Mt(i,""),title:Ye(i.title)},Pt({...i,part:!1,focus:null},!0),n("b",{},zt(Ct(`story.at.${e}`)?b(r(`story.at.${e}`)):Ye(i.title))))},_a=()=>n("div",{class:"tale-end"},n("p",{},r("story.join")),n("a",{class:"solid",href:"#view=flow"},r("story.end")),n("a",{class:"quiet",href:"#view=stickers"},r("view.stickers")),n("a",{class:"plain",href:"#view=open"},r("story.open")),n("a",{class:"plain",href:to,target:"_blank",rel:"noopener noreferrer"},r("story.discord"))),Ea=(e,t)=>Promise.all((te[e].said||[]).map(a=>t.message(a).catch(()=>null))).then(a=>a.filter(Boolean)),Sa=e=>Rt().then(()=>{let t=Nt(),a=[...e.querySelectorAll(".tale-grid span")];if(!(!t||!a.length))for(let{n:i,symbol:s,heard:g}of jt(t)){let l=a[i-1];!l||!Ve[s]||(g?(l.className="heard",l.title=i+" · "+b(r("stickers.legend.told"))):(l.className="known",l.innerHTML=`<svg viewBox="0 0 24 24">${Ot[Ve[s]]}</svg>`))}});function io({name:e},t,a){let i=te[e],s=n("div",{class:"tale-text"},n("p",{class:"tale-when"},r(`tour.${e}.when`)),n("h2",{},r(`tour.${e}`)),r(`tour.${e}.text`).split(`
`).map(g=>n("p",{class:"said"},g)),ka(e),i.sounds&&Ge(i.sounds),i.said&&n("div",{class:"tale-talk","aria-busy":"true",style:`--said:${i.said.length}`}),n("div",{class:"tale-finds",role:"group","aria-label":r("story.ground"),style:`--sum:${i.finds.length};--rows:${Math.ceil(i.finds.length/2)}`}),t===j.length-1&&_a());return s.addEventListener("click",g=>{let l=g.target.closest("[data-find]");!l||g.ctrlKey||g.metaKey||g.shiftKey||(g.preventDefault(),a(l.dataset.find))}),n("section",{class:`story-step tale-${e}${t%2?" turned":""}`,"data-chapter":e,"aria-label":`${t+1}. ${b(r(`tour.${e}`))}`},no(i),n("div",{class:"tale-hold"},i.big()),s)}function ro(){let e=null,t=-1,a=0,i=0,s=0,g=0,l=0,A=0,U=null,K=new Set,h=j.map((o,d)=>io(o,d,f=>e.pick(f))),y=n("div",{class:"tale-reel"},n("header",{class:"tale-open"},n("h2",{id:"page-title",tabIndex:-1},r("tour.title")),n("p",{},r("tour.about"))),h),S=(o,d,f)=>{let c=n("button",{type:"button",class:d,"data-keep":`story-${o}`,onclick:f});return c.innerHTML=xt(o,o==="play"),c},T=S("play","tale-play",()=>l?Z():za()),W=S("back","sq",()=>ce(t-1)),ae=S("next","main",()=>t===p.length-1?e.go("flow"):ce(t+1)),Y=n("span",{class:"tale-count"}),de=n("strong",{}),ke=n("b",{"aria-live":"polite"}),bt=n("i",{class:"tale-knob"}),wt=n("i",{class:"tale-past"}),vt=n("div",{class:"tale-bars"}),X=n("input",{type:"range",min:0,max:p.length-1,step:1,"aria-label":r("story.steps"),"data-keep":"story-days",oninput:()=>(Z(),ce(+X.value))}),kt=j.map(({day:o})=>n("i",{class:"tale-mark",style:`left:${le(o)}%`})),Ca=Array.from({length:new Date(Be).getUTCFullYear()-2015},(o,d)=>n("span",{style:`left:${Math.max(0,le(`${2016+d}-01-01`))}%`},d?String(2016+d):"’16")),Tt=n("div",{class:"tale-rail",onpointerdown:o=>{let d=Tt.getBoundingClientRect(),f=100*(o.clientX-d.left)/d.width,c=j.map(({day:k},_)=>[Math.abs(le(k)-f),_]).sort((k,_)=>k[0]-_[0])[0],m=new Date(ve+f/100*(Be-ve)).toISOString().slice(0,10);o.preventDefault(),Z(),X.focus({preventScroll:!0}),ce(c[0]<1.4?c[1]:Yt(m))}},vt,n("i",{class:"tale-line"}),wt,kt,bt,n("div",{class:"tale-years","aria-hidden":"true"},Ca),X),Aa=n("nav",{class:"story-go","aria-label":r("story.steps")},T,n("div",{class:"tale-when-now"},Y,de),Tt,ke,W,ae),z=n("div",{class:"tale"},y,Aa),Te=o=>o?h[o].getBoundingClientRect().top-E().getBoundingClientRect().top+E().scrollTop:0;function je(o){if(o===t)return;t=o;let{name:d}=j[o],f=o===p.length-1;if(h.forEach((c,m)=>c.classList.toggle("now",m===o)),Y.textContent=b(r("tour.count",{n:o+1,all:p.length})),de.textContent=b(r(`tour.${d}.when`)),ke.textContent=b(r(`tour.${d}`)),l)for(let c of[de,ke])c.animate([{opacity:0},{opacity:1}],500);X.value=o,X.setAttribute("aria-valuetext",`${Y.textContent}: ${ke.textContent}`),kt.forEach((c,m)=>c.classList.toggle("now",m===o)),W.disabled=!o,W.setAttribute("aria-label",b(o?r("story.back",{name:r(`tour.${p[o-1]}`)}):r("tour.back"))),ae.setAttribute("aria-label",b(f?r("story.end"):r("story.next",{name:r(`tour.${p[o+1]}`)}))),ae.title=ae.getAttribute("aria-label"),W.title=W.getAttribute("aria-label"),Se({chapter:d,step:void 0})}function Fe(o=0){let d=E().scrollTop+1,f=h.map((_,P)=>Te(P)),c=Math.max(0,f.findLastIndex(_=>_<=d)),m=le(j[c].day),k=c===f.length-1?m:m+(le(j[c+1].day)-m)*Math.min(1,Math.max(o,(d-1-f[c])/(f[c+1]-f[c])));bt.style.left=wt.style.width=`${Math.max(k,m)}%`}let Q=o=>Math.min(Te(o),E().scrollHeight-E().clientHeight);function pe(o){a=performance.now()+200,E().scrollTo({top:o,behavior:"instant"}),Fe()}let _e=null,Ue=()=>(_e=null,E().style.overflowAnchor=""),Ke=o=>(pe(Q(o)),_e=E().scrollTop);new ResizeObserver(()=>{if(!(_e===null||!z.isConnected)){if(Math.abs(E().scrollTop-_e)>3)return Ue();Ke(t)}}).observe(y);function _t(o,d){if(cancelAnimationFrame(i),Ue(),s=0,!d||O()){E().style.overflowAnchor="none",Ke(o),i=requestAnimationFrame(()=>z.isConnected&&t===o&&Ke(o));return}let f=E().scrollTop,c=performance.now(),m=Math.min(1500,700+Math.abs(Q(o)-f)/6),k=_=>{let P=Math.min(1,Math.max(0,(_-c)/m));!z.isConnected||t!==o||(pe(f+(Q(o)-f)*ut(P)),P<1&&(i=requestAnimationFrame(k)))};i=requestAnimationFrame(k)}new ResizeObserver(([{contentRect:o}])=>{if(o.width===g||!z.isConnected)return;let d=!g;g=o.width,z.classList.toggle("slim",g<Qa),!(d||t<0)&&(a=performance.now()+200,E().scrollTop=Te(t)+(Math.abs(s)<4?0:Math.max(-120,Math.min(s,h[t].offsetHeight*.4))))}).observe(z);function Et(){cancelAnimationFrame(i),Ue(),a=0,l&&Z()}function ce(o,d=!0){let f=Math.max(0,Math.min(p.length-1,o));f!==t&&(je(f),e.turn(p[f],d)),_t(f,!0)}function We(o){T.innerHTML=xt(o?"pause":"play",!0),T.setAttribute("aria-label",b(r(o?"story.pause":"story.play"))),T.title=T.getAttribute("aria-label")}function Z(){cancelAnimationFrame(l),l=0,T.style.removeProperty("--done"),We(!1)}function za(){cancelAnimationFrame(i);let o=t,d=E().scrollTop,f=performance.now(),c=t===p.length-1,m=!1,k=Oe;c||(k*=1-.7*Math.min(1,Math.max(0,(d-Q(o))/Math.max(1,Q(o+1)-Q(o))))),We(!0);let _=P=>{if(!z.isConnected)return Z();l=requestAnimationFrame(_);let J=Math.min(1,Math.max(0,(P-f)/(c?2800:k)));if(c){pe(d*(1-ut(J))),J===1&&(c=!1,o=0,d=0,f=P,Ee(0));return}T.style.setProperty("--done",`${J*360}deg`),O()?Fe(J):pe(d+(Q(o+1)-d)*(ba*J+(1-ba)*ut(Math.max(0,(J-De)/(1-De))))),O()&&J>.96&&!m&&(m=!0,y.animate([{opacity:1},{opacity:0}],{duration:Oe*.04,fill:"forwards"})),J>De+(1-De)*.5&&!O()&&Ee(o+1),!(J<1)&&(O()&&(Ee(o+1),pe(Q(o+1)),y.getAnimations().forEach(Ra=>Ra.cancel()),y.animate([{opacity:0},{opacity:1}],600),m=!1),o++,d=E().scrollTop,f=P,k=Oe,o===p.length-1&&Z())};l=requestAnimationFrame(_)}function Ee(o){o!==t&&(je(o),clearTimeout(A),A=setTimeout(()=>z.isConnected&&t===o&&e.turn(p[o],!1),260))}function $a(){if(!z.isConnected||performance.now()<a)return;Fe();let o=E().getBoundingClientRect().top+E().clientHeight*.45,d=Math.max(0,h.findLastIndex(f=>f.getBoundingClientRect().top<=o));s=E().scrollTop-Te(d),Ee(d)}z.addEventListener("wheel",Et,{passive:!0}),z.addEventListener("touchmove",Et,{passive:!0}),z.addEventListener("keydown",o=>{let d={ArrowRight:1,ArrowLeft:-1,PageDown:o.target===X&&1,PageUp:o.target===X&&-1}[o.key]||o.target===X&&{ArrowUp:1,ArrowDown:-1}[o.key];!d||o.altKey||o.ctrlKey||o.metaKey||(o.preventDefault(),o.stopPropagation(),Z(),ce(t+d))});let Ia=()=>{y.querySelector(":scope > .ropes")?.remove(),Ht(y,()=>{let o=h.map(c=>c.querySelector(".tale-hold")),d=h.map((c,m)=>{let k=c.querySelector(".tale-text"),_=k.getBoundingClientRect(),{x:P}=ze(o[m],y,.5,1);return P>_.left-y.getBoundingClientRect().left&&P<_.right-y.getBoundingClientRect().left?k:o[m]}),f=o.slice(1).map((c,m)=>[ze(d[m],y,.5,1),ze(c,y,.5,0),h[m+1].offsetTop]);return{ropes:f.map(([c,m,k])=>{let _=Math.max(70,(m.y-c.y)*.34);return Dt(c,m,[{x:c.x,y:Math.max(c.y+_,k+10)},{x:m.x,y:Math.min(m.y-_,k-10)}])}),pins:f.flatMap(([c,m])=>[c,m])}})};async function Ma(o){let d=p[o],{said:f}=te[d],c=h[o].querySelector(".tale-talk");if(!f||!c||!e.finds||K.has(o))return;K.add(o);let m=await Ea(d,e);if(c.removeAttribute("aria-busy"),!m.length)return K.delete(o),c.hidden=!0;c.replaceChildren(...m),c.hidden=!1}function qa(){let{finds:o}=e;if(!o||U===o)return;U=o,h.forEach((m,k)=>{m.querySelector(".tale-finds").replaceChildren(...te[p[k]].finds.map(_=>Ta(_,k,o)).filter(Boolean)),Ma(k)});let d=new Map;for(let{from:m}of o.nodes)m&&d.set(m.slice(0,7),(d.get(m.slice(0,7))||0)+1);let f=Math.max(...d.values()),c=100/((Be-ve)/26298e5);vt.innerHTML=`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${[...d].map(([m,k])=>[le(`${m}-01`),Math.max(6,Math.sqrt(k/f)*100)]).filter(([m])=>m>=0).map(([m,k])=>`M${m.toFixed(2)} 100V${(100-k).toFixed(1)}h${(c*.84).toFixed(3)}V100z`).join("")}"/></svg>`}return Sa(y),We(!1),{speech:ne(),root:z,take(o){let d=!z.isConnected;e=o,qa(),requestAnimationFrame(()=>{if(!z.isConnected)return;d&&(E().addEventListener("scroll",$a,{passive:!0}),Ia());let f=me(e.at);!d&&!(f!==t)||(d||Z(),je(f),_t(f,!1))})}}}var so={huntLine:ka,things:e=>[te[e].big()].flat(),finds:(e,t,a)=>te[e].finds.map(i=>Ta(i,t,a)).filter(Boolean),said:Ea,sounds:e=>te[e].sounds&&Ge(te[e].sounds),end:_a,fillRow:Sa,sign:e=>xt(e,!0),stay:Oe},He=null;function gn(e){return lt()?fa(e,so):(He?.speech!==ne()&&(He=ro()),He.take(e),He.root)}export{gn as story};
