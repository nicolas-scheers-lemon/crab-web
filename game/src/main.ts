import * as THREE from 'three';
import './toonlight';
import { World, time } from './world';
import { Castle } from './castle';
import { Reef } from './reef';
import { CAPTAIN, CAPTAIN_HELLO, Captain, captainChat } from './captain';
import { Claw, DRAWS, SHERIFF, Sheriff, againLines, cowboyHat, deputyLines, duelLines, helloLines, lostLines, moreLines, wonLines } from './sheriff';
import { RANGE, Range } from './range';
import { Showdown } from './showdown';
import { Menu } from './menu';
import { FROG, FROG_HELLO, Frog, frogChat } from './frog';
import type { Hose, Tank } from './tank';
import { Room } from './room';
import { Player } from './player';
import { Shrimp } from './shrimp';
import { FollowCamera } from './camera';
import { Input } from './input';
import { Fx } from './fx';
import { Sound } from './audio';
import { Post } from './post';
import { makeTuningPanel, T } from './tuning';
import { Crab, FLINT_LOOK } from './crab';
import { DEEP_INVITE, FLINT, INVITE, LANDED, NEWS_FROM_FLINT, RESCUED, SHOUT, flintChat } from './flint';
import { CHEF, Chef, RICE_COOK, RICE_START, chefHat, riceChat, riceHint, waitingLines } from './chef';
import { FOODS, Pantry } from './pantry';
import { Dialogue } from './dialogue';
import { NAME, NIGHT_DONE, NIGHT_START, REUNION, chatLines, hidingLines, nightLines } from './clay';
import { Night } from './night';
import { clearSave, loadSave, writeSave } from './save';

const $ = (id: string) => document.getElementById(id)!;
const canvas = $('game') as HTMLCanvasElement;
let letter = 0; // each word stays whole when the title wraps
$('title').querySelector('h1')!.innerHTML = 'A CRUSTACEAN’S LIFE'.split(' ').map(w => `<span class="word">${[...w].map(c => `<span style="animation-delay:${letter++ * -.23}s">${c}</span>`).join('')}</span>`).join(' ');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false }); renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x5a4654); const fog = new THREE.Fog(0x7fcc42, 25, 120); scene.fog = fog;
const cam = new THREE.PerspectiveCamera(55, 1, .15, 900);
const sky = new THREE.HemisphereLight(0xeaffd0, 0x7a6550, 1.7); scene.add(sky);
const sun = new THREE.DirectionalLight(0xfff0dc, 2.5); sun.position.set(34, 90, 14); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -42, right: 42, top: 42, bottom: -42, near: 20, far: 150 }); sun.shadow.bias = -.0008; sun.shadow.normalBias = .06; scene.add(sun, sun.target);

const home = new World(), castle = new Castle(), reef = new Reef(), room = new Room(), player = new Player(home), shrimp = new Shrimp(), follow = new FollowCamera(home), fx = new Fx(), sound = new Sound(), input = new Input(canvas), post = new Post(renderer);
let world: Tank = home; // the tank the shrimp is in
const potAt = (d: number) => home.pot.base.clone().addScaledVector(home.pot.dir, d);
const crab = new Crab(home, potAt(1.9), potAt(12.5)), flint = new Crab(castle, castle.flintTop.clone().setY(38), castle.flintTop.clone(), FLINT_LOOK), chef = new Chef(castle, 15.2, 7.2, 13.2, 9.2), dialogue = new Dialogue(() => sound.play('voice'));
scene.add(home.group, castle.group, reef.group, room.group, shrimp.root, fx.group, crab.root, flint.root); const frog = new Frog(reef, -33, 45, 15); const captain = new Captain(reef.deck, 6.5, 7.4, 0); const sheriff = new Sheriff(reef, 11.5, -6.6), range = new Range(reef), spare = new Claw(0xffa02e), showdown = new Showdown(sheriff, spare, reef); reef.group.add(showdown.group, frog.root, captain.root, sheriff.root, range.group); const pantry = new Pantry(), hat = chefHat(); castle.group.add(chef.root, pantry.group); shrimp.wear(hat); const stetson = cowboyHat(); shrimp.wear(stetson); shrimp.wear(spare.root); spare.root.visible = false;
follow.reset(player);
const newGame = () => { clearSave(); location.reload(); }, tuning = new URLSearchParams(location.search).has('tune'); // the tuning panel is only for whoever adds ?tune to the address
const menu = new Menu(sound, newGame, open => { input.blocked = open; input.release(); if (!open && playing) try { Promise.resolve(canvas.requestPointerLock?.()).catch(() => {}); } catch { /* a click in the game does it too */ } });
// Esc frees the mouse without telling the page which key it was
document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement && playing && gui._hidden) menu.show(); });
const gui = makeTuningPanel(newGame, () => {
  if (!story.thanked) return say('meet Clay first'); if (dialogue.open) return;
  night.reset(); writeSave(story); gui.hide(); say('go and see Clay');
}, () => { story.pipe = true; home.hose.setOpen(true); writeSave(story); gui.hide(); say('the green hose is open'); }, () => {
  story.pipe = story.deep = true; home.hose.setOpen(true); castle.deepHose.setOpen(true); writeSave(story); gui.hide(); say(world === castle ? 'the yellow hose is open' : 'the yellow hose in Flint\'s tank is open');
});
const story = loadSave(), night = new Night(home, story); scene.add(night.group);
if (story.met) { $('title-hint').textContent = 'press space, click, or (A) to continue'; $('title-new').hidden = false; $('title-new').onclick = () => menu.show(true); }
let playing = false, intro = 0, got = 0, msgTimer = 0;
const hud = () => {
  const line = range.active ? (story.range < 2 ? `points ${range.score}/${T.snapPoints}` : `points ${range.score} · best ${story.best}`) : world === reef ? (player.pos.y > 34 ? 'the shallows' : 'the deep') : world === castle ? [story.flint < 2 && `air taps ${castle.on}/${castle.taps.length}`, story.rice === 1 && `ingredients ${pantry.found}/${FOODS.length}`].filter(Boolean).join(' · ') || 'Flint\'s castle' : story.night ? `glow bulbs ${night.lit}/${night.total}` : story.met ? `shell pieces ${got}/${home.flakes.length}` : 'someone is in the pot...'; if ($('hud-text').textContent !== line) $('hud-text').textContent = line;
  $('spark').style.width = `${(range.active ? range.left : night.spark / T.sparkSeconds) * 100}%`; $('spark-box').style.opacity = range.active || (story.night === 1 && world === home) ? '1' : '0';
};
if (story.pieces.length || story.out) story.met = true; // saves from before the pieces waited for Clay
home.flakes.forEach((f, i) => { if (story.pieces.includes(i)) { f.taken = true; f.mesh.visible = false; got++; } }); hud();
if (story.out) crab.startOutside();
home.hose.setOpen(story.pipe); castle.deepHose.setOpen(story.deep); story.taps.forEach(i => castle.turnOn(i, true));
story.food.forEach(i => { pantry.items[i].taken = true; }); pantry.wanted = story.rice === 1; chef.serve(story.rice === 2);
/** 0 is no hat, 1 the chef's, 2 the cowboy hat. */
const wear = (n: number) => { story.hat = n; hat.visible = n === 1; stetson.visible = n === 2; }; wear(story.hat);
if (story.flint >= 2) flint.settle(castle.flintDown); else flint.roam = .6; flint.startOutside();
type Level = 1 | 2 | 3;
// Each way through a hose, and where the camera looks from when the shrimp comes back out of it
const HOSES: { from: Level; to: Level; hose: Hose; yaw: number }[] = [
  { from: 1, to: 2, hose: home.hose, yaw: Math.atan2(-14, -2.5) }, { from: 2, to: 1, hose: castle.hose, yaw: castle.spawnYaw - Math.PI },
  { from: 2, to: 3, hose: castle.deepHose, yaw: 1.35 - Math.PI }, { from: 3, to: 2, hose: reef.hose, yaw: reef.spawnYaw - Math.PI }];
/** Switches tank. The shrimp comes out of the hose that leads back to `via`, or starts at the usual spot. */
function enter(level: Level, via: Level | boolean) {
  world = [home, castle, reef][level - 1]; player.world = follow.world = world; story.level = level; here = 0;
  home.group.visible = crab.root.visible = night.group.visible = level === 1; castle.group.visible = flint.root.visible = level === 2; reef.group.visible = level === 3;
  // The big tank stands in a bigger room, and needs shadows that cover all of it
  const big = level === 3, half = big ? 74 : 42, size = big ? 4096 : 2048; room.group.scale.setScalar(big ? 1.5 : 1); room.group.rotation.y = level === 2 ? Math.PI * .5 : 0; room.group.position.y = big ? 1.8 : level === 2 ? .3 : 0;
  sun.position.set(34, big ? 118 : 90, 14); sun.target.position.y = big ? 28 : 0; sun.target.updateMatrixWorld(); Object.assign(sun.shadow.camera, { left: -half, right: half, top: half, bottom: -half, far: big ? 190 : 150 }); sun.shadow.camera.updateProjectionMatrix();
  if (sun.shadow.mapSize.x !== size) { sun.shadow.mapSize.set(size, size); sun.shadow.map?.dispose(); sun.shadow.map = null; }
  fx.top = world.waterY - .2; fx.bubbles = world.bubbles; shown = -1;
  const door = via && (HOSES.find(h => h.from === level && h.to === via) ?? HOSES.find(h => h.from === level));
  if (door) player.place(door.hose.exit(chest), Math.atan2(door.hose.dir.x, door.hose.dir.z)); else player.respawn();
  follow.reset(player); if (door) follow.yaw = door.yaw;
}
const say = (s: string) => { $('msg').textContent = s; $('msg').style.opacity = '1'; msgTimer = 4; };
/** With `glance`, a new game swoops to the pot first, so it is clear that somebody is in there. */
function start(glance = false) {
  if (glance && world === home && !story.met) { const { base, dir } = home.pot; show(base.clone().addScaledVector(dir, 4).setY(5.6), base.clone().addScaledVector(dir, 25).setY(9), 3.4); }
  playing = true; document.body.classList.add('playing'); sound.unlock(); player.respawn(); follow.reset(player); }
input.onKey = code => {
  if (code === 'Escape') { if (menu.open) menu.close(); else menu.show(); }
  if (code === 'KeyT' && tuning) { if (gui._hidden) { gui.show(); document.exitPointerLock?.(); } else gui.hide(); }
  if (code === 'KeyH') $('help').classList.toggle('on');
  if (code === 'KeyM') { sound.muted = !sound.muted; say(sound.muted ? 'sound off' : 'sound on'); }
  if (code === 'KeyC' && playing) { const mine = [0, story.rice === 2 ? 1 : 0, story.range === 2 ? 2 : 0].filter((n, i) => !i || n); wear(mine[(mine.indexOf(story.hat) + 1) % mine.length]); writeSave(story); }
  if (code === 'KeyR' && range.active) { range.stop(); say('round stopped'); }
  else if (code === 'KeyR' && playing && !dialogue.open) { player.respawn(); follow.reset(player); }
};

let here = 0, shown = -1, travel = 0, travelTo: Level = 1, peek = 0, peekTime = 0, shouting = false; const peekFrom = new THREE.Vector3(), peekAt = new THREE.Vector3();
/** Briefly shows something elsewhere in the tank. */
function show(at: THREE.Vector3, from: THREE.Vector3, seconds: number) { peekAt.copy(at); peekFrom.copy(from); peekTime = seconds; }
const STEP = 1 / 120, view = new THREE.Vector3(), chest = new THREE.Vector3();
const outside = new THREE.Vector3(), look = new THREE.Vector3(), lookOut = new THREE.Vector3(0, 40, 0);
function tick() {
  player.step(STEP, input, follow.yaw);
  for (const e of player.events) {
    sound.play(e);
    if (e === 'land') { shrimp.kick(-Math.min(9, 2 + player.landSpeed * .35)); fx.emit(player.pos, 7, false); }
    else if (e === 'skid') fx.emit(player.pos, 6, false);
    else { shrimp.kick(5); fx.emit(player.pos, e === 'flutter' ? 10 : 8, true); }
  }
  player.events.length = 0;
  if (player.move === 'flutter' && !world.lift(player.pos) && Math.random() < .12) fx.emit(player.pos, 1, true, 1);
  if (world === castle) { flint.push(player.pos); chef.push(player.pos); } else if (world === home) crab.push(player.pos);
  for (const h of HOSES) if (h.from === story.level && h.hose.check(player.pos) && !travel && !dialogue.open) { travel = .001; travelTo = h.to; sound.play('hose'); }
  if (world === reef) { frog.push(player.pos); sheriff.push(player.pos); if (range.active) { range.hold(player.pos, STEP); const w = follow.yaw + Math.PI - player.yaw; player.yaw += Math.atan2(Math.sin(w), Math.cos(w)) * .15; } return captain.push(player.pos); }
  chest.copy(player.pos).y += 1;
  if (world === castle) {
    const k = pantry.touch(chest); if (k >= 0) {
      story.food.push(k); writeSave(story); sound.play('flake'); fx.emit(pantry.items[k].base, 14, true); say(`you found the ${FOODS[k]}!`);
      if (!pantry.missing.length) { sound.play('done'); say('that\'s everything! back to the chef'); }
    }
    const i = story.flint ? castle.touch(chest) : -1; if (i < 0) return;
    const c = castle.columns[i]; story.taps.push(i); writeSave(story); sound.play('tap'); fx.emit(castle.taps[i].at, 14, true); say(['bubbles beside the castle wall!', 'bubbles up on the castle roof!', 'bubbles all the way to the top!'][i]);
    show(new THREE.Vector3(c.x, (c.y + c.top) / 2 - 1, c.z), new THREE.Vector3(c.x - 9, c.y + 7, Math.min(18, c.z + 17)), 2.4); return;
  }
  if (!dialogue.open) night.step(STEP, chest);
  for (const e of night.events) {
    if (e === 'lit') { sound.chime(night.lit * 2); fx.emit(chest, 14, true); writeSave(story); if (story.night === 1 && night.lit === 1) say('fresh spark! on to the next'); }
    else if (e === 'all') { sound.play('done'); say('every bulb is glowing. go and see Clay'); writeSave(story); }
    else { sound.play(e); if (e === 'out') say('the spark went out. touch a glowing bulb'); }
  }
  night.events.length = 0;
  if (story.met) for (const f of home.flakes) if (!f.taken && f.mesh.position.distanceToSquared(chest) < 2.4) {
    f.taken = true; f.mesh.visible = false; got++; hud(); story.pieces.push(home.flakes.indexOf(f)); writeSave(story); fx.emit(f.base, 12, true); sound.play('flake');
    if (got === home.flakes.length) { sound.play('done'); say('that\'s every piece! back to the pot'); }
  }
}

crab.onPiece = i => { sound.chime(i); fx.emit(crab.root.position.clone().setY(crab.pos.y + 1.6), 4, true); };
crab.onState = s => { if (s === 'out') { story.out = true; writeSave(story); sound.play('done'); } };
frog.onHop = near => { if (near && Math.random() < .35) sound.play('ribbit'); };
flint.onState = s => { if (s === 'out') { sound.play('land'); fx.emit(flint.pos, 12, false); } };
const npc = () => world === home ? crab : world === reef ? (player.pos.y > 34 ? frog : player.pos.distanceTo(sheriff.pos) < player.pos.distanceTo(captain.pos) ? sheriff : captain) : !shouting && player.pos.distanceTo(chef.pos) < 7 && player.pos.distanceTo(chef.pos) < player.pos.distanceTo(flint.pos) ? chef : flint;
let seenTalks = 0, seenPresses = 0; const gapTo = new THREE.Vector3();
function canTalk() {
  if (!playing || dialogue.open || range.active || travel || peekTime > 0 || !player.grounded) return false;
  if (world !== home) { const who = npc(); gapTo.subVectors(player.pos, who.pos); return who.state === 'out' && Math.abs(gapTo.y) < 2.5 && Math.hypot(gapTo.x, gapTo.z) < 4.5; }
  if (crab.state === 'emerging' || crab.state === 'rebuilding' || (crab.state === 'hiding' && got === home.flakes.length)) return false;
  gapTo.subVectors(player.pos, crab.pos); const y = Math.abs(gapTo.y); gapTo.y = 0; const d = gapTo.length();
  // While hiding, Clay can only be reached through the mouth of the pot.
  return y < 2.5 && (crab.state === 'out' ? d < 4.5 : d < 9 && gapTo.dot(home.pot.dir) > d * .7);
}
function talkFlint() {
  let lines: string[], done = () => {}; shouting = story.flint === 0;
  if (story.flint === 0) { lines = SHOUT; done = () => { story.flint = 1; shouting = false; }; }
  else if (story.flint === 1) { lines = RESCUED; done = () => { story.flint = 2; story.talks = 0; flint.roam = 2.6; flint.glideTo(castle.flintDown); sound.play('flutter'); say('follow Flint down!'); }; }
  else if (story.flint === 2) { lines = LANDED; done = () => { story.flint = 3; sound.play('done'); }; }
  else if (story.rice === 2 && !story.deep) { lines = DEEP_INVITE; done = () => { story.deep = true; castle.deepHose.setOpen(true); sound.play('lamp'); say('the yellow hose is open'); show(new THREE.Vector3(-13, 2.5, 14), new THREE.Vector3(-6, 7, 0), 2.4); }; }
  else lines = flintChat(story.talks++);
  flint.talking = true; dialogue.start(FLINT, lines, () => { flint.talking = false; done(); writeSave(story); });
}
let chefTalks = 0;
function talkChef() {
  let lines: string[], done = () => {};
  if (story.rice === 0 && story.flint < 2) lines = waitingLines(chefTalks++);
  else if (story.rice === 0) { lines = RICE_START; done = () => { story.rice = 1; pantry.wanted = true; sound.play('lamp'); say('find five ingredients around the castle'); }; }
  else if (story.rice === 1 && pantry.missing.length) lines = riceHint(pantry.missing, chefTalks++);
  else if (story.rice === 1) { lines = RICE_COOK; done = () => { story.rice = 2; wear(1); chefTalks = 0; pantry.wanted = false; chef.cook(); shrimp.kick(6); sound.play('sizzle'); sound.play('done'); fx.emit(chef.wokTop, 24, true); say('fried rice! and a chef\'s hat of your own (C changes hats)'); }; }
  else lines = riceChat(chefTalks++);
  chef.talking = true; dialogue.start(CHEF, lines, () => { chef.talking = false; done(); writeSave(story); });
}
let frogTalks = 0, captainTalks = 0;
function talkCaptain() { const lines = story.captain ? captainChat(captainTalks++) : CAPTAIN_HELLO; captain.talking = true; dialogue.start(CAPTAIN, lines, () => { captain.talking = false; story.captain = true; writeSave(story); }); }
let sheriffTalks = 0;
function sheriffSays(lines: string[], done: () => void) { sheriff.talking = true; dialogue.start(SHERIFF, lines, () => { sheriff.talking = false; done(); writeSave(story); }); }
function talkSheriff() {
  sheriffSays(story.range === 0 ? helloLines(T.snapPoints) : story.range === 1 ? againLines(sheriffTalks++, T.snapPoints) : deputyLines(sheriffTalks++, story.best), () => { story.range = Math.max(1, story.range) as 1 | 2; range.start(); showdown.times = 0; say('click or F to snap, R to stop'); });
}
range.onGo = () => { sound.play('done'); say('go!'); };
range.onPop = (at, worth) => { sound.play(worth < 0 ? 'oops' : 'pop'); if (worth > 1) sound.chime(6); fx.emit(at, worth < 0 ? 8 : 16, true, 6); const s = $('aim').querySelector('span')!; s.textContent = worth > 0 ? `+${worth}` : `${worth} tourist!`; s.classList.remove('up'); void s.offsetWidth; s.classList.add('up'); };
range.onMiss = at => fx.emit(at, 5, true);
range.onEnd = () => {
  const { score, tourists } = range, old = story.best, first = story.range < 2, won = first && score >= T.snapPoints; story.best = Math.max(old, score); writeSave(story);
  const lines = won ? wonLines(score, tourists) : first ? lostLines(score, T.snapPoints, tourists) : moreLines(score, old, tourists); lines.splice(won ? 2 : 1, 0, ...duelLines(showdown.times));
  sheriffSays(lines, () => { if (won) { story.range = 2; wear(2); sheriffTalks = 0; shrimp.kick(6); sound.play('done'); fx.emit(player.pos.clone().setY(player.pos.y + 2.4), 20, true); say('deputy! and a cowboy hat of your own (C changes hats)'); } });
};
showdown.onFire = at => { sound.play('snap'); fx.emit(at, 6, true, 2); }; showdown.onBack = at => fx.emit(at, 4, true, 1);
showdown.onStruck = at => { sound.play('clang'); fx.emit(at, 16, true, 6); shrimp.kick(7); say(DRAWS[(showdown.times - 1) % DRAWS.length]); };
sheriff.onSnap = near => { if (near) sound.play('snap'); fx.emit(sheriff.claw.tip.getWorldPosition(new THREE.Vector3()), 3, true, 1); };
function talkFrog() { const lines = story.frog ? frogChat(frogTalks++) : FROG_HELLO; frog.talking = true; sound.play('ribbit'); dialogue.start(FROG, lines, () => { frog.talking = false; story.frog = true; writeSave(story); }); }
function talk() {
  if (world === reef) return npc() === captain ? talkCaptain() : npc() === sheriff ? talkSheriff() : talkFrog();
  if (npc() === chef) return talkChef();
  if (world === castle) return talkFlint();
  const missing = home.flakes.flatMap((f, i) => f.taken ? [] : [i]);
  let lines: string[], done = () => {};
  if (crab.state === 'hiding') { lines = hidingLines(!story.met, missing, story.talks); story.talks++; if (!story.met) done = () => { story.met = true; sound.play('flake'); for (const f of home.flakes) fx.emit(f.base, 5, true); say('find the ten shell pieces'); }; }
  else if (!story.thanked) { lines = REUNION; story.thanked = true; story.talks = 0; }
  else if (story.night === 0) { lines = NIGHT_START; done = () => { night.start(); story.talks = 0; sound.play('lamp'); say('light the bulbs before your spark fades'); }; }
  else if (story.night === 1) lines = nightLines(night.unlit, story.talks++);
  else if (story.night === 2) { lines = NIGHT_DONE; done = () => { story.night = 3; story.talks = 0; sound.play('lamp'); }; }
  else if (!story.pipe) { lines = INVITE; done = () => { story.pipe = true; home.hose.setOpen(true); sound.play('lamp'); say('the green hose is open'); show(home.hose.exit(new THREE.Vector3()).lerp(home.hose.base, .5), new THREE.Vector3(1, 8, 12), 2.4); }; }
  else if (story.flint === 3 && !story.told) { lines = NEWS_FROM_FLINT; story.told = true; }
  else lines = chatLines(story.talks++);
  crab.talking = true; dialogue.start(NAME, lines, () => { crab.talking = false; done(); writeSave(story); });
}
/** Runs before movement, so a press that talks never also jumps. */
function conversation(dt: number) {
  const pressed = input.talks !== seenTalks || (dialogue.open && (input.presses !== seenPresses || input.anyPress)); seenTalks = input.talks; seenPresses = input.presses;
  if (dialogue.open) { if (pressed) dialogue.next(); dialogue.update(dt); player.ignorePresses(input); }
  else if (pressed && canTalk()) talk();
  if (playing) input.anyPress = false;
  if (dialogue.open) { input.moveX = input.moveY = 0; input.jump = input.crouch = false; const w = Math.atan2(npc().pos.x - player.pos.x, npc().pos.z - player.pos.z) - player.yaw; player.yaw += Math.atan2(Math.sin(w), Math.cos(w)) * (1 - Math.exp(-9 * dt)); }
  $('prompt').classList.toggle('on', canTalk());
  if (playing && world === castle && story.flint === 0 && !dialogue.open && !travel && here > 2.4 && player.grounded) talkFlint();
  if (playing && world === home && crab.state === 'hiding' && got === home.flakes.length && player.pos.distanceTo(crab.pos) < 19) crab.comeOut();
}
const DARK = { sky: new THREE.Color(0x5f8fd0), ground: new THREE.Color(0x1c2440), sun: new THREE.Color(0x86a8ff), fog: new THREE.Color(0x0b2f38), back: new THREE.Color(0x141628) };
/** Light and water turn a deeper blue on the way down. The room outside stays as it is. */
function sink(k: number) {
  reef.murk = k; if (Math.abs(k - shown) < .001) return; if (shown < 0) room.setNight(0); shown = k; const A = reef.colors, B = reef.abyss;
  sky.color.lerpColors(A.sky, B.sky, k); sky.groundColor.lerpColors(A.ground, B.ground, k); sky.intensity = 1.7 - .35 * k; sun.color.lerpColors(A.sun, B.sun, k); sun.intensity = 2.5 - .5 * k; fog.color.lerpColors(A.fog, B.fog, k); (scene.background as THREE.Color).copy(A.back);
}
function nightfall(k: number) {
  if (Math.abs(k - shown) < .001) return; shown = k; const DAY = world.colors;
  sky.color.lerpColors(DAY.sky, DARK.sky, k); sky.groundColor.lerpColors(DAY.ground, DARK.ground, k); sky.intensity = 1.7 - 1.15 * k;
  sun.color.lerpColors(DAY.sun, DARK.sun, k); sun.intensity = 2.5 - 2.1 * k; fog.color.lerpColors(DAY.fog, DARK.fog, k); (scene.background as THREE.Color).lerpColors(DAY.back, DARK.back, k); world.setNight(k); room.setNight(k);
}
/** The view closes to a dot, the tank changes, and it opens again. */
function travelling(dt: number) {
  const before = travel; travel += dt; if (before < .55 && travel >= .55) { enter(travelTo, story.level); writeSave(story); }
  const open = travel < .55 ? 1 - travel / .5 : (travel - .65) / .6, r = Math.max(0, open) * 75; $('wipe').style.background = `radial-gradient(circle, transparent ${r}vmax, #0c1a24 ${r + .1}vmax)`;
  if (travel > 1.25) { travel = 0; $('wipe').style.background = 'none'; }
}
enter(story.level, false);
let seenShots = 0; const muzzle = new THREE.Vector3();
/** Runs once the camera is in place, because the crosshair is where the camera looks. */
function shooting(dt: number) {
  if (range.state === 'ready') { const w = Math.PI / 2 - follow.yaw, k = 1 - Math.exp(-3 * dt); follow.yaw += Math.atan2(Math.sin(w), Math.cos(w)) * k; follow.pitch += (.02 - follow.pitch) * k; } // turn towards the cave
  if (input.shots !== seenShots && !showdown.busy && range.state === 'on' && !range.aimed && showdown.aimedAt(cam, view)) showdown.start();
  else if (input.shots !== seenShots && !showdown.busy && range.active && range.shoot(cam, view, spare.tip.getWorldPosition(muzzle))) { spare.snap(); shrimp.kick(2.5); sound.play('snap'); fx.emit(muzzle, 4, true, 2); }
  seenShots = input.shots; range.update(dt, cam, view); if (range.active) showdown.update(dt, player.pos); else if (showdown.busy) showdown.reset(); const armed = range.active && !showdown.emptyHanded; spare.root.visible = armed; spare.update(dt, follow.pitch < 0 ? -follow.pitch : 0);
  $('aim').classList.toggle('on', armed); $('aim').classList.toggle('hot', !!range.aimed);
}
let acc = 0, deepness = 0;
function advance(dt: number) {
  input.poll(dt); if (menu.open) { menu.update(); player.ignorePresses(input); seenTalks = input.talks; seenPresses = input.presses; seenShots = input.shots; input.anyPress = false; return; }
  time.value += dt; room.update(dt); fx.update(dt);
  if (playing) here += dt; if (travel) travelling(dt);
  if (travel || peekTime > 0) { input.moveX = input.moveY = 0; input.jump = input.crouch = false; player.ignorePresses(input); }
  conversation(dt);
  if (world === home) { crab.calling = !story.met; crab.news = !story.thanked || story.night === 0 || story.night === 2 || (story.night === 3 && !story.pipe) || (story.flint === 3 && !story.told); crab.update(dt, player.pos); }
  else if (world === reef) { reef.update(dt); frog.news = !story.frog; frog.update(dt, player.pos); captain.news = !story.captain; captain.update(dt, player.pos); sheriff.news = story.range < 2; sheriff.busy = range.active; sheriff.update(dt, player.pos); }
  else { castle.update(dt); flint.news = story.flint < 3 || (story.rice === 2 && !story.deep); flint.update(dt, player.pos); chef.news = (story.rice === 0 && story.flint >= 2) || (story.rice === 1 && !pantry.missing.length); chef.update(dt, player.pos); pantry.update(); }
  if (!playing) { if (input.anyPress) start(true); input.anyPress = false; input.presses = 0; }
  else { acc += dt; while (acc >= STEP) { tick(); acc -= STEP; } }
  view.lerpVectors(player.prev, player.pos, playing ? acc / STEP : 1);
  shrimp.root.position.copy(view); shrimp.update(dt, player);
  chest.copy(view).y += 1; fx.placeShadow(chest, world.groundBelow(chest, 60));
  if (world === home) home.flakes.forEach((f, i) => { f.mesh.visible = story.met && !f.taken; f.mesh.rotation.y = time.value * 2 + i; f.mesh.position.y = f.base.y + Math.sin(time.value * 2 + i) * .15; });
  night.update(dt, view, follow.yaw); if (world === reef) sink(deepness += (reef.depth(view.y) - deepness) * (1 - Math.exp(-2.5 * dt))); else nightfall(world === home ? night.dark : 0); hud();
  follow.aim = input.aiming = range.active; if (playing) follow.update(dt, view, player, input, dialogue.open && !shouting ? npc().pos : null, npc().state === 'out');
  if (msgTimer > 0 && (msgTimer -= dt) <= 0) $('msg').style.opacity = '0';
  // Title shot from the desk, then a swoop into the bowl
  intro = playing ? Math.min(1, intro + dt / 1.6) : 0; const k = intro * intro * (3 - 2 * intro);
  const far = Math.max(1, 1.05 / cam.aspect); const big = world === reef ? 1.75 : 1; lookOut.y = 40 / big; outside.set(Math.sin(time.value * .12) * 14, 38 * big, 104 * far * big);
  cam.position.lerpVectors(outside, follow.pos, k); look.lerpVectors(lookOut, follow.focus, k);
  if (shouting) show(gapTo.copy(flint.pos).setY(flint.pos.y + 1.2), look.clone().set(flint.pos.x - 4, flint.pos.y - 1, flint.pos.z + 11), .1);
  peek += ((peekTime > 0 ? 1 : 0) - peek) * (1 - Math.exp(-5 * dt)); if (peekTime > 0) peekTime -= dt; if (peek > .002) { cam.position.lerp(peekFrom, peek); look.lerp(peekAt, peek); }
  cam.lookAt(look);
  world.seeThrough.update(dt, cam, view, playing); if (world === reef) shooting(dt);
  world.setInside(k); fog.near = 230 + (world.reach[0] - 230) * k; fog.far = 700 + (world.reach[1] - 700) * k; shrimp.root.visible = k < 1 || follow.dist > 1.6;
}
let last = performance.now();
let manual = false;
renderer.setAnimationLoop(() => { const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; if (!manual) advance(dt); post.render(scene, cam); });

if (import.meta.env.DEV) Object.assign(window, { game: { menu, showdown, sheriff, range, RANGE, stetson, frog, captain, castle, reef, renderer, flint, chef, pantry, hat, enter, night, crab, dialogue, story, canTalk, THREE, player, world: home, follow, input, T, start, shrimp, cam, tick, advance, STEP, got: () => got, manual: (v: boolean) => { manual = v; }, draw: () => post.render(scene, cam) } });
