import{_30_b as X,_30_c as A,_30_d as B}from"./app-5b53030f.js";import{_31_a as V,_31_b as F,_31_c as J,_31_d as T,_31_f as Q,_31_g as U}from"./app-5b53030f.js";import{_14_E as O,_14_R as et,_14_Sa as it,_14_Ta as ot,_14_q as K,_14_r as W,_14_t as at}from"./app-5b53030f.js";import{_15_a as G}from"./app-5b53030f.js";import{_3_s as e}from"./app-5b53030f.js";import{_53_e as Y,_53_f as Z,_53_j as tt,_53_l as P,_53_n as $,_53_p as f,_53_t as q}from"./shared-5b53030f.js";import{_8_F as _,_8_u as C,_8_w as I}from"./app-5b53030f.js";import{_4_D as z,_4_F as j,_4_h as E,_4_q as v,_4_s as y,_4_x as x}from"./app-5b53030f.js";import{_7_g as N}from"./app-5b53030f.js";var nt=`@layer parts{/* Messages: the map of the chat, the list, one conversation. The colours of the dots are the same on the map, in the list and on the buttons. talkbook.js puts these rules on. */\r
:root { --tk-answer: #0d5f33; --tk-refuted: #5f2a8c; --tk-main: #10181a; --tk-plain: #4d5e61; --tk-rim: #e6ebe9; }\r
:root[data-theme=dark] { --tk-answer: #5fdc97; --tk-refuted: #c9a4f5; --tk-main: #f6faf7; --tk-plain: #7f9396; --tk-rim: #0d1214; }\r
body[data-view=messages] #page { background: none; }\r
.sheet-page.page-messages { display: block; max-width: none; min-height: 100%; padding: 0; }\r
.msgs { display: block; }\r
[data-tone] { --c: transparent; }\r
[data-tone=answer] { --c: #4ecb87; }\r
[data-tone=refuted] { --c: #bd96ee; }\r
\r
/* the pages without a ground of their own stand on the plain page */\r
.msgs:is(.view-all, .view-pictures, .view-q, .view-map) { display: grid; align-content: start; gap: var(--s4); min-height: var(--page-high, calc(100dvh - var(--top) - var(--foot, 0px))); padding: 0 var(--pad) var(--s7); background: var(--page); }\r
.msgs:is(.view-all, .view-pictures, .view-q, .view-map) > .tk-top { margin: 0 calc(-1 * var(--pad)); }\r
.msgs > .talk-wait, .tk-said { max-width: 60rem; }\r
.tk-said.ways { display: flex; flex-wrap: wrap; gap: 4px 20px; margin-block: 4px -8px; }\r
.msgs:is(.view-chart, .view-list, .view-message) > .talk-wait { padding: var(--s5) var(--pad); color: var(--ink); }\r
\r
/* the head: name, views, search */\r
.tk-top { container: tk-top / inline-size; position: relative; z-index: 6; display: flex; align-items: center; gap: clamp(14px, 2vw, 40px); min-height: 56px; padding: var(--above) var(--pad) 0; background: var(--page); }\r
.sheet-page .tk-top > h2 { flex: none; font: var(--page-name); white-space: nowrap; }\r
.tk-top > .quiet { flex: none; }\r
.talk-tabs { display: flex; flex: none; align-self: stretch; border: 0; }\r
.msgs .talk-tabs [role=tab] { position: relative; min-height: 44px; padding: 0 clamp(8px, 0.8vw, 14px); border: 0; border-radius: 0; background: none; color: var(--soft); font-size: clamp(var(--px15, 15px), 1.12vw, var(--px17, 17px)); font-weight: 650; white-space: nowrap; box-shadow: none; }\r
.msgs .talk-tabs [role=tab]:is(:hover:where(:not([data-selection])), [aria-selected=true]) { color: var(--ink); }\r
.msgs .talk-tabs [aria-selected=true]::after { content: ''; position: absolute; left: clamp(8px, 0.8vw, 14px); right: clamp(8px, 0.8vw, 14px); bottom: 0; height: 4px; background: var(--red); }\r
.tk-find { display: flex; gap: 6px; margin-left: auto; flex: 0 1000 300px; min-width: 150px; }\r
.tk-top .tk-order { margin-left: auto; }\r
.tk-order + .tk-find { margin-left: 0; }\r
.tk-find input { min-width: 0; height: 38px; }\r
.tk-find button { flex: none; }\r
.has-side .tk-find button { display: none; }\r
.tk-bar { position: relative; z-index: 5; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 18px; padding: 10px var(--pad) 12px; background: var(--page); box-shadow: 0 6px 18px var(--fall); }\r
\r
/* one even row: sign, word, number. The sign is the dot of the map. */\r
.tk-key { display: flex; flex-wrap: wrap; gap: 7px; }\r
.tk-key button { display: flex; align-items: center; gap: 8px; min-height: 36px; padding: 0 12px 0 9px; border: 0; background: var(--page2); font-weight: 600; font-size: clamp(var(--px14, 14px), 1vw, var(--px15, 15px)); white-space: nowrap; }\r
\r
.tk-key button[aria-pressed=true] { background: var(--ink); color: var(--page); }\r
.tk-key button > span { width: 18px; height: 18px; display: grid; place-items: center; flex: none; }\r
.tk-key b { margin-left: 3px; font-weight: 600; color: var(--soft); font-variant-numeric: tabular-nums; }\r
.tk-key [aria-pressed=true] b { color: inherit; }\r
.tk-key button:disabled { opacity: 0.5; cursor: default; }\r
.tk-key i { width: 13px; height: 13px; border-radius: 50%; background: var(--tk-plain); }\r
.tk-key i[data-tone=plain] { width: 8px; height: 8px; }\r
.tk-key i[data-tone=main] { background: var(--tk-main); }\r
.tk-key i[data-tone=answer] { background: var(--tk-answer); }\r
.tk-key i[data-tone=refuted] { background: var(--tk-refuted); }\r
.tk-key [aria-pressed=true] i { box-shadow: 0 0 0 3px var(--tk-rim); }\r
\r
/* a subject on its own material */\r
[data-ground] { --hb: #12181a; --hc: #f3f6f3; }\r
[data-ground=printer] { --hb: #dfe2da; --hc: #14191a; }\r
[data-ground=website] { --hb: #e8eae6; --hc: #14191a; }\r
:is([data-ground=terminal41], [data-ground=shutdown]) { --hb: #0a1210; --hc: #dff0e6; }\r
[data-ground=trailer] { --hb: #123032; }\r
[data-ground=android] { --hb: #322f30; }\r
.msgs .tk-tile { position: relative; isolation: isolate; overflow: hidden; display: flex; align-items: center; min-width: 0; min-height: 0; padding: 0; border: 0; border-radius: 0; background: var(--hb); color: var(--hc); box-shadow: var(--shade); text-align: left; }\r
.tk-tile .soil::after { left: 45%; font-size: var(--px11, 11px); line-height: 1.2; }\r
.tk-tile > span { display: flex; align-items: center; gap: 8px; max-width: 100%; min-width: 0; height: 100%; padding: 0 20px 0 10px; background: linear-gradient(90deg, var(--hb) calc(100% - 30px), transparent); }\r
.tk-tile b { min-width: 0; font: 750 clamp(18px, 1.42vw, 27px)/1.02 var(--head); }\r
.tk-tile small { flex: none; padding-top: 3px; font: 600 var(--px13, 13px)/1 var(--sans); font-variant-numeric: tabular-nums; }\r
.tk-tile:not(:disabled):hover:where(:not([data-selection])) b { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.14em; }\r
.tk-tile:disabled { opacity: 1; cursor: default; }\r
.tk-tile[aria-pressed=true] { outline: 3px solid var(--red); outline-offset: -3px; }\r
.tk-tile:is([data-ground=cards], [data-ground=bunker], [data-ground=transmission]) b { font-size: clamp(var(--px16, 16px), 1.2vw, 23px); }\r
\r
/* the map */\r
.tk-map { display: grid; grid-template-rows: auto auto minmax(0, 1fr); min-width: 0; height: var(--page-high, calc(100dvh - var(--top))); }\r
.tk-field { position: relative; min-width: 0; min-height: 0; overflow: hidden auto; scrollbar-width: thin; scrollbar-color: var(--page3) transparent; }\r
.tk-inner { position: relative; }\r
.tk-canvas { display: block; position: absolute; left: 0; top: 0; }\r
\r
.tk-right { margin-left: auto; display: flex; align-items: center; gap: 12px; }\r
.tk-right label { display: flex; align-items: center; gap: 9px; cursor: pointer; font-size: var(--px15, 15px); font-weight: 600; white-space: nowrap; }\r
.msgs .tk-play { display: grid; place-items: center; width: 36px; height: 36px; min-height: 0; padding: 0; border: 0; border-radius: 50%; background: var(--ink); color: var(--page); }\r
\r
.tk-play span { display: grid; }\r
.tk-field .tk-tile { position: absolute; }\r
.tk-field .tk-part b { font-size: clamp(var(--px17, 17px), 1.15vw, 21px); }\r
.msgs .tk-of { border-right: 5px solid var(--state); background: var(--page); color: var(--ink); }\r
.tk-of img { width: clamp(56px, 4.4vw, 76px); height: 100%; object-fit: cover; object-position: 50% 0; flex: none; }\r
.tk-of > span { flex: 1; justify-content: space-between; padding: 0 10px 0 11px; background: none; }\r
.tk-of b { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden; font: 650 clamp(var(--px13, 13px), 0.98vw, var(--px14_5, 14.5px))/1.2 var(--sans); overflow-wrap: anywhere; }\r
.tk-of.tall { flex-direction: column; align-items: stretch; }\r
.tk-of.tall img { width: 100%; height: auto; flex: 1; min-height: 0; object-position: 50% 40%; }\r
.tk-of.tall > span { flex: none; height: auto; min-height: 44px; padding-block: 7px; }\r
.tk-year, .msgs button.tk-year { position: absolute; min-height: 0; padding: 3px 6px; border: 0; border-radius: 3px; background: none; color: var(--ink); font: 750 clamp(19px, 1.2vw, 22px)/1 var(--head); text-align: left; }\r
.msgs button.tk-year { min-height: 32px; padding: 0 3px; margin-left: 3px; }\r
\r
.tk-event { position: absolute; padding: 2px 6px; border-radius: 0 3px 3px 0; background: var(--page); color: var(--ink); font-size: var(--px13, 13px); font-weight: 600; line-height: 1.3; white-space: nowrap; }\r
.tk-event.end { border-radius: 3px 0 0 3px; }\r
.tk-mark { position: absolute; width: 1px; background: color-mix(in srgb, var(--ink) 30%, transparent); pointer-events: none; }\r
.tk-ring { position: absolute; z-index: 5; width: 24px; height: 24px; margin: -12px; border: 3px solid var(--red); border-radius: 50%; pointer-events: none; }\r
.tk-tip { position: absolute; z-index: 6; width: 250px; background: var(--note); color: var(--paper-ink); box-shadow: var(--deep); pointer-events: none; }\r
.tk-tip img { display: block; width: 100%; height: 130px; object-fit: cover; object-position: 50% 20%; }\r
.tk-tip p { padding: 8px 11px 10px; border-top: 4px solid var(--c); }\r
.tk-tip b { display: block; font-weight: 650; line-height: 1.25; }\r
.tk-tip small { display: block; margin-top: 2px; font-size: var(--px13, 13px); color: var(--paper-soft); }\r
.tk-now { position: absolute; z-index: 6; width: 3px; margin-left: -1.5px; background: var(--red); pointer-events: none; }\r
.tk-now::before { content: ''; position: absolute; left: -7px; top: -8px; width: 17px; height: 17px; border-radius: 50%; background: var(--red); }\r
.tk-now b { position: absolute; left: 14px; top: -14px; padding: 3px 9px; border-radius: 3px; background: var(--red); color: var(--on); font: 750 21px/1.1 var(--head); white-space: nowrap; }\r
.tk-now.end b { left: auto; right: 16px; }\r
\r
/* the chosen conversation: the map goes dark, its relatives come up into the light */\r
.msgs .tk-off { position: absolute; inset: 0; z-index: 2; width: 100%; height: 100%; padding: 0; border: 0; border-radius: 0; background: var(--dim); cursor: default; }\r
.tk-lift { position: absolute; inset: 0; z-index: 3; pointer-events: none; }\r
.msgs .tk-up { position: absolute; z-index: 2; display: block; padding: 0; border: 0; border-radius: 0; background: var(--note); color: var(--paper-ink); box-shadow: var(--deep); text-align: left; pointer-events: auto; white-space: normal; }\r
.tk-up.now { outline: 3px solid var(--thread); outline-offset: 4px; }\r
\r
.tk-up:not(.now):hover:where(:not([data-selection])) .tk-tag b { text-decoration: underline; }\r
.tk-up .tk-pic { overflow: hidden; border: 4px solid var(--note); border-bottom: 0; background: #0c1011; }\r
.tk-up .tk-pic img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 0; }\r
.tk-up .tk-tag { padding: 7px 9px 9px; border-top: 4px solid var(--c); }\r
.tk-up .tk-tag b { display: block; font: 650 clamp(var(--px13_5, 13.5px), 0.98vw, var(--px14_5, 14.5px))/1.24 var(--sans); overflow-wrap: anywhere; }\r
.tk-up .tk-tag small { display: block; margin-top: 3px; font-size: var(--px13, 13px); line-height: 1.3; color: var(--paper-soft); }\r
.tk-up.now .tk-tag { padding: 11px 13px 12px; }\r
.tk-up.now .tk-tag b { font: 750 clamp(25px, 1.9vw, 30px)/1 var(--head); }\r
.tk-word { padding: 8px 10px 9px; background: var(--chat); color: var(--ink); font-size: var(--px13_5, 13.5px); line-height: 1.32; overflow-wrap: anywhere; }\r
.tk-word b { display: block; }\r
.tk-up.now .tk-word { padding: 12px 14px; font-size: var(--px16, 16px); }\r
.ropes .string { stroke: var(--threadlight); stroke-width: 1.5; }\r
.tk-lift .ropes { z-index: 1; }\r
.tk-lift .pin { z-index: 3; }\r
.pin.low { width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px; }\r
\r
/* the panel */\r
.msgs .side-sheet > h3 { font: 750 var(--t5)/1.05 var(--head); }\r
.tk-side-name { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 0 20px; align-items: start; }\r
.tk-side-shot { max-width: clamp(130px, 11vw, 210px); max-height: 170px; border: 5px solid var(--note); background: #0b0e0f; box-shadow: var(--deep); }\r
.side-top p .tk-kind[data-tone=answer] { color: var(--tk-answer); }\r
.side-top p .tk-kind[data-tone=refuted] { color: var(--tk-refuted); }\r
.side-lead p { margin: 0; font-weight: 550; }\r
.msgs .tk-rows button, .msgs .tk-jumps button { display: grid; grid-template-columns: 76px minmax(0, 1fr); gap: 13px; align-items: center; width: 100%; padding: 7px 0; border: 0; border-radius: 0; background: none; text-align: left; line-height: 1.25; }\r
.tk-rows img { width: 76px; height: 52px; object-fit: cover; object-position: 50% 8%; background: var(--page3); }\r
.tk-rows b { font-weight: 650; }\r
.tk-rows b { display: block; }\r
.tk-rows small { display: block; margin-top: 2px; font-size: var(--px14, 14px); font-weight: 400; color: var(--soft); }\r
.tk-rows button:hover:where(:not([data-selection])) b, .tk-jumps button:hover:where(:not([data-selection])) [data-raw] { text-decoration: underline; text-decoration-color: var(--soft); text-underline-offset: 0.15em; }\r
.tk-date { display: grid; grid-template-columns: auto 1fr; align-content: center; column-gap: 6px; width: 76px; height: 52px; padding-left: 8px; background: var(--page2); line-height: 1; }\r
.tk-date b { grid-row: 1 / 3; font: 800 32px/1 var(--head); }\r
.tk-date span { align-self: end; font-size: var(--px13, 13px); font-weight: 600; text-decoration: none; }\r
.tk-date small { margin-top: 3px; font-size: var(--px13, 13px); }\r
.tk-finds { display: grid; gap: 8px; }\r
.msgs .tk-finds button { display: grid; grid-template-columns: 104px minmax(0, 1fr); align-items: center; min-height: 70px; padding: 0; border: 0; border-radius: 0; background: var(--page2); text-align: left; overflow: hidden; }\r
\r
.tk-finds :is(img, i) { display: grid; place-items: center; width: 104px; height: 100%; min-height: 70px; max-height: 84px; object-fit: cover; object-position: 50% 0; border-right: 5px solid var(--state); background: var(--page3); }\r
.tk-finds button > span { padding: 7px 14px; }\r
.tk-finds b { display: block; font-weight: 650; line-height: 1.25; }\r
.tk-finds small { font-size: var(--px14, 14px); font-weight: 600; color: var(--state); }\r
.tk-go { margin-top: 18px; }\r
.msgs .tk-jumps li { border-top: 1px solid var(--rule); }\r
.msgs .tk-jumps li:first-child { border: 0; }\r
.msgs .tk-jumps button { grid-template-columns: 30px minmax(0, 1fr); align-items: start; padding: 10px 0; line-height: 1.4; }\r
.msgs .tk-jumps button:has(img) { grid-template-columns: 30px minmax(0, 1fr) 84px; }\r
.sheet-page .tk-jumps .who { display: inline; }\r
.tk-jumps small { display: inline; margin-left: 8px; font-size: var(--px14, 14px); color: var(--soft); }\r
.tk-jumps span > span[data-raw] { display: block; overflow-wrap: anywhere; }\r
.tk-jumps img { width: 84px; height: 62px; object-fit: cover; border: 3px solid var(--note); }\r
.tk-n { display: grid; place-items: center; flex: none; width: 34px; height: 34px; border-radius: 50%; background: radial-gradient(circle at 35% 28%, #ff8f8b, #d62b33 55%, #a5151d); box-shadow: 2px 4px 6px rgb(0 0 0 / 0.5); color: #ffffff; font: 700 var(--px16, 16px)/1 var(--sans); }\r
.tk-jumps .tk-n { width: 30px; height: 30px; font-size: var(--px15, 15px); }\r
.tk-about > * + *, .tk-about > section > * + * { margin-top: var(--s3); }\r
.tk-about > summary { display: none; }\r
.sheet-page .tk-about h3 { margin: var(--s6) 0 0; font: 750 var(--t5)/1.05 var(--head); }\r
.tk-about .check { margin-top: var(--s3); }\r
\r
/* messages on one common ground */\r
.tk-flow { position: relative; z-index: 1; padding: 14px 0 22px; border-radius: 6px; background: var(--chat); box-shadow: var(--deep); }\r
.tk-flow.few { margin-inline: -8px; padding: 6px 0 12px; box-shadow: none; }\r
.tk-flow .post { position: relative; margin: 0; padding: 9px 26px 3px 22px; border-radius: 0; background: none; }\r
.tk-flow.few .post { padding: 9px 14px 5px 12px; }\r
\r
.tk-flow .post > .msg-body { min-width: 0; }\r
.tk-flow .post .body { max-width: 52rem; }\r
.tk-flow .post .body:has(pre) { max-width: none; }\r
.tk-flow .post .body.cut { max-height: 19rem; overflow: hidden; mask-image: linear-gradient(#000 80%, transparent); }\r
.tk-whole { margin-top: 4px; font-size: var(--px14, 14px); }\r
.tk-flow .post.same { padding-top: 2px; }\r
.tk-flow .same > :is(.face, .msg-head) { display: none; }\r
.tk-flow .same > .msg-body { grid-column: 2; }\r
.tk-flow .same > .when { grid-column: 1; align-self: start; font-size: var(--px12, 12px); line-height: 23px; color: var(--soft); text-align: right; opacity: 0; font-variant-numeric: tabular-nums; }\r
.tk-flow .same:is(:hover:where(:not([data-selection])), :focus-within, .on) > .when { opacity: 1; }\r
.tk-flow .post.main { margin: 7px 0; padding-block: 12px 10px; background: linear-gradient(90deg, color-mix(in srgb, var(--thread) 15%, transparent), transparent 70%); }\r
.tk-flow .main > .tk-n { position: absolute; grid-column: auto; left: -60px; top: 14px; }\r
.tk-flow .with-step:not(.main) { box-shadow: inset 4px 0 0 var(--line); }\r
.tk-flow .post[aria-current=true]:not(.main) { box-shadow: inset 4px 0 0 var(--red); }\r
.tk-flow .post .shots { max-width: 42rem; }\r
.tk-flow .post .shots.one .shot { width: fit-content; }\r
.tk-flow .post .shots.one .shot { max-width: min(100%, 560px); }\r
.tk-flow .post .shots.one .shot img { max-width: 100%; max-height: 420px; }\r
.tk-flow .post .quoted { margin: 7px 0 0; max-width: 44rem; }\r
.tk-reply, .msgs .tk-reply { grid-column: 1 / -1; position: relative; display: flex; align-items: center; gap: 7px; width: 100%; min-width: 0; min-height: 32px; margin: -6px 0 -2px; padding: 0 0 0 52px; border: 0; background: none; color: var(--soft); font-size: var(--px14, 14px); text-align: left; }\r
.tk-reply::before { content: ''; position: absolute; left: 19px; top: 50%; width: 28px; height: 11px; border: solid var(--faint); border-width: 2px 0 0 2px; border-radius: 6px 0 0 0; }\r
.tk-reply .face { width: 20px; height: 20px; font-size: var(--px13, 13px); }\r
.tk-reply b { flex: none; max-width: 40%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\r
.tk-reply [data-raw] { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\r
\r
.msg.with-reply > .face { grid-row: 2 / 5; }\r
.tk-extra { max-width: 40rem; margin-top: 7px; padding: 8px 13px 10px; border-left: 4px solid var(--faint); border-radius: 4px; background: color-mix(in srgb, var(--ink) 6%, transparent); }\r
.tk-extra .body { font-size: var(--px15, 15px); }\r
.tk-extra .body.cut { max-height: 9rem; }\r
.tk-extra.forwarded { background: none; }\r
.tk-extra.forwarded .note { font-style: italic; }\r
.tk-flow .pause { display: flex; align-items: center; gap: 14px; margin: 0; padding: 12px 26px 8px 22px; font-size: var(--px14, 14px); color: var(--soft); }\r
.tk-flow.few .pause { padding: 9px 14px 5px; }\r
.tk-flow .pause:is(::before, ::after) { content: ''; flex: 1; border: 0; height: 1px; background: var(--rule); }\r
.tk-flow .pause b { font-weight: 650; color: var(--ink); }\r
.tk-topic { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 12px; margin: 16px 0 6px; padding: 10px 26px 10px 74px; background: var(--page2); font-size: var(--px14, 14px); color: var(--soft); }\r
.tk-topic .plain { font: 750 var(--t4)/1.1 var(--head); color: var(--ink); text-align: left; }\r
.tk-topic.now { box-shadow: inset 5px 0 0 var(--red); }\r
.in-find { display: flex; gap: var(--s2); margin-top: var(--s2); min-height: 1.75rem; align-items: start; text-align: left; }\r
.in-find .glyph { margin-top: 0.15em; }\r
.tk-flow .post > .post-acts { position: absolute; grid-column: auto; right: 12px; top: -16px; z-index: 2; display: none; gap: 6px; }\r
.tk-flow .post:is(:hover:where(:not([data-selection])), :focus-within, .on) > .post-acts { display: flex; }\r
.msgs .post-acts > * { display: inline-flex; align-items: center; min-height: 32px; padding: 2px 10px; border: 1px solid var(--line); background: var(--page); color: var(--ink); font-size: var(--px14, 14px); white-space: nowrap; }\r
\r
.tk-flow .talk-more { display: block; width: calc(100% - 44px); min-height: 40px; margin: 6px 22px; }\r
.tk-flow [hidden] { display: none; }\r
\r
/* one conversation */\r
.tk-read { min-width: 0; }\r
.tk-strip { position: sticky; top: 0; z-index: 5; display: flex; flex-wrap: wrap; align-items: center; gap: 6px 18px; min-height: 56px; padding: 9px var(--pad); background: var(--page); box-shadow: 0 8px 18px var(--fall); font-size: var(--px15, 15px); color: var(--soft); }\r
.tk-strip b { font-size: var(--px17, 17px); font-weight: 700; color: var(--ink); }\r
.tk-strip-acts { display: flex; flex-wrap: wrap; gap: 6px; margin-left: auto; }\r
.tk-sheet { position: relative; width: min(100% - 44px, 1080px); margin: 28px auto 40px; }\r
.tk-sheet.numbered { padding-left: clamp(62px, 5vw, 76px); }\r
.tk-sheet > .ropes { z-index: 0; }\r
.tk-read { overflow-anchor: none; }\r
.tk-read .talk-turn { min-height: 84px; width: min(100% - 44px, 1080px); margin: 0 auto 60px; padding: 0; border: 0; }\r
.msgs .tk-read .talk-turn button { background: var(--page); box-shadow: var(--shade); }\r
\r
\r
.tk-read.broad { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1124px); grid-template-rows: auto auto 1fr; align-items: start; }\r
.tk-read.broad > .tk-strip { grid-column: 1 / -1; }\r
.tk-read.broad > :is(.tk-sheet, .talk-turn) { grid-column: 2; }\r
.tk-read.broad > .talk-pics { position: sticky; top: 56px; grid-row: 2 / 4; max-height: calc(100dvh - var(--top) - 56px); overflow-y: auto; padding: 28px 0 28px var(--pad); }\r
.tk-read.broad .talk-pics > h3 { margin: 0 0 12px; font: 750 28px/1 var(--head); color: var(--ink); }\r
.tk-read.broad .mini .shot { aspect-ratio: 1.5; }\r
@media (min-width: 1700px) { .tk-read:not(.broad) :is(.tk-sheet, .talk-turn) { width: min(100% - 44px, 1240px); margin-right: 22px; } }\r
\r
/* somebody came */\r
.tk-came { padding: 2px 0; }\r
.tk-came > summary { width: max-content; max-width: calc(100% - 44px); margin: 0 22px; padding: 6px 0; font-size: var(--px14_5, 14.5px); color: var(--soft); cursor: pointer; }\r
.tk-came > summary:hover:where(:not([data-selection])) { color: var(--ink); text-decoration: underline; text-underline-offset: 0.2em; }\r
.msgs .tk-rest { min-height: 40px; }\r
\r
/* what can be chosen: one line, the rest behind a press */\r
.tk-bar > .tk-sum { font-size: var(--px17, 17px); font-weight: 600; }\r
.tk-bar > .tk-hint { max-width: 74ch; font-size: var(--px16, 16px); color: var(--soft); text-wrap: balance; }\r
.tk-choice select, .tk-order select { width: auto; max-width: 27rem; min-height: 40px; }\r
.tk-right .chip { min-height: 40px; }\r
.tk-inside { flex: 1 0 100%; display: flex; flex-wrap: wrap; align-items: center; gap: 10px 26px; padding-top: 10px; border-top: 1px solid var(--rule); }\r
.tk-inside[hidden] { display: none; }\r
.tk-when { display: flex; flex-wrap: wrap; gap: 2px; }\r
.msgs .tk-when button { min-height: 36px; padding: 0 clamp(6px, 0.6vw, 9px); border: 0; background: none; font-weight: 600; font-size: var(--px15, 15px); font-variant-numeric: tabular-nums; }\r
\r
.msgs .tk-when button[aria-pressed=true] { background: var(--ink); color: var(--page); }\r
.tk-key b { display: none; }\r
\r
/* the list: a year, its days, what it was about, and a piece of the proof */\r
.tk-list { min-height: var(--page-high, calc(100dvh - var(--top))); background: var(--page); }\r
.tk-list > .tk-bar { position: sticky; top: 0; }\r
.tl-year { display: grid; grid-template-columns: clamp(96px, 9vw, 190px) minmax(0, 1fr); padding: 0 var(--pad); }\r
.tl-year + .tl-year { border-top: 1px solid var(--rule); }\r
.sheet-page .tl-year > h3 { position: sticky; top: 74px; align-self: start; padding-top: 20px; font: 850 clamp(34px, 3.5vw, 68px)/0.86 var(--head); color: var(--ink); }\r
.msgs .tl-row { display: grid; grid-template-columns: 72px minmax(0, 1fr) clamp(280px, 27vw, 420px); gap: 4px clamp(18px, 2vw, 34px); align-items: center; width: 100%; min-height: 0; padding: 14px 0; border: 0; border-radius: 0; background: none; text-align: left; white-space: normal; line-height: 1.42; }\r
.tl-row + .tl-row { border-top: 1px solid var(--rule); }\r
\r
.tl-row > time { align-self: start; padding-top: 3px; font-size: var(--px16, 16px); color: var(--soft); white-space: nowrap; }\r
.tl-words { display: grid; gap: 4px; align-self: start; }\r
.tl-words > b { font: 700 clamp(21px, 1.55vw, 26px)/1.12 var(--head); color: var(--ink); text-wrap: pretty; }\r
.tl-row:hover:where(:not([data-selection])) .tl-words > b { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.14em; }\r
.tl-lead { max-width: 74ch; font-size: var(--px16, 16px); font-weight: 400; color: var(--ink); text-wrap: pretty; }\r
.tl-words > small { display: flex; flex-wrap: wrap; gap: 0 16px; font-size: var(--px14_5, 14.5px); font-weight: 400; color: var(--soft); }\r
.tl-shot { justify-self: end; width: 100%; height: clamp(104px, 8.4vw, 150px); object-fit: cover; object-position: 50% 12%; background: var(--page3); }\r
.tl-quote { display: grid; grid-template-columns: 34px minmax(0, 1fr); gap: 1px 11px; padding: 11px 14px 12px; background: var(--page2); font-size: var(--px15, 15px); font-weight: 400; line-height: 1.38; overflow-wrap: anywhere; }\r
\r
.tl-quote > .face { grid-row: 1 / 3; width: 34px; height: 34px; }\r
.tl-quote > .who { font-size: var(--px15, 15px); font-weight: 650; }\r
.msgs .tl-row.slight { grid-template-columns: 72px minmax(0, 1fr); padding: 8px 0; }\r
.tl-row.slight .tl-words { grid-template-columns: minmax(0, 1fr) auto; align-items: baseline; column-gap: 24px; }\r
.tl-row.slight .tl-words > b { font: 550 var(--px16, 16px)/1.35 var(--sans); }\r
.tl-end { display: flex; flex-wrap: wrap; gap: 12px; padding: 22px var(--pad) 56px calc(var(--pad) + clamp(96px, 9vw, 190px)); }\r
.msgs .tk-more { min-height: 44px; padding: 0 20px; background: var(--page2); color: var(--ink); }\r
\r
.tk-more[hidden] { display: none; }\r
.tk-list .talk-empty { padding-inline: var(--pad); }\r
@media (min-width: 2200px) { .tl-rows { display: grid; grid-template-columns: 1fr 1fr; column-gap: 60px; } .tl-rows > .tl-row:nth-child(2) { border-top: 0; } .msgs .tl-row { grid-template-columns: 72px minmax(0, 1fr) 320px; } }\r
\r
/* where the panel takes room the head gets shorter */\r
@media (min-width: 860.1px) { @container tk-top (max-width: 1500px) { .tk-find button { display: none; } } }\r
@container tk-top (max-width: 900px) { .msgs .talk-tabs [role=tab] { padding: 0 5px; } .msgs .talk-tabs [aria-selected=true]::after { left: 5px; right: 5px; } }\r
@media (min-width: 1100px) and (max-width: 1340px) { .has-side .tk-top { gap: 14px; } }\r
@media (min-width: 860.1px) and (max-width: 1240px) { .has-side .tk-top { flex-wrap: wrap; } .has-side .tk-find { flex: 1 0 100%; margin: 0; } }\r
@container tk-top (max-width: 1360px) {\r
  .sheet-page .tk-top > h2 { flex: 0 1 auto; min-width: 190px; white-space: normal; text-wrap: balance; }\r
}\r
\r
@media (max-width: 1179.9px) {\r
  .tk-top { flex-wrap: wrap; row-gap: 0; }\r
  .sheet-page .tk-top h2 { white-space: normal; flex: 1 0 100%; }\r
  .msgs button.tk-year { margin-left: 1px; padding: 0; font-size: var(--px17, 17px); }\r
}\r
@media (prefers-reduced-motion: no-preference) {\r
  :root:not([data-motion=less]) .tk-flow .now { animation: tk-found 1.8s ease-out; }\r
}\r
@keyframes tk-found { 0%, 40% { background-color: color-mix(in srgb, var(--thread) 34%, transparent); } }\r
\r
@media (max-width: 860px), (max-height: 520px) {\r
  .tk-top { gap: 4px 10px; padding: 12px 14px 0; }\r
  .tk-top > .quiet { order: -1; }\r
  .talk-tabs { order: 3; width: calc(100% + 28px); margin: 0 -14px; padding: 0 6px; overflow-x: auto; scrollbar-width: none; background: none; }\r
  .msgs .talk-tabs [role=tab] { flex: 1 0 auto; min-height: 48px; padding: 0 5px; font-size: clamp(var(--px13_5, 13.5px), 3.75vw, var(--px15, 15px)); letter-spacing: -0.01em; }\r
  .tk-find { order: 2; position: static; flex: 1 0 100%; width: auto; margin: 6px 0 0; box-shadow: none; }\r
  .tk-find input { height: 44px; }\r
  .tk-bar { gap: 8px; padding: 10px 14px; box-shadow: none; border-bottom: 1px solid var(--rule); }\r
  .tk-right { flex-wrap: wrap; flex: 1 0 100%; }\r
  .msgs .tk-key button { min-height: 44px; }\r
  .msgs:is(.view-all, .view-pictures, .view-q, .view-map) { gap: var(--s3); padding-inline: 14px; }\r
  .msgs:is(.view-all, .view-pictures, .view-q, .view-map) > .tk-top { margin: 0 -14px; }\r
\r
  .tk-map { display: block; height: auto; }\r
  .tk-field { overflow: visible; padding-bottom: 40px; }\r
  .tk-canvas { touch-action: pan-y; }\r
  .tk-right { margin: 0; }\r
  .tk-right label > span:last-child { font-size: var(--px14_5, 14.5px); }\r
  .msgs .tk-play { width: 44px; height: 44px; }\r
  .msgs button.tk-year { min-height: 36px; padding: 0 2px; font-size: 18px; overflow: visible; }\r
  .tk-field .tk-tile b, .tk-field .tk-tile:is([data-ground=cards], [data-ground=bunker], [data-ground=transmission]) b { font-size: 21px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\r
  .tk-field .tk-of b { font-size: var(--px15, 15px); }\r
  .tk-of img { width: 60px; }\r
\r
  .tk-list > .tk-bar { position: static; }\r
  .tk-bar > .tk-sum { flex: 1 0 100%; font-size: var(--px16, 16px); }\r
  .tk-bar > .tk-hint { flex: 1 0 100%; }\r
  .tk-inside { display: grid; gap: 12px; }\r
  .msgs .tk-inside select { width: 100%; }\r
  .tk-when { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }\r
  .tk-when > :first-child { grid-column: span 3; }\r
  .msgs .tk-when button { flex: 1 1 auto; justify-content: center; text-align: center; min-height: 44px; padding: 0 11px; background: var(--page2); }\r
  :is(.tk-choice, .tk-order) select { min-height: 44px; }\r
  .tk-choice { flex: 1 1 auto; }\r
  .tk-choice select { width: 100%; max-width: none; }\r
  .msgs :is(.tk-filter, .tk-right .chip) { min-height: 44px; }\r
  .tl-year { display: block; padding: 0 14px; }\r
  .sheet-page .tl-year > h3 { position: static; padding: 20px 0 6px; font-size: 44px; }\r
  .msgs .tl-row { grid-template-columns: minmax(0, 1fr) 104px; gap: 3px 14px; padding: 12px 0; }\r
  .tl-row > time { grid-column: 1; padding: 0; font-size: var(--px14_5, 14.5px); }\r
  .tl-words { grid-column: 1; }\r
  .tl-words > b { font-size: 21px; }\r
  .tl-shot { grid-column: 2; grid-row: 1 / 3; align-self: center; width: 104px; height: 84px; }\r
  .tl-quote { grid-column: 1 / -1; margin-top: 6px; }\r
  .tl-row:has(.tl-quote) :is(time, .tl-words) { grid-column: 1 / -1; }\r
  .msgs .tl-row.slight { grid-template-columns: minmax(0, 1fr); }\r
  .tl-row.slight .tl-words { grid-template-columns: minmax(0, 1fr); }\r
  .tl-end { padding: 18px 14px 40px; }\r
  .msgs .tk-more { width: 100%; justify-content: center; margin-top: 14px; }\r
\r
  .tk-talk { display: flex !important; flex-direction: column; background: var(--page); }\r
  .tk-talk > .side-sheet { display: contents; }\r
  .tk-talk > .side-sheet > * { order: -1; margin-inline: 14px; }\r
  .tk-talk > .side-sheet > .fix { position: sticky; top: 0; z-index: 6; margin: 0; padding: 0 6px 0 14px; background: var(--page); }\r
  .tk-talk > .side-sheet > .side-top { margin-inline: 0; }\r
  .tk-about { margin-bottom: 10px; }\r
  .msgs .side-sheet .side-top { padding-inline: 14px; }\r
  :where(.page-messages) .side-sheet { padding-inline: 14px; }\r
  .tk-about > summary { display: flex; align-items: center; min-height: 44px; font-weight: 650; cursor: pointer; }\r
  .tk-about[open] > summary { margin-bottom: -12px; }\r
  .tk-strip { position: static; padding: 9px 14px; box-shadow: none; border-top: 1px solid var(--rule); }\r
  .tk-strip-acts { margin: 0; }\r
  .tk-sheet, .tk-sheet.numbered { width: 100%; margin: 0 0 20px; padding: 0; }\r
  .tk-sheet > .ropes { display: none; }\r
  .tk-flow { border-radius: 0; box-shadow: none; padding-top: 4px; }\r
  .tk-flow .post, .tk-flow.few .post { padding-inline: 14px; }\r
  .tk-flow .post.main { box-shadow: inset 5px 0 0 var(--red); }\r
  .tk-flow .main > .tk-n { display: none; }\r
  .tk-flow .pause { padding-inline: 14px; }\r
  .tk-topic { padding: 12px 14px; }\r
  .tk-topic .plain { min-height: 44px; }\r
  .msgs .tk-reply { min-height: 44px; padding-left: 47px; }\r
  .tk-said.ways { gap: 0 20px; height: auto; }\r
  .tk-said.ways button { min-height: 44px; margin-block: 0; }\r
  .tk-flow .post:is(:hover:where(:not([data-selection])), :focus-within):not(.on) > .post-acts { display: none; }\r
  .tk-flow .post > .post-acts { position: static; grid-column: 2; flex-wrap: wrap; margin-top: 8px; }\r
  .msgs .post-acts > * { min-height: 44px; }\r
  .in-find { min-height: 44px; align-items: center; }\r
  .in-find .glyph { margin-top: 0; }\r
  .tk-flow .talk-more { width: calc(100% - 28px); min-height: 48px; margin-inline: 14px; }\r
  .tk-read .talk-turn { width: calc(100% - 28px); margin-bottom: 30px; }\r
  .msgs .tk-read .talk-turn button { background: var(--page2); box-shadow: none; }\r
}\r
\r
/* The chart and its controls use the two panes of the reading room. */\r
@media (min-width: 1150px) and (min-height: 540px) {\r
  :root[data-look=place] .view-chart:not(.has-side) .tk-map {\r
    position: relative;\r
    isolation: isolate;\r
    grid-template-columns: 14% 51% 6.5% 20.5% 8%;\r
    grid-template-rows: 9.5% auto minmax(0,1fr) 34.5%;\r
  }\r
  :root[data-look=place] .view-chart:not(.has-side) .tk-map::before {\r
    content: ''; position: absolute; inset: 0; z-index: -1;\r
    background: url("__place-messages-back-dark__") center / 100% 100% no-repeat;\r
    filter: brightness(.32);\r
  }\r
  :root[data-look=place] .view-chart:not(.has-side) .tk-field {grid-area: 2 / 2 / 4 / 3; --tk-pane: 1; scroll-snap-type: y mandatory;}\r
  :root[data-look=place] .view-chart:not(.has-side) .tk-map > :is(.tk-top,.tk-bar) {\r
    grid-column: 4; padding: 0 4px; gap: 5px; flex-wrap: wrap; align-content: start;\r
    min-height: 0; overflow: auto; background: none; box-shadow: none;\r
  }\r
  :root[data-look=place] .view-chart:not(.has-side) .tk-map > .tk-top {grid-row: 2; height:max-content; max-height: 30vh}\r
  :root[data-look=place] .view-chart:not(.has-side) .tk-map > .tk-bar {grid-row: 3; margin-top: 8px}\r
  :root[data-look=place] .view-chart .tk-map .tk-top > h2 {white-space: normal; font: 710 clamp(22px,1.85vw,38px)/1 var(--head); width:100%}\r
  :root[data-look=place] .view-chart .tk-map :is(.talk-tabs,.tk-right) {display:flex; flex-wrap:wrap; width:100%; gap: 2px 5px}\r
  :root[data-look=place] .view-chart .tk-map .talk-tabs [role=tab] {min-height: 31px; padding-inline: 4px}\r
}\r
\r
@media (min-width:1150px) and (min-height:540px) {\r
  :root[data-look=place] body:has(.view-chart:not(.has-side) .tk-map) #way:has(#way-back:not([hidden])) {\r
    position:fixed; z-index:12; inset:auto auto clamp(16px,3.2vh,34px) clamp(14px,1.5vw,36px); width:auto; min-height:0;\r
    height:auto; padding:0; background:none; border:0; box-shadow:none;\r
  }\r
  :root[data-look=place] body:has(.view-chart:not(.has-side) .tk-map) #way #way-back {\r
  position: static; z-index: 12; inset: auto auto clamp(16px,3.2vh,34px) clamp(14px,1.5vw,36px);\r
  display: inline-flex; justify-content: center; align-items: center; gap: .25em;\r
  width: clamp(150px,10vw,209px); height: clamp(50px,5.9vh,68px); padding: 0 16px;\r
  color: #f9f2dd; font: 740 clamp(30px,2.2vw,36px)/1 'Sofia Sans Extra Condensed Variable',var(--head);\r
  background: url("__return-slip__") center / 100% 100% no-repeat; border: 0; box-shadow: 0 5px 8px #0009; text-shadow: 0 2px 2px #080b0d;\r
  }\r
  :root[data-look=place] body:has(.view-chart:not(.has-side) .tk-map) #way #way-back:hover:where(:not([data-selection])) { filter:brightness(1.22) }\r
  :root[data-look=place] .view-chart:not(.has-side) .tk-top .tk-find { margin-inline: 0; flex: 1 0 100%; width: 100%; min-width: 0; }\r
  :root[data-look=place] .view-chart:not(.has-side) .tk-top .tk-find input { width: 100%; flex: 1 1 auto; }\r
  :root[data-look=place] .view-chart:not(.has-side) .tk-field .tk-tile,\r
  :root[data-look=place] .view-chart:not(.has-side) .tk-field .tk-inner { scroll-snap-align:start }\r
  :root[data-look=place] .view-chart:not(.has-side) .tk-field .tk-tile b { font-size:clamp(var(--px16, 16px),1.1vw,22px) }\r
}\r
\r
@media (min-width:1150px) and (min-height:540px) and (max-height:710px) {\r
  :root[data-look=place] .view-chart:not(.has-side) .tk-map > .tk-bar { margin-top: 4px; gap:3px }\r
  :root[data-look=place] .view-chart:not(.has-side) .tk-map > .tk-top { gap: 3px; }\r
  :root[data-look=place] .view-chart:not(.has-side) .tk-map .tk-hint { font-size:var(--px15, 15px); line-height:1.2; text-wrap:pretty }\r
  :root[data-look=place] .view-chart:not(.has-side) .tk-map .talk-tabs [role=tab] { min-height:27px }\r
  :root[data-look=place] .view-chart:not(.has-side) .tk-map .tk-find input { height:32px; min-height:32px }\r
}\r
\r
@media (min-width: 1640px) and (min-height: 920px) {\r
  :root[data-look=place] .view-chart:not(.has-side) .tk-map > .tk-bar {\r
    margin-top: 22px;\r
    gap: 28px;\r
    align-content: start;\r
  }\r
  :root[data-look=place] .view-chart:not(.has-side) .tk-map .tk-hint {\r
    font: 550 clamp(24px, 1.45vw, 30px)/1.3 var(--sans);\r
    text-wrap: pretty;\r
    color: var(--ink);\r
  }\r
  :root[data-look=place] .view-chart .tk-map .tk-bar > .tk-right { gap: 14px; }\r
  :root[data-look=place] .view-chart .tk-map .tk-right label:has(.tk-play) {\r
    display: flex;\r
    align-items: center;\r
    order: -1;\r
    width: 100%;\r
    gap: 16px;\r
    font: 650 30px/1.1 var(--head);\r
  }\r
  :root[data-look=place] .view-chart .tk-map .tk-play { width: 56px; height: 56px; flex: none; }\r
  :root[data-look=place] .view-chart .tk-map .tk-play svg { width: 28px; height: 28px; }\r
  :root[data-look=place] .view-chart .tk-map .tk-bar .quiet { font-size: 20px; min-height: 46px; }\r
}\r
\r
@media (min-width: 701px) { :root[data-look=place] .view-chart:not(.has-side) .tk-field .tk-tile[data-ground=cards] b { font-size: 15px; line-height: 1; } }\r
}`;it("talkbook",nt.replace("__place-messages-back-dark__",N["place-messages-back-dark"]).replace("__return-slip__",N["place-map-slip"]));var mt=1420070400000n,pt=1200,kt=22,ft=420,rt=6,wt=560,ut=420,S=new Map;function D(t,a){return S.has(t)||S.set(t,a().catch(o=>{throw S.delete(t),o})),S.get(t)}var bt=()=>D("columns",async()=>{let t=await _("talkmap"),a=new Map,o=new Map,i=0n,n=t.rows.map(([r,p,,h,l,g,m,c,d,k,b,dt],lt)=>{i+=[...r].reduce((u,L)=>u*36n+BigInt(parseInt(L,36)),0n);let[xt,ht,ct]=t.places[p],R=Number(((i>>22n)+mt)/1000n),M={n:lt,id:String(i),began:R,year:Number(f(R).slice(0,4)),section:t.sections[xt],place:p,part:ht,inside:ct,channel:t.channels[h],size:l,weight:g,tone:m===1?"answer":m===2?"refuted":g===3?"main":"plain",finds:c.map(u=>t.finds[u]),main:d.map(([u,L])=>({i:k+u,spot:L})),i:k,shot:b?{key:b[0],w:b[1],h:b[2]}:null,line:dt||null};return a.set(M.id,M),M}),s=0;for(let[r,p,h]of t.ties){s+=r;for(let[l,g]of[[s,s+p],[s+p,s]])o.set(l,[...o.get(l)||[],[g,h]])}return{rows:n.filter(({size:r})=>r),all:n,at:a,kin:o,part:t.part,sections:t.sections,places:t.places.map(([r,p,h],l)=>({n:l,section:t.sections[r],name:p,finds:h}))}});async function aa(){let[t,a]=await Promise.all([bt(),D(`names ${E()}`,()=>_("talkmap",{names:1}))]);return{...t,title:o=>y(a.titles[o.n]),nameOf:o=>y(a.places[o.n]),say:async o=>y((await D(`say ${E()} ${Math.floor(o.n/t.part)}`,()=>_("talkmap",{k:Math.floor(o.n/t.part)})))[o.n%t.part])}}var vt=(t,a,o=rt)=>(t.kin.get(a.n)||[]).map(([i,n])=>[t.all[i],n]).filter(([i])=>i.size).sort((i,n)=>n[0].weight-i[0].weight||n[1]-i[1]).slice(0,o).map(([i])=>i).sort((i,n)=>i.began-n.began);function ea(t,a){let o=vt(t,a);return o.length?o:t.rows.filter(i=>i.place===a.place&&i!==a&&i.weight>1).sort((i,n)=>Math.abs(i.began-a.began)-Math.abs(n.began-a.began)).slice(0,rt-1).sort((i,n)=>i.began-n.began)}var H=[["",()=>!0,"plain"],["main",t=>t.weight===3,"main"],["answer",t=>t.tone==="answer","answer"],["refuted",t=>t.tone==="refuted","refuted"]],yt=t=>H.find(([a])=>a===(t||""))||H[0];function ia(t,a){let[o="",i=""]=(a.in||"").split("."),n=t.sections.includes(o)?o:"",s=t.places.filter(p=>p.section===n&&t.rows.some(h=>h.place===p.n)),r=s.find(p=>p.name===i)||(s.length===1?s[0]:null);return{section:n,place:r,places:s,alone:s.length===1,year:/^\d{4}$/.test(a.year||"")?Number(a.year):0,kind:yt(a.kind)}}var oa=({section:t,place:a})=>o=>(!t||o.section===t)&&(!a||o.place===a.n),zt=t=>x(`flow.group.${t}`),na=(t,{section:a,place:o,alone:i})=>a?o&&!i?t.nameOf(o):zt(a):"",pa=(t,a,o)=>e("div",{class:"tk-key",role:"group","aria-label":x("chatmap.kinds")},H.map(([i,n,s])=>{let r=t.filter(n).length,p=(a.kind||"")===i;return e("button",{type:"button","data-keep":`kind-${i}`,disabled:!r&&!p,"aria-pressed":String(p),onclick:()=>o({kind:p?"":i,open:""})},e("span",{"aria-hidden":"true"},e("i",{"data-tone":s})),x(`chatmap.kind.${i||"all"}`),e("b",{},z(r)))})),w=!1;function ra({lead:t,choice:a,chips:o=[],inside:i,more:n}){let s=e("div",{class:"tk-inside",id:"tk-inside",hidden:!w},i),r=e("button",{type:"button",class:"quiet tk-filter","data-keep":"filter","aria-expanded":String(w),"aria-controls":"tk-inside",onclick:()=>{w=!w,s.hidden=!w,r.setAttribute("aria-expanded",String(w))}},x("filter"));return e("div",{class:"tk-bar"},t,e("div",{class:"tk-right"},n,o.map(([p,h])=>e("button",{type:"button",class:"chip","aria-label":x("talk.off",{name:v(p)}),onclick:h},p," ×")),a,r),s)}function jt(t,a=5){let o=[...t.children].slice(a);if(o.length<2)return[t];for(let n of o)n.hidden=!0;let i=e("button",{type:"button",class:"plain tk-rest",onclick:()=>{for(let n of o)n.hidden=!1;i.remove()}},x("talk.allof",{n:z(t.children.length)}));return[t,i]}var st=t=>`${P(t.began)}, ${v(j(t.size,"message"))}`,sa=(t,a,o,i={})=>e("button",{type:"button",...i,class:`tk-tile${i.class?` ${i.class}`:""}`,"data-ground":t},ot(t),e("span",{},e("b",{},a),e("small",{},z(o)))),_t=t=>t.tone!=="plain"&&e("b",{class:"tk-kind","data-tone":t.tone},x(`chatmap.is.${t.tone}`)),$t=new Set(["461904874536304642","464101057417445376"]),da=(t,a)=>e("div",{class:"side-top"},e("div",{class:"tk-side-name"},e("div",{},e("h2",{},t.title(a)),at(a.id),e("p",{},_t(a),e("span",{},$t.has(a.id)?j(a.size,"message"):st(a)))),a.shot&&e("img",{class:"tk-side-shot",src:I(a.shot),alt:""})));function qt(t){if(t.shot)return e("img",{src:I(t.shot),alt:"",loading:"lazy",decoding:"async"});let[a,o,i]=P(t.began).replace(/\./g,"").split(" ");return e("span",{class:"tk-date","aria-hidden":"true"},e("b",{},a),e("span",{},o),e("small",{},i))}var la=(t,a,o)=>e("ol",{class:"plainlist tk-rows"},a.map(i=>e("li",{},e("button",{type:"button",onclick:()=>o(i)},qt(i),e("span",{},e("b",{},t.title(i)),e("small",{},st(i)))))));function xa(t,{finds:a,pick:o}){let i=t.finds.map(n=>a.at.get(n)).filter(Boolean);return i.length>0&&[e("h3",{},x(i.length>1?"chatmap.finds":"chatmap.find")),jt(e("div",{class:"tk-finds"},i.map(n=>e("button",{type:"button","data-state":O(n,a.day),"data-next":n.id,onclick:()=>o(n.id)},n.picture?e("img",{src:C(n),alt:"",loading:"lazy"}):e("i",{},G(O(n,a.day))),e("span",{},e("b",{},et(n.title)),e("small",{},x(`flow.state.${O(n,a.day)}`)))))))]}var Ot=(t,a)=>W(typeof t=="object"?t?.t:t||"").slice(0,a);function St(t){if(!t.text)return"";let a=e("div",{class:"body original","data-raw":""},A(t.text,t.quoted));if(t.text.length<pt&&t.text.split(`
`).length<kt)return a;a.classList.add("cut");let o=e("button",{type:"button",class:"plain tk-whole",onclick:()=>(a.classList.remove("cut"),o.remove())},x("puzzle.whole"));return[a,o]}var Mt=t=>/^(?:\s*<?https?:\/\/\S+)+\s*$/.test(t),Lt=(t,a,o)=>e("button",{type:"button",class:"tk-reply",title:x("talk.answers"),onclick:()=>o(t.i)},J(t.who,t.key||t),e("b",{class:"who",style:`--hue:${F(t.who)}`},T(t.who)),e("span",{"data-raw":""},Ot((a||"").replace(/^\[(file|файл)\] .*$/,""),160)||v(x("chatmap.file"))));function Nt(t,{who:a,when:o,stamp:i,answer:n,read:s,same:r=!1,previous:p,place:h,after:l}){let g=t.for&&t.quoted?.[t.for],m=g?[B(g,{bytes:q,open:s})]:[St(t),K(t.files,e,q),X(t.text,t.quoted).map(d=>B(d,{bytes:q,open:s})),t.extra.filter(d=>d.what==="forwarded"||!Mt(d.text)||!t.text).map(d=>e("div",{class:`tk-extra ${d.what==="forwarded"?"forwarded":"page"}`},e("p",{class:"note"},x(d.what==="forwarded"?"card.forwarded":"talk.preview")),e("div",{class:`body original${d.text.length>pt/2?" cut":""}`,"data-raw":""},A(d.text)))),!t.text&&!t.files.length&&!t.extra.length&&e("p",{class:"soft"},x("card.notext"))],c=U({name:a,messageId:t.key,shown:T(a),when:i??$(o),place:h,marks:[t.edited&&e("span",{class:"at"},x("mark.2")),t.pinned&&e("span",{class:"at"},x("talk.pinned"))],body:[m,l]});c.classList.add("post");for(let d of c.querySelectorAll(".shots.one .shot img"))d.style.width=`${Math.round(Math.min(d.width,wt,ut*d.width/(d.height||1)))}px`;if(r){let d=e("time",{class:"when"},$(o));c.classList.add("same"),c.prepend(d),V(p,t.key).then(k=>{k&&(c.classList.remove("same"),d.remove())})}if(n){let d=t.answers.find(({i:k})=>k===n.i);c.classList.add("with-reply"),c.prepend(Lt({...n,key:d?.key??n.key},d?.text,s))}return c}var Et=(...t)=>e("p",{class:"pause"},e("span",{},...t)),It=(t,a)=>t.who===a.who&&a.when-t.when<ft&&f(t.when)===f(a.when);async function ha(t,a){let o=t.main.length?t.main:[{i:t.i,spot:0}],[i,n]=await Promise.all([Z(o.map(({i:p})=>p)),Promise.all(o.map(({i:p})=>Y(p)))]),s=e("div",{class:"tk-flow few"}),r=null;return o.forEach(({spot:p},h)=>{let l=n[h],g=i[h];if(!l||!g)return;let m={previous:r?.key,key:g.key,who:l.one.names[l.at],when:l.one.times[l.at],spot:p},c=r?p-r.spot-1:0,d=!r||f(r.when)!==f(m.when);c>0&&s.append(Et(x("talk.between",{n:j(c,"message")}))),s.append(Nt(g,{...m,stamp:d?`${tt(m.when)}, ${$(m.when)}`:void 0,answer:l.one.answers.get(l.at),read:a,same:!!r&&!c&&It(r,m)&&!l.one.answers.get(l.at)})),r=m}),{box:s,link:i[0]?.link||""}}var ca=t=>Q(t.channel);export{aa as a,vt as b,ea as c,H as d,yt as e,ia as f,oa as g,zt as h,na as i,pa as j,ra as k,jt as l,st as m,sa as n,_t as o,da as p,qt as q,la as r,xa as s,Nt as t,Et as u,It as v,ha as w,ca as x};
