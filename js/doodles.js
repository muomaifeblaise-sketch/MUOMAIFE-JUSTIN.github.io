/* ─────────────────────────────────────────────────────────────
   DOODLES — 64 hand-drawn doodles that pop, draw themselves and keep moving.
   Replaces the old sticker images. No images, no libraries: every doodle is
   a set of strokes in a 100×100 box, smoothed + wobbled so it looks hand drawn.

   Put <div class="dd" data-dd="hero|about|contact|projects"></div> in a
   position:relative section and this file does the rest.
   To add a doodle: add one entry to LIB below (see the helpers right above it).
   ───────────────────────────────────────────────────────────── */
(function (root) {
"use strict";

/* ───────── drawing helpers (pure, also used by the node preview) ───────── */
const rad = a => a * Math.PI / 180;
function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
const f1 = n => Math.round(n * 10) / 10;

/* stroke constructors: o = {k:0|1 colour, w:width×, f:filled, a:angle for splash drops} */
const S = (p, o) => Object.assign({ t: "s", p }, o);                 /* smooth open line   */
const Z = (p, o) => Object.assign({ t: "s", p, c: 1 }, o);           /* smooth closed loop */
const P = (p, o) => Object.assign({ t: "p", p }, o);                 /* sharp open line    */
const Q = (p, o) => Object.assign({ t: "p", p, c: 1 }, o);           /* sharp closed shape */
const F = (p, o) => Object.assign({ t: "s", p, c: 1, f: 1 }, o);     /* filled blob        */
const D = (d, o) => Object.assign({ t: "d", d }, o);                 /* raw svg path       */

function circ(cx, cy, r, n, rot) { n = n || 8; rot = rot || 0; const o = []; for (let i = 0; i < n; i++) { const a = rad(rot + i * 360 / n); o.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return o; }
function arc(cx, cy, r, a0, a1, n) { n = n || 8; const o = []; for (let i = 0; i <= n; i++) { const a = rad(a0 + (a1 - a0) * i / n); o.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return o; }
function dot(x, y, r, o) { return F(circ(x, y, r, 6, 20), Object.assign({ w: .35 }, o)); }
function head(x, y, ang, len, spread, o) { len = len || 15; spread = spread || 30; return P([[x - Math.cos(rad(ang - spread)) * len, y - Math.sin(rad(ang - spread)) * len], [x, y], [x - Math.cos(rad(ang + spread)) * len, y - Math.sin(rad(ang + spread)) * len]], o); }
function tangent(pts) { const a = pts[pts.length - 2], b = pts[pts.length - 1]; return Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; }
function star(cx, cy, R, r, n, rot, o) { const p = []; for (let i = 0; i < n * 2; i++) { const a = rad((rot || -90) + i * 180 / n), q = i % 2 ? r : R; p.push([cx + Math.cos(a) * q, cy + Math.sin(a) * q]); } return Q(p, o); }
function spark(cx, cy, R, o) { const k = R * .16; return D("M" + f1(cx) + " " + f1(cy - R) + "Q" + f1(cx + k) + " " + f1(cy - k) + " " + f1(cx + R) + " " + f1(cy) + "Q" + f1(cx + k) + " " + f1(cy + k) + " " + f1(cx) + " " + f1(cy + R) + "Q" + f1(cx - k) + " " + f1(cy + k) + " " + f1(cx - R) + " " + f1(cy) + "Q" + f1(cx - k) + " " + f1(cy - k) + " " + f1(cx) + " " + f1(cy - R) + "Z", o); }
function rays(cx, cy, r1, r2, angs, o) { return angs.map(a => P([[cx + Math.cos(rad(a)) * r1, cy + Math.sin(rad(a)) * r1], [cx + Math.cos(rad(a)) * r2, cy + Math.sin(rad(a)) * r2]], o)); }
function spiral(cx, cy, r0, r1, turns, n, rot) { const p = []; for (let i = 0; i <= n; i++) { const t = i / n, a = rad((rot || 0) + t * turns * 360), r = r0 + (r1 - r0) * t; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return p; }
function wave(x0, x1, y, amp, cycles, n) { const p = []; for (let i = 0; i <= n; i++) { const t = i / n; p.push([x0 + (x1 - x0) * t, y + Math.sin(t * cycles * Math.PI * 2) * amp]); } return p; }
function drop(cx, cy, h, w, ang, o) { /* teardrop pointing along ang (deg, 0 = up) */ const pts = [[0, -h], [w * .55, -h * .15], [w * .62, h * .35], [0, h * .62], [-w * .62, h * .35], [-w * .55, -h * .15]]; const a = rad(ang || 0), c = Math.cos(a), s = Math.sin(a); return Z(pts.map(q => [cx + q[0] * c - q[1] * s, cy + q[0] * s + q[1] * c]), o); }
function leaf(cx, cy, h, w, ang, o) { const pts = [[0, -h], [w, -h * .1], [w * .5, h * .7], [-w * .4, h * .6], [-w, -h * .15]]; const a = rad(ang || 0), c = Math.cos(a), s = Math.sin(a); return Z(pts.map(q => [cx + q[0] * c - q[1] * s, cy + q[0] * s + q[1] * c]), o); }

/* ───────── THE 64 ─────────
   m = what it does once it has popped in:
   twinkle spin wiggle pulse travel bob burst bounce shake flicker drift slide blink fall ball splash */
const LIB = [
/* 1–25: the reference sheet */
{ n: "rays",       m: "burst",   s: () => rays(50, 92, 34, 58, [-148, -112, -68, -32]).concat(rays(50, 92, 34, 58, [-90], { k: 1 })) },
{ n: "bang",       m: "shake",   s: () => [Z([[40, 8], [62, 10], [57, 62], [44, 62]]), Z(circ(50, 84, 7, 7), { k: 1 })] },
{ n: "sparkles",   m: "twinkle", s: () => [spark(40, 44, 32), spark(78, 80, 15, { k: 1 }), spark(82, 20, 9, { k: 1 })] },
{ n: "twin-leaf",  m: "wiggle",  s: () => [leaf(26, 52, 20, 14, -70), leaf(74, 52, 20, 14, 70, { k: 1 })] },
{ n: "flame",      m: "flicker", s: () => [P([[12, 92], [8, 40], [30, 62], [42, 10], [58, 56], [78, 26], [90, 62], [72, 94]])] },
{ n: "crown",      m: "bob",     s: () => [Q([[8, 82], [8, 34], [30, 56], [50, 20], [70, 56], [92, 34], [92, 82]]), P([[8, 82], [92, 82]], { k: 1 })] },
{ n: "cloud",      m: "drift",   s: () => [Z([[12, 72], [8, 56], [22, 46], [32, 30], [52, 24], [66, 36], [82, 34], [92, 52], [86, 68], [70, 74], [40, 76]])] },
{ n: "crest",      m: "travel",  s: () => [S([[4, 72], [16, 48], [26, 66], [38, 40], [48, 66], [60, 38], [72, 64], [84, 44], [96, 70]])] },
{ n: "curl",       m: "travel",  s: () => [S([[22, 94], [18, 62], [34, 28], [62, 22], [76, 44], [58, 60], [42, 46], [56, 32]])] },
{ n: "chevrons",   m: "slide",   s: () => [P([[14, 24], [44, 50], [14, 76]]), P([[48, 24], [78, 50], [48, 76]], { k: 1 })] },
{ n: "heart",      m: "pulse",   s: () => [Z([[50, 88], [18, 58], [10, 36], [26, 18], [44, 24], [50, 38], [58, 22], [76, 18], [90, 36], [82, 58]])] },
{ n: "chat-round", m: "bob",     s: () => [Z([[8, 42], [22, 20], [50, 12], [78, 20], [92, 42], [78, 66], [50, 72], [38, 72], [20, 92], [26, 68]]), dot(34, 42, 4.2, { k: 1 }), dot(50, 42, 4.2, { k: 1 }), dot(66, 42, 4.2, { k: 1 })] },
{ n: "chat-square", m: "wiggle", s: () => [Q([[10, 16], [90, 16], [90, 64], [46, 64], [22, 92], [26, 64], [10, 64]]), dot(32, 40, 4.2, { k: 1 }), dot(50, 40, 4.2, { k: 1 }), dot(68, 40, 4.2, { k: 1 })] },
{ n: "bolt",       m: "flicker", s: () => [Q([[62, 6], [22, 54], [48, 54], [36, 94], [80, 40], [56, 40], [74, 6]])] },
{ n: "bangs",      m: "shake",   s: () => [P([[36, 12], [30, 54]]), dot(28, 72, 5, { k: 1 }), P([[68, 12], [62, 54]]), dot(60, 72, 5, { k: 1 })] },
{ n: "sprout",     m: "wiggle",  s: () => [drop(50, 34, 28, 18, 0), drop(22, 70, 18, 12, -35, { k: 1 }), drop(78, 70, 18, 12, 35, { k: 1 })] },
{ n: "curve-arrow", m: "spin",   s: () => { const a = arc(48, 50, 30, -35, -300, 9); return [S(a)].concat(head(a[a.length - 1][0], a[a.length - 1][1], tangent(a), 16, 32)); } },
{ n: "pow",        m: "spin",    s: () => { const p = []; for (let i = 0; i < 24; i++) { const r = i % 2 ? 26 : 42 + ((i * 7) % 5); const a = rad(i * 15 + 4); p.push([50 + Math.cos(a) * r, 50 + Math.sin(a) * r]); } return [Q(p)]; } },
{ n: "twist",      m: "travel",  s: () => [S([[58, 6], [38, 22], [60, 38], [40, 54], [62, 70], [44, 94]])] },
{ n: "swoosh",     m: "slide",   s: () => [S([[8, 42], [40, 30], [88, 38]]), S([[20, 66], [56, 60], [94, 68]], { k: 1 })] },
{ n: "loop-line",  m: "travel",  s: () => [S([[4, 80], [26, 84], [48, 72], [70, 66], [86, 54], [76, 40], [64, 52], [78, 70], [96, 62]])] },
{ n: "grass-pop",  m: "burst",   s: () => [P([[10, 90], [22, 30], [34, 72], [48, 8], [60, 70], [76, 26], [86, 74], [94, 46]])] },
{ n: "hash",       m: "wiggle",  s: () => [P([[38, 10], [32, 90]]), P([[66, 8], [60, 88]]), P([[12, 38], [88, 33]], { k: 1 }), P([[10, 66], [86, 61]], { k: 1 })] },
{ n: "grr",        m: "shake",   s: () => [P([[10, 22], [38, 42], [12, 58]]), P([[90, 22], [62, 42], [88, 58]]), S([[26, 88], [50, 70], [74, 88]], { k: 1 })] },
{ n: "round-arrow", m: "spin",   s: () => { const a = arc(50, 52, 34, -60, 230, 10); return [S(a)].concat(head(a[a.length - 1][0], a[a.length - 1][1], tangent(a), 16, 32)); } },

/* 26–64: more of the same family */
{ n: "star",       m: "twinkle", s: () => [star(50, 52, 42, 19, 5, -90)] },
{ n: "plus",       m: "spin",    s: () => [P([[50, 12], [50, 88]]), P([[12, 50], [88, 50]], { k: 1 })] },
{ n: "cross",      m: "spin",    s: () => [P([[18, 18], [82, 82]]), P([[82, 18], [18, 82]], { k: 1 })] },
{ n: "ring",       m: "pulse",   s: () => [Z(circ(50, 50, 34, 9, 10)), Z(circ(50, 50, 18, 7, 40), { k: 1, w: .7 })] },
{ n: "spiral",     m: "travel",  s: () => [S(spiral(50, 50, 4, 40, 2.6, 28, -20))] },
{ n: "zig",        m: "travel",  s: () => [P([[6, 66], [20, 34], [34, 66], [48, 34], [62, 66], [76, 34], [92, 66]])] },
{ n: "wave",       m: "travel",  s: () => [S(wave(4, 96, 50, 18, 2.5, 20)), S(wave(10, 90, 78, 8, 2, 14), { k: 1, w: .7 })] },
{ n: "asterisk",   m: "spin",    s: () => [P([[50, 10], [50, 90]]), P([[16, 30], [84, 70]], { k: 1 }), P([[16, 70], [84, 30]])] },
{ n: "sun",        m: "burst",   s: () => [Z(circ(50, 50, 18, 7, 10), { k: 1 })].concat(rays(50, 50, 31, 46, [0, 45, 90, 135, 180, 225, 270, 315])) },
{ n: "moon",       m: "bob",     s: () => [Z([[62, 10], [36, 20], [22, 44], [28, 72], [52, 90], [80, 82], [56, 70], [48, 46], [54, 24]]), spark(80, 28, 9, { k: 1 })] },
{ n: "flower",     m: "spin",    s: () => [Z(circ(50, 50, 9, 6, 0), { k: 1 })].concat([0, 1, 2, 3, 4].map(i => { const a = rad(-90 + i * 72); return Z(circ(50 + Math.cos(a) * 26, 50 + Math.sin(a) * 26, 14, 6, i * 20)); })) },
{ n: "droplet",    m: "bob",     s: () => [drop(50, 52, 40, 30, 0), S([[36, 58], [38, 68], [46, 74]], { k: 1, w: .7 })] },
{ n: "ball",       m: "ball",    r: 22, s: () => [F(circ(50, 50, 22, 7, 8)), S(arc(50, 50, 13, 200, 262, 4), { k: 1, w: .6 })] },
{ n: "ball-drop",  m: "ball",    r: 17, s: () => [F(circ(50, 50, 17, 7, 30)), P([[36, 6], [36, 20]], { k: 1, w: .7 }), P([[64, 6], [64, 20]], { k: 1, w: .7 })] },
{ n: "ball-pair",  m: "ball",    r: 19, s: () => [F(circ(38, 50, 19, 7, 10)), F(circ(76, 66, 10, 6, 30), { k: 1 })] },
{ n: "splash",     m: "splash",  s: () => { const o = [F(circ(50, 50, 11, 7, 12), { k: 1 })]; for (let i = 0; i < 7; i++) { const a = -90 + i * (360 / 7) + (i % 2 ? 8 : -8), r = 29 + (i % 2) * 7; o.push(drop(50 + Math.cos(rad(a)) * r, 50 + Math.sin(rad(a)) * r, 10 + (i % 3) * 2, 7, a + 90, { f: 1, a: a, w: .4 })); } return o; } },
{ n: "confetti",   m: "drift",   s: () => [Q([[14, 22], [30, 14], [24, 34]]), S([[56, 18], [66, 8], [76, 20], [88, 10]], { k: 1 }), P([[14, 72], [26, 84]]), P([[26, 72], [14, 84]], { k: 1, w: .8 }), dot(60, 66, 6), Z(circ(84, 74, 7, 6), { k: 1 }), dot(44, 46, 3.5, { k: 1 })] },
{ n: "triangle",   m: "wiggle",  s: () => [Q([[50, 12], [90, 82], [10, 82]])] },
{ n: "squircle",   m: "spin",    s: () => [Z([[22, 16], [78, 14], [88, 24], [84, 76], [74, 88], [24, 84], [12, 72], [14, 26]])] },
{ n: "zig-tri",    m: "wiggle",  s: () => [P([[10, 78], [24, 46], [36, 70], [50, 22], [62, 70], [76, 46], [90, 78]]), P([[10, 78], [90, 78]], { k: 1 })] },
{ n: "question",   m: "wiggle",  s: () => [S([[28, 30], [34, 14], [54, 10], [70, 22], [66, 42], [50, 54], [50, 66]]), dot(50, 86, 6.5, { k: 1 })] },
{ n: "arrow",       m: "slide",  s: () => { const a = [[6, 54], [40, 48], [90, 50]]; return [S(a)].concat(head(90, 50, tangent(a), 22, 30)); } },
{ n: "arrow-loop", m: "travel",  s: () => { const a = [[4, 78], [24, 70], [38, 54], [52, 42], [64, 52], [56, 66], [44, 56], [54, 36], [74, 24], [92, 16]]; return [S(a)].concat(head(92, 16, tangent(a), 18, 30)); } },
{ n: "arrow-bend", m: "slide",   s: () => { const a = arc(30, 74, 56, -70, 0, 6); return [S(a)].concat(head(a[a.length - 1][0], a[a.length - 1][1], tangent(a), 17, 32)); } },
{ n: "underline",  m: "travel",  s: () => [S([[6, 44], [30, 36], [52, 46], [76, 34], [94, 42]]), S([[18, 72], [44, 64], [66, 74], [86, 66]], { k: 1 })] },
{ n: "tick",       m: "bounce",  s: () => [S([[12, 54], [34, 76], [60, 44], [90, 14]])] },
{ n: "smile",      m: "bounce",  s: () => [Z(circ(50, 50, 40, 9, 6)), dot(36, 40, 4.4, { k: 1 }), dot(64, 40, 4.4, { k: 1 }), S(arc(50, 50, 22, 28, 152, 6), { k: 1 })] },
{ n: "eye",        m: "blink",   s: () => [Z([[6, 50], [26, 28], [50, 22], [74, 28], [94, 50], [74, 72], [50, 78], [26, 72]]), F(circ(50, 50, 11, 6, 0), { k: 1, w: .5 })] },
{ n: "sweat",      m: "fall",    s: () => [drop(30, 34, 15, 10, 0), drop(66, 52, 18, 12, 0, { k: 1 }), drop(40, 78, 11, 8, 0)] },
{ n: "speed",      m: "slide",   s: () => [P([[30, 22], [90, 22]]), P([[10, 50], [74, 50]], { k: 1 }), P([[38, 78], [88, 78]])] },
{ n: "comet",      m: "travel",  s: () => [F(circ(80, 24, 11, 6, 0), { k: 1 }), S([[70, 34], [48, 52], [34, 68], [14, 86]]), S([[60, 22], [40, 34], [24, 52]], { w: .7 })] },
{ n: "coil",       m: "bounce",  s: () => [S([[14, 84], [86, 74], [20, 64], [82, 54], [22, 44], [80, 34], [26, 24], [74, 14]])] },
{ n: "double-loop", m: "travel", s: () => [S([[4, 62], [22, 50], [36, 62], [26, 76], [16, 62], [30, 40], [52, 32], [64, 46], [52, 56], [46, 44], [62, 26], [96, 38]])] },
{ n: "plane",      m: "slide",   s: () => [Q([[8, 48], [92, 14], [64, 86], [46, 58]]), P([[46, 58], [92, 14]], { k: 1 }), P([[46, 58], [44, 82], [58, 70]], { k: 1, w: .8 })] },
{ n: "pencil",     m: "wiggle",  s: () => [Q([[18, 82], [24, 62], [70, 16], [86, 32], [40, 78]]), P([[24, 62], [40, 78]], { k: 1 }), P([[62, 24], [78, 40]], { k: 1, w: .8 })] },
{ n: "bulb",       m: "flicker", s: () => [Z([[34, 66], [24, 50], [26, 30], [42, 16], [60, 16], [76, 30], [76, 50], [66, 66]]), P([[38, 78], [62, 78]], { k: 1 }), P([[42, 90], [58, 90]], { k: 1 })].concat(rays(50, 42, 38, 48, [-160, -90, -20], { w: .8 })) },
{ n: "target",     m: "pulse",   s: () => [Z(circ(50, 50, 38, 9, 0)), Z(circ(50, 50, 22, 8, 20), { k: 1 }), dot(50, 50, 5, { k: 1 })] },
{ n: "bow",        m: "wiggle",  s: () => [Z([[46, 50], [20, 24], [8, 38], [10, 66], [24, 76]]), Z([[54, 50], [80, 24], [92, 38], [90, 66], [76, 76]], { k: 1 }), Z(circ(50, 50, 6, 6, 0))] },
{ n: "note",       m: "bob",     s: () => [Z(circ(34, 76, 12, 7, 20)), P([[46, 74], [46, 16], [82, 28], [82, 44]]), S([[46, 34], [82, 46]], { k: 1, w: .8 })] }
];

/* turn a doodle into drawable strokes: [{d, k, w, f, a}] (the wobble is seeded, so a doodle always looks the same) */
function build(def) {
  const rnd = mulberry(hash(def.n)); const J = 1.5;
  const jit = pts => pts.map(p => [p[0] + (rnd() - .5) * J, p[1] + (rnd() - .5) * J]);
  const smooth = (pts, closed) => {
    const n = pts.length, G = i => closed ? pts[(i % n + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
    let d = "M" + f1(pts[0][0]) + " " + f1(pts[0][1]);
    for (let i = 0, m = closed ? n : n - 1; i < m; i++) {
      const p0 = G(i - 1), p1 = G(i), p2 = G(i + 1), p3 = G(i + 2);
      d += "C" + f1(p1[0] + (p2[0] - p0[0]) / 6) + " " + f1(p1[1] + (p2[1] - p0[1]) / 6) + " " + f1(p2[0] - (p3[0] - p1[0]) / 6) + " " + f1(p2[1] - (p3[1] - p1[1]) / 6) + " " + f1(p2[0]) + " " + f1(p2[1]);
    }
    return d + (closed ? "Z" : "");
  };
  return def.s().map(st => {
    let d;
    if (st.t === "d") d = st.d;
    else { const p = st.nj ? st.p : jit(st.p); d = st.t === "s" ? smooth(p, st.c) : "M" + p.map(q => f1(q[0]) + " " + f1(q[1])).join("L") + (st.c ? "Z" : ""); }
    return { d, k: st.k || 0, w: st.w == null ? 1 : st.w, f: !!st.f, a: st.a, c: !!st.c };
  });
}

const API = { LIB, build, count: LIB.length };
if (typeof module !== "undefined" && module.exports) module.exports = API;
if (typeof document === "undefined") return;

/* ═════════════ BROWSER ENGINE ═════════════ */
const RM = matchMedia("(prefers-reduced-motion:reduce)").matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOut = t => 1 - Math.pow(1 - t, 3);
const NS = "http://www.w3.org/2000/svg";
const SW = 6.2;                              /* stroke width in the 100-unit box */

/* colours: [main…] per place. The accent is always a different one from the same list. */
const PAL = {
  hero: [
    ["#ffd23f", "#b9f25b", "#ff9ad5", "#fff4d6", "#8fd8ff"],     /* blue slide   */
    ["#ffd23f", "#c9f56a", "#ffc2e4", "#fff4d6", "#bfe6ff"],     /* clay slide   */
    ["#ffd23f", "#ff9ad5", "#fff4d6", "#ffa94d", "#bfe6ff"],     /* green slide  */
    ["#ffd23f", "#c9f56a", "#ff9ad5", "#fff4d6", "#ffa94d"]      /* purple slide */
  ],
  about: [["#2d6be4", "#ff5fae", "#fdb52e", "#12a37f", "#7a4ae0"]],
  contact: [["#ffd23f", "#b9f25b", "#ff9ad5", "#fff4d6", "#8fd8ff"]],
  projects: [["#ffd23f", "#b9f25b", "#ff9ad5", "#fff4d6", "#8fd8ff"]]
};

/* where doodles may land, as % of the section. Kept clear of the text blocks.  s = size factor */
const SLOTS = {
  hero: [[34, 19, 1], [47, 14, .8], [60, 17, 1.1], [70, 25, 1], [27, 42, .9], [80, 12, .9], [89, 21, 1], [92, 72, 1], [82, 79, .9], [19, 72, 1.1], [7, 80, .9], [30, 64, .9], [70, 64, 1], [15, 13, .8]],
  heroM: [[80, 15, 1], [88, 40, .9], [12, 50, .9], [86, 64, 1], [12, 78, 1], [52, 12, .8]],
  about: [[93, 13, 1.1], [82, 30, .9], [92, 46, 1], [81, 62, 1], [93, 78, 1.1], [86, 88, .8]],
  aboutM: [[88, 6, 1], [10, 6, .9], [90, 95, 1], [10, 95, .9], [50, 98, .7]],
  contact: [[86, 15, 1.2], [74, 31, 1], [93, 38, 1], [68, 13, .9], [90, 57, 1], [80, 48, .9]],
  contactM: [[84, 10, 1], [88, 36, .9], [14, 46, .8], [70, 58, .9]],
  projects: [[76, 7, 1], [90, 12, 1.1], [96, 26, .8]],
  projectsM: [[84, 5, 1], [92, 12, .8]]
};
const CFG = {
  hero: { max: 9, maxM: 5, every: 1.0, life: [4.2, 7.5], size: [.082, 118], outline: 0 },
  about: { max: 5, maxM: 2, every: 1.3, life: [4.5, 8], size: [.07, 112], outline: "#17204a" },
  contact: { max: 5, maxM: 3, every: 1.3, life: [4.5, 8], size: [.08, 128], outline: 0 },
  projects: { max: 3, maxM: 2, every: 1.5, life: [5, 9], size: [.075, 120], outline: 0 }
};

const mk = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };

/* ───────── one doodle on screen ───────── */
class Doodle {
  constructor(field, idx, slot, size, cols, delay) {
    const def = LIB[idx]; this.field = field; this.def = def; this.m = def.m; this.idx = idx;
    this.cols = cols; this.size = size; this.delay = delay || 0;
    this.t = 0; this.state = "in"; this.to = 0;
    this.ph = Math.random() * 6.28; this.rot0 = (Math.random() - .5) * 36; this.spd = .8 + Math.random() * .5;
    this.sc = 0; this.sv = 0; this.alive = true; this.hit = 0; this.sq = 0; this.fx = [];
    const strokes = def.strokes || (def.strokes = build(def));
    this.strokes = strokes;

    const el = this.el = document.createElement("div"); el.className = "dd-i";
    el.style.cssText = "left:" + slot[0] + "%;top:" + slot[1] + "%;width:" + size + "px;height:" + size + "px;margin:" + (-size / 2) + "px 0 0 " + (-size / 2) + "px;--dp:" + (8 + Math.random() * 14).toFixed(1);
    const mEl = this.mEl = document.createElement("div"); mEl.className = "dd-m"; mEl.style.visibility = this.delay > 0 ? "hidden" : "visible";
    const svg = mk("svg", { viewBox: "-10 -10 120 120", "aria-hidden": "true", focusable: "false" });
    const gO = mk("g", {}), gM = mk("g", {}), gF = this.gF = mk("g", {});
    const cfg = field.cfg;
    this.items = strokes.map(s => {
      const col = cols[s.k ? 1 : 0], w = SW * s.w;
      const mkp = (stroke, wd, fill) => mk("path", { d: s.d, fill: fill || "none", stroke: stroke, "stroke-width": wd, "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: "1" });
      const it = { s, p: mkp(col, w, s.f ? col : "none"), o: null, ang: s.a };
      if (cfg.outline) { it.o = mkp(cfg.outline, w + 5.5, s.f ? cfg.outline : "none"); gO.appendChild(it.o); }
      if (s.a != null) { it.p.style.transformBox = "fill-box"; it.p.style.transformOrigin = "center"; if (it.o) { it.o.style.transformBox = "fill-box"; it.o.style.transformOrigin = "center"; } }
      gM.appendChild(it.p);
      return it;
    });
    svg.appendChild(gO); svg.appendChild(gM); svg.appendChild(gF);
    mEl.appendChild(svg); el.appendChild(mEl); field.host.appendChild(el);

    if (def.m === "ball") { this.R = def.r; this.by = -(75 + Math.random() * 30); this.bv = 0; this.air = true; this.hit = 0; this.hop = 1.2 + Math.random(); }
    this.render(0);
  }

  out(after) { if (this.state === "out") return; this.state = "out"; this.to = 0; this.delayOut = after || 0; this.sv = Math.max(this.sv, 0); }

  setDash(it, len, off, vis) {
    const a = it.p, b = it.o;
    const da = len >= 1 ? "1 0" : f1(len * 1000) / 1000 + " " + f1((1 - len) * 1000) / 1000;
    const op = vis ? "1" : "0";
    a.style.strokeDasharray = da; a.style.strokeDashoffset = off; a.style.opacity = op;
    if (b) { b.style.strokeDasharray = da; b.style.strokeDashoffset = off; b.style.opacity = op; }
  }

  splashAt(x, y, n, power, filled) {            /* little drops thrown out of a point (box units) */
    const col = this.cols[1];
    for (let i = 0; i < n; i++) {
      const a = -Math.PI * (.12 + .76 * (n === 1 ? .5 : i / (n - 1))) + (Math.random() - .5) * .3, v = (60 + Math.random() * 70) * power;
      const c = mk("circle", { r: 2.2 + Math.random() * 2.4, fill: Math.random() < .5 ? col : this.cols[0] });
      this.gF.appendChild(c);
      this.fx.push({ e: c, x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: .55 + Math.random() * .35, age: 0 });
    }
    const ring = mk("ellipse", { cx: x, cy: y, rx: 4, ry: 1.6, fill: "none", stroke: this.cols[0], "stroke-width": 2.4, "stroke-linecap": "round" });
    this.gF.appendChild(ring); this.fx.push({ e: ring, ring: 1, x: x, y: y, life: .6, age: 0 });
  }

  update(dt) {
    if (this.delay > 0) { this.delay -= dt; if (this.delay > 0) return; dt = -this.delay; this.delay = 0; this.mEl.style.visibility = "visible"; }
    this.t += dt;

    /* scale spring = the blobby pop in / out */
    if (this.state === "out") {
      this.delayOut -= dt;
      if (this.delayOut > 0) { /* wait, still alive */ }
      else {
        this.ot = (this.ot || 0) + dt;
        const tgt = this.ot < .13 ? 1.22 : 0, k = this.ot < .13 ? 260 : 330, c = this.ot < .13 ? 14 : 24;
        this.sv += ((tgt - this.sc) * k - this.sv * c) * dt; this.sc += this.sv * dt;
        if (this.ot > .2 && this.sc < .03) { this.kill(); return; }
      }
    } else {
      this.sv += ((1 - this.sc) * 300 - this.sv * 10.5) * dt; this.sc += this.sv * dt;
      if (this.state === "in" && this.t > .85) this.state = "idle";
      if (this.t > this.life) this.out();
    }
    this.render(dt);
  }

  render(dt) {
    const t = this.t, ti = Math.max(0, t - .8), m = this.m, ph = this.ph, sp = this.spd;
    const q = clamp(this.sv * .05, -.42, .42);                       /* velocity → squash & stretch */
    let sx = this.sc * (1 - q * .6), sy = this.sc * (1 + q), rot = this.rot0 + (1 - this.sc) * -50;
    let dx = 0, dy = 0, op = 1;
    const dp = RM ? 1 : easeOut(clamp(t / .75, 0, 1)), n = this.items.length;
    const idle = !RM && this.state !== "in" || (!RM && t > .75);
    const travel = m === "travel" && idle;
    const L = travel ? lerp(1, .42, easeOut(clamp((t - .8) / .5, 0, 1))) : 1;
    const off = travel ? -((ti * .5 * sp) % 1) : 0;

    /* shape-specific life */
    if (idle && !RM) {
      switch (m) {
        case "twinkle": { const k = Math.sin(ti * 4.2 * sp + ph); sx *= 1 + .13 * k; sy *= 1 + .13 * k; rot += Math.sin(ti * 1.7 + ph) * 12; break; }
        case "spin": { const c = ti * sp % 3.2, e = clamp((c - 2) / 1.2, 0, 1); rot += 360 * (e * e * (3 - 2 * e)) + Math.sin(ti * 2 + ph) * 4; const b = Math.sin(ti * 5 + ph) * .05; sx *= 1 + b; sy *= 1 - b; break; }
        case "wiggle": { rot += Math.sin(ti * 7 * sp + ph) * 9 * (.5 + .5 * Math.sin(ti * 1.3)); sy *= 1 + Math.sin(ti * 7 * sp + ph + 1.4) * .05; break; }
        case "pulse": { const b = Math.pow(Math.max(0, Math.sin(ti * 6.4 * sp + ph)), 4), b2 = Math.pow(Math.max(0, Math.sin(ti * 6.4 * sp + ph - 1.1)), 6); const s = 1 + .2 * b + .1 * b2; sx *= s; sy *= s; break; }
        case "bob": { dy = Math.sin(ti * 2.6 * sp + ph) * 6; rot += Math.sin(ti * 2.1 + ph) * 6; sx *= 1 + Math.sin(ti * 5.2 * sp + ph) * .035; sy *= 1 - Math.sin(ti * 5.2 * sp + ph) * .035; break; }
        case "drift": { dx = Math.sin(ti * 1.3 + ph) * 8; dy = Math.sin(ti * 2.2 + ph) * 4; sx *= 1 + Math.sin(ti * 3 + ph) * .05; sy *= 1 - Math.sin(ti * 3 + ph) * .05; break; }
        case "travel": { dy = Math.sin(ti * 2.4 + ph) * 3; rot += Math.sin(ti * 1.6 + ph) * 5; break; }
        case "slide": { const c = ti * 1.5 * sp + ph, e = Math.pow(.5 + .5 * Math.sin(c * 3), 2); dx = (e - .35) * 16; break; }
        case "bounce": { const c = Math.abs(Math.sin(ti * 3.3 * sp + ph)); dy = -c * 15; const g = 1 - c; sx *= 1 + g * .1; sy *= 1 - g * .12; break; }
        case "shake": { const w = Math.max(0, Math.sin(ti * 1.7 + ph)); const amp = w > .55 ? (w - .55) * 2.2 : 0; dx = Math.sin(ti * 46) * 2.4 * amp; rot += Math.sin(ti * 38) * 4 * amp; const p = 1 + amp * .04; sx *= p; sy *= p; break; }
        case "flicker": { const k = Math.sin(ti * 9 + ph) * Math.sin(ti * 5.3), e = k > .62 ? .55 : 1; op = e; const s = 1 + (k > .62 ? .07 : 0); sx *= s; sy *= s; rot += Math.sin(ti * 3 + ph) * 4; break; }
        case "blink": { const c = (ti * .8 + ph) % 2.4, b = c > 2.2 ? Math.sin((c - 2.2) / .2 * Math.PI) : 0; sy *= 1 - b * .85; dy = Math.sin(ti * 2 + ph) * 3; break; }
        case "fall": { dy = ((ti * .9 * sp + ph) % 1) * 10 - 5; op = 1; break; }
        case "burst": { const s = 1 + .05 * Math.sin(ti * 3 + ph); sx *= s; sy *= s; break; }
        case "splash": { sy *= 1 + Math.sin(ti * 3 + ph) * .02; break; }
      }
    }

    /* the ball: drops in, bounces, splashes, then hops for good */
    if (m === "ball" && !RM && this.t > 0) {
      if (this.air) {
        this.bv += 560 * dt; this.by += this.bv * dt;
        if (this.by >= 0 && this.bv > 0) {
          this.by = 0; const v = this.bv, first = this.hit === 0;
          this.sq = clamp(v / 520, .15, .55); this.hit++;
          this.splashAt(50, 50 + this.R, first ? 8 : 4, first ? 1 : .6);
          if (v > 150) this.bv = -v * .52; else { this.bv = 0; this.air = false; this.nextHop = ti + this.hop; }
        }
      } else if (ti > this.nextHop) { this.air = true; this.bv = -320 - Math.random() * 120; this.hop = 1.3 + Math.random() * 1.1; }
      this.sq = Math.max(0, this.sq - dt * 3.4);
      dy += this.by * (this.size / 120);
      const air = clamp(Math.abs(this.bv) / 700, 0, .18);
      sx *= 1 + this.sq * .9 - air * .5; sy *= 1 - this.sq * 1.1 + air;
      this.mEl.style.transformOrigin = "50% " + ((60 + this.R) / 1.2).toFixed(1) + "%";
    }

    /* splash: drops shoot out, hang and come back — bop! */
    if (m === "splash" && idle && !RM) {
      const per = 2.3, c = (ti + ph % 1) % per, e = c < .22 ? easeOut(c / .22) : c < .9 ? 1 - easeOut((c - .22) / .68) : 0;
      this.items.forEach(it => {
        if (it.ang == null) return;
        const a = rad(it.ang), d = e * 20, sc = 1 + e * .25, tr = "translate(" + f1(Math.cos(a) * d) + "px," + f1(Math.sin(a) * d) + "px) scale(" + sc.toFixed(3) + ")";
        it.p.style.transform = tr; if (it.o) it.o.style.transform = tr;
      });
      const bop = c < .16 ? Math.sin(c / .16 * Math.PI) : 0; sx *= 1 + bop * .12; sy *= 1 - bop * .14;
    }

    /* stroke draw-on */
    const stag = .3;
    for (let i = 0; i < n; i++) {
      const it = this.items[i], s = it.s;
      if (RM) { this.setDash(it, 1, 0, true); continue; }
      if (m === "ball" || s.f) { const p = clamp(dp * (1 + stag * (n - 1)) - i * stag, 0, 1); this.setDashFill(it, p); continue; }
      const p = clamp(dp * (1 + stag * (n - 1)) - i * stag, 0, 1);
      if (m === "burst" && idle && s.t === "p" && !s.f) {
        const e = Math.pow(Math.max(0, Math.sin(ti * 3.4 * sp + i * .9 + ph)), .5);
        this.setDash(it, clamp(e, .001, 1), 0, e > .06); continue;
      }
      if (p < 1 || !travel) { this.setDash(it, 1, 1.02 - 1.02 * p, p > .012); continue; }
      this.setDash(it, L, off, true);
    }

    /* splash particles */
    for (let i = this.fx.length - 1; i >= 0; i--) {
      const f = this.fx[i]; f.age += dt; const k = f.age / f.life;
      if (k >= 1) { f.e.remove(); this.fx.splice(i, 1); continue; }
      if (f.ring) { f.e.setAttribute("rx", f1(4 + k * 26)); f.e.setAttribute("ry", f1(1.6 + k * 8)); f.e.setAttribute("opacity", (1 - k).toFixed(2)); continue; }
      f.vy += 300 * dt; f.x += f.vx * dt; f.y += f.vy * dt;
      f.e.setAttribute("cx", f1(f.x)); f.e.setAttribute("cy", f1(f.y)); f.e.setAttribute("opacity", Math.min(1, (1 - k) * 2).toFixed(2));
    }

    const tr = "translate3d(" + f1(dx * this.size / 100) + "px," + f1(dy * (m === "ball" ? 1 : this.size / 100)) + "px,0) rotate(" + rot.toFixed(2) + "deg) scale(" + Math.max(0, sx).toFixed(3) + "," + Math.max(0, sy).toFixed(3) + ")";
    this.mEl.style.transform = tr; this.mEl.style.opacity = op;
  }

  setDashFill(it, p) {                              /* filled shapes just fade/grow in with the group's pop */
    const o = clamp(p * 3, 0, 1) + "";
    it.p.style.opacity = o; if (it.o) it.o.style.opacity = o;
    it.p.style.strokeDasharray = "none"; if (it.o) it.o.style.strokeDasharray = "none";
  }

  kill() { this.alive = false; this.el.remove(); }
}

/* ───────── a field = one section's worth of doodles ───────── */
class Field {
  constructor(host, kind) {
    this.host = host; this.kind = kind; this.cfg = CFG[kind]; this.items = []; this.bag = [];
    this.pal = 0; this.timer = .2; this.queue = 0; this.visible = false; this.started = false;
    host.setAttribute("aria-hidden", "true");
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(es => { es.forEach(e => this.setVisible(e.isIntersecting)); }, { rootMargin: "80px" }).observe(host.parentElement || host);
    } else this.setVisible(true);
  }
  mobile() { return innerWidth < 760; }
  slots() { return SLOTS[this.kind + (this.mobile() && SLOTS[this.kind + "M"] ? "M" : "")]; }
  max() { return this.mobile() ? this.cfg.maxM : this.cfg.max; }
  colours() {
    const l = PAL[this.kind][this.pal % PAL[this.kind].length], i = Math.floor(Math.random() * l.length);
    let j = Math.floor(Math.random() * (l.length - 1)); if (j >= i) j++;
    return [l[i], l[j]];
  }
  next() {                                           /* shuffled bag so all 64 come round before any repeats */
    if (!this.bag.length) { for (let i = 0; i < LIB.length; i++) this.bag.push(i); for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [this.bag[i], this.bag[j]] = [this.bag[j], this.bag[i]]; } }
    let k = this.bag.length - 1;
    const busy = this.items.some(d => d.m === "ball" || d.m === "splash");
    while (k > 0 && busy && (LIB[this.bag[k]].m === "ball" || LIB[this.bag[k]].m === "splash")) k--;
    return this.bag.splice(k, 1)[0];
  }
  spawn(delay, only) {
    const sl = this.slots(), used = new Set(this.items.filter(d => d.state !== "out" || d.sc > .05).map(d => d.slot));
    const free = []; sl.forEach((s, i) => { if (!used.has(i) && (only == null || only === i)) free.push(i); });
    if (!free.length) return false;
    /* prefer the free slot farthest from the doodles already out */
    let best = free[Math.floor(Math.random() * free.length)], bs = -1;
    for (let tries = 0; tries < 3; tries++) {
      const c = free[Math.floor(Math.random() * free.length)];
      const dmin = Math.min.apply(null, this.items.map(d => Math.hypot(sl[c][0] - sl[d.slot][0], sl[c][1] - sl[d.slot][1])).concat([99]));
      if (dmin > bs) { bs = dmin; best = c; }
    }
    const s = sl[best], size = clamp(innerWidth * this.cfg.size[0], 64, this.cfg.size[1]) * s[2] * (this.mobile() ? 1.1 : 1);
    const d = new Doodle(this, this.next(), s, size, this.colours(), delay || 0);
    d.slot = best; d.life = lerp(this.cfg.life[0], this.cfg.life[1], Math.random());
    if (RM) { d.life = 1e9; d.state = "idle"; d.t = 1; d.sc = 1; d.mEl.style.visibility = "visible"; d.render(0); }
    this.items.push(d); return true;
  }
  setVisible(v) { this.visible = v; if (v && !this.started) { this.started = true; this.queue = this.max(); this.timer = 0; } }
  refresh(pal) {                                     /* new palette: everything pops out, a fresh set pops in */
    this.pal = pal;
    this.items.forEach((d, i) => d.out(i * .05));
    this.queue = Math.min(this.max(), 6); this.timer = .45;
  }
  step(dt) {
    for (let i = this.items.length - 1; i >= 0; i--) { const d = this.items[i]; d.update(dt); if (!d.alive) this.items.splice(i, 1); }
    if (!this.visible || RM) return;
    this.timer -= dt;
    if (this.timer <= 0) {
      const live = this.items.filter(d => d.state !== "out").length;
      if (this.queue > 0) { if (live < this.max()) this.spawn(0); this.queue--; this.timer = .11; }
      else { if (live < this.max()) this.spawn(0); this.timer = this.cfg.every * (.6 + Math.random() * .8); }
    }
  }
}

/* ───────── boot ───────── */
const fields = [];
let last = performance.now(), running = false;
function loop(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (!document.hidden) fields.forEach(f => f.step(dt));
  requestAnimationFrame(loop);
}
function init() {
  document.querySelectorAll("[data-dd]").forEach(h => { const k = h.dataset.dd; if (CFG[k]) { const f = new Field(h, k); f.id = k; fields.push(f); } });
  if (RM) fields.forEach(f => { f.visible = true; f.started = true; for (let i = 0; i < f.max(); i++) f.spawn(0); });
  if (fields.length && !running) { running = true; requestAnimationFrame(t => { last = t; loop(t); }); }
}
API.heroSlide = i => { fields.forEach(f => { if (f.id === "hero") f.refresh(i); }); };
API.fields = fields;
API.test = (kind, idx, slot) => { const f = fields.find(x => x.id === kind); f.bag = [idx]; f.items.forEach(d => d.kill()); f.items = []; f.visible = true; f.timer = 99; f.queue = 0; const d = f.spawn(0, slot); return f.items[f.items.length - 1]; };
root.Doodles = API;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})(typeof window !== "undefined" ? window : globalThis);
