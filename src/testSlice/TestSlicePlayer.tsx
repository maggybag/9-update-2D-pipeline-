import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Captions,
  Film,
  Music,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Upload,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  drawClaudePuppet,
  MOMO_OUTFITS,
  MSCOLE_OUTFITS,
  TORI_OUTFITS,
  type MomoOutfitId,
  type MsColeOutfitId,
  type PuppetExpr,
  type PuppetFacing,
  type PuppetId,
  type PuppetPose,
  type ToriOutfitId,
} from './claudePuppets';
import { getSliceAssets } from './environments2d';
import CombinedPlayer from './CombinedPlayer';
import { renderSliceFrame } from './renderer';
import Section2Player from './Section2Player';
import { sliceAudio } from './sliceAudio';
import {
  getClipAt,
  getShotAt,
  SECTION1_CLIPS,
  SFX_CUES,
  SHOTS,
  SLICE_DURATION,
  SLICE_H,
  SLICE_W,
} from './timeline';

interface TestSlicePlayerProps {
  onOpenShowcase: () => void;
  onOpenLegacyPlayer: () => void;
}

export default function TestSlicePlayer({
  onOpenShowcase,
  onOpenLegacyPlayer,
}: TestSlicePlayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const clipInputRefs = useRef<[HTMLInputElement | null, HTMLInputElement | null, HTMLInputElement | null]>([
    null,
    null,
    null,
  ]);

  const [isPlaying, setIsPlaying] = useState(false);
  const [timeSec, setTimeSec] = useState(0);
  const [muted, setMuted] = useState(false);
  const [musicOn, setMusicOn] = useState(true);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [clipMeta, setClipMeta] = useState<
    Array<{ name: string | null; duration: number | null; status: 'loading' | 'ready' | 'missing' | 'error' }>
  >(
    SECTION1_CLIPS.map((c) => ({
      name: c.defaultUrl ? c.label : null,
      duration: null,
      status: c.defaultUrl ? 'loading' : 'missing',
    }))
  );
  const [stageMode, setStageMode] = useState<'slice' | 's2a' | 'all' | 'rigs'>('s2a');
  const [rigView, setRigView] = useState<'waist' | 'full' | 'side-walk'>('waist');
  const [rigFacing, setRigFacing] = useState<PuppetFacing>('front');
  const [rigExpr, setRigExpr] = useState<PuppetExpr>('sweet');
  const [rigPose, setRigPose] = useState<PuppetPose>('wave');
  const [momoOutfit, setMomoOutfit] = useState<MomoOutfitId>('strawberry');
  const [toriOutfit, setToriOutfit] = useState<ToriOutfitId>('yellow-dress');
  const [msColeOutfit, setMsColeOutfit] = useState<MsColeOutfitId>('mustard-default');
  const [coleApron, setColeApron] = useState(false);
  const [toriTears, setToriTears] = useState(false);
  const [talkOn, setTalkOn] = useState(false);
  const [blinkOn, setBlinkOn] = useState(true);
  const [breatheOn, setBreatheOn] = useState(true);
  const [showPivots, setShowPivots] = useState(false);
  const [lookX, setLookX] = useState(0.2);

  const rigCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const stateRef = useRef({
    playing: false,
    time: 0,
    lastMs: 0,
    lastUiMs: 0,
    lastShotId: '',
    lastClipIdx: 0 as 0 | 1 | 2,
    captionsOn: true,
    firedSfx: new Set<string>(),
  });

  useEffect(() => {
    stateRef.current.captionsOn = captionsOn;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { alpha: false });
    if (ctx && !stateRef.current.playing) {
      renderSliceFrame(ctx, stateRef.current.time, captionsOn);
    }
  }, [captionsOn]);

  useEffect(() => {
    sliceAudio.setMuted(muted);
  }, [muted]);

  useEffect(() => {
    sliceAudio.setMusicEnabled(musicOn);
  }, [musicOn]);

  // Auto-load ALL 3 real uploaded WAV files on mount (Clips 1, 2, and 3)
  useEffect(() => {
    let active = true;
    SECTION1_CLIPS.forEach((clip) => {
      if (!clip.defaultUrl) return;
      sliceAudio
        .loadVoiceUrl(clip.defaultUrl, clip.index)
        .then((dur) => {
          if (!active) return;
          setClipMeta((prev) =>
            prev.map((m, i) => (i === clip.index ? { name: clip.label, duration: dur, status: 'ready' } : m))
          );
        })
        .catch(() => {
          if (!active) return;
          setClipMeta((prev) =>
            prev.map((m, i) => (i === clip.index ? { ...m, status: 'error' } : m))
          );
        });
    });
    return () => {
      active = false;
    };
  }, []);

  // Initial poster frame & animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    // Pre-warm baked 1280x720 backdrops asynchronously so pressing Play never hitches frame 1
    const warmTimer = window.setTimeout(() => {
      getSliceAssets();
    }, 60);

    renderSliceFrame(ctx, 0, stateRef.current.captionsOn);
    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!stateRef.current.playing) {
          renderSliceFrame(ctx, stateRef.current.time, stateRef.current.captionsOn);
        }
      });
    }

    let raf = 0;
    const loop = (ms: number) => {
      const st = stateRef.current;
      if (st.playing) {
        const audioTime = sliceAudio.getVoicePlaybackTime();
        const prev = st.time;
        if (audioTime !== null) {
          st.time = Math.min(SLICE_DURATION, Math.max(0, audioTime));
          st.lastMs = ms;
        } else {
          const dt = Math.min(0.1, Math.max(0, (ms - st.lastMs) * 0.001));
          st.lastMs = ms;
          st.time = Math.min(SLICE_DURATION, st.time + dt);
        }

        // Fire synced SFX cues crossing (prev, st.time]
        for (const cue of SFX_CUES) {
          if (cue.time >= prev && cue.time <= st.time && !st.firedSfx.has(cue.id)) {
            st.firedSfx.add(cue.id);
            sliceAudio.playSfx(cue.kind, cue.vol);
          }
        }

        // Auto-handoff to next uploaded clip buffer when crossing Clip 1 -> 2 -> 3 boundaries
        const clipNow = getClipAt(st.time).index;
        if (clipNow !== st.lastClipIdx) {
          st.lastClipIdx = clipNow;
          if (sliceAudio.hasClip(clipNow)) {
            sliceAudio.startVoiceFrom(st.time);
          }
        }

        sliceAudio.tickMusic(st.time, true);
        renderSliceFrame(ctx, st.time, st.captionsOn);

        // Throttle React HUD re-renders to ~12Hz (or shot change) so canvas stays silky 60fps!
        const curShotId = getShotAt(st.time).id;
        if (ms - st.lastUiMs >= 80 || curShotId !== st.lastShotId || st.time >= SLICE_DURATION) {
          st.lastUiMs = ms;
          st.lastShotId = curShotId;
          setTimeSec(st.time);
        }

        if (st.time >= SLICE_DURATION) {
          st.playing = false;
          sliceAudio.stopVoice();
          setIsPlaying(false);
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      window.clearTimeout(warmTimer);
      cancelAnimationFrame(raf);
      sliceAudio.stopVoice();
    };
  }, []);

  // Live side-by-side preview loop for the 3 pure-vector Claude puppets
  useEffect(() => {
    if (stageMode !== 'rigs') return;
    const canvas = rigCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const blinkCycle = (sec: number, period: number, phase: number) => {
      if (!blinkOn) return 0;
      const m = (sec + phase) % period;
      const edge = period - 0.15;
      return m < edge ? 0 : Math.sin(((m - edge) / 0.15) * Math.PI);
    };

    const drawLabelPill = (cx: number, cy: number, w: number, h: number, text: string) => {
      ctx.save();
      ctx.fillStyle = 'rgba(70, 28, 46, 0.9)';
      ctx.beginPath();
      ctx.roundRect(cx - w * 0.5, cy - h * 0.5, w, h, 10);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 14px "Bricolage Grotesque", "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, cx, cy + 0.5);
      ctx.restore();
    };

    let raf = 0;
    const draw = (ms: number) => {
      const sec = ms * 0.001;
      ctx.clearRect(0, 0, SLICE_W, SLICE_H);

      // Soft warm studio cream backdrop
      const bg = ctx.createLinearGradient(0, 0, 0, SLICE_H);
      bg.addColorStop(0, '#FFFDF9');
      bg.addColorStop(0.75, '#F7EEE5');
      bg.addColorStop(1, '#ECDFD2');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, SLICE_W, SLICE_H);

      if (rigView === 'waist') {
        // HUGE FRAME-FILLING WAIST-UP TRIO
        const momoLabel = MOMO_OUTFITS.find((o) => o.id === momoOutfit)?.label ?? momoOutfit;
        const toriLabel = TORI_OUTFITS.find((o) => o.id === toriOutfit)?.label ?? toriOutfit;
        const coleLabel = MSCOLE_OUTFITS.find((o) => o.id === msColeOutfit)?.label ?? msColeOutfit;

        const cards: Array<{
          id: PuppetId;
          label: string;
          x: number;
          w: number;
          tint: string;
          phase: number;
          defaultFacing: PuppetFacing;
          expr: PuppetExpr;
          pose: PuppetPose;
        }> = [
          {
            id: 'momo',
            label: `MOMO · ${momoLabel}`,
            x: 24,
            w: 400,
            tint: '#FFF2F6',
            phase: 0.2,
            defaultFacing: 'front',
            expr: rigExpr,
            pose: rigPose,
          },
          {
            id: 'tori',
            label: `TORI · ${toriLabel}`,
            x: 440,
            w: 400,
            tint: '#FFFCEE',
            phase: 1.1,
            defaultFacing: 'front',
            expr: rigExpr,
            pose: rigPose,
          },
          {
            id: 'msCole',
            label: `MS. COLE · ${coleLabel}${coleApron ? ' + Apron' : ''}`,
            x: 856,
            w: 400,
            tint: '#F4F7FA',
            phase: 2.0,
            defaultFacing: 'front',
            expr: rigExpr === 'sweet' ? 'smirk' : rigExpr,
            pose: rigPose,
          },
        ];

        for (const c of cards) {
          ctx.save();
          ctx.fillStyle = c.tint;
          ctx.strokeStyle = '#E0D2C4';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.roundRect(c.x, 22, c.w, 676, 18);
          ctx.fill();
          ctx.stroke();

          ctx.beginPath();
          ctx.roundRect(c.x + 2, 24, c.w - 4, 672, 16);
          ctx.clip();

          drawClaudePuppet(ctx, c.id, c.x + c.w * 0.5, 1106, {
            facing: rigFacing,
            expr: c.expr,
            pose: c.pose,
            momoOutfit,
            toriOutfit,
            msColeOutfit,
            apron: coleApron,
            tearStained: toriTears,
            blink: blinkCycle(sec, 3.3, c.phase),
            talk: talkOn,
            lookX,
            breathe: breatheOn,
            time: sec + c.phase * 0.35,
            scale: 0.84,
            shadow: false,
            showJoints: showPivots,
          });

          ctx.restore();
          drawLabelPill(c.x + c.w * 0.5, 657, c.w - 38, 40, c.label);
        }
      } else if (rigView === 'full') {
        // FULL-BODY LINEUP + CLOSE-UP FACE CHECK
        ctx.strokeStyle = 'rgba(70, 28, 46, 0.12)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 626);
        ctx.lineTo(SLICE_W, 626);
        ctx.stroke();

        const lineup: Array<{
          id: PuppetId;
          x: number;
          name: string;
          sub: string;
          phase: number;
          expr: PuppetExpr;
        }> = [
          {
            id: 'momo',
            x: 180,
            name: 'Momo',
            sub: MOMO_OUTFITS.find((o) => o.id === momoOutfit)?.label ?? momoOutfit,
            phase: 0.2,
            expr: rigExpr,
          },
          {
            id: 'tori',
            x: 432,
            name: 'Tori',
            sub: TORI_OUTFITS.find((o) => o.id === toriOutfit)?.label ?? toriOutfit,
            phase: 1.1,
            expr: rigExpr,
          },
          {
            id: 'msCole',
            x: 688,
            name: 'Ms. Cole',
            sub: MSCOLE_OUTFITS.find((o) => o.id === msColeOutfit)?.label ?? msColeOutfit,
            phase: 2.0,
            expr: rigExpr === 'sweet' ? 'smirk' : rigExpr,
          },
        ];

        for (const p of lineup) {
          drawClaudePuppet(ctx, p.id, p.x, 626, {
            facing: rigFacing,
            expr: p.expr,
            pose: rigPose,
            momoOutfit,
            toriOutfit,
            msColeOutfit,
            apron: coleApron,
            tearStained: toriTears,
            blink: blinkCycle(sec, 3.3, p.phase),
            talk: talkOn,
            lookX,
            breathe: breatheOn,
            time: sec + p.phase * 0.3,
            scale: 0.45,
            shadow: true,
            showJoints: showPivots,
          });

          ctx.textAlign = 'center';
          ctx.fillStyle = '#461c2e';
          ctx.font = '800 20px "Bricolage Grotesque", "Plus Jakarta Sans", sans-serif';
          ctx.fillText(p.name, p.x, 662);
          ctx.fillStyle = '#7A5A67';
          ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(p.sub, p.x, 684);
        }

        ctx.strokeStyle = 'rgba(70, 28, 46, 0.14)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(854, 34);
        ctx.lineTo(854, 682);
        ctx.stroke();

        ctx.textAlign = 'left';
        ctx.fillStyle = '#7A5A67';
        ctx.font = '700 12px "JetBrains Mono", monospace';
        ctx.fillText('CLOSE-UP FACE CHECK', 884, 48);

        const faceCards: Array<{
          id: PuppetId;
          label: string;
          y: number;
          tint: string;
          phase: number;
          expr: PuppetExpr;
        }> = [
          { id: 'momo', label: 'Momo', y: 64, tint: '#FFF5F8', phase: 0.2, expr: rigExpr },
          { id: 'tori', label: 'Tori', y: 274, tint: '#FFFBEF', phase: 1.1, expr: rigExpr },
          { id: 'msCole', label: 'Ms. Cole', y: 484, tint: '#F4F7FA', phase: 2.0, expr: rigExpr === 'sweet' ? 'smirk' : rigExpr },
        ];

        for (const card of faceCards) {
          const cx = 884;
          const cw = 362;
          const ch = 192;
          ctx.save();
          ctx.fillStyle = card.tint;
          ctx.strokeStyle = '#E2D6C8';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(cx, card.y, cw, ch, 14);
          ctx.fill();
          ctx.stroke();

          ctx.beginPath();
          ctx.roundRect(cx + 2, card.y + 2, cw - 4, ch - 4, 12);
          ctx.clip();

          drawClaudePuppet(ctx, card.id, cx + cw * 0.5, card.y + ch * 0.54 + 548, {
            facing: rigFacing,
            expr: card.expr,
            pose: 'idle',
            momoOutfit,
            toriOutfit,
            msColeOutfit,
            apron: coleApron,
            tearStained: toriTears,
            blink: blinkCycle(sec, 3.3, card.phase),
            talk: talkOn,
            lookX,
            breathe: breatheOn,
            time: sec + card.phase * 0.25,
            scale: 0.55,
            shadow: false,
          });

          ctx.fillStyle = '#461c2e';
          ctx.font = '800 14px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText(card.label, cx + 14, card.y + 24);
          ctx.restore();
        }
      } else {
        // SIDE WALK — ALL 3 WALKING WITH TWO-BONE IK
        const floorY = 632;
        const laneGrad = ctx.createLinearGradient(0, floorY, 0, SLICE_H);
        laneGrad.addColorStop(0, '#E7D8C9');
        laneGrad.addColorStop(1, '#DCC9B7');
        ctx.fillStyle = laneGrad;
        ctx.fillRect(0, floorY, SLICE_W, SLICE_H - floorY);

        ctx.strokeStyle = 'rgba(70, 28, 46, 0.16)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, floorY);
        ctx.lineTo(SLICE_W, floorY);
        ctx.stroke();

        const walkDir = rigFacing === 'side-left' ? -1 : 1;
        const dashOffset = ((sec * 165 * walkDir) % 96 + 96) % 96;
        ctx.fillStyle = 'rgba(70, 28, 46, 0.08)';
        for (let dx = -96; dx < SLICE_W + 96; dx += 96) {
          ctx.fillRect(dx - dashOffset, floorY + 26, 44, 6);
        }

        const sideFacing: PuppetFacing = rigFacing === 'side-left' ? 'side-left' : 'side-right';
        const walkers: Array<{ id: PuppetId; label: string; x: number; phase: number; expr: PuppetExpr }> = [
          { id: 'momo', label: 'MOMO · IK Side Walk', x: 256, phase: 0, expr: rigExpr },
          { id: 'tori', label: 'TORI · IK Side Walk', x: 640, phase: 0.33, expr: rigExpr },
          { id: 'msCole', label: 'MS. COLE · IK Side Walk', x: 1024, phase: 0.66, expr: rigExpr === 'sweet' ? 'smirk' : rigExpr },
        ];

        for (const w of walkers) {
          drawClaudePuppet(ctx, w.id, w.x, floorY + 2, {
            facing: sideFacing,
            expr: w.expr,
            pose: 'walk',
            momoOutfit,
            toriOutfit,
            msColeOutfit,
            apron: coleApron,
            tearStained: toriTears,
            walkCycle: sec / 1.15 + w.phase,
            gait: 1,
            blink: blinkCycle(sec, 3.4, w.phase * 3),
            talk: talkOn,
            lookX,
            breathe: false,
            time: sec,
            scale: 0.45,
            shadow: true,
            showJoints: showPivots,
          });
          drawLabelPill(w.x, 672, 236, 36, w.label);
        }
      }

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [
    stageMode,
    rigView,
    rigFacing,
    rigExpr,
    rigPose,
    momoOutfit,
    toriOutfit,
    msColeOutfit,
    coleApron,
    toriTears,
    talkOn,
    blinkOn,
    breatheOn,
    showPivots,
    lookX,
  ]);

  const jumpTo = useCallback((sec: number) => {
    const clamped = Math.max(0, Math.min(SLICE_DURATION, sec));
    const st = stateRef.current;
    st.time = clamped;
    st.lastClipIdx = getClipAt(clamped).index;
    st.firedSfx.clear();
    for (const cue of SFX_CUES) {
      if (cue.time < clamped - 0.04) st.firedSfx.add(cue.id);
    }
    sliceAudio.resetMusic();
    setTimeSec(clamped);

    if (st.playing) {
      st.lastMs = performance.now();
      sliceAudio.startVoiceFrom(clamped);
    }
    const ctx = canvasRef.current?.getContext('2d', { alpha: false });
    if (ctx) renderSliceFrame(ctx, clamped, st.captionsOn);
  }, []);

  const ensureVoThenStart = useCallback((fromSec: number) => {
    const clip = getClipAt(fromSec);
    if (sliceAudio.hasClip(clip.index)) {
      sliceAudio.startVoiceFrom(fromSec);
      return;
    }
    if (clip.defaultUrl) {
      void sliceAudio
        .loadVoiceUrl(clip.defaultUrl, clip.index)
        .then((dur) => {
          setClipMeta((prev) =>
            prev.map((m, i) => (i === clip.index ? { name: clip.label, duration: dur, status: 'ready' } : m))
          );
          if (stateRef.current.playing && getClipAt(stateRef.current.time).index === clip.index) {
            sliceAudio.startVoiceFrom(stateRef.current.time);
          }
        })
        .catch(() => {
          setClipMeta((prev) =>
            prev.map((m, i) => (i === clip.index ? { ...m, status: 'error' } : m))
          );
        });
    } else {
      sliceAudio.stopVoice();
    }
  }, []);

  const togglePlay = useCallback(() => {
    const st = stateRef.current;
    sliceAudio.ensureContext();
    if (st.playing) {
      st.playing = false;
      sliceAudio.stopVoice();
      setIsPlaying(false);
      return;
    }
    if (st.time >= SLICE_DURATION - 0.05) {
      st.time = 0;
      st.lastClipIdx = 0;
      st.firedSfx.clear();
      sliceAudio.resetMusic();
    }
    st.lastMs = performance.now();
    st.lastClipIdx = getClipAt(st.time).index;
    st.playing = true;
    setIsPlaying(true);
    ensureVoThenStart(st.time);
  }, [ensureVoThenStart]);

  const handleRestart = useCallback(() => {
    const st = stateRef.current;
    sliceAudio.ensureContext();
    st.time = 0;
    st.lastClipIdx = 0;
    st.firedSfx.clear();
    sliceAudio.resetMusic();
    st.lastMs = performance.now();
    st.playing = true;
    setTimeSec(0);
    setIsPlaying(true);
    ensureVoThenStart(0);
  }, [ensureVoThenStart]);

  const handleClipUpload = async (clipIndex: 0 | 1 | 2, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setClipMeta((prev) =>
        prev.map((m, i) => (i === clipIndex ? { ...m, status: 'loading' } : m))
      );
      const dur = await sliceAudio.loadClipFile(clipIndex, file);
      setClipMeta((prev) =>
        prev.map((m, i) => (i === clipIndex ? { name: file.name, duration: dur, status: 'ready' } : m))
      );
      if (stateRef.current.playing && getClipAt(stateRef.current.time).index === clipIndex) {
        sliceAudio.startVoiceFrom(stateRef.current.time);
      }
    } catch {
      setClipMeta((prev) =>
        prev.map((m, i) =>
          i === clipIndex ? { name: 'Decode failed', duration: null, status: 'error' } : m
        )
      );
    }
  };

  const activeShot = getShotAt(timeSec);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#2B1B23] font-sans">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-[#FAF8F5]/95 backdrop-blur border-b border-[#E7E0D6]">
        <div className="max-w-[1320px] mx-auto px-6 h-16 flex items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="font-display text-lg font-bold tracking-tight text-[#2B1B23] whitespace-nowrap">
              Momo’s Girl Guide
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-[#EFE7DC] text-[#6E5C64] whitespace-nowrap">
              Step 4 · Section 1 (2m 07s)
            </span>
          </div>

          <nav className="flex items-center gap-5 text-sm font-medium">
            <button
              onClick={onOpenShowcase}
              className="inline-flex items-center gap-1.5 text-[#6E5C64] hover:text-[#2B1B23] transition-colors whitespace-nowrap"
            >
              <Users className="w-3.5 h-3.5" />
              Step 1 Cast
            </button>
            <button
              onClick={onOpenLegacyPlayer}
              className="inline-flex items-center gap-1.5 text-[#6E5C64] hover:text-[#2B1B23] transition-colors whitespace-nowrap"
            >
              <Film className="w-3.5 h-3.5" />
              Saved Player
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-[1320px] mx-auto px-6 py-7 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-mono text-[#6E5C64]">
              {SHOTS.length} shots · 3 clips ({SLICE_DURATION.toFixed(1)}s) · daily outfit continuity · box-free karaoke captions
            </p>
            <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#2B1B23]">
              Section 1 — “The New Teacher Is Actually My Online Stalker”
            </h1>
          </div>

          {/* Multi-clip WAV audio loaders */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {SECTION1_CLIPS.map((clip) => {
              const meta = clipMeta[clip.index];
              const ready = meta.status === 'ready';
              return (
                <React.Fragment key={clip.id}>
                  <input
                    ref={(el) => {
                      clipInputRefs.current[clip.index] = el;
                    }}
                    type="file"
                    accept="audio/*"
                    onChange={(e) => handleClipUpload(clip.index, e)}
                    className="hidden"
                  />
                  <button
                    onClick={() => clipInputRefs.current[clip.index]?.click()}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                      ready
                        ? 'bg-[#F0FDF4] border-[#86EFAC] text-[#166534] hover:border-[#22C55E]'
                        : 'bg-white border-[#DED5C8] text-[#2B1B23] hover:border-[#E84D84]'
                    }`}
                    title={`Upload WAV for ${clip.label} (${clip.start.toFixed(1)}s–${clip.end.toFixed(1)}s)`}
                  >
                    <Upload className="w-3 h-3" />
                    {meta.status === 'loading'
                      ? `${clip.shortLabel}…`
                      : ready
                        ? `${clip.shortLabel}: ${meta.duration?.toFixed(1)}s`
                        : `Load ${clip.shortLabel} .wav`}
                  </button>
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Stage Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap rounded-lg border border-[#DED5C8] bg-white p-1 gap-0.5">
            <button
              onClick={() => {
                if (stateRef.current.playing) {
                  stateRef.current.playing = false;
                  sliceAudio.stopVoice();
                  setIsPlaying(false);
                }
                setStageMode('all');
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-md transition-colors ${
                stageMode === 'all'
                  ? 'bg-[#E84D84] text-white'
                  : 'text-[#6E5C64] hover:text-[#2B1B23]'
              }`}
            >
              <Play className="w-3.5 h-3.5" />
              Watch S1 + S2 (3m 06s)
            </button>
            <button
              onClick={() => {
                if (stateRef.current.playing) {
                  stateRef.current.playing = false;
                  sliceAudio.stopVoice();
                  setIsPlaying(false);
                }
                setStageMode('s2a');
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-md transition-colors ${
                stageMode === 's2a'
                  ? 'bg-[#D97706] text-white'
                  : 'text-[#6E5C64] hover:text-[#2B1B23]'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              Section 2 (A + B)
            </button>
            <button
              onClick={() => setStageMode('slice')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-md transition-colors ${
                stageMode === 'slice'
                  ? 'bg-[#2B1B23] text-white'
                  : 'text-[#6E5C64] hover:text-[#2B1B23]'
              }`}
            >
              Section 1 (2m 07s)
            </button>
            <button
              onClick={() => {
                if (stateRef.current.playing) {
                  stateRef.current.playing = false;
                  sliceAudio.stopVoice();
                  setIsPlaying(false);
                }
                setStageMode('rigs');
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-md transition-colors ${
                stageMode === 'rigs'
                  ? 'bg-[#2B1B23] text-white'
                  : 'text-[#6E5C64] hover:text-[#2B1B23]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Vector Puppets
            </button>
          </div>

          {stageMode === 'rigs' && (
            <div className="flex flex-wrap items-center gap-1.5">
              <div className="inline-flex rounded-md border border-[#DED5C8] bg-white p-0.5 mr-1">
                {(
                  [
                    ['waist', 'Waist-Up'],
                    ['full', 'Full Body'],
                    ['side-walk', 'Side Walk'],
                  ] as const
                ).map(([v, label]) => (
                  <button
                    key={v}
                    onClick={() => setRigView(v)}
                    className={`px-2.5 py-1 text-[11px] font-bold rounded transition-colors ${
                      rigView === v ? 'bg-[#2B1B23] text-white' : 'text-[#6E5C64] hover:text-[#2B1B23]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="inline-flex rounded-md border border-[#DED5C8] bg-white p-0.5 mr-1">
                {(
                  [
                    ['front', 'Front'],
                    ['side-right', 'Side R'],
                    ['side-left', 'Side L'],
                  ] as const
                ).map(([f, label]) => (
                  <button
                    key={f}
                    onClick={() => setRigFacing(f)}
                    className={`px-2 py-1 text-[11px] font-bold rounded transition-colors ${
                      rigFacing === f ? 'bg-[#E84D84] text-white' : 'text-[#6E5C64] hover:text-[#2B1B23]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              {(['sweet', 'laugh', 'shock', 'smirk', 'worried', 'grimace', 'sideeye'] as PuppetExpr[]).map(
                (ex) => (
                  <button
                    key={ex}
                    onClick={() => setRigExpr(ex)}
                    className={`px-2 py-1 text-[11px] font-semibold rounded-md border capitalize transition-colors ${
                      rigExpr === ex
                        ? 'bg-[#FFF0F5] border-[#E84D84] text-[#2B1B23]'
                        : 'bg-white border-[#E0D8CC] text-[#6E5C64] hover:border-[#E84D84]/60'
                    }`}
                  >
                    {ex}
                  </button>
                )
              )}
              <div className="flex flex-wrap items-center gap-1 ml-1">
                {(['idle', 'wave', 'hold-phone', 'shrug', 'hand-on-chest', 'walk'] as PuppetPose[]).map(
                  (ps) => (
                    <button
                      key={ps}
                      onClick={() => setRigPose(ps)}
                      className={`px-2 py-1 text-[10px] font-mono rounded-md border capitalize transition-colors ${
                        rigPose === ps
                          ? 'bg-[#EFE7DC] border-[#461c2e] text-[#2B1B23] font-bold'
                          : 'bg-white border-[#E0D8CC] text-[#6E5C64] hover:border-[#461c2e]/50'
                      }`}
                    >
                      {ps.replace(/-/g, ' ')}
                    </button>
                  )
                )}
              </div>
              <button
                onClick={() => setTalkOn((v) => !v)}
                className={`ml-1 px-2.5 py-1 text-[11px] font-bold rounded-md border transition-colors ${
                  talkOn
                    ? 'bg-[#E84D84] border-[#E84D84] text-white'
                    : 'bg-white border-[#D8CEC2] text-[#2B1B23] hover:border-[#E84D84]'
                }`}
              >
                {talkOn ? 'Talking' : 'Talk'}
              </button>
              <button
                onClick={() => setBlinkOn((v) => !v)}
                className={`px-2.5 py-1 text-[11px] font-bold rounded-md border transition-colors ${
                  blinkOn
                    ? 'bg-[#2B1B23] border-[#2B1B23] text-white'
                    : 'bg-white border-[#D8CEC2] text-[#6E5C64] hover:border-[#2B1B23]'
                }`}
              >
                Blink
              </button>
              <button
                onClick={() => setBreatheOn((v) => !v)}
                className={`px-2.5 py-1 text-[11px] font-bold rounded-md border transition-colors ${
                  breatheOn
                    ? 'bg-[#2B1B23] border-[#2B1B23] text-white'
                    : 'bg-white border-[#D8CEC2] text-[#6E5C64] hover:border-[#2B1B23]'
                }`}
              >
                Breathe
              </button>
              <button
                onClick={() => setShowPivots((v) => !v)}
                className={`px-2.5 py-1 text-[11px] font-bold rounded-md border transition-colors ${
                  showPivots
                    ? 'bg-[#0094d4] border-[#0094d4] text-white'
                    : 'bg-white border-[#D8CEC2] text-[#2B1B23] hover:border-[#0094d4]'
                }`}
              >
                Joints
              </button>
              <label className="inline-flex items-center gap-1.5 ml-1 px-2 py-1 rounded-md border border-[#E0D8CC] bg-white text-[10px] font-mono text-[#6E5C64]">
                Look
                <input
                  type="range"
                  min={-1}
                  max={1}
                  step={0.05}
                  value={lookX}
                  onChange={(e) => setLookX(Number(e.target.value))}
                  className="w-16 accent-[#E84D84]"
                />
              </label>
            </div>
          )}
        </div>

        {/* Per-day Outfit Pickers when inspecting Vector Puppets */}
        {stageMode === 'rigs' && (
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-[#E2DAD0] bg-white px-4 py-2.5 text-xs">
            <label className="inline-flex items-center gap-1.5 font-semibold text-[#6E5C64]">
              Momo
              <select
                value={momoOutfit}
                onChange={(e) => setMomoOutfit(e.target.value as MomoOutfitId)}
                className="rounded-md border border-[#DED5C8] bg-[#FAF8F5] px-2 py-1 text-[11px] font-bold text-[#2B1B23]"
              >
                {MOMO_OUTFITS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label} ({o.day})
                  </option>
                ))}
              </select>
            </label>
            <label className="inline-flex items-center gap-1.5 font-semibold text-[#6E5C64]">
              Tori
              <select
                value={toriOutfit}
                onChange={(e) => setToriOutfit(e.target.value as ToriOutfitId)}
                className="rounded-md border border-[#DED5C8] bg-[#FAF8F5] px-2 py-1 text-[11px] font-bold text-[#2B1B23]"
              >
                {TORI_OUTFITS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label} ({o.day})
                  </option>
                ))}
              </select>
            </label>
            <label className="inline-flex items-center gap-1.5 font-semibold text-[#6E5C64]">
              Ms. Cole
              <select
                value={msColeOutfit}
                onChange={(e) => setMsColeOutfit(e.target.value as MsColeOutfitId)}
                className="rounded-md border border-[#DED5C8] bg-[#FAF8F5] px-2 py-1 text-[11px] font-bold text-[#2B1B23]"
              >
                {MSCOLE_OUTFITS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label} ({o.day})
                  </option>
                ))}
              </select>
            </label>
            <button
              onClick={() => setColeApron((v) => !v)}
              className={`px-2.5 py-1 text-[11px] font-bold rounded-md border transition-colors ${
                coleApron
                  ? 'bg-[#2B1B23] border-[#2B1B23] text-white'
                  : 'bg-white border-[#D8CEC2] text-[#2B1B23]'
              }`}
            >
              Art Apron
            </button>
            <button
              onClick={() => setToriTears((v) => !v)}
              className={`px-2.5 py-1 text-[11px] font-bold rounded-md border transition-colors ${
                toriTears
                  ? 'bg-[#E84D84] border-[#E84D84] text-white'
                  : 'bg-white border-[#D8CEC2] text-[#2B1B23]'
              }`}
            >
              Tori Tears
            </button>
          </div>
        )}

        {stageMode === 'all' && <CombinedPlayer />}
        {stageMode === 's2a' && <Section2Player initialView="s2c" />}

        {/* 16:9 Canvas Stage */}
        <div
          className={`relative w-full rounded-xl overflow-hidden border border-[#DED5C8] bg-[#141218] shadow-md ${
            stageMode !== 'slice' ? 'hidden' : ''
          }`}
        >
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
              aria-label={`Play ${SLICE_DURATION.toFixed(1)}s test slice`}
              className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/10 transition-colors"
            >
              <span className="inline-flex items-center justify-center w-18 h-18 rounded-full bg-[#E84D84] text-white shadow-xl hover:scale-105 transition-transform">
                <Play className="w-8 h-8 ml-1 fill-white" />
              </span>
            </button>
          )}
        </div>

        {stageMode === 'rigs' && (
          <div className="relative w-full rounded-xl overflow-hidden border border-[#DED5C8] bg-[#FFFDF9] shadow-md">
            <canvas
              ref={rigCanvasRef}
              width={SLICE_W}
              height={SLICE_H}
              className="w-full aspect-video block"
            />
          </div>
        )}

        {/* Playback Controls + Timeline */}
        {stageMode !== 's2a' && stageMode !== 'all' && (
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
                {timeSec.toFixed(2)}s / {SLICE_DURATION.toFixed(1)}s · Shot {activeShot.index}: {activeShot.label}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setMuted((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                  muted
                    ? 'bg-[#FCE8EE] border-[#E84D84] text-[#B82858]'
                    : 'bg-white border-[#E0D8CC] text-[#2B1B23] hover:border-[#E84D84]'
                }`}
              >
                {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                {muted ? 'Muted' : 'Sound On'}
              </button>
              <button
                onClick={() => setMusicOn((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                  musicOn
                    ? 'bg-white border-[#E0D8CC] text-[#2B1B23] hover:border-[#E84D84]'
                    : 'bg-[#F3EFE9] border-[#D8CEC2] text-[#6E5C64]'
                }`}
              >
                <Music className="w-3.5 h-3.5" />
                {musicOn ? 'Music On' : 'Music Off'}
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
                {captionsOn ? 'Captions On' : 'Captions Off'}
              </button>
            </div>
          </div>

          {/* Scrubber Bar */}
          <div className="space-y-2">
            <input
              type="range"
              min={0}
              max={SLICE_DURATION}
              step={0.02}
              value={timeSec}
              onChange={(e) => jumpTo(Number(e.target.value))}
              aria-label="Timeline scrubber"
              className="w-full accent-[#E84D84] cursor-pointer"
            />
            <div className="space-y-3 pt-1">
              {SECTION1_CLIPS.map((clip) => {
                const clipShots = SHOTS.filter((s) => s.clipIndex === clip.index);
                return (
                  <div key={clip.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wide text-[#6E5C64]">
                      <span>
                        {clip.shortLabel}: {clip.label} · {clip.dayTag} ({clip.start.toFixed(1)}s–{clip.end.toFixed(1)}s)
                      </span>
                      <span className={clipMeta[clip.index].status === 'ready' ? 'text-[#15803D] font-bold' : 'text-[#B45309]'}>
                        {clipMeta[clip.index].status === 'ready' ? 'WAV synced' : 'No WAV yet (visual timing)'}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-1.5">
                      {clipShots.map((s) => {
                        const active = s.id === activeShot.id;
                        return (
                          <button
                            key={s.id}
                            onClick={() => jumpTo(s.start)}
                            className={`px-2 py-1.5 rounded-lg border text-left transition-colors ${
                              active
                                ? 'bg-[#FFF0F5] border-[#E84D84] text-[#2B1B23]'
                                : 'bg-[#FAF8F5] border-[#E6DED3] text-[#6E5C64] hover:border-[#E84D84]/60'
                            }`}
                          >
                            <div className="text-[10px] font-mono tabular-nums opacity-75">
                              {s.index} · {s.start.toFixed(1)}s
                            </div>
                            <div className="text-[11px] font-semibold truncate">{s.label}</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        )}
      </main>
    </div>
  );
}
