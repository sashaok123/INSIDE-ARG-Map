import{_36_a as lt,_36_b as st,_36_c as ct,_36_d as dt}from"./shared-64f942ea.js";import{_40_c as ot,_40_d as rt}from"./shared-64f942ea.js";import{_41_b as G}from"./shared-64f942ea.js";import{_17_a as et}from"./app-64f942ea.js";import"./app-64f942ea.js";import{_21_a as Xe,_21_b as $,_21_d as W,_21_i as v}from"./app-64f942ea.js";import{_34_c as Qe}from"./app-64f942ea.js";import{_35_d as xe,_35_f as Ye,_35_g as Je}from"./app-64f942ea.js";import"./app-64f942ea.js";import{_26_a as tt,_26_j as at,_26_k as it,_26_o as nt}from"./app-64f942ea.js";import{_16_a as Ze}from"./app-64f942ea.js";import{_12_$ as We,_12_I as U,_12_W as Pe,_12_fa as re,_12_ka as Ge,_12_l as qe,_12_la as Ne,_12_ma as Ke,_12_oa as Ue,_12_r as oe,_12_s as we,_12_sa as Ve,_12_x as De}from"./app-64f942ea.js";import{_13_Q as S,_13_R as x}from"./app-64f942ea.js";import{_3_f as ne,_3_l as K,_3_o as Re,_3_u as i}from"./app-64f942ea.js";import{_14_F as He,_14_c as ie}from"./app-64f942ea.js";import{_4_C as ae,_4_F as Fe,_4_k as te,_4_q as w,_4_w as l}from"./app-64f942ea.js";import"./app-64f942ea.js";var pt=`@layer parts{/* The room of "Cut from the game" (cut_room.js): the glass, the recorder, the cassettes, the leaflet and the paper under them. */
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

.ct-shot[data-file=weapons] .ct-says {
  inset:0 4%; display:grid; place-items:center; text-align:center; mask:none;
  font:650 21px/1.03 var(--head); color:#f8eed8; text-wrap:balance;
}
.rm[data-room=cut][data-style=office]:not([data-phone]) {
  & .ct-shot > b {display:none}
  & .ct-shot {position:relative; display:block}
  & .ct-shot .ct-pic { height:100% }
  & .ct-shot::before, & .ct-piles .ct-tape[data-number]::before {content:attr(data-number); font:650 20px/1 var(--head)}
  & .ct-shot::before {position:absolute; top:0; left:0; z-index:1; padding:2px 5px; background:#080d0fe8; color:#fff;}
  & .ct-shot[data-file=weapons] .ct-says {padding-top:16px}
  & .ct-piles .ct-tape[data-number]::before {min-width:1.2em; padding-right:.19em}
  & .ct-piles .ct-tape[data-number] {font-size:20px}
  & .ct-shot[data-highlight] .ct-pic {outline:3px solid #f8d48e}
  & .ct-tape[data-highlight] {background:#962517; color:#fff}
}

.ct-grid .ct-shot[data-highlight] .ct-pic { outline: 3px solid #f8d48e; outline-offset: -2px; }

.rm-page:is([data-on=wall], [data-on=board]) > .ct-words.ct-more {
 scrollbar-width:auto; scrollbar-color:currentColor #8883; scrollbar-gutter:stable; mask:none;
}
.rm-page:is([data-on=wall], [data-on=board]) > .ct-words.ct-more > h2:not(.vh) {font-size:1.85em}
}`;var ve=["left:1.439%;top:8.1%;width:29.474%;height:5.35%","left:1.754%;top:15.25%;width:29.474%;height:5.35%","left:1.649%;top:22.4%;width:29.474%;height:5.35%","left:0.404%;top:29.55%;width:29.474%;height:5.35%","left:2.0%;top:36.7%;width:29.474%;height:5.35%","left:1.93%;top:43.85%;width:29.474%;height:5.35%","left:1.175%;top:51.0%;width:29.474%;height:5.35%","left:1.298%;top:58.15%;width:29.474%;height:5.35%","left:0.368%;top:65.3%;width:29.474%;height:5.35%","left:0.842%;top:72.45%;width:29.474%;height:5.35%","left:1.702%;top:79.6%;width:29.474%;height:5.35%","left:1.754%;top:86.75%;width:29.474%;height:5.35%","left:1.439%;top:93.9%;width:29.474%;height:5.35%","left:33.684%;top:0.95%;width:29.474%;height:5.35%","left:34.053%;top:8.1%;width:29.474%;height:5.35%","left:35.404%;top:15.25%;width:29.474%;height:5.35%","left:34.193%;top:22.4%;width:29.474%;height:5.35%","left:34.632%;top:29.55%;width:29.474%;height:5.35%","left:34.035%;top:36.7%;width:29.474%;height:5.35%","left:34.895%;top:43.85%;width:29.474%;height:5.35%","left:35.246%;top:51.0%;width:29.474%;height:5.35%","left:34.316%;top:58.15%;width:29.474%;height:5.35%","left:33.947%;top:65.3%;width:29.474%;height:5.35%","left:34.211%;top:72.45%;width:29.474%;height:5.35%","left:33.684%;top:79.6%;width:29.474%;height:5.35%","left:34.281%;top:86.75%;width:29.474%;height:5.35%","left:35.123%;top:93.9%;width:29.474%;height:5.35%","left:67.579%;top:8.1%;width:29.474%;height:5.35%","left:68.246%;top:15.25%;width:29.474%;height:5.35%","left:68.737%;top:22.4%;width:29.474%;height:5.35%","left:68.333%;top:29.55%;width:29.474%;height:5.35%","left:67.053%;top:36.7%;width:29.474%;height:5.35%","left:67.667%;top:43.85%;width:29.474%;height:5.35%","left:67.035%;top:51.0%;width:29.474%;height:5.35%","left:67.333%;top:58.15%;width:29.474%;height:5.35%","left:67.368%;top:65.3%;width:29.474%;height:5.35%","left:68.649%;top:72.45%;width:29.474%;height:5.35%","left:67.614%;top:79.6%;width:29.474%;height:5.35%","left:67.93%;top:86.75%;width:29.474%;height:5.35%","left:67.211%;top:93.9%;width:29.474%;height:5.35%"];var bt=.7,na=135,V=8,oa=160,ra=2600,la=850,sa={play:"M6 3.500 16.500 10 6 16.500z",pause:"M5 4h3.500v12H5zM11.500 4H15v12h-3.500z",full:"M3 8V3h5v2H5v3zM12 3h5v5h-2V5h-3zM17 12v5h-5v-2h3v-3zM8 17H3v-5h2v3h3z",sound:"M3 7.500h3L10.500 4v12L6 12.500H3zM12.500 7a4 4 0 0 1 0 6zM12.500 4a7 7 0 0 1 0 12v-1.800a5.200 5.200 0 0 0 0-8.400z"};re("cut",pt);var m=null,p=null,g=null,L=!1,ft=0,I=0,ca=Object.assign(document.createElement("canvas"),{width:16,height:9}),ze=()=>!ie()&&innerWidth>innerHeight&&at("cut"),le=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`,Y=e=>{let t=i("span",{class:"ct-sign","aria-hidden":"true"});return t.innerHTML=`<svg viewBox="0 0 20 20" width="20" height="20"><path d="${sa[e]}" fill="currentColor"/></svg>`,t},N=()=>!!(g&&!g.paused&&!g.ended),wt=()=>g?.duration>0?g.duration:p?.one.clip?.seconds||0;function Oe(){if(p?.one.clip){if(!g){let e=p;g=e.player(()=>e===p&&(xt(),e.screen.replaceChildren(i("p",{class:"ct-off",role:"status"},l("files.clip.off"))))),g.controls=!1,g.poster=e.still,g.crossOrigin="anonymous",g.volume=bt,ye(I);for(let t of["play","pause","ended","timeupdate","loadedmetadata","volumechange"])g.addEventListener(t,se);g.addEventListener("click",pe),g.addEventListener("dblclick",()=>D()),e.screen.replaceChildren(g),g.focus({preventScroll:!0}),ce()}g.play().catch(()=>{}),_e()}}var pe=()=>N()?g.pause():Oe(),da=e=>g&&(g.currentTime=Math.max(0,Math.min(wt()-.05,e)));function ye(e){I=Math.max(0,Math.min(1,e)),g&&(g.muted=I===0,g.volume=I||bt),se()}function xt(){g?.pause(),g=null}var pa=()=>p.screen.replaceChildren(p.face(m.style,m.phone,Oe));function se(){if(!m)return;let e=g?.currentTime||0,t=wt(),{root:a}=m;a.classList.toggle("playing",N()),a.toggleAttribute("data-film",!!g);for(let n of a.querySelectorAll(".ct-time"))n.max=t||1,n.value=e,n.disabled=!g,n.setAttribute("aria-valuetext",`${le(e)} / ${le(t)}`),n.style.setProperty("--at",`${t?e/t*100:0}%`);for(let n of a.querySelectorAll(".ct-digits"))n.textContent=p?.one.clip?`${le(e)}${n.dataset.whole===void 0?"":` / ${le(t)}`}`:"-:--";for(let n of a.querySelectorAll(".ct-sound"))n.value=I*100,n.parentNode.style.setProperty("--turn",`${(I*2-1)*na}deg`),n.style.setProperty("--at",`${I*100}%`);for(let n of a.querySelectorAll("[data-key=toggle]"))n.replaceChildren(Y(N()?"pause":"play")),n.setAttribute("aria-label",w(l(N()?"film.pause":"film.play")));for(let n of a.querySelectorAll("[data-key]"))n.disabled=!p?.one.clip}var ht=0;function ce(){if(clearTimeout(ht),!m?.root.isConnected)return;let e=g?.readyState>=2?g:p?.screen.querySelector("img"),t=ca.getContext("2d",{willReadFrequently:!0});try{t.fillRect(0,0,16,9),e&&(e===g||e.complete)&&t.drawImage(e,0,0,16,9);let{data:a}=t.getImageData(0,0,16,9),n=[0,0,0];for(let o=0;o<a.length;o+=4)for(let r=0;r<3;r++)n[r]+=a[o+r];m.root.style.setProperty("--light",`rgb(${n.map(o=>Math.round(Math.min(255,o/144*1.5))).join(" ")})`)}catch{m.root.style.removeProperty("--light")}N()&&!K()&&(ht=setTimeout(ce,oa))}function D(e=!L){if(!m||e===L)return;L=e;let{root:t}=m;L?t.requestFullscreen?.().catch(()=>{}):document.fullscreenElement===t&&document.exitFullscreen().catch(()=>{}),t.classList.toggle("near",L),ke(),L&&p.one.clip&&Oe()}function ke(){let{plate:e,stage:t}=m,a=L&&m.quad("screen");if(e.style.transition=K()?"none":`transform ${la}ms cubic-bezier(0.45, 0, 0.2, 1)`,!a)return void(e.style.transform="");let n=a.map(([c])=>c),o=a.map(([,c])=>c),r=Math.min(...n),s=Math.min(...o),f=Math.max(...n)-r,d=Math.max(...o)-s,h=Math.min(t.clientWidth/f,t.clientHeight/d);e.style.transform=`translate(${(t.clientWidth-f*h)/2-r*h-e.offsetLeft}px, ${(t.clientHeight-d*h)/2-s*h-e.offsetTop}px) scale(${h})`}document.addEventListener("fullscreenchange",()=>L&&!document.fullscreenElement&&D(!1));document.addEventListener("keydown",e=>{if(!(!m?.root.isConnected||document.querySelector("dialog[open]"))){if(e.key==="Escape"&&L)return e.stopPropagation(),D(!1);e.ctrlKey||e.metaKey||e.altKey||e.target.closest?.("input, textarea, select, button, a, summary")||!g||((e.key===" "||e.key==="k")&&(e.preventDefault(),e.stopPropagation(),pe()),e.key==="f"&&D())}},!0);function gt(){for(let e of document.querySelectorAll(".rm:not([data-phone]) .ct-words:not(.ct-about, .ct-more)")){if(!e.clientHeight||e.classList.contains("lf"))continue;let t=()=>e.scrollHeight>e.clientHeight+1;delete e.dataset.fit;for(let a=1;a<4&&t();a++)e.dataset.fit=a;t()&&tt(e)}}function _e(){m&&(m.root.classList.remove("hushed"),clearTimeout(ft),ft=setTimeout(()=>N()&&!m.root.querySelector(".rm-page:has(:focus-visible)")&&m.root.classList.add("hushed"),ra))}var vt=()=>i("input",{type:"range",class:"ct-time",min:0,max:1,step:.1,value:0,"aria-label":l("film.time"),oninput:e=>da(Number(e.target.value))}),yt=()=>i("input",{type:"range",class:"ct-sound",min:0,max:100,step:5,value:0,"aria-label":l("film.volume"),title:w(l("film.volume")),oninput:e=>ye(e.target.value/100),onwheel:e=>(e.preventDefault(),ye(I-Math.sign(e.deltaY)*.05))}),fa=(e,...t)=>i("button",{type:"button",class:e,"data-key":"full",onclick:()=>D()},...t),Se=e=>i("div",{class:"ct-line",role:"group","aria-label":l("film.keys")},p.one.clip&&[i("button",{type:"button",class:"ct-round","data-key":"toggle","data-keep":"film",onclick:pe}),vt(),i("span",{class:"ct-digits","data-whole":""}),i("span",{class:"ct-loud"},Y("sound"),yt()),fa("ct-round",Y("full"))],e),mt=(e,t,a,...n)=>i("button",{type:"button",class:"pl","data-key":e,"aria-label":w(l(t)),title:w(l(t)),onclick:a},...n),kt=()=>ot(p.back[0],p.back[1]),de=e=>p[e]&&rt(`step-${e}`,p[e][0],p[e][1],e),ha=()=>[{on:["screen"],node:p.screen},{on:["wall"],node:p.words},{on:["menu"],node:p.menu},{on:["strip"],node:p.one.clip?Se():i("p",{class:"ct-help"},p.help)},{on:["back"],node:kt()},{on:["prev"],node:de("prev")||""},{on:["count"],node:i("span",{class:"ct-count"},p.count)},{on:["next"],node:de("next")||""}],ga=()=>[{on:["screen"],node:p.screen},{on:["board"],node:p.words},{on:["tapes"],node:_t(p.tapes)},{on:["back"],node:kt()},{on:["tape"],node:i("span",{class:"ct-in"},p.name)},{on:["counter"],node:i("div",{class:"ct-counter"},i("span",{class:"ct-digits"}))},{on:["time"],node:vt()},{on:["prev"],node:de("prev")||""},{on:["play"],node:mt("toggle","film.play",pe,Y("play"))},{on:["next"],node:de("next")||""},{on:["knob"],node:i("div",{class:"ct-knob"},i("i",{"aria-hidden":"true"}),yt())},{on:["full"],node:mt("full","film.full",()=>D(),Y("full"))}];function _t(e,t){let a=ve.length,n=e.length<=a?e:t?[...e.slice(0,a-1),t()]:[...e.slice(p.start(a-1),p.start(a-1)+a-1),p.rest(a-1)],r=[...p.screen.querySelector(".ct-grid")?.querySelectorAll(".ct-shot")||[]],s=i("div",{class:"ct-piles"}),f=new Map(r.map(h=>[h.dataset.file,h])),d=[];return n.forEach((h,c)=>{h.style.cssText=ve[c],s.append(h);let b=h.dataset.keep?.slice(5),M=f.get(b);M&&(h.dataset.number=M.dataset.number,d.push({id:b,node:h}))}),d.length&&$e(r,d),s}function $e(e,t=[]){let a=e.map(d=>({id:d.dataset.file,node:d})),n=history.state?.gameFile?.url===location.hash?history.state.gameFile.id:null,o=d=>{for(let h of[...a,...t])h.node.toggleAttribute("data-highlight",h.id===d)},r=d=>history.replaceState({...history.state,gameFile:{url:location.hash,id:d}},""),s,f=oe({rows:a,initial:n,open:r,preview(d){o(d),s?.select(d)}});t.length&&(s=oe({rows:t,initial:n,open:r,preview(d){f.select(d);let h=a.find(c=>c.id===d)?.node;h?.isConnected&&h.scrollIntoView({block:"nearest"})}}))}function ma(e,t){let a=p,n=e?a.words.querySelector(".ct-menu"):a.menu;if(!n||!a.shelvesList)return;let o=[...n.children].map((c,b)=>({id:a.shelvesList[b],node:c})),r=new Map,s=c=>(r.has(c)||r.set(c,a.shelfView(c)),r.get(c)),f=c=>[...s(c).grid.querySelectorAll("img")].map(b=>b.src),d=a.shelf;e||$e([...a.screen.querySelectorAll(".ct-shot")]);let h=d;oe({rows:o,initial:d,preload:c=>f(c).slice(0,8).forEach(b=>we(b)),async preview(c,b){if(h===c)return;let{grid:M,tapes:H,heading:u,text:k,more:R}=s(c);if(await Promise.all(f(c).slice(0,8).map(we)),!(!b()||p!==a)){h=c;for(let _ of o)_.id===c?_.node.setAttribute("aria-current","true"):_.node.removeAttribute("aria-current");if(a.words.querySelector("h2").textContent=u,a.words.querySelector("p").textContent=k,a.screen.replaceChildren(M),e){let _=t.find(T=>T.on.includes("tapes")),q=_t(H,R);_.node.replaceWith(q),_.node=q}else t.find(_=>_.on.includes("count")).node.textContent=String(H.length),$e([...M.querySelectorAll(".ct-shot")])}}})}function ut(e){let{style:t,phone:a}=e,n=t==="office";g||pa(),m.leaf.replaceChildren(...(a?[p.one.clip&&i("div",{class:"ct-deck ct-night"},Se()),i("div",{class:`ct-card ${n?"ct-paper":""}`},p.words,!n&&p.turn()),n?i("div",{class:"ct-bay"},p.heads,p.tapes.length>V?[p.tapes.slice(p.start(V),p.start(V)+V),p.rest(V)]:p.tapes,p.all):p.shelves,i("div",{class:`ct-leaf ${n?"ct-paper":""}`},p.leaf)]:[]).flat().filter(Boolean)),m.stage.querySelector(".ct-over").replaceChildren(p.one.clip?Se():"");let o=a?[{on:["screen"],node:p.screen,...!n&&{kind:"open",window:(r,s)=>[0,0,r,s]}}]:n?ga():ha();return a||ma(n,o),o}var ua=({style:e,phone:t,quad:a},n,o)=>t?e==="place"?n/p.band:(m.top()-6)*o:null;function Le(e,t){let a=p?.one===e.one&&g;if(a||xt(),p={...e,screen:a?p.screen:i("div",{class:"ct-screen"})},m)m.lay(ut);else{let n=i("div",{class:"ct-under"}),o=i("div",{class:"ct-over ct-night"});m=nt("cut",{box:t,lay:ut,after:n,high:ua,drawn:()=>(L&&ke(),ce(),se(),requestAnimationFrame(gt),document.fonts?.ready.then(gt))}),Object.assign(m,{leaf:n,top:()=>Math.min(...m.raw("liner").map(([,r])=>r))}),m.stage.append(o),m.root.addEventListener("pointermove",_e,{passive:!0}),m.root.addEventListener("focusin",_e),new ResizeObserver(()=>L&&ke()).observe(m.stage)}return m.root.classList.toggle("no-film",!e.one.clip),requestAnimationFrame(()=>(it(),se(),ce())),m.root}var St=()=>D(!0),$t=()=>{let e=m?.leaf.querySelector(".ct-leaf");return e?e.getBoundingClientRect().top-m.box.getBoundingClientRect().top+m.box.scrollTop-24:0};var zt=`@layer parts{/* The page "Cut from the game". gamefiles.js puts these rules on when the page is opened. */\r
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
}`;var Me={orb_room:["Inside the giant orb","Внутри сферы","Inde i kuglen"],watch:["Wristwatch","Наручные часы","Armbåndsur"],bunker_mod:["The whole bunker","Весь бункер","Hele bunkeren"],console:["Secret console","Тайный пульт","Hemmelig konsol"],puppet:["Puppet","Кукла","Dukken"],birth:["Birth of the boy","Рождение мальчика","Drengen fødes"],shoelace:["Shoelace","Шнурок","Snørebåndet"],the_end:["“the end”","«the end»","“the end”"],bunker_lift:["Bunker elevator","Лифт бункера","Bunkerlift"],bunker_screens:["Four screens","Четыре экрана","Fire skærme"],globe:["Globe","Глобус","Globussen"],ceo_head:["The CEO’s head","Голова директора","Direktørens hoved"],cafeteria:["Cafeteria","Столовая","Kantinen"],pig_moments:["Pig on the farm","Свинья на ферме","Grisen på gården"],early_merge:["Early way in","Путь в Huddle","Tidlig vej ind"],huddle_cables:["Cables","Тросы","Kablerne"],huddle_gap:["Narrow gap","Узкая щель","Den smalle sprække"],patient_window:["Patient","Пациент","Patienten"],water_girl_longer:["Water girl","Русалка","Vandpigen"],boy_344:["343 movements","343 движения","343 bevægelser"],deer:["Deer on the beach","Олени на берегу","Hjorte på stranden"],club_car:["Golf cart","Гольф-кар","Golfbilen"],hanging_men:["Men under water","Люди под водой","Mænd under vandet"],ford_hidden:["Ford text","Текст Форда","Ford-teksten"],suitcase:["Secret suitcase","Тайный чемодан","Hemmelig kuffert"],weapons:["Weapons","Оружие","Våben"],albino_hats:["Beards and hair","Бороды и причёски","Skæg og hår"],counter_23:["Hidden counter","Скрытый счётчик","Skjult tæller"],e3_office:["Room from 2014","Комната 2014 года","Rummet fra 2014"],death_points:["Points for deaths","Очки за смерти","Point for dødsfald"],tank_watch:["Watch in the tank","Часы в баке","Ur i tanken"],lake:["Guards at the lake","Охрана у озера","Vagter ved søen"],train:["Small train","Маленький поезд","Lille tog"],flesh_stitcher:["Flesh stitcher","Flesh_Stitcher","Flesh_Stitcher"],board_drawing:["Drawing","Рисунок на доске","Tegningen"],other_boys:["Other clothes","Другая одежда","Andet tøj"],hay_second:["Hay machine 2","Вторая машина","Hømaskine 2"],button_panel:["Four buttons","Четыре кнопки","Fire knapper"],fifth_tape:["Tape 5","Пятая плёнка","Bånd 5"],temp_ramp:["Forgotten ramp","Забытый мостик","Glemt rampe"],robots:["Walking robots","Шагающие роботы","Gående robotter"],strokes_wall:["Strokes on the wall","Штрихи на стене","Streger på væggen"],lamps_depth:["13 lamps","13 ламп","13 lamper"],haha_door:["Door behind","Дверь на фоне","Døren bagved"],hay_machine:["Chicks and hay","Цыплята и сено","Kyllinger og hø"],br_m_logos:["Br and M","Br и M","Br og M"],gladblad:["GLADBLAD","GLADBLAD","GLADBLAD"],android_printer:["Android printer","Принтер Android","Android-printer"],acorn43_objects:["Two acorns","Два жёлудя","To agern"],clocks:["Office clocks","Часы в кабинете","Ure på kontoret"],picture_in_sound:["Image in sound","Рисунок в звуке","Billede i lyd"],picture_sound_plays:["Orb audio","Звук у сферы","Lyd ved kuglen"],crumpled_sheets:["Crumpled sheets","Мятые листы","Krøllede ark"],silent_hill_test:["Silent Hill 3","Silent Hill 3","Silent Hill 3"],red_mask:["Red mask","Красная маска","Rød maske"],chicks_bunker:["Chicks and bunker","Цыплята и бункер","Kyllinger og bunker"],darkroom_photo:["Third photo","Третье фото","Tredje foto"],transmitter_box:["Transmitter","Передатчик","Senderen"],counter_20:["Counter from 20","Счётчик с 20","Tæller fra 20"],cage_people:["People in the cage","Люди в клетке","Folk i buret"],red_buttons:["Red buttons","Красные кнопки","Røde knapper"],two_windows_03:["Two 03 windows","Два окна 03","To vinduer 03"],children_trap:["17 children","17 детей","17 børn"],blinking_machine:["Blinking machine","Мигающая машина","Blinkende maskine"],water_girl_wakes:["What wakes the girl","Что будит русалку","Hvad vækker vandpigen"],water_girl_voice:["Voice backwards","Голос наоборот","Stemme baglæns"],boy_reborn:["Boy is reborn","Boy is reborn","Boy is reborn"],one_lever_code:["Bunker code","Код бункера","Bunkerkode"],printer_wait:["Random sheet","Случайный лист","Tilfældigt ark"],ford_same:["Same Ford text","Один текст Форда","Samme Ford-tekst"],limbo_mugs:["LIMBO mugs","Кружки LIMBO","LIMBO-krus"],not_again:["notAgain","notAgain","notAgain"],cover_office:["PS4 cover","Обложка PS4","PS4-omslag"],shock_head:["Shockwave","Ударная волна","Chokbølgen"],test_menu:["Test menu","Тестовое меню","Testmenu"],swim_45:["Swimming up","Подъём из воды","Op gennem vandet"],huddle_tank_roof:["Tank from above","Бак сверху","Tanken ovenfra"],number_tubes:["Number tubes","Трубки с цифрами","Talrør"],morse_terminal:["Morse terminal","Терминал Морзе","Morseterminal"],orb_flicker:["Flicker of the orbs","Мерцание сфер","Kuglernes flimren"],u_signs:["Seven U signs","Семь знаков U","Syv U-tegn"],waiting_scenes:["Waiting","Ожидание","Ventetid"],secret_arrow:["SecretArrow2","SecretArrow2","SecretArrow2"],farm_weeping:["Weeping","Плач на ферме","Gråd på gården"],lamps_dim:["Dim lamps","Тусклые лампы","Svage lamper"],pressure_meter:["Meter","Прибор у ворот","Måleren"],raindrops:["Raindrops","Капли дождя","Regndråber"],tape_reels:["Tape reels","Катушки","Båndspoler"],game_online:["Internet","Связь с интернетом","Internettet"],four_columns:["Four columns","Четыре столбика","Fire søjler"],guard_bodies:["A man under the hanging bodies","Мужчина под висящими телами","En mand under de hængende kroppe"],joycon_colours:["Joy-Con","Joy-Con","Joy-Con"],sorry_room:["“Sorry” room","Комната «Sorry»","“Sorry”-rummet"],dog_eyes:["The dogs’ eyes","Глаза собак","Hundenes øjne"],small_figures:["Three figures","Три фигурки","Tre figurer"],diorama_huddle:["Model of the shore","Макет берега","Model af kysten"],game_boy:["Game Boy","Game Boy","Game Boy"],dev_comments:["Comments","Комментарии","Kommentarer"],state_names:["Step names","Названия шагов","Trinenes navne"],object_names:["Object names","Имена объектов","Objektnavne"],chicken_dennis:["Dennis","Dennis","Dennis"],cat:["Cat","Кошка","Katten"],limbo_boxes:["LIMBO machines","Машины из LIMBO","LIMBO-maskiner"],sorry_presents:["Presents","Подарки","Gaverne"],wait_helmet:["Under the helmet","Под шлемом","Under hjelmen"],boss_survives:["CEO survives","Директор выживает","Direktøren overlever"],one_letter:["One letter","Одна буква","Ét bogstav"],not_an_achievement:["Achievement","Достижение","Præstationen"],sound_notes:["Sound notes","Заметки в звуках","Lydnoter"],android_changes:["Android changes","Android","Android-ændringer"],huddle_skin:["Skin of the Huddle","Кожа Huddle","Huddles hud"],inner_names:["Inner names","Внутренние имена","Interne navne"],kid_to_work:["Child in the lab","Ребёнок в гостях","Barn på besøg"],patient_birds:["Birds","Птицы","Fuglene"],hidden_help:["Secret help","Тайная помощь","Hemmelig hjælp"],albino_fall:["Falling patients","Падение пациентов","Patienter falder"],build_date:["Build date","Дата сборки","Builddato"],orb_counter:["Orb counter","Счёт сфер","Kugletæller"],shelf_cut:["Cut","Вырезанное","Skåret ud"],shelf_checked:["Checked","Проверено","Kontrolleret"],shelf_detail:["Curious things","Любопытное","Kuriositeter"],shelf_all:["All as pictures","Все картинками","Alle som billeder"],monitor_flicker:["Light of the watch","Свет часов","Urets lys"]};var C=["cut","checked","detail"],he=".more",Q="all",xa=["compare","map","texture","text","render"],Rt=330,va="Before release",Ot="interpretation",ya=["after","render"],ka="dog_eyes",_a=20,Sa=34,$a=14,za=22,ge={silent_hill_test:[308,194,864,290]},Oa="Build-date: 2016-11-22 17:54:59",La=["så stille som muligt","BEDRE, start med at klippe hér!!!!","Bedre _ træder et trin og beholder den ene fod på jorden for at adskille dem","tænk på bidsk hund, skoen siger lidt klonk bedre med gummilyd","går lidt hurtigere, bedre"],qt={build_date:()=>i("p",{class:"gf-typed"},Oa),sound_notes:()=>i("dl",{class:"gf-notes"},La.map((e,t)=>i("div",{},i("dt",{lang:"da"},e),i("dd",{},l(`files.note.${t+1}`)))))},Ma={cut:[380,226,190],checked:[360,230,200],detail:[300,260,200]};re("files",zt);var B=()=>document.getElementById("page"),Ae=new Map,y=null,A={},Z={},fe=null,Lt="",Mt="",P=0,Dt=e=>{let t=i("span",{class:"gf-play"});return t.innerHTML='<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M6 4.500 15.500 10 6 15.500z" fill="currentColor"/></svg>',t.append(...[e].flat()),t},je=({w:e,h:t})=>Math.max(e,t)<Rt;function Pt(e,t,a=!1){let{src:n,small:o,w:r,h:s,narrow:f}=$(e);return i("img",{loading:a?"eager":"lazy",src:o,srcset:f<r?`${o} ${f}w, ${n} ${r}w`:void 0,sizes:f<r?t:void 0,alt:e.from||e.label?S(e.label||e.from):"",width:r,height:s,decoding:"async",class:je(e)||e.file===`${ka}-1`?"dots":""})}var X=({seconds:e})=>`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`;function Tt(e,t){let a=i("video",{src:He(e.film),muted:!0,controls:!0,tabIndex:0,preload:"auto",onerror:t});return a.playsInline=!0,e.at&&a.addEventListener("loadedmetadata",()=>a.currentTime=e.at,{once:!0}),a}function Ee({message:e}){if(!e)return"";let{id:t,who:a,ts:n,place:o,text:r}=e,s=te()>0&&!/[а-яё]/i.test(r);return i("div",{class:"gf-said"},Je({name:a,messageId:t,shown:xe(a),when:Fe(n),place:Ye(o),marks:s&&i("span",{class:"at"},l("moments.original")),body:i("div",{class:"body original","data-raw":"",lang:s?"en":void 0},Qe(r,{})),acts:i("a",{href:`#view=messages&at=${t}`,class:"plain"},l("out.around"))}))}var Ta=([e,t])=>i("a",{href:`#view=flow&find=${e}`,class:"plain",onclick:a=>A.finds?.at.has(e)&&!a.ctrlKey&&!a.metaKey&&!a.shiftKey&&(a.preventDefault(),A.pick(e))},x(t)),Wt=({link:e,message:t,text:a})=>t?i("a",{href:`#view=messages&at=${t}`,class:"plain"},x(a)):i("span",{class:"gf-out"},qe(e,x(a))),Aa=/\d{1,2} [A-Z][a-z]+ \d{4}/,At=({text:e})=>Date.parse(`${e[0].match(Aa)?.[0]} UTC`)||1/0,Ba=({links:e})=>i("p",{class:"gf-origin"},i("b",{},l("files.origin"))," ",e.length>0?Wt(e.reduce((t,a)=>At(a)<At(t)?a:t)):l("files.origin.check")),Ca=e=>e?.replace(/^\*\*(.+?)\*\*\s+.*?(?=Frame of the game,|Кадр из игры,|Billede fra spillet,)/s,"$1 ").replaceAll("**",""),me=e=>e.pictures.flatMap(t=>{let a=t.from?.map(Ca);return(t.parts||[t]).map(n=>({...n,from:a,by:n.label||a}))}).concat(et(e.id)),Gt=e=>me(e).map(t=>({...$(t),name:t.label?S(t.label):v(e),about:S(t.from)})),ja={"button_panel-1":{y:[.5]},"clocks-1":{x:[1/3,2/3],y:[.5]},"strokes_wall-1":{x:[],y:[.465,.738]},"number_tubes-1":{x:[],y:[.62]},"br_m_logos-1":{x:[.25,.5,.75],order:[0,2,1,3]},"z616-large":{x:[.375,.625],order:[0,2,1]},"picture_sound_plays-1":{x:[.475]},"huddle_tank_roof-1":{x:[.575]},"two_windows_03-1":{x:[.495]}};function Nt(e,t){return a=>{let n=Gt(e),o=a.currentTarget.querySelector("img"),r=W(e);if(r?.src&&t===r.file)return U([{...$(r),name:v(e)},...n],0,i);if(!e.pictures.find(T=>T.file===t)?.parts||!a.detail||!o.naturalWidth){let T=me(e).findIndex(ee=>ee.file===t);return U(n,Math.max(0,T),i)}let{x:f=[.5],y:d=[],order:h}=ja[t]||{},{clientWidth:c,clientHeight:b,naturalWidth:M,naturalHeight:H}=o,u=(getComputedStyle(o).objectFit==="cover"?Math.max:Math.min)(c/M,b/H),k=(T,ee,O)=>T.filter(j=>ee>=(j-.5)*O*u).length,R=k(f,a.offsetX-c/2,M),q=k(d,a.offsetY-b/2,H)*(f.length+1)+R;U(n,h?.[q]??q,i)}}function Bt(e){let t=e.finds.map(([c])=>A.finds?.at.get(c)).filter(Boolean),a=Gt(e),n=me(e),o=(c,b)=>i("figure",{class:"side-shot"},i("button",{type:"button","aria-label":l("moments.enlarge",{name:S(c.by)}),style:`width: ${Math.round(Math.min(c.w*(je(c)?1.5:1),460*c.w/c.h))+12}px`,onclick:()=>U(a,b,i)},Pt(c,"(max-width: 860px) 94vw, 560px",!b)),i("figcaption",{class:"note"},x(c.by))),r=(c,b)=>b&&[i("h3",{},l(c)),i("p",{},x(b))],s=e.clip?0:1,f=i("p",{class:"gf-mark"},i("b",{},l(`files.mark.${e.mark}`))," ",l(`files.mark.${e.mark}.about`)),[d,h]=[-1,1].map(c=>y.list[y.list.indexOf(e)+c]);return Ne({back:[l("view.files"),()=>E(e.id)],title:v(e),prev:[l("files.before.one"),d&&v(d),d&&(()=>E(d.id+he))],next:[l("files.after.one"),h&&v(h),h&&(()=>E(h.id+he))],close:()=>E(e.id),label:l("files.close")},i("div",{class:"side-top"},i("h2",{id:"side-title",tabIndex:-1},x(e.title)),i("p",{},i("b",{},l(`files.shelf.${e.shelf}`)),e.platform.length>0&&i("span",{},e.platform.map(c=>c===va?w(l("files.before")):De(c)).join(", ").replace(/^pc\b/,"Pc")))),n.slice(0,s).map(o),Ba(e),e.question&&i("p",{class:"gf-question"},x(e.question)),i("p",{class:"side-lead"},x(e.short)),e.clip?.from&&i("p",{class:"note"},x(e.clip.from)),r("files.in",e.in_files),e.mark!==Ot&&f,r("files.restored",e.restored),e.mark===Ot&&f,n.length>s&&i("div",{class:"gf-more"},n.slice(s).map((c,b)=>o(c,b+s))),e.message&&[i("h3",{},l("moments.chat")),Ee(e)],e.finds.length>0&&[i("h3",{},l("moments.finds")),t.length?i("div",{class:"rows"},t.map(c=>Pe(c,{pick:A.pick}))):i("p",{class:"side-out"},e.finds.map(Ta))],e.links.length>0&&[i("h3",{},l("moments.proof")),i("div",{class:"side-out"},e.links.map(Wt))],e.by.length>0&&i("p",{class:"side-who"},i("b",{},l("moments.by"))," ",i("span",{"data-raw":""},e.by.map(c=>w(xe(c))).join(", "))))}var Ea=e=>`#view=files${e?`&item=${e}`:""}`,z=(e,t,...a)=>i("a",{...t,href:Ea(e),onclick:n=>Ue(n)&&(n.preventDefault(),E(e))},...a),J=e=>e===C[0]?"":e;function E(e){let{one:t,side:a}=y,n=Kt(e);return Ae.set(y.at,B().scrollTop),A.turn(e),G("files",{at:e}).then(()=>{let o=n.side&&!a,r=a&&!n.side&&n.one===t;n.side?B().querySelector("#side-title")?.focus({preventScroll:!0}):r&&B().querySelector(".gf-read")?.focus({preventScroll:!0}),n.wall||B().scrollTo({top:n.side?$t():0,behavior:(o||r)&&!K()?"smooth":"instant"})})}function Kt(e){let[t,a]=e.split("."),{entries:n}=y,o=n.find(({id:d})=>d===t),r=t===Q,s=o?.shelf||[t,a].find(d=>C.includes(d))||C[0],f=n.filter(d=>d.shelf===s);return{shelf:s,list:f,wall:r,named:!!o,one:r?null:o||f[0],side:!!o&&`.${a}`===he,known:!e||!!o||r||C.includes(t)}}var Ut=(e,t)=>[!t&&e.shelf===C[0]&&ya.includes(F(e)?.kind)&&w(l(`files.shown.${F(e).kind}`)),e.mark!=="proven"&&w(l(`files.mark.${e.mark}`))].filter(Boolean),Ia=(e,t)=>t&&S(t.place)!==v(e)&&w(l("files.place",{place:S(t.place)})),Ie=(e,t,a,[n,o,r,s])=>i("img",{src:e,width:t,height:a,alt:"",loading:"lazy",style:`width: ${t/r*100}%; left: ${-n/r*100}%; top: ${-o/s*100}%`});function Fa(e,t,a,n){let[o,r,s="#ffffff"]=a.now.play||[a.now.thing.box[0]+.05,a.now.thing.box[1]+.5];return i("button",{type:"button",class:`gf-film${/^#f/.test(s)?" lit":""}`,"data-keep":"film","aria-label":l("files.clip",{n:X(e.clip)}),style:`left: ${o*100}%; --ty: ${r*100}%; top: ${r*100}%; color: ${s}`,onclick:n},i("i",{"aria-hidden":"true"}),i("span",{},l("files.play",{n:X(e.clip)}),S(t.label)&&i("small",{},x(t.label))))}function Ha(e,t,a,n){let{thing:o,front:r,now:s}=a;if(s.thing.still){let f=t.still&&te()>0&&t.still.in==="gamefiles"&&e.pictures.find(({file:d,ru:h})=>h&&d===t.still.name);t.still?o.append(i("button",{type:"button","data-keep":"still","aria-label":l("moments.enlarge",{name:v(e)}),onclick:Nt(e,t.still.name)},i("img",{src:f?$(f).src:st(t.still),alt:"",decoding:"async",onload:({target:d})=>d.naturalWidth<Rt&&d.classList.add("dots")}))):e.message&&(o.classList.add("says"),o.append(Ee(e)))}e.clip&&r.append(Fa(e,t,a,n))}function Ra(e,t,a){let n=Z[e.id],o=W(e),s=["morse_terminal","watch","bunker_mod","bunker_screens","button_panel","hay_second","haha_door"].includes(e.id)&&o?{...n,still:{in:o.src?"flow":"gamefiles",name:o.file,w:o.w,h:o.h}}:n;fe??=dt();let f=()=>fe.show(s,e.id,t,h=>Ha(e,s,h,a)).catch(()=>{}),d=t?null:ct(s).words.ink;return f(),B().style.setProperty("--sc-ink",d||"var(--ink)"),fe.host}function Be(e){if(["watch","bunker_mod","bunker_screens"].includes(e.id))return W(e)||e.clip.still;let t={counter_23:"counter_23-1b",lamps_depth:"lamps_depth-3",acorn43_objects:"acorn43_objects-4"}[e.id];return t&&(e.pictures.find(a=>a.file===t)||me(e).find(a=>a.file===t))||e.clip.still}function Ct(e,t,a,n){if(t==="place"&&Z[e.id])return Ra(e,a,n);B().style.removeProperty("--sc-ink");let o=W(e),r=qt[e.id],s=ge[e.id];if(e.clip)return i("button",{type:"button",class:"ct-still","data-keep":"still","aria-label":l("files.clip",{n:X(e.clip)}),onclick:n},i("img",{src:$(Be(e)).src,alt:"",decoding:"async"}),Dt(w(l("files.play",{n:X(e.clip)}))));if(r)return i("div",{class:"gf-own live"},r());if(!o)return e.message||S(e.in_files)?i("div",{class:"gf-own says"},S(e.in_files)&&i("p",{class:"gf-word"},x(e.in_files)),e.message&&Ee(e)):"";let{src:f,w:d,h}=$(F(e)),c={type:"button",class:"ct-still","data-keep":"still","aria-label":l("moments.enlarge",{name:v(e)}),onclick:Nt(e,o.file)};return s?i("button",{...c,class:"ct-still"},i("span",{class:"gf-crop",style:`aspect-ratio: ${s[2]} / ${s[3]}`},Ie(f,d,h,s))):i("button",c,i("img",{src:f,width:d,height:h,alt:"",class:je({w:d,h})?"dots":""}))}var qa=e=>{let t=Math.max(...e.split(/[\s.]/).map(a=>a.length));return`${e.length>Sa?" gf-long":""}${t>za?" gf-longest-word":t>$a?" gf-long-word":""}`};function Da(e){let t=[...Ut(e),Ia(e,Z[e.id])].filter(Boolean);return e.id==="morse_terminal"&&t.splice(0,t.length,["The lamp texture from the game files (MORSE_LightsRGB).","Текстура ламп из файлов игры (MORSE_LightsRGB).","Lampernes tekstur fra spillets filer (MORSE_LightsRGB)."][te()]),i("article",{class:`gf-words${qa(v(e))}`,id:`file-${e.id}`,"data-item":e.id},i("h3",{},x(e.title)),i("p",{},x(e.short)),t.length>0&&i("p",{class:"gf-sure"},t.join(" · ")),i("p",{class:"ct-acts"},z(e.id+he,{class:"button gf-read","data-keep":"read"},l("files.read")),e.clip&&i("button",{type:"button",class:"ct-full","data-key":"full","data-keep":"full",onclick:St},l("film.full"))))}function Pa({one:e,list:t,shelf:a}){let n=t.indexOf(e),o=(r,s,f)=>{let d=t[(n+r+t.length)%t.length];return z(d.id,{class:"gf-step","data-keep":`step-${f}`,"aria-label":`${w(l(s))}: ${v(d)}`,title:v(d)},We(f))};return i("nav",{class:"gf-turn","aria-label":l("files.others")},o(-1,"files.before.one","left"),i("span",{class:"gf-at","aria-live":"polite"},l("files.at",{n:n+1,all:t.length})),o(1,"files.after.one","right"),z(`${Q}.${a}`,{class:"gf-all","data-keep":"all"},l("files.all",{n:ae(t.length)})))}var Vt=({shelf:e,wall:t})=>i("nav",{class:"gf-band","aria-label":l("files.shelves")},C.map(a=>z(t?`${Q}.${a}`:J(a),{"data-to":a,"data-keep":`shelf-${a}`,"aria-current":a===e?"true":null},l(`files.shelf.${a}`),i("small",{},String(y.entries.filter(n=>n.shelf===a).length))))),Wa=e=>i("header",{class:"gf-head"},i("h2",{id:"page-title",tabIndex:-1},l("view.files")),Vt(e));function Ga(e){let t=e.querySelector(".gf-band"),a=t?.querySelector("[aria-current]");a&&(t.scrollLeft=a.offsetLeft-t.offsetLeft-60)}var Na={id:"",clip:null},ue=({id:e,title:t})=>S(Me[e]||t),Te=e=>t=>z(t.id,{class:"ct-tape","data-keep":`tape-${t.id}`,"aria-current":t===e.one?"true":null,"aria-label":v(t),title:v(t)},i("span",{},ue(t))),Ka={cut:"shelf_cut",checked:"shelf_checked",detail:"shelf_detail"},jt=(e,t,a,n)=>z(e,{class:`ct-tape ${t}`,"data-keep":`tape-${e||"cut"}`,title:a,"aria-label":a,...n},i("span",{},S(Me[t==="head"?Ka[e||C[0]]:"shelf_all"]))),Ua=e=>{let t=w(x(e.short));return e.id==="weapons"&&t.includes(":")?t.slice(t.indexOf(":")+1).split(",").slice(0,2).join(",").trim():t},Et=({list:e})=>i("div",{class:`ct-grid${e.length<=28?" few":e.length>48?" many":""}`},e.map((t,a)=>{let n=F(t),o=ge[t.id];return z(t.id,{class:"ct-shot","data-file":t.id,"data-number":a+1,"aria-label":v(t),"data-keep":`file-${t.id}`,title:v(t)},i("span",{class:"ct-pic"},o?i("span",{class:"gf-crop",style:`aspect-ratio: ${o[2]} / ${o[3]}`},Ie($(n).src,n.w,n.h,o)):n&&i("img",{src:$(n).small,alt:"",loading:"lazy",decoding:"async"}),!n&&i("span",{class:"ct-says","aria-hidden":"true"},Ua(t)),t.clip&&i("i",{"aria-hidden":"true"})),i("b",{},ue(t)))})),It=({shelf:e,list:t,one:a,named:n})=>i("nav",{class:"ct-menu","aria-label":l(n?"files.others":"files.shelves")},n?t.map(o=>z(o.id,{"data-keep":`menu-${o.id}`,"aria-current":o===a?"true":null},i("span",{},ue(o)),i("small",{},o.clip?X(o.clip):""))):C.map(o=>z(J(o),{"data-keep":`shelf-${o}`,"aria-current":o===e?"true":null},i("span",{},l(`files.shelf.${o}`)),i("small",{},String(y.entries.filter(r=>r.shelf===o).length)))));function Va(e){let{one:t,list:a,shelf:n}=e,o=a.indexOf(t),r=l("files.all",{n:ae(a.length)});Lt!==n&&(P=0);let s=Mt===t.id?null:o;Lt=n,Mt=t.id;let f=u=>(s!==null&&(s<P||s>=P+u)&&(P=Math.floor(s/u)*u),s=null,P),d=u=>{let k=a.length-f(u)-u;return i("button",{type:"button",class:"ct-tape rest","data-keep":"tapes-rest",onclick:()=>(P=k>0?P+u:0,G("files"))},i("span",{},k>0?l("lines.side",{n:k}):l("film.tapes.first")))},h=i("div",{class:"ct-words"},i("h2",{id:"page-title",tabIndex:-1,class:"vh"},l("view.files")),Da(t)),c=i("div",{class:"ct-shelves"},Vt(e),z(`${Q}.${n}`,{class:"gf-all","data-keep":"all"},r)),b=C.map(u=>jt(J(u),"head",w(l(`files.shelf.${u}`)),{"aria-current":u===n?"true":null})),[M,H]=(Z[t.id]?.dark.phone.ratio||"390/300").split("/").map(Number);if(ze()){let{named:u,side:k}=e,R=J(n),_=(O,j)=>u&&[w(l(j)),()=>E(a[(o+O+a.length)%a.length].id)],q=i("div",{class:"ct-words ct-about"},i("h2",{id:"page-title",tabIndex:-1},l(`files.shelf.${n}`)),i("p",{},l(`files.shelf.${n}.about`)),Ze()!=="place"&&It(e)),T=It(e);return u&&requestAnimationFrame(()=>T.querySelector("[aria-current]")?.scrollIntoView({block:"nearest"})),Le({shelvesList:!u&&C,shelfView:O=>{let j=y.entries.filter(be=>be.shelf===O);return{grid:Et({list:j}),tapes:j.map(Te({one:null})),heading:l(`files.shelf.${O}`),text:l(`files.shelf.${O}.about`),more:()=>z(J(O),{class:"ct-tape rest"},i("span",{},l("files.all",{n:ae(j.length)})))}},shelf:n,one:u?t:Na,still:u&&t.clip&&$(Be(t)).src,face:(O,j,be)=>u?Ct(t,"office",j,be):Et(e),player:O=>Tt(t.clip,O),words:u?k?i("div",{class:"ct-words ct-more"},Bt(t)):h:q,menu:T,tapes:a.map(Te(u?e:{...e,one:null})),start:f,rest:d,name:u?ue(t):l("film.none"),help:l(u?"files.nofilm":"files.choose"),count:u?l("files.at",{n:o+1,all:a.length}):String(a.length),back:k?[()=>E(t.id),l("add.back")]:u?[()=>E(R),l("files.back")]:["#view=more",l("view.more")],prev:_(-1,"files.before.one"),next:_(1,"files.after.one")},B())}return Le({one:t,still:t.clip&&$(Be(t)).src,band:M/H,face:(u,k,R)=>Ct(t,u,k,R),player:u=>Tt(t.clip,u),words:h,shelves:c,heads:b,all:jt(`${Q}.${n}`,"all",w(r)),turn:()=>Pa(e),tapes:a.map(Te(e)),start:f,rest:d,leaf:Bt(t)},B())}var Ft=ne();Re(()=>{Ft!==ne()&&(Ft=ne(),fe?.host.isConnected&&G("files"))});var Ht={android_changes:2},F=e=>{let{id:t}=e,a=W(e);return qt[t]?void 0:a?.parts?.[Ht[t]]?{...a,...a.parts[Ht[t]],from:a.from}:a},Ya=[1.3,1.15,1.05],Ce=(e,t)=>{let a=F(e),n=ge[e.id];return n?n[2]/n[3]:a?Math.max(Ya[t],Math.min(3.4,a.w/a.h)):1.6};function Ja(e,t){let a=F(e),n=Ut(e),o=ge[e.id],r=i("article",{class:`gf-one gf-tile${t?"":" big"}${a?"":" told"}`,id:`file-${e.id}`,"data-item":e.id},a&&i("div",{class:`gf-pic kind-${a.kind}${o?" gf-crop":xa.includes(a.kind)?" whole":""}`},o?Ie($(a).src,a.w,a.h,o):Pt(a,`(max-width: 860px) 94vw, ${t&&Ce(e,t)<2?420:900}px`),e.clip&&Dt(l("files.seconds",{n:e.clip.seconds}))),i("div",{class:"gf-say"},i("h4",{},z(e.id,{class:"gf-link","data-keep":`file-${e.id}`},x(e.title))),(!t||!a)&&i("p",{},x(e.short)),n.length>0&&i("p",{class:"gf-sure"},n.join(" · "))));return r.style.setProperty("--a",Ce(e,t).toFixed(3)),r}var Qa=(e,t,a,n)=>Xa(Ge(e,o=>Ce(o,n),t,a,_a)).map(o=>i("div",{class:`gf-row${n?"":" of-big"}${o.length%2?" odd":""}`},o.map(r=>Ja(r,n)))),Xa=e=>e.reduce((t,a)=>a.length===1&&t.length?(t.at(-1).push(...a),t):[...t,a],[]);function Za(e){let{shelf:t,list:a}=e,n=B().clientWidth-(ie()?28:2*Math.max(20,Math.min(32,innerWidth*.0165))),o=[3,2,1].map(s=>a.filter(f=>f.weight===s&&F(f))),r=a.filter(s=>!F(s));return r.length&&o[2].push(...r),i("div",{class:"gf-wall"},Wa(e),i("section",{class:`gf-shelf of-${t}`,"data-shelf":t,"aria-label":l(`files.shelf.${t}`)},i("p",{class:"gf-about"},l(`files.shelf.${t}.about`)),o.map((s,f)=>s.length>0&&Qa(s,n,Ma[t][f]*(n<1240?.84:1),f))))}document.addEventListener("keydown",e=>{let t={ArrowLeft:"left",ArrowRight:"right"}[e.key],a=document.querySelector("#page .rm");if(!t||!a||!a.checkVisibility()||e.ctrlKey||e.metaKey||e.altKey||document.querySelector("dialog[open]")||e.target.closest?.("input, textarea, select, video, [role=tablist]"))return;e.preventDefault();let n=y.list[(y.list.indexOf(y.one)+(t==="left"?-1:1)+y.list.length)%y.list.length];E(n.id)});async function Ki({at:e="",...t}){A=t.finds?t:{...A,...t};let[a,n]=await Promise.all([Xe().catch(()=>null),lt().catch(()=>({}))]);if(!a)return i("div",{class:"gf-lost"},i("h2",{id:"page-title",tabIndex:-1},l("view.files")),i("div",{class:"trouble",role:"status"},i("p",{},l("files.off")),i("button",{type:"button",onclick:()=>G("files",{at:e})},l("error.again"))));Z=n,y={entries:a};let o=Kt(e),r=A.at!==e;o.known||A.unknown?.(),y={entries:a,at:e,...o},A.at=e;let s=ze();s&&o.wall&&(o.one=o.list[0]);let f=o.wall&&!s?Za(o):Va(o);return!o.wall||s?f:(Ve(f,()=>G("files",{at:y.at})),setTimeout(()=>Ga(f)),r&&setTimeout(()=>f.isConnected&&(B().scrollTop=Ae.get(e)||0,Ae.delete(e))),Ke(f,null))}export{Ki as files};
