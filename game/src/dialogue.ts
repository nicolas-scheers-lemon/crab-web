/** The speech box: types text out, then waits for the player. */
export class Dialogue {
  open = false; private lines: string[] = []; private i = 0; private shown = 0; private done: () => void = () => {};
  private box = document.getElementById('talk')!; private text = document.getElementById('talk-text')!; private name = document.getElementById('talk-name')!; private more = document.getElementById('talk-more')!;
  constructor(private blip: () => void) {}
  start(name: string, lines: string[], done: () => void = () => {}) {
    this.open = true; this.lines = lines; this.i = 0; this.shown = 0; this.done = done; this.name.textContent = name; this.text.textContent = '';
    this.box.classList.add('on'); document.body.classList.add('talking');
  }
  /** First press finishes the line, the next one moves on. */
  next() {
    if (!this.open) return; const line = this.lines[this.i];
    if (this.shown < line.length) { this.shown = line.length; this.text.textContent = line; return; }
    this.shown = 0; this.text.textContent = '';
    if (++this.i >= this.lines.length) { this.open = false; this.box.classList.remove('on'); document.body.classList.remove('talking'); this.done(); }
  }
  update(dt: number) {
    if (!this.open) return; const line = this.lines[this.i], before = Math.floor(this.shown);
    this.shown = Math.min(line.length, this.shown + dt * 38); const now = Math.floor(this.shown);
    if (now !== before) { this.text.textContent = line.slice(0, now); if (Math.floor(now / 3) !== Math.floor(before / 3) && /\w/.test(line[now - 1])) this.blip(); }
    this.more.style.visibility = this.shown >= line.length ? 'visible' : 'hidden';
  }
}
