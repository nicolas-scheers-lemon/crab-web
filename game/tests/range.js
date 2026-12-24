// Plays the shooting range: talk, lose, win, and the tidy-up. Open the game with ?test first.
export default function run() {
  const g = window.game, p = g.player, I = g.input, s = g.story, R = g.range, out = {}, text = () => document.getElementById('talk-text').textContent, hud = () => document.getElementById('hud-text').textContent;
  g.manual(true); g.start(); const o = I.override = { moveX: 0, moveY: 0, jump: false, crouch: false, lookX: 0, lookY: 0 }, step = (n = 1) => { for (let i = 0; i < n; i++) g.advance(1 / 60); };
  const read = () => { const a = []; let k = 0; while (g.dialogue.open && k++ < 60) { I.presses++; step(); if (text()) a.push(text()); I.presses++; step(); } return a; }, talk = () => { I.talks++; I.shots++; step(); return read(); };
  g.enter(3, 2); p.place(p.pos.clone().set(g.sheriff.pos.x + 2.5, g.sheriff.pos.y + 1.5, g.sheriff.pos.z + 2), 0); step(60); out.before = [g.canTalk(), g.sheriff.news, s.range, hud()]; out.hello = talk().length; out.ready = [R.state, R.shotsFired];
  // Turns the camera like a hand on a mouse. `wait` is the pause before going for the next target, `miss` how far off the aim is (in units), `speed` how fast the hand moves.
  const near = () => { p.place(p.pos.clone().set(g.sheriff.pos.x - 1, g.sheriff.pos.y + 1.5, g.sheriff.pos.z + 3), 0); step(60); };
  const play = ({ wait = .1, miss = 0, speed = .06, tourists = false, blind = false } = {}, seed = 5) => {
    const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647 - .5; let far = 0, n = 0, goal = null, think = 0, ex = 0, ey = 0, settled = 0;
    while (R.active && n++ < 4000) {
      o.lookX = o.lookY = 0; think -= 1 / 60; if (goal && (!goal.up || goal.claimed)) goal = null;
      if (!goal && R.state === 'on' && !blind) { const all = R.marks.filter(x => x.up && !x.claimed && !!x.path.tourist === tourists); if (all.length) { goal = all[0]; think = wait * (1 + rnd()); ex = rnd() * 2 * miss; ey = rnd() * 2 * miss; settled = 0; } }
      if (goal && think < 0) { const c = g.cam.position, dx = goal.pos.x - c.x, dy = goal.pos.y + ey - c.y, dz = goal.pos.z + ex - c.z, w = Math.atan2(-dx, -dz) - g.follow.yaw, yaw = Math.atan2(Math.sin(w), Math.cos(w)), pitch = -Math.atan2(dy, Math.hypot(dx, dz)) - g.follow.pitch, cl = v => Math.max(-speed, Math.min(speed, v * .2)); o.lookX = -cl(yaw) / g.T.aimSpeed; o.lookY = cl(pitch) / g.T.aimSpeed; if (Math.hypot(yaw, pitch) < .02) settled++; if (settled > 8) { I.shots++; settled = 0; think = .25; ex = rnd() * 2 * miss; ey = rnd() * 2 * miss; } }
      if (blind && n % 40 === 0) I.shots++; o.moveX = blind ? Math.sin(n * .02) : 0; if (blind && n % 200 === 0) I.presses++; step(); if (R.state === 'on') far = Math.max(far, Math.hypot(p.pos.x - g.RANGE.x, p.pos.z - g.RANGE.z));
    } o.moveX = o.lookX = o.lookY = 0; return { score: R.score, hits: R.hits, shots: R.shotsFired, tourists: R.tourists, far: +far.toFixed(1), ends: g.dialogue.open };
  };
  out.blind = play({ blind: true }); out.lost = read(); out.after = [s.range, s.hat, g.canTalk()]; near();
  out.again = talk(); out.touristOnly = play({ tourists: true }); out.scold = read();
  // How hard is it? Three kinds of player, three goes each
  out.scores = {}; for (const [name, how] of Object.entries({ slow: { wait: .9, miss: 1.9, speed: .018 }, casual: { wait: .5, miss: 1.4, speed: .03 }, sharp: { wait: .2, miss: .6, speed: .06 } })) out.scores[name] = [11, 23, 37].map(seed => { s.range = 1; near(); talk(); const r = play(how, seed); read(); return r.score; });
  s.range = 1; s.best = 0; near(); talk(); out.good = play(); out.won = read(); out.deputy = [s.range, s.hat, s.best, g.stetson.visible, g.hat.visible];
  near(); out.chat = talk(); step(30); I.onKey('KeyR'); step(30); out.stopped = [R.state, R.marks.some(m => m.root.visible), hud(), g.follow.aim, document.getElementById('aim').className]; I.onKey('KeyC'); out.hats = [s.hat]; s.rice = 2; I.onKey('KeyC'); out.hats.push(s.hat); I.onKey('KeyC'); out.hats.push(s.hat);
  I.override = null; g.manual(false); return out;
}
