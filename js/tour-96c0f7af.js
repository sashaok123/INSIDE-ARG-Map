import{_43_a as Rt}from"./shared-a10c45d5.js";import{_44_e as Wt,_44_j as Yt}from"./shared-a10c45d5.js";import{_45_a as Nt}from"./shared-a10c45d5.js";import{_46_a as Ie,_46_b as ue,_46_c as Ze,_46_d as Xt}from"./shared-a10c45d5.js";import{_48_b as ta}from"./shared-a10c45d5.js";import"./shared-a10c45d5.js";import{_50_d as Jt}from"./shared-a10c45d5.js";import{n as Qt,s as Zt}from"./chunk-256dab0d.js";import{_51_a as Vt}from"./shared-a10c45d5.js";import{_52_a as Pt}from"./shared-a10c45d5.js";import"./app-a10c45d5.js";import{_20_a as O,_20_b as h,_20_c as ye,_20_d as Kt}from"./app-a10c45d5.js";import{_21_a as Ge}from"./app-a10c45d5.js";import"./app-a10c45d5.js";import{_13_a as ea}from"./app-a10c45d5.js";import"./app-a10c45d5.js";import{_6_b as Gt}from"./app-a10c45d5.js";import{_14_$ as Bt,_14_Ba as Qe,_14_E as Dt,_14_Ga as Ot,_14_R as Ve,_14_Sa as $e,_14_Ta as jt,_14_Ua as Me,_14_V as Ht,_14_Va as Ft,_14_Wa as Ut,_14_ia as Xe,_14_p as ze}from"./app-a10c45d5.js";import"./app-a10c45d5.js";import{_3_j as K,_3_q as Lt,_3_s as n}from"./app-a10c45d5.js";import{_8_s as fe}from"./app-a10c45d5.js";import{_4_B as It,_4_J as qt,_4_d as Ae,_4_f as zt,_4_h as le,_4_q as v,_4_v as $t,_4_w as Mt,_4_x as i}from"./app-a10c45d5.js";import{_7_a as me,_7_f as U,_7_g as se}from"./app-a10c45d5.js";var aa=`@layer parts{/* The story on the wall of the laboratory (story_room.js). */
body[data-view=story] #page:has(> * > [data-room=story]) { right: 0; overflow: hidden; }
.rm[data-room=story] .rm-lay[data-way=paint] { --ink: #e4e8e5; --soft: #b3bab7; --faint: #a3aba8; --rule: rgb(228 236 232 / 0.2); --line: rgb(228 236 232 / 0.3); --edge: rgb(228 236 232 / 0.42); }
.rm[data-room=story] .rm-page { font-family: var(--sans); }

/* The board: the chapter, its finds and messages below, all of one piece that scrolls */
.sy-board { position: relative; display: grid; grid-template-rows: minmax(0, 1fr) auto; height: 100%; padding: calc(var(--h) * 0.055) 0 calc(var(--h) * 0.016); font-size: var(--letter, var(--px17, 17px)); line-height: 1.5; }
.sy-roll { min-height: 0; padding: 0 calc(var(--w) * 0.066); overflow: hidden auto; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: var(--soft) transparent; }
.sy-roll.down { mask: linear-gradient(transparent, #000 12px); }
.sy-head { display: flex; justify-content: space-between; gap: 1em; margin: 0; color: var(--soft); font-size: max(var(--px15, 15px), 0.82em); line-height: 1.3; }
.sheet-page .sy-words h2 { margin: 0.16em 0 0.3em; color: var(--ink); font: 650 2.6em/1.02 var(--head); text-wrap: balance; outline: none; }
.sheet-page .sy-words .said { margin: 0; font-size: 1em; line-height: 1.5; text-wrap: pretty; }
.sheet-page .sy-words .said + .said { margin-top: 0.6em; }
.sy-words { padding-bottom: 1.2em; }
.rm-page[data-on=board] .sy-words > .sd-row { float: right; zoom: 0.84; margin: 4px 0 6px 18px; }
.sy-finds { display: grid; grid-template-columns: repeat(auto-fill, minmax(128px, 1fr)); gap: 16px 14px; padding: 6px 0 20px; }
.sy-finds a { min-width: 0; color: var(--ink); font-size: var(--px15, 15px); line-height: 1.25; text-decoration: none; }
.sy-finds .thumb { display: grid; width: 100%; height: var(--tall, 96px); border-radius: 0; border-bottom: 3px solid var(--state, var(--thing)); filter: brightness(0.86); }
.sy-finds b { display: block; margin-top: 6px; font-weight: 600; text-wrap: balance; overflow-wrap: break-word; }
.sy-finds a:hover:where(:not([data-selection])) b { text-decoration: underline; text-underline-offset: 0.16em; }

.sy-talk:not(:empty) { margin-bottom: 20px; padding: 6px 0; border-top: 1px solid var(--rule); }
.sy-talk .msg { margin: 0; padding: 10px 0; background: none; font-size: var(--px16, 16px); }
.sy-talk .msg .acts { margin-top: 4px; }
.sy-talk .msg .acts :is(a, button) { min-height: 0; padding: 0; border: 0; background: none; color: var(--soft); font-size: var(--px15, 15px); font-weight: 500; text-decoration: underline; text-underline-offset: 0.2em; }
.sy-talk .msg :is(.at, .channel, .note) { font-size: var(--px15, 15px); }
.sheet-page .sy-about { margin: 0; padding: 14px 0 26px; border-top: 1px solid var(--rule); color: var(--soft); font-size: max(var(--px15, 15px), 0.86em); line-height: 1.45; }
.sy-about b { color: var(--ink); }
.sy-rest .tale-end { margin: 0; padding: 16px 0 28px; border-top: 1px solid var(--rule); font-size: var(--px16, 16px); }
.sy-below { min-height: 0; padding: 2px calc(var(--w) * 0.066) 0; }
.sy-below button { display: inline-flex; align-items: center; gap: 0.6em; min-height: 32px; margin: 0; padding: 0 0.2em 0 0; border: 0; background: none; color: var(--soft); font: 600 max(var(--px15, 15px), 0.8em)/1.2 var(--sans); text-align: left; }
.sy-below button:hover:where(:not([data-selection])) { color: var(--ink); text-decoration: underline; text-underline-offset: 0.2em; }
.sy-below i { width: 0.62em; height: 0.62em; border: solid currentColor; border-width: 0 2.5px 2.5px 0; transform: translateY(-20%) rotate(45deg); }
.sy-below .up i { transform: translateY(20%) rotate(225deg); }


/* The opened thing hangs on the board, its line stands under it */
.sy-board.open { gap: calc(var(--h) * 0.014); padding: calc(var(--h) * 0.036) calc(var(--w) * 0.036) calc(var(--h) * 0.026); }
.sy-large { min-height: 0; }
.sy-line { color: var(--ink); font-size: max(var(--px15, 15px), calc(var(--w) * 0.0235)); line-height: 1.3; text-align: center; text-wrap: balance; }
.sy-stage { container-type: size; position: relative; display: flex; align-items: center; justify-content: center; gap: 3cqw; width: 100%; height: 100%; }
.sy-stage .tale-big { flex: none; display: block; width: auto; min-height: 0; padding: 0; border: 0; border-radius: 0; background: none; cursor: zoom-in; }

.sy-stage img { --most: 100cqw; --high: 100cqh; display: block; width: min(var(--most), var(--high) * var(--ratio)); height: auto; aspect-ratio: var(--ratio); border: 0; outline: 1px solid rgb(255 255 255 / 0.14); box-shadow: 0 3px 7px rgb(0 0 0 / 0.55), 0 14px 34px rgb(0 0 0 / 0.45); filter: brightness(0.9); }
.sy-stage .px { image-rendering: pixelated; filter: brightness(0.8); }
.sy-stage :is(pre, .tale-grid, .tale-decode) { flex: none; box-sizing: border-box; margin: 0; box-shadow: 0 3px 7px rgb(0 0 0 / 0.55), 0 14px 34px rgb(0 0 0 / 0.45); }
.sy-stage .tale-screen { width: max-content; padding: 1.1em 1.4em; outline: 1px solid rgb(255 255 255 / 0.14); background: #0a0d0c; color: #cfe6d8; font: 500 min(100cqw / 36, 100cqh / 27)/1.17 var(--mono); }
.sy-stage .tale-paper { width: max-content; padding: 1.4em 1.9em 1.6em; background: radial-gradient(120% 90% at 40% 30%, #c3c7c1, #a3a8a2 78%, #8e938e); color: #14191a; font: 600 min(100cqw / 26, 100cqh / 44)/1.2 var(--mono); letter-spacing: 0.09em; transform: rotate(-0.5deg); }
.sy-stage .tale-pinned { position: static; width: auto; margin: 0; transform: rotate(0.8deg); }
.sy-stage .tale-pinned img { --most: 57cqw; }
.sy-stage.sy-game:not(.tiny) { flex-direction: column; gap: 2.4cqh; }
.sy-game:not(.tiny) img { --high: 79cqh; }
.sy-stage .tale-decode { display: flex; flex-wrap: nowrap; gap: 0.9cqw; width: auto; max-width: none; padding: 0; background: none; box-shadow: none; }
.sy-stage .tale-decode div { gap: 0.9cqw; }
.sy-stage .tale-decode span { width: 5.6cqw; }
.sy-stage .tale-decode i { color: var(--soft); font-size: var(--px15, 15px); line-height: 1.3; }
.sy-stage .tale-decode b { background: #8e1b26; color: #f4ebe9; font-size: clamp(22px, 6.6cqh, 34px); line-height: 1.16; }
.sy-stage .tale-grid { --cell: min(100cqw / 9.6, 100cqh / 13.2); --first: calc(var(--cell) - 3px); --bend: calc(var(--cell) * .48); grid-template-columns: repeat(9, var(--first)); grid-auto-rows: var(--first); gap: 3px; padding: 6px; background: #101413; }
.sy-stage:not(.tiny) .tale-grid { --step: 11.1111%; }
.sy-stage .tale-grid span { background: #1d2322; color: #a9b2ae; font: 600 max(var(--px15, 15px), var(--cell) * 0.44)/1 var(--head); }
.sy-stage .tale-grid .known { background: #b9beb7; color: #12181a; }

/* The monitor */
.sy-glass { height: 100%; }
.sy-glass:has(.sy-document) { display: grid; grid-template-rows: minmax(0, 1fr) auto; }
.sy-glass > .sy-document { display: grid; grid-template-rows: minmax(0, 1fr) auto; gap: 5px; padding: 6px; cursor: zoom-in; }
.sy-glass > .sy-document > img { width: 100%; height: 100%; min-height: 0; object-fit: contain; }
.sy-document > span { font: 550 var(--px16, 16px)/1.12 var(--head); text-wrap: balance; }
.sy-glass > .sy-whole { padding: 4px; height: auto; color: inherit; font: 650 var(--px16, 16px)/1.1 var(--sans); text-decoration: underline; }
.rm-page[data-on=photo] .sy-glass > :is(.sy-document,.sy-whole) { color: #211b13; padding: 3px; }
.sy-finds a[data-selected] { background: #efc19130; box-shadow: inset 4px 0 #c94e35; padding-inline-start: 7px; }
.rm-page[data-on=typed] .sy-finds a[data-selected] { background: #9e421421; }
.rm-page[data-on^=tab] .sy-lamp button[data-selected]:not(:focus-visible:where(:not([data-selection]))) {
 outline:none;
 background-image:linear-gradient(90deg,transparent,#da9c66 1.2px 2.2px,transparent 3.4px),
  linear-gradient(270deg,transparent,#da9c66 1.2px 2.2px,transparent 3.4px),
  linear-gradient(180deg,transparent,#da9c66 1.2px 2.2px,transparent 3.4px),
  linear-gradient(0deg,transparent,#da9c66 1.2px 2.2px,transparent 3.4px);
}
.sy-glass > button { display: grid; width: 100%; height: 100%; min-height: 0; padding: calc(var(--h) * 0.075) calc(var(--w) * 0.05) calc(var(--h) * 0.04); border: 0; border-radius: 0; background: none; color: #fff3ea; text-shadow: 0 0 9px rgb(255 190 150 / 0.4); cursor: pointer; }
.sy-show { grid-template-rows: minmax(0, 1fr) auto; gap: calc(var(--h) * 0.035); cursor: zoom-in !important; }
.sy-show > span, .sy-name > span { font-size: clamp(var(--px15, 15px), calc(var(--w) * 0.053), 20px); font-weight: 500; line-height: 1.2; text-align: center; text-wrap: balance; }
.sy-stage.tiny :is(img, pre, .tale-grid) { outline: 1.5px solid #e2ae8c; box-shadow: 0 0 16px rgb(255 196 158 / 0.22); }
.sy-stage.tiny .tale-paper { font-size: min(100cqw / 26, 100cqh / 36); line-height: 1; transform: none; }
.sy-words .said wbr { display: none; }
.sy-words .said { overflow-wrap: normal; }
.sy-android:not(.tiny) img { object-fit: contain; }
.sy-stage.tiny .tale-screen { font-size: min(100cqw / 35, 100cqh / 26.6); }
.sy-stage.tiny .tale-grid { --cell: min(100cqw / 9.7, 100cqh / 13.2); --first: calc(var(--cell) - 1px); --bend: calc(var(--cell) * .68); grid-template-columns: repeat(9, var(--first)); grid-auto-rows: var(--first); gap: 1px; padding: 2px; }
.sy-stage.tiny .tale-grid span:not(.known) { font-size: max(9px, var(--cell) * 0.54); }
.sy-name small { margin-top: 0.6em; color: inherit; font-size: max(var(--px15, 15px), 0.8em); text-decoration: underline; text-underline-offset: 0.2em; }
.sy-glass > .sy-name { align-content: center; justify-items: center; gap: 0.5em; }
.sy-name b { font: 650 clamp(23px, calc(var(--w) * 0.122), 46px)/1.06 var(--head); text-wrap: balance; }



/* On the monitor the first lines identify the sheet. Open it for all 32 lines. */
.sy-stage.tiny .tale-paper, .sy-stage .sy-command {
  padding: .2em .35em; font: 700 min(100cqw / 20.5, 100cqh / 12.5)/1.08 var(--mono); letter-spacing: 0;
}
.sy-stage .sy-command { color: #111413; background: #e6e6db; text-align: left; line-height: 1.55; }
.sy-stage.sy-printer:not(.tiny) { gap: 2cqw; }
.sy-stage:not(.tiny) .tale-paper {
  display: flex; gap: 1.25em; padding: .55em; letter-spacing: 0; text-align: left;
  font: 700 min(58cqw / 41.5, 100cqh / 20)/1.15 var(--mono);
}
.sy-stage.sy-printer .tale-pinned img { --most: 39cqw; }
.rm[data-style=place] .sy-stage.sy-printer:not(.tiny) .tale-paper {
  flex-direction: column; gap: 0; font-size: min(48cqw / 20.5, 100cqh / 33.5); line-height: 1;
}
.rm[data-style=place] .sy-stage.sy-printer .tale-pinned img { --most: 47cqw; }
.sy-stage.tiny .tale-screen { padding: .22em; font: 700 min(100cqw / 33, 100cqh / 22)/1.01 var(--mono); color: #f2fff4; }
.sy-stage.sy-row.tiny .tale-grid {
  --first: calc((100cqh - 15px) / 11.68); --bend: calc(var(--first) * .68);
  grid-template-columns: repeat(9, min((100cqw - 12px) / 9, 2.5 * var(--first)));
}
.sy-stage.sy-row.tiny .tale-grid span { font-size: calc(var(--first) * .89); }
.sy-stage.sy-row.tiny .tale-grid svg { height: calc(var(--first) * .97); width: auto; }

/* Ten lamps, ten chapters */
.sy-lamp span b { font: 680 1.25em/1 var(--head); margin-right: .38em; color: #f2e6d6; }
.sy-lamp .now span b { color: #ffb3a2; }
.sy-lamp { position: relative; height: 100%; }
.sy-lamp button { position: absolute; left: 0; top: 0; display: flex; align-items: center; width: 190%; height: 100%; min-height: 0; margin: 0; padding: 0 0 0 calc(var(--w) * 0.5 - var(--w) * 0.1625); border: 0; border-radius: 0; background: none; color: #98a19d; cursor: pointer; }
.sy-lamp i { flex: none; width: calc(var(--w) * 0.325); aspect-ratio: 1; border-radius: 50%; }
.rm[data-style=place] .sy-lamp button[data-selected] { outline: none; }
.rm[data-style=place] .sy-lamp i { position: relative; }
.rm[data-style=place] .sy-lamp button[data-selected] i::after {
  content: ''; position: absolute; inset: -7px; border-radius: 50%;
  border: 3px solid #f3ecdf; outline: 1px solid #17130e; pointer-events: none;
}
.sy-lamp span { margin-left: calc(var(--w) * 0.17); font: 600 max(var(--px15, 15px), calc(var(--w) * 0.235))/1 var(--head); letter-spacing: 0.03em; }
.sy-lamp .past i { background: radial-gradient(circle at 42% 36%, #eef2f0, #aab3af 58%, #78817e); box-shadow: 0 0 calc(var(--w) * 0.16) rgb(220 232 228 / 0.34); }
.sy-lamp .now i { background: radial-gradient(circle at 42% 36%, #ff9a82, #e23a22 55%, #a81d0e); box-shadow: 0 0 calc(var(--w) * 0.3) calc(var(--w) * 0.06) rgb(235 60 34 / 0.5); }
.sy-lamp .past { color: #b9c1bd; }
.sy-lamp .now { color: #ffb3a2; }
.sy-lamp button:hover:where(:not([data-selection])) span { color: #fff; }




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
.rm-page[data-on=page] .sy-head { display: block; color: var(--ink); font: 600 max(var(--px15, 15px), 1.2em)/1 var(--head); letter-spacing: 0.02em; }
.rm-page[data-on=page] .sy-head span:first-child { margin-right: 1.1em; color: var(--stamp); font-weight: 680; }
.sheet-page .rm-page[data-on=page] .sy-words h2 { margin: 0.16em 0 0.2em; font: 680 2.4em/0.97 var(--head); }
.sheet-page .rm-page[data-on=page] .sy-words .said { line-height: 1.4; }
.sheet-page .rm-page[data-on=page] .sy-words .said + .said { margin-top: 0.33em; }
.sy-words[data-leaf="0"] .said ~ *, .sy-words[data-leaf="0"] ~ *, .sy-words[data-leaf="1"] .said:not(.said ~ .said) { display: none; }
.rm-page[data-on=page] :is(.sy-talk, .sy-rest) { max-width: calc(var(--w) * 0.608 - var(--side)); }
.rm-page[data-on=page] .sy-below { padding: 2px var(--side) 0; max-width: 65%; }
.rm-page[data-on=page] .sy-below button { min-height: 24px; color: var(--stamp); font-size: max(var(--px15, 15px), 0.86em); }
.sy-below .off { visibility: hidden; }

/* The glued print and its large copy: the light of the lamp lies on the picture */
.rm-page[data-on=photo] .sy-glass > button { padding: calc(var(--h) * 0.03) calc(var(--w) * 0.02); text-shadow: none; }
.rm-page[data-on=photo] .sy-show { grid-template-rows: minmax(0, 1fr); }



.rm-page:is([data-on=photo], [data-on=big]) .sy-stage :is(img, pre, .tale-grid) { outline: none; box-shadow: none; filter: contrast(0.92) brightness(1.04); }
.rm-page:is([data-on=photo], [data-on=big]) .sy-stage .px { filter: contrast(0.92) saturate(0.86); }
.rm-page:is([data-on=photo], [data-on=big]) .sy-stage .tale-paper { background: none; }
/* Alpha from Position, 288 x 210 at (1740,540) in 2400 x 960.
   Only the existing ink carrier multiplies the print by paper and shadow. */
.rm[data-room=story][data-style=office] .rm-lay:has(> [data-on=nextpic]),
.rm[data-room=story][data-style=office] .rm-glow::after { mask: var(--fold) 82.386364% 72% / 12% 21.875% no-repeat; }
.rm-page[data-on=nextpic], .sy-corner { pointer-events: none; }
.sy-corner { position: relative; height: 100%; }
.sy-peek { position: absolute; inset: 6.884058% 5.9375%; overflow: hidden; }
.sy-peek > img { position: absolute; max-width: none; max-height: none; }
.sy-peek > img:not([style]) { visibility: hidden; }
.sy-peek .tale-grid { position: absolute; right: 0; bottom: 0; width: 100%; height: 100%; padding: 0; gap: 0;
  grid-template-columns: repeat(9, 1fr); grid-auto-rows: 1fr; background: none; box-shadow: none; }
.sy-peek .tale-grid span { min-width: 0; min-height: 0; color: #17120e; background: none; font-size: 0; box-shadow: inset 0 0 0 0.5px currentColor; }
.sy-peek .tale-grid svg { width: 70%; height: 70%; }
.sy-corner > :is(a, button) { position: absolute; inset: 0 0 0 32%; min-height: 0; margin: 0; padding: 0; border: 0; background: none; pointer-events: auto; }
.sy-corner > :is(a, button) > svg { display: block; width: 100%; height: 100%; }
.sy-corner path { pointer-events: fill; cursor: pointer; }

/* Increase the incident light on the paper, before the ink. */

.rm-page[data-on=big] .sy-board.open { grid-template-rows: minmax(0, 1fr); padding: 0 0 calc(var(--h) * 0.02); }
.rm-page[data-on=big] .sy-stage .tale-decode i { color: var(--ink); }
.rm-page[data-on=bigline] .sy-line { display: grid; place-content: center; height: 100%; font-size: clamp(var(--px15, 15px), calc(var(--h) * 0.42), 22px); line-height: 1.12; }

/* The typed sheet with the finds */
.rm-page[data-on=typed] .sy-sheet { height: 100%; padding: calc(var(--h) * 0.03) calc(var(--w) * 0.035) 0 calc(var(--w) * 0.06); overflow: hidden auto; overscroll-behavior: contain; scrollbar-width: none; }
.sy-sheet.more { mask: linear-gradient(#000 calc(100% - 26px), transparent); }
.sy-sheet > b { display: block; margin-bottom: 0.12em; font: 680 clamp(20px, calc(var(--h) * 0.135), 31px)/1.05 var(--head); }
.rm-page[data-on=typed] .sy-finds { display: block; padding: 0; }
.rm-page[data-on=typed] .sy-finds a { position: relative; display: flex; align-items: center; min-height: max(21px, calc(var(--h) * 0.145)); border-bottom: 1.5px solid var(--lines); font-size: clamp(var(--px14_3, 14.3px), calc(var(--h) * 0.087), 20px); line-height: 1.08; letter-spacing: -0.012em; }
.rm-page[data-on=typed] .sy-finds a::before { content: ''; position: absolute; left: calc(var(--w) * -0.046); top: calc(50% - 0.24em); width: 0.48em; height: 0.48em; border-radius: 50%; background: var(--state, var(--thing)); }
@media (max-width: 1500px) { .rm-page[data-on=typed] .sy-finds a { font-size: 14.6px; min-height: 19px; line-height: 1.04; } .rm-page[data-on=typed] .sy-sheet > b { font-size: 18px; } }
.rm-page[data-on=typed] .sy-finds .thumb { display: none; }
.rm-page[data-on=typed] .sy-finds b { min-width: 0; margin: 0; font-weight: 500; text-wrap: wrap; }

/* The index tabs and the tags before the album */
.rm-page[data-on^=tab] .sy-lamp button { display: grid; place-content: center; width: 100%; padding: 0; color: var(--ink); }
.sy-lamp b { font: 680 max(var(--px17, 17px), calc(var(--h) * 0.66))/1 var(--head); }
.rm-page[data-on^=tab] .sy-lamp button:hover:where(:not([data-selection])) { color: #fff; }

[data-style=office] .sy-key .pl { padding: 0 calc(var(--h) * 0.24); color: var(--ink); font-size: clamp(var(--px15, 15px), calc(var(--h) * 0.43), 28px); line-height: 1.02; }
[data-style=office] .sy-key .pl > span { white-space: normal; text-wrap: balance; }
[data-style=office] .sy-key svg { width: calc(var(--h) * 0.4); height: calc(var(--h) * 0.4); stroke-width: 6; }
[data-style=office] .sy-key.sy-next:has(.sy-play) { display: grid; grid-template-columns: minmax(0, 0.72fr) minmax(0, 1fr); }
[data-style=office] .sy-play { border-right: 2px solid rgb(240 226 200 / 0.26); }
[data-style=office] .sy-play .pl { color: var(--soft); font-size: clamp(var(--px15, 15px), calc(var(--h) * 0.4), 23px); }
[data-style=office] .sy-play .sy-sign, [data-style=office] .sy-play .sy-sign svg { width: calc(var(--h) * 0.36); height: calc(var(--h) * 0.36); }
[data-style=office] .sy-play .pl > span { justify-content: start; text-align: left; }
[data-style=office] .sy-next > .pl b { text-align: right; }
[data-style=office] .sy-prev .pl b { text-align: left; }
/* The messages begin on a page of their own, so that no message is cut under the text. */
.rm-page[data-on=page] :is(.sy-talk, .sy-rest):not(:empty) { box-sizing: border-box; min-height: var(--screen); margin: var(--left) 0 0; padding: 8px 0 36px; border-top: 0; }
.rm-page[data-on=page] .sy-rest > * { padding-top: 0; border-top: 0; }
.rm-page[data-on=page] .sy-talk .msg { font-size: max(15.4px, 0.95em); line-height: 1.36; }
.rm-page[data-on=page] .sy-talk .msg :is(.at, .channel, .note, .acts a, .acts button) { font-size: max(15.4px, 0.84em); }
.sheet-page .rm-page[data-on=page] .sy-about { padding-bottom: 0; font-size: max(var(--px13_4, 13.4px), 0.9em); }
.rm-page[data-on=page] .sy-rest .tale-end { padding-bottom: 0; font-size: max(var(--px13_4, 13.4px), 0.95em); }

.sy-roll[data-intro="0"] > :is(.sy-finds,.sy-rest,.sy-talk),
.sy-roll[data-intro="1"] > .sy-words {display:none}
.sy-roll[data-intro] + .sy-below {display:flex;align-items:center}
.sy-roll[data-intro] + .sy-below button {min-height:44px;font-size:clamp(var(--px16, 16px),1.15vw,23px)}
.sheet-page .sy-roll[data-intro="0"] .sy-words .said {line-height:1.35;text-wrap:pretty}
.sheet-page .sy-roll[data-intro="0"] .sy-words h2 {font-size:2.28em;margin-block:.13em .25em}
.sy-roll[data-intro="0"] .sy-words {padding:0}
.sy-roll[data-intro="1"] {
 display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(2,calc(50% - 8px));
 gap:12px 18px;padding-inline:4%;align-items:stretch;
}
.sy-roll[data-intro="1"] .sy-finds {display:contents}
.sy-roll[data-intro="1"] .sy-finds a {
 display:grid;grid-template-rows:minmax(0,1fr) auto;min-height:0; font:650 21px/1.08 var(--head);
}
.sy-roll[data-intro="1"] .sy-finds b {font:inherit}
.sy-roll[data-intro="1"] .sy-finds .thumb {height:100%; min-height:0;box-sizing:border-box}
.sy-roll[data-intro="1"] :is(.sy-talk,.sy-rest):empty {display:none}
.sy-roll[data-intro="1"] .sy-rest {align-self:center}
.sheet-page .sy-roll[data-intro="1"] .sy-rest .sy-about {padding:0;border:0;font-size:20px;line-height:1.24;color:var(--ink)}
@media (max-height:919px), (max-width:1639px) {
 .sy-roll[data-intro="1"] .sy-finds a {font-size:var(--px17, 17px)}
 .sheet-page .sy-roll[data-intro="1"] .sy-rest .sy-about {font-size:var(--px16, 16px)}
}

.sy-roll[data-intro="1"]:has(.sy-finds > a:nth-child(4):last-child, .sy-finds > a:nth-child(2):last-child) {
 grid-template-columns:repeat(2,minmax(0,1fr));
}

.sheet-page .sy-roll[data-intro="1"] .tale-end {margin:0;padding:0;border:0;gap:6px 8px;font-size:var(--px15, 15px);line-height:1.24}
.sheet-page .sy-roll[data-intro="1"] .tale-end > a {font-size:var(--px15, 15px)}
.sheet-page .sy-roll[data-intro="1"] .tale-end > :is(.solid,.quiet) {min-height:38px;padding:0 9px}
.rm-page[data-on=page] .sy-talk > .msg:not(.sy-away) { padding-top: 0; margin-top: 0; }
.rm-page[data-on=page] .sy-talk .msg .body { font-size: 1em; line-height: 1.3; }
.sy-away.sy-away { display: none; }
.rm-page[data-on=page] .sy-roll { overflow: hidden; }

.rm-page .sy-glass:has(.sy-document) { box-sizing: border-box; padding: 2% 3% 5%; }
}`;$e("story-room",aa);var lt="large",Ba=15,Oa=.0268,dt=.036,et=13.4,tt=[2400,960],ja=[1800,180,400,580],at=24,ct=()=>!ea()&&innerWidth>innerHeight&&Qt("story"),P=(e,a={})=>n("div",{class:e,...a}),z=P("sy-words",{"aria-live":"polite"}),q=P("sy-finds",{role:"group"}),Q=P("sy-talk"),re=P("sy-rest"),m=P("sy-roll"),ht=P("sy-below"),L=P("sy-board"),xe=P("sy-large"),Pe=P("sy-line"),gt=P("sy-corner"),be=P("sy-glass"),Y=P("sy-sheet"),de=Object.fromEntries(["back","play","prev","next"].map(e=>[e,P(`sy-key sy-${e}`)])),mt=h.map(()=>P("sy-lamp")),H=null,R=null,N=null,u=0,k=!1,rt="",da=null,pa=[],pt=0,X=!1,b=!1,we=e=>i(`tour.${h[e]}.when`),j=e=>i(`tour.${h[e]}`),De=e=>({game:["The digit pairs to the right of the 4 spell MANUNKIND.","Пары цифр справа от цифры 4 дают MANUNKIND.","Cifferparrene til højre for 4-tallet giver MANUNKIND."],printer:["The sheet shows the 32 long PC strings. The other nine are short.","На листе 32 длинные строки принтера на ПК. Остальные девять строк короткие.","Arket viser de 32 lange linjer fra pc-printeren. De andre ni er korte."],website:["The acorn and 41. Blue marks a dash, red a slash and orange a dot.","Жёлудь и число 41. Синий обозначает тире, красный косую черту, оранжевый точку.","Agernet og tallet 41. Blå viser en streg, rød en skråstreg og orange en prik."],transmission:["The planet is 48 pixels wide and 48 high. The colours make the six dark shades visible.","Планета размером 48 на 48 пикселей. Цвета помогают различить шесть почти чёрных оттенков.","Planeten måler 48 gange 48 pixels. Farverne gør de seks mørke nuancer synlige."],stickers:["Sticker 059 has a slash.","На стикере 059 косая черта.","Klistermærke 059 har en skråstreg."],android:["One acorn lies on the printer. The other lies beside the crumpled paper.","Один жёлудь лежит на принтере. Второй лежит рядом со смятым листом.","Det ene agern ligger på printeren. Det andet ligger ved siden af det krøllede papir."]})[h[e]]?.[["en","ru","da"].indexOf(le())]||v(i(`tour.${h[e]}.alt`)),Fa=(e,a=k)=>a?`${h[e]}.${lt}`:h[e];function F(e,a=k,t=!0){e<0||e>=h.length||e===u&&a===k||(u=e,k=a,R.turn(Fa(e),t),ya())}var Re=e=>(D(),F(u+e));function D(){clearTimeout(pt),X&&(X=!1,ut())}function Ua(){X=!0,u===h.length-1&&F(0),ca()}function ca(){clearTimeout(pt),ut(),pt=setTimeout(()=>{if(!X||!H.root.isConnected)return void(X=!1);if(F(u+1,k,!1),u===h.length-1)return D();ca()},N.stay)}function ft(e,a){let t=N.things(h[e]),o=n("div",{class:`sy-stage sy-${h[e]}${a?" tiny":""}`},a?t[0].matches(".tale-big")?t[0].firstElementChild:t[0]:t);if(h[e]==="row"&&N.fillRow(o),h[e]==="printer"){let s=o.querySelector(".tale-paper"),l=s.textContent.split(`
`);a?s.textContent=l.slice(0,10).join(`
`)+`
…`:s.replaceChildren(...[0,16].map(d=>n("span",{},l.slice(d,d+16).join(`
`))))}return a&&h[e]==="shutdown"&&o.replaceChildren(n("pre",{class:"sy-command","data-raw":""},`[terminate emergency TERMINAL41]
[confirm(input)]
[/y/].[/n/]`)),h[e]==="android"&&!a&&yt(o),o}function yt(e){let a=R.finds?.at.get("new_1"),t=e.querySelector("img");if(!a?.picture||!t)return;let[o,s]=a.size;t.src=fe(a.picture+"-large"),t.alt=De(u),t.width=o,t.height=s,t.style.setProperty("--ratio",o/s),t.style.setProperty("--wide",o+"px")}function Ka(){let e=u,a=h[e],t=n("span",{},i("tour.count",{n:e+1,all:h.length})),o=n("span",{},we(e)),s=n("h2",{id:"page-title",tabIndex:-1},j(e));z.replaceChildren(...b?[n("i",{class:"sy-free","aria-hidden":"true"})]:[],n("p",{class:"sy-head"},t,o),s,...i(`tour.${a}.text`).split(`
`).map(l=>n("p",{class:"said"},l)),...[!b&&N.huntLine(a),N.sounds(a)].filter(Boolean)),b||z.querySelector(".said")?.before(...z.querySelectorAll(".sd-row")),re.replaceChildren(...[e===h.length-1&&N.end(),!e&&n("p",{class:"sy-about"},n("b",{},i("tour.title"))," ",i(b?"tour.about.sheet":"tour.about"))].filter(Boolean)),xe.replaceChildren(k?ft(e):""),Pe.replaceChildren(...k?Lt(De(e)):[]),m.scrollTop=0,S=!b&&history.state?.storyLeaf===a?1:0,ga()}var qe,nt;function ha(){if(qe?.destroy(),nt?.destroy(),k||!R.finds)return;let e=[...q.querySelectorAll("a[data-find], a[data-event]")].map(p=>({id:p.dataset.find||p.dataset.event,node:p}));if(!e.length)return;let a=u,t=n("button",{type:"button",class:"sy-document",title:i("picture.enlarge")}),o=n("button",{type:"button",class:"sy-whole","data-keep":"story-thing",title:De(u),onclick:()=>(D(),F(a,!0))},{en:"Open chapter illustration",ru:"Открыть иллюстрацию главы",da:"Vis kapitlets illustration"}[le()]," ›"),s=be.querySelector(".sy-document img");s&&t.append(s),be.replaceChildren(t,o);let l=new Map,d=p=>{if(l.has(p))return l.get(p);let x=e.find(ce=>ce.id===p)?.node,M=R.finds.at.get(p),E=M?.picture?Jt(M):{src:x?.querySelector("img")?.src,name:x?.textContent},J=M?qt(M.from):p.slice(1,8).replace("_","-"),G={img:E.src&&n("img",{src:E.src,alt:E.name,draggable:!1,decoding:"async"}),image:E,date:J,name:x?.querySelector("b")?.textContent||E.name};return l.set(p,G),G},w=0;async function _(p,x){let M=++w,{img:E,date:J,name:ie}=d(p);if(E&&await E.decode().catch(()=>{}),!x()||M!==w||a!==u||k)return;let G=[J,ie].filter(Boolean).join(" · ");delete t.dataset.chapter,t.dataset.find=p,t.setAttribute("aria-label",G),t.replaceChildren(...E?.naturalWidth?[E]:[],n("span",{},G))}let C=history.state?.storyRow;qe=Xe({rows:e,initial:C?.chapter===a?C.id:void 0,frame:t,preview:_,preload:d,enlarge(p){if(t.dataset.chapter!=null){D(),F(Number(t.dataset.chapter),!0);return}let{image:x,img:M}=d(p);x.src&&(!M.complete||M.naturalWidth)?ze([x],0,n):e.find(E=>E.id===p)?.node.click()}});for(let{id:p,node:x}of e)x.addEventListener("click",()=>{history.replaceState({...history.state,storyRow:{chapter:a,id:p}},"")},!0);nt=Xe({rows:mt.map((p,x)=>({id:x,node:p.firstElementChild})),initial:a,preview(p){if(p===a){t.dataset.chapter!=null&&qe.restore(qe.id),delete t.dataset.chapter;return}++w,delete t.dataset.find,t.dataset.chapter=p,t.setAttribute("aria-label",v(j(p))),t.replaceChildren(ft(p,!0),n("span",{},we(p)," · ",j(p)))}});for(let{node:p}of e){let x=()=>nt.select(a);p.addEventListener("pointerenter",M=>{M.pointerType!=="touch"&&x()}),p.addEventListener("focus",x),p.addEventListener("click",x,!0)}}function Wa(){let e=u;be.replaceChildren(k?n("button",{type:"button",class:"sy-name","data-keep":"story-thing",title:i("story.chapter"),onclick:()=>F(e,!1)},n("b",{},j(e)),n("span",{},we(e)),n("small",{},"‹ ",i("story.chapter"))):n("button",{type:"button",class:"sy-show","data-keep":"story-thing",title:i("story.large"),"aria-label":`${v(i("story.large"))}: ${De(e)}`,onclick:()=>(D(),F(e,!0))},ft(e,!0),!b&&n("span",{},i(`story.thing.${h[e]}`))))}var Ya=[[1579.3,482.4],[1926.1,482.4],[2003.4,735.6],[1619.7,735.6]],Ja={printer:[fe("printer"),214,123,28],terminal:[fe("emails"),267,110,62],website:[U.printer,146,18,24],transmission:[U.transmission,128,42,38],stickers:[se["sticker-59"],125,39,10],shutdown:[fe("terminate_yes"),207,39,22],life:[U["story-life"],110,0,5],android:[U["story-android"],212,82,31],flow:[U["use-map"],480,329,106]};function Ga(e){let a=P("sy-peek",{"aria-hidden":"true",inert:!0});if(e==="row")a.append(N.things(e)[0]),N.fillRow(a);else{let[t,o,s,l]=Ja[e],d=n("img",{alt:"",draggable:!1,"data-cm-kind":"print",onload(){let w=o*this.naturalHeight/this.naturalWidth;Object.assign(this.style,{width:`${100*o/141}%`,height:`${100*w/119}%`,right:`${-100*s/141}%`,bottom:`${-100*l/119}%`})},src:t});a.append(d)}return a}function Va(){let e=u+1,a=e===h.length,t=a?v(i("story.end")):v(i("story.next",{name:j(e)})),o={"data-keep":"story-corner","aria-label":t,title:t},s=a?n("a",{...o,href:"#view=flow"}):n("button",{...o,type:"button",onclick:()=>Re(1)});s.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M28 4 L99 18 L100 100 H4 Q17 94 18 83Z" fill="transparent"/></svg>',gt.replaceChildren(Ga(a?"flow":h[e]),s)}function Xa(){let e=u===h.length-1,a=(l,d)=>v(i(l,{name:j(d)}));de.back.replaceChildren(k?Ze(()=>(D(),F(u,!1)),i("story.chapter")):Ze("#view=flow",i("view.flow")));let t=(u||h.length)-1,o=()=>u?Re(-1):(D(),F(t));de.prev.replaceChildren(b?ue("story-back",o,Ie("prev"),n("b",{},j(t))):Xt("story-back",a("story.back",t),o,"prev"));let s=e?ue("story-next","#view=flow",n("b",{},i("story.end")),Ie("next")):ue("story-next",()=>Re(1),n("small",{},v(i("story.next",{name:""})).trim())," ",n("b",{},j(u+1)),Ie("next"));b&&(s.querySelector("small")?.remove(),s.setAttribute("aria-label",e?v(i("story.end")):a("story.next",u+1))),de.next.replaceChildren(...b?[de.play,s]:[s]),mt.forEach((l,d)=>l.replaceChildren(n("button",{type:"button",class:d===u?"now":d<u?"past":"","data-keep":`story-lamp-${d}`,"aria-current":d===u?"step":null,"aria-label":`${d+1}${b?".":` ${O[d].day.slice(0,4)}:`} ${v(j(d))}, ${v(we(d))}`,title:`${d+1}. ${v(j(d))}, ${v(we(d))}`,onclick:()=>(D(),F(d))},b?n("b",{},String(d+1)):[n("i",{"aria-hidden":"true"}),n("span",{},n("b",{},String(d+1)),O[d].day.slice(0,4))])))}function ut(){let e=ue("story-play",()=>X?D():Ua(),n("i",{class:"sy-sign","aria-hidden":"true"}),i(X?"story.pause":"story.play"));e.querySelector(".sy-sign").innerHTML=N.sign(X?"pause":"play"),X&&e.append(n("i",{class:"sy-run","aria-hidden":"true",style:`--stay:${N.stay}ms`})),fa(()=>de.play.replaceChildren(e))}function ga(){let e=u,a=R.finds?N.finds(h[e],e,R.finds):[],t=`${h[e]} ${a.length}`;q.setAttribute("aria-label",v(i("story.ground")));let o=b&&N.huntLine(h[e]);q.replaceChildren(...o?[o,...a]:a),R.finds&&requestAnimationFrame(ke),h[e]==="android"&&k&&yt(xe),da=R.finds,Q.replaceChildren(),ra(),R.finds&&N.said(h[e],R).then(s=>t.startsWith(`${h[u]} `)&&(Q.replaceChildren(...s),b&&ra(),ke()))}function ra(){let e=b?Q:q,a=b&&re.childElementCount;ht.replaceChildren(b||e.childElementCount?n("button",{type:"button","data-keep":"story-below",onclick:()=>{let t=ma();if(t.by)return ae.step(t.by),void ae.on();if(t.leaf!==void 0&&t.leaf!==S)return Le(t.leaf);m.scrollTo({top:t.top,behavior:K()?"instant":"smooth"})}},n("span",{}),n("i",{"aria-hidden":"true"})):""),pa=[e.childElementCount&&{node:e,name:i(b?"story.below.talk":"story.below",{n:e.childElementCount})},a&&!e.childElementCount&&{node:re,name:i(u?"story.below.more":"story.below.on")}].filter(Boolean),ve()}function ma(){let{scrollTop:e,clientHeight:a,scrollHeight:t}=m,o=z.offsetHeight-a,s={top:0,leaf:0,name:i("story.above")},[l]=pa;return b?W.length>S+1?{top:0,leaf:S+1,name:Za(W[S+1])}:s:m.hasAttribute("data-intro")?S?s:{top:0,leaf:1,name:i("story.below.on")}:Ne&&!S?{top:0,leaf:1,name:i("story.below.on")}:b?o>4&&e<o-4?{top:o+10,name:i("story.below.on")}:l&&e<Math.min(l.node.offsetTop-12,t-a)-4?{top:l.node.offsetTop-12,name:l.name}:s:ae?.has(1)?{by:1,top:1,name:l&&ae.ahead(l.node)?l.name:i("story.below.on")}:ae?.has(-1)?{by:1-ae.size,top:0,name:i("story.above")}:{top:0,name:i("story.above")}}function ve(){let e=ht.querySelector("button");if(m.classList.toggle("down",m.scrollTop>4),!e)return;let{top:a,name:t,leaf:o}=ma(),s=!a&&!o;e.classList.toggle("up",s),e.classList.toggle("off",s&&!S&&m.scrollTop<=4),e.firstChild.textContent=v(t)}var xt=()=>Y.classList.toggle("more",Y.scrollTop+Y.clientHeight<Y.scrollHeight-2),ot=[60,130],it=64,na=0,Ne=!1,S=0,ae=null,W=[],Qa=e=>{let a=0,t=e;for(;t&&t!==m&&m.contains(t);t=t.offsetParent)a+=t.offsetTop;return t===m?a:a-m.offsetTop},Za=([e])=>Q.contains(e)?i("story.below.talk",{n:Q.childElementCount}):re.contains(e)?i(u?"story.below.more":"story.below.on"):i("story.below.on");function er(){let e=[...z.querySelectorAll(":scope > :not(.sy-free, .sy-head, h2)"),...Q.children,...re.children],a=w=>e.forEach(_=>_.classList.toggle("sy-away",!w.includes(_))),t=w=>(a(w),Qa(w.at(-1))+w.at(-1).offsetHeight<=m.clientHeight);m.style.setProperty("--deep",`${m.clientHeight}px`);let o=innerWidth>=1200?18:15,s=Math.max(o,Math.round(L.clientWidth*dt)),l=null;for(let w=s;w>=o;w--){L.style.setProperty("--letter",`${w}px`);let _=[[]],C=!0;for(let p of e)t([..._.at(-1),p])?_.at(-1).push(p):_.at(-1).length?(_.push([p]),C=t([p])&&C):(_.at(-1).push(p),C=!1);if((!l||C&&!l.whole||C===l.whole&&_.length<l.all.length&&w>s*.8)&&(l={all:_,letter:w,whole:C}),l.whole&&w<s*.8)break}L.style.setProperty("--letter",`${l.letter}px`),W=l.all,S=Math.min(S,W.length-1),a(W[S]);let d=l.letter;for(;!l.whole&&!t(W[S])&&d>14;)L.style.setProperty("--letter",`${--d}px`);m.dataset.leaves=W.length,m.toggleAttribute("data-over",!l.whole&&!t(W[S])),m.scrollTop=0,ve(),xt()}function Le(e){m.hasAttribute("data-intro")&&history.replaceState({...history.state,storyLeaf:e?h[u]:null},""),S=e,m.scrollTop=0,ke(),K()||z.animate([{opacity:0},{opacity:1}],{duration:320,easing:"ease-out"})}function ke(){if(k||!m.clientHeight)return;if(b)return er();ae||=Vt(m,{bare:!0,on:()=>ve()});let e=b?et:innerWidth>=1700?20:17,a=C=>(Ne=C,C?z.dataset.leaf=S:delete z.dataset.leaf);a(!1),m.removeAttribute("data-intro");let t=Math.max(e,Math.round(L.clientWidth*(b?dt:Oa))),o=!b&&q.childElementCount?ot[0]+it:14,s=()=>(L.style.setProperty("--letter",`${t}px`),z.offsetHeight<=m.clientHeight-o);for(m.style.setProperty("--deep",`${m.clientHeight}px`);!s()&&t>e;)t=Math.max(e,t-1);if(b&&!s()){for(a(!0),t=Math.max(Ba,Math.round(L.clientWidth*dt));!s()&&t>et;)t=Math.max(et,t-1);s()||m.style.setProperty("--deep",`${z.offsetHeight}px`)}m.style.setProperty("--screen",`${m.clientHeight}px`),m.style.setProperty("--left",`${Math.max(0,m.clientHeight-z.offsetHeight)}px`);let l=m.clientHeight-z.offsetHeight-it,d=l>=ot[0];q.style.marginTop=b||d?"":`${Math.max(0,l+it)}px`,q.style.setProperty("--tall",`${d?Math.min(l,ot[1]):96}px`);let w=q.childElementCount,_=!b&&w&&z.offsetHeight+q.offsetHeight>m.clientHeight;if(_&&(q.style.marginTop=Math.max(0,m.clientHeight-z.offsetHeight)+"px"),!b&&w&&(!u||_)&&w+re.childElementCount<=6&&!Q.childElementCount){if(q.style.marginTop="",Ne=!0,m.dataset.intro=S,!S)for(t=Math.min(34,Math.round(L.clientWidth/28));L.style.setProperty("--letter",t+"px"),!(Math.ceil(z.getBoundingClientRect().height)<=Math.floor(m.getBoundingClientRect().height)-4&&m.scrollHeight<=m.clientHeight||t<=e);)t--;m.scrollTop=0}ae.measure(),ve(),xt()}function fa(e){let a=H.root.contains(document.activeElement)&&document.activeElement.closest("[data-keep]")?.dataset.keep,t=document.activeElement?.matches(":focus-visible");e(),a&&!H.root.contains(document.activeElement)&&(H.root.querySelector(`[data-keep="${a}"]:not(:disabled)`)||L.querySelector("#page-title")||H.root.querySelector("[data-keep=story-thing], [data-keep=plate-back]"))?.focus({preventScroll:!0,focusVisible:t})}function ya(){let e=`${h[u]} ${k} ${v(j(u))}`;if(e===rt){da!==R.finds&&!k&&(ga(),ha()),k&&h[u]==="android"&&yt(xe);return}let a=rt;if(rt=e,fa(()=>{H.lay(xa),ua()}),ke(),a&&!K())for(let t of[z,q,Q,re,xe,Pe,be,gt])t.animate([{opacity:0},{opacity:1}],{duration:420,easing:"ease-out"});Ae({chapter:h[u],step:void 0})}function ua(){Ka(),Wa(),Xa(),ha(),ut(),b&&Va(),tr()}var st=["open","tabs","redopen"].map(e=>Object.assign(new Image,{className:`sy-${e}`,alt:"",draggable:!1}));function tr(){let{glow:e,root:a,raw:t}=H,[o,s,l,d]=ja;if(a.toggleAttribute("data-open",k),e.replaceChildren(...b?st:[]),!b)return;for(let x of st)x.src||=se[`office-story-${x.className.slice(3)}-dark`];let w=h.map((x,M)=>t(`tab${M+1}`)),[,[_]]=w[u],[C]=w[u],p=w[u+1]?.[0][1]??w[u][2][1]+at;for(let x of st.slice(1))Object.assign(x.style,{left:`${o/tt[0]*100}%`,top:`${s/tt[1]*100}%`,width:`${l/tt[0]*100}%`,clipPath:`inset(${(C[1]-1-s)/d*100}% ${(o+l-_-at)/l*100}% ${(s+d-p+1)/d*100}% ${(C[0]-at-o)/l*100}%)`})}function xa({has:e}){let a=e("typed"),t=e("bigline");return b!==a&&(b=a,ua()),Y.replaceChildren(...a?[n("b",{},i("story.ground")),q]:[]),m.replaceChildren(z,...a?[]:[q],Q,re),L.replaceChildren(...k?[xe,...t?[]:[Pe]]:[m,ht]),L.classList.toggle("open",k),[{on:k?["big","board"]:["board","page"],node:L},k&&t&&{on:["bigline"],node:Pe},!(k&&e("big"))&&{on:["screen","photo"],node:be},a&&!k&&{on:["typed"],node:Y},!k&&{on:["nextpic"],node:gt,quad:Ya},...mt.map((o,s)=>({on:[`light_${s+1}`,`tab${s+1}`],node:o})),...Object.entries(de).map(([o,s])=>({on:[o],node:s}))].filter(Boolean)}function ar(){H=Zt("story",{box:document.getElementById("page"),lay:xa});let{root:e}=H;e.style.setProperty("--fold",`url("${U["story-fold"]}")`),e.addEventListener("click",t=>{let o=t.target.closest("a[data-find]");if(o&&!(t.ctrlKey||t.metaKey||t.shiftKey))return t.preventDefault(),D(),R.pick(o.dataset.find);k&&!t.composedPath().some(s=>s.matches?.(".rm-page"))&&(D(),F(u,!1))}),e.addEventListener("wheel",t=>{if(D(),!k&&S&&m.hasAttribute("data-intro")&&!t.ctrlKey&&t.deltaY<0)return Le(0);if(!k&&Ne&&!S&&!t.ctrlKey&&t.deltaY>0)return Le(1);!k&&!t.ctrlKey&&!m.contains(t.target)&&!(Y.contains(t.target)&&Y.scrollHeight>Y.clientHeight+1)&&(m.scrollTop+=t.deltaY)},{passive:!0}),m.addEventListener("scroll",ve,{passive:!0}),Y.addEventListener("scroll",xt,{passive:!0});let a=new ResizeObserver(ke);for(let t of[m,z,q])a.observe(t);document.addEventListener("keydown",t=>{let o={ArrowLeft:-1,ArrowRight:1}[t.key];!o||!e.isConnected||t.altKey||t.ctrlKey||t.metaKey||document.querySelector("dialog[open]")||t.target.closest?.("input, textarea, select, #card, #bar")||(t.preventDefault(),Re(o))})}function ba(e,a){R=e,N=a,H||ar();let t=String(R.at||"");return(ye(t)!==u||t.endsWith(`.${lt}`)!==k)&&D(),u=ye(t),k=t.endsWith(`.${lt}`),ya(),H.root}var wa=()=>document.body.dataset.view==="story"&&document.getElementById("page").dataset.page==="story"&&!!H?.root.isConnected!==ct()&&ta("story");Gt(wa);addEventListener("resize",wa);m.addEventListener("wheel",e=>{if(!b||e.ctrlKey||W.length<2)return;e.preventDefault();let a=S+Math.sign(e.deltaY);a<0||a>=W.length||e.timeStamp-na<260||(na=e.timeStamp,Le(a))},{passive:!1});var He={strings:["-------------------------/-///-/","----------------------//-//----/","------------////-----//-///-----","---------//-/////////-///-------","--------/----/-////-////--////-/","--------//--//////-/////-/-//---","--------//-//-//-----//-/-//----","--------///-/-///-///--////----/","--------////-//--//-////-------/","------/----/-----///--//-///-/-/","------/---/------/-//////-/-//--","-----/--/------/-----//./-./..--","----.-//////////-------/-/-//--/","----/--/------/----...///.//.--/","---.-///../---////-..--/-/--/---","---/-/.-----/----.-/..--/.--.--/","---//-.----/----.-/--.--/----.--","--.....-.--.-.--------/.--.---.-","--./-...//--.--/.--..//-/.-.-.-/","-.-.././----..----./.--.--...--/","-...//..----.---..//.--.-..-----","/----------------------///------","/---------////-///--//-///-----/","/--------/////--//-////-/////--/","/-------/-//---//-///////-------","/------/----/---///-//--////-/--","/----..-//////---------///--/---","/----/---/------/---/////////--/","/---/-/------/------.---/.-...--","/---//----//-..-///-----.------/","/--/----.-/-----..-...//..--..-/","/--/.-......--.------//....-----"],facility:["[Draw schem][Facility][89B(7hg553)]","+----------------------------------------------------+","|                                                    |","|                     /''''''''/'   /''''/'          |","|                    /        / '  /    / '          |","|                   /        /  '  '''''' /          |","|                   ''''''''''  '  '____'/           |","|     /'''''''/'    '        '  /     U              |","|    /       / '____'        ' / ____ U ________     |","|    ''''''''' --,  '________'/       H         /9 / |","|    '_______'/  /       U            U        /8 /  |","|        /      /    /'''U''''/'    /'U''/'   /7 /   |","|       /      /    /    -   / '   /  - / '  /6 /    |","|      /      '-----'''''''''' /---'''''' / /5 /     |","|     /             '________'/    '____'/ /4 /      |","|    /                                    /3 /       |","|   /                                    /2 /        |","|  /____________________________________/1 /         |","|                                         /          |","| '--------------------------------------'           |","+All schem [Facility 89B(7hg553)]+-------------------+"],macos:["---- -------- -- ------------","------ --.---- ------- --.------ ---- ----.-",".---- ---- --- ------- -- --- ----------","-- --- - ----- -- ..-- --- ---- -.-- -----","- --.-- -- ---.","---- - -----------.-- ------ ------","-- - .--- -------- ---- ----- ----- --","-.-- ------ ------ -.- -.-- ------ ----.--","----------------- -- .------ ----","-- -- --------","---- -..- .--- -----..- --.-------","--- .----- .--- ----- --- ----.-- --- .---- ----","------. -- --- -------","---- -------- -- . ------.---- -.------","- -------- ---- .- --- -----.- ------- - ----","--- -----..-- ----- --- ----------"]};var va=await zt({"tour.game.when":["June and July 2016","Июнь и июль 2016"],"tour.game.text":[`INSIDE came out on 29 June 2016, and two weeks later players were already reading the laboratory windows. The glass carries pairs of digits: the first is a column in a table of letters, the second is a row.
The windows gave PITY THIS, BUSY MONSTER and MANUNKIND. That is how a poem by E. E. Cummings begins.`,`INSIDE вышла 29 июня 2016 года, а через две недели игроки уже читали окна лаборатории. На стёклах написаны пары цифр: первая указывает столбец в таблице букв, вторая строку.
Из окон сложилось PITY THIS, BUSY MONSTER и MANUNKIND. Так начинается стихотворение Э. Э. Каммингса.`],"tour.game.alt":["The window with the large 4: under it are the digit pairs 33-11-43-15-43 and 13-42-43-41","Окно с большой цифрой 4, под ней пары цифр 33-11-43-15-43 и 13-42-43-41"],"tour.printer.when":["July 2016 to February 2017","С июля 2016 по февраль 2017"],"tour.printer.text":[`At the end of July i_hate_drm asked on Steam what the printer in the laboratory prints. The same day Atøm found its symbols in the game files, and a video by Talhante showed the sheets.
By February 2017 the PC list was complete: 41 different strings of dots, dashes and slashes. There was nothing to read them with yet.`,`В конце июля в теме Steam появился вопрос от i_hate_drm: что печатает принтер в лаборатории? В тот же день его знаки нашлись в файлах игры (находка Atøm), а на видео Talhante стали видны сами листы.
К февралю 2017 года список для ПК был полным: 41 разная строка из точек, тире и косых черт. Прочитать их пока было нечем.`],"tour.printer.alt":["A patient at the printer. The lines on the right follow the source text.","Пациент у принтера. Строки справа набраны по источнику."],"tour.terminal.when":["June 2018","Июнь 2018"],"tour.terminal.text":[`On 4 June 2018 TranceFormation noticed a small printer button on playdead.com. The site replied with a strange page, and people who left an address got an email of zeros and ones from Anthony T. Setrinamairé.
A search for that name led to a YouTube stream, and the title of the stream led to terminal41.link: an old terminal with a log of break-in attempts and a drawing of facility 89B.`,`4 июня 2018 года на playdead.com заметили маленькую кнопку с принтером (находка TranceFormation). Сайт отвечал странной страницей, а тем, кто оставил адрес, приходило письмо из нулей и единиц от Anthony T. Setrinamairé.
По этому имени нашли трансляцию на YouTube, а по её названию сайт terminal41.link. Он выглядел как старый терминал: журнал попыток взлома и чертёж объекта 89B.`],"tour.terminal.alt":["The drawing of facility 89B from terminal41.link, made of typed characters","Чертёж объекта 89B с terminal41.link, набранный знаками"],"tour.transmission.when":["13 to 17 April 2019","С 13 по 17 апреля 2019"],"tour.transmission.text":[`The third word was simply guessed: LIFEDETECTED. The site gave out a drawing with a voice hidden in its transparent layer, and the voice named a page with a huge picture that looked like noise.
Six almost black colours in it showed a planet and an address. The page there asked to confirm a shutdown and started a countdown. On 17 April only [all systems hibernating] was left on terminal41.link.`,`Третье слово просто угадали: LIFEDETECTED. Сайт отдал рисунок с голосом в прозрачном слое, а голос назвал страницу с огромной картинкой, похожей на помехи.
Шесть почти чёрных цветов показали в ней планету и адрес. Страница по этому адресу просила подтвердить отключение и запустила обратный отсчёт. 17 апреля на terminal41.link осталась только надпись [all systems hibernating].`],"tour.transmission.alt":["The planet of 48 by 48 squares that was hidden in the noise","Планета из 48 на 48 клеток, спрятанная в шуме"],"tour.shutdown.when":["21 April 2020","21 апреля 2020"],"tour.shutdown.text":[`Panda found the full address in an open file list on terminal41.link, and Santi recognised it from the stickers. The pages behind it led to one question with two answers, y and n: shut the terminal down, yes or no?
aperson1 posted the link with the answer y in the chat. Seven hours later the site showed only “Not Found”.`,`Полный адрес нашёлся в открытом списке файлов на terminal41.link (находка Panda). То, что это адрес со стикеров, стало ясно благодаря Santi. Страницы за ним вели к одному вопросу с двумя ответами, y и n: отключить терминал, да или нет?
В чате появилась ссылка с ответом y от aperson1. Через семь часов вместо сайта осталась надпись «Not Found».`],"tour.shutdown.alt":["Photo of a screen: terminal41.link asks to confirm the shutdown with y or n","Фото экрана: terminal41.link просит подтвердить отключение, y или n"],"tour.stickers.when":["December 2019 to March 2020","С декабря 2019 по март 2020"],"tour.stickers.text":[`In December the first owners opened their Collector’s Editions. The wrapping of the game is sealed with a white sticker: a number, a symbol (a slash, a dash or a dot) and a faint piece of a picture.
There turned out to be nine different pieces. The last one was found in March, and together they showed a printer and characters that looked like an address.`,`В декабре первые владельцы открыли коллекционные издания. Упаковку игры скрепляет белый стикер. На нём номер, знак (косая черта, тире или точка) и едва заметный фрагмент картинки.
Разных фрагментов оказалось девять. Последний нашёлся в марте, и вместе они показали принтер и знаки, похожие на адрес.`],"tour.stickers.alt":["Sticker 059 with a slash on the wrapping of the game","Стикер 059 с косой чертой на упаковке игры"],"tour.android.when":["2026","2026"],"tour.android.text":[`In spring 2026, a sound in the game files revealed a picture of a person in a spacesuit at a cliff.
INSIDE came to Android on 20 November.
On 24 November Kappa showed two acorns, one on the taped printer and one under it.
Both use the model Acorn43.
What does 43 mean?
Do the sticker symbols form a message?`,`Весной 2026 года в звуке из файлов игры нашли рисунок: человек в скафандре у края обрыва.
20 ноября INSIDE вышла на Android.
24 ноября Kappa показал два жёлудя.
Один лежит на заклеенном принтере, другой под ним.
Что значит число 43 в имени общей модели Acorn43?
Есть ли послание в ряду знаков на стикерах?`],"tour.android.alt":["The printer in the Android version: red tape over the slot for paper and an acorn on top","Принтер в версии для Android: щель для бумаги заклеена красной лентой, сверху лежит жёлудь"],"tour.website.when":["July 2018","Июль 2018"],"tour.website.text":[`On 1 July playdead.com accepted MULTIPLEPROBESDISPATCHED from the iPhone printer.
Six days later it accepted NEWPLANETDISCOVERED, hidden in the Xbox strings in Braille.
Each time the site returned a picture with a coloured stripe.
The PC strings formed an acorn marked 41.
In June 2021, player 4987372 and Pitch Bright showed how the dots gave LIFEDETECTED.`,`1 июля сайт playdead.com принял слово MULTIPLEPROBESDISPATCHED с принтера на iPhone.
Через шесть дней подошло NEWPLANETDISCOVERED, записанное шрифтом Брайля в строках Xbox.
Оба раза сайт выдавал картинку с цветной полосой.
Строки с ПК сложились в жёлудь с числом 41.
В июне 2021 года игрок 4987372 и Pitch Bright показали, как из точек получилось LIFEDETECTED.`],"tour.website.alt":["An acorn of red and orange squares on blue, with the number 41 in the corner","Жёлудь из красных и оранжевых клеток на синем, в углу число 41"],"tour.life.when":["June 2020 and June 2021","Июнь 2020 и июнь 2021"],"tour.life.text":[`In June 2020 INSIDE came to the Mac. The 16 strings of its printer were laid over the Cummings poem, and a phrase came out: HIBERNATION IN PROGRESS REBOOT PENDING.
A year later the acorn was solved too. “Acorn” is a pattern in the Game of Life, and its 41st step laid over the picture gives the words LIFE DETECTED. The word that was guessed in 2019 really was in the printer.`,`В июне 2020 года INSIDE вышла на Mac. Шестнадцать строк её принтера наложили на стихотворение Каммингса, и вышла фраза HIBERNATION IN PROGRESS REBOOT PENDING.
Через год поддался и жёлудь. «Жёлудем» называют фигуру из игры «Жизнь», и её 41-й шаг, наложенный на картинку, даёт слова LIFE DETECTED. То есть слово, которое угадали в 2019 году, и правда было в принтере.`],"tour.life.alt":["Step 41 of the Game of Life laid over the acorn: the orange squares read LIFE DETECTED","Шаг 41 игры «Жизнь» поверх жёлудя: оранжевые клетки складываются в LIFE DETECTED"],"tour.row.when":["2021 to 2025","С 2021 по 2025"],"tour.row.text":[`In March 2021 members checked if the row of symbols on the stickers repeats. The shortest length that fits is 108: stickers whose numbers are 108 apart carry the same symbol.
Since then the missing symbols have turned up one at a time, in eBay listings, in unboxing videos and in the boxes of owners. Sticker 470, found in June 2025, fits this row too.`,`В марте 2021 года проверили, повторяется ли ряд знаков на стикерах. Самая короткая подходящая длина оказалась 108: если между номерами стикеров разница в 108, то и знак у них один.
С тех пор недостающие знаки находятся по одному: в объявлениях на eBay, в видео с распаковкой, в коробках у владельцев. Стикер 470, найденный в июне 2025 года, тоже вписался в этот ряд.`],"tour.row.alt":["The 108 places of the sticker row with every known symbol","Ряд стикеров из 108 мест со всеми известными знаками"]},()=>import("./lang-60624e05.js"));var ka=`@layer parts{/* The tab Story. tour.js puts these rules on. */\r
body[data-view=story] #page { background: none; overflow-anchor: auto; }\r
.sheet-page.page-story { display: block; max-width: none; padding: 0; }\r
.tale-reel { position: relative; isolation: isolate; }\r
.tale-reel > .ropes { z-index: 2; }\r
.tale-open { position: relative; z-index: 3; display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 8px 36px; align-items: baseline; padding: 11px clamp(28px, 4.2vw, 84px) 12px; background: var(--page); }\r
.sheet-page .tale-open h2 { font: var(--panel-name); outline: none; }\r
.sheet-page .tale-open p { margin: 0; font-size: var(--px17, 17px); line-height: 1.5; color: var(--ink); text-wrap: pretty; }\r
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
.tale-decode i { display: block; font: 600 var(--px15, 15px)/1.5 var(--sans); color: #3a4547; }\r
.tale-decode b { display: block; background: #a81e2b; color: #ffffff; font: 750 clamp(28px, 2.4vw, 44px)/1.18 var(--head); }\r
.tale-paper { margin: 0; padding: 26px 34px 30px; background: #f6f7f3; color: #171c1d; font: 600 clamp(var(--px12, 12px), 1.62vh, 18px)/1.22 var(--mono); letter-spacing: 0.09em; box-shadow: var(--deep); transform: rotate(-0.6deg); }\r
.tale-printer .tale-hold { margin-left: -14%; }\r
.tale-pinned { position: absolute; right: -34%; bottom: -50px; width: 60%; transform: rotate(1.1deg); }\r
.tale-hold .tale-pinned img { width: calc(100% - 16px); border-width: 8px; }\r
@media (min-width: 1001px) and (max-height: 820px) { .tale-pinned { bottom: -14px; width: 48%; } }\r
.tale-screen { margin: 0; padding: 26px 30px; background: #030605; color: #d5f3e0; font: 500 clamp(var(--px12, 12px), 1.02vw, 20px)/1.2 var(--mono); box-shadow: 0 0 0 2px #1d3a2a, var(--deep); }\r
.tale-grid { display: grid; grid-template-columns: repeat(9, clamp(26px, min(5.4dvh, 3.2vw), 58px)); grid-auto-rows: clamp(26px, min(5.4dvh, 3.2vw), 58px); gap: 3px; padding: 10px; background: var(--tray); box-shadow: var(--deep); }\r
.tale-grid span { display: grid; place-items: center; background: var(--hole); color: var(--hole-ink); font: 500 var(--px13, 13px)/1 var(--sans); font-variant-numeric: tabular-nums; }\r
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
.sheet-page .tale-when { margin: 0; font-size: var(--px16, 16px); font-weight: 600; color: var(--soft); }\r
.sheet-page .tale-text h2 { margin: 4px 0 clamp(8px, 1.5vh, 16px); font: var(--page-name); text-wrap: balance; }\r
.sheet-page .tale-text .said { margin: 0; font-size: var(--px17, 17px); line-height: 1.5; text-wrap: pretty; }\r
.sheet-page .tale-text .said + .said { margin-top: 0.75em; }\r
.tale-talk { min-height: calc(var(--said) * 80px); margin-top: clamp(10px, 1.8vh, 20px); border-radius: 6px; background: var(--chat); }\r
.tale-talk .msg { margin: 0; padding: 11px 14px 10px; background: none; } .tale-talk .msg + .msg { padding-top: 0; }\r
.tale-talk .msg .acts { margin-top: 4px; } .tale-talk .msg .acts :is(a, button) { min-height: 0; padding: 0; border: 0; background: none; color: var(--soft); font-size: var(--px14, 14px); font-weight: 500; text-decoration: underline; text-underline-offset: 0.2em; }\r
.tale-finds { display: grid; grid-template-columns: repeat(var(--sum), minmax(0, 1fr)); gap: 12px; min-height: 130px; margin-top: clamp(12px, 2vh, 22px); }\r
.tale-finds a { min-width: 0; text-decoration: none; font-size: var(--px14, 14px); line-height: 1.25; }\r
:is(.sy-finds, .tale-finds) .thumb { grid-template: minmax(0, 1fr) / minmax(0, 1fr); }\r
:is(.sy-finds, .tale-finds) .thumb img { min-width: 0; min-height: 0; object-fit: contain; object-position: center; }\r
.tale-finds .thumb { display: grid; width: 100%; height: clamp(56px, 8.4vh, 96px); border-radius: 0; border-bottom: 4px solid var(--state, var(--thing)); }\r
:is(.sy-finds, .tale-finds) [data-find="collectors_edition"] .thumb { width: auto; max-width: 100%; aspect-ratio: 1; margin-inline: auto; grid-template: minmax(0, 1fr) / minmax(0, 1fr); filter: none; border-bottom: 0; box-shadow: 0 3px var(--state, var(--thing)); }\r
:is(.sy-finds, .tale-finds) [data-find="collectors_edition"] .thumb::after { display: none; }\r
:is(.sy-finds, .tale-finds) [data-find="collectors_edition"] .thumb img { object-fit: contain; object-position: center; min-height: 0; }\r
.tale-finds b { display: -webkit-box; text-wrap: balance; margin-top: 6px; overflow: hidden; font-weight: 600; overflow-wrap: break-word; -webkit-box-orient: vertical; -webkit-line-clamp: 4; }\r
.tale-finds a:hover:where(:not([data-selection])) b { text-decoration: underline; }\r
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
.tale-play:hover:where(:not([data-selection])) { background: var(--red); color: var(--on); }\r
.tale-when-now { min-width: 11.5rem; }\r
.tale-count { display: block; font-size: var(--px13, 13px); line-height: 1.25; color: var(--soft); }\r
.tale-when-now strong { display: block; font: 750 27px/1.05 var(--head); white-space: nowrap; }\r
.story-go > b { font: 750 25px/1.02 var(--head); text-wrap: balance; }\r
.story-go > .sq { width: 44px; height: 44px; background: var(--page2); color: var(--ink); }\r
.story-go > .sq:hover:where(:not([data-selection])):not(:disabled) { background: var(--page3); }\r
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
.tale-rail:has(input:focus-visible:where(:not([data-selection]))) .tale-knob { box-shadow: 0 0 0 2px var(--page), 0 0 0 5px var(--ink); }\r
.tale-rail input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; pointer-events: none; }\r
.tale-years span { position: absolute; top: 50px; padding-left: 7px; border-left: 1px solid var(--line); font-size: var(--px14, 14px); line-height: 1.5; color: var(--soft); font-variant-numeric: tabular-nums; }\r
.slim .tale-years span:nth-child(even) { display: none; }\r
.slim .story-go { grid-template-columns: auto auto minmax(0, 1fr) auto auto; } .slim .story-go > b { display: none; }\r
[data-motion=less] :is(.tale-knob, .tale-past) { transition: none; }\r
\r
@media (max-width: 1500px) {\r
  .story-step { gap: 36px; padding-block: 24px; }\r
  .sheet-page .tale-open p { font-size: var(--px16, 16px); } .sheet-page .tale-text .said { font-size: var(--px16, 16px); line-height: 1.45; }\r
  .sheet-page .tale-text h2 { font-size: clamp(36px, 3.1vw, 48px); margin: 2px 0 8px; }\r
  .story-go { column-gap: 20px; grid-template-columns: auto auto minmax(0, 1fr) minmax(0, 12.5rem) auto auto; } .story-go > b { font-size: 21px; } .story-go > .main { margin-left: -14px; }\r
  .tale-when-now { min-width: 9.6rem; } .tale-when-now strong { font-size: 22px; } .tale-play { width: 42px; height: 42px; margin-right: -8px; }\r
  .tale-finds { min-height: 112px; gap: 10px; } .tale-finds a { font-size: var(--px13, 13px); }\r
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
  .sheet-page .tale-open h2 { font-size: 38px; } .sheet-page .tale-open p { font-size: var(--px16, 16px); line-height: 1.4; }\r
  .story-step, .story-step.turned { padding: 40px 12px 44px; gap: 0; }\r
  .tale-hold { margin-bottom: 26px; }\r
  .tale-hold img { border-width: 6px; } .tale-hold .px { --tall: min(60dvh, 400px); }\r
  .tale-decode { padding: 10px 14px 12px; gap: 8px 22px; } .tale-decode span { width: 30px; } .tale-decode b { font-size: 26px; } .tale-decode i { font-size: var(--px13, 13px); }\r
  .tale-stickers .tale-hold img { --tall: 56dvh; }\r
  .tale-paper { width: max-content; margin-inline: auto; padding: 16px 18px 20px; font-size: min(3.4vw, var(--px14, 14px)); } .tale-pinned { position: relative; right: auto; bottom: auto; width: auto; margin: -22px 0 0 18%; } .tale-hold .tale-pinned img { border-width: 5px; }\r
  .tale-screen { padding: 14px 12px; font-size: min(2.55vw, var(--px14, 14px)); }\r
  .tale-grid { grid-template-columns: repeat(9, minmax(0, 1fr)); grid-auto-rows: auto; width: min(86vw, 52dvh); gap: 2px; padding: 6px; } .tale-grid span { aspect-ratio: 1; font-size: var(--px11, 11px); }\r
  .tale-text { padding: 20px 16px 22px; }\r
  .sheet-page .tale-text h2 { font-size: 38px; margin: 4px 0 10px; } .sheet-page .tale-text .said { font-size: var(--px17, 17px); }\r
  .tale-finds { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 12px; min-height: calc(var(--rows) * 142px); } .tale-finds a { font-size: var(--px14, 14px); } .tale-finds .thumb { height: 92px; } .tale-finds > :first-child:nth-last-child(odd) { grid-column: 1 / -1; }\r
  .tale-end > a { flex: 1 0 40%; justify-content: center; min-height: 44px; } .tale-end > .plain { display: inline-flex; align-items: center; }\r
  .tale-talk { min-height: calc(var(--said) * 156px); } .tale-talk .msg .acts :is(a, button) { min-height: 44px; }\r
  .tale .soil[data-print]::after { left: 22px; font-size: var(--px14, 14px); } .tale-game > .soil[data-print]::after { font-size: 24px; }\r
  .tale .story-go { grid-template-columns: auto minmax(0, 1fr) auto auto; gap: 0 10px; height: 64px; padding: 0 10px 0 12px; }\r
  .tale-play { width: 44px; height: 44px; margin: 0; }\r
  .tale-rail, .tale-when-now strong { display: none; }\r
  .tale-when-now { min-width: 0; grid-area: 1 / 2; } .tale-count { font-size: var(--px13, 13px); }\r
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
}`;Mt(va);$e("tour",ka);var wt={...U,"story-sticker":se["sticker-59"],"step-edition":se["sticker-59"]},Te=Date.parse("2016-06-01"),je=Date.now(),or=108,Fe=9500,Ta=.3,Be=.64,ir=1120,bt=e=>e*e*e*(e*(6*e-15)+10),sr="14-42-54-55   54-32-42-44   21-15-44-55   33-53-43-44-54-51-34   33-11-43-15-43   13-42-43-41   ",lr={play:"M6 3.500 16.500 10 6 16.500z",pause:"M5 4h3.500v12H5zM11.500 4H15v12h-3.500z",back:"M12 5 7 10l5 5",next:Pt},dr="https://discord.gg/dS7uYDNzrw",$=()=>document.getElementById("page"),pe=e=>100*((typeof e=="string"?Date.parse(e):e)-Te)/(je-Te),vt=(e,a=!1)=>`<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="${lr[e]}" ${a?'fill="currentColor"':'fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"'}/></svg>`,_a=e=>e==="stickers"?Nt(59):v(i(`tour.${e}.alt`)),ne=(e,a,t,o,s="")=>n("button",{type:"button",class:"tale-big",title:i("picture.enlarge"),onclick:()=>ze([{src:wt[e],name:v(i(`tour.${a}`)),about:_a(a),w:t,h:o}],0,n)},n("img",{class:s,style:`--wide:${t}px;--ratio:${(t/o).toFixed(4)}`,src:wt[e],alt:_a(a),width:t,height:o,loading:"lazy",decoding:"async"})),Ea=(e,a,t)=>n("pre",{class:t,role:"img","aria-label":v(i(`tour.${a}.alt`))},e.join(`
`)),pr=e=>n("div",{class:"tale-decode",role:"img","aria-label":e.map(a=>a.map(([,t])=>t).join("")).join(" ")},e.map(a=>n("div",{},a.map(([t,o])=>n("span",{},n("i",{},t),n("b",{},o)))))),cr={m2023_01_chart:"chart",m2026_09_oddheader:"video"},oe={game:{ground:"game_world",under:Array.from({length:24},(e,a)=>sr.repeat(5).slice(a*7)).join(`
`),big:()=>[ne("game","game",1120,689),pr([[["33","M"],["11","A"],["43","N"],["15","U"],["43","N"]],[["13","K"],["42","I"],["43","N"],["41","D"]]])],finds:["glass_4","polybius","busy_monster","pity_this","cummings_poem"]},printer:{ground:"printer",big:()=>[Ea(He.strings,"printer","tale-paper"),n("div",{class:"tale-pinned"},ne("story-room","printer",4800,2160))],finds:["printer","pc_strings","pc_short_strings","xbox_strings"]},terminal:{ground:"terminal41",big:()=>Ea(He.facility,"terminal","tale-screen"),said:["460642907284570134"],finds:["site_input","emails","youtube_stream","breachlog","viewgate_input"]},website:{ground:"website",big:()=>ne("printer","website",640,640,"px"),said:["465923213243842560","465941575164493824"],finds:["ios_strings","xbox_circle","braille","acorn_41"]},transmission:{ground:"transmission",big:()=>ne("transmission","transmission",720,720,"px"),said:["566447964415983616"],sounds:["hidden_voice"],finds:["lifedetected","hidden_voice","gate_98","planet_48","sd_warning"]},stickers:{ground:"stickers",big:()=>ne("story-sticker","stickers",880,880),said:["655544476131000339"],finds:["collectors_edition","sticker_symbols","sticker_backgrounds","cover_details"]},shutdown:{ground:"shutdown",big:()=>ne("shutdown","shutdown",860,461),said:["702049654040166451"],finds:["page_534brn","terminate_41","terminate_confirm","not_found"]},life:{ground:"printer",under:Array.from({length:48},(e,a)=>Array(3).fill(He.macos[a%16].padEnd(62)).join("")).join(`
`),big:()=>ne("story-life","life",640,640,"px"),said:["852614217034104892"],finds:["macos_strings","poem_overlay","life_step_41","hibernation"]},row:{ground:"stickers",big:()=>n("div",{class:"tale-grid",role:"img","aria-label":v(i("tour.row.alt"))},Array.from({length:or},(e,a)=>n("span",{},String(a+1)))),finds:["z192","z201","m2023_01_chart","z334","sticker_symbols"]},android:{ground:"android",big:()=>ne("story-android","android",1120,630),finds:["climber_picture","m2026_09_oddheader","new_0","new_1","sticker_symbols"]}},hr=({ground:e,under:a})=>{let t=jt(e);return a&&(t.dataset.print=a),t},Sa=e=>e==="stickers"&&me&&n("a",{class:"story-hunt",href:"#view=stickers&at=hunt","data-keep":"story-hunt",title:me[le()]},Rt()," ›"),Ca=(e,a,t)=>{let o=t.at.get(e),s=cr[e];return s?n("a",{href:`#view=news&at=${e}`,"data-event":e,"data-keep":`story-${a}-${e}`},n("span",{class:"thumb"},n("img",{src:wt[`step-${s}`],alt:"",loading:"lazy",decoding:"async"})),n("b",{},i(`story.${s}`))):o&&n("a",{href:`#view=flow&find=${e}`,"data-find":e,"data-keep":`story-${a}-${e}`,"data-state":Dt(o,""),title:Ve(o.title)},Ot({...o,part:!1,focus:null},!0),n("b",{},It($t(`story.at.${e}`)?v(i(`story.at.${e}`)):Ve(o.title))))},Aa=()=>n("div",{class:"tale-end"},n("p",{},i("story.join")),n("a",{class:"solid",href:"#view=flow"},i("story.end")),n("a",{class:"quiet",href:"#view=stickers"},i("view.stickers")),n("a",{class:"plain",href:"#view=open"},i("story.open")),n("a",{class:"plain",href:dr,target:"_blank",rel:"noopener noreferrer"},i("story.discord"))),za=(e,a)=>Promise.all((oe[e].said||[]).map(t=>a.message(t).catch(()=>null))).then(t=>t.filter(Boolean)),$a=e=>Ht().then(()=>{let a=Bt(),t=[...e.querySelectorAll(".tale-grid span")];if(!(!a||!t.length))for(let{n:o,symbol:s,heard:l}of Yt(a)){let d=t[o-1];!d||!Ge[s]||(l?(d.className="heard",d.title=o+" · "+v(i("stickers.legend.told"))):(d.className="known",d.innerHTML=`<svg viewBox="0 0 24 24">${Wt[Ge[s]]}</svg>`))}});function gr({name:e},a,t){let o=oe[e],s=n("div",{class:"tale-text"},n("p",{class:"tale-when"},i(`tour.${e}.when`)),n("h2",{},i(`tour.${e}`)),i(`tour.${e}.text`).split(`
`).map(l=>n("p",{class:"said"},l)),Sa(e),o.sounds&&Qe(o.sounds),o.said&&n("div",{class:"tale-talk","aria-busy":"true",style:`--said:${o.said.length}`}),n("div",{class:"tale-finds",role:"group","aria-label":i("story.ground"),style:`--sum:${o.finds.length};--rows:${Math.ceil(o.finds.length/2)}`}),a===O.length-1&&Aa());return s.addEventListener("click",l=>{let d=l.target.closest("[data-find]");!d||l.ctrlKey||l.metaKey||l.shiftKey||(l.preventDefault(),t(d.dataset.find))}),n("section",{class:`story-step tale-${e}${a%2?" turned":""}`,"data-chapter":e,"aria-label":`${a+1}. ${v(i(`tour.${e}`))}`},hr(o),n("div",{class:"tale-hold"},o.big()),s)}function mr(){let e=null,a=-1,t=0,o=0,s=0,l=0,d=0,w=0,_=null,C=new Set,p=O.map((r,c)=>gr(r,c,y=>e.pick(y))),x=n("div",{class:"tale-reel"},n("header",{class:"tale-open"},n("h2",{id:"page-title",tabIndex:-1},i("tour.title")),n("p",{},i("tour.about"))),p),M=(r,c,y)=>{let g=n("button",{type:"button",class:c,"data-keep":`story-${r}`,onclick:y});return g.innerHTML=vt(r,r==="play"),g},E=M("play","tale-play",()=>d?te():qa()),J=M("back","sq",()=>ge(a-1)),ie=M("next","main",()=>a===h.length-1?e.go("flow"):ge(a+1)),G=n("span",{class:"tale-count"}),ce=n("strong",{}),_e=n("b",{"aria-live":"polite"}),kt=n("i",{class:"tale-knob"}),Tt=n("i",{class:"tale-past"}),_t=n("div",{class:"tale-bars"}),Z=n("input",{type:"range",min:0,max:h.length-1,step:1,"aria-label":i("story.steps"),"data-keep":"story-days",oninput:()=>(te(),ge(+Z.value))}),Et=O.map(({day:r})=>n("i",{class:"tale-mark",style:`left:${pe(r)}%`})),Ma=Array.from({length:new Date(je).getUTCFullYear()-2015},(r,c)=>n("span",{style:`left:${Math.max(0,pe(`${2016+c}-01-01`))}%`},c?String(2016+c):"’16")),St=n("div",{class:"tale-rail",onpointerdown:r=>{let c=St.getBoundingClientRect(),y=100*(r.clientX-c.left)/c.width,g=O.map(({day:T},A)=>[Math.abs(pe(T)-y),A]).sort((T,A)=>T[0]-A[0])[0],f=new Date(Te+y/100*(je-Te)).toISOString().slice(0,10);r.preventDefault(),te(),Z.focus({preventScroll:!0}),ge(g[0]<1.4?g[1]:Kt(f))}},_t,n("i",{class:"tale-line"}),Tt,Et,kt,n("div",{class:"tale-years","aria-hidden":"true"},Ma),Z),Ia=n("nav",{class:"story-go","aria-label":i("story.steps")},E,n("div",{class:"tale-when-now"},G,ce),St,_e,J,ie),I=n("div",{class:"tale"},x,Ia),Ee=r=>r?p[r].getBoundingClientRect().top-$().getBoundingClientRect().top+$().scrollTop:0;function Ue(r){if(r===a)return;a=r;let{name:c}=O[r],y=r===h.length-1;if(p.forEach((g,f)=>g.classList.toggle("now",f===r)),G.textContent=v(i("tour.count",{n:r+1,all:h.length})),ce.textContent=v(i(`tour.${c}.when`)),_e.textContent=v(i(`tour.${c}`)),d)for(let g of[ce,_e])g.animate([{opacity:0},{opacity:1}],500);Z.value=r,Z.setAttribute("aria-valuetext",`${G.textContent}: ${_e.textContent}`),Et.forEach((g,f)=>g.classList.toggle("now",f===r)),J.disabled=!r,J.setAttribute("aria-label",v(r?i("story.back",{name:i(`tour.${h[r-1]}`)}):i("tour.back"))),ie.setAttribute("aria-label",v(y?i("story.end"):i("story.next",{name:i(`tour.${h[r+1]}`)}))),ie.title=ie.getAttribute("aria-label"),J.title=J.getAttribute("aria-label"),Ae({chapter:c,step:void 0})}function Ke(r=0){let c=$().scrollTop+1,y=p.map((A,B)=>Ee(B)),g=Math.max(0,y.findLastIndex(A=>A<=c)),f=pe(O[g].day),T=g===y.length-1?f:f+(pe(O[g+1].day)-f)*Math.min(1,Math.max(r,(c-1-y[g])/(y[g+1]-y[g])));kt.style.left=Tt.style.width=`${Math.max(T,f)}%`}let ee=r=>Math.min(Ee(r),$().scrollHeight-$().clientHeight);function he(r){t=performance.now()+200,$().scrollTo({top:r,behavior:"instant"}),Ke()}let Se=null,We=()=>(Se=null,$().style.overflowAnchor=""),Ye=r=>(he(ee(r)),Se=$().scrollTop);new ResizeObserver(()=>{if(!(Se===null||!I.isConnected)){if(Math.abs($().scrollTop-Se)>3)return We();Ye(a)}}).observe(x);function Ct(r,c){if(cancelAnimationFrame(o),We(),s=0,!c||K()){$().style.overflowAnchor="none",Ye(r),o=requestAnimationFrame(()=>I.isConnected&&a===r&&Ye(r));return}let y=$().scrollTop,g=performance.now(),f=Math.min(1500,700+Math.abs(ee(r)-y)/6),T=A=>{let B=Math.min(1,Math.max(0,(A-g)/f));!I.isConnected||a!==r||(he(y+(ee(r)-y)*bt(B)),B<1&&(o=requestAnimationFrame(T)))};o=requestAnimationFrame(T)}new ResizeObserver(([{contentRect:r}])=>{if(r.width===l||!I.isConnected)return;let c=!l;l=r.width,I.classList.toggle("slim",l<ir),!(c||a<0)&&(t=performance.now()+200,$().scrollTop=Ee(a)+(Math.abs(s)<4?0:Math.max(-120,Math.min(s,p[a].offsetHeight*.4))))}).observe(I);function At(){cancelAnimationFrame(o),We(),t=0,d&&te()}function ge(r,c=!0){let y=Math.max(0,Math.min(h.length-1,r));y!==a&&(Ue(y),e.turn(h[y],c)),Ct(y,!0)}function Je(r){E.innerHTML=vt(r?"pause":"play",!0),E.setAttribute("aria-label",v(i(r?"story.pause":"story.play"))),E.title=E.getAttribute("aria-label")}function te(){cancelAnimationFrame(d),d=0,E.style.removeProperty("--done"),Je(!1)}function qa(){cancelAnimationFrame(o);let r=a,c=$().scrollTop,y=performance.now(),g=a===h.length-1,f=!1,T=Fe;g||(T*=1-.7*Math.min(1,Math.max(0,(c-ee(r))/Math.max(1,ee(r+1)-ee(r))))),Je(!0);let A=B=>{if(!I.isConnected)return te();d=requestAnimationFrame(A);let V=Math.min(1,Math.max(0,(B-y)/(g?2800:T)));if(g){he(c*(1-bt(V))),V===1&&(g=!1,r=0,c=0,y=B,Ce(0));return}E.style.setProperty("--done",`${V*360}deg`),K()?Ke(V):he(c+(ee(r+1)-c)*(Ta*V+(1-Ta)*bt(Math.max(0,(V-Be)/(1-Be))))),K()&&V>.96&&!f&&(f=!0,x.animate([{opacity:1},{opacity:0}],{duration:Fe*.04,fill:"forwards"})),V>Be+(1-Be)*.5&&!K()&&Ce(r+1),!(V<1)&&(K()&&(Ce(r+1),he(ee(r+1)),x.getAnimations().forEach(Da=>Da.cancel()),x.animate([{opacity:0},{opacity:1}],600),f=!1),r++,c=$().scrollTop,y=B,T=Fe,r===h.length-1&&te())};d=requestAnimationFrame(A)}function Ce(r){r!==a&&(Ue(r),clearTimeout(w),w=setTimeout(()=>I.isConnected&&a===r&&e.turn(h[r],!1),260))}function Pa(){if(!I.isConnected||performance.now()<t)return;Ke();let r=$().getBoundingClientRect().top+$().clientHeight*.45,c=Math.max(0,p.findLastIndex(y=>y.getBoundingClientRect().top<=r));s=$().scrollTop-Ee(c),Ce(c)}I.addEventListener("wheel",At,{passive:!0}),I.addEventListener("touchmove",At,{passive:!0}),I.addEventListener("keydown",r=>{let c={ArrowRight:1,ArrowLeft:-1,PageDown:r.target===Z&&1,PageUp:r.target===Z&&-1}[r.key]||r.target===Z&&{ArrowUp:1,ArrowDown:-1}[r.key];!c||r.altKey||r.ctrlKey||r.metaKey||(r.preventDefault(),r.stopPropagation(),te(),ge(a+c))});let Ra=()=>{x.querySelector(":scope > .ropes")?.remove(),Ut(x,()=>{let r=p.map(g=>g.querySelector(".tale-hold")),c=p.map((g,f)=>{let T=g.querySelector(".tale-text"),A=T.getBoundingClientRect(),{x:B}=Me(r[f],x,.5,1);return B>A.left-x.getBoundingClientRect().left&&B<A.right-x.getBoundingClientRect().left?T:r[f]}),y=r.slice(1).map((g,f)=>[Me(c[f],x,.5,1),Me(g,x,.5,0),p[f+1].offsetTop]);return{ropes:y.map(([g,f,T])=>{let A=Math.max(70,(f.y-g.y)*.34);return Ft(g,f,[{x:g.x,y:Math.max(g.y+A,T+10)},{x:f.x,y:Math.min(f.y-A,T-10)}])}),pins:y.flatMap(([g,f])=>[g,f])}})};async function Na(r){let c=h[r],{said:y}=oe[c],g=p[r].querySelector(".tale-talk");if(!y||!g||!e.finds||C.has(r))return;C.add(r);let f=await za(c,e);if(g.removeAttribute("aria-busy"),!f.length)return C.delete(r),g.hidden=!0;g.replaceChildren(...f),g.hidden=!1}function La(){let{finds:r}=e;if(!r||_===r)return;_=r,p.forEach((f,T)=>{f.querySelector(".tale-finds").replaceChildren(...oe[h[T]].finds.map(A=>Ca(A,T,r)).filter(Boolean)),Na(T)});let c=new Map;for(let{from:f}of r.nodes)f&&c.set(f.slice(0,7),(c.get(f.slice(0,7))||0)+1);let y=Math.max(...c.values()),g=100/((je-Te)/26298e5);_t.innerHTML=`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${[...c].map(([f,T])=>[pe(`${f}-01`),Math.max(6,Math.sqrt(T/y)*100)]).filter(([f])=>f>=0).map(([f,T])=>`M${f.toFixed(2)} 100V${(100-T).toFixed(1)}h${(g*.84).toFixed(3)}V100z`).join("")}"/></svg>`}return $a(x),Je(!1),{speech:le(),root:I,take(r){let c=!I.isConnected;e=r,La(),requestAnimationFrame(()=>{if(!I.isConnected)return;c&&($().addEventListener("scroll",Pa,{passive:!0}),Ra());let y=ye(e.at);!c&&!(y!==a)||(c||te(),Ue(y),Ct(y,!1))})}}}var fr={huntLine:Sa,things:e=>[oe[e].big()].flat(),finds:(e,a,t)=>oe[e].finds.map(o=>Ca(o,a,t)).filter(Boolean),said:za,sounds:e=>oe[e].sounds&&Qe(oe[e].sounds),end:Aa,fillRow:$a,sign:e=>vt(e,!0),stay:Fe},Oe=null;function kn(e){return ct()?ba(e,fr):(Oe?.speech!==le()&&(Oe=mr()),Oe.take(e),Oe.root)}export{kn as story};
