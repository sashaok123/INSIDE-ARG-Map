import{_31_e as Ct}from"./shared-2e913bdb.js";import{_33_a as xe,_33_b as oe,_33_c as Be,_33_d as At}from"./shared-2e913bdb.js";import{e as It,i as Mt}from"./chunk-29485ca5.js";import{_36_b as qt}from"./shared-2e913bdb.js";import{_20_a as Re}from"./app-2e913bdb.js";import{_22_a as I,_22_b as p,_22_c as ae,_22_d as zt}from"./app-2e913bdb.js";import"./app-2e913bdb.js";import{_27_b as St}from"./app-2e913bdb.js";import{_3_a as $t}from"./app-2e913bdb.js";import{_11_B as vt,_11_D as ue,_11_E as kt,_11_F as ye,_11_G as _t,_11_H as Tt,_11_X as Pe,_11_a as bt,_11_aa as Et,_11_g as wt,_11_k as Ne}from"./app-2e913bdb.js";import"./app-2e913bdb.js";import"./app-2e913bdb.js";import{_6_f as xt,_6_y as Le}from"./app-2e913bdb.js";import{_4_k as N,_4_p as n}from"./app-2e913bdb.js";import"./app-2e913bdb.js";import{_5_d as fe,_5_f as mt,_5_h as De,_5_p as u,_5_t as ft,_5_u as ut,_5_v as i,_5_z as yt}from"./app-2e913bdb.js";import{_14_c as he,_14_d as me}from"./app-2e913bdb.js";var Dt=`@layer parts{/* The story on the wall of the laboratory (story_room.js). */\r
body[data-view=story] #page:has(> * > [data-room=story]) { right: 0; overflow: hidden; }\r
.rm[data-room=story] .rm-lay[data-way=paint] { --ink: #e4e8e5; --soft: #b3bab7; --faint: #a3aba8; --rule: rgb(228 236 232 / 0.2); --line: rgb(228 236 232 / 0.3); --edge: rgb(228 236 232 / 0.42); }\r
.rm[data-room=story] .rm-page { font-family: var(--sans); }\r
\r
/* The board: the chapter, its finds and messages below, all of one piece that scrolls */\r
.sy-board { position: relative; display: grid; grid-template-rows: minmax(0, 1fr) auto; height: 100%; padding: calc(var(--h) * 0.055) 0 calc(var(--h) * 0.016); font-size: var(--letter, 17px); line-height: 1.5; }\r
.sy-roll { min-height: 0; padding: 0 calc(var(--w) * 0.066); overflow: hidden auto; overscroll-behavior: contain; scrollbar-width: none; mask: linear-gradient(#000 calc(100% - 34px), transparent); }\r
.sy-roll.down { mask: linear-gradient(transparent, #000 26px calc(100% - 34px), transparent); }\r
.sy-head { display: flex; justify-content: space-between; gap: 1em; margin: 0; color: var(--soft); font-size: max(15px, 0.82em); line-height: 1.3; }\r
.sheet-page .sy-words h2 { margin: 0.16em 0 0.3em; color: var(--ink); font: 650 2.6em/1.02 var(--head); text-wrap: balance; outline: none; }\r
.sheet-page .sy-words .said { margin: 0; font-size: 1em; line-height: 1.5; text-wrap: pretty; }\r
.sheet-page .sy-words .said + .said { margin-top: 0.6em; }\r
.sy-words { padding-bottom: 1.2em; }\r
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
.sy-stage .tale-decode { display: flex; flex-wrap: nowrap; gap: 4cqw; width: auto; max-width: none; padding: 0; background: none; box-shadow: none; }\r
.sy-stage .tale-decode div { gap: 0.9cqw; }\r
.sy-stage .tale-decode span { width: 5.6cqw; }\r
.sy-stage .tale-decode i { color: var(--soft); font-size: 15px; line-height: 1.3; }\r
.sy-stage .tale-decode b { background: #8e1b26; color: #f4ebe9; font-size: clamp(22px, 6.6cqh, 34px); line-height: 1.16; }\r
.sy-stage .tale-grid { --cell: min(100cqw / 18.6, 100cqh / 6.6); grid-template-columns: repeat(18, calc(var(--cell) - 3px)); grid-auto-rows: calc(var(--cell) - 3px); gap: 3px; padding: 6px; background: #101413; }\r
.sy-stage .tale-grid span { background: #1d2322; color: #a9b2ae; font: 600 max(15px, var(--cell) * 0.44)/1 var(--head); }\r
.sy-stage .tale-grid .known { background: #b9beb7; color: #12181a; }\r
\r
/* The monitor */\r
.sy-glass { height: 100%; }\r
.sy-glass > button { display: grid; width: 100%; height: 100%; min-height: 0; padding: calc(var(--h) * 0.075) calc(var(--w) * 0.05) calc(var(--h) * 0.04); border: 0; border-radius: 0; background: none; color: #fff3ea; text-shadow: 0 0 9px rgb(255 190 150 / 0.4); cursor: pointer; }\r
.sy-show { grid-template-rows: minmax(0, 1fr) auto; gap: calc(var(--h) * 0.035); cursor: zoom-in !important; }\r
.sy-show > span, .sy-name > span { font-size: clamp(15px, calc(var(--w) * 0.053), 20px); font-weight: 500; line-height: 1.2; text-align: center; text-wrap: balance; }\r
.sy-stage.tiny :is(img, pre, .tale-grid) { outline: 1.5px solid #e2ae8c; box-shadow: 0 0 16px rgb(255 196 158 / 0.22); }\r
.sy-stage.tiny .tale-paper { font-size: min(100cqw / 26, 100cqh / 41); transform: none; }\r
.sy-stage.tiny .tale-screen { font-size: min(100cqw / 35, 100cqh / 26.6); }\r
.sy-stage.tiny .tale-grid { --cell: min(100cqw / 9.7, 100cqh / 12.9); grid-template-columns: repeat(9, calc(var(--cell) - 1px)); grid-auto-rows: calc(var(--cell) - 1px); gap: 1px; padding: 2px; }\r
.sy-stage.tiny .tale-grid span:not(.known) { font-size: 0; }\r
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
.sy-key .pl { position: relative; padding: 0 calc(var(--h) * 0.4); color: #dce1de; font: 650 clamp(17px, calc(var(--h) * 0.52), 34px)/1 var(--head); letter-spacing: 0.012em; }\r
.sy-key .pl > span { display: flex; align-items: center; justify-content: center; gap: 0.36em; white-space: nowrap; }\r
.sy-key .pl small { color: #a9b0ad; font: inherit; font-weight: 500; }\r
.sy-key .pl b { font-weight: 650; }\r
.sy-key svg { flex: none; width: calc(var(--h) * 0.72); height: calc(var(--h) * 0.72); fill: none; stroke: currentColor; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }\r
.sy-key.sy-prev .pl { padding: 0; }\r
.sy-key .pl:disabled { opacity: 0.3; background: none; cursor: default; }\r
.sy-play .pl { font-size: clamp(16px, calc(var(--h) * 0.44), 29px); }\r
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
.rm-page[data-on=page] .sy-board { --side: calc(var(--w) * 0.055); --up: calc(var(--h) * 0.014); height: calc(var(--h) * 1.022); padding: var(--up) 0 0; line-height: 1.4; }\r
.rm-page[data-on=page] .sy-roll { padding: 0 var(--side); }\r
.rm-page[data-on=page] .sy-free { float: right; width: calc(var(--w) * 0.392); height: var(--deep, 100%); margin-right: calc(var(--side) * -1); shape-margin: 12px;\r
  shape-outside: polygon(calc(var(--w) * 0.127) calc(var(--h) * 0.571 - var(--up)), 100% calc(var(--h) * 0.571 - var(--up)), 100% 100%, 0 100%, 0 calc(var(--h) - var(--up)), calc(var(--w) * 0.063) calc(var(--h) * 0.933 - var(--up))); }\r
.rm-page[data-on=page] .sy-words { padding-bottom: 0.6em; }\r
.rm-page[data-on=page] .sy-head { display: block; color: var(--ink); font: 600 max(15px, 1.2em)/1 var(--head); letter-spacing: 0.02em; }\r
.rm-page[data-on=page] .sy-head span:first-child { margin-right: 1.1em; color: var(--stamp); font-weight: 680; }\r
.sheet-page .rm-page[data-on=page] .sy-words h2 { margin: 0.16em 0 0.2em; font: 680 2.4em/0.97 var(--head); }\r
.sheet-page .rm-page[data-on=page] .sy-words .said { line-height: 1.4; }\r
.sheet-page .rm-page[data-on=page] .sy-words .said + .said { margin-top: 0.33em; }\r
.rm-page[data-on=page] :is(.sy-talk, .sy-rest) { max-width: calc(var(--w) * 0.608 - var(--side)); }\r
.rm-page[data-on=page] .sy-below { padding: 2px var(--side) 0; }\r
.rm-page[data-on=page] .sy-below button { min-height: 24px; color: var(--stamp); font-size: max(13.4px, 0.86em); }\r
.sy-below .off { visibility: hidden; }\r
\r
/* The glued print and its large copy: the light of the lamp lies on the picture */\r
.rm-page[data-on=photo] .sy-glass > button { padding: calc(var(--h) * 0.03) calc(var(--w) * 0.02); text-shadow: none; }\r
.rm-page[data-on=photo] .sy-show { grid-template-rows: minmax(0, 1fr); }\r
.rm-page[data-on=photo] .sy-glass > button:hover { background: none; }\r
.rm-page[data-on=photo] .sy-show:hover .sy-stage > * { outline: 2px solid var(--stamp); outline-offset: 3px; }\r
.rm-page:is([data-on=photo], [data-on=typed], [data-on=page], [data-on=nextpic], [data-on=big]) :is(a, button):focus-visible { outline: 3px solid var(--stamp); outline-offset: 1px; }\r
.rm-page:is([data-on=photo], [data-on=nextpic], [data-on=big]) .sy-stage :is(img, pre, .tale-grid) { outline: none; box-shadow: none; filter: contrast(0.92) brightness(1.04); }\r
.rm-page:is([data-on=photo], [data-on=big]) .sy-stage .px { filter: contrast(0.92) saturate(0.86); }\r
.rm-page:is([data-on=photo], [data-on=nextpic], [data-on=big]) .sy-stage .tale-paper { background: none; }\r
.rm-page[data-on=nextpic] .sy-corner { position: relative; height: 100%; }\r
.sy-peek { filter: saturate(0.72) brightness(0.92); height: 100%; padding: 4% 5%; clip-path: polygon(106.7% 39%, 100.8% 99.2%, 44.3% 99.2%); }\r
.sy-corner > :is(a, button) { position: absolute; inset: 0; min-height: 0; margin: 0; padding: 0; border: 0; border-radius: 0; background: none; clip-path: polygon(49.5% 3.8%, 107.2% 16.6%, 100.8% 99.2%, 31.8% 99.2%, 41.7% 86.1%); cursor: pointer; }\r
.sy-corner > :is(a, button):hover { background: rgb(120 60 10 / 0.16); }\r
.rm-page[data-on=nextpic] .sy-corner > :is(a, button):focus-visible { outline: none; background: rgb(120 60 10 / 0.34); }\r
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
[data-style=office] .sy-key .pl { padding: 0 calc(var(--h) * 0.24); color: var(--ink); font-size: clamp(17px, calc(var(--h) * 0.47), 28px); line-height: 1.02; }\r
[data-style=office] .sy-key .pl > span { white-space: normal; text-wrap: balance; }\r
[data-style=office] .sy-key svg { width: calc(var(--h) * 0.4); height: calc(var(--h) * 0.4); stroke-width: 6; }\r
[data-style=office] .sy-key.sy-next:has(.sy-play) { display: grid; grid-template-columns: minmax(0, 0.72fr) minmax(0, 1fr); }\r
[data-style=office] .sy-play { border-right: 2px solid rgb(240 226 200 / 0.26); }\r
[data-style=office] .sy-play .pl { color: var(--soft); font-size: clamp(16px, calc(var(--h) * 0.4), 23px); }\r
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
}`;ue("story-room",Dt);var We="large",He=15,ua=.0268,ya=.036,Lt=13.4,Oe=[2400,960],xa=[1800,180,400,580],Fe=24,Ge=()=>!$t()&&innerWidth>innerHeight&&It("story"),E=(e,t={})=>n("div",{class:e,...t}),R=E("sy-words",{"aria-live":"polite"}),q=E("sy-finds",{role:"group"}),ne=E("sy-talk"),re=E("sy-rest"),w=E("sy-roll"),Ve=E("sy-below"),V=E("sy-board"),Xe=E("sy-large"),be=E("sy-line"),Qe=E("sy-corner"),Ze=E("sy-glass"),M=E("sy-sheet"),G=Object.fromEntries(["back","play","prev","next"].map(e=>[e,E(`sy-key sy-${e}`)])),Bt=p.map(()=>E("sy-lamp")),z=null,C=null,D=null,m=0,x=!1,je="",Ht=null,Ot=[],Ye=0,B=!1,b=!1,we=e=>i(`tour.${p[e]}.when`),P=e=>i(`tour.${p[e]}`),Ft=e=>u(i(`tour.${p[e]}.alt`)),ba=(e,t=x)=>t?`${p[e]}.${We}`:p[e];function H(e,t=x,o=!0){e<0||e>=p.length||e===m&&t===x||(m=e,x=t,C.turn(ba(e),o),Yt())}var ve=e=>(A(),H(m+e));function A(){clearTimeout(Ye),B&&(B=!1,tt())}function wa(){B=!0,m===p.length-1&&H(0),jt()}function jt(){clearTimeout(Ye),tt(),Ye=setTimeout(()=>{if(!B||!z.root.isConnected)return void(B=!1);if(H(m+1,x,!1),m===p.length-1)return A();jt()},D.stay)}function et(e,t){let o=D.things(p[e]),r=n("div",{class:`sy-stage sy-${p[e]}${t?" tiny":""}`},t?o[0].matches(".tale-big")?o[0].firstElementChild:o[0]:o);return p[e]==="row"&&D.fillRow(r),r}function va(){let e=m,t=p[e],o=n("span",{},i("tour.count",{n:e+1,all:p.length})),r=n("span",{},we(e)),c=n("h2",{id:"page-title",tabIndex:-1},P(e));R.replaceChildren(...b?[n("i",{class:"sy-free","aria-hidden":"true"})]:[],n("p",{class:"sy-head"},o,r),c,...i(`tour.${t}.text`).split(`
`).map(h=>n("p",{class:"said"},h)),...[D.sounds(t)].filter(Boolean)),re.replaceChildren(...[e===p.length-1&&D.end(),!e&&n("p",{class:"sy-about"},n("b",{},i("tour.title"))," ",i(b?"tour.about.sheet":"tour.about"))].filter(Boolean)),Xe.replaceChildren(x?et(e):""),be.replaceChildren(x?Ft(e):""),w.scrollTop=0,Ut()}function ka(){let e=m;Ze.replaceChildren(x?n("button",{type:"button",class:"sy-name","data-keep":"story-thing",title:i("story.chapter"),onclick:()=>H(e,!1)},n("b",{},P(e)),n("span",{},we(e)),n("small",{},"‹ ",i("story.chapter"))):n("button",{type:"button",class:"sy-show","data-keep":"story-thing",title:i("story.large"),"aria-label":`${u(i("story.large"))}: ${Ft(e)}`,onclick:()=>(A(),H(e,!0))},et(e,!0),!b&&n("span",{},i(`story.thing.${p[e]}`))))}function _a(){let e=m+1,t=e===p.length,o=t?u(i("story.end")):u(i("story.next",{name:P(e)}));Qe.replaceChildren(t?"":n("div",{class:"sy-peek","aria-hidden":"true",inert:""},et(e,!0)),t?n("a",{href:"#view=flow","data-keep":"story-corner","aria-label":o,title:o}):n("button",{type:"button","data-keep":"story-corner","aria-label":o,title:o,onclick:()=>ve(1)}))}function Ta(){let e=m===p.length-1,t=(h,f)=>u(i(h,{name:P(f)}));G.back.replaceChildren(x?Be(()=>(A(),H(m,!1)),i("story.chapter")):Be("#view=flow",i("view.flow")));let o=(m||p.length)-1,r=()=>m?ve(-1):(A(),H(o));G.prev.replaceChildren(b?oe("story-back",r,xe("prev"),n("b",{},P(o))):At("story-back",t("story.back",o),r,"prev"));let c=e?oe("story-next","#view=flow",n("b",{},i("story.end")),xe("next")):oe("story-next",()=>ve(1),n("small",{},u(i("story.next",{name:""})).trim())," ",n("b",{},P(m+1)),xe("next"));b&&(c.querySelector("small")?.remove(),c.setAttribute("aria-label",e?u(i("story.end")):t("story.next",m+1))),G.next.replaceChildren(...b?[G.play,c]:[c]),Bt.forEach((h,f)=>h.replaceChildren(n("button",{type:"button",class:f===m?"now":f<m?"past":"","data-keep":`story-lamp-${f}`,"aria-current":f===m?"step":null,"aria-label":`${f+1}. ${u(P(f))}, ${u(we(f))}`,title:`${f+1}. ${u(P(f))}, ${u(we(f))}`,onclick:()=>(A(),H(f))},b?n("b",{},String(f+1)):[n("i",{"aria-hidden":"true"}),n("span",{},I[f].day.slice(0,4))])))}function tt(){let e=oe("story-play",()=>B?A():wa(),n("i",{class:"sy-sign","aria-hidden":"true"}),i(B?"story.pause":"story.play"));e.querySelector(".sy-sign").innerHTML=D.sign(B?"pause":"play"),B&&e.append(n("i",{class:"sy-run","aria-hidden":"true",style:`--stay:${D.stay}ms`})),Wt(()=>G.play.replaceChildren(e))}function Ut(){let e=m,t=C.finds?D.finds(p[e],e,C.finds):[],o=`${p[e]} ${t.length}`;q.setAttribute("aria-label",u(i("story.ground"))),q.replaceChildren(...t),C.finds&&requestAnimationFrame(ot),Ht=C.finds,ne.replaceChildren(),Nt(),C.finds&&D.said(p[e],C).then(r=>o.startsWith(`${p[m]} `)&&(ne.replaceChildren(...r),b&&Nt()))}function Nt(){let e=b?ne:q,t=b&&re.childElementCount;Ve.replaceChildren(b||e.childElementCount?n("button",{type:"button","data-keep":"story-below",onclick:()=>w.scrollTo({top:Kt().top,behavior:N()?"instant":"smooth"})},n("span",{}),n("i",{"aria-hidden":"true"})):""),Ot=[e.childElementCount&&{node:e,name:i(b?"story.below.talk":"story.below",{n:e.childElementCount})},t&&!e.childElementCount&&{node:re,name:i(m?"story.below.more":"story.below.on")}].filter(Boolean),at()}function Kt(){let{scrollTop:e,clientHeight:t,scrollHeight:o}=w,r=R.offsetHeight-t,c={top:0,name:i("story.above")},[h]=Ot;return b?r>4&&e<r-4?{top:r+10,name:i("story.below.on")}:h&&e<Math.min(h.node.offsetTop-12,o-t)-4?{top:h.node.offsetTop-12,name:h.name}:c:e>40?c:{top:h.node.offsetTop-12,name:h.name}}function at(){let e=Ve.querySelector("button");if(w.classList.toggle("down",w.scrollTop>4),!e)return;let{top:t,name:o}=Kt();e.classList.toggle("up",!t),e.classList.toggle("off",!t&&w.scrollTop<=4),e.firstChild.textContent=u(o)}var Jt=()=>M.classList.toggle("more",M.scrollTop+M.clientHeight<M.scrollHeight-2),Ue=[60,130],Ke=64;function ot(){if(x||!w.clientHeight)return;let e=Math.max(He,Math.round(V.clientWidth*(b?ya:ua))),t=!b&&q.childElementCount?Ue[0]+Ke:14,o=()=>(V.style.setProperty("--letter",`${e}px`),R.offsetHeight<=w.clientHeight-t);for(w.style.setProperty("--deep",`${w.clientHeight}px`);!o()&&e>(b?Lt:He);)e=Math.max(b?Lt:He,e-1);b&&!o()&&w.style.setProperty("--deep",`${R.offsetHeight}px`),w.style.setProperty("--screen",`${w.clientHeight}px`),w.style.setProperty("--left",`${Math.max(0,w.clientHeight-R.offsetHeight)}px`);let r=w.clientHeight-R.offsetHeight-Ke,c=r>=Ue[0];q.style.marginTop=b||c?"":`${Math.max(0,r+Ke)}px`,q.style.setProperty("--tall",`${c?Math.min(r,Ue[1]):96}px`),at(),Jt()}function Wt(e){let t=z.root.contains(document.activeElement)&&document.activeElement.closest("[data-keep]")?.dataset.keep,o=document.activeElement?.matches(":focus-visible");e(),t&&!z.root.contains(document.activeElement)&&(z.root.querySelector(`[data-keep="${t}"]:not(:disabled)`)||V.querySelector("#page-title")||z.root.querySelector("[data-keep=story-thing], [data-keep=plate-back]"))?.focus({preventScroll:!0,focusVisible:o})}function Yt(){let e=`${p[m]} ${x} ${u(P(m))}`;if(e===je)return Ht!==C.finds&&!x&&Ut();let t=je;if(je=e,Wt(()=>{z.lay(Vt),Gt()}),ot(),t&&!N())for(let o of[R,q,ne,re,Xe,be,Ze,Qe])o.animate([{opacity:0},{opacity:1}],{duration:420,easing:"ease-out"});fe({chapter:p[m],step:void 0})}function Gt(){va(),ka(),Ta(),tt(),b&&_a(),Ea()}var Je=["open","tabs","redopen"].map(e=>Object.assign(new Image,{className:`sy-${e}`,alt:"",draggable:!1}));function Ea(){let{glow:e,root:t,raw:o}=z,[r,c,h,f]=xa;if(t.toggleAttribute("data-open",x),e.replaceChildren(...b?Je:[]),!b)return;for(let v of Je)v.src||=me[`office-story-${v.className.slice(3)}-dark`];let J=p.map((v,Q)=>o(`tab${Q+1}`)),[,[se]]=J[m],[Y]=J[m],$=J[m+1]?.[0][1]??J[m][2][1]+Fe;for(let v of Je.slice(1))Object.assign(v.style,{left:`${r/Oe[0]*100}%`,top:`${c/Oe[1]*100}%`,width:`${h/Oe[0]*100}%`,clipPath:`inset(${(Y[1]-1-c)/f*100}% ${(r+h-se-Fe)/h*100}% ${(c+f-$+1)/f*100}% ${(Y[0]-Fe-r)/h*100}%)`})}function Vt({has:e}){let t=e("typed"),o=e("bigline");return b!==t&&(b=t,Gt()),M.replaceChildren(...t?[n("b",{},i("story.ground")),q]:[]),w.replaceChildren(R,...t?[]:[q],ne,re),V.replaceChildren(...x?[Xe,...o?[]:[be]]:[w,Ve]),V.classList.toggle("open",x),[{on:x?["big","board"]:["board","page"],node:V},x&&o&&{on:["bigline"],node:be},!(x&&e("big"))&&{on:["screen","photo"],node:Ze},t&&!x&&{on:["typed"],node:M},!x&&{on:["nextpic"],node:Qe},...Bt.map((r,c)=>({on:[`light_${c+1}`,`tab${c+1}`],node:r})),...Object.entries(G).map(([r,c])=>({on:[r],node:c}))].filter(Boolean)}function $a(){z=Mt("story",{box:document.getElementById("page"),lay:Vt});let{root:e}=z;e.addEventListener("click",o=>{let r=o.target.closest("[data-find]");if(r&&!(o.ctrlKey||o.metaKey||o.shiftKey))return o.preventDefault(),A(),C.pick(r.dataset.find);x&&!o.composedPath().some(c=>c.matches?.(".rm-page"))&&(A(),H(m,!1))}),e.addEventListener("wheel",o=>{A(),!x&&!o.ctrlKey&&!w.contains(o.target)&&!(M.contains(o.target)&&M.scrollHeight>M.clientHeight+1)&&(w.scrollTop+=o.deltaY)},{passive:!0}),w.addEventListener("scroll",at,{passive:!0}),M.addEventListener("scroll",Jt,{passive:!0});let t=new ResizeObserver(ot);for(let o of[w,R,q])t.observe(o);document.addEventListener("keydown",o=>{let r={ArrowLeft:-1,ArrowRight:1}[o.key];!r||!e.isConnected||o.altKey||o.ctrlKey||o.metaKey||document.querySelector("dialog[open]")||o.target.closest?.("input, textarea, select, #card, #bar")||(o.preventDefault(),ve(r))})}function Xt(e,t){C=e,D=t,z||$a();let o=String(C.at||"");return(ae(o)!==m||o.endsWith(`.${We}`)!==x)&&A(),m=ae(o),x=o.endsWith(`.${We}`),Yt(),z.root}var Qt=()=>document.body.dataset.view==="story"&&document.getElementById("page").dataset.page==="story"&&!!z?.root.isConnected!==Ge()&&qt("story");St(Qt);addEventListener("resize",Qt);var ke={strings:["-------------------------/-///-/","----------------------//-//----/","------------////-----//-///-----","---------//-/////////-///-------","--------/----/-////-////--////-/","--------//--//////-/////-/-//---","--------//-//-//-----//-/-//----","--------///-/-///-///--////----/","--------////-//--//-////-------/","------/----/-----///--//-///-/-/","------/---/------/-//////-/-//--","-----/--/------/-----//./-./..--","----.-//////////-------/-/-//--/","----/--/------/----...///.//.--/","---.-///../---////-..--/-/--/---","---/-/.-----/----.-/..--/.--.--/","---//-.----/----.-/--.--/----.--","--.....-.--.-.--------/.--.---.-","--./-...//--.--/.--..//-/.-.-.-/","-.-.././----..----./.--.--...--/","-...//..----.---..//.--.-..-----","/----------------------///------","/---------////-///--//-///-----/","/--------/////--//-////-/////--/","/-------/-//---//-///////-------","/------/----/---///-//--////-/--","/----..-//////---------///--/---","/----/---/------/---/////////--/","/---/-/------/------.---/.-...--","/---//----//-..-///-----.------/","/--/----.-/-----..-...//..--..-/","/--/.-......--.------//....-----"],facility:["[Draw schem][Facility][89B(7hg553)]","+----------------------------------------------------+","|                                                    |","|                     /''''''''/'   /''''/'          |","|                    /        / '  /    / '          |","|                   /        /  '  '''''' /          |","|                   ''''''''''  '  '____'/           |","|     /'''''''/'    '        '  /     U              |","|    /       / '____'        ' / ____ U ________     |","|    ''''''''' --,  '________'/       H         /9 / |","|    '_______'/  /       U            U        /8 /  |","|        /      /    /'''U''''/'    /'U''/'   /7 /   |","|       /      /    /    -   / '   /  - / '  /6 /    |","|      /      '-----'''''''''' /---'''''' / /5 /     |","|     /             '________'/    '____'/ /4 /      |","|    /                                    /3 /       |","|   /                                    /2 /        |","|  /____________________________________/1 /         |","|                                         /          |","| '--------------------------------------'           |","+All schem [Facility 89B(7hg553)]+-------------------+"],macos:["---- -------- -- ------------","------ --.---- ------- --.------ ---- ----.-",".---- ---- --- ------- -- --- ----------","-- --- - ----- -- ..-- --- ---- -.-- -----","- --.-- -- ---.","---- - -----------.-- ------ ------","-- - .--- -------- ---- ----- ----- --","-.-- ------ ------ -.- -.-- ------ ----.--","----------------- -- .------ ----","-- -- --------","---- -..- .--- -----..- --.-------","--- .----- .--- ----- --- ----.-- --- .---- ----","------. -- --- -------","---- -------- -- . ------.---- -.------","- -------- ---- .- --- -----.- ------- - ----","--- -----..-- ----- --- ----------"]};var Zt=await mt({"tour.game.when":["June and July 2016","Июнь и июль 2016"],"tour.game.text":[`INSIDE came out on 29 June 2016, and two weeks later players were already reading the laboratory windows. The glass carries pairs of digits: the first is a column in a table of letters, the second is a row.
The windows gave PITY THIS, BUSY MONSTER and MANUNKIND. That is how a poem by E. E. Cummings begins.`,`INSIDE вышла 29 июня 2016 года, а через две недели игроки уже читали окна лаборатории. На стёклах написаны пары цифр: первая указывает столбец в таблице букв, вторая строку.
Из окон сложилось PITY THIS, BUSY MONSTER и MANUNKIND. Так начинается стихотворение Э. Э. Каммингса.`],"tour.game.alt":["The window with the large 4: under it stand the number pairs 33-11-43-15-43 and 13-42-43-41","Окно с большой цифрой 4, под ней пары чисел 33-11-43-15-43 и 13-42-43-41"],"tour.printer.when":["July 2016 to February 2017","С июля 2016 по февраль 2017"],"tour.printer.text":[`At the end of July i_hate_drm asked on Steam what the printer in the laboratory prints. The same day Atøm found its signs in the game files, and a video by Talhante showed the sheets.
By February 2017 the PC list was complete: 41 different strings of dots, dashes and slashes. There was nothing to read them with yet.`,`В конце июля в теме Steam появился вопрос от i_hate_drm: что печатает принтер в лаборатории? В тот же день его знаки нашлись в файлах игры (находка Atøm), а на видео Talhante стали видны сами листы.
К февралю 2017 года список для ПК был полным: 41 разная строка из точек, тире и косых черт. Прочитать их пока было нечем.`],"tour.printer.alt":["The room with the printer in the game, with a printed sheet of its strings beside it","Комната с принтером в игре, рядом лист с его строками"],"tour.terminal.when":["June 2018","Июнь 2018"],"tour.terminal.text":[`On 4 June 2018 TranceFormation noticed a small printer button on playdead.com. The site replied with a strange page, and people who left an address got an email of zeros and ones from Anthony T. Setrinamairé.
A search for that name led to a YouTube stream, and the title of the stream led to terminal41.link: an old terminal with a log of break-in attempts and a drawing of facility 89B.`,`4 июня 2018 года на playdead.com заметили маленькую кнопку с принтером (находка TranceFormation). Сайт отвечал странной страницей, а тем, кто оставил адрес, приходило письмо из нулей и единиц от Anthony T. Setrinamairé.
По этому имени нашли трансляцию на YouTube, а по её названию сайт terminal41.link. Он выглядел как старый терминал: журнал попыток взлома и чертёж объекта 89B.`],"tour.terminal.alt":["The drawing of facility 89B from terminal41.link, made of typed signs","Чертёж объекта 89B с terminal41.link, набранный знаками"],"tour.transmission.when":["13 to 17 April 2019","С 13 по 17 апреля 2019"],"tour.transmission.text":[`The third word was simply guessed: LIFEDETECTED. The site gave out a drawing with a voice hidden in its transparent layer, and the voice named a page with a huge picture that looked like noise.
Six almost black colours in it showed a planet and an address. The page there asked to confirm a shutdown. A countdown started, and when it ended on 17 April, terminal41.link showed only [all systems hibernating].`,`Третье слово просто угадали: LIFEDETECTED. Сайт отдал рисунок, в прозрачном слое которого был спрятан голос, а голос назвал страницу с огромной картинкой, похожей на помехи.
Шесть почти чёрных цветов в ней показали планету и адрес. Страница по этому адресу просила подтвердить отключение. Начался обратный отсчёт, и, когда 17 апреля он закончился, на terminal41.link осталась надпись [all systems hibernating].`],"tour.transmission.alt":["The planet of 48 by 48 squares that was hidden in the noise","Планета из 48 на 48 клеток, спрятанная в шуме"],"tour.shutdown.when":["21 April 2020","21 апреля 2020"],"tour.shutdown.text":[`Panda found the full address in an open file list on terminal41.link, and Santi recognised it from the stickers. The pages behind it led to one question with two answers, y and n: shut the terminal down, yes or no?
aperson1 posted the link with the answer y in the chat. Seven hours later the site showed only “Not Found”.`,`Полный адрес нашёлся в открытом списке файлов на terminal41.link (находка Panda). То, что это адрес со стикеров, стало ясно благодаря Santi. Страницы за ним вели к одному вопросу с двумя ответами, y и n: отключить терминал, да или нет?
В чате появилась ссылка с ответом y от aperson1. Через семь часов вместо сайта осталась надпись «Not Found».`],"tour.shutdown.alt":["Photo of a screen: terminal41.link asks to confirm the shutdown with y or n","Фото экрана: terminal41.link просит подтвердить отключение, y или n"],"tour.stickers.when":["December 2019 to March 2020","С декабря 2019 по март 2020"],"tour.stickers.text":[`In December the first owners opened their Collector’s Editions. The wrapping of the game is sealed with a white sticker: a number, a symbol (a slash, a dash or a dot) and a faint piece of a picture.
There turned out to be nine different pieces. The last one was found in March, and together they showed a printer and signs that looked like an address.`,`В декабре первые владельцы открыли коллекционные издания. Упаковку игры скрепляет белый стикер. На нём номер, знак (косая черта, тире или точка) и едва заметный фрагмент картинки.
Разных фрагментов оказалось девять. Последний нашёлся в марте, и вместе они показали принтер и знаки, похожие на адрес.`],"tour.stickers.alt":["Sticker 059 with a slash on the wrapping of the game","Стикер 059 с косой чертой на упаковке игры"],"tour.android.when":["2026","2026"],"tour.android.text":[`In spring 2026 a strange sound from the game files turned out to be a picture: a person in a spacesuit at the edge of a cliff. On 20 November INSIDE came out on Android. There the printer is taped over and prints nothing, one acorn lies on it and one on the floor under it. The files call them Acorn43.
What the acorns are for and what the row of stickers says is still unknown.`,`Весной 2026 года странный звук из файлов игры оказался картинкой: человек в скафандре у края обрыва. А 20 ноября INSIDE вышла на Android. Принтер там заклеен и ничего не печатает, один жёлудь лежит на нём, другой под ним на полу. В файлах они называются Acorn43.
Зачем нужны эти жёлуди и что зашифровано в ряду стикеров, пока неизвестно.`],"tour.android.alt":["The printer in the Android version: red tape over the slot for paper and an acorn on top","Принтер в версии для Android: щель для бумаги заклеена красной лентой, сверху лежит жёлудь"],"tour.website.when":["July 2018","Июль 2018"],"tour.website.text":[`On 1 July the iPhone printer was read as MULTIPLEPROBESDISPATCHED, and playdead.com accepted the word. Six days later it accepted NEWPLANETDISCOVERED, which the Xbox strings hide in Braille. Each time the site gave out a picture with a coloured stripe.
The PC strings formed an acorn with the number 41. Nobody could find a word in it at the time.`,`1 июля принтер на iPhone прочитали как MULTIPLEPROBESDISPATCHED, и playdead.com принял это слово. Через шесть дней подошло и второе, NEWPLANETDISCOVERED: в строках Xbox оно спрятано шрифтом Брайля. В ответ сайт каждый раз отдавал картинку с цветной полосой.
Строки ПК сложились в жёлудь с числом 41. Слова в нём тогда не нашли.`],"tour.website.alt":["An acorn of red and orange squares on blue, with the number 41 in the corner","Жёлудь из красных и оранжевых клеток на синем, в углу число 41"],"tour.life.when":["June 2020 and June 2021","Июнь 2020 и июнь 2021"],"tour.life.text":[`In June 2020 INSIDE came to the Mac. The 16 strings of its printer were laid over the Cummings poem, and a phrase came out: HIBERNATION IN PROGRESS REBOOT PENDING.
A year later the acorn was solved too. “Acorn” is a pattern in the Game of Life, and its 41st step laid over the picture gives the words LIFE DETECTED. The word that was guessed in 2019 really was in the printer.`,`В июне 2020 года INSIDE вышла на Mac. Шестнадцать строк её принтера наложили на стихотворение Каммингса, и вышла фраза HIBERNATION IN PROGRESS REBOOT PENDING.
Через год поддался и жёлудь. «Жёлудем» называют фигуру из игры «Жизнь», и её 41-й шаг, наложенный на картинку, даёт слова LIFE DETECTED. То есть слово, которое угадали в 2019 году, и правда было в принтере.`],"tour.life.alt":["Step 41 of the Game of Life laid over the acorn: the orange squares read LIFE DETECTED","Шаг 41 игры «Жизнь» поверх жёлудя: оранжевые клетки складываются в LIFE DETECTED"],"tour.row.when":["2021 to 2025","С 2021 по 2025"],"tour.row.text":[`In March 2021 members checked if the row of symbols on the stickers repeats. The shortest length that fits is 108: stickers whose numbers are 108 apart carry the same symbol.
Since then the missing symbols have turned up one at a time, in eBay offers, in unboxing videos and in the boxes of owners. Sticker 470, found in June 2025, fits this row too.`,`В марте 2021 года проверили, повторяется ли ряд знаков на стикерах. Самая короткая длина, которая подходит, это 108: если между номерами стикеров разница в 108, то и знак у них один.
С тех пор недостающие знаки находятся по одному: в объявлениях на eBay, в видео с распаковкой, в коробках у владельцев. Стикер 470, найденный в июне 2025 года, тоже вписался в этот ряд.`],"tour.row.alt":["The 108 places of the sticker row with every known symbol","Ряд стикеров из 108 мест со всеми известными знаками"]},()=>import("./lang-525482da.js"));var ea=`@layer parts{/* The tab Story. tour.js puts these rules on. */
body[data-view=story] #page { background: none; overflow-anchor: auto; }
.sheet-page.page-story { display: block; max-width: none; padding: 0; }
.tale-reel { position: relative; isolation: isolate; }
.tale-reel > .ropes { z-index: 2; }
.tale-open { position: relative; z-index: 3; display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 8px 36px; align-items: baseline; padding: 11px clamp(28px, 4.2vw, 84px) 12px; background: var(--page); }
.sheet-page .tale-open h2 { font: var(--panel-name); outline: none; }
.sheet-page .tale-open p { margin: 0; font-size: 17px; line-height: 1.5; color: var(--ink); text-wrap: pretty; }

.story-step { position: relative; isolation: isolate; display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: clamp(36px, 4vw, 80px); align-items: center; min-height: calc(100dvh - var(--top) - var(--strip)); padding: clamp(24px, 4vh, 56px) clamp(28px, 4.2vw, 84px); overflow: clip; }
.story-step.turned { grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr); }
.story-step.turned .tale-hold { order: 2; }
.tale .soil[data-print]::after { left: 46px; top: 18px; font-size: 21px; line-height: 1.24; }
.tale-game > .soil { background: radial-gradient(60% 70% at 32% 46%, #c4cfd0, #98a7a9 78%); }
:root[data-theme=dark] .tale-game > .soil { background: radial-gradient(60% 70% at 32% 46%, #33434a, #0d1214 78%); }
.tale-game > .soil[data-print]::after { color: color-mix(in srgb, var(--ink) 6%, transparent); font-size: 34px; line-height: 1.7; }
.tale-life > .soil[data-print]::after { font-size: 19px; }
.tale-website > .soil { color: #cdd3ce; }
.tale :is(.tale-stickers, .tale-row) > .soil { background-size: cover; }
.tale-android > .soil { background: radial-gradient(70% 80% at 34% 46%, #d0d6d5, #99a6a7 82%); }
:root[data-theme=dark] .tale-android > .soil { background: radial-gradient(70% 80% at 34% 46%, #6b6466, #231f20 82%); }

.tale-hold { position: relative; justify-self: center; max-width: 100%; }
.tale-hold:has(> .tale-big) { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: center; width: 100%; }
.tale-big { display: grid; justify-items: center; width: 100%; min-height: 0; padding: 0; border: 0; border-radius: 0; background: none; cursor: zoom-in; }
.tale-hold img { --tall: min(66dvh, 820px); display: block; box-sizing: content-box; width: min(100% - 20px, var(--wide), var(--tall) * var(--ratio)); height: auto; aspect-ratio: var(--ratio); border: 10px solid var(--note); background: #0b0e0f; box-shadow: var(--deep); }
.tale-hold .px { --tall: min(64dvh, 820px); image-rendering: pixelated; }
.tale-game .tale-hold img { --tall: min(56dvh, 720px); }
.tale-decode { position: relative; display: flex; flex-wrap: wrap; justify-content: center; gap: 12px 34px; width: max-content; max-width: calc(100% - 40px); margin: -34px auto 0; padding: 15px 22px 17px; background: var(--note); box-shadow: var(--deep); }
.tale-decode div { display: flex; gap: 7px; }
.tale-decode span { width: clamp(36px, 3vw, 56px); text-align: center; }
.tale-decode i { display: block; font: 600 15px/1.5 var(--sans); color: #3a4547; }
.tale-decode b { display: block; background: #a81e2b; color: #ffffff; font: 750 clamp(28px, 2.4vw, 44px)/1.18 var(--head); }
.tale-paper { margin: 0; padding: 26px 34px 30px; background: #f6f7f3; color: #171c1d; font: 600 clamp(12px, 1.62vh, 18px)/1.22 var(--mono); letter-spacing: 0.09em; box-shadow: var(--deep); transform: rotate(-0.6deg); }
.tale-printer .tale-hold { margin-left: -14%; }
.tale-pinned { position: absolute; right: -34%; bottom: -50px; width: 60%; transform: rotate(1.1deg); }
.tale-hold .tale-pinned img { width: calc(100% - 16px); border-width: 8px; }
@media (min-width: 1001px) and (max-height: 820px) { .tale-pinned { bottom: -14px; width: 48%; } }
.tale-screen { margin: 0; padding: 26px 30px; background: #030605; color: #d5f3e0; font: 500 clamp(12px, 1.02vw, 20px)/1.2 var(--mono); box-shadow: 0 0 0 2px #1d3a2a, var(--deep); }
.tale-grid { display: grid; grid-template-columns: repeat(9, clamp(26px, min(5.4dvh, 3.2vw), 58px)); grid-auto-rows: clamp(26px, min(5.4dvh, 3.2vw), 58px); gap: 3px; padding: 10px; background: var(--tray); box-shadow: var(--deep); }
.tale-grid span { display: grid; place-items: center; background: var(--hole); color: var(--hole-ink); font: 500 13px/1 var(--sans); font-variant-numeric: tabular-nums; }
.tale-grid .known { background: #e6e6df; color: #12181a; }
.tale-grid svg { width: 62%; fill: currentColor; }

.tale-text { position: relative; z-index: 3; min-width: 0; padding: clamp(18px, 2.8vh, 34px) clamp(22px, 1.8vw, 36px); background: var(--page); box-shadow: var(--deep); }
.sheet-page .tale-when { margin: 0; font-size: 16px; font-weight: 600; color: var(--soft); }
.sheet-page .tale-text h2 { margin: 4px 0 clamp(8px, 1.5vh, 16px); font: var(--page-name); text-wrap: balance; }
.sheet-page .tale-text .said { margin: 0; font-size: 17px; line-height: 1.5; text-wrap: pretty; }
.sheet-page .tale-text .said + .said { margin-top: 0.75em; }
.tale-talk { min-height: calc(var(--said) * 80px); margin-top: clamp(10px, 1.8vh, 20px); border-radius: 6px; background: var(--chat); }
.tale-talk .msg { margin: 0; padding: 11px 14px 10px; background: none; } .tale-talk .msg + .msg { padding-top: 0; }
.tale-talk .msg .acts { margin-top: 4px; } .tale-talk .msg .acts :is(a, button) { min-height: 0; padding: 0; border: 0; background: none; color: var(--soft); font-size: 14px; font-weight: 500; text-decoration: underline; text-underline-offset: 0.2em; }
.tale-finds { display: grid; grid-template-columns: repeat(var(--sum), minmax(0, 1fr)); gap: 12px; min-height: 130px; margin-top: clamp(12px, 2vh, 22px); }
.tale-finds a { min-width: 0; text-decoration: none; font-size: 14px; line-height: 1.25; }
.tale-finds .thumb { display: grid; width: 100%; height: clamp(56px, 8.4vh, 96px); border-radius: 0; border-bottom: 4px solid var(--state, var(--thing)); }
.tale-finds b { display: -webkit-box; text-wrap: balance; margin-top: 6px; overflow: hidden; font-weight: 600; overflow-wrap: break-word; -webkit-box-orient: vertical; -webkit-line-clamp: 4; }
.tale-finds a:hover b { text-decoration: underline; }
.tale-end { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; margin-top: 18px; padding-top: 14px; border-top: 1px solid var(--line); }
.sheet-page .tale-end > p { flex: 1 0 100%; margin: 0; }
.tale-end .quiet { min-height: 42px; padding: 0 18px; color: var(--ink); }

.story-go { position: sticky; bottom: 0; z-index: 6; display: grid; grid-template-columns: auto auto minmax(0, 1fr) minmax(0, 17rem) auto auto; align-items: center; gap: 0 28px; height: var(--strip); padding: 0 var(--pad); background: var(--page); box-shadow: 0 -2px 14px var(--fall); }
.story-go button { min-height: 0; }
.tale-play { display: grid; place-items: center; width: 46px; height: 46px; margin-right: -13px; padding: 0; border: 0; border-radius: 50%; background: var(--ink); color: var(--page); }
.tale-play { position: relative; }
.tale-play[style*='--done']::after { content: ''; position: absolute; inset: -6px; border-radius: 50%; background: conic-gradient(var(--red) var(--done), var(--page3) 0); -webkit-mask: radial-gradient(closest-side, transparent calc(100% - 4px), #000 calc(100% - 3px)); mask: radial-gradient(closest-side, transparent calc(100% - 4px), #000 calc(100% - 3px)); }
.tale-talk:not([hidden]), .tale-finds > a { animation: tale-in 0.5s; }
@keyframes tale-in { from { opacity: 0; } }
.tale-play:hover { background: var(--red); color: var(--on); }
.tale-when-now { min-width: 11.5rem; }
.tale-count { display: block; font-size: 13px; line-height: 1.25; color: var(--soft); }
.tale-when-now strong { display: block; font: 750 27px/1.05 var(--head); white-space: nowrap; }
.story-go > b { font: 750 25px/1.02 var(--head); text-wrap: balance; }
.story-go > .sq { width: 44px; height: 44px; background: var(--page2); color: var(--ink); }
.story-go > .sq:hover:not(:disabled) { background: var(--page3); }
.story-go > .sq:disabled { opacity: 0.35; border: 0; }
.story-go > .main { width: 58px; height: 44px; margin-left: -22px; padding: 0; }
.tale-rail { position: relative; height: 72px; cursor: pointer; touch-action: none; }
.tale-bars { position: absolute; inset: 0 0 auto; height: 33px; color: var(--barless); }
.tale-bars svg { display: block; width: 100%; height: 100%; fill: currentColor; }
.tale-line, .tale-past { position: absolute; left: 0; top: 37px; height: 4px; border-radius: 2px; }
.tale-line { right: 0; background: var(--page3); }
.tale-past { background: var(--red); }
.tale-mark { position: absolute; top: 39px; width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px; border-radius: 50%; background: var(--ink); box-shadow: 0 0 0 2px var(--page); }
.tale-knob { position: absolute; top: 39px; width: 22px; height: 22px; margin: -11px 0 0 -11px; border-radius: 50%; background: var(--red); box-shadow: inset 0 0 0 2px var(--red), inset 0 0 0 4px var(--page); }
.tale-rail:has(input:focus-visible) .tale-knob { box-shadow: 0 0 0 2px var(--page), 0 0 0 5px var(--ink); }
.tale-rail input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; pointer-events: none; }
.tale-years span { position: absolute; top: 50px; padding-left: 7px; border-left: 1px solid var(--line); font-size: 14px; line-height: 1.5; color: var(--soft); font-variant-numeric: tabular-nums; }
.slim .tale-years span:nth-child(even) { display: none; }
.slim .story-go { grid-template-columns: auto auto minmax(0, 1fr) auto auto; } .slim .story-go > b { display: none; }
[data-motion=less] :is(.tale-knob, .tale-past) { transition: none; }

@media (max-width: 1500px) {
  .story-step { gap: 36px; padding-block: 24px; }
  .sheet-page .tale-open p { font-size: 16px; } .sheet-page .tale-text .said { font-size: 16px; line-height: 1.45; }
  .sheet-page .tale-text h2 { font-size: clamp(36px, 3.1vw, 48px); margin: 2px 0 8px; }
  .story-go { column-gap: 20px; grid-template-columns: auto auto minmax(0, 1fr) minmax(0, 12.5rem) auto auto; } .story-go > b { font-size: 21px; } .story-go > .main { margin-left: -14px; }
  .tale-when-now { min-width: 9.6rem; } .tale-when-now strong { font-size: 22px; } .tale-play { width: 42px; height: 42px; margin-right: -8px; }
  .tale-finds { min-height: 112px; gap: 10px; } .tale-finds a { font-size: 13px; }
}
@media (max-width: 1179.9px) {
  .tale-open { grid-template-columns: minmax(0, 1fr); gap: 4px; }
  .story-step, .story-step.turned { grid-template-columns: minmax(0, 1fr); gap: 28px; min-height: 0; padding-block: 48px 56px; }
  .story-step.turned .tale-hold { order: 0; }
  .tale-hold img { --tall: 62dvh; } .tale-printer .tale-hold { margin-left: 0; } .tale-pinned { right: -8%; }
  .story-go { grid-template-columns: auto auto minmax(0, 1fr) auto auto; } .story-go > b { display: none; }
  .tale-screen { font-size: clamp(9px, 1.8vw, 18px); }
  .tale-grid { grid-template-columns: repeat(9, clamp(30px, 5.4vw, 58px)); grid-auto-rows: clamp(30px, 5.4vw, 58px); }
}
@media (max-width: 860px), (max-height: 520px) {
  .tale-open { padding: 14px 16px; }
  .sheet-page .tale-open h2 { font-size: 38px; } .sheet-page .tale-open p { font-size: 16px; line-height: 1.4; }
  .story-step, .story-step.turned { padding: 40px 12px 44px; gap: 0; }
  .tale-hold { margin-bottom: 26px; }
  .tale-hold img { border-width: 6px; } .tale-hold .px { --tall: min(60dvh, 400px); }
  .tale-decode { padding: 10px 14px 12px; gap: 8px 22px; } .tale-decode span { width: 30px; } .tale-decode b { font-size: 26px; } .tale-decode i { font-size: 13px; }
  .tale-stickers .tale-hold img { --tall: 56dvh; }
  .tale-paper { width: max-content; margin-inline: auto; padding: 16px 18px 20px; font-size: min(3.4vw, 14px); } .tale-pinned { position: relative; right: auto; bottom: auto; width: auto; margin: -22px 0 0 18%; } .tale-hold .tale-pinned img { border-width: 5px; }
  .tale-screen { padding: 14px 12px; font-size: min(2.55vw, 14px); }
  .tale-grid { grid-template-columns: repeat(9, minmax(0, 1fr)); grid-auto-rows: auto; width: min(86vw, 52dvh); gap: 2px; padding: 6px; } .tale-grid span { aspect-ratio: 1; font-size: 11px; }
  .tale-text { padding: 20px 16px 22px; }
  .sheet-page .tale-text h2 { font-size: 38px; margin: 4px 0 10px; } .sheet-page .tale-text .said { font-size: 17px; }
  .tale-finds { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 12px; min-height: calc(var(--rows) * 142px); } .tale-finds a { font-size: 14px; } .tale-finds .thumb { height: 92px; } .tale-finds > :first-child:nth-last-child(odd) { grid-column: 1 / -1; }
  .tale-end > a { flex: 1 0 40%; justify-content: center; min-height: 44px; } .tale-end > .plain { display: inline-flex; align-items: center; }
  .tale-talk { min-height: calc(var(--said) * 156px); } .tale-talk .msg .acts :is(a, button) { min-height: 44px; }
  .tale .soil[data-print]::after { left: 22px; font-size: 14px; } .tale-game > .soil[data-print]::after { font-size: 24px; }
  .tale .story-go { grid-template-columns: auto minmax(0, 1fr) auto auto; gap: 0 10px; height: 64px; padding: 0 10px 0 12px; }
  .tale-play { width: 44px; height: 44px; margin: 0; }
  .tale-rail, .tale-when-now strong { display: none; }
  .tale-when-now { min-width: 0; grid-area: 1 / 2; } .tale-count { font-size: 13px; }
  .tale .story-go > b { display: block; grid-area: 1 / 2; align-self: start; margin-top: 28px; font-size: 18px; line-height: 0.95; }
  .story-go > .tale-when-now { align-self: start; margin-top: 9px; }
  .story-go > .main { width: 56px; margin: 0; }
}
@media (max-height: 520px) and (min-width: 700px) {
  .story-step, .story-step.turned { grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); gap: 18px; align-items: start; padding: 24px 16px 28px; }
  .story-step .tale-text { grid-column: 2; grid-row: 1; } .story-step .tale-hold { grid-column: 1; grid-row: 1; margin: 0; }
  .tale-hold img, .tale-hold .px, .tale-stickers .tale-hold img, .tale-game .tale-hold img { --tall: 60dvh; } .tale-paper { font-size: 8px; } .tale-pinned { margin-top: -40px; } .tale-screen { font-size: 6.4px; }
  .tale-grid { width: 46dvh; } .tale-grid span { font-size: 0; }
  .story-go { height: 52px; }
}
}`;ut(Zt);ue("tour",ea);var rt=he,ie=Date.parse("2016-06-01"),Ee=Date.now(),Ca=108,$e=9500,ta=.3,_e=.64,Aa=1120,nt=e=>e*e*e*(e*(6*e-15)+10),Ia="14-42-54-55   54-32-42-44   21-15-44-55   33-53-43-44-54-51-34   33-11-43-15-43   13-42-43-41   ",Ma={play:"M6 3.500 16.500 10 6 16.500z",pause:"M5 4h3.500v12H5zM11.500 4H15v12h-3.500z",back:"M12 5 7 10l5 5",next:"M8 5.500 12.500 10 8 14.500"},qa="https://discord.gg/dS7uYDNzrw",_=()=>document.getElementById("page"),X=e=>100*((typeof e=="string"?Date.parse(e):e)-ie)/(Ee-ie),it=(e,t=!1)=>`<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="${Ma[e]}" ${t?'fill="currentColor"':'fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"'}/></svg>`,U=(e,t,o,r,c="")=>n("button",{type:"button",class:"tale-big",title:i("picture.enlarge"),onclick:()=>vt([{src:rt[e],name:u(i(`tour.${t}`)),about:u(i(`tour.${t}.alt`)),w:o,h:r}],0,n)},n("img",{class:c,style:`--wide:${o}px;--ratio:${(o/r).toFixed(4)}`,src:rt[e],alt:u(i(`tour.${t}.alt`)),width:o,height:r,loading:"lazy",decoding:"async"})),aa=(e,t,o)=>n("pre",{class:o,role:"img","aria-label":u(i(`tour.${t}.alt`))},e.join(`
`)),Da=e=>n("div",{class:"tale-decode",role:"img","aria-label":e.map(t=>t.map(([,o])=>o).join("")).join(" ")},e.map(t=>n("div",{},t.map(([o,r])=>n("span",{},n("i",{},o),n("b",{},r)))))),La={m2023_01_chart:"chart",m2026_09_oddheader:"video"},K={game:{ground:"game_world",under:Array.from({length:24},(e,t)=>Ia.repeat(5).slice(t*7)).join(`
`),big:()=>[U("game","game",1120,689),Da([[["33","M"],["11","A"],["43","N"],["15","U"],["43","N"]],[["13","K"],["42","I"],["43","N"],["41","D"]]])],finds:["glass_4","polybius","busy_monster","pity_this","cummings_poem"]},printer:{ground:"printer",big:()=>[aa(ke.strings,"printer","tale-paper"),n("div",{class:"tale-pinned"},U("story-room","printer",800,360))],finds:["printer","pc_strings","pc_short_strings","xbox_strings"]},terminal:{ground:"terminal41",big:()=>aa(ke.facility,"terminal","tale-screen"),said:["460642907284570134"],finds:["site_input","emails","youtube_stream","breachlog","viewgate_input"]},website:{ground:"website",big:()=>U("printer","website",640,640,"px"),said:["465923213243842560","465941575164493824"],finds:["ios_strings","xbox_circle","braille","acorn_41"]},transmission:{ground:"transmission",big:()=>U("transmission","transmission",720,720,"px"),said:["566447964415983616"],sounds:["hidden_voice"],finds:["lifedetected","hidden_voice","gate_98","planet_48","sd_warning"]},stickers:{ground:"stickers",big:()=>U("story-sticker","stickers",660,880),said:["655544476131000339"],finds:["collectors_edition","sticker_symbols","sticker_backgrounds","cover_details"]},shutdown:{ground:"shutdown",big:()=>U("shutdown","shutdown",860,461),said:["702049654040166451"],finds:["page_534brn","terminate_41","terminate_confirm","not_found"]},life:{ground:"printer",under:Array.from({length:48},(e,t)=>Array(3).fill(ke.macos[t%16].padEnd(62)).join("")).join(`
`),big:()=>U("story-life","life",640,640,"px"),said:["852614217034104892"],finds:["macos_strings","poem_overlay","life_step_41","hibernation"]},row:{ground:"stickers",big:()=>n("div",{class:"tale-grid",role:"img","aria-label":u(i("tour.row.alt"))},Array.from({length:Ca},(e,t)=>n("span",{},String(t+1)))),finds:["z192","z201","m2023_01_chart","z334","sticker_symbols"]},android:{ground:"android",big:()=>U("story-android","android",1120,630),sounds:["image_wav"],finds:["climber_picture","m2026_09_oddheader","new_0","new_1","sticker_symbols"]}},Na=({ground:e,under:t})=>{let o=kt(e);return t&&(o.dataset.print=t),o},oa=(e,t,o)=>{let r=o.at.get(e),c=La[e];return c?n("a",{href:`#view=news&at=${e}`,"data-event":e,"data-keep":`story-${t}-${e}`},n("span",{class:"thumb"},n("img",{src:rt[`step-${c}`],alt:"",loading:"lazy",decoding:"async"})),n("b",{},i(`story.${c}`))):r&&n("a",{href:`#view=flow&find=${e}`,"data-find":e,"data-keep":`story-${t}-${e}`,"data-state":xt(r,""),title:Le(r.title)},Et(r),n("b",{},yt(ft(`story.at.${e}`)?u(i(`story.at.${e}`)):Le(r.title))))},na=()=>n("div",{class:"tale-end"},n("p",{},i("story.join")),n("a",{class:"solid",href:"#view=flow"},i("story.end")),n("a",{class:"quiet",href:"#view=stickers"},i("view.stickers")),n("a",{class:"plain",href:"#view=open"},i("story.open")),n("a",{class:"plain",href:qa,target:"_blank",rel:"noopener noreferrer"},i("story.discord"))),ra=(e,t)=>Promise.all((K[e].said||[]).map(o=>t.message(o).catch(()=>null))).then(o=>o.filter(Boolean)),ia=e=>bt().then(()=>{let t=wt()?.list||{},o=[...e.querySelectorAll(".tale-grid span")];for(let[r,{symbol:c,state:h}]of Object.entries(t))o.length&&/^\d+$/.test(r)&&h!=="reported"&&Re[c]&&(o[Ne(+r)-1].className="known",o[Ne(+r)-1].innerHTML=`<svg viewBox="0 0 24 24">${Ct[Re[c]]}</svg>`)});function Pa({name:e},t,o){let r=K[e],c=n("div",{class:"tale-text"},n("p",{class:"tale-when"},i(`tour.${e}.when`)),n("h2",{},i(`tour.${e}`)),i(`tour.${e}.text`).split(`
`).map(h=>n("p",{class:"said"},h)),r.sounds&&Pe(r.sounds),r.said&&n("div",{class:"tale-talk","aria-busy":"true",style:`--said:${r.said.length}`}),n("div",{class:"tale-finds",role:"group","aria-label":i("story.ground"),style:`--sum:${r.finds.length};--rows:${Math.ceil(r.finds.length/2)}`}),t===I.length-1&&na());return c.addEventListener("click",h=>{let f=h.target.closest("[data-find]");!f||h.ctrlKey||h.metaKey||h.shiftKey||(h.preventDefault(),o(f.dataset.find))}),n("section",{class:`story-step tale-${e}${t%2?" turned":""}`,"data-chapter":e,"aria-label":`${t+1}. ${u(i(`tour.${e}`))}`},Na(r),n("div",{class:"tale-hold"},r.big()),c)}function Ra(){let e=null,t=-1,o=0,r=0,c=0,h=0,f=0,J=0,se=null,Y=new Set,$=I.map((a,s)=>Pa(a,s,g=>e.pick(g))),v=n("div",{class:"tale-reel"},n("header",{class:"tale-open"},n("h2",{id:"page-title",tabIndex:-1},i("tour.title")),n("p",{},i("tour.about"))),$),Q=(a,s,g)=>{let l=n("button",{type:"button",class:s,"data-keep":`story-${a}`,onclick:g});return l.innerHTML=it(a,a==="play"),l},W=Q("play","tale-play",()=>f?j():da()),Z=Q("back","sq",()=>te(t-1)),le=Q("next","main",()=>t===p.length-1?e.go("flow"):te(t+1)),ze=n("span",{class:"tale-count"}),Se=n("strong",{}),de=n("b",{"aria-live":"polite"}),st=n("i",{class:"tale-knob"}),lt=n("i",{class:"tale-past"}),dt=n("div",{class:"tale-bars"}),O=n("input",{type:"range",min:0,max:p.length-1,step:1,"aria-label":i("story.steps"),"data-keep":"story-days",oninput:()=>(j(),te(+O.value))}),pt=I.map(({day:a})=>n("i",{class:"tale-mark",style:`left:${X(a)}%`})),sa=Array.from({length:new Date(Ee).getUTCFullYear()-2015},(a,s)=>n("span",{style:`left:${Math.max(0,X(`${2016+s}-01-01`))}%`},s?String(2016+s):"’16")),ct=n("div",{class:"tale-rail",onpointerdown:a=>{let s=ct.getBoundingClientRect(),g=100*(a.clientX-s.left)/s.width,l=I.map(({day:y},k)=>[Math.abs(X(y)-g),k]).sort((y,k)=>y[0]-k[0])[0],d=new Date(ie+g/100*(Ee-ie)).toISOString().slice(0,10);a.preventDefault(),j(),O.focus({preventScroll:!0}),te(l[0]<1.4?l[1]:zt(d))}},dt,n("i",{class:"tale-line"}),lt,pt,st,n("div",{class:"tale-years","aria-hidden":"true"},sa),O),la=n("nav",{class:"story-go","aria-label":i("story.steps")},W,n("div",{class:"tale-when-now"},ze,Se),ct,de,Z,le),T=n("div",{class:"tale"},v,la),pe=a=>a?$[a].getBoundingClientRect().top-_().getBoundingClientRect().top+_().scrollTop:0;function Ce(a){if(a===t)return;t=a;let{name:s}=I[a],g=a===p.length-1;if($.forEach((l,d)=>l.classList.toggle("now",d===a)),ze.textContent=u(i("tour.count",{n:a+1,all:p.length})),Se.textContent=u(i(`tour.${s}.when`)),de.textContent=u(i(`tour.${s}`)),f)for(let l of[Se,de])l.animate([{opacity:0},{opacity:1}],500);O.value=a,O.setAttribute("aria-valuetext",`${ze.textContent}: ${de.textContent}`),pt.forEach((l,d)=>l.classList.toggle("now",d===a)),Z.disabled=!a,Z.setAttribute("aria-label",u(a?i("story.back",{name:i(`tour.${p[a-1]}`)}):i("tour.back"))),le.setAttribute("aria-label",u(g?i("story.end"):i("story.next",{name:i(`tour.${p[a+1]}`)}))),le.title=le.getAttribute("aria-label"),Z.title=Z.getAttribute("aria-label"),fe({chapter:s,step:void 0})}function Ae(a=0){let s=_().scrollTop+1,g=$.map((k,S)=>pe(S)),l=Math.max(0,g.findLastIndex(k=>k<=s)),d=X(I[l].day),y=l===g.length-1?d:d+(X(I[l+1].day)-d)*Math.min(1,Math.max(a,(s-1-g[l])/(g[l+1]-g[l])));st.style.left=lt.style.width=`${Math.max(y,d)}%`}let F=a=>Math.min(pe(a),_().scrollHeight-_().clientHeight);function ee(a){o=performance.now()+200,_().scrollTo({top:a,behavior:"instant"}),Ae()}let ce=null,Ie=()=>(ce=null,_().style.overflowAnchor=""),Me=a=>(ee(F(a)),ce=_().scrollTop);new ResizeObserver(()=>{if(!(ce===null||!T.isConnected)){if(Math.abs(_().scrollTop-ce)>3)return Ie();Me(t)}}).observe(v);function gt(a,s){if(cancelAnimationFrame(r),Ie(),c=0,!s||N()){_().style.overflowAnchor="none",Me(a),r=requestAnimationFrame(()=>T.isConnected&&t===a&&Me(a));return}let g=_().scrollTop,l=performance.now(),d=Math.min(1500,700+Math.abs(F(a)-g)/6),y=k=>{let S=Math.min(1,Math.max(0,(k-l)/d));!T.isConnected||t!==a||(ee(g+(F(a)-g)*nt(S)),S<1&&(r=requestAnimationFrame(y)))};r=requestAnimationFrame(y)}new ResizeObserver(([{contentRect:a}])=>{if(a.width===h||!T.isConnected)return;let s=!h;h=a.width,T.classList.toggle("slim",h<Aa),!(s||t<0)&&(o=performance.now()+200,_().scrollTop=pe(t)+(Math.abs(c)<4?0:Math.max(-120,Math.min(c,$[t].offsetHeight*.4))))}).observe(T);function ht(){cancelAnimationFrame(r),Ie(),o=0,f&&j()}function te(a,s=!0){let g=Math.max(0,Math.min(p.length-1,a));g!==t&&(Ce(g),e.turn(p[g],s)),gt(g,!0)}function qe(a){W.innerHTML=it(a?"pause":"play",!0),W.setAttribute("aria-label",u(i(a?"story.pause":"story.play"))),W.title=W.getAttribute("aria-label")}function j(){cancelAnimationFrame(f),f=0,W.style.removeProperty("--done"),qe(!1)}function da(){cancelAnimationFrame(r);let a=t,s=_().scrollTop,g=performance.now(),l=t===p.length-1,d=!1,y=$e;l||(y*=1-.7*Math.min(1,Math.max(0,(s-F(a))/Math.max(1,F(a+1)-F(a))))),qe(!0);let k=S=>{if(!T.isConnected)return j();f=requestAnimationFrame(k);let L=Math.min(1,Math.max(0,(S-g)/(l?2800:y)));if(l){ee(s*(1-nt(L))),L===1&&(l=!1,a=0,s=0,g=S,ge(0));return}W.style.setProperty("--done",`${L*360}deg`),N()?Ae(L):ee(s+(F(a+1)-s)*(ta*L+(1-ta)*nt(Math.max(0,(L-_e)/(1-_e))))),N()&&L>.96&&!d&&(d=!0,v.animate([{opacity:1},{opacity:0}],{duration:$e*.04,fill:"forwards"})),L>_e+(1-_e)*.5&&!N()&&ge(a+1),!(L<1)&&(N()&&(ge(a+1),ee(F(a+1)),v.getAnimations().forEach(ma=>ma.cancel()),v.animate([{opacity:0},{opacity:1}],600),d=!1),a++,s=_().scrollTop,g=S,y=$e,a===p.length-1&&j())};f=requestAnimationFrame(k)}function ge(a){a!==t&&(Ce(a),clearTimeout(J),J=setTimeout(()=>T.isConnected&&t===a&&e.turn(p[a],!1),260))}function pa(){if(!T.isConnected||performance.now()<o)return;Ae();let a=_().getBoundingClientRect().top+_().clientHeight*.45,s=Math.max(0,$.findLastIndex(g=>g.getBoundingClientRect().top<=a));c=_().scrollTop-pe(s),ge(s)}T.addEventListener("wheel",ht,{passive:!0}),T.addEventListener("touchmove",ht,{passive:!0}),T.addEventListener("keydown",a=>{let s={ArrowRight:1,ArrowLeft:-1,PageDown:a.target===O&&1,PageUp:a.target===O&&-1}[a.key]||a.target===O&&{ArrowUp:1,ArrowDown:-1}[a.key];!s||a.altKey||a.ctrlKey||a.metaKey||(a.preventDefault(),a.stopPropagation(),j(),te(t+s))});let ca=()=>{v.querySelector(":scope > .ropes")?.remove(),Tt(v,()=>{let a=$.map(l=>l.querySelector(".tale-hold")),s=$.map((l,d)=>{let y=l.querySelector(".tale-text"),k=y.getBoundingClientRect(),{x:S}=ye(a[d],v,.5,1);return S>k.left-v.getBoundingClientRect().left&&S<k.right-v.getBoundingClientRect().left?y:a[d]}),g=a.slice(1).map((l,d)=>[ye(s[d],v,.5,1),ye(l,v,.5,0),$[d+1].offsetTop]);return{ropes:g.map(([l,d,y])=>{let k=Math.max(70,(d.y-l.y)*.34);return _t(l,d,[{x:l.x,y:Math.max(l.y+k,y+10)},{x:d.x,y:Math.min(d.y-k,y-10)}])}),pins:g.flatMap(([l,d])=>[l,d])}})};async function ga(a){let s=p[a],{said:g}=K[s],l=$[a].querySelector(".tale-talk");if(!g||!l||!e.finds||Y.has(a))return;Y.add(a);let d=await ra(s,e);if(l.removeAttribute("aria-busy"),!d.length)return Y.delete(a),l.hidden=!0;l.replaceChildren(...d),l.hidden=!1}function ha(){let{finds:a}=e;if(!a||se===a)return;se=a,$.forEach((d,y)=>{d.querySelector(".tale-finds").replaceChildren(...K[p[y]].finds.map(k=>oa(k,y,a)).filter(Boolean)),ga(y)});let s=new Map;for(let{from:d}of a.nodes)d&&s.set(d.slice(0,7),(s.get(d.slice(0,7))||0)+1);let g=Math.max(...s.values()),l=100/((Ee-ie)/26298e5);dt.innerHTML=`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${[...s].map(([d,y])=>[X(`${d}-01`),Math.max(6,Math.sqrt(y/g)*100)]).filter(([d])=>d>=0).map(([d,y])=>`M${d.toFixed(2)} 100V${(100-y).toFixed(1)}h${(l*.84).toFixed(3)}V100z`).join("")}"/></svg>`}return ia(v),qe(!1),{speech:De(),root:T,take(a){let s=!T.isConnected;e=a,ha(),requestAnimationFrame(()=>{if(!T.isConnected)return;s&&(_().addEventListener("scroll",pa,{passive:!0}),ca());let g=ae(e.at);!s&&!(g!==t)||(s||j(),Ce(g),gt(g,!1))})}}}var Ba={things:e=>[K[e].big()].flat(),finds:(e,t,o)=>K[e].finds.map(r=>oa(r,t,o)).filter(Boolean),said:ra,sounds:e=>K[e].sounds&&Pe(K[e].sounds),end:na,fillRow:ia,sign:e=>it(e,!0),stay:$e},Te=null;function Mo(e){return Ge()?Xt(e,Ba):(Te?.speech!==De()&&(Te=Ra()),Te.take(e),Te.root)}export{Mo as story};
