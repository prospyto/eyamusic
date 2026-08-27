'use client';

import { MusicGenreId } from '@/types/izimelo';

// High-definition studio backing tracks (Royalty-free mastered instrumental soundbeds)
const GENRE_STUDIO_AUDIO_TRACKS: Record<MusicGenreId, string[]> = {
  afrobeat: [
    'https://cdn.freesound.org/previews/573/573629_11861866-lq.mp3', // Afrobeat drums & percussion groove
    'https://actions.google.com/sounds/v1/foley/rhythm_and_blues_beat.ogg',
  ],
  amapiano: [
    'https://cdn.freesound.org/previews/683/683935_11861866-lq.mp3', // Amapiano log drum groove
    'https://actions.google.com/sounds/v1/foley/smooth_funky_groove.ogg',
  ],
  zouglou: [
    'https://cdn.freesound.org/previews/518/518698_11861866-lq.mp3', // Fast West African percussions & party rhythm
    'https://actions.google.com/sounds/v1/foley/quick_tempo_dance_beat.ogg',
  ],
  acoustic: [
    'https://actions.google.com/sounds/v1/foley/acoustic_guitar_strumming.ogg',
    'https://cdn.freesound.org/previews/612/612081_11861866-lq.mp3',
  ],
  gospel: [
    'https://actions.google.com/sounds/v1/foley/organ_chords_uplifting.ogg',
    'https://cdn.freesound.org/previews/588/588142_11861866-lq.mp3',
  ],
  rnb: [
    'https://actions.google.com/sounds/v1/foley/rhythm_and_blues_beat.ogg',
    'https://cdn.freesound.org/previews/654/654109_11861866-lq.mp3',
  ],
  reggae: [
    'https://actions.google.com/sounds/v1/foley/reggae_dub_loop.ogg',
    'https://cdn.freesound.org/previews/573/573629_11861866-lq.mp3',
  ],
  pop: [
    'https://actions.google.com/sounds/v1/foley/pop_dance_groove.ogg',
    'https://cdn.freesound.org/previews/518/518698_11861866-lq.mp3',
  ]
};

class IzimeloAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private currentGenre: MusicGenreId = 'afrobeat';
  private bpm: number = 110;
  private currentStep: number = 0;
  private intervalId: number | null = null;
  private gainNode: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private currentTime: number = 0;
  private duration: number = 45; // 45 seconds demo preview
  private listeners: ((time: number, isPlaying: boolean) => void)[] = [];
  private speechUtterance: SpeechSynthesisUtterance | null = null;
  private studioAudio: HTMLAudioElement | null = null;
  private isStudioAudioLoaded: boolean = false;

  public init(): boolean {
    if (typeof window === 'undefined') return false;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.value = 0.85;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.gainNode.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return true;
  }

  public getAnalyserData(): Uint8Array {
    if (!this.analyser) return new Uint8Array(32);
    const dataArray = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(dataArray);
    return dataArray;
  }

  public play(genre: MusicGenreId = 'afrobeat', bpm: number = 110, lyricsText?: string): void {
    this.init();
    if (!this.ctx || !this.gainNode) return;

    this.currentGenre = genre;
    this.bpm = Math.max(60, Math.min(160, bpm));
    this.isPlaying = true;
    this.currentStep = 0;

    // 1. Play real studio audio track if available
    this.playStudioAudio(genre);

    const stepIntervalMs = (60 / this.bpm / 4) * 1000; // 16th notes

    if (this.intervalId) clearInterval(this.intervalId);

    // 2. If lyrics provided, trigger speech narration synchronized with music
    if (lyricsText && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const cleanSnippet = lyricsText.replace(/\[.*?\]/g, '').slice(0, 220);
        this.speechUtterance = new SpeechSynthesisUtterance(cleanSnippet);
        this.speechUtterance.rate = this.bpm > 115 ? 1.05 : 0.95;
        this.speechUtterance.pitch = 1.05;
        this.speechUtterance.lang = 'fr-FR';
        window.speechSynthesis.speak(this.speechUtterance);
      } catch {
        // Speech synthesis optional
      }
    }

    // 3. Keep synthesized layer & waveform equalizer active
    this.intervalId = window.setInterval(() => {
      if (!this.ctx || !this.isPlaying) return;
      this.triggerStep(this.currentStep, this.currentGenre);
      this.currentStep = (this.currentStep + 1) % 64;
      this.currentTime += stepIntervalMs / 1000;
      
      if (this.currentTime >= this.duration) {
        this.currentTime = 0;
      }
      this.notifyListeners();
    }, stepIntervalMs);

    this.notifyListeners();
  }

  private playStudioAudio(genre: MusicGenreId): void {
    if (typeof window === 'undefined') return;
    try {
      if (this.studioAudio) {
        this.studioAudio.pause();
        this.studioAudio.currentTime = 0;
      }
      const tracks = GENRE_STUDIO_AUDIO_TRACKS[genre] || GENRE_STUDIO_AUDIO_TRACKS.afrobeat;
      const selectedTrack = tracks[0];
      
      this.studioAudio = new Audio(selectedTrack);
      this.studioAudio.loop = true;
      this.studioAudio.volume = 0.75;
      this.studioAudio.crossOrigin = 'anonymous';

      const playPromise = this.studioAudio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            this.isStudioAudioLoaded = true;
          })
          .catch(() => {
            // Fallback gracefully to Web Audio synthesizer if stream is blocked by browser policy
            this.isStudioAudioLoaded = false;
          });
      }
    } catch {
      this.isStudioAudioLoaded = false;
    }
  }

  public pause(): void {
    this.isPlaying = false;
    if (this.studioAudio) {
      this.studioAudio.pause();
    }
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.pause();
      } catch {
        // ignore
      }
    }
    this.notifyListeners();
  }

  public stop(): void {
    this.isPlaying = false;
    this.currentTime = 0;
    this.currentStep = 0;
    if (this.studioAudio) {
      this.studioAudio.pause();
      this.studioAudio.currentTime = 0;
    }
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    this.notifyListeners();
  }

  public seek(targetSeconds: number): void {
    this.currentTime = Math.max(0, Math.min(this.duration, targetSeconds));
    if (this.studioAudio) {
      this.studioAudio.currentTime = this.currentTime % (this.studioAudio.duration || 30);
    }
    this.notifyListeners();
  }

  public setVolume(val: number): void {
    const clamped = Math.max(0, Math.min(1, val));
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.setValueAtTime(clamped, this.ctx.currentTime);
    }
    if (this.studioAudio) {
      this.studioAudio.volume = clamped;
    }
  }

  public subscribe(cb: (time: number, isPlaying: boolean) => void): () => void {
    this.listeners.push(cb);
    return () => {
      this.listeners = this.listeners.filter(l => l !== cb);
    };
  }

  private notifyListeners(): void {
    this.listeners.forEach(cb => cb(this.currentTime, this.isPlaying));
  }

  public getPlaybackState() {
    return {
      isPlaying: this.isPlaying,
      currentTime: this.currentTime,
      duration: this.duration,
      genre: this.currentGenre,
      bpm: this.bpm,
    };
  }

  /* --- SYNTHESIS INSTRUMENTS --- */

  private triggerStep(step: number, genre: MusicGenreId): void {
    if (!this.ctx || !this.gainNode) return;
    const now = this.ctx.currentTime;
    const step16 = step % 16;
    const step32 = step % 32;

    switch (genre) {
      case 'afrobeat':
        this.playAfrobeatPattern(step16, step32, now);
        break;
      case 'amapiano':
        this.playAmapianoPattern(step16, step32, now);
        break;
      case 'zouglou':
        this.playZouglouPattern(step16, step32, now);
        break;
      case 'acoustic':
        this.playAcousticPattern(step16, step32, now);
        break;
      case 'gospel':
        this.playGospelPattern(step16, step32, now);
        break;
      case 'rnb':
        this.playRnbPattern(step16, step32, now);
        break;
      case 'reggae':
        this.playReggaePattern(step16, step32, now);
        break;
      case 'pop':
      default:
        this.playPopPattern(step16, step32, now);
        break;
    }
  }

  // AFROBEAT: Syncopated kick, offbeat snare/rim, shaker polyrhythm, buoyant bass, marimba riff
  private playAfrobeatPattern(s16: number, s32: number, now: number): void {
    // Kick (Syncopated Afrobeat groove: 0, 6, 10, 14)
    if (s16 === 0 || s16 === 6 || s16 === 10 || s16 === 14) {
      this.synthKick(now, 120, 48, 0.25, 0.8);
    }
    // Snare / Rimshot on 4, 12 + ghost on 7
    if (s16 === 4 || s16 === 12) {
      this.synthSnare(now, 260, 0.15, 0.7);
    } else if (s16 === 7) {
      this.synthSnare(now, 380, 0.08, 0.35);
    }
    // Shaker / Hi-Hat on every 16th note with swing emphasis
    const hatVol = (s16 % 2 === 0) ? 0.2 : 0.45;
    this.synthHiHat(now, hatVol, 0.04);

    // Bassline (F Major / D minor Afro groove)
    const afroBassNotes = [130.81, 146.83, 174.61, 196.00, 146.83, 130.81, 116.54, 130.81];
    const bassIdx = Math.floor(s32 / 4) % afroBassNotes.length;
    if (s16 === 0 || s16 === 3 || s16 === 6 || s16 === 10 || s16 === 13) {
      this.synthBass(now, afroBassNotes[bassIdx] / 2, 0.28, 'sawtooth');
    }

    // Melodic Marimba / Kalimba hook
    const afroMelody = [523.25, 587.33, 659.25, 783.99, 880.00, 783.99, 659.25, 587.33];
    if (s16 === 2 || s16 === 5 || s16 === 8 || s16 === 11 || s16 === 14) {
      const melNote = afroMelody[(s32 + s16) % afroMelody.length];
      this.synthPluck(now, melNote, 0.22, 0.3);
    }
  }

  // AMAPIANO: Heavy log drum sub-pitch drop, shaker rattle, jazzy Rhodes piano chords
  private playAmapianoPattern(s16: number, s32: number, now: number): void {
    // Log Drum (Characteristic Amapiano sub roll)
    if (s16 === 0 || s16 === 6 || s16 === 8 || s16 === 11 || s16 === 14) {
      this.synthLogDrum(now, 85, 38, 0.35);
    }
    // Shakers & Percussions
    this.synthHiHat(now, 0.3, 0.03);
    if (s16 === 4 || s16 === 12) {
      this.synthSnare(now, 220, 0.12, 0.5);
    }
    // Amapiano chords (Jazz Soul Rhodes chords on 2, 8, 14)
    if (s16 === 2 || s16 === 8) {
      this.synthChord(now, [261.63, 329.63, 392.00, 493.88], 0.6, 'sine'); // Cmaj7
    } else if (s16 === 14) {
      this.synthChord(now, [220.00, 261.63, 329.63, 392.00], 0.5, 'sine'); // Am7
    }
  }

  // ZOUGLOU / COUPÉ-DÉCALÉ: Fast four-on-the-floor kick, clapping, bright organ/guitar riffs
  private playZouglouPattern(s16: number, s32: number, now: number): void {
    // 4 on the floor kick
    if (s16 % 4 === 0) {
      this.synthKick(now, 140, 55, 0.22, 0.9);
    }
    // Claps / Snare on 4, 12
    if (s16 === 4 || s16 === 12) {
      this.synthClap(now, 0.8);
    }
    // Syncopated high bell / cowbell
    if (s16 === 3 || s16 === 6 || s16 === 9 || s16 === 11 || s16 === 14) {
      this.synthPluck(now, 987.77, 0.1, 0.4);
    }
    // Bright Zouglou Lead / Organ chord
    const zouglouChords = [
      [261.63, 329.63, 392.00], // C
      [349.23, 440.00, 523.25], // F
      [392.00, 493.88, 587.33], // G
      [349.23, 440.00, 523.25], // F
    ];
    const chordIdx = Math.floor(s32 / 8) % zouglouChords.length;
    if (s16 % 4 === 2) {
      this.synthChord(now, zouglouChords[chordIdx], 0.25, 'triangle');
    }
  }

  // ACOUSTIC GUITAR: Arpeggiated nylon acoustic notes + soft warm kick + gentle tambourine
  private playAcousticPattern(s16: number, s32: number, now: number): void {
    // Soft acoustic kick on 0 and 8
    if (s16 === 0 || s16 === 8) {
      this.synthKick(now, 90, 42, 0.2, 0.5);
    }
    // Soft brush on 4, 12
    if (s16 === 4 || s16 === 12) {
      this.synthHiHat(now, 0.2, 0.08);
    }
    // Arpeggiated guitar pattern (G major - Em - C - D)
    const acousticArp = [
      [196.00, 246.94, 293.66, 392.00, 493.88], // G
      [164.81, 196.00, 246.94, 329.63, 392.00], // Em
      [130.81, 164.81, 196.00, 261.63, 329.63], // C
      [146.83, 185.00, 220.00, 293.66, 370.00], // D
    ];
    const chordGroup = Math.floor(s32 / 8) % acousticArp.length;
    const noteInChord = acousticArp[chordGroup][s16 % 5];
    this.synthPluck(now, noteInChord, 0.35, 0.35);
  }

  // GOSPEL: Hammond organ chords swell, piano flourishes, handclaps, warm choir bass
  private playGospelPattern(s16: number, s32: number, now: number): void {
    if (s16 === 0 || s16 === 8) {
      this.synthKick(now, 100, 44, 0.3, 0.7);
    }
    if (s16 === 4 || s16 === 12) {
      this.synthClap(now, 0.65);
    }
    // Gospel organ chords (Bb - Eb - F - Gm)
    if (s16 === 0 || s16 === 8) {
      this.synthChord(now, [233.08, 293.66, 349.23, 440.00], 0.8, 'sine');
    }
    // Piano high grace notes
    if (s16 === 6 || s16 === 14) {
      this.synthPluck(now, 698.46, 0.4, 0.4);
    }
  }

  // R&B: Deep 808 sub bass, neo-soul electric piano, finger snaps
  private playRnbPattern(s16: number, s32: number, now: number): void {
    if (s16 === 0 || s16 === 10) {
      this.synthKick(now, 90, 36, 0.4, 0.85);
    }
    if (s16 === 4 || s16 === 12) {
      this.synthSnare(now, 320, 0.09, 0.6);
    }
    if (s16 % 2 === 0) {
      this.synthHiHat(now, 0.25, 0.03);
    }
    // Neo Soul Chord (DbMaj9 - Bbm7 - Ebm7 - Ab13)
    if (s16 === 0 || s16 === 8) {
      this.synthChord(now, [277.18, 349.23, 415.30, 523.25], 0.9, 'sine');
    }
  }

  // REGGAE: One drop kick on 8, skank guitar chords on upbeats (2, 6, 10, 14), deep dub bass
  private playReggaePattern(s16: number, s32: number, now: number): void {
    // One drop kick on beat 3 (step 8) + snare
    if (s16 === 8) {
      this.synthKick(now, 110, 45, 0.3, 0.9);
      this.synthSnare(now, 240, 0.18, 0.8);
    }
    // Skank chords on upbeats (2, 6, 10, 14)
    if (s16 === 2 || s16 === 6 || s16 === 10 || s16 === 14) {
      this.synthChord(now, [329.63, 392.00, 493.88], 0.1, 'sawtooth');
    }
    // Dub bassline
    if (s16 === 0 || s16 === 4 || s16 === 12) {
      this.synthBass(now, 82.41, 0.35, 'sine');
    }
  }

  // POP: Upbeat kick, snare, synth arp
  private playPopPattern(s16: number, s32: number, now: number): void {
    if (s16 % 4 === 0) {
      this.synthKick(now, 130, 50, 0.25, 0.85);
    }
    if (s16 === 4 || s16 === 12) {
      this.synthSnare(now, 250, 0.15, 0.7);
    }
    this.synthHiHat(now, 0.2, 0.04);
    if (s16 % 2 === 0) {
      this.synthPluck(now, 440 + (s16 * 20), 0.15, 0.3);
    }
  }

  /* --- LOW LEVEL SYNTH VOICES --- */

  private synthKick(time: number, startFreq: number, endFreq: number, duration: number, vol: number): void {
    if (!this.ctx || !this.gainNode) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.frequency.setValueAtTime(startFreq, time);
    osc.frequency.exponentialRampToValueAtTime(endFreq, time + duration);

    gain.gain.setValueAtTime(vol, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    osc.connect(gain);
    gain.connect(this.gainNode);

    osc.start(time);
    osc.stop(time + duration);
  }

  private synthLogDrum(time: number, startFreq: number, endFreq: number, duration: number): void {
    if (!this.ctx || !this.gainNode) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';

    osc.frequency.setValueAtTime(startFreq, time);
    osc.frequency.exponentialRampToValueAtTime(endFreq, time + duration * 0.7);

    gain.gain.setValueAtTime(0.9, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    osc.connect(gain);
    gain.connect(this.gainNode);

    osc.start(time);
    osc.stop(time + duration);
  }

  private synthSnare(time: number, pitch: number, duration: number, vol: number): void {
    if (!this.ctx || !this.gainNode) return;
    // Tone
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(pitch, time);
    oscGain.gain.setValueAtTime(vol * 0.6, time);
    oscGain.gain.exponentialRampToValueAtTime(0.001, time + duration);
    osc.connect(oscGain);
    oscGain.connect(this.gainNode);
    osc.start(time);
    osc.stop(time + duration);

    // Noise burst
    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = buffer;
    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(vol * 0.5, time);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, time + duration);
    whiteNoise.connect(noiseGain);
    noiseGain.connect(this.gainNode);
    whiteNoise.start(time);
    whiteNoise.stop(time + duration);
  }

  private synthHiHat(time: number, vol: number, duration: number): void {
    if (!this.ctx || !this.gainNode) return;
    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * 0.5;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    // Highpass filter for crisp hat
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(7000, time);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(vol, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.gainNode);

    noise.start(time);
    noise.stop(time + duration);
  }

  private synthClap(time: number, vol: number): void {
    if (!this.ctx || !this.gainNode) return;
    for (let i = 0; i < 3; i++) {
      this.synthSnare(time + (i * 0.015), 450, 0.06, vol * 0.4);
    }
  }

  private synthPluck(time: number, freq: number, duration: number, vol: number): void {
    if (!this.ctx || !this.gainNode) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    gain.gain.setValueAtTime(vol, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    osc.connect(gain);
    gain.connect(this.gainNode);

    osc.start(time);
    osc.stop(time + duration);
  }

  private synthBass(time: number, freq: number, duration: number, type: OscillatorType = 'sawtooth'): void {
    if (!this.ctx || !this.gainNode) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(320, time);

    gain.gain.setValueAtTime(0.6, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.gainNode);

    osc.start(time);
    osc.stop(time + duration);
  }

  private synthChord(time: number, freqs: number[], duration: number, type: OscillatorType = 'sine'): void {
    if (!this.ctx || !this.gainNode) return;
    freqs.forEach(f => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(f, time);
      gain.gain.setValueAtTime(0.18, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
      osc.connect(gain);
      gain.connect(this.gainNode!);
      osc.start(time);
      osc.stop(time + duration);
    });
  }
}

// Singleton global instance
export const audioEngine = typeof window !== 'undefined' ? new IzimeloAudioEngine() : ({} as IzimeloAudioEngine);
