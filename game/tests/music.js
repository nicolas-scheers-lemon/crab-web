// Plays each song without speakers: checks length, loudness, the loop, the fade between tanks and how much work it is. Open with ?test first.
export default async function run() {
  const { Music, SONGS } = await import('/src/music.ts'), out = {}, rate = 22050;
  const render = async (sec, each) => { const c = new OfflineAudioContext(1, Math.ceil(sec * rate), rate), m = new Music(); each(m, c, 0); for (let t = .25; t < sec; t += .25) c.suspend(t).then(() => { each(m, c, t); c.resume(); }); const t0 = performance.now(), b = await c.startRendering(); return { a: b.getChannelData(0), work: +((performance.now() - t0) / sec / 10).toFixed(1) }; };
  const loud = (a, from, to) => { let s = 0; const i = Math.floor(from * rate), j = Math.floor(to * rate); for (let k = i; k < j; k++) s += a[k] * a[k]; return +Math.sqrt(s / (j - i)).toFixed(4); };
  await Promise.all(SONGS.map(async (s, i) => { const sec = s.beats * 60 / s.bpm, { a, work } = await render(sec + 8, (m, c) => m.update(c, i + 1, 1)); let peak = 0, quiet = 0; for (const v of a) peak = Math.max(peak, Math.abs(v)); for (let t = 1; t < sec + 6; t += 1) if (loud(a, t, t + 1) < .004) quiet++; out[s.name] = { seconds: +sec.toFixed(1), loud: loud(a, 0, sec), peak: +peak.toFixed(2), silentSeconds: quiet, afterLoop: loud(a, sec + 1, sec + 7), percentOfRealTime: work }; }));
  const f = await render(14, (m, c, t) => m.update(c, t < 6 ? 1 : 2, t < 10 ? 1 : 0)); out.fade = { first: loud(f.a, 2, 6), across: loud(f.a, 6, 7.5), second: loud(f.a, 8, 10), muted: loud(f.a, 12, 14) }; return out;
}
