// Plays Clay's whole story. Open the game with ?test first, so your own save is left alone.
export default function run() {
  const g = window.game, p = g.player, I = g.input, c = g.crab, out = {}, r = v => +v.toFixed(2), log = [];
  g.manual(true); g.start(); I.override = { moveX: 0, moveY: 0, jump: false, crouch: false };
  const sim = (s, f) => { for (let i = 0; i < s * 60; i++) { g.advance(1 / 60); f?.(); } };
  const at = (x, z, y = 3) => { p.pos.set(x, y, z); p.vel.set(0, 0, 0); p.grounded = false; p.move = 'fall'; I.presses = p.seen; sim(1); };
  const { base, dir } = g.world.pot, along = d => [base.x + dir.x * d, base.z + dir.z * d];
  const text = () => document.getElementById('talk-text').textContent;
  const chat = () => { I.talks++; g.advance(1 / 60); const said = []; let n = 0; while (g.dialogue.open && n++ < 40) { I.presses++; g.advance(1 / 60); if (g.dialogue.open && text()) said.push(text()); I.presses++; g.advance(1 / 60); } sim(.3); return said; };
  at(0, 19); out.farPrompt = g.canTalk(); I.talks++; g.advance(1 / 60); out.farOpens = g.dialogue.open;
  for (const f of g.world.flakes) { p.pos.copy(f.base).y -= 1; p.vel.set(0, 0, 0); g.tick(); } g.advance(1 / 60); out.tooEarly = [g.got(), g.world.flakes.some(f => f.mesh.visible), document.getElementById('hud-text').textContent, c.marker.visible];
  at(...along(8)); out.nearPrompt = g.canTalk(); out.first = chat(); out.appear = [g.world.flakes.every(f => f.mesh.visible), document.getElementById('hud-text').textContent, c.marker.visible]; out.jumpedAfter = !p.grounded; out.second = chat(); out.stillHiding = c.state;
  for (const f of g.world.flakes.slice(0, 9)) { p.pos.copy(f.base).y -= 1; p.vel.set(0, 0, 0); g.tick(); }
  at(...along(9)); sim(3); out.nine = [g.got(), c.state, chat()];
  const f = g.world.flakes[9]; p.pos.copy(f.base).y -= 1; g.tick(); sim(.5); out.tenFar = [g.got(), c.state];
  at(...along(16)); let maxStep = 0, last = c.pos.clone(), lowest = 9; const states = [];
  sim(12, () => { maxStep = Math.max(maxStep, c.pos.distanceTo(last)); last.copy(c.pos); lowest = Math.min(lowest, c.pos.y); if (states.at(-1) !== c.state) states.push(c.state); });
  out.emerge = { states, maxStep: r(maxStep), lowest: r(lowest), pos: c.pos.toArray().map(r), shell: c.shell.filter(s => s.mesh.visible && s.done).length };
  at(c.pos.x - 3, c.pos.z + 1); out.reunion = chat(); 
  // Walking into Clay must not go through
  let near = 9; at(c.pos.x - 3.5, c.pos.z); g.follow.yaw = 0; for (let i = 0; i < 240; i++) { const dx = c.pos.x - p.pos.x, dz = c.pos.z - p.pos.z, d = Math.hypot(dx, dz); I.moveX = dx / d; I.moveY = -dz / d; g.follow.yaw = 0; g.tick(); near = Math.min(near, Math.hypot(c.pos.x - p.pos.x, c.pos.z - p.pos.z)); } out.closest = r(near);
  at(0, 19); const y = [], from = c.pos.clone(); let far = 0; sim(60, () => { y.push(c.pos.y); far = Math.max(far, c.pos.distanceTo(from)); }); out.wander = { far: r(far), y: [r(Math.min(...y)), r(Math.max(...y))] };
  I.override = null; g.manual(false); return out;
}
