// Plays the frog's quest for real: hears about the keys, chases Harold through all three places, and brings them back. Open with ?test first.
/** How long catching him takes, over many chases by two kinds of player. */
export const times = (n = 12) => { const r = run(n), all = k => r[k].flatMap(c => c.t.filter(v => typeof v === 'number' || v === 'escaped')), part = (k, i) => r[k].map(c => c.t.filter(v => typeof v === 'number' || v === 'escaped')[i]); return { running: [0, 1, 2].map(i => part('running', i).join(' ')), jumping: [0, 1, 2].map(i => part('jumping', i).join(' ')), falls: [...r.running, ...r.jumping].map(c => c.falls).join(' '), bad: [...r.running, ...r.jumping].flatMap(c => c.bad), lost: r.lost, tired: [...r.running, ...r.jumping].flatMap(c => c.why).filter(w => w === 'tired').length, escaped: [...all('running'), ...all('jumping')].filter(v => v === 'escaped').length }; };
export default function run(chases = 4) {
  const g = window.game, p = g.player, I = g.input, s = g.story, h = g.thief, out = {}, text = id => document.getElementById(id).textContent;
  g.manual(true); g.start(); Object.assign(s, { flint: 3, rice: 2, frog: false, keys: 0, grabs: 0 }); g.enter(3, false); const o = I.override = { moveX: 0, moveY: 0, jump: false, crouch: false, lookX: 0, lookY: 0 };
  const step = (n = 1) => { for (let i = 0; i < n; i++) g.advance(1 / 60); }, idle = t => { o.moveX = o.moveY = 0; o.jump = o.crouch = false; step(Math.round(t * 60)); };
  const steer = (x, z) => { const dx = x - p.pos.x, dz = z - p.pos.z, d = Math.max(.01, Math.hypot(dx, dz)), w = g.follow.yaw; o.moveX = (dx * Math.cos(w) - dz * Math.sin(w)) / d; o.moveY = (-dx * Math.sin(w) - dz * Math.cos(w)) / d; return d; };
  const read = () => { const a = []; let k = 0; while (g.dialogue.open && k++ < 60) { I.presses++; step(); a.push(text('talk-text')); I.presses++; step(); } return a; }, said = () => { I.talks++; step(); return read(); };
  const toFrog = () => { p.place(g.frog.pos.clone().add({ x: 2.6, y: 1, z: 0 }), 0); idle(.6); };
  out.hidden = !h.root.visible; toFrog(); out.hello = [said()[0], s.keys, g.frog.news]; toFrog(); out.asks = [said().length, s.keys, h.on, text('hud-text')]; idle(3.2);
  // Chases like somebody who has just learned the controls: runs at him, and long jumps when there is room
  const inWay = () => { const d = p.pos.clone().setY(p.pos.y + 1), v = h.pos.clone().sub(p.pos).setY(0).normalize(); return g.reef.rayDistance(d, v, 4) < 4; };
  let lost = 0; const back = p.respawn; p.respawn = function () { lost++; back.call(this); };
  const chase = (jumps, limit = 120) => {
    const t = [], bad = []; let falls = 0, wasTired = false; const why = []; for (let part = h.grabs; part < 3; part++) {
      if (part === 1) p.place(p.pos.clone().set(-14, 6, 0), 0); if (part === 2) p.place(p.pos.clone().set(12, 5, 14), 0); let i = 0, wait = 0; const was = h.pos.clone(); let still = 0;
      for (; i < limit * 60 && h.grabs === part; i++) {
        if (!h.busy && Math.abs(p.pos.y - h.pos.y) > 12) { falls++; p.place(h.pos.clone().add({ x: part === 2 ? -4 : part ? 0 : -9, y: 5, z: part === 1 ? -9 : 0 }), 0); }
        const d = steer(h.pos.x + (h.to.x - h.pos.x) * .5, h.pos.z + (h.to.z - h.pos.z) * .5); o.crouch = o.jump = false; if (--wait < 0 && p.grounded) { if (jumps && d > 4 && d < 11 && !inWay()) { o.crouch = true; I.presses++; wait = 50; } else if (inWay()) { o.jump = true; I.presses++; wait = 30; } } else if (!p.grounded && wait > 0) { o.jump = inWay(); }
        step(); if (!h.busy && h.k >= 1) { const q = h.pos, f = g.reef.groundBelow(q.clone().setY(q.y + 1.5), 6); if (!f || q.y < f.y - .6 || Math.abs(q.x) > 58 || Math.abs(q.z) > 32) bad.push(q.toArray().map(v => +v.toFixed(1)).join(' ')); if (part === 0 && q.y < 36) bad.push('fell off ' + q.y); if (part === 2 && q.x < 12) bad.push('left the wreck'); }
        if (i % 120 === 0) { still = was.distanceTo(h.pos) < .3 && d < 9 && !h.busy ? still + 1 : 0; was.copy(h.pos); if (still > 3) { bad.push('wedged ' + was.toArray().map(v => v.toFixed(0))); still = 0; } }
        if (h.grabs > part) why.push(wasTired ? 'tired' : 'fresh'); wasTired = h.tired;
      } t.push(h.grabs > part ? +(i / 60).toFixed(1) : 'escaped'); if (h.grabs === part) break; if (h.grabs < 3) { let w = 0; while (h.busy && w++ < 900) { idle(1 / 60); } t.push(`bolts ${(w / 60).toFixed(1)}`); }
    } return { t, why, falls, bad: [...new Set(bad)].slice(0, 6), badCount: bad.length };
  };
  out.jumping = []; out.running = []; let caught;
  for (let n = 0; n < chases; n++) { const jumps = n % 2 === 0; const r = chase(jumps); if (h.grabs === 3) caught ??= [s.keys, g.dialogue.open, read()]; read(); idle(.5); out[jumps ? 'jumping' : 'running'].push(r); if (n < chases - 1) { s.keys = 1; s.grabs = 0; p.place(p.pos.clone().set(-20, 43, -14), 0); h.begin(0); idle(.5); } }
  p.respawn = back; out.lost = lost; out.caught = caught; h.grabs = 3; if (s.keys !== 2) { s.keys = 2; h.retire(true); } idle(1); out.hud = text('hud-text');
  p.place(h.pos.clone().add({ x: 2, y: 1.5, z: 0 }), 0); idle(.6); out.harold = [g.canTalk(), said()[0]];
  toFrog(); out.home = [g.frog.news, said(), s.keys, g.reef.twingo.running, g.frog.news]; idle(4); toFrog(); out.after = [said()[0], toFrog(), said()[0]].filter(Boolean);
  // The roof is springy
  const c = g.reef.twingo.root; p.place(c.localToWorld(p.pos.clone().set(0, 7, -1)), 0); let top = 0; for (let i = 0; i < 90; i++) { o.moveX = o.moveY = 0; step(); if (p.vel.y > 15) top++; } out.bounced = top > 0; I.override = null; g.manual(false); return out;
}
