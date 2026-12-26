import{_34_e as Dt}from"./shared-ac7d68f5.js";import{_37_a as be,_37_b as re,_37_c as je,_37_d as qt}from"./shared-ac7d68f5.js";import{f as Lt,j as Nt}from"./chunk-ae0557d4.js";import{_40_b as Pt}from"./shared-ac7d68f5.js";import{_14_a as Mt}from"./app-ac7d68f5.js";import{_15_a as Fe}from"./app-ac7d68f5.js";import{_24_a as D,_24_b as c,_24_c as ne,_24_d as At}from"./app-ac7d68f5.js";import"./app-ac7d68f5.js";import{_29_b as It}from"./app-ac7d68f5.js";import{_10_H as Et,_10_J as ye,_10_K as $t,_10_L as xe,_10_M as St,_10_N as zt,_10_ba as Oe,_10_g as _t,_10_ga as Ct,_10_m as Tt,_10_q as He}from"./app-ac7d68f5.js";import"./app-ac7d68f5.js";import"./app-ac7d68f5.js";import{_13_f as kt,_13_y as Be}from"./app-ac7d68f5.js";import{_4_k as M,_4_q as n}from"./app-ac7d68f5.js";import{_6_a as vt}from"./app-ac7d68f5.js";import{_5_d as ue,_5_f as yt,_5_h as Re,_5_p as u,_5_t as xt,_5_u as bt,_5_v as i,_5_z as wt}from"./app-ac7d68f5.js";import{_7_c as fe,_7_d as X}from"./app-ac7d68f5.js";var Rt=`@layer parts{/* The story on the wall of the laboratory (story_room.js). */
body[data-view=story] #page:has(> * > [data-room=story]) { right: 0; overflow: hidden; }
.rm[data-room=story] .rm-lay[data-way=paint] { --ink: #e4e8e5; --soft: #b3bab7; --faint: #a3aba8; --rule: rgb(228 236 232 / 0.2); --line: rgb(228 236 232 / 0.3); --edge: rgb(228 236 232 / 0.42); }
.rm[data-room=story] .rm-page { font-family: var(--sans); }

/* The board: the chapter, its finds and messages below, all of one piece that scrolls */
.sy-board { position: relative; display: grid; grid-template-rows: minmax(0, 1fr) auto; height: 100%; padding: calc(var(--h) * 0.055) 0 calc(var(--h) * 0.016); font-size: var(--letter, 17px); line-height: 1.5; }
.sy-roll { min-height: 0; padding: 0 calc(var(--w) * 0.066); overflow: hidden auto; overscroll-behavior: contain; scrollbar-width: none; mask: linear-gradient(#000 calc(100% - 34px), transparent); }
.sy-roll.down { mask: linear-gradient(transparent, #000 26px calc(100% - 34px), transparent); }
.sy-head { display: flex; justify-content: space-between; gap: 1em; margin: 0; color: var(--soft); font-size: max(15px, 0.82em); line-height: 1.3; }
.sheet-page .sy-words h2 { margin: 0.16em 0 0.3em; color: var(--ink); font: 650 2.6em/1.02 var(--head); text-wrap: balance; outline: none; }
.sheet-page .sy-words .said { margin: 0; font-size: 1em; line-height: 1.5; text-wrap: pretty; }
.sheet-page .sy-words .said + .said { margin-top: 0.6em; }
.sy-words { padding-bottom: 1.2em; }
.rm-page[data-on=board] .sy-words > .sd-row { float: right; zoom: 0.84; margin: 4px 0 6px 18px; }
.sy-finds { display: grid; grid-template-columns: repeat(auto-fill, minmax(128px, 1fr)); gap: 16px 14px; padding: 6px 0 20px; }
.sy-finds a { min-width: 0; color: var(--ink); font-size: 15px; line-height: 1.25; text-decoration: none; }
.sy-finds .thumb { display: grid; width: 100%; height: var(--tall, 96px); border-radius: 0; border-bottom: 3px solid var(--state, var(--thing)); filter: brightness(0.86); }
.sy-finds b { display: block; margin-top: 6px; font-weight: 600; text-wrap: balance; overflow-wrap: break-word; }
.sy-finds a:hover b { text-decoration: underline; text-underline-offset: 0.16em; }
.sy-finds a:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
.sy-talk:not(:empty) { margin-bottom: 20px; padding: 6px 0; border-top: 1px solid var(--rule); }
.sy-talk .msg { margin: 0; padding: 10px 0; background: none; font-size: 16px; }
.sy-talk .msg .acts { margin-top: 4px; }
.sy-talk .msg .acts :is(a, button) { min-height: 0; padding: 0; border: 0; background: none; color: var(--soft); font-size: 15px; font-weight: 500; text-decoration: underline; text-underline-offset: 0.2em; }
.sy-talk .msg :is(.at, .channel, .note) { font-size: 15px; }
.sheet-page .sy-about { margin: 0; padding: 14px 0 26px; border-top: 1px solid var(--rule); color: var(--soft); font-size: max(15px, 0.86em); line-height: 1.45; }
.sy-about b { color: var(--ink); }
.sy-rest .tale-end { margin: 0; padding: 16px 0 28px; border-top: 1px solid var(--rule); font-size: 16px; }
.sy-below { min-height: 0; padding: 2px calc(var(--w) * 0.066) 0; }
.sy-below button { display: inline-flex; align-items: center; gap: 0.6em; min-height: 32px; margin: 0; padding: 0 0.2em 0 0; border: 0; background: none; color: var(--soft); font: 600 max(15px, 0.8em)/1.2 var(--sans); text-align: left; }
.sy-below button:hover { color: var(--ink); text-decoration: underline; text-underline-offset: 0.2em; }
.sy-below i { width: 0.62em; height: 0.62em; border: solid currentColor; border-width: 0 2.5px 2.5px 0; transform: translateY(-20%) rotate(45deg); }
.sy-below .up i { transform: translateY(20%) rotate(225deg); }
.sy-below button:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }

/* The opened thing hangs on the board, its line stands under it */
.sy-board.open { gap: calc(var(--h) * 0.014); padding: calc(var(--h) * 0.036) calc(var(--w) * 0.036) calc(var(--h) * 0.026); }
.sy-large { min-height: 0; }
.sy-line { color: var(--ink); font-size: max(15px, calc(var(--w) * 0.0235)); line-height: 1.3; text-align: center; text-wrap: balance; }
.sy-stage { container-type: size; position: relative; display: flex; align-items: center; justify-content: center; gap: 3cqw; width: 100%; height: 100%; }
.sy-stage .tale-big { flex: none; display: block; width: auto; min-height: 0; padding: 0; border: 0; border-radius: 0; background: none; cursor: zoom-in; }
.sy-stage .tale-big:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
.sy-stage img { --most: 100cqw; --high: 100cqh; display: block; width: min(var(--most), var(--high) * var(--ratio)); height: auto; aspect-ratio: var(--ratio); border: 0; outline: 1px solid rgb(255 255 255 / 0.14); box-shadow: 0 3px 7px rgb(0 0 0 / 0.55), 0 14px 34px rgb(0 0 0 / 0.45); filter: brightness(0.9); }
.sy-stage .px { image-rendering: pixelated; filter: brightness(0.8); }
.sy-stage :is(pre, .tale-grid, .tale-decode) { flex: none; box-sizing: border-box; margin: 0; box-shadow: 0 3px 7px rgb(0 0 0 / 0.55), 0 14px 34px rgb(0 0 0 / 0.45); }
.sy-stage .tale-screen { width: max-content; padding: 1.1em 1.4em; outline: 1px solid rgb(255 255 255 / 0.14); background: #0a0d0c; color: #cfe6d8; font: 500 min(100cqw / 36, 100cqh / 27)/1.17 var(--mono); }
.sy-stage .tale-paper { width: max-content; padding: 1.4em 1.9em 1.6em; background: radial-gradient(120% 90% at 40% 30%, #c3c7c1, #a3a8a2 78%, #8e938e); color: #14191a; font: 600 min(100cqw / 26, 100cqh / 44)/1.2 var(--mono); letter-spacing: 0.09em; transform: rotate(-0.5deg); }
.sy-stage .tale-pinned { position: static; width: auto; margin: 0; transform: rotate(0.8deg); }
.sy-stage .tale-pinned img { --most: 57cqw; }
.sy-stage.sy-game:not(.tiny) { flex-direction: column; gap: 2.4cqh; }
.sy-game:not(.tiny) img { --high: 79cqh; }
.sy-stage .tale-decode { display: flex; flex-wrap: nowrap; gap: 4cqw; width: auto; max-width: none; padding: 0; background: none; box-shadow: none; }
.sy-stage .tale-decode div { gap: 0.9cqw; }
.sy-stage .tale-decode span { width: 5.6cqw; }
.sy-stage .tale-decode i { color: var(--soft); font-size: 15px; line-height: 1.3; }
.sy-stage .tale-decode b { background: #8e1b26; color: #f4ebe9; font-size: clamp(22px, 6.6cqh, 34px); line-height: 1.16; }
.sy-stage .tale-grid { --cell: min(100cqw / 18.6, 100cqh / 6.6); grid-template-columns: repeat(18, calc(var(--cell) - 3px)); grid-auto-rows: calc(var(--cell) - 3px); gap: 3px; padding: 6px; background: #101413; }
.sy-stage .tale-grid span { background: #1d2322; color: #a9b2ae; font: 600 max(15px, var(--cell) * 0.44)/1 var(--head); }
.sy-stage .tale-grid .known { background: #b9beb7; color: #12181a; }

/* The monitor */
.sy-glass { height: 100%; }
.sy-glass > button { display: grid; width: 100%; height: 100%; min-height: 0; padding: calc(var(--h) * 0.075) calc(var(--w) * 0.05) calc(var(--h) * 0.04); border: 0; border-radius: 0; background: none; color: #fff3ea; text-shadow: 0 0 9px rgb(255 190 150 / 0.4); cursor: pointer; }
.sy-show { grid-template-rows: minmax(0, 1fr) auto; gap: calc(var(--h) * 0.035); cursor: zoom-in !important; }
.sy-show > span, .sy-name > span { font-size: clamp(15px, calc(var(--w) * 0.053), 20px); font-weight: 500; line-height: 1.2; text-align: center; text-wrap: balance; }
.sy-stage.tiny :is(img, pre, .tale-grid) { outline: 1.5px solid #e2ae8c; box-shadow: 0 0 16px rgb(255 196 158 / 0.22); }
.sy-stage.tiny .tale-paper { font-size: min(100cqw / 26, 100cqh / 41); transform: none; }
.sy-stage.tiny .tale-screen { font-size: min(100cqw / 35, 100cqh / 26.6); }
.sy-stage.tiny .tale-grid { --cell: min(100cqw / 9.7, 100cqh / 12.9); grid-template-columns: repeat(9, calc(var(--cell) - 1px)); grid-auto-rows: calc(var(--cell) - 1px); gap: 1px; padding: 2px; }
.sy-stage.tiny .tale-grid span:not(.known) { font-size: 0; }
.sy-name small { margin-top: 0.6em; color: inherit; font-size: max(15px, 0.8em); text-decoration: underline; text-underline-offset: 0.2em; }
.sy-glass > .sy-name { align-content: center; justify-items: center; gap: 0.5em; }
.sy-name b { font: 650 clamp(23px, calc(var(--w) * 0.122), 46px)/1.06 var(--head); text-wrap: balance; }
.sy-glass > button:hover { background: rgb(255 226 206 / 0.08); }
.sy-glass > button:focus-visible { outline: 3px solid #fff; outline-offset: -4px; }

/* Ten lamps, ten chapters */
.sy-lamp { position: relative; height: 100%; }
.sy-lamp button { position: absolute; left: 0; top: 0; display: flex; align-items: center; width: 190%; height: 100%; min-height: 0; margin: 0; padding: 0 0 0 calc(var(--w) * 0.5 - var(--w) * 0.1625); border: 0; border-radius: 0; background: none; color: #98a19d; cursor: pointer; }
.sy-lamp i { flex: none; width: calc(var(--w) * 0.325); aspect-ratio: 1; border-radius: 50%; }
.sy-lamp span { margin-left: calc(var(--w) * 0.17); font: 600 max(15px, calc(var(--w) * 0.235))/1 var(--head); letter-spacing: 0.03em; }
.sy-lamp .past i { background: radial-gradient(circle at 42% 36%, #eef2f0, #aab3af 58%, #78817e); box-shadow: 0 0 calc(var(--w) * 0.16) rgb(220 232 228 / 0.34); }
.sy-lamp .now i { background: radial-gradient(circle at 42% 36%, #ff9a82, #e23a22 55%, #a81d0e); box-shadow: 0 0 calc(var(--w) * 0.3) calc(var(--w) * 0.06) rgb(235 60 34 / 0.5); }
.sy-lamp .past { color: #b9c1bd; }
.sy-lamp .now { color: #ffb3a2; }
.sy-lamp button:hover span { color: #fff; }
.sy-lamp button:hover:not(.now) i { box-shadow: 0 0 0 2px rgb(228 236 232 / 0.75); }
.sy-lamp button:focus-visible { outline: none; }
.sy-lamp button:focus-visible i { outline: 3px solid #fff; outline-offset: 4px; }

/* The plates */
.sy-key { height: 100%; }
.sy-key .pl { position: relative; padding: 0 calc(var(--h) * 0.4); color: #dce1de; font: 650 clamp(19px, calc(var(--h) * 0.52), 34px)/1 var(--head); letter-spacing: 0.012em; }
.sy-key .pl > span { display: flex; align-items: center; justify-content: center; gap: 0.36em; white-space: nowrap; }
.sy-key .pl small { color: #a9b0ad; font: inherit; font-weight: 500; }
.sy-key .pl b { font-weight: 650; }
.sy-key svg { flex: none; width: calc(var(--h) * 0.72); height: calc(var(--h) * 0.72); fill: none; stroke: currentColor; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }
.sy-key.sy-prev .pl { padding: 0; }
.sy-key .pl:disabled { opacity: 0.3; background: none; cursor: default; }
.sy-play .pl { font-size: clamp(19px, calc(var(--h) * 0.44), 29px); }
.sy-play .sy-sign, .sy-play .sy-sign svg { display: block; width: calc(var(--h) * 0.4); height: calc(var(--h) * 0.4); }
.sy-play .sy-sign svg { fill: currentColor; stroke: none; }
.sy-run { position: absolute; left: 6px; right: 6px; bottom: 4px; height: 3px; background: #e23a22; transform-origin: 0 0; animation: sy-run var(--stay) linear both; }
@keyframes sy-run { from { transform: scaleX(0); } }

/* ---- In the office: the album on the desk ---- */
.rm[data-room=story][data-style=office] { --lines: rgb(40 20 8 / 0.3); --stamp: #6d1408; }
.rm[data-room=story][data-style=office] .rm-lay[data-way=ink] { --ink: #0c0703; --soft: #241709; --faint: #2c1d0d; --rule: var(--lines); }
.rm[data-room=story][data-style=office] .rm-lay[data-way=paint] { --ink: #f0e2c8; --soft: #d6c39f; }
.rm[data-room=story]:not(.lit) .rm-glow { visibility: hidden; }
.rm-glow > :is(.sy-open, .sy-tabs, .sy-redopen) { position: absolute; user-select: none; }
.rm-glow > .sy-open { inset: 0; width: 100%; height: 100%; opacity: 0; transition: opacity 0.42s ease-out; }
.rm[data-open] .rm-glow > .sy-open { opacity: 1; }
.rm:not([data-open]) .rm-glow > .sy-redopen, .rm[data-open] .rm-glow > .sy-tabs { visibility: hidden; }

/* The right page: the text flows round the turned corner, and what lies below the text is as wide as the page left of the corner */
.rm-page[data-on=page] .sy-board { --side: calc(var(--w) * 0.055); --up: calc(var(--h) * 0.014); height: 100%; padding: calc(var(--up) + 6px) 0 10px; line-height: 1.4; }
.rm-page[data-on=page] .sy-roll { padding: 0 var(--side); }
.rm-page[data-on=page] .sy-free { float: right; width: calc(var(--w) * 0.392); height: var(--deep, 100%); margin-right: calc(var(--side) * -1); shape-margin: 12px;
  shape-outside: polygon(calc(var(--w) * 0.127) calc(var(--h) * 0.571 - var(--up)), 100% calc(var(--h) * 0.571 - var(--up)), 100% 100%, 0 100%, 0 calc(var(--h) - var(--up)), calc(var(--w) * 0.063) calc(var(--h) * 0.933 - var(--up))); }
.rm-page[data-on=page] .sy-words { padding-bottom: 0.6em; }
.rm-page[data-on=page] .sy-head { display: block; color: var(--ink); font: 600 max(15px, 1.2em)/1 var(--head); letter-spacing: 0.02em; }
.rm-page[data-on=page] .sy-head span:first-child { margin-right: 1.1em; color: var(--stamp); font-weight: 680; }
.sheet-page .rm-page[data-on=page] .sy-words h2 { margin: 0.16em 0 0.2em; font: 680 2.4em/0.97 var(--head); }
.sheet-page .rm-page[data-on=page] .sy-words .said { line-height: 1.4; }
.sheet-page .rm-page[data-on=page] .sy-words .said + .said { margin-top: 0.33em; }
.sy-words[data-leaf="0"] .said ~ *, .sy-words[data-leaf="0"] ~ *, .sy-words[data-leaf="1"] .said:not(.said ~ .said) { display: none; }
.rm-page[data-on=page] :is(.sy-talk, .sy-rest) { max-width: calc(var(--w) * 0.608 - var(--side)); }
.rm-page[data-on=page] .sy-below { padding: 2px var(--side) 0; max-width: 65%; }
.rm-page[data-on=page] .sy-below button { min-height: 24px; color: var(--stamp); font-size: max(15px, 0.86em); }
.sy-below .off { visibility: hidden; }

/* The glued print and its large copy: the light of the lamp lies on the picture */
.rm-page[data-on=photo] .sy-glass > button { padding: calc(var(--h) * 0.03) calc(var(--w) * 0.02); text-shadow: none; }
.rm-page[data-on=photo] .sy-show { grid-template-rows: minmax(0, 1fr); }
.rm-page[data-on=photo] .sy-glass > button:hover { background: none; }
.rm-page[data-on=photo] .sy-show:hover .sy-stage > * { outline: 2px solid var(--stamp); outline-offset: 3px; }
.rm-page:is([data-on=photo], [data-on=typed], [data-on=page], [data-on=nextpic], [data-on=big]) :is(a, button):focus-visible { outline: 3px solid var(--stamp); outline-offset: 1px; }
.rm-page:is([data-on=photo], [data-on=nextpic], [data-on=big]) .sy-stage :is(img, pre, .tale-grid) { outline: none; box-shadow: none; filter: contrast(0.92) brightness(1.04); }
.rm-page:is([data-on=photo], [data-on=big]) .sy-stage .px { filter: contrast(0.92) saturate(0.86); }
.rm-page:is([data-on=photo], [data-on=nextpic], [data-on=big]) .sy-stage .tale-paper { background: none; }
.rm-page[data-on=nextpic] .sy-corner { position: relative; height: 100%; }
.sy-peek { filter: saturate(0.72) brightness(0.92); height: 100%; padding: 4% 5%; clip-path: polygon(106.7% 39%, 100.8% 99.2%, 44.3% 99.2%); }
.sy-corner > :is(a, button) { position: absolute; inset: 0; min-height: 0; margin: 0; padding: 0; border: 0; border-radius: 0; background: none; clip-path: polygon(49.5% 3.8%, 107.2% 16.6%, 100.8% 99.2%, 31.8% 99.2%, 41.7% 86.1%); cursor: pointer; }
.sy-corner > :is(a, button):hover { background: rgb(120 60 10 / 0.16); }
.rm-page[data-on=nextpic] .sy-corner > :is(a, button):focus-visible { outline: none; background: rgb(120 60 10 / 0.34); }
.rm-page[data-on=big] .sy-board.open { grid-template-rows: minmax(0, 1fr); padding: 0 0 calc(var(--h) * 0.02); }
.rm-page[data-on=big] .sy-stage .tale-decode i { color: var(--ink); }
.rm-page[data-on=bigline] .sy-line { display: grid; place-content: center; height: 100%; font-size: clamp(15px, calc(var(--h) * 0.42), 22px); line-height: 1.12; }

/* The typed sheet with the finds */
.rm-page[data-on=typed] .sy-sheet { height: 100%; padding: calc(var(--h) * 0.05) calc(var(--w) * 0.035) calc(var(--h) * 0.04) calc(var(--w) * 0.06); overflow: hidden auto; overscroll-behavior: contain; scrollbar-width: none; }
.sy-sheet.more { mask: linear-gradient(#000 calc(100% - 26px), transparent); }
.sy-sheet > b { display: block; margin-bottom: 0.12em; font: 680 clamp(20px, calc(var(--h) * 0.135), 31px)/1.05 var(--head); }
.rm-page[data-on=typed] .sy-finds { display: block; padding: 0; }
.rm-page[data-on=typed] .sy-finds a { position: relative; display: flex; align-items: center; min-height: max(21px, calc(var(--h) * 0.145)); border-bottom: 1.5px solid var(--lines); font-size: clamp(14.3px, calc(var(--h) * 0.087), 20px); line-height: 1.08; letter-spacing: -0.012em; }
.rm-page[data-on=typed] .sy-finds a::before { content: ''; position: absolute; left: calc(var(--w) * -0.046); top: calc(50% - 0.24em); width: 0.48em; height: 0.48em; border-radius: 50%; background: var(--state, var(--thing)); }
.rm-page[data-on=typed] .sy-finds .thumb { display: none; }
.rm-page[data-on=typed] .sy-finds b { min-width: 0; margin: 0; font-weight: 500; text-wrap: wrap; }

/* The index tabs and the tags before the album */
.rm-page[data-on^=tab] .sy-lamp button { display: grid; place-content: center; width: 100%; padding: 0; color: var(--ink); }
.sy-lamp b { font: 680 max(17px, calc(var(--h) * 0.66))/1 var(--head); }
.rm-page[data-on^=tab] .sy-lamp button:hover { background: rgb(255 226 180 / 0.16); color: #fff; }
.rm-page[data-on^=tab] .sy-lamp button:focus-visible { outline: 3px solid #fff; outline-offset: -3px; }
[data-style=office] .sy-key .pl { padding: 0 calc(var(--h) * 0.24); color: var(--ink); font-size: clamp(15px, calc(var(--h) * 0.43), 28px); line-height: 1.02; }
[data-style=office] .sy-key .pl > span { white-space: normal; text-wrap: balance; }
[data-style=office] .sy-key svg { width: calc(var(--h) * 0.4); height: calc(var(--h) * 0.4); stroke-width: 6; }
[data-style=office] .sy-key.sy-next:has(.sy-play) { display: grid; grid-template-columns: minmax(0, 0.72fr) minmax(0, 1fr); }
[data-style=office] .sy-play { border-right: 2px solid rgb(240 226 200 / 0.26); }
[data-style=office] .sy-play .pl { color: var(--soft); font-size: clamp(15px, calc(var(--h) * 0.4), 23px); }
[data-style=office] .sy-play .sy-sign, [data-style=office] .sy-play .sy-sign svg { width: calc(var(--h) * 0.36); height: calc(var(--h) * 0.36); }
[data-style=office] .sy-play .pl > span { justify-content: start; text-align: left; }
[data-style=office] .sy-next > .pl b { text-align: right; }
[data-style=office] .sy-prev .pl b { text-align: left; }
/* The messages begin on a page of their own, so that no message is cut under the text. */
.rm-page[data-on=page] :is(.sy-talk, .sy-rest):not(:empty) { box-sizing: border-box; min-height: var(--screen); margin: var(--left) 0 0; padding: 8px 0 36px; border-top: 0; }
.rm-page[data-on=page] .sy-rest > * { padding-top: 0; border-top: 0; }
.rm-page[data-on=page] .sy-talk .msg { font-size: max(13.4px, 0.95em); line-height: 1.36; }
.rm-page[data-on=page] .sy-talk .msg :is(.at, .channel, .note, .acts a, .acts button) { font-size: max(13.4px, 0.84em); }
.sheet-page .rm-page[data-on=page] .sy-about { padding-bottom: 0; font-size: max(13.4px, 0.9em); }
.rm-page[data-on=page] .sy-rest .tale-end { padding-bottom: 0; font-size: max(13.4px, 0.95em); }
}`;ye("story-room",Rt);var Ve="large",we=15,ka=.0268,Bt=.036,ve=13.4,Ke=[2400,960],_a=[1800,180,400,580],Ue=24,Qe=()=>!vt()&&innerWidth>innerHeight&&Lt("story"),$=(e,t={})=>n("div",{class:e,...t}),E=$("sy-words",{"aria-live":"polite"}),L=$("sy-finds",{role:"group"}),ie=$("sy-talk"),se=$("sy-rest"),w=$("sy-roll"),Ze=$("sy-below"),Y=$("sy-board"),et=$("sy-large"),ke=$("sy-line"),tt=$("sy-corner"),at=$("sy-glass"),q=$("sy-sheet"),Q=Object.fromEntries(["back","play","prev","next"].map(e=>[e,$(`sy-key sy-${e}`)])),jt=c.map(()=>$("sy-lamp")),z=null,A=null,N=null,f=0,x=!1,Je="",Kt=null,Ut=[],Xe=0,B=!1,b=!1,_e=e=>i(`tour.${c[e]}.when`),R=e=>i(`tour.${c[e]}`),Jt=e=>u(i(`tour.${c[e]}.alt`)),Ta=(e,t=x)=>t?`${c[e]}.${Ve}`:c[e];function H(e,t=x,a=!0){e<0||e>=c.length||e===f&&t===x||(f=e,x=t,A.turn(Ta(e),a),Zt())}var Te=e=>(I(),H(f+e));function I(){clearTimeout(Xe),B&&(B=!1,nt())}function Ea(){B=!0,f===c.length-1&&H(0),Wt()}function Wt(){clearTimeout(Xe),nt(),Xe=setTimeout(()=>{if(!B||!z.root.isConnected)return void(B=!1);if(H(f+1,x,!1),f===c.length-1)return I();Wt()},N.stay)}function ot(e,t){let a=N.things(c[e]),r=n("div",{class:`sy-stage sy-${c[e]}${t?" tiny":""}`},t?a[0].matches(".tale-big")?a[0].firstElementChild:a[0]:a);return c[e]==="row"&&N.fillRow(r),r}function $a(){let e=f,t=c[e],a=n("span",{},i("tour.count",{n:e+1,all:c.length})),r=n("span",{},_e(e)),d=n("h2",{id:"page-title",tabIndex:-1},R(e));E.replaceChildren(...b?[n("i",{class:"sy-free","aria-hidden":"true"})]:[],n("p",{class:"sy-head"},a,r),d,...i(`tour.${t}.text`).split(`
`).map(h=>n("p",{class:"said"},h)),...[N.sounds(t)].filter(Boolean)),b||E.querySelector(".said")?.before(...E.querySelectorAll(".sd-row")),se.replaceChildren(...[e===c.length-1&&N.end(),!e&&n("p",{class:"sy-about"},n("b",{},i("tour.title"))," ",i(b?"tour.about.sheet":"tour.about"))].filter(Boolean)),et.replaceChildren(x?ot(e):""),ke.replaceChildren(x?Jt(e):""),w.scrollTop=0,G=0,Yt()}function Sa(){let e=f;at.replaceChildren(x?n("button",{type:"button",class:"sy-name","data-keep":"story-thing",title:i("story.chapter"),onclick:()=>H(e,!1)},n("b",{},R(e)),n("span",{},_e(e)),n("small",{},"‹ ",i("story.chapter"))):n("button",{type:"button",class:"sy-show","data-keep":"story-thing",title:i("story.large"),"aria-label":`${u(i("story.large"))}: ${Jt(e)}`,onclick:()=>(I(),H(e,!0))},ot(e,!0),!b&&n("span",{},i(`story.thing.${c[e]}`))))}function za(){let e=f+1,t=e===c.length,a=t?u(i("story.end")):u(i("story.next",{name:R(e)}));tt.replaceChildren(t?"":n("div",{class:"sy-peek","aria-hidden":"true",inert:""},ot(e,!0)),t?n("a",{href:"#view=flow","data-keep":"story-corner","aria-label":a,title:a}):n("button",{type:"button","data-keep":"story-corner","aria-label":a,title:a,onclick:()=>Te(1)}))}function Ca(){let e=f===c.length-1,t=(h,m)=>u(i(h,{name:R(m)}));Q.back.replaceChildren(x?je(()=>(I(),H(f,!1)),i("story.chapter")):je("#view=flow",i("view.flow")));let a=(f||c.length)-1,r=()=>f?Te(-1):(I(),H(a));Q.prev.replaceChildren(b?re("story-back",r,be("prev"),n("b",{},R(a))):qt("story-back",t("story.back",a),r,"prev"));let d=e?re("story-next","#view=flow",n("b",{},i("story.end")),be("next")):re("story-next",()=>Te(1),n("small",{},u(i("story.next",{name:""})).trim())," ",n("b",{},R(f+1)),be("next"));b&&(d.querySelector("small")?.remove(),d.setAttribute("aria-label",e?u(i("story.end")):t("story.next",f+1))),Q.next.replaceChildren(...b?[Q.play,d]:[d]),jt.forEach((h,m)=>h.replaceChildren(n("button",{type:"button",class:m===f?"now":m<f?"past":"","data-keep":`story-lamp-${m}`,"aria-current":m===f?"step":null,"aria-label":`${m+1}. ${u(R(m))}, ${u(_e(m))}`,title:`${m+1}. ${u(R(m))}, ${u(_e(m))}`,onclick:()=>(I(),H(m))},b?n("b",{},String(m+1)):[n("i",{"aria-hidden":"true"}),n("span",{},D[m].day.slice(0,4))])))}function nt(){let e=re("story-play",()=>B?I():Ea(),n("i",{class:"sy-sign","aria-hidden":"true"}),i(B?"story.pause":"story.play"));e.querySelector(".sy-sign").innerHTML=N.sign(B?"pause":"play"),B&&e.append(n("i",{class:"sy-run","aria-hidden":"true",style:`--stay:${N.stay}ms`})),Qt(()=>Q.play.replaceChildren(e))}function Yt(){let e=f,t=A.finds?N.finds(c[e],e,A.finds):[],a=`${c[e]} ${t.length}`;L.setAttribute("aria-label",u(i("story.ground"))),L.replaceChildren(...t),A.finds&&requestAnimationFrame(Ee),Kt=A.finds,ie.replaceChildren(),Ht(),A.finds&&N.said(c[e],A).then(r=>a.startsWith(`${c[f]} `)&&(ie.replaceChildren(...r),b&&Ht()))}function Ht(){let e=b?ie:L,t=b&&se.childElementCount;Ze.replaceChildren(b||e.childElementCount?n("button",{type:"button","data-keep":"story-below",onclick:()=>{let a=Gt();if(a.leaf!==void 0&&a.leaf!==G)return Xt(a.leaf);w.scrollTo({top:a.top,behavior:M()?"instant":"smooth"})}},n("span",{}),n("i",{"aria-hidden":"true"})):""),Ut=[e.childElementCount&&{node:e,name:i(b?"story.below.talk":"story.below",{n:e.childElementCount})},t&&!e.childElementCount&&{node:se,name:i(f?"story.below.more":"story.below.on")}].filter(Boolean),rt()}function Gt(){let{scrollTop:e,clientHeight:t,scrollHeight:a}=w,r=E.offsetHeight-t,d={top:0,leaf:0,name:i("story.above")},[h]=Ut;return it&&!G?{top:0,leaf:1,name:i("story.below.on")}:b?r>4&&e<r-4?{top:r+10,name:i("story.below.on")}:h&&e<Math.min(h.node.offsetTop-12,a-t)-4?{top:h.node.offsetTop-12,name:h.name}:d:e>40?d:{top:h.node.offsetTop-12,name:h.name}}function rt(){let e=Ze.querySelector("button");if(w.classList.toggle("down",w.scrollTop>4),!e)return;let{top:t,name:a,leaf:r}=Gt(),d=!t&&r!==1;e.classList.toggle("up",d),e.classList.toggle("off",d&&!G&&w.scrollTop<=4),e.firstChild.textContent=u(a)}var Vt=()=>q.classList.toggle("more",q.scrollTop+q.clientHeight<q.scrollHeight-2),We=[60,130],Ye=64,it=!1,G=0;function Xt(e){G=e,w.scrollTop=0,Ee(),M()||E.animate([{opacity:0},{opacity:1}],{duration:320,easing:"ease-out"})}function Ee(){if(x||!w.clientHeight)return;let e=m=>(it=m,m?E.dataset.leaf=G:delete E.dataset.leaf);e(!1);let t=Math.max(we,Math.round(Y.clientWidth*(b?Bt:ka))),a=!b&&L.childElementCount?We[0]+Ye:14,r=()=>(Y.style.setProperty("--letter",`${t}px`),E.offsetHeight<=w.clientHeight-a);for(w.style.setProperty("--deep",`${w.clientHeight}px`);!r()&&t>(b?ve:we);)t=Math.max(b?ve:we,t-1);if(b&&!r()){for(e(!0),t=Math.max(we,Math.round(Y.clientWidth*Bt));!r()&&t>ve;)t=Math.max(ve,t-1);r()||w.style.setProperty("--deep",`${E.offsetHeight}px`)}w.style.setProperty("--screen",`${w.clientHeight}px`),w.style.setProperty("--left",`${Math.max(0,w.clientHeight-E.offsetHeight)}px`);let d=w.clientHeight-E.offsetHeight-Ye,h=d>=We[0];L.style.marginTop=b||h?"":`${Math.max(0,d+Ye)}px`,L.style.setProperty("--tall",`${h?Math.min(d,We[1]):96}px`),rt(),Vt()}function Qt(e){let t=z.root.contains(document.activeElement)&&document.activeElement.closest("[data-keep]")?.dataset.keep,a=document.activeElement?.matches(":focus-visible");e(),t&&!z.root.contains(document.activeElement)&&(z.root.querySelector(`[data-keep="${t}"]:not(:disabled)`)||Y.querySelector("#page-title")||z.root.querySelector("[data-keep=story-thing], [data-keep=plate-back]"))?.focus({preventScroll:!0,focusVisible:a})}function Zt(){let e=`${c[f]} ${x} ${u(R(f))}`;if(e===Je)return Kt!==A.finds&&!x&&Yt();let t=Je;if(Je=e,Qt(()=>{z.lay(ta),ea()}),Ee(),t&&!M())for(let a of[E,L,ie,se,et,ke,at,tt])a.animate([{opacity:0},{opacity:1}],{duration:420,easing:"ease-out"});ue({chapter:c[f],step:void 0})}function ea(){$a(),Sa(),Ca(),nt(),b&&za(),Aa()}var Ge=["open","tabs","redopen"].map(e=>Object.assign(new Image,{className:`sy-${e}`,alt:"",draggable:!1}));function Aa(){let{glow:e,root:t,raw:a}=z,[r,d,h,m]=_a;if(t.toggleAttribute("data-open",x),e.replaceChildren(...b?Ge:[]),!b)return;for(let v of Ge)v.src||=X[`office-story-${v.className.slice(3)}-dark`];let J=c.map((v,ee)=>a(`tab${ee+1}`)),[,[de]]=J[f],[V]=J[f],S=J[f+1]?.[0][1]??J[f][2][1]+Ue;for(let v of Ge.slice(1))Object.assign(v.style,{left:`${r/Ke[0]*100}%`,top:`${d/Ke[1]*100}%`,width:`${h/Ke[0]*100}%`,clipPath:`inset(${(V[1]-1-d)/m*100}% ${(r+h-de-Ue)/h*100}% ${(d+m-S+1)/m*100}% ${(V[0]-Ue-r)/h*100}%)`})}function ta({has:e}){let t=e("typed"),a=e("bigline");return b!==t&&(b=t,ea()),q.replaceChildren(...t?[n("b",{},i("story.ground")),L]:[]),w.replaceChildren(E,...t?[]:[L],ie,se),Y.replaceChildren(...x?[et,...a?[]:[ke]]:[w,Ze]),Y.classList.toggle("open",x),[{on:x?["big","board"]:["board","page"],node:Y},x&&a&&{on:["bigline"],node:ke},!(x&&e("big"))&&{on:["screen","photo"],node:at},t&&!x&&{on:["typed"],node:q},!x&&{on:["nextpic"],node:tt},...jt.map((r,d)=>({on:[`light_${d+1}`,`tab${d+1}`],node:r})),...Object.entries(Q).map(([r,d])=>({on:[r],node:d}))].filter(Boolean)}function Ia(){z=Nt("story",{box:document.getElementById("page"),lay:ta});let{root:e}=z;e.addEventListener("click",a=>{let r=a.target.closest("[data-find]");if(r&&!(a.ctrlKey||a.metaKey||a.shiftKey))return a.preventDefault(),I(),A.pick(r.dataset.find);x&&!a.composedPath().some(d=>d.matches?.(".rm-page"))&&(I(),H(f,!1))}),e.addEventListener("wheel",a=>{if(I(),!x&&it&&!G&&!a.ctrlKey&&a.deltaY>0)return Xt(1);!x&&!a.ctrlKey&&!w.contains(a.target)&&!(q.contains(a.target)&&q.scrollHeight>q.clientHeight+1)&&(w.scrollTop+=a.deltaY)},{passive:!0}),w.addEventListener("scroll",rt,{passive:!0}),q.addEventListener("scroll",Vt,{passive:!0});let t=new ResizeObserver(Ee);for(let a of[w,E,L])t.observe(a);document.addEventListener("keydown",a=>{let r={ArrowLeft:-1,ArrowRight:1}[a.key];!r||!e.isConnected||a.altKey||a.ctrlKey||a.metaKey||document.querySelector("dialog[open]")||a.target.closest?.("input, textarea, select, #card, #bar")||(a.preventDefault(),Te(r))})}function aa(e,t){A=e,N=t,z||Ia();let a=String(A.at||"");return(ne(a)!==f||a.endsWith(`.${Ve}`)!==x)&&I(),f=ne(a),x=a.endsWith(`.${Ve}`),Zt(),z.root}var oa=()=>document.body.dataset.view==="story"&&document.getElementById("page").dataset.page==="story"&&!!z?.root.isConnected!==Qe()&&Pt("story");It(oa);addEventListener("resize",oa);var $e={strings:["-------------------------/-///-/","----------------------//-//----/","------------////-----//-///-----","---------//-/////////-///-------","--------/----/-////-////--////-/","--------//--//////-/////-/-//---","--------//-//-//-----//-/-//----","--------///-/-///-///--////----/","--------////-//--//-////-------/","------/----/-----///--//-///-/-/","------/---/------/-//////-/-//--","-----/--/------/-----//./-./..--","----.-//////////-------/-/-//--/","----/--/------/----...///.//.--/","---.-///../---////-..--/-/--/---","---/-/.-----/----.-/..--/.--.--/","---//-.----/----.-/--.--/----.--","--.....-.--.-.--------/.--.---.-","--./-...//--.--/.--..//-/.-.-.-/","-.-.././----..----./.--.--...--/","-...//..----.---..//.--.-..-----","/----------------------///------","/---------////-///--//-///-----/","/--------/////--//-////-/////--/","/-------/-//---//-///////-------","/------/----/---///-//--////-/--","/----..-//////---------///--/---","/----/---/------/---/////////--/","/---/-/------/------.---/.-...--","/---//----//-..-///-----.------/","/--/----.-/-----..-...//..--..-/","/--/.-......--.------//....-----"],facility:["[Draw schem][Facility][89B(7hg553)]","+----------------------------------------------------+","|                                                    |","|                     /''''''''/'   /''''/'          |","|                    /        / '  /    / '          |","|                   /        /  '  '''''' /          |","|                   ''''''''''  '  '____'/           |","|     /'''''''/'    '        '  /     U              |","|    /       / '____'        ' / ____ U ________     |","|    ''''''''' --,  '________'/       H         /9 / |","|    '_______'/  /       U            U        /8 /  |","|        /      /    /'''U''''/'    /'U''/'   /7 /   |","|       /      /    /    -   / '   /  - / '  /6 /    |","|      /      '-----'''''''''' /---'''''' / /5 /     |","|     /             '________'/    '____'/ /4 /      |","|    /                                    /3 /       |","|   /                                    /2 /        |","|  /____________________________________/1 /         |","|                                         /          |","| '--------------------------------------'           |","+All schem [Facility 89B(7hg553)]+-------------------+"],macos:["---- -------- -- ------------","------ --.---- ------- --.------ ---- ----.-",".---- ---- --- ------- -- --- ----------","-- --- - ----- -- ..-- --- ---- -.-- -----","- --.-- -- ---.","---- - -----------.-- ------ ------","-- - .--- -------- ---- ----- ----- --","-.-- ------ ------ -.- -.-- ------ ----.--","----------------- -- .------ ----","-- -- --------","---- -..- .--- -----..- --.-------","--- .----- .--- ----- --- ----.-- --- .---- ----","------. -- --- -------","---- -------- -- . ------.---- -.------","- -------- ---- .- --- -----.- ------- - ----","--- -----..-- ----- --- ----------"]};var na=await yt({"tour.game.when":["June and July 2016","Июнь и июль 2016"],"tour.game.text":[`INSIDE came out on 29 June 2016, and two weeks later players were already reading the laboratory windows. The glass carries pairs of digits: the first is a column in a table of letters, the second is a row.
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
С тех пор недостающие знаки находятся по одному: в объявлениях на eBay, в видео с распаковкой, в коробках у владельцев. Стикер 470, найденный в июне 2025 года, тоже вписался в этот ряд.`],"tour.row.alt":["The 108 places of the sticker row with every known symbol","Ряд стикеров из 108 мест со всеми известными знаками"]},()=>import("./lang-83a8fc2f.js"));var ra=`@layer parts{/* The tab Story. tour.js puts these rules on. */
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
}`;bt(na);ye("tour",ra);var lt={...fe,"story-sticker":X["sticker-59"],"step-edition":X["sticker-59"]},le=Date.parse("2016-06-01"),Ce=Date.now(),qa=108,Ae=9500,ia=.3,Se=.64,La=1120,st=e=>e*e*e*(e*(6*e-15)+10),Na="14-42-54-55   54-32-42-44   21-15-44-55   33-53-43-44-54-51-34   33-11-43-15-43   13-42-43-41   ",Pa={play:"M6 3.500 16.500 10 6 16.500z",pause:"M5 4h3.500v12H5zM11.500 4H15v12h-3.500z",back:"M12 5 7 10l5 5",next:"M8 5.500 12.500 10 8 14.500"},Ra="https://discord.gg/dS7uYDNzrw",_=()=>document.getElementById("page"),Z=e=>100*((typeof e=="string"?Date.parse(e):e)-le)/(Ce-le),dt=(e,t=!1)=>`<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="${Pa[e]}" ${t?'fill="currentColor"':'fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"'}/></svg>`,sa=e=>e==="stickers"?Mt(59):u(i(`tour.${e}.alt`)),K=(e,t,a,r,d="")=>n("button",{type:"button",class:"tale-big",title:i("picture.enlarge"),onclick:()=>Et([{src:lt[e],name:u(i(`tour.${t}`)),about:sa(t),w:a,h:r}],0,n)},n("img",{class:d,style:`--wide:${a}px;--ratio:${(a/r).toFixed(4)}`,src:lt[e],alt:sa(t),width:a,height:r,loading:"lazy",decoding:"async"})),la=(e,t,a)=>n("pre",{class:a,role:"img","aria-label":u(i(`tour.${t}.alt`))},e.join(`
`)),Ba=e=>n("div",{class:"tale-decode",role:"img","aria-label":e.map(t=>t.map(([,a])=>a).join("")).join(" ")},e.map(t=>n("div",{},t.map(([a,r])=>n("span",{},n("i",{},a),n("b",{},r)))))),Ha={m2023_01_chart:"chart",m2026_09_oddheader:"video"},U={game:{ground:"game_world",under:Array.from({length:24},(e,t)=>Na.repeat(5).slice(t*7)).join(`
`),big:()=>[K("game","game",1120,689),Ba([[["33","M"],["11","A"],["43","N"],["15","U"],["43","N"]],[["13","K"],["42","I"],["43","N"],["41","D"]]])],finds:["glass_4","polybius","busy_monster","pity_this","cummings_poem"]},printer:{ground:"printer",big:()=>[la($e.strings,"printer","tale-paper"),n("div",{class:"tale-pinned"},K("story-room","printer",4800,2160))],finds:["printer","pc_strings","pc_short_strings","xbox_strings"]},terminal:{ground:"terminal41",big:()=>la($e.facility,"terminal","tale-screen"),said:["460642907284570134"],finds:["site_input","emails","youtube_stream","breachlog","viewgate_input"]},website:{ground:"website",big:()=>K("printer","website",640,640,"px"),said:["465923213243842560","465941575164493824"],finds:["ios_strings","xbox_circle","braille","acorn_41"]},transmission:{ground:"transmission",big:()=>K("transmission","transmission",720,720,"px"),said:["566447964415983616"],sounds:["hidden_voice"],finds:["lifedetected","hidden_voice","gate_98","planet_48","sd_warning"]},stickers:{ground:"stickers",big:()=>K("story-sticker","stickers",880,880),said:["655544476131000339"],finds:["collectors_edition","sticker_symbols","sticker_backgrounds","cover_details"]},shutdown:{ground:"shutdown",big:()=>K("shutdown","shutdown",860,461),said:["702049654040166451"],finds:["page_534brn","terminate_41","terminate_confirm","not_found"]},life:{ground:"printer",under:Array.from({length:48},(e,t)=>Array(3).fill($e.macos[t%16].padEnd(62)).join("")).join(`
`),big:()=>K("story-life","life",640,640,"px"),said:["852614217034104892"],finds:["macos_strings","poem_overlay","life_step_41","hibernation"]},row:{ground:"stickers",big:()=>n("div",{class:"tale-grid",role:"img","aria-label":u(i("tour.row.alt"))},Array.from({length:qa},(e,t)=>n("span",{},String(t+1)))),finds:["z192","z201","m2023_01_chart","z334","sticker_symbols"]},android:{ground:"android",big:()=>K("story-android","android",1120,630),finds:["climber_picture","m2026_09_oddheader","new_0","new_1","sticker_symbols"]}},Oa=({ground:e,under:t})=>{let a=$t(e);return t&&(a.dataset.print=t),a},da=(e,t,a)=>{let r=a.at.get(e),d=Ha[e];return d?n("a",{href:`#view=news&at=${e}`,"data-event":e,"data-keep":`story-${t}-${e}`},n("span",{class:"thumb"},n("img",{src:lt[`step-${d}`],alt:"",loading:"lazy",decoding:"async"})),n("b",{},i(`story.${d}`))):r&&n("a",{href:`#view=flow&find=${e}`,"data-find":e,"data-keep":`story-${t}-${e}`,"data-state":kt(r,""),title:Be(r.title)},Ct(r),n("b",{},wt(xt(`story.at.${e}`)?u(i(`story.at.${e}`)):Be(r.title))))},pa=()=>n("div",{class:"tale-end"},n("p",{},i("story.join")),n("a",{class:"solid",href:"#view=flow"},i("story.end")),n("a",{class:"quiet",href:"#view=stickers"},i("view.stickers")),n("a",{class:"plain",href:"#view=open"},i("story.open")),n("a",{class:"plain",href:Ra,target:"_blank",rel:"noopener noreferrer"},i("story.discord"))),ca=(e,t)=>Promise.all((U[e].said||[]).map(a=>t.message(a).catch(()=>null))).then(a=>a.filter(Boolean)),ga=e=>_t().then(()=>{let t=Tt()?.list||{},a=[...e.querySelectorAll(".tale-grid span")];for(let[r,{symbol:d,state:h}]of Object.entries(t))a.length&&/^\d+$/.test(r)&&h!=="reported"&&Fe[d]&&(a[He(+r)-1].className="known",a[He(+r)-1].innerHTML=`<svg viewBox="0 0 24 24">${Dt[Fe[d]]}</svg>`)});function Fa({name:e},t,a){let r=U[e],d=n("div",{class:"tale-text"},n("p",{class:"tale-when"},i(`tour.${e}.when`)),n("h2",{},i(`tour.${e}`)),i(`tour.${e}.text`).split(`
`).map(h=>n("p",{class:"said"},h)),r.sounds&&Oe(r.sounds),r.said&&n("div",{class:"tale-talk","aria-busy":"true",style:`--said:${r.said.length}`}),n("div",{class:"tale-finds",role:"group","aria-label":i("story.ground"),style:`--sum:${r.finds.length};--rows:${Math.ceil(r.finds.length/2)}`}),t===D.length-1&&pa());return d.addEventListener("click",h=>{let m=h.target.closest("[data-find]");!m||h.ctrlKey||h.metaKey||h.shiftKey||(h.preventDefault(),a(m.dataset.find))}),n("section",{class:`story-step tale-${e}${t%2?" turned":""}`,"data-chapter":e,"aria-label":`${t+1}. ${u(i(`tour.${e}`))}`},Oa(r),n("div",{class:"tale-hold"},r.big()),d)}function ja(){let e=null,t=-1,a=0,r=0,d=0,h=0,m=0,J=0,de=null,V=new Set,S=D.map((o,s)=>Fa(o,s,g=>e.pick(g))),v=n("div",{class:"tale-reel"},n("header",{class:"tale-open"},n("h2",{id:"page-title",tabIndex:-1},i("tour.title")),n("p",{},i("tour.about"))),S),ee=(o,s,g)=>{let l=n("button",{type:"button",class:s,"data-keep":`story-${o}`,onclick:g});return l.innerHTML=dt(o,o==="play"),l},W=ee("play","tale-play",()=>m?j():fa()),te=ee("back","sq",()=>oe(t-1)),pe=ee("next","main",()=>t===c.length-1?e.go("flow"):oe(t+1)),Ie=n("span",{class:"tale-count"}),Me=n("strong",{}),ce=n("b",{"aria-live":"polite"}),pt=n("i",{class:"tale-knob"}),ct=n("i",{class:"tale-past"}),gt=n("div",{class:"tale-bars"}),O=n("input",{type:"range",min:0,max:c.length-1,step:1,"aria-label":i("story.steps"),"data-keep":"story-days",oninput:()=>(j(),oe(+O.value))}),ht=D.map(({day:o})=>n("i",{class:"tale-mark",style:`left:${Z(o)}%`})),ha=Array.from({length:new Date(Ce).getUTCFullYear()-2015},(o,s)=>n("span",{style:`left:${Math.max(0,Z(`${2016+s}-01-01`))}%`},s?String(2016+s):"’16")),mt=n("div",{class:"tale-rail",onpointerdown:o=>{let s=mt.getBoundingClientRect(),g=100*(o.clientX-s.left)/s.width,l=D.map(({day:y},k)=>[Math.abs(Z(y)-g),k]).sort((y,k)=>y[0]-k[0])[0],p=new Date(le+g/100*(Ce-le)).toISOString().slice(0,10);o.preventDefault(),j(),O.focus({preventScroll:!0}),oe(l[0]<1.4?l[1]:At(p))}},gt,n("i",{class:"tale-line"}),ct,ht,pt,n("div",{class:"tale-years","aria-hidden":"true"},ha),O),ma=n("nav",{class:"story-go","aria-label":i("story.steps")},W,n("div",{class:"tale-when-now"},Ie,Me),mt,ce,te,pe),T=n("div",{class:"tale"},v,ma),ge=o=>o?S[o].getBoundingClientRect().top-_().getBoundingClientRect().top+_().scrollTop:0;function De(o){if(o===t)return;t=o;let{name:s}=D[o],g=o===c.length-1;if(S.forEach((l,p)=>l.classList.toggle("now",p===o)),Ie.textContent=u(i("tour.count",{n:o+1,all:c.length})),Me.textContent=u(i(`tour.${s}.when`)),ce.textContent=u(i(`tour.${s}`)),m)for(let l of[Me,ce])l.animate([{opacity:0},{opacity:1}],500);O.value=o,O.setAttribute("aria-valuetext",`${Ie.textContent}: ${ce.textContent}`),ht.forEach((l,p)=>l.classList.toggle("now",p===o)),te.disabled=!o,te.setAttribute("aria-label",u(o?i("story.back",{name:i(`tour.${c[o-1]}`)}):i("tour.back"))),pe.setAttribute("aria-label",u(g?i("story.end"):i("story.next",{name:i(`tour.${c[o+1]}`)}))),pe.title=pe.getAttribute("aria-label"),te.title=te.getAttribute("aria-label"),ue({chapter:s,step:void 0})}function qe(o=0){let s=_().scrollTop+1,g=S.map((k,C)=>ge(C)),l=Math.max(0,g.findLastIndex(k=>k<=s)),p=Z(D[l].day),y=l===g.length-1?p:p+(Z(D[l+1].day)-p)*Math.min(1,Math.max(o,(s-1-g[l])/(g[l+1]-g[l])));pt.style.left=ct.style.width=`${Math.max(y,p)}%`}let F=o=>Math.min(ge(o),_().scrollHeight-_().clientHeight);function ae(o){a=performance.now()+200,_().scrollTo({top:o,behavior:"instant"}),qe()}let he=null,Le=()=>(he=null,_().style.overflowAnchor=""),Ne=o=>(ae(F(o)),he=_().scrollTop);new ResizeObserver(()=>{if(!(he===null||!T.isConnected)){if(Math.abs(_().scrollTop-he)>3)return Le();Ne(t)}}).observe(v);function ft(o,s){if(cancelAnimationFrame(r),Le(),d=0,!s||M()){_().style.overflowAnchor="none",Ne(o),r=requestAnimationFrame(()=>T.isConnected&&t===o&&Ne(o));return}let g=_().scrollTop,l=performance.now(),p=Math.min(1500,700+Math.abs(F(o)-g)/6),y=k=>{let C=Math.min(1,Math.max(0,(k-l)/p));!T.isConnected||t!==o||(ae(g+(F(o)-g)*st(C)),C<1&&(r=requestAnimationFrame(y)))};r=requestAnimationFrame(y)}new ResizeObserver(([{contentRect:o}])=>{if(o.width===h||!T.isConnected)return;let s=!h;h=o.width,T.classList.toggle("slim",h<La),!(s||t<0)&&(a=performance.now()+200,_().scrollTop=ge(t)+(Math.abs(d)<4?0:Math.max(-120,Math.min(d,S[t].offsetHeight*.4))))}).observe(T);function ut(){cancelAnimationFrame(r),Le(),a=0,m&&j()}function oe(o,s=!0){let g=Math.max(0,Math.min(c.length-1,o));g!==t&&(De(g),e.turn(c[g],s)),ft(g,!0)}function Pe(o){W.innerHTML=dt(o?"pause":"play",!0),W.setAttribute("aria-label",u(i(o?"story.pause":"story.play"))),W.title=W.getAttribute("aria-label")}function j(){cancelAnimationFrame(m),m=0,W.style.removeProperty("--done"),Pe(!1)}function fa(){cancelAnimationFrame(r);let o=t,s=_().scrollTop,g=performance.now(),l=t===c.length-1,p=!1,y=Ae;l||(y*=1-.7*Math.min(1,Math.max(0,(s-F(o))/Math.max(1,F(o+1)-F(o))))),Pe(!0);let k=C=>{if(!T.isConnected)return j();m=requestAnimationFrame(k);let P=Math.min(1,Math.max(0,(C-g)/(l?2800:y)));if(l){ae(s*(1-st(P))),P===1&&(l=!1,o=0,s=0,g=C,me(0));return}W.style.setProperty("--done",`${P*360}deg`),M()?qe(P):ae(s+(F(o+1)-s)*(ia*P+(1-ia)*st(Math.max(0,(P-Se)/(1-Se))))),M()&&P>.96&&!p&&(p=!0,v.animate([{opacity:1},{opacity:0}],{duration:Ae*.04,fill:"forwards"})),P>Se+(1-Se)*.5&&!M()&&me(o+1),!(P<1)&&(M()&&(me(o+1),ae(F(o+1)),v.getAnimations().forEach(wa=>wa.cancel()),v.animate([{opacity:0},{opacity:1}],600),p=!1),o++,s=_().scrollTop,g=C,y=Ae,o===c.length-1&&j())};m=requestAnimationFrame(k)}function me(o){o!==t&&(De(o),clearTimeout(J),J=setTimeout(()=>T.isConnected&&t===o&&e.turn(c[o],!1),260))}function ua(){if(!T.isConnected||performance.now()<a)return;qe();let o=_().getBoundingClientRect().top+_().clientHeight*.45,s=Math.max(0,S.findLastIndex(g=>g.getBoundingClientRect().top<=o));d=_().scrollTop-ge(s),me(s)}T.addEventListener("wheel",ut,{passive:!0}),T.addEventListener("touchmove",ut,{passive:!0}),T.addEventListener("keydown",o=>{let s={ArrowRight:1,ArrowLeft:-1,PageDown:o.target===O&&1,PageUp:o.target===O&&-1}[o.key]||o.target===O&&{ArrowUp:1,ArrowDown:-1}[o.key];!s||o.altKey||o.ctrlKey||o.metaKey||(o.preventDefault(),o.stopPropagation(),j(),oe(t+s))});let ya=()=>{v.querySelector(":scope > .ropes")?.remove(),zt(v,()=>{let o=S.map(l=>l.querySelector(".tale-hold")),s=S.map((l,p)=>{let y=l.querySelector(".tale-text"),k=y.getBoundingClientRect(),{x:C}=xe(o[p],v,.5,1);return C>k.left-v.getBoundingClientRect().left&&C<k.right-v.getBoundingClientRect().left?y:o[p]}),g=o.slice(1).map((l,p)=>[xe(s[p],v,.5,1),xe(l,v,.5,0),S[p+1].offsetTop]);return{ropes:g.map(([l,p,y])=>{let k=Math.max(70,(p.y-l.y)*.34);return St(l,p,[{x:l.x,y:Math.max(l.y+k,y+10)},{x:p.x,y:Math.min(p.y-k,y-10)}])}),pins:g.flatMap(([l,p])=>[l,p])}})};async function xa(o){let s=c[o],{said:g}=U[s],l=S[o].querySelector(".tale-talk");if(!g||!l||!e.finds||V.has(o))return;V.add(o);let p=await ca(s,e);if(l.removeAttribute("aria-busy"),!p.length)return V.delete(o),l.hidden=!0;l.replaceChildren(...p),l.hidden=!1}function ba(){let{finds:o}=e;if(!o||de===o)return;de=o,S.forEach((p,y)=>{p.querySelector(".tale-finds").replaceChildren(...U[c[y]].finds.map(k=>da(k,y,o)).filter(Boolean)),xa(y)});let s=new Map;for(let{from:p}of o.nodes)p&&s.set(p.slice(0,7),(s.get(p.slice(0,7))||0)+1);let g=Math.max(...s.values()),l=100/((Ce-le)/26298e5);gt.innerHTML=`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${[...s].map(([p,y])=>[Z(`${p}-01`),Math.max(6,Math.sqrt(y/g)*100)]).filter(([p])=>p>=0).map(([p,y])=>`M${p.toFixed(2)} 100V${(100-y).toFixed(1)}h${(l*.84).toFixed(3)}V100z`).join("")}"/></svg>`}return ga(v),Pe(!1),{speech:Re(),root:T,take(o){let s=!T.isConnected;e=o,ba(),requestAnimationFrame(()=>{if(!T.isConnected)return;s&&(_().addEventListener("scroll",ua,{passive:!0}),ya());let g=ne(e.at);!s&&!(g!==t)||(s||j(),De(g),ft(g,!1))})}}}var Ka={things:e=>[U[e].big()].flat(),finds:(e,t,a)=>U[e].finds.map(r=>da(r,t,a)).filter(Boolean),said:ca,sounds:e=>U[e].sounds&&Oe(U[e].sounds),end:pa,fillRow:ga,sign:e=>dt(e,!0),stay:Ae},ze=null;function Ro(e){return Qe()?aa(e,Ka):(ze?.speech!==Re()&&(ze=ja()),ze.take(e),ze.root)}export{Ro as story};
