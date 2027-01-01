// 10-Shot Pure Flat 2D HTML5 Canvas Renderer — True Movie Continuity Edition!
// - ZERO black edges: mathematically clamped camera transform ALWAYS covers 1280x720.
// - Unified parking-lot world: Shots 1, 2, 4, and 8a keep Ms. Cole, Tori, and the blue sedan
//   in EXACT real world positions; Shot 2 & 4 physically zoom the camera into Ms. Cole's spot!
// - Full-body believable teen background students WITH LEGS walking naturally on the sidewalk
//   (never legless stubs standing beside the main characters!).
// - Shot 3 features real art-room acting around a painted wooden easel (zero childish heart clipart).
// - Shot 9 keeps the fixed edge-anchored Tori shoulder, ruffled yellow sleeve & reaching hand.

import { drawBgStudent } from './backgroundStudents';
import { computeSixTricksLipSync, drawClaudePuppet, drawDadBust } from './claudePuppets';
import {
  drawArtEasel,
  drawCerealBowl,
  drawColeSedan,
  drawDoorFloorLightClosing,
  drawDoorLockCloseUp,
  drawForgedMathTest,
  drawHandShadingLesson,
  drawHorseDrawing,
  drawRoom108DoorSwing,
  drawRoom108ForegroundTable,
  drawStudentArtTable,
  drawTruckHighwayInsert,
  drawTwoFoxesDrawing,
  getSliceAssets,
} from './environments2d';
import { renderAugCall } from './augCall';
import { renderJunePartA } from './junePartA';
import { renderJunePartB } from './junePartB';
import { renderJunePartC } from './junePartC';
import { renderOpeningHook } from './openingHook';
import { renderRoom108Flashback } from './room108Flashback';
import { sliceAudio } from './sliceAudio';
import {
  C2,
  C3,
  getCaptionAt,
  getSfxTime,
  getShotAt,
  SCHOOL_NAME,
  SLICE_DURATION,
  SLICE_H,
  SLICE_W,
} from './timeline';

const INK = '#1B0F19';
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeOutBack = (x: number) => {
  const t = clamp01(x);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

function springPop(elapsed: number, dur = 0.18): number {
  if (elapsed <= 0) return 0;
  if (elapsed >= dur) return 1;
  const p = elapsed / dur;
  return p < 0.7 ? easeOutCubic(p / 0.7) * 1.12 : 1.12 - 0.12 * ((p - 0.7) / 0.3);
}

function getShake(t: number, triggerTime: number, amp = 7, dur = 0.18): { x: number; y: number } {
  const dt = t - triggerTime;
  if (dt < 0 || dt > dur) return { x: 0, y: 0 };
  const decay = 1 - dt / dur;
  return {
    x: Math.sin(dt * 185) * amp * decay,
    y: Math.cos(dt * 220) * amp * 0.7 * decay,
  };
}

function blinkAt(t: number, period: number, phase: number): number {
  const m = (t + phase) % period;
  const edge = period - 0.15;
  if (m < edge) return 0;
  return Math.sin(((m - edge) / 0.15) * Math.PI);
}

// Guaranteed edge-safe camera transform — NEVER exposes black bars!
function applySafeCamera(
  ctx: CanvasRenderingContext2D,
  focusX: number,
  focusY: number,
  zoom: number,
  shakeX = 0,
  shakeY = 0
) {
  const margin = Math.max(Math.abs(shakeX), Math.abs(shakeY));
  const minZoom = 1 + (margin * 2 + 4) / SLICE_W;
  const z = Math.max(minZoom, zoom);
  let tx = SLICE_W * 0.5 - focusX * z + shakeX;
  let ty = SLICE_H * 0.5 - focusY * z + shakeY;
  tx = Math.min(0, Math.max(SLICE_W - SLICE_W * z, tx));
  ty = Math.min(0, Math.max(SLICE_H - SLICE_H * z, ty));
  ctx.translate(tx, ty);
  ctx.scale(z, z);
}

function drawVignette(ctx: CanvasRenderingContext2D, alpha: number, color = '#120C1E') {
  const g = ctx.createRadialGradient(
    SLICE_W * 0.5,
    SLICE_H * 0.48,
    SLICE_W * 0.28,
    SLICE_W * 0.5,
    SLICE_H * 0.5,
    SLICE_W * 0.72
  );
  g.addColorStop(0, 'rgba(18,12,30,0)');
  g.addColorStop(1, color);
  ctx.save();
  ctx.globalAlpha = clamp01(alpha);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SLICE_W, SLICE_H);
  ctx.restore();
}

function drawHudPill(ctx: CanvasRenderingContext2D, text: string, accent = '#FFE45E') {
  ctx.save();
  ctx.font = '900 18px "Nunito", "Plus Jakarta Sans", sans-serif';
  const tw = ctx.measureText(text).width;
  const pw = tw + 40;
  const ph = 42;
  const px = 28;
  const py = 22;

  ctx.fillStyle = 'rgba(22, 16, 28, 0.88)';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 10);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.roundRect(px + 6, py + 7, 8, ph - 14, 4);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(text, px + 22, py + ph / 2 + 1);
  ctx.restore();
}

// Lightweight floating sunlight dust motes for living movie depth (zero blur/perf cost!)
function drawSunMotes(ctx: CanvasRenderingContext2D, t: number, count: number, color = '#FFF8D6', alpha = 0.42) {
  ctx.save();
  ctx.fillStyle = color;
  for (let i = 0; i < count; i++) {
    const seed = i * 197.3;
    const x = ((seed * 1.7 + t * (12 + (i % 5) * 4)) % (SLICE_W + 40)) - 20;
    const y = ((seed * 0.9 - t * (9 + (i % 4) * 3)) % (SLICE_H + 40) + SLICE_H + 40) % (SLICE_H + 40) - 20;
    const r = 2.2 + (i % 4) * 1.1;
    ctx.globalAlpha = alpha * (0.45 + 0.55 * Math.sin(t * 2.4 + i));
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// Draw the real sidewalk + sedan + Tori actors in shared world coordinates
function drawParkingLotWorldBase(
  ctx: CanvasRenderingContext2D,
  bg: HTMLCanvasElement,
  t: number,
  options: {
    showWalkers?: boolean;
    doorOpen?: number;
    toriX?: number;
    toriWalk?: boolean;
    toriWalkCycle?: number;
    toriExpr?: 'sweet' | 'shock' | 'worried';
    toriPose?: 'idle' | 'hand-on-chest' | 'walk';
    showMomo?: boolean;
    coleFacing?: 'side-left' | 'front';
    coleExpr?: 'sweet' | 'smirk';
    colePose?: 'idle' | 'hand-on-chest';
    coleHeadTilt?: number;
    coleBlink?: number;
    coleLookX?: number;
    coleOnlyColor?: boolean;
  }
) {
  const {
    showWalkers = true,
    doorOpen = 0.22,
    toriX = 720,
    toriWalk = false,
    toriWalkCycle = 0,
    toriExpr = 'sweet',
    toriPose = 'idle',
    showMomo = false,
    coleFacing = 'side-left',
    coleExpr = 'sweet',
    colePose = 'idle',
    coleHeadTilt = 0,
    coleBlink = 0,
    coleLookX = 6,
    coleOnlyColor = false,
  } = options;

  const assets = getSliceAssets();

  // Draw backdrop (instant pre-baked B&W during Shot 1 spotlight — zero per-frame filter/blend lag!)
  ctx.drawImage(coleOnlyColor ? assets.shot1WorldDesat : bg, 0, 0, SLICE_W, SLICE_H);

  // Full-body students WITH LEGS & BACKPACKS walking naturally on the FAR sidewalk behind the car!
  if (showWalkers) {
    drawBgStudent(ctx, 'maya', 150 + t * 28, 494, {
      expr: 'neutral',
      walkPhase: t * 5.2,
      facing: 1,
      scale: 0.48,
      prop: 'backpack',
      lookX: 0.5,
    });
    drawBgStudent(ctx, 'leo', 488 - t * 24, 496, {
      expr: 'smile',
      walkPhase: t * 4.8 + 1.4,
      facing: -1,
      scale: 0.49,
      prop: 'backpack',
      lookX: 0.4,
    });
    drawBgStudent(ctx, 'zoe', 1170 - t * 20, 494, {
      expr: 'neutral',
      walkPhase: t * 4.6 + 0.8,
      facing: -1,
      scale: 0.46,
      prop: 'sketchbook',
      lookX: 0.3,
    });
  }

  // Ms. Cole's FULL-SIZE glossy blue sedan (325px tall: roof=390, ground=715, beltline=548!)
  if (coleOnlyColor) {
    ctx.drawImage(assets.shot1SedanDesat, 0, 0, SLICE_W, SLICE_H);
  } else {
    drawColeSedan(ctx, 858, 576, 1.98, doorOpen, false);
  }

  // Tori beside the sedan at REAL human-to-car ratio (scale 0.29 => ~354px tall, roof=390!)
  const toriTalkPose =
    toriPose === 'idle' && Math.sin(t * 2.2) > 0.35 ? 'hand-on-chest' : toriPose;
  drawClaudePuppet(ctx, 'tori', toriX, 716, {
    facing: toriWalk ? 'side-right' : 'front',
    expr: toriExpr,
    pose: toriWalk ? 'walk' : toriTalkPose,
    walkCycle: toriWalkCycle,
    gait: toriWalk ? 0.92 : 0,
    mouthOpen: toriWalk ? 0 : Math.max(0, Math.sin(t * 7.2)) * 0.38,
    headTiltDeg: toriWalk ? 0 : Math.sin(t * 3.1) * 2.8,
    blink: blinkAt(t, 3.2, 0.7),
    lookX: 9,
    scale: 0.29,
    time: t,
    shadow: true,
  });

  if (showMomo) {
    drawClaudePuppet(ctx, 'momo', 472, 716, {
      facing: 'front',
      expr: 'worried',
      pose: 'hand-on-chest',
      blink: blinkAt(t, 2.8, 0.2),
      lookX: 11,
      scale: 0.29,
      time: t,
      shadow: true,
    });
  }

  if (coleOnlyColor) {
    ctx.save();
    ctx.fillStyle = 'rgba(34, 42, 58, 0.38)';
    ctx.fillRect(-120, -120, SLICE_W + 240, SLICE_H + 240);
    ctx.restore();
  }

  // Ms. Cole beside her open car door at REAL adult-to-car ratio (scale 0.31 => ~378px tall, clears roof by 52px!)
  drawClaudePuppet(ctx, 'msCole', 958, 716, {
    facing: coleFacing,
    expr: coleExpr,
    pose: colePose,
    headTiltDeg: coleHeadTilt,
    blink: coleBlink,
    lookX: coleLookX,
    scale: 0.31,
    time: t,
    shadow: true,
  });
}

// Competitor-style bold bright RED target circle snapping onto a subject!
function drawRedTargetCircle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  progress: number,
  pulseT = 0
) {
  const p = clamp01(progress);
  if (p <= 0.01) return;
  const pulse = 1 + Math.sin(pulseT * 7.5) * 0.03;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(pulse, pulse);
  ctx.lineCap = 'round';
  // Crisp white halo so red ring pops against ANY background
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.ellipse(0, 0, Math.max(4, rx), Math.max(4, ry), -0.05, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * p);
  ctx.stroke();
  ctx.strokeStyle = '#EF233C';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.ellipse(0, 0, Math.max(4, rx), Math.max(4, ry), -0.05, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * p);
  ctx.stroke();
  ctx.restore();
}

// Competitor-style tilted comic callout sticker
function drawComicSticker(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  scale: number,
  opts: { bg?: string; color?: string; tilt?: number; fontSize?: number; stroke?: string } = {}
) {
  if (scale <= 0.01) return;
  const { bg = '#EF233C', color = '#FFFFFF', tilt = -4, fontSize = 24, stroke = '#FFFFFF' } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate((tilt * Math.PI) / 180);
  ctx.scale(scale, scale);
  ctx.font = `900 ${fontSize}px "Nunito", "Plus Jakarta Sans", sans-serif`;
  const w = ctx.measureText(text).width + 38;
  const h = fontSize + 24;
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(-w * 0.5 + 4, -h * 0.5 + 5, w, h, 12);
  ctx.fill();
  ctx.fillStyle = bg;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(-w * 0.5, -h * 0.5, w, h, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, 1);
  ctx.restore();
}

// Bold downward pointer arrow (competitor 0:28 style)
function drawRedPointerArrow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  angleDeg = 0
) {
  if (scale <= 0.01) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate((angleDeg * Math.PI) / 180);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#EF233C';
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-14, -42);
  ctx.lineTo(14, -42);
  ctx.lineTo(14, 8);
  ctx.lineTo(32, 8);
  ctx.lineTo(0, 44);
  ctx.lineTo(-32, 8);
  ctx.lineTo(-14, 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

// Subtle animated voice waveform bars for active speaker on phone calls
function drawMiniWaveform(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  t: number,
  active: boolean,
  color = '#34D399'
) {
  ctx.save();
  ctx.translate(cx, cy);
  for (let i = -3; i <= 3; i++) {
    const h = active ? 8 + Math.abs(Math.sin(t * 14 + i * 1.15)) * 22 : 5;
    ctx.fillStyle = active ? color : 'rgba(255,255,255,0.35)';
    ctx.beginPath();
    ctx.roundRect(i * 10 - 3, -h * 0.5, 6, h, 3);
    ctx.fill();
  }
  ctx.restore();
}

// Cute Cartoon Bird in Glasses Avatar ("Birdie")
function drawBirdieAvatar(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.save();
  ctx.translate(cx, cy);
  const s = r / 54;
  ctx.scale(s, s);

  ctx.fillStyle = '#D2F5EE';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(0, 0, 54, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, 51, 0, Math.PI * 2);
  ctx.clip();

  ctx.fillStyle = '#5BA4C4';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.ellipse(0, 28, 34, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FBF6EB';
  ctx.beginPath();
  ctx.ellipse(0, 34, 22, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#4B90B0';
  ctx.beginPath();
  ctx.moveTo(-6, -26);
  ctx.lineTo(0, -40);
  ctx.lineTo(8, -26);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#68B4D4';
  ctx.beginPath();
  ctx.arc(0, -4, 27, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#F4A246';
  ctx.beginPath();
  ctx.moveTo(-7, 0);
  ctx.lineTo(7, 0);
  ctx.lineTo(0, 12);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  for (const ex of [-11, 11]) {
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(ex, -7, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(ex - 1, -8.5, 1.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(ex, -6, 10, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(-1, -6);
  ctx.lineTo(1, -6);
  ctx.stroke();

  ctx.restore();
  ctx.restore();
}

// Clean Tilted Cream Nameplate Card
function drawTiltedNameplate(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  title: string,
  subtitle: string,
  scale: number,
  tiltDeg = 3,
  leaderTo?: { x: number; y: number },
  strikeProgress = 0
) {
  if (scale <= 0.01) return;

  if (leaderTo && scale > 0.25) {
    ctx.save();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + 128, y + 10);
    ctx.quadraticCurveTo(x + 190, y + 26, leaderTo.x, leaderTo.y);
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(leaderTo.x, leaderTo.y, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate((tiltDeg * Math.PI) / 180);
  ctx.scale(scale, scale);

  const bw = 286;
  const bh = 96;
  const bx = -bw / 2;
  const by = -bh / 2;

  ctx.fillStyle = 'rgba(20, 14, 24, 0.28)';
  ctx.beginPath();
  ctx.roundRect(bx + 5, by + 6, bw, bh, 12);
  ctx.fill();

  ctx.fillStyle = '#FFFDF7';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = INK;
  ctx.font = '900 32px "Bricolage Grotesque", "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 0, by + 33);

  ctx.fillStyle = '#FFE88A';
  ctx.beginPath();
  ctx.roundRect(bx + 22, by + 54, bw - 44, 28, 6);
  ctx.fill();
  ctx.fillStyle = '#2B1B23';
  ctx.font = '700 italic 18px "Nunito", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(subtitle, 0, by + 68);

  if (strikeProgress > 0) {
    const p = clamp01(strikeProgress);
    ctx.strokeStyle = '#E11D48';
    ctx.lineWidth = 8.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bx + 18, by + 33);
    ctx.lineTo(bx + 18 + (bw - 36) * p, by + 33);
    ctx.stroke();
  }

  ctx.restore();
}

function drawColeIdPortrait(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 10);
  ctx.fillStyle = '#D7ECFA';
  ctx.fill();
  ctx.clip();

  const scale = (h - 20) / 530;
  const feetY = y + 10 + 1255 * scale;
  drawClaudePuppet(ctx, 'msCole', x + w * 0.5, feetY, {
    facing: 'front',
    expr: 'smirk',
    pose: 'idle',
    blink: 0,
    lookX: 2,
    breathe: false,
    scale,
    shadow: false,
  });
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 10);
  ctx.stroke();
  ctx.restore();
}

// ── SHOT 1 (0.00-2.90s): ACTIVE 2-SHOT + RED TARGET CIRCLE ON MS. COLE! ──────
// Competitors keep ZERO dull frames: Tori actively chats/gestures toward the car,
// Ms. Cole nods & gestures to her open sedan door, bold RED CIRCLE locks onto Ms. Cole,
// and a curved callout points out Tori ("my best friend")!
function renderShot1(ctx: CanvasRenderingContext2D, t: number, local: number) {
  const assets = getSliceAssets();
  const spotAt = getSfxTime('s1-spot', 0.36);
  const toriCalloutAt = getSfxTime('s1-tori', 1.72);
  const spotOn = t >= spotAt;
  const p = easeOutCubic(local / 2.9);

  // Camera pushes INTO realistic full-size sedan + proportionate characters!
  const zoom = 1.48 + p * 0.18;
  const focusX = 852 + p * 18;
  const focusY = 488 - p * 12;

  ctx.save();
  applySafeCamera(ctx, focusX, focusY, zoom);
  drawParkingLotWorldBase(ctx, assets.lotA0, t, {
    showWalkers: false,
    doorOpen: 0.22 + Math.sin(t * 2.5) * 0.04 + p * 0.14,
    toriX: 736 + p * 8,
    toriExpr: 'sweet',
    toriPose: 'hand-on-chest',
    coleFacing: 'front',
    coleExpr: spotOn ? 'smirk' : 'sweet',
    colePose: Math.sin(t * 2.8) > 0.1 ? 'hand-on-chest' : 'idle',
    coleHeadTilt: spotOn ? -3.2 + Math.sin(t * 3.0) * 1.4 : Math.sin(t * 2.4) * 2.0,
    coleBlink: blinkAt(t, 3.3, 1.5),
    coleLookX: -9,
    coleOnlyColor: spotOn,
  });

  // Bold bright RED TARGET CIRCLE locking onto Ms. Cole right on "See the woman"
  if (spotOn) {
    const ringP = clamp01((t - spotAt) / 0.32);
    drawRedTargetCircle(ctx, 958, 492, 92, 148, ringP, t);
  }

  // Friendly tilted nameplate arrow pointing to Tori right on "my best friend?"
  if (t >= toriCalloutAt) {
    const tp = springPop(t - toriCalloutAt, 0.18);
    drawTiltedNameplate(ctx, 598, 326, 'TORI', 'my best friend', tp * 0.62, -3, { x: 718, y: 392 });
  }
  ctx.restore();

  if (spotOn) {
    const badgeP = springPop(t - spotAt - 0.08, 0.18);
    drawComicSticker(ctx, 1084, 108, 'THE WOMAN', badgeP, {
      bg: '#EF233C',
      color: '#FFFFFF',
      tilt: 4,
      fontSize: 22,
    });
  }

  drawSunMotes(ctx, t, 14, '#FFF9DE', 0.32);
  drawHudPill(ctx, `${SCHOOL_NAME} · AFTERNOON`, '#FFE45E');
  drawVignette(ctx, spotOn ? 0.14 : 0.08);
}

// ── SHOT 2 (2.90-4.82s): TRUE MOVIE ZOOM-IN ON MS. COLE + REAL-SIZE CAR! ──────
function renderShot2(ctx: CanvasRenderingContext2D, t: number, local: number) {
  const assets = getSliceAssets();
  const p = easeOutCubic(local / 1.92);

  // Physical camera push-in onto Ms. Cole beside her TRUE-SCALE sedan (roof & windows scale with her!)
  const zoom = 2.38 + p * 0.18;
  const focusX = 928;
  const focusY = 456 - p * 8;

  ctx.save();
  applySafeCamera(ctx, focusX, focusY, zoom);
  drawParkingLotWorldBase(ctx, assets.lotA6, t, {
    showWalkers: false,
    doorOpen: 0.22,
    toriX: 736,
    toriExpr: 'sweet',
    toriPose: 'idle',
    coleFacing: 'front',
    coleExpr: 'sweet',
    colePose: 'hand-on-chest',
    coleHeadTilt: -1.5 + Math.sin(t * 2.4) * 1.5,
    coleBlink: blinkAt(t, 3.1, 0.4),
    coleLookX: -8,
  });
  ctx.restore();

  const pop = springPop(local - 0.08, 0.2);
  drawTiltedNameplate(ctx, 356, 132, 'MS. COLE', 'our new art teacher', pop, -3, { x: 662, y: 242 });
  drawVignette(ctx, 0.12);
}

// ── SHOT 3 (4.82-6.14s): "EVERYBODY LOVES HER" — Packed Warm Art Room! ─────────
// Ms. Cole beaming front-facing beside her painted easel, surrounded by 7 diverse teen
// students clapping, waving, snapping photos, holding iced coffee & a red apple!
function renderShot3(ctx: CanvasRenderingContext2D, t: number, local: number) {
  const assets = getSliceAssets();
  const p = easeOutCubic(local / 1.32);
  const zoom = 1.03 + p * 0.09;
  const focusX = 640 + Math.sin(p * Math.PI) * 14;
  const gPhase = t * 5.2;

  ctx.save();
  applySafeCamera(ctx, focusX, 424, zoom);

  ctx.drawImage(assets.classroomShot3Glow, 0, 0, SLICE_W, SLICE_H);

  // Midground back-row high schoolers (realistic teen height ~400-415px behind tables!)
  drawBgStudent(ctx, 'sam', 124, 650, {
    expr: 'admire',
    facing: 1,
    lookX: 0.9,
    blink: blinkAt(t, 3.7, 0.2),
    gesturePhase: gPhase + 0.4,
    scale: 0.92,
    prop: 'wave',
  });
  drawBgStudent(ctx, 'dev', 362, 636, {
    expr: 'admire',
    facing: 1,
    lookX: 0.8,
    blink: blinkAt(t, 3.4, 1.3),
    gesturePhase: gPhase + 1.1,
    scale: 0.91,
    prop: 'clap',
  });
  drawBgStudent(ctx, 'chloe', 926, 636, {
    expr: 'admire',
    facing: -1,
    lookX: 0.85,
    blink: blinkAt(t, 3.2, 2.0),
    gesturePhase: gPhase + 0.8,
    scale: 0.92,
    prop: 'clap',
  });
  drawBgStudent(ctx, 'nina', 1148, 650, {
    expr: 'admire',
    facing: -1,
    lookX: 0.9,
    blink: blinkAt(t, 3.9, 0.9),
    scale: 0.93,
    prop: 'phone-snap',
  });

  // Student art tables anchoring the midground depth cleanly
  drawStudentArtTable(ctx, 18, 536, 206, 126, '#53A8E2');
  drawStudentArtTable(ctx, 1056, 536, 206, 126, '#D97B8F');

  // Painted wooden sunset easel right beside Ms. Cole
  drawArtEasel(ctx, 492, 676, 1.06);

  // Ms. Cole BEAMING front-facing with big genuine warm laugh/smile & happy nod!
  // height ~515px grounded at 708 (head top ≈ 193px)
  const coleBounce = Math.abs(Math.sin(t * 4.4)) * 5;
  drawClaudePuppet(ctx, 'msCole', 666, 708 - coleBounce, {
    facing: 'front',
    expr: 'laugh',
    pose: 'hand-on-chest',
    headTiltDeg: Math.sin(t * 3.8) * 3.2,
    blink: blinkAt(t, 3.4, 0.5),
    lookX: Math.sin(t * 2.1) * 5,
    scale: 0.43,
    time: t,
    shadow: true,
  });

  // 3 foreground full-body high-school teenagers (scale 1.07-1.10 => ~470-482px, right near Ms. Cole's height!)
  drawBgStudent(ctx, 'maya', 258, 712, {
    expr: 'admire',
    facing: 1,
    lookX: 0.95,
    blink: blinkAt(t, 3.5, 0.4),
    headTiltDeg: 2.5,
    scale: 1.07,
    prop: 'coffee', // Iced coffee gift for favorite teacher!
  });
  drawBgStudent(ctx, 'leo', 862, 712, {
    expr: 'admire',
    facing: -1,
    lookX: 0.9,
    blink: blinkAt(t, 3.8, 1.2),
    headTiltDeg: -2.5,
    scale: 1.09,
    prop: 'apple', // Classic shiny red teacher apple!
  });
  drawBgStudent(ctx, 'zoe', 1034, 716, {
    expr: 'admire',
    facing: -1,
    lookX: 0.95,
    blink: blinkAt(t, 3.3, 1.9),
    gesturePhase: gPhase,
    headTiltDeg: -1.5,
    scale: 1.08,
    prop: 'clap', // Enthusiastically clapping!
  });

  drawSunMotes(ctx, t, 14, '#FFF6C8', 0.44);
  ctx.restore();
  drawHudPill(ctx, 'ROOM 108 · ART CLASS', '#69DB7C');
  drawVignette(ctx, 0.08, '#3B2308');
}

// ── SHOT 4 (6.14-8.44s): EXACT RETURN TO SHOT 2'S SPOT — SWEET -> COLD SMIRK! ─
function renderShot4(ctx: CanvasRenderingContext2D, t: number, local: number) {
  const assets = getSliceAssets();
  const slashAt = getSfxTime('s4-slash', 7.4);
  const badgeAt = getSfxTime('s4-badge', 7.52);
  const isCold = t >= 7.0;
  const p = easeOutCubic(local / 2.3);
  const shake = getShake(t, slashAt, 7, 0.18);

  // Camera pushes tighter onto Ms. Cole beside her TRUE-SCALE car — ALWAYS front-facing!
  const zoom = 2.46 + p * 0.26;
  ctx.save();
  applySafeCamera(ctx, 932, 448 - p * 10, zoom, shake.x, shake.y);
  drawParkingLotWorldBase(ctx, assets.lotA8Slate, t, {
    showWalkers: false,
    doorOpen: 0.22,
    toriX: 736,
    toriExpr: 'sweet',
    toriPose: 'idle',
    coleFacing: 'front',
    coleExpr: isCold ? 'smirk' : 'sweet',
    colePose: 'idle',
    coleHeadTilt: isCold ? 4.5 : -1.5,
    coleBlink: t > 6.92 && t < 7.04 ? 1 : blinkAt(t, 3.6, 0.2),
    coleLookX: isCold ? -9 : -7,
  });
  ctx.restore();

  // Cold twist flash + quick cyan tension ring pulse as her mask slips!
  if (t >= 6.96 && t < 7.22) {
    const twistA = (1 - (t - 6.96) / 0.26) * 0.2;
    ctx.fillStyle = `rgba(120, 175, 255, ${twistA.toFixed(3)})`;
    ctx.fillRect(0, 0, SLICE_W, SLICE_H);
  }
  if (t >= slashAt && t < slashAt + 0.06) {
    ctx.fillStyle = 'rgba(225, 29, 72, 0.22)';
    ctx.fillRect(0, 0, SLICE_W, SLICE_H);
  }

  const strikeP = t >= slashAt ? clamp01((t - slashAt) / 0.12) : 0;
  drawTiltedNameplate(ctx, 316, 138, 'MS. COLE', 'our new art teacher', 1.0, -3, undefined, strikeP);

  if (t >= badgeAt) {
    const bp = springPop(t - badgeAt, 0.16);
    ctx.save();
    ctx.translate(322, 238);
    ctx.rotate((-3 * Math.PI) / 180);
    ctx.scale(bp, bp);
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.roundRect(-146 + 5, -28 + 6, 292, 56, 12);
    ctx.fill();
    ctx.fillStyle = '#E11D48';
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(-146, -28, 292, 56, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 26px "Nunito", "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('NOT MS. COLE', 0, 2);
    ctx.restore();
  }

  drawVignette(ctx, 0.34, '#0A0716');
}

// ── SHOT 5 (8.44-10.56s): High-Contrast Faculty ID + FAKE Stamp Slam ──────────
function renderShot5(ctx: CanvasRenderingContext2D, t: number, local: number) {
  const assets = getSliceAssets();
  const stampAt = getSfxTime('s5-stamp', 9.52);
  const shake = getShake(t, stampAt, 9, 0.2);
  const zoom = 1 + 0.05 * (local / 2.12);

  ctx.drawImage(assets.classroom8, 0, 0);
  ctx.fillStyle = 'rgba(20, 16, 34, 0.42)';
  ctx.fillRect(0, 0, SLICE_W, SLICE_H);

  ctx.save();
  ctx.translate(SLICE_W * 0.5 + shake.x, SLICE_H * 0.47 + shake.y);
  ctx.rotate((-2.8 * Math.PI) / 180);
  const cardPop = easeOutBack(local / 0.22) * zoom;
  ctx.scale(cardPop, cardPop);

  const cw = 776;
  const ch = 442;
  const cx = -cw / 2;
  const cy = -ch / 2;

  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(cx + 10, cy + 12, cw, ch, 18);
  ctx.fill();

  ctx.fillStyle = '#FFFDF7';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.roundRect(cx, cy, cw, ch, 18);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#2C4D8C';
  ctx.beginPath();
  ctx.roundRect(cx + 3, cy + 3, cw - 6, 88, [14, 14, 0, 0]);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 32px "Bricolage Grotesque", "Nunito", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`${SCHOOL_NAME} SCHOOL`, cx + 32, cy + 47);
  ctx.fillStyle = '#FFE45E';
  ctx.font = '800 17px "JetBrains Mono", monospace';
  ctx.fillText('FACULTY CREDENTIAL · DISTRICT PORTAL', cx + 32, cy + 74);

  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(-42, cy + 12, 84, 12, 6);
  ctx.fill();

  drawColeIdPortrait(ctx, cx + 34, cy + 116, 208, 256);

  const fx = cx + 278;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#5B5668';
  ctx.font = '800 16px "JetBrains Mono", monospace';
  ctx.fillText('NAME', fx, cy + 136);
  ctx.fillStyle = INK;
  ctx.font = '900 40px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Laura Cole', fx, cy + 178);

  ctx.fillStyle = '#5B5668';
  ctx.font = '800 16px "JetBrains Mono", monospace';
  ctx.fillText('ROLE', fx, cy + 224);
  ctx.fillStyle = INK;
  ctx.fillRect(fx - 6, cy + 236, 260, 38);
  ctx.fillStyle = '#FFE45E';
  ctx.font = '800 26px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Art Teacher (Sub)', fx + 4, cy + 264);

  ctx.fillStyle = '#5B5668';
  ctx.font = '800 16px "JetBrains Mono", monospace';
  ctx.fillText('VERIFICATION', fx, cy + 314);
  ctx.fillStyle = t >= stampAt ? '#E6222E' : '#C87810';
  ctx.font = '900 26px "JetBrains Mono", monospace';
  ctx.fillText(t >= stampAt ? 'NOT ON STAFF' : 'CHECKING…', fx, cy + 348);

  // Subtle amber verification scan line sweeping across the ID before the red stamp hits
  if (t < stampAt) {
    const scanY = cy + 96 + ((local * 210) % 290);
    ctx.fillStyle = 'rgba(245, 158, 11, 0.18)';
    ctx.fillRect(cx + 16, scanY, cw - 32, 16);
    ctx.fillStyle = '#F59E0B';
    ctx.fillRect(cx + 16, scanY + 7, cw - 32, 3);
  }

  if (t >= stampAt) {
    const dt = t - stampAt;
    const stampScale = dt < 0.11 ? 1.9 - 0.9 * easeOutCubic(dt / 0.11) : 1.0;

    // Small crisp crimson ink dust flecks bursting on stamp impact
    if (dt < 0.42) {
      const fp = dt / 0.42;
      ctx.save();
      ctx.globalAlpha = 1 - fp;
      ctx.fillStyle = '#E6222E';
      for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4 + 0.25;
        const dist = 128 + fp * 95;
        ctx.beginPath();
        ctx.arc(120 + Math.cos(ang) * dist, 26 + Math.sin(ang) * dist * 0.55, 6 * (1 - fp * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    ctx.save();
    ctx.translate(120, 26);
    ctx.rotate((-12 * Math.PI) / 180);
    ctx.scale(stampScale, stampScale);

    ctx.fillStyle = 'rgba(230, 34, 46, 0.16)';
    ctx.strokeStyle = '#E6222E';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.roundRect(-162, -62, 324, 124, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#E6222E';
    ctx.font = '900 76px "Nunito", "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('FAKE', 0, 5);
    ctx.restore();
  }

  ctx.restore();

  if (t >= stampAt && t < stampAt + 0.06) {
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fillRect(0, 0, SLICE_W, SLICE_H);
  }
  drawVignette(ctx, 0.24);
}

// ── SHOT 6 (10.56-12.60s): Big Phone + Staggered Chat Bubbles ────────────────
function renderShot6(ctx: CanvasRenderingContext2D, local: number) {
  const assets = getSliceAssets();
  const zoom = 1 + 0.06 * (local / 2.04);
  const creepy = local >= 0.95;

  ctx.drawImage(assets.classroom8, 0, 0);
  ctx.fillStyle = creepy ? 'rgba(56, 16, 32, 0.34)' : 'rgba(20, 18, 36, 0.24)';
  ctx.fillRect(0, 0, SLICE_W, SLICE_H);

  const slide = easeOutCubic(local / 0.22);
  const pw = 396;
  const ph = 602;
  const px = SLICE_W * 0.5 - pw / 2;
  const py = 18 + (1 - slide) * 560;

  ctx.save();
  ctx.translate(SLICE_W * 0.5, SLICE_H * 0.45);
  ctx.rotate((-1.5 * Math.PI) / 180);
  ctx.scale(zoom, zoom);
  ctx.translate(-SLICE_W * 0.5, -SLICE_H * 0.45);

  ctx.fillStyle = '#f5a9c3';
  ctx.strokeStyle = '#3a1520';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(px + pw - 20, py + 500);
  ctx.lineTo(px + pw + 260, SLICE_H + 80);
  ctx.lineTo(px + pw + 60, SLICE_H + 80);
  ctx.lineTo(px + pw - 44, py + 560);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(px + 10, py + 12, pw, ph, 44);
  ctx.fill();
  ctx.fillStyle = '#262436';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 44);
  ctx.fill();
  ctx.stroke();

  const sx = px + 12;
  const sy = py + 12;
  const sw = pw - 24;
  const sh = ph - 24;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(sx, sy, sw, sh, 33);
  ctx.fill();

  ctx.fillStyle = '#E8F4FA';
  ctx.beginPath();
  ctx.roundRect(sx, sy, sw, 118, [33, 33, 0, 0]);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.font = '800 13px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('9:41', sx + 24, sy + 20);
  ctx.beginPath();
  ctx.roundRect(sx + sw / 2 - 46, sy + 8, 92, 18, 9);
  ctx.fill();

  drawBirdieAvatar(ctx, sx + 56, sy + 72, 31);
  ctx.fillStyle = '#22B573';
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(sx + 79, sy + 94, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = INK;
  ctx.font = '900 25px "Nunito", "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Birdie', sx + 104, sy + 64);
  ctx.fillStyle = '#3C5468';
  ctx.font = '700 15px "JetBrains Mono", monospace';
  ctx.fillText('@birdie_draws · Online', sx + 104, sy + 90);

  const drawBubble = (by: number, lines: string[], delay: number, mine = false, alert = false) => {
    const p = springPop(local - delay, 0.16);
    if (p <= 0) return;
    const bw = 308;
    const bh = 32 + lines.length * 28;
    const bx = mine ? sx + sw - bw - 14 : sx + 14;
    ctx.save();
    ctx.translate(bx + bw / 2, by + bh / 2);
    ctx.scale(p, p);
    ctx.translate(-bw / 2, -bh / 2);
    ctx.fillStyle = alert ? '#FFE4E8' : mine ? '#3B82F6' : '#EBF0F5';
    ctx.strokeStyle = alert ? '#E11D48' : INK;
    ctx.lineWidth = alert ? 4 : 2.8;
    ctx.beginPath();
    ctx.roundRect(0, 0, bw, bh, 18);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = alert ? '#B91C1C' : mine ? '#FFFFFF' : INK;
    ctx.font = '800 20px "Nunito", "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'left';
    lines.forEach((ln, i) => ctx.fillText(ln, 16, 31 + i * 28));
    ctx.restore();
  };

  drawBubble(sy + 140, ['I love your horse art!', 'He’s been through a lot.'], 0.06);
  drawBubble(sy + 248, ['Haha thank you!!'], 0.45, true);

  // Brief animated typing dots right before the creepy text lands!
  if (local >= 0.68 && local < 0.95) {
    ctx.save();
    ctx.fillStyle = '#EBF0F5';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.roundRect(sx + 14, sy + 328, 92, 46, 18);
    ctx.fill();
    ctx.stroke();
    for (let d = 0; d < 3; d++) {
      const bounce = Math.sin(local * 18 - d * 1.2) * 4;
      ctx.fillStyle = '#6B7280';
      ctx.beginPath();
      ctx.arc(sx + 38 + d * 22, sy + 351 + bounce, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  drawBubble(sy + 328, ['Home safe, little fox?'], 0.95, false, true);

  ctx.fillStyle = '#f8bb9c';
  ctx.strokeStyle = '#3a1520';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.ellipse(px + pw - 2, py + 390, 22, 34, -0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
  drawVignette(ctx, creepy ? 0.28 : 0.14);
}

// ── SHOT 7 (12.60-15.48s): Clean 50/50 Split — Birdie Profile vs New Zealand ─
function renderShot7(ctx: CanvasRenderingContext2D, t: number, local: number) {
  const halfW = SLICE_W * 0.5;
  const rightSlide = easeOutCubic(Math.min(1, (local - 0.14) / 0.22));
  const arcP = clamp01((local - 0.28) / 0.85);

  ctx.fillStyle = '#FFF7DE';
  ctx.fillRect(0, 0, halfW, SLICE_H);
  ctx.fillStyle = 'rgba(255, 196, 56, 0.16)';
  for (let gx = 40; gx < halfW; gx += 62) {
    for (let gy = 110; gy < SLICE_H; gy += 62) {
      ctx.beginPath();
      ctx.arc(gx, gy, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.fillStyle = '#2B243E';
  ctx.fillRect(0, 0, halfW, 76);
  ctx.fillStyle = '#FFE45E';
  ctx.font = '900 30px "Nunito", "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('CLAIMED: 20 Y/O GIRL', halfW * 0.5, 39);

  drawBirdieAvatar(ctx, halfW * 0.5, 290, 140);
  ctx.fillStyle = INK;
  ctx.font = '900 46px "Bricolage Grotesque", sans-serif';
  ctx.fillText('“Birdie”', halfW * 0.5, 476);

  ctx.fillStyle = '#FFE45E';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(halfW * 0.5 - 220, 512, 440, 50, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = '900 24px "Nunito", sans-serif';
  ctx.fillText('“Art student in New Zealand”', halfW * 0.5, 537);

  ctx.save();
  ctx.translate((1 - rightSlide) * halfW, 0);
  ctx.fillStyle = '#6AC4F0';
  ctx.fillRect(halfW, 0, halfW, SLICE_H);

  ctx.strokeStyle = 'rgba(255,255,255,0.34)';
  ctx.lineWidth = 2;
  for (let gx = halfW + 40; gx < SLICE_W; gx += 72) {
    ctx.beginPath();
    ctx.moveTo(gx, 76);
    ctx.lineTo(gx, SLICE_H);
    ctx.stroke();
  }
  for (let gy = 140; gy < SLICE_H; gy += 72) {
    ctx.beginPath();
    ctx.moveTo(halfW, gy);
    ctx.lineTo(SLICE_W, gy);
    ctx.stroke();
  }

  ctx.save();
  ctx.translate(halfW + halfW * 0.52, SLICE_H * 0.52);
  ctx.scale(1.52, 1.52);
  ctx.fillStyle = '#6AD17E';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.8;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(46, -124);
  ctx.quadraticCurveTo(96, -86, 84, -36);
  ctx.quadraticCurveTo(46, -12, 26, -34);
  ctx.quadraticCurveTo(18, -76, 46, -124);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(14, -18);
  ctx.quadraticCurveTo(46, 22, -4, 92);
  ctx.quadraticCurveTo(-52, 128, -78, 92);
  ctx.quadraticCurveTo(-60, 22, 14, -18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (arcP > 0) {
    ctx.save();
    ctx.setLineDash([8, 7]);
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 4;
    ctx.beginPath();
    const steps = 28;
    const maxI = Math.ceil(steps * arcP);
    for (let i = 0; i <= maxI; i++) {
      const u = i / steps;
      const ax = (1 - u) * (1 - u) * -190 + 2 * (1 - u) * u * -65 + u * u * 48;
      const ay = (1 - u) * (1 - u) * -135 + 2 * (1 - u) * u * -185 + u * u * -68;
      if (i === 0) ctx.moveTo(ax, ay);
      else ctx.lineTo(ax, ay);
    }
    ctx.stroke();

    // Moving white signal/plane dot racing across the dashed arc!
    const pu = Math.min(1, arcP);
    const dotX = (1 - pu) * (1 - pu) * -190 + 2 * (1 - pu) * pu * -65 + pu * pu * 48;
    const dotY = (1 - pu) * (1 - pu) * -135 + 2 * (1 - pu) * pu * -185 + pu * pu * -68;
    ctx.setLineDash([]);
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(dotX, dotY, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  if (arcP > 0.72) {
    const pulse = 1 + Math.sin(t * 9) * 0.16;
    ctx.fillStyle = 'rgba(255, 46, 85, 0.35)';
    ctx.beginPath();
    ctx.arc(48, -68, 28 * pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FF2E55';
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(48, -78, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  ctx.fillStyle = '#1E344D';
  ctx.fillRect(halfW, 0, halfW, 76);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 30px "Nunito", "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('NEW ZEALAND · 9,000 MI', halfW + halfW * 0.5, 39);

  const warnAt = getSfxTime('s7-warn', 14.5);
  if (t >= warnAt) {
    const qp = springPop(t - warnAt, 0.18);
    ctx.save();
    ctx.translate(SLICE_W - 114, 186);
    ctx.scale(qp, qp);
    ctx.fillStyle = '#E11D48';
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, 0, 46, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 62px "Nunito", sans-serif';
    ctx.fillText('?', 0, 4);
    ctx.restore();
  }
  ctx.restore();

  ctx.fillStyle = INK;
  ctx.fillRect(halfW - 4, 0, 8, SLICE_H);
  drawVignette(ctx, 0.12);
}

// ── SHOT 8a (15.48-17.30s): UNIFIED LOT WALK-UP — Tori Walks RIGHT TO THE CAR! ─
function renderShot8a(ctx: CanvasRenderingContext2D, t: number, local: number) {
  const assets = getSliceAssets();
  const p = easeOutCubic(local / 1.82);

  // Tracking medium shot at realistic car-to-human scale!
  const zoom = 1.48 + p * 0.16;
  ctx.save();
  applySafeCamera(ctx, 760 + p * 75, 492, zoom);
  drawParkingLotWorldBase(ctx, assets.lotA0, t, {
    showWalkers: false,
    doorOpen: 0.25 + p * 0.25,
    toriX: 615 + p * 145,
    toriWalk: true,
    toriWalkCycle: local / 0.92,
    toriExpr: 'sweet',
    showMomo: true,
    coleFacing: 'front',
    coleExpr: 'smirk',
    colePose: 'idle',
    coleHeadTilt: -2,
    coleBlink: blinkAt(t, 3.6, 0.6),
    coleLookX: -9,
  });
  ctx.restore();

  drawHudPill(ctx, 'STAFF PARKING LOT', '#FF6B9E');
  drawVignette(ctx, 0.16);
}

// ── SHOT 8b (17.30-18.96s): Clean Edge-Anchored Tori Arm & Car Door Handle! ──
function renderShot8b(ctx: CanvasRenderingContext2D, t: number, local: number) {
  const latchAt = getSfxTime('s8b-latch', 18.65);
  const zoom = 1 + 0.08 * easeOutCubic(local / 1.66);
  const reach = easeOutCubic(Math.min(1, local / 1.38));
  const shake = getShake(t, latchAt, 7, 0.18);

  ctx.save();
  applySafeCamera(ctx, SLICE_W * 0.5, SLICE_H * 0.5, zoom, shake.x, shake.y);

  // Glossy Loud House blue sedan door (overscanned past edges)
  ctx.fillStyle = '#589ED1';
  ctx.fillRect(-120, -80, SLICE_W + 240, SLICE_H + 160);

  ctx.fillStyle = '#B2E4FF';
  ctx.fillRect(-120, -80, SLICE_W + 240, 266);
  ctx.fillStyle = 'rgba(255,255,255,0.52)';
  ctx.beginPath();
  ctx.moveTo(150, -80);
  ctx.lineTo(390, -80);
  ctx.lineTo(200, 186);
  ctx.lineTo(-20, 186);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(470, -80);
  ctx.lineTo(540, -80);
  ctx.lineTo(350, 186);
  ctx.lineTo(280, 186);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#252636';
  ctx.fillRect(-120, 174, SLICE_W + 240, 32);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(-120, 174);
  ctx.lineTo(SLICE_W + 120, 174);
  ctx.moveTo(-120, 206);
  ctx.lineTo(SLICE_W + 120, 206);
  ctx.stroke();

  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.fillRect(-120, 232, 1110, 24);
  ctx.fillStyle = '#366F9C';
  ctx.fillRect(-120, 496, SLICE_W + 240, 280);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-120, 496);
  ctx.lineTo(SLICE_W + 120, 496);
  ctx.stroke();

  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(990, -80);
  ctx.lineTo(990, SLICE_H + 80);
  ctx.stroke();

  const hx = 792;
  const hy = 344;
  ctx.fillStyle = '#2B4B6B';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.roundRect(hx - 122, hy - 58, 244, 116, 44);
  ctx.fill();
  ctx.stroke();

  const pullY =
    t >= latchAt ? -7 * Math.sin((t - latchAt) * 44) * Math.max(0, 1 - (t - latchAt) / 0.3) : 0;
  ctx.fillStyle = '#F4F8FC';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.roundRect(hx - 102, hy - 22 + pullY, 204, 44, 20);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(hx - 82, hy - 14 + pullY, 164, 10, 5);
  ctx.fill();

  // Sharp chrome glint sweep across the door handle right before Tori grabs it!
  if (local > 0.35 && local < 1.15) {
    const gp = (local - 0.35) / 0.8;
    const gx = hx - 95 + gp * 190;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(hx - 102, hy - 22 + pullY, 204, 44, 20);
    ctx.clip();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.beginPath();
    ctx.moveTo(gx - 18, hy - 26);
    ctx.lineTo(gx + 10, hy - 26);
    ctx.lineTo(gx - 4, hy + 26);
    ctx.lineTo(gx - 32, hy + 26);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Edge-anchored Tori shoulder, ruffled yellow sleeve, tapered arm & reaching hand!
  const TORI_INK = '#4a1830';
  const TORI_SKIN = '#f8bb9c';
  const TORI_SKIN_SHADE = '#e89d7d';
  const TORI_DRESS = '#fcc84a';
  const TORI_DRESS_SHADE = '#e3a528';

  const wristX = 438 + reach * 238;
  const wristY = 408 - reach * 52;
  const shX = -120;
  const shY = 508;
  const angle = Math.atan2(wristY - shY, wristX - shX);
  const armLen = Math.hypot(wristX - shX, wristY - shY);

  ctx.fillStyle = TORI_DRESS;
  ctx.strokeStyle = TORI_INK;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.ellipse(-70, 560, 210, 260, 0.14, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.save();
  ctx.translate(shX, shY);
  ctx.rotate(angle);

  ctx.fillStyle = TORI_SKIN;
  ctx.strokeStyle = TORI_INK;
  ctx.lineWidth = 7;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(150, -40);
  ctx.lineTo(armLen + 4, -30);
  ctx.lineTo(armLen + 4, 30);
  ctx.lineTo(150, 44);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = TORI_SKIN_SHADE;
  ctx.fillRect(140, 12, armLen, 42);
  ctx.restore();
  ctx.stroke();

  ctx.fillStyle = TORI_DRESS;
  ctx.strokeStyle = TORI_INK;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(-160, -76);
  ctx.quadraticCurveTo(95, -96, 250, -64);
  ctx.quadraticCurveTo(278, 0, 248, 68);
  ctx.quadraticCurveTo(85, 102, -160, 84);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = TORI_DRESS_SHADE;
  ctx.fillRect(-160, 22, 460, 90);
  ctx.restore();
  ctx.stroke();

  ctx.fillStyle = '#ffe17e';
  ctx.beginPath();
  ctx.moveTo(232, -62);
  ctx.quadraticCurveTo(268, -42, 246, -22);
  ctx.quadraticCurveTo(274, 0, 246, 22);
  ctx.quadraticCurveTo(268, 44, 232, 64);
  ctx.lineTo(206, 62);
  ctx.lineTo(206, -60);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.translate(armLen, 0);
  ctx.fillStyle = TORI_SKIN;
  ctx.strokeStyle = TORI_INK;
  ctx.lineWidth = 7;

  ctx.beginPath();
  ctx.moveTo(-16, -34);
  ctx.quadraticCurveTo(46, -48, 72, -28);
  ctx.quadraticCurveTo(84, 0, 70, 32);
  ctx.quadraticCurveTo(42, 46, -16, 32);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  for (const [fy, flen, fh] of [
    [-26, 56, 17],
    [-8, 66, 17],
    [10, 62, 16],
    [27, 48, 15],
  ]) {
    ctx.beginPath();
    ctx.roundRect(52, fy - fh * 0.5, flen, fh, fh * 0.48);
    ctx.fill();
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.moveTo(14, -30);
  ctx.quadraticCurveTo(26, -68, 54, -64);
  ctx.quadraticCurveTo(70, -56, 58, -38);
  ctx.quadraticCurveTo(42, -32, 34, -22);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();
  ctx.restore();
  drawVignette(ctx, 0.28, '#0C0818');
}

// Crisp circular stopwatch dial anchored right on the diagonal tension seam
function drawCountdownDial(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  progress: number, // 0..1 across Shot 9
  secsLeft: number,
  beatBoost: number,
  popScale = 1
) {
  const pulse = (1 + beatBoost * 0.11) * popScale;
  if (radius <= 22 || pulse <= 0.01) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(pulse, pulse);

  // Subtle crimson shock ring radiating on each heartbeat thump
  if (beatBoost > 0.05) {
    ctx.save();
    ctx.globalAlpha = beatBoost * 0.55;
    ctx.strokeStyle = '#FF3B6B';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, radius + 12 + (1 - beatBoost) * 26, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Classic top stopwatch crown & angled side pusher
  ctx.fillStyle = '#2B1B23';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(-14, -radius - 16, 28, 12, 4);
  ctx.fill();
  ctx.stroke();

  ctx.save();
  ctx.rotate(0.72);
  ctx.beginPath();
  ctx.roundRect(-7, -radius - 13, 14, 10, 3);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Hard ink drop shadow
  ctx.fillStyle = 'rgba(18, 10, 22, 0.45)';
  ctx.beginPath();
  ctx.arc(4, 6, radius + 6, 0, Math.PI * 2);
  ctx.fill();

  // Outer dark rim
  ctx.fillStyle = '#23141E';
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(0, 0, radius + 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Warm cream watch face
  ctx.fillStyle = '#FFFDF7';
  ctx.beginPath();
  ctx.arc(0, 0, radius - 4, 0, Math.PI * 2);
  ctx.fill();

  // Subtle radial 12-tick marks
  ctx.strokeStyle = '#C9B9BC';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    const r0 = i % 3 === 0 ? radius - 16 : radius - 12;
    const r1 = radius - 7;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
    ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
    ctx.stroke();
  }

  // Shrinking red countdown progress arc (10s -> 8s feel, tense & smooth!)
  const remainingFrac = Math.max(0.18, 1 - progress * 0.62);
  const startAng = -Math.PI / 2;
  const endAng = startAng + Math.PI * 2 * remainingFrac;
  ctx.strokeStyle = '#E11D48';
  ctx.lineWidth = 7.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, 0, radius - 10, startAng, endAng);
  ctx.stroke();

  // Sweeping stopwatch hand synced to the shrinking arc
  ctx.strokeStyle = '#E11D48';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(endAng) * (radius - 20), Math.sin(endAng) * (radius - 20));
  ctx.stroke();

  // Bold readable center seconds readout
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(0, 0, radius - 22, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#D91B42';
  ctx.font = '900 32px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${secsLeft}`, -4, 2);

  ctx.fillStyle = INK;
  ctx.font = '900 17px "JetBrains Mono", monospace';
  ctx.fillText('s', 19, 6);

  ctx.restore();
}

// ── SHOT 9 (18.96-21.30s): DIAGONAL THRILLER SPLIT — Race Against the Door! ──
// Left panel: Clean waist-up Momo looking straight right across the split at Tori,
//   speaking with the EXACT smooth 6 Calm Tricks berry/teeth/tongue lip-sync synced
//   to Ms_Cole_audio_1.wav!
// Right panel: Live tension stakes — Tori actively stepping into the widening open
//   blue sedan door while Ms. Cole watches with a cold smirk, framed with a sleek
//   circular stopwatch dial riding the diagonal seam!
function renderShot9(ctx: CanvasRenderingContext2D, t: number, local: number) {
  const assets = getSliceAssets();
  const dur = 21.55 - 18.96;
  const p = clamp01(local / dur);
  const pe = easeOutCubic(p);
  const hb1 = getSfxTime('s9-hb1', 19.0);
  const hb2 = getSfxTime('s9-hb2', 19.95);
  const hb3 = getSfxTime('s9-hb3', 20.85);
  const beatBoost = Math.max(
    t >= hb1 && t < hb1 + 0.3 ? 1 - (t - hb1) / 0.3 : 0,
    t >= hb2 && t < hb2 + 0.3 ? 1 - (t - hb2) / 0.3 : 0,
    t >= hb3 && t < hb3 + 0.3 ? 1 - (t - hb3) / 0.3 : 0
  );
  const secsLeft = t >= hb3 ? 8 : t >= hb2 ? 9 : 10;

  // Dynamic diagonal seam slides gently tighter as time runs down
  const seamTopX = 566 - pe * 24;
  const seamBotX = 434 - pe * 18;

  // ── 1. RIGHT PANEL: LIVE PARKING LOT STAKES (Tori stepping closer into open car door!) ──
  const rightZoom = 1.12 + pe * 0.14 + beatBoost * 0.02;
  const rightFocusX = 1120 + pe * 60;
  const rightFocusY = 472 - pe * 14;
  const minTx = SLICE_W - SLICE_W * rightZoom;
  const minTy = SLICE_H - SLICE_H * rightZoom;
  const rTx = Math.min(0, Math.max(minTx, SLICE_W * 0.5 - rightFocusX * rightZoom));
  const rTy = Math.min(0, Math.max(minTy, SLICE_H * 0.5 - rightFocusY * rightZoom));

  const toriWalkX = 765 + pe * 90;
  const sedanX = 955;
  const coleX = 1072;
  const doorWorldX = sedanX + 20;
  const doorWorldY = 468;
  const doorScreenX = doorWorldX * rightZoom + rTx;
  const doorScreenY = doorWorldY * rightZoom + rTy;

  ctx.save();
  ctx.translate(rTx, rTy);
  ctx.scale(rightZoom, rightZoom);
  ctx.drawImage(assets.lotA8Slate, 0, 0, SLICE_W, SLICE_H);

  // Sedan door swings steadily wider open — real escalating danger!
  const doorOpen = 0.44 + pe * 0.46;
  drawColeSedan(ctx, sedanX, 558, 1.56, doorOpen, false);

  // Warm-crimson danger halo subtly glowing behind the open door gap
  ctx.save();
  const doorGlow = ctx.createRadialGradient(doorWorldX, doorWorldY, 12, doorWorldX, doorWorldY, 175);
  doorGlow.addColorStop(0, `rgba(255, 64, 96, ${(0.22 + beatBoost * 0.26).toFixed(3)})`);
  doorGlow.addColorStop(1, 'rgba(255, 64, 96, 0)');
  ctx.fillStyle = doorGlow;
  ctx.beginPath();
  ctx.arc(doorWorldX, doorWorldY, 175, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Ms. Cole waiting right inside/beside the open door with that cold smirk
  drawClaudePuppet(ctx, 'msCole', coleX, 700, {
    facing: 'side-left',
    expr: 'smirk',
    pose: 'idle',
    headTiltDeg: -3,
    blink: blinkAt(t, 4.0, 1.2),
    lookX: -8,
    scale: 0.39,
    time: t,
    shadow: true,
  });

  // Tori ACTIVELY walking closer right into the open door!
  drawClaudePuppet(ctx, 'tori', toriWalkX, 702, {
    facing: 'side-right',
    expr: 'sweet',
    pose: 'walk',
    walkCycle: (local * 0.62) % 1,
    gait: 0.78,
    blink: blinkAt(t, 3.2, 0.4),
    lookX: 9,
    scale: 0.37,
    time: t,
    shadow: true,
  });

  // Crisp subtle horizontal tension speed lines behind Tori on heartbeat pulses
  ctx.save();
  ctx.strokeStyle = `rgba(255, 255, 255, ${(0.18 + beatBoost * 0.28).toFixed(3)})`;
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const ly = 290 + i * 52;
    const lx = 560 + ((local * 210 + i * 67) % 175);
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.lineTo(lx + 68 + (i % 3) * 24, ly);
    ctx.stroke();
  }
  ctx.restore();

  ctx.restore();

  // Subtle crimson urgency rim tint on the right panel only
  const rightRim = ctx.createLinearGradient(seamTopX, 0, SLICE_W, 0);
  rightRim.addColorStop(0, `rgba(225, 29, 72, ${(0.18 + beatBoost * 0.16).toFixed(3)})`);
  rightRim.addColorStop(0.55, 'rgba(30, 12, 26, 0.06)');
  rightRim.addColorStop(1, `rgba(225, 29, 72, ${(0.22 + beatBoost * 0.18).toFixed(3)})`);
  ctx.fillStyle = rightRim;
  ctx.fillRect(seamBotX - 20, 0, SLICE_W - seamBotX + 20, SLICE_H);

  // Subtle dashed red sightline guiding Momo's gaze across the seam right toward the open door!
  const seamMidX = seamTopX * 0.57 + seamBotX * 0.43;
  ctx.save();
  ctx.strokeStyle = `rgba(255, 92, 130, ${(0.58 + beatBoost * 0.34).toFixed(3)})`;
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  ctx.setLineDash([12, 10]);
  ctx.lineDashOffset = -t * 58;
  ctx.beginPath();
  ctx.moveTo(seamMidX + 4, 298);
  ctx.quadraticCurveTo((seamMidX + doorScreenX) * 0.5, 286, doorScreenX - 30, doorScreenY - 4);
  ctx.stroke();
  ctx.setLineDash([]);
  // Crisp target ring locked onto the actual open door gap
  const ringR = 26 + beatBoost * 9;
  ctx.strokeStyle = `rgba(255, 64, 96, ${(0.72 + beatBoost * 0.28).toFixed(3)})`;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(doorScreenX, doorScreenY, ringR, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // ── 2. LEFT PANEL: CLEAN CLOSE-UP MOMO (Smooth 6 Calm Tricks Talking Mouth!) ──
  const panelEnter = easeOutCubic(Math.min(1, local / 0.18));
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-40, -20);
  ctx.lineTo(seamTopX, -20);
  ctx.lineTo(seamBotX, SLICE_H + 20);
  ctx.lineTo(-40, SLICE_H + 20);
  ctx.closePath();
  ctx.clip();

  // Bright sunlit softly-blurred real school lot backdrop (NO dark purple void!)
  ctx.drawImage(assets.lotABlurredBright, -240, 0, SLICE_W, SLICE_H);
  const warmTint = ctx.createLinearGradient(0, 0, seamTopX, SLICE_H);
  warmTint.addColorStop(0, 'rgba(255, 240, 214, 0.30)');
  warmTint.addColorStop(0.55, 'rgba(255, 198, 175, 0.22)');
  warmTint.addColorStop(1, `rgba(225, 29, 72, ${(0.18 + beatBoost * 0.12).toFixed(3)})`);
  ctx.fillStyle = warmTint;
  ctx.fillRect(-40, -20, seamTopX + 80, SLICE_H + 40);

  // Subtle rim highlight glow behind Momo's silhouette so she pops razor-clean!
  const momoGlow = ctx.createRadialGradient(255, 310, 40, 255, 310, 285);
  momoGlow.addColorStop(0, 'rgba(255, 255, 255, 0.42)');
  momoGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = momoGlow;
  ctx.beginPath();
  ctx.arc(255, 310, 285, 0, Math.PI * 2);
  ctx.fill();

  // Live audio-synced 6 Calm Tricks mouth openness across "and I have about ten seconds to stop her."
  const isSpeaking = t >= 18.96 && t <= 20.68;
  const voiceAmp = isSpeaking ? sliceAudio.getVoiceAmplitudeAt(t) : 0;
  const mouthOpen = computeSixTricksLipSync(isSpeaking, t, voiceAmp, 18.98);

  const slideOffset = (1 - panelEnter) * -36;
  const momoScale = 0.72 + pe * 0.05 + beatBoost * 0.012;
  ctx.save();
  ctx.translate(260 + slideOffset, 986);
  ctx.scale(momoScale, momoScale);
  drawClaudePuppet(ctx, 'momo', 0, 0, {
    facing: 'front',
    expr: 'worried',
    mouthOpen,
    pose: 'hand-on-chest',
    headTiltDeg: -1.6 + beatBoost * 0.9,
    blink: t > 20.7 && t < 20.84 ? 1 : 0,
    lookX: 11,
    lookY: 0,
    scale: 1,
    time: t,
    shadow: false,
  });
  ctx.restore();

  ctx.restore();

  // ── 3. CRISP COMIC-PANEL DIAGONAL DIVIDER BORDER ────────────────────────────
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.moveTo(seamTopX, -20);
  ctx.lineTo(seamBotX, SLICE_H + 20);
  ctx.stroke();

  ctx.strokeStyle = '#FFFDF7';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(seamTopX, -20);
  ctx.lineTo(seamBotX, SLICE_H + 20);
  ctx.stroke();
  ctx.restore();

  // ── 4. SLEEK CIRCULAR STOPWATCH DIAL ON THE DIAGONAL SEAM ───────────────────
  const dialPop = easeOutBack(Math.min(1, local / 0.24));
  drawCountdownDial(ctx, seamTopX + 20, 102, 54, p, secsLeft, beatBoost, dialPop);

  // Subtle top-right action label pill balancing the composition
  drawHudPillRight(ctx, 'STAFF LOT · TOO LATE?', '#FF4D6D');

  drawVignette(ctx, 0.22 + beatBoost * 0.22, '#280614');
}

function drawHudPillRight(ctx: CanvasRenderingContext2D, text: string, accent = '#FF4D6D') {
  ctx.save();
  ctx.font = '900 17px "Nunito", "Plus Jakarta Sans", sans-serif';
  const tw = ctx.measureText(text).width;
  const pw = tw + 38;
  const ph = 40;
  const px = SLICE_W - pw - 26;
  const py = 24;

  ctx.fillStyle = 'rgba(22, 14, 26, 0.88)';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 10);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.roundRect(px + pw - 14, py + 7, 8, ph - 14, 4);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'right';
  ctx.fillText(text, px + pw - 22, py + ph / 2 + 1);
  ctx.restore();
}

// ── Box-Free Karaoke Captions ────────────────────────────────────────────────
function drawKaraokeCaptions(ctx: CanvasRenderingContext2D, t: number) {
  const chunk = getCaptionAt(t);
  if (!chunk) return;

  ctx.save();
  ctx.font = '900 37px "Nunito", "Plus Jakarta Sans", sans-serif';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const gap = 13;
  const widths = chunk.words.map((w) => ctx.measureText(w.text).width);
  const totalW = widths.reduce((a, b) => a + b, 0) + gap * (chunk.words.length - 1);
  let curX = SLICE_W * 0.5 - totalW * 0.5;
  const baseY = SLICE_H * 0.9;

  chunk.words.forEach((w, idx) => {
    const isActive = t >= w.start && t < w.end;
    const wWidth = widths[idx];
    const centerX = curX + wWidth * 0.5;

    let scale = 1;
    if (isActive) {
      const elapsed = t - w.start;
      scale = elapsed < 0.09 ? 1 + 0.12 * (1 - elapsed / 0.09) : 1.03;
    }

    const activeColor =
      w.accent === 'pink' ? '#FF6B9E' : w.accent === 'cyan' ? '#38BDF8' : '#FFE45E';

    ctx.save();
    ctx.translate(centerX, baseY);
    ctx.scale(scale, scale);

    // Crisp hard drop shadow (ZERO shadowBlur CPU rasterization stall on mobile!)
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.62)';
    ctx.lineWidth = 7;
    ctx.strokeText(w.text, -wWidth * 0.5, 4);

    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 6.5;
    ctx.strokeText(w.text, -wWidth * 0.5, 0);

    ctx.fillStyle = isActive ? activeColor : '#FFFFFF';
    ctx.fillText(w.text, -wWidth * 0.5, 0);
    ctx.restore();

    curX += wWidth + gap;
  });

  ctx.restore();
}

// ── SECTION 1 CONTINUED (21.3–127.2s) ───────────────────────────────────────
// Shared helper for smooth speech openness across clips (uses real WAV RMS when loaded,
// otherwise falls back seamlessly to the rhythmic 6 Calm Tricks speech curve!)
function speechMouthOpen(t: number, speaking: boolean, seed: number): number {
  if (!speaking) return 0;
  const amp = sliceAudio.getVoiceAmplitudeAt(t);
  return computeSixTricksLipSync(true, t, amp, seed);
}

// ── Subtle warm flashback border tint so day jumps read immediately ──────────
function drawFlashbackWash(ctx: CanvasRenderingContext2D, tint = 'rgba(255, 224, 178, 0.08)') {
  ctx.save();
  ctx.fillStyle = tint;
  ctx.fillRect(0, 0, SLICE_W, SLICE_H);
  ctx.restore();
}

// ── Reusable chat bubble card for digital inserts ────────────────────────────
function drawChatCard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  lines: string[],
  opts: { bg?: string; stroke?: string; textColor?: string; scale?: number; align?: 'left' | 'center' } = {}
) {
  const { bg = '#FFFFFF', stroke = INK, textColor = INK, scale = 1, align = 'left' } = opts;
  if (scale <= 0.01) return;
  const h = 36 + lines.length * 32;
  ctx.save();
  ctx.translate(x + w * 0.5, y + h * 0.5);
  ctx.scale(scale, scale);
  ctx.translate(-w * 0.5, -h * 0.5);
  ctx.fillStyle = 'rgba(18, 12, 24, 0.32)';
  ctx.beginPath();
  ctx.roundRect(6, 8, w, h, 18);
  ctx.fill();
  ctx.fillStyle = bg;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(0, 0, w, h, 18);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = textColor;
  ctx.font = '800 22px "Nunito", "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  lines.forEach((ln, i) => ctx.fillText(ln, align === 'center' ? w * 0.5 : 22, 34 + i * 32));
  ctx.restore();
}

// ── TRUE-SCALE MULTI-ANGLE ROOM 108 (Matching @HeadsUpNia Spatial Logic!) ────
// Every camera angle uses matched furniture/door/chalkboard proportions:
// - Angle A (room108Table): Desk/chalkboard establishing — characters scale 0.42 behind table
// - Angle B (room108DoorHallway): 582px tall RM 108 door + hallway lockers — Ms. Cole scale 0.42 fits under door!
// - Macro 1 (drawDoorFloorLightClosing): Hallway light wedge narrowing across tiles until SLAM!
// - Macro 2 (drawDoorLockCloseUp): Brass deadbolt snapping horizontal LOCKED!
// - Angle C (room108ColeMCU): 2x close-up chalkboard behind Ms. Cole (scale 0.80 chest-up!)
// - Angle D (room108MomoMCU): 2x close-up door/bookshelf/chalkboard edge behind Momo (scale 0.80 chest-up!)

// ── SHOT 10 (21.55–25.25s): Angle A — True-Scale Table 2-Shot! ────────────────
function renderShot10(ctx: CanvasRenderingContext2D, t: number, local: number) {
  const assets = getSliceAssets();
  const stayAt = getSfxTime('s10-stay', 23.25);
  const p = easeOutCubic(local / 3.7);
  const coleTalk = t >= 23.15 && t <= 24.65;

  // Gentle push-in keeping both characters proportionate to chalkboard & table!
  const zoom = 1.06 + p * 0.1;
  ctx.save();
  applySafeCamera(ctx, 640 + p * 18, 340, zoom);
  ctx.drawImage(assets.room108Table, 0, 0, SLICE_W, SLICE_H);

  // Momo seated/standing behind the oak demo table (left, looking right at Ms. Cole!)
  drawClaudePuppet(ctx, 'momo', 465, 775, {
    facing: 'front',
    momoOutfit: 'black-olive',
    expr: 'worried',
    pose: 'idle',
    blink: blinkAt(t, 3.0, 0.2),
    lookX: 11,
    scale: 0.42,
    time: t,
    shadow: false,
  });

  // Ms. Cole behind the oak demo table (right, looking left at Momo, talking!)
  drawClaudePuppet(ctx, 'msCole', 815, 775, {
    facing: 'front',
    msColeOutfit: 'olive-skirt',
    apron: true,
    expr: 'sweet',
    mouthOpen: speechMouthOpen(t, coleTalk, 23.2) * 0.55,
    pose: local > 1.35 ? 'wave' : 'hand-on-chest',
    headTiltDeg: Math.sin(t * 2.4) * 2.4,
    blink: blinkAt(t, 3.5, 0.6),
    lookX: -11,
    scale: 0.43,
    time: t,
    shadow: false,
  });

  // Foreground oak table overlaps characters cleanly at waist level!
  drawRoom108ForegroundTable(ctx, true);
  ctx.restore();

  if (t >= stayAt) {
    drawComicSticker(ctx, 640, 108, '“STAY AFTER CLASS”', springPop(t - stayAt, 0.18), {
      bg: '#FFE45E',
      color: INK,
      tilt: -2.5,
      fontSize: 22,
      stroke: INK,
    });
  }

  drawFlashbackWash(ctx, 'rgba(245, 212, 168, 0.06)');
  drawHudPill(ctx, '3 WEEKS AGO · ROOM 108', '#F59E0B');
  drawVignette(ctx, 0.12, '#261A14');
}

// ── SHOT 11 (25.25–29.00s): 4-Beat Spatial Sequence (Nia-Inspired!) ───────────
// Beat A (25.25–26.05s): Angle B — Real tall RM 108 door w/ blue lockers; Ms. Cole shuts it!
// Beat B1 (26.05–26.48s): Macro — Hallway light wedge on classroom floor slices shut!
// Beat B2 (26.48–26.95s): Macro — Brass deadbolt twists horizontal LOCKED!
// Beat C (26.95–29.00s): Angle A — Back at table, Ms. Cole perches smiling toward Momo!
function renderShot11(ctx: CanvasRenderingContext2D, t: number, local: number) {
  const assets = getSliceAssets();
  const shutAt = getSfxTime('s11-shut', 25.55);
  const doorAt = getSfxTime('s11-door', 26.05);
  const deskAt = getSfxTime('s11-desk', 26.85);
  const lightEnd = doorAt + 0.42;

  // BEAT B1 — Hallway Light Strip Closing Across Tiles (Nia 0:27–0:29!)
  if (t >= doorAt && t < lightEnd) {
    const closeP = easeOutCubic(clamp01((t - doorAt) / 0.36));
    const shake = getShake(t, doorAt + 0.34, 8, 0.16);
    ctx.save();
    ctx.translate(shake.x, shake.y);
    drawDoorFloorLightClosing(ctx, closeP);
    ctx.restore();
    if (closeP > 0.72) {
      drawComicSticker(ctx, SLICE_W * 0.5, 340, 'SLAM!', springPop(closeP - 0.72, 0.12), {
        bg: '#FFE45E',
        color: INK,
        tilt: -6,
        fontSize: 42,
        stroke: INK,
      });
    }
    drawHudPill(ctx, '3 WEEKS AGO · DOOR SHUT', '#F59E0B');
    return;
  }

  // BEAT B2 — Deadbolt Thumbturn Twisting LOCKED!
  if (t >= lightEnd && t < deskAt) {
    const dt = t - lightEnd;
    const shake = getShake(t, lightEnd + 0.18, 7, 0.16);
    const lockP = easeOutCubic(clamp01((dt - 0.06) / 0.24));
    const handP = easeOutCubic(clamp01(dt / 0.16));
    ctx.save();
    applySafeCamera(ctx, SLICE_W * 0.5, SLICE_H * 0.5, 1.04 + dt * 0.12, shake.x, shake.y);
    drawDoorLockCloseUp(ctx, lockP, handP);
    ctx.restore();
    if (dt >= 0.14) {
      drawComicSticker(ctx, 976, 178, 'LOCKED!', springPop(dt - 0.14, 0.14), {
        bg: '#EF233C',
        color: '#FFFFFF',
        tilt: 6,
        fontSize: 34,
      });
    }
    drawHudPill(ctx, '3 WEEKS AGO · DOOR LOCKED', '#EF233C');
    drawVignette(ctx, 0.22, '#1A110C');
    return;
  }

  // BEAT A — Angle B: Real tall 582px RM 108 doorway + blue hallway lockers!
  if (t < doorAt) {
    const p = easeOutCubic(clamp01(local / (doorAt - 25.25)));
    const doorOpenP = Math.max(0, 1 - p * 1.15);
    const shake = getShake(t, shutAt, 5, 0.14);

    ctx.save();
    applySafeCamera(ctx, 610, 340, 1.06 + p * 0.08, shake.x, shake.y);
    ctx.drawImage(assets.room108DoorHallway, 0, 0, SLICE_W, SLICE_H);
    drawRoom108DoorSwing(ctx, doorOpenP);

    // Ms. Cole standing RIGHT at the doorway (scale 0.42 => 512px, fits cleanly inside 582px door!)
    drawClaudePuppet(ctx, 'msCole', 715 - p * 75, 676, {
      facing: 'front',
      msColeOutfit: 'olive-skirt',
      apron: true,
      expr: 'smirk',
      pose: 'hand-on-chest',
      headTiltDeg: -2,
      blink: 0,
      lookX: -9,
      scale: 0.42,
      time: t,
      shadow: true,
    });
    ctx.restore();

    drawHudPill(ctx, '3 WEEKS AGO · ROOM 108', '#F59E0B');
    drawVignette(ctx, 0.14, '#1A1412');
    return;
  }

  // BEAT C — Back to Angle A: Ms. Cole perches on corner of table smiling toward Momo!
  const ct = t - deskAt;
  const p = easeOutCubic(clamp01(ct / (29.0 - deskAt)));
  ctx.save();
  applySafeCamera(ctx, 640 + p * 28, 340, 1.08 + p * 0.12);
  ctx.drawImage(assets.room108Table, 0, 0, SLICE_W, SLICE_H);

  drawClaudePuppet(ctx, 'momo', 465, 775, {
    facing: 'front',
    momoOutfit: 'black-olive',
    expr: 'worried',
    pose: 'hand-on-chest',
    blink: blinkAt(t, 2.7, 0.5),
    lookX: 11,
    scale: 0.42,
    time: t,
    shadow: false,
  });

  // Ms. Cole perched right on the table corner smiling directly toward Momo!
  drawClaudePuppet(ctx, 'msCole', 808, 738, {
    facing: 'front',
    msColeOutfit: 'olive-skirt',
    apron: true,
    expr: 'smirk',
    pose: 'hand-on-chest',
    headTiltDeg: 3.5,
    blink: blinkAt(t, 3.8, 1.1),
    lookX: -11,
    scale: 0.43,
    time: t,
    shadow: false,
  });

  drawRoom108ForegroundTable(ctx, true);
  ctx.restore();

  drawComicSticker(ctx, 210, 118, 'LOCKED 🔒', 0.86, {
    bg: '#EF233C',
    color: '#FFFFFF',
    tilt: -3,
    fontSize: 18,
  });
  drawHudPill(ctx, '3 WEEKS AGO · ROOM 108', '#EF233C');
  drawVignette(ctx, 0.16, '#1A1214');
}

// ── SHOT 12 (29.00–32.35s): Angle C — True-Scale Ms. Cole MCU! ───────────────
// Background chalkboard & desk are painted 2× larger to match chest-up lens!
function renderShot12(ctx: CanvasRenderingContext2D, t: number, local: number) {
  const assets = getSliceAssets();
  const paperAt = getSfxTime('s12-paper', 29.45);
  const signAt = getSfxTime('s12-sign', 30.7);
  const p = easeOutCubic(local / 3.35);
  const mouthOpen = speechMouthOpen(t, t >= 29.2 && t <= 31.8, 29.2);

  ctx.save();
  applySafeCamera(ctx, 640, 360, 1.0 + p * 0.08);
  ctx.drawImage(assets.room108ColeMCU, 0, 0, SLICE_W, SLICE_H);

  drawClaudePuppet(ctx, 'msCole', 810, 1082, {
    facing: 'front',
    msColeOutfit: 'olive-skirt',
    apron: true,
    expr: 'smirk',
    mouthOpen,
    pose: 'hand-on-chest',
    headTiltDeg: 2.8,
    blink: blinkAt(t, 4.1, 0.9),
    lookX: -10,
    scale: 0.82,
    time: t,
    shadow: false,
  });
  ctx.restore();

  // Forged math test popping smoothly beside Ms. Cole (never blocking her face!)
  const paperPop = easeOutBack(clamp01((t - paperAt) / 0.28));
  if (paperPop > 0.01) {
    ctx.save();
    ctx.translate(318 - (1 - paperPop) * 90, 362);
    ctx.rotate(-0.07);
    ctx.scale(paperPop * 1.04, paperPop * 1.04);
    drawForgedMathTest(ctx, 0, 0, 1, clamp01((t - signAt) / 0.35));
    ctx.restore();
  }

  if (t >= signAt) {
    drawRedTargetCircle(ctx, 318, 478, 134, 46, clamp01((t - signAt) / 0.28), t);
    drawComicSticker(ctx, 330, 132, 'FORGED SIGNATURE!', springPop(t - signAt, 0.16), {
      bg: '#EF233C',
      color: '#FFFFFF',
      tilt: -3,
      fontSize: 22,
    });
  }

  drawHudPill(ctx, '3 WEEKS AGO · MS. COLE', '#EF233C');
  drawVignette(ctx, 0.14, '#231618');
}

// ── SHOT 13 (32.35–36.85s): Angle D — True-Scale Momo Reverse MCU! ────────────
// Background doorway, bookshelf & chalkboard edge painted 2× larger to match!
function renderShot13(ctx: CanvasRenderingContext2D, t: number, local: number) {
  const assets = getSliceAssets();
  const hb1 = getSfxTime('s13-hb1', 32.55);
  const hb2 = getSfxTime('s13-hb2', 33.45);
  const oneAt = getSfxTime('s13-one', 34.4);
  const beat = Math.max(
    t >= hb1 && t < hb1 + 0.35 ? 1 - (t - hb1) / 0.35 : 0,
    t >= hb2 && t < hb2 + 0.35 ? 1 - (t - hb2) / 0.35 : 0
  );
  const p = easeOutCubic(local / 4.5);

  ctx.save();
  applySafeCamera(ctx, 640, 360, 1.0 + p * 0.08 + beat * 0.02);
  ctx.drawImage(assets.room108MomoMCU, 0, 0, SLICE_W, SLICE_H);

  // Heartbeat shock rings radiating behind Momo
  ctx.save();
  ctx.strokeStyle = `rgba(239, 35, 60, ${(0.38 + beat * 0.45).toFixed(3)})`;
  ctx.lineWidth = 6.5;
  for (let i = 0; i < 3; i++) {
    const rr = 148 + i * 82 + ((t * 58) % 72) + beat * 18;
    ctx.beginPath();
    ctx.arc(445, 290, rr, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  drawClaudePuppet(ctx, 'momo', 445, 1086, {
    facing: 'front',
    momoOutfit: 'black-olive',
    expr: 'shock',
    pose: 'hand-on-chest',
    blink: 0,
    lookX: 9,
    scale: 0.82,
    time: t,
    shadow: false,
  });
  ctx.restore();

  if (t >= oneAt) {
    const bp = springPop(t - oneAt, 0.2);
    ctx.save();
    ctx.translate(966, 232);
    ctx.rotate(0.03);
    ctx.scale(bp, bp);
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.roundRect(-162 + 5, -62 + 6, 324, 124, 20);
    ctx.fill();
    ctx.fillStyle = '#FFFDF7';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.roundRect(-162, -62, 324, 124, 20);
    ctx.fill();
    ctx.stroke();
    drawBirdieAvatar(ctx, -96, 0, 38);
    ctx.fillStyle = INK;
    ctx.font = '900 20px "Nunito", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('ONLY 1 PERSON KNEW', -42, -16);
    ctx.fillStyle = '#EF233C';
    ctx.font = '900 20px "JetBrains Mono", monospace';
    ctx.fillText('@birdie_draws', -42, 18);
    ctx.restore();
    drawComicSticker(ctx, 966, 118, 'HEART STOPPED!', bp, {
      bg: '#FFE45E',
      color: INK,
      tilt: -4,
      fontSize: 22,
      stroke: INK,
    });
  }

  drawHudPill(ctx, '3 WEEKS AGO · CAUGHT', '#EF233C');
  drawVignette(ctx, 0.14 + beat * 0.14, '#1E2A3A');
}

// ── SHOT 14 (36.85–42.25s): Diagonal NZ Wipe -> Angle C Ms. Cole MCU! ────────
function renderShot14(ctx: CanvasRenderingContext2D, t: number, local: number) {
  const assets = getSliceAssets();
  const wipeAt = getSfxTime('s14-wipe', 39.95);
  const glintAt = getSfxTime('s14-glint', 40.95);
  const wipeP = easeOutCubic(clamp01((t - wipeAt) / 0.42));
  const glintP = t >= glintAt && t < glintAt + 0.55 ? (t - glintAt) / 0.55 : 0;

  ctx.save();
  applySafeCamera(ctx, 640, 360, 1.02 + easeOutCubic(local / 5.4) * 0.1);
  ctx.drawImage(assets.room108ColeMCU, 0, 0, SLICE_W, SLICE_H);
  drawClaudePuppet(ctx, 'msCole', 780, 1082, {
    facing: 'front',
    msColeOutfit: 'olive-skirt',
    apron: true,
    expr: 'smirk',
    pose: 'idle',
    headTiltDeg: 3.5,
    blink: blinkAt(t, 4.4, 0.8),
    lookX: -9,
    scale: 0.84,
    time: t,
    shadow: false,
  });
  if (glintP > 0 && glintP < 1) {
    ctx.save();
    ctx.globalAlpha = Math.sin(glintP * Math.PI) * 0.92;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(780, 342, 114, 22, -0.04, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  const seamTop = 640 * (1 - wipeP);
  const seamBot = 520 * (1 - wipeP);
  if (wipeP < 0.99) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(seamTop, 0);
    ctx.lineTo(seamBot, SLICE_H);
    ctx.lineTo(0, SLICE_H);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = '#6AC4F0';
    ctx.fillRect(0, 0, 680, SLICE_H);
    drawBirdieAvatar(ctx, 290, 290, 118);
    drawComicSticker(ctx, 290, 488, 'NEW ZEALAND · 9,000 MI', 1.0, {
      bg: '#FFE45E',
      color: INK,
      tilt: -2,
      fontSize: 22,
      stroke: INK,
    });
    ctx.restore();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(seamTop, -10);
    ctx.lineTo(seamBot, SLICE_H + 10);
    ctx.stroke();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 6;
    ctx.stroke();
  }

  if (t >= wipeAt) {
    drawComicSticker(ctx, 325, 198, 'RIGHT IN FRONT OF ME!', springPop(t - wipeAt, 0.18), {
      bg: '#EF233C',
      color: '#FFFFFF',
      tilt: -4,
      fontSize: 26,
    });
    drawRedTargetCircle(ctx, 780, 342, 178, 224, clamp01((t - wipeAt) / 0.3), t);
  }

  drawHudPill(ctx, '3 WEEKS AGO · THE REVEAL', '#EF233C');
  drawVignette(ctx, 0.16, '#1A1822');
}

// ── SHOT 15 (C2 + 0.0–8.2s): "Okay. Back up. Last June..." + Nice vs Honest ─
function renderShot15(ctx: CanvasRenderingContext2D, t: number, local: number) {
  const assets = getSliceAssets();
  const groupAt = getSfxTime('s15-group', C2 + 1.15);
  const splitAt = getSfxTime('s15-split', C2 + 5.65);

  // Zoom the 6 Calm Tricks bedroom background to match MCU character scale realistically!
  ctx.save();
  applySafeCamera(ctx, 640, 268, 1.56 + easeOutCubic(local / 8.2) * 0.08);
  ctx.drawImage(assets.momoBedroomJune, 0, 0, SLICE_W, SLICE_H);
  ctx.restore();

  drawClaudePuppet(ctx, 'momo', local > 5.0 ? 310 : 640, 1085, {
    facing: 'front',
    momoOutfit: 'pink-tee',
    expr: local > 5.6 ? 'laugh' : 'sweet',
    pose: local < 1.2 ? 'wave' : 'hand-on-chest',
    headTiltDeg: Math.sin(t * 2.5) * 2.4,
    blink: blinkAt(t, 3.2, 0.4),
    lookX: local > 5.0 ? 9 : 2,
    scale: 0.82,
    time: t,
    shadow: false,
  });

  // Beat A: Rewind banner
  if (local < 1.45) {
    drawComicSticker(ctx, SLICE_W * 0.5, 130, '◀◀  REWIND · LAST JUNE', springPop(local, 0.16), {
      bg: '#38BDF8',
      color: INK,
      tilt: 0,
      fontSize: 26,
      stroke: INK,
    });
  }

  // Beat B: Online Art Group card pops in
  if (t >= groupAt && t < splitAt) {
    const bp = springPop(t - groupAt, 0.2);
    drawChatCard(ctx, 770, 180, 420, ['🎨  Beginner Sketch Club', 'Post art → get feedback!'], {
      bg: '#FFFDF7',
      stroke: INK,
      scale: bp,
    });
  }

  // Beat C: Competitor-style NICE vs HONEST split pop!
  if (t >= splitAt) {
    drawComicSticker(ctx, 780, 224, '😊  REALLY NICE', springPop(t - splitAt, 0.18), {
      bg: '#69DB7C',
      color: INK,
      tilt: -4,
      fontSize: 28,
      stroke: INK,
    });
    drawComicSticker(ctx, 900, 356, '💀  OR REALLY HONEST', springPop(t - splitAt - 0.55, 0.18), {
      bg: '#FF6B9E',
      color: '#FFFFFF',
      tilt: 4,
      fontSize: 28,
    });
  }

  drawSunMotes(ctx, t, 12, '#FFF6C8', 0.36);
  drawHudPill(ctx, 'LAST JUNE · SUMMER', '#38BDF8');
  drawVignette(ctx, 0.12, '#1A2B3C');
}

// ── SHOT 16 (C2 + 8.2–12.6s): "I posted a horse. Sad couch with legs." ────────
function renderShot16(ctx: CanvasRenderingContext2D, t: number, local: number) {
  const assets = getSliceAssets();
  const couchAt = getSfxTime('s16-couch', C2 + 10.1);
  const pop = easeOutBack(clamp01(local / 0.26));

  ctx.drawImage(assets.momoBedroomJune, 0, 0, SLICE_W, SLICE_H);
  ctx.fillStyle = 'rgba(20, 30, 48, 0.24)';
  ctx.fillRect(0, 0, SLICE_W, SLICE_H);

  // Big Online Art Group Feed Card
  ctx.save();
  ctx.translate(SLICE_W * 0.5, SLICE_H * 0.45);
  ctx.scale(pop, pop);

  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(-340 + 8, -220 + 10, 680, 440, 20);
  ctx.fill();
  ctx.fillStyle = '#FFFDF9';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(-340, -220, 680, 440, 20);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#DBEAFE';
  ctx.beginPath();
  ctx.roundRect(-336, -216, 672, 62, [16, 16, 0, 0]);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.font = '900 22px "Bricolage Grotesque", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('🎨  Beginner Sketch Club · New Post', -312, -185);

  drawHorseDrawing(ctx, 0, 12, 1.15);
  ctx.restore();

  // Funny rapid-fire comment pops around the horse!
  if (t >= couchAt) {
    drawComicSticker(ctx, 1020, 210, '“SAD COUCH + LEGS 😂”', springPop(t - couchAt, 0.16), {
      bg: '#FFE4E8',
      color: '#9F1239',
      tilt: 6,
      fontSize: 21,
      stroke: '#EF233C',
    });
    drawComicSticker(ctx, 250, 448, '“why armrests??”', springPop(t - couchAt - 0.45, 0.16), {
      bg: '#FFE45E',
      color: INK,
      tilt: -6,
      fontSize: 21,
      stroke: INK,
    });
  }

  drawHudPill(ctx, 'LAST JUNE · ONLINE ART GROUP', '#A78BFA');
  drawVignette(ctx, 0.14, '#182436');
}

// ── SHOT 17 (C2 + 12.6–23.9s): Birdie Comment -> Avatar -> NZ Student Map ────
function renderShot17(ctx: CanvasRenderingContext2D, t: number, local: number) {
  const assets = getSliceAssets();
  const profAt = getSfxTime('s17-prof', C2 + 18.15);
  const nzAt = getSfxTime('s17-nz', C2 + 22.1);
  const profileMode = t >= profAt;

  // Zoom the 6 Calm Tricks daytime bedroom background to match MCU Momo scale!
  ctx.save();
  applySafeCamera(ctx, 640, 268, 1.54);
  ctx.drawImage(assets.momoBedroomJune, 0, 0, SLICE_W, SLICE_H);
  ctx.restore();
  ctx.fillStyle = 'rgba(20, 32, 48, 0.22)';
  ctx.fillRect(0, 0, SLICE_W, SLICE_H);

  // BIG chest/waist-up Momo reacting warmly in her exact 6 Calm Tricks bedroom!
  drawClaudePuppet(ctx, 'momo', 295, 1085, {
    facing: 'front',
    momoOutfit: 'pink-tee',
    expr: local > 1.8 ? 'laugh' : 'sweet',
    pose: 'hand-on-chest',
    headTiltDeg: Math.sin(t * 2.4) * 2.2,
    blink: blinkAt(t, 3.1, 0.5),
    lookX: 10,
    scale: 0.82,
    time: t,
    shadow: false,
  });

  if (!profileMode) {
    ctx.save();
    ctx.translate(812, 330);
    const pop = easeOutBack(clamp01(local / 0.26));
    ctx.scale(pop, pop);
    drawHorseDrawing(ctx, -182, -26, 0.68);
    drawChatCard(ctx, -18, -118, 412, ['“I love him.', 'He’s been through', 'so much.”'], {
      bg: '#E8F7FE',
      stroke: INK,
      scale: springPop(local - 0.16, 0.2),
    });

    // Heart badge popping on "That was Birdie."
    if (local > 3.9) {
      drawComicSticker(ctx, 210, -148, '❤️  1 LIKE · BIRDIE', springPop(local - 3.9, 0.18), {
        bg: '#EF233C',
        color: '#FFFFFF',
        tilt: 5,
        fontSize: 19,
      });
    }

    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(10, 62, 272, 74, 37);
    ctx.fill();
    ctx.stroke();
    drawBirdieAvatar(ctx, 48, 99, 28);
    ctx.fillStyle = INK;
    ctx.font = '900 22px "Nunito", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Birdie', 90, 88);
    ctx.fillStyle = '#0284C7';
    ctx.font = '700 14px "JetBrains Mono", monospace';
    ctx.fillText('@birdie_draws', 90, 114);
    ctx.restore();
  } else {
    // Birdie's cartoon bird profile + pulsing NZ badge
    const pop = easeOutBack(clamp01((t - profAt) / 0.28));
    ctx.save();
    ctx.translate(808, 338);
    ctx.scale(pop, pop);
    ctx.fillStyle = '#FFFDF7';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(-270, -185, 540, 370, 22);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#D2F5EE';
    ctx.beginPath();
    ctx.roundRect(-266, -181, 532, 130, [18, 18, 0, 0]);
    ctx.fill();
    drawBirdieAvatar(ctx, 0, -56, 72);
    ctx.fillStyle = INK;
    ctx.font = '900 38px "Bricolage Grotesque", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Birdie', 0, 56);
    ctx.fillStyle = '#334155';
    ctx.font = '700 22px "Nunito", sans-serif';
    ctx.fillText('Age 20 · Studying Art', 0, 96);
    ctx.fillStyle = '#0284C7';
    ctx.font = '800 20px "JetBrains Mono", monospace';
    ctx.fillText('📍 NEW ZEALAND', 0, 136);
    ctx.restore();

    if (t >= nzAt) {
      drawComicSticker(ctx, 1068, 152, 'FAKE PROFILE?', springPop(t - nzAt, 0.16), {
        bg: '#FFE45E',
        color: INK,
        tilt: 7,
        fontSize: 20,
        stroke: INK,
      });
    }
  }

  drawHudPill(ctx, 'LAST JUNE · @BIRDIE_DRAWS', '#38BDF8');
  drawVignette(ctx, 0.14, '#182A3E');
}

// ── SHOT 18 (C2 + 23.9–30.8s): Animated Art Lessons (Shading -> Sausages -> Hand) ─
function renderShot18(ctx: CanvasRenderingContext2D, t: number, local: number) {
  const assets = getSliceAssets();
  const sausageAt = getSfxTime('s18-sausage', C2 + 26.8);
  const p = easeOutCubic(local / 6.9);

  ctx.save();
  applySafeCamera(ctx, 640, 268, 1.50);
  ctx.drawImage(assets.momoBedroomJune, 0, 0, SLICE_W, SLICE_H);
  ctx.restore();
  ctx.fillStyle = 'rgba(255, 248, 232, 0.24)';
  ctx.fillRect(0, 0, SLICE_W, SLICE_H);

  ctx.save();
  ctx.translate(SLICE_W * 0.5, 336);
  ctx.rotate(-0.02 + Math.sin(t * 0.9) * 0.008);
  const sc = 1.06 + p * 0.1;
  ctx.scale(sc, sc);
  drawHandShadingLesson(ctx, 0, 0, 1);
  ctx.restore();

  // Red highlight ring hops from shading sphere -> sausage hands as narration speaks!
  if (t < sausageAt) {
    drawRedTargetCircle(ctx, 492, 338, 118, 118, clamp01(local / 0.35), t);
    drawComicSticker(ctx, 492, 134, 'STEP 1: SHADING', springPop(local, 0.18), {
      bg: '#38BDF8',
      color: INK,
      tilt: -3,
      fontSize: 22,
      stroke: INK,
    });
  } else {
    drawRedTargetCircle(ctx, 790, 338, 138, 114, clamp01((t - sausageAt) / 0.28), t);
    drawComicSticker(ctx, 790, 134, 'NO MORE SAUSAGES ✓', springPop(t - sausageAt, 0.18), {
      bg: '#69DB7C',
      color: INK,
      tilt: 3,
      fontSize: 22,
      stroke: INK,
    });
  }

  drawClaudePuppet(ctx, 'momo', 175, 1095, {
    facing: 'front',
    momoOutfit: 'pink-tee',
    expr: 'laugh',
    pose: 'idle',
    blink: blinkAt(t, 3.3, 0.8),
    lookX: 10,
    scale: 0.80,
    time: t,
    shadow: false,
  });

  drawHudPill(ctx, 'LAST JUNE · ART LESSONS', '#34D399');
  drawVignette(ctx, 0.12, '#1A2A3A');
}

// ── SHOT 19 (C2 + 30.8–35.8s): "You used blue in the shadows today." ─────────
function renderShot19(ctx: CanvasRenderingContext2D, t: number, local: number) {
  const assets = getSliceAssets();
  const meAt = getSfxTime('s19-me', C2 + 33.15);
  const p = easeOutCubic(local / 5.0);

  // Zoom the 6 Calm Tricks nighttime bedroom background to match MCU Momo!
  ctx.save();
  applySafeCamera(ctx, 620, 265, 1.56 + p * 0.08);
  ctx.drawImage(assets.momoBedroomNight, 0, 0, SLICE_W, SLICE_H);
  ctx.restore();

  drawClaudePuppet(ctx, 'momo', 340, 1085, {
    facing: 'front',
    momoOutfit: 'pink-tee',
    expr: t >= meAt ? 'laugh' : 'sweet',
    pose: 'hand-on-chest',
    headTiltDeg: Math.sin(t * 2.3) * 2.5,
    blink: blinkAt(t, 3.4, 0.3),
    lookX: 10,
    scale: 0.82,
    time: t,
    shadow: false,
  });

  drawChatCard(ctx, 610, 165, 530, ['“You used blue in the shadows today.”'], {
    bg: '#DBEAFE',
    stroke: '#1D4ED8',
    textColor: '#1E3A8A',
    scale: springPop(local - 0.12, 0.2),
  });
  if (local > 1.45) {
    drawChatCard(ctx, 680, 290, 460, ['“Who taught you that?', 'Oh wait — ME.”'], {
      bg: '#E8F7FE',
      stroke: INK,
      textColor: INK,
      scale: springPop(local - 1.45, 0.2),
    });
  }
  if (t >= meAt + 0.4) {
    drawComicSticker(ctx, 885, 476, '“IT FELT NICE. ✨”', springPop(t - meAt - 0.4, 0.18), {
      bg: '#FF6B9E',
      color: '#FFFFFF',
      tilt: -3,
      fontSize: 26,
    });
  }

  drawSunMotes(ctx, t, 14, '#BAE6FD', 0.4);
  drawHudPill(ctx, 'LAST JUNE · LATE CHAT', '#60A5FA');
  drawVignette(ctx, 0.14, '#18283A');
}

// ── SHOT 20 (C2 + 35.8–43.3s): 3-Beat Montage — Truck -> Shifts -> Sink Cereal ─
function renderShot20(ctx: CanvasRenderingContext2D, t: number, local: number) {
  const assets = getSliceAssets();
  const momAt = getSfxTime('s20-mom', C2 + 38.45);
  const cerealAt = getSfxTime('s20-cereal', C2 + 40.6);

  // Beat A: Dad's 18-wheeler cruising the highway!
  if (t < momAt) {
    ctx.drawImage(assets.momoKitchenNight, 0, 0, SLICE_W, SLICE_H);
    ctx.fillStyle = 'rgba(18, 26, 44, 0.52)';
    ctx.fillRect(0, 0, SLICE_W, SLICE_H);
    const pop = easeOutBack(clamp01(local / 0.28));
    drawTruckHighwayInsert(ctx, t, SLICE_W * 0.5, 326, 780 * pop, 360 * pop);
    drawComicSticker(ctx, SLICE_W * 0.5, 112, 'DAD: GONE FOR WEEKS', pop, {
      bg: '#F59E0B',
      color: INK,
      tilt: -2,
      fontSize: 24,
      stroke: INK,
    });
    drawHudPill(ctx, 'SUMMER · ON THE ROAD', '#F59E0B');
    drawVignette(ctx, 0.22, '#0D1326');
    return;
  }

  // Beat B + C: Kitchen sink, Mom's double-shift note + Momo eating cereal over the sink!
  const p = easeOutCubic(clamp01((t - momAt) / 4.85));
  ctx.save();
  applySafeCamera(ctx, 640, 420, 1.03 + p * 0.08);
  ctx.drawImage(assets.momoKitchenNight, 0, 0, SLICE_W, SLICE_H);

  drawClaudePuppet(ctx, 'momo', 625, 1085, {
    facing: 'front',
    momoOutfit: 'pink-tee',
    expr: 'worried',
    pose: t >= cerealAt ? 'hand-on-chest' : 'idle',
    headTiltDeg: 2.2 + Math.sin(t * 2.5) * 1.4,
    blink: blinkAt(t, 3.8, 0.9),
    lookX: -3,
    scale: 0.78,
    time: t,
    shadow: false,
  });

  drawCerealBowl(ctx, 695, 560, 1.2);

  // Mom's double-shift sticky note
  ctx.save();
  ctx.translate(290, 290);
  ctx.rotate(-0.07);
  ctx.fillStyle = '#FEF08A';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(-104, -68, 208, 136, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = '900 19px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('MOM:', 0, -28);
  ctx.font = '800 18px "Nunito", sans-serif';
  ctx.fillText('Double Shift', 0, 4);
  ctx.fillStyle = '#EF233C';
  ctx.fillText('back at 11 PM', 0, 34);
  ctx.restore();
  ctx.restore();

  if (t >= cerealAt) {
    drawComicSticker(ctx, 978, 232, 'DINNER OVER THE SINK', springPop(t - cerealAt, 0.18), {
      bg: '#FFE45E',
      color: INK,
      tilt: 4,
      fontSize: 20,
      stroke: INK,
    });
  } else {
    drawRedTargetCircle(ctx, 290, 290, 130, 96, clamp01((t - momAt) / 0.3), t);
  }

  drawHudPill(ctx, 'SUMMER NIGHTS · HOME ALONE', '#FBBF24');
  drawVignette(ctx, 0.28, '#0D1326');
}

// ── SHOT 21 (C2 + 43.3–55.6s): Dad Truck Cab -> Momo "Yes" -> Day Montage -> Little Fox ─
function renderShot21(ctx: CanvasRenderingContext2D, t: number, local: number) {
  const assets = getSliceAssets();
  const kiddoAt = getSfxTime('s21-kiddo', C2 + 47.15);
  const montageAt = getSfxTime('s21-montage', C2 + 49.95);
  const foxAt = getSfxTime('s21-fox', C2 + 54.2);

  // Beat A: Dad calling from gas station truck cab ("You good, kiddo?")
  if (t < C2 + 48.35) {
    const p = easeOutCubic(local / 5.0);
    const dadSpeaking = t >= kiddoAt - 0.15 && t <= C2 + 48.0;
    const dadMouth = speechMouthOpen(t, dadSpeaking, kiddoAt);

    ctx.save();
    applySafeCamera(ctx, 640, 380, 1.04 + p * 0.09);
    ctx.drawImage(assets.dadTruckCab, 0, 0, SLICE_W, SLICE_H);
    drawDadBust(ctx, 610, 392, {
      scale: 1.48,
      mouthOpen: dadMouth,
      blink: blinkAt(t, 3.6, 0.5),
      time: t,
      holdingPhone: true,
    });
    ctx.restore();

    if (dadSpeaking) {
      drawChatCard(ctx, 795, 195, 330, ['“You good, kiddo?”'], {
        bg: '#FEF3C7',
        stroke: INK,
        scale: springPop(t - (kiddoAt - 0.15), 0.18),
        align: 'center',
      });
    } else {
      drawComicSticker(ctx, 972, 165, 'SUNDAY · 9:12 PM', 0.9, {
        bg: '#38BDF8',
        color: INK,
        tilt: 3,
        fontSize: 18,
        stroke: INK,
      });
    }

    drawHudPill(ctx, 'SUNDAY · DAD’S TRUCK CAB', '#F59E0B');
    drawVignette(ctx, 0.24, '#0D1222');
    return;
  }

  // Beat B: BIG close-up Momo brave forced smile holding phone ("And I always said yes.")
  if (t < montageAt) {
    ctx.save();
    applySafeCamera(ctx, 640, 268, 1.54);
    ctx.drawImage(assets.momoBedroomNight, 0, 0, SLICE_W, SLICE_H);
    ctx.restore();
    drawClaudePuppet(ctx, 'momo', 640, 1085, {
      facing: 'front',
      momoOutfit: 'pink-tee',
      expr: 'sweet',
      pose: 'hold-phone',
      mouthOpen: speechMouthOpen(t, t >= C2 + 48.5 && t <= C2 + 49.45, C2 + 48.5),
      blink: blinkAt(t, 3.0, 0.2),
      lookX: 0,
      scale: 0.84,
      time: t,
      shadow: false,
    });
    drawComicSticker(ctx, 946, 224, '“YES, I’M GOOD 👍”', springPop(t - (C2 + 48.4), 0.16), {
      bg: '#69DB7C',
      color: INK,
      tilt: 5,
      fontSize: 22,
      stroke: INK,
    });
    drawHudPill(ctx, 'SUMMER NIGHTS · MOMO', '#FBBF24');
    drawVignette(ctx, 0.22, '#0D1326');
    return;
  }

  // Beat C: Rapid MON / TUE / WED / THU montage -> "Home safe, little fox?"
  ctx.save();
  applySafeCamera(ctx, 640, 268, 1.54);
  ctx.drawImage(assets.momoBedroomNight, 0, 0, SLICE_W, SLICE_H);
  ctx.restore();
  ctx.fillStyle = 'rgba(18, 26, 44, 0.18)';
  ctx.fillRect(0, 0, SLICE_W, SLICE_H);

  drawClaudePuppet(ctx, 'momo', 300, 1085, {
    facing: 'front',
    momoOutfit: 'pink-tee',
    expr: t >= foxAt ? 'worried' : 'sweet',
    pose: 'hand-on-chest',
    blink: blinkAt(t, 3.3, 0.4),
    lookX: 9,
    scale: 0.82,
    time: t,
    shadow: false,
  });

  // Flipping day-of-week pill showing Birdie was ALWAYS online
  const days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'EVERY NIGHT'];
  const dayIdx = Math.min(days.length - 1, Math.floor((t - montageAt) / 0.72));
  drawComicSticker(ctx, 825, 118, `●  ${days[dayIdx]}`, 0.96, {
    bg: t >= foxAt ? '#EF233C' : '#34D399',
    color: t >= foxAt ? '#FFFFFF' : INK,
    tilt: 0,
    fontSize: 22,
    stroke: INK,
  });

  ctx.save();
  ctx.translate(825, 342);
  ctx.fillStyle = '#0F172A';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(-275, -165, 550, 330, 22);
  ctx.fill();
  ctx.stroke();
  drawBirdieAvatar(ctx, -185, -88, 38);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 26px "Bricolage Grotesque", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Birdie', -128, -100);
  ctx.fillStyle = '#34D399';
  ctx.font = '700 15px "JetBrains Mono", monospace';
  ctx.fillText('● Always online', -128, -70);
  ctx.restore();

  if (t >= foxAt) {
    drawChatCard(ctx, 595, 326, 460, ['“Home safe, little fox?”'], {
      bg: '#FFE4E8',
      stroke: '#EF233C',
      textColor: '#9F1239',
      scale: springPop(t - foxAt, 0.18),
      align: 'center',
    });
  } else {
    drawChatCard(ctx, 595, 326, 420, ['Goodnight! Draw tomorrow?'], {
      bg: '#E8F7FE',
      stroke: INK,
      scale: springPop(t - montageAt - 0.1, 0.2),
      align: 'center',
    });
  }

  drawHudPill(ctx, 'EVERY NIGHT · BIRDIE', '#38BDF8');
  drawVignette(ctx, 0.18, '#142238');
}

// ── SHOT 22 (C2 + 55.6–64.76s): Two Foxes Sharing One Umbrella + Secret Lock ──
function renderShot22(ctx: CanvasRenderingContext2D, t: number, local: number) {
  const assets = getSliceAssets();
  const lockAt = getSfxTime('s22-lock', C2 + 61.1);
  const reveal = clamp01(local / 1.3);
  const p = easeOutCubic(local / 9.16);

  ctx.save();
  applySafeCamera(ctx, 640, 300, 1.32);
  ctx.drawImage(assets.momoBedroomJune, 0, 0, SLICE_W, SLICE_H);
  ctx.restore();
  ctx.fillStyle = 'rgba(20, 28, 42, 0.2)';
  ctx.fillRect(0, 0, SLICE_W, SLICE_H);

  ctx.save();
  ctx.translate(SLICE_W * 0.5, 342);
  ctx.rotate(-0.025 + Math.sin(t * 0.8) * 0.008);
  const sc = 1.04 + p * 0.15;
  ctx.scale(sc, sc);
  drawTwoFoxesDrawing(ctx, 0, 0, 1, reveal);
  ctx.restore();

  if (local > 2.2) {
    drawComicSticker(ctx, 250, 198, 'MOMO + TORI', springPop(local - 2.2, 0.18), {
      bg: '#FFE45E',
      color: INK,
      tilt: -6,
      fontSize: 22,
      stroke: INK,
    });
  }

  if (t >= lockAt) {
    const sp = springPop(t - lockAt, 0.18);
    ctx.save();
    ctx.translate(1010, 182);
    ctx.rotate(0.07);
    ctx.scale(sp, sp);
    ctx.fillStyle = '#FCE7F3';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(-150, -56, 300, 112, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#9D174D';
    ctx.font = '900 21px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('For Tori’s Birthday 🎁', 0, -16);
    ctx.font = '800 17px "Nunito", sans-serif';
    ctx.fillText('🔒 secret — never shown', 0, 18);
    ctx.restore();
  }

  drawHudPill(ctx, 'SUMMER · TWO FOXES SKETCH', '#FF6B9E');
  drawVignette(ctx, 0.14, '#1A2438');
}

// ── Shared Split-Screen Phone Call Base for August (Shots 23–26) ─────────────
function drawAugustSplitCall(
  ctx: CanvasRenderingContext2D,
  t: number,
  opts: {
    momoExpr: 'worried' | 'sweet' | 'grimace' | 'shock';
    momoMouth?: number;
    toriExpr: 'worried' | 'shock';
    toriMouth?: number;
    rightDimmed?: boolean;
    callStatus?: string;
    activeSide?: 'left' | 'right' | 'none';
    bubble?: { side: 'left' | 'right'; lines: string[]; scale: number; pink?: boolean };
  }
) {
  const assets = getSliceAssets();
  const halfW = SLICE_W * 0.5;

  // LEFT HALF: Momo in zoomed 6 Calm Tricks nighttime bedroom (matched window/bed scale!)
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, halfW, SLICE_H);
  ctx.clip();
  ctx.save();
  ctx.translate(halfW * 0.5, SLICE_H * 0.38);
  ctx.scale(1.52, 1.52);
  ctx.drawImage(assets.momoBedroomNight, -640, -290, SLICE_W, SLICE_H);
  ctx.restore();
  drawClaudePuppet(ctx, 'momo', halfW * 0.5, 1110, {
    facing: 'front',
    momoOutfit: 'ringer',
    expr: opts.momoExpr,
    mouthOpen: opts.momoMouth ?? 0,
    pose: 'hold-phone',
    blink: blinkAt(t, 3.2, 0.3),
    lookX: 8,
    scale: 0.84,
    time: t,
    shadow: false,
  });
  ctx.restore();

  // RIGHT HALF: Tori in zoomed warm bedroom (matched perspective!)
  ctx.save();
  ctx.beginPath();
  ctx.rect(halfW, 0, halfW, SLICE_H);
  ctx.clip();
  ctx.save();
  ctx.translate(halfW + halfW * 0.5, SLICE_H * 0.38);
  ctx.scale(1.48, 1.48);
  ctx.drawImage(assets.toriBedroomAug, -640, -290, SLICE_W, SLICE_H);
  ctx.restore();
  const shakeX = opts.activeSide === 'right' ? Math.sin(t * 16) * 2.2 : 0;
  drawClaudePuppet(ctx, 'tori', halfW + halfW * 0.5 + shakeX, 1110, {
    facing: 'front',
    toriOutfit: 'coral-pj',
    tearStained: true,
    expr: opts.toriExpr,
    mouthOpen: opts.toriMouth ?? 0,
    pose: 'hold-phone',
    blink: blinkAt(t, 2.9, 0.7),
    lookX: -8,
    scale: 0.84,
    time: t,
    shadow: false,
  });
  if (opts.rightDimmed) {
    ctx.fillStyle = 'rgba(18, 12, 22, 0.74)';
    ctx.fillRect(halfW, 0, halfW, SLICE_H);
  }
  ctx.restore();

  // Bold split divider line
  ctx.fillStyle = INK;
  ctx.fillRect(halfW - 6, 0, 12, SLICE_H);
  ctx.fillStyle = '#FFFDF7';
  ctx.fillRect(halfW - 2, 0, 4, SLICE_H);

  // Live animated voice waveform indicators!
  drawMiniWaveform(ctx, halfW * 0.5, 595, t, opts.activeSide === 'left', '#38BDF8');
  if (!opts.rightDimmed) {
    drawMiniWaveform(ctx, halfW + halfW * 0.5, 595, t, opts.activeSide === 'right', '#FF6B9E');
  }

  if (opts.bubble && opts.bubble.scale > 0.01) {
    const bx = opts.bubble.side === 'left' ? 76 : halfW + 76;
    drawChatCard(ctx, bx, 122, 488, opts.bubble.lines, {
      bg: opts.bubble.pink ? '#FFE4E8' : '#FFFFFF',
      stroke: opts.bubble.pink ? '#EF233C' : INK,
      textColor: opts.bubble.pink ? '#9F1239' : INK,
      scale: opts.bubble.scale,
      align: 'center',
    });
  }

  if (opts.callStatus) {
    drawHudPillRight(ctx, opts.callStatus, opts.rightDimmed ? '#EF233C' : '#34D399');
  }
}

// ── SHOT 23 (C3 + 0.0–4.85s): August Call Opens + Ring Pulse ────────────────
function renderShot23(ctx: CanvasRenderingContext2D, t: number, local: number) {
  drawAugustSplitCall(ctx, t, {
    momoExpr: 'worried',
    toriExpr: 'worried',
    toriMouth: speechMouthOpen(t, local > 1.5, C3 + 1.5) * 0.5,
    activeSide: local > 1.2 ? 'right' : 'none',
    callStatus: local < 1.15 ? 'RINGING · TORI' : 'CALL · 00:04',
  });
  if (local < 1.3) {
    drawComicSticker(ctx, SLICE_W * 0.5, 114, '📞  INCOMING: TORI', springPop(local, 0.16), {
      bg: '#34D399',
      color: INK,
      tilt: 0,
      fontSize: 22,
      stroke: INK,
    });
  }
  drawHudPill(ctx, 'AUGUST · LATE CALL', '#FB7185');
  drawVignette(ctx, 0.16, '#1E1420');
}

// ── SHOT 24 (C3 + 4.85–10.5s): Divorce Secret & Promise ──────────────────────
function renderShot24(ctx: CanvasRenderingContext2D, t: number) {
  const toriSpeaking = t >= C3 + 4.85 && t < C3 + 9.4;
  const momoSpeaking = t >= C3 + 9.4;

  drawAugustSplitCall(ctx, t, {
    momoExpr: 'worried',
    momoMouth: speechMouthOpen(t, momoSpeaking, C3 + 9.65),
    toriExpr: 'worried',
    toriMouth: speechMouthOpen(t, toriSpeaking, C3 + 5.05),
    activeSide: toriSpeaking ? 'right' : 'left',
    callStatus: 'CALL · 00:11',
    bubble: toriSpeaking
      ? {
          side: 'right',
          lines:
            t < C3 + 7.4
              ? ['“My parents are', 'getting divorced.”']
              : ['“You can’t tell anyone.', 'Promise?”'],
          scale: springPop(t - (t < C3 + 7.4 ? C3 + 5.05 : C3 + 7.55), 0.18),
          pink: true,
        }
      : {
          side: 'left',
          lines: ['“I promise.”'],
          scale: springPop(t - (C3 + 9.65), 0.16),
        },
  });
  drawHudPill(ctx, 'AUGUST · TORI’S SECRET', '#FB7185');
  drawVignette(ctx, 0.18, '#1E1420');
}

// ── SHOT 25 (C3 + 10.5–19.4s): Parents Thought Bubble -> "Two Christmases!" ──
function renderShot25(ctx: CanvasRenderingContext2D, t: number) {
  const parentsAt = getSfxTime('s25-parents', C3 + 13.45);
  const popAt = getSfxTime('s25-pop', C3 + 17.6);
  const saidIt = t >= popAt;

  drawAugustSplitCall(ctx, t, {
    momoExpr: saidIt ? 'grimace' : 'worried',
    momoMouth: speechMouthOpen(t, saidIt && t <= C3 + 19.2, popAt),
    toriExpr: saidIt ? 'shock' : 'worried',
    activeSide: saidIt ? 'left' : 'none',
    callStatus: 'CALL · 00:19',
    bubble: saidIt
      ? {
          side: 'left',
          lines: ['“At least you’ll get', 'two Christmases.”'],
          scale: springPop(t - popAt, 0.18),
          pink: true,
        }
      : undefined,
  });

  if (t >= parentsAt && !saidIt) {
    drawComicSticker(ctx, 320, 174, '💭  MY PARENTS: MISS EACH OTHER 24/7 💕', springPop(t - parentsAt, 0.18), {
      bg: '#FFFDF7',
      color: INK,
      tilt: -2,
      fontSize: 18,
      stroke: INK,
    });
  }
  if (saidIt) {
    drawComicSticker(ctx, 960, 162, '😬  OOPS...', springPop(t - popAt - 0.35, 0.16), {
      bg: '#FFE45E',
      color: INK,
      tilt: 6,
      fontSize: 24,
      stroke: INK,
    });
  }

  drawHudPill(ctx, 'AUGUST · WRONG THING', '#F59E0B');
  drawVignette(ctx, 0.2, '#1E1420');
}

// ── SHOT 26 (C3 + 19.4–20.51s): "She hung up on me." ─────────────────────────
function renderShot26(ctx: CanvasRenderingContext2D, t: number, local: number) {
  const shake = getShake(t, C3 + 19.65, 8, 0.18);
  ctx.save();
  ctx.translate(shake.x, shake.y);
  drawAugustSplitCall(ctx, t, {
    momoExpr: 'shock',
    toriExpr: 'shock',
    rightDimmed: true,
    activeSide: 'none',
    callStatus: 'CALL ENDED',
  });
  ctx.restore();

  const bp = springPop(local, 0.16);
  drawComicSticker(ctx, SLICE_W * 0.75, SLICE_H * 0.45, 'CALL ENDED  ·  BEEP!', bp, {
    bg: '#EF233C',
    color: '#FFFFFF',
    tilt: -3,
    fontSize: 32,
  });

  drawHudPill(ctx, 'AUGUST · DISCONNECTED', '#EF233C');
  drawVignette(ctx, 0.32, '#180B18');
}

export function renderSliceFrame(ctx: CanvasRenderingContext2D, tRaw: number, captionsOn = true) {
  const t = Math.max(0, Math.min(SLICE_DURATION, tRaw));
  const shot = getShotAt(t);
  const local = t - shot.start;

  ctx.clearRect(0, 0, SLICE_W, SLICE_H);

  switch (shot.id) {
    case 's1-lot-spotlight':
    case 's2-cole-nameplate':
    case 's3-classroom-loved':
    case 's4-cole-desat-x':
    case 's5-fake-id-stamp':
    case 's6-birdie-chat':
    case 's7-nz-profile-map':
    case 's8a-tori-walk':
    case 's8b-door-handle':
    case 's9-momo-10sec':
      renderOpeningHook(ctx, t);
      break;
    case 's10-3wks-stay':
    case 's11-door-shut-desk':
    case 's12-math-test-line':
    case 's13-momo-freeze':
    case 's14-nz-reveal':
      renderRoom108Flashback(ctx, t);
      break;
    case 's15-june-backup':
    case 's16-horse-drawing':
    case 's17-birdie-comment':
      renderJunePartA(ctx, t);
      break;
    case 's18-art-lessons':
    case 's19-blue-shadows':
    case 's20-cereal-sink':
      renderJunePartB(ctx, t);
      break;
    case 's21-dad-and-birdie':
    case 's22-two-foxes':
      renderJunePartC(ctx, t);
      break;
    case 's23-aug-call-open':
    case 's24-divorce-secret':
    case 's25-two-christmases':
    case 's26-hang-up':
      renderAugCall(ctx, t);
      break;
  }

  if (shot.transition === 'flash' && local < 0.14) {
    const a = (1 - local / 0.14) * 0.9;
    ctx.fillStyle = `rgba(255, 255, 255, ${a.toFixed(3)})`;
    ctx.fillRect(0, 0, SLICE_W, SLICE_H);
  }

  if (captionsOn) {
    drawKaraokeCaptions(ctx, t);
  }
}
