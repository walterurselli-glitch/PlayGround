// Fully synthesized sound: no external audio assets.
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.noiseBuf = null;
    this.ambientGain = null;
    this.ambientNodes = [];
    this.muted = false;
    this.ambientLevel = 0.55;
  }

  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = this.ctx = new AC();
    this.master = ctx.createGain();
    this.master.gain.value = 0.62;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.knee.value = 18; comp.ratio.value = 5; comp.attack.value = 0.004; comp.release.value = 0.2;
    this.master.connect(comp); comp.connect(ctx.destination);

    // white noise buffer
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.noiseBuf = buf;
    this.startAmbient();
  }

  setMuted(m) { this.muted = m; if (this.master) this.master.gain.setTargetAtTime(m ? 0 : 0.62, this.ctx.currentTime, 0.05); }

  setDucked(ducked) {
    if (!this.ctx) return;
    this.ambientLevel = ducked ? 0.12 : 0.55;
    this.ambientGain.gain.setTargetAtTime(this.ambientLevel, this.ctx.currentTime, 0.25);
  }

  startAmbient() {
    const ctx = this.ctx;
    const ag = this.ambientGain = ctx.createGain();
    ag.gain.value = 0; ag.connect(this.master);
    ag.gain.setTargetAtTime(this.ambientLevel, ctx.currentTime, 1.5);

    // low uneasy drone (two slightly detuned saw/triangle through lowpass)
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 130; lp.Q.value = 3; lp.connect(ag);
    [36.7, 55.1, 73.6].forEach((f, i) => {
      const o = ctx.createOscillator(); o.type = i === 2 ? 'triangle' : 'sawtooth'; o.frequency.value = f;
      const g = ctx.createGain(); g.gain.value = [0.3, 0.18, 0.1][i];
      o.connect(g); g.connect(lp); o.start();
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.05 + i * 0.037;
      const lg = ctx.createGain(); lg.gain.value = 1.8 + i; lfo.connect(lg); lg.connect(o.frequency); lfo.start();
      this.ambientNodes.push(o, lfo);
    });
    // wind bed
    const wind = ctx.createBufferSource(); wind.buffer = this.noiseBuf; wind.loop = true;
    const wf = ctx.createBiquadFilter(); wf.type = 'bandpass'; wf.frequency.value = 280; wf.Q.value = 0.6;
    const wg = ctx.createGain(); wg.gain.value = 0.055;
    const wl = ctx.createOscillator(); wl.frequency.value = 0.07; const wlg = ctx.createGain(); wlg.gain.value = 0.035;
    wl.connect(wlg); wlg.connect(wg.gain); wl.start();
    wind.connect(wf); wf.connect(wg); wg.connect(ag); wind.start();
    // distant ghostly high swell
    const hs = ctx.createOscillator(); hs.type = 'sine'; hs.frequency.value = 311;
    const hsg = ctx.createGain(); hsg.gain.value = 0.006;
    const hsl = ctx.createOscillator(); hsl.frequency.value = 0.11; const hslg = ctx.createGain(); hslg.gain.value = 0.005;
    hsl.connect(hslg); hslg.connect(hsg.gain); hsl.start(); hs.connect(hsg); hsg.connect(ag); hs.start();
    this.ambientNodes.push(wind, wl, hs, hsl);
  }

  noise({ dur = 0.2, type = 'lowpass', freq = 800, q = 1, gain = 0.2, attack = 0.004, when = 0, sweepTo = null } = {}) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime + when;
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf;
    src.playbackRate.value = 0.8 + Math.random() * 0.4;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(this.master);
    src.start(t, Math.random()); src.stop(t + dur + 0.05);
  }

  tone({ freq = 440, to = null, dur = 0.2, type = 'sine', gain = 0.15, attack = 0.005, when = 0 } = {}) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime + when;
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.05);
  }

  shot() {
    this.noise({ dur: 0.38, type: 'highpass', freq: 520, gain: 0.85, sweepTo: 190 });
    this.noise({ dur: 0.16, type: 'lowpass', freq: 1800, gain: 0.6 });
    this.tone({ freq: 145, to: 38, dur: 0.32, type: 'triangle', gain: 0.65 });
    this.noise({ dur: 0.5, type: 'bandpass', freq: 380, q: 0.7, gain: 0.16, when: 0.11 });
    this.tone({ freq: 1900, to: 900, dur: 0.04, type: 'square', gain: 0.05, when: 0.01 });
  }
  dryFire() { this.noise({ dur: 0.035, type: 'highpass', freq: 2400, gain: 0.2 }); this.tone({ freq: 320, to: 160, dur: 0.05, type: 'square', gain: 0.05 }); }
  reload() {
    this.noise({ dur: 0.07, type: 'bandpass', freq: 2200, q: 3, gain: 0.3, when: 0.1 });
    this.tone({ freq: 260, to: 180, dur: 0.08, type: 'square', gain: 0.06, when: 0.14 });
    this.noise({ dur: 0.1, type: 'bandpass', freq: 1300, q: 2, gain: 0.25, when: 0.95 });
    this.tone({ freq: 1800, to: 1200, dur: 0.05, type: 'square', gain: 0.05, when: 1.25 });
    this.noise({ dur: 0.06, type: 'bandpass', freq: 3000, q: 4, gain: 0.3, when: 1.36 });
  }
  pickup() { this.tone({ freq: 620, dur: 0.11, type: 'triangle', gain: 0.12 }); this.tone({ freq: 930, dur: 0.18, type: 'triangle', gain: 0.1, when: 0.09 }); this.noise({ dur: 0.16, type: 'highpass', freq: 1800, gain: 0.08 }); }
  supply() { this.tone({ freq: 480, dur: 0.08, type: 'square', gain: 0.06 }); this.noise({ dur: 0.14, type: 'bandpass', freq: 900, q: 2, gain: 0.18, when: 0.03 }); }
  radio() { this.tone({ freq: 880, dur: 0.07, type: 'square', gain: 0.04 }); this.noise({ dur: 0.25, type: 'bandpass', freq: 1900, q: 2, gain: 0.12, when: 0.08 }); }
  hit(head = false) {
    this.noise({ dur: head ? 0.22 : 0.15, type: 'bandpass', freq: head ? 280 : 160, q: 1.2, gain: 0.5 });
    this.tone({ freq: head ? 95 : 140, to: 45, dur: 0.18, type: 'triangle', gain: 0.35 });
    if (head) this.noise({ dur: 0.07, type: 'highpass', freq: 2400, gain: 0.25, when: 0.01 });
  }
  step(sprint = false) {
    this.noise({ dur: sprint ? 0.11 : 0.14, type: 'lowpass', freq: sprint ? 520 : 340, gain: sprint ? 0.2 : 0.14 });
    if (Math.random() < 0.3) this.tone({ freq: 85 + Math.random() * 30, to: 50, dur: 0.09, type: 'triangle', gain: 0.06 });
  }
  hurt() {
    this.noise({ dur: 0.24, type: 'lowpass', freq: 450, gain: 0.42 });
    this.tone({ freq: 110, to: 42, dur: 0.28, type: 'sawtooth', gain: 0.18 });
    this.tone({ freq: 2700, to: 2100, dur: 0.5, type: 'sine', gain: 0.035, when: 0.03 });
  }
  growl() {
    if (!this.ctx) return;
    this.tone({ freq: 78 + Math.random() * 25, to: 42 + Math.random() * 12, dur: 0.95, type: 'sawtooth', gain: 0.09, attack: 0.18 });
    this.noise({ dur: 0.9, type: 'bandpass', freq: 240, q: 2.5, gain: 0.13, attack: 0.25, sweepTo: 120 });
  }
  heartbeat() {
    this.tone({ freq: 64, to: 40, dur: 0.14, type: 'sine', gain: 0.3 });
    this.tone({ freq: 56, to: 36, dur: 0.16, type: 'sine', gain: 0.2, when: 0.19 });
  }
  whiff() { this.noise({ dur: 0.18, type: 'bandpass', freq: 600, q: 1, gain: 0.25, sweepTo: 180 }); }
  creak() {
    this.tone({ freq: 170 + Math.random() * 160, to: 70 + Math.random() * 40, dur: 0.7 + Math.random() * 0.6, type: 'sawtooth', gain: 0.035, attack: 0.15 });
    this.noise({ dur: 0.5, type: 'bandpass', freq: 500, q: 4, gain: 0.07, attack: 0.1 });
  }
  clank() {
    this.noise({ dur: 0.16, type: 'bandpass', freq: 780 + Math.random() * 500, q: 9, gain: 0.14 });
    this.tone({ freq: 290 + Math.random() * 240, dur: 0.35, type: 'triangle', gain: 0.04 });
  }
  whisper() {
    this.noise({ dur: 1.7, type: 'bandpass', freq: 1700, q: 5, gain: 0.07, attack: 0.5, sweepTo: 900 });
    this.noise({ dur: 1.2, type: 'bandpass', freq: 950, q: 7, gain: 0.05, attack: 0.3, when: 0.5, sweepTo: 1500 });
  }
  beep(high = false) { this.tone({ freq: high ? 1180 : 760, dur: 0.12, type: 'square', gain: 0.06 }); }
  alarm() { this.tone({ freq: 540, to: 760, dur: 0.42, type: 'sawtooth', gain: 0.045 }); }
  pickupAmmo() { this.supply(); this.noise({ dur: 0.1, type: 'highpass', freq: 2600, gain: 0.11, when: 0.08 }); }
  heal() { this.tone({ freq: 320, dur: 0.2, type: 'sine', gain: 0.1 }); this.tone({ freq: 480, dur: 0.28, type: 'sine', gain: 0.09, when: 0.12 }); }
  win() { [261, 392, 523, 659].forEach((f, i) => this.tone({ freq: f, dur: 1.3, type: 'triangle', gain: 0.13, when: i * 0.16 })); this.noise({ dur: 2.2, type: 'lowpass', freq: 700, gain: 0.12, attack: 0.3, when: 0.1 }); }
  lose() { [196, 155, 123, 82].forEach((f, i) => this.tone({ freq: f, to: f * 0.72, dur: 1.4, type: 'sawtooth', gain: 0.12, when: i * 0.24 })); this.tone({ freq: 55, to: 28, dur: 3, type: 'sine', gain: 0.4, when: 0.2 }); }
}
