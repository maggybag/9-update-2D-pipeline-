// STAGE 2 — Pure Vector + Real Rigged Puppets: Opening Hook (0.00–21.55s, Beats 1–12)
// Shot-for-shot replacement of the approved Stage 1 Maplewood High animatic using:
//   - Bold-outlined Loud House vector Canvas2D backgrounds (warm -> twilight lavender/slate tension)
//   - Real rigged animated puppets (drawClaudePuppet: momo, tori, msCole + drawBgStudent)
//   - Exact daily outfit continuity: Momo 'strawberry', Tori 'yellow-dress', Ms. Cole 'mustard-default'
//   - Natural warm healthy skin tones preserved at all times (tension via background tint + rim light!)
//   - On-model custom vector poses for angles the front standing puppet can't do

import { drawBgStudent } from './backgroundStudents';
import { computeSixTricksLipSync, drawClaudePuppet } from './claudePuppets';
import {
  drawArtEasel,
  drawColeSedan,
  drawStudentArtTable,
  getSliceAssets,
} from './environments2d';
import { sliceAudio } from './sliceAudio';
import { getSfxTime, SCHOOL_NAME, SLICE_H, SLICE_W } from './timeline';

const W = SLICE_W;
const H = SLICE_H;
const INK = '#18141E';
const MOMO_INK = '#3a1520';
const MOMO_SKIN = '#f2b083';
const MOMO_SKIN_SHADE = '#d99368';
const MOMO_HAIR = '#2e1519';
const MOMO_HOODIE = '#f5a9c3';
const MOMO_HOODIE_SHADE = '#df87a6';
const TORI_INK = '#4a1830';
const TORI_SKIN = '#f8bb9c';
const TORI_SKIN_SHADE = '#e89d7d';
const TORI_DRESS = '#fcc84a';
const TORI_DRESS_SHADE = '#e3a528';
const TAU = Math.PI * 2;
const ACCENT_PINK = '#FF6F91';
const ACCENT_RED = '#E63946';
const ACCENT_GOLD = '#FFD23F';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeOutBack = (x: number) => {
  const t = clamp01(x);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

function springPop(elapsed: number, dur = 0.2): number {
  if (elapsed <= 0) return 0;
  if (elapsed >= dur) return 1;
  return Math.max(0, easeOutBack(elapsed / dur));
}

function blinkAt(t: number, period: number, phase: number): number {
  const m = (t + phase) % period;
  const edge = period - 0.15;
  return m < edge ? 0 : Math.sin(((m - edge) / 0.15) * Math.PI);
}

function getShake(t: number, trigger: number, amp = 8, dur = 0.18): { x: number; y: number } {
  const dt = t - trigger;
  if (dt < 0 || dt > dur) return { x: 0, y: 0 };
  const decay = 1 - dt / dur;
  return {
    x: Math.sin(dt * 185) * amp * decay,
    y: Math.cos(dt * 220) * amp * 0.65 * decay,
  };
}

// Guaranteed edge-safe camera transform — NEVER exposes black bars!
function applySafeCamera(
  ctx: CanvasRenderingContext2D,
  focusX: number,
  focusY: number,
  zoom: number,
  shakeX = 0,
  shakeY = 0,
  rotDeg = 0
) {
  const rotMargin = Math.abs(rotDeg) > 0.1 ? 1.13 : 1.0;
  const margin = Math.max(Math.abs(shakeX), Math.abs(shakeY));
  const minZoom = Math.max(rotMargin, 1 + (margin * 2 + 6) / W);
  const z = Math.max(minZoom, zoom);
  ctx.translate(W * 0.5 + shakeX, H * 0.5 + shakeY);
  if (rotDeg) ctx.rotate((rotDeg * Math.PI) / 180);
  const maxOx = Math.max(0, (W * z - W) * 0.5 / z);
  const maxOy = Math.max(0, (H * z - H) * 0.5 / z);
  const fx = W * 0.5 + Math.max(-maxOx, Math.min(maxOx, focusX - W * 0.5));
  const fy = H * 0.5 + Math.max(-maxOy, Math.min(maxOy, focusY - H * 0.5));
  ctx.scale(z, z);
  ctx.translate(-fx, -fy);
}

function inkRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  lw = 5,
  r = 0
) {
  ctx.beginPath();
  if (r > 0) ctx.roundRect(x, y, w, h, r);
  else ctx.rect(x, y, w, h);
  ctx.fillStyle = fill;
  ctx.fill();
  if (lw > 0) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = lw;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
}

function inkPoly(
  ctx: CanvasRenderingContext2D,
  pts: ReadonlyArray<readonly [number, number]>,
  fill: string,
  lw = 5
) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (lw > 0) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = lw;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
}

function drawSticker(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  scale: number,
  opts: { bg?: string; fg?: string; rot?: number; fontSize?: number; padX?: number; padY?: number } = {}
) {
  if (scale <= 0.02) return;
  const { bg = ACCENT_GOLD, fg = INK, rot = -0.03, fontSize = 24, padX = 20, padY = 10 } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scale, scale);
  ctx.font = `900 ${fontSize}px "Bricolage Grotesque", system-ui, sans-serif`;
  const tw = ctx.measureText(text).width;
  const bw = tw + padX * 2;
  const bh = fontSize + padY * 2;
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(-bw / 2 + 5, -bh / 2 + 5, bw, bh, 12);
  ctx.fill();
  inkRect(ctx, -bw / 2, -bh / 2, bw, bh, bg, 5, 12);
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, 1);
  ctx.restore();
}

function drawHeart(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, fill: string) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = fill;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(0, r * 0.85);
  ctx.bezierCurveTo(-r * 1.3, r * 0.1, -r * 1.25, -r * 0.95, 0, -r * 0.35);
  ctx.bezierCurveTo(r * 1.25, -r * 0.95, r * 1.3, r * 0.1, 0, r * 0.85);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, fill: string) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = fill;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.46;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
    else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawGlint(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  if (r <= 1) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = ACCENT_GOLD;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(r * 0.14, -r * 0.14, r, 0);
  ctx.quadraticCurveTo(r * 0.14, r * 0.14, 0, r);
  ctx.quadraticCurveTo(-r * 0.14, r * 0.14, -r, 0);
  ctx.quadraticCurveTo(-r * 0.14, -r * 0.14, 0, -r);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawSweatDrop(ctx: CanvasRenderingContext2D, cx: number, cy: number, s = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  ctx.fillStyle = '#A8E6FF';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.quadraticCurveTo(16, 4, 0, 18);
  ctx.quadraticCurveTo(-16, 4, 0, -18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(-4, 4, 3.2, 6, -0.2, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function drawVignette(ctx: CanvasRenderingContext2D, alpha: number, color = '#1A1128') {
  const g = ctx.createRadialGradient(W * 0.5, H * 0.48, W * 0.28, W * 0.5, H * 0.5, W * 0.72);
  g.addColorStop(0, 'rgba(26,17,40,0)');
  g.addColorStop(1, color);
  ctx.save();
  ctx.globalAlpha = clamp01(alpha);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

function drawSunMotes(ctx: CanvasRenderingContext2D, t: number, count: number, color = '#FFF8D6', alpha = 0.4) {
  ctx.save();
  ctx.fillStyle = color;
  for (let i = 0; i < count; i++) {
    const seed = i * 197.3;
    const x = ((seed * 1.7 + t * (12 + (i % 5) * 4)) % (W + 40)) - 20;
    const y = (((seed * 0.9 - t * (9 + (i % 4) * 3)) % (H + 40)) + H + 40) % (H + 40) - 20;
    const r = 2.2 + (i % 4) * 1.1;
    ctx.globalAlpha = alpha * (0.45 + 0.55 * Math.sin(t * 2.4 + i));
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

function drawHudPill(ctx: CanvasRenderingContext2D, text: string, accent = ACCENT_GOLD) {
  ctx.save();
  ctx.font = '900 17px "Nunito", "Plus Jakarta Sans", sans-serif';
  const tw = ctx.measureText(text).width;
  const pw = tw + 38;
  const ph = 38;
  const px = 26;
  const py = 20;
  ctx.fillStyle = 'rgba(24, 18, 32, 0.88)';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.roundRect(px + 6, py + 7, 7, ph - 14, 3.5);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(text, px + 20, py + ph / 2 + 1);
  ctx.restore();
}

function drawBirdieAvatar(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.save();
  ctx.translate(cx, cy);
  const s = r / 54;
  ctx.scale(s, s);
  ctx.fillStyle = '#D2F5EE';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(0, 0, 54, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, 51, 0, TAU);
  ctx.clip();
  ctx.fillStyle = '#5BA4C4';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.ellipse(0, 28, 34, 30, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FBF6EB';
  ctx.beginPath();
  ctx.ellipse(0, 34, 22, 22, 0, 0, TAU);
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
  ctx.arc(0, -4, 27, 0, TAU);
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
    ctx.arc(ex, -7, 3.6, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(ex - 1, -8.5, 1.3, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(ex, -6, 10, 0, TAU);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(-1, -6);
  ctx.lineTo(1, -6);
  ctx.stroke();
  ctx.restore();
  ctx.restore();
}

// On-model custom back-view OTS foreground Momo matching user reference sheet:
// long flowing wavy dark brown hair + crown gloss arcs + two sleek pink bows with long notched ribbon tails + clean draped pastel-pink hoodie (no back strawberries)
function drawMomoOtsForeground(ctx: CanvasRenderingContext2D, x: number, y: number, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // ── 1. Clean cropped pastel baby-pink hoodie body + puffy balloon sleeves ──
  ctx.strokeStyle = MOMO_INK;
  ctx.lineWidth = 6.2;

  // Left puffy balloon sleeve
  ctx.fillStyle = MOMO_HOODIE;
  ctx.beginPath();
  ctx.moveTo(-104, 84);
  ctx.quadraticCurveTo(-152, 118, -172, 232);
  ctx.lineTo(-176, 286);
  ctx.lineTo(-98, 286);
  ctx.quadraticCurveTo(-96, 198, -88, 128);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = MOMO_HOODIE_SHADE;
  ctx.fillRect(-182, 84, 34, 210);
  ctx.restore();
  ctx.stroke();

  // Right puffy balloon sleeve
  ctx.fillStyle = MOMO_HOODIE;
  ctx.beginPath();
  ctx.moveTo(104, 84);
  ctx.quadraticCurveTo(152, 118, 172, 232);
  ctx.lineTo(176, 286);
  ctx.lineTo(98, 286);
  ctx.quadraticCurveTo(96, 198, 88, 128);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = MOMO_HOODIE_SHADE;
  ctx.fillRect(142, 84, 42, 210);
  ctx.restore();
  ctx.stroke();

  // Main hoodie back torso (clean pastel pink — NO polka dots/strawberries on back!)
  ctx.fillStyle = MOMO_HOODIE;
  ctx.beginPath();
  ctx.moveTo(-114, 286);
  ctx.lineTo(-108, 112);
  ctx.quadraticCurveTo(-94, 72, 0, 68);
  ctx.quadraticCurveTo(94, 72, 108, 112);
  ctx.lineTo(114, 286);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = MOMO_HOODIE_SHADE;
  ctx.fillRect(46, 66, 80, 224);
  ctx.restore();
  ctx.stroke();

  // Ribbed bottom band hint if visible near frame bottom
  ctx.fillStyle = MOMO_HOODIE_SHADE;
  ctx.beginPath();
  ctx.roundRect(-108, 250, 216, 36, 4);
  ctx.fill();
  ctx.stroke();
  ctx.lineWidth = 3;
  for (let rx = -92; rx <= 92; rx += 18) {
    ctx.beginPath();
    ctx.moveTo(rx, 252);
    ctx.lineTo(rx, 284);
    ctx.stroke();
  }

  // Draped triangular-rounded pastel pink hood across upper back
  ctx.lineWidth = 6.2;
  ctx.fillStyle = MOMO_HOODIE;
  ctx.beginPath();
  ctx.moveTo(-98, 82);
  ctx.quadraticCurveTo(-112, 108, -74, 148);
  ctx.quadraticCurveTo(-14, 198, 6, 196);
  ctx.quadraticCurveTo(28, 196, 82, 146);
  ctx.quadraticCurveTo(112, 106, 94, 80);
  ctx.quadraticCurveTo(0, 60, -98, 82);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = MOMO_HOODIE_SHADE;
  ctx.beginPath();
  ctx.moveTo(-98, 134);
  ctx.quadraticCurveTo(0, 174, 98, 128);
  ctx.lineTo(110, 210);
  ctx.lineTo(-110, 210);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.stroke();

  // Soft hood inner fold lines
  ctx.strokeStyle = MOMO_INK;
  ctx.lineWidth = 3.8;
  ctx.beginPath();
  ctx.moveTo(-66, 104);
  ctx.quadraticCurveTo(-4, 144, 62, 104);
  ctx.moveTo(-42, 144);
  ctx.quadraticCurveTo(2, 166, 44, 142);
  ctx.stroke();

  // ── 2. Warm peach neck peeking beneath the wavy hair ──
  ctx.lineWidth = 5.5;
  ctx.fillStyle = MOMO_SKIN;
  ctx.beginPath();
  ctx.moveTo(-30, 32);
  ctx.lineTo(-26, 76);
  ctx.quadraticCurveTo(0, 86, 26, 76);
  ctx.lineTo(30, 32);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // ── 3. Long flowing wavy dark chocolate brown hair cascading past shoulders ──
  ctx.fillStyle = MOMO_HAIR;
  ctx.strokeStyle = MOMO_INK;
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  ctx.moveTo(-118, -110);
  ctx.bezierCurveTo(-122, -238, 122, -238, 118, -110);
  // Right flowing S-waves down past hood shoulder
  ctx.bezierCurveTo(126, -34, 148, 28, 138, 92);
  ctx.bezierCurveTo(132, 128, 152, 156, 158, 186);
  ctx.quadraticCurveTo(134, 178, 124, 164);
  ctx.bezierCurveTo(128, 198, 142, 224, 132, 242);
  ctx.quadraticCurveTo(106, 232, 92, 206);
  ctx.quadraticCurveTo(72, 176, 56, 148);
  // Center-back notch gently exposing neck & upper hood
  ctx.quadraticCurveTo(24, 112, 26, 62);
  ctx.quadraticCurveTo(0, 48, -26, 62);
  ctx.quadraticCurveTo(-24, 112, -56, 148);
  // Left flowing S-waves down past hood shoulder
  ctx.quadraticCurveTo(-72, 176, -92, 206);
  ctx.quadraticCurveTo(-106, 232, -132, 242);
  ctx.quadraticCurveTo(-142, 224, -128, 198);
  ctx.quadraticCurveTo(-134, 178, -158, 186);
  ctx.bezierCurveTo(-152, 156, -132, 128, -138, 92);
  ctx.bezierCurveTo(-148, 28, -126, -34, -118, -110);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Warm sunlit subtle rim arc along right outer hair contour
  ctx.save();
  ctx.strokeStyle = '#FFD5A8';
  ctx.lineWidth = 7;
  ctx.globalAlpha = 0.4;
  ctx.beginPath();
  ctx.moveTo(28, -206);
  ctx.bezierCurveTo(106, -190, 124, -122, 118, -46);
  ctx.stroke();
  ctx.restore();

  // Glossy specular crown shine arcs (#5b4247 matching Momo's reference sheet!)
  ctx.strokeStyle = '#5b4247';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(0, -104, 86, -Math.PI * 0.8, -Math.PI * 0.56);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, -104, 86, -Math.PI * 0.42, -Math.PI * 0.22);
  ctx.stroke();

  // Curved interior flowing hair strand creases
  ctx.strokeStyle = '#4B2830';
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.moveTo(-6, -142);
  ctx.quadraticCurveTo(-22, -40, -60, 48);
  ctx.moveTo(16, -116);
  ctx.quadraticCurveTo(22, -16, -6, 54);
  ctx.moveTo(58, -76);
  ctx.quadraticCurveTo(64, 18, 86, 122);
  ctx.moveTo(-66, -70);
  ctx.quadraticCurveTo(-72, 22, -92, 128);
  ctx.stroke();

  // ── 4. Two sleek pointed pastel-pink bows with LONG trailing notched ribbon tails ──
  for (const [bx, by, side] of [
    [-96, -128, -1],
    [96, -128, 1],
  ] as const) {
    ctx.save();
    ctx.translate(bx, by);
    ctx.strokeStyle = MOMO_INK;
    ctx.lineWidth = 5;

    // Long vertical trailing notched ribbon tails
    ctx.fillStyle = MOMO_HOODIE;
    ctx.beginPath();
    ctx.moveTo(-4, 6);
    ctx.quadraticCurveTo(side * 12, 68, side * 18, 146);
    ctx.lineTo(side * 4, 132);
    ctx.lineTo(side * -10, 148);
    ctx.quadraticCurveTo(side * -8, 70, 4, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner ribbon highlight fold line
    ctx.save();
    ctx.strokeStyle = MOMO_HOODIE_SHADE;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(side * 2, 14);
    ctx.quadraticCurveTo(side * 4, 72, side * 4, 124);
    ctx.stroke();
    ctx.restore();

    // Outer pointed triangular bow wing
    ctx.fillStyle = MOMO_HOODIE;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(side * 34, -18);
    ctx.lineTo(side * 36, 16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner pointed triangular bow wing
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-side * 26, -14);
    ctx.lineTo(-side * 24, 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Small center knot
    ctx.fillStyle = MOMO_HOODIE_SHADE;
    ctx.beginPath();
    ctx.roundRect(-8, -8, 16, 16, 5);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  ctx.restore();
}

// Shared true-scale parking lot world with aligned shoes & sedan tires on groundY = 696!
// Sedan at (866, 550) scale 1.66 -> tires bottom = 550 + 88*1.66 = 696, roof top = 550 - 94*1.66 = 394 (adult chin height!).
const LOT_GROUND_Y = 696;
function drawParkingLotWorld(
  ctx: CanvasRenderingContext2D,
  bg: HTMLCanvasElement,
  t: number,
  opts: {
    doorOpen?: number;
    toriX?: number;
    toriWalk?: boolean;
    toriWalkCycle?: number;
    toriExpr?: 'sweet' | 'shock' | 'worried';
    toriPose?: 'idle' | 'hand-on-chest' | 'wave' | 'walk';
    showMomo?: boolean;
    momoX?: number;
    coleX?: number;
    coleFacing?: 'front' | 'side-left';
    coleExpr?: 'sweet' | 'smirk' | 'laugh';
    colePose?: 'idle' | 'wave' | 'hand-on-chest';
    coleHeadTilt?: number;
    coleBlink?: number;
    coleLookX?: number;
    coleNoBlush?: boolean;
    twilightTint?: number;
  } = {}
) {
  const {
    doorOpen = 0.14,
    toriX = 720,
    toriWalk = false,
    toriWalkCycle = 0,
    toriExpr = 'sweet',
    toriPose = 'idle',
    showMomo = false,
    momoX = 436,
    coleX = 958,
    coleFacing = 'front',
    coleExpr = 'sweet',
    colePose = 'idle',
    coleHeadTilt = 0,
    coleBlink = 0,
    coleLookX = -8,
    coleNoBlush = false,
    twilightTint = 0,
  } = opts;

  ctx.drawImage(bg, 0, 0, W, H);

  // Subtle twilight lavender/slate tension wash applied ONLY to the background behind characters!
  if (twilightTint > 0.01) {
    ctx.save();
    const tg = ctx.createLinearGradient(0, 0, W, H);
    tg.addColorStop(0, `rgba(74, 62, 130, ${(twilightTint * 0.45).toFixed(3)})`);
    tg.addColorStop(0.55, `rgba(116, 86, 152, ${(twilightTint * 0.28).toFixed(3)})`);
    tg.addColorStop(1, `rgba(255, 168, 130, ${(twilightTint * 0.24).toFixed(3)})`);
    ctx.fillStyle = tg;
    ctx.fillRect(-100, -100, W + 200, H + 200);
    ctx.restore();
  }

  // Far-sidewalk teen extras walking naturally behind the sedan
  drawBgStudent(ctx, 'maya', 165 + t * 22, 492, {
    expr: 'neutral',
    walkPhase: t * 5.0,
    facing: 1,
    scale: 0.46,
    prop: 'backpack',
    lookX: 0.5,
  });
  drawBgStudent(ctx, 'leo', 502 - t * 18, 494, {
    expr: 'smile',
    walkPhase: t * 4.6 + 1.2,
    facing: -1,
    scale: 0.47,
    prop: 'backpack',
    lookX: 0.3,
  });

  // Full-size sedan firmly grounded on LOT_GROUND_Y = 696!
  drawColeSedan(ctx, 866, 550, 1.66, doorOpen, false);

  // Tori grounded on LOT_GROUND_Y = 696 (yellow ruffle dress)
  drawClaudePuppet(ctx, 'tori', toriX, LOT_GROUND_Y, {
    facing: toriWalk ? 'side-right' : 'front',
    expr: toriExpr,
    pose: toriWalk ? 'walk' : toriPose,
    toriOutfit: 'yellow-dress',
    walkCycle: toriWalkCycle,
    gait: toriWalk ? 0.9 : 0,
    mouthOpen: toriWalk ? 0 : Math.max(0, Math.sin(t * 6.8)) * 0.32,
    headTiltDeg: toriWalk ? 0 : Math.sin(t * 2.9) * 2.4,
    blink: blinkAt(t, 3.2, 0.7),
    lookX: 9,
    scale: 0.315,
    time: t,
    shadow: true,
  });

  if (showMomo) {
    drawClaudePuppet(ctx, 'momo', momoX, LOT_GROUND_Y, {
      facing: 'front',
      expr: 'worried',
      pose: 'hand-on-chest',
      momoOutfit: 'strawberry',
      blink: blinkAt(t, 2.9, 0.2),
      lookX: 11,
      scale: 0.315,
      time: t,
      shadow: true,
    });
  }

  // Ms. Cole grounded on LOT_GROUND_Y = 696 (mustard cardigan + green flats, warm natural skin!)
  drawClaudePuppet(ctx, 'msCole', coleX, LOT_GROUND_Y, {
    facing: coleFacing,
    expr: coleExpr,
    pose: colePose,
    msColeOutfit: 'mustard-default',
    headTiltDeg: coleHeadTilt,
    blink: coleBlink,
    lookX: coleLookX,
    noBlush: coleNoBlush,
    scale: 0.34,
    time: t,
    shadow: true,
  });
}

// ── Custom On-Model Pointing Arm Overlay for Beat 1 Momo (replaces hidden right arm!) ───
function drawMomoPointingArm(ctx: CanvasRenderingContext2D, sx: number, sy: number, reachP: number) {
  const angle = -0.34 - (1 - reachP) * 0.14;
  const len = 198 + reachP * 66;
  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(angle);
  ctx.strokeStyle = MOMO_INK;
  ctx.lineWidth = 6.5;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Puffy pastel-pink hoodie sleeve matching drawMomoFront (with rounded shoulder cap bridging torso seam)
  ctx.fillStyle = MOMO_HOODIE;
  ctx.beginPath();
  ctx.moveTo(-12, -32);
  ctx.quadraticCurveTo(len * 0.46, -34, len - 60, -32);
  ctx.quadraticCurveTo(len - 52, 0, len - 60, 32);
  ctx.quadraticCurveTo(len * 0.46, 46, -12, 36);
  ctx.arc(-10, 2, 34, Math.PI * 0.5, -Math.PI * 0.5, false);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = MOMO_HOODIE_SHADE;
  ctx.fillRect(-46, 12, len, 38);
  ctx.restore();
  ctx.stroke();

  // Ribbed pink cuff matching drawMomoFront
  ctx.fillStyle = MOMO_HOODIE_SHADE;
  ctx.beginPath();
  ctx.roundRect(len - 72, -26, 26, 52, 8);
  ctx.fill();
  ctx.stroke();
  ctx.lineWidth = 3.2;
  for (const cy of [-12, 0, 12]) {
    ctx.beginPath();
    ctx.moveTo(len - 68, cy);
    ctx.lineTo(len - 50, cy);
    ctx.stroke();
  }

  // Hand + outstretched pointing index finger (warm natural skin!)
  ctx.lineWidth = 6.2;
  ctx.translate(len - 42, 0);
  ctx.fillStyle = MOMO_SKIN;
  ctx.beginPath();
  ctx.ellipse(18, 4, 28, 24, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Curled lower fingers
  for (const fy of [6, 18]) {
    ctx.beginPath();
    ctx.roundRect(22, fy, 26, 14, 7);
    ctx.fill();
    ctx.stroke();
  }
  // Thumb
  ctx.beginPath();
  ctx.roundRect(-2, -26, 20, 28, 10);
  ctx.fill();
  ctx.stroke();
  // Pointing index finger
  ctx.beginPath();
  ctx.roundRect(26, -15, 62, 18, 9);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

// ── BEAT 1 (0.00–1.30s): Momo MCU pointing right toward Maplewood lot! ───────
function renderBeat1(ctx: CanvasRenderingContext2D, t: number) {
  const assets = getSliceAssets();
  const p = easeOutCubic(t / 1.3);
  const voiceAmp = sliceAudio.getVoiceAmplitudeAt(t);
  const mouthOpen = computeSixTricksLipSync(t < 1.24, t, voiceAmp, 0.02);

  ctx.save();
  applySafeCamera(ctx, 640 + p * 24, 360 - p * 8, 1.04 + p * 0.06);
  ctx.drawImage(assets.lotABlurredBright, 0, 0, W, H);

  // Subtle sunny rim gradient behind Momo so she pops crisply
  const glow = ctx.createRadialGradient(410, 320, 50, 410, 320, 340);
  glow.addColorStop(0, 'rgba(255, 248, 214, 0.48)');
  glow.addColorStop(1, 'rgba(255, 248, 214, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(410, 320, 340, 0, TAU);
  ctx.fill();

  // Huge frame-filling waist-up Momo puppet (strawberry hoodie, warm natural skin!)
  // hideRightArm + breathe: false so our custom pointing arm replaces her hanging right arm cleanly (2 hands total!)
  drawClaudePuppet(ctx, 'momo', 416, 1170, {
    facing: 'front',
    expr: 'worried',
    pose: 'idle',
    momoOutfit: 'strawberry',
    mouthOpen,
    blink: blinkAt(t, 3.0, 0.9),
    lookX: 11,
    headTiltDeg: -1.8 + Math.sin(t * 2.6) * 1.2,
    breathe: false,
    hideRightArm: true,
    scale: 0.85,
    time: t,
    shadow: false,
  });

  // Custom pointing arm anchored at Momo's exact screen-right shoulder pivot (416 + 90*0.85, 1170 - 800*0.85)
  drawMomoPointingArm(ctx, 486, 492, easeOutBack(clamp01(t / 0.28)));
  ctx.restore();

  // Animated red dashed sightline arrow toward the lot
  const ap = easeOutCubic(clamp01((t - 0.16) / 0.35));
  if (ap > 0.03) {
    ctx.save();
    ctx.strokeStyle = ACCENT_RED;
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.setLineDash([28, 18]);
    ctx.beginPath();
    ctx.moveTo(856, 314);
    ctx.lineTo(856 + ap * 300, 224);
    ctx.stroke();
    ctx.setLineDash([]);
    if (ap > 0.55) {
      inkPoly(ctx, [[1126, 198], [1202, 214], [1146, 266]], ACCENT_RED, 5);
    }
    ctx.restore();
  }

  drawSunMotes(ctx, t, 12, '#FFF9DE', 0.32);
  drawHudPill(ctx, `${SCHOOL_NAME} · AFTERNOON`, ACCENT_GOLD);
  drawVignette(ctx, 0.08);
}

// ── BEAT 2 (1.30–2.95s): OTS over Momo's shoulder onto true-scale sedan + Tori & Ms. Cole ─
function renderBeat2(ctx: CanvasRenderingContext2D, t: number) {
  const assets = getSliceAssets();
  const local = t - 1.3;
  const p = easeOutCubic(local / 1.65);

  ctx.save();
  applySafeCamera(ctx, 790 + p * 34, 486 - p * 10, 1.06 + p * 0.12);
  drawParkingLotWorld(ctx, assets.lotA0, t, {
    doorOpen: 0.12,
    toriX: 722,
    toriExpr: 'sweet',
    toriPose: 'hand-on-chest',
    coleX: 944,
    coleFacing: 'front',
    coleExpr: 'sweet',
    colePose: 'wave',
    coleHeadTilt: -1.5,
    coleBlink: blinkAt(t, 3.2, 0.4),
    coleLookX: -9,
  });

  // Pulsing gold target ellipse locking onto Ms. Cole
  if (local > 0.14) {
    const cp = springPop(local - 0.14, 0.22);
    ctx.save();
    ctx.translate(944, 502);
    ctx.scale(cp + Math.sin(t * 9) * 0.025, cp + Math.sin(t * 9) * 0.025);
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 13;
    ctx.beginPath();
    ctx.ellipse(0, 0, 78, 198, 0, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = ACCENT_GOLD;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.ellipse(0, 0, 78, 198, 0, 0, TAU);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  // Foreground on-model OTS Momo back view (left third, depth parallax — shows flowing wavy hair + long pink bows!)
  drawMomoOtsForeground(ctx, 206 - p * 24, 494, 1.06 + p * 0.04);

  if (local > 0.42) {
    drawSticker(ctx, 646, 226, 'BESTIE', springPop(local - 0.42, 0.2), {
      bg: ACCENT_PINK,
      fg: '#FFFFFF',
      rot: -0.05,
      fontSize: 23,
    });
  }

  drawSunMotes(ctx, t, 12, '#FFF9DE', 0.28);
  drawHudPill(ctx, `${SCHOOL_NAME} · STAFF LOT`, ACCENT_GOLD);
  drawVignette(ctx, 0.1);
}

// ── BEAT 3 (2.95–4.82s): Ms. Cole sweet closed-eye wave + paint-splash name card ─
function renderBeat3(ctx: CanvasRenderingContext2D, t: number) {
  const assets = getSliceAssets();
  const local = t - 2.95;
  const p = easeOutCubic(local / 1.87);

  ctx.save();
  applySafeCamera(ctx, 902, 434 - p * 12, 2.08 + p * 0.14);
  drawParkingLotWorld(ctx, assets.lotA6, t, {
    doorOpen: 0.12,
    toriX: 696,
    toriExpr: 'sweet',
    toriPose: 'idle',
    coleX: 944,
    coleFacing: 'front',
    coleExpr: 'sweet',
    colePose: 'wave',
    coleHeadTilt: Math.sin(t * 2.5) * 2.4,
    coleBlink: local > 0.45 && local < 1.35 ? 1 : blinkAt(t, 3.0, 0.2),
    coleLookX: -6,
  });
  ctx.restore();

  const np = springPop(local - 0.12, 0.22);
  if (np > 0.02) {
    ctx.save();
    ctx.translate(274, 198);
    ctx.scale(np, np);
    ctx.fillStyle = ACCENT_PINK;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(-118, -24, 24, 0, TAU);
    ctx.arc(124, 20, 20, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    drawSticker(ctx, 274, 198, 'MS. COLE · ART', np, {
      bg: '#FFFDF7',
      fg: INK,
      rot: -0.04,
      fontSize: 27,
    });
  }

  drawSunMotes(ctx, t, 10, '#FFF8D6', 0.34);
  drawVignette(ctx, 0.1);
}

// ── BEAT 4 (4.82–6.20s): Warm Art Room — Everybody Loves Ms. Cole! ───────────
function renderBeat4(ctx: CanvasRenderingContext2D, t: number) {
  const assets = getSliceAssets();
  const local = t - 4.82;
  const p = easeOutCubic(local / 1.38);
  const gPhase = t * 5.4;

  ctx.save();
  applySafeCamera(ctx, 640 + Math.sin(p * Math.PI) * 14, 418, 1.03 + p * 0.07);
  ctx.drawImage(assets.classroomShot3Glow, 0, 0, W, H);

  // Back-row students grounded behind art tables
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

  drawStudentArtTable(ctx, 18, 536, 206, 126, '#53A8E2');
  drawStudentArtTable(ctx, 1056, 536, 206, 126, '#D97B8F');
  drawArtEasel(ctx, 492, 676, 1.06);

  // Ms. Cole beaming warmly in the center (mustard cardigan, natural warm skin!)
  const bounce = Math.abs(Math.sin(t * 4.4)) * 5;
  drawClaudePuppet(ctx, 'msCole', 666, 708 - bounce, {
    facing: 'front',
    expr: 'laugh',
    pose: 'hand-on-chest',
    msColeOutfit: 'mustard-default',
    headTiltDeg: Math.sin(t * 3.8) * 3.0,
    blink: blinkAt(t, 3.4, 0.5),
    lookX: Math.sin(t * 2.1) * 5,
    scale: 0.43,
    time: t,
    shadow: true,
  });

  // Foreground admiring teens with coffee, apple & clapping
  drawBgStudent(ctx, 'maya', 258, 712, {
    expr: 'admire',
    facing: 1,
    lookX: 0.95,
    blink: blinkAt(t, 3.5, 0.4),
    headTiltDeg: 2.5,
    scale: 1.06,
    prop: 'coffee',
  });
  drawBgStudent(ctx, 'leo', 862, 712, {
    expr: 'admire',
    facing: -1,
    lookX: 0.9,
    blink: blinkAt(t, 3.8, 1.2),
    headTiltDeg: -2.5,
    scale: 1.08,
    prop: 'apple',
  });
  drawBgStudent(ctx, 'zoe', 1034, 716, {
    expr: 'admire',
    facing: -1,
    lookX: 0.95,
    blink: blinkAt(t, 3.3, 1.9),
    gesturePhase: gPhase,
    headTiltDeg: -1.5,
    scale: 1.07,
    prop: 'clap',
  });
  drawSunMotes(ctx, t, 14, '#FFF6C8', 0.44);
  ctx.restore();

  drawSticker(ctx, 258, 152, 'BEST TEACHER!', springPop(local, 0.2), {
    bg: ACCENT_GOLD,
    fg: INK,
    rot: -0.05,
    fontSize: 24,
  });
  const p2 = springPop(local - 0.14, 0.22);
  if (p2 > 0.02) {
    ctx.save();
    ctx.translate(972, 198 - local * 22);
    ctx.scale(p2, p2);
    drawHeart(ctx, 0, 0, 38, ACCENT_PINK);
    ctx.restore();
  }
  const p3 = springPop(local - 0.28, 0.22);
  if (p3 > 0.02) {
    ctx.save();
    ctx.translate(1018, 360 - local * 16);
    ctx.scale(p3, p3);
    drawStar(ctx, 0, 0, 40, ACCENT_GOLD);
    ctx.restore();
  }

  drawHudPill(ctx, 'ROOM 108 · ART CLASS', '#69DB7C');
  drawVignette(ctx, 0.08, '#3B2308');
}

// ── BEAT 5 (6.20–8.50s): Twilight Lavender/Slate 4.5° Tilt Smirk + Glint + Slash ─
function renderBeat5(ctx: CanvasRenderingContext2D, t: number) {
  const assets = getSliceAssets();
  const local = t - 6.2;
  const slashAt = getSfxTime('s4-slash', 7.36);
  const badgeAt = getSfxTime('s4-badge', 7.48);
  const isCold = t >= 6.82;
  const p = easeOutCubic(local / 2.3);
  const shake = getShake(t, slashAt, 9, 0.18);

  // Background ONLY tinted twilight lavender/slate — Ms. Cole keeps warm natural healthy skin!
  ctx.save();
  applySafeCamera(ctx, 640, 360, 1.0 + p * 0.08, shake.x, shake.y, 4.2);

  // Twilight mystery-drama gradient backdrop
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#3D4B7A');
  bg.addColorStop(0.55, '#5E5390');
  bg.addColorStop(1, '#D88D72');
  ctx.fillStyle = bg;
  ctx.fillRect(-120, -120, W + 240, H + 240);

  // Softly dimmed twilight lot silhouette for world continuity
  ctx.save();
  ctx.globalAlpha = 0.28;
  ctx.drawImage(assets.lotA8Slate, -60, -40, W + 120, H + 80);
  ctx.restore();

  // Warm sunset rim glow behind Ms. Cole's red bob
  const rim = ctx.createRadialGradient(738, 290, 40, 738, 290, 300);
  rim.addColorStop(0, 'rgba(255, 206, 134, 0.56)');
  rim.addColorStop(1, 'rgba(255, 206, 134, 0)');
  ctx.fillStyle = rim;
  ctx.beginPath();
  ctx.arc(738, 290, 300, 0, TAU);
  ctx.fill();

  // Big tight CU rigged Ms. Cole (natural warm healthy skin, sly smirk, zero horror!)
  drawClaudePuppet(ctx, 'msCole', 742, 1260, {
    facing: 'front',
    expr: isCold ? 'smirk' : 'sweet',
    pose: 'idle',
    msColeOutfit: 'mustard-default',
    noBlush: isCold,
    headTiltDeg: isCold ? 4.2 : -1.5,
    blink: t > 6.72 && t < 6.84 ? 1 : blinkAt(t, 3.5, 0.2),
    lookX: isCold ? -10 : -4,
    scale: 0.92,
    time: t,
    shadow: false,
  });

  // Crisp 4-point animated glasses glint!
  if (local > 0.38) {
    drawGlint(ctx, 818, 296, 38 * springPop(local - 0.38, 0.22));
  }
  ctx.restore();

  // Slashed nameplate card
  drawSticker(ctx, 272, 168, 'MS. COLE · ART', 1, {
    bg: '#FFFDF7',
    fg: INK,
    rot: -0.05,
    fontSize: 26,
  });
  if (t >= slashAt) {
    const xp = easeOutCubic(clamp01((t - slashAt) / 0.14));
    ctx.save();
    ctx.strokeStyle = ACCENT_RED;
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(118, 204);
    ctx.lineTo(118 + 312 * xp, 204 - 72 * xp);
    ctx.stroke();
    ctx.restore();
  }
  if (t >= badgeAt) {
    drawSticker(ctx, 286, 266, 'NOT MS. COLE', springPop(t - badgeAt, 0.18), {
      bg: ACCENT_RED,
      fg: '#FFFFFF',
      rot: -0.04,
      fontSize: 28,
    });
  }

  drawVignette(ctx, 0.24, '#1B1430');
}

// ── BEAT 6 (8.50–10.60s): Pure Vector Staff ID Badge + Live Puppet Portrait + FAKE! ─
function renderBeat6(ctx: CanvasRenderingContext2D, t: number) {
  const assets = getSliceAssets();
  const local = t - 8.5;
  const stampAt = getSfxTime('s5-stamp', 9.52);
  const stamped = t >= stampAt;
  const shake = getShake(t, stampAt, 10, 0.2);

  ctx.drawImage(assets.classroom8, 0, 0, W, H);
  ctx.fillStyle = 'rgba(32, 24, 52, 0.44)';
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.translate(W * 0.5 + shake.x, H * 0.47 + shake.y);
  ctx.rotate(-0.06);
  const cardScale = easeOutBack(clamp01(local / 0.22)) * (1 + 0.05 * (local / 2.1));
  ctx.scale(cardScale, cardScale);

  const cw = 776;
  const ch = 438;
  const cx = -cw / 2;
  const cy = -ch / 2;

  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(cx + 10, cy + 12, cw, ch, 18);
  ctx.fill();
  inkRect(ctx, cx, cy, cw, ch, '#FFFDF7', 6, 18);

  // Header bar
  ctx.fillStyle = '#2C4D8C';
  ctx.beginPath();
  ctx.roundRect(cx + 3, cy + 3, cw - 6, 86, [14, 14, 0, 0]);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 30px "Bricolage Grotesque", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`${SCHOOL_NAME}`, cx + 32, cy + 44);
  ctx.fillStyle = ACCENT_GOLD;
  ctx.font = '800 16px "JetBrains Mono", monospace';
  ctx.fillText('FACULTY CREDENTIAL · DISTRICT PORTAL', cx + 32, cy + 72);

  // Lanyard slot
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(-42, cy + 12, 84, 11, 5.5);
  ctx.fill();

  // Live rigged Ms. Cole portrait inside the ID photo frame!
  const px = cx + 34;
  const py = cy + 114;
  const pw = 208;
  const ph = 256;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 12);
  ctx.fillStyle = '#D7ECFA';
  ctx.fill();
  ctx.clip();
  const portScale = (ph - 16) / 530;
  drawClaudePuppet(ctx, 'msCole', px + pw * 0.5, py + 8 + 1255 * portScale, {
    facing: 'front',
    expr: 'smirk',
    pose: 'idle',
    msColeOutfit: 'mustard-default',
    blink: 0,
    lookX: 2,
    breathe: false,
    scale: portScale,
    shadow: false,
  });
  ctx.restore();
  inkRect(ctx, px, py, pw, ph, 'transparent', 5, 12);

  // Text details
  const fx = cx + 278;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#5B5668';
  ctx.font = '800 15px "JetBrains Mono", monospace';
  ctx.fillText('NAME', fx, cy + 134);
  ctx.fillStyle = INK;
  ctx.font = '900 38px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Laura Cole', fx, cy + 176);

  ctx.fillStyle = '#5B5668';
  ctx.font = '800 15px "JetBrains Mono", monospace';
  ctx.fillText('ROLE', fx, cy + 222);
  ctx.fillStyle = INK;
  ctx.fillRect(fx - 6, cy + 234, 272, 38);
  ctx.fillStyle = ACCENT_GOLD;
  ctx.font = '800 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Art Teacher · Rm 108', fx + 4, cy + 261);

  ctx.fillStyle = '#5B5668';
  ctx.font = '800 15px "JetBrains Mono", monospace';
  ctx.fillText('VERIFICATION', fx, cy + 312);
  ctx.fillStyle = stamped ? ACCENT_RED : '#C87810';
  ctx.font = '900 25px "JetBrains Mono", monospace';
  ctx.fillText(stamped ? 'NOT ON STAFF' : 'CHECKING…', fx, cy + 346);

  // Amber scan line before impact
  if (!stamped) {
    const scanY = cy + 96 + ((local * 210) % 286);
    ctx.fillStyle = 'rgba(245, 158, 11, 0.2)';
    ctx.fillRect(cx + 16, scanY, cw - 32, 16);
    ctx.fillStyle = '#F59E0B';
    ctx.fillRect(cx + 16, scanY + 7, cw - 32, 3);
  }

  // Slamming FAKE! stamp + crisp ink flecks
  if (stamped) {
    const dt = t - stampAt;
    const stampScale = dt < 0.11 ? 1.85 - 0.85 * easeOutCubic(dt / 0.11) : 1.0;
    if (dt < 0.42) {
      const fp = dt / 0.42;
      ctx.save();
      ctx.globalAlpha = 1 - fp;
      ctx.fillStyle = ACCENT_RED;
      for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4 + 0.25;
        const dist = 132 + fp * 92;
        ctx.beginPath();
        ctx.arc(120 + Math.cos(ang) * dist, 24 + Math.sin(ang) * dist * 0.55, 6 * (1 - fp * 0.5), 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }
    ctx.save();
    ctx.translate(120, 24);
    ctx.rotate(-0.2);
    ctx.scale(stampScale, stampScale);
    inkRect(ctx, -162, -62, 324, 124, ACCENT_RED, 7, 14);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 72px "Bricolage Grotesque", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('FAKE!', 0, 5);
    ctx.restore();
  }
  ctx.restore();

  drawVignette(ctx, 0.22);
}

// ── BEAT 7 & 8 (10.60–15.50s): Birdie Phone Chat -> Split Screen Vector NZ Map ─
function renderBeat7_8(ctx: CanvasRenderingContext2D, t: number) {
  const local = t - 10.6;
  const isSplit = t >= 12.4;
  const splitP = isSplit ? easeOutCubic(clamp01((t - 12.4) / 0.34)) : 0;

  // Bright twilight lavender-to-sky backdrop
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#9D8DF1');
  bg.addColorStop(1, '#8ED1FC');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle decorative comic dots
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  for (let gx = 48; gx < W; gx += 74) {
    for (let gy = 48; gy < H; gy += 74) {
      ctx.beginPath();
      ctx.arc(gx, gy, 4.5, 0, TAU);
      ctx.fill();
    }
  }

  // Phone + Momo's strawberry-hoodie wrist/hand sliding smoothly left for the split!
  const shiftX = -splitP * 290;
  const slideUp = easeOutCubic(clamp01(local / 0.22));
  const pw = 392;
  const ph = 594;
  const px = W * 0.5 - pw / 2;
  const py = 26 + (1 - slideUp) * 520;

  ctx.save();
  ctx.translate(shiftX, 0);
  ctx.translate(W * 0.5, H * 0.45);
  ctx.rotate(-0.025);
  ctx.translate(-W * 0.5, -H * 0.45);

  // Momo's strawberry-hoodie forearm holding the phone
  ctx.fillStyle = MOMO_HOODIE;
  ctx.strokeStyle = MOMO_INK;
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  ctx.moveTo(px + pw - 22, py + 496);
  ctx.lineTo(px + pw + 240, H + 80);
  ctx.lineTo(px + pw + 48, H + 80);
  ctx.lineTo(px + pw - 42, py + 556);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Phone body
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(px + 10, py + 12, pw, ph, 42);
  ctx.fill();
  inkRect(ctx, px, py, pw, ph, '#262436', 6, 42);

  const sx = px + 12;
  const sy = py + 12;
  const sw = pw - 24;
  const sh = ph - 24;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(sx, sy, sw, sh, 31);
  ctx.fill();

  // Chat header
  ctx.fillStyle = '#E8F4FA';
  ctx.beginPath();
  ctx.roundRect(sx, sy, sw, 114, [31, 31, 0, 0]);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(sx + sw / 2 - 44, sy + 8, 88, 16, 8);
  ctx.fill();
  drawBirdieAvatar(ctx, sx + 54, sy + 68, 30);
  ctx.fillStyle = '#22B573';
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(sx + 76, sy + 90, 7, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = '900 24px "Nunito", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Birdie', sx + 100, sy + 60);
  ctx.fillStyle = '#3C5468';
  ctx.font = '700 14px "JetBrains Mono", monospace';
  ctx.fillText('@birdie_draws · Online', sx + 100, sy + 86);

  const drawBubble = (by: number, lines: string[], delay: number, mine = false, alert = false) => {
    const bp = springPop(local - delay, 0.18);
    if (bp <= 0) return;
    const bw = 304;
    const bh = 30 + lines.length * 28;
    const bx = mine ? sx + sw - bw - 14 : sx + 14;
    ctx.save();
    ctx.translate(bx + bw / 2, by + bh / 2);
    ctx.scale(bp, bp);
    ctx.translate(-bw / 2, -bh / 2);
    ctx.fillStyle = alert ? '#FFE4E8' : mine ? '#3B82F6' : '#EBF0F5';
    ctx.strokeStyle = alert ? ACCENT_RED : INK;
    ctx.lineWidth = alert ? 4 : 3;
    ctx.beginPath();
    ctx.roundRect(0, 0, bw, bh, 18);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = alert ? '#9F1239' : mine ? '#FFFFFF' : INK;
    ctx.font = '800 20px "Nunito", sans-serif';
    ctx.textAlign = 'left';
    lines.forEach((ln, i) => ctx.fillText(ln, 16, 30 + i * 28));
    ctx.restore();
  };

  drawBubble(sy + 136, ['I love your horse art!', 'He’s been through a lot.'], 0.08);
  drawBubble(sy + 240, ['Haha thank you!!'], 0.44, true);

  if (local >= 0.62 && local < 0.88) {
    ctx.fillStyle = '#EBF0F5';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(sx + 14, sy + 320, 92, 46, 18);
    ctx.fill();
    ctx.stroke();
    for (let d = 0; d < 3; d++) {
      ctx.fillStyle = '#64748B';
      ctx.beginPath();
      ctx.arc(sx + 38 + d * 22, sy + 343 + Math.sin(local * 18 - d * 1.2) * 4, 5, 0, TAU);
      ctx.fill();
    }
  }
  drawBubble(sy + 320, ['“I’m 20, in NZ!”'], 0.88, false, true);
  drawBubble(sy + 394, ['Trust me!!'], 1.22, false, true);

  // Momo's thumb resting on right bezel
  ctx.fillStyle = MOMO_SKIN;
  ctx.strokeStyle = MOMO_INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(px + pw - 2, py + 388, 22, 34, -0.22, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  if (t < 12.5) {
    drawSticker(ctx, 902, 134, 'STRANGER', springPop(local - 0.15, 0.2), {
      bg: ACCENT_RED,
      fg: '#FFFFFF',
      rot: 0.08,
      fontSize: 24,
    });
  }

  // Right split panel: pure vector New Zealand map!
  if (splitP > 0.03) {
    const rx = W - splitP * 612;
    const rw = 574;
    const rh = 604;
    const ry = 54;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(rx, ry, rw, rh, 24);
    ctx.fillStyle = '#6AC4F0';
    ctx.fill();
    ctx.clip();

    // Map gridlines
    ctx.strokeStyle = 'rgba(255,255,255,0.34)';
    ctx.lineWidth = 2.5;
    for (let gx = rx + 40; gx < rx + rw; gx += 68) {
      ctx.beginPath();
      ctx.moveTo(gx, ry);
      ctx.lineTo(gx, ry + rh);
      ctx.stroke();
    }
    for (let gy = ry + 40; gy < ry + rh; gy += 68) {
      ctx.beginPath();
      ctx.moveTo(rx, gy);
      ctx.lineTo(rx + rw, gy);
      ctx.stroke();
    }

    // Thick-inked North & South Island shapes
    ctx.save();
    ctx.translate(rx + rw * 0.52, ry + rh * 0.54);
    ctx.scale(1.48, 1.48);
    ctx.fillStyle = '#6AD17E';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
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

    // Animated dashed travel arc from left edge
    const arcP = clamp01((t - 12.68) / 0.85);
    if (arcP > 0) {
      ctx.setLineDash([8, 7]);
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 4;
      ctx.beginPath();
      const steps = 26;
      const maxI = Math.ceil(steps * arcP);
      for (let i = 0; i <= maxI; i++) {
        const u = i / steps;
        const ax = (1 - u) * (1 - u) * -190 + 2 * (1 - u) * u * -65 + u * u * 48;
        const ay = (1 - u) * (1 - u) * -135 + 2 * (1 - u) * u * -185 + u * u * -68;
        if (i === 0) ctx.moveTo(ax, ay);
        else ctx.lineTo(ax, ay);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();

    // Bouncing red map pin on North Island
    const pinP = springPop(t - 12.72, 0.26);
    if (pinP > 0.02) {
      ctx.save();
      ctx.translate(rx + 368, ry + 216 - (1 - pinP) * 130);
      ctx.scale(pinP, pinP);
      ctx.fillStyle = ACCENT_RED;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, -28, 24, Math.PI * 0.78, Math.PI * 2.22);
      ctx.lineTo(0, 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(0, -28, 9, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();

    inkRect(ctx, rx, ry, rw, rh, 'transparent', 8, 24);
    drawSticker(ctx, rx + rw * 0.5, ry + 62, 'NEW ZEALAND', 0.9, {
      bg: '#FFFDF7',
      fg: INK,
      rot: 0,
      fontSize: 24,
    });
    drawSticker(ctx, rx + 190, ry + 528, 'AGE: 20?', springPop(t - 13.0, 0.22), {
      bg: ACCENT_GOLD,
      fg: INK,
      rot: -0.04,
      fontSize: 28,
    });
  }
}

// ── BEAT 9 (15.50–17.20s): True-scale lot return — Tori walking to car door! ─
function renderBeat9(ctx: CanvasRenderingContext2D, t: number) {
  const assets = getSliceAssets();
  const local = t - 15.5;
  const p = easeOutCubic(local / 1.7);

  ctx.save();
  applySafeCamera(ctx, 742 + p * 68, 492 - p * 8, 1.38 + p * 0.16);
  drawParkingLotWorld(ctx, assets.lotA0, t, {
    doorOpen: 0.18 + p * 0.26,
    toriX: 608 + p * 144,
    toriWalk: true,
    toriWalkCycle: local / 0.88,
    toriExpr: 'sweet',
    showMomo: true,
    momoX: 432,
    coleX: 966,
    coleFacing: 'front',
    coleExpr: 'smirk',
    colePose: 'idle',
    coleHeadTilt: -2.2,
    coleBlink: blinkAt(t, 3.6, 0.6),
    coleLookX: -10,
    coleNoBlush: true,
    twilightTint: 0.35,
  });
  ctx.restore();

  drawSticker(ctx, 206, 118, 'RIGHT NOW', springPop(local - 0.08, 0.2), {
    bg: ACCENT_RED,
    fg: '#FFFFFF',
    rot: -0.04,
    fontSize: 26,
  });
  drawHudPill(ctx, 'STAFF PARKING LOT', ACCENT_PINK);
  drawVignette(ctx, 0.16);
}

// ── BEAT 10 (17.20–18.96s): Glossy Blue Sedan Door Handle + Tori Reaching Hand ─
function renderBeat10(ctx: CanvasRenderingContext2D, t: number) {
  const local = t - 17.2;
  const latchAt = getSfxTime('s8b-latch', 18.65);
  const reach = easeOutCubic(clamp01(local / 1.36));
  const shake = getShake(t, latchAt, 7, 0.18);

  ctx.save();
  applySafeCamera(ctx, W * 0.5, H * 0.5, 1.0 + 0.08 * easeOutCubic(local / 1.76), shake.x, shake.y);

  // Sedan door panel + bright sky-blue glossy window
  ctx.fillStyle = '#589ED1';
  ctx.fillRect(-120, -80, W + 240, H + 160);
  ctx.fillStyle = '#B2E4FF';
  ctx.fillRect(-120, -80, W + 240, 266);
  ctx.fillStyle = 'rgba(255,255,255,0.52)';
  inkPoly(ctx, [[150, -80], [390, -80], [200, 186], [-20, 186]], 'rgba(255,255,255,0.5)', 0);
  inkPoly(ctx, [[470, -80], [540, -80], [350, 186], [280, 186]], 'rgba(255,255,255,0.5)', 0);

  ctx.fillStyle = '#252636';
  ctx.fillRect(-120, 174, W + 240, 32);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(-120, 174);
  ctx.lineTo(W + 120, 174);
  ctx.moveTo(-120, 206);
  ctx.lineTo(W + 120, 206);
  ctx.stroke();

  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.fillRect(-120, 232, 1110, 24);
  ctx.fillStyle = '#366F9C';
  ctx.fillRect(-120, 496, W + 240, 280);
  ctx.beginPath();
  ctx.moveTo(-120, 496);
  ctx.lineTo(W + 120, 496);
  ctx.moveTo(990, -80);
  ctx.lineTo(990, H + 80);
  ctx.stroke();

  // Door handle recess & chrome pull bar
  const hx = 792;
  const hy = 344;
  inkRect(ctx, hx - 122, hy - 58, 244, 116, '#2B4B6B', 7, 44);
  const pullY =
    t >= latchAt ? -7 * Math.sin((t - latchAt) * 44) * Math.max(0, 1 - (t - latchAt) / 0.3) : 0;
  inkRect(ctx, hx - 102, hy - 22 + pullY, 204, 44, '#F4F8FC', 7, 20);
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(hx - 82, hy - 14 + pullY, 164, 10, 5);
  ctx.fill();

  // Pulsing red alert ring on the handle
  const pulse = (t * 2.2) % 1;
  ctx.save();
  ctx.strokeStyle = ACCENT_RED;
  ctx.globalAlpha = 1 - pulse * 0.7;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(hx, hy, Math.max(12, 68 + pulse * 62), 0, TAU);
  ctx.stroke();
  ctx.restore();

  // Edge-anchored on-model Tori shoulder, yellow ruffled sleeve & reaching warm-skin hand!
  const wristX = 438 + reach * 242;
  const wristY = 408 - reach * 52;
  const shX = -120;
  const shY = 508;
  const angle = Math.atan2(wristY - shY, wristX - shX);
  const armLen = Math.hypot(wristX - shX, wristY - shY);

  ctx.fillStyle = TORI_DRESS;
  ctx.strokeStyle = TORI_INK;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.ellipse(-70, 560, 210, 260, 0.14, 0, TAU);
  ctx.fill();
  ctx.stroke();

  ctx.save();
  ctx.translate(shX, shY);
  ctx.rotate(angle);
  ctx.fillStyle = TORI_SKIN;
  ctx.strokeStyle = TORI_INK;
  ctx.lineWidth = 7;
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

  // Ruffled sleeve trim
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

  // Hand
  ctx.translate(armLen, 0);
  ctx.fillStyle = TORI_SKIN;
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
  ] as const) {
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

  drawVignette(ctx, 0.24, '#120C22');
}

// ── BEAT 11 (18.96–20.72s): Tight CU Shocked Momo + Lip-Sync + Ticking "10" Dial ─
function renderBeat11(ctx: CanvasRenderingContext2D, t: number) {
  const local = t - 18.96;
  const p = easeOutCubic(local / 1.76);
  const voiceAmp = sliceAudio.getVoiceAmplitudeAt(t);
  const mouthOpen = computeSixTricksLipSync(t <= 20.68, t, voiceAmp, 18.98);

  // High-tension sunset-peach / slate-blue radial speed-line backdrop (warm skin on Momo!)
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#5B4B8A');
  bg.addColorStop(0.6, '#7C62A4');
  bg.addColorStop(1, '#F2A382');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle comic speed lines radiating from Momo
  ctx.save();
  ctx.translate(454, 344);
  ctx.strokeStyle = 'rgba(255, 253, 247, 0.22)';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * TAU + Math.sin(t * 2.5) * 0.02;
    const r0 = 260 + (i % 3) * 40;
    const r1 = 860;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
    ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
    ctx.stroke();
  }
  ctx.restore();

  // Warm rim glow behind Momo's silhouette
  const glow = ctx.createRadialGradient(454, 310, 40, 454, 310, 310);
  glow.addColorStop(0, 'rgba(255, 232, 185, 0.45)');
  glow.addColorStop(1, 'rgba(255, 232, 185, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(454, 310, 310, 0, TAU);
  ctx.fill();

  drawClaudePuppet(ctx, 'momo', 462, 1244 + p * 6, {
    facing: 'front',
    expr: 'worried',
    pose: 'hand-on-chest',
    momoOutfit: 'strawberry',
    mouthOpen,
    pupilScale: 0.86,
    blink: blinkAt(t, 2.8, 0.4),
    lookX: 11,
    headTiltDeg: -1.8 + Math.sin(t * 7.5) * 0.6,
    scale: 0.88 + p * 0.05,
    time: t,
    shadow: false,
  });
  drawSweatDrop(ctx, 618, 224 + Math.sin(t * 4) * 3, 1.12);

  // Ticking gold "10" countdown dial
  const count = Math.max(8, 10 - Math.floor(local * 1.15));
  const tickScale = Math.max(0.88, easeOutBack(clamp01(((local * 1.15) % 1) / 0.25)));
  const frac = 1 - clamp01(local / 1.76) * 0.2;
  ctx.save();
  ctx.translate(1018, 326);
  ctx.scale(tickScale, tickScale);
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(8, 10, 118, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#FFFDF7';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(0, 0, 118, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = ACCENT_GOLD;
  ctx.lineWidth = 18;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, 0, 96, -Math.PI / 2, -Math.PI / 2 + TAU * Math.max(0.05, frac));
  ctx.stroke();
  ctx.fillStyle = ACCENT_RED;
  ctx.font = '900 108px "Bricolage Grotesque", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(count), 0, 6);
  ctx.restore();

  drawVignette(ctx, 0.2, '#1A1128');
}

// ── BEAT 12 (20.72–21.55s): Lunge zoom + rewind swirl into Room 108 ──────────
function renderBeat12(ctx: CanvasRenderingContext2D, t: number) {
  const assets = getSliceAssets();
  const local = t - 20.72;
  const p = clamp01(local / 0.83);
  const swirl = Math.max(0, (p - 0.26) / 0.74);

  ctx.save();
  applySafeCamera(ctx, 840 + p * 70, 480 - p * 20, 1.38 + p * 0.45);
  drawParkingLotWorld(ctx, assets.lotA0, t, {
    doorOpen: 0.48,
    toriX: 752,
    toriExpr: 'sweet',
    toriPose: 'hand-on-chest',
    coleX: 966,
    coleFacing: 'front',
    coleExpr: 'smirk',
    coleNoBlush: true,
    twilightTint: 0.45,
  });
  ctx.restore();

  if (swirl > 0.02) {
    ctx.save();
    ctx.translate(W * 0.5, H * 0.5);
    ctx.rotate(swirl * 4.4);
    ctx.strokeStyle = 'rgba(255, 253, 247, 0.86)';
    ctx.lineWidth = 10;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(10, 70 + i * 95 * swirl), i * 1.1, i * 1.1 + 1.9);
      ctx.stroke();
    }
    ctx.restore();
    ctx.fillStyle = `rgba(255, 241, 214, ${(swirl * 0.72).toFixed(3)})`;
    ctx.fillRect(0, 0, W, H);
  }
}

export function renderOpeningHook(ctx: CanvasRenderingContext2D, t: number) {
  if (t < 1.3) renderBeat1(ctx, t);
  else if (t < 2.95) renderBeat2(ctx, t);
  else if (t < 4.82) renderBeat3(ctx, t);
  else if (t < 6.2) renderBeat4(ctx, t);
  else if (t < 8.5) renderBeat5(ctx, t);
  else if (t < 10.6) renderBeat6(ctx, t);
  else if (t < 15.5) renderBeat7_8(ctx, t);
  else if (t < 17.2) renderBeat9(ctx, t);
  else if (t < 18.96) renderBeat10(ctx, t);
  else if (t < 20.72) renderBeat11(ctx, t);
  else renderBeat12(ctx, t);
}
