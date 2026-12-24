// Plays the night quest. Open the game with ?test first.
export default function run() {
  const g = window.game, p = g.player, I = g.input, n = g.night, s = g.story, c = g.crab, out = {}, r = v => +v.toFixed(1), text = () => document.getElementById('talk-text').textContent;
  g.manual(true); g.start(); I.override = { moveX: 0, moveY: 0, jump: false, crouch: false };
  const sim = (t, f) => { for (let i = 0; i < t * 60; i++) { g.advance(1 / 60); f?.(i / 60); } }, put = (x, y, z) => { p.pos.set(x, y, z); p.vel.set(0, 0, 0); p.grounded = false; p.move = 'fall'; I.presses = p.seen; };
  const chat = () => { put(c.pos.x - 3, c.pos.y + .5, c.pos.z); sim(.6); I.talks++; g.advance(1 / 60); const said = []; let k = 0; while (g.dialogue.open && k++ < 40) { I.presses++; g.advance(1 / 60); if (text()) said.push(text()); I.presses++; g.advance(1 / 60); } return said; };
  s.met = true; for (const f of g.world.flakes) { p.pos.copy(f.base).y -= 1; g.tick(); } put(4, 2, 18); sim(14); out.before = [c.state, s.night, r(n.dark)];
  out.reunion = chat().length; out.start = chat().at(-1); sim(3); out.dark = [s.night, r(n.dark), r(n.spark)];
  out.bulbs = n.bulbs.map(b => b.at.toArray().map(r).join());
  put(0, 2, 10); let ticks = 0; sim(22, () => { if (n.spark > 0) ticks++; }); out.fades = [r(ticks / 60), n.spark];
  const visit = i => { const b = n.bulbs[i].at; put(b.x + .9, b.y - .6, b.z + .6); sim(.4); return [n.lit, r(n.spark), p.grounded].join(' '); };
  out.noSpark = visit(1); out.refill = visit(0); out.mid = [visit(1), visit(2)]; out.hint = chat();
  out.save = JSON.stringify(s); visit(0); out.rest = [3, 4, 5, 6].map(visit); out.all = [s.night, n.lit];
  const y = text(); out.done = chat().at(-1); sim(5); out.day = [s.night, r(n.dark), n.lit]; out.chat = chat();
  // How long do the hardest legs take? A bot hops, settles for a moment, then hops again.
  const o = I.override, L = [[.35, 8.5], [1.55, 7.5], [2.8, 8], [4.05, 8], [5.3, 7.5], [6.6, 7], [7.9, 6]].map(([a, l]) => [2 + Math.sin(a) * l * .72, -13 + Math.cos(a) * l * .72]);
  const steer = (x, z, lead) => { const dx = x - p.pos.x, dz = z - p.pos.z, d = Math.hypot(dx, dz), q = lead ? 0 : Math.min(1, d / 2.5); g.follow.yaw = 0; o.moveX = d > .2 ? dx / d * q : 0; o.moveY = d > .2 ? -dz / d * q : 0; return d; };
  const run = pts => { let time = 0; const ys = []; for (const [x, z, walk] of pts) { let t = 0; if (!walk) { I.presses++; o.jump = true; } while (t < 5) { const d = steer(x, z, !walk && t < .3); if (!walk && Math.abs(t - .4) < .009) I.presses++; g.advance(1 / 60); t += 1 / 60; if (p.grounded && d < (walk ? .6 : 1) && t > .5) break; } o.jump = false; for (let i = 0; i < 12; i++) { steer(x, z); g.advance(1 / 60); t += 1 / 60; } time += t; ys.push(r(p.pos.y)); } return { seconds: r(time), heights: ys.join(' ') }; };
  put(9, 2, -.5); sim(1); out.littleRockToMidPlant = run([[10, -3, 1], ...L.slice(0, 4)]);
  put(...[L[3][0], 13, L[3][1]]); sim(1); out.midPlantToTop = run(L.slice(4));
  put(-6, 4, 5.5); sim(1); out.lowRockToBigRock = run([[-13.5, 5], [-14, -3.5]]);
  put(12.6, 2, 17); sim(1); out.clayToLittleRock = run([[8, 1.5]]);
  I.override = null; g.manual(false); return out;
}
