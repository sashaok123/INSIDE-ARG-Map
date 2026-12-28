import{_33_b as tt,_33_c as A,_33_d as B}from"./app-6a7f032d.js";import{_34_a as U,_34_b as V,_34_c as X,_34_d as E,_34_f as Y,_34_g as Z}from"./app-6a7f032d.js";import{_6_K as F,_6_ga as J,_6_ha as Q}from"./app-6a7f032d.js";import{_7_a as C}from"./app-6a7f032d.js";import{_10_D as ot,_10_b as G,_10_k as $,_10_z as W}from"./app-6a7f032d.js";import{_11_v as a}from"./app-6a7f032d.js";import{_47_e as et,_47_f as at,_47_j as it,_47_l as P,_47_n as O,_47_p as f,_47_t as _}from"./shared-6a7f032d.js";import{_12_A as T,_12_I as q,_12_y as K}from"./app-6a7f032d.js";import{_8_C as z,_8_E as j,_8_h as I,_8_q as v,_8_s as y,_8_w as x}from"./app-6a7f032d.js";import{_13_f as N}from"./app-6a7f032d.js";var nt=`@layer parts{/* Messages: the map of the chat, the list, one conversation. The colours of the dots are the same on the map, in the list and on the buttons. talkbook.js puts these rules on. */
:root { --tk-answer: #0d5f33; --tk-refuted: #5f2a8c; --tk-main: #10181a; --tk-plain: #4d5e61; --tk-rim: #e6ebe9; }
:root[data-theme=dark] { --tk-answer: #5fdc97; --tk-refuted: #c9a4f5; --tk-main: #f6faf7; --tk-plain: #7f9396; --tk-rim: #0d1214; }
body[data-view=messages] #page { background: none; }
.sheet-page.page-messages { display: block; max-width: none; min-height: 100%; padding: 0; }
.msgs { display: block; }
[data-tone] { --c: transparent; }
[data-tone=answer] { --c: #4ecb87; }
[data-tone=refuted] { --c: #bd96ee; }

/* the pages without a ground of their own stand on the plain page */
.msgs:is(.view-all, .view-pictures, .view-q, .view-link, .view-map) { display: grid; align-content: start; gap: var(--s4); min-height: var(--page-high, calc(100dvh - var(--top) - var(--foot, 0px))); padding: 0 var(--pad) var(--s7); background: var(--page); }
.msgs:is(.view-all, .view-pictures, .view-q, .view-link, .view-map) > .tk-top { margin: 0 calc(-1 * var(--pad)); }
.msgs > .talk-wait, .tk-said { max-width: 60rem; }
.tk-said.ways { display: flex; flex-wrap: wrap; gap: 4px 20px; margin-block: 4px -8px; }
.view-link .link-box > h3 { display: none; }
.msgs:is(.view-chart, .view-list, .view-message) > .talk-wait { padding: var(--s5) var(--pad); color: var(--ink); }

/* the head: name, views, search */
.tk-top { container: tk-top / inline-size; position: relative; z-index: 6; display: flex; align-items: center; gap: clamp(14px, 2vw, 40px); min-height: 56px; padding: var(--above) var(--pad) 0; background: var(--page); }
.sheet-page .tk-top > h2 { flex: none; font: var(--page-name); white-space: nowrap; }
.tk-top > .quiet { flex: none; }
.talk-tabs { display: flex; flex: none; align-self: stretch; border: 0; }
.msgs .talk-tabs [role=tab] { position: relative; min-height: 44px; padding: 0 clamp(8px, 0.8vw, 14px); border: 0; border-radius: 0; background: none; color: var(--soft); font-size: clamp(15px, 1.12vw, 17px); font-weight: 650; white-space: nowrap; box-shadow: none; }
.msgs .talk-tabs [role=tab]:is(:hover, [aria-selected=true]) { color: var(--ink); }
.msgs .talk-tabs [aria-selected=true]::after { content: ''; position: absolute; left: clamp(8px, 0.8vw, 14px); right: clamp(8px, 0.8vw, 14px); bottom: 0; height: 4px; background: var(--red); }
.tk-find { display: flex; gap: 6px; margin-left: auto; flex: 0 1000 300px; min-width: 150px; }
.tk-top .tk-order { margin-left: auto; }
.tk-order + .tk-find { margin-left: 0; }
.tk-find input { min-width: 0; height: 38px; }
.tk-find button { flex: none; }
.has-side .tk-find button { display: none; }
.tk-bar { position: relative; z-index: 5; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 18px; padding: 10px var(--pad) 12px; background: var(--page); box-shadow: 0 6px 18px var(--fall); }

/* one even row: sign, word, number. The sign is the dot of the map. */
.tk-key { display: flex; flex-wrap: wrap; gap: 7px; }
.tk-key button { display: flex; align-items: center; gap: 8px; min-height: 36px; padding: 0 12px 0 9px; border: 0; background: var(--page2); font-weight: 600; font-size: clamp(14px, 1vw, 15px); white-space: nowrap; }
.tk-key button:hover { background: var(--page3); }
.tk-key button[aria-pressed=true] { background: var(--ink); color: var(--page); }
.tk-key button > span { width: 18px; height: 18px; display: grid; place-items: center; flex: none; }
.tk-key b { margin-left: 3px; font-weight: 600; color: var(--soft); font-variant-numeric: tabular-nums; }
.tk-key [aria-pressed=true] b { color: inherit; }
.tk-key button:disabled { opacity: 0.5; cursor: default; }
.tk-key i { width: 13px; height: 13px; border-radius: 50%; background: var(--tk-plain); }
.tk-key i[data-tone=plain] { width: 8px; height: 8px; }
.tk-key i[data-tone=main] { background: var(--tk-main); }
.tk-key i[data-tone=answer] { background: var(--tk-answer); }
.tk-key i[data-tone=refuted] { background: var(--tk-refuted); }
.tk-key [aria-pressed=true] i { box-shadow: 0 0 0 3px var(--tk-rim); }

/* a subject on its own material */
[data-ground] { --hb: #12181a; --hc: #f3f6f3; }
[data-ground=printer] { --hb: #dfe2da; --hc: #14191a; }
[data-ground=website] { --hb: #e8eae6; --hc: #14191a; }
:is([data-ground=terminal41], [data-ground=shutdown]) { --hb: #0a1210; --hc: #dff0e6; }
[data-ground=trailer] { --hb: #123032; }
[data-ground=android] { --hb: #322f30; }
.msgs .tk-tile { position: relative; isolation: isolate; overflow: hidden; display: flex; align-items: center; min-width: 0; min-height: 0; padding: 0; border: 0; border-radius: 0; background: var(--hb); color: var(--hc); box-shadow: var(--shade); text-align: left; }
.tk-tile .soil::after { left: 45%; font-size: 11px; line-height: 1.2; }
.tk-tile > span { display: flex; align-items: center; gap: 8px; max-width: 100%; min-width: 0; height: 100%; padding: 0 20px 0 10px; background: linear-gradient(90deg, var(--hb) calc(100% - 30px), transparent); }
.tk-tile b { min-width: 0; font: 750 clamp(18px, 1.42vw, 27px)/1.02 var(--head); }
.tk-tile small { flex: none; padding-top: 3px; font: 600 13px/1 var(--sans); font-variant-numeric: tabular-nums; }
.tk-tile:not(:disabled):hover b { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.14em; }
.tk-tile:disabled { opacity: 1; cursor: default; }
.tk-tile[aria-pressed=true] { outline: 3px solid var(--red); outline-offset: -3px; }
.tk-tile:is([data-ground=cards], [data-ground=bunker], [data-ground=transmission]) b { font-size: clamp(16px, 1.2vw, 23px); }

/* the map */
.tk-map { display: grid; grid-template-rows: auto auto minmax(0, 1fr); min-width: 0; height: var(--page-high, calc(100dvh - var(--top))); }
.tk-field { position: relative; min-width: 0; min-height: 0; overflow: hidden auto; scrollbar-width: thin; scrollbar-color: var(--page3) transparent; }
.tk-inner { position: relative; }
.tk-canvas { display: block; position: absolute; left: 0; top: 0; }
.tk-canvas:focus-visible { outline-offset: -3px; }
.tk-right { margin-left: auto; display: flex; align-items: center; gap: 12px; }
.tk-right label { display: flex; align-items: center; gap: 9px; cursor: pointer; font-size: 15px; font-weight: 600; white-space: nowrap; }
.msgs .tk-play { display: grid; place-items: center; width: 36px; height: 36px; min-height: 0; padding: 0; border: 0; border-radius: 50%; background: var(--ink); color: var(--page); }
.msgs .tk-play:hover { background: var(--red); color: var(--on); }
.tk-play span { display: grid; }
.tk-field .tk-tile { position: absolute; }
.tk-field .tk-part b { font-size: clamp(17px, 1.15vw, 21px); }
.msgs .tk-of { border-right: 5px solid var(--state); background: var(--page); color: var(--ink); }
.tk-of img { width: clamp(56px, 4.4vw, 76px); height: 100%; object-fit: cover; object-position: 50% 0; flex: none; }
.tk-of > span { flex: 1; justify-content: space-between; padding: 0 10px 0 11px; background: none; }
.tk-of b { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden; font: 650 clamp(13px, 0.98vw, 14.5px)/1.2 var(--sans); overflow-wrap: anywhere; }
.tk-of.tall { flex-direction: column; align-items: stretch; }
.tk-of.tall img { width: 100%; height: auto; flex: 1; min-height: 0; object-position: 50% 40%; }
.tk-of.tall > span { flex: none; height: auto; min-height: 44px; padding-block: 7px; }
.tk-year, .msgs button.tk-year { position: absolute; min-height: 0; padding: 3px 6px; border: 0; border-radius: 3px; background: none; color: var(--ink); font: 750 clamp(19px, 1.2vw, 22px)/1 var(--head); text-align: left; }
.msgs button.tk-year { min-height: 32px; padding: 0 3px; margin-left: 3px; }
.msgs button.tk-year:hover { background: var(--ink); color: var(--page); }
.tk-event { position: absolute; padding: 2px 6px; border-radius: 0 3px 3px 0; background: var(--page); color: var(--ink); font-size: 13px; font-weight: 600; line-height: 1.3; white-space: nowrap; }
.tk-event.end { border-radius: 3px 0 0 3px; }
.tk-mark { position: absolute; width: 1px; background: color-mix(in srgb, var(--ink) 30%, transparent); pointer-events: none; }
.tk-ring { position: absolute; z-index: 5; width: 24px; height: 24px; margin: -12px; border: 3px solid var(--red); border-radius: 50%; pointer-events: none; }
.tk-tip { position: absolute; z-index: 6; width: 250px; background: var(--note); color: var(--paper-ink); box-shadow: var(--deep); pointer-events: none; }
.tk-tip img { display: block; width: 100%; height: 130px; object-fit: cover; object-position: 50% 20%; }
.tk-tip p { padding: 8px 11px 10px; border-top: 4px solid var(--c); }
.tk-tip b { display: block; font-weight: 650; line-height: 1.25; }
.tk-tip small { display: block; margin-top: 2px; font-size: 13px; color: var(--paper-soft); }
.tk-now { position: absolute; z-index: 6; width: 3px; margin-left: -1.5px; background: var(--red); pointer-events: none; }
.tk-now::before { content: ''; position: absolute; left: -7px; top: -8px; width: 17px; height: 17px; border-radius: 50%; background: var(--red); }
.tk-now b { position: absolute; left: 14px; top: -14px; padding: 3px 9px; border-radius: 3px; background: var(--red); color: var(--on); font: 750 21px/1.1 var(--head); white-space: nowrap; }
.tk-now.end b { left: auto; right: 16px; }

/* the chosen conversation: the map goes dark, its relatives come up into the light */
.msgs .tk-off, .msgs .tk-off:hover { position: absolute; inset: 0; z-index: 2; width: 100%; height: 100%; padding: 0; border: 0; border-radius: 0; background: var(--dim); cursor: default; }
.tk-lift { position: absolute; inset: 0; z-index: 3; pointer-events: none; }
.msgs .tk-up { position: absolute; z-index: 2; display: block; padding: 0; border: 0; border-radius: 0; background: var(--note); color: var(--paper-ink); box-shadow: var(--deep); text-align: left; pointer-events: auto; white-space: normal; }
.tk-up.now { outline: 3px solid var(--thread); outline-offset: 4px; }
.msgs .tk-up:not(.now):hover { background: var(--note); }
.tk-up:not(.now):hover .tk-tag b { text-decoration: underline; }
.tk-up .tk-pic { overflow: hidden; border: 4px solid var(--note); border-bottom: 0; background: #0c1011; }
.tk-up .tk-pic img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 0; }
.tk-up .tk-tag { padding: 7px 9px 9px; border-top: 4px solid var(--c); }
.tk-up .tk-tag b { display: block; font: 650 clamp(13.5px, 0.98vw, 14.5px)/1.24 var(--sans); overflow-wrap: anywhere; }
.tk-up .tk-tag small { display: block; margin-top: 3px; font-size: 13px; line-height: 1.3; color: var(--paper-soft); }
.tk-up.now .tk-tag { padding: 11px 13px 12px; }
.tk-up.now .tk-tag b { font: 750 clamp(25px, 1.9vw, 30px)/1 var(--head); }
.tk-word { padding: 8px 10px 9px; background: var(--chat); color: var(--ink); font-size: 13.5px; line-height: 1.32; overflow-wrap: anywhere; }
.tk-word b { display: block; }
.tk-up.now .tk-word { padding: 12px 14px; font-size: 16px; }
.ropes .string { stroke: var(--threadlight); stroke-width: 1.5; }
.tk-lift .ropes { z-index: 1; }
.tk-lift .pin { z-index: 3; }
.pin.low { width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px; }

/* the panel */
.msgs .side-sheet > h3 { font: 750 var(--t5)/1.05 var(--head); }
.tk-side-name { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 0 20px; align-items: start; }
.tk-side-shot { max-width: clamp(130px, 11vw, 210px); max-height: 170px; border: 5px solid var(--note); background: #0b0e0f; box-shadow: var(--deep); }
.side-top p .tk-kind[data-tone=answer] { color: var(--tk-answer); }
.side-top p .tk-kind[data-tone=refuted] { color: var(--tk-refuted); }
.side-lead p { margin: 0; font-weight: 550; }
.msgs .tk-rows button, .msgs .tk-jumps button { display: grid; grid-template-columns: 76px minmax(0, 1fr); gap: 13px; align-items: center; width: 100%; padding: 7px 0; border: 0; border-radius: 0; background: none; text-align: left; line-height: 1.25; }
.tk-rows img { width: 76px; height: 52px; object-fit: cover; object-position: 50% 8%; background: var(--page3); }
.tk-rows b { font-weight: 650; }
.tk-rows b { display: block; }
.tk-rows small { display: block; margin-top: 2px; font-size: 14px; font-weight: 400; color: var(--soft); }
.tk-rows button:hover b, .tk-jumps button:hover [data-raw] { text-decoration: underline; text-decoration-color: var(--soft); text-underline-offset: 0.15em; }
.tk-date { display: grid; grid-template-columns: auto 1fr; align-content: center; column-gap: 6px; width: 76px; height: 52px; padding-left: 8px; background: var(--page2); line-height: 1; }
.tk-date b { grid-row: 1 / 3; font: 800 32px/1 var(--head); }
.tk-date span { align-self: end; font-size: 13px; font-weight: 600; text-decoration: none; }
.tk-date small { margin-top: 3px; font-size: 13px; }
.tk-finds { display: grid; gap: 8px; }
.msgs .tk-finds button { display: grid; grid-template-columns: 104px minmax(0, 1fr); align-items: center; min-height: 70px; padding: 0; border: 0; border-radius: 0; background: var(--page2); text-align: left; overflow: hidden; }
.msgs .tk-finds button:hover { background: var(--page3); }
.tk-finds :is(img, i) { display: grid; place-items: center; width: 104px; height: 100%; min-height: 70px; max-height: 84px; object-fit: cover; object-position: 50% 0; border-right: 5px solid var(--state); background: var(--page3); }
.tk-finds button > span { padding: 7px 14px; }
.tk-finds b { display: block; font-weight: 650; line-height: 1.25; }
.tk-finds small { font-size: 14px; font-weight: 600; color: var(--state); }
.tk-go { margin-top: 18px; }
.msgs .tk-jumps li { border-top: 1px solid var(--rule); }
.msgs .tk-jumps li:first-child { border: 0; }
.msgs .tk-jumps button { grid-template-columns: 30px minmax(0, 1fr); align-items: start; padding: 10px 0; line-height: 1.4; }
.msgs .tk-jumps button:has(img) { grid-template-columns: 30px minmax(0, 1fr) 84px; }
.sheet-page .tk-jumps .who { display: inline; }
.tk-jumps small { display: inline; margin-left: 8px; font-size: 14px; color: var(--soft); }
.tk-jumps span > span[data-raw] { display: block; overflow-wrap: anywhere; }
.tk-jumps img { width: 84px; height: 62px; object-fit: cover; border: 3px solid var(--note); }
.tk-n { display: grid; place-items: center; flex: none; width: 34px; height: 34px; border-radius: 50%; background: radial-gradient(circle at 35% 28%, #ff8f8b, #d62b33 55%, #a5151d); box-shadow: 2px 4px 6px rgb(0 0 0 / 0.5); color: #ffffff; font: 700 16px/1 var(--sans); }
.tk-jumps .tk-n { width: 30px; height: 30px; font-size: 15px; }
.tk-about > * + *, .tk-about > section > * + * { margin-top: var(--s3); }
.tk-about > summary { display: none; }
.sheet-page .tk-about h3 { margin: var(--s6) 0 0; font: 750 var(--t5)/1.05 var(--head); }
.tk-about .check { margin-top: var(--s3); }

/* messages on one common ground */
.tk-flow { position: relative; z-index: 1; padding: 14px 0 22px; border-radius: 6px; background: var(--chat); box-shadow: var(--deep); }
.tk-flow.few { margin-inline: -8px; padding: 6px 0 12px; box-shadow: none; }
.tk-flow .post { position: relative; margin: 0; padding: 9px 26px 3px 22px; border-radius: 0; background: none; }
.tk-flow.few .post { padding: 9px 14px 5px 12px; }
.tk-flow .post:hover { background: color-mix(in srgb, var(--ink) 4%, transparent); }
.tk-flow .post > .msg-body { min-width: 0; }
.tk-flow .post .body { max-width: 52rem; }
.tk-flow .post .body:has(pre) { max-width: none; }
.tk-flow .post .body.cut { max-height: 19rem; overflow: hidden; mask-image: linear-gradient(#000 80%, transparent); }
.tk-whole { margin-top: 4px; font-size: 14px; }
.tk-flow .post.same { padding-top: 2px; }
.tk-flow .same > :is(.face, .msg-head) { display: none; }
.tk-flow .same > .msg-body { grid-column: 2; }
.tk-flow .same > .when { grid-column: 1; align-self: start; font-size: 12px; line-height: 23px; color: var(--soft); text-align: right; opacity: 0; font-variant-numeric: tabular-nums; }
.tk-flow .same:is(:hover, :focus-within, .on) > .when { opacity: 1; }
.tk-flow .post.main { margin: 7px 0; padding-block: 12px 10px; background: linear-gradient(90deg, color-mix(in srgb, var(--thread) 15%, transparent), transparent 70%); }
.tk-flow .main > .tk-n { position: absolute; grid-column: auto; left: -60px; top: 14px; }
.tk-flow .with-step:not(.main) { box-shadow: inset 4px 0 0 var(--line); }
.tk-flow .post[aria-current=true]:not(.main) { box-shadow: inset 4px 0 0 var(--red); }
.tk-flow .post .shots { max-width: 42rem; }
.tk-flow .post .shots.one .shot { width: fit-content; }
.tk-flow .post .shots.one .shot { max-width: min(100%, 560px); }
.tk-flow .post .shots.one .shot img { max-width: 100%; max-height: 420px; }
.tk-flow .post .quoted { margin: 7px 0 0; max-width: 44rem; }
.tk-reply, .msgs .tk-reply { grid-column: 1 / -1; position: relative; display: flex; align-items: center; gap: 7px; width: 100%; min-width: 0; min-height: 32px; margin: -6px 0 -2px; padding: 0 0 0 52px; border: 0; background: none; color: var(--soft); font-size: 14px; text-align: left; }
.tk-reply::before { content: ''; position: absolute; left: 19px; top: 50%; width: 28px; height: 11px; border: solid var(--faint); border-width: 2px 0 0 2px; border-radius: 6px 0 0 0; }
.tk-reply .face { width: 20px; height: 20px; font-size: 13px; }
.tk-reply b { flex: none; max-width: 40%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tk-reply [data-raw] { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.msgs .tk-reply:hover { background: none; color: var(--ink); }
.msg.with-reply > .face { grid-row: 2 / 5; }
.tk-extra { max-width: 40rem; margin-top: 7px; padding: 8px 13px 10px; border-left: 4px solid var(--faint); border-radius: 4px; background: color-mix(in srgb, var(--ink) 6%, transparent); }
.tk-extra .body { font-size: 15px; }
.tk-extra .body.cut { max-height: 9rem; }
.tk-extra.forwarded { background: none; }
.tk-extra.forwarded .note { font-style: italic; }
.tk-flow .pause { display: flex; align-items: center; gap: 14px; margin: 0; padding: 12px 26px 8px 22px; font-size: 14px; color: var(--soft); }
.tk-flow.few .pause { padding: 9px 14px 5px; }
.tk-flow .pause:is(::before, ::after) { content: ''; flex: 1; border: 0; height: 1px; background: var(--rule); }
.tk-flow .pause b { font-weight: 650; color: var(--ink); }
.tk-topic { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 12px; margin: 16px 0 6px; padding: 10px 26px 10px 74px; background: var(--page2); font-size: 14px; color: var(--soft); }
.tk-topic .plain { font: 750 var(--t4)/1.1 var(--head); color: var(--ink); text-align: left; }
.tk-topic.now { box-shadow: inset 5px 0 0 var(--red); }
.in-find { display: flex; gap: var(--s2); margin-top: var(--s2); min-height: 1.75rem; align-items: start; text-align: left; }
.in-find .glyph { margin-top: 0.15em; }
.tk-flow .post > .post-acts { position: absolute; grid-column: auto; right: 12px; top: -16px; z-index: 2; display: none; gap: 6px; }
.tk-flow .post:is(:hover, :focus-within, .on) > .post-acts { display: flex; }
.msgs .post-acts > * { display: inline-flex; align-items: center; min-height: 32px; padding: 2px 10px; border: 1px solid var(--line); background: var(--page); color: var(--ink); font-size: 14px; white-space: nowrap; }
.msgs .post-acts > :hover { background: var(--page3); }
.tk-flow .talk-more { display: block; width: calc(100% - 44px); min-height: 40px; margin: 6px 22px; }
.tk-flow [hidden] { display: none; }

/* one conversation */
.tk-read { min-width: 0; }
.tk-strip { position: sticky; top: 0; z-index: 5; display: flex; flex-wrap: wrap; align-items: center; gap: 6px 18px; min-height: 56px; padding: 9px var(--pad); background: var(--page); box-shadow: 0 8px 18px var(--fall); font-size: 15px; color: var(--soft); }
.tk-strip b { font-size: 17px; font-weight: 700; color: var(--ink); }
.tk-strip-acts { display: flex; flex-wrap: wrap; gap: 6px; margin-left: auto; }
.tk-sheet { position: relative; width: min(100% - 44px, 1080px); margin: 28px auto 40px; }
.tk-sheet.numbered { padding-left: clamp(62px, 5vw, 76px); }
.tk-sheet > .ropes { z-index: 0; }
.tk-read { overflow-anchor: none; }
.tk-read .talk-turn { min-height: 84px; width: min(100% - 44px, 1080px); margin: 0 auto 60px; padding: 0; border: 0; }
.msgs .tk-read .talk-turn button { background: var(--page); box-shadow: var(--shade); }
.msgs .tk-read .talk-turn button:hover { background: var(--page3); }

.tk-read.broad { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1124px); grid-template-rows: auto auto 1fr; align-items: start; }
.tk-read.broad > .tk-strip { grid-column: 1 / -1; }
.tk-read.broad > :is(.tk-sheet, .talk-turn) { grid-column: 2; }
.tk-read.broad > .talk-pics { position: sticky; top: 56px; grid-row: 2 / 4; max-height: calc(100dvh - var(--top) - 56px); overflow-y: auto; padding: 28px 0 28px var(--pad); }
.tk-read.broad .talk-pics > h3 { margin: 0 0 12px; font: 750 28px/1 var(--head); color: var(--ink); }
.tk-read.broad .mini .shot { aspect-ratio: 1.5; }
@media (min-width: 1700px) { .tk-read:not(.broad) :is(.tk-sheet, .talk-turn) { width: min(100% - 44px, 1240px); margin-right: 22px; } }

/* somebody came */
.tk-came { padding: 2px 0; }
.tk-came > summary { width: max-content; max-width: calc(100% - 44px); margin: 0 22px; padding: 6px 0; font-size: 14.5px; color: var(--soft); cursor: pointer; }
.tk-came > summary:hover { color: var(--ink); text-decoration: underline; text-underline-offset: 0.2em; }
.msgs .tk-rest { min-height: 40px; }

/* what can be chosen: one line, the rest behind a press */
.tk-bar > .tk-sum { font-size: 17px; font-weight: 600; }
.tk-bar > .tk-hint { max-width: 74ch; font-size: 16px; color: var(--soft); text-wrap: balance; }
.tk-choice select, .tk-order select { width: auto; max-width: 27rem; min-height: 40px; }
.tk-right .chip { min-height: 40px; }
.tk-inside { flex: 1 0 100%; display: flex; flex-wrap: wrap; align-items: center; gap: 10px 26px; padding-top: 10px; border-top: 1px solid var(--rule); }
.tk-inside[hidden] { display: none; }
.tk-when { display: flex; flex-wrap: wrap; gap: 2px; }
.msgs .tk-when button { min-height: 36px; padding: 0 clamp(6px, 0.6vw, 9px); border: 0; background: none; font-weight: 600; font-size: 15px; font-variant-numeric: tabular-nums; }
.msgs .tk-when button:hover { background: var(--page3); }
.msgs .tk-when button[aria-pressed=true] { background: var(--ink); color: var(--page); }
.tk-key b { display: none; }

/* the list: a year, its days, what it was about, and a piece of the proof */
.tk-list { min-height: var(--page-high, calc(100dvh - var(--top))); background: var(--page); }
.tk-list > .tk-bar { position: sticky; top: 0; }
.tl-year { display: grid; grid-template-columns: clamp(96px, 9vw, 190px) minmax(0, 1fr); padding: 0 var(--pad); }
.tl-year + .tl-year { border-top: 1px solid var(--rule); }
.sheet-page .tl-year > h3 { position: sticky; top: 74px; align-self: start; padding-top: 20px; font: 850 clamp(34px, 3.5vw, 68px)/0.86 var(--head); color: var(--ink); }
.msgs .tl-row { display: grid; grid-template-columns: 72px minmax(0, 1fr) clamp(280px, 27vw, 420px); gap: 4px clamp(18px, 2vw, 34px); align-items: center; width: 100%; min-height: 0; padding: 14px 0; border: 0; border-radius: 0; background: none; text-align: left; white-space: normal; line-height: 1.42; }
.tl-row + .tl-row { border-top: 1px solid var(--rule); }
.msgs .tl-row:hover { background: var(--page2); box-shadow: -12px 0 0 var(--page2), 12px 0 0 var(--page2); }
.tl-row > time { align-self: start; padding-top: 3px; font-size: 16px; color: var(--soft); white-space: nowrap; }
.tl-words { display: grid; gap: 4px; align-self: start; }
.tl-words > b { font: 700 clamp(21px, 1.55vw, 26px)/1.12 var(--head); color: var(--ink); text-wrap: pretty; }
.tl-row:hover .tl-words > b { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.14em; }
.tl-lead { max-width: 74ch; font-size: 16px; font-weight: 400; color: var(--ink); text-wrap: pretty; }
.tl-words > small { display: flex; flex-wrap: wrap; gap: 0 16px; font-size: 14.5px; font-weight: 400; color: var(--soft); }
.tl-shot { justify-self: end; width: 100%; height: clamp(104px, 8.4vw, 150px); object-fit: cover; object-position: 50% 12%; background: var(--page3); }
.tl-quote { display: grid; grid-template-columns: 34px minmax(0, 1fr); gap: 1px 11px; padding: 11px 14px 12px; background: var(--page2); font-size: 15px; font-weight: 400; line-height: 1.38; overflow-wrap: anywhere; }
.tl-row:hover .tl-quote { background: var(--page3); }
.tl-quote > .face { grid-row: 1 / 3; width: 34px; height: 34px; }
.tl-quote > .who { font-size: 15px; font-weight: 650; }
.msgs .tl-row.slight { grid-template-columns: 72px minmax(0, 1fr); padding: 8px 0; }
.tl-row.slight .tl-words { grid-template-columns: minmax(0, 1fr) auto; align-items: baseline; column-gap: 24px; }
.tl-row.slight .tl-words > b { font: 550 16px/1.35 var(--sans); }
.tl-end { display: flex; flex-wrap: wrap; gap: 12px; padding: 22px var(--pad) 56px calc(var(--pad) + clamp(96px, 9vw, 190px)); }
.msgs .tk-more { min-height: 44px; padding: 0 20px; background: var(--page2); color: var(--ink); }
.msgs .tk-more:hover { background: var(--page3); }
.tk-more[hidden] { display: none; }
.tk-list .talk-empty { padding-inline: var(--pad); }
@media (min-width: 2200px) { .tl-rows { display: grid; grid-template-columns: 1fr 1fr; column-gap: 60px; } .tl-rows > .tl-row:nth-child(2) { border-top: 0; } .msgs .tl-row { grid-template-columns: 72px minmax(0, 1fr) 320px; } }

/* where the panel takes room the head gets shorter */
@media (min-width: 860.1px) { @container tk-top (max-width: 1500px) { .tk-find button { display: none; } } }
@container tk-top (max-width: 900px) { .msgs .talk-tabs [role=tab] { padding: 0 5px; } .msgs .talk-tabs [aria-selected=true]::after { left: 5px; right: 5px; } }
@media (min-width: 1100px) and (max-width: 1340px) { .has-side .tk-top { gap: 14px; } }
@media (min-width: 860.1px) and (max-width: 1240px) { .has-side .tk-top { flex-wrap: wrap; } .has-side .tk-find { flex: 1 0 100%; margin: 0; } }
@container tk-top (max-width: 1360px) {
  .sheet-page .tk-top > h2 { flex: 0 1 auto; min-width: 190px; white-space: normal; text-wrap: balance; }
}

@media (max-width: 1179.9px) {
  .tk-top { flex-wrap: wrap; row-gap: 0; }
  .sheet-page .tk-top h2 { white-space: normal; flex: 1 0 100%; }
  .msgs button.tk-year { margin-left: 1px; padding: 0; font-size: 17px; }
}
@media (prefers-reduced-motion: no-preference) {
  :root:not([data-motion=less]) .tk-flow .now { animation: tk-found 1.8s ease-out; }
}
@keyframes tk-found { 0%, 40% { background-color: color-mix(in srgb, var(--thread) 34%, transparent); } }

@media (max-width: 860px), (max-height: 520px) {
  .tk-top { gap: 4px 10px; padding: 12px 14px 0; }
  .tk-top > .quiet { order: -1; }
  .talk-tabs { order: 3; width: calc(100% + 28px); margin: 0 -14px; padding: 0 6px; overflow-x: auto; scrollbar-width: none; background: none; }
  .msgs .talk-tabs [role=tab] { flex: 1 0 auto; min-height: 48px; padding: 0 5px; font-size: clamp(13.5px, 3.75vw, 15px); letter-spacing: -0.01em; }
  .tk-find, .tk-find:focus-within { order: 2; position: static; flex: 1 0 100%; width: auto; margin: 6px 0 0; box-shadow: none; }
  .tk-find input { height: 44px; }
  .tk-bar { gap: 8px; padding: 10px 14px; box-shadow: none; border-bottom: 1px solid var(--rule); }
  .tk-right { flex-wrap: wrap; flex: 1 0 100%; }
  .msgs .tk-key button { min-height: 44px; }
  .msgs:is(.view-all, .view-pictures, .view-q, .view-link, .view-map) { gap: var(--s3); padding-inline: 14px; }
  .msgs:is(.view-all, .view-pictures, .view-q, .view-link, .view-map) > .tk-top { margin: 0 -14px; }

  .tk-map { display: block; height: auto; }
  .tk-field { overflow: visible; padding-bottom: 40px; }
  .tk-canvas { touch-action: pan-y; }
  .tk-right { margin: 0; }
  .tk-right label > span:last-child { font-size: 14.5px; }
  .msgs .tk-play { width: 44px; height: 44px; }
  .msgs button.tk-year { min-height: 36px; padding: 0 2px; font-size: 18px; overflow: visible; }
  .tk-field .tk-tile b, .tk-field .tk-tile:is([data-ground=cards], [data-ground=bunker], [data-ground=transmission]) b { font-size: 21px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .tk-field .tk-of b { font-size: 15px; }
  .tk-of img { width: 60px; }

  .tk-list > .tk-bar { position: static; }
  .tk-bar > .tk-sum { flex: 1 0 100%; font-size: 16px; }
  .tk-bar > .tk-hint { flex: 1 0 100%; }
  .tk-inside { display: grid; gap: 12px; }
  .msgs .tk-inside select { width: 100%; }
  .tk-when { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
  .tk-when > :first-child { grid-column: span 3; }
  .msgs .tk-when button { flex: 1 1 auto; justify-content: center; text-align: center; min-height: 44px; padding: 0 11px; background: var(--page2); }
  :is(.tk-choice, .tk-order) select { min-height: 44px; }
  .tk-choice { flex: 1 1 auto; }
  .tk-choice select { width: 100%; max-width: none; }
  .msgs :is(.tk-filter, .tk-right .chip) { min-height: 44px; }
  .tl-year { display: block; padding: 0 14px; }
  .sheet-page .tl-year > h3 { position: static; padding: 20px 0 6px; font-size: 44px; }
  .msgs .tl-row { grid-template-columns: minmax(0, 1fr) 104px; gap: 3px 14px; padding: 12px 0; }
  .tl-row > time { grid-column: 1; padding: 0; font-size: 14.5px; }
  .tl-words { grid-column: 1; }
  .tl-words > b { font-size: 21px; }
  .tl-shot { grid-column: 2; grid-row: 1 / 3; align-self: center; width: 104px; height: 84px; }
  .tl-quote { grid-column: 1 / -1; margin-top: 6px; }
  .tl-row:has(.tl-quote) :is(time, .tl-words) { grid-column: 1 / -1; }
  .msgs .tl-row.slight { grid-template-columns: minmax(0, 1fr); }
  .tl-row.slight .tl-words { grid-template-columns: minmax(0, 1fr); }
  .tl-end { padding: 18px 14px 40px; }
  .msgs .tk-more { width: 100%; justify-content: center; margin-top: 14px; }

  .tk-talk { display: flex !important; flex-direction: column; background: var(--page); }
  .tk-talk > .side-sheet { display: contents; }
  .tk-talk > .side-sheet > * { order: -1; margin-inline: 14px; }
  .tk-talk > .side-sheet > .fix { position: sticky; top: 0; z-index: 6; margin: 0; padding: 0 6px 0 14px; background: var(--page); }
  .tk-talk > .side-sheet > .side-top { margin-inline: 0; }
  .tk-about { margin-bottom: 10px; }
  .msgs .side-sheet .side-top { padding-inline: 14px; }
  :where(.page-messages) .side-sheet { padding-inline: 14px; }
  .tk-about > summary { display: flex; align-items: center; min-height: 44px; font-weight: 650; cursor: pointer; }
  .tk-about[open] > summary { margin-bottom: -12px; }
  .tk-strip { position: static; padding: 9px 14px; box-shadow: none; border-top: 1px solid var(--rule); }
  .tk-strip-acts { margin: 0; }
  .tk-sheet, .tk-sheet.numbered { width: 100%; margin: 0 0 20px; padding: 0; }
  .tk-sheet > .ropes { display: none; }
  .tk-flow { border-radius: 0; box-shadow: none; padding-top: 4px; }
  .tk-flow .post, .tk-flow.few .post { padding-inline: 14px; }
  .tk-flow .post.main { box-shadow: inset 5px 0 0 var(--red); }
  .tk-flow .main > .tk-n { display: none; }
  .tk-flow .pause { padding-inline: 14px; }
  .tk-topic { padding: 12px 14px; }
  .tk-topic .plain { min-height: 44px; }
  .msgs .tk-reply { min-height: 44px; padding-left: 47px; }
  .tk-said.ways { gap: 0 20px; height: auto; }
  .tk-said.ways button { min-height: 44px; margin-block: 0; }
  .tk-flow .post:is(:hover, :focus-within):not(.on) > .post-acts { display: none; }
  .tk-flow .post > .post-acts { position: static; grid-column: 2; flex-wrap: wrap; margin-top: 8px; }
  .msgs .post-acts > * { min-height: 44px; }
  .in-find { min-height: 44px; align-items: center; }
  .in-find .glyph { margin-top: 0; }
  .tk-flow .talk-more { width: calc(100% - 28px); min-height: 48px; margin-inline: 14px; }
  .tk-read .talk-turn { width: calc(100% - 28px); margin-bottom: 30px; }
  .msgs .tk-read .talk-turn button { background: var(--page2); box-shadow: none; }
}

/* The chart and its controls use the two panes of the reading room. */
@media (min-width: 1150px) and (min-height: 540px) {
  :root[data-look=place] .view-chart:not(.has-side) .tk-map {
    position: relative;
    isolation: isolate;
    grid-template-columns: 14% 51% 6.5% 20.5% 8%;
    grid-template-rows: 9.5% auto minmax(0,1fr) 34.5%;
  }
  :root[data-look=place] .view-chart:not(.has-side) .tk-map::before {
    content: ''; position: absolute; inset: 0; z-index: -1;
    background: url("__place-messages-back-dark__") center / 100% 100% no-repeat;
    filter: brightness(.32);
  }
  :root[data-look=place] .view-chart:not(.has-side) .tk-field {grid-area: 2 / 2 / 4 / 3; --tk-pane: 1; scroll-snap-type: y mandatory;}
  :root[data-look=place] .view-chart:not(.has-side) .tk-map > :is(.tk-top,.tk-bar) {
    grid-column: 4; padding: 0 4px; gap: 5px; flex-wrap: wrap; align-content: start;
    min-height: 0; overflow: auto; background: none; box-shadow: none;
  }
  :root[data-look=place] .view-chart:not(.has-side) .tk-map > .tk-top {grid-row: 2; height:max-content; max-height: 30vh}
  :root[data-look=place] .view-chart:not(.has-side) .tk-map > .tk-bar {grid-row: 3; margin-top: 8px}
  :root[data-look=place] .view-chart .tk-map .tk-top > h2 {white-space: normal; font: 710 clamp(22px,1.85vw,38px)/1 var(--head); width:100%}
  :root[data-look=place] .view-chart .tk-map :is(.talk-tabs,.tk-right) {display:flex; flex-wrap:wrap; width:100%; gap: 2px 5px}
  :root[data-look=place] .view-chart .tk-map .talk-tabs [role=tab] {min-height: 31px; padding-inline: 4px}
}

@media (min-width:1150px) and (min-height:540px) {
  :root[data-look=place] body:has(.view-chart:not(.has-side) .tk-map) #way:has(#way-back:not([hidden])) {
    position:fixed; z-index:12; inset:auto auto clamp(16px,3.2vh,34px) clamp(14px,1.5vw,36px); width:auto; min-height:0;
    height:auto; padding:0; background:none; border:0; box-shadow:none;
  }
  :root[data-look=place] body:has(.view-chart:not(.has-side) .tk-map) #way #way-back {
  position: static; z-index: 12; inset: auto auto clamp(16px,3.2vh,34px) clamp(14px,1.5vw,36px);
  display: inline-flex; justify-content: center; align-items: center; gap: .25em;
  width: clamp(150px,10vw,209px); height: clamp(50px,5.9vh,68px); padding: 0 16px;
  color: #f9f2dd; font: 740 clamp(24px,1.6vw,35px)/1 var(--head);
  background: url("__return-slip__") center / 100% 100% no-repeat; border: 0; box-shadow: 0 5px 8px #0009; text-shadow: 0 2px 2px #080b0d;
  }
  :root[data-look=place] body:has(.view-chart:not(.has-side) .tk-map) #way #way-back:hover { filter:brightness(1.22) }
  :root[data-look=place] .view-chart:not(.has-side) .tk-top .tk-find { margin-inline: 0; flex: 1 0 100%; width: 100%; min-width: 0; }
  :root[data-look=place] .view-chart:not(.has-side) .tk-top .tk-find input { width: 100%; flex: 1 1 auto; }
  :root[data-look=place] .view-chart:not(.has-side) .tk-field .tk-tile,
  :root[data-look=place] .view-chart:not(.has-side) .tk-field .tk-inner { scroll-snap-align:start }
  :root[data-look=place] .view-chart:not(.has-side) .tk-field .tk-tile b { font-size:clamp(16px,1.1vw,22px) }
}

@media (min-width:1150px) and (min-height:540px) and (max-height:710px) {
  :root[data-look=place] .view-chart:not(.has-side) .tk-map > .tk-bar { margin-top: 4px; gap:3px }
  :root[data-look=place] .view-chart:not(.has-side) .tk-map > .tk-top { gap: 3px; }
  :root[data-look=place] .view-chart:not(.has-side) .tk-map .tk-hint { font-size:15px; line-height:1.2; text-wrap:pretty }
  :root[data-look=place] .view-chart:not(.has-side) .tk-map .talk-tabs [role=tab] { min-height:27px }
  :root[data-look=place] .view-chart:not(.has-side) .tk-map .tk-find input { height:32px; min-height:32px }
}
}`;J("talkbook",nt.replace("__place-messages-back-dark__",N["place-messages-back-dark"]).replace("__return-slip__",N["place-map-slip"]));var kt=1420070400000n,rt=1200,mt=22,ft=420,pt=6,wt=560,ut=420,S=new Map;function D(t,e){return S.has(t)||S.set(t,e().catch(i=>{throw S.delete(t),i})),S.get(t)}var bt=()=>D("columns",async()=>{let t=await q("talkmap"),e=new Map,i=new Map,o=0n,n=t.rows.map(([s,r,,h,l,c,k,g,d,m,b,dt],lt)=>{o+=[...s].reduce((u,L)=>u*36n+BigInt(parseInt(L,36)),0n);let[xt,ht,gt]=t.places[r],R=Number(((o>>22n)+kt)/1000n),M={n:lt,id:String(o),began:R,year:Number(f(R).slice(0,4)),section:t.sections[xt],place:r,part:ht,inside:gt,channel:t.channels[h],size:l,weight:c,tone:k===1?"answer":k===2?"refuted":c===3?"main":"plain",finds:g.map(u=>t.finds[u]),main:d.map(([u,L])=>({i:m+u,spot:L})),i:m,shot:b?{key:b[0],w:b[1],h:b[2]}:null,line:dt||null};return e.set(M.id,M),M}),p=0;for(let[s,r,h]of t.ties){p+=s;for(let[l,c]of[[p,p+r],[p+r,p]])i.set(l,[...i.get(l)||[],[c,h]])}return{rows:n,at:e,kin:i,part:t.part,sections:t.sections,places:t.places.map(([s,r,h],l)=>({n:l,section:t.sections[s],name:r,finds:h}))}});async function te(){let[t,e]=await Promise.all([bt(),D(`names ${I()}`,()=>q("talkmap",{names:1}))]);return{...t,title:i=>y(e.titles[i.n]),nameOf:i=>y(e.places[i.n]),say:async i=>y((await D(`say ${I()} ${Math.floor(i.n/t.part)}`,()=>q("talkmap",{k:Math.floor(i.n/t.part)})))[i.n%t.part])}}var vt=(t,e,i=pt)=>(t.kin.get(e.n)||[]).map(([o,n])=>[t.rows[o],n]).sort((o,n)=>n[0].weight-o[0].weight||n[1]-o[1]).slice(0,i).map(([o])=>o).sort((o,n)=>o.began-n.began);function ee(t,e){let i=vt(t,e);return i.length?i:t.rows.filter(o=>o.place===e.place&&o!==e&&o.weight>1).sort((o,n)=>Math.abs(o.began-e.began)-Math.abs(n.began-e.began)).slice(0,pt-1).sort((o,n)=>o.began-n.began)}var H=[["",()=>!0,"plain"],["main",t=>t.weight===3,"main"],["answer",t=>t.tone==="answer","answer"],["refuted",t=>t.tone==="refuted","refuted"]],yt=t=>H.find(([e])=>e===(t||""))||H[0];function ae(t,e){let[i="",o=""]=(e.in||"").split("."),n=t.sections.includes(i)?i:"",p=t.places.filter(r=>r.section===n&&t.rows.some(h=>h.place===r.n)),s=p.find(r=>r.name===o)||(p.length===1?p[0]:null);return{section:n,place:s,places:p,alone:p.length===1,year:/^\d{4}$/.test(e.year||"")?Number(e.year):0,kind:yt(e.kind)}}var ie=({section:t,place:e})=>i=>(!t||i.section===t)&&(!e||i.place===e.n),zt=t=>x(`flow.group.${t}`),oe=(t,{section:e,place:i,alone:o})=>e?i&&!o?t.nameOf(i):zt(e):"",ne=(t,e,i)=>a("div",{class:"tk-key",role:"group","aria-label":x("chatmap.kinds")},H.map(([o,n,p])=>{let s=t.filter(n).length,r=(e.kind||"")===o;return a("button",{type:"button","data-keep":`kind-${o}`,disabled:!s&&!r,"aria-pressed":String(r),onclick:()=>i({kind:r?"":o,open:""})},a("span",{"aria-hidden":"true"},a("i",{"data-tone":p})),x(`chatmap.kind.${o||"all"}`),a("b",{},z(s)))})),w=!1;function re({lead:t,choice:e,chips:i=[],inside:o,more:n}){let p=a("div",{class:"tk-inside",id:"tk-inside",hidden:!w},o),s=a("button",{type:"button",class:"quiet tk-filter","data-keep":"filter","aria-expanded":String(w),"aria-controls":"tk-inside",onclick:()=>{w=!w,p.hidden=!w,s.setAttribute("aria-expanded",String(w))}},x("filter"));return a("div",{class:"tk-bar"},t,a("div",{class:"tk-right"},n,i.map(([r,h])=>a("button",{type:"button",class:"chip","aria-label":x("talk.off",{name:v(r)}),onclick:h},r," ×")),e,s),p)}function jt(t,e=5){let i=[...t.children].slice(e);if(i.length<2)return[t];for(let n of i)n.hidden=!0;let o=a("button",{type:"button",class:"plain tk-rest",onclick:()=>{for(let n of i)n.hidden=!1;o.remove()}},x("talk.allof",{n:z(t.children.length)}));return[t,o]}var st=t=>`${P(t.began)}, ${v(j(t.size,"message"))}`,pe=(t,e,i,o={})=>a("button",{type:"button",...o,class:`tk-tile${o.class?` ${o.class}`:""}`,"data-ground":t},Q(t),a("span",{},a("b",{},e),a("small",{},z(i)))),$t=t=>t.tone!=="plain"&&a("b",{class:"tk-kind","data-tone":t.tone},x(`chatmap.is.${t.tone}`)),qt=new Set(["461904874536304642","464101057417445376"]),se=(t,e)=>a("div",{class:"side-top"},a("div",{class:"tk-side-name"},a("div",{},a("h2",{},t.title(e)),ot(e.id),a("p",{},$t(e),a("span",{},qt.has(e.id)?j(e.size,"message"):st(e)))),e.shot&&a("img",{class:"tk-side-shot",src:T(e.shot),alt:""})));function Ot(t){if(t.shot)return a("img",{src:T(t.shot),alt:"",loading:"lazy",decoding:"async"});let[e,i,o]=P(t.began).replace(/\./g,"").split(" ");return a("span",{class:"tk-date","aria-hidden":"true"},a("b",{},e),a("span",{},i),a("small",{},o))}var de=(t,e,i)=>a("ol",{class:"plainlist tk-rows"},e.map(o=>a("li",{},a("button",{type:"button",onclick:()=>i(o)},Ot(o),a("span",{},a("b",{},t.title(o)),a("small",{},st(o)))))));function le(t,{finds:e,pick:i}){let o=t.finds.map(n=>e.at.get(n)).filter(Boolean);return o.length>0&&[a("h3",{},x(o.length>1?"chatmap.finds":"chatmap.find")),jt(a("div",{class:"tk-finds"},o.map(n=>a("button",{type:"button","data-state":$(n,e.day),onclick:()=>i(n.id)},n.picture?a("img",{src:K(n),alt:"",loading:"lazy"}):a("i",{},G($(n,e.day))),a("span",{},a("b",{},W(n.title)),a("small",{},x(`flow.state.${$(n,e.day)}`)))))))]}var _t=(t,e)=>C(typeof t=="object"?t?.t:t||"").slice(0,e);function St(t){if(!t.text)return"";let e=a("div",{class:"body original","data-raw":""},A(t.text,t.quoted));if(t.text.length<rt&&t.text.split(`
`).length<mt)return e;e.classList.add("cut");let i=a("button",{type:"button",class:"plain tk-whole",onclick:()=>(e.classList.remove("cut"),i.remove())},x("puzzle.whole"));return[e,i]}var Mt=t=>/^(?:\s*<?https?:\/\/\S+)+\s*$/.test(t),Lt=(t,e,i)=>a("button",{type:"button",class:"tk-reply",title:x("talk.answers"),onclick:()=>i(t.i)},X(t.who,t.key||t),a("b",{class:"who",style:`--hue:${V(t.who)}`},E(t.who)),a("span",{"data-raw":""},_t((e||"").replace(/^\[(file|файл)\] .*$/,""),160)||v(x("chatmap.file"))));function Nt(t,{who:e,when:i,stamp:o,answer:n,read:p,same:s=!1,previous:r,place:h,after:l}){let c=t.for&&t.quoted?.[t.for],k=c?[B(c,{bytes:_,open:p})]:[St(t),F(t.files,a,_),tt(t.text,t.quoted).map(d=>B(d,{bytes:_,open:p})),t.extra.filter(d=>d.what==="forwarded"||!Mt(d.text)||!t.text).map(d=>a("div",{class:`tk-extra ${d.what==="forwarded"?"forwarded":"page"}`},a("p",{class:"note"},x(d.what==="forwarded"?"card.forwarded":"talk.preview")),a("div",{class:`body original${d.text.length>rt/2?" cut":""}`,"data-raw":""},A(d.text)))),!t.text&&!t.files.length&&!t.extra.length&&a("p",{class:"soft"},x("card.notext"))],g=Z({name:e,messageId:t.key,shown:E(e),when:o??O(i),place:h,marks:[t.edited&&a("span",{class:"at"},x("mark.2")),t.pinned&&a("span",{class:"at"},x("talk.pinned"))],body:[k,l]});g.classList.add("post");for(let d of g.querySelectorAll(".shots.one .shot img"))d.style.width=`${Math.round(Math.min(d.width,wt,ut*d.width/(d.height||1)))}px`;if(s){let d=a("time",{class:"when"},O(i));g.classList.add("same"),g.prepend(d),U(r,t.key).then(m=>{m&&(g.classList.remove("same"),d.remove())})}if(n){let d=t.answers.find(({i:m})=>m===n.i);g.classList.add("with-reply"),g.prepend(Lt({...n,key:d?.key??n.key},d?.text,p))}return g}var It=(...t)=>a("p",{class:"pause"},a("span",{},...t)),Tt=(t,e)=>t.who===e.who&&e.when-t.when<ft&&f(t.when)===f(e.when);async function xe(t,e){let i=t.main.length?t.main:[{i:t.i,spot:0}],[o,n]=await Promise.all([at(i.map(({i:r})=>r)),Promise.all(i.map(({i:r})=>et(r)))]),p=a("div",{class:"tk-flow few"}),s=null;return i.forEach(({spot:r},h)=>{let l=n[h],c=o[h];if(!l||!c)return;let k={previous:s?.key,key:c.key,who:l.one.names[l.at],when:l.one.times[l.at],spot:r},g=s?r-s.spot-1:0,d=!s||f(s.when)!==f(k.when);g>0&&p.append(It(x("talk.between",{n:j(g,"message")}))),p.append(Nt(c,{...k,stamp:d?`${it(k.when)}, ${O(k.when)}`:void 0,answer:l.one.answers.get(l.at),read:e,same:!!s&&!g&&Tt(s,k)&&!l.one.answers.get(l.at)})),s=k}),{box:p,link:o[0]?.link||""}}var he=t=>Y(t.channel);export{te as a,vt as b,ee as c,H as d,yt as e,ae as f,ie as g,zt as h,oe as i,ne as j,re as k,jt as l,st as m,pe as n,$t as o,se as p,Ot as q,de as r,le as s,Nt as t,It as u,Tt as v,xe as w,he as x};
