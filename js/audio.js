// Synthèse sonore et ambiance maritime via l'API Web Audio (aucun fichier externe)

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.ambientGain = null;
    this.ambientFilter = null;
    this.ambientSource = null;
    this.swellOsc = null;
    this.swellGain = null;
    this.enabled = true;
    this.initialized = false;
    this.currentMood = 'storm';
    this.lastTypeTick = 0;
  }

  setEnabled(enabled) {
    this.enabled = Boolean(enabled);
    if (!this.initialized || !this.masterGain || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(this.enabled ? 0.52 : 0.0001, now, 0.15);
  }

  isEnabled() {
    return this.enabled;
  }

  unlock() {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return;
    }

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    try {
      this.ctx = new AudioContextClass();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.enabled ? 0.52 : 0.0001;
      this.masterGain.connect(this.ctx.destination);

      this.initAmbientBed();
      this.initialized = true;
      this.setMood(this.currentMood);
    } catch {
      this.initialized = false;
    }
  }

  initAmbientBed() {
    if (!this.ctx || !this.masterGain) return;

    // Bruit rose filtré pour pluie / ressac lointain
    const bufferSize = this.ctx.sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < bufferSize; i += 1) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.018) * 0.4;
    }

    this.ambientSource = this.ctx.createBufferSource();
    this.ambientSource.buffer = buffer;
    this.ambientSource.loop = true;

    this.ambientFilter = this.ctx.createBiquadFilter();
    this.ambientFilter.type = 'lowpass';
    this.ambientFilter.frequency.value = 460;
    this.ambientFilter.Q.value = 0.8;

    this.ambientGain = this.ctx.createGain();
    this.ambientGain.gain.value = 0.08;

    this.ambientSource.connect(this.ambientFilter);
    this.ambientFilter.connect(this.ambientGain);
    this.ambientGain.connect(this.masterGain);
    this.ambientSource.start();

    // Bourdon grave très subtil (houle / phare)
    this.swellOsc = this.ctx.createOscillator();
    this.swellOsc.type = 'sine';
    this.swellOsc.frequency.value = 55;

    this.swellGain = this.ctx.createGain();
    this.swellGain.gain.value = 0.018;

    this.swellOsc.connect(this.swellGain);
    this.swellGain.connect(this.masterGain);
    this.swellOsc.start();

    // Modulation lente de la houle
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.11;
    lfoGain.gain.value = 140;
    lfo.connect(lfoGain);
    lfoGain.connect(this.ambientFilter.frequency);
    lfo.start();
  }

  setMood(mood) {
    this.currentMood = mood || 'storm';
    if (!this.initialized || !this.ctx || !this.ambientFilter || !this.ambientGain || !this.swellGain || !this.swellOsc) {
      return;
    }

    const presets = {
      harbor: { freq: 520, rain: 0.11, swell: 0.016, pitch: 55 },
      storm: { freq: 680, rain: 0.14, swell: 0.024, pitch: 49 },
      tavern: { freq: 260, rain: 0.045, swell: 0.010, pitch: 62 },
      clinic: { freq: 220, rain: 0.032, swell: 0.008, pitch: 58 },
      boat: { freq: 600, rain: 0.13, swell: 0.028, pitch: 46 },
      courtyard: { freq: 560, rain: 0.11, swell: 0.020, pitch: 52 },
      interior: { freq: 280, rain: 0.045, swell: 0.015, pitch: 55 },
      radio: { freq: 390, rain: 0.055, swell: 0.020, pitch: 65 },
      stairs: { freq: 310, rain: 0.055, swell: 0.024, pitch: 50 },
      lantern: { freq: 720, rain: 0.125, swell: 0.026, pitch: 55 },
      bunker: { freq: 190, rain: 0.028, swell: 0.032, pitch: 41 },
      dawn: { freq: 380, rain: 0.04, swell: 0.012, pitch: 65 },
    };

    const target = presets[this.currentMood] || presets.storm;
    const now = this.ctx.currentTime;
    this.ambientFilter.frequency.setTargetAtTime(target.freq, now, 0.8);
    this.ambientGain.gain.setTargetAtTime(target.rain, now, 0.8);
    this.swellGain.gain.setTargetAtTime(target.swell, now, 1.0);
    this.swellOsc.frequency.setTargetAtTime(target.pitch, now, 1.2);
  }

  canPlay() {
    if (!this.enabled) return false;
    if (!this.initialized) this.unlock();
    return Boolean(this.ctx && this.masterGain && this.ctx.state === 'running');
  }

  playTone({ freq = 440, endFreq = null, duration = 0.16, type = 'sine', gain = 0.08, delay = 0 }) {
    if (!this.canPlay()) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const amp = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    amp.gain.setValueAtTime(0.0001, now);
    amp.gain.linearRampToValueAtTime(gain, now + Math.min(0.02, duration * 0.2));
    amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(amp);
    amp.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  playClick() {
    this.playTone({ freq: 290, endFreq: 210, duration: 0.06, type: 'triangle', gain: 0.045 });
  }

  playChoice() {
    this.playTone({ freq: 220, endFreq: 277, duration: 0.11, type: 'sine', gain: 0.055 });
  }

  playTypeTick() {
    const nowMs = performance.now();
    if (nowMs - this.lastTypeTick < 68) return;
    this.lastTypeTick = nowMs;
    this.playTone({
      freq: 520 + Math.random() * 110,
      endFreq: 240,
      duration: 0.022,
      type: 'triangle',
      gain: 0.008,
    });
  }

  playClue() {
    this.playTone({ freq: 523.25, duration: 0.32, type: 'sine', gain: 0.075, delay: 0 });
    this.playTone({ freq: 659.25, duration: 0.42, type: 'sine', gain: 0.065, delay: 0.11 });
    this.playTone({ freq: 783.99, duration: 0.56, type: 'triangle', gain: 0.032, delay: 0.22 });
  }

  playItem() {
    this.playTone({ freq: 392, duration: 0.18, type: 'triangle', gain: 0.065, delay: 0 });
    this.playTone({ freq: 587.33, duration: 0.34, type: 'sine', gain: 0.065, delay: 0.09 });
  }

  playRadioBeep() {
    this.playTone({ freq: 880, duration: 0.09, type: 'sine', gain: 0.035, delay: 0 });
    this.playTone({ freq: 880, duration: 0.22, type: 'sine', gain: 0.035, delay: 0.14 });
    this.playTone({ freq: 880, duration: 0.09, type: 'sine', gain: 0.035, delay: 0.42 });
  }

  playRadioTune(proximity) {
    // proximity: 0 (loin) -> 1 (verrouillé sur 448 kHz)
    const p = Math.max(0, Math.min(1, proximity));
    const freq = 320 + p * 560 + (1 - p) * (Math.random() * 180 - 90);
    this.playTone({
      freq,
      endFreq: freq * 0.98,
      duration: 0.055,
      type: p > 0.85 ? 'sine' : 'sawtooth',
      gain: 0.014 + p * 0.02,
    });
  }

  playRadioLock() {
    this.playTone({ freq: 587.33, duration: 0.12, type: 'sine', gain: 0.06, delay: 0 });
    this.playTone({ freq: 880, duration: 0.28, type: 'sine', gain: 0.07, delay: 0.1 });
  }

  playTapePlayback() {
    if (!this.canPlay()) return;
    // Souffle bande magnétique court + tonalités VHF
    const duration = 2.6;
    const bufferSize = Math.floor(this.ctx.sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * 0.12;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1400;
    bp.Q.value = 1.6;

    const g = this.ctx.createGain();
    const now = this.ctx.currentTime;
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.11, now + 0.12);
    g.gain.setValueAtTime(0.09, now + duration - 0.2);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(bp);
    bp.connect(g);
    g.connect(this.masterGain);
    src.start(now);

    this.playTone({ freq: 1020, duration: 0.09, type: 'sine', gain: 0.03, delay: 0.15 });
    this.playTone({ freq: 760, duration: 0.16, type: 'sine', gain: 0.025, delay: 0.72 });
    this.playTone({ freq: 1020, duration: 0.11, type: 'sine', gain: 0.03, delay: 1.55 });
    this.playTone({ freq: 520, duration: 0.14, type: 'triangle', gain: 0.028, delay: 2.2 });
  }

  playTransition() {
    if (!this.canPlay()) return;
    this.playTone({ freq: 110, endFreq: 98, duration: 0.9, type: 'sine', gain: 0.055, delay: 0 });
    this.playTone({ freq: 164.81, endFreq: 146.83, duration: 0.85, type: 'triangle', gain: 0.025, delay: 0.04 });
  }

  playDanger() {
    this.playTone({ freq: 146.83, duration: 0.45, type: 'sawtooth', gain: 0.028, delay: 0 });
    this.playTone({ freq: 155.56, duration: 0.5, type: 'sine', gain: 0.042, delay: 0.06 });
  }

  playEnding(tone = 'hopeful') {
    if (tone === 'hopeful') {
      const notes = [261.63, 329.63, 392.0, 523.25];
      notes.forEach((n, idx) => {
        this.playTone({ freq: n, duration: 1.4, type: 'sine', gain: 0.055, delay: idx * 0.14 });
      });
    } else if (tone === 'mystery') {
      const notes = [220, 261.63, 329.63, 415.3];
      notes.forEach((n, idx) => {
        this.playTone({ freq: n, duration: 1.6, type: 'triangle', gain: 0.045, delay: idx * 0.18 });
      });
    } else {
      const notes = [220, 207.65, 164.81];
      notes.forEach((n, idx) => {
        this.playTone({ freq: n, duration: 1.6, type: 'sine', gain: 0.052, delay: idx * 0.24 });
      });
    }
  }
}

export const sound = new SoundEngine();
