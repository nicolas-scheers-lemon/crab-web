// Finishes every quest twice and a bit: a silent first try, a slower and a faster timed run, and a stopped one. Open with ?test first.
export default function run() {
  const g = window.game, p = g.player, I = g.input, s = g.story, out = {}, $ = id => document.getElementById(id), time = () => $('hud-time').textContent;
  g.manual(true); g.start(); const o = I.override = { moveX: 0, moveY: 0, jump: false, crouch: false, lookX: 0, lookY: 0 }, step = (n = 1) => { for (let i = 0; i < n; i++) g.advance(1 / 60); };
  const put = (x, y, z) => { p.place(p.pos.clone().set(x, y, z), 0); step(40); }, by = q => put(q.pos.x - 2.6, q.pos.y + .6, q.pos.z + 1.2);
  // Talks to the end. `pick` is part of the option to choose; otherwise whatever is selected
  const chat = pick => { I.talks++; step(); const said = []; let k = 0, opts = []; while (g.dialogue.open && k++ < 60) { if (g.dialogue.choosing) { opts = [...$('talk-options').children].map(b => b.textContent); if (pick) for (let i = 0; i < 9 && !document.querySelector('#talk-options .picked').textContent.includes(pick); i++) { o.moveY = -1; step(); o.moveY = 0; step(); } } else { I.presses++; step(); if ($('talk-text').textContent) said.push($('talk-text').textContent); if (g.dialogue.choosing) continue; } I.presses++; step(); } return { said, opts }; };
  const saved = () => ({ ...JSON.parse(JSON.stringify(g.real())), talks: 0 });
  const Q = {
    pieces: { who: g.crab, room: 1, title: 'shell', do: () => { for (const f of g.world.flakes) { p.pos.copy(f.base).y -= 1; g.tick(); } put(4, 2, 18); step(840); by(g.crab); }, state: () => [g.crab.state, g.got(), s.out, s.pieces.length] },
    night: { who: g.crab, room: 1, title: 'glow', do: () => { for (const b of [0, 1, 2, 3, 0, 4, 5, 6].map(i => g.night.bulbs[i].at)) { put(b.x + .9, b.y - .6, b.z + .6); } by(g.crab); }, state: () => [s.night, g.night.lit, g.night.spark] },
    taps: { who: g.flint, room: 2, title: 'air', do: () => { for (const t of g.castle.taps) { p.pos.copy(t.at).y -= 1; g.tick(); step(200); } by(g.flint); }, state: () => [s.flint, g.castle.on, s.taps.length, g.flint.state, +g.flint.pos.y.toFixed(0)] },
    rice: { who: g.chef, room: 2, title: 'ingredients', do: () => { for (const f of g.pantry.items) { p.pos.copy(f.base).y -= 1; g.tick(); } put(12.2, 2, 6); }, state: () => [s.rice, g.pantry.found, g.pantry.wanted, s.food.length] },
    keys: { who: g.frog, room: 3, title: 'keys', do: () => { for (let n = 0; n < 3; n++) { let k = 0; while (g.thief.busy && k++ < 1500) step(); p.pos.copy(g.thief.pos); step(3); } while (g.dialogue.open) { I.presses++; step(); } by(g.frog); }, state: () => [s.keys, s.grabs, g.reef.twingo.running, g.thief.state] },
  };
  const first = { pieces: () => { put(4, 2, 18); s.met = false; I.talks++; }, };
  // First tries, silent
  g.enter(1, false); { const c = g.crab.pos, d = g.world.pot.dir; put(c.x + d.x * 6, c.y + 1, c.z + d.z * 6); } out.hello = chat().said.length; const quiet = []; const note = q => quiet.push(`${q}: ${s.clocks[q] !== undefined}/${time() || 'nothing shown'}`);
  note('pieces'); step(120); Q.pieces.do(); chat(); chat(); step(60); note('night'); Q.night.do(); chat(); chat(); step(200);
  g.enter(2, false); step(200); { let k = 0; while (g.dialogue.open && k++ < 60) { I.presses++; step(); } } step(60); note('taps'); Q.taps.do(); chat(); step(500); by(g.flint); chat(); put(12.2, 2, 6); chat(); note('rice'); step(90); Q.rice.do(); chat(); step(60); by(g.flint); chat(); step(200);
  g.enter(3, false); by(g.frog); chat(); by(g.frog); chat(); step(200); note('keys'); Q.keys.do(); chat(); step(200);
  out.quiet = quiet; out.firstTimes = { ...s.times }; out.leftover = { ...s.clocks };
  // Timed runs: slower, faster, then one that is stopped
  for (const [q, { who, room, title, do: play, state }] of Object.entries(Q)) {
    const r = out[q] = {}; g.enter(room, false); const go = () => { if (who === g.chef) put(12.2, 2, 6); else by(who); step(20); }; go(); let c = chat(); while (!c.opts.length && c.said.length) { go(); c = chat(); } r.options = c.opts; r.saidNo = !g.run(); const before = JSON.stringify(state()), old = s.times[q], full = JSON.stringify(saved());
    const begin = () => { go(); chat(title); step(90); let k = 0; while (g.run()?.time === 0 && k++ < 400) step(); return g.run()?.quest; };
    r.started = begin(); r.during = [time(), $('hud-text').textContent, JSON.stringify(state())]; r.savedIntact = JSON.stringify(saved()) === full; g.run().time += old + 5; play(); const slow = q === 'pieces' ? chat() : (r.end = chat()); r.slower = [slow.said.slice(0, 2), time(), s.times[q] === old]; step(600); step(700);
    s.times[q] = 500; begin(); play(); r.faster = [chat().said.slice(0, 2), time(), s.times[q] < 500]; step(1300); r.gone = time(); r.after = [before === JSON.stringify(state()), JSON.stringify(state())]; delete r.end;
    begin(); step(60); if (q === 'taps') g.castle.taps.slice(0, 1).forEach(t => { p.pos.copy(t.at).y -= 1; g.tick(); }); step(160); const best = s.times[q]; g.menu.show(); r.button = !$('menu-stop').hidden; $('menu-stop').click(); g.menu.close(); step(30); r.stopped = [g.run(), before === JSON.stringify(state()) || JSON.stringify(state()), s.times[q] === best]; step(200);
  }
  // Without any time yet, as in saves from before this existed
  delete s.times.rice; g.enter(2, false); put(12.2, 2, 6); out.old = chat('ingredients').opts[0]; step(120); out.oldHud = time(); g.stopRun(); step(5);
  I.override = null; g.manual(false); return out;
}
