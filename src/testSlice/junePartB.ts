// STAGE 2 — Pure Vector + Real Rigged Puppets: Last June, Part B (66.15–85.55s global / 23.90–43.30s local)
// Shot-for-shot build matching the approved Stage 1 animatic using the user's real puppets:
//   - Momo: drawClaudePuppet(ctx, 'momo', ..., { momoOutfit: 'pink-tee' }) + exact back-view wavy hair & notched bows
//   - Dad:  drawPlaidDadPuppet(...) faithful port of attached plaid-guy-puppet_30f7e1fe.html inside sunset truck cab
//   - Mom:  drawTealPoloMomPuppet(...) faithful port of attached teal-polo-puppet__1__ca7f3878.html behind evening service counter
// Uses Momo's official pipeline bedroom (assets.momoBedroomJune) & night kitchen (assets.momoKitchenNight)!

import { computeSixTricksLipSync, drawClaudePuppet } from './claudePuppets';
import { drawCerealBowl, drawContactShadow, getSliceAssets } from './environments2d';
import { drawPlaidDadPuppet } from './plaidDadPuppet';
import { drawTealPoloMomPuppet } from './tealPoloMomPuppet';
import { sliceAudio } from './sliceAudio';
import { C2, SLICE_H, SLICE_W } from './timeline';

const W = SLICE_W;
const H = SLICE_H;
const INK = '#18141E';
const MOMO_INK = '#3a1520';
const MOMO_SKIN = '#f2b083';
const MOMO_HAIR = '#2e1519';
const MOMO_HAIR_SHINE = '#5b4247';
const MOMO_TEE = '#db96a8';
const MOMO_JEANS = '#6c94b8';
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

function getShake(local: number, trigger: number, amp = 9, dur = 0.22): { x: number; y: number } {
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

function drawLateAfternoonGrade(ctx: CanvasRenderingContext2D, strength = 0.14) {
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, `rgba(255, 178, 128, ${strength})`);
  g.addColorStop(0.55, `rgba(255, 210, 170, ${(strength * 0.4).toFixed(3)})`);
  g.addColorStop(1, `rgba(98, 146, 214, ${(strength * 1.15).toFixed(3)})`);
  ctx.save();
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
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
  ctx.fillText(text, 47, 43);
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

function drawBrushBadge(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = ACCENT_GOLD;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(0, 0, 32, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.rotate(-0.68);
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.roundRect(-5, -20, 10, 28, 4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#4B8BF5';
  ctx.beginPath();
  ctx.moveTo(-7, 8);
  ctx.lineTo(7, 8);
  ctx.quadraticCurveTo(8, 22, 0, 26);
  ctx.quadraticCurveTo(-8, 22, -7, 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawCurvedArrow(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  cx: number,
  cy: number,
  ex: number,
  ey: number,
  color = ACCENT_GOLD,
  scale = 1
) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = clamp01(scale);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(sx, sy);
  ctx.quadraticCurveTo(cx, cy, ex, ey);
  ctx.stroke();
  ctx.strokeStyle = color;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(sx, sy);
  ctx.quadraticCurveTo(cx, cy, ex, ey);
  ctx.stroke();
  const ang = Math.atan2(ey - cy, ex - cx);
  ctx.translate(ex, ey);
  ctx.rotate(ang);
  ctx.fillStyle = color;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(14, 0);
  ctx.lineTo(-14, -14);
  ctx.lineTo(-10, 0);
  ctx.lineTo(-14, 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawMomoPointedBow(ctx: CanvasRenderingContext2D, x: number, y: number, scale = 1, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scale, scale);
  // Two long trailing notched vertical ribbon tails (exact user back-view ref!)
  for (const s of [-1, 1]) {
    ctx.fillStyle = s < 0 ? BOW_PINK : BOW_SHADE;
    ctx.strokeStyle = MOMO_INK;
    ctx.lineWidth = 4;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(s * 2, 2);
    ctx.lineTo(s * 26, 98);
    ctx.lineTo(s * 16, 86);
    ctx.lineTo(s * 8, 102);
    ctx.lineTo(s * 0, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  // Sleek pointed bow wings
  for (const s of [-1, 1]) {
    ctx.fillStyle = BOW_PINK;
    ctx.strokeStyle = MOMO_INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(s * 26, -24, s * 42, -14);
    ctx.lineTo(s * 34, 16);
    ctx.quadraticCurveTo(s * 16, 16, 0, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.fillStyle = BOW_PINK;
  ctx.beginPath();
  ctx.roundRect(-8, -8, 16, 16, 5);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

// Foreground OTS Momo matching exact back-view reference (wavy dark brown hair + crown gloss + long notched pink bows)
function drawMomoBackOTS(ctx: CanvasRenderingContext2D, x: number, y: number, scale = 1, lean = 0) {
  ctx.save();
  ctx.translate(x + lean, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = MOMO_TEE;
  ctx.strokeStyle = MOMO_INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-136, 260);
  ctx.quadraticCurveTo(-130, 88, -68, 66);
  ctx.lineTo(68, 66);
  ctx.quadraticCurveTo(132, 88, 146, 260);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Warm peach neck/cheek peeking right edge
  ctx.fillStyle = MOMO_SKIN;
  ctx.beginPath();
  ctx.ellipse(90, -56, 34, 52, 0.14, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Long flowing wavy dark chocolate brown hair
  ctx.fillStyle = MOMO_HAIR;
  ctx.strokeStyle = MOMO_INK;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.moveTo(-12, -206);
  ctx.bezierCurveTo(96, -210, 128, -110, 106, 22);
  ctx.bezierCurveTo(98, 96, 118, 180, 96, 250);
  ctx.lineTo(-150, 250);
  ctx.bezierCurveTo(-174, 152, -138, 86, -148, -14);
  ctx.bezierCurveTo(-152, -124, -108, -204, -12, -206);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Glossy crown shine arcs
  ctx.strokeStyle = MOMO_HAIR_SHINE;
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-84, -130);
  ctx.quadraticCurveTo(-18, -176, 56, -150);
  ctx.stroke();

  // Twin sleek pointed pastel pink bows
  drawMomoPointedBow(ctx, -98, -108, 0.96, -0.22);
  drawMomoPointedBow(ctx, 44, -102, 1.04, 0.12);
  ctx.restore();
}

function drawBirdieAvatar(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, wink = true) {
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
  ctx.fillStyle = '#CBEFE8';
  ctx.beginPath();
  ctx.ellipse(0, 34, 21, 21, 0, 0, TAU);
  ctx.fill();
  // Head tuft
  ctx.fillStyle = '#4B90B0';
  ctx.beginPath();
  ctx.moveTo(-8, -28);
  ctx.lineTo(0, -44);
  ctx.lineTo(8, -28);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Round bird head
  ctx.fillStyle = '#68B4D4';
  ctx.beginPath();
  ctx.arc(0, -4, 27, 0, TAU);
  ctx.fill();
  ctx.stroke();
  // Beak
  ctx.fillStyle = '#F4A246';
  ctx.beginPath();
  ctx.moveTo(-7, 0);
  ctx.lineTo(7, 0);
  ctx.lineTo(0, 12);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Glasses + sly wink!
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.arc(-11, -6, 10, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(11, -6, 10, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-1, -6);
  ctx.lineTo(1, -6);
  ctx.stroke();
  // Left open eye
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(-11, -6, 3.8, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-12, -7.8, 1.4, 0, TAU);
  ctx.fill();
  // Right sly wink
  if (wink) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(6, -5);
    ctx.quadraticCurveTo(11, -11, 16, -5);
    ctx.stroke();
  } else {
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(11, -6, 3.8, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
  ctx.restore();
}

function drawLaptopOTS(
  ctx: CanvasRenderingContext2D,
  lx: number,
  ly: number,
  lw: number,
  lh: number,
  drawScreen: (sx: number, sy: number, sw: number, sh: number) => void
) {
  inkRect(ctx, lx - 36, ly + lh - 10, lw + 72, 34, '#D1D9E4', 5, 10);
  inkRect(ctx, lx, ly, lw, lh, '#303444', 5.5, 22);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(lx + 16, ly + 16, lw - 32, lh - 32, 12);
  ctx.clip();
  drawScreen(lx + 16, ly + 16, lw - 32, lh - 32);
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.roundRect(lx + 16, ly + 16, lw - 32, lh - 32, 12);
  ctx.stroke();
}

function drawChatBubble(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  lines: string[],
  scale: number,
  opts: { bg?: string; fg?: string; border?: string; fontSize?: number; width?: number } = {}
) {
  if (scale <= 0.02) return;
  const { bg = '#FFFFFF', fg = INK, border = '#2678A8', fontSize = 22, width = 304 } = opts;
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
  ctx.lineWidth = 4;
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

// Cute open A4 sketchbook drawing of a horse being shaded with blue colored pencil
function drawBlueShadedHorsePage(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale: number, shadeAmt: number) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  // Open sketchbook spread
  inkRect(ctx, -310, -180, 620, 360, '#3C4658', 5.5, 16);
  inkRect(ctx, -296, -168, 290, 336, '#FAF6EC', 4, 8);
  inkRect(ctx, 4, -168, 292, 336, '#FFFDF7', 4, 8);
  // Soft cool blue shaded horse on right page
  ctx.save();
  ctx.translate(148, 8);
  // Body & neck
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#332824';
  ctx.lineWidth = 4.5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.ellipse(0, 12, 74, 42, -0.05, 0, TAU);
  ctx.fill();
  ctx.stroke();
  // Legs
  for (const lx of [-50, -24, 24, 48]) {
    ctx.beginPath();
    ctx.roundRect(lx - 7, 36, 14, 62, 6);
    ctx.fill();
    ctx.stroke();
  }
  // Neck & head
  ctx.beginPath();
  ctx.moveTo(42, -8);
  ctx.quadraticCurveTo(68, -74, 92, -82);
  ctx.quadraticCurveTo(126, -78, 124, -44);
  ctx.quadraticCurveTo(100, -34, 80, -38);
  ctx.quadraticCurveTo(66, -10, 56, 22);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Ear & eye & mane
  ctx.beginPath();
  ctx.moveTo(82, -78);
  ctx.lineTo(74, -102);
  ctx.lineTo(94, -84);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#332824';
  ctx.beginPath();
  ctx.arc(98, -64, 3.5, 0, TAU);
  ctx.fill();
  // Soft animated blue shadow strokes along belly & right flank!
  ctx.save();
  ctx.globalAlpha = 0.25 + clamp01(shadeAmt) * 0.55;
  ctx.fillStyle = '#5B9BD5';
  ctx.beginPath();
  ctx.ellipse(-6, 30, 62, 22, -0.05, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = '#3A79B8';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(-48 + i * 16, 22);
    ctx.lineTo(-34 + i * 16, 42);
    ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
  ctx.restore();
}

// Hilarious amateur pencil drawing of a fat round sausage-finger hand!
function drawSausageHandSketch(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale: number) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  inkRect(ctx, -310, -180, 620, 360, '#3C4658', 5.5, 16);
  inkRect(ctx, -296, -168, 290, 336, '#FAF6EC', 4, 8);
  inkRect(ctx, 4, -168, 292, 336, '#FFFDF7', 4, 8);

  ctx.save();
  ctx.translate(148, 24);
  ctx.strokeStyle = '#4A4340';
  ctx.fillStyle = '#F3EFE6';
  ctx.lineWidth = 4.5;
  ctx.lineJoin = 'round';
  // Palm
  ctx.beginPath();
  ctx.ellipse(0, 28, 66, 62, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();
  // Five hilarious lumpy sausage-link fingers!
  const fingers = [
    { x: -64, y: 12, ang: -1.1, links: 2 },
    { x: -42, y: -38, ang: -0.35, links: 3 },
    { x: -8, y: -56, ang: -0.05, links: 3 },
    { x: 28, y: -42, ang: 0.25, links: 3 },
    { x: 58, y: -10, ang: 0.65, links: 2 },
  ];
  for (const f of fingers) {
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.ang);
    for (let i = 0; i < f.links; i++) {
      ctx.beginPath();
      ctx.ellipse(0, -16 - i * 24, 15, 16, 0, 0, TAU);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
  ctx.restore();
}

function drawBedroomSeatedMomo(ctx: CanvasRenderingContext2D, floorY: number, globalT: number, holdBook = false) {
  const seatTopY = floorY - (1300 - 892) * 0.34;
  // Wooden desk behind-legs
  inkRect(ctx, 566, floorY - 196, 16, 196, '#8A5634', 4.5);
  inkRect(ctx, 840, floorY - 196, 16, 196, '#8A5634', 4.5);

  // Chair back & seat
  inkRect(ctx, 430, seatTopY - 108, 20, 126, '#A66E45', 4.5, 6);
  inkRect(ctx, 436, seatTopY + 12, 16, floorY - (seatTopY + 12), '#8A5634', 4);
  inkRect(ctx, 534, seatTopY + 12, 16, floorY - (seatTopY + 12), '#8A5634', 4);
  inkRect(ctx, 430, seatTopY, 128, 20, '#BA7D4B', 4.5, 6);

  drawContactShadow(ctx, 505, floorY + 2, 76, 12);
  // Real rigged seated side-right Momo puppet (pink-tee June outfit!)
  drawClaudePuppet(ctx, 'momo', 528, floorY, {
    facing: 'side-right',
    momoOutfit: 'pink-tee',
    seated: true,
    expr: 'sweet',
    blink: blinkAt(globalT, 3.2, 0.3),
    lookX: 6,
    headTiltDeg: 1.5,
    scale: 0.34,
    time: globalT,
    shadow: false,
  });

  // Wooden desk top & front legs
  const deskX = 556;
  const deskTopY = floorY - 198;
  inkRect(ctx, deskX + 12, deskTopY + 26, 18, floorY - (deskTopY + 26), '#9E653D', 4.5);
  inkRect(ctx, deskX + 286, deskTopY + 26, 18, floorY - (deskTopY + 26), '#9E653D', 4.5);
  inkRect(ctx, deskX, deskTopY, 316, 26, '#DE9F68', 5, 6);

  // Silver 14-inch laptop on desk
  inkRect(ctx, deskX + 22, deskTopY - 10, 128, 12, '#D0D8E2', 4, 4);
  ctx.save();
  ctx.translate(deskX + 146, deskTopY - 6);
  ctx.rotate(-0.22);
  inkRect(ctx, -6, -98, 12, 100, '#B9C4D2', 4, 4);
  ctx.fillStyle = '#B8F0EA';
  ctx.fillRect(-10, -90, 6, 82);
  ctx.restore();

  if (holdBook) {
    // Open sketchbook held cleanly right between Momo & laptop camera
    ctx.save();
    ctx.translate(deskX + 54, deskTopY - 82);
    ctx.rotate(-0.14);
    inkRect(ctx, -44, -34, 88, 68, '#FFFDF7', 4.5, 6);
    ctx.fillStyle = '#5B9BD5';
    ctx.beginPath();
    ctx.ellipse(2, 4, 24, 14, -0.1, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
}

function drawFlippingCalendar(ctx: CanvasRenderingContext2D, x: number, y: number, elapsed: number) {
  const sp = springPop(elapsed, 0.22);
  if (sp <= 0.02) return;
  const weekIdx = Math.min(2, Math.floor(elapsed / 0.65));
  const label = ['WEEK 1', 'WEEK 2', 'WEEK 3'][weekIdx];
  const flipPhase = (elapsed % 0.65) / 0.65;
  const flipBounce = flipPhase < 0.22 ? 1 - Math.sin((flipPhase / 0.22) * Math.PI) * 0.2 : 1;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(0.05);
  ctx.scale(sp, sp * flipBounce);
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(-72 + 5, -62 + 6, 144, 124, 14);
  ctx.fill();
  inkRect(ctx, -72, -62, 144, 124, '#FFFDF7', 4.5, 14);
  ctx.fillStyle = ACCENT_RED;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.roundRect(-72, -62, 144, 38, [12, 12, 0, 0]);
  ctx.fill();
  ctx.stroke();
  for (const rx of [-38, 38]) {
    inkRect(ctx, rx - 6, -72, 12, 22, '#FFFFFF', 3, 6);
  }
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 18px "Bricolage Grotesque", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ON THE ROAD', 0, -42);
  ctx.fillStyle = INK;
  ctx.font = '900 32px "Bricolage Grotesque", sans-serif';
  ctx.fillText(label, 0, 22);
  ctx.restore();
}

function drawClockIcon(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, t: number, scale = 1) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(4, 5, r, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#FFFDF7';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  const minAng = t * 7.5 - Math.PI * 0.5;
  const hrAng = t * 0.85 - Math.PI * 0.5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(hrAng) * (r * 0.48), Math.sin(hrAng) * (r * 0.48));
  ctx.stroke();
  ctx.strokeStyle = ACCENT_RED;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(minAng) * (r * 0.72), Math.sin(minAng) * (r * 0.72));
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(0, 0, 4.5, 0, TAU);
  ctx.fill();
  ctx.restore();
}

// ── Sunset Highway Truck Cab Interior (Pure Bold-Outlined Loud House Vector!) ──
function drawDadTruckScene(ctx: CanvasRenderingContext2D, bl: number, globalT: number) {
  // Base warm sunset sky across both windows
  const sky = ctx.createLinearGradient(0, 0, 0, 440);
  sky.addColorStop(0, '#967BB8');
  sky.addColorStop(0.52, '#F4A273');
  sky.addColorStop(1, '#FFE3A3');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 480);

  // Soft sunset clouds drifting slowly right-to-left
  ctx.fillStyle = 'rgba(255, 228, 192, 0.78)';
  for (let i = 0; i < 5; i++) {
    const cx = ((i * 310 - bl * 26) % 1560 + 1560) % 1560 - 160;
    const cy = 122 + (i % 2) * 46;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 98, 22, 0, 0, TAU);
    ctx.ellipse(cx - 42, cy + 6, 56, 16, 0, 0, TAU);
    ctx.ellipse(cx + 46, cy + 5, 62, 17, 0, 0, TAU);
    ctx.fill();
  }

  // ── 1) CONTINUOUS ROADSIDE PANORAMA across ALL windows (NO road asphalt or dashed lines anywhere!) ──
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 74, W + 10, 412);
  ctx.clip();

  // Distant sunset purple-sage hills (slow parallax)
  ctx.fillStyle = '#9E85A3';
  ctx.beginPath();
  ctx.moveTo(-40, 490);
  for (let x = -40; x <= W + 120; x += 120) {
    const shift = (bl * 22) % 240;
    const y = 266 + Math.sin((x + shift) * 0.011) * 26 + Math.cos((x + shift) * 0.023) * 10;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W + 120, 490);
  ctx.closePath();
  ctx.fill();

  // Mid-ground warm olive hillside (medium parallax)
  ctx.fillStyle = '#7C9366';
  ctx.beginPath();
  ctx.moveTo(-40, 490);
  for (let x = -40; x <= W + 120; x += 90) {
    const shift = (bl * 64) % 360;
    const y = 304 + Math.sin((x + shift) * 0.014) * 18;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W + 120, 490);
  ctx.closePath();
  ctx.fill();

  // Utility poles + sagging power lines scrolling past across the whole view
  const poleSpacing = 340;
  const poleOffset = (bl * 210) % poleSpacing;
  ctx.strokeStyle = '#3B3230';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  for (let p = -1; p <= 5; p++) {
    const x1 = p * poleSpacing - poleOffset;
    const x2 = (p + 1) * poleSpacing - poleOffset;
    ctx.moveTo(x1, 168);
    ctx.quadraticCurveTo((x1 + x2) * 0.5, 212, x2, 168);
    ctx.moveTo(x1, 186);
    ctx.quadraticCurveTo((x1 + x2) * 0.5, 228, x2, 186);
  }
  ctx.stroke();
  for (let p = -1; p <= 5; p++) {
    const px = p * poleSpacing - poleOffset;
    ctx.fillStyle = '#5A4032';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.fillRect(px - 6, 152, 12, 232);
    ctx.strokeRect(px - 6, 152, 12, 232);
    ctx.fillRect(px - 28, 162, 56, 8);
    ctx.strokeRect(px - 28, 162, 56, 8);
  }

  // Roadside trees with trunks & rounded Loud House foliage (mid-fast parallax)
  const treeSpacing = 210;
  const treeOffset = (bl * 155) % treeSpacing;
  for (let i = -1; i <= 8; i++) {
    const tx = i * treeSpacing - treeOffset + (i % 2) * 32;
    const th = 78 + (i % 3) * 20;
    ctx.fillStyle = '#6B4734';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.fillRect(tx - 9, 344 - th * 0.45, 18, th * 0.45 + 34);
    ctx.strokeRect(tx - 9, 344 - th * 0.45, 18, th * 0.45 + 34);
    ctx.fillStyle = i % 2 === 0 ? '#557E48' : '#658F50';
    ctx.beginPath();
    ctx.arc(tx, 344 - th * 0.65, 36 + (i % 2) * 8, 0, TAU);
    ctx.arc(tx - 24, 344 - th * 0.48, 25, 0, TAU);
    ctx.arc(tx + 24, 344 - th * 0.46, 26, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 220, 148, 0.28)';
    ctx.beginPath();
    ctx.arc(tx + 10, 344 - th * 0.68, 22, -Math.PI * 0.5, Math.PI * 0.35);
    ctx.fill();
  }

  // Lush continuous bushes & shrubs lining the roadside (fast parallax)
  const bushSpacing = 96;
  const bushOffset = (bl * 265) % bushSpacing;
  for (let i = -1; i <= 15; i++) {
    const bx = i * bushSpacing - bushOffset;
    const br = 30 + ((i * 7) % 14);
    ctx.fillStyle = i % 2 === 0 ? '#456D3B' : '#4E7A42';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(bx, 384, br, Math.PI, 0);
    ctx.lineTo(bx + br, 412);
    ctx.lineTo(bx - br, 412);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Grassy verge / dirt-gravel roadside walkway shoulder right beside the truck
  ctx.fillStyle = '#9BAE62';
  ctx.fillRect(-10, 382, W + 20, 22);
  ctx.fillStyle = '#C9B18A'; // warm sandy roadside walkway/shoulder
  ctx.fillRect(-10, 404, W + 20, 86);
  ctx.strokeStyle = '#9C835E';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-10, 404);
  ctx.lineTo(W + 10, 404);
  ctx.stroke();

  // Horizontal pebbles/grass tufts zipping by on the shoulder
  const tuftOffset = (bl * 340) % 110;
  ctx.fillStyle = '#9A825C';
  for (let i = -1; i <= 14; i++) {
    const fx = i * 110 - tuftOffset;
    ctx.beginPath();
    ctx.ellipse(fx, 422 + (i % 2) * 10, 12, 3, 0, 0, TAU);
    ctx.fill();
  }

  // Crisp metallic highway guardrail & scrolling posts across the full roadside edge
  const postSpacing = 92;
  const postOffset = (bl * 340) % postSpacing;
  ctx.fillStyle = '#7A818E';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  for (let i = -1; i <= 16; i++) {
    const px = i * postSpacing - postOffset;
    ctx.fillRect(px, 376, 10, 48);
    ctx.strokeRect(px, 376, 10, 48);
  }
  ctx.fillStyle = '#C8D0DC';
  ctx.fillRect(-10, 378, W + 20, 18);
  ctx.strokeRect(-10, 378, W + 20, 18);
  ctx.fillStyle = '#9BA5B5';
  ctx.fillRect(-10, 386, W + 20, 6);
  ctx.restore();

  // Exterior side-view mirror mounted outside Dad's window right beside the pillar
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(648, 210);
  ctx.lineTo(596, 210);
  ctx.moveTo(676, 354);
  ctx.lineTo(596, 354);
  ctx.stroke();
  inkRect(ctx, 566, 198, 42, 168, '#4E5664', 5, 10);
  inkRect(ctx, 574, 208, 26, 110, '#C7D6E8', 3, 6);
  inkRect(ctx, 574, 326, 26, 30, '#B0C2D8', 3, 4);

  // Side cab rear wall & roof visor
  ctx.fillStyle = '#C9CBD2';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.fillRect(0, 0, 220, H);
  ctx.strokeRect(-4, -4, 224, H + 8);
  // Small rear sleeper window showing sunset sky + bushes too
  inkRect(ctx, 18, 128, 146, 184, '#A88FB8', 5, 18);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(21, 131, 140, 178, 15);
  ctx.clip();
  ctx.fillStyle = sky;
  ctx.fillRect(18, 128, 146, 184);
  ctx.fillStyle = '#557E48';
  const rOff = ((bl * 155) % 180);
  ctx.beginPath();
  ctx.arc(40 - rOff * 0.4 + 40, 276, 44, Math.PI, 0);
  ctx.arc(110 - rOff * 0.4 + 40, 280, 48, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#C9B18A';
  ctx.fillRect(18, 274, 146, 42);
  ctx.restore();
  ctx.fillStyle = '#535A68';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.fillRect(0, 0, W, 74);
  ctx.strokeRect(-4, -4, W + 8, 78);

  // Diagonal cab pillar separating driver side window & wide front windshield
  ctx.fillStyle = '#4B505E';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(648, 74);
  ctx.lineTo(724, 74);
  ctx.lineTo(816, 456);
  ctx.lineTo(740, 456);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Rearview mirror
  ctx.fillStyle = '#3B3F4A';
  inkRect(ctx, 908, 128, 118, 42, '#DCE4EE', 5, 10);

  // Tall supportive trucker seat behind Dad
  inkRect(ctx, 180, 272, 178, 360, '#5A616E', 6, 36);
  inkRect(ctx, 200, 286, 134, 240, '#6B7382', 0, 24);

  // Real rigged Plaid-Shirt Dad Puppet (faithful port of user's plaid-guy-puppet_30f7e1fe.html!)
  drawPlaidDadPuppet(ctx, 412, 826, {
    facing: 'side-right',
    seated: true,
    wheelGrip: true,
    expr: 'weary',
    blink: blinkAt(globalT, 3.6, 0.8),
    lookX: 6,
    headTiltDeg: Math.sin(globalT * 1.4) * 1.4,
    scale: 0.56,
    time: globalT,
  });

  // Large semi-truck dashboard & steering wheel rim gripped near Dad's hands
  ctx.fillStyle = '#3C414E';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(660, 420);
  ctx.lineTo(W + 10, 470);
  ctx.lineTo(W + 10, H + 10);
  ctx.lineTo(540, H + 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Steering wheel
  ctx.save();
  ctx.translate(650, 502);
  ctx.rotate(-0.42 + Math.sin(bl * 2.1) * 0.04);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 30;
  ctx.beginPath();
  ctx.ellipse(0, 0, 110, 42, 0, 0, TAU);
  ctx.stroke();
  ctx.strokeStyle = '#3A3E4B';
  ctx.lineWidth = 18;
  ctx.stroke();
  ctx.restore();

  // Cute tiny framed photo of Momo (dark hair + pink bows) right on Dad's dashboard!
  ctx.save();
  ctx.translate(932, 398);
  ctx.rotate(-0.08);
  inkRect(ctx, -40, -48, 80, 96, '#A36B43', 4.5, 8);
  inkRect(ctx, -31, -38, 62, 76, '#FFE6EC', 3, 4);
  ctx.fillStyle = MOMO_HAIR;
  ctx.beginPath();
  ctx.arc(0, -10, 20, 0, TAU);
  ctx.fill();
  ctx.fillStyle = MOMO_SKIN;
  ctx.beginPath();
  ctx.arc(0, -2, 13, 0, TAU);
  ctx.fill();
  ctx.fillStyle = BOW_PINK;
  ctx.beginPath();
  ctx.arc(-14, -18, 6, 0, TAU);
  ctx.arc(14, -18, 6, 0, TAU);
  ctx.fill();
  ctx.fillStyle = MOMO_TEE;
  ctx.fillRect(-14, 12, 28, 24);
  ctx.restore();
}

// ── Mom's Evening Service Counter Scene (Warm Lamp + Twilight Slate Blue Window!) ──
function drawMomShiftScene(ctx: CanvasRenderingContext2D, globalT: number) {
  // Warm cream shop wall
  ctx.fillStyle = '#E8D6BE';
  ctx.fillRect(0, 0, W, H);
  // Subtle framed wall art shapes (zero text)
  inkRect(ctx, 160, 146, 178, 138, '#536278', 5, 8);
  inkRect(ctx, 174, 160, 150, 110, '#3D4859', 0, 4);
  inkRect(ctx, 646, 170, 92, 112, '#F4A261', 4.5, 8);

  // Twilight slate blue shop window & door on the right
  inkRect(ctx, 848, 42, 420, 420, '#6B88B4', 7, 6);
  ctx.fillStyle = '#506B94';
  ctx.fillRect(852, 270, 150, 190);
  ctx.fillRect(1080, 236, 180, 224);
  inkRect(ctx, 850, 42, 118, 420, '#9E6E47', 6, 4);
  inkRect(ctx, 868, 74, 82, 300, '#7292C2', 4.5, 4);

  // Cozy golden overhead pendant lamp cone
  const cone = ctx.createRadialGradient(690, 90, 20, 650, 320, 460);
  cone.addColorStop(0, 'rgba(255, 224, 142, 0.52)');
  cone.addColorStop(1, 'rgba(255, 224, 142, 0)');
  ctx.fillStyle = cone;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(690, 0);
  ctx.lineTo(690, 86);
  ctx.stroke();
  ctx.fillStyle = '#D99B4E';
  ctx.beginPath();
  ctx.moveTo(610, 142);
  ctx.quadraticCurveTo(690, 62, 770, 142);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFF7D6';
  ctx.beginPath();
  ctx.arc(690, 144, 18, 0, Math.PI);
  ctx.fill();
  ctx.stroke();

  // Real attached teal-polo Mom puppet (side view rubbing back of neck after double shift!)
  drawTealPoloMomPuppet(ctx, 430, 1072, {
    facing: 'side-right',
    expr: 'worried',
    rubNeck: true,
    blink: blinkAt(globalT, 3.4, 0.5),
    scale: 0.74,
    time: globalT,
  });

  // Waist-height service counter + register + coffee cup + tip jar
  inkRect(ctx, -10, 502, W + 20, 230, '#DE9F68', 6);
  inkRect(ctx, -10, 566, W + 20, 170, '#B87A48', 5.5);
  inkRect(ctx, 720, 396, 134, 108, '#D0D6DE', 5, 10);
  inkRect(ctx, 738, 358, 92, 42, '#DCE4EE', 4.5, 6);
  inkRect(ctx, 882, 422, 62, 82, '#B6DED8', 4.5, 14);
  inkRect(ctx, 636, 432, 48, 72, '#FFFDF7', 4.5, 6);
}

// ── Main Stage 2 Pure Vector + Rigged Puppet Renderer: Last June, Part B (66.15–85.55s) ──
export function renderJunePartB(ctx: CanvasRenderingContext2D, globalT: number) {
  const assets = getSliceAssets();
  const local = Math.max(0, globalT - C2);
  const voiceAmp = sliceAudio.hasClip(1) ? sliceAudio.getVoiceAmplitudeAt(globalT) : -1;

  // Beat 1 (23.90–25.55s): "She started teaching me things." — Teal wipe opens to Momo's sketchbook!
  if (local < 25.55) {
    const bl = local - 23.9;
    const p = easeOutCubic(bl / 1.65);

    ctx.save();
    applySafeCamera(ctx, 660, 358, 1.04 + p * 0.08);
    ctx.save();
    applySafeCamera(ctx, 680, 290, 1.48);
    ctx.drawImage(assets.momoBedroomJune, 0, 0, W, H);
    ctx.restore();
    drawLateAfternoonGrade(ctx, 0.14);
    inkRect(ctx, -40, 536, W + 80, 220, '#DE9F68', 5.5);
    drawBlueShadedHorsePage(ctx, 742, 428, 1.04, 0.15 + p * 0.25);
    drawMomoBackOTS(ctx, 250, 446, 1.24);
    ctx.restore();

    const cardP = springPop(local - 24.15, 0.22);
    drawSticker(ctx, 980, 134, 'ART LESSON #1', cardP, { bg: ACCENT_GOLD, fg: INK, rot: 0.05, fontSize: 30 });
    drawBrushBadge(ctx, 816, 136, cardP);

    if (bl < 0.36) {
      const wp = easeInOutCubic(bl / 0.36);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, H);
      ctx.arc(640, 360, wp * 980, 0, TAU, true);
      ctx.fillStyle = ACCENT_TEAL;
      ctx.fill();
      ctx.restore();
    }
    drawHudPill(ctx, 'LAST JUNE · ART LESSONS', ACCENT_TEAL);
  }
  // Beat 2 (25.55–26.60s): "How to shade." — Tight sketchbook + animated blue pencil shading!
  else if (local < 26.6) {
    const bl = local - 25.55;
    const p = easeOutCubic(bl / 1.05);
    ctx.save();
    applySafeCamera(ctx, 720, 408, 1.22 + p * 0.12);
    ctx.drawImage(assets.momoBedroomJune, 0, 0, W, H);
    drawLateAfternoonGrade(ctx, 0.14);
    inkRect(ctx, -40, 520, W + 80, 240, '#DE9F68', 5.5);
    drawBlueShadedHorsePage(ctx, 720, 414, 1.18, p);

    // Animated blue colored pencil gliding across the horse's shadow side!
    const px = 696 + Math.sin(bl * 16) * 28;
    const py = 414 + Math.cos(bl * 16) * 8;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(-0.65);
    inkRect(ctx, -6, -128, 14, 114, '#3B82F6', 4, 4);
    ctx.fillStyle = '#F6D7B0';
    ctx.beginPath();
    ctx.moveTo(-6, -14);
    ctx.lineTo(8, -14);
    ctx.lineTo(1, 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.restore();

    const ap = springPop(bl - 0.08, 0.2);
    drawCurvedArrow(ctx, 910, 180, 810, 260, 725, 345, ACCENT_GOLD, ap);
    drawSticker(ctx, 988, 152, 'LIGHT SOURCE', ap, { bg: '#FFE999', fg: INK, rot: -0.04, fontSize: 22 });
    drawHudPill(ctx, 'LAST JUNE · SHADING', ACCENT_TEAL);
  }
  // Beat 3 (26.60–29.35s): "Hands without looking like sausages." — Sausage-finger sketch + impact shake!
  else if (local < 29.35) {
    const bl = local - 26.6;
    const shake = getShake(local, 26.8, 11, 0.22);
    const p = easeOutCubic(bl / 2.75);
    ctx.save();
    applySafeCamera(ctx, 710, 384, 1.04 + p * 0.08, -0.8, shake.x, shake.y);
    ctx.drawImage(assets.momoBedroomJune, 0, 0, W, H);
    drawLateAfternoonGrade(ctx, 0.14);
    inkRect(ctx, -40, 520, W + 80, 240, '#DE9F68', 5.5);
    drawSausageHandSketch(ctx, 760, 396, 1.12);
    drawMomoBackOTS(ctx, 250, 446, 1.24);
    ctx.restore();

    if (local >= 26.8) {
      const sp = springPop(local - 26.8, 0.2);
      drawCurvedArrow(ctx, 950, 178, 932, 264, 902, 326, ACCENT_RED, sp);
      drawSticker(ctx, 978, 140, 'SAUSAGES?!', sp, {
        bg: ACCENT_RED,
        fg: '#FFFFFF',
        rot: 0.06,
        fontSize: 34,
        border: '#FFFFFF',
      });
    }
    drawHudPill(ctx, 'LAST JUNE · HAND STUDY', ACCENT_PINK);
  }
  // Beat 4 (29.35–31.00s): "She noticed everything." — Official bedroom + REAL rigged seated Momo holding sketchbook!
  else if (local < 31.0) {
    const bl = local - 29.35;
    const p = easeOutCubic(bl / 1.65);
    ctx.save();
    applySafeCamera(ctx, 616 + p * 18, 432 - p * 6, 1.62 + p * 0.1);
    ctx.drawImage(assets.momoBedroomJune, 0, 0, W, H);
    drawLateAfternoonGrade(ctx, 0.15);
    drawBedroomSeatedMomo(ctx, 694, globalT, true);

    const mp = springPop(bl - 0.1, 0.22);
    if (mp > 0.02) {
      const mx = 610 + Math.sin(bl * 2.5) * 6;
      const my = 414;
      ctx.save();
      ctx.translate(mx, my);
      ctx.scale(mp, mp);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(42, 42);
      ctx.lineTo(82, 82);
      ctx.stroke();
      ctx.strokeStyle = ACCENT_GOLD;
      ctx.lineWidth = 8;
      ctx.stroke();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 11;
      ctx.beginPath();
      ctx.arc(0, 0, 58, 0, TAU);
      ctx.stroke();
      ctx.strokeStyle = ACCENT_GOLD;
      ctx.lineWidth = 5.5;
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 240, 160, 0.16)';
      ctx.beginPath();
      ctx.arc(0, 0, 55, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
    drawSticker(ctx, 976, 128, 'NOTICED EVERYTHING', springPop(bl - 0.22, 0.22), {
      bg: ACCENT_GOLD,
      fg: INK,
      rot: -0.04,
      fontSize: 23,
    });
    drawHudPill(ctx, 'LAST JUNE · EAGLE EYE', ACCENT_GOLD);
  }
  // Beat 5 (31.00–32.55s) & Beat 6 (32.55–34.70s): Birdie winking avatar + chat bubbles
  else if (local < 34.7) {
    const inBeat6 = local >= 32.55;
    const bl = inBeat6 ? local - 32.55 : local - 31.0;
    const tilt = inBeat6 && local >= 33.15 ? 2.4 * easeOutCubic(clamp01((local - 33.15) / 0.25)) : 0;
    const p = easeOutCubic(bl / (inBeat6 ? 2.15 : 1.55));

    ctx.save();
    applySafeCamera(ctx, inBeat6 ? 768 : 716, 356, (inBeat6 ? 1.14 : 1.03) + p * 0.08, tilt);
    ctx.save();
    applySafeCamera(ctx, 660, 290, 1.46);
    ctx.drawImage(assets.momoBedroomJune, 0, 0, W, H);
    ctx.restore();
    drawLateAfternoonGrade(ctx, 0.14);
    inkRect(ctx, -40, 560, W + 80, 200, '#DE9F68', 5.5);

    drawLaptopOTS(ctx, 514, 174, 608, 386, (sx, sy, sw, sh) => {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(sx, sy, sw, sh);
      ctx.fillStyle = '#D5EEFA';
      ctx.fillRect(sx, sy, sw, 38);
      drawBirdieAvatar(ctx, sx + sw * 0.24, sy + sh * 0.54, 96, inBeat6);
    });
    drawMomoBackOTS(ctx, 250, 446, 1.24);
    ctx.restore();

    if (!inBeat6) {
      drawChatBubble(ctx, 944, 284, ['“You used blue in', 'the shadows today.”'], springPop(local - 31.04, 0.2));
      drawHudPill(ctx, 'LAST JUNE · BIRDIE CHAT', '#3BA7C9');
    } else {
      drawChatBubble(ctx, 944, 282, ['“Who taught you that?”'], springPop(bl - 0.06, 0.2));
      if (local >= 33.15) {
        drawChatBubble(ctx, 944, 452, ['“Oh wait. Me.”'], springPop(local - 33.15, 0.18), {
          bg: ACCENT_GOLD,
          fg: INK,
          border: INK,
          fontSize: 28,
        });
      }
      drawHudPill(ctx, 'LAST JUNE · BIRDIE CHAT', ACCENT_GOLD);
    }
  }
  // Beat 7 (34.70–35.95s): "It was nice." — Real rigged Momo smiling warmly + strict WAV lip-sync!
  else if (local < 35.95) {
    const bl = local - 34.7;
    const p = easeOutCubic(bl / 1.25);
    const mouthOpen = computeSixTricksLipSync(local < 35.5, globalT, voiceAmp, C2 + 34.7);

    ctx.save();
    applySafeCamera(ctx, 640, 350, 1.05 + p * 0.08);
    ctx.save();
    applySafeCamera(ctx, 640, 286, 1.48);
    ctx.drawImage(assets.momoBedroomJune, 0, 0, W, H);
    ctx.restore();
    drawLateAfternoonGrade(ctx, 0.14);

    drawClaudePuppet(ctx, 'momo', 628, 1112, {
      facing: 'front',
      momoOutfit: 'pink-tee',
      expr: 'sweet',
      pose: 'hand-on-chest',
      mouthOpen,
      lookX: 9,
      headTiltDeg: 2.2,
      blink: blinkAt(globalT, 3.1, 0.4),
      scale: 0.85,
      time: globalT,
      shadow: false,
    });
    ctx.restore();

    const hp = springPop(bl - 0.12, 0.24);
    drawHeart(ctx, 960, 212 + Math.sin(bl * 4.5) * 5, hp * 1.35, ACCENT_PINK);
    drawHudPill(ctx, 'LAST JUNE · SAFE?', ACCENT_PINK);
  }
  // Beat 8 (35.95–38.45s): "My dad drives trucks for weeks at a time," — REAL Plaid Dad Puppet in sunset truck cab!
  else if (local < 38.45) {
    const bl = local - 35.95;
    const p = easeInOutCubic(bl / 2.5);
    ctx.save();
    applySafeCamera(ctx, 620 + p * 36, 360, 1.04);
    drawDadTruckScene(ctx, bl, globalT);
    ctx.restore();
    drawFlippingCalendar(ctx, 1084, 154, bl - 0.15);
    drawHudPill(ctx, 'SUMMER · DAD ON THE ROAD', '#F59E0B');
  }
  // Beat 9 (38.45–40.60s): "so Mom was working double shifts," — REAL Mom Puppet behind evening counter!
  else if (local < 40.6) {
    const bl = local - 38.45;
    const p = easeOutCubic(bl / 2.15);
    ctx.save();
    applySafeCamera(ctx, 620 + p * 24, 356, 1.02 + p * 0.08);
    drawMomShiftScene(ctx, globalT);
    ctx.restore();

    const cp = springPop(bl - 0.08, 0.22);
    drawClockIcon(ctx, 1018, 162, 54, bl, cp);
    drawSticker(ctx, 1018, 256, 'DOUBLE SHIFT', cp, {
      bg: '#268F8B',
      fg: '#FFFFFF',
      rot: -0.04,
      fontSize: 25,
      border: '#FFFFFF',
    });
    drawHudPill(ctx, 'SUMMER · MOM’S SHIFT', '#268F8B');
  }
  // Beat 10 (40.60–43.30s): "and most nights I ate cereal over the sink." — Warm visually pleasing Loud House night kitchen matching approved storyboard!
  else {
    const bl = local - 40.6;
    const p = easeOutCubic(bl / 2.7);
    const spoonBob = Math.sin(bl * 2.4) * 5;
    ctx.save();
    applySafeCamera(ctx, 640, 358, 1.09 - p * 0.06);

    // ── Rich cozy Loud House wall & cream subway tile backsplash ──
    ctx.fillStyle = '#D9C7B8';
    ctx.fillRect(-30, -30, W + 60, H + 60);
    // Warm tiled backsplash across the mid-wall
    ctx.fillStyle = '#E6E2DC';
    ctx.fillRect(-30, 314, W + 60, 178);
    ctx.strokeStyle = 'rgba(72, 58, 52, 0.22)';
    ctx.lineWidth = 2;
    for (let ty = 314; ty <= 492; ty += 28) {
      ctx.beginPath();
      ctx.moveTo(-30, ty);
      ctx.lineTo(W + 30, ty);
      ctx.stroke();
      const rowOff = Math.floor((ty - 314) / 28) % 2 === 0 ? 0 : 30;
      for (let tx = -30 + rowOff; tx < W + 40; tx += 60) {
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(tx, ty + 28);
        ctx.stroke();
      }
    }

    // ── Left background: Slate-blue retro fridge, stove + hanging towel, utensil crock ──
    inkRect(ctx, -12, 118, 122, 474, '#4F627A', 5, 10);
    inkRect(ctx, -12, 268, 122, 12, '#3C4B5E', 4);
    inkRect(ctx, 84, 176, 12, 68, '#CBD5E1', 3.5, 5);
    inkRect(ctx, 84, 306, 12, 92, '#CBD5E1', 3.5, 5);

    // Hood vent & stove
    inkRect(ctx, 134, 178, 224, 36, '#717B8B', 4.5, 4);
    inkRect(ctx, 136, 370, 214, 216, '#8791A0', 5, 6);
    inkRect(ctx, 136, 356, 214, 24, '#596373', 4.5, 4);
    // Stove knobs
    for (let k = 0; k < 4; k++) {
      ctx.fillStyle = '#333A46';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(166 + k * 34, 392, 7.5, 0, TAU);
      ctx.fill();
      ctx.stroke();
    }
    // Oven door + dusty mauve hanging dish towel
    inkRect(ctx, 152, 418, 182, 134, '#5D6676', 4.5, 8);
    inkRect(ctx, 174, 434, 138, 86, '#39414E', 4, 6);
    inkRect(ctx, 156, 416, 174, 14, '#CBD5E1', 3.5, 5);
    ctx.fillStyle = '#9E6272';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(212, 424, 58, 86, 6);
    ctx.fill();
    ctx.stroke();
    // Ceramic utensil crock with wooden spoons
    inkRect(ctx, 106, 326, 44, 54, '#C5A992', 4, 8);
    ctx.strokeStyle = '#6B4226';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(118, 326);
    ctx.lineTo(112, 294);
    ctx.moveTo(128, 326);
    ctx.lineTo(130, 288);
    ctx.moveTo(138, 326);
    ctx.lineTo(146, 298);
    ctx.stroke();

    // ── Rich warm chestnut-walnut upper kitchen cabinets ──
    const drawCabinet = (x: number, y: number, w: number, h: number) => {
      inkRect(ctx, x, y, w, h, '#6E3E2A', 5, 4);
      inkRect(ctx, x + 14, y + 14, w - 28, h - 28, '#583020', 3.5, 3);
      ctx.fillStyle = '#DFC39B';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x + w - 26, y + h - 24, 5.5, 0, TAU);
      ctx.fill();
      ctx.stroke();
    };
    drawCabinet(118, -8, 128, 186);
    drawCabinet(246, -8, 124, 186);
    drawCabinet(370, -8, 126, 240);
    drawCabinet(516, -8, 126, 316);
    drawCabinet(642, -8, 114, 316);

    // ── Big gorgeous moonlit night window above the sink ──
    const winX = 774;
    const winY = 26;
    const winW = 312;
    const winH = 344;
    inkRect(ctx, winX - 14, winY - 12, winW + 28, winH + 24, '#8A9BB0', 5.5, 6);
    ctx.save();
    ctx.beginPath();
    ctx.rect(winX, winY, winW, winH);
    ctx.clip();
    const sky = ctx.createLinearGradient(0, winY, 0, winY + winH);
    sky.addColorStop(0, '#1B2D52');
    sky.addColorStop(0.65, '#345282');
    sky.addColorStop(1, '#5878A6');
    ctx.fillStyle = sky;
    ctx.fillRect(winX, winY, winW, winH);
    // Crisp glowing crescent moon
    ctx.fillStyle = '#DCEBF9';
    ctx.beginPath();
    ctx.arc(winX + 94, winY + 78, 32, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#243A64';
    ctx.beginPath();
    ctx.arc(winX + 108, winY + 70, 28, 0, TAU);
    ctx.fill();
    // Subtle stars
    ctx.fillStyle = '#F0F6FF';
    for (const [sx, sy, sr] of [
      [182, 54, 2.5],
      [252, 86, 3],
      [54, 138, 2],
      [164, 126, 2],
      [224, 152, 2.6],
    ] as const) {
      ctx.beginPath();
      ctx.arc(winX + sx, winY + sy, sr, 0, TAU);
      ctx.fill();
    }
    // Silhouetted bushes & bare tree outside
    ctx.fillStyle = '#25354B';
    ctx.beginPath();
    ctx.arc(winX + 42, winY + 344, 62, Math.PI, 0);
    ctx.arc(winX + 136, winY + 356, 48, Math.PI, 0);
    ctx.arc(winX + 278, winY + 344, 66, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = '#1E2735';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(winX + 210, winY + 350);
    ctx.lineTo(winX + 206, winY + 230);
    ctx.moveTo(winX + 206, winY + 276);
    ctx.lineTo(winX + 162, winY + 228);
    ctx.moveTo(winX + 206, winY + 264);
    ctx.lineTo(winX + 252, winY + 212);
    ctx.moveTo(winX + 206, winY + 240);
    ctx.lineTo(winX + 190, winY + 188);
    ctx.stroke();
    ctx.restore();
    // Window crossbars
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.strokeRect(winX, winY, winW, winH);
    inkRect(ctx, winX - 6, winY + 166, winW + 12, 16, '#A9B9CC', 4.5, 2);
    inkRect(ctx, winX + 150, winY, 14, 174, '#A9B9CC', 4, 0);

    // ── Far-right cute corkboard with sticky notes & doodle cards ──
    inkRect(ctx, 1138, 72, 134, 240, '#784830', 5.5, 8);
    inkRect(ctx, 1152, 86, 106, 212, '#A87450', 4, 4);
    // Cute pinned notes (zero baked text)
    ctx.save();
    ctx.translate(1204, 138);
    ctx.rotate(-0.06);
    inkRect(ctx, -28, -32, 56, 64, '#E8EEF5', 3, 2);
    ctx.fillStyle = '#F5A9C3';
    ctx.fillRect(-10, -8, 20, 22);
    ctx.fillStyle = '#F2B083';
    ctx.beginPath();
    ctx.arc(0, -16, 9, 0, TAU);
    ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.translate(1236, 186);
    ctx.rotate(0.08);
    inkRect(ctx, -18, -22, 36, 44, '#D9E5B8', 3, 2);
    ctx.restore();
    inkRect(ctx, 1172, 214, 62, 72, '#F0ECE2', 3, 2);

    // ── Cozy slate-blue perspective tiled kitchen floor ──
    inkRect(ctx, -20, 582, W + 40, 160, '#52627A', 5);
    ctx.strokeStyle = 'rgba(24, 20, 30, 0.35)';
    ctx.lineWidth = 3;
    for (let tx = -40; tx < W + 80; tx += 126) {
      ctx.beginPath();
      ctx.moveTo(tx, 582);
      ctx.lineTo(tx - 60, H + 10);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(-20, 646);
    ctx.lineTo(W + 20, 646);
    ctx.stroke();

    // ── Right-side L-counter, warm cabinets, sink, gooseneck faucet, toaster, dish rack & spice rack ──
    // Lower counter side perspective face facing left toward Momo
    ctx.fillStyle = '#6E3E2A';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(516, 480);
    ctx.lineTo(582, 582);
    ctx.lineTo(582, 730);
    ctx.lineTo(516, 616);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Front wood lower cabinets + dishwasher panel
    inkRect(ctx, 582, 566, 720, 174, '#6E3E2A', 5);
    inkRect(ctx, 598, 582, 134, 132, '#583020', 4, 4);
    inkRect(ctx, 748, 582, 166, 132, '#6A7A8E', 4.5, 4); // dishwasher door
    inkRect(ctx, 932, 582, 160, 132, '#583020', 4, 4);
    // Warm cream countertop slab (angled perspective just like storyboard!)
    ctx.fillStyle = '#F7E3C6';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(504, 476);
    ctx.lineTo(1296, 476);
    ctx.lineTo(1296, 588);
    ctx.lineTo(576, 588);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Front lip bevel
    inkRect(ctx, 576, 566, 726, 22, '#DEBC96', 4.5);

    // Built-in stainless sink recess right in front of Momo
    ctx.fillStyle = '#C9D2DC';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(604, 494);
    ctx.lineTo(806, 494);
    ctx.lineTo(848, 548);
    ctx.lineTo(638, 548);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Sleek gooseneck chrome faucet + handles
    ctx.strokeStyle = INK;
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(818, 496);
    ctx.lineTo(818, 418);
    ctx.arc(786, 418, 32, 0, Math.PI, true);
    ctx.lineTo(754, 438);
    ctx.stroke();
    ctx.strokeStyle = '#E6ECF2';
    ctx.lineWidth = 10;
    ctx.stroke();
    inkRect(ctx, 796, 480, 44, 16, '#CBD5E1', 3.5, 4);

    // Cute retro cream toaster
    inkRect(ctx, 646, 424, 92, 62, '#EADFD0', 4.5, 16);
    inkRect(ctx, 658, 428, 68, 8, '#3B3632', 2, 4);
    inkRect(ctx, 718, 458, 12, 6, '#3B3632', 2, 3);

    // Dish drying rack with crisp upright pastel plates
    inkRect(ctx, 842, 482, 168, 62, '#99A8B8', 4, 8);
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = '#EAF3EE';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(936 + i * 20, 480, 14, 44, -0.18, 0, TAU);
      ctx.fill();
      ctx.stroke();
    }

    // Wooden spice rack with 4 cute jars on right end of counter
    inkRect(ctx, 1084, 448, 148, 64, '#8A5438', 4.5, 6);
    for (let j = 0; j < 4; j++) {
      inkRect(ctx, 1094 + j * 34, 404, 24, 46, ['#E2B86B', '#C9895B', '#B89778', '#A68068'][j], 3.5, 4);
      inkRect(ctx, 1092 + j * 34, 396, 28, 12, '#4A5568', 3, 3);
    }

    // ── Warm cozy front-view close-up night kitchen matching the user's request! ──
    const lampCone = ctx.createRadialGradient(640, 62, 24, 640, 320, 520);
    lampCone.addColorStop(0, 'rgba(255, 228, 148, 0.54)');
    lampCone.addColorStop(0.55, 'rgba(255, 206, 118, 0.18)');
    lampCone.addColorStop(1, 'rgba(255, 206, 118, 0)');
    ctx.fillStyle = lampCone;
    ctx.fillRect(100, 0, 1080, H);

    // Subtle soft glowing hanging pendant lamp high behind Momo
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(640, 0);
    ctx.lineTo(640, 22);
    ctx.stroke();
    ctx.fillStyle = '#E6B24C';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(548, 86);
    ctx.quadraticCurveTo(640, 10, 732, 86);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFF8DC';
    ctx.beginPath();
    ctx.arc(640, 86, 20, 0, Math.PI);
    ctx.fill();
    ctx.stroke();

    // ── Real rigged FRONT-VIEW close-up Momo (warm peach skin, huge expressive eyes, exact pink bows!) ──
    drawClaudePuppet(ctx, 'momo', 640, 1148, {
      facing: 'front',
      momoOutfit: 'pink-tee',
      hideRightArm: true,
      pose: 'hand-on-chest',
      expr: 'worried',
      blink: blinkAt(globalT, 3.3, 0.9),
      lookX: -6,
      lookY: 2,
      headTiltDeg: -1.8,
      scale: 0.82,
      time: globalT,
      shadow: false,
    });

    // Foreground warm cream kitchen sink counter lip framing the bottom edge!
    inkRect(ctx, -20, 622, W + 40, 128, '#F7E3C6', 5.5);
    inkRect(ctx, -20, 682, W + 40, 80, '#DEBC96', 4.5);
    // Stainless sink basin peek right beneath Momo's cereal bowl
    ctx.fillStyle = '#C9D2DC';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(410, 636);
    ctx.lineTo(910, 636);
    ctx.lineTo(946, 688);
    ctx.lineTo(378, 688);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Sleek chrome gooseneck faucet curving gently on the right side of frame
    ctx.strokeStyle = INK;
    ctx.lineWidth = 22;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(956, 646);
    ctx.lineTo(956, 514);
    ctx.arc(910, 514, 46, 0, Math.PI, true);
    ctx.lineTo(864, 542);
    ctx.stroke();
    ctx.strokeStyle = '#E6ECF2';
    ctx.lineWidth = 12;
    ctx.stroke();

    // Cute ceramic cereal bowl held in front over the sink!
    drawCerealBowl(ctx, 594, 588, 1.08);
    // Warm fingers curling gently around the front bottom edge of the bowl
    ctx.fillStyle = MOMO_SKIN;
    ctx.strokeStyle = MOMO_INK;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(546, 616, 28, 17, 0.22, 0, TAU);
    ctx.fill();
    ctx.stroke();

    // Screen-right articulated short-sleeve arm smoothly lifting a spoonful of cereal to Momo's mouth!
    ctx.save();
    ctx.strokeStyle = MOMO_INK;
    ctx.fillStyle = MOMO_SKIN;
    ctx.lineWidth = 5.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    // Forearm & upper arm
    ctx.beginPath();
    ctx.moveTo(714, 488);
    ctx.lineTo(786, 558);
    ctx.lineTo(736, 434 + spoonBob);
    ctx.lineTo(704, 444 + spoonBob);
    ctx.lineTo(736, 526);
    ctx.lineTo(690, 502);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Short dusty pink tee sleeve cap
    ctx.fillStyle = MOMO_TEE;
    ctx.beginPath();
    ctx.moveTo(692, 468);
    ctx.quadraticCurveTo(736, 456, 762, 496);
    ctx.lineTo(748, 540);
    ctx.quadraticCurveTo(712, 548, 694, 520);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Silver spoon pointed gently toward Momo's mouth
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(724, 418 + spoonBob);
    ctx.lineTo(656, 404 + spoonBob);
    ctx.stroke();
    ctx.fillStyle = '#CBD5E1';
    ctx.strokeStyle = MOMO_INK;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.ellipse(650, 402 + spoonBob, 18, 9, 0.14, 0, TAU);
    ctx.fill();
    ctx.stroke();
    // Hand gripping spoon
    ctx.fillStyle = MOMO_SKIN;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(720, 424 + spoonBob, 24, 18, -0.25, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.restore();

    const mp = springPop(bl - 0.18, 0.24);
    drawSticker(ctx, 212, 128, '10:30 PM', mp, {
      bg: '#2B3A67',
      fg: '#FFE8A3',
      rot: -0.05,
      fontSize: 28,
      border: '#FFE8A3',
    });

    // Warm phone-glow wipe transitioning into Part C (Dad's Sunday call!)
    if (local >= 42.95) {
      const wp = easeInOutCubic((local - 42.95) / 0.35);
      const g = ctx.createRadialGradient(W * 0.86, H * 0.92, 10, W * 0.86, H * 0.92, wp * 720);
      g.addColorStop(0, `rgba(255, 224, 130, ${(wp * 0.82).toFixed(3)})`);
      g.addColorStop(0.55, `rgba(255, 196, 110, ${(wp * 0.35).toFixed(3)})`);
      g.addColorStop(1, 'rgba(255, 196, 110, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }
    drawHudPill(ctx, 'SUMMER NIGHTS · KITCHEN', '#6D83C4');
  }
}
