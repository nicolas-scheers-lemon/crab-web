import * as THREE from 'three';
import './toonlight';
import { World, time } from './world';
import { Castle } from './castle';
import { HOLE, Reef } from './reef';
import { Hotel } from './hotel';
import { STARS, Stay } from './stay';
import { INVITATION } from './staff';
import { Thanks } from './thanks';
import { deerstalker, tiara, type Guest } from './guests';
import { CAPTAIN, CAPTAIN_HELLO, Captain, captainChat } from './captain';
import { LOOK_DONE, LOOK_START, Lookout, bicorn, lookHint } from './lookout';
import { ICE, QUIPS, RIDE_AGAIN, RIDE_DONE, RIDE_START, Ride, rideFailed, showerCap } from './ride';
import { MATE, Mate, Orders, bandana, mateAgain, mateChat, mateHello, mateLoses, mateScore, mateWins, orderText } from './crew';
import { Claw, DRAWS, SHERIFF, Sheriff, againLines, cowboyHat, deputyLines, duelLines, helloLines, lostLines, moreLines, wonLines } from './sheriff';
import { JAILED, SNIPS, Snips, TAUNTS, WANTED, blackHat, potLines, rematchLines, snipsAgain, snipsHello, snipsLoses, snipsWins } from './snips';
import { RANGE, Range } from './range';
import { Showdown } from './showdown';
import { Menu } from './menu';
import { BUTTER, LOBSTER, LOBSTER_HELLO, SOAK, TUB, lobsterChat } from './lobster';
import { FROG, FROG_HELLO, Frog, KEYS_DONE, KEYS_START, keysHint, reneeChat } from './frog';
import { CAUGHT, HAROLD, PLACES, SLIPS, Thief, haroldChat } from './thief';
import type { Hose, Tank } from './tank';
import { Room } from './room';
import { Player } from './player';
import { Shrimp } from './shrimp';
import { FollowCamera } from './camera';
import { Input } from './input';
import { Fx } from './fx';
import { BALL_SONG, HOTEL_SONG, Music, NIGHT_SONG, OUTLAW_SONG, SAILOR_SONG, SHOWDOWN_SONG } from './music';
import { Sound } from './audio';
import { Post } from './post';
import { makeTuningPanel, T } from './tuning';
import { Crab, FLINT_LOOK } from './crab';
import { DEEP_INVITE, FLINT, INVITE, LANDED, NEWS_FROM_FLINT, RESCUED, SHOUT, flintChat } from './flint';
import { CHEF, Chef, RICE_COOK, RICE_START, chefHat, riceChat, riceHint, waitingLines } from './chef';
import { FOODS, Pantry } from './pantry';
import { Dialogue, type Option } from './dialogue';
import { NAME, NIGHT_DONE, NIGHT_START, REUNION, chatLines, hidingLines, nightLines } from './clay';
import { Night } from './night';
import { clearSave, loadSave, writeSave, type Story } from './save';
import { ASK, TITLES, clock, timeLines, type Quest } from './replay';

const $ = (id: string) => document.getElementById(id)!;
const canvas = $('game') as HTMLCanvasElement;
let letter = 0; // each word stays whole when the title wraps
for (const [id, words] of [['title', 'A CRUSTACEAN’S LIFE'], ['thanks', 'THANK YOU FOR PLAYING']]) $(id).querySelector('h1')!.innerHTML = words.split(' ').map(w => `<span class="word">${[...w].map(c => `<span style="animation-delay:${letter++ * -.23}s">${c}</span>`).join('')}</span>`).join(' ');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false }); renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x5a4654); const fog = new THREE.Fog(0x7fcc42, 25, 120); scene.fog = fog;
const cam = new THREE.PerspectiveCamera(55, 1, .15, 900);
const sky = new THREE.HemisphereLight(0xeaffd0, 0x7a6550, 1.7); scene.add(sky);
const sun = new THREE.DirectionalLight(0xfff0dc, 2.5); sun.position.set(34, 90, 14); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -42, right: 42, top: 42, bottom: -42, near: 20, far: 150 }); sun.shadow.bias = -.0008; sun.shadow.normalBias = .06; scene.add(sun, sun.target);

const home = new World(), castle = new Castle(), reef = new Reef(), hotel = new Hotel(), room = new Room(), player = new Player(home), shrimp = new Shrimp(), follow = new FollowCamera(home), fx = new Fx(), sound = new Sound(), music = new Music(), input = new Input(canvas), post = new Post(renderer), thanks = new Thanks();
let world: Tank = home; // the tank the shrimp is in
const potAt = (d: number) => home.pot.base.clone().addScaledVector(home.pot.dir, d);
const crab = new Crab(home, potAt(1.9), potAt(12.5)), flint = new Crab(castle, castle.flintTop.clone().setY(38), castle.flintTop.clone(), FLINT_LOOK), chef = new Chef(castle, 15.2, 7.2, 13.2, 9.2), dialogue = new Dialogue(() => sound.play('voice'));
scene.add(home.group, castle.group, reef.group, hotel.group, room.group, shrimp.root, fx.group, crab.root, flint.root); const frog = new Frog(reef, -33, 45, 15); const captain = new Captain(reef.deck, 6.5, 7.4, 0); const sheriff = new Sheriff(reef, 11.5, -6.6), range = new Range(reef), spare = new Claw(0xffa02e), showdown = new Showdown(sheriff, spare, reef), thief = new Thief(reef), snips = new Snips(reef, 11.5, 6.8), lookout = new Lookout(reef.stair), ride = new Ride(reef.lobster), mate = new Mate(reef.deck), orders = new Orders(reef.deck); reef.group.add(lookout.group, ride.group, mate.root, orders.group, snips.root, thief.root, showdown.group, frog.root, captain.root, sheriff.root, range.group); const pantry = new Pantry(), hat = chefHat(); castle.group.add(chef.root, pantry.group); shrimp.wear(hat); const stetson = cowboyHat(); shrimp.wear(stetson); const villain = blackHat(); shrimp.wear(villain); const cap = showerCap(), captainHat = bicorn(), scarf = bandana(); scarf.position.set(0, 1.98, .02); const sleuth = deerstalker(), crown = tiara(); sleuth.position.set(0, 1.98, .02); sleuth.scale.setScalar(1.05); crown.position.set(0, 1.98, .06); for (const h of [cap, captainHat, scarf, sleuth, crown]) shrimp.wear(h); shrimp.wear(spare.root); spare.root.visible = false;
follow.reset(player);
const newGame = () => { clearSave(); location.reload(); }, tuning = new URLSearchParams(location.search).has('tune'); // the tuning panel is only for whoever adds ?tune to the address
const menu = new Menu(sound, newGame, open => { input.blocked = open; input.release(); if (!open && playing) try { Promise.resolve(canvas.requestPointerLock?.()).catch(() => {}); } catch { /* a click in the game does it too */ } });
// Esc frees the mouse without telling the page which key it was
document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement && playing && gui._hidden) menu.show(); });
const gui = makeTuningPanel(newGame, () => {
  if (!story.thanked) return say('meet Clay first'); if (dialogue.open) return; if (run) stopRun();
  night.reset(); save(); gui.hide(); say('go and see Clay');
}, () => { story.pipe = true; home.hose.setOpen(true); save(); gui.hide(); say('the green hose is open'); }, () => {
  story.pipe = story.deep = true; home.hose.setOpen(true); castle.deepHose.setOpen(true); save(); gui.hide(); say(world === castle ? 'the yellow hose is open' : 'the yellow hose in Flint\'s tank is open');
}, () => { story.pipe = story.deep = true; story.hotel = 1; home.hose.setOpen(true); castle.deepHose.setOpen(true); reef.grandHose.setOpen(true); save(); gui.hide(); say('the pink hose in the big tank is open'); });
/** A finished quest being played again. `keep` is what the story said before, and that is what gets saved. */
let run: { quest: Quest; time: number; keep: Partial<Story> } | null = null, result: { text: string; best: boolean; left: number } | null = null;
const real = () => run ? { ...story, ...run.keep } : story, save = () => writeSave(real());
const story = loadSave(); if (story.track !== 2) { story.track = 2; delete story.times.tub; } // the slide outside the tank takes longer than the first one did
const night = new Night(home, story); scene.add(night.group);
if (story.met) { $('title-hint').textContent = 'press space, click, or (A) to continue'; $('title-new').hidden = false; $('title-new').onclick = () => menu.show(true); }
let playing = false, intro = 0, got = 0, msgTimer = 0;
const points = (best: number) => range.score > best ? `points ${range.score} · new best!` : `points ${range.score} · best ${best}`;
const hud = () => {
  const line = world === hotel ? stay.hud : ride.active ? (ride.state === 'go' ? `ice ${ride.ice}/${ICE} · water ${ride.water}%` : 'the hot tub') : orders.active ? `orders ${orders.score}${story.orders < 2 ? `/${T.orderPoints}` : orders.score > story.ordersBest ? ' · new best!' : ` · best ${story.ordersBest}`} · mistakes ${orders.misses}/3` : lookout.on ? `jellyfish ${lookout.n}/${lookout.total}${lookout.n === lookout.total ? ' · ring the bell!' : ''}` : range.active && range.level === 2 ? (story.snips < 2 ? `points ${range.score}/${T.snipsPoints}` : points(story.snipsBest)) : range.active ? (story.range < 2 ? `points ${range.score}/${T.snapPoints}` : points(story.best)) : world === reef && story.keys === 1 ? `Harold is ${PLACES[thief.grabs]} · grabs ${thief.grabs}/3` : world === reef && story.keys === 2 ? 'bring the keys to the frog' : world === reef && story.look === 2 ? 'tell Captain Olive what you saw' : world === reef ? (player.pos.y > 34 ? 'the shallows' : 'the deep') : world === castle ? [story.flint < 2 && `air taps ${castle.on}/${castle.taps.length}`, story.rice === 1 && `ingredients ${pantry.found}/${FOODS.length}`].filter(Boolean).join(' · ') || 'Flint\'s castle' : story.night && run?.quest !== 'pieces' ? `glow bulbs ${night.lit}/${night.total}` : story.met ? `shell pieces ${got}/${home.flakes.length}` : 'someone is in the pot...'; if ($('hud-text').textContent !== line) $('hud-text').textContent = line;
  const best = run && story.times[run.quest], timer = run ? `time ${clock(run.time)} · ${best === undefined ? 'no best yet' : `best ${clock(best!)}`}` : result ? result.text : ''; if ($('hud-time').textContent !== timer) $('hud-time').textContent = timer; $('hud-time').classList.toggle('best', !run && !!result?.best);
  $('spark').style.width = `${(range.active ? range.left : night.spark / T.sparkSeconds) * 100}%`; $('spark-box').style.opacity = range.active || (story.night === 1 && world === home) ? '1' : '0';
};
if (story.pieces.length || story.out) story.met = true; // saves from before the pieces waited for Clay
home.flakes.forEach((f, i) => { if (story.pieces.includes(i)) { f.taken = true; f.mesh.visible = false; got++; } }); hud();
if (story.out) crab.startOutside();
reef.grandHose.setOpen(!!story.hotel); home.hose.setOpen(story.pipe); castle.deepHose.setOpen(story.deep); story.taps.forEach(i => castle.turnOn(i, true));
story.food.forEach(i => { pantry.items[i].taken = true; }); pantry.wanted = story.rice === 1; chef.serve(story.rice === 2);
if (story.keys === 1) thief.begin(story.grabs); else if (story.keys > 1) thief.retire(true); if (story.keys === 3) reef.twingo.start(true);
/** 0 is no hat, 1 the chef's, 2 the cowboy hat, 3 the black one, 4 the shower cap, 5 the captain's, 6 the bandana, 7 the detective's, 8 the tiara. */
const wear = (n: number) => { story.hat = n; hat.visible = n === 1; stetson.visible = n === 2; villain.visible = n === 3; cap.visible = n === 4; captainHat.visible = n === 5; scarf.visible = n === 6; sleuth.visible = n === 7; crown.visible = n === 8; }; if (story.look === 1) lookout.begin(); wear(story.hat);
if (story.flint >= 2) flint.settle(castle.flintDown); else flint.roam = .6; flint.startOutside();
type Level = 1 | 2 | 3 | 4;
// Each way through a hose, and where the camera looks from when the shrimp comes back out of it
const HOSES: { from: Level; to: Level; hose: Hose; yaw: number }[] = [
  { from: 1, to: 2, hose: home.hose, yaw: Math.atan2(-14, -2.5) }, { from: 2, to: 1, hose: castle.hose, yaw: castle.spawnYaw - Math.PI },
  { from: 2, to: 3, hose: castle.deepHose, yaw: 1.35 - Math.PI }, { from: 3, to: 2, hose: reef.hose, yaw: reef.spawnYaw - Math.PI },
  { from: 3, to: 4, hose: reef.grandHose, yaw: reef.spawnYaw - Math.PI }, { from: 4, to: 3, hose: hotel.hose, yaw: hotel.spawnYaw - Math.PI }];
/** The end of the ball, whichever way you leave it. */
function goodbye() { $('msg').style.opacity = '0'; msgTimer = 0; thanks.open(); }
/** Switches tank. The shrimp comes out of the hose that leads back to `via`, or starts at the usual spot. */
function enter(level: Level, via: Level | boolean) {
  if (world === hotel) { if (stay.ball) goodbye(); stay.leave(); } world = [home, castle, reef, hotel][level - 1]; player.world = follow.world = world; story.level = level; here = 0;
  home.group.visible = crab.root.visible = night.group.visible = level === 1; castle.group.visible = flint.root.visible = level === 2; reef.group.visible = level === 3; hotel.group.visible = level === 4;
  // The big tank stands in a bigger room, and needs shadows that cover all of it
  const big = level >= 3, half = big ? 74 : 42, size = big ? 4096 : 2048; room.group.scale.setScalar(big ? 1.5 : 1); room.group.rotation.y = level === 2 ? Math.PI * .5 : 0; room.group.position.y = big ? 1.8 : level === 2 ? .3 : 0;
  sun.position.set(34, big ? 118 : 90, level === 4 ? 62 : 14); // the hotel has its front to the light
  sun.target.position.y = big ? 28 : 0; sun.target.updateMatrixWorld(); Object.assign(sun.shadow.camera, { left: -half, right: half, top: half, bottom: -half, far: big ? 190 : 150 }); sun.shadow.camera.updateProjectionMatrix();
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
  if (thanks.on && code !== 'Escape' && code !== 'KeyM') return;
  if (code === 'Escape') { if (menu.open) menu.close(); else menu.show(); }
  if (code === 'KeyT' && tuning) { if (gui._hidden) { gui.show(); document.exitPointerLock?.(); } else gui.hide(); }
  if (code === 'KeyH') $('help').classList.toggle('on');
  if (code === 'KeyM') { sound.muted = !sound.muted; say(sound.muted ? 'sound off' : 'sound on'); }
  if (code === 'KeyC' && playing) { const mine = [0, real().rice === 2 ? 1 : 0, story.range === 2 ? 2 : 0, story.snips === 2 ? 3 : 0, real().ride === 2 ? 4 : 0, real().look === 3 ? 5 : 0, story.orders === 2 ? 6 : 0, real().case === 2 ? 7 : 0, story.dame === 2 ? 8 : 0].filter((n, i) => !i || n); wear(mine[(mine.indexOf(story.hat) + 1) % mine.length]); save(); }
  if (code === 'KeyR' && range.active) { range.stop(); say('round stopped'); }
  else if (code === 'KeyR' && world === hotel && stay.on) stay.stop('stopped');
  else if (code === 'KeyR' && orders.active) { orders.stop(); say('back in harbour'); }
  else if (code === 'KeyR' && ride.active) { if (run) stopRun(); else { leaveTub(); say('ride stopped'); } }
  else if (code === 'KeyR' && playing && !dialogue.open) { player.respawn(); follow.reset(player); }
};

let here = 0, shown = -1, travel = 0, travelTo: Level = 1, peek = 0, peekTime = 0, shouting = false; const peekFrom = new THREE.Vector3(), peekAt = new THREE.Vector3();
/** Briefly shows something elsewhere in the tank. */
function show(at: THREE.Vector3, from: THREE.Vector3, seconds: number) { peekAt.copy(at); peekFrom.copy(from); peekTime = seconds; }
const STEP = 1 / 120, view = new THREE.Vector3(), chest = new THREE.Vector3();
const outside = new THREE.Vector3(), look = new THREE.Vector3(), lookOut = new THREE.Vector3(0, 40, 0);
function tick() {
  if (ride.active) { player.pos.copy(ride.seat); player.prev.copy(ride.seat); player.vel.set(0, 0, 0); player.yaw = ride.yaw; player.ignorePresses(input); return; }
  player.step(STEP, input, follow.yaw);
  for (const e of player.events) {
    sound.play(e); if (e === 'bounce' && world === hotel) stay.bounced(player.pos);
    if (e === 'land') { shrimp.kick(-Math.min(9, 2 + player.landSpeed * .35)); fx.emit(player.pos, 7, false); }
    else if (e === 'skid') fx.emit(player.pos, 6, false);
    else { shrimp.kick(5); fx.emit(player.pos, e === 'flutter' ? 10 : 8, true); }
  }
  player.events.length = 0;
  if (player.move === 'flutter' && !world.lift(player.pos) && Math.random() < .12) fx.emit(player.pos, 1, true, 1);
  if (world === castle) { flint.push(player.pos); chef.push(player.pos); } else if (world === home) crab.push(player.pos);
  for (const h of HOSES) if (h.from === story.level && h.hose.check(player.pos) && !travel && !dialogue.open) { travel = .001; travelTo = h.to; sound.play('hose'); }
  if (world === reef) { frog.push(player.pos); sheriff.push(player.pos); snips.push(player.pos); lobster.push(player.pos); const wet = lobster.soaking(player.pos); if (wet !== soaked) { soaked = wet; if (wet) { sound.play('splash'); fx.emit(player.pos.clone().setY(player.pos.y + 1.6), 16, true, 5); } } if (range.active) { range.hold(player.pos, STEP); const w = follow.yaw + Math.PI - player.yaw; player.yaw += Math.atan2(Math.sin(w), Math.cos(w)) * .15; } mate.push(player.pos); if (orders.active) player.yaw = orders.hold(player.pos, STEP); lookout.step(chest.copy(player.pos).setY(player.pos.y + 1), player.grounded, dialogue.open || !!travel || orders.active || range.active); return captain.push(player.pos); }
  if (world === hotel) return stay.push(player.pos);
  chest.copy(player.pos).y += 1;
  if (world === castle) {
    const k = pantry.touch(chest); if (k >= 0) {
      story.food.push(k); save(); sound.play('flake'); fx.emit(pantry.items[k].base, 14, true); say(`you found the ${FOODS[k]}!`);
      if (!pantry.missing.length) { sound.play('done'); say('that\'s everything! back to the chef'); }
    }
    const i = story.flint ? castle.touch(chest) : -1; if (i < 0) return;
    const c = castle.columns[i]; story.taps.push(i); save(); sound.play('tap'); fx.emit(castle.taps[i].at, 14, true); say(['bubbles beside the castle wall!', 'bubbles up on the castle roof!', 'bubbles all the way to the top!'][i]);
    show(new THREE.Vector3(c.x, (c.y + c.top) / 2 - 1, c.z), new THREE.Vector3(c.x - 9, c.y + 7, Math.min(18, c.z + 17)), 2.4); return;
  }
  if (!dialogue.open) night.step(STEP, chest);
  for (const e of night.events) {
    if (e === 'lit') { sound.chime(night.lit * 2); fx.emit(chest, 14, true); save(); if (story.night === 1 && night.lit === 1) say('fresh spark! on to the next'); }
    else if (e === 'all') { sound.play('done'); say('every bulb is glowing. go and see Clay'); save(); }
    else { sound.play(e); if (e === 'out') say('the spark went out. touch a glowing bulb'); }
  }
  night.events.length = 0;
  if (story.met) for (const f of home.flakes) if (!f.taken && f.mesh.position.distanceToSquared(chest) < 2.4) {
    f.taken = true; f.mesh.visible = false; got++; hud(); story.pieces.push(home.flakes.indexOf(f)); save(); fx.emit(f.base, 12, true); sound.play('flake');
    if (got === home.flakes.length) { sound.play('done'); say('that\'s every piece! back to the pot'); }
  }
}

crab.onPiece = i => { sound.chime(i); fx.emit(crab.root.position.clone().setY(crab.pos.y + 1.6), 4, true); };
crab.onState = s => { if (s === 'out') { story.out = true; save(); sound.play('done'); } };
frog.onHop = near => { if (near && Math.random() < .35) sound.play('ribbit'); };
flint.onState = s => { if (s === 'out') { sound.play('land'); fx.emit(flint.pos, 12, false); } };
const lobster = reef.lobster; let lobsterTalks = 0, soaked = false;
/** What the game knows about whoever is nearest. */ interface Someone { pos: THREE.Vector3; state: string }
let speaker: Sheriff | Snips | Mate | Someone | null = null; // whoever is talking keeps the camera, also when somebody else is nearer
const gang = () => [sheriff, captain, mate, ...snips.where === 'away' ? [] : [snips]].reduce((a, b) => player.pos.distanceTo(b.pos) < player.pos.distanceTo(a.pos) ? b : a);
const npc = (): Someone => speaker ?? (world === hotel ? stay.who() : null) ?? (world === home ? crab : world === reef ? (player.pos.y > 34 ? frog : thief.state === 'out' && player.pos.distanceTo(thief.pos) < 5 ? thief : player.pos.distanceTo(lobster.pos) < 9 ? lobster : gang()) : !shouting && player.pos.distanceTo(chef.pos) < 7 && player.pos.distanceTo(chef.pos) < player.pos.distanceTo(flint.pos) ? chef : flint);
let seenTalks = 0, seenPresses = 0; const gapTo = new THREE.Vector3();
function canTalk() {
  if (!playing || dialogue.open || range.active || ride.active || orders.active || (world === hotel && stay.on) || travel || peekTime > 0 || !player.grounded) return false;
  if (world !== home) { const who = npc(); gapTo.subVectors(player.pos, who.pos); return who.state === 'out' && Math.abs(gapTo.y) < 2.5 && Math.hypot(gapTo.x, gapTo.z) < (world === hotel ? stay.reach(who as Guest) : who === lobster ? 7 : 4.5); } // from outside the tub too
  if (crab.state === 'emerging' || crab.state === 'rebuilding' || (crab.state === 'hiding' && got === home.flakes.length)) return false;
  gapTo.subVectors(player.pos, crab.pos); const y = Math.abs(gapTo.y); gapTo.y = 0; const d = gapTo.length();
  // While hiding, Clay can only be reached through the mouth of the pot.
  return y < 2.5 && (crab.state === 'out' ? d < 4.5 : d < 9 && gapTo.dot(home.pot.dir) > d * .7);
}
function talkFlint() {
  let lines: string[], done = () => {}, options: Option[] = []; shouting = story.flint === 0;
  if (story.flint === 0) { lines = SHOUT; done = () => { story.flint = 1; shouting = false; firstTry('taps'); }; }
  else if (story.flint === 1 && run?.quest === 'taps') { lines = finish('taps'); done = () => { flint.roam = 2.6; flint.glideTo(castle.flintDown); sound.play('flutter'); }; }
  else if (story.flint === 1) { finish('taps'); lines = RESCUED; done = () => { story.flint = 2; story.talks = 0; flint.roam = 2.6; flint.glideTo(castle.flintDown); sound.play('flutter'); say('follow Flint down!'); }; }
  else if (story.flint === 2) { lines = LANDED; done = () => { story.flint = 3; sound.play('done'); }; }
  else if (story.rice === 2 && !story.deep) { lines = DEEP_INVITE; done = () => { story.deep = true; castle.deepHose.setOpen(true); sound.play('lamp'); say('the yellow hose is open'); show(new THREE.Vector3(-13, 2.5, 14), new THREE.Vector3(-6, 7, 0), 2.4); }; }
  else [lines, options] = offer(flintChat(story.talks++), ASK.flint, 'taps');
  flint.talking = true; dialogue.start(FLINT, lines, () => { flint.talking = false; done(); save(); }, options, options.length - 1);
}
let chefTalks = 0;
function talkChef() {
  let lines: string[], done = () => {}, options: Option[] = [];
  if (story.rice === 0 && story.flint < 2) lines = waitingLines(chefTalks++);
  else if (story.rice === 0) { lines = RICE_START; done = () => { story.rice = 1; firstTry('rice'); pantry.wanted = true; sound.play('lamp'); say('find five ingredients around the castle'); }; }
  else if (story.rice === 1 && pantry.missing.length) lines = riceHint(pantry.missing, chefTalks++);
  else if (story.rice === 1 && run?.quest === 'rice') { lines = [RICE_COOK[0], ...finish('rice')]; done = () => { chef.cook(); shrimp.kick(6); sound.play('sizzle'); sound.play('done'); fx.emit(chef.wokTop, 24, true); }; }
  else if (story.rice === 1) { finish('rice'); lines = RICE_COOK; done = () => { story.rice = 2; wear(1); chefTalks = 0; pantry.wanted = false; chef.cook(); shrimp.kick(6); sound.play('sizzle'); sound.play('done'); fx.emit(chef.wokTop, 24, true); say('fried rice! and a chef\'s hat of your own (C changes hats)'); }; }
  else [lines, options] = offer(riceChat(chefTalks++), ASK.chef, 'rice');
  chef.talking = true; dialogue.start(CHEF, lines, () => { chef.talking = false; done(); save(); }, options, options.length - 1);
}
let frogTalks = 0, captainTalks = 0;
let captainNote: string[] = [];
function talkCaptain() {
  let lines: string[], done = () => {}, options: Option[] = [];
  if (!story.captain) { lines = CAPTAIN_HELLO; done = () => { story.captain = true; }; }
  else if (captainNote.length) { lines = captainNote; captainNote = []; }
  else if (story.look === 0) { lines = LOOK_START; done = () => { story.look = 1; captainTalks = 0; firstTry('race'); startRace(); }; }
  else if (story.look === 1) lines = lookHint(captainTalks++);
  else if (story.look === 2) { lines = LOOK_DONE; done = () => { story.look = 3; captainTalks = 0; wear(5); shrimp.kick(6); sound.play('done'); fx.emit(player.pos.clone().setY(player.pos.y + 2.4), 20, true); say('lookout first class! and a captain\'s hat of your own (C changes hats)'); }; }
  else [lines, options] = offer(captainChat(captainTalks++), ASK.captain, 'race');
  captain.talking = true; dialogue.start(CAPTAIN, lines, () => { captain.talking = false; done(); save(); }, options, options.length - 1);
}
// ---- The Grand Hotel ----
const stay: Stay = new Stay(hotel, { story, player, follow, say: s => say(s), sound: s => sound.play(s), chime: n => sound.chime(n), puff: (at, n, color) => fx.emit(at, n, true, 5, color), save: () => save(), kick: n => shrimp.kick(n), wear: n => wear(n), show: (a, b, s) => show(a, b, s),
  talk: (name, lines, done, options, at) => dialogue.start(name, lines, done, options, at), blink: then => { travel = .001; reset = then; }, goodbye: () => goodbye(), run: () => run, stopRun: () => stopRun(), finish: q => finish(q), first: q => firstTry(q), offer: (chat, ask, q) => offer(chat, ask, q), notNow: { label: 'Not now', pick: () => {} } });
hotel.group.add(stay.group); stay.resume();
/** After two quests in the big tank, a card arrives. */
function invitation() {
  if (story.hotel || !playing || here < 2.5 || dialogue.open || travel || peekTime > 0 || run || range.active || ride.active || orders.active || lookout.on || !player.grounded || [story.keys === 3, story.look === 3, story.ride === 2, story.orders === 2, story.range === 2, story.snips === 2].filter(Boolean).length < 2) return;
  speaker = { pos: player.pos.clone().add(new THREE.Vector3(Math.sin(player.yaw), 0, Math.cos(player.yaw))), state: 'card' }; sound.play('bell');
  dialogue.start('A card', INVITATION, () => { speaker = null; story.hotel = 1; reef.grandHose.setOpen(true); save(); sound.play('lamp'); say('the pink hose is open'); const h = reef.grandHose; show(h.base.clone().addScaledVector(h.dir, 5), h.base.clone().addScaledVector(h.dir, 22).add(new THREE.Vector3(8, 6, 0)), 2.8); });
}
// ---- The jellyfish race ----
function startRace() { lookout.begin(); sound.play('bell'); say('bounce on every jellyfish, then ring the bell!'); const a = reef.stair[0].at; show(new THREE.Vector3(18, 26, 21), new THREE.Vector3(a.x + 30, 22, a.z - 28), 3); }
reef.onJelly = j => lookout.bounced(j);
lookout.onJelly = (n, at) => { sound.chime(n * 1.5); fx.emit(at, 18, true, 6); };
lookout.onFall = () => { sound.play('out'); say('you touched the ground! back to the first jellyfish'); };
lookout.onBell = () => {
  sound.play('bell'); fx.emit(player.pos.clone().setY(player.pos.y + 1), 14, true, 4); if (!lookout.on) return; if (lookout.n < lookout.total) return say('the bell only counts after every jellyfish');
  if (run?.quest === 'race') { captainNote = finish('race'); say(result!.best ? 'ding ding! a new best time' : 'ding ding!'); } else { finish('race'); lookout.end(); story.look = 2; say('ding ding! now tell Captain Olive'); } sound.play('done'); save();
};
// ---- The hot tub ride ----
/** The view closes, and when it opens you are both in the tub. */
function startRide() { travel = .001; sound.play('hose'); reset = () => { lobster.talking = false; ride.start(input); sound.play('splash'); say('steer left and right, faster and slower, jump to hop'); }; }
function leaveTub() { ride.stop(); const at = lobster.root.localToWorld(new THREE.Vector3(1.2, .6, 5.6)); player.place(at, Math.atan2(TUB.x - at.x, TUB.z - at.z)); follow.reset(player); }
ride.onHit = at => { sound.play('splash'); sound.play('quack'); shrimp.kick(7); fx.emit(at.clone().setY(at.y + 2), 24, false, 9, 0x9af2ff, 1); say(ride.water ? 'splash! mind the ducks' : 'the tub is empty!'); };
ride.onIce = at => { sound.play('ice'); fx.emit(at, 10, false, 4, 0xe6fbff); }; ride.onHop = () => sound.play('jump'); ride.onQuip = n => say(QUIPS[n]);
ride.onEnd = why => {
  const again = run?.quest === 'tub', first = story.ride === 1 && !again, ice = ride.ice; if (again) run!.time = ride.time; else if (story.clocks.tub !== undefined) story.clocks.tub = ride.time; leaveTub(); sound.play('splash'); const more: Option[] = [{ label: 'Try again', pick: startRide }, notNow]; let lines: string[], done = () => {}, options: Option[] = [];
  if (why !== 'ok') { lines = rideFailed(why, ice); options = again ? [] : more; if (again) { putBack(true); lines[lines.length - 1] = 'That one does not count. We shall say no more about it.'; } }
  else if (first) { finish('tub'); lines = RIDE_DONE; done = () => { story.ride = 2; lobsterTalks = 0; wear(4); shrimp.kick(6); sound.play('done'); fx.emit(player.pos.clone().setY(player.pos.y + 2.4), 20, true); say('dinner is cancelled! and a shower cap of your own (C changes hats)'); }; }
  else lines = finish('tub');
  lobster.talking = true; dialogue.start(LOBSTER, lines, () => { lobster.talking = false; done(); save(); }, options);
};
// ---- Eight arms, one wheel ----
let mateTalks = 0;
function mateSays(lines: string[], done: () => void, options: Option[] = []) { speaker = mate; mate.talking = true; sound.play('squawk'); dialogue.start(MATE, lines, () => { speaker = null; mate.talking = false; done(); save(); }, options, 0); }
function talkMate() {
  const go = () => { story.orders = Math.max(1, story.orders) as 1 | 2; player.place(orders.spot(new THREE.Vector3()), player.yaw); orders.start(input); sound.play('bell'); say('left, right, down, jump. R to stop'); };
  if (story.orders === 2) return mateSays([...mateChat(mateTalks++), ASK.mate], () => {}, [{ label: `Set sail · best ${story.ordersBest} orders`, pick: go }, notNow]);
  mateSays(story.orders ? mateAgain(T.orderPoints) : mateHello(T.orderPoints), go);
}
orders.onOrder = () => { mate.squawk(); sound.play('squawk'); }; orders.onGood = o => { sound.chime(Math.min(12, orders.score * .5)); if (o === 'port' || o === 'starboard') sound.play('creak'); if (orders.score === (story.orders < 2 ? T.orderPoints : 0)) say('land ho! keep going'); };
orders.onBad = o => { sound.play(o === 'jump' || o === 'duck' ? 'clang' : 'oops'); shrimp.kick(-9); fx.emit(player.pos.clone().setY(player.pos.y + 1.5), 14, true, 5); };
orders.onEnd = () => {
  const n = orders.score, old = story.ordersBest, won = story.orders < 2 && n >= T.orderPoints, first = story.orders < 2; story.ordersBest = Math.max(old, n); if (won) story.orders = 2; save();
  mateSays(won ? mateWins(n) : first ? mateLoses(n, T.orderPoints) : mateScore(n, old), () => { if (won) { mateTalks = 0; wear(6); shrimp.kick(6); sound.play('done'); fx.emit(player.pos.clone().setY(player.pos.y + 2.4), 20, true); say('welcome to the crew! and a bandana of your own (C changes hats)'); } });
};
// ---- Playing finished quests again ----
/** Starts the silent clock of a first try, so there is a time to beat later. */
const firstTry = (q: Quest) => { story.clocks[q] = 0; };
/** How each quest is set up again, and put back as the story left it. */
const AGAIN: Record<Quest, { keep: (keyof Story)[]; begin: () => void; tidy: (stopped: boolean) => void }> = {
  pieces: { keep: ['pieces', 'out'], begin: () => { story.pieces = []; got = 0; for (const f of home.flakes) f.taken = false; crab.hide(); say('find the ten shell pieces'); },
    tidy: stopped => { got = home.flakes.length; for (const f of home.flakes) f.taken = true; if (stopped) crab.startOutside(); } },
  night: { keep: ['night', 'bulbs'], begin: () => { night.reset(); night.start(); sound.play('lamp'); say('light the bulbs before your spark fades'); }, tidy: () => { night.spark = 0; for (const b of night.bulbs) b.lit = true; } },
  taps: { keep: ['taps', 'flint'], begin: () => { story.taps = []; story.flint = 1; castle.taps.forEach((_, i) => castle.turnOff(i)); flint.roam = .6; flint.settle(castle.flintTop.clone()); flint.startOutside(); say('three taps, and Flint is at the top'); },
    tidy: stopped => { castle.taps.forEach((tap, i) => { if (!tap.on) castle.turnOn(i, stopped); }); if (stopped) { flint.settle(castle.flintDown); flint.startOutside(); flint.roam = 2.6; } } },
  rice: { keep: ['rice', 'food'], begin: () => { story.food = []; story.rice = 1; pantry.items.forEach(f => { f.taken = false; }); pantry.wanted = true; chef.serve(false); sound.play('lamp'); say('find five ingredients around the castle'); },
    tidy: stopped => { pantry.items.forEach(f => { f.taken = true; }); pantry.wanted = false; if (stopped) chef.serve(true); } },
  keys: { keep: ['keys', 'grabs'], begin: () => { story.keys = 1; story.grabs = 0; reef.twingo.stop(); thief.begin(0); sound.play('jingle'); say('catch Harold!'); spy(2.2); }, tidy: stopped => { if (stopped) { thief.retire(true); reef.twingo.start(true); } } },
  race: { keep: ['look'], begin: startRace, tidy: () => lookout.end() },
  tub: { keep: ['ride'], begin: () => { ride.start(input); sound.play('splash'); }, tidy: stopped => { if (stopped && ride.active) leaveTub(); } }, ...stay.again,
};
let reset: (() => void) | null = null; // runs while the view is closed
function replay(quest: Quest) {
  travel = .001; sound.play('hose'); reset = () => { run = { quest, time: 0, keep: Object.fromEntries(AGAIN[quest].keep.map(k => [k, story[k]])) }; result = null; AGAIN[quest].begin(); };
}
function putBack(stopped: boolean) { if (!run) return; const { quest, keep } = run; run = null; Object.assign(story, keep); AGAIN[quest].tidy(stopped); }
function stopRun() { putBack(true); say('timed run stopped'); save(); }
menu.timed = () => !!run && !dialogue.open && !travel; menu.onStop = () => { if (run && !dialogue.open && !travel) stopRun(); };
/** The quest is done. After a timed run this returns what there is to say about it. */
function finish(q: Quest): string[] {
  const again = run?.quest === q, time = again ? run!.time : story.clocks[q]; delete story.clocks[q]; if (time === undefined) return [];
  const t = Math.round(time * 10) / 10, old = story.times[q], best = old === undefined || t < old; if (best) story.times[q] = t; if (!again) return [];
  putBack(false); result = { text: `time ${clock(t)} · ${best ? 'new best!' : `best ${clock(old)}`}`, best, left: 12 }; if (best) sound.chime(8); return timeLines(q, t, old);
}
const timed = (q: Quest): Option => ({ label: `${TITLES[q]} · ${story.times[q] === undefined ? 'no time yet' : `best ${clock(story.times[q]!)}`}`, pick: () => replay(q) });
const notNow: Option = { label: 'Not now', pick: () => {} };
/** The usual chat, and then the offer. "Not now" is selected, so nobody starts over by accident. */
const offer = (chat: string[], ask: string, ...quests: Quest[]): [string[], Option[]] => run ? [chat, []] : [[...chat, ask], [...quests.map(timed), notNow]];
let tick5 = 0;
function clocks(dt: number) {
  if (result && (result.left -= dt) <= 0) result = null; if (!playing || dialogue.open || travel || peekTime > 0) return; // talking, glances and hoses are free
  // These two count from the first jellyfish, and from the moment the tub sets off
  for (const [q, wait] of [['race', lookout.on && !lookout.n], ['tub', ride.state !== 'go']] as const) if (wait) { if (run?.quest === q && !(q === 'tub' && ride.state === 'home')) { run.time = 0; return; } if (story.clocks[q] !== undefined && ride.state !== 'home') story.clocks[q] = -dt; }
  if (run) run.time += dt; const going = Object.keys(story.clocks) as Quest[]; for (const q of going) story.clocks[q]! += dt; if (going.length && (tick5 += dt) > 5) { tick5 = 0; save(); }
}
let clayNote: string[] = [];
let sheriffTalks = 0;
function sheriffSays(lines: string[], done: () => void, options: Option[] = []) { speaker = sheriff; sheriff.talking = true; dialogue.start(SHERIFF, lines, () => { speaker = null; sheriff.talking = false; done(); save(); }, options); }
if (story.snips === 2 && story.snipsBest < T.snipsPoints) { story.snips = 1; if (story.hat === 3) wear(0); } // caught when the goal was lower: he got out again
let snipsTalks = 0; const HERE = () => { snips.where = story.snips === 2 ? 'caged' : story.snips ? 'out' : 'away'; }; HERE();
function snipsSays(lines: string[], done: () => void, options: Option[] = []) { speaker = snips; snips.talking = true; dialogue.start(SNIPS, lines, () => { speaker = null; snips.talking = false; done(); save(); }, options); }
function talkSnips() {
  const go = () => { snips.ready(); range.start(2); showdown.times = 0; sound.play('snip'); fx.emit(snips.pos.clone().setY(snips.pos.y + 1), 14, true); say('watch for the red glow! R to stop'); };
  if (story.snips === 2) return snipsSays([...potLines(snipsTalks++), ASK.snips], () => {}, [{ label: `Rematch · best ${story.snipsBest} points`, pick: go }, notNow]);
  snipsSays(snipsTalks++ || story.snipsBest ? snipsAgain(snipsTalks, T.snipsPoints) : snipsHello(T.snipsPoints), go);
}
snips.onCock = () => sound.play('cock'); snips.onSnip = near => { if (near) sound.play('snip'); }; snips.onFire = at => { sound.play('snap'); fx.emit(at, 8, true, 3); };
snips.onStruck = from => { range.score = Math.max(0, range.score - 2); showdown.knock(player.pos, from); };
function snipsEnd() {
  const { score, tourists } = range, old = story.snipsBest, first = story.snips < 2, won = first && score >= T.snipsPoints; story.snipsBest = Math.max(old, score, 1); if (won) story.snips = 2; HERE(); save();
  snipsSays(won ? snipsLoses(score, snips.struck, tourists) : first ? snipsWins(score, T.snipsPoints, snips.struck, tourists) : rematchLines(score, old, snips.struck, tourists), () => { if (won) sheriffSays(JAILED, () => { wear(3); snipsTalks = 0; shrimp.kick(6); sound.play('done'); fx.emit(player.pos.clone().setY(player.pos.y + 2.4), 20, true); say('outlaw caught! and his black hat is yours (C changes hats)'); }); });
}
function talkSheriff() {
  if (story.range === 2 && !story.snips) return sheriffSays(WANTED, () => { story.snips = 1; HERE(); sound.play('snip'); show(snips.pos.clone().setY(snips.pos.y + 1.4), snips.pos.clone().add(new THREE.Vector3(-5.5, 3, 2.5)), 2.4); say('catch Citizen Snips!'); });
  const go = () => { story.range = Math.max(1, story.range) as 1 | 2; range.start(); showdown.times = 0; say('click or F to snap, R to stop'); };
  if (story.range === 2) return sheriffSays([...deputyLines(sheriffTalks++, story.snips === 2), ASK.sheriff], () => {}, [{ label: `Shooting round · best ${story.best} points`, pick: go }, notNow]);
  sheriffSays(story.range === 0 ? helloLines(T.snapPoints) : againLines(sheriffTalks++, T.snapPoints), go);
}
range.onGo = () => { sound.play('done'); say('go!'); };
range.onPop = (at, worth) => { sound.play(worth < 0 ? 'oops' : 'pop'); if (worth > 1) sound.chime(6); fx.emit(at, worth < 0 ? 8 : 16, true, 6); const s = $('aim').querySelector('span')!; s.textContent = worth > 0 ? `+${worth}` : `${worth} tourist!`; s.classList.remove('up'); void s.offsetWidth; s.classList.add('up'); };
range.onMiss = at => fx.emit(at, 5, true);
range.onEnd = () => {
  if (range.level === 2) return snipsEnd();
  const { score, tourists } = range, old = story.best, first = story.range < 2, won = first && score >= T.snapPoints; story.best = Math.max(old, score); save();
  const lines = won ? wonLines(score, tourists) : first ? lostLines(score, T.snapPoints, tourists) : moreLines(score, old, tourists); lines.splice(won ? 2 : 1, 0, ...duelLines(showdown.times));
  sheriffSays(lines, () => { if (won) { story.range = 2; wear(2); sheriffTalks = 0; shrimp.kick(6); sound.play('done'); fx.emit(player.pos.clone().setY(player.pos.y + 2.4), 20, true); say('deputy! and a cowboy hat of your own (C changes hats)'); } });
};
showdown.onFire = at => { sound.play('snap'); fx.emit(at, 6, true, 2); }; showdown.onBack = at => fx.emit(at, 4, true, 1);
showdown.onStruck = at => { sound.play('clang'); fx.emit(at, 16, true, 6); shrimp.kick(7); say(showdown.byOutlaw ? `${TAUNTS[(snips.struck - 1) % TAUNTS.length]} -2` : DRAWS[(showdown.times - 1) % DRAWS.length]); };
sheriff.onSnap = near => { if (near) sound.play('snap'); fx.emit(sheriff.claw.tip.getWorldPosition(new THREE.Vector3()), 3, true, 1); };
function talkFrog() {
  let lines: string[], done = () => {}, options: Option[] = [];
  if (!story.frog) { lines = FROG_HELLO; done = () => { story.frog = true; }; }
  else if (story.keys === 0) { lines = KEYS_START; done = () => { story.keys = 1; firstTry('keys'); story.grabs = frogTalks = 0; thief.begin(0); sound.play('jingle'); say('catch Harold!'); spy(2.2); }; }
  else if (story.keys === 1) lines = keysHint(thief.grabs, frogTalks++);
  else if (story.keys === 2 && run?.quest === 'keys') { lines = finish('keys'); done = () => { reef.twingo.start(); sound.play('honk'); sound.play('done'); }; }
  else if (story.keys === 2) { finish('keys'); lines = KEYS_DONE; done = () => { story.keys = 3; frogTalks = 0; reef.twingo.start(); sound.play('honk'); sound.play('done'); say('the Twingo runs! its canvas roof is very bouncy'); const c = reef.twingo.root; show(c.position.clone().setY(c.position.y + 2), c.localToWorld(new THREE.Vector3(4, 4.2, 10)), 3); }; }
  else [lines, options] = offer(reneeChat(frogTalks++), ASK.frog, 'keys');
  frog.talking = true; sound.play('ribbit'); dialogue.start(FROG, lines, () => { frog.talking = false; done(); save(); }, options, options.length - 1);
}
/** A look at Harold, from the side the shrimp is on. */
function spy(seconds: number) { const at = thief.pos.clone().setY(thief.pos.y + 1), side = player.pos.clone().sub(at).setY(0).setLength(9); show(at, at.clone().add(side).setY(at.y + 5), seconds); }
let haroldTalks = 0;
function talkHarold(lines = haroldChat(haroldTalks++), done = () => {}) { thief.talking = true; dialogue.start(HAROLD, lines, () => { thief.talking = false; done(); save(); }); }
thief.onHop = d => { if (story.keys === 1 && d < 30) sound.play('jingle'); };
thief.onDive = () => { if (world === reef && player.pos.y > 34) show(new THREE.Vector3(HOLE.x, 40, HOLE.z), new THREE.Vector3(HOLE.x + 13, 51, HOLE.z + 13), 1.7); };
thief.onGrab = n => {
  story.grabs = n; const at = thief.pos.clone().setY(thief.pos.y + 1); fx.emit(at, 30, true, 8, 0xc040e6, 4.5); shrimp.kick(6);
  if (n < 3) { sound.play('ink'); sound.chime(n * 3); say(SLIPS[n - 1]); return save(); }
  story.keys = 2; save(); sound.play('jingle'); talkHarold(CAUGHT, () => { sound.play('done'); fx.emit(player.pos.clone().setY(player.pos.y + 2.4), 20, true); say('you got the keys! back up to the frog'); });
};
function talkLobster() {
  if (story.lobster & 1 && !(lobster.soaking(player.pos) && !(story.lobster & 4)) && !run && story.ride < 2) { lobster.talking = true; return dialogue.start(LOBSTER, story.ride ? RIDE_AGAIN : RIDE_START, () => { lobster.talking = false; story.ride = 1; firstTry('tub'); startRide(); save(); }); }
  let lines: string[], seen = 0, options: Option[] = []; if (!(story.lobster & 1)) { lines = LOBSTER_HELLO; seen = 1; } else if (lobster.soaking(player.pos) && !(story.lobster & 4)) { lines = SOAK; seen = 4; } else if (story.hat === 1 && !(story.lobster & 2)) { lines = BUTTER; seen = 2; } else [lines, options] = offer(lobsterChat(lobsterTalks++, story.ride === 2), ASK.lobster, 'tub');
  lobster.talking = true; dialogue.start(LOBSTER, lines, () => { lobster.talking = false; story.lobster |= seen; save(); }, options, options.length - 1);
}
function talk() {
  if (world === hotel) return stay.talk();
  if (world === reef) return npc() === thief ? talkHarold() : npc() === lobster ? talkLobster() : npc() === captain ? talkCaptain() : npc() === mate ? talkMate() : npc() === sheriff ? talkSheriff() : npc() === snips ? talkSnips() : talkFrog();
  if (npc() === chef) return talkChef();
  if (world === castle) return talkFlint();
  const missing = home.flakes.flatMap((f, i) => f.taken ? [] : [i]);
  let lines: string[], done = () => {}, options: Option[] = [];
  if (crab.state === 'hiding') { lines = hidingLines(!story.met, missing, story.talks); story.talks++; if (!story.met) done = () => { story.met = true; firstTry('pieces'); sound.play('flake'); for (const f of home.flakes) fx.emit(f.base, 5, true); say('find the ten shell pieces'); }; }
  else if (clayNote.length) { lines = clayNote; clayNote = []; }
  else if (!story.thanked) { lines = REUNION; story.thanked = true; story.talks = 0; }
  else if (story.night === 0) { lines = NIGHT_START; done = () => { night.start(); firstTry('night'); story.talks = 0; sound.play('lamp'); say('light the bulbs before your spark fades'); }; }
  else if (story.night === 1) lines = nightLines(night.unlit, story.talks++);
  else if (story.night === 2 && run?.quest === 'night') { lines = finish('night'); done = () => sound.play('lamp'); }
  else if (story.night === 2) { finish('night'); lines = NIGHT_DONE; done = () => { story.night = 3; story.talks = 0; sound.play('lamp'); }; }
  else if (!story.pipe) { lines = INVITE; done = () => { story.pipe = true; home.hose.setOpen(true); sound.play('lamp'); say('the green hose is open'); show(home.hose.exit(new THREE.Vector3()).lerp(home.hose.base, .5), new THREE.Vector3(1, 8, 12), 2.4); }; }
  else if (story.flint === 3 && !story.told) { lines = NEWS_FROM_FLINT; story.told = true; }
  else [lines, options] = offer(chatLines(story.talks++), ASK.clay, 'pieces', 'night');
  crab.talking = true; dialogue.start(NAME, lines, () => { crab.talking = false; done(); save(); }, options, options.length - 1);
}
/** Runs before movement, so a press that talks never also jumps. */
function conversation(dt: number) {
  const pressed = input.talks !== seenTalks || (dialogue.open && (input.presses !== seenPresses || input.anyPress)); seenTalks = input.talks; seenPresses = input.presses;
  if (dialogue.open) { dialogue.steer(input.moveY); if (pressed) dialogue.next(); dialogue.update(dt); player.ignorePresses(input); }
  else if (pressed && canTalk()) talk();
  if (playing) input.anyPress = false;
  if (dialogue.open) { input.moveX = input.moveY = 0; input.jump = input.crouch = false; const w = Math.atan2(npc().pos.x - player.pos.x, npc().pos.z - player.pos.z) - player.yaw; player.yaw += Math.atan2(Math.sin(w), Math.cos(w)) * (1 - Math.exp(-9 * dt)); }
  $('prompt').classList.toggle('on', canTalk());
  if (playing && world === castle && story.flint === 0 && !dialogue.open && !travel && here > 2.4 && player.grounded) talkFlint();
  if (playing && world === home && crab.state === 'hiding' && got === home.flakes.length && player.pos.distanceTo(crab.pos) < 19) { crab.comeOut(); clayNote = finish('pieces'); if (clayNote.length) say(result!.best ? 'that\'s everything! a new best time' : 'that\'s everything!'); }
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
  const before = travel; travel += dt; if (before < .55 && travel >= .55) { if (reset) { const then = reset; reset = null; then(); } else { enter(travelTo, story.level); save(); } }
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
/** The tub and the ship's orders take over the controls while they last. */
function sailing(dt: number) {
  const calm = !dialogue.open && !travel; if (calm || !ride.active) ride.update(dt, input); orders.update(dt, input); document.body.classList.toggle('riding', ride.active); fx.top = ride.active ? 999 : reef.waterY - .2; // splashes also show above the water
  if (orders.active) { if (input.moveY < -.5) input.crouch = true; input.moveX = input.moveY = 0; } const live = orders.state === 'live', box = $('order'); box.classList.toggle('on', live); if (!live) return;
  const [b, hint, bar] = [box.children[0], box.children[1], box.children[2].firstElementChild as HTMLElement]; if (b.textContent !== orders.word) b.textContent = orders.word; const key = orders.score < 10 ? orders.order === 'wait' ? 'not an order: do nothing' : orderText[orders.order][1] : ''; if (hint.textContent !== key) hint.textContent = key; bar.style.width = `${orders.left * 100}%`;
}
let acc = 0, deepness = 0;
function advance(dt: number) {
  const song = !playing ? 0 : thanks.on ? BALL_SONG : world === home && night.dark > .5 ? NIGHT_SONG : world === reef && (ride.active || orders.active) ? SAILOR_SONG : world === reef && range.active ? (range.level === 2 ? OUTLAW_SONG : SHOWDOWN_SONG) : world === hotel ? stay.party > .5 ? BALL_SONG : HOTEL_SONG : story.level;
  music.update(sound.context, song, sound.muted ? 0 : menu.open ? .35 : showdown.busy && !showdown.byOutlaw ? .12 : world === hotel && stay.on === 'concert' ? .04 : world === hotel && stay.on === 'sneak' ? .22 : 1); // softer behind the menu, and a tense hush when the sheriff draws
  input.poll(dt); if (menu.open) { menu.update(); player.ignorePresses(input); seenTalks = input.talks; seenPresses = input.presses; seenShots = input.shots; input.anyPress = false; return; }
  if (thanks.on) {
    if (msgTimer > 0 && (msgTimer -= dt) <= 0) $('msg').style.opacity = '0';
    if (thanks.ready && !travel && (input.anyPress || input.talks !== seenTalks || input.presses !== seenPresses)) { travel = .001; reset = () => thanks.close(); }
    player.ignorePresses(input); seenTalks = input.talks; seenPresses = input.presses; seenShots = input.shots; input.anyPress = false; if (travel) travelling(dt); thanks.update(dt, innerWidth / innerHeight); return;
  }
  time.value += dt; room.update(dt); fx.update(dt);
  if (playing) here += dt; if (travel) travelling(dt);
  if (travel || peekTime > 0) { input.moveX = input.moveY = 0; input.jump = input.crouch = false; player.ignorePresses(input); }
  conversation(dt); clocks(dt); if (world === reef) { sailing(dt); invitation(); }
  if (world === home) { crab.calling = !story.met; crab.news = clayNote.length > 0 || !story.thanked || story.night === 0 || story.night === 2 || (story.night === 3 && !story.pipe) || (story.flint === 3 && !story.told); crab.update(dt, player.pos); }
  else if (world === hotel) { hotel.update(dt); stay.update(dt); }
  else if (world === reef) { reef.update(dt); frog.news = !story.frog || story.keys === 0 || story.keys === 2; frog.update(dt, player.pos); thief.update(dt, player.pos, player.vel, dialogue.open || range.active || ride.active || orders.active || !!travel || !playing || peekTime > 0 && !thief.busy); lobster.news = !ride.active && (!(story.lobster & 1) || story.ride < 2); lookout.update(dt); mate.news = story.orders < 2; mate.busy = orders.active; mate.update(dt, player.pos); captain.helm = orders.active ? orders.wheel : null; lobster.update(dt, player.pos); captain.news = !story.captain || story.look === 0 || story.look === 2 || captainNote.length > 0; captain.update(dt, player.pos); sheriff.news = story.range < 2 || !story.snips; snips.news = story.snips === 1; snips.update(dt, player.pos, range); sheriff.busy = range.active; sheriff.update(dt, player.pos); }
  else { castle.update(dt); flint.news = story.flint < 3 || (story.rice === 2 && !story.deep); flint.update(dt, player.pos); chef.news = (story.rice === 0 && story.flint >= 2) || (story.rice === 1 && !pantry.missing.length); chef.update(dt, player.pos); pantry.update(); }
  if (!playing) { if (input.anyPress) start(true); input.anyPress = false; input.presses = 0; }
  else { acc += dt; while (acc >= STEP) { tick(); acc -= STEP; } }
  view.lerpVectors(player.prev, player.pos, playing ? acc / STEP : 1);
  shrimp.root.position.copy(view); shrimp.update(dt, player);
  chest.copy(view).y += 1; fx.placeShadow(chest, world.groundBelow(chest, 60));
  if (world === home) home.flakes.forEach((f, i) => { f.mesh.visible = story.met && !f.taken; f.mesh.rotation.y = time.value * 2 + i; f.mesh.position.y = f.base.y + Math.sin(time.value * 2 + i) * .15; });
  night.update(dt, view, follow.yaw); if (world === reef) sink(deepness += (reef.depth(view.y) - deepness) * (1 - Math.exp(-2.5 * dt))); else nightfall(world === home ? night.dark : world === hotel ? stay.party * .55 : 0); hud();
  follow.aim = input.aiming = range.active; if (playing) follow.update(dt, view, player, input, dialogue.open && !shouting ? npc().pos : null, npc().state === 'out');
  if (msgTimer > 0 && (msgTimer -= dt) <= 0) $('msg').style.opacity = '0';
  // Title shot from the desk, then a swoop into the bowl
  intro = playing ? Math.min(1, intro + dt / 1.6) : 0; const k = intro * intro * (3 - 2 * intro);
  const far = Math.max(1, 1.05 / cam.aspect); const big = world === reef || world === hotel ? 1.75 : 1; lookOut.y = 40 / big; outside.set(Math.sin(time.value * .12) * 14, 38 * big, 104 * far * big);
  cam.position.lerpVectors(outside, follow.pos, k); look.lerpVectors(lookOut, follow.focus, k);
  if (world === reef) { ride.camera(cam.position, look); orders.camera(cam.position, look); }
  if (shouting) show(gapTo.copy(flint.pos).setY(flint.pos.y + 1.2), look.clone().set(flint.pos.x - 4, flint.pos.y - 1, flint.pos.z + 11), .1);
  peek += ((peekTime > 0 ? 1 : 0) - peek) * (1 - Math.exp(-5 * dt)); if (peekTime > 0) peekTime -= dt; if (peek > .002) { cam.position.lerp(peekFrom, peek); look.lerp(peekAt, peek); }
  cam.lookAt(look); if (world === reef && orders.view > .002) cam.rotateZ(orders.roll * orders.view);
  world.seeThrough.update(dt, cam, view, playing); if (world === reef) shooting(dt);
  world.setInside(k); fog.near = 230 + (world.reach[0] - 230) * k; fog.far = 700 + (world.reach[1] - 700) * k; shrimp.root.visible = k < 1 || follow.dist > 1.6;
}
let last = performance.now();
let manual = false;
const draw = () => thanks.on ? post.render(thanks.scene, thanks.cam) : post.render(scene, cam);
renderer.setAnimationLoop(() => { const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; if (!manual) advance(dt); draw(); });

if (import.meta.env.DEV) Object.assign(window, { game: { stay, hotel, STARS, wear, lookout, ride, mate, orders, run: () => run, real, stopRun, snips, villain, music, sound, lobster, thief, menu, showdown, sheriff, range, RANGE, stetson, frog, captain, castle, reef, renderer, flint, chef, pantry, hat, enter, night, crab, dialogue, story, canTalk, THREE, player, world: home, follow, input, T, start, shrimp, cam, tick, advance, STEP, got: () => got, manual: (v: boolean) => { manual = v; }, thanks, draw } });
