// TM Diamond presenter: red hoodie, beard, AirPod. Drawn in 1080x1920 space; #pres scales it.
window.CH = (() => {
 const SK = "#8b5a3a", SK2 = "#6f4429", SK3 = "#9e6a47", RED = "#e1262c", RED2 = "#b31a20";
 const HX = 540, HY = 1140, SHL = [205, 1440], SHR = [875, 1440];
 const P = {};
 const lerp = (a, b, x) => a + (b - a) * x;
 const R = [905, 1630], RW = [885, 1810], L = [175, 1630], LW = [195, 1810];
 const raisedL = (h, a) => ({ e: [150, 1305], w: [216, 1100], h, a });
 const POSES = {
  rest: { L: { e: L, w: LW, h: "fist", a: 175 }, R: { e: R, w: RW, h: "fist", a: 185 } },
  point_screen: { L: raisedL("point", -6) }, thumbs: { L: raisedL("thumb", -4) }, five: { L: raisedL("open", -4) },
  one: { L: raisedL("c1", -4) }, two: { L: raisedL("c2", -4) }, three: { L: raisedL("c3", -4) }, four: { L: raisedL("c4", -4) },
  explain: { L: { e: [205, 1610], w: [360, 1505], h: "open", a: -62 }, R: { e: [875, 1610], w: [720, 1505], h: "open", a: 62 } },
  shrug: { L: { e: [120, 1565], w: [62, 1430], h: "open", a: -38 }, R: { e: [960, 1565], w: [1018, 1430], h: "open", a: 38 } },
  open_hi: { L: { e: [128, 1312], w: [150, 1102], h: "open", a: -12 }, R: { e: [952, 1312], w: [930, 1102], h: "open", a: 12 } },
  invite: { L: { e: [150, 1545], w: [64, 1405], h: "open", a: -55 }, R: { e: [930, 1545], w: [1016, 1405], h: "open", a: 55 } }
 };
 const poseArm = (p, side) => (POSES[p] && POSES[p][side]) || POSES.rest[side];
 const EX = { neutral: [0, 0, 0.15], smile: [3, 0, 0.6], excited: [11, 0, 0.85], confused: [5, 9, -0.05], serious: [-5, -5, -0.05], inviting: [6, 0, 0.7] };
 const finger = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" fill="${SK}" stroke="${SK2}" stroke-width="3"/>`;
 const palm = `<rect x="-44" y="-44" width="88" height="86" rx="28" fill="${SK}" stroke="${SK2}" stroke-width="3"/>`;
 const curled = (n) => { let s = ""; for (let i = 0; i < n; i++) s += `<rect x="${-42 + i * 21}" y="-62" width="22" height="34" rx="11" fill="${SK}" stroke="${SK2}" stroke-width="3"/>`; return s; };
 const thumbIn = `<rect x="-48" y="-14" width="70" height="24" rx="12" fill="${SK3}" stroke="${SK2}" stroke-width="3"/>`;
 const cuff = `<rect x="-52" y="40" width="104" height="34" rx="14" fill="${RED2}"/>`;
 const HANDS = {
  fist: cuff + curled(4) + palm + thumbIn,
  point: cuff + `<rect x="-20" y="-62" width="22" height="34" rx="11" fill="${SK}" stroke="${SK2}" stroke-width="3"/><rect x="1" y="-60" width="22" height="34" rx="11" fill="${SK}" stroke="${SK2}" stroke-width="3"/><rect x="22" y="-56" width="20" height="30" rx="10" fill="${SK}" stroke="${SK2}" stroke-width="3"/>` + finger(-44, -135, 25, 110) + palm + thumbIn,
  thumb: cuff + palm + `<path d="M-40 -30h78M-40 -6h80M-40 18h78" stroke="${SK2}" stroke-width="3" fill="none"/>` + finger(-36, -128, 28, 108),
  open: cuff + `<rect x="-78" y="-40" width="26" height="70" rx="13" fill="${SK}" stroke="${SK2}" stroke-width="3" transform="rotate(-38 -52 20)"/>` + finger(-44, -118, 22, 92) + finger(-21, -128, 22, 102) + finger(2, -124, 22, 98) + finger(24, -108, 20, 80) + palm,
 };
 [1, 2, 3, 4].forEach(n => { let s = cuff; const xs = [-44, -21, 2, 24], hs = [-118, -128, -124, -108]; for (let i = 0; i < 4; i++) s += i < n ? finger(xs[i], hs[i], i === 3 ? 20 : 22, -hs[i] - 26) : `<rect x="${xs[i]}" y="-62" width="22" height="34" rx="11" fill="${SK}" stroke="${SK2}" stroke-width="3"/>`; HANDS["c" + n] = s + palm + thumbIn; });
 function head() {
  return `<g id="k_head">
  <ellipse cx="-168" cy="14" rx="30" ry="46" fill="${SK}"/><ellipse cx="-170" cy="14" rx="15" ry="27" fill="${SK2}"/>
  <ellipse cx="168" cy="14" rx="30" ry="46" fill="${SK}"/><ellipse cx="170" cy="14" rx="15" ry="27" fill="${SK2}"/>
  <ellipse cx="0" cy="0" rx="168" ry="206" fill="${SK}"/>
  <path d="M-167 -30 C-178 -150 -110 -214 0 -216 C110 -214 178 -150 167 -30 C158 -88 140 -118 118 -128 C60 -146 -60 -146 -118 -128 C-140 -118 -158 -88 -167 -30Z" fill="url(#hairpat)"/>
  <path d="M-168 -48 C-174 92 -118 224 0 236 C118 224 174 92 168 -48 L150 -48 C150 18 124 40 98 46 C66 54 34 58 0 58 C-34 58 -66 54 -98 46 C-124 40 -150 18 -150 -48Z" fill="url(#beardpat)"/>
  <path d="M-6 -6 C-10 26 -22 40 -36 50 C-24 66 -8 62 0 60 C8 62 24 66 36 50 C22 40 10 26 6 -6Z" fill="${SK2}"/>
  <ellipse cx="-18" cy="54" rx="9" ry="6" fill="#3a2214"/><ellipse cx="18" cy="54" rx="9" ry="6" fill="#3a2214"/>
  <g id="k_eyes">${[-62, 62].map(x => `<g transform="translate(${x},-22)"><g class="eyeb"><ellipse rx="28" ry="15" fill="#fff"/><circle cx="2" cy="1" r="11.5" fill="#2a170c"/><circle cx="2" cy="1" r="5" fill="#000"/><circle cx="6" cy="-3" r="2.6" fill="#fff"/></g><path d="M-30 -2 Q0 -20 30 -2" stroke="#1a0f08" stroke-width="5" fill="none" stroke-linecap="round"/></g>`).join("")}</g>
  <path id="k_brL" d="M-98 -64 Q-64 -80 -28 -66" stroke="#141414" stroke-width="14" fill="none" stroke-linecap="round"/>
  <path id="k_brR" d="M28 -66 Q64 -80 98 -64" stroke="#141414" stroke-width="14" fill="none" stroke-linecap="round"/>
  <g id="k_mouth" transform="translate(0,112)"><path id="k_min" fill="#3b0d0d"/><rect id="k_teeth" x="-26" y="-3" width="52" height="9" rx="3" fill="#f4f1ec"/><ellipse id="k_tong" cx="0" cy="18" rx="20" ry="8" fill="#d0606a"/><path id="k_lipU" stroke="#a0504a" stroke-width="7" fill="none" stroke-linecap="round"/><path id="k_lipL" stroke="#c9736a" stroke-width="9" fill="none" stroke-linecap="round"/></g>
  <g><circle cx="182" cy="26" r="12" fill="#fafafa" stroke="#cfcfcf" stroke-width="2"/><rect x="176" y="28" width="12" height="44" rx="6" fill="#fafafa" stroke="#cfcfcf" stroke-width="2"/></g>
  </g>`;
 }
 function build(host) {
  host.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0">
  <defs><pattern id="beardpat" width="14" height="12" patternUnits="userSpaceOnUse"><rect width="14" height="12" fill="#111"/><circle cx="3.5" cy="3" r="2.7" fill="#262626"/><circle cx="10.5" cy="9" r="2.7" fill="#262626"/></pattern>
  <pattern id="hairpat" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#141414"/><circle cx="2.5" cy="2.5" r="1.7" fill="#2b2b2b"/><circle cx="7.5" cy="7.5" r="1.7" fill="#2b2b2b"/></pattern>
  <linearGradient id="hoodg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ea2a30"/><stop offset="1" stop-color="#c41e24"/></linearGradient></defs>
  <g id="k_body"><path d="M120 1500 Q128 1405 290 1378 L790 1378 Q952 1405 960 1500 L1000 1940 L80 1940Z" fill="url(#hoodg)"/>
   <path d="M496 1410 L490 1610 M586 1410 L592 1610" stroke="#1b1b1b" stroke-width="9" stroke-linecap="round"/><circle cx="496" cy="1410" r="9" fill="#f2f2f2"/><circle cx="586" cy="1410" r="9" fill="#f2f2f2"/>
   <rect x="483" y="1600" width="14" height="30" rx="4" fill="#f2f2f2"/><rect x="585" y="1600" width="14" height="30" rx="4" fill="#f2f2f2"/>
   <path d="M622 1578 Q692 1540 766 1580" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M700 1556 Q735 1560 766 1580" stroke="#ff9aa0" stroke-width="4" fill="none"/>
   <text x="690" y="1640" text-anchor="middle" font-family="Mont" font-weight="900" font-style="italic" font-size="76" fill="#fff">TM</text>
   <text x="690" y="1688" text-anchor="middle" font-family="Mont" font-weight="800" font-size="40" fill="#fff">Diamond</text></g>
  <g id="k_hood"><ellipse cx="540" cy="1372" rx="212" ry="78" fill="${RED}"/><ellipse cx="540" cy="1372" rx="212" ry="78" fill="none" stroke="${RED2}" stroke-width="6"/><ellipse cx="540" cy="1366" rx="160" ry="50" fill="#5b3925"/></g>
  <g id="armL"><path id="slL0" stroke="${RED2}" stroke-width="128" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path id="slL" stroke="${RED}" stroke-width="112" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
  <g id="armR"><path id="slR0" stroke="${RED2}" stroke-width="128" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path id="slR" stroke="${RED}" stroke-width="112" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
  <g id="k_hw" transform="translate(${HX},${HY})">${head()}</g>
  <g id="handL"></g><g id="handR"></g></svg>`;
  ["slL", "slL0", "slR", "slR0", "handL", "handR", "k_hw", "k_min", "k_teeth", "k_tong", "k_lipU", "k_lipL", "k_brL", "k_brR", "k_body", "k_hood"].forEach(id => P[id] = document.getElementById(id));
  P.eyes = [...document.querySelectorAll("#k_eyes .eyeb")]; P.hl = { L: null, R: null };
 }
 function arm(side, st) {
  const a = poseArm(st.prev, side), b = poseArm(st.pose, side), k = st.k;
  const S = side === "L" ? SHL : SHR;
  const e = [lerp(a.e[0], b.e[0], k), lerp(a.e[1], b.e[1], k)], w = [lerp(a.w[0], b.w[0], k), lerp(a.w[1], b.w[1], k)];
  let ang = lerp(a.a, b.a, k); const h = k < 0.5 ? a.h : b.h;
  if (st.pose === "open_hi" && k > 0.6) ang += 11 * Math.sin(st.t * 9 + (side === "L" ? 0 : 1.7));
  const d = `M${S[0]} ${S[1]} Q${e[0]} ${e[1]} ${w[0]} ${w[1] + 30}`;
  P["sl" + side].setAttribute("d", d); P["sl" + side + "0"].setAttribute("d", d);
  const hk = "hand" + side; if (P.hl[side] !== h) { P[hk].innerHTML = HANDS[h]; P.hl[side] = h; }
  const flip = side === "R" ? " scale(-1,1)" : "";
  P[hk].setAttribute("transform", `translate(${w[0]},${w[1]}) rotate(${ang})${flip} scale(1.05)`);
 }
 function update(st) {
  arm("L", st); arm("R", st);
  const ex = EX[st.face] || EX.neutral, sp = st.m || 0;
  const rot = 2.2 * Math.sin(st.t * 1.3) + 2.6 * sp * Math.sin(st.t * 7.3), dy = -4 * sp - 2 * Math.sin(st.t * 1.9);
  P.k_hw.setAttribute("transform", `translate(${HX},${HY + dy}) rotate(${rot})`);
  const br = ex[0], tilt = ex[1];
  P.k_brL.setAttribute("transform", `translate(0,${-br - tilt}) rotate(${-tilt * 0.4} -64 -70)`);
  P.k_brR.setAttribute("transform", `translate(0,${-br + tilt * 0.3}) rotate(${tilt * 0.2} 64 -70)`);
  const bl = ((st.t + 1.2) % 3.7) < 0.13 ? 0.1 : 1; P.eyes.forEach(e => e.setAttribute("transform", `scale(1,${bl})`));
  const sm = ex[2], w = 34 + 8 * sm + 4 * sp, h = 3 + 34 * sp, cy = -9 * sm;
  P.k_min.setAttribute("d", `M${-w} ${cy} Q0 ${-4 - 2 * sm} ${w} ${cy} Q0 ${h * 2 + 4} ${-w} ${cy}Z`);
  P.k_teeth.setAttribute("opacity", sp > 0.06 || sm > 0.4 ? 1 : 0); P.k_teeth.setAttribute("y", -3 - sm * 2); P.k_teeth.setAttribute("width", w * 1.4); P.k_teeth.setAttribute("x", -w * 0.7);
  P.k_tong.setAttribute("cy", h * 0.95 + 2); P.k_tong.setAttribute("ry", Math.max(0.1, h * 0.32)); P.k_tong.setAttribute("rx", w * 0.55); P.k_tong.setAttribute("opacity", sp > 0.15 ? 1 : 0);
  P.k_lipU.setAttribute("d", `M${-w - 4} ${cy} Q0 ${-8 - 2 * sm} ${w + 4} ${cy}`);
  P.k_lipL.setAttribute("d", `M${-w} ${cy + 1} Q0 ${h * 2 + 10} ${w} ${cy + 1}`);
  const br2 = 1 + 0.006 * Math.sin(st.t * 2.1); P.k_body.setAttribute("transform", `translate(540,1940) scale(1,${br2}) translate(-540,-1940)`);
 }
 return { build, update };
})();
