import{_39_a as ct,_39_b as dt,_39_c as pt,_39_d as ft}from"./shared-28a7f0c0.js";import{_42_c as st,_42_d as se}from"./shared-28a7f0c0.js";import{_44_b as G}from"./shared-28a7f0c0.js";import"./shared-28a7f0c0.js";import{_17_a as it}from"./app-28a7f0c0.js";import"./app-28a7f0c0.js";import{_23_a as tt,_23_b as z,_23_d as W,_23_i as k}from"./app-28a7f0c0.js";import{_37_c as et}from"./app-28a7f0c0.js";import{_38_d as _e,_38_f as Xe,_38_g as Ze}from"./app-28a7f0c0.js";import"./app-28a7f0c0.js";import{_28_a as nt,_28_j as ot,_28_k as rt,_28_o as lt}from"./app-28a7f0c0.js";import{_16_a as at}from"./app-28a7f0c0.js";import{_12_$ as Ke,_12_I as U,_12_W as Ne,_12_fa as le,_12_ka as Ue,_12_l as We,_12_la as Ve,_12_ma as Ye,_12_oa as Je,_12_r as re,_12_s as ke,_12_sa as Qe,_12_x as Ge}from"./app-28a7f0c0.js";import{_13_Q as $,_13_R as v}from"./app-28a7f0c0.js";import{_3_f as oe,_3_l as K,_3_o as Pe,_3_u as n}from"./app-28a7f0c0.js";import{_14_F as De,_14_c as ne}from"./app-28a7f0c0.js";import{_4_D as ie,_4_G as qe,_4_k as ae,_4_q as x,_4_x as r}from"./app-28a7f0c0.js";import"./app-28a7f0c0.js";var ht=`@layer parts{/* The room of "Cut from the game" (cut_room.js): the glass, the recorder, the cassettes, the leaflet and the paper under them. */
.ct-screen { position: absolute; inset: 0; overflow: hidden; color: var(--ink); }
.rm[data-style=office] .ct-screen { background: #050607; border-radius: 1.6% / 2.8%; }
.rm[data-style=place] .rm-page[data-on=screen] { color: var(--sc-ink, var(--ink)); }
.rm[data-style=place][data-film] .ct-screen { background: color-mix(in srgb, var(--light, #000) 24%, #050607); transition: background 0.4s; }
.ct-screen > :is(video, .ct-still) { display: block; width: 100%; height: 100%; }
.ct-screen > video { object-fit: contain; outline: none; cursor: pointer; }
.ct-still { position: relative; display: grid; place-items: center; min-height: 0; padding: 0; border: 0; border-radius: 0; background: none; color: inherit; }
.ct-still > img { width: 100%; height: 100%; object-fit: contain; }
.ct-still > .dots { width: auto; height: 82%; image-rendering: pixelated; }
.ct-still > .gf-play { position: absolute; left: 50%; bottom: 7%; translate: -50%; min-height: 44px; padding: 0 18px 0 12px; background: #050607; color: #f3ecdf; font-size: var(--px17, 17px); white-space: nowrap; }
.ct-still:hover:where(:not([data-selection])) > .gf-play { color: #050607; }
.ct-still > .gf-crop { display: block; width: 100%; }
.ct-still > .gf-crop > img { position: absolute; max-width: none; height: auto; }
.rm[data-style=office] .gf-own.live { font-size: var(--px15, 15px); }
.rm[data-style=office] .gf-notes { gap: max(5px, calc(var(--h) * 0.022)); width: 100%; }
.rm[data-style=office] .gf-notes dt { font-size: max(var(--px15, 15px), calc(var(--h) * 0.036)); line-height: 1.12; }
.rm[data-style=office] .gf-notes dd { margin: 0; font-size: max(var(--px15, 15px), calc(var(--h) * 0.034)); line-height: 1.18; }

.ct-off { display: grid; place-items: center; height: 100%; margin: 0; font-size: 18px; }
.ct-screen > .gf-own { inset: 2% 5%; }
.ct-screen .gf-own.says > .gf-said { box-shadow: none; background: none; }
.ct-screen > .sc-host { position: absolute; inset: 0; }
.ct-screen:has(> .sc-host) { background: var(--page); }
.rm[data-style=place]:not([data-phone]) .ct-screen > :is(.ct-still, .gf-own) { position: absolute; left: min(660px, 35vw); right: 1.65vw; width: auto; top: 76px; bottom: 96px; height: auto; }
.rm[data-style=place]:not([data-phone]) .ct-screen > .ct-still > img { filter: none; }

/* the light of the glass on the room */
.rm[data-room=cut][data-style=office] .rm-glow { background: radial-gradient(46% 62% at 34% 30%, var(--light, transparent), transparent); mix-blend-mode: soft-light; opacity: 0.55; transition: opacity 0.6s; }
.rm[data-room=cut].playing .rm-glow { opacity: 0.9; }

/* the recorder */
.rm-page[data-on^=key] { display: grid; }
.ct-key { min-height: 0; padding: 0; border: 0; border-radius: 3px; background: transparent; position: relative; }
.ct-key::after { content: ''; position: absolute; inset: -5px -1px; }

.ct-key:active { background: rgb(0 0 0 / 0.3); }

.ct-key:disabled { cursor: default; opacity: 1; background: none; }
.ct-counter { position: relative; display: grid; place-items: center; height: 100%; color: #7ff0c0; font: 600 max(var(--px15, 15px), calc(var(--h) * 0.74))/1 var(--mono); letter-spacing: 0.04em; white-space: nowrap; }
.ct-counter::after { content: ''; position: absolute; left: 0; bottom: -3px; height: 3px; width: var(--at, 0%); background: #7ff0c0; }
.ct-counter > input { position: absolute; inset: -6px 0; width: 100%; height: auto; margin: 0; opacity: 0; cursor: ew-resize; }
.ct-counter > input:disabled { cursor: default; }
.ct-knob { position: relative; height: 100%; border-radius: 50%; }

.ct-knob > i { position: absolute; inset: 0; rotate: var(--turn, -135deg); }
.ct-knob > i::after { content: ''; position: absolute; left: calc(50% - 1.5px); top: 8%; width: 3px; height: 34%; background: #ff5b4d; }
.ct-knob > input { position: absolute; inset: -8px; width: calc(100% + 16px); height: calc(100% + 16px); margin: 0; opacity: 0; cursor: ns-resize; }

/* the cassettes */
.rm-page[data-on^=tape] { display: grid; }
.ct-tape { position: relative; display: flex; align-items: center; min-width: 0; min-height: 0; padding: 0 5px; border: 0; border-radius: 0; background: none; color: var(--ink); font: 600 clamp(var(--px15, 15px), calc(var(--h, 24px) * 0.74), 21px)/1 var(--head); letter-spacing: 0.01em; text-align: left; text-decoration: none; }
.ct-tape > span { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; padding-block: 2px; }
.ct-tape::after { content: ''; position: absolute; inset: -3px -6px; }
.ct-tape:hover:where(:not([data-selection])) > span { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 2px; }

.ct-tape[aria-current]:not(.head) { box-shadow: inset 7px 0 0 var(--red); padding-left: 13px; font-weight: 800; }
.ct-tape.head { justify-content: center; border-block: 2px solid var(--red); font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; font-size: clamp(var(--px15, 15px), calc(var(--h, 24px) * 0.62), 19px); }
.ct-tape.head[aria-current] { background: var(--ink); color: #fff; }
.ct-tape:is(.rest, .all) { font-weight: 800; justify-content: flex-end; }
.ct-tape:is(.rest, .all) > span::after { content: ' \\2192'; }

/* the words */
.ct-words { display: grid; align-content: start; }
.rm-page[data-on=liner] .ct-words { height: 100%; padding: 4.5% 5%; box-sizing: border-box; }
.rm .gf-words { position: static; width: auto; padding: 0; pointer-events: auto; }
.rm .gf-words h3 { margin: 0; font: 760 2em/1.02 var(--head); text-wrap: balance; }
.rm .gf-words p { margin: 0.55em 0 0; font-size: 1em; line-height: 1.42; text-wrap: pretty; }
.rm .gf-words .gf-sure { margin-top: 0.4em; font-size: max(var(--px15, 15px), 0.84em); opacity: 1; }
.ct-acts.ct-acts { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 20px; margin-top: 0.5em; }
.rm .ct-acts > :is(.gf-read, .ct-full) { min-height: 40px; padding: 0; margin: 0; border: 0; border-radius: 0; background: none; color: inherit; font: 700 max(var(--px16, 16px), 1em)/1.2 var(--sans); text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 4px; }
.rm .ct-acts > :hover:where(:not([data-selection])) { color: var(--red); }
.rm-page:is([data-on=edge], [data-on=line], [data-on=band]) { color: var(--sc-ink, var(--ink)); }
.rm-page[data-on=edge] { pointer-events: none; }
.rm-page[data-on=edge] .gf-words > * { pointer-events: auto; }
.rm-page[data-on=edge] .gf-words h3 { font-size: 2.6em; }

/* the place: the names above, the thin line below */
.ct-shelves { display: flex; align-items: center; gap: 34px; height: 100%; }
.ct-shelves > .gf-all { margin-left: auto; font-weight: 600; white-space: nowrap; }
.ct-line { display: flex; align-items: center; gap: 16px; height: 100%; }
.ct-line .gf-turn { position: static; display: flex; align-items: center; gap: 10px; margin-left: auto; padding: 0; white-space: nowrap; }
.ct-line .gf-turn > .gf-all { display: none; }
:is(.ct-round, .rm .gf-step) { flex: none; display: grid; place-items: center; width: 44px; height: 44px; min-height: 0; padding: 0; border: 0; border-radius: 50%; background: none; color: inherit; }
.ct-line > .ct-round:first-child { background: currentColor; }
.rm { --turned: #0b0e10; }
:root[data-theme=light] .rm[data-style=place]:not([data-film]) .rm-page[data-on=line] { --turned: #f4f7f8; }
.ct-line > .ct-round:first-child .ct-sign { color: var(--turned); }


.ct-sign { display: grid; place-items: center; }
.ct-sign > svg { display: block; }
.ct-line input { appearance: none; height: 30px; margin: 0; border: 0; background: linear-gradient(90deg, currentColor var(--at, 0%), color-mix(in srgb, currentColor 36%, transparent) 0) center / 100% 3px no-repeat; color: inherit; cursor: pointer; }
.ct-line input::-webkit-slider-thumb { appearance: none; width: 14px; height: 14px; border: 0; border-radius: 50%; background: currentColor; }
.ct-line input::-moz-range-thumb { width: 14px; height: 14px; border: 0; border-radius: 50%; background: currentColor; }
.ct-line > .ct-time { flex: 1 1 auto; min-width: 60px; }
.ct-line .ct-digits { font: 500 var(--px15, 15px)/1 var(--mono); white-space: nowrap; }
.ct-loud { display: flex; align-items: center; gap: 8px; }
.ct-loud > .ct-sound { width: 92px; }

/* while a film runs in the place, its light is the ground of everything */
.rm[data-style=place][data-film] .rm-page { color: #f7f5f0; --turned: #0b0e10; }
.rm[data-style=place][data-film] .rm-page:is([data-on=edge], [data-on=line], [data-on=band]) { transition: opacity 0.5s; }
.rm[data-style=place][data-film]:not([data-phone]) .rm-lay:has(> [data-on=screen])::after { content: ''; position: absolute; inset: 0; background: linear-gradient(rgb(5 6 7 / 0.78), transparent 17% 74%, rgb(5 6 7 / 0.84)), linear-gradient(90deg, rgb(5 6 7 / 0.8), rgb(5 6 7 / 0.72) 24%, transparent 42%); transition: opacity 0.5s; }
.rm.playing.hushed:not([data-phone]) .rm-page:is([data-on=edge], [data-on=line], [data-on=band]), .rm.playing.hushed .rm-lay:has(> [data-on=screen])::after { opacity: 0; }
.rm.playing.hushed:not([data-phone]) { cursor: none; }

/* close to the television */
.ct-over { position: absolute; inset: auto 0 0; z-index: 3; height: 92px; padding: 34px clamp(20px, 3vw, 48px) 10px; background: linear-gradient(transparent, rgb(5 6 7 / 0.86) 46%); transition: opacity 0.4s; }
.rm:not(.near) .ct-over, .rm[data-style=place] .ct-over, .rm.no-film .ct-over { display: none; }
.rm.near.hushed .ct-over { opacity: 0; }
.rm:fullscreen { width: 100vw; height: 100vh; overflow: hidden; background: #050607; }

/* what stands below the picture */
.ct-under { position: relative; }
.ct-paper { background: #ded3bf; }
:root[data-theme=light] .ct-paper { background: #f1ece1; }
.rm .ct-paper, .rm .ct-paper .side-sheet { color: var(--ink); }
.rm[data-style=place] .ct-leaf { background: var(--page); color: var(--ink); }
.ct-leaf { padding: clamp(20px, 3vw, 54px) clamp(18px, 6vw, 110px) 64px; }
.rm[data-style=office]:not([data-phone]) .ct-leaf { width: min(1240px, 86%); margin: 44px auto 60px; box-sizing: border-box; box-shadow: 0 2px 3px rgb(0 0 0 / 0.4), 0 22px 40px -12px rgb(0 0 0 / 0.6); }
.ct-leaf > .side-sheet { max-width: 1080px; margin-inline: auto; padding: 0; }
.ct-leaf .side-shot > button { max-width: 100%; }
@media (min-width: 861px) {
  .ct-leaf > .side-sheet { columns: 2; column-gap: 56px; }
  .ct-leaf > .side-sheet > .fix, .ct-leaf > .side-sheet > .side-top { column-span: all; }
  .ct-leaf > .side-sheet > :is(figure, p, .gf-said, .rows, .side-out), .ct-leaf .side-shot { break-inside: avoid; }
  .ct-leaf > .side-sheet > h3 { break-after: avoid; }
}

/* a phone: the recorder, the leaflet and the pile of cassettes in their true size */
.ct-deck { padding: 6px 12px; background: linear-gradient(#2a2a2b, #1a1a1b 12% 86%, #0d0d0e); }
.rm[data-style=place] .ct-deck { background: #07090a; }
.ct-line > :is(.ct-digits, .ct-loud) { flex: none; }
.ct-deck .ct-line > .ct-time { min-width: 36px; }
.ct-deck .ct-line { gap: 8px; height: 52px; --turned: #15110d; }
.ct-deck .ct-loud > .ct-sound { width: 58px; }
.ct-card { padding: 20px 18px 16px; font-size: var(--px17, 17px); }
.rm[data-style=place] .ct-card, .rm[data-style=place] .ct-under > .ct-shelves { background: var(--page); color: var(--ink); }
.ct-card .gf-turn { position: static; display: flex; align-items: center; gap: 10px; margin-top: 12px; padding: 0; }
.ct-card .gf-turn > .gf-all { margin-left: auto; }
.ct-card .gf-turn > .gf-at { min-width: 4.3em; font-size: var(--px16, 16px); }
.rm[data-phone] .ct-leaf .side-lead { display: none; }
.rm[data-phone] .ct-shelves { flex-wrap: wrap; gap: 0 22px; height: auto; padding: 0 18px 12px; }
.rm[data-phone] .ct-shelves .gf-band { flex-wrap: wrap; margin: 0; padding: 0; }
.rm[data-phone] .ct-shelves > .gf-all { display: none; }
.ct-bay { display: grid; gap: 3px; padding: 14px 10px 18px; background: linear-gradient(#070504, #1b110b 30%, #2a1a10); }
.ct-bay > .ct-tape { height: 46px; padding: 0 22px; font-size: 21px; --ink: #15110d; --red: #98101b; color: var(--ink);
  background: linear-gradient(#e6dac3, #cbbb9d) center / calc(100% - 22px) 30px no-repeat, linear-gradient(#3b3a3d, #201f22 14% 88%, #0f0f10); }
:root[data-theme=light] .ct-bay > .ct-tape { background: linear-gradient(#f7f2e7, #e2d9c7) center / calc(100% - 22px) 30px no-repeat, linear-gradient(#55565c, #35363b 14% 88%, #1c1d20); }
.ct-bay > .ct-tape.head { border: 0; font-size: 19px; }
.ct-bay > .ct-tape.head[aria-current] { background: linear-gradient(var(--red), var(--red)) center / calc(100% - 22px) 30px no-repeat, linear-gradient(#3b3a3d, #201f22 14% 88%, #0f0f10); }
.ct-bay > .ct-tape[aria-current]:not(.head) { box-shadow: none; }
.ct-bay > .ct-tape[aria-current]:not(.head) > span { padding-left: 9px; border-left: 7px solid var(--red); }

@media (prefers-reduced-motion: reduce) { .rm *, .rm *::after { transition: none !important; } }
:root[data-motion=less] .rm *, :root[data-motion=less] .rm *::after { transition: none !important; }

/* ---- the hall and the television of the desk ---- */
.rm[data-room=cut]:not([data-phone]) .ct-screen { background: #07090a; color: #eef0ee; border-radius: 0; }
.rm[data-style=place]:not([data-phone]) .ct-screen > .ct-still { position: relative; inset: auto; }
.rm[data-room=cut]:not([data-phone]) .ct-screen > .gf-own { inset: 4% 7%; }
.ct-screen .gf-own.says { align-content: center; gap: 26px; }
.ct-screen .gf-word { width: min(100%, 46rem); margin: 0; font-size: clamp(18px, 1.55vw, 30px); line-height: 1.45; text-wrap: pretty; }
.rm[data-style=place][data-film]:not([data-phone]) .rm-lay:has(> [data-on=screen])::after { content: none; }
.rm[data-style=place][data-film]:not([data-phone]) .rm-page { color: var(--ink); }
.rm[data-style=place].near .ct-over { display: block; }
.ct-grid { display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 0.55em 0.7em; grid-auto-rows: minmax(max-content, 1fr); height: 100%; padding: 0.8em 0.9em 0.7em; box-sizing: border-box; overflow-y: auto; scrollbar-width: thin; scrollbar-color: #5a6060 transparent; font-size: clamp(var(--px13, 13px), calc(var(--w) * 0.0162), 21px); }
.ct-grid.few { grid-template-columns: repeat(7, minmax(0, 1fr)); }
.ct-grid.many { grid-template-columns: repeat(9, minmax(0, 1fr)); gap: 0.4em 0.5em; padding-block: 0.6em 0.4em; }
.ct-grid.many .ct-pic { min-height: max(48px, calc(var(--w) * 0.043)); }
.ct-shot { display: grid; grid-template-rows: minmax(0, 1fr) auto; min-width: 0; min-height: 0; gap: 0.25em; color: inherit; text-decoration: none; }
.ct-pic { position: relative; display: block; overflow: hidden; aspect-ratio: 16 / 9; background: #1a1f20; }
.ct-grid .ct-pic { aspect-ratio: auto; min-height: calc(var(--w) * 0.062); }
.ct-says { position: absolute; inset: 0.5em 0.6em 0; overflow: hidden; color: #aab4b1; font-size: max(var(--px14, 14px), 0.76em); line-height: 1.3; mask: linear-gradient(#000 55%, transparent); }
.ct-pic > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
.ct-pic > .gf-crop { position: absolute; inset: 0; height: 100%; }
.ct-pic > i { position: absolute; right: 0.4em; bottom: 0.4em; border: 0.42em solid transparent; border-left: 0.72em solid #fff; border-right: 0; filter: drop-shadow(0 0 2px #000); }
.ct-shot > b { overflow: hidden; font: 650 max(var(--px15, 15px), 1.02em)/1.05 var(--head); letter-spacing: 0.01em; text-overflow: ellipsis; white-space: nowrap; }
.rm[data-style=place] .ct-grid .ct-shot > b { white-space: normal; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow-wrap: normal; text-wrap: balance; }
@media (min-width: 1000px) and (max-width: 1639px) {
  .rm[data-style=place] .ct-grid { gap: 5px 0.6em; padding-block: 0.5em 0.3em; }
  .rm[data-style=place] .ct-grid:not(.few) { grid-auto-rows: max-content; align-content: space-between; }
  .rm[data-style=place] .ct-grid:not(.few) .ct-pic { height: 49px; min-height: 0; }
  .rm[data-style=place] .ct-grid:not(.few) .ct-shot { align-content: start; grid-template-rows: auto auto; gap: 2px; }
  .rm[data-style=place] .ct-grid:not(.few) .ct-shot > b { font-size: 16px; line-height: 1; }
}


.rm-page:is([data-on=wall], [data-on=board]) > .ct-words { height: 100%; box-sizing: border-box; padding: 0.4em 0.7em 1.6em; overflow-y: auto; scrollbar-width: none; font-size: clamp(var(--px15, 15px), calc(var(--w) * 0.0345), 23px); mask: linear-gradient(#000 calc(100% - 40px), transparent calc(100% - 4px)); }
.rm-page[data-on=board] > .ct-words { font-size: clamp(var(--px15, 15px), calc(var(--w) * 0.0365), 22px); }
.rm-page[data-on=wall] > .ct-words:not(.ct-about) { padding: 1.2em .95em 1.6em; }
.ct-words > h2:not(.vh) { margin: 0; font: 760 2.7em/0.98 var(--head); text-wrap: balance; }
.rm-page[data-on=wall] > .ct-about { padding-inline: 1.55em; display: flex; flex-direction: column; justify-content: center; padding-bottom: 0.4em; }
.rm-page[data-on=wall] > .ct-about > h2 { font-size: 3.4em; }
.rm-page[data-on=wall] > .ct-about > p { font-size: 1.5em; }
.rm-page[data-on=board] > .ct-about { padding: 0 0.6em 0.25em; mask: none; display: flex; flex-direction: column; }
.rm-page[data-on=board] > .ct-about > h2 { font-size: 1.88em; }
.rm-page[data-on=board] > .ct-about > p { margin: 0.35em 0; line-height: 1.22; font-size: max(var(--px15, 15px), 0.9em); order: 1; }
.rm-page[data-on=board] > .ct-about > .ct-menu { font-size: 1.05em; margin-top: 0.24em; }
.ct-words > h2 + p { margin: 0.6em 0; line-height: 1.42; text-wrap: pretty; }
.rm-page[data-on=wall] .gf-words h3 { font-size: 2.7em; line-height: 0.98; }
.rm-page:is([data-on=wall], [data-on=board]) > .ct-words[data-fit] { padding-bottom: 0.3em; mask: none; }
.rm-page:is([data-on=wall], [data-on=board]) > .ct-words[data-fit] h3 { font-size: 1.75em; line-height: 1; }
.rm-page:is([data-on=wall], [data-on=board]) > .ct-words[data-fit] p { margin-top: 0.35em; line-height: 1.3; text-wrap: wrap; }
.rm-page:is([data-on=wall], [data-on=board]) > .ct-words:is([data-fit="2"], [data-fit="3"]) h3 { font-size: 1.45em; }
.rm-page:is([data-on=wall], [data-on=board]) > .ct-words:is([data-fit="2"], [data-fit="3"]) p { margin-top: 0.28em; line-height: 1.24; }
.rm-page:is([data-on=wall], [data-on=board]) > .ct-words[data-fit="3"] { padding: 0.1em 0.7em 0; font-size: 18px; }
.ct-more .side-sheet { position: static; width: auto; max-width: none; padding: 0; background: none; box-shadow: none; border: 0; }
.ct-more .side-sheet > header:first-child { display: none; }
.ct-menu { display: grid; align-content: start; height: 100%; padding: 0.35em 0.2em 1.4em; box-sizing: border-box; overflow-y: auto; scrollbar-width: none; font: 650 clamp(var(--px15, 15px), calc(var(--w) * 0.066), 24px)/1.15 var(--head); }
.ct-menu > a { display: flex; align-items: baseline; justify-content: space-between; gap: 0.6em; padding: 0.24em 0.5em; color: #eab39c; text-decoration: none; }
.ct-menu > a > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ct-menu > a > small { font-size: inherit; }
.ct-menu > a[aria-current] { background: #eab39c; color: #140d0a; }

.ct-words > .ct-menu { height: auto; padding: 0; font-size: 1.15em; overflow: visible; }
.ct-words > .ct-menu > a { padding-inline: 0; color: inherit; }
.ct-words > .ct-menu > a[aria-current] { padding-inline: 0.4em; background: #f3ecdf; color: #17110c; }
.rm-page[data-on=strip] { padding: 0 0.6em; box-sizing: border-box; }
.ct-help { display: grid; align-content: center; height: 100%; margin: 0; font-size: max(var(--px15, 15px), calc(var(--h) * 0.34)); }
.rm-page[data-on=strip] .ct-help { display: block; align-content: center; line-height: 1.02; }
.ct-count, .ct-in { display: grid; align-content: center; justify-items: center; height: 100%; overflow: hidden; font: 700 max(var(--px15, 15px), calc(var(--h) * 0.36))/1 var(--head); white-space: nowrap; }
.ct-in { justify-items: start; padding: 0 0.5em; font-size: max(var(--px15, 15px), calc(var(--h) * 0.68)); }
.rm[data-room=cut][data-style=office][data-light=dark]:has(.ct-about) .rm-page[data-on=tape] > .ct-in { color: #000; justify-items: safe center; }
@media (max-width: 1500px) {
  .rm[data-room=cut][data-style=office][data-light=dark]:lang(ru) .ct-piles > [data-keep=tape-board_drawing]:not([aria-current]) > span { position: relative; top: 1px; color: #000; }
}
@media (min-width: 861px) and (max-width: 1500px) {
  .rm-page[data-on=wall] > .ct-about > h2 { font-size: 3.1em; }
  .rm-page[data-on=wall] > .ct-about > p { font-size: 1.42em; }
}
.rm[data-room=cut] .pl { font: 700 clamp(18px, calc(var(--h) * 0.32), 28px)/1 var(--head); }
.rm[data-room=cut] .pl svg { width: min(100%, calc(var(--h) * 0.6)); height: calc(var(--h) * 0.6); fill: none; stroke: currentColor; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }
.rm[data-room=cut] .pl .ct-sign svg { fill: currentColor; stroke: none; }
.rm[data-room=cut] .pl:disabled { opacity: 0.32; background: none; }
.ct-piles { position: relative; height: 100%; }
.ct-piles > .ct-tape { position: absolute; padding: 0 0.3em; font: 650 clamp(var(--px13, 13px), calc(var(--w) * 0.036), 21px)/1 var(--head); }
.ct-piles > .ct-tape[aria-current] { box-shadow: none; padding: 0 0.3em; background: #a5281c; color: #fff; }
.rm-page[data-on=counter] .ct-counter { color: #ffa14d; font-size: max(var(--px15, 15px), calc(var(--h) * 0.52)); }
.rm-page[data-on=counter] .ct-counter::after { content: none; }
.rm-page[data-on=time] > .ct-time { display: block; appearance: none; width: 100%; height: calc(100% + 14px); margin: -7px 0; border: 0; background: linear-gradient(90deg, #ffa14d var(--at, 0%), transparent 0) center / 100% 4px no-repeat; }
.rm-page[data-on=time] > .ct-time::-webkit-slider-thumb { appearance: none; width: 14px; height: 14px; border-radius: 50%; background: #ffc38c; }
.rm-page[data-on=time] > .ct-time:disabled::-webkit-slider-thumb { opacity: 0; }
.rm[data-room=cut]:not([data-phone]) .ct-screen > .ct-still { position: absolute; inset: 0; width: 100%; height: 100%; }
.rm[data-room=cut]:not([data-phone]) .ct-still > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
.rm[data-phone] .ct-screen .gf-word { font-size: var(--px15, 15px); line-height: 1.35; }
.rm[data-phone] .ct-screen .gf-word:not(:last-child) { display: none; }

.ct-shot .ct-says {
  inset:0 4%; display:grid; place-items:center; text-align:center; mask:none;
  font:650 21px/1.03 var(--head); color:#f8eed8; text-wrap:balance;
  @media (max-width:1639px) {font-size:16px}
}
.rm[data-room=cut][data-style=office]:not([data-phone]) {
  & .ct-shot > b {display:none}
  & .ct-shot {position:relative; display:block}
  & .ct-shot .ct-pic { height:100% }
  & .ct-shot::before, & .ct-piles .ct-tape[data-number]::before {content:attr(data-number); font:650 20px/1 var(--head)}
  & .ct-shot::before {position:absolute; top:0; left:0; z-index:1; padding:2px 5px; background:#080d0fe8; color:#fff;}
  & .ct-shot .ct-says {padding-top:16px}
  & .ct-piles .ct-tape[data-number]::before {min-width:1.2em; padding-right:.19em}
  & .ct-piles .ct-tape[data-number] {font-size:20px}
  & .ct-piles > .ct-back {position:absolute; background:linear-gradient(#3a2e20, #1d150b 22% 80%, #140e06)}
  @media (max-width:1500px) {
    & .ct-piles .ct-tape[data-number] {font-size:16px; padding:0 .15em}
    & .ct-piles .ct-tape[data-number]::before {font-size:14px; min-width:1.1em; padding-right:.2em}
  }
  & .ct-shot[data-highlight] .ct-pic {outline:3px solid #f8d48e}
  & .ct-tape[data-highlight] {background:#962517; color:#fff}
}

.ct-grid .ct-shot[data-highlight] .ct-pic { outline: 3px solid #f8d48e; outline-offset: -2px; }

.rm-page:is([data-on=wall], [data-on=board]) > .ct-words.ct-more {
 scrollbar-width:auto; scrollbar-color:currentColor #8883; scrollbar-gutter:stable; mask:none;
}
.rm-page:is([data-on=wall], [data-on=board]) > .ct-words.ct-more > h2:not(.vh) {font-size:1.85em}
}`;var ce=["left:1.439%;top:8.1%;width:29.474%;height:5.35%","left:1.754%;top:15.25%;width:29.474%;height:5.35%","left:1.649%;top:22.4%;width:29.474%;height:5.35%","left:0.404%;top:29.55%;width:29.474%;height:5.35%","left:2.0%;top:36.7%;width:29.474%;height:5.35%","left:1.93%;top:43.85%;width:29.474%;height:5.35%","left:1.175%;top:51.0%;width:29.474%;height:5.35%","left:1.298%;top:58.15%;width:29.474%;height:5.35%","left:0.368%;top:65.3%;width:29.474%;height:5.35%","left:0.842%;top:72.45%;width:29.474%;height:5.35%","left:1.702%;top:79.6%;width:29.474%;height:5.35%","left:1.754%;top:86.75%;width:29.474%;height:5.35%","left:1.439%;top:93.9%;width:29.474%;height:5.35%","left:33.684%;top:0.95%;width:29.474%;height:5.35%","left:34.053%;top:8.1%;width:29.474%;height:5.35%","left:35.404%;top:15.25%;width:29.474%;height:5.35%","left:34.193%;top:22.4%;width:29.474%;height:5.35%","left:34.632%;top:29.55%;width:29.474%;height:5.35%","left:34.035%;top:36.7%;width:29.474%;height:5.35%","left:34.895%;top:43.85%;width:29.474%;height:5.35%","left:35.246%;top:51.0%;width:29.474%;height:5.35%","left:34.316%;top:58.15%;width:29.474%;height:5.35%","left:33.947%;top:65.3%;width:29.474%;height:5.35%","left:34.211%;top:72.45%;width:29.474%;height:5.35%","left:33.684%;top:79.6%;width:29.474%;height:5.35%","left:34.281%;top:86.75%;width:29.474%;height:5.35%","left:35.123%;top:93.9%;width:29.474%;height:5.35%","left:67.579%;top:8.1%;width:29.474%;height:5.35%","left:68.246%;top:15.25%;width:29.474%;height:5.35%","left:68.737%;top:22.4%;width:29.474%;height:5.35%","left:68.333%;top:29.55%;width:29.474%;height:5.35%","left:67.053%;top:36.7%;width:29.474%;height:5.35%","left:67.667%;top:43.85%;width:29.474%;height:5.35%","left:67.035%;top:51.0%;width:29.474%;height:5.35%","left:67.333%;top:58.15%;width:29.474%;height:5.35%","left:67.368%;top:65.3%;width:29.474%;height:5.35%","left:68.649%;top:72.45%;width:29.474%;height:5.35%","left:67.614%;top:79.6%;width:29.474%;height:5.35%","left:67.93%;top:86.75%;width:29.474%;height:5.35%","left:67.211%;top:93.9%;width:29.474%;height:5.35%"];var vt=.7,ca=135,V=8,da=160,pa=2600,fa=850,ha={play:"M6 3.500 16.500 10 6 16.500z",pause:"M5 4h3.500v12H5zM11.500 4H15v12h-3.500z",full:"M3 8V3h5v2H5v3zM12 3h5v5h-2V5h-3zM17 12v5h-5v-2h3v-3zM8 17H3v-5h2v3h3z",sound:"M3 7.500h3L10.500 4v12L6 12.500H3zM12.500 7a4 4 0 0 1 0 6zM12.500 4a7 7 0 0 1 0 12v-1.800a5.200 5.200 0 0 0 0-8.400z"};le("cut",ht);var u=null,f=null,m=null,L=!1,gt=0,R=0,ga=Object.assign(document.createElement("canvas"),{width:16,height:9}),Le=()=>!ne()&&innerWidth>innerHeight&&ot("cut"),de=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`,J=e=>{let t=n("span",{class:"ct-sign","aria-hidden":"true"});return t.innerHTML=`<svg viewBox="0 0 20 20" width="20" height="20"><path d="${ha[e]}" fill="currentColor"/></svg>`,t},N=()=>!!(m&&!m.paused&&!m.ended),yt=()=>m?.duration>0?m.duration:f?.one.clip?.seconds||0;function Ce(){if(f?.one.clip){if(!m){let e=f;m=e.player(()=>e===f&&(kt(),e.screen.replaceChildren(n("p",{class:"ct-off",role:"status"},r("files.clip.off"))))),m.controls=!1,m.poster=e.still,m.crossOrigin="anonymous",m.volume=vt,$e(R);for(let t of["play","pause","ended","timeupdate","loadedmetadata","volumechange"])m.addEventListener(t,fe);m.addEventListener("click",me),m.addEventListener("dblclick",()=>D()),e.screen.replaceChildren(m),m.focus({preventScroll:!0}),he()}m.play().catch(()=>{}),Oe()}}var me=()=>N()?m.pause():Ce(),ma=e=>m&&(m.currentTime=Math.max(0,Math.min(yt()-.05,e)));function $e(e){R=Math.max(0,Math.min(1,e)),m&&(m.muted=R===0,m.volume=R||vt),fe()}function kt(){m?.pause(),m=null}var ua=()=>f.screen.replaceChildren(f.face(u.style,u.phone,Ce));function fe(){if(!u)return;let e=m?.currentTime||0,t=yt(),{root:a}=u;a.classList.toggle("playing",N()),a.toggleAttribute("data-film",!!m);for(let i of a.querySelectorAll(".ct-time"))i.max=t||1,i.value=e,i.disabled=!m,i.setAttribute("aria-valuetext",`${de(e)} / ${de(t)}`),i.style.setProperty("--at",`${t?e/t*100:0}%`);for(let i of a.querySelectorAll(".ct-digits"))i.textContent=f?.one.clip?`${de(e)}${i.dataset.whole===void 0?"":` / ${de(t)}`}`:"-:--";for(let i of a.querySelectorAll(".ct-sound"))i.value=R*100,i.parentNode.style.setProperty("--turn",`${(R*2-1)*ca}deg`),i.style.setProperty("--at",`${R*100}%`);for(let i of a.querySelectorAll("[data-key=toggle]"))i.replaceChildren(J(N()?"pause":"play")),i.setAttribute("aria-label",x(r(N()?"film.pause":"film.play")));for(let i of a.querySelectorAll("[data-key]"))i.disabled=!f?.one.clip}var mt=0;function he(){if(clearTimeout(mt),!u?.root.isConnected)return;let e=m?.readyState>=2?m:f?.screen.querySelector("img"),t=ga.getContext("2d",{willReadFrequently:!0});try{t.fillRect(0,0,16,9),e&&(e===m||e.complete)&&t.drawImage(e,0,0,16,9);let{data:a}=t.getImageData(0,0,16,9),i=[0,0,0];for(let o=0;o<a.length;o+=4)for(let l=0;l<3;l++)i[l]+=a[o+l];u.root.style.setProperty("--light",`rgb(${i.map(o=>Math.round(Math.min(255,o/144*1.5))).join(" ")})`)}catch{u.root.style.removeProperty("--light")}N()&&!K()&&(mt=setTimeout(he,da))}function D(e=!L){if(!u||e===L)return;L=e;let{root:t}=u;L?t.requestFullscreen?.().catch(()=>{}):document.fullscreenElement===t&&document.exitFullscreen().catch(()=>{}),t.classList.toggle("near",L),ze(),L&&f.one.clip&&Ce()}function ze(){let{plate:e,stage:t}=u,a=L&&u.quad("screen");if(e.style.transition=K()?"none":`transform ${fa}ms cubic-bezier(0.45, 0, 0.2, 1)`,!a)return void(e.style.transform="");let i=a.map(([s])=>s),o=a.map(([,s])=>s),l=Math.min(...i),c=Math.min(...o),p=Math.max(...i)-l,d=Math.max(...o)-c,h=Math.min(t.clientWidth/p,t.clientHeight/d);e.style.transform=`translate(${(t.clientWidth-p*h)/2-l*h-e.offsetLeft}px, ${(t.clientHeight-d*h)/2-c*h-e.offsetTop}px) scale(${h})`}document.addEventListener("fullscreenchange",()=>L&&!document.fullscreenElement&&D(!1));document.addEventListener("keydown",e=>{if(!(!u?.root.isConnected||document.querySelector("dialog[open]"))){if(e.key==="Escape"&&L)return e.stopPropagation(),D(!1);e.ctrlKey||e.metaKey||e.altKey||e.target.closest?.("input, textarea, select, button, a, summary")||!m||((e.key===" "||e.key==="k")&&(e.preventDefault(),e.stopPropagation(),me()),e.key==="f"&&D())}},!0);function ut(){for(let e of document.querySelectorAll(".rm:not([data-phone]) .ct-words:not(.ct-about, .ct-more)")){if(!e.clientHeight||e.classList.contains("lf"))continue;let t=()=>e.scrollHeight>e.clientHeight+1;delete e.dataset.fit;for(let a=1;a<4&&t();a++)e.dataset.fit=a;t()&&nt(e)}}function Oe(){u&&(u.root.classList.remove("hushed"),clearTimeout(gt),gt=setTimeout(()=>N()&&!u.root.querySelector(".rm-page:has(:focus-visible)")&&u.root.classList.add("hushed"),pa))}var _t=()=>n("input",{type:"range",class:"ct-time",min:0,max:1,step:.1,value:0,"aria-label":r("film.time"),oninput:e=>ma(Number(e.target.value))}),St=()=>n("input",{type:"range",class:"ct-sound",min:0,max:100,step:5,value:0,"aria-label":r("film.volume"),title:x(r("film.volume")),oninput:e=>$e(e.target.value/100),onwheel:e=>(e.preventDefault(),$e(R-Math.sign(e.deltaY)*.05))}),ba=(e,...t)=>n("button",{type:"button",class:e,"data-key":"full","aria-label":x(r("film.full")),title:x(r("film.full")),onclick:()=>D()},...t),Me=e=>n("div",{class:"ct-line",role:"group","aria-label":r("film.keys")},f.one.clip&&[n("button",{type:"button",class:"ct-round","data-key":"toggle","data-keep":"film",onclick:me}),_t(),n("span",{class:"ct-digits","data-whole":""}),n("span",{class:"ct-loud"},J("sound"),St()),ba("ct-round",J("full"))],e),bt=(e,t,a,...i)=>n("button",{type:"button",class:"pl","data-key":e,"aria-label":x(r(t)),title:x(r(t)),onclick:a},...i),$t=()=>st(f.back[0],f.back[1]),ge=e=>f[e]&&se(`step-${e}`,f[e][0],f[e][1],e),xa=()=>[{on:["screen"],node:f.screen},{on:["wall"],node:f.words},{on:["menu"],node:f.menu},{on:["strip"],node:f.one.clip?Me():n("p",{class:"ct-help"},f.help)},{on:["back"],node:$t()},{on:["prev"],node:ge("prev")||""},{on:["count"],node:n("span",{class:"ct-count"},f.count)},{on:["next"],node:ge("next")||""}],wa=()=>[{on:["screen"],node:f.screen},{on:["board"],node:f.words},{on:["tapes"],node:zt(f.tapes)},{on:["back"],node:$t()},{on:["tape"],node:n("span",{class:"ct-in"},f.name)},{on:["counter"],node:n("div",{class:"ct-counter"},n("span",{class:"ct-digits"}))},{on:["time"],node:_t()},{on:["prev"],node:ge("prev")||""},{on:["play"],node:bt("toggle","film.play",me,J("play"))},{on:["next"],node:ge("next")||""},{on:["knob"],node:n("div",{class:"ct-knob"},n("i",{"aria-hidden":"true"}),St())},{on:["full"],node:bt("full","film.full",()=>D(),J("full"))}];function zt(e,t){let a=ce.length,i=e.length<=a?e:t?[...e.slice(0,a-1),t()]:[...e.slice(f.start(a-1),f.start(a-1)+a-1),f.rest(a-1)],l=[...f.screen.querySelector(".ct-grid")?.querySelectorAll(".ct-shot")||[]],c=n("div",{class:"ct-piles"}),p=new Map(l.map(s=>[s.dataset.file,s])),d=[];i.forEach((s,b)=>{s.style.cssText=ce[b],c.append(s);let S=s.dataset.keep?.slice(5),y=p.get(S);y&&(s.dataset.number=y.dataset.number,d.push({id:S,node:s}))}),d.length&&Ot(l,d);for(let s of ce.slice(i.length)){let b=n("span",{class:"ct-back","aria-hidden":"true"});b.style.cssText=s,c.append(b)}let h=()=>va(i);return new ResizeObserver(h).observe(c),document.fonts.ready.then(h),c}function va(e){for(let t of e){let a=t.firstElementChild;t.style.fontSize="";let i=parseFloat(getComputedStyle(t).fontSize);for(;i>12&&a.scrollWidth>a.clientWidth;)t.style.fontSize=`${i-=.5}px`}}function Ot(e,t=[]){let a=e.map(d=>({id:d.dataset.file,node:d})),i=history.state?.gameFile?.url===location.hash?history.state.gameFile.id:null,o=d=>{for(let h of[...a,...t])h.node.toggleAttribute("data-highlight",h.id===d)},l=d=>history.replaceState({...history.state,gameFile:{url:location.hash,id:d}},""),c,p=re({rows:a,initial:i,open:l,preview(d){o(d),c?.select(d)}});t.length&&(c=re({rows:t,initial:i,open:l,preview(d){p.select(d);let h=a.find(s=>s.id===d)?.node;h?.isConnected&&h.scrollIntoView({block:"nearest"})}}))}var Y=28,pe={shelf:"",at:0},Se=null;function xt(e,t){let a=e.screen.querySelector(".ct-grid");if(Se?.disconnect(),!a)return;let i=[...a.children],o=a.classList.contains("many"),l=history.state?.gameFile?.url===location.hash?i.findIndex(h=>h.dataset.file===history.state.gameFile.id):-1;pe.shelf!==t&&(pe={shelf:t,at:Math.floor(Math.max(0,l)/Y)});let c=(h,s,b)=>(a.classList.toggle("many",s),a.classList.toggle("few",b),a.replaceChildren(...h)),p="",d=()=>{if(!a.isConnected||!a.clientHeight)return;let h=`${a.clientWidth} ${a.clientHeight}`,s=Math.ceil(i.length/Y),b=w=>u.root.querySelector(`[data-on=${w}]`);if(p===h)return;p=h,c(i,o,i.length<=Y);let S=s>1&&a.scrollHeight>a.clientHeight+1,y=Math.min(pe.at,s-1),g=(w,F)=>()=>{pe.at=y+w,p="",d(),b(F)?.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})};S&&c(i.slice(y*Y,(y+1)*Y),!1,!0),b("prev")?.replaceChildren(S?se("step-prev",x(r("archive.page.prev")),y>0&&g(-1,"prev"),"prev"):""),b("next")?.replaceChildren(S?se("step-next",x(r("archive.page.next")),y<s-1&&g(1,"next"),"next"):""),b("count")?.replaceChildren(n("span",{class:"ct-count"},S?`${y+1} / ${s}`:String(i.length))),Ot([...a.children])};Se=new ResizeObserver(d),Se.observe(a),document.fonts.ready.then(()=>{p="",d()})}function ya(e,t){let a=f,i=e?a.words.querySelector(".ct-menu"):a.menu;if(!i||!a.shelvesList)return;let o=[...i.children].map((s,b)=>({id:a.shelvesList[b],node:s})),l=new Map,c=s=>(l.has(s)||l.set(s,a.shelfView(s)),l.get(s)),p=s=>[...c(s).grid.querySelectorAll("img")].map(b=>b.src),d=a.shelf;e||xt(a,d);let h=d;re({rows:o,initial:d,preload:s=>p(s).slice(0,8).forEach(b=>ke(b)),async preview(s,b){if(h===s)return;let{grid:S,tapes:y,heading:g,text:w,more:F}=c(s);if(await Promise.all(p(s).slice(0,8).map(ke)),!(!b()||f!==a)){h=s;for(let C of o)C.id===s?C.node.setAttribute("aria-current","true"):C.node.removeAttribute("aria-current");if(a.words.querySelector("h2").textContent=g,a.words.querySelector("p").textContent=w,a.screen.replaceChildren(S),e){let C=t.find(T=>T.on.includes("tapes")),q=zt(y,F);C.node.replaceWith(q),C.node=q}else xt(a,s)}}})}function wt(e){let{style:t}=e,a=e.phone||!f.back,i=t==="office";m||ua(),u.leaf.replaceChildren(...(a?[f.one.clip&&n("div",{class:"ct-deck ct-night"},Me()),n("div",{class:`ct-card ${i?"ct-paper":""}`},f.words,!i&&f.turn()),i?n("div",{class:"ct-bay"},f.heads,f.tapes.length>V?[f.tapes.slice(f.start(V),f.start(V)+V),f.rest(V)]:f.tapes,f.all):f.shelves,n("div",{class:`ct-leaf ${i?"ct-paper":""}`},f.leaf)]:[]).flat().filter(Boolean)),u.stage.querySelector(".ct-over").replaceChildren(f.one.clip?Me():"");let o=a?[{on:["screen"],node:f.screen,...!i&&{kind:"open",window:(l,c)=>[0,0,l,c]}}]:i?wa():xa();return a||ya(i,o),o}var ka=({style:e,phone:t,quad:a},i,o)=>t?e==="place"?i/f.band:(u.top()-6)*o:null;function Te(e,t){let a=f?.one===e.one&&m;if(a||kt(),f={...e,screen:a?f.screen:n("div",{class:"ct-screen"})},u)u.lay(wt);else{let i=n("div",{class:"ct-under"}),o=n("div",{class:"ct-over ct-night"});u=lt("cut",{box:t,lay:wt,after:i,high:ka,drawn:()=>(L&&ze(),he(),fe(),requestAnimationFrame(ut),document.fonts?.ready.then(ut))}),Object.assign(u,{leaf:i,top:()=>Math.min(...u.raw("liner").map(([,l])=>l))}),u.stage.append(o),u.root.addEventListener("pointermove",Oe,{passive:!0}),u.root.addEventListener("focusin",Oe),new ResizeObserver(()=>L&&ze()).observe(u.stage)}return u.root.classList.toggle("no-film",!e.one.clip),requestAnimationFrame(()=>(rt(),fe(),he())),u.root}var Mt=()=>D(!0),Lt=()=>{let e=u?.leaf.querySelector(".ct-leaf");return e?e.getBoundingClientRect().top-u.box.getBoundingClientRect().top+u.box.scrollTop-24:0};var Ct=`@layer parts{/* The page "Cut from the game". gamefiles.js puts these rules on when the page is opened. */\r
.gf-wall { --edge-in: clamp(20px, 1.65vw, 32px); min-width: 0; }\r
.gf-one { position: relative; min-width: 0; }\r
.gf-link { text-decoration: none; }\r
.gf-link::after { content: ''; position: absolute; inset: 0; z-index: 2; }\r
.gf-link:focus-visible:where(:not([data-selection])) { outline: none; }\r
.gf-one .term { z-index: 3; }\r
.gf-one:has(.gf-link:focus-visible:where(:not([data-selection]))) { outline: 3px solid currentColor; outline-offset: 5px; }\r
.gf-one:hover:where(:not([data-selection])) .gf-link { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.13em; }\r
\r
/* the name of the page and the shelves, over the scene and over the pictures */\r
.gf-head { display: flex; align-items: baseline; gap: clamp(24px, 3vw, 56px); padding: var(--above) var(--edge-in) 0; }\r
.sheet-page .gf-head h2 { flex: none; font: var(--page-name); }\r
.gf-band { display: flex; min-width: 0; gap: clamp(18px, 2vw, 34px); overflow-x: auto; scrollbar-width: none; }\r
.gf-band a { position: relative; flex: none; padding: 10px 0 14px; font-size: clamp(var(--px15, 15px), 1.12vw, var(--px17, 17px)); font-weight: 650; line-height: 1; text-decoration: none; white-space: nowrap; }\r
.gf-band a:not([aria-current]) { opacity: 0.84; }\r
.gf-band a:hover:where(:not([data-selection])) { opacity: 1; }\r
.gf-band a:focus-visible:where(:not([data-selection])) { outline-offset: -3px; }\r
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
.gf-film:hover:where(:not([data-selection])) i { scale: 1.06; }\r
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
}`;var Ae={orb_room:["Inside the giant orb","Внутри сферы","Inde i kuglen"],watch:["Wristwatch","Наручные часы","Armbåndsur"],bunker_mod:["The whole bunker","Весь бункер","Hele bunkeren"],console:["Secret console","Тайный пульт","Hemmelig konsol"],puppet:["Puppet","Кукла","Dukken"],birth:["Birth of the boy","Рождение мальчика","Drengen fødes"],shoelace:["Shoelace","Шнурок","Snørebåndet"],the_end:["“the end”","«the end»","“the end”"],bunker_lift:["Bunker elevator","Лифт бункера","Bunkerlift"],bunker_screens:["Four screens","Четыре экрана","Fire skærme"],globe:["Globe","Глобус","Globussen"],ceo_head:["The CEO’s head","Голова директора","Direktørens hoved"],cafeteria:["Cafeteria","Столовая","Kantinen"],pig_moments:["Pig on the farm","Свинья на ферме","Grisen på gården"],early_merge:["Early way in","Путь в Huddle","Tidlig vej ind"],huddle_cables:["Cables","Тросы","Kablerne"],huddle_gap:["Narrow gap","Узкая щель","Den smalle sprække"],patient_window:["Patient","Пациент","Patienten"],water_girl_longer:["Water girl","Русалка","Vandpigen"],boy_344:["343 movements","343 движения","343 bevægelser"],deer:["Deer on the beach","Олени на берегу","Hjorte på stranden"],club_car:["Golf cart","Гольф-кар","Golfbilen"],hanging_men:["Men under water","Люди под водой","Mænd under vandet"],ford_hidden:["Ford text","Текст Форда","Ford-teksten"],suitcase:["Secret suitcase","Тайный чемодан","Hemmelig kuffert"],weapons:["Weapons","Оружие","Våben"],albino_hats:["Beards and hair","Бороды и причёски","Skæg og hår"],counter_23:["Hidden counter","Скрытый счётчик","Skjult tæller"],e3_office:["Room from 2014","Комната 2014 года","Rummet fra 2014"],death_points:["Points for deaths","Очки за смерти","Point for dødsfald"],tank_watch:["Watch in the tank","Часы в баке","Ur i tanken"],lake:["Guards at the lake","Охрана у озера","Vagter ved søen"],train:["Small train","Маленький поезд","Lille tog"],flesh_stitcher:["Flesh stitcher","Flesh_Stitcher","Flesh_Stitcher"],board_drawing:["Drawing","Рисунок на доске","Tegningen"],other_boys:["Other clothes","Другая одежда","Andet tøj"],hay_second:["Hay machine 2","Вторая машина","Hømaskine 2"],button_panel:["Four buttons","Четыре кнопки","Fire knapper"],fifth_tape:["Tape 5","Пятая плёнка","Bånd 5"],temp_ramp:["Forgotten ramp","Забытый мостик","Glemt rampe"],robots:["Walking robots","Шагающие роботы","Gående robotter"],strokes_wall:["Strokes on the wall","Штрихи на стене","Streger på væggen"],lamps_depth:["13 lamps","13 ламп","13 lamper"],haha_door:["Door behind","Дверь на фоне","Døren bagved"],hay_machine:["Chicks and hay","Цыплята и сено","Kyllinger og hø"],br_m_logos:["Br and M","Br и M","Br og M"],gladblad:["GLADBLAD","GLADBLAD","GLADBLAD"],android_printer:["Android printer","Принтер Android","Android-printer"],acorn43_objects:["Two acorns","Два жёлудя","To agern"],clocks:["Office clocks","Часы в кабинете","Ure på kontoret"],picture_in_sound:["Image in sound","Рисунок в звуке","Billede i lyd"],picture_sound_plays:["Orb audio","Звук у сферы","Lyd ved kuglen"],crumpled_sheets:["Crumpled sheets","Мятые листы","Krøllede ark"],silent_hill_test:["Silent Hill 3","Silent Hill 3","Silent Hill 3"],red_mask:["Red mask","Красная маска","Rød maske"],chicks_bunker:["Chicks and bunker","Цыплята и бункер","Kyllinger og bunker"],darkroom_photo:["Third photo","Третье фото","Tredje foto"],transmitter_box:["Transmitter","Передатчик","Senderen"],counter_20:["Counter from 20","Счётчик с 20","Tæller fra 20"],cage_people:["People in the cage","Люди в клетке","Folk i buret"],red_buttons:["Red buttons","Красные кнопки","Røde knapper"],two_windows_03:["Two 03 windows","Два окна 03","To vinduer 03"],children_trap:["17 children","17 детей","17 børn"],blinking_machine:["Blinking machine","Мигающая машина","Blinkende maskine"],water_girl_wakes:["What wakes the girl","Что будит русалку","Hvad vækker vandpigen"],water_girl_voice:["Voice backwards","Голос наоборот","Stemme baglæns"],boy_reborn:["Boy is reborn","Boy is reborn","Boy is reborn"],one_lever_code:["Bunker code","Код бункера","Bunkerkode"],printer_wait:["Random sheet","Случайный лист","Tilfældigt ark"],ford_same:["Same Ford text","Один текст Форда","Samme Ford-tekst"],limbo_mugs:["LIMBO mugs","Кружки LIMBO","LIMBO-krus"],not_again:["notAgain","notAgain","notAgain"],cover_office:["PS4 cover","Обложка PS4","PS4-omslag"],shock_head:["Shockwave","Ударная волна","Chokbølgen"],test_menu:["Test menu","Тестовое меню","Testmenu"],swim_45:["Swimming up","Подъём из воды","Op gennem vandet"],huddle_tank_roof:["Tank from above","Бак сверху","Tanken ovenfra"],number_tubes:["Number tubes","Трубки с цифрами","Talrør"],morse_terminal:["Morse terminal","Терминал Морзе","Morseterminal"],orb_flicker:["Flicker of the orbs","Мерцание сфер","Kuglernes flimren"],u_signs:["Seven U signs","Семь знаков U","Syv U-tegn"],waiting_scenes:["Waiting","Ожидание","Ventetid"],secret_arrow:["SecretArrow2","SecretArrow2","SecretArrow2"],farm_weeping:["Weeping","Плач на ферме","Gråd på gården"],lamps_dim:["Dim lamps","Тусклые лампы","Svage lamper"],pressure_meter:["Meter","Прибор у ворот","Måleren"],raindrops:["Raindrops","Капли дождя","Regndråber"],tape_reels:["Tape reels","Катушки","Båndspoler"],game_online:["Internet","Связь с интернетом","Internettet"],four_columns:["Four columns","Четыре столбика","Fire søjler"],guard_bodies:["A man under the hanging bodies","Мужчина под висящими телами","En mand under de hængende kroppe"],joycon_colours:["Joy-Con","Joy-Con","Joy-Con"],sorry_room:["“Sorry” room","Комната «Sorry»","“Sorry”-rummet"],dog_eyes:["The dogs’ eyes","Глаза собак","Hundenes øjne"],small_figures:["Three figures","Три фигурки","Tre figurer"],diorama_huddle:["Model of the shore","Макет берега","Model af kysten"],game_boy:["Game Boy","Game Boy","Game Boy"],dev_comments:["Comments","Комментарии","Kommentarer"],state_names:["Step names","Названия шагов","Trinenes navne"],object_names:["Object names","Имена объектов","Objektnavne"],chicken_dennis:["Dennis","Dennis","Dennis"],cat:["Cat","Кошка","Katten"],limbo_boxes:["LIMBO machines","Машины из LIMBO","LIMBO-maskiner"],sorry_presents:["Presents","Подарки","Gaverne"],wait_helmet:["Under the helmet","Под шлемом","Under hjelmen"],boss_survives:["CEO survives","Директор выживает","Direktøren overlever"],one_letter:["One letter","Одна буква","Ét bogstav"],not_an_achievement:["Achievement","Достижение","Præstationen"],sound_notes:["Sound notes","Заметки в звуках","Lydnoter"],android_changes:["Android changes","Android","Android-ændringer"],huddle_skin:["Skin of the Huddle","Кожа Huddle","Huddles hud"],inner_names:["Inner names","Внутренние имена","Interne navne"],kid_to_work:["Child in the lab","Ребёнок в гостях","Barn på besøg"],patient_birds:["Birds","Птицы","Fuglene"],hidden_help:["Secret help","Тайная помощь","Hemmelig hjælp"],albino_fall:["Falling patients","Падение пациентов","Patienter falder"],build_date:["Build date","Дата сборки","Builddato"],orb_counter:["Orb counter","Счёт сфер","Kugletæller"],shelf_cut:["Cut","Вырезанное","Skåret ud"],shelf_checked:["Checked","Проверено","Kontrolleret"],shelf_detail:["Curious things","Любопытное","Kuriositeter"],shelf_all:["All as pictures","Все картинками","Alle som billeder"],monitor_flicker:["Light of the watch","Свет часов","Urets lys"]};var H=["cut","checked","detail"],be=".more",X="all",$a=["compare","map","texture","text","render"],Gt=330,za="Before release",Tt="interpretation",Oa=["after","render"],Ma="dog_eyes",La=20,Ca=34,Ta=14,Aa=22,xe={silent_hill_test:[308,194,864,290]},Ba="Build-date: 2016-11-22 17:54:59",Ha=["så stille som muligt","BEDRE, start med at klippe hér!!!!","Bedre _ træder et trin og beholder den ene fod på jorden for at adskille dem","tænk på bidsk hund, skoen siger lidt klonk bedre med gummilyd","går lidt hurtigere, bedre"],Nt={build_date:()=>n("p",{class:"gf-typed"},Ba),sound_notes:()=>n("dl",{class:"gf-notes"},Ha.map((e,t)=>n("div",{},n("dt",{lang:"da"},e),n("dd",{},r(`files.note.${t+1}`)))))},Fa={cut:[380,226,190],checked:[360,230,200],detail:[300,260,200]};le("files",Ct);var B=()=>document.getElementById("page"),He=new Map,_=null,A={},ee={},ue=null,At="",Bt="",P=0,Kt=e=>{let t=n("span",{class:"gf-play"});return t.innerHTML='<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M6 4.500 15.500 10 6 15.500z" fill="currentColor"/></svg>',t.append(...[e].flat()),t},Ee=({w:e,h:t})=>Math.max(e,t)<Gt;function Ut(e,t,a=!1){let{src:i,small:o,w:l,h:c,narrow:p}=z(e);return n("img",{loading:a?"eager":"lazy",src:o,srcset:p<l?`${o} ${p}w, ${i} ${l}w`:void 0,sizes:p<l?t:void 0,alt:e.from||e.label?$(e.label||e.from):"",width:l,height:c,decoding:"async",class:Ee(e)||e.file===`${Ma}-1`?"dots":""})}var Z=({seconds:e})=>`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`;function Ht(e,t){let a=n("video",{src:De(e.film),muted:!0,controls:!0,tabIndex:0,preload:"auto",onerror:t});return a.playsInline=!0,e.at&&a.addEventListener("loadedmetadata",()=>a.currentTime=e.at,{once:!0}),a}function Re({message:e}){if(!e)return"";let{id:t,who:a,ts:i,place:o,text:l}=e,c=ae()>0&&!/[а-яё]/i.test(l);return n("div",{class:"gf-said"},Ze({name:a,messageId:t,shown:_e(a),when:qe(i),place:Xe(o),marks:c&&n("span",{class:"at"},r("moments.original")),body:n("div",{class:"body original","data-raw":"",lang:c?"en":void 0},et(l,{})),acts:n("a",{href:`#view=messages&at=${t}`,class:"plain"},r("out.around"))}))}var ja=([e,t])=>n("a",{href:`#view=flow&find=${e}`,class:"plain",onclick:a=>A.finds?.at.has(e)&&!a.ctrlKey&&!a.metaKey&&!a.shiftKey&&(a.preventDefault(),A.pick(e))},v(t)),Vt=({link:e,message:t,text:a})=>t?n("a",{href:`#view=messages&at=${t}`,class:"plain"},v(a)):n("span",{class:"gf-out"},We(e,v(a))),Ea=/\d{1,2} [A-Z][a-z]+ \d{4}/,Ft=({text:e})=>Date.parse(`${e[0].match(Ea)?.[0]} UTC`)||1/0,Ra=({links:e})=>n("p",{class:"gf-origin"},n("b",{},r("files.origin"))," ",e.length>0?Vt(e.reduce((t,a)=>Ft(a)<Ft(t)?a:t)):r("files.origin.check")),Ia=e=>e?.replace(/^\*\*(.+?)\*\*\s+.*?(?=Frame of the game,|Кадр из игры,|Billede fra spillet,)/s,"$1 ").replaceAll("**",""),we=e=>e.pictures.flatMap(t=>{let a=t.from?.map(Ia);return(t.parts||[t]).map(i=>({...i,from:a,by:i.label||a}))}).concat(it(e.id)),Yt=e=>we(e).map(t=>({...z(t),name:t.label?$(t.label):k(e),about:$(t.from)})),qa={"button_panel-1":{y:[.5]},"clocks-1":{x:[1/3,2/3],y:[.5]},"strokes_wall-1":{x:[],y:[.465,.738]},"number_tubes-1":{x:[],y:[.62]},"br_m_logos-1":{x:[.25,.5,.75],order:[0,2,1,3]},"z616-large":{x:[.375,.625],order:[0,2,1]},"picture_sound_plays-1":{x:[.475]},"huddle_tank_roof-1":{x:[.575]},"two_windows_03-1":{x:[.495]}};function Jt(e,t){return a=>{let i=Yt(e),o=a.currentTarget.querySelector("img"),l=W(e);if(l?.src&&t===l.file)return U([{...z(l),name:k(e)},...i],0,n);if(!e.pictures.find(T=>T.file===t)?.parts||!a.detail||!o.naturalWidth){let T=we(e).findIndex(te=>te.file===t);return U(i,Math.max(0,T),n)}let{x:p=[.5],y:d=[],order:h}=qa[t]||{},{clientWidth:s,clientHeight:b,naturalWidth:S,naturalHeight:y}=o,g=(getComputedStyle(o).objectFit==="cover"?Math.max:Math.min)(s/S,b/y),w=(T,te,M)=>T.filter(j=>te>=(j-.5)*M*g).length,F=w(p,a.offsetX-s/2,S),q=w(d,a.offsetY-b/2,y)*(p.length+1)+F;U(i,h?.[q]??q,n)}}function jt(e){let t=e.finds.map(([s])=>A.finds?.at.get(s)).filter(Boolean),a=Yt(e),i=we(e),o=(s,b)=>n("figure",{class:"side-shot"},n("button",{type:"button","aria-label":r("moments.enlarge",{name:$(s.by)}),style:`width: ${Math.round(Math.min(s.w*(Ee(s)?1.5:1),460*s.w/s.h))+12}px`,onclick:()=>U(a,b,n)},Ut(s,"(max-width: 860px) 94vw, 560px",!b)),n("figcaption",{class:"note"},v(s.by))),l=(s,b)=>b&&[n("h3",{},r(s)),n("p",{},v(b))],c=e.clip?0:1,p=n("p",{class:"gf-mark"},n("b",{},r(`files.mark.${e.mark}`))," ",r(`files.mark.${e.mark}.about`)),[d,h]=[-1,1].map(s=>_.list[_.list.indexOf(e)+s]);return Ve({back:[r("view.files"),()=>E(e.id)],title:k(e),prev:[r("files.before.one"),d&&k(d),d&&(()=>E(d.id+be))],next:[r("files.after.one"),h&&k(h),h&&(()=>E(h.id+be))],close:()=>E(e.id),label:r("files.close")},n("div",{class:"side-top"},n("h2",{id:"side-title",tabIndex:-1},v(e.title)),n("p",{},n("b",{},r(`files.shelf.${e.shelf}`)),e.platform.length>0&&n("span",{},e.platform.map(s=>s===za?x(r("files.before")):Ge(s)).join(", ").replace(/^pc\b/,"Pc")))),i.slice(0,c).map(o),Ra(e),e.question&&n("p",{class:"gf-question"},v(e.question)),n("p",{class:"side-lead"},v(e.short)),e.clip?.from&&n("p",{class:"note"},v(e.clip.from)),l("files.in",e.in_files),e.mark!==Tt&&p,l("files.restored",e.restored),e.mark===Tt&&p,i.length>c&&n("div",{class:"gf-more"},i.slice(c).map((s,b)=>o(s,b+c))),e.message&&[n("h3",{},r("moments.chat")),Re(e)],e.finds.length>0&&[n("h3",{},r("moments.finds")),t.length?n("div",{class:"rows"},t.map(s=>Ne(s,{pick:A.pick}))):n("p",{class:"side-out"},e.finds.map(ja))],e.links.length>0&&[n("h3",{},r("moments.proof")),n("div",{class:"side-out"},e.links.map(Vt))],e.by.length>0&&n("p",{class:"side-who"},n("b",{},r("moments.by"))," ",n("span",{"data-raw":""},e.by.map(s=>x(_e(s))).join(", "))))}var Da=e=>`#view=files${e?`&item=${e}`:""}`,O=(e,t,...a)=>n("a",{...t,href:Da(e),onclick:i=>Je(i)&&(i.preventDefault(),E(e))},...a),Q=e=>e===H[0]?"":e;function E(e){let{one:t,side:a}=_,i=Qt(e);return He.set(_.at,B().scrollTop),A.turn(e),G("files",{at:e}).then(()=>{let o=i.side&&!a,l=a&&!i.side&&i.one===t;i.side?B().querySelector("#side-title")?.focus({preventScroll:!0}):l&&B().querySelector(".gf-read")?.focus({preventScroll:!0}),i.wall||B().scrollTo({top:i.side?Lt():0,behavior:(o||l)&&!K()?"smooth":"instant"})})}function Qt(e){let[t,a]=e.split("."),{entries:i}=_,o=i.find(({id:d})=>d===t),l=t===X,c=o?.shelf||[t,a].find(d=>H.includes(d))||H[0],p=i.filter(d=>d.shelf===c);return{shelf:c,list:p,wall:l,named:!!o,one:l?null:o||p[0],side:!!o&&`.${a}`===be,known:!e||!!o||l||H.includes(t)}}var Xt=(e,t)=>[!t&&e.shelf===H[0]&&Oa.includes(I(e)?.kind)&&x(r(`files.shown.${I(e).kind}`)),e.mark!=="proven"&&x(r(`files.mark.${e.mark}`))].filter(Boolean),Pa=(e,t)=>t&&$(t.place)!==k(e)&&x(r("files.place",{place:$(t.place)})),Ie=(e,t,a,[i,o,l,c])=>n("img",{src:e,width:t,height:a,alt:"",loading:"lazy",style:`width: ${t/l*100}%; left: ${-i/l*100}%; top: ${-o/c*100}%`});function Wa(e,t,a,i){let[o,l,c="#ffffff"]=a.now.play||[a.now.thing.box[0]+.05,a.now.thing.box[1]+.5];return n("button",{type:"button",class:`gf-film${/^#f/.test(c)?" lit":""}`,"data-keep":"film","aria-label":r("files.clip",{n:Z(e.clip)}),style:`left: ${o*100}%; --ty: ${l*100}%; top: ${l*100}%; color: ${c}`,onclick:i},n("i",{"aria-hidden":"true"}),n("span",{},r("files.play",{n:Z(e.clip)}),$(t.label)&&n("small",{},v(t.label))))}function Ga(e,t,a,i){let{thing:o,front:l,now:c}=a;if(c.thing.still){let p=t.still&&ae()>0&&t.still.in==="gamefiles"&&e.pictures.find(({file:d,ru:h})=>h&&d===t.still.name);t.still?o.append(n("button",{type:"button","data-keep":"still","aria-label":r("moments.enlarge",{name:k(e)}),onclick:Jt(e,t.still.name)},n("img",{src:p?z(p).src:dt(t.still),alt:"",decoding:"async",onload:({target:d})=>d.naturalWidth<Gt&&d.classList.add("dots")}))):e.message&&(o.classList.add("says"),o.append(Re(e)))}e.clip&&l.append(Wa(e,t,a,i))}function Na(e,t,a){let i=ee[e.id],o=W(e),c=["morse_terminal","watch","bunker_mod","bunker_screens","button_panel","hay_second","haha_door"].includes(e.id)&&o?{...i,still:{in:o.src?"flow":"gamefiles",name:o.file,w:o.w,h:o.h}}:i;ue??=ft();let p=()=>ue.show(c,e.id,t,h=>Ga(e,c,h,a)).catch(()=>{}),d=t?null:pt(c).words.ink;return p(),B().style.setProperty("--sc-ink",d||"var(--ink)"),ue.host}function Fe(e){if(["watch","bunker_mod","bunker_screens"].includes(e.id))return W(e)||e.clip.still;let t={counter_23:"counter_23-1b",lamps_depth:"lamps_depth-3",acorn43_objects:"acorn43_objects-4"}[e.id];return t&&(e.pictures.find(a=>a.file===t)||we(e).find(a=>a.file===t))||e.clip.still}function Et(e,t,a,i){if(t==="place"&&ee[e.id])return Na(e,a,i);B().style.removeProperty("--sc-ink");let o=W(e),l=Nt[e.id],c=xe[e.id];if(e.clip)return n("button",{type:"button",class:"ct-still","data-keep":"still","aria-label":r("files.clip",{n:Z(e.clip)}),onclick:i},n("img",{src:z(Fe(e)).src,alt:"",decoding:"async"}),Kt(x(r("files.play",{n:Z(e.clip)}))));if(l)return n("div",{class:"gf-own live"},l());if(!o)return e.message||$(e.in_files)?n("div",{class:"gf-own says"},$(e.in_files)&&n("p",{class:"gf-word"},v(e.in_files)),e.message&&Re(e)):"";let{src:p,w:d,h}=z(I(e)),s={type:"button",class:"ct-still","data-keep":"still","aria-label":r("moments.enlarge",{name:k(e)}),onclick:Jt(e,o.file)};return c?n("button",{...s,class:"ct-still"},n("span",{class:"gf-crop",style:`aspect-ratio: ${c[2]} / ${c[3]}`},Ie(p,d,h,c))):n("button",s,n("img",{src:p,width:d,height:h,alt:"",class:Ee({w:d,h})?"dots":""}))}var Ka=e=>{let t=Math.max(...e.split(/[\s.]/).map(a=>a.length));return`${e.length>Ca?" gf-long":""}${t>Aa?" gf-longest-word":t>Ta?" gf-long-word":""}`};function Ua(e){let t=[...Xt(e),Pa(e,ee[e.id])].filter(Boolean);return e.id==="morse_terminal"&&t.splice(0,t.length,["The lamp texture from the game files (MORSE_LightsRGB).","Текстура ламп из файлов игры (MORSE_LightsRGB).","Lampernes tekstur fra spillets filer (MORSE_LightsRGB)."][ae()]),n("article",{class:`gf-words${Ka(k(e))}`,id:`file-${e.id}`,"data-item":e.id},n("h3",{},v(e.title)),n("p",{},v(e.short)),t.length>0&&n("p",{class:"gf-sure"},t.join(" · ")),n("p",{class:"ct-acts"},O(e.id+be,{class:"button gf-read","data-keep":"read"},r("files.read")),e.clip&&n("button",{type:"button",class:"ct-full","data-key":"full","data-keep":"full",onclick:Mt},r("film.full"))))}function Va({one:e,list:t,shelf:a}){let i=t.indexOf(e),o=(l,c,p)=>{let d=t[(i+l+t.length)%t.length];return O(d.id,{class:"gf-step","data-keep":`step-${p}`,"aria-label":`${x(r(c))}: ${k(d)}`,title:k(d)},Ke(p))};return n("nav",{class:"gf-turn","aria-label":r("files.others")},o(-1,"files.before.one","left"),n("span",{class:"gf-at","aria-live":"polite"},r("files.at",{n:i+1,all:t.length})),o(1,"files.after.one","right"),O(`${X}.${a}`,{class:"gf-all","data-keep":"all"},r("files.all",{n:ie(t.length)})))}var Zt=({shelf:e,wall:t})=>n("nav",{class:"gf-band","aria-label":r("files.shelves")},H.map(a=>O(t?`${X}.${a}`:Q(a),{"data-to":a,"data-keep":`shelf-${a}`,"aria-current":a===e?"true":null},r(`files.shelf.${a}`),n("small",{},String(_.entries.filter(i=>i.shelf===a).length))))),Ya=e=>n("header",{class:"gf-head"},n("h2",{id:"page-title",tabIndex:-1},r("view.files")),Zt(e));function Ja(e){let t=e.querySelector(".gf-band"),a=t?.querySelector("[aria-current]");a&&(t.scrollLeft=a.offsetLeft-t.offsetLeft-60)}var Qa={id:"",clip:null},ve=({id:e,title:t})=>$(Ae[e]||t),Be=e=>t=>O(t.id,{class:"ct-tape","data-keep":`tape-${t.id}`,"aria-current":t===e.one?"true":null,"aria-label":k(t),title:k(t)},n("span",{},ve(t))),Xa={cut:"shelf_cut",checked:"shelf_checked",detail:"shelf_detail"},Rt=(e,t,a,i)=>O(e,{class:`ct-tape ${t}`,"data-keep":`tape-${e||"cut"}`,title:a,"aria-label":a,...i},n("span",{},$(Ae[t==="head"?Xa[e||H[0]]:"shelf_all"]))),It={weapons:["Sticky bomb, mines","Липкая бомба, мины","Klæbebombe, miner"],test_menu:["Save points","Точки сохранения","Gemme­punkter"],game_online:["Unity analytics","Аналитика Unity","Unity-analyse"],wait_helmet:["SentryGun turret","Турель SentryGun","Kanontårnet SentryGun"],sound_notes:["About 115 notes","Около 115 заметок","Omkring 115 noter"],inner_names:["HuddleFoetus","HuddleFoetus","HuddleFoetus"]},Za=e=>It[e.id]?$(It[e.id]):x(v(e.short)),qt=({list:e})=>n("div",{class:`ct-grid${e.length<=28?" few":e.length>48?" many":""}`},e.map((t,a)=>{let i=I(t),o=xe[t.id];return O(t.id,{class:"ct-shot","data-file":t.id,"data-number":a+1,"aria-label":k(t),"data-keep":`file-${t.id}`,title:k(t)},n("span",{class:"ct-pic"},o?n("span",{class:"gf-crop",style:`aspect-ratio: ${o[2]} / ${o[3]}`},Ie(z(i).src,i.w,i.h,o)):i&&n("img",{src:z(i).small,alt:"",loading:"lazy",decoding:"async"}),!i&&n("span",{class:"ct-says","aria-hidden":"true"},Za(t)),t.clip&&n("i",{"aria-hidden":"true"})),n("b",{},ve(t)))})),Dt=({shelf:e,list:t,one:a,named:i})=>n("nav",{class:"ct-menu","aria-label":r(i?"files.others":"files.shelves")},i?t.map(o=>O(o.id,{"data-keep":`menu-${o.id}`,"aria-current":o===a?"true":null},n("span",{},ve(o)),n("small",{},o.clip?Z(o.clip):""))):H.map(o=>O(Q(o),{"data-keep":`shelf-${o}`,"aria-current":o===e?"true":null},n("span",{},r(`files.shelf.${o}`)),n("small",{},String(_.entries.filter(l=>l.shelf===o).length)))));function ei(e){let{one:t,list:a,shelf:i}=e,o=a.indexOf(t),l=r("files.all",{n:ie(a.length)});At!==i&&(P=0);let c=Bt===t.id?null:o;At=i,Bt=t.id;let p=g=>(c!==null&&(c<P||c>=P+g)&&(P=Math.floor(c/g)*g),c=null,P),d=g=>{let w=a.length-p(g)-g;return n("button",{type:"button",class:"ct-tape rest","data-keep":"tapes-rest",onclick:()=>(P=w>0?P+g:0,G("files"))},n("span",{},w>0?r("lines.side",{n:w}):r("film.tapes.first")))},h=n("div",{class:"ct-words"},n("h2",{id:"page-title",tabIndex:-1,class:"vh"},r("view.files")),Ua(t)),s=n("div",{class:"ct-shelves"},Zt(e),O(`${X}.${i}`,{class:"gf-all","data-keep":"all"},l)),b=H.map(g=>Rt(Q(g),"head",x(r(`files.shelf.${g}`)),{"aria-current":g===i?"true":null})),[S,y]=(ee[t.id]?.dark.phone.ratio||"390/300").split("/").map(Number);if(Le()){let{named:g,side:w}=e,F=Q(i),C=(M,j)=>g&&[x(r(j)),()=>E(a[(o+M+a.length)%a.length].id)],q=n("div",{class:"ct-words ct-about"},n("h2",{id:"page-title",tabIndex:-1},r(`files.shelf.${i}`)),n("p",{},r(`files.shelf.${i}.about`)),at()!=="place"&&Dt(e)),T=Dt(e);return g&&requestAnimationFrame(()=>T.querySelector("[aria-current]")?.scrollIntoView({block:"nearest"})),Te({shelvesList:!g&&H,shelfView:M=>{let j=_.entries.filter(ye=>ye.shelf===M);return{grid:qt({list:j}),tapes:j.map(Be({one:null})),heading:r(`files.shelf.${M}`),text:r(`files.shelf.${M}.about`),more:()=>O(Q(M),{class:"ct-tape rest"},n("span",{},r("files.all",{n:ie(j.length)})))}},shelf:i,one:g?t:Qa,still:g&&t.clip&&z(Fe(t)).src,face:(M,j,ye)=>g?Et(t,"office",j,ye):qt(e),player:M=>Ht(t.clip,M),words:g?w?n("div",{class:"ct-words ct-more"},jt(t)):h:q,menu:T,tapes:a.map(Be(g?e:{...e,one:null})),start:p,rest:d,name:g?ve(t):r("film.none"),help:r(g?"files.nofilm":"files.choose"),count:g?r("files.at",{n:o+1,all:a.length}):String(a.length),back:w?[()=>E(t.id),r("add.back")]:g?[()=>E(F),r("files.back")]:["#view=more",r("view.more")],prev:C(-1,"files.before.one"),next:C(1,"files.after.one")},B())}return Te({one:t,still:t.clip&&z(Fe(t)).src,band:S/y,face:(g,w,F)=>Et(t,g,w,F),player:g=>Ht(t.clip,g),words:h,shelves:s,heads:b,all:Rt(`${X}.${i}`,"all",x(l)),turn:()=>Va(e),tapes:a.map(Be(e)),start:p,rest:d,leaf:jt(t)},B())}var Pt=oe();Pe(()=>{Pt!==oe()&&(Pt=oe(),ue?.host.isConnected&&G("files"))});var Wt={android_changes:2},I=e=>{let{id:t}=e,a=W(e);return Nt[t]?void 0:a?.parts?.[Wt[t]]?{...a,...a.parts[Wt[t]],from:a.from}:a},ti=[1.3,1.15,1.05],je=(e,t)=>{let a=I(e),i=xe[e.id];return i?i[2]/i[3]:a?Math.max(ti[t],Math.min(3.4,a.w/a.h)):1.6};function ai(e,t){let a=I(e),i=Xt(e),o=xe[e.id],l=n("article",{class:`gf-one gf-tile${t?"":" big"}${a?"":" told"}`,id:`file-${e.id}`,"data-item":e.id},a&&n("div",{class:`gf-pic kind-${a.kind}${o?" gf-crop":$a.includes(a.kind)?" whole":""}`},o?Ie(z(a).src,a.w,a.h,o):Ut(a,`(max-width: 860px) 94vw, ${t&&je(e,t)<2?420:900}px`),e.clip&&Kt(r("files.seconds",{n:e.clip.seconds}))),n("div",{class:"gf-say"},n("h4",{},O(e.id,{class:"gf-link","data-keep":`file-${e.id}`},v(e.title))),(!t||!a)&&n("p",{},v(e.short)),i.length>0&&n("p",{class:"gf-sure"},i.join(" · "))));return l.style.setProperty("--a",je(e,t).toFixed(3)),l}var ii=(e,t,a,i)=>ni(Ue(e,o=>je(o,i),t,a,La)).map(o=>n("div",{class:`gf-row${i?"":" of-big"}${o.length%2?" odd":""}`},o.map(l=>ai(l,i)))),ni=e=>e.reduce((t,a)=>a.length===1&&t.length?(t.at(-1).push(...a),t):[...t,a],[]);function oi(e){let{shelf:t,list:a}=e,i=B().clientWidth-(ne()?28:2*Math.max(20,Math.min(32,innerWidth*.0165))),o=[3,2,1].map(c=>a.filter(p=>p.weight===c&&I(p))),l=a.filter(c=>!I(c));return l.length&&o[2].push(...l),n("div",{class:"gf-wall"},Ya(e),n("section",{class:`gf-shelf of-${t}`,"data-shelf":t,"aria-label":r(`files.shelf.${t}`)},n("p",{class:"gf-about"},r(`files.shelf.${t}.about`)),o.map((c,p)=>c.length>0&&ii(c,i,Fa[t][p]*(i<1240?.84:1),p))))}document.addEventListener("keydown",e=>{let t={ArrowLeft:"left",ArrowRight:"right"}[e.key],a=document.querySelector("#page .rm");if(!t||!a||!a.checkVisibility()||e.ctrlKey||e.metaKey||e.altKey||document.querySelector("dialog[open]")||e.target.closest?.("input, textarea, select, video, [role=tablist]"))return;e.preventDefault();let i=_.list[(_.list.indexOf(_.one)+(t==="left"?-1:1)+_.list.length)%_.list.length];E(i.id)});async function Xi({at:e="",...t}){A=t.finds?t:{...A,...t};let[a,i]=await Promise.all([tt().catch(()=>null),ct().catch(()=>({}))]);if(!a)return n("div",{class:"gf-lost"},n("h2",{id:"page-title",tabIndex:-1},r("view.files")),n("div",{class:"trouble",role:"status"},n("p",{},r("files.off")),n("button",{type:"button",onclick:()=>G("files",{at:e})},r("error.again"))));ee=i,_={entries:a};let o=Qt(e),l=A.at!==e;o.known||A.unknown?.(),_={entries:a,at:e,...o},A.at=e;let c=Le();c&&o.wall&&(o.one=o.list[0]);let p=o.wall&&!c?oi(o):ei(o);return!o.wall||c?p:(Qe(p,()=>G("files",{at:_.at})),setTimeout(()=>Ja(p)),l&&setTimeout(()=>p.isConnected&&(B().scrollTop=He.get(e)||0,He.delete(e))),Ye(p,null))}export{Xi as files};
