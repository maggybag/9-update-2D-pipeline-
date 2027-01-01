// Live Web Audio engine for Section 1 (multi-clip VO + dynamic storytime score)
// - 0.00–6.14s: Punchy cheeky pop-mystery groove (124 BPM)
// - 6.14–7.90s: Dramatic tape-stop drop + ominous bowed drone + riser
// - 7.90–21.55s: Driving suspense thriller pulse + 10s clockwork build (112 BPM)
// - 21.55–42.25s: 3 Weeks Ago classroom tension pulse + staccato strings
// - 42.25–107.01s: Warm bouncy June indie-pop / lo-fi groove (96 BPM)
// - 107.01–127.52s: Bittersweet August call arpeggio + crisp hang-up sting
// All 3 real uploaded WAV files auto-load and drive the exact voice envelope.

import {
  C2,
  C3,
  getShotAt,
  SECTION1_CLIPS,
  SILENCE_DROP_END,
  SILENCE_DROP_START,
  SfxKind,
} from './timeline';

const HOOK_END = 21.55;

class SliceAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private voBuffers: [AudioBuffer | null, AudioBuffer | null, AudioBuffer | null] = [null, null, null];
  private voSource: AudioBufferSourceNode | null = null;
  private voGain: GainNode | null = null;
  private activeClipIndex: 0 | 1 | 2 | null = null;
  private loadedUrls: [string | null, string | null, string | null] = [null, null, null];
  private loadingUrlPromise: Promise<number> | null = null;
  private muted = false;
  private musicEnabled = true;
  private lastBeatKey = '';

  private droneOscA: OscillatorNode | null = null;
  private droneOscB: OscillatorNode | null = null;
  private droneGain: GainNode | null = null;
  private masterComp: DynamicsCompressorNode | null = null;
  private dropEntered = false;
  private dropImpactFired = false;
  private riserFired = false;
  private climaxRiserFired = false;
  private revealHitFired = false;
  private wipeHitFired = false;
  private noiseBuffer: AudioBuffer | null = null;

  private readonly MUSIC_SETUP_GAIN = 0.44;
  private readonly MUSIC_SUSPENSE_GAIN = 0.42;
  private readonly MUSIC_FLASHBACK_GAIN = 0.34;
  private readonly MUSIC_QUIET_GAIN = 0.25;

  public ensureContext(): AudioContext {
    if (!this.ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AC();
      this.masterGain = this.ctx.createGain();
      this.masterComp = this.ctx.createDynamicsCompressor();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.voGain = this.ctx.createGain();

      this.masterComp.threshold.value = -12;
      this.masterComp.knee.value = 18;
      this.masterComp.ratio.value = 3.2;
      this.masterComp.attack.value = 0.008;
      this.masterComp.release.value = 0.14;

      this.masterGain.gain.value = this.muted ? 0 : 1.0;
      this.musicGain.gain.value = this.musicEnabled ? this.MUSIC_SETUP_GAIN : 0;
      this.sfxGain.gain.value = 0.84;
      this.voGain.gain.value = 1.02;

      this.musicGain.connect(this.masterComp);
      this.sfxGain.connect(this.masterComp);
      this.masterComp.connect(this.masterGain);
      // Keep VO cleanly above the compressed music/SFX bed without pumping
      this.voGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setMuted(m: boolean) {
    this.muted = m;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(m ? 0 : 1.0, this.ctx.currentTime, 0.03);
    }
  }

  public setMusicEnabled(on: boolean) {
    this.musicEnabled = on;
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setTargetAtTime(on ? this.MUSIC_SETUP_GAIN : 0, this.ctx.currentTime, 0.06);
    }
  }

  public async loadVoiceUrl(url: string, clipIndex: 0 | 1 | 2 = 0): Promise<number> {
    const existing = this.voBuffers[clipIndex];
    if (this.loadedUrls[clipIndex] === url && existing) {
      return existing.duration;
    }
    if (clipIndex === 0 && this.loadingUrlPromise) {
      return this.loadingUrlPromise;
    }
    const p = (async () => {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`Failed to fetch audio (${res.status})`);
        const arr = await res.arrayBuffer();
        const ctx = this.ensureContext();
        const decoded = await ctx.decodeAudioData(arr);
        this.voBuffers[clipIndex] = decoded;
        this.loadedUrls[clipIndex] = url;
        return decoded.duration;
      } finally {
        if (clipIndex === 0) this.loadingUrlPromise = null;
      }
    })();
    if (clipIndex === 0) this.loadingUrlPromise = p;
    return p;
  }

  public async loadClipFile(clipIndex: 0 | 1 | 2, file: File): Promise<number> {
    const ctx = this.ensureContext();
    const arr = await file.arrayBuffer();
    const decoded = await ctx.decodeAudioData(arr);
    this.voBuffers[clipIndex] = decoded;
    this.loadedUrls[clipIndex] = null;
    return decoded.duration;
  }

  public async loadVoiceFile(file: File): Promise<number> {
    return this.loadClipFile(0, file);
  }

  public clearVoiceFile(clipIndex: 0 | 1 | 2 = 0) {
    if (this.activeClipIndex === clipIndex) this.stopVoice();
    this.voBuffers[clipIndex] = null;
    this.loadedUrls[clipIndex] = null;
  }

  public hasClip(clipIndex: 0 | 1 | 2): boolean {
    return this.voBuffers[clipIndex] !== null;
  }

  public getClipDuration(clipIndex: 0 | 1 | 2): number | null {
    return this.voBuffers[clipIndex]?.duration ?? null;
  }

  public hasVoice(): boolean {
    return this.voBuffers.some((b) => b !== null);
  }

  public getActiveClipIndex(): 0 | 1 | 2 | null {
    return this.activeClipIndex;
  }

  private voStartCtxTime = 0;
  private voStartGlobalOffset = 0;
  private voPlaying = false;

  public getVoicePlaybackTime(): number | null {
    if (!this.voPlaying || !this.ctx || this.activeClipIndex === null) return null;
    const buf = this.voBuffers[this.activeClipIndex];
    if (!buf) return null;
    const elapsed = Math.max(0, this.ctx.currentTime - this.voStartCtxTime);
    const clipStart = SECTION1_CLIPS[this.activeClipIndex].start;
    const globalTime = this.voStartGlobalOffset + elapsed;
    const localTime = globalTime - clipStart;
    if (localTime >= buf.duration) {
      return null;
    }
    return globalTime;
  }

  private findClipIndexAt(globalTimeSec: number): 0 | 1 | 2 {
    for (const c of SECTION1_CLIPS) {
      if (globalTimeSec >= c.start && globalTimeSec < c.end) return c.index;
    }
    return 2;
  }

  /** Computes a smoothed 0..1 RMS voice envelope around globalTimeSec from the matching clip buffer. */
  public getVoiceAmplitudeAt(globalTimeSec: number): number {
    const idx = this.findClipIndexAt(globalTimeSec);
    const buf = this.voBuffers[idx];
    const localSec = globalTimeSec - SECTION1_CLIPS[idx].start;
    if (!buf || localSec < 0 || localSec >= buf.duration) return 0;
    const sr = buf.sampleRate;
    const ch = buf.getChannelData(0);
    const halfWin = Math.max(1, Math.floor(sr * 0.022));
    const center = Math.floor(localSec * sr);
    const start = Math.max(0, center - halfWin);
    const end = Math.min(ch.length, center + halfWin);
    if (end <= start) return 0;
    let sumSq = 0;
    const step = Math.max(1, Math.floor((end - start) / 160));
    let count = 0;
    for (let i = start; i < end; i += step) {
      const s = ch[i];
      sumSq += s * s;
      count += 1;
    }
    const rms = count > 0 ? Math.sqrt(sumSq / count) : 0;
    return Math.max(0, Math.min(1, (rms - 0.015) * 5.6));
  }

  public startVoiceFrom(globalOffsetSec: number) {
    this.stopVoice();
    const idx = this.findClipIndexAt(globalOffsetSec);
    const buf = this.voBuffers[idx];
    if (!buf || !this.voGain) return;
    const clipStart = SECTION1_CLIPS[idx].start;
    const localOffset = Math.max(0, globalOffsetSec - clipStart);
    if (localOffset >= buf.duration) return;

    const ctx = this.ensureContext();
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.connect(this.voGain);
    this.voStartCtxTime = ctx.currentTime;
    this.voStartGlobalOffset = globalOffsetSec;
    this.activeClipIndex = idx;
    this.voPlaying = true;
    src.onended = () => {
      if (this.voSource === src) {
        this.voPlaying = false;
        this.activeClipIndex = null;
      }
    };
    src.start(0, localOffset);
    this.voSource = src;
  }

  public isVoicePlayingForClip(clipIndex: 0 | 1 | 2): boolean {
    return this.voPlaying && this.activeClipIndex === clipIndex;
  }

  public stopVoice() {
    this.voPlaying = false;
    this.activeClipIndex = null;
    this.setDroneLevel(0);
    if (this.voSource) {
      try {
        this.voSource.stop();
        this.voSource.disconnect();
      } catch {
        // already stopped
      }
      this.voSource = null;
    }
  }

  public resetMusic() {
    this.lastBeatKey = '';
    this.dropEntered = false;
    this.dropImpactFired = false;
    this.riserFired = false;
    this.climaxRiserFired = false;
    this.revealHitFired = false;
    this.wipeHitFired = false;
    this.setDroneLevel(0);
  }

  private setDroneLevel(level: number) {
    if (!this.ctx || !this.masterGain) return;
    if (!this.droneOscA) {
      this.droneOscA = this.ctx.createOscillator();
      this.droneOscB = this.ctx.createOscillator();
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 340;
      this.droneGain = this.ctx.createGain();
      this.droneOscA.type = 'sawtooth';
      this.droneOscB.type = 'triangle';
      this.droneOscA.frequency.value = 110;
      this.droneOscB.frequency.value = 164.81;
      this.droneGain.gain.value = 0;
      this.droneOscA.connect(lp);
      this.droneOscB.connect(lp);
      lp.connect(this.droneGain);
      this.droneGain.connect(this.masterGain);
      this.droneOscA.start();
      this.droneOscB.start();
    }
    this.droneGain!.gain.setTargetAtTime(level, this.ctx.currentTime, 0.08);
  }

  private playTapeStopSweep() {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(900, now);
    lp.frequency.exponentialRampToValueAtTime(140, now + 0.24);
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.24);
    g.gain.setValueAtTime(0.32, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    osc.connect(lp);
    lp.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.28);
  }

  private playRiser(dur = 0.42, peakVol = 0.24) {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.getNoiseBuffer();
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 2.0;
    bp.frequency.setValueAtTime(280, now);
    bp.frequency.exponentialRampToValueAtTime(3600, now + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.002, now);
    g.gain.exponentialRampToValueAtTime(peakVol, now + dur * 0.88);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur + 0.06);
    src.connect(bp);
    bp.connect(g);
    g.connect(this.masterGain);
    src.start(now);
    src.stop(now + dur + 0.08);
  }

  private playDropImpact(peakVol = 0.56) {
    if (!this.ctx || !this.musicGain || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.42);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(peakVol, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.52);
    osc.connect(g);
    g.connect(this.musicGain);
    osc.start(now);
    osc.stop(now + 0.56);

    const punch = this.ctx.createBufferSource();
    punch.buffer = this.getNoiseBuffer();
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1600, now);
    lp.frequency.exponentialRampToValueAtTime(220, now + 0.16);
    const pg = this.ctx.createGain();
    pg.gain.setValueAtTime(peakVol * 0.42, now);
    pg.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    punch.connect(lp);
    lp.connect(pg);
    pg.connect(this.musicGain);
    punch.start(now);
    punch.stop(now + 0.2);
  }

  public tickMusic(t: number, isPlaying: boolean) {
    if (!isPlaying || !this.musicEnabled || this.muted || !this.ctx || !this.musicGain) {
      this.setDroneLevel(0);
      return;
    }
    const ctx = this.ctx;

    if (t >= SILENCE_DROP_END - 0.4 && t < SILENCE_DROP_END + 0.08 && !this.riserFired) {
      this.riserFired = true;
      this.playRiser(0.4, 0.28);
    }
    if (t >= SILENCE_DROP_END && t < SILENCE_DROP_END + 0.25 && !this.dropImpactFired) {
      this.dropImpactFired = true;
      this.playDropImpact(0.62);
    }
    if (t >= 18.42 && t < 18.96 && !this.climaxRiserFired) {
      this.climaxRiserFired = true;
      this.playRiser(0.54, 0.3);
    }
    if (t >= 39.04 && t < 39.32 && !this.revealHitFired) {
      this.revealHitFired = true;
      this.playDropImpact(0.76);
    }
    if (t >= 42.06 && t < 42.25 && !this.wipeHitFired) {
      this.wipeHitFired = true;
      this.playDropImpact(0.84);
    }

    if (t >= SILENCE_DROP_START && t < SILENCE_DROP_END) {
      if (!this.dropEntered) {
        this.dropEntered = true;
        this.playTapeStopSweep();
      }
      this.musicGain.gain.setTargetAtTime(0, ctx.currentTime, 0.035);
      this.setDroneLevel(0.11);
      return;
    }

    // ── ROOM 108 FLASHBACK (21.55–42.25s): Exact Beat Sheet Sound Direction ──
    if (t >= HOOK_END && t < C2) {
      // Beat 1–2 + Beat 3 pre-click: sweet innocent marimba / Rhodes bed
      if (t < 26.22) {
        this.setDroneLevel(0);
        this.musicGain.gain.setTargetAtTime(0.32, ctx.currentTime, 0.06);
        const stepDur = 60 / 104 / 2;
        const step = Math.floor((t - HOOK_END) / stepDur);
        const key = `r108-warm-${step}`;
        if (key === this.lastBeatKey) return;
        this.lastBeatKey = key;
        const notes = [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 880.0, 783.99];
        const f = notes[step % notes.length];
        this.playRhodesNote(f, 0.14, 0.34);
        if (step % 4 === 0) this.playPadChord([261.63, 329.63, 392.0], 0.06, stepDur * 4);
        return;
      }
      // Beat 15 post-door CLICK (26.13–26.60s): crisp drop to silence
      if (t < 26.6) {
        this.musicGain.gain.setTargetAtTime(0, ctx.currentTime, 0.012);
        this.setDroneLevel(0);
        return;
      }
      // Beat 16 desk edge creak in silence (26.60–27.85s)
      if (t < 27.85) {
        this.musicGain.gain.setTargetAtTime(0.08, ctx.currentTime, 0.04);
        this.setDroneLevel(0);
        return;
      }
      // Beat 17 single music-box note on the smile (27.85–29.20s), then silence
      if (t < 29.2) {
        this.setDroneLevel(0);
        this.musicGain.gain.setTargetAtTime(0.32, ctx.currentTime, 0.03);
        const key = 'r108-musicbox';
        if (this.lastBeatKey !== key) {
          this.lastBeatKey = key;
          this.playRhodesNote(1046.5, 0.18, 0.85);
          this.playMinorBell(1318.5, 0.09);
        }
        return;
      }
      // Beat 19 "I stopped breathing." (31.78–33.85s): all music drops silent!
      if (t >= 31.78 && t < 33.85) {
        this.musicGain.gain.setTargetAtTime(0, ctx.currentTime, 0.015);
        this.setDroneLevel(0);
        return;
      }
      // Beat 22 final frame silence cut (42.08–42.25s)
      if (t >= 42.08) {
        this.musicGain.gain.setTargetAtTime(0, ctx.currentTime, 0.01);
        this.setDroneLevel(0);
        return;
      }
      // Beats 18, 20, 21, 22: light teen mystery-drama pulse (NO scary horror drone!)
      this.setDroneLevel(0);
      this.musicGain.gain.setTargetAtTime(0.3, ctx.currentTime, 0.05);

      const stepDur = 60 / 108 / 2;
      const step = Math.floor((t - 29.2) / stepDur);
      const key = `r108-drama-${step}`;
      if (key === this.lastBeatKey) return;
      this.lastBeatKey = key;
      if (t >= 29.2 && t < 31.78) {
        if (step % 2 === 0) this.playClockTick(0.14);
        if (step % 4 === 0) this.playBass(110.0, 0.24, 0.28, 320);
      } else if (t >= 33.85 && t < 37.1) {
        // Dreamy muffled synth memory for Beat 20 phone chat
        const memNotes = [392.0, 440.0, 523.25, 440.0];
        this.playRhodesNote(memNotes[step % memNotes.length], 0.12, 0.45);
      } else if (t >= 37.1 && t < 39.95) {
        // Rising zip & light ticking for Beat 21 NZ → Room 108 route
        this.playClockTick(0.13);
        this.playSuspensePulse(step % 2 === 0 ? 261.63 : 329.63, 0.12, 0.14);
      } else if (t >= 39.95 && t < 42.08) {
        // Clean pull-back mystery swell into "BIRDIE" hit
        this.playBass(step % 2 === 0 ? 110.0 : 146.83, 0.28, 0.2, 420);
        if (step % 2 === 0) this.playPluck(440.0, 0.16, 0.18);
      }
      return;
    }

    const shot = getShotAt(t);
    this.setDroneLevel(shot.id === 's26-hang-up' ? 0.07 : 0);

    // ── 1) SETUP (0.00–6.14s): Punchy, cheeky pop-mystery groove at 124 BPM (16ths) ──
    if (t < SILENCE_DROP_START) {
      this.musicGain.gain.setTargetAtTime(this.MUSIC_SETUP_GAIN, ctx.currentTime, 0.06);
      const stepDur = 60 / 124 / 4; // 16th notes
      const step = Math.floor(t / stepDur);
      const key = `setup-${step}`;
      if (key === this.lastBeatKey) return;
      this.lastBeatKey = key;

      const bar = Math.floor(step / 16) % 4;
      const inBar = step % 16;
      const chords: number[][] = [
        [220.0, 261.63, 329.63, 392.0], // Am7
        [174.61, 220.0, 261.63, 329.63], // Fmaj7
        [261.63, 329.63, 392.0, 493.88], // Cmaj7
        [196.0, 246.94, 293.66, 349.23], // G7
      ];
      const bassRoots = [110.0, 87.31, 130.81, 98.0];
      const melody: number[][] = [
        [440.0, 0, 0, 523.25, 0, 493.88, 440.0, 0, 392.0, 0, 440.0, 0, 523.25, 0, 493.88, 0],
        [349.23, 0, 0, 440.0, 0, 523.25, 440.0, 0, 392.0, 0, 349.23, 0, 440.0, 0, 523.25, 0],
        [523.25, 0, 0, 392.0, 0, 523.25, 659.25, 0, 587.33, 0, 523.25, 0, 659.25, 0, 783.99, 0],
        [392.0, 0, 0, 493.88, 0, 587.33, 493.88, 0, 440.0, 0, 392.0, 0, 493.88, 0, 440.0, 0],
      ];

      // Driving pop-bounce kick + clap/snap on 2 & 4 + crisp 16th hats
      if (inBar === 0 || inBar === 4 || inBar === 8 || inBar === 12 || inBar === 14) {
        this.playKick(inBar === 14 ? 0.34 : 0.68);
      }
      if (inBar === 4 || inBar === 12) this.playClap(0.36);
      if (inBar % 2 === 0 || inBar === 7 || inBar === 15) {
        this.playHat(inBar % 4 === 2 ? 0.19 : 0.09, inBar % 4 === 2 ? 0.065 : 0.032);
      }

      // Warm shimmer pad on beat 1 + rhythmic chord stab on off-beats
      if (inBar === 0) this.playPadChord(chords[bar], 0.09, stepDur * 15);
      if (inBar === 0 || inBar === 6 || inBar === 10) {
        this.playChordStab(chords[bar], inBar === 0 ? 0.2 : 0.14, 0.22);
      }
      // Bouncy octave funky synth bass
      if (inBar === 0 || inBar === 3 || inBar === 6 || inBar === 8 || inBar === 11 || inBar === 14) {
        const oct = inBar === 3 || inBar === 11 ? 2 : inBar === 6 || inBar === 14 ? 1.5 : 1;
        this.playBass(bassRoots[bar] * oct, 0.44, 0.18, 720);
      }
      const note = melody[bar][inBar];
      if (note > 0) this.playPluck(note, inBar % 4 === 0 ? 0.32 : 0.24, 0.19);
      return;
    }

    // ── 2) SUSPENSE / THRILLER (7.90–21.55s + classroom confrontation s11–s14) ──
    if (t < HOOK_END || shot.musicMood === 'suspense') {
      this.musicGain.gain.setTargetAtTime(this.MUSIC_SUSPENSE_GAIN, ctx.currentTime, 0.07);
      const stepDur = 60 / 112 / 4; // 16th-note pulse for crisp staccato strings & ticks
      const step = Math.floor((t - SILENCE_DROP_END) / stepDur);
      const key = `susp-${step}`;
      if (key === this.lastBeatKey) return;
      this.lastBeatKey = key;

      const bar = Math.floor(step / 16) % 4;
      const inBar = step % 16;
      const isCountdown = t >= 15.48 && t < HOOK_END;
      const isUrgent = isCountdown || shot.id === 's14-nz-reveal' || shot.id === 's26-hang-up';
      const arp: number[][] = [
        [220.0, 261.63, 329.63, 440.0], // Am
        [174.61, 220.0, 261.63, 349.23], // F
        [146.83, 220.0, 293.66, 349.23], // Dm
        [164.81, 207.65, 246.94, 329.63], // E7 tension
      ];
      const bassRoots = [110.0, 87.31, 73.42, 82.41];

      // Heart-pounding kick pattern
      if (inBar === 0 || inBar === 8 || (isUrgent && (inBar === 4 || inBar === 12))) {
        this.playKick(isUrgent ? 0.78 : 0.56);
      }
      if (inBar === 2 || inBar === 10) this.playKick(isUrgent ? 0.36 : 0.24);

      // Driving snare/clap build during countdown
      if (inBar === 12 && !isCountdown) this.playClap(0.22);
      if (isCountdown && (inBar === 4 || inBar === 12 || (t >= 18.96 && inBar % 4 === 2))) {
        this.playClap(0.3);
      }

      // Crisp clockwork tick on 8ths (16ths during final 2.5s countdown!)
      if (isCountdown && t >= 18.96) {
        if (inBar % 2 === 0) this.playClockTick(inBar % 4 === 0 ? 0.2 : 0.12);
      } else if (inBar % 4 === 0) {
        this.playClockTick(isUrgent ? 0.15 : 0.08);
      }
      if (inBar % 2 === 0) {
        this.playHat(isUrgent ? 0.16 : 0.09, 0.032);
      }

      // Staccato thriller string ostinato on 8th notes
      if (inBar % 2 === 0) {
        const idx = (inBar / 2) % 4;
        const freq = arp[bar][idx] * (isUrgent && inBar >= 8 ? 2 : 1);
        this.playSuspensePulse(freq, isUrgent ? 0.23 : 0.16, 0.17);
      }
      // Deep pulsing bass on 8ths
      if (inBar % 4 === 0 || (isUrgent && inBar % 2 === 0)) {
        this.playBass(
          bassRoots[bar] * (inBar === 14 && isUrgent ? 1.5 : 1),
          isUrgent ? 0.44 : 0.36,
          0.22,
          isUrgent ? 490 : 300
        );
      }
      // Eerie high minor bell ping
      if (inBar === 0 || (isUrgent && inBar === 12)) {
        this.playMinorBell(bar === 3 ? 659.25 : 622.25, isUrgent ? 0.17 : 0.11);
      }
      return;
    }

    // ── 3) AUGUST CALL (C3–SLICE_DURATION): Intimate bittersweet 86 BPM Rhodes arpeggio ──
    if (t >= C3) {
      this.musicGain.gain.setTargetAtTime(this.MUSIC_QUIET_GAIN + 0.04, ctx.currentTime, 0.14);
      const stepDur = 60 / 86 / 2;
      const step = Math.floor((t - C3) / stepDur);
      const key = `aug-${step}`;
      if (key === this.lastBeatKey) return;
      this.lastBeatKey = key;

      const bar = Math.floor(step / 8) % 4;
      const inBar = step % 8;
      const chords: number[][] = [
        [220.0, 261.63, 329.63, 392.0], // Am7
        [174.61, 220.0, 261.63, 329.63], // Fmaj7
        [261.63, 329.63, 392.0, 493.88], // Cmaj7
        [196.0, 246.94, 293.66, 392.0], // G
      ];
      const arpNotes = [
        [440.0, 523.25, 659.25, 523.25],
        [349.23, 440.0, 523.25, 440.0],
        [523.25, 659.25, 783.99, 659.25],
        [392.0, 493.88, 587.33, 493.88],
      ];
      const build = t >= C3 + 10.5; // Gentle build on "two Christmases"

      if (inBar === 0) {
        this.playPadChord(chords[bar], build ? 0.1 : 0.075, stepDur * 8);
        this.playBass(chords[bar][0] * 0.5, build ? 0.24 : 0.18, 0.85, 280);
      }
      if (build && (inBar === 0 || inBar === 4)) {
        this.playKick(0.28);
      }
      if (inBar % 2 === 0 || (build && inBar === 7)) {
        this.playRhodesNote(arpNotes[bar][inBar % 4], build ? 0.15 : 0.11, 0.52);
      }
      return;
    }

    // ── 4) JUNE / 3 WEEKS AGO (21.55–C3): Warm bouncy indie-pop / lo-fi pocket (96 BPM) ──
    const quiet = shot.musicMood === 'quiet';
    this.musicGain.gain.setTargetAtTime(
      quiet ? this.MUSIC_QUIET_GAIN + 0.02 : this.MUSIC_FLASHBACK_GAIN,
      ctx.currentTime,
      0.12
    );
    const stepDur = 60 / 96 / 4; // 16th-note pocket
    const step = Math.floor((t - HOOK_END) / stepDur);
    const key = `fb-${step}`;
    if (key === this.lastBeatKey) return;
    this.lastBeatKey = key;

    const bar = Math.floor(step / 16) % 4;
    const inBar = step % 16;
    const chords: number[][] = [
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 392.0], // Am7
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [196.0, 246.94, 293.66, 392.0], // G6
    ];
    const bassRoots = [130.81, 110.0, 87.31, 98.0];
    const melody: number[][] = [
      [523.25, 0, 0, 659.25, 0, 0, 587.33, 0, 493.88, 0, 523.25, 0, 659.25, 0, 0, 0],
      [440.0, 0, 0, 523.25, 0, 0, 493.88, 0, 392.0, 0, 440.0, 0, 523.25, 0, 0, 0],
      [349.23, 0, 0, 440.0, 0, 0, 523.25, 0, 440.0, 0, 392.0, 0, 440.0, 0, 0, 0],
      [392.0, 0, 0, 493.88, 0, 0, 587.33, 0, 493.88, 0, 440.0, 0, 392.0, 0, 0, 0],
    ];

    if (inBar === 0) {
      this.playPadChord(chords[bar], quiet ? 0.065 : 0.095, stepDur * 15);
      this.playChordStab(chords[bar], quiet ? 0.1 : 0.15, 0.55);
    }
    if (!quiet && inBar === 10) {
      this.playChordStab(chords[bar], 0.11, 0.28);
    }
    // Warm bouncy bassline
    if (inBar === 0 || (!quiet && (inBar === 6 || inBar === 10 || inBar === 14))) {
      const mult = inBar === 14 ? 1.5 : 1;
      this.playBass(bassRoots[bar] * mult, quiet ? 0.22 : 0.34, 0.36, quiet ? 300 : 480);
    }
    // Punchy lo-fi pocket drums
    if (!quiet) {
      if (inBar === 0 || inBar === 7 || inBar === 10) {
        this.playKick(inBar === 7 ? 0.26 : 0.42);
      }
      if (inBar === 4 || inBar === 12) this.playRim(0.24);
      if (inBar % 2 === 0) this.playHat(inBar % 4 === 2 ? 0.1 : 0.055, 0.036);
    } else if (inBar === 0 || inBar === 8) {
      this.playKick(0.18);
    }
    // Catchy syncopated Rhodes/glockenspiel counter-melody
    const note = melody[bar][inBar];
    if (note > 0) {
      this.playRhodesNote(note, quiet ? 0.09 : 0.16, 0.38);
    }
  }

  private playKick(vol: number) {
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(155, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
    osc.connect(g);
    g.connect(this.musicGain);
    osc.start(now);
    osc.stop(now + 0.19);
  }

  private playClap(vol: number) {
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;
    // Layered micro-bursts for a snappy modern clap
    [0, 0.011, 0.022].forEach((off, idx) => {
      const src = this.ctx!.createBufferSource();
      src.buffer = this.getNoiseBuffer();
      const bp = this.ctx!.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(idx === 2 ? 1750 : 2250, now + off);
      bp.Q.value = 1.4;
      const g = this.ctx!.createGain();
      g.gain.setValueAtTime(vol * (idx === 2 ? 0.9 : 0.65), now + off);
      g.gain.exponentialRampToValueAtTime(0.001, now + off + (idx === 2 ? 0.12 : 0.045));
      src.connect(bp);
      bp.connect(g);
      g.connect(this.musicGain!);
      src.start(now + off);
      src.stop(now + off + 0.14);
    });
  }

  private playRim(vol: number) {
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(860, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.032);
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.048);
    osc.connect(g);
    g.connect(this.musicGain);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  private playClockTick(vol: number) {
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(2400, now);
    osc.frequency.exponentialRampToValueAtTime(1100, now + 0.025);
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.032);
    osc.connect(g);
    g.connect(this.musicGain);
    osc.start(now);
    osc.stop(now + 0.04);
  }

  private playPadChord(freqs: number[], vol: number, dur: number) {
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1100, now);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(vol, now + Math.min(0.16, dur * 0.25));
    g.gain.setValueAtTime(vol * 0.85, now + Math.max(0.2, dur * 0.72));
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    lp.connect(g);
    g.connect(this.musicGain);

    for (const f of freqs) {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      osc.connect(lp);
      osc.start(now);
      osc.stop(now + dur + 0.04);
    }
  }

  private playRhodesNote(freq: number, vol: number, dur: number) {
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    const g2 = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    g2.gain.setValueAtTime(vol * 0.2, now);
    g2.gain.exponentialRampToValueAtTime(0.001, now + dur * 0.42);
    osc.connect(g);
    osc2.connect(g2);
    g2.connect(g);
    g.connect(this.musicGain);
    osc.start(now);
    osc2.start(now);
    osc.stop(now + dur + 0.03);
    osc2.stop(now + dur + 0.03);
  }

  private playHat(vol: number, dur: number) {
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.getNoiseBuffer();
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(6200, now);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(hp);
    hp.connect(g);
    g.connect(this.musicGain);
    src.start(now);
    src.stop(now + dur + 0.015);
  }

  private playChordStab(freqs: number[], vol: number, dur: number) {
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1800, now);
    lp.frequency.exponentialRampToValueAtTime(700, now + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.018);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    lp.connect(g);
    g.connect(this.musicGain);

    for (const f of freqs) {
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now);
      osc.connect(lp);
      osc.start(now);
      osc.stop(now + dur + 0.03);
    }
  }

  private playPluck(freq: number, vol: number, dur: number) {
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    const osc2 = this.ctx.createOscillator();
    const g2 = this.ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);
    g2.gain.setValueAtTime(vol * 0.25, now);
    g2.gain.exponentialRampToValueAtTime(0.001, now + dur * 0.45);

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(g);
    osc2.connect(g2);
    g2.connect(g);
    g.connect(this.musicGain);
    osc.start(now);
    osc2.start(now);
    osc.stop(now + dur + 0.02);
    osc2.stop(now + dur + 0.02);
  }

  private playBass(freq: number, vol: number, dur: number, cutoff = 420) {
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const lp = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, now);
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(cutoff, now);
    lp.frequency.exponentialRampToValueAtTime(140, now + dur);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(lp);
    lp.connect(g);
    g.connect(this.musicGain);
    osc.start(now);
    osc.stop(now + dur + 0.03);
  }

  private playSuspensePulse(freq: number, vol: number, dur: number) {
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const lp = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, now);
    lp.type = 'lowpass';
    lp.Q.value = 3.2;
    lp.frequency.setValueAtTime(980, now);
    lp.frequency.exponentialRampToValueAtTime(240, now + dur);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(lp);
    lp.connect(g);
    g.connect(this.musicGain);
    osc.start(now);
    osc.stop(now + dur + 0.04);
  }

  private playMinorBell(freq: number, vol: number) {
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.006);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
    osc.connect(g);
    g.connect(this.musicGain);
    osc.start(now);
    osc.stop(now + 0.46);
  }

  private getNoiseBuffer(): AudioBuffer {
    const ctx = this.ensureContext();
    if (!this.noiseBuffer) {
      const len = ctx.sampleRate * 0.6;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuffer = buf;
    }
    return this.noiseBuffer;
  }

  public playSfx(kind: SfxKind, vol = 0.5) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!this.sfxGain) return;
    const now = ctx.currentTime;
    const g = ctx.createGain();
    g.connect(this.sfxGain);

    if (kind === 'whoosh') {
      const src = ctx.createBufferSource();
      src.buffer = this.getNoiseBuffer();
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = 1.4;
      bp.frequency.setValueAtTime(320, now);
      bp.frequency.exponentialRampToValueAtTime(1800, now + 0.11);
      bp.frequency.exponentialRampToValueAtTime(420, now + 0.24);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(vol * 0.58, now + 0.045);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      src.connect(bp);
      bp.connect(g);
      src.start(now);
      src.stop(now + 0.26);
      return;
    }

    if (kind === 'pop') {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(840, now + 0.075);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(vol * 0.62, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(g);
      osc.start(now);
      osc.stop(now + 0.14);
      return;
    }

    if (kind === 'click' || kind === 'tick') {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(kind === 'click' ? 1200 : 1950, now);
      osc.frequency.exponentialRampToValueAtTime(kind === 'click' ? 540 : 940, now + 0.035);
      g.gain.setValueAtTime(vol * 0.52, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.048);
      osc.connect(g);
      osc.start(now);
      osc.stop(now + 0.055);
      return;
    }

    if (kind === 'stamp') {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(185, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.22);
      g.gain.setValueAtTime(vol * 1.0, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.connect(g);
      osc.start(now);
      osc.stop(now + 0.27);

      const slap = ctx.createBufferSource();
      slap.buffer = this.getNoiseBuffer();
      const hp = ctx.createBiquadFilter();
      hp.type = 'bandpass';
      hp.frequency.setValueAtTime(1250, now);
      const sg = ctx.createGain();
      sg.gain.setValueAtTime(vol * 0.72, now);
      sg.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      slap.connect(hp);
      hp.connect(sg);
      sg.connect(this.sfxGain);
      slap.start(now);
      slap.stop(now + 0.12);
      return;
    }

    if (kind === 'thump' || kind === 'heartbeat') {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(kind === 'heartbeat' ? 98 : 122, now);
      osc.frequency.exponentialRampToValueAtTime(36, now + (kind === 'heartbeat' ? 0.18 : 0.42));
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(vol * 0.9, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, now + (kind === 'heartbeat' ? 0.22 : 0.48));
      osc.connect(g);
      osc.start(now);
      osc.stop(now + 0.52);
      return;
    }

    if (kind === 'shutter') {
      const src = ctx.createBufferSource();
      src.buffer = this.getNoiseBuffer();
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(1900, now);
      g.gain.setValueAtTime(vol * 0.75, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      src.connect(hp);
      hp.connect(g);
      src.start(now);
      src.stop(now + 0.12);
      return;
    }

    if (kind === 'ping') {
      [880, 1318.5].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const pg = this.ctx!.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + idx * 0.065);
        pg.gain.setValueAtTime(0.001, now + idx * 0.065);
        pg.gain.linearRampToValueAtTime(vol * 0.48, now + idx * 0.065 + 0.008);
        pg.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.065 + 0.28);
        osc.connect(pg);
        pg.connect(this.sfxGain!);
        osc.start(now + idx * 0.065);
        osc.stop(now + idx * 0.065 + 0.3);
      });
      return;
    }

    if (kind === 'latch') {
      [0, 0.055].forEach((off, idx) => {
        const osc = ctx.createOscillator();
        const lg = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(idx === 0 ? 520 : 340, now + off);
        lg.gain.setValueAtTime(vol * 0.32, now + off);
        lg.gain.exponentialRampToValueAtTime(0.001, now + off + 0.05);
        osc.connect(lg);
        lg.connect(this.sfxGain!);
        osc.start(now + off);
        osc.stop(now + off + 0.06);
      });
      return;
    }

    if (kind === 'hangup') {
      [0, 0.14].forEach((off, idx) => {
        const osc = ctx.createOscillator();
        const hg = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(idx === 0 ? 480 : 380, now + off);
        hg.gain.setValueAtTime(vol * 0.42, now + off);
        hg.gain.exponentialRampToValueAtTime(0.001, now + off + 0.12);
        osc.connect(hg);
        hg.connect(this.sfxGain!);
        osc.start(now + off);
        osc.stop(now + off + 0.14);
      });
      return;
    }

    if (kind === 'slash') {
      const src = ctx.createBufferSource();
      src.buffer = this.getNoiseBuffer();
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1750, now);
      bp.frequency.exponentialRampToValueAtTime(480, now + 0.14);
      g.gain.setValueAtTime(vol * 0.62, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      src.connect(bp);
      bp.connect(g);
      src.start(now);
      src.stop(now + 0.18);
    }
  }

  public dispose() {
    this.stopVoice();
    for (const o of [this.droneOscA, this.droneOscB]) {
      if (o) {
        try {
          o.stop();
          o.disconnect();
        } catch {
          // already stopped
        }
      }
    }
    this.droneOscA = null;
    this.droneOscB = null;
    this.droneGain = null;
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}

export const sliceAudio = new SliceAudioEngine();
