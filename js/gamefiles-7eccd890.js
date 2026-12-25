import{_29_a as Ve,_29_b as Ye,_29_c as Je,_29_d as Qe}from"./shared-5ca0e7b3.js";import{_32_c as Ge,_32_d as Ne}from"./shared-5ca0e7b3.js";import{e as We,f as Ke,i as Ue}from"./chunk-7e7913a2.js";import{_35_b as E}from"./shared-5ca0e7b3.js";import{_23_c as qe}from"./app-5ca0e7b3.js";import{_24_c as se,_24_e as Pe,_24_f as Fe}from"./app-5ca0e7b3.js";import{_12_a as Re,_12_b as S,_12_h as v}from"./app-5ca0e7b3.js";import"./app-5ca0e7b3.js";import{_26_a as He}from"./app-5ca0e7b3.js";import{_3_a as U}from"./app-5ca0e7b3.js";import{_15_B as W,_15_D as K,_15_I as Be,_15_J as Ae,_15_K as Ce,_15_M as je,_15_Q as Ee,_15_ba as Ie,_15_ga as De,_15_j as Le,_15_r as Te}from"./app-5ca0e7b3.js";import"./app-5ca0e7b3.js";import"./app-5ca0e7b3.js";import{_6_x as k,_6_y as x}from"./app-5ca0e7b3.js";import{_4_e as N,_4_k as D,_4_o as Me,_4_p as i}from"./app-5ca0e7b3.js";import{_7_q as ze}from"./app-5ca0e7b3.js";import{_5_B as le,_5_E as Oe,_5_j as re,_5_p as b,_5_v as r}from"./app-5ca0e7b3.js";import"./app-5ca0e7b3.js";var Ze=`@layer parts{/* The room of "Cut from the game" (cut_room.js): the glass, the recorder, the cassettes, the leaflet and the paper under them. */\r
.ct-screen { position: absolute; inset: 0; overflow: hidden; color: var(--ink); }\r
.rm[data-style=office] .ct-screen { background: #050607; border-radius: 1.6% / 2.8%; }\r
.rm[data-style=place] .rm-page[data-on=screen] { color: var(--sc-ink, var(--ink)); }\r
.rm[data-style=place][data-film] .ct-screen { background: color-mix(in srgb, var(--light, #000) 24%, #050607); transition: background 0.4s; }\r
.ct-screen > :is(video, .ct-still) { display: block; width: 100%; height: 100%; }\r
.ct-screen > video { object-fit: contain; outline: none; cursor: pointer; }\r
.ct-still { position: relative; display: grid; place-items: center; min-height: 0; padding: 0; border: 0; border-radius: 0; background: none; color: inherit; }\r
.ct-still > img { width: 100%; height: 100%; object-fit: contain; }\r
.ct-still > .dots { width: auto; height: 82%; image-rendering: pixelated; }\r
.ct-still > .gf-play { position: absolute; left: 50%; bottom: 7%; translate: -50%; min-height: 44px; padding: 0 18px 0 12px; background: #050607; color: #f3ecdf; font-size: 17px; white-space: nowrap; }\r
.ct-still:hover > .gf-play { background: #f3ecdf; color: #050607; }\r
.ct-still > .gf-crop { display: block; width: 100%; }\r
.ct-still > .gf-crop > img { position: absolute; max-width: none; height: auto; }\r
.rm[data-style=office] .gf-own.live { font-size: 15px; }\r
.rm[data-style=office] .gf-notes { gap: max(5px, calc(var(--h) * 0.022)); width: 100%; }\r
.rm[data-style=office] .gf-notes dt { font-size: max(15px, calc(var(--h) * 0.036)); line-height: 1.12; }\r
.rm[data-style=office] .gf-notes dd { margin: 0; font-size: max(15px, calc(var(--h) * 0.034)); line-height: 1.18; }\r
.ct-screen :focus-visible { outline: 3px solid var(--red); outline-offset: -5px; }\r
.ct-off { display: grid; place-items: center; height: 100%; margin: 0; font-size: 18px; }\r
.ct-screen > .gf-own { inset: 2% 5%; }\r
.ct-screen .gf-own.says > .gf-said { box-shadow: none; background: none; }\r
.ct-screen > .sc-host { position: absolute; inset: 0; }\r
.ct-screen:has(> .sc-host) { background: var(--page); }\r
.rm[data-style=place]:not([data-phone]) .ct-screen > :is(.ct-still, .gf-own) { position: absolute; left: min(660px, 35vw); right: 1.65vw; width: auto; top: 76px; bottom: 96px; height: auto; }\r
.rm[data-style=place]:not([data-phone]) .ct-screen > .ct-still > img { filter: none; }\r
\r
/* the light of the glass on the room */\r
.rm[data-room=cut][data-style=office] .rm-glow { background: radial-gradient(46% 62% at 34% 30%, var(--light, transparent), transparent); mix-blend-mode: soft-light; opacity: 0.55; transition: opacity 0.6s; }\r
.rm[data-room=cut].playing .rm-glow { opacity: 0.9; }\r
\r
/* the recorder */\r
.rm-page[data-on^=key] { display: grid; }\r
.ct-key { min-height: 0; padding: 0; border: 0; border-radius: 3px; background: transparent; position: relative; }\r
.ct-key::after { content: ''; position: absolute; inset: -5px -1px; }\r
.ct-key:hover { background: rgb(255 255 255 / 0.28); }\r
.ct-key:active { background: rgb(0 0 0 / 0.3); }\r
.ct-key:focus-visible, .ct-knob:focus-within, .ct-counter:focus-within { outline: 3px solid #ffd27a; outline-offset: 1px; }\r
.ct-key:disabled { cursor: default; opacity: 1; background: none; }\r
.ct-counter { position: relative; display: grid; place-items: center; height: 100%; color: #7ff0c0; font: 600 max(15px, calc(var(--h) * 0.74))/1 var(--mono); letter-spacing: 0.04em; white-space: nowrap; }\r
.ct-counter::after { content: ''; position: absolute; left: 0; bottom: -3px; height: 3px; width: var(--at, 0%); background: #7ff0c0; }\r
.ct-counter > input { position: absolute; inset: -6px 0; width: 100%; height: auto; margin: 0; opacity: 0; cursor: ew-resize; }\r
.ct-counter > input:disabled { cursor: default; }\r
.ct-knob { position: relative; height: 100%; border-radius: 50%; }\r
.ct-knob > i { position: absolute; inset: 0; rotate: var(--turn, -135deg); }\r
.ct-knob > i::after { content: ''; position: absolute; left: calc(50% - 1.5px); top: 8%; width: 3px; height: 34%; background: #ff5b4d; }\r
.ct-knob > input { position: absolute; inset: -8px; width: calc(100% + 16px); height: calc(100% + 16px); margin: 0; opacity: 0; cursor: ns-resize; }\r
\r
/* the cassettes */\r
.rm-page[data-on^=tape] { display: grid; }\r
.ct-tape { position: relative; display: flex; align-items: center; min-width: 0; min-height: 0; padding: 0 5px; border: 0; border-radius: 0; background: none; color: var(--ink); font: 600 clamp(15px, calc(var(--h, 24px) * 0.74), 21px)/1 var(--head); letter-spacing: 0.01em; text-align: left; text-decoration: none; }\r
.ct-tape > span { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; padding-block: 2px; }\r
.ct-tape::after { content: ''; position: absolute; inset: -3px -6px; }\r
.ct-tape:hover > span { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 2px; }\r
.ct-tape:focus-visible { outline: 3px solid var(--red); outline-offset: 0; }\r
.ct-tape[aria-current]:not(.head) { box-shadow: inset 7px 0 0 var(--red); padding-left: 13px; font-weight: 800; }\r
.ct-tape.head { justify-content: center; border-block: 2px solid var(--red); font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; font-size: clamp(15px, calc(var(--h, 24px) * 0.62), 19px); }\r
.ct-tape.head[aria-current] { background: var(--ink); color: #fff; }\r
.ct-tape:is(.rest, .all) { font-weight: 800; justify-content: flex-end; }\r
.ct-tape:is(.rest, .all) > span::after { content: ' \\2192'; }\r
\r
/* the words */\r
.ct-words { display: grid; align-content: start; }\r
.rm-page[data-on=liner] .ct-words { height: 100%; padding: 4.5% 5%; box-sizing: border-box; }\r
.rm .gf-words { position: static; width: auto; padding: 0; pointer-events: auto; }\r
.rm .gf-words h3 { margin: 0; font: 760 2em/1.02 var(--head); text-wrap: balance; }\r
.rm .gf-words p { margin: 0.55em 0 0; font-size: 1em; line-height: 1.42; text-wrap: pretty; }\r
.rm .gf-words .gf-sure { margin-top: 0.4em; font-size: max(15px, 0.84em); opacity: 1; }\r
.ct-acts.ct-acts { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 20px; margin-top: 0.5em; }\r
.rm .ct-acts > :is(.gf-read, .ct-full) { min-height: 40px; padding: 0; margin: 0; border: 0; border-radius: 0; background: none; color: inherit; font: 700 max(16px, 1em)/1.2 var(--sans); text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 4px; }\r
.rm .ct-acts > :hover { color: var(--red); }\r
.rm-page:is([data-on=edge], [data-on=line], [data-on=band]) { color: var(--sc-ink, var(--ink)); }\r
.rm-page[data-on=edge] { pointer-events: none; }\r
.rm-page[data-on=edge] .gf-words > * { pointer-events: auto; }\r
.rm-page[data-on=edge] .gf-words h3 { font-size: 2.6em; }\r
\r
/* the place: the names above, the thin line below */\r
.ct-shelves { display: flex; align-items: center; gap: 34px; height: 100%; }\r
.ct-shelves > .gf-all { margin-left: auto; font-weight: 600; white-space: nowrap; }\r
.ct-line { display: flex; align-items: center; gap: 16px; height: 100%; }\r
.ct-line .gf-turn { position: static; display: flex; align-items: center; gap: 10px; margin-left: auto; padding: 0; white-space: nowrap; }\r
.ct-line .gf-turn > .gf-all { display: none; }\r
:is(.ct-round, .rm .gf-step) { flex: none; display: grid; place-items: center; width: 44px; height: 44px; min-height: 0; padding: 0; border: 0; border-radius: 50%; background: none; color: inherit; }\r
.ct-line > .ct-round:first-child { background: currentColor; }\r
.rm { --turned: #0b0e10; }\r
:root[data-theme=light] .rm[data-style=place]:not([data-film]) .rm-page[data-on=line] { --turned: #f4f7f8; }\r
.ct-line > .ct-round:first-child .ct-sign { color: var(--turned); }\r
:is(.ct-round, .rm .gf-step):hover { background: color-mix(in srgb, currentColor 18%, transparent); }\r
.ct-line > .ct-round:first-child:hover { background: currentColor; scale: 1.06; }\r
.ct-sign { display: grid; place-items: center; }\r
.ct-sign > svg { display: block; }\r
.ct-line input { appearance: none; height: 30px; margin: 0; border: 0; background: linear-gradient(90deg, currentColor var(--at, 0%), color-mix(in srgb, currentColor 36%, transparent) 0) center / 100% 3px no-repeat; color: inherit; cursor: pointer; }\r
.ct-line input::-webkit-slider-thumb { appearance: none; width: 14px; height: 14px; border: 0; border-radius: 50%; background: currentColor; }\r
.ct-line input::-moz-range-thumb { width: 14px; height: 14px; border: 0; border-radius: 50%; background: currentColor; }\r
.ct-line > .ct-time { flex: 1 1 auto; min-width: 60px; }\r
.ct-line .ct-digits { font: 500 15px/1 var(--mono); white-space: nowrap; }\r
.ct-loud { display: flex; align-items: center; gap: 8px; }\r
.ct-loud > .ct-sound { width: 92px; }\r
\r
/* while a film runs in the place, its light is the ground of everything */\r
.rm[data-style=place][data-film] .rm-page { color: #f7f5f0; --turned: #0b0e10; }\r
.rm[data-style=place][data-film] .rm-page:is([data-on=edge], [data-on=line], [data-on=band]) { transition: opacity 0.5s; }\r
.rm[data-style=place][data-film]:not([data-phone]) .rm-lay:has(> [data-on=screen])::after { content: ''; position: absolute; inset: 0; background: linear-gradient(rgb(5 6 7 / 0.78), transparent 17% 74%, rgb(5 6 7 / 0.84)), linear-gradient(90deg, rgb(5 6 7 / 0.8), rgb(5 6 7 / 0.72) 24%, transparent 42%); transition: opacity 0.5s; }\r
.rm.playing.hushed:not([data-phone]) .rm-page:is([data-on=edge], [data-on=line], [data-on=band]), .rm.playing.hushed .rm-lay:has(> [data-on=screen])::after { opacity: 0; }\r
.rm.playing.hushed:not([data-phone]) { cursor: none; }\r
\r
/* close to the television */\r
.ct-over { position: absolute; inset: auto 0 0; z-index: 3; height: 92px; padding: 34px clamp(20px, 3vw, 48px) 10px; background: linear-gradient(transparent, rgb(5 6 7 / 0.86) 46%); transition: opacity 0.4s; }\r
.rm:not(.near) .ct-over, .rm[data-style=place] .ct-over, .rm.no-film .ct-over { display: none; }\r
.rm.near.hushed .ct-over { opacity: 0; }\r
.rm:fullscreen { width: 100vw; height: 100vh; overflow: hidden; background: #050607; }\r
\r
/* what stands below the picture */\r
.ct-under { position: relative; }\r
.ct-paper { background: #ded3bf; }\r
:root[data-theme=light] .ct-paper { background: #f1ece1; }\r
.rm .ct-paper, .rm .ct-paper .side-sheet { color: var(--ink); }\r
.rm[data-style=place] .ct-leaf { background: var(--page); color: var(--ink); }\r
.ct-leaf { padding: clamp(20px, 3vw, 54px) clamp(18px, 6vw, 110px) 64px; }\r
.rm[data-style=office]:not([data-phone]) .ct-leaf { width: min(1240px, 86%); margin: 44px auto 60px; box-sizing: border-box; box-shadow: 0 2px 3px rgb(0 0 0 / 0.4), 0 22px 40px -12px rgb(0 0 0 / 0.6); }\r
.ct-leaf > .side-sheet { max-width: 1080px; margin-inline: auto; padding: 0; }\r
.ct-leaf .side-shot > button { max-width: 100%; }\r
@media (min-width: 861px) {\r
  .ct-leaf > .side-sheet { columns: 2; column-gap: 56px; }\r
  .ct-leaf > .side-sheet > .fix, .ct-leaf > .side-sheet > .side-top { column-span: all; }\r
  .ct-leaf > .side-sheet > :is(figure, p, .gf-said, .rows, .side-out), .ct-leaf .side-shot { break-inside: avoid; }\r
  .ct-leaf > .side-sheet > h3 { break-after: avoid; }\r
}\r
\r
/* a phone: the recorder, the leaflet and the pile of cassettes in their true size */\r
.ct-deck { padding: 6px 12px; background: linear-gradient(#2a2a2b, #1a1a1b 12% 86%, #0d0d0e); }\r
.rm[data-style=place] .ct-deck { background: #07090a; }\r
.ct-line > :is(.ct-digits, .ct-loud) { flex: none; }\r
.ct-deck .ct-line > .ct-time { min-width: 36px; }\r
.ct-deck .ct-line { gap: 8px; height: 52px; --turned: #15110d; }\r
.ct-deck .ct-loud > .ct-sound { width: 58px; }\r
.ct-card { padding: 20px 18px 16px; font-size: 17px; }\r
.rm[data-style=place] .ct-card, .rm[data-style=place] .ct-under > .ct-shelves { background: var(--page); color: var(--ink); }\r
.ct-card .gf-turn { position: static; display: flex; align-items: center; gap: 10px; margin-top: 12px; padding: 0; }\r
.ct-card .gf-turn > .gf-all { margin-left: auto; }\r
.ct-card .gf-turn > .gf-at { min-width: 4.3em; font-size: 16px; }\r
.rm[data-phone] .ct-leaf .side-lead { display: none; }\r
.rm[data-phone] .ct-shelves { flex-wrap: wrap; gap: 0 22px; height: auto; padding: 0 18px 12px; }\r
.rm[data-phone] .ct-shelves .gf-band { flex-wrap: wrap; margin: 0; padding: 0; }\r
.rm[data-phone] .ct-shelves > .gf-all { display: none; }\r
.ct-bay { display: grid; gap: 3px; padding: 14px 10px 18px; background: linear-gradient(#070504, #1b110b 30%, #2a1a10); }\r
.ct-bay > .ct-tape { height: 46px; padding: 0 22px; font-size: 21px; --ink: #15110d; --red: #98101b; color: var(--ink);\r
  background: linear-gradient(#e6dac3, #cbbb9d) center / calc(100% - 22px) 30px no-repeat, linear-gradient(#3b3a3d, #201f22 14% 88%, #0f0f10); }\r
:root[data-theme=light] .ct-bay > .ct-tape { background: linear-gradient(#f7f2e7, #e2d9c7) center / calc(100% - 22px) 30px no-repeat, linear-gradient(#55565c, #35363b 14% 88%, #1c1d20); }\r
.ct-bay > .ct-tape.head { border: 0; font-size: 19px; }\r
.ct-bay > .ct-tape.head[aria-current] { background: linear-gradient(var(--red), var(--red)) center / calc(100% - 22px) 30px no-repeat, linear-gradient(#3b3a3d, #201f22 14% 88%, #0f0f10); }\r
.ct-bay > .ct-tape[aria-current]:not(.head) { box-shadow: none; }\r
.ct-bay > .ct-tape[aria-current]:not(.head) > span { padding-left: 9px; border-left: 7px solid var(--red); }\r
\r
@media (prefers-reduced-motion: reduce) { .rm *, .rm *::after { transition: none !important; } }\r
:root[data-motion=less] .rm *, :root[data-motion=less] .rm *::after { transition: none !important; }\r
\r
/* ---- the hall and the television of the desk ---- */\r
.rm[data-room=cut]:not([data-phone]) .ct-screen { background: #07090a; color: #eef0ee; border-radius: 0; }\r
.rm[data-style=place]:not([data-phone]) .ct-screen > .ct-still { position: relative; inset: auto; }\r
.rm[data-room=cut]:not([data-phone]) .ct-screen > .gf-own { inset: 4% 7%; }\r
.ct-screen .gf-own.says { align-content: center; gap: 26px; }\r
.ct-screen .gf-word { width: min(100%, 46rem); margin: 0; font-size: clamp(18px, 1.55vw, 30px); line-height: 1.45; text-wrap: pretty; }\r
.rm[data-style=place][data-film]:not([data-phone]) .rm-lay:has(> [data-on=screen])::after { content: none; }\r
.rm[data-style=place][data-film]:not([data-phone]) .rm-page { color: var(--ink); }\r
.rm[data-style=place].near .ct-over { display: block; }\r
.ct-grid { display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 0.55em 0.7em; grid-auto-rows: minmax(max-content, 1fr); height: 100%; padding: 0.8em 0.9em 0.7em; box-sizing: border-box; overflow-y: auto; scrollbar-width: thin; scrollbar-color: #5a6060 transparent; font-size: clamp(13px, calc(var(--w) * 0.0162), 21px); }\r
.ct-grid.few { grid-template-columns: repeat(7, minmax(0, 1fr)); }\r
.ct-grid.many { grid-template-columns: repeat(9, minmax(0, 1fr)); gap: 0.4em 0.5em; padding-block: 0.6em 0.4em; }\r
.ct-grid.many .ct-pic { min-height: 0; }\r
.ct-shot { display: grid; grid-template-rows: minmax(0, 1fr) auto; min-height: 0; gap: 0.25em; color: inherit; text-decoration: none; }\r
.ct-pic { position: relative; display: block; overflow: hidden; aspect-ratio: 16 / 9; background: #1a1f20; }\r
.ct-grid .ct-pic { aspect-ratio: auto; min-height: calc(var(--w) * 0.062); }\r
.ct-says { position: absolute; inset: 0.5em 0.6em 0; overflow: hidden; color: #aab4b1; font-size: max(12px, 0.72em); line-height: 1.3; mask: linear-gradient(#000 55%, transparent); }\r
.ct-pic > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }\r
.ct-pic > .gf-crop { position: absolute; inset: 0; height: 100%; }\r
.ct-pic > i { position: absolute; right: 0.4em; bottom: 0.4em; border: 0.42em solid transparent; border-left: 0.72em solid #fff; border-right: 0; filter: drop-shadow(0 0 2px #000); }\r
.ct-shot > b { overflow: hidden; font: 650 max(15px, 1.02em)/1.05 var(--head); letter-spacing: 0.01em; text-overflow: ellipsis; white-space: nowrap; }\r
.ct-shot:hover > .ct-pic { box-shadow: 0 0 0 3px #f3ecdf; }\r
.ct-shot:focus-visible { outline: 3px solid #ffd27a; outline-offset: 2px; }\r
.rm-page:is([data-on=wall], [data-on=board]) > .ct-words { height: 100%; box-sizing: border-box; padding: 0.4em 0.7em 1.6em; overflow-y: auto; scrollbar-width: none; font-size: clamp(15px, calc(var(--w) * 0.0345), 23px); mask: linear-gradient(#000 calc(100% - 40px), transparent calc(100% - 4px)); }\r
.rm-page[data-on=board] > .ct-words { font-size: clamp(15px, calc(var(--w) * 0.0365), 22px); }\r
.ct-words > h2:not(.vh) { margin: 0; font: 760 2.7em/0.98 var(--head); text-wrap: balance; }\r
.rm-page[data-on=wall] > .ct-about { display: flex; flex-direction: column; justify-content: center; padding-bottom: 0.4em; }\r
.rm-page[data-on=wall] > .ct-about > h2 { font-size: 3.4em; }\r
.rm-page[data-on=wall] > .ct-about > p { font-size: 1.5em; }\r
@media (max-height: 760px) { .rm-page[data-on=board] > .ct-about { padding: 0 0.6em 0.4em; } .rm-page[data-on=board] > .ct-about > h2 { font-size: 2.1em; } .rm-page[data-on=board] > .ct-about > p { margin: 0.35em 0; line-height: 1.3; } .rm-page[data-on=board] > .ct-about > .ct-menu { font-size: 1.05em; } }\r
.ct-words > h2 + p { margin: 0.6em 0; line-height: 1.42; text-wrap: pretty; }\r
.rm-page[data-on=wall] .gf-words h3 { font-size: 2.7em; line-height: 0.98; }\r
.ct-more .side-sheet { position: static; width: auto; max-width: none; padding: 0; background: none; box-shadow: none; border: 0; }\r
.ct-more .side-sheet > header:first-child { display: none; }\r
.ct-menu { display: grid; align-content: start; height: 100%; padding: 0.35em 0.2em 1.4em; box-sizing: border-box; overflow-y: auto; scrollbar-width: none; font: 650 clamp(15px, calc(var(--w) * 0.066), 24px)/1.15 var(--head); }\r
.ct-menu > a { display: flex; align-items: baseline; justify-content: space-between; gap: 0.6em; padding: 0.24em 0.5em; color: #eab39c; text-decoration: none; }\r
.ct-menu > a > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\r
.ct-menu > a > small { font-size: inherit; }\r
.ct-menu > a[aria-current] { background: #eab39c; color: #140d0a; }\r
.ct-menu > a:hover:not([aria-current]) { box-shadow: inset 0 0 0 1px #eab39c; }\r
.ct-words > .ct-menu { height: auto; padding: 0; font-size: 1.15em; overflow: visible; }\r
.ct-words > .ct-menu > a { padding-inline: 0; color: inherit; }\r
.ct-words > .ct-menu > a[aria-current] { padding-inline: 0.4em; background: #f3ecdf; color: #17110c; }\r
.rm-page[data-on=strip] { padding: 0 0.6em; box-sizing: border-box; }\r
.ct-help { display: grid; align-content: center; height: 100%; margin: 0; font-size: max(15px, calc(var(--h) * 0.34)); }\r
.ct-count, .ct-in { display: grid; align-content: center; justify-items: center; height: 100%; overflow: hidden; font: 700 max(15px, calc(var(--h) * 0.36))/1 var(--head); white-space: nowrap; }\r
.ct-in { justify-items: start; padding: 0 0.5em; font-size: max(15px, calc(var(--h) * 0.68)); }\r
.rm[data-room=cut] .pl { font: 700 clamp(15px, calc(var(--h) * 0.32), 28px)/1 var(--head); }\r
.rm[data-room=cut] .pl svg { width: min(100%, calc(var(--h) * 0.6)); height: calc(var(--h) * 0.6); fill: none; stroke: currentColor; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }\r
.rm[data-room=cut] .pl .ct-sign svg { fill: currentColor; stroke: none; }\r
.rm[data-room=cut] .pl:disabled { opacity: 0.32; background: none; }\r
.ct-piles { position: relative; height: 100%; }\r
.ct-piles > .ct-tape { position: absolute; padding: 0 0.3em; font: 650 clamp(13px, calc(var(--w) * 0.036), 21px)/1 var(--head); }\r
.ct-piles > .ct-tape[aria-current] { box-shadow: none; padding: 0 0.3em; background: #a5281c; color: #fff; }\r
.rm-page[data-on=counter] .ct-counter { color: #ffa14d; font-size: max(15px, calc(var(--h) * 0.52)); }\r
.rm-page[data-on=counter] .ct-counter::after { content: none; }\r
.rm-page[data-on=time] > .ct-time { display: block; appearance: none; width: 100%; height: calc(100% + 14px); margin: -7px 0; border: 0; background: linear-gradient(90deg, #ffa14d var(--at, 0%), transparent 0) center / 100% 4px no-repeat; }\r
.rm-page[data-on=time] > .ct-time::-webkit-slider-thumb { appearance: none; width: 14px; height: 14px; border-radius: 50%; background: #ffc38c; }\r
.rm-page[data-on=time] > .ct-time:disabled::-webkit-slider-thumb { opacity: 0; }\r
.rm[data-room=cut]:not([data-phone]) .ct-screen > .ct-still { position: absolute; inset: 0; width: 100%; height: 100%; }\r
.rm[data-room=cut]:not([data-phone]) .ct-still > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }\r
.rm[data-phone] .ct-screen .gf-word { font-size: 15px; line-height: 1.35; }\r
.rm[data-phone] .ct-screen .gf-word:not(:last-child) { display: none; }\r
}`;var ce=["left:1.439%;top:8.1%;width:29.474%;height:5.35%","left:1.754%;top:15.25%;width:29.474%;height:5.35%","left:1.649%;top:22.4%;width:29.474%;height:5.35%","left:0.404%;top:29.55%;width:29.474%;height:5.35%","left:2.0%;top:36.7%;width:29.474%;height:5.35%","left:1.93%;top:43.85%;width:29.474%;height:5.35%","left:1.175%;top:51.0%;width:29.474%;height:5.35%","left:1.298%;top:58.15%;width:29.474%;height:5.35%","left:0.368%;top:65.3%;width:29.474%;height:5.35%","left:0.842%;top:72.45%;width:29.474%;height:5.35%","left:1.702%;top:79.6%;width:29.474%;height:5.35%","left:1.754%;top:86.75%;width:29.474%;height:5.35%","left:1.439%;top:93.9%;width:29.474%;height:5.35%","left:33.684%;top:0.95%;width:29.474%;height:5.35%","left:34.053%;top:8.1%;width:29.474%;height:5.35%","left:35.404%;top:15.25%;width:29.474%;height:5.35%","left:34.193%;top:22.4%;width:29.474%;height:5.35%","left:34.632%;top:29.55%;width:29.474%;height:5.35%","left:34.035%;top:36.7%;width:29.474%;height:5.35%","left:34.895%;top:43.85%;width:29.474%;height:5.35%","left:35.246%;top:51.0%;width:29.474%;height:5.35%","left:34.316%;top:58.15%;width:29.474%;height:5.35%","left:33.947%;top:65.3%;width:29.474%;height:5.35%","left:34.211%;top:72.45%;width:29.474%;height:5.35%","left:33.684%;top:79.6%;width:29.474%;height:5.35%","left:34.281%;top:86.75%;width:29.474%;height:5.35%","left:35.123%;top:93.9%;width:29.474%;height:5.35%","left:67.579%;top:8.1%;width:29.474%;height:5.35%","left:68.246%;top:15.25%;width:29.474%;height:5.35%","left:68.737%;top:22.4%;width:29.474%;height:5.35%","left:68.333%;top:29.55%;width:29.474%;height:5.35%","left:67.053%;top:36.7%;width:29.474%;height:5.35%","left:67.667%;top:43.85%;width:29.474%;height:5.35%","left:67.035%;top:51.0%;width:29.474%;height:5.35%","left:67.333%;top:58.15%;width:29.474%;height:5.35%","left:67.368%;top:65.3%;width:29.474%;height:5.35%","left:68.649%;top:72.45%;width:29.474%;height:5.35%","left:67.614%;top:79.6%;width:29.474%;height:5.35%","left:67.93%;top:86.75%;width:29.474%;height:5.35%","left:67.211%;top:93.9%;width:29.474%;height:5.35%"];var it=.7,Ft=135,H=8,qt=160,Gt=2600,Nt=850,Wt={play:"M6 3.500 16.500 10 6 16.500z",pause:"M5 4h3.500v12H5zM11.500 4H15v12h-3.500z",full:"M3 8V3h5v2H5v3zM12 3h5v5h-2V5h-3zM17 12v5h-5v-2h3v-3zM8 17H3v-5h2v3h3z",sound:"M3 7.500h3L10.500 4v12L6 12.500H3zM12.500 7a4 4 0 0 1 0 6zM12.500 4a7 7 0 0 1 0 12v-1.800a5.200 5.200 0 0 0 0-8.400z"};K("cut",Ze);var f=null,c=null,p=null,_=!1,Xe=0,B=0,Kt=Object.assign(document.createElement("canvas"),{width:16,height:9}),ge=()=>!U()&&innerWidth>innerHeight&&We("cut"),V=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`,R=e=>{let t=i("span",{class:"ct-sign","aria-hidden":"true"});return t.innerHTML=`<svg viewBox="0 0 20 20" width="20" height="20"><path d="${Wt[e]}" fill="currentColor"/></svg>`,t},I=()=>!!(p&&!p.paused&&!p.ended),nt=()=>p?.duration>0?p.duration:c?.one.clip?.seconds||0;function me(){if(c?.one.clip){if(!p){let e=c;p=e.player(()=>e===c&&(ot(),e.screen.replaceChildren(i("p",{class:"ct-off",role:"status"},r("files.clip.off"))))),p.controls=!1,p.poster=e.still,p.crossOrigin="anonymous",p.volume=it,de(B);for(let t of["play","pause","ended","timeupdate","loadedmetadata","volumechange"])p.addEventListener(t,Y);p.addEventListener("click",Z),p.addEventListener("dblclick",()=>C()),e.screen.replaceChildren(p),p.focus({preventScroll:!0}),J()}p.play().catch(()=>{}),fe()}}var Z=()=>I()?p.pause():me(),Ut=e=>p&&(p.currentTime=Math.max(0,Math.min(nt()-.05,e)));function de(e){B=Math.max(0,Math.min(1,e)),p&&(p.muted=B===0,p.volume=B||it),Y()}function ot(){p?.pause(),p=null}var Vt=()=>c.screen.replaceChildren(c.face(f.style,f.phone,me));function Y(){if(!f)return;let e=p?.currentTime||0,t=nt(),{root:a}=f;a.classList.toggle("playing",I()),a.toggleAttribute("data-film",!!p);for(let n of a.querySelectorAll(".ct-time"))n.max=t||1,n.value=e,n.disabled=!p,n.setAttribute("aria-valuetext",`${V(e)} / ${V(t)}`),n.style.setProperty("--at",`${t?e/t*100:0}%`);for(let n of a.querySelectorAll(".ct-digits"))n.textContent=c?.one.clip?`${V(e)}${n.dataset.whole===void 0?"":` / ${V(t)}`}`:"-:--";for(let n of a.querySelectorAll(".ct-sound"))n.value=B*100,n.parentNode.style.setProperty("--turn",`${(B*2-1)*Ft}deg`),n.style.setProperty("--at",`${B*100}%`);for(let n of a.querySelectorAll("[data-key=toggle]"))n.replaceChildren(R(I()?"pause":"play")),n.setAttribute("aria-label",b(r(I()?"film.pause":"film.play")));for(let n of a.querySelectorAll("[data-key]"))n.disabled=!c?.one.clip}var et=0;function J(){if(clearTimeout(et),!f?.root.isConnected)return;let e=p?.readyState>=2?p:c?.screen.querySelector("img"),t=Kt.getContext("2d",{willReadFrequently:!0});try{t.fillRect(0,0,16,9),e&&(e===p||e.complete)&&t.drawImage(e,0,0,16,9);let{data:a}=t.getImageData(0,0,16,9),n=[0,0,0];for(let o=0;o<a.length;o+=4)for(let l=0;l<3;l++)n[l]+=a[o+l];f.root.style.setProperty("--light",`rgb(${n.map(o=>Math.round(Math.min(255,o/144*1.5))).join(" ")})`)}catch{f.root.style.removeProperty("--light")}I()&&!D()&&(et=setTimeout(J,qt))}function C(e=!_){if(!f||e===_)return;_=e;let{root:t}=f;_?t.requestFullscreen?.().catch(()=>{}):document.fullscreenElement===t&&document.exitFullscreen().catch(()=>{}),t.classList.toggle("near",_),pe(),_&&c.one.clip&&me()}function pe(){let{plate:e,stage:t}=f,a=_&&f.quad("screen");if(e.style.transition=D()?"none":`transform ${Nt}ms cubic-bezier(0.45, 0, 0.2, 1)`,!a)return void(e.style.transform="");let n=a.map(([h])=>h),o=a.map(([,h])=>h),l=Math.min(...n),s=Math.min(...o),d=Math.max(...n)-l,g=Math.max(...o)-s,u=Math.min(t.clientWidth/d,t.clientHeight/g);e.style.transform=`translate(${(t.clientWidth-d*u)/2-l*u-e.offsetLeft}px, ${(t.clientHeight-g*u)/2-s*u-e.offsetTop}px) scale(${u})`}document.addEventListener("fullscreenchange",()=>_&&!document.fullscreenElement&&C(!1));document.addEventListener("keydown",e=>{if(!(!f?.root.isConnected||document.querySelector("dialog[open]"))){if(e.key==="Escape"&&_)return e.stopPropagation(),C(!1);e.ctrlKey||e.metaKey||e.altKey||e.target.closest?.("input, textarea, select, button, a, summary")||!p||((e.key===" "||e.key==="k")&&(e.preventDefault(),e.stopPropagation(),Z()),e.key==="f"&&C())}},!0);function fe(){f&&(f.root.classList.remove("hushed"),clearTimeout(Xe),Xe=setTimeout(()=>I()&&!f.root.querySelector(".rm-page:has(:focus-visible)")&&f.root.classList.add("hushed"),Gt))}var rt=()=>i("input",{type:"range",class:"ct-time",min:0,max:1,step:.1,value:0,"aria-label":r("film.time"),oninput:e=>Ut(Number(e.target.value))}),lt=()=>i("input",{type:"range",class:"ct-sound",min:0,max:100,step:5,value:0,"aria-label":r("film.volume"),title:b(r("film.volume")),oninput:e=>de(e.target.value/100),onwheel:e=>(e.preventDefault(),de(B-Math.sign(e.deltaY)*.05))}),Yt=(e,...t)=>i("button",{type:"button",class:e,"data-key":"full",onclick:()=>C()},...t),he=e=>i("div",{class:"ct-line",role:"group","aria-label":r("film.keys")},c.one.clip&&[i("button",{type:"button",class:"ct-round","data-key":"toggle","data-keep":"film",onclick:Z}),rt(),i("span",{class:"ct-digits","data-whole":""}),i("span",{class:"ct-loud"},R("sound"),lt()),Yt("ct-round",R("full"))],e),tt=(e,t,a,...n)=>i("button",{type:"button",class:"pl","data-key":e,"aria-label":b(r(t)),title:b(r(t)),onclick:a},...n),st=()=>Ge(c.back[0],c.back[1]),Q=e=>c[e]&&Ne(`step-${e}`,c[e][0],c[e][1],e),Jt=()=>[{on:["screen"],node:c.screen},{on:["wall"],node:c.words},{on:["menu"],node:c.menu},{on:["strip"],node:c.one.clip?he():i("p",{class:"ct-help"},c.help)},{on:["back"],node:st()},{on:["prev"],node:Q("prev")||""},{on:["count"],node:i("span",{class:"ct-count"},c.count)},{on:["next"],node:Q("next")||""}],Qt=()=>[{on:["screen"],node:c.screen},{on:["board"],node:c.words},{on:["tapes"],node:Zt(c.tapes)},{on:["back"],node:st()},{on:["tape"],node:i("span",{class:"ct-in"},c.name)},{on:["counter"],node:i("div",{class:"ct-counter"},i("span",{class:"ct-digits"}))},{on:["time"],node:rt()},{on:["prev"],node:Q("prev")||""},{on:["play"],node:tt("toggle","film.play",Z,R("play"))},{on:["next"],node:Q("next")||""},{on:["knob"],node:i("div",{class:"ct-knob"},i("i",{"aria-hidden":"true"}),lt())},{on:["full"],node:tt("full","film.full",()=>C(),R("full"))}];function Zt(e){let t=ce.length,a=e.length<=t?e:[...e.slice(c.start(t-1),c.start(t-1)+t-1),c.rest(t-1)];return i("div",{class:"ct-piles"},a.map((n,o)=>(n.style.cssText=ce[o],n)))}function at(e){let{style:t,phone:a}=e,n=t==="office";return p||Vt(),f.leaf.replaceChildren(...(a?[c.one.clip&&i("div",{class:"ct-deck ct-night"},he()),i("div",{class:`ct-card ${n?"ct-paper":""}`},c.words,!n&&c.turn()),n?i("div",{class:"ct-bay"},c.heads,c.tapes.length>H?[c.tapes.slice(c.start(H),c.start(H)+H),c.rest(H)]:c.tapes,c.all):c.shelves,i("div",{class:`ct-leaf ${n?"ct-paper":""}`},c.leaf)]:[]).flat().filter(Boolean)),f.stage.querySelector(".ct-over").replaceChildren(c.one.clip?he():""),a?[{on:["screen"],node:c.screen,...!n&&{kind:"open",window:(o,l)=>[0,0,o,l]}}]:n?Qt():Jt()}var Xt=({style:e,phone:t,quad:a},n,o)=>t?e==="place"?n/c.band:(f.top()-6)*o:null;function ue(e,t){let a=c?.one===e.one&&p;if(a||ot(),c={...e,screen:a?c.screen:i("div",{class:"ct-screen"})},f)f.lay(at);else{let n=i("div",{class:"ct-under"}),o=i("div",{class:"ct-over ct-night"});f=Ue("cut",{box:t,lay:at,after:n,high:Xt,drawn:()=>(_&&pe(),J(),Y())}),Object.assign(f,{leaf:n,top:()=>Math.min(...f.raw("liner").map(([,l])=>l))}),f.stage.append(o),f.root.addEventListener("pointermove",fe,{passive:!0}),f.root.addEventListener("focusin",fe),new ResizeObserver(()=>_&&pe()).observe(f.stage)}return f.root.classList.toggle("no-film",!e.one.clip),requestAnimationFrame(()=>(Ke(),Y(),J())),f.root}var ct=()=>C(!0),dt=()=>{let e=f?.leaf.querySelector(".ct-leaf");return e?e.getBoundingClientRect().top-f.box.getBoundingClientRect().top+f.box.scrollTop-24:0};var pt=`@layer parts{/* The page "Cut from the game". gamefiles.js puts these rules on when the page is opened. */
.gf-wall { --edge-in: clamp(20px, 1.65vw, 32px); min-width: 0; }
.gf-one { position: relative; min-width: 0; }
.gf-link { text-decoration: none; }
.gf-link::after { content: ''; position: absolute; inset: 0; z-index: 2; }
.gf-link:focus-visible { outline: none; }
.gf-one .term { z-index: 3; }
.gf-one:has(.gf-link:focus-visible) { outline: 3px solid currentColor; outline-offset: 5px; }
.gf-one:hover .gf-link { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.13em; }

/* the name of the page and the shelves, over the scene and over the pictures */
.gf-head { display: flex; align-items: baseline; gap: clamp(24px, 3vw, 56px); padding: var(--above) var(--edge-in) 0; }
.sheet-page .gf-head h2 { flex: none; font: var(--page-name); }
.gf-band { display: flex; min-width: 0; gap: clamp(18px, 2vw, 34px); overflow-x: auto; scrollbar-width: none; }
.gf-band a { position: relative; flex: none; padding: 10px 0 14px; font-size: clamp(15px, 1.12vw, 17px); font-weight: 650; line-height: 1; text-decoration: none; white-space: nowrap; }
.gf-band a:not([aria-current]) { opacity: 0.84; }
.gf-band a:hover { opacity: 1; }
.gf-band a:focus-visible { outline-offset: -3px; }
.gf-band a[aria-current]::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 4px; background: var(--red); }
.gf-band small { margin-left: 7px; font: 500 var(--t1)/1 var(--sans); }

/* one thing in its scene */
.gf-at { min-width: 5.4em; text-align: center; font-variant-numeric: tabular-nums; white-space: nowrap; }
.gf-all { padding: 10px 0; margin-left: 10px; white-space: nowrap; text-underline-offset: 0.2em; }
/* the film on the stage */
.gf-film { position: absolute; z-index: 4; display: flex; align-items: center; gap: 14px; min-height: 0; padding: 0; border: 0; background: none; text-align: left; line-height: 1.3; translate: -34px -50%; }
.gf-film i { flex: none; display: grid; place-items: center; width: 68px; height: 68px; border-radius: 50%; background: var(--ink); box-shadow: 0 4px 22px rgb(0 0 0 / 0.35); }
.gf-film i::after { content: ''; margin-left: 5px; border: solid transparent; border-width: 11px 0 11px 18px; border-left-color: var(--page); }
.gf-film:hover i { scale: 1.06; }
.gf-film small { display: block; font-size: 0.94em; }
.gf-film.lit span { text-shadow: 0 0 10px rgb(0 0 0 / 0.75), 0 1px 2px rgb(0 0 0 / 0.7); }
.gf-off { display: grid; place-items: center; background: var(--night); color: var(--white); }
.sc-thing.says { height: auto !important; aspect-ratio: auto !important; }
.sc-thing.says > .gf-said, .gf-own.says > .gf-said { height: auto; padding: 18px 20px; border-radius: var(--round); background: var(--chat); color: var(--ink); box-shadow: var(--deep); font-size: 1.06rem; }
.sc-thing .dots, .gf-own .dots { image-rendering: pixelated; }

/* a thing without a scene stands on the calm ground */
.gf-own { position: absolute; inset: 0; display: grid; place-items: center; }
.gf-own > button { display: grid; grid-template: minmax(0, 1fr) / minmax(0, 1fr); place-items: center; width: 100%; height: 100%; min-height: 0; padding: 0; border: 0; background: none; cursor: zoom-in; }
.gf-own > button > img { max-width: min(100%, 1100px); max-height: 100%; min-width: min(100%, 420px); width: auto; height: auto; object-fit: contain; box-shadow: var(--deep); }
.gf-own > .gf-said { width: min(100%, 46rem); }
.gf-crop { position: relative; overflow: hidden; }
.gf-own > .gf-crop { display: block; max-width: 1100px; height: auto; box-shadow: var(--deep); }
.gf-own > .gf-crop > img, .gf-pic.gf-crop > img { position: absolute; min-width: 0; max-width: none; max-height: none; height: auto; object-fit: fill; box-shadow: none; }
.gf-typed { font: 500 clamp(1.05rem, 2.5vw, 3rem)/1.2 var(--mono); }
.gf-notes { display: grid; grid-template-columns: minmax(0, 1fr); gap: clamp(18px, 3.4vh, 40px); width: min(100%, 50rem); margin: 0; }
.gf-notes dt { font: 500 clamp(1rem, 1.4vw, 1.6rem)/1.35 var(--mono); overflow-wrap: anywhere; }
.gf-notes dd { margin: 5px 0 0; color: var(--soft); font-size: clamp(1rem, 1.06vw, 1.25rem); }

/* a shelf as pictures: rows that reach both edges */
.gf-shelf { display: grid; grid-template-columns: minmax(0, 1fr); gap: 30px; padding: 18px var(--edge-in) 58px; }
.gf-about { color: var(--soft); font-size: 1.06rem; }
.gf-row { display: flex; align-items: flex-start; gap: 20px; }
.gf-tile { flex: var(--a) 1 0; }
.gf-pic { position: relative; aspect-ratio: var(--a); overflow: hidden; background: var(--night); box-shadow: var(--shade); }
.gf-pic > img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 40%; }
.gf-pic.whole > img { object-fit: contain; }
.gf-play { display: flex; align-items: center; gap: 7px; min-height: 32px; padding: 0 12px 0 8px; border-radius: var(--round); background: var(--page); color: var(--ink); font-size: var(--t1); font-weight: 650; }
.gf-pic > .gf-play { position: absolute; left: 12px; bottom: 12px; }
.gf-say { padding-top: 11px; }
.gf-say h4 { margin: 0; font: 650 1.04rem/1.27 var(--sans); text-wrap: pretty; overflow-wrap: anywhere; }
.gf-say p { margin-top: 7px; max-width: 44em; font-size: 0.98rem; line-height: 1.45; }
.gf-say .gf-sure { margin-top: 5px; font-size: 0.86rem; color: var(--soft); }
.gf-tile.big h4 { font: 750 clamp(1.7rem, 1.9vw, 2.25rem)/1 var(--head); }
.gf-tile.told { padding: 18px 20px 20px; background: var(--page2); }
.gf-tile.told .gf-say { padding: 0; }

/* the panel */
.side-sheet > .gf-from, .side-lead + .note { margin-top: var(--s2); }
.gf-origin { font-size: 0.94em; }
.gf-question { color: var(--soft); }
.gf-mark { padding-left: var(--s3); border-left: 3px solid var(--field); font-size: var(--t1); }
.gf-mark b { font-weight: 650; }
.gf-more { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--s4); }
.gf-said > .msg { margin: 0; }
.gf-said .body { overflow-wrap: anywhere; }
.gf-out .plain::after { content: '\\2197'; margin-left: 2px; }
.gf-lost .trouble { margin: 32px var(--edge-in, 24px); }

@media (max-width: 1500px) and (min-width: 861px) { .gf-film { gap: 12px; font-size: 0.94rem; translate: -28px -50%; } .gf-film i { width: 56px; height: 56px; } }
@media (max-width: 860px), (max-height: 520px) {
  .gf-wall { --edge-in: 18px; }
  .gf-head { display: block; padding-top: 14px; }
  .gf-band { gap: 20px; margin: 4px calc(-1 * var(--edge-in)) 0; padding: 0 var(--edge-in); }
  .gf-band a { padding: 14px 0 15px; }
  .gf-own > button > img { min-width: 0; max-height: 60vh; }
  .gf-film { translate: -50% -50%; }
  .gf-film i { width: 56px; height: 56px; }
  .gf-film span { display: none; }
  .gf-shelf { gap: 22px; padding: 14px var(--edge-in) 34px; }
  .gf-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 12px; }
  .gf-row.of-big { grid-template-columns: minmax(0, 1fr); }
  .gf-row.odd > :last-child { grid-column: 1 / -1; }
  .gf-pic { aspect-ratio: 16 / 10; } .gf-pic:is(.whole, .gf-crop) { aspect-ratio: var(--a); }
  .gf-pic > .gf-play { left: 8px; bottom: 8px; }
  .gf-out .plain { display: inline-block; min-height: 40px; align-content: center; }
}
}`;var be={orb_room:["Inside the giant orb","Внутри сферы","Inde i kuglen"],watch:["Wrist watch","Наручные часы","Armbåndsur"],bunker_mod:["The whole bunker","Весь бункер","Hele bunkeren"],console:["Secret console","Тайный пульт","Hemmelig konsol"],puppet:["Puppet","Кукла","Dukken"],birth:["Birth of the boy","Рождение мальчика","Drengen fødes"],shoelace:["Shoelace","Шнурок","Snørebåndet"],the_end:["“the end”","«the end»","“the end”"],bunker_lift:["Elevator","Лифт","Elevatoren"],bunker_screens:["Four screens","Четыре экрана","Fire skærme"],globe:["Globe","Глобус","Globussen"],ceo_head:["Head of the CEO","Голова директора","Direktørens hoved"],cafeteria:["Cafeteria","Столовая","Kantinen"],pig_moments:["Pig on the farm","Свинья на ферме","Grisen på gården"],early_merge:["Early way in","Путь в Huddle","Tidlig vej ind"],huddle_cables:["Cables","Тросы","Kablerne"],huddle_gap:["Narrow gap","Узкая щель","Den smalle sprække"],patient_window:["Patient","Пациент","Patienten"],water_girl_longer:["Water girl","Русалка","Vandpigen"],boy_344:["343 movements","343 движения","343 bevægelser"],deer:["Deer on the beach","Олени на берегу","Hjorte på stranden"],club_car:["Golf cart","Гольф-кар","Golfbilen"],hanging_men:["Men under water","Люди под водой","Mænd under vandet"],ford_hidden:["Ford text","Текст Форда","Ford-teksten"],suitcase:["Secret suitcase","Тайный чемодан","Hemmelig kuffert"],weapons:["Weapons","Оружие","Våben"],albino_hats:["Beards and hair","Бороды и причёски","Skæg og hår"],counter_23:["Hidden counter","Скрытый счётчик","Skjult tæller"],e3_office:["Room from 2014","Комната 2014 года","Rummet fra 2014"],death_points:["Points for deaths","Очки за смерти","Point for dødsfald"],tank_watch:["Watch in the tank","Часы в баке","Ur i tanken"],lake:["Guards at the lake","Охрана у озера","Vagter ved søen"],train:["Small train","Маленький поезд","Lille tog"],flesh_stitcher:["Flesh stitcher","Flesh_Stitcher","Flesh_Stitcher"],board_drawing:["Drawing","Рисунок на доске","Tegningen"],other_boys:["Other clothes","Другая одежда","Andet tøj"],hay_second:["Second hay machine","Вторая сенная машина","Anden hømaskine"],button_panel:["Four buttons","Четыре кнопки","Fire knapper"],fifth_tape:["Unfinished tape","Недоделанная плёнка","Ufærdigt bånd"],temp_ramp:["Forgotten ramp","Забытый мостик","Glemt rampe"],robots:["Walking robots","Шагающие роботы","Gående robotter"],strokes_wall:["Strokes on the wall","Штрихи на стене","Streger på væggen"],lamps_depth:["13 lamps","13 ламп","13 lamper"],haha_door:["Door behind","Дверь на фоне","Døren bagved"],hay_machine:["Chicks and hay","Цыплята и сено","Kyllinger og hø"],br_m_logos:["Br and M","Br и M","Br og M"],gladblad:["GLADBLAD","GLADBLAD","GLADBLAD"],android_printer:["Android printer","Принтер Android","Android-printer"],acorn43_objects:["Two acorns","Два жёлудя","To agern"],clocks:["Office clocks","Часы в кабинете","Ure på kontoret"],picture_in_sound:["Picture in a sound","Картинка в звуке","Billede i en lyd"],picture_sound_plays:["That sound in the game","Этот звук в игре","Lyden i spillet"],crumpled_sheets:["Crumpled sheets","Мятые листы","Krøllede ark"],silent_hill_test:["Silent Hill 3","Silent Hill 3","Silent Hill 3"],red_mask:["Red mask","Красная маска","Rød maske"],chicks_bunker:["Chicks and bunker","Цыплята и бункер","Kyllinger og bunker"],darkroom_photo:["Third photo","Третье фото","Tredje foto"],transmitter_box:["Transmitter","Передатчик","Senderen"],counter_20:["Counter from 20","Счётчик с 20","Tæller fra 20"],cage_people:["People in the cage","Люди в клетке","Folk i buret"],red_buttons:["Red buttons","Красные кнопки","Røde knapper"],two_windows_03:["Two windows 03","Два окна 03","To vinduer 03"],children_trap:["17 children","17 детей","17 børn"],blinking_machine:["Blinking machine","Мигающая машина","Blinkende maskine"],water_girl_wakes:["What wakes her","Что будит русалку","Hvad vækker hende"],water_girl_voice:["Voice backwards","Голос наоборот","Stemme baglæns"],boy_reborn:["Boy is reborn","Boy is reborn","Boy is reborn"],one_lever_code:["One code","Один код","Én kode"],printer_wait:["Random sheet","Случайный лист","Tilfældigt ark"],ford_same:["Same Ford text","Один текст Форда","Samme Ford-tekst"],limbo_mugs:["LIMBO mugs","Кружки LIMBO","LIMBO-krus"],not_again:["notAgain","notAgain","notAgain"],cover_office:["PS4 cover","Обложка PS4","PS4-omslag"],shock_head:["Shockwave","Ударная волна","Chokbølgen"],test_menu:["Testers’ menu","Меню тестировщиков","Testmenu"],swim_45:["Swimming up","Подъём из воды","Op gennem vandet"],huddle_tank_roof:["Tank from above","Бак сверху","Tanken ovenfra"],number_tubes:["Number tubes","Трубки с цифрами","Talrør"],morse_terminal:["Morse terminal","Терминал Морзе","Morseterminal"],orb_flicker:["Flicker of the orbs","Мерцание сфер","Kuglernes flimren"],u_signs:["Seven U signs","Семь знаков U","Syv U-tegn"],waiting_scenes:["Waiting","Ожидание","Ventetid"],secret_arrow:["SecretArrow2","SecretArrow2","SecretArrow2"],farm_weeping:["Weeping","Плач на ферме","Gråd på gården"],lamps_dim:["Dim lamps","Тусклые лампы","Svage lamper"],pressure_meter:["Meter","Прибор у ворот","Måleren"],raindrops:["Raindrops","Капли дождя","Regndråber"],tape_reels:["Tape reels","Катушки","Båndspoler"],game_online:["Internet","Связь с интернетом","Internettet"],four_columns:["Four columns","Четыре столбика","Fire søjler"],guard_bodies:["Guard on patrol","Охранник внизу","Vagt på runde"],joycon_colours:["Joy-Con","Joy-Con","Joy-Con"],sorry_room:["“Sorry” room","Комната «Sorry»","“Sorry”-rummet"],dog_eyes:["Eyes of the dogs","Глаза собак","Hundenes øjne"],small_figures:["Three figures","Три фигурки","Tre figurer"],diorama_huddle:["Model landscape","Макет берега","Modellandskab"],game_boy:["Game Boy","Game Boy","Game Boy"],dev_comments:["Comments","Комментарии","Kommentarer"],state_names:["Names of steps","Названия шагов","Trinenes navne"],object_names:["Object names","Имена объектов","Objektnavne"],chicken_dennis:["Dennis","Dennis","Dennis"],cat:["Cat","Кошка","Katten"],limbo_boxes:["LIMBO machines","Машины из LIMBO","LIMBO-maskiner"],sorry_presents:["Presents","Подарки","Gaverne"],wait_helmet:["Under the helmet","Под шлемом","Under hjelmen"],boss_survives:["CEO survives","Директор выживает","Direktøren overlever"],one_letter:["One letter","Одна буква","Ét bogstav"],not_an_achievement:["Achievement","Достижение","Bedriften"],sound_notes:["Sound notes","Заметки в звуках","Lydnoter"],android_changes:["Android changes","Android","Android-ændringer"],huddle_skin:["Skin of the Huddle","Кожа Huddle","Huddles hud"],inner_names:["Inner names","Внутренние имена","Interne navne"],kid_to_work:["Child in the lab","Ребёнок в гостях","Barn på besøg"],patient_birds:["Birds","Птицы","Fuglene"],hidden_help:["Secret help","Тайная помощь","Hemmelig hjælp"],albino_fall:["Falling patients","Падение пациентов","Patienter falder"],build_date:["Build date","Дата сборки","Byggedato"],orb_counter:["Orb counter","Счёт сфер","Kugletæller"],shelf_cut:["Cut","Вырезанное","Skåret ud"],shelf_checked:["Checked","Проверено","Kontrolleret"],shelf_detail:["Curious things","Любопытное","Kuriosa"],shelf_all:["All as pictures","Все картинками","Alle som billeder"],monitor_flicker:["Light of the watch","Свет часов","Urets lys"]};var L=["cut","checked","detail"],ee=".more",P="all",aa=["compare","map","texture","text","render"],kt=330,ia="Before release",ft="interpretation",na=["after","render"],oa="dog_eyes",ra=20,la=34,sa=14,ca=22,ae={silent_hill_test:[308,194,864,290]},da="Build-date: 2016-11-22 17:54:59",pa=["så stille som muligt","BEDRE, start med at klippe hér!!!!","Bedre _ træder et trin og beholder den ene fod på jorden for at adskille dem","tænk på bidsk hund, skoen siger lidt klonk bedre med gummilyd","går lidt hurtigere, bedre"],_t={build_date:()=>i("p",{class:"gf-typed"},da),sound_notes:()=>i("dl",{class:"gf-notes"},pa.map((e,t)=>i("div",{},i("dt",{lang:"da"},e),i("dd",{},r(`files.note.${t+1}`)))))},fa={cut:[380,226,190],checked:[360,230,200],detail:[300,260,200]};K("files",pt);var O=()=>document.getElementById("page"),xe=new Map,w=null,y={},q={},j=0,X=null,$t=e=>{let t=i("span",{class:"gf-play"});return t.innerHTML='<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M6 4.500 15.500 10 6 15.500z" fill="currentColor"/></svg>',t.append(...[e].flat()),t},ve=({w:e,h:t})=>Math.max(e,t)<kt;function St(e,t,a=!1){let{src:n,small:o,w:l,h:s,narrow:d}=S(e);return i("img",{loading:a?"eager":"lazy",src:o,srcset:d<l?`${o} ${d}w, ${n} ${l}w`:void 0,sizes:d<l?t:void 0,alt:e.from||e.label?k(e.label||e.from):"",width:l,height:s,decoding:"async",class:ve(e)||e.file===`${oa}-1`?"dots":""})}var F=({seconds:e})=>`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`;function ht(e,t){let a=i("video",{src:ze(e.film),muted:!0,controls:!0,tabIndex:0,preload:"auto",onerror:t});return a.playsInline=!0,e.at&&a.addEventListener("loadedmetadata",()=>a.currentTime=e.at,{once:!0}),a}function ye({message:e}){if(!e)return"";let{id:t,who:a,ts:n,place:o,text:l}=e,s=re()>0&&!/[а-яё]/i.test(l);return i("div",{class:"gf-said"},Fe({name:a,shown:se(a),when:Oe(n),place:Pe(o),marks:s&&i("span",{class:"at"},r("moments.original")),body:i("div",{class:"body original","data-raw":"",lang:s?"en":void 0},qe(l,{})),acts:i("a",{href:`#view=messages&at=${t}`,class:"plain"},r("out.around"))}))}var ha=([e,t])=>i("a",{href:`#view=flow&find=${e}`,class:"plain",onclick:a=>y.finds?.at.has(e)&&!a.ctrlKey&&!a.metaKey&&!a.shiftKey&&(a.preventDefault(),y.pick(e))},x(t)),Ot=({link:e,message:t,text:a})=>t?i("a",{href:`#view=messages&at=${t}`,class:"plain"},x(a)):i("span",{class:"gf-out"},Le(e,x(a))),ga=/\d{1,2} [A-Z][a-z]+ \d{4}/,gt=({text:e})=>Date.parse(`${e[0].match(ga)?.[0]} UTC`)||1/0,ma=({links:e})=>i("p",{class:"gf-origin"},i("b",{},r("files.origin"))," ",e.length>0?Ot(e.reduce((t,a)=>gt(a)<gt(t)?a:t)):r("files.origin.check")),zt=e=>e.pictures.flatMap(t=>(t.parts||[t]).map(a=>({...a,from:t.from,by:a.label||t.from}))),ke=e=>zt(e).map(t=>({...S(t),name:t.label?k(t.label):v(e),about:k(t.from)}));function mt(e){let t=e.finds.map(([h])=>y.finds?.at.get(h)).filter(Boolean),a=ke(e),n=zt(e),o=(h,z)=>i("figure",{class:"side-shot"},i("button",{type:"button","aria-label":r("moments.enlarge",{name:k(h.by)}),style:`width: ${Math.round(Math.min(h.w*(ve(h)?1.5:1),460*h.w/h.h))+12}px`,onclick:()=>W(a,z,i)},St(h,"(max-width: 860px) 94vw, 560px",!z)),i("figcaption",{class:"note"},x(h.by))),l=(h,z)=>z&&[i("h3",{},r(h)),i("p",{},x(z))],s=e.clip?0:1,d=i("p",{class:"gf-mark"},i("b",{},r(`files.mark.${e.mark}`))," ",r(`files.mark.${e.mark}.about`)),[g,u]=[-1,1].map(h=>w.list[w.list.indexOf(e)+h]);return Ae({back:[r("view.files"),()=>M(e.id)],title:v(e),prev:[r("files.before.one"),g&&v(g),g&&(()=>M(g.id+ee))],next:[r("files.after.one"),u&&v(u),u&&(()=>M(u.id+ee))],close:()=>M(e.id),label:r("files.close")},i("div",{class:"side-top"},i("h2",{id:"side-title",tabIndex:-1},x(e.title)),i("p",{},i("b",{},r(`files.shelf.${e.shelf}`)),e.platform.length>0&&i("span",{},e.platform.map(h=>h===ia?b(r("files.before")):Te(h)).join(", ").replace(/^pc\b/,"Pc")))),n.slice(0,s).map(o),ma(e),e.question&&i("p",{class:"gf-question"},x(e.question)),i("p",{class:"side-lead"},x(e.short)),e.clip?.from&&i("p",{class:"note"},x(e.clip.from)),l("files.in",e.in_files),e.mark!==ft&&d,l("files.restored",e.restored),e.mark===ft&&d,n.length>s&&i("div",{class:"gf-more"},n.slice(s).map((h,z)=>o(h,z+s))),e.message&&[i("h3",{},r("moments.chat")),ye(e)],e.finds.length>0&&[i("h3",{},r("moments.finds")),t.length?i("div",{class:"rows"},t.map(h=>Ie(h,{pick:y.pick}))):i("p",{class:"side-out"},e.finds.map(ha))],e.links.length>0&&[i("h3",{},r("moments.proof")),i("div",{class:"side-out"},e.links.map(Ot))],e.by.length>0&&i("p",{class:"side-who"},i("b",{},r("moments.by"))," ",i("span",{"data-raw":""},e.by.map(h=>b(se(h))).join(", "))))}var ua=e=>`#view=files${e?`&item=${e}`:""}`,$=(e,t,...a)=>i("a",{...t,href:ua(e),onclick:n=>je(n)&&(n.preventDefault(),M(e))},...a),te=e=>e===L[0]?"":e;function M(e){let{one:t,side:a}=w,n=Mt(e);return xe.set(w.at,O().scrollTop),y.turn(e),E("files",{at:e}).then(()=>{let o=n.side&&!a,l=a&&!n.side&&n.one===t;n.side?O().querySelector("#side-title")?.focus({preventScroll:!0}):l&&O().querySelector(".gf-read")?.focus({preventScroll:!0}),n.wall||O().scrollTo({top:n.side?dt():0,behavior:(o||l)&&!D()?"smooth":"instant"})})}function Mt(e){let[t,a]=e.split("."),{entries:n}=w,o=n.find(({id:g})=>g===t),l=t===P,s=o?.shelf||[t,a].find(g=>L.includes(g))||L[0],d=n.filter(g=>g.shelf===s);return{shelf:s,list:d,wall:l,named:!!o,one:l?null:o||d[0],side:!!o&&`.${a}`===ee,known:!e||!!o||l||L.includes(t)}}var Lt=(e,t)=>[!t&&e.shelf===L[0]&&na.includes(A(e)?.kind)&&b(r(`files.shown.${A(e).kind}`)),e.mark!=="proven"&&b(r(`files.mark.${e.mark}`))].filter(Boolean),ba=(e,t)=>t&&k(t.place)!==v(e)&&b(r("files.place",{place:k(t.place)})),_e=(e,t,a,[n,o,l,s])=>i("img",{src:e,width:t,height:a,alt:"",loading:"lazy",style:`width: ${t/l*100}%; left: ${-n/l*100}%; top: ${-o/s*100}%`});function xa(e,t,a,n){let[o,l,s="#ffffff"]=a.now.play||[a.now.thing.box[0]+.05,a.now.thing.box[1]+.5];return i("button",{type:"button",class:`gf-film${/^#f/.test(s)?" lit":""}`,"data-keep":"film","aria-label":r("files.clip",{n:F(e.clip)}),style:`left: ${o*100}%; --ty: ${l*100}%; top: ${l*100}%; color: ${s}`,onclick:n},i("i",{"aria-hidden":"true"}),i("span",{},r("files.play",{n:F(e.clip)}),k(t.label)&&i("small",{},x(t.label))))}function wa(e,t,a,n){let{thing:o,front:l,now:s}=a;if(s.thing.still){let d=t.still&&re()>0&&t.still.in==="gamefiles"&&e.pictures.find(({file:g,ru:u})=>u&&g===t.still.name);t.still?o.append(i("button",{type:"button","data-keep":"still","aria-label":r("moments.enlarge",{name:v(e)}),onclick:()=>W(ke(e),0,i)},i("img",{src:d?S(d).src:Ye(t.still),alt:"",decoding:"async",onload:({target:g})=>g.naturalWidth<kt&&g.classList.add("dots")}))):e.message&&(o.classList.add("says"),o.append(ye(e)))}e.clip&&l.append(xa(e,t,a,n))}function va(e,t,a){let n=q[e.id];X??=Qe();let o=()=>X.show(n,e.id,t,s=>wa(e,n,s,a)).catch(()=>{}),l=t?null:Je(n).words.ink;return o(),O().style.setProperty("--sc-ink",l||"var(--ink)"),X.host}function ut(e,t,a,n){if(t==="place"&&q[e.id])return va(e,a,n);O().style.removeProperty("--sc-ink");let[o]=e.pictures,l=_t[e.id],s=ae[e.id];if(e.clip)return i("button",{type:"button",class:"ct-still","data-keep":"still","aria-label":r("files.clip",{n:F(e.clip)}),onclick:n},i("img",{src:S(e.clip.still).src,alt:"",decoding:"async"}),$t(b(r("files.play",{n:F(e.clip)}))));if(l)return i("div",{class:"gf-own live"},l());if(!o)return e.message||k(e.in_files)?i("div",{class:"gf-own says"},k(e.in_files)&&i("p",{class:"gf-word"},x(e.in_files)),e.message&&ye(e)):"";let{src:d,w:g,h:u}=S(A(e)),h={type:"button",class:"ct-still","data-keep":"still","aria-label":r("moments.enlarge",{name:v(e)}),onclick:()=>W(ke(e),0,i)};return s?i("button",{...h,class:"ct-still"},i("span",{class:"gf-crop",style:`aspect-ratio: ${s[2]} / ${s[3]}`},_e(d,g,u,s))):i("button",h,i("img",{src:d,width:g,height:u,alt:"",class:ve({w:g,h:u})?"dots":""}))}var ya=e=>{let t=Math.max(...e.split(/[\s.]/).map(a=>a.length));return`${e.length>la?" gf-long":""}${t>ca?" gf-longest-word":t>sa?" gf-long-word":""}`};function ka(e){let t=[...Lt(e),ba(e,q[e.id])].filter(Boolean);return i("article",{class:`gf-words${ya(v(e))}`,id:`file-${e.id}`,"data-item":e.id},i("h3",{},x(e.title)),i("p",{},x(e.short)),t.length>0&&i("p",{class:"gf-sure"},t.join(" · ")),i("p",{class:"ct-acts"},$(e.id+ee,{class:"button gf-read","data-keep":"read"},r("files.read")),e.clip&&i("button",{type:"button",class:"ct-full","data-key":"full","data-keep":"full",onclick:ct},r("film.full"))))}function _a({one:e,list:t,shelf:a}){let n=t.indexOf(e),o=(l,s,d)=>{let g=t[(n+l+t.length)%t.length];return $(g.id,{class:"gf-step","data-keep":`step-${d}`,"aria-label":`${b(r(s))}: ${v(g)}`,title:v(g)},De(d))};return i("nav",{class:"gf-turn","aria-label":r("files.others")},o(-1,"files.before.one","left"),i("span",{class:"gf-at","aria-live":"polite"},r("files.at",{n:n+1,all:t.length})),o(1,"files.after.one","right"),$(`${P}.${a}`,{class:"gf-all","data-keep":"all"},r("files.all",{n:le(t.length)})))}var Tt=({shelf:e,wall:t})=>i("nav",{class:"gf-band","aria-label":r("files.shelves")},L.map(a=>$(t?`${P}.${a}`:te(a),{"data-to":a,"data-keep":`shelf-${a}`,"aria-current":a===e?"true":null},r(`files.shelf.${a}`),i("small",{},String(w.entries.filter(n=>n.shelf===a).length))))),$a=e=>i("header",{class:"gf-head"},i("h2",{id:"page-title",tabIndex:-1},r("view.files")),Tt(e));function Sa(e){let t=e.querySelector(".gf-band"),a=t?.querySelector("[aria-current]");a&&(t.scrollLeft=a.offsetLeft-t.offsetLeft-60)}var Oa={id:"",clip:null},ie=({id:e,title:t})=>k(be[e]||t),bt=e=>t=>$(t.id,{class:"ct-tape","data-keep":`tape-${t.id}`,"aria-current":t===e.one?"true":null,"aria-label":v(t),title:v(t)},i("span",{},ie(t))),za={cut:"shelf_cut",checked:"shelf_checked",detail:"shelf_detail"},xt=(e,t,a,n)=>$(e,{class:`ct-tape ${t}`,"data-keep":`tape-${e||"cut"}`,title:a,"aria-label":a,...n},i("span",{},k(be[t==="head"?za[e||L[0]]:"shelf_all"]))),Ma=({list:e})=>i("div",{class:`ct-grid${e.length<=28?" few":e.length>48?" many":""}`},e.map(t=>{let a=A(t),n=ae[t.id];return $(t.id,{class:"ct-shot","data-keep":`file-${t.id}`,title:v(t)},i("span",{class:"ct-pic"},n?i("span",{class:"gf-crop",style:`aspect-ratio: ${n[2]} / ${n[3]}`},_e(S(a).src,a.w,a.h,n)):a&&i("img",{src:S(a,"small").src,alt:"",loading:"lazy",decoding:"async"}),!a&&i("span",{class:"ct-says","aria-hidden":"true"},b(x(t.short))),t.clip&&i("i",{"aria-hidden":"true"})),i("b",{},ie(t)))})),wt=({shelf:e,list:t,one:a,named:n})=>i("nav",{class:"ct-menu","aria-label":r(n?"files.others":"files.shelves")},n?t.map(o=>$(o.id,{"data-keep":`menu-${o.id}`,"aria-current":o===a?"true":null},i("span",{},ie(o)),i("small",{},o.clip?F(o.clip):""))):L.map(o=>$(te(o),{"data-keep":`shelf-${o}`,"aria-current":o===e?"true":null},i("span",{},r(`files.shelf.${o}`)),i("small",{},String(w.entries.filter(l=>l.shelf===o).length)))));function La(e){let{one:t,list:a,shelf:n}=e,o=a.indexOf(t),l=r("files.all",{n:le(a.length)});y.shelf!==n&&(j=0),y.shelf=n;let s=y.seen===t?null:o;y.seen=t;let d=m=>(s!==null&&(s<j||s>=j+m)&&(j=Math.floor(s/m)*m),s=null,j),g=m=>{let T=a.length-d(m)-m;return i("button",{type:"button",class:"ct-tape rest","data-keep":"tapes-rest",onclick:()=>(j=T>0?j+m:0,E("files"))},i("span",{},T>0?r("lines.side",{n:T}):r("film.tapes.first")))},u=i("div",{class:"ct-words"},i("h2",{id:"page-title",tabIndex:-1,class:"vh"},r("view.files")),ka(t)),h=i("div",{class:"ct-shelves"},Tt(e),$(`${P}.${n}`,{class:"gf-all","data-keep":"all"},l)),z=L.map(m=>xt(te(m),"head",b(r(`files.shelf.${m}`)),{"aria-current":m===n?"true":null})),[Bt,At]=(q[t.id]?.dark.phone.ratio||"390/300").split("/").map(Number);if(ge()){let{named:m,side:T}=e,ne=te(n),$e=(G,oe)=>m&&[b(r(oe)),()=>M(a[(o+G+a.length)%a.length].id)],Ct=i("div",{class:"ct-words ct-about"},i("h2",{id:"page-title",tabIndex:-1},r("view.files")),i("p",{},r(`files.shelf.${n}.about`)),He()!=="place"&&wt(e)),Se=wt(e);return m&&requestAnimationFrame(()=>Se.querySelector("[aria-current]")?.scrollIntoView({block:"nearest"})),ue({one:m?t:Oa,face:(G,oe,jt)=>m?ut(t,"office",oe,jt):Ma(e),player:G=>ht(t.clip,G),words:m?T?i("div",{class:"ct-words ct-more"},mt(t)):u:Ct,menu:Se,tapes:a.map(bt(m?e:{...e,one:null})),start:d,rest:g,name:m?ie(t):r("film.none"),help:r(m?"files.nofilm":"files.choose"),count:m?r("files.at",{n:o+1,all:a.length}):String(a.length),back:T?[()=>M(t.id),r("add.back")]:m?[()=>M(ne),r("files.back")]:["#view=more",r("view.more")],prev:$e(-1,"files.before.one"),next:$e(1,"files.after.one")},O())}return ue({one:t,still:t.clip&&S(t.clip.still).src,band:Bt/At,face:(m,T,ne)=>ut(t,m,T,ne),player:m=>ht(t.clip,m),words:u,shelves:h,heads:z,all:xt(`${P}.${n}`,"all",b(l)),turn:()=>_a(e),tapes:a.map(bt(e)),start:d,rest:g,leaf:mt(t)},O())}var vt=N();Me(()=>{vt!==N()&&(vt=N(),X?.host.isConnected&&E("files"))});var yt={android_changes:2},A=({id:e,pictures:[t]})=>_t[e]?void 0:t?.parts?.[yt[e]]?{...t,...t.parts[yt[e]],from:t.from}:t,Ta=[1.3,1.15,1.05],we=(e,t)=>{let a=A(e),n=ae[e.id];return n?n[2]/n[3]:a?Math.max(Ta[t],Math.min(3.4,a.w/a.h)):1.6};function Ba(e,t){let a=A(e),n=Lt(e),o=ae[e.id],l=i("article",{class:`gf-one gf-tile${t?"":" big"}${a?"":" told"}`,id:`file-${e.id}`,"data-item":e.id},a&&i("div",{class:`gf-pic kind-${a.kind}${o?" gf-crop":aa.includes(a.kind)?" whole":""}`},o?_e(S(a).src,a.w,a.h,o):St(a,`(max-width: 860px) 94vw, ${t&&we(e,t)<2?420:900}px`),e.clip&&$t(r("files.seconds",{n:e.clip.seconds}))),i("div",{class:"gf-say"},i("h4",{},$(e.id,{class:"gf-link","data-keep":`file-${e.id}`},x(e.title))),(!t||!a)&&i("p",{},x(e.short)),n.length>0&&i("p",{class:"gf-sure"},n.join(" · "))));return l.style.setProperty("--a",we(e,t).toFixed(3)),l}var Aa=(e,t,a,n)=>Ca(Be(e,o=>we(o,n),t,a,ra)).map(o=>i("div",{class:`gf-row${n?"":" of-big"}${o.length%2?" odd":""}`},o.map(l=>Ba(l,n)))),Ca=e=>e.reduce((t,a)=>a.length===1&&t.length?(t.at(-1).push(...a),t):[...t,a],[]);function ja(e){let{shelf:t,list:a}=e,n=O().clientWidth-(U()?28:2*Math.max(20,Math.min(32,innerWidth*.0165))),o=[3,2,1].map(s=>a.filter(d=>d.weight===s&&A(d))),l=a.filter(s=>!A(s));return l.length&&o[2].push(...l),i("div",{class:"gf-wall"},$a(e),i("section",{class:`gf-shelf of-${t}`,"data-shelf":t,"aria-label":r(`files.shelf.${t}`)},i("p",{class:"gf-about"},r(`files.shelf.${t}.about`)),o.map((s,d)=>s.length>0&&Aa(s,n,fa[t][d]*(n<1240?.84:1),d))))}document.addEventListener("keydown",e=>{let t={ArrowLeft:"left",ArrowRight:"right"}[e.key],a=document.querySelector("#page .rm");if(!t||!a||!a.checkVisibility()||e.ctrlKey||e.metaKey||e.altKey||document.querySelector("dialog[open]")||e.target.closest?.("input, textarea, select, video, [role=tablist]"))return;e.preventDefault();let n=w.list[(w.list.indexOf(w.one)+(t==="left"?-1:1)+w.list.length)%w.list.length];M(n.id)});async function yi({at:e="",...t}){y=t.finds?t:{...y,...t};let[a,n]=await Promise.all([Re().catch(()=>null),Ve().catch(()=>({}))]);if(!a)return i("div",{class:"gf-lost"},i("h2",{id:"page-title",tabIndex:-1},r("view.files")),i("div",{class:"trouble",role:"status"},i("p",{},r("files.off")),i("button",{type:"button",onclick:()=>E("files",{at:e})},r("error.again"))));q=n,w={entries:a};let o=Mt(e),l=y.at!==e;o.known||y.unknown?.(),w={entries:a,at:e,...o},y.at=e;let s=ge();s&&o.wall&&(o.one=o.list[0]);let d=o.wall&&!s?ja(o):La(o);return!o.wall||s?d:(Ee(d,()=>E("files",{at:w.at})),setTimeout(()=>Sa(d)),l&&setTimeout(()=>d.isConnected&&(O().scrollTop=xe.get(e)||0,xe.delete(e))),Ce(d,null))}export{yi as files};
