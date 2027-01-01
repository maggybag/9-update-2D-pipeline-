import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Download, Eye, EyeOff, MessageCircle, Users } from 'lucide-react';
import { drawCastCharacter, getCastAgeHeightScale } from './castRig';
import { drawEnvironment, ENV_H, ENV_W } from './environments';
import {
  CAST_BY_ID,
  CAST_LIST,
  CastId,
  ENVIRONMENTS,
  REFERENCE_BOARDS,
  SHOWCASE_EXPRESSIONS,
  ShowcaseExpr,
} from './wardrobeMap';

interface Step1ShowcaseProps {
  onOpenLegacyPlayer: () => void;
}

const LINEUP_OUTFITS: Record<CastId, string> = {
  momo: 'momo-strawberry',
  tori: 'tori-sunshine-skate',
  msCole: 'cole-rainbow-flats',
  mom: 'mom-work-shirt',
  dad: 'dad-red-flannel',
  mrGrant: 'grant-default',
  officer: 'officer-default',
  realLaura: 'laura-default',
  torisMom: 'torismom-default',
  secretary: 'secretary-default',
  rosie: 'rosie-default',
  npcStudentA: 'npc-a-default',
  npcStudentB: 'npc-b-default',
  npcStudentC: 'npc-c-default',
};

function shortCastLabel(id: CastId, name: string): string {
  switch (id) {
    case 'msCole':
      return 'Ms. Cole';
    case 'realLaura':
      return 'Real Laura';
    case 'officer':
      return 'Officer';
    case 'torisMom':
      return 'Tori’s Mom';
    case 'secretary':
      return 'Secretary';
    case 'rosie':
      return 'Rosie';
    case 'npcStudentA':
      return 'NPC Maya';
    case 'npcStudentB':
      return 'NPC Noah';
    case 'npcStudentC':
      return 'NPC Chloe';
    default:
      return name;
  }
}

function OutfitCanvas({
  castId,
  outfitId,
  expr,
  talking,
  seed,
  accent,
}: {
  castId: CastId;
  outfitId: string;
  expr: ShowcaseExpr;
  talking: boolean;
  seed: number;
  accent: string;
}) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const render = (ms: number) => {
      const t = ms * 0.001 + seed;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Soft warm studio backdrop with subtle accent aura so colors pop!
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#FFFDF9');
      bg.addColorStop(0.84, '#F7F1EB');
      bg.addColorStop(1, '#EEE5DB');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      const halo = ctx.createRadialGradient(w / 2, h * 0.44, 24, w / 2, h * 0.44, 155);
      halo.addColorStop(0, `${accent}18`);
      halo.addColorStop(1, `${accent}00`);
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // Crisp studio floor line
      ctx.fillStyle = '#EFE6DC';
      ctx.fillRect(0, h - 38, w, 38);
      ctx.strokeStyle = 'rgba(75,36,53,0.14)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, h - 38);
      ctx.lineTo(w, h - 38);
      ctx.stroke();

      const blinkCycle = t % 4.1;
      const blink = blinkCycle > 3.92 ? Math.sin(((blinkCycle - 3.92) / 0.18) * Math.PI) : 0;
      const breath = 0.5 + 0.5 * Math.sin(t * 1.9);
      const mouthOpen = talking ? Math.max(0, Math.sin(t * 10.5) * 0.55 + Math.sin(t * 6.3) * 0.3) : 0;

      // Scale adults gently so every character fills the card cleanly
      const ageScale = getCastAgeHeightScale(castId);
      const baseScale = 0.8 / Math.max(1, ageScale * 0.96);

      drawCastCharacter(ctx, castId, w / 2, h - 26, {
        outfitId,
        expr,
        blink,
        breath,
        mouthOpen,
        scale: baseScale,
        applyAgeScale: true,
      });

      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [castId, outfitId, expr, talking, seed, accent]);

  return (
    <canvas
      ref={ref}
      width={360}
      height={500}
      className="w-full block bg-[#FFFDF9] aspect-[18/25]"
    />
  );
}

function ExpressionPortrait({
  castId,
  outfitId,
  expr,
}: {
  castId: CastId;
  outfitId: string;
  expr: ShowcaseExpr;
}) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#FCF9F4';
    ctx.fillRect(0, 0, w, h);

    // Zoom cleanly onto head & shoulders regardless of teen/adult height
    const ageScale = getCastAgeHeightScale(castId);
    const drawScale = 1.15 / ageScale;
    const feetY = 588;

    drawCastCharacter(ctx, castId, w / 2, feetY, {
      outfitId,
      expr,
      blink: 0,
      mouthOpen: 0,
      scale: drawScale,
      shadow: false,
      applyAgeScale: true,
    });
  }, [castId, outfitId, expr]);

  return <canvas ref={ref} width={220} height={220} className="w-full aspect-square block bg-[#FCF9F4]" />;
}

function EnvThumb({ envId }: { envId: string }) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.save();
    ctx.scale(canvas.width / ENV_W, canvas.height / ENV_H);
    drawEnvironment(ctx, envId, 1.4);
    ctx.restore();
  }, [envId]);
  return <canvas ref={ref} width={480} height={270} className="w-full aspect-video block bg-[#EAE4DA]" />;
}

export default function Step1Showcase({ onOpenLegacyPlayer }: Step1ShowcaseProps) {
  const [activeTab, setActiveTab] = useState<'lookbook' | 'environments'>('lookbook');
  const [selectedCast, setSelectedCast] = useState<CastId>('momo');
  const [selectedExpr, setSelectedExpr] = useState<ShowcaseExpr>('sweet');
  const [talking, setTalking] = useState(false);
  const [showBoards, setShowBoards] = useState(false);
  const [selectedEnvId, setSelectedEnvId] = useState<string>(ENVIRONMENTS[0].id);
  const [showScaleCast, setShowScaleCast] = useState(false);

  const lineupCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const npcCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const envStageRef = useRef<HTMLCanvasElement | null>(null);

  const namedCastList = useMemo(() => CAST_LIST.filter((c) => c.tier !== 'npc'), []);
  const npcCastList = useMemo(() => CAST_LIST.filter((c) => c.tier === 'npc'), []);

  const activeCast = CAST_BY_ID[selectedCast];
  const activeEnv = useMemo(
    () => ENVIRONMENTS.find((e) => e.id === selectedEnvId) || ENVIRONMENTS[0],
    [selectedEnvId]
  );

  // Render full 16:9 Cast Height & Proportions Lineup
  useEffect(() => {
    if (activeTab !== 'lookbook') return;
    const canvas = lineupCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const render = (ms: number) => {
      const t = ms * 0.001;
      ctx.clearRect(0, 0, ENV_W, ENV_H);

      // Clean warm sunlit studio backdrop
      const bg = ctx.createLinearGradient(0, 0, 0, ENV_H);
      bg.addColorStop(0, '#FFFDF9');
      bg.addColorStop(0.84, '#F6EFE8');
      bg.addColorStop(1, '#EBE1D6');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, ENV_W, ENV_H);

      const floorY = 626;
      const baseScale = 0.72;

      // Subtle height calibration lines
      const rulerLines = [
        { y: floorY - 500 * baseScale * 1.0, label: 'Teen · 5′3″' },
        { y: floorY - 500 * baseScale * 1.09, label: 'Adult F · 5′8″' },
        { y: floorY - 500 * baseScale * 1.13, label: 'Adult M · 5′11″' },
      ];
      ctx.save();
      ctx.setLineDash([6, 6]);
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = 'rgba(75,36,53,0.16)';
      ctx.font = '500 12px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(75,36,53,0.52)';
      ctx.textAlign = 'left';
      for (const rl of rulerLines) {
        ctx.beginPath();
        ctx.moveTo(28, rl.y);
        ctx.lineTo(ENV_W - 28, rl.y);
        ctx.stroke();
        ctx.fillText(rl.label, 30, rl.y - 6);
      }
      ctx.restore();

      // Floor horizon line
      ctx.strokeStyle = 'rgba(75,36,53,0.28)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(28, floorY);
      ctx.lineTo(ENV_W - 28, floorY);
      ctx.stroke();

      // Draw all 11 named cast members evenly spaced across 16:9 frame
      const startX = 82;
      const stepX = (ENV_W - 164) / Math.max(1, namedCastList.length - 1);
      namedCastList.forEach((c, idx) => {
        const cx = startX + idx * stepX;
        const isSel = c.id === selectedCast;
        if (isSel) {
          ctx.save();
          ctx.fillStyle = `${c.accent}18`;
          ctx.beginPath();
          ctx.roundRect(cx - 56, 150, 112, floorY - 134, 12);
          ctx.fill();
          ctx.restore();
        }
        const phase = idx * 0.77;
        const blinkCycle = (t + phase) % 4.3;
        const blink = blinkCycle > 4.12 ? Math.sin(((blinkCycle - 4.12) / 0.18) * Math.PI) : 0;
        const breath = 0.5 + 0.5 * Math.sin(t * 1.8 + phase);
        const mouthOpen =
          talking && isSel ? Math.max(0, Math.sin(t * 11) * 0.55 + Math.sin(t * 6.5) * 0.25) : 0;

        drawCastCharacter(ctx, c.id, cx, floorY, {
          outfitId: LINEUP_OUTFITS[c.id],
          expr: isSel ? selectedExpr : c.id === 'msCole' ? 'smirk' : c.id === 'officer' ? 'neutral' : 'sweet',
          blink,
          breath,
          mouthOpen,
          scale: baseScale,
          applyAgeScale: true,
        });

        // Clean name label below feet
        ctx.save();
        ctx.fillStyle = isSel ? c.accent : '#2B1B23';
        ctx.font = `${isSel ? '700' : '600'} 13px "Plus Jakarta Sans", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(shortCastLabel(c.id, c.name), cx, floorY + 26);
        ctx.fillStyle = 'rgba(43,27,35,0.58)';
        ctx.font = '500 10.5px "JetBrains Mono", monospace';
        ctx.fillText(`${getCastAgeHeightScale(c.id).toFixed(2)}×`, cx, floorY + 44);
        ctx.restore();
      });

      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [activeTab, selectedCast, selectedExpr, talking, namedCastList]);

  // Render Hero vs. Muted Background NPC Contrast Strip
  useEffect(() => {
    if (activeTab !== 'lookbook') return;
    const canvas = npcCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const render = (ms: number) => {
      const t = ms * 0.001;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#FFFDF9');
      bg.addColorStop(0.84, '#F4EFE9');
      bg.addColorStop(1, '#E9E1D8');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      const floorY = h - 64;
      ctx.strokeStyle = 'rgba(75,36,53,0.2)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(40, floorY);
      ctx.lineTo(w - 40, floorY);
      ctx.stroke();

      // Divider between Hero & Crowd NPCs
      ctx.save();
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = 'rgba(75,36,53,0.22)';
      ctx.beginPath();
      ctx.moveTo(395, 36);
      ctx.lineTo(395, h - 22);
      ctx.stroke();
      ctx.restore();

      const items: { id: CastId; x: number; label: string; sub: string; isHero?: boolean }[] = [
        { id: 'momo', x: 205, label: 'Momo (Hero)', sub: 'Bold #111 ink · gloss eyes · blush', isHero: true },
        { id: 'npcStudentA', x: 560, label: 'NPC Maya', sub: 'Muted · thin soft ink · dot eyes' },
        { id: 'npcStudentB', x: 800, label: 'NPC Noah', sub: 'Muted · thin soft ink · dot eyes' },
        { id: 'npcStudentC', x: 1040, label: 'NPC Chloe', sub: 'Muted · thin soft ink · dot eyes' },
      ];

      items.forEach((it, idx) => {
        const blinkCycle = (t + idx * 0.9) % 4.4;
        const blink = blinkCycle > 4.22 ? Math.sin(((blinkCycle - 4.22) / 0.18) * Math.PI) : 0;
        const breath = 0.5 + 0.5 * Math.sin(t * 1.8 + idx);
        drawCastCharacter(ctx, it.id, it.x, floorY, {
          outfitId: LINEUP_OUTFITS[it.id],
          expr: it.id === selectedCast ? selectedExpr : 'sweet',
          blink,
          breath,
          scale: 0.72,
          applyAgeScale: true,
        });
        ctx.save();
        ctx.textAlign = 'center';
        ctx.fillStyle = it.isHero ? '#E84D84' : '#5D5258';
        ctx.font = `${it.isHero ? '700' : '600'} 13px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText(it.label, it.x, floorY + 26);
        ctx.fillStyle = 'rgba(43,27,35,0.55)';
        ctx.font = '500 11px "JetBrains Mono", monospace';
        ctx.fillText(it.sub, it.x, floorY + 45);
        ctx.restore();
      });

      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [activeTab, selectedCast, selectedExpr, npcCastList]);

  // Render active 16:9 Environment Stage
  useEffect(() => {
    if (activeTab !== 'environments') return;
    const canvas = envStageRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const render = (ms: number) => {
      const t = ms * 0.001;
      drawEnvironment(ctx, activeEnv.id, t);

      if (showScaleCast && activeEnv.locationType !== 'Graphic Insert') {
        const floorY = activeEnv.id === 'env-front-steps-day' ? 616 : 668;
        drawCastCharacter(ctx, 'momo', 460, floorY, {
          outfitId: 'momo-strawberry',
          expr: 'worried',
          scale: 0.72,
          applyAgeScale: true,
        });
        drawCastCharacter(ctx, 'msCole', 760, floorY, {
          outfitId: 'cole-rainbow-flats',
          expr: 'smirk',
          scale: 0.72,
          applyAgeScale: true,
        });
      }

      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [activeTab, activeEnv, showScaleCast]);

  const handleDownloadActivePng = () => {
    const canvas = activeTab === 'lookbook' ? lineupCanvasRef.current : envStageRef.current;
    if (!canvas) return;
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download =
      activeTab === 'lookbook'
        ? 'momos-girl-guide-step1-lineup.png'
        : `${activeEnv.id}-16x9.png`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#2B1B23] font-sans">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-[#FAF8F5]/95 backdrop-blur border-b border-[#E7E0D6]">
        <div className="max-w-[1360px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <span className="font-display text-lg font-bold tracking-tight text-[#2B1B23] whitespace-nowrap shrink-0">
            Momo’s Girl Guide
          </span>

          <nav className="flex items-center gap-6 text-sm font-medium">
            <button
              onClick={() => setActiveTab('lookbook')}
              className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                activeTab === 'lookbook'
                  ? 'border-[#E84D84] text-[#2B1B23]'
                  : 'border-transparent text-[#6E5C64] hover:text-[#2B1B23]'
              }`}
            >
              Lookbook
            </button>
            <button
              onClick={() => setActiveTab('environments')}
              className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                activeTab === 'environments'
                  ? 'border-[#E84D84] text-[#2B1B23]'
                  : 'border-transparent text-[#6E5C64] hover:text-[#2B1B23]'
              }`}
            >
              Environments
            </button>
            <button
              onClick={onOpenLegacyPlayer}
              className="py-1 whitespace-nowrap shrink-0 border-b-2 border-transparent text-[#6E5C64] hover:text-[#2B1B23] transition-colors"
            >
              Saved Player
            </button>
          </nav>

          <button
            onClick={handleDownloadActivePng}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#2B1B23] hover:bg-[#422B36] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            Export PNG
          </button>
        </div>
      </header>

      <main className="max-w-[1360px] mx-auto px-6 py-8 space-y-10">
        {/* Clean Editorial Intro */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E7E0D6] pb-6">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-mono tabular-nums text-[#6E5C64]">
              Step 1 · Character &amp; Environment Showcase · The New Teacher Is Actually My Online Stalker
            </p>
            <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#2B1B23]">
              {activeTab === 'lookbook'
                ? 'Character & Outfit Lookbook'
                : 'Environment Gallery (16:9)'}
            </h1>
          </div>
          <p className="text-sm text-[#6E5C64] tabular-nums">
            {activeTab === 'lookbook'
              ? 'Original 6 Calm Tricks rig · bold black outlines · new handsome Dad'
              : 'Exact 6 Calm Tricks rooms + custom scenes · bold black outlines'}
          </p>
        </section>

        {activeTab === 'lookbook' ? (
          <div className="space-y-10">
            {/* Hero 16:9 Cast Lineup */}
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-semibold text-[#2B1B23]">
                    01. Full Cast Lineup (Original 6 Calm Tricks Proportions)
                  </h2>
                  <p className="text-xs text-[#6E5C64]">
                    Exact slim Momo silhouette, original faces for Momo/Tori/Mom, original sculpted hands, and bold popping outfits from your 5 reference boards.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setTalking((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                      talking
                        ? 'bg-[#E84D84] text-white border-[#E84D84]'
                        : 'bg-white text-[#2B1B23] border-[#E0D8CC] hover:border-[#E84D84]'
                    }`}
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    {talking ? 'Stop Talk Test' : 'Talk Preview'}
                  </button>
                </div>
              </div>

              <div className="w-full rounded-xl overflow-hidden border border-[#E2DAD0] bg-[#FFFDF9] shadow-sm">
                <canvas
                  ref={lineupCanvasRef}
                  width={ENV_W}
                  height={ENV_H}
                  className="w-full aspect-video block"
                />
              </div>
            </section>

            {/* Hero vs Muted Background Crowd NPCs */}
            <section className="space-y-3">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#2B1B23]">
                  02. Background / Crowd NPCs vs. Hero Pop Test
                </h2>
                <p className="text-xs text-[#6E5C64]">
                  Same rounded cute proportions, using muted clothing palettes, thinner softer outlines, and simple solid dot eyes (no sclera, lashes, or blush) so hero characters pop clearly.
                </p>
              </div>
              <div className="w-full rounded-xl overflow-hidden border border-[#E2DAD0] bg-[#FFFDF9] shadow-sm">
                <canvas
                  ref={npcCanvasRef}
                  width={1280}
                  height={480}
                  className="w-full block"
                />
              </div>
            </section>

            {/* Cast Selector + Controls */}
            <section className="space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#E7E0D6] pb-4">
                <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EFEAE2] rounded-lg">
                  {CAST_LIST.map((c) => {
                    const active = c.id === selectedCast;
                    return (
                      <button
                        key={c.id}
                        onClick={() => setSelectedCast(c.id)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-white text-[#2B1B23] shadow-sm'
                            : 'text-[#6E5C64] hover:text-[#2B1B23]'
                        }`}
                      >
                        {shortCastLabel(c.id, c.name)}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={selectedExpr}
                    onChange={(e) => setSelectedExpr(e.target.value as ShowcaseExpr)}
                    aria-label="Select facial expression"
                    className="px-3 py-1.5 text-xs font-medium bg-white border border-[#E0D8CC] rounded-lg text-[#2B1B23] focus:outline-none focus:ring-2 focus:ring-[#E84D84]"
                  >
                    {SHOWCASE_EXPRESSIONS.map((ex) => (
                      <option key={ex.id} value={ex.id}>
                        Expression: {ex.label}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => setShowBoards((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white border border-[#E0D8CC] rounded-lg text-[#2B1B23] hover:border-[#E84D84] whitespace-nowrap shrink-0"
                  >
                    {showBoards ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {showBoards ? 'Hide Outfit Boards' : 'Show 5 Outfit Boards'}
                  </button>
                </div>
              </div>

              {/* Active Character Summary */}
              <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#2B1B23]">
                    {activeCast.name}
                  </h2>
                  <p className="text-sm text-[#6E5C64] mt-0.5">{activeCast.summary}</p>
                </div>
                <div className="text-xs font-mono tabular-nums text-[#6E5C64] whitespace-nowrap shrink-0">
                  {activeCast.role} · {activeCast.heightLabel} · {activeCast.outfits.length}{' '}
                  {activeCast.outfits.length === 1 ? 'outfit' : 'outfits'}
                </div>
              </div>

              {/* 5 Newly Attached Outfit Reference Boards */}
              {showBoards && (
                <div className="space-y-2 p-4 rounded-xl bg-[#F4EEE6] border border-[#E2DAD0]">
                  <p className="text-xs font-semibold text-[#2B1B23]">
                    Your 5 Attached Outfit Inspiration Boards
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                    {REFERENCE_BOARDS.map((b) => (
                      <div key={b.id} className="rounded-lg overflow-hidden border border-[#E2DAD0] bg-white">
                        <img
                          src={b.src}
                          alt={b.label}
                          referrerPolicy="no-referrer"
                          className="w-full h-44 object-cover block"
                        />
                        <div className="px-2 py-1.5 text-[10px] font-semibold text-[#2B1B23] truncate border-t border-[#EFEAE2]">
                          {b.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* All Unique Vibrant Outfits Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {activeCast.outfits.map((outfit, idx) => (
                  <article
                    key={outfit.id}
                    className="rounded-xl overflow-hidden border border-[#E2DAD0] bg-white flex flex-col shadow-xs"
                  >
                    <OutfitCanvas
                      castId={activeCast.id}
                      outfitId={outfit.id}
                      expr={selectedExpr}
                      talking={talking}
                      seed={idx * 0.9}
                      accent={outfit.palette[0] || activeCast.accent}
                    />
                    <div className="p-4 space-y-2 border-t border-[#EFEAE2] flex-1 flex flex-col justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-[#6E5C64]">
                          <span>{String(idx + 1).padStart(2, '0')}</span>
                          <span>{outfit.refBoard || 'Core'}</span>
                        </div>
                        <h3 className="text-sm font-semibold text-[#2B1B23] leading-snug">
                          {outfit.label}
                        </h3>
                        <p className="text-xs font-medium" style={{ color: activeCast.accent }}>
                          {outfit.dayTag}
                        </p>
                        <p className="text-xs text-[#6E5C64] leading-relaxed">{outfit.notes}</p>
                      </div>
                      <div className="flex items-center gap-1.5 pt-2">
                        {outfit.palette.map((hex) => (
                          <span
                            key={hex}
                            title={hex}
                            className="w-4 h-4 rounded-full border border-[#4B2435]/20"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Expression Sheet */}
              <div className="space-y-3 pt-4 border-t border-[#E7E0D6]">
                <h3 className="font-display text-lg font-semibold text-[#2B1B23]">
                  02. Core Facial Expression States — {activeCast.name}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-3">
                  {SHOWCASE_EXPRESSIONS.map((ex) => {
                    const active = ex.id === selectedExpr;
                    return (
                      <button
                        key={ex.id}
                        onClick={() => setSelectedExpr(ex.id)}
                        className={`rounded-lg overflow-hidden border text-left transition-colors ${
                          active
                            ? 'border-[#E84D84] ring-1 ring-[#E84D84]'
                            : 'border-[#E2DAD0] hover:border-[#E84D84]/60'
                        } bg-white`}
                      >
                        <ExpressionPortrait
                          castId={activeCast.id}
                          outfitId={LINEUP_OUTFITS[activeCast.id]}
                          expr={ex.id}
                        />
                        <div className="px-2 py-1.5 text-[11px] font-medium text-center border-t border-[#EFEAE2] text-[#2B1B23]">
                          {ex.label}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>
        ) : (
          <div className="space-y-10">
            <div className="rounded-xl border border-[#E2D6C8] bg-[#F6EFE6] px-4 py-3 text-xs text-[#54444B] leading-relaxed">
              <strong className="text-[#2B1B23]">Environments paused:</strong> Legacy rooms below are reference placeholders only — environments will be rebuilt to match the exact Style Rulebook from Hydrogen Playground (Step 3).
            </div>
            {/* Active 16:9 Environment Stage */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-mono tabular-nums text-[#6E5C64]">
                    {activeEnv.num} · {activeEnv.timeOfDay} · {activeEnv.locationType}
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#2B1B23]">
                    {activeEnv.title}
                  </h2>
                </div>
                {activeEnv.locationType !== 'Graphic Insert' && (
                  <button
                    onClick={() => setShowScaleCast((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                      showScaleCast
                        ? 'bg-[#E84D84] text-white border-[#E84D84]'
                        : 'bg-white text-[#2B1B23] border-[#E0D8CC] hover:border-[#E84D84]'
                    }`}
                  >
                    <Users className="w-3.5 h-3.5" />
                    {showScaleCast ? 'Hide Scale Cast' : 'Test Cast Scale'}
                  </button>
                )}
              </div>

              <div className="w-full rounded-xl overflow-hidden border border-[#E2DAD0] bg-[#EAE4DA] shadow-sm">
                <canvas
                  ref={envStageRef}
                  width={ENV_W}
                  height={ENV_H}
                  className="w-full aspect-video block"
                />
              </div>

              {/* Clean Environment Notes */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 text-sm">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-[#2B1B23]">Story Beat</div>
                  <p className="text-xs text-[#6E5C64] leading-relaxed">{activeEnv.storyBeat}</p>
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-[#2B1B23]">Room-Specific Props</div>
                  <p className="text-xs text-[#6E5C64] leading-relaxed">
                    {activeEnv.props.join(' · ')}
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-[#2B1B23]">Assigned Outfits &amp; Lighting</div>
                  <p className="text-xs text-[#6E5C64] leading-relaxed">
                    {activeEnv.assignedOutfits}. {activeEnv.lighting}
                  </p>
                </div>
              </div>
            </section>

            {/* Full 18-Environment Thumbnail Gallery */}
            <section className="space-y-4 pt-6 border-t border-[#E7E0D6]">
              <h3 className="font-display text-lg font-semibold text-[#2B1B23]">
                All 18 Script Environments &amp; Inserts
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {ENVIRONMENTS.map((env) => {
                  const active = env.id === activeEnv.id;
                  return (
                    <button
                      key={env.id}
                      onClick={() => {
                        setSelectedEnvId(env.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`text-left rounded-xl overflow-hidden border bg-white transition-colors ${
                        active
                          ? 'border-[#E84D84] ring-1 ring-[#E84D84]'
                          : 'border-[#E2DAD0] hover:border-[#E84D84]/60'
                      }`}
                    >
                      <EnvThumb envId={env.id} />
                      <div className="p-3.5 space-y-1 border-t border-[#EFEAE2]">
                        <div className="text-[11px] font-mono tabular-nums text-[#6E5C64]">
                          {env.num} · {env.timeOfDay} · {env.locationType}
                        </div>
                        <div className="text-sm font-semibold text-[#2B1B23]">{env.title}</div>
                        <p className="text-xs text-[#6E5C64] line-clamp-2">{env.storyBeat}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
