// Climbs Flint's castle with real moves, start to finish. Open the game with ?test first.
export default function run() {
  const g = window.game, p = g.player, I = g.input, c = g.castle, f = g.flint, s = g.story, out = {}, r = v => +v.toFixed(1), here = () => p.pos.toArray().map(r).join(' ');
  g.manual(true); g.start(); const o = I.override = { moveX: 0, moveY: 0, jump: false, crouch: false, lookX: 0, lookY: 0 }; const text = () => document.getElementById('talk-text').textContent;
  const step = (n = 1) => { for (let i = 0; i < n; i++) g.advance(1 / 60); }, idle = t => { o.moveX = o.moveY = 0; o.jump = false; step(t * 60); };
  const steer = (x, z, soft = 2.5) => { const dx = x - p.pos.x, dz = z - p.pos.z, d = Math.hypot(dx, dz), q = Math.min(1, d / soft) / Math.max(d, .01), w = g.follow.yaw, wx = dx * q, wz = dz * q; o.moveX = wx * Math.cos(w) - wz * Math.sin(w); o.moveY = -wx * Math.sin(w) - wz * Math.cos(w); return d; };
  const walk = (x, z, t = 5) => { for (let i = 0; i < t * 60; i++) { if (steer(x, z, 1.5) < .5) break; step(); } idle(.3); };
  const jump = (x, z, wait = .25) => { I.presses++; o.jump = true; for (let i = 0; i < 240; i++) { const t = i / 60; if (t < wait) o.moveX = o.moveY = 0; else steer(x, z); if (i === 25) I.presses++; step(); if (t > .5 && p.grounded) break; } idle(.25); return here(); };
  const ride = (cx, cz, h, x, z) => { let i = 0; for (; i < 700 && p.pos.y < h; i++) { steer(cx, cz, 1); step(); } const top = r(p.pos.y); o.jump = true; for (i = 0; i < 240; i++) { steer(x, z); step(); if (p.grounded && i > 10) break; } idle(.3); return `${top} -> ${here()}`; };
  const chat = () => { I.talks++; step(); const said = []; let n = 0; while (g.dialogue.open && n++ < 60) { I.presses++; step(); if (text()) said.push(text()); I.presses++; step(); } return said; };
  // Through the hose
  g.world.hose.setOpen(false); p.pos.copy(g.world.hose.exit(p.pos)); idle(.5); const b = g.world.hose.base; walk(b.x, b.z, 2); out.capped = [s.level, here()];
  g.world.hose.setOpen(true); for (let i = 0; i < 300 && s.level === 1; i++) { steer(b.x, b.z); step(); } idle(1.2); out.arrived = [s.level, here()];
  idle(3); out.shout = [g.dialogue.open, text()]; let n = 0; while (g.dialogue.open && n++ < 60) { I.presses++; step(); } out.met = s.flint; idle(1);
  out.noBubbles = c.lift({ x: -9.6, y: 3, z: -4 }) === null;
  walk(-12, 5); walk(-12.6, 1); out.brick1 = jump(-17, 0); out.brick2 = jump(-24, -4.6); walk(-24, -5); idle(3); out.tap1 = [...s.taps];
  walk(-15, -6); out.ride1 = ride(-9.6, -4, 12, -4, -3); walk(-3, .2); walk(4.25, -4.5); walk(4.25, -8);
  // Bounce up the chimney
  I.presses++; o.jump = true; let dir = 1, hops = 0; for (let i = 0; i < 300; i++) { if (p.wallTime > .09 && !p.grounded && p.lastWall.dot(p.wallN) < .7 && p.pos.y < 16.5) { dir = Math.sign(p.wallN.x); I.presses++; hops++; } if (p.pos.y > 17.6) steer(4.25, -12); else steer(4.25 + dir * 6, -8.2); step(); if (p.grounded && i > 20) break; } idle(.3); out.chimney = [hops, here()];
  walk(4.25, -11.6); idle(3); out.tap2 = [...s.taps]; walk(4.25, -4, 3); idle(1); walk(2, -3); out.ride2 = ride(-2, -3.6, 29.5, -2, -9.6);
  walk(-4, -8.6); out.cork1 = jump(-10.7, -7.5); out.cork2 = jump(-18, -12); walk(-19.3, -11.6); out.filter = jump(-27, -10); walk(-28, -10); idle(3); out.tap3 = [...s.taps];
  out.glide = (() => { p.place(p.pos.clone().set(8, 11, -.6), 0); idle(.5); return here(); })(); out.ride3 = ride(10.5, -3, 39.5, 10.5, -8.4);
  out.prompt = g.canTalk(); out.rescued = chat().length; let low = 99; for (let i = 0; i < 480; i++) { step(); low = Math.min(low, f.pos.y); } out.down = [f.state, s.flint, f.pos.toArray().map(r).join(' ')];
  p.place(p.pos.clone().set(f.pos.x - 3, 2, f.pos.z), 0); idle(1); out.landed = chat().at(-1); out.end = s.flint;
  // Random play: no escaping, no getting wedged
  let lost = 0, stuck = 0, seed = 9; const R = () => (seed = seed * 16807 % 2147483647) / 2147483647, back = p.respawn, mark = p.pos.clone(); p.respawn = function () { lost++; back.call(p); };
  const at = p.pos.clone(); for (let i = 0; i < 72000; i++) { if (i % 1800 === 0) p.place(at.set((R() - .5) * 56, 42, (R() - .5) * 34), 0); if (i % 30 === 0) { const a = R() * 6.28; I.moveX = Math.cos(a); I.moveY = Math.sin(a); I.crouch = R() < .15; if (R() < .6) { I.presses++; I.jump = true; } else I.jump = false; } p.step(1 / 120, I, 0); if (i % 600 === 599) { if (p.pos.distanceTo(mark) < .1) stuck++; mark.copy(p.pos); } } delete p.respawn; p.events.length = 0; out.random = { lost, stuck };
  // And home again
  const h = c.hose; p.place(h.exit(p.pos.clone()), 0); idle(.5); for (let i = 0; i < 300 && s.level === 2; i++) { steer(h.base.x, h.base.z); step(); } idle(1.5); out.home = [s.level, here()];
  I.override = null; g.manual(false); return out;
}
