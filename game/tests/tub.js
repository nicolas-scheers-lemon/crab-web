// Visits the lobster: talks from outside the tub, climbs in with real jumps, gets out again. Open with ?test first.
export default function run() {
  const g = window.game, p = g.player, I = g.input, s = g.story, l = g.lobster, out = {}, here = () => p.pos.toArray().map(v => +v.toFixed(1)).join(' ');
  g.manual(true); g.start(); s.lobster = 0; s.ride = 2; s.hat = 0; g.enter(3, false); const o = I.override = { moveX: 0, moveY: 0, jump: false, crouch: false, lookX: 0, lookY: 0 };
  const step = (n = 1) => { for (let i = 0; i < n; i++) g.advance(1 / 60); }, idle = t => { o.moveX = o.moveY = 0; o.jump = false; step(Math.round(t * 60)); }, at = (x, y, z) => l.root.localToWorld(p.pos.clone().set(x, y, z));
  const steer = q => { const dx = q.x - p.pos.x, dz = q.z - p.pos.z, d = Math.hypot(dx, dz), k = Math.min(1, d) / Math.max(.01, d), w = g.follow.yaw; o.moveX = (dx * Math.cos(w) - dz * Math.sin(w)) * k; o.moveY = (-dx * Math.sin(w) - dz * Math.cos(w)) * k; return d; };
  const said = () => { I.talks++; step(); const a = []; let k = 0; while (g.dialogue.open && k++ < 60) { I.presses++; step(); a.push(document.getElementById('talk-text').textContent); I.presses++; step(); } return a; };
  const jump = q => { I.presses++; o.jump = true; for (let i = 0; i < 200; i++) { steer(q); step(); if (i > 15 && p.grounded) break; } idle(.4); return here(); };
  p.place(at(2.2, 1, 5), 0); idle(.6); out.outside = [here(), l.news, g.canTalk(), l.soaking(p.pos)]; out.hello = said(); out.after = [s.lobster, l.news]; out.chat = said()[0]; s.hat = 1; out.butter = [said()[0], s.lobster]; out.butterOnce = said()[0]; s.hat = 0;
  p.place(at(0, 1, 7), 0); idle(.5); out.step = jump(at(0, 0, 3.9)); out.inTub = [jump(at(.9, 0, .6)), l.soaking(p.pos), g.canTalk()]; out.soak = [said(), s.lobster, said()[0]]; out.leaves = [jump(at(0, 0, 6.5)), l.soaking(p.pos)];
  out.sides = []; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; p.place(at(Math.sin(a) * 4.6, 1.5, Math.cos(a) * 4.6), 0); idle(.4); out.sides.push(g.canTalk()); }
  let lost = 0, stuck = 0, seed = 5; const back = p.respawn, mark = p.pos.clone(), R = () => (seed = seed * 16807 % 2147483647) / 2147483647; p.respawn = function () { lost++; back.call(p); };
  for (let i = 0; i < 48000; i++) { if (i % 1200 === 0) p.place(at((R() - .5) * 8, 5, (R() - .5) * 8), 0); if (i % 30 === 0) { const a = R() * 6.28; I.moveX = Math.cos(a); I.moveY = Math.sin(a); I.crouch = false; if (R() < .6) { I.presses++; I.jump = true; } else I.jump = false; } p.step(1 / 120, I, 0); l.push(p.pos); if (i % 600 === 599) { if (p.pos.distanceTo(mark) < .1) stuck++; mark.copy(p.pos); } } delete p.respawn; p.events.length = 0; out.random = { lost, stuck };
  I.override = null; g.manual(false); return out;
}
