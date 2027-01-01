// STAGE 2 — Pure Bold-Outlined Glossy Loud House 2D Vector + Real Rigged Puppets:
// Section 2, Part A — "Chips & Silence" (0.00–27.70s of Ms_Cole_audio_4_1dc1df37.wav)
// Recreates the approved high-energy Stage 1 cut beat-for-beat using:
//   - Official Momo bedroom plate (assets.momoBedroomJune)
//   - Real rigged Momo ('pink-tee' night, 'lavender-star' next day)
//   - Real rigged Tori ('coral-pj' night split, 'mint-plum' next day)
//   - Single-bed sunny Tori bedroom floor + sunflower rug (zero duplicate beds!)
//   - Pure vector Birdie & Coach Birdie, globe + USA->NZ arc, toolbox/Xmas NO-slams,
//     Game Plan checklist, sunny sidewalk chip-bag run, and exact 2-hand chip arms!

import { drawClaudePuppet, type PuppetId } from './claudePuppets';
import { getSliceAssets } from './environments2d';
import { S2A_CAPTIONS, S2A_DURATION } from './s2aAnimatic';
import { SLICE_H, SLICE_W } from './timeline';

const W = SLICE_W;
const H = SLICE_H;
const INK = '#18141E';
const MOMO_INK = '#3a1520';
const TORI_INK = '#4a1830';
const MOMO_SKIN = '#f2b083';
const MOMO_LAV = '#c8a8ea';
const TORI_SKIN = '#f8bb9c';
const TORI_MINT = '#8fe0bd';

const ACCENT_GOLD = '#FFD23F';
const ACCENT_PINK = '#FF5C8D';
const ACCENT_TEAL = '#26B8A8';
const ACCENT_BLUE = '#38BDF8';
const ACCENT_RED = '#EF233C';
const ACCENT_GREEN = '#22C55E';
const TAU = Math.PI * 2;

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
  const edge = period - 0.14;
  return m < edge ? 0 : Math.sin(((m - edge) / 0.14) * Math.PI);
}

function getShake(local: number, trigger: number, amp = 8, dur = 0.2): { x: number; y: number } {
  const dt = local - trigger;
  if (dt < 0 || dt > dur) return { x: 0, y: 0 };
  const decay = 1 - dt / dur;
  return {
    x: Math.sin(dt * 210) * amp * decay,
    y: Math.cos(dt * 240) * amp * 0.65 * decay,
  };
}

function applyCamera(
  ctx: CanvasRenderingContext2D,
  focusX: number,
  focusY: number,
  zoom: number,
  rotDeg = 0,
  shakeX = 0,
  shakeY = 0
) {
  const rotMargin = Math.abs(rotDeg) > 0.05 ? 1.1 : 1.0;
  const shakeMargin = Math.max(Math.abs(shakeX), Math.abs(shakeY));
  const z = Math.max(rotMargin, 1 + (shakeMargin * 2 + 8) / W, zoom);
  ctx.translate(W * 0.5 + shakeX, H * 0.5 + shakeY);
  if (rotDeg) ctx.rotate((rotDeg * Math.PI) / 180);
  const maxOx = Math.max(0, ((W * z - W) * 0.5) / z);
  const maxOy = Math.max(0, ((H * z - H) * 0.5) / z);
  const fx = W * 0.5 + Math.max(-maxOx, Math.min(maxOx, focusX - W * 0.5));
  const fy = H * 0.5 + Math.max(-maxOy, Math.min(maxOy, focusY - H * 0.5));
  ctx.scale(z, z);
  ctx.translate(-fx, -fy);
}

// Execute drawing inside a puppet's exact 756x1344 local coordinate space
function withPuppetSpace(
  ctx: CanvasRenderingContext2D,
  id: PuppetId,
  footX: number,
  footY: number,
  scale: number,
  fn: () => void
) {
  const pFootY = id === 'momo' ? 1300 : 1304;
  ctx.save();
  ctx.translate(footX, footY);
  ctx.scale(scale, scale);
  ctx.translate(-378, -pFootY);
  fn();
  ctx.restore();
}

function drawCapsule(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  thickness: number,
  fill: string,
  ink: string,
  inkW = 6
) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = ink;
  ctx.lineWidth = thickness + inkW * 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.strokeStyle = fill;
  ctx.lineWidth = thickness;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

// Cute mitten-hand gripping a bag or resting cleanly
function drawHand(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, fill: string, ink: string) {
  ctx.save();
  ctx.fillStyle = fill;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  ctx.ellipse(x, y, r, r * 0.88, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawChipBag(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  variant: 'red' | 'orange',
  opts: { rot?: number; opened?: boolean; crumpled?: boolean } = {}
) {
  const { rot = 0, opened = false, crumpled = false } = opts;
  const main = variant === 'red' ? '#EF3B4A' : '#FF8A2B';
  const dark = variant === 'red' ? '#C92434' : '#DB6310';
  const badge = variant === 'red' ? '#FFE14D' : '#FFF3B0';

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.scale(scale, scale);

  if (crumpled) {
    ctx.fillStyle = main;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4.5;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-48, -12);
    ctx.lineTo(-32, -26);
    ctx.lineTo(-6, -18);
    ctx.lineTo(24, -28);
    ctx.lineTo(50, -10);
    ctx.lineTo(44, 16);
    ctx.lineTo(14, 24);
    ctx.lineTo(-18, 18);
    ctx.lineTo(-46, 20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = dark;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(-26, -8);
    ctx.lineTo(-4, 6);
    ctx.lineTo(26, -10);
    ctx.moveTo(4, 6);
    ctx.lineTo(20, 16);
    ctx.stroke();
    ctx.restore();
    return;
  }

  // Bag body
  ctx.fillStyle = main;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  if (opened) {
    ctx.moveTo(-44, -46);
    ctx.lineTo(-22, -32);
    ctx.lineTo(0, -44);
    ctx.lineTo(22, -30);
    ctx.lineTo(44, -44);
  } else {
    ctx.moveTo(-44, -64);
    ctx.quadraticCurveTo(0, -56, 44, -64);
  }
  ctx.quadraticCurveTo(50, 0, 42, 64);
  ctx.quadraticCurveTo(0, 56, -42, 64);
  ctx.quadraticCurveTo(-50, 0, -44, opened ? -46 : -64);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Golden chips peeking out if opened
  if (opened) {
    ctx.fillStyle = '#FFD24C';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.2;
    for (const [ox, oy, rx] of [
      [-16, -46, -0.3],
      [6, -50, 0.2],
      [22, -42, 0.45],
    ] as const) {
      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(rx);
      ctx.beginPath();
      ctx.ellipse(0, 0, 16, 11, 0, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  // Zigzag crimped seams
  ctx.fillStyle = dark;
  ctx.beginPath();
  ctx.roundRect(-42, 46, 84, 15, 4);
  ctx.fill();
  ctx.stroke();
  if (!opened) {
    ctx.beginPath();
    ctx.roundRect(-44, -63, 88, 15, 4);
    ctx.fill();
    ctx.stroke();
  }

  // Center glossy badge + crisp chip icon
  ctx.fillStyle = badge;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(0, -2, 31, 22, -0.08, 0, TAU);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#F7C242';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.ellipse(0, -2, 16, 10, 0.18, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Gloss shine stripe
  ctx.fillStyle = 'rgba(255,255,255,0.34)';
  ctx.beginPath();
  ctx.roundRect(-34, -38, 10, 72, 5);
  ctx.fill();

  ctx.restore();
}

function drawGoldenChip(ctx: CanvasRenderingContext2D, x: number, y: number, r = 16, rot = 0.2) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = '#FFD65A';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.ellipse(0, 0, r, r * 0.68, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#E8A825';
  ctx.beginPath();
  ctx.arc(-4, -2, 2.1, 0, TAU);
  ctx.arc(5, 2, 1.8, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function drawBirdieAvatar(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, scale = 1) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale((r / 54) * scale, (r / 54) * scale);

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

function drawCoachBirdie(ctx: CanvasRenderingContext2D, cx: number, cy: number, t: number, scale = 1) {
  const bob = Math.sin(t * 5.2) * 8;
  ctx.save();
  ctx.translate(cx, cy + bob);
  ctx.scale(scale, scale);

  // Cute orange feet
  ctx.fillStyle = '#F4A246';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.lineJoin = 'round';
  for (const fx of [-58, 58]) {
    ctx.beginPath();
    ctx.ellipse(fx, 188, 36, 16, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
  }

  // Right wing holding wooden clipboard
  ctx.save();
  ctx.translate(-142, 46);
  ctx.rotate(-0.18 + Math.sin(t * 4) * 0.04);
  ctx.fillStyle = '#4B90B0';
  ctx.beginPath();
  ctx.ellipse(0, 0, 48, 86, -0.35, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Left wing giving cheerful thumbs-up!
  ctx.save();
  ctx.translate(148, 36);
  ctx.rotate(0.22 + Math.sin(t * 5.2) * 0.06);
  ctx.fillStyle = '#5BA4C4';
  ctx.beginPath();
  ctx.ellipse(0, 14, 48, 82, 0.35, 0, TAU);
  ctx.fill();
  ctx.stroke();
  // Thumb feather
  ctx.fillStyle = '#68B4D4';
  ctx.beginPath();
  ctx.ellipse(26, -56, 16, 30, 0.12, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Round plump body
  ctx.fillStyle = '#5BA4C4';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.ellipse(0, 62, 138, 128, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Cream belly
  ctx.fillStyle = '#FBF6EB';
  ctx.beginPath();
  ctx.ellipse(0, 92, 92, 86, 0, 0, TAU);
  ctx.fill();

  // Tuft feathers
  ctx.fillStyle = '#4B90B0';
  ctx.beginPath();
  ctx.moveTo(-24, -158);
  ctx.lineTo(-4, -212);
  ctx.lineTo(14, -166);
  ctx.lineTo(36, -198);
  ctx.lineTo(34, -154);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Head
  ctx.fillStyle = '#68B4D4';
  ctx.beginPath();
  ctx.arc(0, -64, 108, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Gloss shine arc
  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(-10, -66, 86, Math.PI * 1.15, Math.PI * 1.48);
  ctx.stroke();

  // Cute coral coach whistle lanyard
  ctx.strokeStyle = ACCENT_RED;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(-42, 34);
  ctx.quadraticCurveTo(0, 110, 42, 34);
  ctx.stroke();
  ctx.fillStyle = '#E5E7EB';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(-14, 62, 28, 18, 6);
  ctx.fill();
  ctx.stroke();

  // Cheerful rosy cheeks
  ctx.fillStyle = 'rgba(255,140,165,0.55)';
  ctx.beginPath();
  ctx.ellipse(-66, -42, 18, 10, 0, 0, TAU);
  ctx.ellipse(66, -42, 18, 10, 0, 0, TAU);
  ctx.fill();

  // Big bright beak
  ctx.fillStyle = '#F4A246';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-26, -50);
  ctx.lineTo(26, -50);
  ctx.lineTo(0, -8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Winking & bright eyes with oversized round glasses!
  const isWink = Math.sin(t * 2.2) > 0.65;
  ctx.fillStyle = '#FFFFFF';
  for (const ex of [-40, 40]) {
    ctx.beginPath();
    ctx.arc(ex, -78, 30, 0, TAU);
    ctx.fill();
  }
  // Left eye
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(-40, -78, 11, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-44, -82, 4, 0, TAU);
  ctx.fill();
  // Right eye (playful wink!)
  if (isWink) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(40, -74, 13, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else {
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(40, -78, 11, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(36, -82, 4, 0, TAU);
    ctx.fill();
  }

  // Round glasses frame
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8.5;
  ctx.beginPath();
  ctx.arc(-40, -78, 34, 0, TAU);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(40, -78, 34, 0, TAU);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-6, -78);
  ctx.lineTo(6, -78);
  ctx.stroke();

  // Clipboard held neatly in left wing
  ctx.save();
  ctx.translate(-174, 48);
  ctx.rotate(-0.14);
  ctx.fillStyle = '#C98E5B';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(-52, -72, 104, 144, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFFDF7';
  ctx.beginPath();
  ctx.roundRect(-42, -52, 84, 112, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#9CA3AF';
  ctx.beginPath();
  ctx.roundRect(-22, -82, 44, 22, 6);
  ctx.fill();
  ctx.stroke();
  for (let i = 0; i < 3; i++) {
    const ry = -28 + i * 32;
    ctx.strokeStyle = ACCENT_GREEN;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-28, ry);
    ctx.lineTo(-21, ry + 7);
    ctx.lineTo(-10, ry - 6);
    ctx.stroke();
    ctx.strokeStyle = '#6B7280';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(0, ry + 1);
    ctx.lineTo(28, ry + 1);
    ctx.stroke();
  }
  ctx.restore();

  ctx.restore();
}

function drawSunburstBg(ctx: CanvasRenderingContext2D, c1: string, c2: string, t: number) {
  ctx.save();
  ctx.fillStyle = c1;
  ctx.fillRect(0, 0, W, H);
  ctx.translate(W * 0.5, H * 0.5);
  ctx.rotate(t * 0.08);
  ctx.fillStyle = c2;
  const rays = 14;
  for (let i = 0; i < rays; i++) {
    const a0 = (i / rays) * TAU;
    const a1 = a0 + Math.PI / rays;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 960, a0, a1);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawSticker(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  scale: number,
  opts: { bg?: string; fg?: string; rot?: number; fontSize?: number; border?: string } = {}
) {
  if (scale <= 0.02) return;
  const { bg = ACCENT_GOLD, fg = INK, rot = -0.05, fontSize = 26, border = INK } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scale, scale);
  ctx.font = `900 ${fontSize}px "Bricolage Grotesque", "Nunito", sans-serif`;
  const bw = ctx.measureText(text).width + 38;
  const bh = fontSize + 20;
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

function drawBubble(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  lines: string[],
  scale: number,
  opts: { bg?: string; fg?: string; border?: string; fontSize?: number; width?: number } = {}
) {
  if (scale <= 0.02) return;
  const { bg = '#FFFFFF', fg = INK, border = INK, fontSize = 22, width = 330 } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const lh = fontSize + 7;
  const bh = lines.length * lh + 24;
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(-width / 2 + 5, -bh / 2 + 5, width, bh, 18);
  ctx.fill();
  ctx.fillStyle = bg;
  ctx.strokeStyle = border;
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.roundRect(-width / 2, -bh / 2, width, bh, 18);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = fg;
  ctx.font = `900 ${fontSize}px "Nunito", system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const startY = -((lines.length - 1) * lh) * 0.5 + 1;
  lines.forEach((line, i) => ctx.fillText(line, 0, startY + i * lh));
  ctx.restore();
}

function drawNoSymbol(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, scale: number) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 36;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, TAU);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-r * 0.7, -r * 0.7);
  ctx.lineTo(r * 0.7, r * 0.7);
  ctx.stroke();

  ctx.strokeStyle = ACCENT_RED;
  ctx.lineWidth = 22;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, TAU);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-r * 0.7, -r * 0.7);
  ctx.lineTo(r * 0.7, r * 0.7);
  ctx.stroke();

  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(0, 0, r + 12, 0, TAU);
  ctx.stroke();
  ctx.restore();
}

function drawSparkle(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color = '#FFF3A3') {
  if (r <= 1) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(r * 0.2, -r * 0.2, r, 0);
  ctx.quadraticCurveTo(r * 0.2, r * 0.2, 0, r);
  ctx.quadraticCurveTo(-r * 0.2, r * 0.2, -r, 0);
  ctx.quadraticCurveTo(-r * 0.2, -r * 0.2, 0, -r);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawSweatDrop(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#60D2FF';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.bezierCurveTo(14, -2, 16, 12, 0, 16);
  ctx.bezierCurveTo(-16, 12, -14, -2, 0, -18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawZipIcon(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#FFE4E8';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, 34, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-20, 0);
  ctx.lineTo(14, 0);
  ctx.stroke();
  for (let i = -15; i <= 9; i += 8) {
    ctx.beginPath();
    ctx.moveTo(i, -6);
    ctx.lineTo(i, 6);
    ctx.stroke();
  }
  ctx.fillStyle = ACCENT_GOLD;
  ctx.beginPath();
  ctx.roundRect(12, -8, 12, 18, 4);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawSpeedLines(ctx: CanvasRenderingContext2D, t: number, color = 'rgba(255,255,255,0.48)') {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 5.5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU + Math.sin(t * 6) * 0.05;
    const r0 = 330 + (i % 3) * 28;
    const r1 = 680;
    ctx.beginPath();
    ctx.moveTo(W * 0.5 + Math.cos(a) * r0, H * 0.5 + Math.sin(a) * r0);
    ctx.lineTo(W * 0.5 + Math.cos(a) * r1, H * 0.5 + Math.sin(a) * r1);
    ctx.stroke();
  }
  ctx.restore();
}

function drawHudPill(ctx: CanvasRenderingContext2D, text: string, accent = ACCENT_TEAL) {
  ctx.save();
  ctx.font = '900 16px "Nunito", sans-serif';
  const pw = ctx.measureText(text).width + 38;
  ctx.fillStyle = 'rgba(22, 16, 28, 0.88)';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.roundRect(24, 22, pw, 38, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.roundRect(30, 29, 7, 24, 4);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(text, 45, 42);
  ctx.restore();
}

function drawCaptions(ctx: CanvasRenderingContext2D, t: number) {
  const chunk = S2A_CAPTIONS.find((c) => t >= c.start && t <= c.end);
  if (!chunk) return;
  ctx.save();
  ctx.font = '900 35px "Nunito", "Plus Jakarta Sans", sans-serif';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const gap = 12;
  const widths = chunk.words.map((w) => ctx.measureText(w.text).width);
  const totalW = widths.reduce((a, b) => a + b, 0) + gap * (chunk.words.length - 1);
  let curX = W * 0.5 - totalW * 0.5;
  const baseY = H * 0.9;

  chunk.words.forEach((w, idx) => {
    const active = t >= w.start && t < w.end;
    const ww = widths[idx];
    const cx = curX + ww * 0.5;
    const scale = active ? (t - w.start < 0.08 ? 1.1 : 1.03) : 1;
    const fill = w.accent === 'pink' ? '#FF6B9E' : w.accent === 'cyan' ? '#38BDF8' : '#FFE45E';

    ctx.save();
    ctx.translate(cx, baseY);
    ctx.scale(scale, scale);
    ctx.strokeStyle = 'rgba(0,0,0,0.65)';
    ctx.lineWidth = 7;
    ctx.strokeText(w.text, -ww * 0.5, 4);
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 6.2;
    ctx.strokeText(w.text, -ww * 0.5, 0);
    ctx.fillStyle = active ? fill : '#FFFFFF';
    ctx.fillText(w.text, -ww * 0.5, 0);
    ctx.restore();

    curX += ww + gap;
  });
  ctx.restore();
}

// =========================================================================
// ENVIRONMENTS (Official Momo Bedroom, Tori Twilight Split, Single-Bed Day
// Bedroom, Outdoor Neighborhood Sidewalk, Starry Globe, Toolbox & Xmas!)
// =========================================================================

function drawMomoNightBedroom(ctx: CanvasRenderingContext2D) {
  const assets = getSliceAssets();
  ctx.drawImage(assets.momoBedroomJune, 0, 0, W, H);
  // Warm cozy evening lamp wash over Momo's official June bedroom
  ctx.save();
  ctx.fillStyle = 'rgba(42, 22, 62, 0.34)';
  ctx.fillRect(0, 0, W, H);
  const lamp = ctx.createRadialGradient(990, 260, 20, 990, 260, 520);
  lamp.addColorStop(0, 'rgba(255, 222, 148, 0.32)');
  lamp.addColorStop(1, 'rgba(255, 222, 148, 0)');
  ctx.fillStyle = lamp;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

function drawToriTwilightHalf(ctx: CanvasRenderingContext2D, x: number, w: number) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, 0, w, H);
  ctx.clip();

  const wall = ctx.createLinearGradient(x, 0, x, H);
  wall.addColorStop(0, '#E8C6DF');
  wall.addColorStop(1, '#F6DFC9');
  ctx.fillStyle = wall;
  ctx.fillRect(x, 0, w, H);

  // Night window + crescent moon
  ctx.fillStyle = '#3B4272';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(x + w * 0.56, 70, 210, 210, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFF3B0';
  ctx.beginPath();
  ctx.arc(x + w * 0.72, 128, 22, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#3B4272';
  ctx.beginPath();
  ctx.arc(x + w * 0.735, 122, 19, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = '#FFFDF9';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(x + w * 0.56 + 105, 72);
  ctx.lineTo(x + w * 0.56 + 105, 278);
  ctx.moveTo(x + w * 0.56 + 2, 175);
  ctx.lineTo(x + w * 0.56 + 208, 175);
  ctx.stroke();

  // Warm headboard & framed picture
  ctx.fillStyle = '#FFF9F0';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(x + 74, 130, 118, 138, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#F7A8BA';
  ctx.fillRect(x + 92, 148, 82, 102);

  // Warm glowing bedside lamp
  ctx.fillStyle = '#FFE4A3';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(x + 48, 430);
  ctx.lineTo(x + 148, 430);
  ctx.lineTo(x + 126, 355);
  ctx.lineTo(x + 70, 355);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#C99672';
  ctx.beginPath();
  ctx.roundRect(x + 18, 498, w - 36, 240, 20);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

// SINGLE-BED sunny August Tori bedroom floor (fixes the duplicate bed from Stage 1!)
function drawToriDayBedroomFloor(ctx: CanvasRenderingContext2D) {
  // Peach-cream sunny back wall
  const wall = ctx.createLinearGradient(0, 0, 0, 500);
  wall.addColorStop(0, '#FFF1D9');
  wall.addColorStop(1, '#F8D4B4');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, 505);

  // Soft baseboard
  ctx.fillStyle = '#FFF8EE';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.fillRect(0, 488, W, 22);
  ctx.strokeRect(0, 488, W, 22);

  // Warm honey wood floor
  const floor = ctx.createLinearGradient(0, 510, 0, H);
  floor.addColorStop(0, '#E3B887');
  floor.addColorStop(1, '#C99562');
  ctx.fillStyle = floor;
  ctx.fillRect(0, 510, W, H - 510);

  // Subtle plank lines
  ctx.strokeStyle = 'rgba(72, 42, 20, 0.22)';
  ctx.lineWidth = 3;
  for (let py = 556; py < H; py += 52) {
    ctx.beginPath();
    ctx.moveTo(0, py);
    ctx.lineTo(W, py);
    ctx.stroke();
  }

  // Cute framed wall art on left (no clutter!)
  ctx.fillStyle = '#FFFDF9';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.roundRect(88, 92, 134, 152, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFE2EC';
  ctx.fillRect(102, 106, 106, 124);
  // Little golden star print
  ctx.fillStyle = '#FFD23F';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(155, 168, 28, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Sunlit east window (right wall) with sky & fluffy cloud
  ctx.fillStyle = '#9CE2FF';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(1012, 62, 220, 290, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(1078, 166, 26, 0, TAU);
  ctx.arc(1108, 154, 34, 0, TAU);
  ctx.arc(1142, 168, 24, 0, TAU);
  ctx.fill();
  // Window mullions + sill
  ctx.fillStyle = '#FFFDF7';
  ctx.fillRect(1117, 62, 12, 290);
  ctx.fillRect(1012, 204, 220, 12);
  ctx.strokeRect(1012, 62, 220, 290);
  ctx.beginPath();
  ctx.roundRect(998, 344, 248, 22, 6);
  ctx.fill();
  ctx.stroke();

  // Warm diagonal afternoon sunbeam
  ctx.save();
  const beam = ctx.createLinearGradient(1120, 120, 620, 660);
  beam.addColorStop(0, 'rgba(255, 244, 180, 0.28)');
  beam.addColorStop(1, 'rgba(255, 244, 180, 0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(1012, 62);
  ctx.lineTo(1232, 62);
  ctx.lineTo(860, H);
  ctx.lineTo(360, H);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // SINGLE cozy bed behind both girls (teal quilt + coral pillows!)
  ctx.fillStyle = '#A8744B';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(198, 292, 780, 92, 18);
  ctx.fill();
  ctx.stroke();

  // Coral pillows (left & right)
  for (const px of [246, 594]) {
    ctx.fillStyle = '#FF9282';
    ctx.beginPath();
    ctx.roundRect(px, 324, 174, 84, 34);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(px + 28, 346);
    ctx.quadraticCurveTo(px + 87, 336, px + 144, 346);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
  }

  // Soft white bedsheet fold
  ctx.fillStyle = '#FFFDF9';
  ctx.beginPath();
  ctx.roundRect(192, 386, 792, 42, 12);
  ctx.fill();
  ctx.stroke();

  // Single teal quilt covering the mattress front
  ctx.fillStyle = '#38B8A8';
  ctx.beginPath();
  ctx.roundRect(184, 412, 808, 128, 20);
  ctx.fill();
  ctx.stroke();
  // Cute subtle quilt stitching
  ctx.strokeStyle = '#269486';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(192, 456);
  ctx.lineTo(984, 456);
  ctx.moveTo(192, 498);
  ctx.lineTo(984, 498);
  ctx.stroke();

  // Round sunflower-yellow rug anchored in front of the single bed!
  ctx.save();
  ctx.translate(612, 622);
  // Dark petal scallop outline
  ctx.fillStyle = '#F5B82E';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  const petals = 18;
  ctx.beginPath();
  for (let i = 0; i <= petals; i++) {
    const a = (i / petals) * TAU;
    const rx = 438;
    const ry = 104;
    const px = Math.cos(a) * rx;
    const py = Math.sin(a) * ry;
    if (i === 0) ctx.moveTo(px, py);
    else {
      const ma = ((i - 0.5) / petals) * TAU;
      ctx.quadraticCurveTo(Math.cos(ma) * (rx + 28), Math.sin(ma) * (ry + 12), px, py);
    }
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFE066';
  ctx.beginPath();
  ctx.ellipse(0, 0, 396, 86, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawSunnySidewalk(ctx: CanvasRenderingContext2D, t: number) {
  // Bright blue summer sky
  const sky = ctx.createLinearGradient(0, 0, 0, 420);
  sky.addColorStop(0, '#5FC8FF');
  sky.addColorStop(1, '#CCF0FF');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 420);

  // Smiling puffy cartoon clouds scrolling gently
  const drift = (t * 42) % 360;
  for (let i = -1; i < 5; i++) {
    const cx = i * 360 + 180 - drift;
    const cy = 96 + (i % 2) * 44;
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx - 38, cy + 8, 28, 0, TAU);
    ctx.arc(cx, cy - 12, 38, 0, TAU);
    ctx.arc(cx + 42, cy + 8, 26, 0, TAU);
    ctx.fill();
  }

  // Cheerful pastel neighborhood houses
  const houses = [
    { x: 40, w: 230, h: 190, body: '#FFD7E4', roof: '#E86A8D' },
    { x: 310, w: 210, h: 165, body: '#FFF3BF', roof: '#F59F00' },
    { x: 760, w: 225, h: 180, body: '#D3F9D8', roof: '#37B24D' },
    { x: 1020, w: 230, h: 205, body: '#E5DBFF', roof: '#845EF7' },
  ];
  for (const h of houses) {
    const hy = 408 - h.h;
    ctx.fillStyle = h.body;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4.5;
    ctx.fillRect(h.x, hy, h.w, h.h);
    ctx.strokeRect(h.x, hy, h.w, h.h);
    // Roof triangle
    ctx.fillStyle = h.roof;
    ctx.beginPath();
    ctx.moveTo(h.x - 18, hy + 2);
    ctx.lineTo(h.x + h.w * 0.5, hy - 74);
    ctx.lineTo(h.x + h.w + 18, hy + 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Cute sunny window
    ctx.fillStyle = '#B8EAFF';
    ctx.fillRect(h.x + h.w * 0.5 - 30, hy + 46, 60, 56);
    ctx.strokeRect(h.x + h.w * 0.5 - 30, hy + 46, 60, 56);
  }

  // Lush green lawn + rounded bushes
  ctx.fillStyle = '#6ED67E';
  ctx.fillRect(0, 396, W, 118);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(0, 396);
  ctx.lineTo(W, 396);
  ctx.stroke();
  for (const bx of [110, 290, 520, 790, 990, 1180]) {
    ctx.fillStyle = '#47B960';
    ctx.beginPath();
    ctx.arc(bx, 412, 34, Math.PI, 0);
    ctx.arc(bx + 28, 414, 24, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
  }

  // Cream perspective sidewalk zooming past!
  ctx.fillStyle = '#F3EAD8';
  ctx.fillRect(0, 496, W, H - 496);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, 496);
  ctx.lineTo(W, 496);
  ctx.stroke();
  const scroll = (t * 280) % 120;
  ctx.strokeStyle = 'rgba(110, 88, 62, 0.32)';
  ctx.lineWidth = 4;
  for (let py = 508 + scroll; py < H + 40; py += 90) {
    ctx.beginPath();
    ctx.moveTo(0, py);
    ctx.lineTo(W, py);
    ctx.stroke();
  }
}

function drawVectorGlobeScene(ctx: CanvasRenderingContext2D, t: number, bl: number) {
  // Deep cozy starry plum night sky
  const bg = ctx.createRadialGradient(W * 0.5, H * 0.5, 80, W * 0.5, H * 0.5, 760);
  bg.addColorStop(0, '#5A3D82');
  bg.addColorStop(1, '#231639');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Twinkling stars
  for (let i = 0; i < 34; i++) {
    const sx = ((i * 197 + 43) % (W - 60)) + 30;
    const sy = ((i * 131 + 29) % (H - 80)) + 40;
    const r = 2 + (i % 3) + Math.sin(t * 4 + i) * 1.1;
    ctx.fillStyle = i % 3 === 0 ? '#FFE875' : '#FFFFFF';
    ctx.beginPath();
    ctx.arc(sx, sy, Math.max(1.2, r), 0, TAU);
    ctx.fill();
  }

  // Glossy cartoon Earth globe centered
  const gx = W * 0.5;
  const gy = H * 0.5 - 8;
  const gr = 248;

  // Soft outer atmosphere glow
  const glow = ctx.createRadialGradient(gx, gy, gr * 0.85, gx, gy, gr * 1.24);
  glow.addColorStop(0, 'rgba(96, 210, 255, 0.36)');
  glow.addColorStop(1, 'rgba(96, 210, 255, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(gx, gy, gr * 1.24, 0, TAU);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.arc(gx, gy, gr, 0, TAU);
  ctx.fillStyle = '#29A5EC';
  ctx.fill();
  ctx.clip();

  // Lighter ocean swirl bands
  ctx.fillStyle = '#47BDF5';
  ctx.beginPath();
  ctx.ellipse(gx - 70, gy - 50, 175, 130, -0.3, 0, TAU);
  ctx.fill();

  // Playful green continents (Pacific view: Americas top-right, NZ bottom-left!)
  ctx.fillStyle = '#6BD46E';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.lineJoin = 'round';
  // North America
  ctx.beginPath();
  ctx.moveTo(gx + 34, gy - 208);
  ctx.quadraticCurveTo(gx + 168, gy - 210, gx + 194, gy - 110);
  ctx.quadraticCurveTo(gx + 150, gy - 44, gx + 88, gy - 46);
  ctx.quadraticCurveTo(gx + 60, gy - 78, gx + 54, gy - 122);
  ctx.quadraticCurveTo(gx + 22, gy - 154, gx + 34, gy - 208);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // South America
  ctx.beginPath();
  ctx.moveTo(gx + 104, gy - 26);
  ctx.quadraticCurveTo(gx + 186, gy + 14, gx + 178, gy + 94);
  ctx.quadraticCurveTo(gx + 152, gy + 174, gx + 124, gy + 196);
  ctx.quadraticCurveTo(gx + 102, gy + 110, gx + 96, gy + 44);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Australia
  ctx.beginPath();
  ctx.ellipse(gx - 128, gy + 82, 58, 42, -0.15, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // New Zealand (Birdie's home!)
  ctx.fillStyle = '#85EB7F';
  ctx.beginPath();
  ctx.ellipse(gx - 48, gy + 148, 16, 26, 0.45, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(gx - 68, gy + 182, 12, 18, 0.55, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Cute drifting cartoon clouds
  ctx.fillStyle = 'rgba(255,255,255,0.72)';
  ctx.beginPath();
  ctx.ellipse(gx - 90 + Math.sin(t) * 8, gy - 110, 56, 18, 0.1, 0, TAU);
  ctx.ellipse(gx + 20 + Math.cos(t * 0.8) * 8, gy + 24, 48, 16, -0.1, 0, TAU);
  ctx.fill();

  // Soft shading crescent + top specular shine
  ctx.fillStyle = 'rgba(18, 32, 72, 0.2)';
  ctx.beginPath();
  ctx.arc(gx + 60, gy + 58, gr, 0, TAU);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.32)';
  ctx.beginPath();
  ctx.ellipse(gx - 108, gy - 118, 66, 30, -0.68, 0, TAU);
  ctx.fill();
  ctx.restore();

  // Bold outer globe rim
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(gx, gy, gr, 0, TAU);
  ctx.stroke();

  // Animated golden dashed flight arc: MOMO -> NEW ZEALAND!
  const sx = gx + 106,
    sy = gy - 122,
    cx = gx - 96,
    cy = gy - 4,
    ex = gx - 56,
    ey = gy + 162;
  const arcP = clamp01((bl - 0.1) / 0.82);

  if (arcP > 0) {
    ctx.save();
    ctx.setLineDash([13, 9]);
    ctx.strokeStyle = ACCENT_GOLD;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    const steps = 28;
    for (let i = 0; i <= Math.ceil(steps * arcP); i++) {
      const u = i / steps;
      const ax = (1 - u) * (1 - u) * sx + 2 * (1 - u) * u * cx + u * u * ex;
      const ay = (1 - u) * (1 - u) * sy + 2 * (1 - u) * u * cy + u * u * ey;
      if (i === 0) ctx.moveTo(ax, ay);
      else ctx.lineTo(ax, ay);
    }
    ctx.stroke();
    ctx.restore();

    const u = arcP;
    const dx = (1 - u) * (1 - u) * sx + 2 * (1 - u) * u * cx + u * u * ex;
    const dy = (1 - u) * (1 - u) * sy + 2 * (1 - u) * u * cy + u * u * ey;
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(dx, dy, 13, 0, TAU);
    ctx.fill();
    ctx.stroke();
  }

  // Pin dots
  for (const [px, py, col] of [
    [sx, sy, ACCENT_PINK],
    [ex, ey, ACCENT_GOLD],
  ] as const) {
    ctx.fillStyle = col;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(px, py, 10, 0, TAU);
    ctx.fill();
    ctx.stroke();
  }

  drawSticker(ctx, 886, 178, 'MOMO', springPop(bl - 0.05, 0.18), {
    bg: '#FFF0F5',
    rot: 0.05,
    fontSize: 22,
  });
  const bp = springPop(bl - 0.72, 0.2);
  drawBirdieAvatar(ctx, 326, 468, 50, bp);
  drawSticker(ctx, 326, 558, 'NEW ZEALAND · 9,000 MI', bp, {
    bg: ACCENT_GOLD,
    rot: -0.04,
    fontSize: 17,
  });
}

function drawVectorToolboxGag(ctx: CanvasRenderingContext2D, t: number) {
  drawSunburstBg(ctx, '#FFF0D6', '#FFD9A0', t);
  ctx.save();
  ctx.translate(W * 0.5, 392);

  // Silver wrench sticking out left
  ctx.save();
  ctx.translate(-112, -110);
  ctx.rotate(-0.42);
  ctx.fillStyle = '#CBD5E1';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(-18, -80, 36, 190, 12);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, -86, 36, 0.7, TAU - 0.7);
  ctx.lineTo(0, -68);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Yellow screwdriver sticking out middle
  ctx.save();
  ctx.translate(10, -116);
  ctx.rotate(0.08);
  ctx.fillStyle = '#CBD5E1';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.fillRect(-7, -30, 14, 120);
  ctx.strokeRect(-7, -30, 14, 120);
  ctx.fillStyle = '#FACC15';
  ctx.beginPath();
  ctx.roundRect(-24, -108, 48, 86, 16);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Duct tape roll sticking out right
  ctx.save();
  ctx.translate(114, -102);
  ctx.rotate(0.28);
  ctx.fillStyle = '#94A3B8';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(0, 0, 56, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.arc(0, 0, 26, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Classic bright red toolbox body
  ctx.fillStyle = '#E63946';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.roundRect(-190, -56, 380, 196, 18);
  ctx.fill();
  ctx.stroke();
  // Lid line + metal clasp
  ctx.fillStyle = '#F45B69';
  ctx.beginPath();
  ctx.roundRect(-196, -68, 392, 54, 14);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#E2E8F0';
  ctx.beginPath();
  ctx.roundRect(-34, -28, 68, 40, 8);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawVectorXmasGag(ctx: CanvasRenderingContext2D, t: number) {
  drawSunburstBg(ctx, '#D8F1FF', '#B3E3FF', t);
  ctx.save();
  ctx.translate(W * 0.5, 420);

  // Cute wrapped gifts at base
  ctx.fillStyle = '#FF5C8D';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.roundRect(-176, 48, 96, 86, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFE066';
  ctx.fillRect(-138, 48, 20, 86);
  ctx.fillRect(-176, 80, 96, 20);

  ctx.fillStyle = '#38BDF8';
  ctx.beginPath();
  ctx.roundRect(86, 62, 92, 72, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(122, 62, 20, 72);
  ctx.fillRect(86, 88, 92, 20);

  // Trunk
  ctx.fillStyle = '#9C6644';
  ctx.fillRect(-26, 68, 52, 68);
  ctx.strokeRect(-26, 68, 52, 68);

  // Lush 3-tier cartoon pine tree
  ctx.fillStyle = '#2BB673';
  ctx.lineWidth = 6.5;
  ctx.lineJoin = 'round';
  for (const [topY, botY, hw] of [
    [-204, -76, 98],
    [-126, 12, 134],
    [-38, 94, 166],
  ] as const) {
    ctx.beginPath();
    ctx.moveTo(0, topY);
    ctx.lineTo(hw, botY);
    ctx.lineTo(-hw, botY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Shiny ornaments
  const orns: Array<[number, number, string]> = [
    [-34, -92, '#FF5C8D'],
    [32, -88, '#FFE066'],
    [-68, -10, '#38BDF8'],
    [0, -24, '#FF5C8D'],
    [66, -4, '#FFE066'],
    [-92, 60, '#FFE066'],
    [-24, 52, '#38BDF8'],
    [46, 56, '#FF5C8D'],
    [102, 66, '#FFE066'],
  ];
  for (const [ox, oy, col] of orns) {
    ctx.fillStyle = col;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(ox, oy, 15, 0, TAU);
    ctx.fill();
    ctx.stroke();
  }

  // Golden star on top
  ctx.fillStyle = '#FFD23F';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, -252);
  ctx.lineTo(14, -214);
  ctx.lineTo(54, -214);
  ctx.lineTo(22, -190);
  ctx.lineTo(34, -152);
  ctx.lineTo(0, -176);
  ctx.lineTo(-34, -152);
  ctx.lineTo(-22, -190);
  ctx.lineTo(-54, -214);
  ctx.lineTo(-14, -214);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

// =========================================================================
// CUSTOM 2-HAND PUPPET ARMS (Always pass hideLeftArm/hideRightArm!)
// =========================================================================

function drawMomoHoldingTwoBags(
  ctx: CanvasRenderingContext2D,
  footX: number,
  footY: number,
  scale: number,
  bounceY: number,
  liftMode: 'run' | 'offer'
) {
  withPuppetSpace(ctx, 'momo', footX, footY, scale, () => {
    const bagY = liftMode === 'run' ? 678 + bounceY : 616 + bounceY;
    const lx = liftMode === 'run' ? 182 : 178;
    const rx = liftMode === 'run' ? 574 : 578;

    // Chip bags drawn BEFORE hands wrapping over top edge
    drawChipBag(ctx, lx, bagY, 1.55, 'red', { rot: liftMode === 'run' ? -0.14 : -0.06 });
    drawChipBag(ctx, rx, bagY, 1.55, 'orange', { rot: liftMode === 'run' ? 0.14 : 0.06 });

    // Left arm (screen left)
    drawCapsule(ctx, 294, 502, 232, 606 + bounceY * 0.4, 42, MOMO_SKIN, MOMO_INK);
    drawCapsule(ctx, 232, 606 + bounceY * 0.4, lx + 12, bagY - 46, 40, MOMO_SKIN, MOMO_INK);
    // Clean short lavender sleeve cap
    drawCapsule(ctx, 304, 496, 260, 560, 62, MOMO_LAV, MOMO_INK);
    drawHand(ctx, lx + 14, bagY - 48, 28, MOMO_SKIN, MOMO_INK);

    // Right arm (screen right)
    drawCapsule(ctx, 462, 502, 524, 606 + bounceY * 0.4, 42, MOMO_SKIN, MOMO_INK);
    drawCapsule(ctx, 524, 606 + bounceY * 0.4, rx - 12, bagY - 46, 40, MOMO_SKIN, MOMO_INK);
    // Clean short lavender sleeve cap
    drawCapsule(ctx, 452, 496, 496, 560, 62, MOMO_LAV, MOMO_INK);
    drawHand(ctx, rx - 14, bagY - 48, 28, MOMO_SKIN, MOMO_INK);
  });
}

function drawToriMunchingChips(
  ctx: CanvasRenderingContext2D,
  footX: number,
  footY: number,
  scale: number,
  t: number
) {
  withPuppetSpace(ctx, 'tori', footX, footY, scale, () => {
    const munch = Math.sin(t * 16) * 14;
    // Left arm holds opened orange chip bag
    drawChipBag(ctx, 232, 636, 1.55, 'orange', { opened: true, rot: -0.1 });
    drawCapsule(ctx, 290, 528, 212, 632, 38, TORI_SKIN, TORI_INK);
    drawCapsule(ctx, 212, 632, 232, 650, 36, TORI_SKIN, TORI_INK);
    drawCapsule(ctx, 300, 520, 262, 580, 60, TORI_MINT, TORI_INK);
    drawHand(ctx, 240, 646, 26, TORI_SKIN, TORI_INK);

    // Right arm brings golden chip near mouth!
    const chipX = 438;
    const chipY = 414 + munch * 0.6;
    drawCapsule(ctx, 466, 528, 520, 598, 38, TORI_SKIN, TORI_INK);
    drawCapsule(ctx, 520, 598, chipX + 20, chipY + 18, 36, TORI_SKIN, TORI_INK);
    drawCapsule(ctx, 456, 520, 494, 580, 60, TORI_MINT, TORI_INK);
    drawGoldenChip(ctx, chipX, chipY, 26, 0.25);
    drawHand(ctx, chipX + 22, chipY + 14, 24, TORI_SKIN, TORI_INK);
  });
}

// Cute subtle closed-lip "holding it in" expression — no bulging distortion!
function drawPuffedZipOverlay(ctx: CanvasRenderingContext2D, footX: number, footY: number, scale: number, t: number) {
  const pulse = 1 + Math.sin(t * 8) * 0.03;
  withPuppetSpace(ctx, 'momo', footX, footY, scale, () => {
    ctx.save();
    ctx.translate(378, 360);
    ctx.scale(pulse, pulse);

    // Softly mask default mouth with warm skin tone
    ctx.fillStyle = MOMO_SKIN;
    ctx.beginPath();
    ctx.ellipse(0, 0, 48, 22, 0, 0, TAU);
    ctx.fill();

    // Gentle rosy blush puffs (no dark curved parenthesis lines!)
    ctx.fillStyle = 'rgba(247, 138, 162, 0.42)';
    ctx.beginPath();
    ctx.ellipse(-42, -6, 17, 10, 0, 0, TAU);
    ctx.ellipse(42, -6, 17, 10, 0, 0, TAU);
    ctx.fill();

    // Neat cute tightly-closed lip line + tiny soft dimples
    ctx.strokeStyle = MOMO_INK;
    ctx.lineWidth = 5.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-26, 2);
    ctx.quadraticCurveTo(0, -1, 26, 2);
    ctx.stroke();

    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-29, -3);
    ctx.quadraticCurveTo(-32, 2, -28, 7);
    ctx.moveTo(29, -3);
    ctx.quadraticCurveTo(32, 2, 28, 7);
    ctx.stroke();

    ctx.restore();
  });
}

// =========================================================================
// MAIN STAGE 2 RENDERER (EXACT TIMING, BEATS, GAGS & VERBATIM CAPTIONS)
// =========================================================================

export function renderS2AChipsSilence(ctx: CanvasRenderingContext2D, tRaw: number, captionsOn = true) {
  const t = Math.max(0, Math.min(S2A_DURATION, tRaw));
  ctx.clearRect(0, 0, W, H);

  // ── 1) 0.00–1.90s: "That night, I asked Birdie." — Official Momo bedroom + laptop! ──
  if (t < 1.9) {
    const p = easeOutCubic(t / 1.9);
    ctx.save();
    applyCamera(ctx, 595, 360, 1.0 + p * 0.08);
    drawMomoNightBedroom(ctx);
    drawClaudePuppet(ctx, 'momo', 575, 1140, {
      facing: 'front',
      expr: 'sweet',
      momoOutfit: 'pink-tee',
      lookX: 0.15,
      lookY: 5,
      blink: blinkAt(t, 3.2, 0.3),
      breathe: true,
      time: t,
      scale: 0.78,
      shadow: false,
    });
    // Back of open glossy silver laptop in lower foreground (stays below her chin!)
    ctx.fillStyle = '#CBD5E1';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.roundRect(350, 512, 450, 224, 18);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#E2E8F0';
    ctx.beginPath();
    ctx.roundRect(374, 526, 402, 186, 12);
    ctx.fill();
    // Cute pastel pink heart sticker on laptop lid
    ctx.fillStyle = ACCENT_PINK;
    ctx.beginPath();
    ctx.arc(575, 608, 22, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    drawBirdieAvatar(ctx, 1020, 152, 48, springPop(t - 0.06, 0.2));
    drawBubble(ctx, 995, 256, ['Momo:', '“Help! What do I do?”'], springPop(t - 0.3, 0.2), {
      bg: '#E8F7FF',
      border: ACCENT_BLUE,
      fontSize: 20,
      width: 280,
    });
    drawSticker(ctx, 212, 148, 'SENT! ✈', springPop(t - 0.85, 0.18), {
      bg: ACCENT_BLUE,
      fg: '#FFFFFF',
      rot: -0.06,
      fontSize: 24,
    });
    drawHudPill(ctx, 'AUGUST · THAT NIGHT', ACCENT_BLUE);
  }
  // ── 2A) 1.90–3.65s: "I told myself it didn't count." — Guilty close-up! ──
  else if (t < 3.65) {
    const bl = t - 1.9;
    ctx.save();
    applyCamera(ctx, 640, 344, 1.04 + (bl / 1.75) * 0.07, 1.4);
    drawMomoNightBedroom(ctx);
    drawClaudePuppet(ctx, 'momo', 640, 1320, {
      facing: 'front',
      expr: 'worried',
      mouth: 'sweet',
      momoOutfit: 'pink-tee',
      headTiltDeg: 2,
      lookX: -0.35,
      lookY: -2,
      blink: blinkAt(t, 3.0, 1.1),
      breathe: true,
      time: t,
      scale: 0.94,
      shadow: false,
    });
    ctx.restore();

    drawSticker(ctx, 266, 188, 'DOESN’T COUNT!', springPop(bl - 0.1, 0.2), {
      bg: ACCENT_GOLD,
      rot: -0.07,
      fontSize: 24,
    });
    drawBubble(ctx, 1004, 212, ['PROMISE METER:', 'Totally fine… right?'], springPop(bl - 0.45, 0.2), {
      bg: '#FFF8E1',
      border: '#D97706',
      fontSize: 19,
      width: 276,
    });
    drawSweatDrop(ctx, 818, 252, springPop(bl - 0.55, 0.18));
    drawHudPill(ctx, 'JUSTIFYING IT…', ACCENT_GOLD);
  }
  // ── 2B) 3.65–5.10s: "Birdie didn't know Tori." — 50/50 STRANGERS SPLIT! ──
  else if (t < 5.1) {
    const bl = t - 3.65;
    const shake = getShake(bl, 0.45, 8, 0.18);
    ctx.save();
    ctx.translate(shake.x, shake.y);

    // Left: Cute vector Birdie on mint sunburst
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W * 0.5, H);
    ctx.clip();
    drawSunburstBg(ctx, '#CCF5F0', '#A3EAE1', t);
    ctx.restore();
    drawBirdieAvatar(ctx, 320, 315, 118, springPop(bl, 0.2));
    drawSticker(ctx, 320, 496, 'BIRDIE', springPop(bl - 0.12, 0.18), {
      bg: ACCENT_BLUE,
      fg: '#FFFFFF',
      rot: -0.03,
      fontSize: 28,
    });

    // Right: Real rigged Tori crying in coral PJs!
    drawToriTwilightHalf(ctx, W * 0.5, W * 0.5);
    ctx.save();
    ctx.beginPath();
    ctx.rect(W * 0.5, 0, W * 0.5, H);
    ctx.clip();
    drawClaudePuppet(ctx, 'tori', 960, 1218, {
      facing: 'front',
      expr: 'worried',
      toriOutfit: 'coral-pj',
      tearStained: true,
      blink: blinkAt(t, 2.8, 0.6),
      breathe: true,
      time: t,
      scale: 0.85,
      shadow: false,
    });
    ctx.restore();
    drawSticker(ctx, 960, 496, 'TORI', springPop(bl - 0.18, 0.18), {
      bg: ACCENT_PINK,
      fg: '#FFFFFF',
      rot: 0.03,
      fontSize: 28,
    });

    // Bold divider + red stamp
    ctx.fillStyle = INK;
    ctx.fillRect(W * 0.5 - 6, 0, 12, H);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(W * 0.5 - 2, 0, 4, H);
    drawSticker(ctx, W * 0.5, 290, '≠  NEVER MET!', springPop(bl - 0.42, 0.18), {
      bg: ACCENT_RED,
      fg: '#FFFFFF',
      border: '#FFFFFF',
      rot: -0.06,
      fontSize: 28,
    });
    ctx.restore();
    drawHudPill(ctx, 'TOTAL STRANGERS', ACCENT_RED);
  }
  // ── 3) 5.10–6.80s: "She was on the other side of the world." — Vector Globe! ──
  else if (t < 6.8) {
    const bl = t - 5.1;
    drawVectorGlobeScene(ctx, t, bl);
    drawHudPill(ctx, 'OTHER SIDE OF THE WORLD', ACCENT_GOLD);
  }
  // ── 4) 6.80–10.70s: "And Birdie was good at it. That's the annoying part." ──
  else if (t < 10.7) {
    const bl = t - 6.8;
    const isAnnoy = bl >= 2.12;
    const shake = getShake(bl, 2.12, 7, 0.18);
    ctx.save();
    ctx.translate(shake.x, shake.y);
    drawSunburstBg(ctx, '#D4F5EA', '#AEEBD6', t);
    drawCoachBirdie(ctx, W * 0.5, 382, t, 0.96 + (bl / 3.9) * 0.05);
    ctx.restore();

    drawSticker(ctx, 1020, 154, '10 / 10 ADVICE', springPop(bl - 0.55, 0.2), {
      bg: ACCENT_GREEN,
      fg: '#FFFFFF',
      rot: 0.05,
      fontSize: 23,
    });
    drawSticker(ctx, 214, 520, 'PRO MODE ★', springPop(bl - 0.25, 0.2), {
      bg: ACCENT_GOLD,
      rot: -0.06,
      fontSize: 20,
    });

    if (isAnnoy) {
      // PiP reaction card featuring real rigged Momo!
      const pip = springPop(bl - 2.12, 0.2);
      ctx.save();
      ctx.translate(216, 224);
      ctx.rotate(-0.07);
      ctx.scale(pip, pip);
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.roundRect(-142, -96, 294, 202, 18);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.roundRect(-148, -102, 294, 202, 18);
      ctx.fill();
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(-138, -92, 274, 182, 12);
      ctx.clip();
      ctx.fillStyle = '#FFE4EC';
      ctx.fillRect(-138, -92, 274, 182);
      drawClaudePuppet(ctx, 'momo', 0, 508, {
        facing: 'front',
        expr: 'grimace',
        momoOutfit: 'pink-tee',
        lookX: 0.9,
        time: t,
        scale: 0.45,
        shadow: false,
      });
      ctx.restore();
      ctx.restore();

      drawSticker(ctx, 1018, 502, 'ANNOYINGLY GOOD!', springPop(bl - 2.28, 0.18), {
        bg: ACCENT_PINK,
        fg: '#FFFFFF',
        border: '#FFFFFF',
        rot: -0.05,
        fontSize: 22,
      });
    }
    drawHudPill(ctx, 'COACH BIRDIE', ACCENT_GREEN);
  }
  // ── 5A) 10.70–12.22s: "'Don't try to fix it,' she wrote." ──
  else if (t < 12.22) {
    const bl = t - 10.7;
    const shake = getShake(bl, 0.18, 10, 0.22);
    ctx.save();
    ctx.translate(shake.x, shake.y);
    drawVectorToolboxGag(ctx, t);
    drawNoSymbol(ctx, W * 0.5, 342, 150, springPop(bl - 0.16, 0.18));
    drawSticker(ctx, W * 0.5, 132, 'DON’T TRY TO FIX IT!', springPop(bl - 0.05, 0.18), {
      bg: ACCENT_RED,
      fg: '#FFFFFF',
      border: '#FFFFFF',
      rot: -0.04,
      fontSize: 30,
    });
    ctx.restore();
    drawHudPill(ctx, 'RULE #1', ACCENT_RED);
  }
  // ── 5B) 12.22–13.98s: "'Don't say anything about Christmas.'" ──
  else if (t < 13.98) {
    const bl = t - 12.22;
    const shake = getShake(bl, 0.18, 10, 0.22);
    ctx.save();
    ctx.translate(shake.x, shake.y);
    drawVectorXmasGag(ctx, t);
    drawNoSymbol(ctx, W * 0.5, 342, 150, springPop(bl - 0.16, 0.18));
    drawSticker(ctx, W * 0.5, 132, 'NO CHRISTMAS JOKES!', springPop(bl - 0.05, 0.18), {
      bg: ACCENT_RED,
      fg: '#FFFFFF',
      border: '#FFFFFF',
      rot: 0.04,
      fontSize: 30,
    });
    ctx.restore();
    drawHudPill(ctx, 'RULE #2', ACCENT_RED);
  }
  // ── 5C) 13.98–16.80s: "'Just show up with snacks and let her be sad.'" ──
  else if (t < 16.8) {
    const bl = t - 13.98;
    drawSunburstBg(ctx, '#FFF5D6', '#FFE699', t);
    drawBirdieAvatar(ctx, 250, 326, 98, springPop(bl, 0.2));
    drawSticker(ctx, 250, 466, 'RULE #3', springPop(bl - 0.12, 0.18), {
      bg: ACCENT_TEAL,
      fg: '#FFFFFF',
      rot: -0.04,
      fontSize: 24,
    });

    const cardPop = springPop(bl - 0.06, 0.22);
    ctx.save();
    ctx.translate(772, 336);
    ctx.scale(cardPop, cardPop);
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.roundRect(-298, -198, 610, 404, 24);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.roundRect(-306, -206, 610, 404, 24);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = ACCENT_TEAL;
    ctx.beginPath();
    ctx.roundRect(-303, -203, 604, 72, [20, 20, 0, 0]);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 29px "Bricolage Grotesque", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('BIRDIE’S GAME PLAN', 0, -166);

    const items = [
      { label: 'Show up for Tori', at: 0.18 },
      { label: 'Bring snacks (2 bags!)', at: 0.8 },
      { label: 'Let her be sad', at: 1.5 },
    ];
    items.forEach((item, i) => {
      const y = -68 + i * 96;
      const on = bl >= item.at;
      const cp = on ? springPop(bl - item.at, 0.18) : 0;
      ctx.fillStyle = on ? '#DCFCE7' : '#F3F4F6';
      ctx.strokeStyle = on ? ACCENT_GREEN : '#D1D5DB';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(-258, y - 34, 516, 68, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = on ? ACCENT_GREEN : '#FFFFFF';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.roundRect(-236, y - 19, 38, 38, 9);
      ctx.fill();
      ctx.stroke();
      if (cp > 0.1) {
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 5.5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(-227, y);
        ctx.lineTo(-219, y + 8);
        ctx.lineTo(-206, y - 8);
        ctx.stroke();
      }
      ctx.fillStyle = INK;
      ctx.font = '900 25px "Nunito", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(item.label, -180, y + 1);
    });
    ctx.restore();
    drawHudPill(ctx, 'THE GAME PLAN', ACCENT_TEAL);
  }
  // ── 6A) 16.80–18.12s: "So I did." — Sunny outdoor sidewalk chip-bag run! ──
  else if (t < 18.12) {
    const bl = t - 16.8;
    const bounce = Math.abs(Math.sin(t * 16)) * 12;
    drawSunnySidewalk(ctx, t);
    drawSpeedLines(ctx, t, 'rgba(255,255,255,0.42)');
    const sc = 0.56 + bl * 0.04;
    const footY = 678 - bounce;
    drawClaudePuppet(ctx, 'momo', W * 0.5, footY, {
      facing: 'front',
      pose: 'walk',
      expr: 'laugh',
      momoOutfit: 'lavender-star',
      hideLeftArm: true,
      hideRightArm: true,
      walkCycle: t * 2.2,
      gait: 1,
      blink: blinkAt(t, 3.4, 0.2),
      time: t,
      scale: sc,
      shadow: true,
    });
    drawMomoHoldingTwoBags(ctx, W * 0.5, footY, sc, Math.sin(t * 16) * 8, 'run');

    drawSticker(ctx, 240, 152, 'MISSION: CHIPS!', springPop(bl - 0.06, 0.18), {
      bg: ACCENT_GOLD,
      rot: -0.06,
      fontSize: 25,
    });
    drawHudPill(ctx, 'NEXT DAY · ON MY WAY', ACCENT_GOLD);
  }
  // ── 6B) 18.12–19.38s: "I showed up with two bags of chips" — Tori's rug arrival! ──
  else if (t < 19.38) {
    const bl = t - 18.12;
    ctx.save();
    applyCamera(ctx, 640, 355, 1.0 + (bl / 1.26) * 0.06);
    drawToriDayBedroomFloor(ctx);

    const sc = 0.72;
    const momoX = 436;
    const toriX = 838;
    const footY = 1044;

    drawClaudePuppet(ctx, 'momo', momoX, footY, {
      facing: 'front',
      expr: 'sweet',
      momoOutfit: 'lavender-star',
      hideLeftArm: true,
      hideRightArm: true,
      lookX: 0.45,
      blink: blinkAt(t, 3.3, 0.4),
      breathe: true,
      time: t,
      scale: sc,
      shadow: false,
    });
    drawMomoHoldingTwoBags(ctx, momoX, footY, sc, Math.sin(t * 6) * 6, 'offer');

    drawClaudePuppet(ctx, 'tori', toriX, footY + 6, {
      facing: 'front',
      expr: 'worried',
      toriOutfit: 'mint-plum',
      tearStained: true,
      lookX: -0.45,
      lookY: 4,
      blink: blinkAt(t, 2.9, 1.2),
      breathe: true,
      time: t,
      scale: sc,
      shadow: false,
    });
    ctx.restore();

    const pulse = 1 + Math.sin(t * 10) * 0.18;
    drawSparkle(ctx, 272, 396, 17 * pulse);
    drawSparkle(ctx, 598, 386, 15 * pulse);
    drawSticker(ctx, 640, 126, '2x CHIP BAGS!', springPop(bl - 0.06, 0.18), {
      bg: ACCENT_GOLD,
      rot: -0.04,
      fontSize: 26,
    });
    drawHudPill(ctx, 'TORI’S ROOM', ACCENT_GOLD);
  }
  // ── 6C) 19.38–22.20s: "and kept my mouth shut, which was very hard for me." ──
  else if (t < 22.2) {
    const bl = t - 19.38;
    const shake = getShake(bl, 0.02, 7, 0.22);
    const focusX = bl < 1.3 ? 520 : 620;
    const zoom = bl < 1.3 ? 1.15 + bl * 0.05 : 1.06 + (bl - 1.3) * 0.04;
    ctx.save();
    applyCamera(ctx, focusX, 340, zoom, 0, shake.x, shake.y);
    drawToriDayBedroomFloor(ctx);

    const sc = 0.78;
    const momoX = 468;
    const toriX = 838;
    const footY = 1094;

    drawClaudePuppet(ctx, 'momo', momoX, footY, {
      facing: 'front',
      expr: 'worried',
      mouth: 'sweet',
      momoOutfit: 'lavender-star',
      headTiltDeg: 2.5,
      lookX: 0.45,
      blink: blinkAt(t, 3.4, 0.8),
      breathe: true,
      time: t,
      scale: sc,
      shadow: false,
    });
    drawPuffedZipOverlay(ctx, momoX, footY, sc, t);

    drawClaudePuppet(ctx, 'tori', toriX, footY + 6, {
      facing: 'front',
      expr: 'worried',
      toriOutfit: 'mint-plum',
      tearStained: true,
      lookY: 5,
      blink: blinkAt(t, 2.7, 0.4),
      breathe: true,
      time: t,
      scale: sc,
      shadow: false,
    });

    // Two unopened chip bags resting neatly on the sunflower rug!
    drawChipBag(ctx, 594, 594, 0.72, 'red', { rot: -0.1 });
    drawChipBag(ctx, 686, 596, 0.72, 'orange', { rot: 0.08 });
    ctx.restore();

    drawZipIcon(ctx, 224, 304, springPop(bl - 0.1, 0.2));
    drawSweatDrop(ctx, 566, 200, springPop(bl - 0.55, 0.18));
    drawSticker(ctx, 224, 204, 'MMMPH!!', springPop(bl - 0.25, 0.18), {
      bg: ACCENT_PINK,
      fg: '#FFFFFF',
      rot: -0.08,
      fontSize: 26,
    });
    drawHudPill(ctx, 'QUIET CHALLENGE: HARD', ACCENT_PINK);
  }
  // ── 7) 22.20–26.20s: "Tori cried, then laughed, then ate both bags." ──
  else if (t < 26.2) {
    const bl = t - 22.2;
    const sc = 0.76;
    const momoX = 442;
    const toriX = 832;
    const footY = 1084;

    if (bl < 1.3) {
      // 1 · CRIED
      ctx.save();
      applyCamera(ctx, 735, 344, 1.1 + (bl / 1.3) * 0.06);
      drawToriDayBedroomFloor(ctx);
      drawClaudePuppet(ctx, 'momo', momoX, footY, {
        facing: 'front',
        expr: 'sweet',
        momoOutfit: 'lavender-star',
        headTiltDeg: 5,
        lookX: 0.65,
        blink: blinkAt(t, 3.2, 0.2),
        time: t,
        scale: sc,
        shadow: false,
      });
      drawClaudePuppet(ctx, 'tori', toriX, footY + 4, {
        facing: 'front',
        expr: 'worried',
        toriOutfit: 'mint-plum',
        tearStained: true,
        blink: blinkAt(t, 2.5, 0.9),
        time: t,
        scale: sc,
        shadow: false,
      });
      drawChipBag(ctx, 594, 594, 0.72, 'red', { rot: -0.1 });
      drawChipBag(ctx, 686, 596, 0.72, 'orange', { rot: 0.08 });
      ctx.restore();
      drawHudPill(ctx, '1 · CRIED', ACCENT_BLUE);
    } else if (bl < 2.6) {
      // 2 · LAUGHED
      const b2 = bl - 1.3;
      ctx.save();
      applyCamera(ctx, 685, 344, 1.06 + (b2 / 1.3) * 0.06);
      drawToriDayBedroomFloor(ctx);
      drawClaudePuppet(ctx, 'momo', momoX, footY, {
        facing: 'front',
        expr: 'laugh',
        momoOutfit: 'lavender-star',
        lookX: 0.5,
        time: t,
        scale: sc,
        shadow: false,
      });
      drawClaudePuppet(ctx, 'tori', toriX, footY + 4, {
        facing: 'front',
        expr: 'laugh',
        toriOutfit: 'mint-plum',
        tearStained: false,
        time: t,
        scale: sc,
        shadow: false,
      });
      drawChipBag(ctx, 594, 594, 0.72, 'red', { rot: -0.1 });
      drawChipBag(ctx, 686, 596, 0.72, 'orange', { rot: 0.08 });
      ctx.restore();
      drawSparkle(ctx, 1020, 220, 19 * (1 + Math.sin(t * 11) * 0.18));
      drawSticker(ctx, 1030, 152, 'HAHA!', springPop(b2 - 0.05, 0.16), {
        bg: ACCENT_GOLD,
        rot: 0.08,
        fontSize: 28,
      });
      drawHudPill(ctx, '2 · LAUGHED', ACCENT_GOLD);
    } else {
      // 3 · BOTH BAGS GONE!
      const b3 = bl - 2.6;
      const shake = getShake(bl, 2.64, 6, 0.16);
      ctx.save();
      applyCamera(ctx, 640, 355, 1.03 + (b3 / 1.4) * 0.05, 0, shake.x, shake.y);
      drawToriDayBedroomFloor(ctx);
      drawClaudePuppet(ctx, 'momo', momoX, footY, {
        facing: 'front',
        expr: 'shock',
        momoOutfit: 'lavender-star',
        lookX: 0.65,
        time: t,
        scale: sc,
        shadow: false,
      });
      drawClaudePuppet(ctx, 'tori', toriX, footY + 4, {
        facing: 'front',
        expr: 'laugh',
        toriOutfit: 'mint-plum',
        hideLeftArm: true,
        hideRightArm: true,
        time: t,
        scale: sc,
        shadow: false,
      });
      drawToriMunchingChips(ctx, toriX, footY + 4, sc, t);
      // Empty crumpled red bag on the rug!
      drawChipBag(ctx, 626, 616, 0.92, 'red', { crumpled: true, rot: -0.22 });
      ctx.restore();

      drawSticker(ctx, 1004, 182, 'CRUNCH!', springPop(b3 - 0.04, 0.15), {
        bg: ACCENT_GOLD,
        rot: 0.07,
        fontSize: 28,
      });
      drawSticker(ctx, 250, 182, b3 > 0.65 ? '2/2 EMPTY!' : '1/2 EMPTY!', springPop(b3 - 0.25, 0.16), {
        bg: ACCENT_PINK,
        fg: '#FFFFFF',
        rot: -0.05,
        fontSize: 22,
      });
      drawHudPill(ctx, '3 · BOTH BAGS GONE', ACCENT_PINK);
    }
  }
  // ── 8) 26.20–27.70s: "It worked." + teasing buzz preview for Part B ──
  else {
    const bl = t - 26.2;
    ctx.save();
    applyCamera(ctx, 640, 344, 1.06 + (bl / 1.5) * 0.06);
    drawToriDayBedroomFloor(ctx);
    const sc = 0.82;
    drawClaudePuppet(ctx, 'momo', 456, 1140, {
      facing: 'front',
      expr: 'sweet',
      momoOutfit: 'lavender-star',
      headTiltDeg: 3,
      blink: blinkAt(t, 3.6, 0.2),
      time: t,
      scale: sc,
      shadow: false,
    });
    drawClaudePuppet(ctx, 'tori', 824, 1144, {
      facing: 'front',
      expr: 'laugh',
      toriOutfit: 'mint-plum',
      headTiltDeg: -3,
      time: t,
      scale: sc,
      shadow: false,
    });
    // Both empty crumpled chip bags on the rug
    drawChipBag(ctx, 594, 616, 0.88, 'red', { crumpled: true, rot: -0.22 });
    drawChipBag(ctx, 692, 620, 0.86, 'orange', { crumpled: true, rot: 0.26 });
    ctx.restore();

    drawSparkle(ctx, 232, 178, 24 * springPop(bl - 0.08, 0.2));
    drawSparkle(ctx, 1044, 178, 20 * springPop(bl - 0.18, 0.2));
    drawSticker(ctx, 640, 146, 'IT WORKED! ✓', springPop(bl - 0.05, 0.2), {
      bg: ACCENT_GREEN,
      fg: '#FFFFFF',
      border: '#FFFFFF',
      rot: -0.03,
      fontSize: 32,
    });
    if (bl > 1.0) {
      const bp = clamp01((bl - 1.0) / 0.5);
      ctx.save();
      ctx.fillStyle = `rgba(56, 189, 248, ${(bp * 0.26).toFixed(3)})`;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
      drawSticker(ctx, 1020, 560, 'NEXT: PART B →', springPop(bl - 1.04, 0.18), {
        bg: ACCENT_RED,
        fg: '#FFFFFF',
        rot: -0.04,
        fontSize: 20,
      });
    }
    drawHudPill(ctx, 'SECTION 2A · END', ACCENT_GREEN);
  }

  if (captionsOn) {
    drawCaptions(ctx, t);
  }
}
