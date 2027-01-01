import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Captions, Music, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { renderSliceFrame } from './renderer';
import { S2_AUDIO4_URL, S2A_DURATION, S2A_SFX_CUES } from './s2aAnimatic';
import { renderS2AChipsSilence } from './s2aChipsSilence';
import {
  S2_TOTAL_DURATION,
  S2B_AUDIO_OFFSET,
  S2B_SFX_CUES,
} from './s2bAnimatic';
import { renderS2BSecretsMath } from './s2bSecretsMath';
import { sliceAudio } from './sliceAudio';
import { getClipAt, SECTION1_CLIPS, SFX_CUES, SLICE_DURATION, SLICE_H, SLICE_W } from './timeline';

const TOTAL_DURATION = SLICE_DURATION + S2_TOTAL_DURATION; // 127.52 + 58.20 = 185.72s

interface CombinedPlayerProps {
  onBack?: () => void;
}

export default function CombinedPlayer(_props: CombinedPlayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const s2AudioRef = useRef<HTMLAudioElement | null>(null);

  const stateRef = useRef({
    playing: false,
    time: 0,
    lastMs: 0,
    lastUiMs: 0,
    lastClipIdx: 0 as 0 | 1 | 2,
    captionsOn: true,
    sfxOn: true,
    s2Started: false,
    firedSfx: new Set<string>(),
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [timeSec, setTimeSec] = useState(0);
  const [muted, setMuted] = useState(false);
  const [sfxOn, setSfxOn] = useState(true);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [s1Ready, setS1Ready] = useState(false);
  const [s2Ready, setS2Ready] = useState(false);

  const renderAt = useCallback((ctx: CanvasRenderingContext2D, globalT: number, caps: boolean) => {
    if (globalT < SLICE_DURATION) {
      renderSliceFrame(ctx, globalT, caps);
    } else {
      const s2t = globalT - SLICE_DURATION;
      if (s2t < S2A_DURATION) {
        renderS2AChipsSilence(ctx, s2t, caps);
      } else {
        renderS2BSecretsMath(ctx, s2t - S2B_AUDIO_OFFSET, caps);
      }
    }
  }, []);

  // Ensure Section 1 audio buffers are loaded for combined playback
  useEffect(() => {
    let active = true;
    const loads = SECTION1_CLIPS.map((clip) => {
      if (sliceAudio.hasClip(clip.index) || !clip.defaultUrl) return Promise.resolve();
      return sliceAudio.loadVoiceUrl(clip.defaultUrl, clip.index).then(() => undefined);
    });
    void Promise.allSettled(loads).then(() => {
      if (active) setS1Ready(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    stateRef.current.captionsOn = captionsOn;
    const ctx = canvasRef.current?.getContext('2d', { alpha: false });
    if (ctx && !stateRef.current.playing) {
      renderAt(ctx, stateRef.current.time, captionsOn);
    }
  }, [captionsOn, renderAt]);

  useEffect(() => {
    if (s2AudioRef.current) s2AudioRef.current.muted = muted;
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

    renderAt(ctx, 0, stateRef.current.captionsOn);
    let raf = 0;

    const loop = (ms: number) => {
      const st = stateRef.current;
      if (st.playing) {
        const prev = st.time;
        const s2El = s2AudioRef.current;

        if (st.time < SLICE_DURATION) {
          const voiceT = sliceAudio.getVoicePlaybackTime();
          if (voiceT !== null) {
            st.time = Math.max(0, voiceT);
          } else {
            const dt = Math.min(0.1, Math.max(0, (ms - st.lastMs) * 0.001));
            st.time += dt;
          }
          st.lastMs = ms;

          // Handle Clip 1 -> 2 -> 3 handoff inside Section 1
          const clipNow = getClipAt(Math.min(SLICE_DURATION - 0.01, st.time)).index;
          if (clipNow !== st.lastClipIdx) {
            st.lastClipIdx = clipNow;
            if (sliceAudio.hasClip(clipNow)) {
              sliceAudio.startVoiceFrom(st.time);
            }
          }

          // Transition from Section 1 -> Section 2!
          if (st.time >= SLICE_DURATION) {
            sliceAudio.stopVoice();
            st.s2Started = true;
            if (s2El) {
              try {
                s2El.currentTime = Math.max(0, st.time - SLICE_DURATION);
                void s2El.play().catch(() => {});
              } catch {
                // fallback to timer
              }
            }
          } else {
            sliceAudio.tickMusic(st.time, true);
            for (const cue of SFX_CUES) {
              if (cue.time >= prev && cue.time <= st.time && !st.firedSfx.has(`s1-${cue.id}`)) {
                st.firedSfx.add(`s1-${cue.id}`);
                if (st.sfxOn) sliceAudio.playSfx(cue.kind, cue.vol);
              }
            }
          }
        } else {
          // Playing inside Section 2 (Part A + Part B)
          if (!st.s2Started && s2El) {
            st.s2Started = true;
            try {
              s2El.currentTime = Math.max(0, st.time - SLICE_DURATION);
              void s2El.play().catch(() => {});
            } catch {
              // ignore
            }
          }
          if (s2El && !s2El.paused && !Number.isNaN(s2El.currentTime)) {
            st.time = Math.min(TOTAL_DURATION, SLICE_DURATION + s2El.currentTime);
          } else {
            const dt = Math.min(0.1, Math.max(0, (ms - st.lastMs) * 0.001));
            st.time = Math.min(TOTAL_DURATION, st.time + dt);
          }
          st.lastMs = ms;

          const s2Prev = Math.max(0, prev - SLICE_DURATION);
          const s2Now = Math.max(0, st.time - SLICE_DURATION);
          for (const cue of S2A_SFX_CUES) {
            if (cue.time >= s2Prev && cue.time <= s2Now && !st.firedSfx.has(`s2a-${cue.id}`)) {
              st.firedSfx.add(`s2a-${cue.id}`);
              if (st.sfxOn) sliceAudio.playSfx(cue.kind, cue.vol);
            }
          }
          for (const cue of S2B_SFX_CUES) {
            const g = cue.time + S2B_AUDIO_OFFSET;
            if (g >= s2Prev && g <= s2Now && !st.firedSfx.has(`s2b-${cue.id}`)) {
              st.firedSfx.add(`s2b-${cue.id}`);
              if (st.sfxOn) sliceAudio.playSfx(cue.kind, cue.vol);
            }
          }
        }

        renderAt(ctx, st.time, st.captionsOn);

        if (ms - st.lastUiMs >= 80 || st.time >= TOTAL_DURATION) {
          st.lastUiMs = ms;
          setTimeSec(st.time);
        }

        if (st.time >= TOTAL_DURATION) {
          st.playing = false;
          st.s2Started = false;
          sliceAudio.stopVoice();
          s2El?.pause();
          setIsPlaying(false);
        }
      }
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      sliceAudio.stopVoice();
      s2AudioRef.current?.pause();
    };
  }, [renderAt]);

  const jumpTo = useCallback(
    (sec: number) => {
      const clamped = Math.max(0, Math.min(TOTAL_DURATION, sec));
      const st = stateRef.current;
      st.time = clamped;
      st.firedSfx.clear();
      sliceAudio.resetMusic();

      const s2El = s2AudioRef.current;
      if (clamped < SLICE_DURATION) {
        st.lastClipIdx = getClipAt(clamped).index;
        st.s2Started = false;
        s2El?.pause();
        for (const cue of SFX_CUES) {
          if (cue.time < clamped - 0.04) st.firedSfx.add(`s1-${cue.id}`);
        }
        if (st.playing && sliceAudio.hasClip(st.lastClipIdx)) {
          sliceAudio.startVoiceFrom(clamped);
        }
      } else {
        sliceAudio.stopVoice();
        const s2t = clamped - SLICE_DURATION;
        for (const cue of S2A_SFX_CUES) {
          if (cue.time < s2t - 0.04) st.firedSfx.add(`s2a-${cue.id}`);
        }
        for (const cue of S2B_SFX_CUES) {
          if (cue.time + S2B_AUDIO_OFFSET < s2t - 0.04) st.firedSfx.add(`s2b-${cue.id}`);
        }
        if (s2El) {
          try {
            s2El.currentTime = s2t;
          } catch {
            // ignore
          }
          if (st.playing) {
            st.s2Started = true;
            void s2El.play().catch(() => {});
          }
        }
      }

      setTimeSec(clamped);
      const ctx = canvasRef.current?.getContext('2d', { alpha: false });
      if (ctx) renderAt(ctx, clamped, st.captionsOn);
    },
    [renderAt]
  );

  const togglePlay = useCallback(() => {
    const st = stateRef.current;
    sliceAudio.ensureContext();
    const s2El = s2AudioRef.current;

    if (st.playing) {
      st.playing = false;
      sliceAudio.stopVoice();
      s2El?.pause();
      setIsPlaying(false);
      return;
    }

    if (st.time >= TOTAL_DURATION - 0.05) {
      st.time = 0;
      st.firedSfx.clear();
      st.lastClipIdx = 0;
      st.s2Started = false;
      sliceAudio.resetMusic();
      setTimeSec(0);
    }

    st.lastMs = performance.now();
    st.playing = true;
    setIsPlaying(true);

    if (st.time < SLICE_DURATION) {
      const clipIdx = getClipAt(st.time).index;
      st.lastClipIdx = clipIdx;
      if (sliceAudio.hasClip(clipIdx)) sliceAudio.startVoiceFrom(st.time);
    } else if (s2El) {
      st.s2Started = true;
      try {
        s2El.currentTime = st.time - SLICE_DURATION;
      } catch {
        // ignore
      }
      void s2El.play().catch(() => {});
    }
  }, []);

  const handleRestart = useCallback(() => {
    jumpTo(0);
    const st = stateRef.current;
    sliceAudio.ensureContext();
    st.lastMs = performance.now();
    st.playing = true;
    setIsPlaying(true);
    if (sliceAudio.hasClip(0)) sliceAudio.startVoiceFrom(0);
  }, [jumpTo]);

  const activePart =
    timeSec < SLICE_DURATION
      ? 'Section 1'
      : timeSec < SLICE_DURATION + S2A_DURATION
        ? 'S2 Part A'
        : 'S2 Part B';

  const fmtTime = (s: number) => {
    const m = Math.floor(s / 60);
    const rem = (s % 60).toFixed(1).padStart(4, '0');
    return `${m}:${rem}`;
  };

  return (
    <div className="space-y-4">
      <audio
        ref={s2AudioRef}
        src={S2_AUDIO4_URL}
        preload="auto"
        onCanPlay={() => setS2Ready(true)}
      />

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
            aria-label="Play Sections 1 and 2 together"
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
              {fmtTime(timeSec)} / {fmtTime(TOTAL_DURATION)} · {activePart}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`text-[10px] font-mono uppercase px-2 py-1 rounded-md border ${
                s1Ready && s2Ready
                  ? 'bg-[#F0FDF4] border-[#86EFAC] text-[#166534]'
                  : 'bg-[#FFFBEB] border-[#FCD34D] text-[#92400E]'
              }`}
            >
              {s1Ready && s2Ready ? 'All Audio Synced' : 'Loading Audio…'}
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
          max={TOTAL_DURATION}
          step={0.05}
          value={timeSec}
          onChange={(e) => jumpTo(Number(e.target.value))}
          aria-label="Combined Section 1 and 2 scrubber"
          className="w-full accent-[#E84D84] cursor-pointer"
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {[
            {
              label: 'Section 1 · Full Cut',
              meta: '0:00.0 – 2:07.5 · Vector Puppets',
              start: 0,
              active: activePart === 'Section 1',
            },
            {
              label: 'Section 2, Part A · Chips & Silence',
              meta: '2:07.5 – 2:35.2 · Vector Puppets',
              start: SLICE_DURATION,
              active: activePart === 'S2 Part A',
            },
            {
              label: 'Section 2, Part B · Secrets & Math',
              meta: '2:35.2 – 3:05.7 · Vector Puppets',
              start: SLICE_DURATION + S2A_DURATION,
              active: activePart === 'S2 Part B',
            },
          ].map((ch) => (
            <button
              key={ch.label}
              onClick={() => jumpTo(ch.start)}
              className={`px-3 py-2 rounded-lg border text-left transition-colors ${
                ch.active
                  ? 'bg-[#FFF0F5] border-[#E84D84] text-[#2B1B23]'
                  : 'bg-[#FAF8F5] border-[#E6DED3] text-[#6E5C64] hover:border-[#E84D84]/60'
              }`}
            >
              <div className="text-xs font-bold">{ch.label}</div>
              <div className="text-[10px] font-mono opacity-80">{ch.meta}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
