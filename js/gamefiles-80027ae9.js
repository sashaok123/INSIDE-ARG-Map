import{_38_a as rt,_38_b as lt,_38_c as st,_38_d as ct}from"./shared-270258f6.js";import{_46_c as nt,_46_d as ot}from"./shared-270258f6.js";import{_47_b as W}from"./shared-270258f6.js";import{h as tt,i as at,m as it}from"./chunk-d833899a.js";import{_17_a as et}from"./app-270258f6.js";import"./app-270258f6.js";import{_23_a as Xe,_23_b as $,_23_d as G,_23_i as v}from"./app-270258f6.js";import{_16_a as Ze}from"./app-270258f6.js";import{_36_c as Qe}from"./app-270258f6.js";import{_37_d as we,_37_f as Ye,_37_g as Je}from"./app-270258f6.js";import"./app-270258f6.js";import{_10_B as De,_10_M as U,_10__ as Pe,_10_da as Ge,_10_ja as re,_10_oa as We,_10_p as qe,_10_pa as Ne,_10_qa as Ke,_10_sa as Ue,_10_v as oe,_10_w as xe,_10_wa as Ve}from"./app-270258f6.js";import"./app-270258f6.js";import"./app-270258f6.js";import{_13_A as w,_13_z as S}from"./app-270258f6.js";import{_3_f as ie,_3_l as K,_3_o as Fe,_3_u as i}from"./app-270258f6.js";import{_14_F as He,_14_i as ne}from"./app-270258f6.js";import{_4_C as ae,_4_F as Re,_4_k as te,_4_q as x,_4_w as l}from"./app-270258f6.js";import"./app-270258f6.js";var dt=`@layer parts{/* The room of "Cut from the game" (cut_room.js): the glass, the recorder, the cassettes, the leaflet and the paper under them. */\r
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
.rm-page[data-traced] .ct-knob:focus-within { outline: none; }\r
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
.ct-grid.many .ct-pic { min-height: max(48px, calc(var(--w) * 0.043)); }\r
.ct-shot { display: grid; grid-template-rows: minmax(0, 1fr) auto; min-width: 0; min-height: 0; gap: 0.25em; color: inherit; text-decoration: none; }\r
.ct-pic { position: relative; display: block; overflow: hidden; aspect-ratio: 16 / 9; background: #1a1f20; }\r
.ct-grid .ct-pic { aspect-ratio: auto; min-height: calc(var(--w) * 0.062); }\r
.ct-says { position: absolute; inset: 0.5em 0.6em 0; overflow: hidden; color: #aab4b1; font-size: max(14px, 0.76em); line-height: 1.3; mask: linear-gradient(#000 55%, transparent); }\r
.ct-pic > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }\r
.ct-pic > .gf-crop { position: absolute; inset: 0; height: 100%; }\r
.ct-pic > i { position: absolute; right: 0.4em; bottom: 0.4em; border: 0.42em solid transparent; border-left: 0.72em solid #fff; border-right: 0; filter: drop-shadow(0 0 2px #000); }\r
.ct-shot > b { overflow: hidden; font: 650 max(15px, 1.02em)/1.05 var(--head); letter-spacing: 0.01em; text-overflow: ellipsis; white-space: nowrap; }\r
.ct-shot:hover > .ct-pic { box-shadow: 0 0 0 3px #f3ecdf; }\r
.ct-shot:focus-visible { outline: 3px solid #ffd27a; outline-offset: 2px; }\r
.rm-page:is([data-on=wall], [data-on=board]) > .ct-words { height: 100%; box-sizing: border-box; padding: 0.4em 0.7em 1.6em; overflow-y: auto; scrollbar-width: none; font-size: clamp(15px, calc(var(--w) * 0.0345), 23px); mask: linear-gradient(#000 calc(100% - 40px), transparent calc(100% - 4px)); }\r
.rm-page[data-on=board] > .ct-words { font-size: clamp(15px, calc(var(--w) * 0.0365), 22px); }\r
.rm-page[data-on=wall] > .ct-words:not(.ct-about) { padding: 1.2em .95em 1.6em; }\r
.ct-words > h2:not(.vh) { margin: 0; font: 760 2.7em/0.98 var(--head); text-wrap: balance; }\r
.rm-page[data-on=wall] > .ct-about { padding-inline: 1.55em; display: flex; flex-direction: column; justify-content: center; padding-bottom: 0.4em; }\r
.rm-page[data-on=wall] > .ct-about > h2 { font-size: 3.4em; }\r
.rm-page[data-on=wall] > .ct-about > p { font-size: 1.5em; }\r
.rm-page[data-on=board] > .ct-about { padding: 0 0.6em 0.25em; mask: none; display: flex; flex-direction: column; }\r
.rm-page[data-on=board] > .ct-about > h2 { font-size: 1.88em; }\r
.rm-page[data-on=board] > .ct-about > p { margin: 0.35em 0; line-height: 1.22; font-size: max(15px, 0.9em); order: 1; }\r
.rm-page[data-on=board] > .ct-about > .ct-menu { font-size: 1.05em; margin-top: 0.24em; }\r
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
.rm-page[data-on=strip] .ct-help { display: block; align-content: center; line-height: 1.02; }\r
.ct-count, .ct-in { display: grid; align-content: center; justify-items: center; height: 100%; overflow: hidden; font: 700 max(15px, calc(var(--h) * 0.36))/1 var(--head); white-space: nowrap; }\r
.ct-in { justify-items: start; padding: 0 0.5em; font-size: max(15px, calc(var(--h) * 0.68)); }\r
.rm[data-room=cut][data-style=office][data-light=dark]:has(.ct-about) .rm-page[data-on=tape] > .ct-in { color: #000; justify-items: safe center; }\r
@media (max-width: 1500px) {\r
  .rm[data-room=cut][data-style=office][data-light=dark]:lang(ru) .ct-piles > [data-keep=tape-board_drawing]:not([aria-current]) > span { position: relative; top: 1px; color: #000; }\r
}\r
.rm[data-room=cut] .pl { font: 700 clamp(18px, calc(var(--h) * 0.32), 28px)/1 var(--head); }\r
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
\r
.ct-shot[data-file=weapons] .ct-says {\r
  inset:0 4%; display:grid; place-items:center; text-align:center; mask:none;\r
  font:650 21px/1.03 var(--head); color:#f8eed8; text-wrap:balance;\r
}\r
.rm[data-room=cut][data-style=office]:not([data-phone]) {\r
  & .ct-shot > b {display:none}\r
  & .ct-shot {position:relative; display:block}\r
  & .ct-shot .ct-pic { height:100% }\r
  & .ct-shot::before, & .ct-piles .ct-tape[data-number]::before {content:attr(data-number); font:650 20px/1 var(--head)}\r
  & .ct-shot::before {position:absolute; top:0; left:0; z-index:1; padding:2px 5px; background:#080d0fe8; color:#fff;}\r
  & .ct-shot[data-file=weapons] .ct-says {padding-top:16px}\r
  & .ct-piles .ct-tape[data-number]::before {min-width:1.2em; padding-right:.19em}\r
  & .ct-piles .ct-tape[data-number] {font-size:20px}\r
  & .ct-shot[data-highlight] .ct-pic {outline:3px solid #f8d48e}\r
  & .ct-tape[data-highlight] {background:#962517; color:#fff}\r
}\r
\r
.ct-grid .ct-shot[data-highlight] .ct-pic { outline: 3px solid #f8d48e; outline-offset: -2px; }\r
\r
.rm-page:is([data-on=wall], [data-on=board]) > .ct-words.ct-more {\r
 scrollbar-width:auto; scrollbar-color:currentColor #8883; scrollbar-gutter:stable; mask:none;\r
}\r
.rm-page:is([data-on=wall], [data-on=board]) > .ct-words.ct-more > h2:not(.vh) {font-size:1.85em}\r
}`;var ve=["left:1.439%;top:8.1%;width:29.474%;height:5.35%","left:1.754%;top:15.25%;width:29.474%;height:5.35%","left:1.649%;top:22.4%;width:29.474%;height:5.35%","left:0.404%;top:29.55%;width:29.474%;height:5.35%","left:2.0%;top:36.7%;width:29.474%;height:5.35%","left:1.93%;top:43.85%;width:29.474%;height:5.35%","left:1.175%;top:51.0%;width:29.474%;height:5.35%","left:1.298%;top:58.15%;width:29.474%;height:5.35%","left:0.368%;top:65.3%;width:29.474%;height:5.35%","left:0.842%;top:72.45%;width:29.474%;height:5.35%","left:1.702%;top:79.6%;width:29.474%;height:5.35%","left:1.754%;top:86.75%;width:29.474%;height:5.35%","left:1.439%;top:93.9%;width:29.474%;height:5.35%","left:33.684%;top:0.95%;width:29.474%;height:5.35%","left:34.053%;top:8.1%;width:29.474%;height:5.35%","left:35.404%;top:15.25%;width:29.474%;height:5.35%","left:34.193%;top:22.4%;width:29.474%;height:5.35%","left:34.632%;top:29.55%;width:29.474%;height:5.35%","left:34.035%;top:36.7%;width:29.474%;height:5.35%","left:34.895%;top:43.85%;width:29.474%;height:5.35%","left:35.246%;top:51.0%;width:29.474%;height:5.35%","left:34.316%;top:58.15%;width:29.474%;height:5.35%","left:33.947%;top:65.3%;width:29.474%;height:5.35%","left:34.211%;top:72.45%;width:29.474%;height:5.35%","left:33.684%;top:79.6%;width:29.474%;height:5.35%","left:34.281%;top:86.75%;width:29.474%;height:5.35%","left:35.123%;top:93.9%;width:29.474%;height:5.35%","left:67.579%;top:8.1%;width:29.474%;height:5.35%","left:68.246%;top:15.25%;width:29.474%;height:5.35%","left:68.737%;top:22.4%;width:29.474%;height:5.35%","left:68.333%;top:29.55%;width:29.474%;height:5.35%","left:67.053%;top:36.7%;width:29.474%;height:5.35%","left:67.667%;top:43.85%;width:29.474%;height:5.35%","left:67.035%;top:51.0%;width:29.474%;height:5.35%","left:67.333%;top:58.15%;width:29.474%;height:5.35%","left:67.368%;top:65.3%;width:29.474%;height:5.35%","left:68.649%;top:72.45%;width:29.474%;height:5.35%","left:67.614%;top:79.6%;width:29.474%;height:5.35%","left:67.93%;top:86.75%;width:29.474%;height:5.35%","left:67.211%;top:93.9%;width:29.474%;height:5.35%"];var mt=.7,aa=135,V=8,ia=160,na=2600,oa=850,ra={play:"M6 3.500 16.500 10 6 16.500z",pause:"M5 4h3.500v12H5zM11.500 4H15v12h-3.500z",full:"M3 8V3h5v2H5v3zM12 3h5v5h-2V5h-3zM17 12v5h-5v-2h3v-3zM8 17H3v-5h2v3h3z",sound:"M3 7.500h3L10.500 4v12L6 12.500H3zM12.500 7a4 4 0 0 1 0 6zM12.500 4a7 7 0 0 1 0 12v-1.800a5.200 5.200 0 0 0 0-8.400z"};re("cut",dt);var m=null,p=null,g=null,M=!1,pt=0,I=0,la=Object.assign(document.createElement("canvas"),{width:16,height:9}),Oe=()=>!ne()&&innerWidth>innerHeight&&tt("cut"),le=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`,Y=e=>{let t=i("span",{class:"ct-sign","aria-hidden":"true"});return t.innerHTML=`<svg viewBox="0 0 20 20" width="20" height="20"><path d="${ra[e]}" fill="currentColor"/></svg>`,t},N=()=>!!(g&&!g.paused&&!g.ended),ut=()=>g?.duration>0?g.duration:p?.one.clip?.seconds||0;function ze(){if(p?.one.clip){if(!g){let e=p;g=e.player(()=>e===p&&(bt(),e.screen.replaceChildren(i("p",{class:"ct-off",role:"status"},l("files.clip.off"))))),g.controls=!1,g.poster=e.still,g.crossOrigin="anonymous",g.volume=mt,ye(I);for(let t of["play","pause","ended","timeupdate","loadedmetadata","volumechange"])g.addEventListener(t,se);g.addEventListener("click",pe),g.addEventListener("dblclick",()=>D()),e.screen.replaceChildren(g),g.focus({preventScroll:!0}),ce()}g.play().catch(()=>{}),_e()}}var pe=()=>N()?g.pause():ze(),sa=e=>g&&(g.currentTime=Math.max(0,Math.min(ut()-.05,e)));function ye(e){I=Math.max(0,Math.min(1,e)),g&&(g.muted=I===0,g.volume=I||mt),se()}function bt(){g?.pause(),g=null}var ca=()=>p.screen.replaceChildren(p.face(m.style,m.phone,ze));function se(){if(!m)return;let e=g?.currentTime||0,t=ut(),{root:a}=m;a.classList.toggle("playing",N()),a.toggleAttribute("data-film",!!g);for(let n of a.querySelectorAll(".ct-time"))n.max=t||1,n.value=e,n.disabled=!g,n.setAttribute("aria-valuetext",`${le(e)} / ${le(t)}`),n.style.setProperty("--at",`${t?e/t*100:0}%`);for(let n of a.querySelectorAll(".ct-digits"))n.textContent=p?.one.clip?`${le(e)}${n.dataset.whole===void 0?"":` / ${le(t)}`}`:"-:--";for(let n of a.querySelectorAll(".ct-sound"))n.value=I*100,n.parentNode.style.setProperty("--turn",`${(I*2-1)*aa}deg`),n.style.setProperty("--at",`${I*100}%`);for(let n of a.querySelectorAll("[data-key=toggle]"))n.replaceChildren(Y(N()?"pause":"play")),n.setAttribute("aria-label",x(l(N()?"film.pause":"film.play")));for(let n of a.querySelectorAll("[data-key]"))n.disabled=!p?.one.clip}var ft=0;function ce(){if(clearTimeout(ft),!m?.root.isConnected)return;let e=g?.readyState>=2?g:p?.screen.querySelector("img"),t=la.getContext("2d",{willReadFrequently:!0});try{t.fillRect(0,0,16,9),e&&(e===g||e.complete)&&t.drawImage(e,0,0,16,9);let{data:a}=t.getImageData(0,0,16,9),n=[0,0,0];for(let o=0;o<a.length;o+=4)for(let r=0;r<3;r++)n[r]+=a[o+r];m.root.style.setProperty("--light",`rgb(${n.map(o=>Math.round(Math.min(255,o/144*1.5))).join(" ")})`)}catch{m.root.style.removeProperty("--light")}N()&&!K()&&(ft=setTimeout(ce,ia))}function D(e=!M){if(!m||e===M)return;M=e;let{root:t}=m;M?t.requestFullscreen?.().catch(()=>{}):document.fullscreenElement===t&&document.exitFullscreen().catch(()=>{}),t.classList.toggle("near",M),ke(),M&&p.one.clip&&ze()}function ke(){let{plate:e,stage:t}=m,a=M&&m.quad("screen");if(e.style.transition=K()?"none":`transform ${oa}ms cubic-bezier(0.45, 0, 0.2, 1)`,!a)return void(e.style.transform="");let n=a.map(([c])=>c),o=a.map(([,c])=>c),r=Math.min(...n),s=Math.min(...o),f=Math.max(...n)-r,d=Math.max(...o)-s,h=Math.min(t.clientWidth/f,t.clientHeight/d);e.style.transform=`translate(${(t.clientWidth-f*h)/2-r*h-e.offsetLeft}px, ${(t.clientHeight-d*h)/2-s*h-e.offsetTop}px) scale(${h})`}document.addEventListener("fullscreenchange",()=>M&&!document.fullscreenElement&&D(!1));document.addEventListener("keydown",e=>{if(!(!m?.root.isConnected||document.querySelector("dialog[open]"))){if(e.key==="Escape"&&M)return e.stopPropagation(),D(!1);e.ctrlKey||e.metaKey||e.altKey||e.target.closest?.("input, textarea, select, button, a, summary")||!g||((e.key===" "||e.key==="k")&&(e.preventDefault(),e.stopPropagation(),pe()),e.key==="f"&&D())}},!0);function _e(){m&&(m.root.classList.remove("hushed"),clearTimeout(pt),pt=setTimeout(()=>N()&&!m.root.querySelector(".rm-page:has(:focus-visible)")&&m.root.classList.add("hushed"),na))}var xt=()=>i("input",{type:"range",class:"ct-time",min:0,max:1,step:.1,value:0,"aria-label":l("film.time"),oninput:e=>sa(Number(e.target.value))}),wt=()=>i("input",{type:"range",class:"ct-sound",min:0,max:100,step:5,value:0,"aria-label":l("film.volume"),title:x(l("film.volume")),oninput:e=>ye(e.target.value/100),onwheel:e=>(e.preventDefault(),ye(I-Math.sign(e.deltaY)*.05))}),da=(e,...t)=>i("button",{type:"button",class:e,"data-key":"full",onclick:()=>D()},...t),Se=e=>i("div",{class:"ct-line",role:"group","aria-label":l("film.keys")},p.one.clip&&[i("button",{type:"button",class:"ct-round","data-key":"toggle","data-keep":"film",onclick:pe}),xt(),i("span",{class:"ct-digits","data-whole":""}),i("span",{class:"ct-loud"},Y("sound"),wt()),da("ct-round",Y("full"))],e),ht=(e,t,a,...n)=>i("button",{type:"button",class:"pl","data-key":e,"aria-label":x(l(t)),title:x(l(t)),onclick:a},...n),vt=()=>nt(p.back[0],p.back[1]),de=e=>p[e]&&ot(`step-${e}`,p[e][0],p[e][1],e),pa=()=>[{on:["screen"],node:p.screen},{on:["wall"],node:p.words},{on:["menu"],node:p.menu},{on:["strip"],node:p.one.clip?Se():i("p",{class:"ct-help"},p.help)},{on:["back"],node:vt()},{on:["prev"],node:de("prev")||""},{on:["count"],node:i("span",{class:"ct-count"},p.count)},{on:["next"],node:de("next")||""}],fa=()=>[{on:["screen"],node:p.screen},{on:["board"],node:p.words},{on:["tapes"],node:yt(p.tapes)},{on:["back"],node:vt()},{on:["tape"],node:i("span",{class:"ct-in"},p.name)},{on:["counter"],node:i("div",{class:"ct-counter"},i("span",{class:"ct-digits"}))},{on:["time"],node:xt()},{on:["prev"],node:de("prev")||""},{on:["play"],node:ht("toggle","film.play",pe,Y("play"))},{on:["next"],node:de("next")||""},{on:["knob"],node:i("div",{class:"ct-knob"},i("i",{"aria-hidden":"true"}),wt())},{on:["full"],node:ht("full","film.full",()=>D(),Y("full"))}];function yt(e,t){let a=ve.length,n=e.length<=a?e:t?[...e.slice(0,a-1),t()]:[...e.slice(p.start(a-1),p.start(a-1)+a-1),p.rest(a-1)],r=[...p.screen.querySelector(".ct-grid")?.querySelectorAll(".ct-shot")||[]],s=i("div",{class:"ct-piles"}),f=new Map(r.map(h=>[h.dataset.file,h])),d=[];return n.forEach((h,c)=>{h.style.cssText=ve[c],s.append(h);let b=h.dataset.keep?.slice(5),L=f.get(b);L&&(h.dataset.number=L.dataset.number,d.push({id:b,node:h}))}),d.length&&$e(r,d),s}function $e(e,t=[]){let a=e.map(d=>({id:d.dataset.file,node:d})),n=history.state?.gameFile?.url===location.hash?history.state.gameFile.id:null,o=d=>{for(let h of[...a,...t])h.node.toggleAttribute("data-highlight",h.id===d)},r=d=>history.replaceState({...history.state,gameFile:{url:location.hash,id:d}},""),s,f=oe({rows:a,initial:n,open:r,preview(d){o(d),s?.select(d)}});t.length&&(s=oe({rows:t,initial:n,open:r,preview(d){f.select(d);let h=a.find(c=>c.id===d)?.node;h?.isConnected&&h.scrollIntoView({block:"nearest"})}}))}function ha(e,t){let a=p,n=e?a.words.querySelector(".ct-menu"):a.menu;if(!n||!a.shelvesList)return;let o=[...n.children].map((c,b)=>({id:a.shelvesList[b],node:c})),r=new Map,s=c=>(r.has(c)||r.set(c,a.shelfView(c)),r.get(c)),f=c=>[...s(c).grid.querySelectorAll("img")].map(b=>b.src),d=a.shelf;e||$e([...a.screen.querySelectorAll(".ct-shot")]);let h=d;oe({rows:o,initial:d,preload:c=>f(c).slice(0,8).forEach(b=>xe(b)),async preview(c,b){if(h===c)return;let{grid:L,tapes:F,heading:u,text:k,more:H}=s(c);if(await Promise.all(f(c).slice(0,8).map(xe)),!(!b()||p!==a)){h=c;for(let _ of o)_.id===c?_.node.setAttribute("aria-current","true"):_.node.removeAttribute("aria-current");if(a.words.querySelector("h2").textContent=u,a.words.querySelector("p").textContent=k,a.screen.replaceChildren(L),e){let _=t.find(B=>B.on.includes("tapes")),q=yt(F,H);_.node.replaceWith(q),_.node=q}else t.find(_=>_.on.includes("count")).node.textContent=String(F.length),$e([...L.querySelectorAll(".ct-shot")])}}})}function gt(e){let{style:t,phone:a}=e,n=t==="office";g||ca(),m.leaf.replaceChildren(...(a?[p.one.clip&&i("div",{class:"ct-deck ct-night"},Se()),i("div",{class:`ct-card ${n?"ct-paper":""}`},p.words,!n&&p.turn()),n?i("div",{class:"ct-bay"},p.heads,p.tapes.length>V?[p.tapes.slice(p.start(V),p.start(V)+V),p.rest(V)]:p.tapes,p.all):p.shelves,i("div",{class:`ct-leaf ${n?"ct-paper":""}`},p.leaf)]:[]).flat().filter(Boolean)),m.stage.querySelector(".ct-over").replaceChildren(p.one.clip?Se():"");let o=a?[{on:["screen"],node:p.screen,...!n&&{kind:"open",window:(r,s)=>[0,0,r,s]}}]:n?fa():pa();return a||ha(n,o),o}var ga=({style:e,phone:t,quad:a},n,o)=>t?e==="place"?n/p.band:(m.top()-6)*o:null;function Me(e,t){let a=p?.one===e.one&&g;if(a||bt(),p={...e,screen:a?p.screen:i("div",{class:"ct-screen"})},m)m.lay(gt);else{let n=i("div",{class:"ct-under"}),o=i("div",{class:"ct-over ct-night"});m=it("cut",{box:t,lay:gt,after:n,high:ga,drawn:()=>(M&&ke(),ce(),se())}),Object.assign(m,{leaf:n,top:()=>Math.min(...m.raw("liner").map(([,r])=>r))}),m.stage.append(o),m.root.addEventListener("pointermove",_e,{passive:!0}),m.root.addEventListener("focusin",_e),new ResizeObserver(()=>M&&ke()).observe(m.stage)}return m.root.classList.toggle("no-film",!e.one.clip),requestAnimationFrame(()=>(at(),se(),ce())),m.root}var kt=()=>D(!0),_t=()=>{let e=m?.leaf.querySelector(".ct-leaf");return e?e.getBoundingClientRect().top-m.box.getBoundingClientRect().top+m.box.scrollTop-24:0};var St=`@layer parts{/* The page "Cut from the game". gamefiles.js puts these rules on when the page is opened. */\r
.gf-wall { --edge-in: clamp(20px, 1.65vw, 32px); min-width: 0; }\r
.gf-one { position: relative; min-width: 0; }\r
.gf-link { text-decoration: none; }\r
.gf-link::after { content: ''; position: absolute; inset: 0; z-index: 2; }\r
.gf-link:focus-visible { outline: none; }\r
.gf-one .term { z-index: 3; }\r
.gf-one:has(.gf-link:focus-visible) { outline: 3px solid currentColor; outline-offset: 5px; }\r
.gf-one:hover .gf-link { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.13em; }\r
\r
/* the name of the page and the shelves, over the scene and over the pictures */\r
.gf-head { display: flex; align-items: baseline; gap: clamp(24px, 3vw, 56px); padding: var(--above) var(--edge-in) 0; }\r
.sheet-page .gf-head h2 { flex: none; font: var(--page-name); }\r
.gf-band { display: flex; min-width: 0; gap: clamp(18px, 2vw, 34px); overflow-x: auto; scrollbar-width: none; }\r
.gf-band a { position: relative; flex: none; padding: 10px 0 14px; font-size: clamp(15px, 1.12vw, 17px); font-weight: 650; line-height: 1; text-decoration: none; white-space: nowrap; }\r
.gf-band a:not([aria-current]) { opacity: 0.84; }\r
.gf-band a:hover { opacity: 1; }\r
.gf-band a:focus-visible { outline-offset: -3px; }\r
.gf-band a[aria-current]::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 4px; background: var(--red); }\r
.gf-band small { margin-left: 7px; font: 500 var(--t1)/1 var(--sans); }\r
\r
/* one thing in its scene */\r
.gf-at { min-width: 5.4em; text-align: center; font-variant-numeric: tabular-nums; white-space: nowrap; }\r
.gf-all { padding: 10px 0; margin-left: 10px; white-space: nowrap; text-underline-offset: 0.2em; }\r
/* the film on the stage */\r
.gf-film { position: absolute; z-index: 4; display: flex; align-items: center; gap: 14px; min-height: 0; padding: 0; border: 0; background: none; text-align: left; line-height: 1.3; translate: -34px -50%; }\r
.gf-film i { flex: none; display: grid; place-items: center; width: 68px; height: 68px; border-radius: 50%; background: var(--ink); box-shadow: 0 4px 22px rgb(0 0 0 / 0.35); }\r
.gf-film i::after { content: ''; margin-left: 5px; border: solid transparent; border-width: 11px 0 11px 18px; border-left-color: var(--page); }\r
.gf-film:hover i { scale: 1.06; }\r
.gf-film small { display: block; font-size: 0.94em; }\r
.gf-film.lit span { text-shadow: 0 0 10px rgb(0 0 0 / 0.75), 0 1px 2px rgb(0 0 0 / 0.7); }\r
.gf-off { display: grid; place-items: center; background: var(--night); color: var(--white); }\r
.sc-thing.says { height: auto !important; aspect-ratio: auto !important; }\r
.sc-thing.says > .gf-said, .gf-own.says > .gf-said { height: auto; padding: 18px 20px; border-radius: var(--round); background: var(--chat); color: var(--ink); box-shadow: var(--deep); font-size: 1.06rem; }\r
.sc-thing .dots, .gf-own .dots { image-rendering: pixelated; }\r
\r
/* a thing without a scene stands on the calm ground */\r
.gf-own { position: absolute; inset: 0; display: grid; place-items: center; }\r
.gf-own > button { display: grid; grid-template: minmax(0, 1fr) / minmax(0, 1fr); place-items: center; width: 100%; height: 100%; min-height: 0; padding: 0; border: 0; background: none; cursor: zoom-in; }\r
.gf-own > button > img { max-width: min(100%, 1100px); max-height: 100%; min-width: min(100%, 420px); width: auto; height: auto; object-fit: contain; box-shadow: var(--deep); }\r
.gf-own > .gf-said { width: min(100%, 46rem); }\r
.gf-crop { position: relative; overflow: hidden; }\r
.gf-own > .gf-crop { display: block; max-width: 1100px; height: auto; box-shadow: var(--deep); }\r
.gf-own > .gf-crop > img, .gf-pic.gf-crop > img { position: absolute; min-width: 0; max-width: none; max-height: none; height: auto; object-fit: fill; box-shadow: none; }\r
.gf-typed { font: 500 clamp(1.05rem, 2.5vw, 3rem)/1.2 var(--mono); }\r
.gf-notes { display: grid; grid-template-columns: minmax(0, 1fr); gap: clamp(18px, 3.4vh, 40px); width: min(100%, 50rem); margin: 0; }\r
.gf-notes dt { font: 500 clamp(1rem, 1.4vw, 1.6rem)/1.35 var(--mono); overflow-wrap: anywhere; }\r
.gf-notes dd { margin: 5px 0 0; color: var(--soft); font-size: clamp(1rem, 1.06vw, 1.25rem); }\r
\r
/* a shelf as pictures: rows that reach both edges */\r
.gf-shelf { display: grid; grid-template-columns: minmax(0, 1fr); gap: 30px; padding: 18px var(--edge-in) 58px; }\r
.gf-about { color: var(--soft); font-size: 1.06rem; }\r
.gf-row { display: flex; align-items: flex-start; gap: 20px; }\r
.gf-tile { flex: var(--a) 1 0; }\r
.gf-pic { position: relative; aspect-ratio: var(--a); overflow: hidden; background: var(--night); box-shadow: var(--shade); }\r
.gf-pic > img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 40%; }\r
.gf-pic.whole > img { object-fit: contain; }\r
.gf-play { display: flex; align-items: center; gap: 7px; min-height: 32px; padding: 0 12px 0 8px; border-radius: var(--round); background: var(--page); color: var(--ink); font-size: var(--t1); font-weight: 650; }\r
.gf-pic > .gf-play { position: absolute; left: 12px; bottom: 12px; }\r
.gf-say { padding-top: 11px; }\r
.gf-say h4 { margin: 0; font: 650 1.04rem/1.27 var(--sans); text-wrap: pretty; overflow-wrap: anywhere; }\r
.gf-say p { margin-top: 7px; max-width: 44em; font-size: 0.98rem; line-height: 1.45; }\r
.gf-say .gf-sure { margin-top: 5px; font-size: 0.86rem; color: var(--soft); }\r
.gf-tile.big h4 { font: 750 clamp(1.7rem, 1.9vw, 2.25rem)/1 var(--head); }\r
.gf-tile.told { padding: 18px 20px 20px; background: var(--page2); }\r
.gf-tile.told .gf-say { padding: 0; }\r
\r
/* the panel */\r
.side-sheet > .gf-from, .side-lead + .note { margin-top: var(--s2); }\r
.gf-origin { font-size: 0.94em; }\r
.gf-question { color: var(--soft); }\r
.gf-mark { padding-left: var(--s3); border-left: 3px solid var(--field); font-size: var(--t1); }\r
.gf-mark b { font-weight: 650; }\r
.gf-more { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--s4); }\r
.gf-said > .msg { margin: 0; }\r
.gf-said .body { overflow-wrap: anywhere; }\r
.gf-out .plain::after { content: '\\2197'; margin-left: 2px; }\r
.gf-lost .trouble { margin: 32px var(--edge-in, 24px); }\r
\r
@media (max-width: 1500px) and (min-width: 861px) { .gf-film { gap: 12px; font-size: 0.94rem; translate: -28px -50%; } .gf-film i { width: 56px; height: 56px; } }\r
@media (max-width: 860px), (max-height: 520px) {\r
  .gf-wall { --edge-in: 18px; }\r
  .gf-head { display: block; padding-top: 14px; }\r
  .gf-band { gap: 20px; margin: 4px calc(-1 * var(--edge-in)) 0; padding: 0 var(--edge-in); }\r
  .gf-band a { padding: 14px 0 15px; }\r
  .gf-own > button > img { min-width: 0; max-height: 60vh; }\r
  .gf-film { translate: -50% -50%; }\r
  .gf-film i { width: 56px; height: 56px; }\r
  .gf-film span { display: none; }\r
  .gf-shelf { gap: 22px; padding: 14px var(--edge-in) 34px; }\r
  .gf-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 12px; }\r
  .gf-row.of-big { grid-template-columns: minmax(0, 1fr); }\r
  .gf-row.odd > :last-child { grid-column: 1 / -1; }\r
  .gf-pic { aspect-ratio: 16 / 10; } .gf-pic:is(.whole, .gf-crop) { aspect-ratio: var(--a); }\r
  .gf-pic > .gf-play { left: 8px; bottom: 8px; }\r
  .gf-out .plain { display: inline-block; min-height: 40px; align-content: center; }\r
}\r
}`;var Le={orb_room:["Inside the giant orb","Внутри сферы","Inde i kuglen"],watch:["Wrist watch","Наручные часы","Armbåndsur"],bunker_mod:["The whole bunker","Весь бункер","Hele bunkeren"],console:["Secret console","Тайный пульт","Hemmelig konsol"],puppet:["Puppet","Кукла","Dukken"],birth:["Birth of the boy","Рождение мальчика","Drengen fødes"],shoelace:["Shoelace","Шнурок","Snørebåndet"],the_end:["“the end”","«the end»","“the end”"],bunker_lift:["Bunker lift","Лифт бункера","Bunkerlift"],bunker_screens:["Four screens","Четыре экрана","Fire skærme"],globe:["Globe","Глобус","Globussen"],ceo_head:["Head of the CEO","Голова директора","Direktørens hoved"],cafeteria:["Cafeteria","Столовая","Kantinen"],pig_moments:["Pig on the farm","Свинья на ферме","Grisen på gården"],early_merge:["Early way in","Путь в Huddle","Tidlig vej ind"],huddle_cables:["Cables","Тросы","Kablerne"],huddle_gap:["Narrow gap","Узкая щель","Den smalle sprække"],patient_window:["Patient","Пациент","Patienten"],water_girl_longer:["Water girl","Русалка","Vandpigen"],boy_344:["343 movements","343 движения","343 bevægelser"],deer:["Deer on the beach","Олени на берегу","Hjorte på stranden"],club_car:["Golf cart","Гольф-кар","Golfbilen"],hanging_men:["Men under water","Люди под водой","Mænd under vandet"],ford_hidden:["Ford text","Текст Форда","Ford-teksten"],suitcase:["Secret suitcase","Тайный чемодан","Hemmelig kuffert"],weapons:["Weapons","Оружие","Våben"],albino_hats:["Beards and hair","Бороды и причёски","Skæg og hår"],counter_23:["Hidden counter","Скрытый счётчик","Skjult tæller"],e3_office:["Room from 2014","Комната 2014 года","Rummet fra 2014"],death_points:["Points for deaths","Очки за смерти","Point for dødsfald"],tank_watch:["Watch in the tank","Часы в баке","Ur i tanken"],lake:["Guards at the lake","Охрана у озера","Vagter ved søen"],train:["Small train","Маленький поезд","Lille tog"],flesh_stitcher:["Flesh stitcher","Flesh_Stitcher","Flesh_Stitcher"],board_drawing:["Drawing","Рисунок на доске","Tegningen"],other_boys:["Other clothes","Другая одежда","Andet tøj"],hay_second:["Hay machine 2","Вторая машина","Hømaskine 2"],button_panel:["Four buttons","Четыре кнопки","Fire knapper"],fifth_tape:["Tape 5","Пятая плёнка","Bånd 5"],temp_ramp:["Forgotten ramp","Забытый мостик","Glemt rampe"],robots:["Walking robots","Шагающие роботы","Gående robotter"],strokes_wall:["Strokes on the wall","Штрихи на стене","Streger på væggen"],lamps_depth:["13 lamps","13 ламп","13 lamper"],haha_door:["Door behind","Дверь на фоне","Døren bagved"],hay_machine:["Chicks and hay","Цыплята и сено","Kyllinger og hø"],br_m_logos:["Br and M","Br и M","Br og M"],gladblad:["GLADBLAD","GLADBLAD","GLADBLAD"],android_printer:["Android printer","Принтер Android","Android-printer"],acorn43_objects:["Two acorns","Два жёлудя","To agern"],clocks:["Office clocks","Часы в кабинете","Ure på kontoret"],picture_in_sound:["Image in sound","Рисунок в звуке","Billede i lyd"],picture_sound_plays:["Orb audio","Звук у сферы","Lyd ved kuglen"],crumpled_sheets:["Crumpled sheets","Мятые листы","Krøllede ark"],silent_hill_test:["Silent Hill 3","Silent Hill 3","Silent Hill 3"],red_mask:["Red mask","Красная маска","Rød maske"],chicks_bunker:["Chicks and bunker","Цыплята и бункер","Kyllinger og bunker"],darkroom_photo:["Third photo","Третье фото","Tredje foto"],transmitter_box:["Transmitter","Передатчик","Senderen"],counter_20:["Counter from 20","Счётчик с 20","Tæller fra 20"],cage_people:["People in the cage","Люди в клетке","Folk i buret"],red_buttons:["Red buttons","Красные кнопки","Røde knapper"],two_windows_03:["Two 03s","Два окна 03","To vinduer 03"],children_trap:["17 children","17 детей","17 børn"],blinking_machine:["Blinking machine","Мигающая машина","Blinkende maskine"],water_girl_wakes:["What wakes her","Что будит русалку","Hvad vækker hende"],water_girl_voice:["Voice backwards","Голос наоборот","Stemme baglæns"],boy_reborn:["Boy is reborn","Boy is reborn","Boy is reborn"],one_lever_code:["Bunker code","Код бункера","Bunkerkode"],printer_wait:["Random sheet","Случайный лист","Tilfældigt ark"],ford_same:["Same Ford text","Один текст Форда","Samme Ford-tekst"],limbo_mugs:["LIMBO mugs","Кружки LIMBO","LIMBO-krus"],not_again:["notAgain","notAgain","notAgain"],cover_office:["PS4 cover","Обложка PS4","PS4-omslag"],shock_head:["Shockwave","Ударная волна","Chokbølgen"],test_menu:["Test menu","Тестовое меню","Testmenu"],swim_45:["Swimming up","Подъём из воды","Op gennem vandet"],huddle_tank_roof:["Tank from above","Бак сверху","Tanken ovenfra"],number_tubes:["Number tubes","Трубки с цифрами","Talrør"],morse_terminal:["Morse terminal","Терминал Морзе","Morseterminal"],orb_flicker:["Flicker of the orbs","Мерцание сфер","Kuglernes flimren"],u_signs:["Seven U signs","Семь знаков U","Syv U-tegn"],waiting_scenes:["Waiting","Ожидание","Ventetid"],secret_arrow:["SecretArrow2","SecretArrow2","SecretArrow2"],farm_weeping:["Weeping","Плач на ферме","Gråd på gården"],lamps_dim:["Dim lamps","Тусклые лампы","Svage lamper"],pressure_meter:["Meter","Прибор у ворот","Måleren"],raindrops:["Raindrops","Капли дождя","Regndråber"],tape_reels:["Tape reels","Катушки","Båndspoler"],game_online:["Internet","Связь с интернетом","Internettet"],four_columns:["Four columns","Четыре столбика","Fire søjler"],guard_bodies:["Guard on patrol","Охранник внизу","Vagt på runde"],joycon_colours:["Joy-Con","Joy-Con","Joy-Con"],sorry_room:["“Sorry” room","Комната «Sorry»","“Sorry”-rummet"],dog_eyes:["Eyes of the dogs","Глаза собак","Hundenes øjne"],small_figures:["Three figures","Три фигурки","Tre figurer"],diorama_huddle:["Model landscape","Макет берега","Modellandskab"],game_boy:["Game Boy","Game Boy","Game Boy"],dev_comments:["Comments","Комментарии","Kommentarer"],state_names:["Names of steps","Названия шагов","Trinenes navne"],object_names:["Object names","Имена объектов","Objektnavne"],chicken_dennis:["Dennis","Dennis","Dennis"],cat:["Cat","Кошка","Katten"],limbo_boxes:["LIMBO machines","Машины из LIMBO","LIMBO-maskiner"],sorry_presents:["Presents","Подарки","Gaverne"],wait_helmet:["Under the helmet","Под шлемом","Under hjelmen"],boss_survives:["CEO survives","Директор выживает","Direktøren overlever"],one_letter:["One letter","Одна буква","Ét bogstav"],not_an_achievement:["Achievement","Достижение","Bedriften"],sound_notes:["Sound notes","Заметки в звуках","Lydnoter"],android_changes:["Android changes","Android","Android-ændringer"],huddle_skin:["Skin of the Huddle","Кожа Huddle","Huddles hud"],inner_names:["Inner names","Внутренние имена","Interne navne"],kid_to_work:["Child in the lab","Ребёнок в гостях","Barn på besøg"],patient_birds:["Birds","Птицы","Fuglene"],hidden_help:["Secret help","Тайная помощь","Hemmelig hjælp"],albino_fall:["Falling patients","Падение пациентов","Patienter falder"],build_date:["Build date","Дата сборки","Byggedato"],orb_counter:["Orb counter","Счёт сфер","Kugletæller"],shelf_cut:["Cut","Вырезанное","Skåret ud"],shelf_checked:["Checked","Проверено","Kontrolleret"],shelf_detail:["Curious things","Любопытное","Kuriosa"],shelf_all:["All as pictures","Все картинками","Alle som billeder"],monitor_flicker:["Light of the watch","Свет часов","Urets lys"]};var A=["cut","checked","detail"],he=".more",Q="all",ba=["compare","map","texture","text","render"],Rt=330,xa="Before release",$t="interpretation",wa=["after","render"],va="dog_eyes",ya=20,ka=34,_a=14,Sa=22,ge={silent_hill_test:[308,194,864,290]},$a="Build-date: 2016-11-22 17:54:59",Oa=["så stille som muligt","BEDRE, start med at klippe hér!!!!","Bedre _ træder et trin og beholder den ene fod på jorden for at adskille dem","tænk på bidsk hund, skoen siger lidt klonk bedre med gummilyd","går lidt hurtigere, bedre"],Ft={build_date:()=>i("p",{class:"gf-typed"},$a),sound_notes:()=>i("dl",{class:"gf-notes"},Oa.map((e,t)=>i("div",{},i("dt",{lang:"da"},e),i("dd",{},l(`files.note.${t+1}`)))))},za={cut:[380,226,190],checked:[360,230,200],detail:[300,260,200]};re("files",St);var C=()=>document.getElementById("page"),Te=new Map,y=null,T={},Z={},fe=null,Ot="",zt="",P=0,Ht=e=>{let t=i("span",{class:"gf-play"});return t.innerHTML='<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M6 4.500 15.500 10 6 15.500z" fill="currentColor"/></svg>',t.append(...[e].flat()),t},je=({w:e,h:t})=>Math.max(e,t)<Rt;function qt(e,t,a=!1){let{src:n,small:o,w:r,h:s,narrow:f}=$(e);return i("img",{loading:a?"eager":"lazy",src:o,srcset:f<r?`${o} ${f}w, ${n} ${r}w`:void 0,sizes:f<r?t:void 0,alt:e.from||e.label?S(e.label||e.from):"",width:r,height:s,decoding:"async",class:je(e)||e.file===`${va}-1`?"dots":""})}var X=({seconds:e})=>`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`;function Mt(e,t){let a=i("video",{src:He(e.film),muted:!0,controls:!0,tabIndex:0,preload:"auto",onerror:t});return a.playsInline=!0,e.at&&a.addEventListener("loadedmetadata",()=>a.currentTime=e.at,{once:!0}),a}function Ee({message:e}){if(!e)return"";let{id:t,who:a,ts:n,place:o,text:r}=e,s=te()>0&&!/[а-яё]/i.test(r);return i("div",{class:"gf-said"},Je({name:a,messageId:t,shown:we(a),when:Re(n),place:Ye(o),marks:s&&i("span",{class:"at"},l("moments.original")),body:i("div",{class:"body original","data-raw":"",lang:s?"en":void 0},Qe(r,{})),acts:i("a",{href:`#view=messages&at=${t}`,class:"plain"},l("out.around"))}))}var Ma=([e,t])=>i("a",{href:`#view=flow&find=${e}`,class:"plain",onclick:a=>T.finds?.at.has(e)&&!a.ctrlKey&&!a.metaKey&&!a.shiftKey&&(a.preventDefault(),T.pick(e))},w(t)),Dt=({link:e,message:t,text:a})=>t?i("a",{href:`#view=messages&at=${t}`,class:"plain"},w(a)):i("span",{class:"gf-out"},qe(e,w(a))),La=/\d{1,2} [A-Z][a-z]+ \d{4}/,Lt=({text:e})=>Date.parse(`${e[0].match(La)?.[0]} UTC`)||1/0,Ba=({links:e})=>i("p",{class:"gf-origin"},i("b",{},l("files.origin"))," ",e.length>0?Dt(e.reduce((t,a)=>Lt(a)<Lt(t)?a:t)):l("files.origin.check")),Ta=e=>e?.replace(/^\*\*(.+?)\*\*\s+.*?(?=Frame of the game,|Кадр из игры,|Billede fra spillet,)/s,"$1 ").replaceAll("**",""),me=e=>e.pictures.flatMap(t=>{let a=t.from?.map(Ta);return(t.parts||[t]).map(n=>({...n,from:a,by:n.label||a}))}).concat(et(e.id)),Pt=e=>me(e).map(t=>({...$(t),name:t.label?S(t.label):v(e),about:S(t.from)})),Ca={"button_panel-1":{y:[.5]},"clocks-1":{x:[1/3,2/3],y:[.5]},"strokes_wall-1":{x:[],y:[.465,.738]},"number_tubes-1":{x:[],y:[.62]},"br_m_logos-1":{x:[.25,.5,.75],order:[0,2,1,3]},"z616-large":{x:[.375,.625],order:[0,2,1]},"picture_sound_plays-1":{x:[.475]},"huddle_tank_roof-1":{x:[.575]},"two_windows_03-1":{x:[.495]}};function Gt(e,t){return a=>{let n=Pt(e),o=a.currentTarget.querySelector("img"),r=G(e);if(r?.src&&t===r.file)return U([{...$(r),name:v(e)},...n],0,i);if(!e.pictures.find(B=>B.file===t)?.parts||!a.detail||!o.naturalWidth){let B=me(e).findIndex(ee=>ee.file===t);return U(n,Math.max(0,B),i)}let{x:f=[.5],y:d=[],order:h}=Ca[t]||{},{clientWidth:c,clientHeight:b,naturalWidth:L,naturalHeight:F}=o,u=(getComputedStyle(o).objectFit==="cover"?Math.max:Math.min)(c/L,b/F),k=(B,ee,z)=>B.filter(j=>ee>=(j-.5)*z*u).length,H=k(f,a.offsetX-c/2,L),q=k(d,a.offsetY-b/2,F)*(f.length+1)+H;U(n,h?.[q]??q,i)}}function Bt(e){let t=e.finds.map(([c])=>T.finds?.at.get(c)).filter(Boolean),a=Pt(e),n=me(e),o=(c,b)=>i("figure",{class:"side-shot"},i("button",{type:"button","aria-label":l("moments.enlarge",{name:S(c.by)}),style:`width: ${Math.round(Math.min(c.w*(je(c)?1.5:1),460*c.w/c.h))+12}px`,onclick:()=>U(a,b,i)},qt(c,"(max-width: 860px) 94vw, 560px",!b)),i("figcaption",{class:"note"},w(c.by))),r=(c,b)=>b&&[i("h3",{},l(c)),i("p",{},w(b))],s=e.clip?0:1,f=i("p",{class:"gf-mark"},i("b",{},l(`files.mark.${e.mark}`))," ",l(`files.mark.${e.mark}.about`)),[d,h]=[-1,1].map(c=>y.list[y.list.indexOf(e)+c]);return Ne({back:[l("view.files"),()=>E(e.id)],title:v(e),prev:[l("files.before.one"),d&&v(d),d&&(()=>E(d.id+he))],next:[l("files.after.one"),h&&v(h),h&&(()=>E(h.id+he))],close:()=>E(e.id),label:l("files.close")},i("div",{class:"side-top"},i("h2",{id:"side-title",tabIndex:-1},w(e.title)),i("p",{},i("b",{},l(`files.shelf.${e.shelf}`)),e.platform.length>0&&i("span",{},e.platform.map(c=>c===xa?x(l("files.before")):De(c)).join(", ").replace(/^pc\b/,"Pc")))),n.slice(0,s).map(o),Ba(e),e.question&&i("p",{class:"gf-question"},w(e.question)),i("p",{class:"side-lead"},w(e.short)),e.clip?.from&&i("p",{class:"note"},w(e.clip.from)),r("files.in",e.in_files),e.mark!==$t&&f,r("files.restored",e.restored),e.mark===$t&&f,n.length>s&&i("div",{class:"gf-more"},n.slice(s).map((c,b)=>o(c,b+s))),e.message&&[i("h3",{},l("moments.chat")),Ee(e)],e.finds.length>0&&[i("h3",{},l("moments.finds")),t.length?i("div",{class:"rows"},t.map(c=>Pe(c,{pick:T.pick}))):i("p",{class:"side-out"},e.finds.map(Ma))],e.links.length>0&&[i("h3",{},l("moments.proof")),i("div",{class:"side-out"},e.links.map(Dt))],e.by.length>0&&i("p",{class:"side-who"},i("b",{},l("moments.by"))," ",i("span",{"data-raw":""},e.by.map(c=>x(we(c))).join(", "))))}var Aa=e=>`#view=files${e?`&item=${e}`:""}`,O=(e,t,...a)=>i("a",{...t,href:Aa(e),onclick:n=>Ue(n)&&(n.preventDefault(),E(e))},...a),J=e=>e===A[0]?"":e;function E(e){let{one:t,side:a}=y,n=Wt(e);return Te.set(y.at,C().scrollTop),T.turn(e),W("files",{at:e}).then(()=>{let o=n.side&&!a,r=a&&!n.side&&n.one===t;n.side?C().querySelector("#side-title")?.focus({preventScroll:!0}):r&&C().querySelector(".gf-read")?.focus({preventScroll:!0}),n.wall||C().scrollTo({top:n.side?_t():0,behavior:(o||r)&&!K()?"smooth":"instant"})})}function Wt(e){let[t,a]=e.split("."),{entries:n}=y,o=n.find(({id:d})=>d===t),r=t===Q,s=o?.shelf||[t,a].find(d=>A.includes(d))||A[0],f=n.filter(d=>d.shelf===s);return{shelf:s,list:f,wall:r,named:!!o,one:r?null:o||f[0],side:!!o&&`.${a}`===he,known:!e||!!o||r||A.includes(t)}}var Nt=(e,t)=>[!t&&e.shelf===A[0]&&wa.includes(R(e)?.kind)&&x(l(`files.shown.${R(e).kind}`)),e.mark!=="proven"&&x(l(`files.mark.${e.mark}`))].filter(Boolean),ja=(e,t)=>t&&S(t.place)!==v(e)&&x(l("files.place",{place:S(t.place)})),Ie=(e,t,a,[n,o,r,s])=>i("img",{src:e,width:t,height:a,alt:"",loading:"lazy",style:`width: ${t/r*100}%; left: ${-n/r*100}%; top: ${-o/s*100}%`});function Ea(e,t,a,n){let[o,r,s="#ffffff"]=a.now.play||[a.now.thing.box[0]+.05,a.now.thing.box[1]+.5];return i("button",{type:"button",class:`gf-film${/^#f/.test(s)?" lit":""}`,"data-keep":"film","aria-label":l("files.clip",{n:X(e.clip)}),style:`left: ${o*100}%; --ty: ${r*100}%; top: ${r*100}%; color: ${s}`,onclick:n},i("i",{"aria-hidden":"true"}),i("span",{},l("files.play",{n:X(e.clip)}),S(t.label)&&i("small",{},w(t.label))))}function Ia(e,t,a,n){let{thing:o,front:r,now:s}=a;if(s.thing.still){let f=t.still&&te()>0&&t.still.in==="gamefiles"&&e.pictures.find(({file:d,ru:h})=>h&&d===t.still.name);t.still?o.append(i("button",{type:"button","data-keep":"still","aria-label":l("moments.enlarge",{name:v(e)}),onclick:Gt(e,t.still.name)},i("img",{src:f?$(f).src:lt(t.still),alt:"",decoding:"async",onload:({target:d})=>d.naturalWidth<Rt&&d.classList.add("dots")}))):e.message&&(o.classList.add("says"),o.append(Ee(e)))}e.clip&&r.append(Ea(e,t,a,n))}function Ra(e,t,a){let n=Z[e.id],o=G(e),s=["morse_terminal","watch","bunker_mod","bunker_screens","button_panel","hay_second","haha_door"].includes(e.id)&&o?{...n,still:{in:o.src?"flow":"gamefiles",name:o.file,w:o.w,h:o.h}}:n;fe??=ct();let f=()=>fe.show(s,e.id,t,h=>Ia(e,s,h,a)).catch(()=>{}),d=t?null:st(s).words.ink;return f(),C().style.setProperty("--sc-ink",d||"var(--ink)"),fe.host}function Ce(e){if(["watch","bunker_mod","bunker_screens"].includes(e.id))return G(e)||e.clip.still;let t={counter_23:"counter_23-1b",lamps_depth:"lamps_depth-3",acorn43_objects:"acorn43_objects-4"}[e.id];return t&&(e.pictures.find(a=>a.file===t)||me(e).find(a=>a.file===t))||e.clip.still}function Tt(e,t,a,n){if(t==="place"&&Z[e.id])return Ra(e,a,n);C().style.removeProperty("--sc-ink");let o=G(e),r=Ft[e.id],s=ge[e.id];if(e.clip)return i("button",{type:"button",class:"ct-still","data-keep":"still","aria-label":l("files.clip",{n:X(e.clip)}),onclick:n},i("img",{src:$(Ce(e)).src,alt:"",decoding:"async"}),Ht(x(l("files.play",{n:X(e.clip)}))));if(r)return i("div",{class:"gf-own live"},r());if(!o)return e.message||S(e.in_files)?i("div",{class:"gf-own says"},S(e.in_files)&&i("p",{class:"gf-word"},w(e.in_files)),e.message&&Ee(e)):"";let{src:f,w:d,h}=$(R(e)),c={type:"button",class:"ct-still","data-keep":"still","aria-label":l("moments.enlarge",{name:v(e)}),onclick:Gt(e,o.file)};return s?i("button",{...c,class:"ct-still"},i("span",{class:"gf-crop",style:`aspect-ratio: ${s[2]} / ${s[3]}`},Ie(f,d,h,s))):i("button",c,i("img",{src:f,width:d,height:h,alt:"",class:je({w:d,h})?"dots":""}))}var Fa=e=>{let t=Math.max(...e.split(/[\s.]/).map(a=>a.length));return`${e.length>ka?" gf-long":""}${t>Sa?" gf-longest-word":t>_a?" gf-long-word":""}`};function Ha(e){let t=[...Nt(e),ja(e,Z[e.id])].filter(Boolean);return e.id==="morse_terminal"&&t.splice(0,t.length,["The lamp texture from the game files (MORSE_LightsRGB).","Текстура ламп из файлов игры (MORSE_LightsRGB).","Lampernes tekstur fra spillets filer (MORSE_LightsRGB)."][te()]),i("article",{class:`gf-words${Fa(v(e))}`,id:`file-${e.id}`,"data-item":e.id},i("h3",{},w(e.title)),i("p",{},w(e.short)),t.length>0&&i("p",{class:"gf-sure"},t.join(" · ")),i("p",{class:"ct-acts"},O(e.id+he,{class:"button gf-read","data-keep":"read"},l("files.read")),e.clip&&i("button",{type:"button",class:"ct-full","data-key":"full","data-keep":"full",onclick:kt},l("film.full"))))}function qa({one:e,list:t,shelf:a}){let n=t.indexOf(e),o=(r,s,f)=>{let d=t[(n+r+t.length)%t.length];return O(d.id,{class:"gf-step","data-keep":`step-${f}`,"aria-label":`${x(l(s))}: ${v(d)}`,title:v(d)},Ge(f))};return i("nav",{class:"gf-turn","aria-label":l("files.others")},o(-1,"files.before.one","left"),i("span",{class:"gf-at","aria-live":"polite"},l("files.at",{n:n+1,all:t.length})),o(1,"files.after.one","right"),O(`${Q}.${a}`,{class:"gf-all","data-keep":"all"},l("files.all",{n:ae(t.length)})))}var Kt=({shelf:e,wall:t})=>i("nav",{class:"gf-band","aria-label":l("files.shelves")},A.map(a=>O(t?`${Q}.${a}`:J(a),{"data-to":a,"data-keep":`shelf-${a}`,"aria-current":a===e?"true":null},l(`files.shelf.${a}`),i("small",{},String(y.entries.filter(n=>n.shelf===a).length))))),Da=e=>i("header",{class:"gf-head"},i("h2",{id:"page-title",tabIndex:-1},l("view.files")),Kt(e));function Pa(e){let t=e.querySelector(".gf-band"),a=t?.querySelector("[aria-current]");a&&(t.scrollLeft=a.offsetLeft-t.offsetLeft-60)}var Ga={id:"",clip:null},ue=({id:e,title:t})=>S(Le[e]||t),Be=e=>t=>O(t.id,{class:"ct-tape","data-keep":`tape-${t.id}`,"aria-current":t===e.one?"true":null,"aria-label":v(t),title:v(t)},i("span",{},ue(t))),Wa={cut:"shelf_cut",checked:"shelf_checked",detail:"shelf_detail"},Ct=(e,t,a,n)=>O(e,{class:`ct-tape ${t}`,"data-keep":`tape-${e||"cut"}`,title:a,"aria-label":a,...n},i("span",{},S(Le[t==="head"?Wa[e||A[0]]:"shelf_all"]))),Na=e=>{let t=x(w(e.short));return e.id==="weapons"&&t.includes(":")?t.slice(t.indexOf(":")+1).split(",").slice(0,2).join(",").trim():t},At=({list:e})=>i("div",{class:`ct-grid${e.length<=28?" few":e.length>48?" many":""}`},e.map((t,a)=>{let n=R(t),o=ge[t.id];return O(t.id,{class:"ct-shot","data-file":t.id,"data-number":a+1,"aria-label":v(t),"data-keep":`file-${t.id}`,title:v(t)},i("span",{class:"ct-pic"},o?i("span",{class:"gf-crop",style:`aspect-ratio: ${o[2]} / ${o[3]}`},Ie($(n).src,n.w,n.h,o)):n&&i("img",{src:$(n).small,alt:"",loading:"lazy",decoding:"async"}),!n&&i("span",{class:"ct-says","aria-hidden":"true"},Na(t)),t.clip&&i("i",{"aria-hidden":"true"})),i("b",{},ue(t)))})),jt=({shelf:e,list:t,one:a,named:n})=>i("nav",{class:"ct-menu","aria-label":l(n?"files.others":"files.shelves")},n?t.map(o=>O(o.id,{"data-keep":`menu-${o.id}`,"aria-current":o===a?"true":null},i("span",{},ue(o)),i("small",{},o.clip?X(o.clip):""))):A.map(o=>O(J(o),{"data-keep":`shelf-${o}`,"aria-current":o===e?"true":null},i("span",{},l(`files.shelf.${o}`)),i("small",{},String(y.entries.filter(r=>r.shelf===o).length)))));function Ka(e){let{one:t,list:a,shelf:n}=e,o=a.indexOf(t),r=l("files.all",{n:ae(a.length)});Ot!==n&&(P=0);let s=zt===t.id?null:o;Ot=n,zt=t.id;let f=u=>(s!==null&&(s<P||s>=P+u)&&(P=Math.floor(s/u)*u),s=null,P),d=u=>{let k=a.length-f(u)-u;return i("button",{type:"button",class:"ct-tape rest","data-keep":"tapes-rest",onclick:()=>(P=k>0?P+u:0,W("files"))},i("span",{},k>0?l("lines.side",{n:k}):l("film.tapes.first")))},h=i("div",{class:"ct-words"},i("h2",{id:"page-title",tabIndex:-1,class:"vh"},l("view.files")),Ha(t)),c=i("div",{class:"ct-shelves"},Kt(e),O(`${Q}.${n}`,{class:"gf-all","data-keep":"all"},r)),b=A.map(u=>Ct(J(u),"head",x(l(`files.shelf.${u}`)),{"aria-current":u===n?"true":null})),[L,F]=(Z[t.id]?.dark.phone.ratio||"390/300").split("/").map(Number);if(Oe()){let{named:u,side:k}=e,H=J(n),_=(z,j)=>u&&[x(l(j)),()=>E(a[(o+z+a.length)%a.length].id)],q=i("div",{class:"ct-words ct-about"},i("h2",{id:"page-title",tabIndex:-1},l(`files.shelf.${n}`)),i("p",{},l(`files.shelf.${n}.about`)),Ze()!=="place"&&jt(e)),B=jt(e);return u&&requestAnimationFrame(()=>B.querySelector("[aria-current]")?.scrollIntoView({block:"nearest"})),Me({shelvesList:!u&&A,shelfView:z=>{let j=y.entries.filter(be=>be.shelf===z);return{grid:At({list:j}),tapes:j.map(Be({one:null})),heading:l(`files.shelf.${z}`),text:l(`files.shelf.${z}.about`),more:()=>O(J(z),{class:"ct-tape rest"},i("span",{},l("files.all",{n:ae(j.length)})))}},shelf:n,one:u?t:Ga,still:u&&t.clip&&$(Ce(t)).src,face:(z,j,be)=>u?Tt(t,"office",j,be):At(e),player:z=>Mt(t.clip,z),words:u?k?i("div",{class:"ct-words ct-more"},Bt(t)):h:q,menu:B,tapes:a.map(Be(u?e:{...e,one:null})),start:f,rest:d,name:u?ue(t):l("film.none"),help:l(u?"files.nofilm":"files.choose"),count:u?l("files.at",{n:o+1,all:a.length}):String(a.length),back:k?[()=>E(t.id),l("add.back")]:u?[()=>E(H),l("files.back")]:["#view=more",l("view.more")],prev:_(-1,"files.before.one"),next:_(1,"files.after.one")},C())}return Me({one:t,still:t.clip&&$(Ce(t)).src,band:L/F,face:(u,k,H)=>Tt(t,u,k,H),player:u=>Mt(t.clip,u),words:h,shelves:c,heads:b,all:Ct(`${Q}.${n}`,"all",x(r)),turn:()=>qa(e),tapes:a.map(Be(e)),start:f,rest:d,leaf:Bt(t)},C())}var Et=ie();Fe(()=>{Et!==ie()&&(Et=ie(),fe?.host.isConnected&&W("files"))});var It={android_changes:2},R=e=>{let{id:t}=e,a=G(e);return Ft[t]?void 0:a?.parts?.[It[t]]?{...a,...a.parts[It[t]],from:a.from}:a},Ua=[1.3,1.15,1.05],Ae=(e,t)=>{let a=R(e),n=ge[e.id];return n?n[2]/n[3]:a?Math.max(Ua[t],Math.min(3.4,a.w/a.h)):1.6};function Va(e,t){let a=R(e),n=Nt(e),o=ge[e.id],r=i("article",{class:`gf-one gf-tile${t?"":" big"}${a?"":" told"}`,id:`file-${e.id}`,"data-item":e.id},a&&i("div",{class:`gf-pic kind-${a.kind}${o?" gf-crop":ba.includes(a.kind)?" whole":""}`},o?Ie($(a).src,a.w,a.h,o):qt(a,`(max-width: 860px) 94vw, ${t&&Ae(e,t)<2?420:900}px`),e.clip&&Ht(l("files.seconds",{n:e.clip.seconds}))),i("div",{class:"gf-say"},i("h4",{},O(e.id,{class:"gf-link","data-keep":`file-${e.id}`},w(e.title))),(!t||!a)&&i("p",{},w(e.short)),n.length>0&&i("p",{class:"gf-sure"},n.join(" · "))));return r.style.setProperty("--a",Ae(e,t).toFixed(3)),r}var Ya=(e,t,a,n)=>Ja(We(e,o=>Ae(o,n),t,a,ya)).map(o=>i("div",{class:`gf-row${n?"":" of-big"}${o.length%2?" odd":""}`},o.map(r=>Va(r,n)))),Ja=e=>e.reduce((t,a)=>a.length===1&&t.length?(t.at(-1).push(...a),t):[...t,a],[]);function Qa(e){let{shelf:t,list:a}=e,n=C().clientWidth-(ne()?28:2*Math.max(20,Math.min(32,innerWidth*.0165))),o=[3,2,1].map(s=>a.filter(f=>f.weight===s&&R(f))),r=a.filter(s=>!R(s));return r.length&&o[2].push(...r),i("div",{class:"gf-wall"},Da(e),i("section",{class:`gf-shelf of-${t}`,"data-shelf":t,"aria-label":l(`files.shelf.${t}`)},i("p",{class:"gf-about"},l(`files.shelf.${t}.about`)),o.map((s,f)=>s.length>0&&Ya(s,n,za[t][f]*(n<1240?.84:1),f))))}document.addEventListener("keydown",e=>{let t={ArrowLeft:"left",ArrowRight:"right"}[e.key],a=document.querySelector("#page .rm");if(!t||!a||!a.checkVisibility()||e.ctrlKey||e.metaKey||e.altKey||document.querySelector("dialog[open]")||e.target.closest?.("input, textarea, select, video, [role=tablist]"))return;e.preventDefault();let n=y.list[(y.list.indexOf(y.one)+(t==="left"?-1:1)+y.list.length)%y.list.length];E(n.id)});async function Gi({at:e="",...t}){T=t.finds?t:{...T,...t};let[a,n]=await Promise.all([Xe().catch(()=>null),rt().catch(()=>({}))]);if(!a)return i("div",{class:"gf-lost"},i("h2",{id:"page-title",tabIndex:-1},l("view.files")),i("div",{class:"trouble",role:"status"},i("p",{},l("files.off")),i("button",{type:"button",onclick:()=>W("files",{at:e})},l("error.again"))));Z=n,y={entries:a};let o=Wt(e),r=T.at!==e;o.known||T.unknown?.(),y={entries:a,at:e,...o},T.at=e;let s=Oe();s&&o.wall&&(o.one=o.list[0]);let f=o.wall&&!s?Qa(o):Ka(o);return!o.wall||s?f:(Ve(f,()=>W("files",{at:y.at})),setTimeout(()=>Pa(f)),r&&setTimeout(()=>f.isConnected&&(C().scrollTop=Te.get(e)||0,Te.delete(e))),Ke(f,null))}export{Gi as files};
