// Fetches the chef's ingredients with real moves. Open the game with ?test first.
export default function run() {
  const g = window.game, p = g.player, I = g.input, s = g.story, q = g.pantry, out = {}, here = () => p.pos.toArray().map(v => +v.toFixed(1)).join(' ');
  g.manual(true); g.start(); s.flint = 1; const o = I.override = { moveX: 0, moveY: 0, jump: false, crouch: false, lookX: 0, lookY: 0 }, text = () => document.getElementById('talk-text').textContent;
  const step = (n = 1) => { for (let i = 0; i < n; i++) g.advance(1 / 60); }, idle = t => { o.moveX = o.moveY = 0; o.jump = false; step(t * 60); };
  const steer = (x, z, soft = 2.5) => { const dx = x - p.pos.x, dz = z - p.pos.z, d = Math.hypot(dx, dz), k = Math.min(1, d / soft) / Math.max(d, .01), w = g.follow.yaw; o.moveX = dx * k * Math.cos(w) - dz * k * Math.sin(w); o.moveY = -dx * k * Math.sin(w) - dz * k * Math.cos(w); return d; };
  const walk = (x, z, t = 6) => { for (let i = 0; i < t * 60; i++) { if (steer(x, z, 1.5) < .5) break; step(); } idle(.3); return here(); };
  const jump = (x, z, wait = .25) => { I.presses++; o.jump = true; for (let i = 0; i < 300; i++) { if (i / 60 < wait) o.moveX = o.moveY = 0; else steer(x, z); if (i === 25) I.presses++; step(); if (i > 30 && p.grounded) break; } idle(.25); return here(); };
  // Out of a column at height h: jump, double jump, flutter
  const fly = (cx, cz, h, x, z) => { let i = 0; for (; i < 700 && p.pos.y < h; i++) { steer(cx, cz, 1); step(); } I.presses++; o.jump = true; for (i = 0; i < 300; i++) { steer(x, z); if (i === 25) I.presses++; step(); if (p.grounded && i > 10) break; } idle(.3); return here(); };
  const chat = () => { I.talks++; step(); const said = []; let n = 0; while (g.dialogue.open && n++ < 60) { I.presses++; step(); if (text()) said.push(text()); I.presses++; step(); } return said; };
  const put = (x, y, z) => { p.place(p.pos.clone().set(x, y, z), 0); g.follow.reset(p); idle(.6); }, atChef = () => put(12.2, 2, 6);
  g.enter(2, false); idle(.5); q.items.forEach(f => { if (q.touch(f.base) >= 0) out.early = true; });
  atChef(); out.tooEarly = [g.chef.news, chat(), chat(), s.rice, q.items.some(f => f.root.visible)]; s.flint = 2; idle(.1);
  out.news = g.chef.news; out.start = chat(); out.rice = s.rice; out.hints = [0, 1, 2, 3, 4].map(() => chat().at(-1));
  put(16, 2, 16); walk(22, 15); out.brick = jump(22, 9.5); out.carrot = [jump(24, 3), walk(24, 3, 1), [...s.food]];
  put(19, 2, -14); out.peas = [walk(8, -17), [...s.food]];
  g.castle.turnOn(0, true); put(-14, 2, 0); out.egg = [fly(-9.6, -4, 12.8, -16, 4), walk(-16, 4, 2), [...s.food]];
  put(-14, 2, 0); out.soy = [fly(-9.6, -4, 12.8, -6, 2), [...s.food]];
  g.castle.turnOn(2, true); put(8, 11, -.6); out.top = fly(10.5, -3, 39.5, 10.5, -8.4); walk(13, -8.4); o.jump = true; I.presses++; for (let i = 0; i < 400; i++) { steer(23, 2); if (i === 40) I.presses++; step(); if (i > 30 && p.grounded) break; } idle(.3); out.onion = [here(), walk(23, 2, 2), [...s.food]];
  out.ready = [q.missing.length, document.getElementById('hud-text').textContent]; atChef(); out.cook = chat(); out.done = [s.rice, s.hat, g.hat.visible]; idle(1); out.after = [1, 2, 3, 4, 5].map(() => chat()[0]);
  I.override = null; g.manual(false); return out;
}
