import GUI from 'lil-gui';
export const defaults = {
  runSpeed: 11, accel: 48, friction: 55, airAccel: 24, turnSpeed: 13,
  gravity: 32, fallGravity: 40, maxFall: 22,
  jumpSpeed: 14, jumpCut: 0.45, secondJump: 1.1, tripleJump: 1.32,
  doubleJump: true, doubleJumpSpeed: 12,
  flutter: true, flutterTime: 0.7, flutterLift: 1.8,
  wallSlideSpeed: 4, wallJumpOut: 10, wallJumpUp: 14.5,
  longJumpSpeed: 17, longJumpUp: 10.5, backflipUp: 18.5,
  cameraDistance: 12, cameraFollow: 1.6, lookSensitivity: 1, invertY: false,
  jellyBounce: 21, jellyHigh: 25,
  pixelSize: 2.5,
  sparkSeconds: 10,
  snapPoints: 15, snipsPoints: 40, orderPoints: 20, aimHelp: .45, aimSpeed: .7,
  thiefSpeed: 12.5, thiefBreath: 8, thiefDodge: .15, thiefRest: 1.8,
};
const KEY = 'little-tank.tuning';
export const T = { ...defaults };
try { Object.assign(T, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { /* bad save: keep defaults */ }

export function makeTuningPanel(startOver: () => void, replayNight: () => void, openHose: () => void, openDeep: () => void, openHotel: () => void) {
  const g = new GUI({ title: 'Tuning (T to close)' });
  const add = (f: GUI, k: keyof typeof T, min?: number, max?: number) => f.add(T, k as never, min as never, max);
  const run = g.addFolder('Running');
  add(run, 'runSpeed', 4, 25); add(run, 'accel', 5, 120); add(run, 'friction', 5, 120); add(run, 'airAccel', 0, 80); add(run, 'turnSpeed', 2, 30);
  const j = g.addFolder('Jumping');
  add(j, 'jumpSpeed', 6, 25); add(j, 'gravity', 10, 80); add(j, 'fallGravity', 10, 80); add(j, 'maxFall', 5, 50); add(j, 'jumpCut', 0, 1);
  add(j, 'secondJump', 1, 2); add(j, 'tripleJump', 1, 2);
  const a = g.addFolder('In the air');
  add(a, 'doubleJump'); add(a, 'doubleJumpSpeed', 4, 25); add(a, 'flutter'); add(a, 'flutterTime', 0, 3); add(a, 'flutterLift', 0, 12);
  const b = g.addFolder('Jellyfish'); add(b, 'jellyBounce', 8, 40); add(b, 'jellyHigh', 8, 45);
  const w = g.addFolder('Wall, long jump, backflip');
  add(w, 'wallSlideSpeed', 0, 15); add(w, 'wallJumpOut', 3, 20); add(w, 'wallJumpUp', 6, 25);
  add(w, 'longJumpSpeed', 8, 35); add(w, 'longJumpUp', 4, 20); add(w, 'backflipUp', 8, 30);
  const c = g.addFolder('Camera and look');
  add(c, 'cameraDistance', 5, 25); add(c, 'cameraFollow', 0, 6); add(c, 'lookSensitivity', .2, 3); add(c, 'invertY'); add(c, 'pixelSize', 1, 6);
  add(g.addFolder('Night quest'), 'sparkSeconds', 5, 30).step(.5);
  const sh = g.addFolder('Shooting'); add(sh, 'snapPoints', 5, 30).step(1); add(sh, 'snipsPoints', 5, 60).step(1); add(sh, 'orderPoints', 5, 60).step(1); add(sh, 'aimHelp', 0, 2); add(sh, 'aimSpeed', .2, 1.5);
  const th = g.addFolder('Chasing Harold'); add(th, 'thiefSpeed', 5, 20); add(th, 'thiefBreath', 1, 12); add(th, 'thiefDodge', 0, 1); add(th, 'thiefRest', .5, 5);
  // Save only what was changed, so new defaults still reach everything else
  g.onChange(() => localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(Object.entries(T).filter(([k, v]) => v !== defaults[k as keyof typeof defaults])))));
  const act = {
    'Copy values': () => navigator.clipboard.writeText(JSON.stringify(T, null, 2)),
    'Reset to defaults': () => { Object.assign(T, defaults); localStorage.removeItem(KEY); g.controllersRecursive().forEach(x => x.updateDisplay()); },
  };
  g.add(act, 'Copy values'); g.add(act, 'Reset to defaults');
  g.add({ 'Replay the night quest': replayNight }, 'Replay the night quest');
  g.add({ 'Open the hose to Flint': openHose }, 'Open the hose to Flint');
  g.add({ 'Open the hose to the big tank': openDeep }, 'Open the hose to the big tank');
  g.add({ 'Open the hose to the hotel': openHotel }, 'Open the hose to the hotel');
  g.add({ 'Start the story over': startOver }, 'Start the story over');
  g.hide();
  return g;
}
