// Aims at the sheriff during a round: he draws first. Open the game with ?test first.
export default function run() {
  const g = window.game, p = g.player, I = g.input, s = g.story, R = g.range, d = g.showdown, out = {}, msg = () => document.getElementById('msg').textContent;
  g.manual(true); g.start(); I.override = { moveX: 0, moveY: 0, jump: false, crouch: false, lookX: 0, lookY: 0 }; const step = (n = 1) => { for (let i = 0; i < n; i++) g.advance(1 / 60); };
  const read = () => { const a = []; let k = 0; while (g.dialogue.open && k++ < 60) { I.presses++; step(); a.push(document.getElementById('talk-text').textContent); I.presses++; step(); } return a; }, talk = () => { I.talks++; step(); return read(); };
  const begin = () => { p.place(p.pos.clone().set(g.sheriff.pos.x - 1, g.sheriff.pos.y + 1.5, g.sheriff.pos.z + 3), 0); step(60); const said = talk(); for (let i = 0; i < 400 && R.state !== 'on'; i++) step(); return said; };
  const face = () => { for (let i = 0; i < 60; i++) { const q = g.sheriff.pos, c = g.cam.position; g.follow.yaw = Math.atan2(c.x - q.x, c.z - q.z); g.follow.pitch = -Math.atan2(q.y + 1.3 - c.y, Math.hypot(q.x - c.x, q.z - c.z)); step(); } };
  g.enter(3, 2); s.range = 1; begin(); face(); out.aimed = d.aimedAt(g.cam, p.pos); I.shots++; step(); out.draws = [d.busy, R.shotsFired === 0]; step(18); out.gone = [d.emptyHanded, d.loose.visible, msg()]; I.shots++; step(3); out.noShot = [R.shotsFired, d.times];
  step(50); out.lands = [d.state, d.loose.position.clone().sub(p.pos).toArray().map(v => +v.toFixed(1))]; let n = 0; while (d.busy && n++ < 300) step(); out.back = [n, R.state, document.getElementById('aim').className]; g.follow.yaw = Math.PI / 2; g.follow.pitch = 0; step(30); I.shots++; step(); out.fires = R.shotsFired;
  face(); I.shots++; step(25); out.twice = [d.times, d.emptyHanded]; I.onKey('KeyR'); step(2); out.stopped = [d.busy, d.loose.visible, g.sheriff.drawing]; begin(); face(); I.shots++; n = 0; while (R.active && n++ < 4000) step(); out.after = read();
  s.range = 2; s.best = 28; out.brother = begin(); I.override = null; g.manual(false); return out;
}
