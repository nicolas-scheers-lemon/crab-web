import * as THREE from 'three';
import { FLOOR, KIOSK, STAGE, TERRACE, TOPIARY, TOWER, type Hotel } from './hotel';
import { Baby, Baroness, Bellamy, DamePearl, Dusty, Gus, type Guest, Leonie, Puff } from './guests';
import * as say from './staff';
import { ASK, type Quest } from './replay';
import type { Option } from './dialogue';
import type { Story } from './save';
import type { Player } from './player';
import type { FollowCamera } from './camera';
import { Crab, FLINT_LOOK } from './crab';
import { lambert } from './tank';
/** The five quests, by the name they have in the story. */
export const STARS = ['babies', 'floor', 'concert', 'sneak', 'case'] as const; type StarQuest = typeof STARS[number];
/** What the hotel needs from the rest of the game. */
export interface Game {
  story: Story; player: Player; follow: FollowCamera; say: (s: string) => void; sound: (s: string) => void; chime: (n: number) => void; puff: (at: THREE.Vector3, n: number, color?: number) => void; save: () => void; kick: (v: number) => void; wear: (hat: number) => void;
  show: (at: THREE.Vector3, from: THREE.Vector3, seconds: number) => void; talk: (name: string, lines: string[], done: () => void, options: Option[], at: number) => void; /** Closes the view, does this, and opens it again. */ blink: (then: () => void) => void; /** The closing picture. */ goodbye: () => void;
  run: () => { quest: Quest; time: number } | null; stopRun: () => void; finish: (q: Quest) => string[]; first: (q: Quest) => void; offer: (chat: string[], ask: string, q: Quest) => [string[], Option[]]; notNow: Option;
}
const v = new THREE.Vector3(), w = new THREE.Vector3();
const TILES = FLOOR.nx * FLOOR.nz, tileX = (i: number) => FLOOR.x0 + (i % FLOOR.nx + .5) * FLOOR.size, tileZ = (i: number) => FLOOR.z0 + (Math.floor(i / FLOOR.nx) + .5) * FLOOR.size;
const HIDING = [[-28, 26], [41, 21], [-15, -.5], [-44, -20], [43.5, -5], [24, -29.5, TERRACE], [-30.6, -2.6, 5.4], [0, 27]]; // where the babies are: x, z and perhaps a height
const PADS = [70, 35, 0, -35, -70].map(d => { const a = d * Math.PI / 180; return { x: STAGE.x + 1 - Math.cos(a) * 5, z: STAGE.z + Math.sin(a) * 5 }; }), PAD_COLORS = [0xff6f61, 0xffb347, 0xffe566, 0x6fdc8c, 0x6db8ff], NOTES = [0, 2, 4, 7, 9]; // chime steps of a whole tone
const ROUNDS = [3, 4, 5, 6];
const GLASSES = [[-13.5, -6.4], [-12, -10.8], [-9.4, -8.2], [-6.4, -11.8], [-5.6, -6], [-2.6, -7.6], [3.4, -6], [4.2, -9.4], [7.6, -11.6], [8.4, -7], [11.6, -9.2], [14, -5.9], [15, -11.4]], CLOCK = { x: 20.5, z: -9 }, START = { x: -18, z: -8.5 };
const CLUES = [{ at: [KIOSK.x, KIOSK.y, KIOSK.z], fact: 'cake' }, { at: [TOPIARY.x, TOPIARY.y, TOPIARY.z], fact: 'red' }, { at: [TOWER.x, TOWER.y, TOWER.z], fact: 'late' }] as const;

export class Stay {
  group = new THREE.Group(); dame = new DamePearl(); bellamy = new Bellamy(); dusty = new Dusty(); leonie = new Leonie(); gus = new Gus(); puff = new Puff(); baroness = new Baroness(); guests: Guest[] = [this.dame, this.bellamy, this.dusty, this.leonie, this.gus, this.puff, this.baroness];
  speaker: Guest | Crab | null = null; /** Which quest has taken over for now. */ on: 'floor' | 'concert' | 'sneak' | null = null; random = Math.random; private talks: Record<string, number> = {}; private clock = 0;
  /** 0 by day, 1 in the middle of the ball. */ party = 0; ball = false; private friends: { crab: Crab; name: string }[] = [];
  // Babies
  babies: { b: Baby; found: boolean; at: THREE.Vector3; home: THREE.Vector3 }[] = []; private trail: THREE.Vector3[] = []; private line: number[] = [];
  // Floor
  clean = new Array<boolean>(TILES).fill(false); boots: { root: THREE.Group; at: THREE.Vector3; to: THREE.Vector3; sit: number; spring: { x: number; z: number; y: number; r: number }; step: number; feet: THREE.Object3D[] }[] = []; private tiles: THREE.InstancedMesh; private mud: THREE.InstancedMesh; private flash = new Float32Array(TILES); private M = new THREE.Matrix4(); private C = new THREE.Color();
  // Concert
  pads: { m: THREE.MeshLambertMaterial; mesh: THREE.Mesh; lit: number }[] = []; tune: number[] = []; round = 0; heard = 0; playing = false; private wait = 0; private next = 0; private air = false;
  // Sneaking
  sleep: 'asleep' | 'stirring' | 'awake' = 'asleep'; private left = 3; private glasses: { root: THREE.Group; wobble: number }[] = []; private alarm = new THREE.Group();
  // The case
  private glints: THREE.Group[] = [];
  constructor(private hotel: Hotel, private g: Game) {
    const { group } = this; for (const q of this.guests) group.add(q.root);
    const part = (q: THREE.BufferGeometry, m: THREE.Material, into: THREE.Object3D, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(q, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; into.add(o); return o; };
    HIDING.forEach(([x, z, y], i) => { const home = new THREE.Vector3(x, (hotel.groundBelow(v.set(x, (y ?? 1.5) + 1.5, z), 8)?.y ?? 0) + .2, z), b = new Baby(i); this.babies.push({ b, found: false, at: home.clone(), home }); group.add(b.root); });
    this.tiles = new THREE.InstancedMesh(new THREE.BoxGeometry(FLOOR.size - .08, .06, FLOOR.size - .08), lambert(0xffffff), TILES); this.tiles.receiveShadow = true; this.tiles.frustumCulled = false; group.add(this.tiles);
    this.mud = new THREE.InstancedMesh(new THREE.CylinderGeometry(.5, .56, .05, 7), lambert(0x7a5c48), TILES * 3); this.mud.frustumCulled = false; this.mud.receiveShadow = true; group.add(this.mud); for (let i = 0; i < TILES; i++) { this.tiles.setMatrixAt(i, this.M.makeTranslation(tileX(i), FLOOR.y + .02, tileZ(i))); }
    const rubber = lambert(0xd8a52e), sole = lambert(0x5a3a2a), dark = lambert(0x2a2030); for (let i = 0; i < 2; i++) { const root = new THREE.Group(), feet: THREE.Object3D[] = []; for (const s of [-1, 1]) { const f = new THREE.Group(); f.position.x = s * .55; root.add(f); feet.push(f); const m = i ? lambert(0x4a8f5a) : rubber; part(new THREE.CylinderGeometry(.44, .4, 1.5, 8), m, f, 0, 1.15, -.15); part(new THREE.CylinderGeometry(.48, .48, .16, 8), sole, f, 0, 1.85, -.15); part(new THREE.CylinderGeometry(.36, .36, .04, 8), dark, f, 0, 1.94, -.15); part(new THREE.IcosahedronGeometry(.46, 1).scale(1, .75, 1.5), m, f, 0, .42, .22); part(new THREE.BoxGeometry(.8, .16, 1.5), sole, f, 0, .1, .1); }
      group.add(root); const spring = { x: 0, z: 0, y: -99, r: 1.7 }; hotel.springs.push(spring); this.boots.push({ root, at: new THREE.Vector3(-10.5 + i * 2.6, FLOOR.y + .05, 15.6), to: new THREE.Vector3(), sit: 0, spring, step: 0, feet }); }
    PADS.forEach((p, i) => { const m = lambert(PAD_COLORS[i]); part(new THREE.CylinderGeometry(1.36, 1.2, .5, 10), lambert(0x8a4a5e), group, p.x, STAGE.y + .05, p.z); const mesh = part(new THREE.CylinderGeometry(1.22, 1.22, .16, 10), m, group, p.x, STAGE.y + .32, p.z); this.pads.push({ m, mesh, lit: 0 }); });
    const glass = new THREE.MeshLambertMaterial({ color: 0xe8fbff, transparent: true, opacity: .7, flatShading: true, emissive: 0x40606a }), fizz = lambert(0xffd76a, { emissive: 0x6a4a00 }); for (const [x, z] of GLASSES) { const r = new THREE.Group(); r.position.set(x, TERRACE, z); part(new THREE.CylinderGeometry(.3, .34, .06, 7), glass, r, 0, .03); part(new THREE.CylinderGeometry(.05, .05, .7, 5), glass, r, 0, .4); part(new THREE.CylinderGeometry(.42, .12, .5, 7), glass, r, 0, .95); part(new THREE.CylinderGeometry(.36, .14, .3, 7), fizz, r, 0, .93); group.add(r); this.glasses.push({ root: r, wobble: 0 }); }
    { const a = this.alarm, red = lambert(0xe2453f), gold = lambert(0xffc93c, { emissive: 0x5a3e00 }); a.position.set(CLOCK.x, TERRACE, CLOCK.z); a.rotation.y = -.6; group.add(a); part(new THREE.CylinderGeometry(1, 1, .7, 12).rotateX(Math.PI / 2), red, a, 0, 1.25); part(new THREE.CylinderGeometry(.82, .82, .74, 12).rotateX(Math.PI / 2), lambert(0xfff6dc, { emissive: 0x55503f }), a, 0, 1.25); part(new THREE.BoxGeometry(.1, .6, .1), dark, a, 0, 1.5, .4); part(new THREE.BoxGeometry(.1, .4, .1), dark, a, 0, 1.08, .4); for (const s of [-1, 1]) { part(new THREE.SphereGeometry(.42, 7, 4, 0, 6.3, 0, 1.6), gold, a, s * .6, 2.05).rotation.z = -s * .55; part(new THREE.ConeGeometry(.12, .5, 4).rotateX(Math.PI), gold, a, s * .55, .22); } }
    const shiny = new THREE.MeshBasicMaterial({ color: 0xffe23a, fog: false }); for (const c of CLUES) { const o = new THREE.Group(); o.position.set(c.at[0], c.at[1] + 1.2, c.at[2]); for (let i = 0; i < 2; i++) { const s = part(new THREE.OctahedronGeometry(.5, 0).scale(.4, 1.3, .4), shiny, o); s.rotation.z = i * Math.PI / 2; s.castShadow = false; } const ring = part(new THREE.TorusGeometry(.95, .07, 5, 12), shiny, o); ring.castShadow = false; group.add(o); this.glints.push(o); }
    for (const [name, x, look] of [['Clay', -10, undefined], ['Flint', 10, FLINT_LOOK]] as const) { const at = new THREE.Vector3(x, FLOOR.y + .1, 14.6), crab = new Crab(hotel, at.clone(), at, look); crab.roam = .8; crab.root.visible = false; group.add(crab.root); this.friends.push({ crab, name }); }
    const s = g.story; if (s.babies === 2) this.babies.forEach((_, i) => this.tuck(i)); if (s.floor === 2) this.clean.fill(true); this.paint(); hotel.setStars(this.won, true);
  }
  get won() { return STARS.filter(q => this.g.story[q] === 2 || this.g.run()?.quest === q).length; }
  get led() { return this.line.length; }
  get polished() { return this.clean.filter(Boolean).length; }
  private get seeking() { return this.g.story.babies === 1; }
  /** What the corner of the screen says. */
  get hud() {
    const s = this.g.story; if (this.ball) return 'the grand ball'; if (this.on === 'floor') return `tiles ${this.polished}/${TILES}`; if (this.on === 'concert') return `tune ${this.round + 1}/${ROUNDS.length} · ${this.playing ? 'listen...' : `your turn ${this.heard}/${this.tune.length}`}`; if (this.on === 'sneak') return this.sleep === 'awake' ? 'the Baroness: AWAKE. don\'t move!' : this.sleep === 'stirring' ? 'the Baroness: stirring...' : 'the Baroness: asleep';
    return [this.seeking && `babies ${this.led}/${this.babies.length}`, s.case === 1 && (s.clues.length === 3 ? `clues: ${this.notes.join(', ')}` : `clues ${s.clues.length}/3`)].filter(Boolean).join(' · ') || (s.dame === 2 ? 'the Grand Hotel, five stars' : s.dame ? `the Grand Hotel · stars ${this.won}/5` : 'the Grand Hotel');
  }
  private get thief() { return say.SUSPECTS[this.g.story.culprit % 5]; }
  private get notes() { return this.g.story.clues.map(i => say.clueName[CLUES[i].fact](say.FACTS[this.thief][CLUES[i].fact])); }

  // ---- Talking ----
  /** Whoever would answer now. */
  who(): Guest | Crab { if (this.speaker) return this.speaker; const p = this.g.player.pos, all: (Guest | Crab)[] = this.ball ? [...this.guests, ...this.friends.map(f => f.crab)] : this.guests, far = (q: Guest | Crab) => q.pos.distanceTo(p) - (this.ball ? 0 : this.reach(q)); return all.reduce((a, b) => far(b) < far(a) ? b : a); }
  reach(q: Guest | Crab) { return 'reach' in q ? q.reach : 4.5; }
  private speak(who: Guest | Crab, lines: string[], done: () => void = () => {}, options: Option[] = [], at = options.length - 1) {
    this.speaker = who; who.talking = true; const name = who instanceof Crab ? this.friends.find(f => f.crab === who)!.name : who.name; if (who === this.leonie) this.leonie.beat = 1; this.g.talk(name, lines, () => { who.talking = false; this.speaker = null; done(); this.g.save(); }, options, Math.max(0, at));
  }
  private count(who: string) { return this.talks[who] = (this.talks[who] ?? -1) + 1; }
  talk() {
    const who = this.who(), s = this.g.story; if (this.ball && who !== this.dame) return this.speak(who, say.PARTY[who instanceof Crab ? this.friends.find(f => f.crab === who)!.name : who.name]); if (who instanceof Crab) return;
    if (who === this.dame) return this.talkDame(); if (who === this.puff) return this.talkPuff(); const usual = () => who === this.bellamy ? this.talkBellamy() : who === this.dusty ? this.talkDusty() : who === this.leonie ? this.talkLeonie() : who === this.gus ? this.talkGus() : this.speak(who, say.baronessChat(this.count('baroness')));
    if (s.case !== 1) return usual(); // During the case, everybody can be questioned
    this.speak(who, [who === this.baroness ? 'Zzz...' : 'Yes?'], () => {}, [{ label: 'Where were you last night?', pick: () => this.speak(who, say.ALIBI[who.name]) }, { label: 'Something else', pick: usual }], 0);
  }
  private talkDame() {
    const s = this.g.story, missing = STARS.filter(q => s[q] < 2 && this.g.run()?.quest !== q);
    if (this.ball) return this.speak(this.dame, say.DAME_PARTY, () => {}, [{ label: 'Keep dancing', pick: () => {} }, { label: 'Good night', pick: () => this.g.blink(() => { this.endBall(); this.g.goodbye(); }) }], 0);
    if (!s.dame) return this.speak(this.dame, say.DAME_HELLO, () => { s.dame = 1; this.g.sound('bell'); this.g.say('win back five stars for the Grand Hotel'); this.look(); });
    if (missing.length) return this.speak(this.dame, say.dameHint(missing, this.count('dame')));
    if (this.g.run()) return this.speak(this.dame, say.DAME_AGAIN(this.count('dame')));
    if (s.dame === 1) return this.speak(this.dame, say.DAME_BALL, () => this.g.blink(() => { this.startBall(); this.speak(this.dame, say.DAME_CROWN, () => { s.dame = 2; this.g.wear(8); this.cheer('welcome to the ball! and a tiara of your own (C changes hats)'); }); }));
    this.speak(this.dame, say.DAME_AGAIN(this.count('dame')), () => {}, [{ label: 'Another ball!', pick: () => this.g.blink(() => this.startBall()) }, this.g.notNow]);
  }
  private talkBellamy() {
    const s = this.g.story, n = this.count('bellamy'); if (s.babies === 0) return this.speak(this.bellamy, say.BELLAMY_HELLO, () => { s.babies = 1; this.g.first('babies'); this.scatter(); this.g.say('find the eight babies, and mind your tail'); });
    if (s.babies === 1) return this.speak(this.bellamy, say.bellamyHint(n)); const [lines, options] = this.g.offer(say.bellamyChat(n), ASK.bellamy, 'babies'); this.speak(this.bellamy, lines, () => {}, options);
  }
  private talkDusty() { const s = this.g.story; if (s.floor === 2) { const [lines, options] = this.g.offer(say.dustyChat(this.count('dusty')), ASK.dusty, 'floor'); return this.speak(this.dusty, lines, () => {}, options); } this.speak(this.dusty, s.floor ? say.DUSTY_AGAIN : say.DUSTY_HELLO, () => { s.floor = 1; this.g.first('floor'); this.startFloor(); }); }
  private talkLeonie() { const s = this.g.story; if (s.concert === 2) { const [lines, options] = this.g.offer(say.leonieChat(this.count('leonie')), ASK.leonie, 'concert'); return this.speak(this.leonie, lines, () => {}, options); } this.speak(this.leonie, s.concert ? say.LEONIE_AGAIN : say.LEONIE_HELLO, () => { s.concert = 1; this.g.first('concert'); this.startConcert(); }); }
  private talkGus() { const s = this.g.story; if (s.sneak === 2) { const [lines, options] = this.g.offer(say.gusChat(this.count('gus')), ASK.gus, 'sneak'); return this.speak(this.gus, lines, () => {}, options); } this.speak(this.gus, s.sneak ? say.GUS_AGAIN : say.GUS_HELLO, () => { s.sneak = 1; this.g.first('sneak'); this.startSneak(); }); }
  private talkPuff() {
    const s = this.g.story, n = this.count('puff'); if (s.case === 0) { this.puff.gasp = 1; return this.speak(this.puff, say.PUFF_HELLO, () => { s.case = 1; this.g.first('case'); this.openCase(); }); }
    if (s.case === 2) { const [lines, options] = this.g.offer(say.puffChat(n), ASK.puff, 'case'); return this.speak(this.puff, lines, () => {}, options); }
    if (s.clues.length < 3) return this.speak(this.puff, say.puffHint(s.clues.length, n));
    this.speak(this.puff, [`The clues: ${this.notes.join(', ')}.`, ...say.PUFF_ASK], () => {}, [...say.SUSPECTS.map(name => ({ label: name, pick: () => this.accuse(name) })), { label: 'I need to think', pick: () => {} }]);
  }
  /** Points at somebody. A wrong guess costs twenty seconds. */
  private accuse(name: string) {
    this.puff.gasp = 1; if (name !== this.thief) { const r = this.g.run(), c = this.g.story.clocks; if (r?.quest === 'case') r.time += 20; else if (c.case !== undefined) c.case += 20; this.g.sound('oops'); return this.speak(this.puff, say.wrongGuess(name)); }
    this.g.sound('bell'); const confession = [`${name}! It all fits!`, ...say.CONFESS[name]]; this.win('case', this.puff, [...confession, ...say.PUFF_DONE], confession);
  }
  /** A quest is done: a star the first time, a time to beat after that. */
  private win(q: StarQuest, who: Guest, lines: string[], before: string[] = []) {
    this.on = null; if (this.g.run()?.quest === q) return this.speak(who, [...before, ...this.g.finish(q)]);
    this.g.finish(q); this.g.story[q] = 2; this.g.save(); this.speak(who, lines, () => { if (q === 'case') this.g.wear(7); if (q === 'babies') this.babies.forEach((_, i) => this.tuck(i)); this.look(); this.hotel.setStars(this.won); this.g.sound('done'); this.g.kick(6); this.g.say(this.won === 5 ? 'five stars! go and see Dame Pearl' : `a star for the Grand Hotel! ${this.won} of 5${q === 'case' ? ', and a detective\'s hat (C changes hats)' : ''}`); });
  }
  /** A glance at the stars over the entrance. */
  private look() { this.g.show(w.set(0, 23, -14), v.set(0, 20.5, 5), 2.6); }
  private cheer(s: string) { this.g.kick(6); this.g.sound('done'); this.g.puff(v.copy(this.g.player.pos).setY(this.g.player.pos.y + 2.4), 20); this.g.say(s); }

  // ---- Starting again, and stopping ----
  /** How a finished quest is set up again, and put back. */
  again = Object.fromEntries(STARS.map(q => [q, { keep: (q === 'case' ? ['case', 'culprit', 'clues'] : [q]) as (keyof Story)[],
    begin: () => { this.g.story[q] = 1; if (q === 'babies') { this.scatter(); this.g.say('find the eight babies, and mind your tail'); } else if (q === 'floor') this.startFloor(); else if (q === 'concert') this.startConcert(); else if (q === 'sneak') this.startSneak(true); else this.openCase(); },
    tidy: () => { this.on = null; if (q === 'babies') this.babies.forEach((_, i) => this.tuck(i)); if (q === 'floor') { this.clean.fill(true); this.paint(); } } }])) as unknown as Record<StarQuest, { keep: (keyof Story)[]; begin: () => void; tidy: (stopped: boolean) => void }>;
  /** Gives up on whatever is going on. */
  stop(why: string) { if (!this.on) return; const q = this.on; this.on = null; this.sleep = 'asleep'; if (this.g.run()?.quest === q) this.g.stopRun(); else { delete this.g.story.clocks[q]; this.g.say(why); this.g.save(); } }
  /** Picks up what was going on when the game was closed. */
  resume() { const s = this.g.story; if (s.babies === 1) this.scatter(); }

  // ---- Eight babies in a row ----
  private tuck(i: number) { const b = this.babies[i]; b.found = false; b.home.set(-4.3 + (i % 4) * 2.84, 3.6 + Math.floor(i / 4) * 2.6, -14.3); b.at.copy(b.home); this.line = []; }
  private scatter() { this.line = []; this.trail = []; this.babies.forEach((b, i) => { const [x, z, y] = HIDING[i]; b.found = false; b.home.set(x, (this.hotel.groundBelow(v.set(x, (y ?? 1.5) + 1.5, z), 8)?.y ?? 0) + .2, z); b.at.copy(b.home); }); }
  private lead(dt: number, p: Player) {
    if (this.seeking) {
      const last = this.trail[0]; if (!last || last.distanceTo(p.pos) > .3) { this.trail.unshift(p.pos.clone()); if (this.trail.length > 90) this.trail.pop(); }
      this.babies.forEach((b, i) => { if (!b.found && b.at.distanceTo(v.copy(p.pos).setY(p.pos.y + .6)) < 2.1) { b.found = true; this.line.push(i); this.g.chime(this.line.length); this.g.puff(b.at, 12); this.g.say(this.line.length === 8 ? 'all eight! back to Bellamy, carefully' : ['one little Bellamy!', 'two!', 'three!', 'four! halfway', 'five!', 'six!', 'seven! one more'][this.line.length - 1]); } });
      // Running into your own line breaks it there
      if (!this.hotel.lift(p.pos)) for (let k = 2; k < this.line.length; k++) { const b = this.babies[this.line[k]]; if (Math.hypot(b.at.x - p.pos.x, b.at.z - p.pos.z) < .85 && Math.abs(b.at.y - p.pos.y) < 1.1) { const off = this.line.splice(k); for (const i of off) { const q = this.babies[i]; q.found = false; q.home.copy(q.at); q.home.x += (this.random() - .5) * 7; q.home.z += (this.random() - .5) * 7; const h = this.hotel.groundBelow(v.set(q.home.x, q.at.y + 1.2, q.home.z), 40); if (h && h.y > -.5) q.home.y = h.y + .2; else q.home.copy(q.at); } this.g.sound('oops'); this.g.kick(-6); this.g.say(`you ran through the line! ${off.length} ${off.length === 1 ? 'baby wanders' : 'babies wander'} off`); break; } }
      if (this.line.length === 8 && p.pos.distanceTo(this.bellamy.pos) < 7.5 && p.grounded && !this.on && !this.speaker) { this.win('babies', this.bellamy, say.BELLAMY_DONE); if (this.g.story.babies === 1) return; }
    }
    const t = this.clock; this.babies.forEach((b, i) => { const k = this.line.indexOf(i); if (k >= 0) { const at = this.trail[Math.min(this.trail.length - 1, 5 + k * 5)] ?? p.pos; v.copy(at).y += .15; } else v.copy(b.home); b.at.lerp(v, 1 - Math.exp(-(k >= 0 ? 11 : 3) * dt)); b.b.root.position.copy(b.at).y += Math.sin(t * 5 + i) * .12; const look = k > 0 ? this.babies[this.line[k - 1]].at : p.pos; if (k >= 0 || b.at.distanceTo(p.pos) < 14) b.b.root.rotation.y = Math.atan2(look.x - b.at.x, look.z - b.at.z); b.b.wiggle(t + i); });
  }

  // ---- The dance floor ----
  private tileAt(x: number, z: number) { const a = Math.floor((x - FLOOR.x0) / FLOOR.size), b = Math.floor((z - FLOOR.z0) / FLOOR.size); return a < 0 || b < 0 || a >= FLOOR.nx || b >= FLOOR.nz ? -1 : b * FLOOR.nx + a; }
  private paint() {
    for (let i = 0; i < TILES; i++) { const c = this.clean[i], odd = (i % FLOOR.nx + Math.floor(i / FLOOR.nx)) % 2; this.C.set(c ? odd ? 0x3fb8b0 : 0xfff4dc : odd ? 0x6d7a6c : 0x9a8a76); if (this.flash[i] > 0) this.C.lerp(v2, this.flash[i]); this.tiles.setColorAt(i, this.C);
      for (let k = 0; k < 3; k++) { const a = i * 2.4 + k * 2.1, d = .3 + ((i * 7 + k * 3) % 5) * .1, s = c ? 0 : .45 + ((i + k * 5) % 4) * .16; this.mud.setMatrixAt(i * 3 + k, this.M.makeScale(s, 1, s * .8).setPosition(tileX(i) + Math.sin(a) * d, FLOOR.y + .06, tileZ(i) + Math.cos(a) * d)); } }
    this.tiles.instanceColor!.needsUpdate = true; this.mud.instanceMatrix.needsUpdate = true;
  }
  private startFloor() { this.on = 'floor'; this.clean.fill(false); this.flash.fill(0); this.paint(); for (const b of this.boots) { b.sit = 1.5; b.step = 0; } this.boots.forEach((b, i) => { b.at.set(i ? 9 : -9, FLOOR.y + .05, i ? 14 : 4); this.stroll(b); }); this.g.sound('squelch'); this.g.say('polish all sixty tiles. jump on the boots!'); }
  private stroll(b: Stay['boots'][number]) { const i = Math.floor(this.random() * TILES); b.to.set(tileX(i), b.at.y, tileZ(i)); }
  private scrub(dt: number, p: Player) {
    const on = this.on === 'floor', busy = on && !this.speaker; let fresh = false;
    this.boots.forEach((b, i) => {
      const about = on && (i === 0 || this.polished > TILES / 2 || b.step > 0); if (!on) { b.at.lerp(v.set(this.g.story.floor === 2 ? 5.4 + i * 2.2 : -10.5 + i * 2.7, FLOOR.y + .05, this.g.story.floor === 2 ? -6.8 : 15.6), 1 - Math.exp(-4 * dt)); b.root.rotation.y = this.g.story.floor === 2 ? 0 : 2.6; b.sit = 0; }
      b.sit = Math.max(0, b.sit - (busy ? dt : 0)); let moving = false;
      if (busy && about && !b.sit) { v.subVectors(b.to, b.at).setY(0); const d = v.length(); if (d < .5) this.stroll(b); else { moving = true; b.at.addScaledVector(v, (i ? 1.7 : 2.3) * dt / d); const y = Math.atan2(v.x, v.z), q = y - b.root.rotation.y; b.root.rotation.y += Math.atan2(Math.sin(q), Math.cos(q)) * (1 - Math.exp(-7 * dt)); b.step += dt * (i ? 4 : 5.2); const k = this.tileAt(b.at.x, b.at.z); if (k >= 0 && this.clean[k]) { this.clean[k] = false; fresh = true; this.g.sound('squelch'); } } }
      b.root.visible = !this.ball; b.root.position.copy(b.at); const flat = b.sit > 0 && busy ? .55 + .06 * Math.sin(b.sit * 14) : 1; b.root.scale.y += (flat - b.root.scale.y) * (1 - Math.exp(-16 * dt)); b.feet.forEach((f, k) => { const a = Math.sin(b.step + k * Math.PI); f.position.y = moving ? Math.max(0, a) * .55 : 0; f.position.z = moving ? Math.cos(b.step + k * Math.PI) * -.4 : 0; });
      Object.assign(b.spring, { x: b.at.x, z: b.at.z, y: this.ball || b.sit > 0 && busy ? -99 : b.at.y + 2 * b.root.scale.y });
    });
    if (busy) {
      if (Math.hypot(p.pos.x, p.pos.z - 9) > 26) this.stop('you left the dance floor');
      else if (p.grounded && p.pos.y < FLOOR.y + .8) for (const [x, z] of [[0, 0], [.6, 0], [-.6, 0], [0, .6], [0, -.6]]) { const k = this.tileAt(p.pos.x + x, p.pos.z + z); if (k >= 0 && !this.clean[k]) { this.clean[k] = true; this.flash[k] = 1; fresh = true; this.g.sound('squeak'); } }
      if (this.on && this.polished === TILES) { this.paint(); this.g.sound('done'); this.win('floor', this.dusty, say.DUSTY_DONE); }
    }
    for (let i = 0; i < TILES; i++) if (this.flash[i] > 0) { this.flash[i] = Math.max(0, this.flash[i] - dt * 3); fresh = true; } if (fresh) this.paint();
  }
  /** Told when something springy was landed on. */
  bounced(at: THREE.Vector3) { for (const b of this.boots) if (Math.hypot(at.x - b.at.x, at.z - b.at.z) < 2 && at.y < b.at.y + 3.4) { b.sit = 8; this.g.sound('squelch'); } }

  // ---- The drums ----
  private startConcert() { this.on = 'concert'; this.round = 0; this.compose(); this.g.say('listen first, then jump on the drums'); }
  /** A new tune, one note longer, that never plays the same drum three times. */
  private compose() { this.tune = []; while (this.tune.length < ROUNDS[this.round]) { const n = Math.floor(this.random() * 5), t = this.tune; if (t.length > 1 ? n !== t[t.length - 1] || n !== t[t.length - 2] && this.random() < .5 : true) t.push(n); } this.demo(1.4); }
  private demo(wait: number) { this.playing = true; this.heard = 0; this.next = 0; this.wait = wait; }
  private hit(i: number, loud = true) { this.pads[i].lit = 1; if (loud) this.g.chime(NOTES[i]); this.g.sound('drum'); }
  private drumming(dt: number, p: Player) {
    this.pads.forEach((q, i) => { q.lit = Math.max(0, q.lit - dt * 2.6); q.m.emissive.set(PAD_COLORS[i]).multiplyScalar(.1 + q.lit * .9); q.mesh.position.y = STAGE.y + .32 - q.lit * .12; q.mesh.scale.setScalar(1 + q.lit * .12); }); if (this.on !== 'concert' || this.speaker) return;
    // Look at the drums from the front, so they are always in the same order
    const f = this.g.follow, d = -Math.PI / 2 - f.yaw, k = 1 - Math.exp(-3 * dt); f.yaw += Math.atan2(Math.sin(d), Math.cos(d)) * k; f.pitch += (.85 - f.pitch) * k;
    if (Math.hypot(p.pos.x - STAGE.x, p.pos.z - STAGE.z) > 15) return this.stop('you left the bandstand');
    if (this.playing) { if ((this.wait -= dt) <= 0) { if (this.next < this.tune.length) { this.leonie.beat = 1; this.hit(this.tune[this.next++]); this.wait = this.next === this.tune.length ? .55 : .62 - this.round * .04; } else { this.playing = false; this.g.say('your turn!'); } } this.air = false; return; }
    if (!p.grounded) { this.air = true; return; } if (!this.air) return; this.air = false; const i = PADS.findIndex(q => Math.hypot(q.x - p.pos.x, q.z - p.pos.z) < 1.5); if (i < 0) return; this.hit(i);
    if (i !== this.tune[this.heard]) { this.g.sound('oops'); this.g.say('not that one! once more, from the top'); return this.demo(1.3); }
    if (++this.heard < this.tune.length) return; this.g.puff(v.copy(p.pos).setY(p.pos.y + 2), 16); if (++this.round < ROUNDS.length) { this.g.say(['lovely! a longer one', 'with feeling! longer still', 'now the grand finale'][this.round - 1]); this.g.sound('flake'); return this.compose(); }
    this.round = ROUNDS.length - 1; this.g.sound('done'); this.win('concert', this.leonie, say.LEONIE_DONE);
  }

  // ---- Past the Baroness ----
  private toStart() { this.g.player.place(v.set(START.x, TERRACE + .1, START.z), Math.PI / 2); const f = this.g.follow; f.reset(this.g.player); f.yaw = -.35; f.pitch = .5; this.sleep = 'asleep'; this.left = 2.6; }
  private startSneak(now = false) { const go = () => { this.on = 'sneak'; this.toStart(); this.g.say('creep past, and turn off the alarm clock'); }; if (now) go(); else this.g.blink(go); }
  private wake(why: number) { this.sleep = 'awake'; this.left = 1.6; this.g.sound('gasp'); this.g.kick(-8); this.g.say(say.CAUGHT[why % say.CAUGHT.length]); this.baroness.awake = 1; this.speaker = this.baroness; const n = this.g.run(); this.g.blink(() => { this.speaker = null; if (this.on === 'sneak' && this.g.run() === n) this.toStart(); }); }
  private sneaking(dt: number, p: Player) {
    this.glasses.forEach((q, i) => { q.wobble = Math.max(0, q.wobble - dt); q.root.rotation.z = Math.sin(q.wobble * 18) * q.wobble * .35; if (q.wobble <= 0 && Math.hypot(p.pos.x - GLASSES[i][0], p.pos.z - GLASSES[i][1]) < .85 && Math.abs(p.pos.y - TERRACE) < 1.3 && !this.ball) { q.wobble = 1.6; this.g.sound('clink'); if (this.on === 'sneak' && !this.speaker) this.wake(i); } q.root.visible = !this.ball; });
    this.alarm.visible = !this.ball; this.alarm.rotation.z = this.g.story.sneak === 1 ? Math.sin(this.clock * 3) * .06 : 0; if (this.on !== 'sneak') { if (!this.speaker) this.baroness.awake = 0; return; } if (this.speaker) return;
    if (p.pos.y < TERRACE - 2) return this.stop('you left the terrace'); const fast = Math.hypot(p.vel.x, p.vel.z), moving = fast > 1 || !p.grounded;
    // Running makes her sleep more lightly
    this.left -= dt * (this.sleep === 'asleep' ? 1 + Math.max(0, fast - 4) * .22 + (p.grounded ? 0 : .8) : 1);
    if (this.left <= 0) { if (this.sleep === 'asleep') { this.sleep = 'stirring'; this.left = .75; this.g.sound('stir'); } else if (this.sleep === 'stirring') { this.sleep = 'awake'; this.left = 1.3 + this.random() * .9; } else { this.sleep = 'asleep'; this.left = 2 + this.random() * 2.2; } }
    this.baroness.awake = this.sleep === 'asleep' ? 0 : this.sleep === 'stirring' ? .45 : 1; if (this.sleep === 'awake' && moving) return this.wake(Math.floor(this.random() * 4));
    if (Math.hypot(p.pos.x - this.baroness.nose.x, p.pos.z - this.baroness.nose.z) < 1.78 && p.pos.y < this.baroness.nose.y + 1.2) return this.wake(0);
    if (Math.hypot(p.pos.x - CLOCK.x, p.pos.z - CLOCK.z) < 2) { this.on = null; this.g.sound('tap'); this.g.say('click. sleep tight, Baroness'); this.baroness.awake = 0; this.speaker = this.gus; this.g.blink(() => { p.place(v.set(-19.4, TERRACE + .1, -8.6), -Math.PI / 2); this.g.follow.reset(p); this.win('sneak', this.gus, say.GUS_DONE); }); }
  }

  // ---- The Golden Spoon ----
  private openCase() { const s = this.g.story, was = s.culprit; s.clues = []; do s.culprit = Math.floor(this.random() * 5); while (this.g.run() && s.culprit === was); this.g.say('find three clues around the hotel'); this.g.sound('lamp'); }
  private detect(p: Player) {
    const s = this.g.story, t = this.clock; this.glints.forEach((o, i) => { o.visible = s.case === 1 && !s.clues.includes(i); if (!o.visible) return; o.rotation.y = t * 2; o.position.y = CLUES[i].at[1] + 1.2 + Math.sin(t * 2.4 + i) * .15; if (o.position.distanceTo(v.copy(p.pos).setY(p.pos.y + 1)) < 2) { s.clues = [...s.clues, i]; this.g.save(); this.g.sound('flake'); this.g.puff(o.position, 14); const f = CLUES[i].fact; this.g.say(say.clueFound[f](say.FACTS[this.thief][f])); } });
  }

  // ---- The ball ----
  private startBall() {
    this.ball = true; const spots: [Guest, number, number][] = [[this.dame, 0, 9], [this.bellamy, -5.5, 5.5], [this.dusty, 5, 13], [this.leonie, 6.6, 5.2], [this.gus, -7, 11.5], [this.puff, 9.4, 9.5]]; for (const [q, x, z] of spots) { q.pos.set(x, FLOOR.y + .05, z); q.dancing = true; } this.baroness.dancing = true; this.clean.fill(true); this.flash.fill(0); this.paint();
    for (const f of this.friends) { f.crab.root.visible = true; f.crab.startOutside(); } this.hotel.setStars(5, true); this.g.player.place(v.set(0, FLOOR.y + .1, 14.4), Math.PI); this.g.follow.reset(this.g.player); this.g.follow.pitch = .42; this.g.sound('bell');
  }
  private endBall() { this.ball = false; for (const q of this.guests) { q.pos.copy(q.home); q.dancing = false; } for (const f of this.friends) f.crab.root.visible = false; }
  /** Going through a hose. */
  leave() { this.stop('you left the hotel'); this.g.player.tiptoe = false; if (this.ball) this.endBall(); this.party = 0; this.speaker = null; }

  push(p: THREE.Vector3) { for (const q of this.guests) q.push(p); if (this.ball) for (const f of this.friends) f.crab.push(p); }
  update(dt: number) {
    this.clock += dt; const { player: p, story: s } = this.g; p.tiptoe = this.on === 'sneak'; this.party += ((this.ball ? 1 : 0) - this.party) * (1 - Math.exp(-2.5 * dt)); this.hotel.setParty(this.party);
    this.lead(dt, p); this.scrub(dt, p); this.drumming(dt, p); this.sneaking(dt, p); this.detect(p); const met = s.dame > 0 && !this.ball && !this.on;
    this.dame.news = !this.ball && (!s.dame || s.dame === 1 && this.won === 5 && !this.g.run()); this.bellamy.news = !this.ball && !this.on && (s.babies === 0 && met); this.dusty.news = met && s.floor < 2; this.leonie.news = met && s.concert < 2; this.gus.news = met && s.sneak < 2; this.puff.news = met && (s.case === 0 || s.case === 1 && s.clues.length === 3);
    for (const q of this.guests) q.update(dt, p.pos); if (this.ball) for (const f of this.friends) f.crab.update(dt, p.pos);
  }
}
const v2 = new THREE.Color(0xffffff); // what a tile flashes when it is polished
