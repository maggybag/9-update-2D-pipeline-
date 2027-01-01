import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Captions, Music, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import {
  getS2ABeatAt,
  S2_AUDIO4_URL,
  S2A_BEATS,
  S2A_DURATION,
  S2A_SFX_CUES,
} from './s2aAnimatic';
import { renderS2AChipsSilence } from './s2aChipsSilence';
import {
  getS2BBeatAt,
  S2_COMBINED_SFX_CUES,
  S2_TOTAL_DURATION,
  S2B_AUDIO_OFFSET,
  S2B_BEATS,
  S2B_DURATION,
  S2B_SFX_CUES,
} from './s2bAnimatic';
import { renderS2BSecretsMath } from './s2bSecretsMath';
import {
  getS2CBeatAt,
  S2_WITH_C_DURATION,
  S2C_AUDIO_OFFSET,
  S2C_BEATS,
  S2C_DURATION,
  S2C_SFX_CUES,
} from './s2cAnimatic';
import { renderS2CNoodlesMovieNight } from './s2cNoodlesMovieNight';
import {
  getS2DBeatAt,
  S2_WITH_D_DURATION,
  S2D_AUDIO_OFFSET,
  S2D_BEATS,
  S2D_DURATION,
  S2D_SFX_CUES,
} from './s2dAnimatic';
import { renderS2DMathThreat } from './s2dMathThreat';
import {
  getS2E3ABeatAt,
  S2E_AUDIO5_URL,
  S2E_AUDIO6_URL,
  S2E1_AUDIO4_START,
  S2E2_START,
  S2E3A_BEATS,
  S2E3A_DURATION,
  S2E3A_SFX_CUES,
  S2F_START,
} from './s2e3aAnimatic';
import { renderS2E3AVector } from './s2e3aVector';
import { sliceAudio } from './sliceAudio';
import { SLICE_H, SLICE_W } from './timeline';

const S2_FULL_SFX_CUES = [
  ...S2_COMBINED_SFX_CUES,
  ...S2C_SFX_CUES.map((c) => ({ ...c, time: c.time + S2C_AUDIO_OFFSET })),
  ...S2D_SFX_CUES.map((c) => ({ ...c, time: c.time + S2D_AUDIO_OFFSET })),
];

type S2View = 's2e3a' | 's2d' | 's2c' | 's2b' | 's2a' | 'full';

function getE3AudioTarget(localT: number): { seg: 4 | 5 | 6; time: number } {
  if (localT < S2E2_START) return { seg: 4, time: S2E1_AUDIO4_START + localT };
  if (localT < S2F_START) return { seg: 5, time: localT - S2E2_START };
  return { seg: 6, time: localT - S2F_START };
}

export default function Section2Player({ initialView = 's2e3a' }: { initialView?: S2View }) {
  const [view, setView] = useState<S2View>(initialView);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audio5Ref = useRef<HTMLAudioElement | null>(null);
  const audio6Ref = useRef<HTMLAudioElement | null>(null);
  const stateRef = useRef({
    playing: false,
    time: 0, // local time inside current view
    lastMs: 0,
    lastUiMs: 0,
    activeSeg: 4 as 4 | 5 | 6,
    captionsOn: true,
    sfxOn: true,
    view: initialView as S2View,
    firedSfx: new Set<string>(),
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [timeSec, setTimeSec] = useState(0);
  const [muted, setMuted] = useState(false);
  const [sfxOn, setSfxOn] = useState(true);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [audioReady, setAudioReady] = useState(false);

  const getDuration = (v: S2View) =>
    v === 's2e3a'
      ? S2E3A_DURATION
      : v === 's2a'
        ? S2A_DURATION
        : v === 's2b'
          ? S2B_DURATION
          : v === 's2c'
            ? S2C_DURATION
            : v === 's2d'
              ? S2D_DURATION
              : S2_WITH_D_DURATION;
  const getAudioOffset = (v: S2View) =>
    v === 's2b'
      ? S2B_AUDIO_OFFSET
      : v === 's2c'
        ? S2C_AUDIO_OFFSET
        : v === 's2d'
          ? S2D_AUDIO_OFFSET
          : v === 's2e3a'
            ? S2E1_AUDIO4_START
            : 0;
  const getCues = (v: S2View) =>
    v === 's2e3a'
      ? S2E3A_SFX_CUES
      : v === 's2a'
        ? S2A_SFX_CUES
        : v === 's2b'
          ? S2B_SFX_CUES
          : v === 's2c'
            ? S2C_SFX_CUES
            : v === 's2d'
              ? S2D_SFX_CUES
              : S2_FULL_SFX_CUES;

  const pauseAllAudio = useCallback(() => {
    audioRef.current?.pause();
    audio5Ref.current?.pause();
    audio6Ref.current?.pause();
  }, []);

  const getElForSeg = useCallback((seg: 4 | 5 | 6) => {
    return seg === 4 ? audioRef.current : seg === 5 ? audio5Ref.current : audio6Ref.current;
  }, []);

  const drawFrame = useCallback((ctx: CanvasRenderingContext2D, v: S2View, localT: number, caps: boolean) => {
    if (v === 's2e3a') {
      renderS2E3AVector(ctx, localT, caps, true);
    } else if (v === 's2a') {
      renderS2AChipsSilence(ctx, localT, caps);
    } else if (v === 's2b') {
      renderS2BSecretsMath(ctx, localT, caps);
    } else if (v === 's2c') {
      renderS2CNoodlesMovieNight(ctx, localT, caps, true);
    } else if (v === 's2d') {
      renderS2DMathThreat(ctx, localT, caps, true);
    } else if (localT < S2A_DURATION) {
      renderS2AChipsSilence(ctx, localT, caps);
    } else if (localT < S2_TOTAL_DURATION) {
      renderS2BSecretsMath(ctx, localT - S2B_AUDIO_OFFSET, caps);
    } else if (localT < S2_WITH_C_DURATION) {
      renderS2CNoodlesMovieNight(ctx, localT - S2C_AUDIO_OFFSET, caps, true);
    } else {
      renderS2DMathThreat(ctx, localT - S2D_AUDIO_OFFSET, caps, true);
    }
  }, []);

  useEffect(() => {
    stateRef.current.captionsOn = captionsOn;
    const ctx = canvasRef.current?.getContext('2d', { alpha: false });
    if (ctx && !stateRef.current.playing) {
      drawFrame(ctx, stateRef.current.view, stateRef.current.time, captionsOn);
    }
  }, [captionsOn, drawFrame]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.muted = muted;
    if (audio5Ref.current) audio5Ref.current.muted = muted;
    if (audio6Ref.current) audio6Ref.current.muted = muted;
    sliceAudio.setMuted(muted);
  }, [muted]);

  useEffect(() => {
    stateRef.current.sfxOn = sfxOn;
  }, [sfxOn]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    drawFrame(ctx, stateRef.current.view, stateRef.current.time, stateRef.current.captionsOn);
    let raf = 0;

    const loop = (ms: number) => {
      const st = stateRef.current;
      if (st.playing) {
        const dur = getDuration(st.view);
        const prev = st.time;
        if (st.view === 's2e3a') {
          const el = getElForSeg(st.activeSeg);
          if (el && !el.paused && !Number.isNaN(el.currentTime)) {
            if (st.activeSeg === 4) {
              st.time = Math.max(0, Math.min(dur, el.currentTime - S2E1_AUDIO4_START));
            } else if (st.activeSeg === 5) {
              st.time = Math.max(0, Math.min(dur, S2E2_START + el.currentTime));
            } else {
              st.time = Math.max(0, Math.min(dur, S2F_START + el.currentTime));
            }
          } else {
            const dt = Math.min(0.1, Math.max(0, (ms - st.lastMs) * 0.001));
            st.time = Math.min(dur, st.time + dt);
          }
          // Seamless handoff between Audio 4 -> Audio 5 -> Audio 6!
          const target = getE3AudioTarget(st.time);
          if (target.seg !== st.activeSeg && st.time < dur) {
            pauseAllAudio();
            st.activeSeg = target.seg;
            const nextEl = getElForSeg(target.seg);
            if (nextEl) {
              try {
                nextEl.currentTime = target.time;
              } catch {
                // ignore
              }
              void nextEl.play().catch(() => {});
            }
          }
        } else {
          const off = getAudioOffset(st.view);
          const el = audioRef.current;
          if (el && !el.paused && !Number.isNaN(el.currentTime)) {
            st.time = Math.max(0, Math.min(dur, el.currentTime - off));
          } else {
            const dt = Math.min(0.1, Math.max(0, (ms - st.lastMs) * 0.001));
            st.time = Math.min(dur, st.time + dt);
          }
        }
        st.lastMs = ms;

        for (const cue of getCues(st.view)) {
          if (cue.time >= prev && cue.time <= st.time && !st.firedSfx.has(cue.id)) {
            st.firedSfx.add(cue.id);
            if (st.sfxOn) sliceAudio.playSfx(cue.kind, cue.vol);
          }
        }

        drawFrame(ctx, st.view, st.time, st.captionsOn);

        if (ms - st.lastUiMs >= 80 || st.time >= dur) {
          st.lastUiMs = ms;
          setTimeSec(st.time);
        }

        if (st.time >= dur) {
          st.playing = false;
          pauseAllAudio();
          setIsPlaying(false);
        }
      }
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      pauseAllAudio();
    };
  }, [drawFrame, getElForSeg, pauseAllAudio]);

  const switchView = useCallback(
    (next: S2View) => {
      const st = stateRef.current;
      st.playing = false;
      st.view = next;
      st.time = 0;
      st.activeSeg = 4;
      st.firedSfx.clear();
      pauseAllAudio();
      if (audioRef.current) {
        try {
          audioRef.current.currentTime = getAudioOffset(next);
        } catch {
          // ignore
        }
      }
      if (audio5Ref.current) {
        try {
          audio5Ref.current.currentTime = 0;
        } catch {
          // ignore
        }
      }
      if (audio6Ref.current) {
        try {
          audio6Ref.current.currentTime = 0;
        } catch {
          // ignore
        }
      }
      setView(next);
      setTimeSec(0);
      setIsPlaying(false);
      const ctx = canvasRef.current?.getContext('2d', { alpha: false });
      if (ctx) drawFrame(ctx, next, 0, st.captionsOn);
    },
    [drawFrame, pauseAllAudio]
  );

  const jumpTo = useCallback(
    (sec: number) => {
      const st = stateRef.current;
      const dur = getDuration(st.view);
      const clamped = Math.max(0, Math.min(dur, sec));
      st.time = clamped;
      st.firedSfx.clear();
      for (const cue of getCues(st.view)) {
        if (cue.time < clamped - 0.04) st.firedSfx.add(cue.id);
      }
      if (st.view === 's2e3a') {
        const target = getE3AudioTarget(clamped);
        const wasPlaying = st.playing;
        pauseAllAudio();
        st.activeSeg = target.seg;
        const el = getElForSeg(target.seg);
        if (el) {
          try {
            el.currentTime = target.time;
          } catch {
            // ignore
          }
          if (wasPlaying) void el.play().catch(() => {});
        }
      } else if (audioRef.current) {
        try {
          audioRef.current.currentTime = getAudioOffset(st.view) + clamped;
        } catch {
          // ignore
        }
      }
      setTimeSec(clamped);
      const ctx = canvasRef.current?.getContext('2d', { alpha: false });
      if (ctx) drawFrame(ctx, st.view, clamped, st.captionsOn);
    },
    [drawFrame, getElForSeg, pauseAllAudio]
  );

  const togglePlay = useCallback(() => {
    const st = stateRef.current;
    const dur = getDuration(st.view);
    sliceAudio.ensureContext();

    if (st.playing) {
      st.playing = false;
      pauseAllAudio();
      setIsPlaying(false);
      return;
    }

    if (st.time >= dur - 0.05) {
      st.time = 0;
      st.activeSeg = 4;
      st.firedSfx.clear();
      setTimeSec(0);
    }

    pauseAllAudio();
    let el: HTMLAudioElement | null = audioRef.current;
    let seekTo = getAudioOffset(st.view) + st.time;
    if (st.view === 's2e3a') {
      const target = getE3AudioTarget(st.time);
      st.activeSeg = target.seg;
      el = getElForSeg(target.seg);
      seekTo = target.time;
    }
    if (el) {
      try {
        el.currentTime = seekTo;
      } catch {
        // ignore
      }
    }
    st.lastMs = performance.now();
    st.playing = true;
    setIsPlaying(true);
    if (el) {
      void el.play().catch(() => {});
    }
  }, [getElForSeg, pauseAllAudio]);

  const handleRestart = useCallback(() => {
    jumpTo(0);
    const st = stateRef.current;
    sliceAudio.ensureContext();
    st.lastMs = performance.now();
    st.playing = true;
    st.activeSeg = 4;
    setIsPlaying(true);
    if (audioRef.current) {
      void audioRef.current.play().catch(() => {});
    }
  }, [jumpTo]);

  const dur = getDuration(view);
  const activeBeat =
    view === 's2e3a'
      ? getS2E3ABeatAt(timeSec)
      : view === 's2a'
        ? getS2ABeatAt(timeSec)
        : view === 's2b'
          ? getS2BBeatAt(timeSec)
          : view === 's2c'
            ? getS2CBeatAt(timeSec)
            : view === 's2d'
              ? getS2DBeatAt(timeSec)
              : timeSec < S2A_DURATION
                ? getS2ABeatAt(timeSec)
                : timeSec < S2_TOTAL_DURATION
                  ? getS2BBeatAt(timeSec - S2B_AUDIO_OFFSET)
                  : timeSec < S2_WITH_C_DURATION
                    ? getS2CBeatAt(timeSec - S2C_AUDIO_OFFSET)
                    : getS2DBeatAt(timeSec - S2D_AUDIO_OFFSET);

  const beats =
    view === 's2e3a'
      ? S2E3A_BEATS
      : view === 's2a'
        ? S2A_BEATS
        : view === 's2b'
          ? S2B_BEATS
          : view === 's2c'
            ? S2C_BEATS
            : view === 's2d'
              ? S2D_BEATS
              : [
                  ...S2A_BEATS,
                  ...S2B_BEATS.map((b) => ({
                    ...b,
                    index: b.index + 8,
                    start: b.start + S2B_AUDIO_OFFSET,
                    end: b.end + S2B_AUDIO_OFFSET,
                  })),
                  ...S2C_BEATS.map((b) => ({
                    ...b,
                    index: b.index + 15,
                    start: b.start + S2C_AUDIO_OFFSET,
                    end: b.end + S2C_AUDIO_OFFSET,
                  })),
                  ...S2D_BEATS.map((b) => ({
                    ...b,
                    index: b.index + 26,
                    start: b.start + S2D_AUDIO_OFFSET,
                    end: b.end + S2D_AUDIO_OFFSET,
                  })),
                ];

  return (
    <div className="space-y-4">
      <audio
        ref={audioRef}
        src={S2_AUDIO4_URL}
        preload="auto"
        onCanPlay={() => setAudioReady(true)}
      />
      <audio ref={audio5Ref} src={S2E_AUDIO5_URL} preload="auto" />
      <audio ref={audio6Ref} src={S2E_AUDIO6_URL} preload="auto" />

      {/* Part switcher */}
      <div className="flex flex-wrap items-center gap-1.5">
        {(
          [
            ['s2e3a', 'E+F · Vector Puppets (63.4s)'],
            ['s2d', 'Part D · Vector Puppets (82.4–110.1s)'],
            ['s2c', 'Part C · Vector Puppets (58.2–82.4s)'],
            ['s2b', 'Part B · Vector Puppets (27.7–58.2s)'],
            ['s2a', 'Part A · Vector Puppets (0–27.7s)'],
            ['full', 'Full S2 So Far (A+B+C+D: 110.1s)'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => switchView(id)}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-colors ${
              view === id
                ? 'bg-[#26B8A8] border-[#26B8A8] text-white'
                : 'bg-white border-[#DED5C8] text-[#6E5C64] hover:text-[#2B1B23]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="relative w-full rounded-xl overflow-hidden border border-[#DED5C8] bg-[#141218] shadow-md">
        <canvas
          ref={canvasRef}
          width={SLICE_W}
          height={SLICE_H}
          onClick={togglePlay}
          className="w-full aspect-video block cursor-pointer"
        />

        {!isPlaying && timeSec === 0 && (
          <button
            onClick={togglePlay}
            aria-label="Play Section 2"
            className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/10 transition-colors"
          >
            <span className="inline-flex items-center justify-center w-18 h-18 rounded-full bg-[#E84D84] text-white shadow-xl hover:scale-105 transition-transform">
              <Play className="w-8 h-8 ml-1 fill-white" />
            </span>
          </button>
        )}
      </div>

      <div className="rounded-xl border border-[#E2DAD0] bg-white p-4 space-y-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={togglePlay}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg bg-[#2B1B23] text-white hover:bg-[#402A35] transition-colors"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isPlaying ? 'Pause' : 'Play'}
            </button>
            <button
              onClick={handleRestart}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-[#E0D8CC] text-[#2B1B23] hover:bg-[#FAF8F5] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restart
            </button>
            <span className="ml-2 text-xs font-mono tabular-nums text-[#6E5C64]">
              {timeSec.toFixed(2)}s / {dur.toFixed(1)}s · Beat {activeBeat.index}: {activeBeat.label}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`text-[10px] font-mono uppercase px-2 py-1 rounded-md border ${
                audioReady
                  ? 'bg-[#F0FDF4] border-[#86EFAC] text-[#166534]'
                  : 'bg-[#FFFBEB] border-[#FCD34D] text-[#92400E]'
              }`}
            >
              {view === 's2e3a'
                ? audioReady
                  ? 'Audio 4+5+6 Synced'
                  : 'Loading Audio…'
                : audioReady
                  ? 'Audio 4 Synced'
                  : 'Loading Audio 4…'}
            </span>
            <button
              onClick={() => setMuted((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                muted
                  ? 'bg-[#FCE8EE] border-[#E84D84] text-[#B82858]'
                  : 'bg-white border-[#E0D8CC] text-[#2B1B23] hover:border-[#E84D84]'
              }`}
            >
              {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              {muted ? 'Muted' : 'Sound'}
            </button>
            <button
              onClick={() => setSfxOn((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                sfxOn
                  ? 'bg-white border-[#E0D8CC] text-[#2B1B23] hover:border-[#E84D84]'
                  : 'bg-[#F3EFE9] border-[#D8CEC2] text-[#6E5C64]'
              }`}
            >
              <Music className="w-3.5 h-3.5" />
              {sfxOn ? 'SFX On' : 'SFX Off'}
            </button>
            <button
              onClick={() => setCaptionsOn((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                captionsOn
                  ? 'bg-white border-[#E0D8CC] text-[#2B1B23] hover:border-[#E84D84]'
                  : 'bg-[#F3EFE9] border-[#D8CEC2] text-[#6E5C64]'
              }`}
            >
              <Captions className="w-3.5 h-3.5" />
              Captions
            </button>
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={dur}
          step={0.02}
          value={timeSec}
          onChange={(e) => jumpTo(Number(e.target.value))}
          aria-label="Section 2 scrubber"
          className="w-full accent-[#E84D84] cursor-pointer"
        />

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wide text-[#6E5C64]">
            <span>
              {view === 's2e3a'
                ? 'S2 End + S3 Start: Blocking Birdie & Ms. Cole Arrives (63.4s)'
                : view === 's2a'
                  ? 'Section 2 · Part A: Chips & Silence (0.0–27.7s)'
                  : view === 's2b'
                    ? 'Section 2 · Part B: Secrets, Math & Cold Warning (27.7–58.2s)'
                    : view === 's2c'
                      ? 'Section 2 · Part C: Noodles, Movie Night & Text (58.2–82.4s)'
                      : view === 's2d'
                        ? 'Section 2 · Part D: Guilt-Trip & Math Test Threat (82.4–110.1s)'
                        : 'Section 2 · Part A + B + C + D (0.0–110.1s)'}
            </span>
            <span className="font-bold text-[#15803D]">
              Stage 2 · Vector Puppets
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-1.5">
            {beats.map((b) => {
              const active = b.id === activeBeat.id;
              return (
                <button
                  key={b.id}
                  onClick={() => jumpTo(b.start)}
                  className={`px-2 py-1.5 rounded-lg border text-left transition-colors ${
                    active
                      ? 'bg-[#FFF0F5] border-[#E84D84] text-[#2B1B23]'
                      : 'bg-[#FAF8F5] border-[#E6DED3] text-[#6E5C64] hover:border-[#E84D84]/60'
                  }`}
                >
                  <div className="text-[10px] font-mono tabular-nums opacity-75">
                    {b.index} · {b.start.toFixed(1)}s
                  </div>
                  <div className="text-[11px] font-semibold truncate">{b.label}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
