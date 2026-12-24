/** One song per tank, and more for quests and special evenings, played by small synthesised instruments, so there are no audio files to load. */
type Voice = 'marimba' | 'uke' | 'flute' | 'recorder' | 'lute' | 'bass' | 'whistle' | 'bell' | 'pad' | 'shaker' | 'drum' | 'tambourine' | 'tick' | 'twang' | 'ocarina' | 'choir' | 'trumpet' | 'whip' | 'snare';
/** When (in beats), who, how high (MIDI number), how long (beats) and how loud. */
type Note = [at: number, voice: Voice, pitch: number, length: number, vol: number];
export interface Song { name: string; bpm: number; beats: number; swing: number; echo: number; echoBeats: number; room: number; vol: number; notes: Note[] }
const STEPS: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, CHORDS: Record<string, number[]> = { '': [0, 4, 7], m: [0, 3, 7], '7': [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], '6': [0, 4, 7, 9], m9: [0, 3, 7, 14], sus: [0, 5, 7] };
const pitch = (n: string) => { const m = /^([A-G])([#b]?)(\d)$/.exec(n)!; return STEPS[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12 * (+m[3] + 1); };
/** The notes of a chord name, folded into the octave above `low`; the root comes first. */
const chord = (name: string, low: number) => { const m = /^([A-G][#b]?)(.*)$/.exec(name)!, root = pitch(m[1] + '1') % 12; return CHORDS[m[2]].map(i => low + ((root + i - low) % 12 + 12) % 12); };
class Sheet {
  notes: Note[] = []; at = 0;
  constructor(private bar: number) {}
  add(at: number, v: Voice, p: number, l: number, vol: number) { this.notes.push([this.at + at, v, p, l, vol]); }
  /** A tune written as note/beats, with - for a rest and | between bars. */
  tune(text: string, v: Voice, vol: number, up = 0) { let t = 0; for (const w of text.split(/[\s|]+/).filter(Boolean)) { const [n, l] = w.split('/'); if (n !== '-') this.add(t, v, pitch(n) + up, +l * .95, vol); t += +l; } }
  /** Runs once per chord; two chords in a bar are written C+G. */
  chords(text: string, each: (name: string, at: number, length: number, bar: number) => void) { text.split(' ').forEach((b, i) => { const parts = b.split('+'), l = this.bar / parts.length; parts.forEach((c, k) => each(c, i * this.bar + k * l, l, i)); }); }
  next(bars: number) { this.at += bars * this.bar; }
}
const LITTLE_A = 'C5/1.5 A4/.5 F4/1 A4/1 | D5/1.5 A4/.5 F4/2 | Bb4/1 D5/.5 C5/.5 Bb4/1 G4/1 | E5/1 D5/.5 C5/.5 G4/2 | C5/1.5 A4/.5 F4/1 A4/1 | E5/1.5 C5/.5 A4/2 | D5/1 F5/.5 D5/.5 E5/1 C5/1 | F5/2 -/2';
const LITTLE_B = 'D5/.5 F5/.5 A5/1 F5/1 D5/1 | C5/.5 E5/.5 G5/1 E5/2 | Bb4/.5 D5/.5 F5/1 E5/.5 D5/.5 C5/1 | A4/3 -/1 | D5/.5 F5/.5 A5/1 F5/1 D5/1 | E5/.5 C5/.5 A4/1 F#5/1 D5/1 | G5/1 F5/.5 D5/.5 Bb4/2 | C5/1 D5/.5 E5/.5 G5/1 E5/1';
const BIG_A = 'E5/2 A5/1 G5/1 | E5/1 C5/3 | D5/.5 E5/.5 G5/1 E5/2 | D5/3 B4/1 | C5/1 E5/1 A5/2 | G5/.5 A5/.5 C6/1 A5/2 | F5/1 E5/.5 D5/.5 A5/2 | B4/1 E5/1 G#5/2';
const BIG_B = 'A5/1 C6/1 E6/2 | D6/1 B5/1 G5/2 | B5/1 G5/1 E5/2 | C6/3 B5/1 | A5/1 C6/1 E6/2 | D6/1 G6/1 D6/2 | E6/2 B5/1 G5/1 | G#5/1 B5/1 E6/2';
function littleTank(): Song {
  const s = new Sheet(4), A = 'Fmaj7 Dm7 Gm7 C7 Fmaj7 Am7 Bbmaj7+C7 F6', B = 'Bbmaj7 Am7 Gm7+C7 Fmaj7 Bbmaj7 Am7+D7 Gm7 C7';
  const back = (c: string) => { s.chords(c, (n, at, l) => { const bass = chord(n, 36), up = chord(n, 57); s.add(at, 'bass', bass[0], 1.4, .9); s.add(at + l / 2, 'bass', l > 2 ? bass[2] : bass[0], 1, .65); for (const [t, v] of l > 2 ? [[.5, .5], [1.5, .8], [2.5, .55], [3, .8]] : [[.5, .5], [1.5, .8]]) up.sort((a, b) => a - b).forEach((p, i) => s.add(at + t + i * .025, 'uke', p, .5, v)); }); for (let i = 0; i < 64; i++) s.add(i / 2, 'shaker', 0, .1, i % 4 === 2 ? 1 : .45); };
  back(A); s.tune(LITTLE_A, 'marimba', 1); s.next(8);
  back(A); s.tune(LITTLE_A, 'marimba', 1); s.tune(LITTLE_A, 'bell', .28, 12); s.next(8);
  back(B); s.tune(LITTLE_B, 'flute', .9); s.next(8);
  back(A); s.tune(LITTLE_A, 'marimba', .9); s.tune(LITTLE_A, 'flute', .55); s.next(8);
  back(A); s.chords(A, (n, at, l) => { chord(n, 69).slice(0, l > 2 ? 4 : 2).forEach((p, i) => s.add(at + i * .5 + .5, 'marimba', p, .5, .55)); }); s.next(8); // room to breathe
  return { name: 'Little Tank', bpm: 100, beats: s.at, swing: .1, echo: .12, echoBeats: .75, room: .16, vol: .75, notes: s.notes };
}
function castleWaltz(): Song {
  const s = new Sheet(3), A = 'Dm Dm C C F C Dm Am Dm Dm C C G Am Dm Dm', B = 'F C Dm Am Bb F G A F C Dm Am Bb C Dm Dm';
  const tuneA = 'D5/1 A4/1 D5/1 | F5/1.5 E5/.5 D5/1 | E5/1 C5/1 G4/1 | C5/2 D5/.5 E5/.5 | F5/1 A5/1 F5/1 | E5/1.5 D5/.5 C5/1 | D5/1 E5/.5 D5/.5 C5/1 | A4/3 | D5/1 A4/1 D5/1 | F5/1.5 E5/.5 D5/1 | E5/1 C5/1 G4/1 | C5/2 E5/1 | B4/1 D5/1 G5/1 | E5/1 C5/1 A4/1 | F5/.5 E5/.5 D5/1 E5/1 | D5/3';
  const tuneB = 'A5/1.5 G5/.5 F5/1 | G5/1.5 F5/.5 E5/1 | F5/1 D5/1 A4/1 | C5/1 E5/2 | D5/1 F5/1 Bb5/1 | A5/2 F5/1 | G5/1 D5/1 B4/1 | C#5/2 E5/1 | A5/1.5 Bb5/.5 A5/1 | G5/1.5 A5/.5 G5/1 | F5/1 E5/.5 D5/.5 A4/1 | C5/1 E5/2 | D5/.5 F5/.5 Bb5/1 A5/1 | G5/1 E5/1 C5/1 | D5/1 A5/1 F5/1 | D5/3';
  const back = (c: string, drum: boolean) => s.chords(c, (n, at, _l, i) => { const b = chord(n, 38), up = chord(n, 57).sort((x, y) => x - y); s.add(at, 'bass', b[0], 1.6, .85); for (const t of [1, 2]) up.forEach((p, k) => s.add(at + t + k * .03, 'lute', p, .8, t === 1 ? .5 : .38)); if (drum) { s.add(at, 'drum', 0, .3, .8); s.add(at + 2, 'drum', 5, .2, .4); s.add(at + 1, 'tambourine', 0, .1, .5); if (i % 4 === 3) s.add(at + 2.5, 'tambourine', 0, .1, .7); } });
  const harp = (c: string) => s.chords(c, (n, at) => { const b = chord(n, 50).sort((x, y) => x - y); s.add(at, 'bass', chord(n, 38)[0], 2.6, .7); [b[0], b[1], b[2], b[0] + 12, b[2], b[1]].forEach((p, i) => s.add(at + i / 2, 'lute', p, 1, i ? .5 : .75)); });
  harp('Dm Dm C C Dm Am Dm Dm'); s.next(8);
  back(A, false); s.tune(tuneA, 'recorder', .9); s.next(16);
  back(A, true); s.tune(tuneA, 'recorder', .85); s.tune(tuneA, 'lute', .6, -12); s.next(16);
  back(B, true); s.tune(tuneB, 'lute', 1); s.tune(tuneB, 'recorder', .4); s.next(16);
  back(A, true); s.tune(tuneA, 'recorder', .9); s.next(16);
  return { name: 'Castle Waltz', bpm: 152, beats: s.at, swing: 0, echo: .06, echoBeats: 1, room: .24, vol: .75, notes: s.notes };
}
function bigBlue(): Song {
  const s = new Sheet(4), A = 'Am9 Fmaj7 Cmaj7 G6 Am9 Fmaj7 Dm7 Esus+E', B = 'Fmaj7 G6 Em7 Am9 Fmaj7 G6 Cmaj7 E7';
  const back = (c: string, arp: number) => s.chords(c, (n, at, l) => { const b = chord(n, 33), up = chord(n, 55); s.add(at, 'bass', b[0], l * .95, .9); up.forEach(p => s.add(at, 'pad', p, l * 1.05, .7)); if (arp) for (let i = 0; i < l * 2; i++) s.add(at + i / 2, 'uke', up.slice().sort((x, y) => x - y)[[0, 2, 1, 3, 2, 1, 2, 1][i % 8] % up.length] + 12, .8, (i % 4 ? .5 : .75) * arp); });
  back('Am9 Fmaj7 Am9 Fmaj7', 0); s.tune('-/2 E6/1 B5/1 | -/2 C6/1 A5/1 | -/2 E6/1 G5/1 | -/4', 'bell', .5); s.next(4);
  back(A, .7); s.tune(BIG_A, 'whistle', 1); s.next(8);
  back(B, 1); s.tune(BIG_B, 'bell', .85); s.next(8);
  back(A, 1); s.tune(BIG_A, 'whistle', 1); s.tune('-/3 E6/1 | -/2 A5/2 | -/3 B5/1 | -/2 G5/2 | -/3 E6/1 | -/2 E6/2 | -/3 D6/1 | -/4', 'bell', .4); s.next(8);
  return { name: 'Big Blue', bpm: 76, beats: s.at, swing: 0, echo: .3, echoBeats: .75, room: .42, vol: .6, notes: s.notes };
}
/** The tune of the little tank after dark: slower, in a minor mood, on a music box. */
function littleNight(): Song {
  const s = new Sheet(4), A = 'Dm7 Bbmaj7 Gm7 Am7 Dm7 Am7 Bbmaj7+C7 Dm', B = 'Bbmaj7 Am7 Gm7+C7 Dm7 Bbmaj7 Am7+D7 Gm7 A7';
  const back = (c: string) => s.chords(c, (n, at, l) => { const up = chord(n, 57).sort((x, y) => x - y); s.add(at, 'bass', chord(n, 38)[0], l * .9, .75); up.forEach(p => s.add(at, 'pad', p, l * 1.05, .8)); for (let i = 0; i < l; i++) s.add(at + i + .5, 'marimba', up[(i * 2) % up.length], .5, .22); for (let i = 0; i < l; i++) s.add(at + i, 'tick', i % 2, .1, i % 2 ? .5 : .8); });
  back('Dm7 Bbmaj7'); s.next(2);
  back(A); s.tune(LITTLE_A, 'bell', .75, 12); s.next(8);
  back(B); s.tune(LITTLE_B.replace('C5/1 D5/.5 E5/.5 G5/1 E5/1', 'C#5/1 D5/.5 E5/.5 G5/1 E5/1'), 'flute', .75); s.next(8);
  back(A); s.tune(LITTLE_A, 'bell', .7, 12); s.tune(LITTLE_A, 'flute', .35); s.next(8);
  return { name: 'Little Tank by Night', bpm: 80, beats: s.at, swing: 0, echo: .28, echoBeats: 1.5, room: .4, vol: .75, notes: s.notes };
}
/** The whistle of the big tank turned into a western, for the sheriff's shooting game. */
function highNoon(): Song {
  const s = new Sheet(4), A = 'Am F C G Am F Dm E', B = 'F G Em Am F G C E', LICK = 'A3/.5 C4/.5 E4/1 D4/.5 C4/.5 A3/1 | G3/.5 A3/.5 C4/1 A3/2';
  const back = (c: string) => s.chords(c, (n, at, _l, i) => { const b = chord(n, 33), up = chord(n, 52).sort((x, y) => x - y); for (const k of [0, 1, 2, 3]) { s.add(at + k, 'bass', b[k === 2 ? 2 : 0], .4, k % 2 ? .6 : .9); s.add(at + k, 'drum', 0, .2, k % 2 ? .5 : .85); s.add(at + k + .5, 'drum', 7, .1, .28); s.add(at + k + .75, 'drum', 7, .1, .4); for (const [t, v] of [[.5, .34], [.75, .46]]) up.forEach((p, q) => s.add(at + k + t + q * .012, 'lute', p, .25, v)); if (k % 2) s.add(at + k, 'tambourine', 0, .1, .9); } if (i % 8 === 0) s.add(at, 'bell', 45, 3, .9); });
  back('Am Am'); s.tune(LICK, 'twang', 1); s.next(2);
  back(A); s.tune(BIG_A, 'whistle', 1.05); s.next(8);
  back(B); s.tune(BIG_B, 'twang', .95, -24); s.next(8);
  back(A); s.tune(BIG_A, 'whistle', 1.05); s.tune(BIG_A, 'twang', .5, -12); s.next(8);
  return { name: 'High Noon at the Reef', bpm: 138, beats: s.at, swing: 0, echo: .16, echoBeats: .75, room: .26, vol: .62, notes: s.notes };
}
/** Citizen Snips's own song: an original tune with the trimmings of an old Italian western. Ocarina calls, a choir grunts back, and trumpets take over. */
function hornpipe(): Song {
  const s = new Sheet(4), A = 'G G C D G Em C+D G', B = 'Em Em C G Em C D D7';
  const tuneA = 'G5/.5 D5/.5 G5/.5 B5/.5 A5/1 G5/1 | B5/.5 A5/.5 B5/.5 D6/.5 B5/2 | C6/.5 B5/.5 A5/.5 G5/.5 E5/1 G5/1 | F#5/.5 G5/.5 A5/.5 F#5/.5 D5/2 | G5/.5 D5/.5 G5/.5 B5/.5 A5/1 G5/1 | E5/.5 F#5/.5 G5/.5 B5/.5 E6/2 | D6/.5 C6/.5 A5/.5 C6/.5 B5/.5 G5/.5 A5/.5 F#5/.5 | G5/1 B5/1 G5/2';
  const tuneB = 'E5/1 E5/.5 F#5/.5 G5/1 B5/1 | A5/.5 G5/.5 F#5/.5 G5/.5 E5/2 | C6/1 C6/.5 B5/.5 A5/1 G5/1 | D5/.5 G5/.5 B5/.5 G5/.5 D6/2 | E6/1 D6/.5 B5/.5 G5/1 E5/1 | C6/.5 B5/.5 A5/.5 G5/.5 E5/1 G5/1 | F#5/.5 A5/.5 D6/.5 A5/.5 F#5/1 A5/1 | C6/.5 A5/.5 F#5/.5 E5/.5 D5/2';
  const back = (c: string, full: boolean) => s.chords(c, (n, at, l) => { const b = chord(n, 40), up = chord(n, 57); for (let t = 0; t < l; t += 2) { s.add(at + t, 'bass', b[0], .8, .85); s.add(at + t + 1, 'bass', b[2], .7, .6); for (const q of [.5, 1.5]) up.slice(0, 3).forEach((p, k) => s.add(at + t + q + k * .02, 'uke', p, .35, .5)); if (full) { s.add(at + t, 'drum', 40, .4, .5); s.add(at + t + 1, 'tambourine', 60, .2, .4); s.add(at + t + 1.5, 'tambourine', 60, .2, .22); } } });
  back(A, false); s.tune(tuneA, 'whistle', .7); s.next(8); back(A, true); s.tune(tuneA, 'whistle', .7); s.tune(tuneA, 'marimba', .5, -12); s.next(8); back(B, true); s.tune(tuneB, 'flute', .85); s.tune(tuneB, 'lute', .4, -12); s.next(8); back(A, true); s.tune(tuneA, 'whistle', .7); s.tune(tuneA, 'lute', .5, -12); s.next(8);
  return { name: 'The Unsinkable Hornpipe', bpm: 138, beats: s.at, swing: .08, echo: .07, echoBeats: .5, room: .16, vol: .72, notes: s.notes };
}
function badAndTheCrabby(): Song {
  const s = new Sheet(4), A = 'Dm Dm Bb C Dm Gm A Dm', B = 'F C Gm Dm Bb F A A';
  const CALL = 'F5/.25 G5/.25 A5/1.5 G5/.5 -/1.5 | E5/.25 F5/.25 G5/1.5 D5/1 -/1', ANSWER = '-/2.5 D3/.5 C3/1 | -/3 F3/.5 D3/.5';
  const tuneA = 'D4/1.5 E4/.5 F4/1 D4/1 | A4/3 G4/1 | F4/1.5 G4/.5 F4/1 D4/1 | E4/2 C4/2 | D4/1.5 F4/.5 A4/1 D5/1 | Bb4/2 G4/1 A4/.5 Bb4/.5 | A4/1 C#5/1 E5/2 | D5/3 -/1';
  const tuneB = 'A4/1 C5/1 F5/2 | E5/1.5 D5/.5 C5/2 | D5/1 Bb4/1 G4/2 | A4/3 F4/.5 G4/.5 | Bb4/1 D5/1 F5/2 | C5/1.5 A4/.5 F5/2 | E5/1 F5/.5 E5/.5 C#5/2 | E5/4';
  const ride = (c: string, full: boolean) => s.chords(c, (n, at, _l, i) => { const b = chord(n, 38), up = chord(n, 50).sort((x, y) => x - y); for (const k of [0, 1, 2, 3]) { s.add(at + k, 'bass', b[k === 2 ? 2 : 0], .5, k % 2 ? .5 : .9); s.add(at + k, 'drum', 0, .2, k % 2 ? .35 : .9); s.add(at + k + .5, 'drum', 6, .1, .25); s.add(at + k + .75, 'drum', 6, .1, .4); if (full) { for (const [t, v] of [[.5, .3], [.75, .42]]) up.forEach((p, q) => s.add(at + k + t + q * .012, 'lute', p + 12, .25, v)); if (k % 2) s.add(at + k, 'snare', 0, .1, .8); } } if (i % 4 === 3) for (let r = 0; r < 4; r++) s.add(at + 3 + r / 4, 'snare', 0, .1, .35 + r * .18); });
  const ah = (c: string, v: number) => s.chords(c, (n, at, l) => { for (const p of chord(n, 53)) s.add(at, 'choir', p, l * .92, v); });
  ride('Dm Dm Dm Dm', false); s.tune(CALL, 'ocarina', 1); s.tune(ANSWER, 'choir', 1.5); s.add(0, 'bell', 50, 3, .9); s.next(2); s.tune(CALL, 'ocarina', 1); s.tune(ANSWER, 'choir', 1.5); s.add(7, 'whip', 0, .2, 1); s.next(2);
  ride(A, true); s.tune(tuneA, 'twang', 1.1); s.add(16, 'whip', 0, .2, .8); s.add(31, 'whip', 0, .2, 1); s.next(8);
  ride(B, true); s.tune(tuneB, 'trumpet', 1); ah(B, .55); s.next(8);
  ride(A, true); s.tune(tuneA, 'ocarina', .8, 12); s.tune(tuneA, 'twang', .9); ah(A, .5); s.add(31, 'whip', 0, .2, 1); s.next(8);
  ride('Dm C Bb A', true); s.tune(CALL, 'ocarina', .9); s.tune(ANSWER, 'choir', 1.5); s.tune('-/8 | F4/1 D5/1 Bb4/2 | C#5/1 E5/1 A4/2', 'trumpet', .9); s.next(4);
  return { name: 'The Good, the Bad and the Crabby', bpm: 126, beats: s.at, swing: 0, echo: .2, echoBeats: .75, room: .34, vol: .62, notes: s.notes };
}
/** A lounge band that has been playing in the same lobby for decades. */
function grandHotel(): Song {
  const s = new Sheet(4), A = 'Cmaj7 Am7 Dm7 G7 Cmaj7 A7 Dm7+G7 C6', B = 'Fmaj7 Em7 Dm7 Cmaj7 Fmaj7 Em7+A7 Dm7 G7';
  const tuneA = 'E5/1 G5/.5 E5/.5 C5/1 D5/1 | E5/1.5 C5/.5 A4/2 | F5/1 A5/.5 F5/.5 D5/1 E5/1 | F5/1.5 D5/.5 B4/2 | E5/1 G5/.5 B5/.5 A5/1 G5/1 | C#5/1 E5/1 G5/2 | F5/1 D5/1 B4/.5 D5/.5 G5/1 | C5/3 -/1';
  const tuneB = 'A5/1.5 G5/.5 F5/1 E5/1 | G5/2 E5/2 | F5/1.5 E5/.5 D5/1 C5/1 | E5/3 G4/1 | A4/1 C5/1 F5/1 A5/1 | G5/1 E5/1 C#5/1 E5/1 | D5/.5 E5/.5 F5/1 A5/2 | B5/1 A5/.5 F5/.5 D5/1 B4/1';
  const back = (c: string, brush = true) => s.chords(c, (n, at, l) => { const b = chord(n, 36), up = chord(n, 55).sort((x, y) => x - y); for (let k = 0; k < l; k++) { s.add(at + k, 'bass', b[[0, 1, 2, 1][k % 4]], .8, k % 2 ? .6 : .85); if (brush) { s.add(at + k, 'shaker', 0, .1, k % 2 ? .9 : .4); if (k % 2) s.add(at + k + .5, 'shaker', 0, .1, .5); } } for (const [t, v] of l > 2 ? [[1, .42], [2.5, .5], [3.5, .3]] : [[1, .42]]) up.forEach((p, q) => s.add(at + t + q * .02, 'uke', p, .4, v)); s.add(at, 'pad', up[1], l, .8); });
  back(A, false); s.tune(tuneA, 'bell', .6); s.next(8); back(A); s.tune(tuneA, 'marimba', .9); s.next(8); back(B); s.tune(tuneB, 'flute', .85); s.next(8); back(A); s.tune(tuneA, 'marimba', .8); s.tune(tuneA, 'whistle', .4); s.next(8);
  back(B); s.tune(tuneB, 'trumpet', .55, -12); s.next(8); back(A); s.tune(tuneA, 'flute', .7); s.tune(tuneA, 'bell', .25, 12); s.next(8);
  return { name: 'The Grand Hotel', bpm: 112, beats: s.at, swing: .16, echo: .1, echoBeats: .75, room: .3, vol: .72, notes: s.notes };
}
/** For the ball: a big waltz with everybody in it. */
function fiveStarWaltz(): Song {
  const s = new Sheet(3), A = 'D D Em A7 D Bm Em A7 D D G Gm D A7 D D', B = 'G A7 F#m Bm G A7 D D7 G A7 F#m Bm Em A7 D D';
  const tuneA = 'F#5/2 A5/1 | D5/3 | E5/1 G5/1 B5/1 | A5/3 | F#5/1 A5/1 D6/1 | B5/2 F#5/1 | G5/1 F#5/1 E5/1 | C#5/3 | F#5/2 A5/1 | D6/3 | B5/1 A5/1 G5/1 | Bb5/2 G5/1 | A5/1 F#5/1 D5/1 | E5/1 G5/1 C#5/1 | D5/3 | -/3';
  const tuneB = 'B5/1.5 A5/.5 G5/1 | C#6/1 B5/1 A5/1 | A5/1.5 G#5/.5 F#5/1 | D5/3 | G5/1 B5/1 D6/1 | C#6/1 E6/1 C#6/1 | D6/3 | C6/2 A5/1 | B5/1.5 A5/.5 G5/1 | A5/1 C#6/1 E6/1 | C#6/1.5 B5/.5 A5/1 | B5/2 F#5/1 | G5/1 B5/1 E6/1 | C#6/1 A5/1 G5/1 | F#5/1 E5/1 D5/1 | D5/2 -/1';
  const back = (c: string, full: boolean) => s.chords(c, (n, at, _l, i) => { const b = chord(n, 38), up = chord(n, 57).sort((x, y) => x - y); s.add(at, 'bass', b[i % 2 ? 2 : 0], 1.4, .95); for (const t of [1, 2]) up.forEach((p, k) => s.add(at + t + k * .015, 'uke', p, .5, t === 1 ? .55 : .42)); s.add(at, 'pad', up[0], 3, .9); if (full) { s.add(at, 'drum', 0, .3, .8); for (const t of [1, 2]) s.add(at + t, 'tambourine', 0, .1, .5); } });
  back(A, false); s.tune(tuneA, 'bell', .65); s.next(16); back(A, true); s.tune(tuneA, 'flute', .8); s.tune(tuneA, 'marimba', .5, -12); s.next(16); back(B, true); s.tune(tuneB, 'trumpet', .6, -12); s.tune(tuneB, 'whistle', .4); s.next(16); back(A, true); s.tune(tuneA, 'whistle', .7); s.tune(tuneA, 'trumpet', .5, -12); s.next(16);
  return { name: 'The Five Star Waltz', bpm: 156, beats: s.at, swing: 0, echo: .12, echoBeats: 1, room: .36, vol: .7, notes: s.notes };
}
export const SONGS: Song[] = [littleTank(), castleWaltz(), bigBlue(), littleNight(), highNoon(), badAndTheCrabby(), hornpipe(), grandHotel(), fiveStarWaltz()];
export const HOTEL_SONG = 8, BALL_SONG = 9;
/** The quests with music of their own. */
export const NIGHT_SONG = 4, SHOWDOWN_SONG = 5, OUTLAW_SONG = 6, SAILOR_SONG = 7;
for (const s of SONGS) { if (s.swing) for (const n of s.notes) if (Math.abs(n[0] % 1 - .5) < .1) n[0] += s.swing; s.notes.sort((a, b) => a[0] - b[0]); } // a little swing on the off beats

/** The band: one song through its own echo and room, so that two songs can fade past each other. */
class Player {
  out: GainNode; private dry: GainNode; private origin: number; private i = 0;
  constructor(private c: BaseAudioContext, public song: Song, to: AudioNode, noise: AudioBuffer, room: AudioBuffer) {
    this.noise = noise; this.out = c.createGain(); this.out.connect(to); this.dry = c.createGain(); this.dry.gain.value = song.vol; this.dry.connect(this.out);
    const echo = c.createDelay(2), again = c.createGain(), dull = c.createBiquadFilter(), send = c.createGain(); echo.delayTime.value = song.echoBeats * 60 / song.bpm; again.gain.value = .38; dull.type = 'lowpass'; dull.frequency.value = 2200; send.gain.value = song.echo; this.dry.connect(send).connect(echo).connect(dull).connect(this.out); dull.connect(again).connect(echo);
    const hall = c.createConvolver(), wet = c.createGain(); hall.buffer = room; wet.gain.value = song.room; this.dry.connect(wet).connect(hall).connect(this.out); this.origin = c.currentTime + .15;
  }
  private noise: AudioBuffer;
  /** Plans every note that falls before this moment; the song starts over by itself. */
  plan(until: number) {
    const { notes, beats, bpm } = this.song, beat = 60 / bpm;
    for (;;) { const n = notes[this.i % notes.length], t = this.origin + (n[0] + Math.floor(this.i / notes.length) * beats) * beat; if (t > until) return; if (t < this.c.currentTime - .02) { this.origin += this.c.currentTime + .05 - t; continue; } /* the tab was asleep: carry on from here */ this.sound(n[1], n[2], t, n[3] * beat, n[4]); this.i++; }
  }
  private osc(type: OscillatorType, f: number, t: number, end: number, to: AudioNode, detune = 0) { const o = this.c.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = detune; o.connect(to); o.start(t); o.stop(end); return o; }
  private env(t: number, vol: number, attack: number, hold: number, release: number, to: AudioNode = this.dry) { const g = this.c.createGain(), p = g.gain; p.value = 0; p.setValueAtTime(0, t); p.linearRampToValueAtTime(vol, t + attack); if (hold > attack) p.setValueAtTime(vol, t + hold); p.exponentialRampToValueAtTime(.0004, t + Math.max(hold, attack) + release); g.connect(to); return g; }
  private filter(type: BiquadFilterType, f: number, q = .7) { const b = this.c.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(this.dry); return b; }
  private hiss(t: number, d: number, vol: number, low: number) { const s = this.c.createBufferSource(); s.buffer = this.noise; s.connect(this.env(t, vol, .004, 0, d, this.filter('highpass', low))); s.start(t, Math.random()); s.stop(t + d + .05); }
  private sound(v: Voice, p: number, t: number, d: number, vol: number) {
    const f = 440 * 2 ** ((p - 69) / 12);
    /** A held tone with a gentle wobble that comes in late, as a player would do. */
    const blow = (type: OscillatorType, to: AudioNode, depth: number, from = 1) => { const o = this.osc(type, f * from, t, t + d + .3, to), w = this.c.createOscillator(), a = this.c.createGain(); if (from !== 1) o.frequency.exponentialRampToValueAtTime(f, t + .07); w.frequency.value = 5.2; a.gain.setValueAtTime(0, t + .12); a.gain.linearRampToValueAtTime(f * depth, t + .5); w.connect(a).connect(o.frequency); w.start(t); w.stop(t + d + .3); };
    switch (v) {
      case 'marimba': this.osc('sine', f, t, t + 1, this.env(t, .11 * vol, .003, 0, .75)); this.osc('sine', f * 4, t, t + .2, this.env(t, .03 * vol, .002, 0, .13)); return;
      case 'uke': this.osc('triangle', f, t, t + .7, this.env(t, .028 * vol, .004, 0, .5, this.filter('lowpass', 1900))); return;
      case 'lute': this.osc('sawtooth', f, t, t + 1, this.env(t, .042 * vol, .003, 0, .8, this.filter('lowpass', Math.min(4200, f * 3.2)))); this.osc('triangle', f * 2, t, t + .4, this.env(t, .014 * vol, .003, 0, .3)); return;
      case 'flute': blow('sine', this.env(t, .062 * vol, .05, d, .14), .006); this.osc('sine', f * 2, t, t + d + .2, this.env(t, .009 * vol, .06, d, .1)); this.hiss(t, .06, .006 * vol, 3000); return;
      case 'recorder': blow('triangle', this.env(t, .06 * vol, .025, d, .08), .004); this.osc('square', f, t, t + d + .1, this.env(t, .006 * vol, .03, d, .06, this.filter('lowpass', 2400))); return;
      case 'whistle': blow('sine', this.env(t, .058 * vol, .06, d, .22), .011, .94); return;
      case 'bell': { const g = this.env(t, .05 * vol, .003, 0, 1.9), o = this.osc('sine', f, t, t + 2, g), m = this.c.createOscillator(), a = this.c.createGain(); m.frequency.value = f * 3.01; a.gain.setValueAtTime(f * .9, t); a.gain.exponentialRampToValueAtTime(1, t + .5); m.connect(a).connect(o.frequency); m.start(t); m.stop(t + 2); return; }
      case 'pad': { const g = this.env(t, .011 * vol, Math.min(1.1, d * .4), d, 1.2, this.filter('lowpass', 850)); for (const c of [-7, 7]) this.osc('sawtooth', f, t, t + d + 1.3, g, c); return; }
      case 'bass': this.osc('triangle', f, t, t + d + .3, this.env(t, .1 * vol, .012, d * .5, .3 + d * .4, this.filter('lowpass', 600))); return;
      case 'shaker': return this.hiss(t, .05, .012 * vol, 6000);
      case 'tambourine': return this.hiss(t, .11, .013 * vol, 7000);
      case 'ocarina': blow('sine', this.env(t, .062 * vol, .018, d, .1), .012, .92); this.osc('triangle', f, t, t + d + .1, this.env(t, .014 * vol, .02, d, .08)); this.hiss(t, .05, .01 * vol, 2500); return;
      case 'choir': { const mouth = [[620, 5, .5], [1050, 7, .32], [2500, 8, .06]].map(([q, k, v]) => { const g = this.c.createGain(), b = this.c.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = q; b.Q.value = k; g.gain.value = v; b.connect(g).connect(this.dry); return b; }), g = this.c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.075 * vol, t + .05); g.gain.setValueAtTime(.075 * vol, t + Math.max(.06, d)); g.gain.exponentialRampToValueAtTime(.0004, t + Math.max(.06, d) + .18); mouth.forEach(b => g.connect(b)); for (const c of [-9, 2, 11]) this.osc('sawtooth', f, t, t + d + .3, g, c); return; }
      case 'trumpet': { const b = this.filter('lowpass', f * 1.5, 1), g = this.env(t, .046 * vol, .03, d, .12, b); b.frequency.setValueAtTime(f * 1.5, t); b.frequency.linearRampToValueAtTime(Math.min(5200, f * 6), t + .09); b.frequency.linearRampToValueAtTime(f * 4, t + .35); blow('sawtooth', g, .007, .985); return; }
      case 'whip': this.hiss(t, .035, .09 * vol, 3500); this.hiss(t + .045, .16, .035 * vol, 1800); return;
      case 'snare': this.hiss(t, .09, .03 * vol, 1800); this.osc('triangle', 190, t, t + .09, this.env(t, .03 * vol, .002, 0, .07)); return;
      case 'tick': this.osc('sine', p ? 1250 : 1600, t, t + .08, this.env(t, .012 * vol, .001, 0, .045)); return;
      case 'twang': { const o = this.osc('sawtooth', f * .955, t, t + d + .9, this.env(t, .06 * vol, .003, d * .3, .7, this.filter('lowpass', Math.min(3800, f * 7), 2))); o.frequency.exponentialRampToValueAtTime(f, t + .05); const w = this.c.createOscillator(), a = this.c.createGain(); w.frequency.value = 6.4; a.gain.value = f * .009; w.connect(a).connect(o.frequency); w.start(t); w.stop(t + d + .9); return; }
      case 'drum': { const o = this.osc('sine', 150 + p * 14, t, t + .3, this.env(t, .1 * vol, .003, 0, .22)); o.frequency.exponentialRampToValueAtTime(62 + p * 9, t + .12); return; }
    }
  }
}
export class Music {
  now: Player | null = null; level = 0; private c: BaseAudioContext | null = null; private master!: GainNode; private noise!: AudioBuffer; private room!: AudioBuffer; private vol = -1;
  private open(c: BaseAudioContext) {
    this.c = c; this.master = c.createGain(); this.master.gain.value = 0; this.master.connect(c.destination); this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const n = this.noise.getChannelData(0); for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;
    this.room = c.createBuffer(2, c.sampleRate * 1.8, c.sampleRate); for (const k of [0, 1]) { const r = this.room.getChannelData(k); let last = 0; for (let i = 0; i < r.length; i++) { last += ((Math.random() * 2 - 1) - last) * .35; r[i] = last * (1 - i / r.length) ** 3; } }
  }
  /** Call every frame: plays song 1 to 9 (0 is silence) and fades when it changes. */
  update(c: BaseAudioContext | null, level: number, volume: number, ahead = .3) {
    if (!c) return; if (this.c !== c) this.open(c); const t = c.currentTime;
    if (volume !== this.vol) { this.vol = volume; this.master.gain.cancelScheduledValues(t); this.master.gain.setTargetAtTime(volume, t, .12); }
    if (level !== this.level) { this.level = level; const old = this.now; if (old) { old.out.gain.setTargetAtTime(0, t, .35); setTimeout(() => old.out.disconnect(), 4000); } this.now = level ? new Player(c, SONGS[level - 1], this.master, this.noise, this.room) : null; }
    this.now?.plan(t + ahead);
  }
}
