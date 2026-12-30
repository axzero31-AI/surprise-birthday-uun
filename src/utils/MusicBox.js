export default class MusicBox {
  constructor() {
    this.ctx = null;
    this.analyser = null;
    this.masterGain = null;
    this.levelBuffer = null;
    this.isPlaying = false;
    this.timer = null;
    this.noteIndex = 0;
    this.loopCount = 0;
    // Melody and soft music-box sound adapted from the user's attached reference.
    const N = {
      G4: 392.0,
      A4: 440.0,
      B4: 493.88,
      C5: 523.25,
      D5: 587.33,
      E5: 659.25,
      F5: 698.46,
      G5: 783.99,
    };
    this.melody = [
      [N.G4, 300], [N.G4, 200], [N.A4, 500], [N.G4, 500], [N.C5, 500], [N.B4, 900],
      [0, 200],
      [N.G4, 300], [N.G4, 200], [N.A4, 500], [N.G4, 500], [N.D5, 500], [N.C5, 900],
      [0, 200],
      [N.G4, 300], [N.G4, 200], [N.G5, 500], [N.E5, 500], [N.C5, 500], [N.B4, 500], [N.A4, 800],
      [0, 200],
      [N.F5, 300], [N.F5, 200], [N.E5, 500], [N.C5, 500], [N.D5, 500], [N.C5, 1100],
      [0, 800],
    ];
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.analyser = this.ctx.createAnalyser();
        this.analyser.fftSize = 256;
        this.levelBuffer = new Uint8Array(this.analyser.fftSize);
        this.analyser.connect(this.ctx.destination);
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 1;
        this.masterGain.connect(this.analyser);
      }
    }
    if (this.ctx?.state === 'suspended') this.ctx.resume();
  }

  playNote(freq, duration) {
    if (!this.ctx || !this.isPlaying || freq === 0) return;
    const now = this.ctx.currentTime;
    const seconds = duration / 1000;
    const main = this.ctx.createOscillator();
    const mainGain = this.ctx.createGain();
    const overtone = this.ctx.createOscillator();
    const overtoneGain = this.ctx.createGain();

    main.type = 'sine';
    main.frequency.setValueAtTime(freq, now);
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    mainGain.gain.setValueAtTime(0, now);
    mainGain.gain.linearRampToValueAtTime(0.12, now + 0.04);
    mainGain.gain.exponentialRampToValueAtTime(0.001, now + seconds + 0.4);
    overtoneGain.gain.setValueAtTime(0, now);
    overtoneGain.gain.linearRampToValueAtTime(0.025, now + 0.03);
    overtoneGain.gain.exponentialRampToValueAtTime(0.001, now + seconds + 0.25);

    main.connect(mainGain);
    mainGain.connect(this.masterGain || this.analyser || this.ctx.destination);
    overtone.connect(overtoneGain);
    overtoneGain.connect(this.masterGain || this.analyser || this.ctx.destination);
    main.start(now);
    overtone.start(now);
    main.stop(now + seconds + 0.5);
    overtone.stop(now + seconds + 0.3);
  }

  start() {
    this.init();
    if (!this.ctx || this.isPlaying) return;
    this.isPlaying = true;
    this.step();
  }

  step() {
    if (!this.isPlaying) return;
    const [frequency, duration] = this.melody[this.noteIndex];
    this.playNote(frequency, duration);
    this.noteIndex += 1;
    if (this.noteIndex >= this.melody.length) {
      this.noteIndex = 0;
      this.loopCount += 1;
    }
    this.timer = setTimeout(() => this.step(), duration);
  }

  stop() {
    this.isPlaying = false;
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.start();
    return this.isPlaying;
  }

  getLevel() {
    if (!this.isPlaying || !this.analyser || !this.levelBuffer) return 0;
    this.analyser.getByteTimeDomainData(this.levelBuffer);
    let sum = 0;
    for (const sample of this.levelBuffer) {
      const value = (sample - 128) / 128;
      sum += value * value;
    }
    return Math.min(1, Math.sqrt(sum / this.levelBuffer.length) * 12);
  }

  fadeTo(value, duration = 0.8) {
    if (!this.ctx || !this.masterGain) return;
    const gain = this.masterGain.gain;
    const now = this.ctx.currentTime;
    gain.cancelScheduledValues(now);
    gain.setValueAtTime(gain.value, now);
    gain.linearRampToValueAtTime(value, now + duration);
  }
}
