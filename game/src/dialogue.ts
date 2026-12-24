export type Option = { label: string; pick: () => void };
/** The speech box: types text out, then waits for the player. It can end in a choice. */
export class Dialogue {
  open = false; private lines: string[] = []; private i = 0; private shown = 0; private done: () => void = () => {};
  private options: Option[] = []; private at = 0; private held = true;
  private box = document.getElementById('talk')!; private text = document.getElementById('talk-text')!; private name = document.getElementById('talk-name')!; private more = document.getElementById('talk-more')!; private list = document.getElementById('talk-options')!;
  constructor(private blip: () => void) {}
  /** `options` come up under the last line, with number `at` selected. */
  start(name: string, lines: string[], done: () => void = () => {}, options: Option[] = [], at = 0) {
    this.open = true; this.lines = lines; this.i = 0; this.shown = 0; this.done = done; this.name.textContent = name; this.text.textContent = ''; this.options = options; this.at = at; this.held = true; this.list.hidden = true;
    this.list.replaceChildren(...options.map((o, i) => { const b = document.createElement('button'); b.textContent = o.label; b.tabIndex = -1; b.onpointerdown = e => { e.preventDefault(); this.at = i; this.next(); }; return b; }));
    this.box.classList.add('on'); document.body.classList.add('talking'); this.mark();
  }
  get choosing() { return this.open && this.options.length > 0 && this.i === this.lines.length - 1 && this.shown >= this.lines[this.i].length; }
  private mark() { [...this.list.children].forEach((b, i) => b.classList.toggle('picked', i === this.at)); }
  /** Up and down through the options, one step per push. */
  steer(y: number) {
    const on = Math.abs(y) > .5; if (on && !this.held && this.choosing) { this.at = (this.at + (y < 0 ? 1 : this.options.length - 1)) % this.options.length; this.mark(); this.blip(); } this.held = on;
  }
  /** First press finishes the line, the next one moves on. */
  next() {
    if (!this.open) return; const line = this.lines[this.i], choice = this.choosing ? this.options[this.at] : null;
    if (this.shown < line.length) { this.shown = line.length; this.text.textContent = line; return; }
    this.shown = 0; this.text.textContent = '';
    if (++this.i >= this.lines.length) { this.open = false; this.list.hidden = true; this.box.classList.remove('on'); document.body.classList.remove('talking'); this.done(); choice?.pick(); }
  }
  update(dt: number) {
    if (!this.open) return; const line = this.lines[this.i], before = Math.floor(this.shown);
    this.shown = Math.min(line.length, this.shown + dt * 38); const now = Math.floor(this.shown);
    if (now !== before) { this.text.textContent = line.slice(0, now); if (Math.floor(now / 3) !== Math.floor(before / 3) && /\w/.test(line[now - 1])) this.blip(); }
    this.more.style.visibility = this.shown >= line.length ? 'visible' : 'hidden'; this.list.hidden = !this.choosing; this.more.textContent = this.choosing ? 'up / down, then space / (A)' : 'space / (A)';
  }
}
