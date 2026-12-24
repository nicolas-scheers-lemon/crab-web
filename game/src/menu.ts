const $ = (id: string) => document.getElementById(id)!;
/** The pause menu. A modal dialog, so the keyboard stays inside it; a gamepad works too. */
export class Menu {
  private box = $('menu') as HTMLDialogElement; private asking = false; private opened = 0; private held = true;
  constructor(private sound: { muted: boolean }, private onNewGame: () => void, private onToggle: (open: boolean) => void) {
    $('menu-button').onclick = () => this.show(); $('menu-continue').onclick = $('menu-keep').onclick = () => this.back(); $('menu-new').onclick = () => this.ask(true);
    $('menu-sound').onclick = () => { this.sound.muted = !this.sound.muted; this.label(); }; $('menu-erase').onclick = () => this.onNewGame();
    this.box.addEventListener('cancel', e => { e.preventDefault(); if (performance.now() - this.opened > 300) this.back(); }); // one press of Esc can both free the mouse and arrive here
    this.box.addEventListener('close', () => { (document.activeElement as HTMLElement | null)?.blur(); this.onToggle(false); });
  }
  /** Set while a finished quest is being played again. */ timed = () => false; onStop = () => {};
  get open() { return this.box.open; }
  show(asking = false) { if (this.open) return; this.opened = performance.now(); this.held = true; this.asking = false; this.label(); document.exitPointerLock?.(); this.box.showModal(); this.ask(asking); this.straight = asking; this.onToggle(true); }
  close() { if (this.open) this.box.close(); }
  private straight = false; // opened right on the question, from the title screen
  private back() { if (this.asking && !this.straight) this.ask(false); else this.close(); }
  private label() { $('menu-stop').hidden = !this.timed(); $('menu-stop').onclick = () => { this.close(); this.onStop(); }; $('menu-sound').textContent = `Sound: ${this.sound.muted ? 'off' : 'on'}`; }
  private ask(on: boolean) { const was = this.asking; this.asking = on; $('menu-main').hidden = on; $('menu-ask').hidden = !on; $(on ? 'menu-keep' : was ? 'menu-new' : 'menu-continue').focus(); }
  /** Up and down, (A) to choose, (B) to go back. */
  update() {
    const pad = navigator.getGamepads?.().find(p => p?.mapping === 'standard'); if (!pad) return; const b = (i: number) => pad.buttons[i].pressed, y = pad.axes[1], up = b(12) || y < -.5, down = b(13) || y > .5, any = up || down || b(0) || b(1);
    if (any && !this.held) { if (up || down) { const all = [...this.box.querySelectorAll<HTMLElement>('button')].filter(e => e.offsetParent), i = all.indexOf(document.activeElement as HTMLElement); all[(i + (down ? 1 : all.length - 1)) % all.length].focus(); } else if (b(0)) (document.activeElement as HTMLElement).click(); else this.back(); }
    this.held = any;
  }
}
