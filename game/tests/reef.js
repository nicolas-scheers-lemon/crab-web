// Explores the big tank with real moves: in through the hose, down the hole, up the bubbles and up the sea stack. Open with ?test first.
export default function run() {
  const g = window.game, p = g.player, I = g.input, s = g.story, c = g.reef.column, out = {}, here = () => p.pos.toArray().map(v => +v.toFixed(1)).join(' ');
  g.manual(true); g.start(); s.flint = 3; s.rice = 2; const o = I.override = { moveX: 0, moveY: 0, jump: false, crouch: false, lookX: 0, lookY: 0 };
  const step = (n = 1) => { for (let i = 0; i < n; i++) g.advance(1 / 60); }, idle = t => { o.moveX = o.moveY = 0; o.jump = false; step(t * 60); };
  const steer = (x, z, soft = 2.5) => { const dx = x - p.pos.x, dz = z - p.pos.z, d = Math.hypot(dx, dz), k = Math.min(1, d / soft) / Math.max(d, .01), w = g.follow.yaw; o.moveX = dx * k * Math.cos(w) - dz * k * Math.sin(w); o.moveY = -dx * k * Math.sin(w) - dz * k * Math.cos(w); return d; };
  const walk = (x, z, t = 6) => { for (let i = 0; i < t * 60; i++) { if (steer(x, z, 1.5) < .5) break; step(); } idle(.3); return here(); };
  const jump = (x, z) => { I.presses++; o.jump = true; for (let i = 0; i < 300; i++) { if (i < 9) o.moveX = o.moveY = 0; else steer(x, z); if (i === 25) I.presses++; step(); if (i > 30 && p.grounded) break; } idle(.25); return here(); };
  const put = (x, y, z) => { p.place(p.pos.clone().set(x, y, z), 0); g.follow.reset(p); idle(1); };
  // Flint opens the way, then through the yellow hose
  g.enter(2, false); g.castle.deepHose.setOpen(false); g.flint.settle(g.castle.flintDown); g.flint.startOutside(); put(1.5, 2, 9.5); out.asks = g.flint.news; I.talks++; step(); let n = 0; while (g.dialogue.open && n++ < 60) { I.presses++; step(); } idle(3.5); out.opened = [s.deep, g.castle.deepHose.open];
  put(-13, 2, 9); for (let i = 0; i < 300 && s.level === 2; i++) { steer(-13, 19); step(); } idle(1.5); out.arrived = [s.level, here(), document.getElementById('hud-text').textContent];
  // Fall through the hole, then take the bubbles back up
  put(-14, 43, 4); out.fell = [here(), document.getElementById('hud-text').textContent]; walk(-19, 4); { let i = 0; for (; i < 900 && p.pos.y < 45.5; i++) { steer(c.x, c.z, 1); step(); } out.ride = [+(i / 60).toFixed(1), here()]; } o.jump = true; for (let i = 0; i < 240; i++) { steer(-35, 4); step(); if (p.grounded && i > 10) break; } idle(.3); out.backUp = here();
  // Up the sea stack, ledge by ledge, and across to the shelf
  const L = k => { const a = -Math.PI / 2 - (9 - k) * .8, d = 8.3 - Math.min(k, 3) * .15; return [31 + Math.sin(a) * d, -14 + Math.cos(a) * d, 4.2 + k * 3.85]; }; { const [x, z] = L(0), a = Math.atan2(x - 31, z + 14); put(31 + Math.sin(a) * 13.5, 5, -14 + Math.cos(a) * 13.5); } out.stack = []; for (let k = 0; k < 10; k++) { const [x, z, y] = L(k); let tries = 0; do jump(x, z); while (Math.abs(p.pos.y - y) > .8 && ++tries < 1); if (Math.abs(p.pos.y - y) > .8) { out.stack.push(`missed ${k}: ${here()}`); put(x, y + 1, z); } else walk(x, z, 1); } out.stackTop = here(); out.across = jump(11, -14);
  // Onto the wreck
  put(36, 5, 25); out.wreck = [jump(38, 15), jump(36, 14)];
  const cap = g.captain; walk(cap.pos.x - 3, cap.pos.z + 1.5, 4); out.captain = [here(), cap.news, g.canTalk()]; { I.talks++; step(); const a = []; let k = 0; while (g.dialogue.open && k++ < 60) { I.presses++; step(); a.push(document.getElementById('talk-text').textContent); I.presses++; step(); } out.captainSays = [a[0], a.length, s.captain]; }
  // Bounce from the seabed to the shelf on the jellyfish, then meet the frog
  const J = g.reef.jellies.slice(0, 5); put(12, 3, 29.5); I.presses++; o.jump = true; let next = 0; const tops = []; out.jelly = ''; for (let i = 0; i < 1500; i++) { const t = next < 5 ? J[next].root.position : { x: 6, z: 9 }, was = p.vel.y; if (i === 25) I.presses++; steer(t.x - p.vel.x * .3, t.z - p.vel.z * .3, 2); step(); if (was < 0 && p.vel.y > 15) { tops.push(+p.pos.y.toFixed(1)); const k = J.findIndex(j => j.dent > .9); next = k + 1; } if (p.grounded && i > 30) break; } idle(.3); out.jelly = [tops, here()];
  put(-29.5, 43, 15); step(90); const f = g.frog; p.place(f.pos.clone().add({ x: 3, y: 1, z: 0 }), 0); idle(.6); out.frog = [f.news, g.canTalk()]; const said = () => { I.talks++; step(); const a = []; let k = 0; while (g.dialogue.open && k++ < 60) { I.presses++; step(); a.push(document.getElementById('talk-text').textContent); I.presses++; step(); } return a; }; out.frogSays = [said()[0], s.frog, said()[0]];
  p.place(p.pos.clone().set(-50, 42, 12), 0); idle(.5); let far = 0, low = 99, high = 0; for (let i = 0; i < 3600; i++) { step(); far = Math.max(far, Math.hypot(f.pos.x + 33, f.pos.z - 15)); low = Math.min(low, f.pos.y); high = Math.max(high, f.pos.y); } out.hops = [far, low, high].map(v => +v.toFixed(1));
  // Random play: no escaping, no getting wedged
  let lost = 0, stuck = 0, seed = 9; const spots = []; const R = () => (seed = seed * 16807 % 2147483647) / 2147483647, back = p.respawn, mark = p.pos.clone(), at = p.pos.clone(); p.respawn = function () { lost++; spots.push(here()); back.call(p); };
  for (let i = 0; i < 96000; i++) { if (i % 1800 === 0) p.place(at.set((R() - .5) * 112, R() < .5 ? 60 : 31, (R() - .5) * 62), 0); if (i % 30 === 0) { const a = R() * 6.28; I.moveX = Math.cos(a); I.moveY = Math.sin(a); I.crouch = R() < .15; if (R() < .6) { I.presses++; I.jump = true; } else I.jump = false; } p.step(1 / 120, I, 0); if (i % 600 === 599) { if (p.pos.distanceTo(mark) < .1) { stuck++; spots.push(here()); } mark.copy(p.pos); } } delete p.respawn; p.events.length = 0; out.random = { lost, stuck, spots };
  // Home through the hose
  const h = g.reef.hose; p.place(h.exit(p.pos.clone()), 0); idle(.5); for (let i = 0; i < 300 && s.level === 3; i++) { steer(h.base.x, h.base.z); step(); } idle(1.5); out.home = [s.level, here()];
  I.override = null; g.manual(false); return out;
}
