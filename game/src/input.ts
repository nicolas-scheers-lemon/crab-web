import { T } from './tuning';
// Uses physical key positions (event.code), so WASD on QWERTY is ZQSD on AZERTY.
export class Input {
  moveX = 0; moveY = 0; jump = false; crouch = false; lookX = 0; lookY = 0;
  presses = 0; talks = 0; shots = 0; aiming = false; anyPress = false; override: Partial<Input> | null = null;
  onKey: (code: string) => void = () => {};
  /** While the menu is open, keys belong to the menu. */ blocked = false; private padMenu = false; private keys = new Set<string>(); private padJump = false; private padTalk = false; private padShot = false; private mouseX = 0; private mouseY = 0;
  constructor(el: HTMLElement) {
    addEventListener('keydown', e => {
      if ((e.target as HTMLElement).tagName === 'INPUT' || this.blocked) return; if ((e.target as HTMLElement).tagName === 'BUTTON' && (e.code === 'Space' || e.code === 'Enter')) return;
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
      if (e.repeat) return;
      this.keys.add(e.code);
      if (e.code === 'Space') { this.presses++; this.anyPress = true; }
      if (e.code === 'KeyF' || e.code === 'Enter') { this.talks++; this.shots++; }
      this.onKey(e.code);
    });
    addEventListener('keyup', e => this.keys.delete(e.code));
    addEventListener('blur', () => this.keys.clear());
    el.addEventListener('pointerdown', e => {
      this.anyPress = true; if (e.button === 0) this.shots++;
      try { Promise.resolve(el.requestPointerLock?.()).catch(() => {}); } catch { /* dragging still works */ }
    });
    addEventListener('pointermove', e => {
      if (document.pointerLockElement === el || (e.buttons && e.target === el)) { this.mouseX += e.movementX; this.mouseY += e.movementY; }
    });
  }
  release() { this.keys.clear(); this.mouseX = this.mouseY = 0; }
  poll(dt: number) {
    const k = (...c: string[]) => c.some(x => this.keys.has(x)) ? 1 : 0;
    let x = k('KeyD', 'ArrowRight') - k('KeyA', 'ArrowLeft'), y = k('KeyW', 'ArrowUp') - k('KeyS', 'ArrowDown');
    let jump = !!k('Space'), crouch = !!k('ShiftLeft', 'ShiftRight', 'ControlLeft');
    const s = .0028 * T.lookSensitivity;
    let lx = this.mouseX * s + (k('KeyE') - k('KeyQ')) * 2.4 * dt, ly = this.mouseY * s;
    this.mouseX = this.mouseY = 0;
    const pad = navigator.getGamepads?.().find(p => p?.mapping === 'standard');
    if (pad) {
      const dz = (a: number, b: number) => { const m = Math.hypot(a, b); if (m < .18) return [0, 0]; const q = Math.min(1, (m - .18) / .75) / m; return [a * q, b * q]; };
      const [ax, ay] = dz(pad.axes[0], pad.axes[1]), [bx, by] = dz(pad.axes[2], pad.axes[3]);
      if (ax || ay) { x = ax; y = -ay; }
      lx += bx * 2.8 * dt * T.lookSensitivity; ly += by * 2 * dt * T.lookSensitivity;
      const pj = pad.buttons[0].pressed;
      if (pj && !this.padJump) { this.presses++; this.anyPress = true; }
      this.padJump = pj; jump ||= pj;
      const pt = pad.buttons[2].pressed; if (pt && !this.padTalk) { this.talks++; this.shots++; } this.padTalk = pt;
      const menu = pad.buttons[9].pressed; if (menu && !this.padMenu) this.onKey('Escape'); this.padMenu = menu;
      const trigger = pad.buttons[7].pressed; if (trigger && !this.padShot) this.shots++; this.padShot = trigger;
      crouch ||= pad.buttons[1].pressed || pad.buttons[6].pressed || (trigger && !this.aiming);
    }
    const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; }
    this.moveX = x; this.moveY = y; this.jump = jump; this.crouch = crouch; this.lookX = lx; this.lookY = T.invertY ? -ly : ly;
    if (this.override) Object.assign(this, this.override);
  }
}
