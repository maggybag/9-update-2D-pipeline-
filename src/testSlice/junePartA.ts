// STAGE 2 — Pure Vector + Real Rigged Puppets: Last June, Part A (42.25–66.15s global / 0.00–23.90s local)
// Uses Momo's EXACT official pipeline bedroom (assets.momoBedroomJune from drawBackground 'bedroom-desk')!
// Shot-for-shot Stage 2 build following Claude's approved Step 1 Blueprint:
//   - Real rigged animated puppet: drawClaudePuppet('momo', ..., { momoOutfit: 'pink-tee' })
//   - Warm healthy natural peach skin tone (#f2b083) preserved at all times (never pale/white/grey!)
//   - Exact Momo back-view hair & bows: long flowing wavy dark brown hair + crown gloss arcs + two sleek pointed
//     pastel-pink bows with long trailing notched vertical ribbon tails (NO round pigtails!)
//   - Tall high-school teen proportions & aligned ground plane on the blush wood floor (y = 694)

import { computeSixTricksLipSync, drawClaudePuppet } from './claudePuppets';
import { drawContactShadow, drawHorseDrawing, getSliceAssets } from './environments2d';
import { sliceAudio } from './sliceAudio';
import { C2, SLICE_H, SLICE_W } from './timeline';

const W = SLICE_W;
const H = SLICE_H;
const INK = '#18141E';
const MOMO_INK = '#3a1520';
const MOMO_SKIN = '#f2b083';
const MOMO_SKIN_SHADE = '#d99368';
const MOMO_HAIR = '#2e1519';
const MOMO_HAIR_SHINE = '#5b4247';
const MOMO_TEE = '#db96a8';
const MOMO_TEE_SHADE = '#c07b8d';
const MOMO_JEANS = '#6c94b8';
const MOMO_SHOE = '#f5a9c3';
const BOW_PINK = '#f5a9c3';
const BOW_SHADE = '#df87a6';
const ACCENT_GOLD = '#FFD23F';
const ACCENT_PINK = '#FF5C8D';
const ACCENT_RED = '#EF233C';
const ACCENT_TEAL = '#26B8A8';
const TAU = Math.PI * 2;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeInOutCubic = (x: number) => {
  const t = clamp01(x);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};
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

function getShake(local: number, trigger: number, amp = 10, dur = 0.22): { x: number; y: number } {
  const dt = local - trigger;
  if (dt < 0 || dt > dur) return { x: 0, y: 0 };
  const decay = 1 - dt / dur;
  return {
    x: Math.sin(dt * 195) * amp * decay,
    y: Math.cos(dt * 230) * amp * 0.65 * decay,
  };
}

function applySafeCamera(
  ctx: CanvasRenderingContext2D,
  focusX: number,
  focusY: number,
  zoom: number,
  rotDeg = 0,
  shakeX = 0,
  shakeY = 0
) {
  const rotMargin = Math.abs(rotDeg) > 0.05 ? 1.12 : 1.0;
  const margin = Math.max(Math.abs(shakeX), Math.abs(shakeY));
  const minZoom = Math.max(rotMargin, 1 + (margin * 2 + 8) / W);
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

function drawSticker(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  scale: number,
  opts: { bg?: string; fg?: string; rot?: number; fontSize?: number; padX?: number; padY?: number; border?: string } = {}
) {
  if (scale <= 0.02) return;
  const { bg = ACCENT_GOLD, fg = INK, rot = -0.04, fontSize = 26, padX = 20, padY = 10, border = INK } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scale, scale);
  ctx.font = `900 ${fontSize}px "Bricolage Grotesque", "Nunito", sans-serif`;
  const tw = ctx.measureText(text).width;
  const bw = tw + padX * 2;
  const bh = fontSize + padY * 2;
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(-bw / 2 + 5, -bh / 2 + 5, bw, bh, 12);
  ctx.fill();
  ctx.fillStyle = bg;
  ctx.strokeStyle = border;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.roundRect(-bw / 2, -bh / 2, bw, bh, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, 1);
  ctx.restore();
}

function drawSpeechBubble(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  lines: string[],
  scale: number,
  opts: { bg?: string; fg?: string; tailSide?: 'left' | 'right' | 'bottom-left'; fontSize?: number } = {}
) {
  if (scale <= 0.02) return;
  const { bg = '#FFFFFF', fg = INK, tailSide = 'left', fontSize = 24 } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.font = `800 ${fontSize}px "Nunito", system-ui, sans-serif`;
  const maxW = Math.max(...lines.map((l) => ctx.measureText(l).width));
  const bw = maxW + 40;
  const lh = fontSize + 8;
  const bh = lines.length * lh + 26;

  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(-bw / 2 + 6, -bh / 2 + 6, bw, bh, 20);
  ctx.fill();
  ctx.fillStyle = bg;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.roundRect(-bw / 2, -bh / 2, bw, bh, 20);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = bg;
  ctx.beginPath();
  if (tailSide === 'left') {
    ctx.moveTo(-bw / 2 + 4, 8);
    ctx.lineTo(-bw / 2 - 22, 24);
    ctx.lineTo(-bw / 2 + 18, 24);
  } else if (tailSide === 'right') {
    ctx.moveTo(bw / 2 - 4, 8);
    ctx.lineTo(bw / 2 + 22, 24);
    ctx.lineTo(bw / 2 - 18, 24);
  } else {
    ctx.moveTo(-bw / 2 + 34, bh / 2 - 4);
    ctx.lineTo(-bw / 2 + 12, bh / 2 + 24);
    ctx.lineTo(-bw / 2 + 62, bh / 2 - 4);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = bg;
  ctx.fillRect(-bw / 2 + 6, -bh / 2 + 6, bw - 12, bh - 12);

  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const startY = -((lines.length - 1) * lh) * 0.5 + 1;
  lines.forEach((line, i) => ctx.fillText(line, 0, startY + i * lh));
  ctx.restore();
}

function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, color = ACCENT_PINK) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 18);
  ctx.bezierCurveTo(-34, -4, -30, -32, -8, -22);
  ctx.quadraticCurveTo(0, -16, 0, -10);
  ctx.quadraticCurveTo(0, -16, 8, -22);
  ctx.bezierCurveTo(30, -32, 34, -4, 0, 18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.65)';
  ctx.beginPath();
  ctx.ellipse(-10, -12, 4.5, 8, -0.5, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function drawHudPill(ctx: CanvasRenderingContext2D, text: string, accent = ACCENT_TEAL) {
  ctx.save();
  ctx.font = '900 17px "Nunito", sans-serif';
  const tw = ctx.measureText(text).width;
  const pw = tw + 38;
  ctx.fillStyle = 'rgba(22, 16, 28, 0.88)';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.roundRect(26, 22, pw, 40, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.roundRect(32, 29, 7, 26, 4);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(text, 48, 43);
  ctx.restore();
}

function drawSunMotes(ctx: CanvasRenderingContext2D, t: number, count = 12) {
  ctx.save();
  ctx.fillStyle = '#FFF9DE';
  for (let i = 0; i < count; i++) {
    const seed = i * 197.3;
    const x = ((seed * 1.7 + t * (10 + (i % 4) * 3)) % (W + 40)) - 20;
    const y = ((seed * 0.9 - t * (7 + (i % 3) * 3)) % (H + 40) + H + 40) % (H + 40) - 20;
    ctx.globalAlpha = 0.28 * (0.45 + 0.55 * Math.sin(t * 2.2 + i));
    ctx.beginPath();
    ctx.arc(x, y, 2.2 + (i % 3) * 1.1, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

function drawCursorArrow(ctx: CanvasRenderingContext2D, x: number, y: number, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 32);
  ctx.lineTo(9, 24);
  ctx.lineTo(15, 38);
  ctx.lineTo(22, 34);
  ctx.lineTo(16, 20);
  ctx.lineTo(26, 20);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

// Reusable sleek pointed pastel-pink bow with LONG notched vertical ribbon tails (matches reference!)
function drawMomoBow(ctx: CanvasRenderingContext2D, bx: number, by: number, side: -1 | 1, scale = 1) {
  ctx.save();
  ctx.translate(bx, by);
  ctx.scale(scale, scale);
  ctx.strokeStyle = MOMO_INK;
  ctx.lineWidth = 4.6;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Long trailing notched ribbon tails
  ctx.fillStyle = BOW_PINK;
  ctx.beginPath();
  ctx.moveTo(-4, 6);
  ctx.quadraticCurveTo(side * 12, 66, side * 18, 138);
  ctx.lineTo(side * 4, 124);
  ctx.lineTo(side * -10, 140);
  ctx.quadraticCurveTo(side * -8, 68, 4, 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.save();
  ctx.strokeStyle = BOW_SHADE;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(side * 2, 16);
  ctx.quadraticCurveTo(side * 4, 68, side * 4, 118);
  ctx.stroke();
  ctx.restore();

  // Outer & inner pointed bow wings
  ctx.fillStyle = BOW_PINK;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(side * 32, -17);
  ctx.lineTo(side * 34, 15);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-side * 24, -13);
  ctx.lineTo(-side * 22, 11);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Center knot
  ctx.fillStyle = BOW_SHADE;
  ctx.beginPath();
  ctx.roundRect(-7.5, -7.5, 15, 15, 4.5);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

// ── Approved cute blue-teal cartoon Birdie avatar in round glasses (slightly sly eye!) ──
function drawBirdieAvatar(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.save();
  ctx.translate(cx, cy);
  const s = r / 68;
  ctx.scale(s, s);

  ctx.fillStyle = '#D9F5F0';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(0, 0, 68, 0, TAU);
  ctx.fill();
  ctx.stroke();

  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, 64, 0, TAU);
  ctx.clip();

  // Round teal body
  ctx.fillStyle = '#5BB4B8';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.ellipse(0, 32, 46, 48, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Lighter belly oval
  ctx.fillStyle = '#C9EFEA';
  ctx.beginPath();
  ctx.ellipse(0, 44, 30, 34, 0, 0, TAU);
  ctx.fill();

  // Cute wings
  ctx.fillStyle = '#4B9CA1';
  ctx.beginPath();
  ctx.ellipse(-40, 36, 12, 24, 0.35, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(40, 36, 12, 24, -0.35, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Little head tuft feathers
  ctx.fillStyle = '#5BB4B8';
  ctx.beginPath();
  ctx.moveTo(-10, -40);
  ctx.quadraticCurveTo(-4, -56, 4, -44);
  ctx.quadraticCurveTo(14, -58, 16, -38);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Round head
  ctx.beginPath();
  ctx.arc(0, -10, 38, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Round white glasses + frames (left friendly wide eye, right subtly sly half-lid!)
  for (const [ex, sly] of [
    [-16, false],
    [14, true],
  ] as const) {
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(ex, -10, 14, 0, TAU);
    ctx.fill();
    ctx.stroke();

    // Pupil
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(ex + 2, -8, 4.5, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(ex + 3.5, -9.8, 1.5, 0, TAU);
    ctx.fill();

    // Very subtle sly upper eyelid on right eye (matches approved Stage 1 avatar!)
    if (sly) {
      ctx.fillStyle = '#5BB4B8';
      ctx.beginPath();
      ctx.arc(ex, -10, 13, Math.PI * 1.05, Math.PI * 1.98);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(ex - 12, -13);
      ctx.lineTo(ex + 12, -10);
      ctx.stroke();
    }
  }
  // Glasses bridge + temple arm
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-2, -10);
  ctx.lineTo(0, -10);
  ctx.moveTo(-30, -11);
  ctx.lineTo(-37, -14);
  ctx.stroke();

  // Friendly orange beak
  ctx.fillStyle = '#F7A23B';
  ctx.beginPath();
  ctx.moveTo(-8, 2);
  ctx.quadraticCurveTo(0, -2, 8, 2);
  ctx.lineTo(0, 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();
  ctx.restore();
}

// ── Reusable foreground OTS back-view Momo (matches exact approved reference!) ──
function drawMomoBackOTS(ctx: CanvasRenderingContext2D, x: number, y: number, scale = 1, leanX = 0) {
  ctx.save();
  ctx.translate(x + leanX, y);
  ctx.scale(scale, scale);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Dusty pink short-sleeve tee torso (June Summer outfit!)
  ctx.strokeStyle = MOMO_INK;
  ctx.lineWidth = 6.2;
  ctx.fillStyle = MOMO_TEE;
  ctx.beginPath();
  ctx.moveTo(-108, 290);
  ctx.lineTo(-98, 108);
  ctx.quadraticCurveTo(-84, 68, 0, 62);
  ctx.quadraticCurveTo(84, 68, 102, 108);
  ctx.lineTo(118, 290);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = MOMO_TEE_SHADE;
  ctx.fillRect(40, 60, 86, 236);
  ctx.restore();
  ctx.stroke();

  // Right sleeve + slender warm arm reaching toward laptop trackpad
  ctx.fillStyle = MOMO_TEE;
  ctx.beginPath();
  ctx.moveTo(64, 96);
  ctx.lineTo(146, 176);
  ctx.lineTo(106, 212);
  ctx.lineTo(52, 160);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = MOMO_SKIN;
  ctx.beginPath();
  ctx.moveTo(118, 198);
  ctx.lineTo(192, 260);
  ctx.lineTo(166, 286);
  ctx.lineTo(96, 220);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Warm neck
  ctx.fillStyle = MOMO_SKIN;
  ctx.beginPath();
  ctx.roundRect(-28, 22, 56, 56, 16);
  ctx.fill();
  ctx.stroke();

  // Subtle right ear peeking as she looks slightly right at her laptop
  ctx.fillStyle = MOMO_SKIN;
  ctx.beginPath();
  ctx.ellipse(96, -84, 18, 26, 0.18, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Long flowing wavy dark chocolate brown hair (#2e1519) cascading down past shoulders
  ctx.fillStyle = MOMO_HAIR;
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  ctx.moveTo(-114, -108);
  ctx.bezierCurveTo(-118, -234, 118, -234, 112, -108);
  // Right edge sweeping forward gently to frame cheek/ear
  ctx.bezierCurveTo(118, -36, 134, 24, 118, 86);
  ctx.bezierCurveTo(112, 128, 128, 166, 118, 206);
  ctx.quadraticCurveTo(92, 198, 76, 170);
  ctx.quadraticCurveTo(48, 146, 22, 142);
  ctx.quadraticCurveTo(0, 126, -24, 146);
  ctx.quadraticCurveTo(-54, 176, -84, 214);
  ctx.quadraticCurveTo(-114, 242, -138, 232);
  ctx.bezierCurveTo(-148, 190, -132, 146, -138, 102);
  ctx.bezierCurveTo(-148, 36, -124, -36, -114, -108);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Glossy specular crown shine arcs (#5b4247 matching reference!)
  ctx.strokeStyle = MOMO_HAIR_SHINE;
  ctx.lineWidth = 9.5;
  ctx.beginPath();
  ctx.arc(0, -102, 82, -Math.PI * 0.8, -Math.PI * 0.56);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, -102, 82, -Math.PI * 0.42, -Math.PI * 0.2);
  ctx.stroke();

  // Interior wavy hair strands
  ctx.strokeStyle = '#4B2830';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-14, -130);
  ctx.quadraticCurveTo(-30, -30, -64, 72);
  ctx.moveTo(16, -110);
  ctx.quadraticCurveTo(24, -10, -4, 82);
  ctx.moveTo(-66, -70);
  ctx.quadraticCurveTo(-78, 22, -96, 134);
  ctx.stroke();

  // Two sleek pointed pastel-pink bows with LONG trailing notched vertical ribbon tails!
  drawMomoBow(ctx, -96, -120, -1, 0.96);
  drawMomoBow(ctx, 88, -118, 1, 0.96);

  ctx.restore();
}

// ── Real rigged seated side-right Momo at wooden desk inside Momo's official pipeline bedroom (Beat 2) ──
function drawBedroomDeskAndSeatedMomo(ctx: CanvasRenderingContext2D, floorY: number, t: number) {
  ctx.save();
  const puppetFootX = 528;
  const puppetScale = 0.34;
  // With seated hy = 852, chair seat top sits right beneath Momo's bent thighs:
  const seatTopY = floorY - (1300 - 892) * puppetScale; // ~555
  const deskX = 556;
  const deskTopY = floorY - 198; // ~496 (knees sit cleanly below apron; hands rest right on laptop!)

  // Ground contact shadows aligned on the exact same blush wood floor baseline (floorY = 694)
  drawContactShadow(ctx, puppetFootX - 6, floorY, 108, 14);
  drawContactShadow(ctx, deskX + 168, floorY, 198, 16);

  // Wooden chair back + seat + legs grounded flat on floorY
  const chairX = puppetFootX - 24;
  inkRect(ctx, chairX - 58, seatTopY - 134, 22, 144, '#B87C4C', 4.5, 6);
  inkRect(ctx, chairX - 58, seatTopY, 126, 20, '#CF915C', 4.5, 6);
  inkRect(ctx, chairX - 50, seatTopY + 18, 16, floorY - (seatTopY + 18), '#8E5A33', 4, 3);
  inkRect(ctx, chairX + 44, seatTopY + 18, 16, floorY - (seatTopY + 18), '#8E5A33', 4, 3);

  // Wooden desk back leg & under-panel drawn behind Momo's knees so depth reads naturally
  inkRect(ctx, deskX + 22, deskTopY + 24, 22, floorY - (deskTopY + 24), '#7B4C2A', 4.5, 4);
  inkRect(ctx, deskX + 294, deskTopY + 24, 22, floorY - (deskTopY + 24), '#8E5A33', 4.5, 4);

  // REAL RIGGED MOMO PUPPET (facing side-right, seated 90° legs, pink-tee June outfit, real eye/blush/hair/long bow!)
  drawClaudePuppet(ctx, 'momo', puppetFootX, floorY, {
    facing: 'side-right',
    momoOutfit: 'pink-tee',
    seated: true,
    expr: 'sweet',
    blink: blinkAt(t, 3.2, 0.4),
    lookX: 6,
    headTiltDeg: 1.5,
    scale: puppetScale,
    time: t,
    shadow: false,
  });

  // Desk apron + top slab resting above Momo's knees with laptop right beneath her reaching hands!
  inkRect(ctx, deskX + 12, deskTopY + 18, 314, 26, '#BA7D4B', 4.5, 4);
  inkRect(ctx, deskX - 8, deskTopY, 354, 22, '#DE9F68', 5, 6);

  // Closed A4 sketchbook resting on right side of desk
  inkRect(ctx, deskX + 214, deskTopY - 14, 110, 16, '#FFFDF7', 4, 4);
  ctx.fillStyle = '#F5A9C3';
  ctx.fillRect(deskX + 218, deskTopY - 12, 102, 6);

  // 14-inch silver laptop on desk positioned right under Momo's reaching hands with soft teal glow!
  ctx.save();
  ctx.translate(deskX + 86, deskTopY);
  const glow = ctx.createRadialGradient(40, -54, 10, 40, -54, 132);
  glow.addColorStop(0, 'rgba(130, 238, 226, 0.4)');
  glow.addColorStop(1, 'rgba(130, 238, 226, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(40, -54, 132, 0, TAU);
  ctx.fill();
  inkRect(ctx, -64, -12, 128, 12, '#BFCAD4', 4.5, 5);
  ctx.fillStyle = '#DCE4EC';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(42, -10);
  ctx.lineTo(80, -120);
  ctx.lineTo(94, -114);
  ctx.lineTo(56, -6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#92F2E6';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(46, -16);
  ctx.lineTo(80, -112);
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

// ── Reusable bold-outlined 14-inch silver laptop (OTS view Beats 3, 8, 9) ─────
function drawLaptopOTS(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  drawScreenContent: (sx: number, sy: number, sw: number, sh: number) => void
) {
  ctx.save();
  // Outer lid bevel
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(x - 4, y - 4, w + 18, h + 16, 18);
  ctx.fill();
  inkRect(ctx, x, y, w, h, '#DCE4EC', 5.5, 16);
  // Webcam dot
  ctx.fillStyle = '#2B313B';
  ctx.beginPath();
  ctx.arc(x + w * 0.5, y + 14, 4.5, 0, TAU);
  ctx.fill();

  // Inner screen clip
  const sx = x + 18;
  const sy = y + 26;
  const sw = w - 36;
  const sh = h - 44;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(sx, sy, sw, sh, 8);
  ctx.fillStyle = '#E8FAF8';
  ctx.fill();
  ctx.clip();
  drawScreenContent(sx, sy, sw, sh);
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(sx, sy, sw, sh, 8);
  ctx.stroke();

  // Silver keyboard base deck sweeping down-left
  ctx.fillStyle = '#C9D4DF';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.moveTo(x - 6, y + h);
  ctx.lineTo(x + w + 6, y + h);
  ctx.lineTo(x + w + 48, y + h + 74);
  ctx.lineTo(x - 86, y + h + 74);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Trackpad rectangle
  inkRect(ctx, x + w * 0.36, y + h + 42, 118, 24, '#B0BECC', 3.5, 5);
  // Simplified neat key rows
  ctx.fillStyle = '#3B4252';
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 10; col++) {
      ctx.fillRect(x - 10 + row * -10 + col * 42, y + h + 10 + row * 10, 32, 6);
    }
  }
  ctx.restore();
}

// ── Stylized bright vector New Zealand silhouette + animated pin drop ────────
function drawNewZealandMapPanel(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  scale: number,
  pinElapsed: number
) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(x + w * 0.5, y + h * 0.5);
  ctx.scale(scale, scale);
  ctx.translate(-w * 0.5, -h * 0.5);

  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(5, 5, w, h, 14);
  ctx.fill();
  inkRect(ctx, 0, 0, w, h, '#D7F2FC', 4, 14);

  ctx.strokeStyle = 'rgba(38, 130, 168, 0.22)';
  ctx.lineWidth = 2;
  for (let ly = 32; ly < h - 20; ly += 32) {
    ctx.beginPath();
    ctx.moveTo(10, ly);
    ctx.lineTo(w - 10, ly);
    ctx.stroke();
  }

  ctx.fillStyle = '#53C69D';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.lineJoin = 'round';
  // North Island
  ctx.beginPath();
  ctx.moveTo(w * 0.56, h * 0.16);
  ctx.quadraticCurveTo(w * 0.67, h * 0.24, w * 0.69, h * 0.36);
  ctx.quadraticCurveTo(w * 0.78, h * 0.38, w * 0.74, h * 0.48);
  ctx.quadraticCurveTo(w * 0.64, h * 0.55, w * 0.58, h * 0.52);
  ctx.quadraticCurveTo(w * 0.52, h * 0.42, w * 0.56, h * 0.32);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // South Island
  ctx.beginPath();
  ctx.moveTo(w * 0.48, h * 0.54);
  ctx.quadraticCurveTo(w * 0.56, h * 0.58, w * 0.5, h * 0.74);
  ctx.quadraticCurveTo(w * 0.4, h * 0.88, w * 0.28, h * 0.84);
  ctx.quadraticCurveTo(w * 0.26, h * 0.72, w * 0.36, h * 0.6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#1D3557';
  ctx.font = '900 15px "Bricolage Grotesque", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('NEW ZEALAND', w * 0.5, h - 12);

  if (pinElapsed > 0) {
    const drop = easeOutBack(clamp01(pinElapsed / 0.28));
    const px = w * 0.64;
    const py = h * 0.38 - (1 - drop) * 56;
    const rip = clamp01(pinElapsed / 0.6);
    ctx.strokeStyle = ACCENT_RED;
    ctx.lineWidth = 3;
    ctx.globalAlpha = (1 - rip) * 0.85;
    ctx.beginPath();
    ctx.ellipse(px, h * 0.39, 8 + rip * 24, 4 + rip * 10, 0, 0, TAU);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = ACCENT_RED;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.bezierCurveTo(px - 16, py - 22, px - 16, py - 42, px, py - 42);
    ctx.bezierCurveTo(px + 16, py - 42, px + 16, py - 22, px, py);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(px, py - 27, 6, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

// ── Main Stage 2 Pure Vector + Rigged Puppet Renderer (Last June, Part A: 42.25–66.15s) ──
export function renderJunePartA(ctx: CanvasRenderingContext2D, globalT: number) {
  const assets = getSliceAssets();
  const local = Math.max(0, globalT - C2);
  // Lock lip-sync strictly to the real decoded Clip 2 WAV envelope when loaded!
  const voiceAmp = sliceAudio.hasClip(1) ? sliceAudio.getVoiceAmplitudeAt(globalT) : -1;

  // Beat 1 (0.00–1.10s): "Okay. Back up." — Rigged Momo MCU in her EXACT pipeline bedroom!
  if (local < 1.1) {
    const p = easeOutCubic(local / 1.1);
    const mouthOpen = computeSixTricksLipSync(local < 0.78, globalT, voiceAmp, C2);

    ctx.save();
    applySafeCamera(ctx, 640, 340, 1.18 - p * 0.14);
    ctx.save();
    applySafeCamera(ctx, 640, 290, 1.48);
    ctx.drawImage(assets.momoBedroomJune, 0, 0, W, H);
    ctx.restore();

    // Real rigged Momo (pink-tee June outfit, warm peach skin, wave/palm up!)
    drawClaudePuppet(ctx, 'momo', 640, 1110, {
      facing: 'front',
      momoOutfit: 'pink-tee',
      expr: 'sweet',
      pose: 'wave',
      mouthOpen,
      headTiltDeg: Math.sin(globalT * 2.8) * 2.4,
      blink: blinkAt(globalT, 3.0, 0.3),
      lookX: 0,
      scale: 0.84,
      time: globalT,
      shadow: false,
    });
    ctx.restore();

    // Playful rewind swirl arcs
    ctx.save();
    ctx.translate(640, 360);
    ctx.rotate(-local * 5.2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.76)';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, 300 + p * 70, 0.2, 1.25);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 300 + p * 70, Math.PI + 0.2, Math.PI + 1.25);
    ctx.stroke();
    ctx.restore();

    drawSticker(ctx, 214, 118, '◄◄ LAST JUNE', springPop(local - 0.08, 0.22), {
      bg: ACCENT_GOLD,
      fg: INK,
      rot: -0.05,
      fontSize: 30,
    });
    drawSunMotes(ctx, globalT, 10);
  }
  // Beat 2 (1.10–3.50s): "Last June, I joined an online art group," — Wide-medium inside Momo's EXACT pipeline bedroom!
  else if (local < 3.5) {
    const bl = local - 1.1;
    const p = easeOutCubic(bl / 2.4);

    ctx.save();
    applySafeCamera(ctx, 636 + p * 18, 434 - p * 6, 1.62 + p * 0.1);
    // Official pipeline bedroom-desk background (lavender/pink walls, fairy lights, bed, window, bookshelf, rainbow rug!)
    ctx.drawImage(assets.momoBedroomJune, 0, 0, W, H);
    // Grounded wooden chair, desk, laptop, sketchbook & tall teen Momo seated facing right!
    drawBedroomDeskAndSeatedMomo(ctx, 694, globalT);
    ctx.restore();

    // Floating "ART CLUB ONLINE" window card with thumbnail tiles
    const wp = springPop(local - 1.15, 0.26);
    if (wp > 0.02) {
      ctx.save();
      ctx.translate(966, 206);
      ctx.scale(wp, wp);
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.roundRect(-174, -104, 360, 220, 18);
      ctx.fill();
      inkRect(ctx, -180, -110, 360, 220, '#FFFFFF', 4.5, 18);
      ctx.fillStyle = ACCENT_TEAL;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.roundRect(-180, -110, 360, 48, [16, 16, 0, 0]);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 20px "Bricolage Grotesque", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('ART CLUB ONLINE', 0, -85);

      const tiles = [
        { x: -158, y: -44, c: '#FFE4A3', d: '#FFB703' },
        { x: -50, y: -44, c: '#B8E4FF', d: '#FFFFFF' },
        { x: 58, y: -44, c: '#FFC6D8', d: ACCENT_PINK },
      ];
      for (const tile of tiles) {
        inkRect(ctx, tile.x, tile.y, 96, 128, tile.c, 3.5, 10);
        ctx.fillStyle = tile.d;
        ctx.strokeStyle = INK;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(tile.x + 48, tile.y + 52, 22, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(24,20,30,0.18)';
        ctx.fillRect(tile.x + 14, tile.y + 92, 68, 8);
        ctx.fillRect(tile.x + 14, tile.y + 106, 44, 8);
      }
      ctx.restore();
    }
    drawSunMotes(ctx, globalT, 12);
  }
  // Beat 3 (3.50–5.75s): "the kind where you post a drawing" — OTS Momo + vector laptop upload panel + cursor
  else if (local < 5.75) {
    const bl = local - 3.5;
    const p = easeInOutCubic(bl / 2.25);

    ctx.save();
    applySafeCamera(ctx, 640 + p * 44, 360, 1.02 + p * 0.08);
    // Zoomed official pipeline bedroom behind desk
    ctx.save();
    applySafeCamera(ctx, 680, 290, 1.46);
    ctx.drawImage(assets.momoBedroomJune, 0, 0, W, H);
    ctx.restore();
    // Wooden desk surface
    inkRect(ctx, -40, 560, W + 80, 200, '#DE9F68', 5.5);
    inkRect(ctx, -40, 594, W + 80, 180, '#BA7D4B', 0);

    // Vector 14-inch silver laptop displaying upload drop zone + cursor
    drawLaptopOTS(ctx, 520, 184, 586, 376, (sx, sy, sw, sh) => {
      const cp = easeOutCubic(clamp01(bl / 1.1));
      ctx.fillStyle = '#F7FBFF';
      ctx.fillRect(sx, sy, sw, sh);
      // Dashed drop zone
      ctx.strokeStyle = ACCENT_TEAL;
      ctx.lineWidth = 4.5;
      ctx.setLineDash([12, 8]);
      ctx.beginPath();
      ctx.roundRect(sx + 48, sy + 36, sw - 96, sh - 148, 14);
      ctx.stroke();
      ctx.setLineDash([]);
      // Drifting mini art tiles
      const drift = Math.sin(bl * 3.8) * 7;
      ctx.save();
      ctx.translate(sx + sw * 0.34, sy + 118 + drift);
      ctx.rotate(-0.14);
      inkRect(ctx, -42, -46, 84, 92, '#FFE4A3', 3.5, 10);
      ctx.restore();
      ctx.save();
      ctx.translate(sx + sw * 0.64, sy + 122 - drift);
      ctx.rotate(0.11);
      inkRect(ctx, -42, -46, 84, 92, '#FFD0E0', 3.5, 10);
      ctx.restore();
      // UPLOAD button
      inkRect(ctx, sx + sw * 0.5 - 120, sy + sh - 86, 240, 56, ACCENT_TEAL, 4, 12);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 24px "Bricolage Grotesque", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('▲ UPLOAD ART', sx + sw * 0.5, sy + sh - 57);
      // Animated cursor arrow
      drawCursorArrow(ctx, sx + 120 + cp * 165, sy + 170 + cp * 76, 1.16);
    });

    // Foreground on-model OTS Momo back view (exact reference wavy hair + long notched pink bows!)
    drawMomoBackOTS(ctx, 260, 444, 1.24);
    ctx.restore();

    if (local >= 5.65) {
      drawSpeechBubble(ctx, 248, 260, ['SO CUTE!!'], springPop(local - 5.65, 0.14), {
        bg: '#FFF4F7',
        fg: '#D6286B',
        tailSide: 'right',
        fontSize: 28,
      });
    }
  }
  // Beat 4 (5.75–8.40s): "and strangers are either really nice or really honest." — Split pastel + rigged Momo!
  else if (local < 8.4) {
    const bl = local - 5.75;
    const tilt = Math.sin(bl * 2.8) * 1.6;
    const mouthOpen = computeSixTricksLipSync(local < 8.05, globalT, voiceAmp, C2 + 5.75);

    ctx.save();
    applySafeCamera(ctx, 640, 356, 1.04 + (bl / 2.65) * 0.05, tilt);
    // Warm pink / cool mint pastel split background (bright, glossy, high readability!)
    ctx.fillStyle = '#FFC6D0';
    ctx.fillRect(-100, -100, W * 0.5 + 100, H + 200);
    ctx.fillStyle = '#BFEFE0';
    ctx.fillRect(W * 0.5, -100, W * 0.5 + 100, H + 200);
    // Subtle translucent texture overlay from Momo's bedroom walls
    ctx.save();
    ctx.globalAlpha = 0.14;
    ctx.drawImage(assets.momoBedroomJune, 0, 0, W, H);
    ctx.restore();

    drawClaudePuppet(ctx, 'momo', 640, 1140, {
      facing: 'front',
      momoOutfit: 'pink-tee',
      expr: bl > 0.6 ? 'worried' : 'sweet',
      pose: 'hand-on-chest',
      mouthOpen,
      lookX: bl > 0.55 ? 8 : -7,
      headTiltDeg: bl > 0.55 ? 3.5 : -2.5,
      blink: blinkAt(globalT, 3.1, 0.2),
      scale: 0.88,
      time: globalT,
      shadow: false,
    });
    ctx.restore();

    drawSpeechBubble(ctx, 250, 266, ['SO CUTE!!'], springPop(local - 5.65, 0.2), {
      bg: '#FFF4F7',
      fg: '#D6286B',
      tailSide: 'right',
      fontSize: 30,
    });
    drawSpeechBubble(ctx, 1028, 300, ['the legs', 'are wrong.'], springPop(bl - 0.55, 0.22), {
      bg: '#E8FFF7',
      fg: '#0E5A4C',
      tailSide: 'left',
      fontSize: 27,
    });
  }
  // Beat 5 (8.40–9.75s): "I posted a horse." — OTS Momo + sad-couch horse posted + POSTED! stamp
  else if (local < 9.75) {
    const bl = local - 8.4;
    const p = easeOutCubic(bl / 0.45);

    ctx.save();
    applySafeCamera(ctx, 700, 356, 1.02 + p * 0.14);
    ctx.save();
    applySafeCamera(ctx, 680, 290, 1.46);
    ctx.drawImage(assets.momoBedroomJune, 0, 0, W, H);
    ctx.restore();
    inkRect(ctx, -40, 560, W + 80, 200, '#DE9F68', 5.5);

    drawLaptopOTS(ctx, 520, 184, 586, 376, (sx, sy, sw, sh) => {
      ctx.fillStyle = '#FFFDF9';
      ctx.fillRect(sx, sy, sw, sh);
      drawHorseDrawing(ctx, sx + sw * 0.5, sy + sh * 0.5 + 8, 1.04);
    });
    drawMomoBackOTS(ctx, 254, 446, 1.24);
    ctx.restore();

    drawSticker(ctx, 984, 146, 'POSTED!', springPop(local - 8.45, 0.2), {
      bg: ACCENT_TEAL,
      fg: '#FFFFFF',
      rot: 0.08,
      fontSize: 34,
    });
  }
  // Beat 6 (9.75–12.75s): "It looked like a sad couch with legs." — Impact shake + sketchbook close-up + SAD COUCH stamp
  else if (local < 12.75) {
    const bl = local - 9.75;
    const shake = getShake(local, 10.1, 13, 0.24);

    ctx.save();
    applySafeCamera(ctx, 700, 356, 1.06 + clamp01(bl / 3.0) * 0.06, -1.2, shake.x, shake.y);
    ctx.save();
    applySafeCamera(ctx, 680, 300, 1.38);
    ctx.drawImage(assets.momoBedroomJune, 0, 0, W, H);
    ctx.restore();
    ctx.fillStyle = 'rgba(255, 240, 220, 0.22)';
    ctx.fillRect(-60, -60, W + 120, H + 120);

    // Big crisp open sketchbook showing the hilarious sad-couch horse held right in front of Momo!
    drawHorseDrawing(ctx, 812, 360, 1.46);
    drawMomoBackOTS(ctx, 232, 466, 1.34);
    ctx.restore();

    if (local >= 10.1) {
      const sp = springPop(local - 10.1, 0.2);
      ctx.save();
      ctx.strokeStyle = ACCENT_RED;
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(956, 560);
      ctx.quadraticCurveTo(912, 512, 854, 444);
      ctx.stroke();
      ctx.fillStyle = ACCENT_RED;
      ctx.beginPath();
      ctx.moveTo(836, 424);
      ctx.lineTo(878, 434);
      ctx.lineTo(852, 468);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      drawSticker(ctx, 976, 594, 'SAD COUCH', sp, {
        bg: ACCENT_RED,
        fg: '#FFFFFF',
        rot: -0.06,
        fontSize: 36,
        border: '#FFFFFF',
      });
    }
  }
  // Beat 7 (12.75–16.65s): "One person commented, 'I love him. He's been through so much.'" — Rigged Momo laughing!
  else if (local < 16.65) {
    const bl = local - 12.75;
    const p = easeOutCubic(bl / 3.9);
    const mouthOpen = computeSixTricksLipSync(local < 16.05, globalT, voiceAmp, C2 + 12.75);

    ctx.save();
    applySafeCamera(ctx, 640 + p * 26, 350, 1.02 + p * 0.07);
    ctx.save();
    applySafeCamera(ctx, 640, 286, 1.48);
    ctx.drawImage(assets.momoBedroomJune, 0, 0, W, H);
    ctx.restore();

    // Subtle soft teal laptop glow in lower-right air (keeps Momo's skin warm & healthy!)
    const g = ctx.createRadialGradient(920, 560, 20, 920, 560, 320);
    g.addColorStop(0, 'rgba(130, 238, 226, 0.3)');
    g.addColorStop(1, 'rgba(130, 238, 226, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(540, 220, 760, 520);

    // Real rigged Momo on the left facing slightly right, laughing warmly!
    drawClaudePuppet(ctx, 'momo', 356, 1104, {
      facing: 'front',
      momoOutfit: 'pink-tee',
      expr: local >= 14.0 ? 'laugh' : 'sweet',
      pose: 'hand-on-chest',
      mouthOpen,
      lookX: 11,
      headTiltDeg: Math.sin(globalT * 2.5) * 2.2,
      blink: blinkAt(globalT, 3.2, 0.5),
      scale: 0.82,
      time: globalT,
      shadow: false,
    });
    ctx.restore();

    // Notification dot at 12.80s
    if (local >= 12.8) {
      const np = springPop(local - 12.8, 0.18);
      ctx.save();
      ctx.translate(770, 152);
      ctx.scale(np, np);
      ctx.fillStyle = ACCENT_RED;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 22px "Bricolage Grotesque", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('1', 0, 1);
      ctx.restore();
    }

    if (local >= 14.0) {
      drawSpeechBubble(
        ctx,
        960,
        248,
        ['“I love him.', 'He’s been through', 'so much.”'],
        springPop(local - 14.0, 0.24),
        { bg: '#FFFFFF', fg: INK, tailSide: 'bottom-left', fontSize: 27 }
      );
    }

    if (local >= 14.3) {
      const hp = springPop(local - 14.3, 0.22);
      const bob = Math.sin((local - 14.3) * 6.5) * 4;
      drawHeart(ctx, 1142, 134 + bob, hp * 1.15);
    }
    drawSunMotes(ctx, globalT, 10);
  }
  // Beat 8 (16.65–20.85s) & Beat 9 (20.85–23.90s): Birdie Avatar + New Zealand Map Pin Drop!
  else {
    const inBeat9 = local >= 20.85;
    const zoomP = easeOutCubic(clamp01((local - 18.15) / 1.0));
    const panP = inBeat9 ? easeInOutCubic(clamp01((local - 20.85) / 1.0)) : 0;

    ctx.save();
    applySafeCamera(ctx, 690 + zoomP * 92 + panP * 48, 344 - zoomP * 10, 1.02 + zoomP * 0.2 - panP * 0.08);
    ctx.save();
    applySafeCamera(ctx, 660, 290, 1.46);
    ctx.drawImage(assets.momoBedroomJune, 0, 0, W, H);
    ctx.restore();
    inkRect(ctx, -40, 560, W + 80, 200, '#DE9F68', 5.5);

    drawLaptopOTS(ctx, 514, 174, 608, 386, (sx, sy, sw, sh) => {
      // Bright clean blank white-and-pale-blue profile card on screen
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(sx, sy, sw, sh);
      ctx.fillStyle = '#D5EEFA';
      ctx.fillRect(sx, sy, sw, 36);
      // Empty pale-blue right info panel
      inkRect(ctx, sx + sw * 0.45, sy + 50, sw * 0.51, sh - 66, '#DCEFF7', 3.5, 12);
      // Cute circular cartoon bird in round glasses (friendly smile, very slightly sly eye!)
      drawBirdieAvatar(ctx, sx + sw * 0.225, sy + sh * 0.54, 96);

      if (!inBeat9 && local >= 16.75) {
        drawSticker(ctx, sx + sw * 0.225, sy + sh * 0.86, 'BIRDIE', springPop(local - 16.75, 0.22), {
          bg: '#1E88A8',
          fg: '#FFFFFF',
          rot: -0.04,
          fontSize: 24,
          border: '#FFFFFF',
        });
      }

      if (inBeat9) {
        if (local >= 20.85) {
          drawSticker(ctx, sx + sw * 0.705, sy + 88, 'AGE: 20', springPop(local - 20.85, 0.2), {
            bg: ACCENT_GOLD,
            fg: INK,
            rot: -0.02,
            fontSize: 20,
          });
        }
        if (local >= 21.5) {
          drawSticker(ctx, sx + sw * 0.705, sy + 140, 'ART STUDENT', springPop(local - 21.5, 0.2), {
            bg: '#FFFFFF',
            fg: '#1D3557',
            rot: 0.02,
            fontSize: 18,
          });
        }
        if (local >= 21.9) {
          drawNewZealandMapPanel(
            ctx,
            sx + sw * 0.49,
            sy + 170,
            234,
            162,
            springPop(local - 21.9, 0.24),
            local - 22.1
          );
        }
      }
    });

    // Foreground on-model OTS Momo back view (exact reference wavy hair + long notched pink bows!)
    drawMomoBackOTS(ctx, 250, 446, 1.24, inBeat9 ? 16 * panP : 0);
    ctx.restore();

    // Clean circular teal wipe transition into Part B at 23.60–23.90s
    if (local >= 23.6) {
      const wp = easeInOutCubic((local - 23.6) / 0.3);
      ctx.save();
      ctx.fillStyle = ACCENT_TEAL;
      ctx.beginPath();
      ctx.arc(1038, 390, wp * 1380, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
  }

  drawHudPill(ctx, 'LAST JUNE · ONLINE ART GROUP', ACCENT_TEAL);
}
