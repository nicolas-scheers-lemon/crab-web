/** Tiny synthesised sounds, so there are no audio files to load. */
export class Sound {
  muted = false; private c: AudioContext | null = null;
  /** The sound output, once the player has pressed something. */
  get context() { return this.c; }
  unlock() { try { this.c ??= new AudioContext(); void this.c.resume(); } catch { this.c = null; } }
  chime(i: number) { this.tone(440 * 2 ** (i / 6), 442 * 2 ** (i / 6), .25, .1); }
  private tone(f0: number, f1: number, d: number, vol = .12, type: OscillatorType = 'triangle', delay = 0) {
    if (!this.c || this.muted) return; const t = this.c.currentTime + delay, o = this.c.createOscillator(), g = this.c.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + d); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(this.c.destination); o.start(t); o.stop(t + d);
  }
  play(e: string) {
    switch (e) {
      case 'jump': return this.tone(260, 520, .14); case 'double': return this.tone(420, 880, .15);
      case 'triple': case 'backflip': this.tone(300, 760, .2); return this.tone(600, 1200, .2, .08, 'triangle', .1);
      case 'walljump': this.tone(180, 90, .06, .12, 'square'); return this.tone(340, 700, .15, .12, 'triangle', .03);
      case 'longjump': return this.tone(220, 640, .28); case 'land': return this.tone(130, 60, .09, .16, 'sine');
      case 'flutter': for (let i = 0; i < 6; i++) this.tone(300 + i * 25, 380 + i * 25, .07, .05, 'triangle', i * .11); return;
      case 'voice': { const f = 330 + Math.random() * 190; return this.tone(f, f * .8, .06, .05, 'square'); }
      case 'tap': for (let i = 0; i < 4; i++) this.tone(900 - i * 60, 1200 - i * 60, .07, .05, 'square', i * .11); for (let i = 0; i < 8; i++) this.tone(200 + Math.random() * 200, 500 + Math.random() * 300, .09, .06, 'sine', .45 + i * .08); return;
      case 'bounce': this.tone(150, 620, .16, .13, 'sine'); return this.tone(620, 380, .22, .07, 'sine', .15);
      case 'ribbit': this.tone(150, 230, .07, .06, 'square'); return this.tone(170, 290, .11, .07, 'square', .1);
      case 'snap': this.tone(2600, 240, .045, .14, 'square'); this.tone(170, 45, .16, .2, 'sine', .01); return this.tone(500, 1500, .12, .04, 'sine', .05);
      case 'snip': this.tone(3200, 2300, .04, .05, 'square'); return this.tone(2500, 3400, .06, .04, 'triangle', .05);
      case 'cock': for (let i = 0; i < 3; i++) this.tone(700 + i * 260, 760 + i * 260, .06, .07, 'square', i * .16); return;
      case 'clang': this.tone(1900, 1250, .1, .1, 'square'); this.tone(2500, 1900, .3, .07, 'triangle', .02); return this.tone(420, 160, .14, .1, 'square');
      case 'jingle': for (let i = 0; i < 3; i++) this.tone(2300 + Math.random() * 900, 2100 + Math.random() * 700, .07, .022, 'triangle', i * .045); return;
      case 'ink': this.tone(520, 90, .22, .13, 'sine'); for (let i = 0; i < 5; i++) this.tone(200 + Math.random() * 160, 90, .1, .06, 'sine', .05 + i * .05); return;
      case 'honk': for (const [t, d] of [[0, .11], [.17, .26]]) { this.tone(466, 462, d, .08, 'square', t); this.tone(587, 583, d, .06, 'square', t); } return;
      case 'splash': for (let i = 0; i < 7; i++) this.tone(300 + Math.random() * 500, 160 + Math.random() * 200, .09, .06, 'sine', i * .035); return;
      case 'bell': for (const [f, v] of [[880, .13], [1760, .06], [2637, .035]]) this.tone(f, f * .998, 1.3, v, 'triangle'); return;
      case 'squawk': this.tone(620, 1150, .07, .06, 'square'); return this.tone(1150, 700, .1, .06, 'square', .07);
      case 'quack': this.tone(480, 330, .09, .08, 'square'); return this.tone(430, 290, .13, .08, 'square', .12);
      case 'squelch': this.tone(260, 90, .08, .07, 'sine'); return this.tone(120, 210, .07, .05, 'sine', .06);
      case 'squeak': return this.tone(1500 + Math.random() * 500, 2300, .05, .025, 'triangle');
      case 'drum': this.tone(170, 62, .2, .2, 'sine'); return this.tone(420, 180, .05, .05, 'square');
      case 'gasp': this.tone(240, 760, .2, .13, 'square'); return this.tone(760, 300, .35, .11, 'square', .2);
      case 'stir': return this.tone(160, 260, .4, .11, 'square');
      case 'clink': this.tone(2400, 2380, .5, .08, 'triangle'); return this.tone(3150, 3130, .4, .05, 'triangle', .05);
      case 'ice': this.tone(1500, 2100, .08, .08); return this.tone(2300, 2900, .14, .06, 'triangle', .06);
      case 'creak': this.tone(130, 95, .22, .05, 'square'); return this.tone(100, 140, .16, .04, 'square', .2);
      case 'pop': this.tone(700, 1500, .07, .1); return this.tone(1500, 1800, .12, .06, 'triangle', .05);
      case 'oops': this.tone(300, 200, .16, .09, 'square'); return this.tone(200, 120, .28, .09, 'square', .15);
      case 'sizzle': for (let i = 0; i < 16; i++) this.tone(1800 + Math.random() * 2600, 900 + Math.random() * 900, .05, .025, 'square', i * .055); return;
      case 'hose': this.tone(500, 90, .5, .13); return this.tone(90, 420, .4, .1, 'sine', .45);
      case 'fading': return this.tone(700, 640, .07, .05);
      case 'out': return this.tone(380, 90, .45, .1);
      case 'refill': return this.tone(520, 1040, .18, .07);
      case 'lamp': this.tone(120, 60, .05, .14, 'square'); return this.tone(90, 50, .06, .1, 'square', .09);
      case 'flake': this.tone(880, 890, .1, .1); return this.tone(1320, 1330, .22, .1, 'triangle', .08);
      case 'done': [660, 830, 990, 1320].forEach((f, i) => this.tone(f, f + 5, .3, .1, 'triangle', i * .12));
    }
  }
}
