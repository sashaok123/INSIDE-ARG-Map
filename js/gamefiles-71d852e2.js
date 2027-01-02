import{_33_a as dt,_33_b as pt,_33_c as ft,_33_d as ht}from"./shared-5b53030f.js";import{a as ct}from"./chunk-a75609cd.js";import{_46_c as ot,_46_d as se}from"./shared-5b53030f.js";import{_48_b as G}from"./shared-5b53030f.js";import"./shared-5b53030f.js";import{n as rt,o as lt,s as st}from"./chunk-37656ff6.js";import{_51_a as nt}from"./shared-5b53030f.js";import"./shared-5b53030f.js";import{_26_a as it,_26_b as O,_26_d as W,_26_i as k}from"./app-5b53030f.js";import{_13_a as ce}from"./app-5b53030f.js";import"./app-5b53030f.js";import{_6_a as at}from"./app-5b53030f.js";import{_30_c as Ue}from"./app-5b53030f.js";import{_31_d as ke,_31_f as Ne,_31_g as Ke}from"./app-5b53030f.js";import"./app-5b53030f.js";import{_14_$a as et,_14_Ha as Ye,_14_Ma as Je,_14_Q as z,_14_R as y,_14_Sa as le,_14_Xa as Qe,_14_Ya as Xe,_14_Za as Ze,_14_ca as Ve,_14_db as tt,_14_e as Ge,_14_ia as re,_14_ja as _e,_14_p as V}from"./app-5b53030f.js";import"./app-5b53030f.js";import{_3_f as oe,_3_j as U,_3_m as We,_3_s as n}from"./app-5b53030f.js";import{_8_z as Pe}from"./app-5b53030f.js";import{_4_D as ne,_4_G as De,_4_k as ie,_4_q as w,_4_x as l}from"./app-5b53030f.js";import"./app-5b53030f.js";var gt=`@layer parts{/* The room of "Cut from the game" (cut_room.js): the glass, the recorder, the cassettes, the leaflet and the paper under them. */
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
}`;var de=["left:1.439%;top:8.1%;width:29.474%;height:5.35%","left:1.754%;top:15.25%;width:29.474%;height:5.35%","left:1.649%;top:22.4%;width:29.474%;height:5.35%","left:0.404%;top:29.55%;width:29.474%;height:5.35%","left:2.0%;top:36.7%;width:29.474%;height:5.35%","left:1.93%;top:43.85%;width:29.474%;height:5.35%","left:1.175%;top:51.0%;width:29.474%;height:5.35%","left:1.298%;top:58.15%;width:29.474%;height:5.35%","left:0.368%;top:65.3%;width:29.474%;height:5.35%","left:0.842%;top:72.45%;width:29.474%;height:5.35%","left:1.702%;top:79.6%;width:29.474%;height:5.35%","left:1.754%;top:86.75%;width:29.474%;height:5.35%","left:1.439%;top:93.9%;width:29.474%;height:5.35%","left:33.684%;top:0.95%;width:29.474%;height:5.35%","left:34.053%;top:8.1%;width:29.474%;height:5.35%","left:35.404%;top:15.25%;width:29.474%;height:5.35%","left:34.193%;top:22.4%;width:29.474%;height:5.35%","left:34.632%;top:29.55%;width:29.474%;height:5.35%","left:34.035%;top:36.7%;width:29.474%;height:5.35%","left:34.895%;top:43.85%;width:29.474%;height:5.35%","left:35.246%;top:51.0%;width:29.474%;height:5.35%","left:34.316%;top:58.15%;width:29.474%;height:5.35%","left:33.947%;top:65.3%;width:29.474%;height:5.35%","left:34.211%;top:72.45%;width:29.474%;height:5.35%","left:33.684%;top:79.6%;width:29.474%;height:5.35%","left:34.281%;top:86.75%;width:29.474%;height:5.35%","left:35.123%;top:93.9%;width:29.474%;height:5.35%","left:67.579%;top:8.1%;width:29.474%;height:5.35%","left:68.246%;top:15.25%;width:29.474%;height:5.35%","left:68.737%;top:22.4%;width:29.474%;height:5.35%","left:68.333%;top:29.55%;width:29.474%;height:5.35%","left:67.053%;top:36.7%;width:29.474%;height:5.35%","left:67.667%;top:43.85%;width:29.474%;height:5.35%","left:67.035%;top:51.0%;width:29.474%;height:5.35%","left:67.333%;top:58.15%;width:29.474%;height:5.35%","left:67.368%;top:65.3%;width:29.474%;height:5.35%","left:68.649%;top:72.45%;width:29.474%;height:5.35%","left:67.614%;top:79.6%;width:29.474%;height:5.35%","left:67.93%;top:86.75%;width:29.474%;height:5.35%","left:67.211%;top:93.9%;width:29.474%;height:5.35%"];var yt=.7,pa=135,Y=8,fa=160,ha=2600,ga=850,ma={play:"M6 3.500 16.500 10 6 16.500z",pause:"M5 4h3.500v12H5zM11.500 4H15v12h-3.500z",full:"M3 8V3h5v2H5v3zM12 3h5v5h-2V5h-3zM17 12v5h-5v-2h3v-3zM8 17H3v-5h2v3h3z",sound:"M3 7.500h3L10.500 4v12L6 12.500H3zM12.500 7a4 4 0 0 1 0 6zM12.500 4a7 7 0 0 1 0 12v-1.800a5.200 5.200 0 0 0 0-8.400z"};le("cut",gt);var u=null,f=null,m=null,C=!1,mt=0,q=0,ua=Object.assign(document.createElement("canvas"),{width:16,height:9}),Me=()=>!ce()&&innerWidth>innerHeight&&rt("cut"),pe=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`,Q=e=>{let t=n("span",{class:"ct-sign","aria-hidden":"true"});return t.innerHTML=`<svg viewBox="0 0 20 20" width="20" height="20"><path d="${ma[e]}" fill="currentColor"/></svg>`,t},N=()=>!!(m&&!m.paused&&!m.ended),kt=()=>m?.duration>0?m.duration:f?.one.clip?.seconds||0;function Ce(){if(f?.one.clip){if(!m){let e=f;m=e.player(()=>e===f&&(_t(),e.screen.replaceChildren(n("p",{class:"ct-off",role:"status"},l("files.clip.off"))))),m.controls=!1,m.poster=e.still,m.crossOrigin="anonymous",m.volume=yt,$e(q);for(let t of["play","pause","ended","timeupdate","loadedmetadata","volumechange"])m.addEventListener(t,he);m.addEventListener("click",ue),m.addEventListener("dblclick",()=>D()),e.screen.replaceChildren(m),m.focus({preventScroll:!0}),ge()}m.play().catch(()=>{}),Oe()}}var ue=()=>N()?m.pause():Ce(),ba=e=>m&&(m.currentTime=Math.max(0,Math.min(kt()-.05,e)));function $e(e){q=Math.max(0,Math.min(1,e)),m&&(m.muted=q===0,m.volume=q||yt),he()}function _t(){m?.pause(),m=null}var wa=()=>f.screen.replaceChildren(f.face(u.style,u.phone,Ce));function he(){if(!u)return;let e=m?.currentTime||0,t=kt(),{root:a}=u;a.classList.toggle("playing",N()),a.toggleAttribute("data-film",!!m);for(let i of a.querySelectorAll(".ct-time"))i.max=t||1,i.value=e,i.disabled=!m,i.setAttribute("aria-valuetext",`${pe(e)} / ${pe(t)}`),i.style.setProperty("--at",`${t?e/t*100:0}%`);for(let i of a.querySelectorAll(".ct-digits"))i.textContent=f?.one.clip?`${pe(e)}${i.dataset.whole===void 0?"":` / ${pe(t)}`}`:"-:--";for(let i of a.querySelectorAll(".ct-sound"))i.value=q*100,i.parentNode.style.setProperty("--turn",`${(q*2-1)*pa}deg`),i.style.setProperty("--at",`${q*100}%`);for(let i of a.querySelectorAll("[data-key=toggle]"))i.replaceChildren(Q(N()?"pause":"play")),i.setAttribute("aria-label",w(l(N()?"film.pause":"film.play")));for(let i of a.querySelectorAll("[data-key]"))i.disabled=!f?.one.clip}var ut=0;function ge(){if(clearTimeout(ut),!u?.root.isConnected)return;let e=m?.readyState>=2?m:f?.screen.querySelector("img"),t=ua.getContext("2d",{willReadFrequently:!0});try{t.fillRect(0,0,16,9),e&&(e===m||e.complete)&&t.drawImage(e,0,0,16,9);let{data:a}=t.getImageData(0,0,16,9),i=[0,0,0];for(let o=0;o<a.length;o+=4)for(let r=0;r<3;r++)i[r]+=a[o+r];u.root.style.setProperty("--light",`rgb(${i.map(o=>Math.round(Math.min(255,o/144*1.5))).join(" ")})`)}catch{u.root.style.removeProperty("--light")}N()&&!U()&&(ut=setTimeout(ge,fa))}function D(e=!C){if(!u||e===C)return;C=e;let{root:t}=u;C?t.requestFullscreen?.().catch(()=>{}):document.fullscreenElement===t&&document.exitFullscreen().catch(()=>{}),t.classList.toggle("near",C),ze(),C&&f.one.clip&&Ce()}function ze(){let{plate:e,stage:t}=u,a=C&&u.quad("screen");if(e.style.transition=U()?"none":`transform ${ga}ms cubic-bezier(0.45, 0, 0.2, 1)`,!a)return void(e.style.transform="");let i=a.map(([s])=>s),o=a.map(([,s])=>s),r=Math.min(...i),c=Math.min(...o),p=Math.max(...i)-r,d=Math.max(...o)-c,h=Math.min(t.clientWidth/p,t.clientHeight/d);e.style.transform=`translate(${(t.clientWidth-p*h)/2-r*h-e.offsetLeft}px, ${(t.clientHeight-d*h)/2-c*h-e.offsetTop}px) scale(${h})`}document.addEventListener("fullscreenchange",()=>C&&!document.fullscreenElement&&D(!1));document.addEventListener("keydown",e=>{if(!(!u?.root.isConnected||document.querySelector("dialog[open]"))){if(e.key==="Escape"&&C)return e.stopPropagation(),D(!1);e.ctrlKey||e.metaKey||e.altKey||e.target.closest?.("input, textarea, select, button, a, summary")||!m||((e.key===" "||e.key==="k")&&(e.preventDefault(),e.stopPropagation(),ue()),e.key==="f"&&D())}},!0);function bt(){for(let e of document.querySelectorAll(".rm:not([data-phone]) .ct-words:not(.ct-about, .ct-more)")){if(!e.clientHeight||e.classList.contains("lf"))continue;let t=()=>e.scrollHeight>e.clientHeight+1;delete e.dataset.fit;for(let a=1;a<4&&t();a++)e.dataset.fit=a;t()&&nt(e)}}function Oe(){u&&(u.root.classList.remove("hushed"),clearTimeout(mt),mt=setTimeout(()=>N()&&!u.root.querySelector(".rm-page:has(:focus-visible)")&&u.root.classList.add("hushed"),ha))}var St=()=>n("input",{type:"range",class:"ct-time",min:0,max:1,step:.1,value:0,"aria-label":l("film.time"),oninput:e=>ba(Number(e.target.value))}),$t=()=>n("input",{type:"range",class:"ct-sound",min:0,max:100,step:5,value:0,"aria-label":l("film.volume"),title:w(l("film.volume")),oninput:e=>$e(e.target.value/100),onwheel:e=>(e.preventDefault(),$e(q-Math.sign(e.deltaY)*.05))}),xa=(e,...t)=>n("button",{type:"button",class:e,"data-key":"full","aria-label":w(l("film.full")),title:w(l("film.full")),onclick:()=>D()},...t),Le=e=>n("div",{class:"ct-line",role:"group","aria-label":l("film.keys")},f.one.clip&&[n("button",{type:"button",class:"ct-round","data-key":"toggle","data-keep":"film",onclick:ue}),St(),n("span",{class:"ct-digits","data-whole":""}),n("span",{class:"ct-loud"},Q("sound"),$t()),xa("ct-round",Q("full"))],e),wt=(e,t,a,...i)=>n("button",{type:"button",class:"pl","data-key":e,"aria-label":w(l(t)),title:w(l(t)),onclick:a},...i),zt=()=>ot(f.back[0],f.back[1]),me=e=>f[e]&&se(`step-${e}`,f[e][0],f[e][1],e),va=()=>[{on:["screen"],node:f.screen},{on:["wall"],node:f.words},{on:["menu"],node:f.menu},{on:["strip"],node:f.one.clip?Le():n("p",{class:"ct-help"},f.help)},{on:["back"],node:zt()},{on:["prev"],node:me("prev")||""},{on:["count"],node:n("span",{class:"ct-count"},f.count)},{on:["next"],node:me("next")||""}],ya=()=>[{on:["screen"],node:f.screen},{on:["board"],node:f.words},{on:["tapes"],node:Ot(f.tapes)},{on:["back"],node:zt()},{on:["tape"],node:n("span",{class:"ct-in"},f.name)},{on:["counter"],node:n("div",{class:"ct-counter"},n("span",{class:"ct-digits"}))},{on:["time"],node:St()},{on:["prev"],node:me("prev")||""},{on:["play"],node:wt("toggle","film.play",ue,Q("play"))},{on:["next"],node:me("next")||""},{on:["knob"],node:n("div",{class:"ct-knob"},n("i",{"aria-hidden":"true"}),$t())},{on:["full"],node:wt("full","film.full",()=>D(),Q("full"))}];function Ot(e,t){let a=de.length,i=e.length<=a?e:t?[...e.slice(0,a-1),t()]:[...e.slice(f.start(a-1),f.start(a-1)+a-1),f.rest(a-1)],r=[...f.screen.querySelector(".ct-grid")?.querySelectorAll(".ct-shot")||[]],c=n("div",{class:"ct-piles"}),p=new Map(r.map(s=>[s.dataset.file,s])),d=[];i.forEach((s,b)=>{s.style.cssText=de[b],c.append(s);let S=s.dataset.keep?.slice(5),_=p.get(S);_&&(s.dataset.number=_.dataset.number,d.push({id:S,node:s}))}),d.length&&Lt(r,d);for(let s of de.slice(i.length)){let b=n("span",{class:"ct-back","aria-hidden":"true"});b.style.cssText=s,c.append(b)}let h=()=>ka(i);return new ResizeObserver(h).observe(c),document.fonts.ready.then(h),c}function ka(e){for(let t of e){let a=t.firstElementChild;t.style.fontSize="";let i=parseFloat(getComputedStyle(t).fontSize);for(;i>12&&a.scrollWidth>a.clientWidth;)t.style.fontSize=`${i-=.5}px`}}function Lt(e,t=[]){let a=e.map(d=>({id:d.dataset.file,node:d})),i=history.state?.gameFile?.url===location.hash?history.state.gameFile.id:null,o=d=>{for(let h of[...a,...t])h.node.toggleAttribute("data-highlight",h.id===d)},r=d=>history.replaceState({...history.state,gameFile:{url:location.hash,id:d}},""),c,p=re({rows:a,initial:i,open:r,preview(d){o(d),c?.select(d)}});t.length&&(c=re({rows:t,initial:i,open:r,preview(d){p.select(d);let h=a.find(s=>s.id===d)?.node;h?.isConnected&&h.scrollIntoView({block:"nearest"})}}))}var J=28,fe={shelf:"",at:0},Se=null;function xt(e,t){let a=e.screen.querySelector(".ct-grid");if(Se?.disconnect(),!a)return;let i=[...a.children],o=a.classList.contains("many"),r=history.state?.gameFile?.url===location.hash?i.findIndex(h=>h.dataset.file===history.state.gameFile.id):-1;fe.shelf!==t&&(fe={shelf:t,at:Math.floor(Math.max(0,r)/J)});let c=(h,s,b)=>(a.classList.toggle("many",s),a.classList.toggle("few",b),a.replaceChildren(...h)),p="",d=()=>{if(!a.isConnected||!a.clientHeight)return;let h=`${a.clientWidth} ${a.clientHeight}`,s=Math.ceil(i.length/J),b=v=>u.root.querySelector(`[data-on=${v}]`);if(p===h)return;p=h,c(i,o,i.length<=J);let S=s>1&&a.scrollHeight>a.clientHeight+1,_=Math.min(fe.at,s-1),g=(v,E)=>()=>{fe.at=_+v,p="",d(),b(E)?.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})};S&&c(i.slice(_*J,(_+1)*J),!1,!0),b("prev")?.replaceChildren(S?se("step-prev",w(l("archive.page.prev")),_>0&&g(-1,"prev"),"prev"):""),b("next")?.replaceChildren(S?se("step-next",w(l("archive.page.next")),_<s-1&&g(1,"next"),"next"):""),b("count")?.replaceChildren(n("span",{class:"ct-count"},S?`${_+1} / ${s}`:String(i.length))),Lt([...a.children])};Se=new ResizeObserver(d),Se.observe(a),document.fonts.ready.then(()=>{p="",d()})}function _a(e,t){let a=f,i=e?a.words.querySelector(".ct-menu"):a.menu;if(!i||!a.shelvesList)return;let o=[...i.children].map((s,b)=>({id:a.shelvesList[b],node:s})),r=new Map,c=s=>(r.has(s)||r.set(s,a.shelfView(s)),r.get(s)),p=s=>[...c(s).grid.querySelectorAll("img")].map(b=>b.src),d=a.shelf;e||xt(a,d);let h=d;re({rows:o,initial:d,preload:s=>p(s).slice(0,8).forEach(b=>_e(b)),async preview(s,b){if(h===s)return;let{grid:S,tapes:_,heading:g,text:v,more:E}=c(s);if(await Promise.all(p(s).slice(0,8).map(_e)),!(!b()||f!==a)){h=s;for(let T of o)T.id===s?T.node.setAttribute("aria-current","true"):T.node.removeAttribute("aria-current");if(a.words.querySelector("h2").textContent=g,a.words.querySelector("p").textContent=v,a.screen.replaceChildren(S),e){let T=t.find(A=>A.on.includes("tapes")),I=Ot(_,E);T.node.replaceWith(I),T.node=I}else xt(a,s)}}})}function vt(e){let{style:t}=e,a=e.phone||!f.back,i=t==="office";m||wa(),u.leaf.replaceChildren(...(a?[f.one.clip&&n("div",{class:"ct-deck ct-night"},Le()),n("div",{class:`ct-card ${i?"ct-paper":""}`},f.words,!i&&f.turn()),i?n("div",{class:"ct-bay"},f.heads,f.tapes.length>Y?[f.tapes.slice(f.start(Y),f.start(Y)+Y),f.rest(Y)]:f.tapes,f.all):f.shelves,n("div",{class:`ct-leaf ${i?"ct-paper":""}`},f.leaf)]:[]).flat().filter(Boolean)),u.stage.querySelector(".ct-over").replaceChildren(f.one.clip?Le():"");let o=a?[{on:["screen"],node:f.screen,...!i&&{kind:"open",window:(r,c)=>[0,0,r,c]}}]:i?ya():va();return a||_a(i,o),o}var Sa=({style:e,phone:t,quad:a},i,o)=>t?e==="place"?i/f.band:(u.top()-6)*o:null;function Te(e,t){let a=f?.one===e.one&&m;if(a||_t(),f={...e,screen:a?f.screen:n("div",{class:"ct-screen"})},u)u.lay(vt);else{let i=n("div",{class:"ct-under"}),o=n("div",{class:"ct-over ct-night"});u=st("cut",{box:t,lay:vt,after:i,high:Sa,drawn:()=>(C&&ze(),ge(),he(),requestAnimationFrame(bt),document.fonts?.ready.then(bt))}),Object.assign(u,{leaf:i,top:()=>Math.min(...u.raw("liner").map(([,r])=>r))}),u.stage.append(o),u.root.addEventListener("pointermove",Oe,{passive:!0}),u.root.addEventListener("focusin",Oe),new ResizeObserver(()=>C&&ze()).observe(u.stage)}return u.root.classList.toggle("no-film",!e.one.clip),requestAnimationFrame(()=>(lt(),he(),ge())),u.root}var Mt=()=>D(!0),Ct=()=>{let e=u?.leaf.querySelector(".ct-leaf");return e?e.getBoundingClientRect().top-u.box.getBoundingClientRect().top+u.box.scrollTop-24:0};var Tt=`@layer parts{/* The page "Cut from the game". gamefiles.js puts these rules on when the page is opened. */\r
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
}`;var Ae={orb_room:["Inside the giant orb","Внутри сферы","Inde i kuglen"],watch:["Wristwatch","Наручные часы","Armbåndsur"],bunker_mod:["The whole bunker","Весь бункер","Hele bunkeren"],console:["Secret console","Тайный пульт","Hemmelig konsol"],puppet:["Puppet","Кукла","Dukken"],birth:["Birth of the boy","Рождение мальчика","Drengen fødes"],shoelace:["Shoelace","Шнурок","Snørebåndet"],the_end:["“the end”","«the end»","“the end”"],bunker_lift:["Bunker elevator","Лифт бункера","Bunkerlift"],bunker_screens:["Four screens","Четыре экрана","Fire skærme"],globe:["Globe","Глобус","Globussen"],ceo_head:["The CEO’s head","Голова директора","Direktørens hoved"],cafeteria:["Cafeteria","Столовая","Kantinen"],pig_moments:["Pig on the farm","Свинья на ферме","Grisen på gården"],early_merge:["Early way in","Путь в Huddle","Tidlig vej ind"],huddle_cables:["Cables","Тросы","Kablerne"],huddle_gap:["Narrow gap","Узкая щель","Den smalle sprække"],patient_window:["Patient","Пациент","Patienten"],water_girl_longer:["Water girl","Русалка","Vandpigen"],boy_344:["343 movements","343 движения","343 bevægelser"],deer:["Deer on the beach","Олени на берегу","Hjorte på stranden"],club_car:["Golf cart","Гольф-кар","Golfbilen"],hanging_men:["Men under water","Люди под водой","Mænd under vandet"],ford_hidden:["Ford text","Текст Форда","Ford-teksten"],suitcase:["Secret suitcase","Тайный чемодан","Hemmelig kuffert"],weapons:["Weapons","Оружие","Våben"],albino_hats:["Beards and hair","Бороды и причёски","Skæg og hår"],counter_23:["Hidden counter","Скрытый счётчик","Skjult tæller"],e3_office:["Room from 2014","Комната 2014 года","Rummet fra 2014"],death_points:["Points for deaths","Очки за смерти","Point for dødsfald"],tank_watch:["Watch in the tank","Часы в баке","Ur i tanken"],lake:["Guards at the lake","Охрана у озера","Vagter ved søen"],train:["Small train","Маленький поезд","Lille tog"],flesh_stitcher:["Flesh stitcher","Голова Flesh Stitcher","Hovedet Flesh Stitcher"],board_drawing:["Drawing","Рисунок на доске","Tegningen"],other_boys:["Other clothes","Другая одежда","Andet tøj"],hay_second:["Hay machine 2","Вторая машина","Hømaskine 2"],button_panel:["Four buttons","Четыре кнопки","Fire knapper"],fifth_tape:["Tape 5","Пятая плёнка","Bånd 5"],temp_ramp:["Forgotten ramp","Забытый мостик","Glemt rampe"],robots:["Walking robots","Шагающие роботы","Gående robotter"],strokes_wall:["Strokes on the wall","Штрихи на стене","Streger på væggen"],lamps_depth:["13 lamps","13 ламп","13 lamper"],haha_door:["Door behind","Дверь на фоне","Døren bagved"],hay_machine:["Chicks and hay","Цыплята и сено","Kyllinger og hø"],br_m_logos:["Br and M","Br и M","Br og M"],gladblad:["GLADBLAD","GLADBLAD","GLADBLAD"],android_printer:["Android printer","Принтер Android","Android-printer"],acorn43_objects:["Two acorns","Два жёлудя","To agern"],clocks:["Office clocks","Часы в кабинете","Ure på kontoret"],picture_in_sound:["Image in sound","Рисунок в звуке","Billede i lyd"],picture_sound_plays:["Orb audio","Звук у сферы","Lyd ved kuglen"],crumpled_sheets:["Crumpled sheets","Мятые листы","Krøllede ark"],silent_hill_test:["Silent Hill 3","Silent Hill 3","Silent Hill 3"],red_mask:["Red mask","Красная маска","Rød maske"],chicks_bunker:["Chicks and bunker","Цыплята и бункер","Kyllinger og bunker"],darkroom_photo:["Third photo","Третье фото","Tredje foto"],transmitter_box:["Transmitter","Передатчик","Senderen"],counter_20:["Counter from 20","Счётчик с 20","Tæller fra 20"],cage_people:["People in the cage","Люди в клетке","Folk i buret"],red_buttons:["Red buttons","Красные кнопки","Røde knapper"],two_windows_03:["Two 03 windows","Два окна 03","To vinduer 03"],children_trap:["17 children","17 детей","17 børn"],blinking_machine:["Blinking machine","Мигающая машина","Blinkende maskine"],water_girl_wakes:["What wakes the girl","Что будит русалку","Hvad vækker vandpigen"],water_girl_voice:["Voice backwards","Голос наоборот","Stemme baglæns"],boy_reborn:["Boy is reborn","Boy is reborn","Boy is reborn"],one_lever_code:["Bunker code","Код бункера","Bunkerkode"],printer_wait:["Random sheet","Случайный лист","Tilfældigt ark"],ford_same:["Same Ford text","Один текст Форда","Samme Ford-tekst"],limbo_mugs:["LIMBO mugs","Кружки LIMBO","LIMBO-krus"],not_again:["notAgain","notAgain","notAgain"],cover_office:["PS4 cover","Обложка PS4","PS4-omslag"],shock_head:["Shockwave","Ударная волна","Chokbølgen"],test_menu:["Test menu","Тестовое меню","Testmenu"],swim_45:["Swimming up","Подъём из воды","Op gennem vandet"],huddle_tank_roof:["Tank from above","Бак сверху","Tanken ovenfra"],number_tubes:["Number tubes","Трубки с цифрами","Talrør"],morse_terminal:["Morse terminal","Терминал Морзе","Morseterminal"],orb_flicker:["Flicker of the orbs","Мерцание сфер","Kuglernes flimren"],u_signs:["Seven U signs","Семь знаков U","Syv U-tegn"],waiting_scenes:["Waiting","Ожидание","Ventetid"],secret_arrow:["SecretArrow2","SecretArrow2","SecretArrow2"],farm_weeping:["Weeping","Плач на ферме","Gråd på gården"],lamps_dim:["Dim lamps","Тусклые лампы","Svage lamper"],pressure_meter:["Meter","Прибор у ворот","Måleren"],raindrops:["Raindrops","Капли дождя","Regndråber"],tape_reels:["Tape reels","Катушки","Båndspoler"],game_online:["Internet","Связь с интернетом","Internettet"],four_columns:["Four columns","Четыре столбика","Fire søjler"],guard_bodies:["A man under the hanging bodies","Мужчина под висящими телами","En mand under de hængende kroppe"],joycon_colours:["Joy-Con","Joy-Con","Joy-Con"],sorry_room:["“Sorry” room","Комната «Sorry»","“Sorry”-rummet"],dog_eyes:["The dogs’ eyes","Глаза собак","Hundenes øjne"],small_figures:["Three figures","Три фигурки","Tre figurer"],diorama_huddle:["Model of the shore","Макет берега","Model af kysten"],game_boy:["Game Boy","Game Boy","Game Boy"],dev_comments:["Comments","Комментарии","Kommentarer"],state_names:["Step names","Названия шагов","Trinenes navne"],object_names:["Object names","Имена объектов","Objektnavne"],chicken_dennis:["Dennis","Dennis","Dennis"],cat:["Cat","Кошка","Katten"],limbo_boxes:["LIMBO machines","Машины из LIMBO","LIMBO-maskiner"],sorry_presents:["Presents","Подарки","Gaverne"],wait_helmet:["Under the helmet","Под шлемом","Under hjelmen"],boss_survives:["CEO survives","Директор выживает","Direktøren overlever"],one_letter:["One letter","Одна буква","Ét bogstav"],not_an_achievement:["Achievement","Достижение","Præstationen"],sound_notes:["Sound notes","Заметки в звуках","Lydnoter"],android_changes:["Android changes","Android","Android-ændringer"],huddle_skin:["Skin of the Huddle","Кожа Huddle","Huddles hud"],inner_names:["Inner names","Внутренние имена","Interne navne"],kid_to_work:["Child in the lab","Ребёнок в гостях","Barn på besøg"],patient_birds:["Birds","Птицы","Fuglene"],hidden_help:["Secret help","Тайная помощь","Hemmelig hjælp"],albino_fall:["Falling patients","Падение пациентов","Patienter falder"],build_date:["Build date","Дата сборки","Builddato"],orb_counter:["Orb counter","Счёт сфер","Kugletæller"],shelf_cut:["Cut","Вырезанное","Skåret ud"],shelf_checked:["Checked","Проверено","Kontrolleret"],shelf_detail:["Curious things","Любопытное","Kuriositeter"],shelf_all:["All as pictures","Все картинками","Alle som billeder"],monitor_flicker:["Light of the watch","Свет часов","Urets lys"]};var H=["cut","checked","detail"],we=".more",Z="all",Oa=["compare","map","texture","text","render"],Nt=330,La="Before release",At="interpretation",Ma=["after","render"],Ca="dog_eyes",Ta=20,Aa=34,Ba=14,Ha=22,xe={silent_hill_test:[308,194,864,290]},Ea="Build-date: 2016-11-22 17:54:59",Fa=["så stille som muligt","BEDRE, start med at klippe hér!!!!","Bedre _ træder et trin og beholder den ene fod på jorden for at adskille dem","tænk på bidsk hund, skoen siger lidt klonk bedre med gummilyd","går lidt hurtigere, bedre"],Kt={build_date:()=>n("p",{class:"gf-typed"},Ea),sound_notes:()=>n("dl",{class:"gf-notes"},Fa.map((e,t)=>n("div",{},n("dt",{lang:"da"},e),n("dd",{},l(`files.note.${t+1}`)))))},ja={cut:[380,226,190],checked:[360,230,200],detail:[300,260,200]};le("files",Tt);var $=()=>document.getElementById("page"),He=new Map,x=null,B={},te={},be=null,Bt="",Ht="",P=0,Ut=e=>{let t=n("span",{class:"gf-play"});return t.innerHTML='<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M6 4.500 15.500 10 6 15.500z" fill="currentColor"/></svg>',t.append(...[e].flat()),t},qe=({w:e,h:t})=>Math.max(e,t)<Nt;function Vt(e,t,a=!1){let{src:i,small:o,w:r,h:c,narrow:p}=O(e);return n("img",{loading:a?"eager":"lazy",src:o,srcset:p<r?`${o} ${p}w, ${i} ${r}w`:void 0,sizes:p<r?t:void 0,alt:e.from||e.label?z(e.label||e.from):"",width:r,height:c,decoding:"async",class:qe(e)||e.file===`${Ca}-1`?"dots":""})}var ee=({seconds:e})=>`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`;function Et(e,t){let a=n("video",{src:Pe(e.film),muted:!0,controls:!0,tabIndex:0,preload:"auto",onerror:t});return a.playsInline=!0,e.at&&a.addEventListener("loadedmetadata",()=>a.currentTime=e.at,{once:!0}),a}function Re({message:e}){if(!e)return"";let{id:t,who:a,ts:i,place:o,text:r}=e,c=ie()>0&&!/[а-яё]/i.test(r);return n("div",{class:"gf-said"},Ke({name:a,messageId:t,shown:ke(a),when:De(i),place:Ne(o),marks:c&&n("span",{class:"at"},l("moments.original")),body:n("div",{class:"body original","data-raw":"",lang:c?"en":void 0},Ue(r,{})),acts:n("a",{href:`#view=messages&at=${t}`,class:"plain"},l("out.around"))}))}var qa=([e,t])=>n("a",{href:`#view=flow&find=${e}`,class:"plain",onclick:a=>B.finds?.at.has(e)&&!a.ctrlKey&&!a.metaKey&&!a.shiftKey&&(a.preventDefault(),B.pick(e))},y(t)),Yt=({link:e,message:t,text:a})=>t?n("a",{href:`#view=messages&at=${t}`,class:"plain"},y(a)):n("span",{class:"gf-out"},Ve(e,y(a))),Ra=/\d{1,2} [A-Z][a-z]+ \d{4}/,Ft=({text:e})=>Date.parse(`${e[0].match(Ra)?.[0]} UTC`)||1/0,Ia=({links:e})=>n("p",{class:"gf-origin"},n("b",{},l("files.origin"))," ",e.length>0?Yt(e.reduce((t,a)=>Ft(a)<Ft(t)?a:t)):l("files.origin.check")),Da=e=>e?.replace(/^\*\*(.+?)\*\*\s+.*?(?=Frame of the game,|Кадр из игры,|Billede fra spillet,)/s,"$1 ").replaceAll("**",""),ve=e=>e.pictures.flatMap(t=>{let a=t.from?.map(Da);return(t.parts||[t]).map(i=>({...i,from:a,by:i.label||a}))}).concat(ct(e.id)),Jt=e=>ve(e).map(t=>({...O(t),name:t.label?z(t.label):k(e),about:z(t.from)})),Pa={"button_panel-1":{y:[.5]},"clocks-1":{x:[1/3,2/3],y:[.5]},"strokes_wall-1":{x:[],y:[.465,.738]},"number_tubes-1":{x:[],y:[.62]},"br_m_logos-1":{x:[.25,.5,.75],order:[0,2,1,3]},"z616-large":{x:[.375,.625],order:[0,2,1]},"picture_sound_plays-1":{x:[.475]},"huddle_tank_roof-1":{x:[.575]},"two_windows_03-1":{x:[.495]}};function Qt(e,t){return a=>{let i=Jt(e),o=a.currentTarget.querySelector("img"),r=W(e);if(r?.src&&t===r.file)return V([{...O(r),name:k(e)},...i],0,n);if(!e.pictures.find(A=>A.file===t)?.parts||!a.detail||!o.naturalWidth){let A=ve(e).findIndex(ae=>ae.file===t);return V(i,Math.max(0,A),n)}let{x:p=[.5],y:d=[],order:h}=Pa[t]||{},{clientWidth:s,clientHeight:b,naturalWidth:S,naturalHeight:_}=o,g=(getComputedStyle(o).objectFit==="cover"?Math.max:Math.min)(s/S,b/_),v=(A,ae,M)=>A.filter(F=>ae>=(F-.5)*M*g).length,E=v(p,a.offsetX-s/2,S),I=v(d,a.offsetY-b/2,_)*(p.length+1)+E;V(i,h?.[I]??I,n)}}function jt(e){let t=e.finds.map(([s])=>B.finds?.at.get(s)).filter(Boolean),a=Jt(e),i=ve(e),o=(s,b)=>n("figure",{class:"side-shot"},n("button",{type:"button","aria-label":l("moments.enlarge",{name:z(s.by)}),style:`width: ${Math.round(Math.min(s.w*(qe(s)?1.5:1),460*s.w/s.h))+12}px`,onclick:()=>V(a,b,n)},Vt(s,"(max-width: 860px) 94vw, 560px",!b)),n("figcaption",{class:"note"},y(s.by))),r=(s,b)=>b&&[n("h3",{},l(s)),n("p",{},y(b))],c=e.clip?0:1,p=n("p",{class:"gf-mark"},n("b",{},l(`files.mark.${e.mark}`))," ",l(`files.mark.${e.mark}.about`)),[d,h]=[-1,1].map(s=>x.list[x.list.indexOf(e)+s]);return Xe({back:[l("view.files"),()=>j(e.id)],title:k(e),prev:[l("files.before.one"),d&&k(d),d&&(()=>j(d.id+we))],next:[l("files.after.one"),h&&k(h),h&&(()=>j(h.id+we))],close:()=>j(e.id),label:l("files.close")},n("div",{class:"side-top"},n("h2",{id:"side-title",tabIndex:-1},y(e.title)),n("p",{},n("b",{},l(`files.shelf.${e.shelf}`)),e.platform.length>0&&n("span",{},e.platform.map(s=>s===La?w(l("files.before")):Ge(s)).join(", ").replace(/^pc\b/,"Pc")))),i.slice(0,c).map(o),Ia(e),e.question&&n("p",{class:"gf-question"},y(e.question)),n("p",{class:"side-lead"},y(e.short)),e.clip?.from&&n("p",{class:"note"},y(e.clip.from)),r("files.in",e.in_files),e.mark!==At&&p,r("files.restored",e.restored),e.mark===At&&p,i.length>c&&n("div",{class:"gf-more"},i.slice(c).map((s,b)=>o(s,b+c))),e.message&&[n("h3",{},l("moments.chat")),Re(e)],e.finds.length>0&&[n("h3",{},l("moments.finds")),t.length?n("div",{class:"rows"},t.map(s=>Ye(s,{pick:B.pick}))):n("p",{class:"side-out"},e.finds.map(qa))],e.links.length>0&&[n("h3",{},l("moments.proof")),n("div",{class:"side-out"},e.links.map(Yt))],e.by.length>0&&n("p",{class:"side-who"},n("b",{},l("moments.by"))," ",n("span",{"data-raw":""},e.by.map(s=>w(ke(s))).join(", "))))}var Wa=e=>`#view=files${e?`&item=${e}`:""}`,L=(e,t,...a)=>n("a",{...t,href:Wa(e),onclick:i=>et(i)&&(i.preventDefault(),j(e))},...a),X=e=>e===H[0]?"":e;function j(e){let{one:t,side:a}=x,i=Xt(e);return He.set(x.at,$().scrollTop),B.turn(e),G("files",{at:e}).then(()=>{let o=i.side&&!a,r=a&&!i.side&&i.one===t;i.side?$().querySelector("#side-title")?.focus({preventScroll:!0}):r?$().querySelector(".gf-read")?.focus({preventScroll:!0}):(!document.activeElement||document.activeElement===document.body||document.activeElement.id==="page-title")&&(i.wall&&t&&$().querySelector(`a[data-file="${t.id}"]`)||$().querySelector("#page-title"))?.focus({preventScroll:!0}),i.wall||$().scrollTo({top:i.side?Ct():0,behavior:(o||r)&&!U()?"smooth":"instant"})})}function Xt(e){let[t,a]=e.split("."),{entries:i}=x,o=i.find(({id:d})=>d===t),r=t===Z,c=o?.shelf||[t,a].find(d=>H.includes(d))||H[0],p=i.filter(d=>d.shelf===c);return{shelf:c,list:p,wall:r,named:!!o,one:r?null:o||p[0],side:!!o&&`.${a}`===we,known:!e||!!o||r||H.includes(t)}}var Zt=(e,t)=>[!t&&e.shelf===H[0]&&Ma.includes(R(e)?.kind)&&w(l(`files.shown.${R(e).kind}`)),e.mark!=="proven"&&w(l(`files.mark.${e.mark}`))].filter(Boolean),Ga=(e,t)=>t&&z(t.place)!==k(e)&&w(l("files.place",{place:z(t.place)})),Ie=(e,t,a,[i,o,r,c])=>n("img",{src:e,width:t,height:a,alt:"",loading:"lazy",style:`width: ${t/r*100}%; left: ${-i/r*100}%; top: ${-o/c*100}%`});function Na(e,t,a,i){let[o,r,c="#ffffff"]=a.now.play||[a.now.thing.box[0]+.05,a.now.thing.box[1]+.5];return n("button",{type:"button",class:`gf-film${/^#f/.test(c)?" lit":""}`,"data-keep":"film","aria-label":l("files.clip",{n:ee(e.clip)}),style:`left: ${o*100}%; --ty: ${r*100}%; top: ${r*100}%; color: ${c}`,onclick:i},n("i",{"aria-hidden":"true"}),n("span",{},l("files.play",{n:ee(e.clip)}),z(t.label)&&n("small",{},y(t.label))))}function Ka(e,t,a,i){let{thing:o,front:r,now:c}=a;if(c.thing.still){let p=t.still&&ie()>0&&t.still.in==="gamefiles"&&e.pictures.find(({file:d,ru:h})=>h&&d===t.still.name);t.still?o.append(n("button",{type:"button","data-keep":"still","aria-label":l("moments.enlarge",{name:k(e)}),onclick:Qt(e,t.still.name)},n("img",{src:p?O(p).src:pt(t.still),alt:"",decoding:"async",onload:({target:d})=>d.naturalWidth<Nt&&d.classList.add("dots")}))):e.message&&(o.classList.add("says"),o.append(Re(e)))}e.clip&&r.append(Na(e,t,a,i))}function Ua(e,t,a){let i=te[e.id],o=W(e),c=["morse_terminal","watch","bunker_mod","bunker_screens","button_panel","hay_second","haha_door"].includes(e.id)&&o?{...i,still:{in:o.src?"flow":"gamefiles",name:o.file,w:o.w,h:o.h}}:i;be??=ht();let p=()=>be.show(c,e.id,t,h=>Ka(e,c,h,a)).catch(()=>{}),d=t?null:ft(c).words.ink;return p(),$().style.setProperty("--sc-ink",d||"var(--ink)"),be.host}function Ee(e){if(["watch","bunker_mod","bunker_screens"].includes(e.id))return W(e)||e.clip.still;let t={counter_23:"counter_23-1b",lamps_depth:"lamps_depth-3",acorn43_objects:"acorn43_objects-4"}[e.id];return t&&(e.pictures.find(a=>a.file===t)||ve(e).find(a=>a.file===t))||e.clip.still}function qt(e,t,a,i){if(t==="place"&&te[e.id])return Ua(e,a,i);$().style.removeProperty("--sc-ink");let o=W(e),r=Kt[e.id],c=xe[e.id];if(e.clip)return n("button",{type:"button",class:"ct-still","data-keep":"still","aria-label":l("files.clip",{n:ee(e.clip)}),onclick:i},n("img",{src:O(Ee(e)).src,alt:"",decoding:"async"}),Ut(w(l("files.play",{n:ee(e.clip)}))));if(r)return n("div",{class:"gf-own live"},r());if(!o)return e.message||z(e.in_files)?n("div",{class:"gf-own says"},z(e.in_files)&&n("p",{class:"gf-word"},y(e.in_files)),e.message&&Re(e)):"";let{src:p,w:d,h}=O(R(e)),s={type:"button",class:"ct-still","data-keep":"still","aria-label":l("moments.enlarge",{name:k(e)}),onclick:Qt(e,o.file)};return c?n("button",{...s,class:"ct-still"},n("span",{class:"gf-crop",style:`aspect-ratio: ${c[2]} / ${c[3]}`},Ie(p,d,h,c))):n("button",s,n("img",{src:p,width:d,height:h,alt:"",class:qe({w:d,h})?"dots":""}))}var Va=e=>{let t=Math.max(...e.split(/[\s.]/).map(a=>a.length));return`${e.length>Aa?" gf-long":""}${t>Ha?" gf-longest-word":t>Ba?" gf-long-word":""}`};function Ya(e){let t=[...Zt(e),Ga(e,te[e.id])].filter(Boolean);return e.id==="morse_terminal"&&t.splice(0,t.length,["The lamp texture from the game files (MORSE_LightsRGB).","Текстура ламп из файлов игры (MORSE_LightsRGB).","Lampernes tekstur fra spillets filer (MORSE_LightsRGB)."][ie()]),n("article",{class:`gf-words${Va(k(e))}`,id:`file-${e.id}`,"data-item":e.id},n("h3",{},y(e.title)),n("p",{},y(e.short)),t.length>0&&n("p",{class:"gf-sure"},t.join(" · ")),n("p",{class:"ct-acts"},L(e.id+we,{class:"button gf-read","data-keep":"read"},l("files.read")),e.clip&&n("button",{type:"button",class:"ct-full","data-key":"full","data-keep":"full",onclick:Mt},l("film.full"))))}function Ja({one:e,list:t,shelf:a}){let i=t.indexOf(e),o=(r,c,p)=>{let d=t[(i+r+t.length)%t.length];return L(d.id,{class:"gf-step","data-keep":`step-${p}`,"aria-label":`${w(l(c))}: ${k(d)}`,title:k(d)},Je(p))};return n("nav",{class:"gf-turn","aria-label":l("files.others")},o(-1,"files.before.one","left"),n("span",{class:"gf-at","aria-live":"polite"},l("files.at",{n:i+1,all:t.length})),o(1,"files.after.one","right"),L(`${Z}.${a}`,{class:"gf-all","data-keep":"all"},l("files.all",{n:ne(t.length)})))}var ea=({shelf:e,wall:t})=>n("nav",{class:"gf-band","aria-label":l("files.shelves")},H.map(a=>L(t?`${Z}.${a}`:X(a),{"data-to":a,"data-keep":`shelf-${a}`,"aria-current":a===e?"true":null},l(`files.shelf.${a}`),n("small",{},String(x.entries.filter(i=>i.shelf===a).length))))),Qa=e=>n("header",{class:"gf-head"},n("h2",{id:"page-title",tabIndex:-1},l("view.files")),ea(e));function Xa(e){let t=e.querySelector(".gf-band"),a=t?.querySelector("[aria-current]");a&&(t.scrollLeft=a.offsetLeft-t.offsetLeft-60)}var Za={id:"",clip:null},K=({id:e,title:t})=>z(Ae[e]||t),ta=e=>k(e).toLowerCase().includes(K(e).toLowerCase())?k(e):`${K(e)}: ${k(e)}`,Be=e=>t=>L(t.id,{class:"ct-tape","data-keep":`tape-${t.id}`,"aria-current":t===e.one?"true":null,"aria-label":ta(t),title:k(t)},n("span",{},K(t))),ei={cut:"shelf_cut",checked:"shelf_checked",detail:"shelf_detail"},Rt=(e,t,a,i)=>L(e,{class:`ct-tape ${t}`,"data-keep":`tape-${e||"cut"}`,title:a,"aria-label":a,...i},n("span",{},z(Ae[t==="head"?ei[e||H[0]]:"shelf_all"]))),It={weapons:["Sticky bomb, mines","Липкая бомба, мины","Klæbebombe, miner"],test_menu:["Save points","Точки сохранения","Gemme­punkter"],game_online:["Unity analytics","Аналитика Unity","Unity-analyse"],wait_helmet:["SentryGun turret","Турель SentryGun","Kanontårnet SentryGun"],sound_notes:["About 115 notes","Около 115 заметок","Omkring 115 noter"],inner_names:["HuddleFoetus","HuddleFoetus","HuddleFoetus"]},ti=e=>It[e.id]?z(It[e.id]):w(y(e.short)),Dt=({list:e})=>n("div",{class:`ct-grid${e.length<=28?" few":e.length>48?" many":""}`},e.map((t,a)=>{let i=R(t),o=xe[t.id];return L(t.id,{class:"ct-shot","data-file":t.id,"data-number":a+1,"aria-label":ta(t),"data-keep":`file-${t.id}`,title:k(t)},n("span",{class:"ct-pic"},o?n("span",{class:"gf-crop",style:`aspect-ratio: ${o[2]} / ${o[3]}`},Ie(O(i).src,i.w,i.h,o)):i&&n("img",{src:O(i).small,alt:"",loading:"lazy",decoding:"async"}),!i&&n("span",{class:"ct-says","aria-hidden":"true"},ti(t)),t.clip&&n("i",{"aria-hidden":"true"})),n("b",{},K(t)))})),Pt=({shelf:e,list:t,one:a,named:i})=>n("nav",{class:"ct-menu","aria-label":l(i?"files.others":"files.shelves")},i?t.map(o=>L(o.id,{"data-keep":`menu-${o.id}`,"aria-current":o===a?"true":null},n("span",{},K(o)),n("small",{},o.clip?ee(o.clip):""))):H.map(o=>L(X(o),{"data-keep":`shelf-${o}`,"aria-current":o===e?"true":null},n("span",{},l(`files.shelf.${o}`)),n("small",{},String(x.entries.filter(r=>r.shelf===o).length)))));function ai(e){let{one:t,list:a,shelf:i}=e,o=a.indexOf(t),r=l("files.all",{n:ne(a.length)});Bt!==i&&(P=0);let c=Ht===t.id?null:o;Bt=i,Ht=t.id;let p=g=>(c!==null&&(c<P||c>=P+g)&&(P=Math.floor(c/g)*g),c=null,P),d=g=>{let v=a.length-p(g)-g;return n("button",{type:"button",class:"ct-tape rest","data-keep":"tapes-rest",onclick:()=>(P=v>0?P+g:0,G("files"))},n("span",{},v>0?l("lines.side",{n:v}):l("film.tapes.first")))},h=n("div",{class:"ct-words"},n("h2",{id:"page-title",tabIndex:-1,class:"vh"},l("view.files")),Ya(t)),s=n("div",{class:"ct-shelves"},ea(e),L(`${Z}.${i}`,{class:"gf-all","data-keep":"all"},r)),b=H.map(g=>Rt(X(g),"head",w(l(`files.shelf.${g}`)),{"aria-current":g===i?"true":null})),[S,_]=(te[t.id]?.dark.phone.ratio||"390/300").split("/").map(Number);if(Me()){let{named:g,side:v}=e,E=X(i),T=(M,F)=>g&&[w(l(F)),()=>j(a[(o+M+a.length)%a.length].id)],I=n("div",{class:"ct-words ct-about"},n("h2",{id:"page-title",tabIndex:-1},l(`files.shelf.${i}`)),n("p",{},l(`files.shelf.${i}.about`)),at()!=="place"&&Pt(e)),A=Pt(e);return g&&requestAnimationFrame(()=>A.querySelector("[aria-current]")?.scrollIntoView({block:"nearest"})),Te({shelvesList:!g&&H,shelfView:M=>{let F=x.entries.filter(ye=>ye.shelf===M);return{grid:Dt({list:F}),tapes:F.map(Be({one:null})),heading:l(`files.shelf.${M}`),text:l(`files.shelf.${M}.about`),more:()=>L(X(M),{class:"ct-tape rest"},n("span",{},l("files.all",{n:ne(F.length)})))}},shelf:i,one:g?t:Za,still:g&&t.clip&&O(Ee(t)).src,face:(M,F,ye)=>g?qt(t,"office",F,ye):Dt(e),player:M=>Et(t.clip,M),words:g?v?n("div",{class:"ct-words ct-more"},jt(t)):h:I,menu:A,tapes:a.map(Be(g?e:{...e,one:null})),start:p,rest:d,name:g?K(t):l("film.none"),help:l(g?"files.nofilm":"files.choose"),count:g?l("files.at",{n:o+1,all:a.length}):String(a.length),back:v?[()=>j(t.id),l("add.back")]:g?[()=>j(E),l("files.back")]:["#view=more",l("view.more")],prev:T(-1,"files.before.one"),next:T(1,"files.after.one")},$())}return Te({one:t,still:t.clip&&O(Ee(t)).src,band:S/_,face:(g,v,E)=>qt(t,g,v,E),player:g=>Et(t.clip,g),words:h,shelves:s,heads:b,all:Rt(`${Z}.${i}`,"all",w(r)),turn:()=>Ja(e),tapes:a.map(Be(e)),start:p,rest:d,leaf:jt(t)},$())}var Wt=oe();We(()=>{Wt!==oe()&&(Wt=oe(),be?.host.isConnected&&G("files"))});var Gt={android_changes:2},R=e=>{let{id:t}=e,a=W(e);return Kt[t]?void 0:a?.parts?.[Gt[t]]?{...a,...a.parts[Gt[t]],from:a.from}:a},ii=[1.3,1.15,1.05],Fe=(e,t)=>{let a=R(e),i=xe[e.id];return i?i[2]/i[3]:a?Math.max(ii[t],Math.min(3.4,a.w/a.h)):1.6};function ni(e,t){let a=R(e),i=Zt(e),o=xe[e.id],r=n("article",{class:`gf-one gf-tile${t?"":" big"}${a?"":" told"}`,id:`file-${e.id}`,"data-item":e.id},a&&n("div",{class:`gf-pic kind-${a.kind}${o?" gf-crop":Oa.includes(a.kind)?" whole":""}`},o?Ie(O(a).src,a.w,a.h,o):Vt(a,`(max-width: 860px) 94vw, ${t&&Fe(e,t)<2?420:900}px`),e.clip&&Ut(l("files.seconds",{n:e.clip.seconds}))),n("div",{class:"gf-say"},n("h4",{},L(e.id,{class:"gf-link","data-keep":`file-${e.id}`},y(e.title))),(!t||!a)&&n("p",{},y(e.short)),i.length>0&&n("p",{class:"gf-sure"},i.join(" · "))));return r.style.setProperty("--a",Fe(e,t).toFixed(3)),r}var oi=(e,t,a,i)=>ri(Qe(e,o=>Fe(o,i),t,a,Ta)).map(o=>n("div",{class:`gf-row${i?"":" of-big"}${o.length%2?" odd":""}`},o.map(r=>ni(r,i)))),ri=e=>e.reduce((t,a)=>a.length===1&&t.length?(t.at(-1).push(...a),t):[...t,a],[]);function li(e){let{shelf:t,list:a}=e,i=$().clientWidth-(ce()?28:2*Math.max(20,Math.min(32,innerWidth*.0165))),o=[3,2,1].map(c=>a.filter(p=>p.weight===c&&R(p))),r=a.filter(c=>!R(c));return r.length&&o[2].push(...r),n("div",{class:"gf-wall"},Qa(e),n("section",{class:`gf-shelf of-${t}`,"data-shelf":t,"aria-label":l(`files.shelf.${t}`)},n("p",{class:"gf-about"},l(`files.shelf.${t}.about`)),o.map((c,p)=>c.length>0&&oi(c,i,ja[t][p]*(i<1240?.84:1),p))))}document.addEventListener("keydown",e=>{let t={ArrowLeft:"left",ArrowRight:"right"}[e.key],a=document.querySelector("#page .rm");if(!t||!a||!a.checkVisibility()||e.ctrlKey||e.metaKey||e.altKey||document.querySelector("dialog[open]")||e.target.closest?.("input, textarea, select, video, [role=tablist]"))return;e.preventDefault();let i=x.list[(x.list.indexOf(x.one)+(t==="left"?-1:1)+x.list.length)%x.list.length];j(i.id)});function je(e,t=60){requestAnimationFrame(()=>{let a=document.activeElement,i=$().querySelector(`a[data-file="${e}"]`);if(!i||!a||a!==document.body&&a.id!=="page-title")return t&&!(a&&$().contains(a)&&a.id!=="page-title")&&je(e,t-1);i.focus({preventScroll:!0}),t>40&&je(e,40)})}async function en({at:e="",...t}){B=t.finds?t:{...B,...t};let[a,i]=await Promise.all([it().catch(()=>null),dt().catch(()=>({}))]);if(!a)return n("div",{class:"gf-lost"},n("h2",{id:"page-title",tabIndex:-1},l("view.files")),n("div",{class:"trouble",role:"status"},n("p",{},l("files.off")),n("button",{type:"button",onclick:()=>G("files",{at:e})},l("error.again"))));te=i;let o=x?.at&&x.one;x={entries:a};let r=Xt(e),c=B.at!==e;o&&!r.named&&je(o.id),r.known||B.unknown?.(),x={entries:a,at:e,...r},B.at=e;let p=Me();p&&r.wall&&(r.one=r.list[0]);let d=r.wall&&!p?li(r):ai(r);return!r.wall||p?d:(tt(d,()=>G("files",{at:x.at})),setTimeout(()=>Xa(d)),c&&setTimeout(()=>d.isConnected&&($().scrollTop=He.get(e)||0,He.delete(e))),Ze(d,null))}export{en as files};
