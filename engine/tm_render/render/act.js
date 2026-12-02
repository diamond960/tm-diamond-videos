window.ACTOR = (() => {
 let EVS = [];
 const eio = x => { x = Math.max(0, Math.min(1, x)); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
 function setup(capT, end) {
  const A = window.ACT_OVERRIDE || []; const ev = [];
  A.forEach(([seg, txt, g, ge, face]) => { const c = capT(seg, txt); if (!(c.start < 1e8)) { console.log("missing cap", seg, txt); return; }
   const t0 = Math.max(0, c.start - 0.12); ev.push({ t: t0, pose: g, face: face || "neutral" });
   if (ge) ev.push({ t: t0 + Math.max(1.5, c.end - c.start + 0.7), pose: ge, face: null, soft: 1, from: t0 }); });
  ev.sort((a, b) => a.t - b.t);
  EVS = ev.filter(e => !e.soft || !ev.some(h => !h.soft && h.t > e.from + 0.01 && h.t <= e.t));
 }
 function state(t) {
  let pose = "rest", prev = "rest", face = "smile", tp = -10;
  for (const e of EVS) { if (e.t > t) break; if (e.pose !== pose) { prev = pose; pose = e.pose; tp = e.t; } if (e.face) face = e.face; }
  const F = window.FEATD || { fps: 60, m: [] }; const m = F.m[Math.floor(t * F.fps)] || 0;
  return { t, pose, prev, k: eio((t - tp) / 0.32), face, m };
 }
 return { setup, state };
})();
