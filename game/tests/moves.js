// Dev-only checks. In the browser console: (await import('/tests/moves.js')).default()
export default function run() {
  const g = window.game, p = g.player, I = g.input, V = g.THREE.Vector3, out = {}, r = v => +v.toFixed(2);
  g.manual(true); g.start();
  const rel = () => { I.moveX = I.moveY = 0; I.jump = I.crouch = false; };
  const press = () => { I.presses++; I.jump = true; };
  const sim = (s, f) => { for (let i = 0; i < s * 120; i++) { f?.(i / 120); g.tick(); } };
  const put = (x, y, z) => { rel(); I.presses = p.seen; p.pos.set(x, y, z); p.vel.set(0, 0, 0); p.grounded = false; p.move = 'fall'; g.follow.yaw = 0; sim(1); };

  // Camera while climbing the pillars, entered at a few different angles, at 60 fps
  out.camera = [-.5, 0, .5].map(yaw => {
    put(17, 3, -9); p.yaw = yaw + Math.PI; p.prev.copy(p.pos); g.follow.reset(p); g.follow.idle = 9;
    const o = I.override = { moveX: 0, moveY: 0, jump: false, crouch: false };
    for (let i = 0; i < 90; i++) g.advance(1 / 60);
    const y0 = g.follow.yaw, last = g.follow.pos.clone(), body = p.pos.clone(); let turn = 0, jerk = 0, minDist = 99, top = 0, hops = 0, dir = 1, offscreen = 0;
    I.presses++; o.jump = true;
    for (let i = 0; i < 240; i++) {
      if (p.wallTime > .09 && !p.grounded && p.lastWall.dot(p.wallN) < .7 && p.pos.y < 11) { dir = Math.sign(p.wallN.x); I.presses++; hops++; }
      const c = Math.cos(g.follow.yaw), s = Math.sin(g.follow.yaw); o.moveX = dir * c; o.moveY = -dir * s; // hold towards the next wall
      g.advance(1 / 60);
      turn = Math.max(turn, Math.abs(g.follow.yaw - y0)); minDist = Math.min(minDist, g.follow.dist); top = Math.max(top, p.pos.y);
      jerk = Math.max(jerk, g.follow.pos.distanceTo(last) - p.pos.distanceTo(body)); last.copy(g.follow.pos); body.copy(p.pos);
      g.cam.updateMatrixWorld(); const q = p.pos.clone(); q.y += 1; q.project(g.cam); if (Math.abs(q.x) > .9 || Math.abs(q.y) > .9) offscreen++;
      if (p.grounded && i > 20) break;
    }
    I.override = null; return { yaw, hops, top: r(top), turn: r(turn), jerk: r(jerk), minDist: r(minDist), offscreen };
  });

  // Climbing routes: rise first, then steer onto the next platform
  const leaves = [[.35, 8.5], [1.55, 7.5], [2.8, 8], [4.05, 8], [5.3, 7.5], [6.6, 7], [7.9, 6]].map(([a, l]) => [2 + Math.sin(a) * l * .72, -13 + Math.cos(a) * l * .72]);
  const H = [4.6, 7.2, 9.8, 12.3, 14.8, 17.2, 19.6], under = (x, z, max) => { const q = new V(x, 26, z); let h; while ((h = g.world.groundBelow(q, 40)) && h.y > max) q.y = h.y - .05; return h.y; };
  const hop = (a, b, ay, wait = .12) => {
    put(a[0], ay + .6, a[1]); const from = p.pos.y; press(); let ok = false;
    sim(3, t => { if (Math.abs(t - .4) < .004) press(); const dx = b[0] - p.pos.x, dz = b[1] - p.pos.z, d = Math.hypot(dx, dz), q = t < wait ? 0 : Math.min(1, d / 2.5); I.moveX = dx / d * q || 0; I.moveY = -dz / d * q || 0; if (p.grounded && d < 2.5 && t > .3) ok = true; });
    rel(); return `${ok} ${r(from)} ${r(p.pos.y)}`;
  };
  out.leaves = [hop([12, -2], leaves[0], 1, .3)]; for (let i = 0; i < 6; i++) out.leaves.push(hop(leaves[i], leaves[i + 1], under(...leaves[i], H[i] + .3), .3));
  const top = (x, z) => g.world.groundBelow(new V(x, 26, z), 40).y;
  out.rocks = [hop([0, 8], [-6, 5.5], 1), hop([-6, 5.5], [-13.5, 5], top(-6, 5.5)), hop([-13.5, 5], [-14, -3.5], top(-13.5, 5))];

  // Jump straight up under every leaf: the head must stop below it
  out.under = leaves.map(([x, z], i) => { const y = under(x, z, H[i] + .3); put(x, y - 3.4, z); p.pos.set(x, y - 3.4, z); p.grounded = false; p.vel.set(0, 16, 0); let head = -99; sim(.5, () => { head = Math.max(head, p.pos.y + 2.3); }); return r(head - y); });

  // Random play around the plant: nothing may pass through a leaf, escape, or get wedged
  let through = 0, bad = 0, lost = 0, stuck = 0, s = 7, shake = 0; const R = () => (s = s * 16807 % 2147483647) / 2147483647, a = new V(), d = new V(), ray = new g.THREE.Ray(), respawn = p.respawn;
  p.respawn = function () { lost++; respawn.call(p); };
  let mark = p.pos.clone();
  for (let i = 0; i < 120 * 600; i++) {
    if (i % 1200 === 0) put(2 + (R() - .5) * 18, 25, -13 + (R() - .5) * 18);
    if (i % 30 === 0) { const q = R() * 6.28; I.moveX = Math.cos(q); I.moveY = Math.sin(q); I.crouch = R() < .15; if (R() < .6) press(); else I.jump = false; }
    g.tick(); if (!isFinite(p.pos.length())) bad++;
    a.copy(p.prev).y += 1; d.copy(p.pos).sub(p.prev); const len = d.length();
    if (len > .3) shake++;
    if (len > 1e-4) { ray.origin.copy(a); ray.direction.copy(d).divideScalar(len); const h = g.world.leaves.raycastFirst(ray, g.THREE.DoubleSide); if (h && h.distance < len) through++; }
    if (i % 600 === 599) { if (p.pos.distanceTo(mark) < .1) stuck++; mark.copy(p.pos); }
  }
  delete p.respawn; rel(); out.random = { through, bad, lost, stuck, shake };
  g.manual(false); return out;
}
