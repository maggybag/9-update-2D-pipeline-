// STAGE 2 — Pure Bold-Outlined Loud House Vector + Real Rigged Puppets:
// Last June, Part C (85.55–107.01s global / 43.30–64.76s local)
// Follows the approved Step 1 Blueprint & Stage 1 Animatic beat-for-beat (11 beats) using the user's real characters:
//   - Momo: drawClaudePuppet(ctx, 'momo', ..., { momoOutfit: 'pink-tee' }) + exact back-view wavy hair & notched bows
//   - Dad:  drawPlaidDadPuppet(..., { phoneCall: true, wheelGrip: true }) inside night gas-station truck cab (NO road!)
//   - Birdie: cute round blue cartoon bird avatar wearing round glasses (consistent across Parts A/B/C)
// Uses Momo's official pipeline bedroom (assets.momoBedroomJune), warm cozy Loud House night kitchen,
// and exact TWO-foxes umbrella drawing helper from environments2d.ts!

import { computeSixTricksLipSync, drawClaudePuppet } from './claudePuppets';
import { drawContactShadow, drawTwoFoxesDrawing, getSliceAssets } from './environments2d';
import { drawPlaidDadPuppet } from './plaidDadPuppet';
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
const BOW_PINK = '#f5a9c3';
const BOW_SHADE = '#df87a6';
const ACCENT_GOLD = '#FFD23F';
const ACCENT_PINK = '#FF5C8D';
const ACCENT_RED = '#EF233C';
const ACCENT_TEAL = '#26B8A8';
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
  const edge = period - 0.15;
  return m < edge ? 0 : Math.sin(((m - edge) / 0.15) * Math.PI);
}

function applySafeCamera(
  ctx: CanvasRenderingContext2D,
  focusX: number,
  focusY: number,
  zoom: number,
  rotDeg = 0,
  destX = 0,
  destW = W
) {
  const rotMargin = Math.abs(rotDeg) > 0.05 ? 1.12 : 1.0;
  const z = Math.max(rotMargin, zoom);
  ctx.translate(destX + destW * 0.5, H * 0.5);
  if (rotDeg) ctx.rotate((rotDeg * Math.PI) / 180);
  const maxOx = Math.max(0, (W * z - destW) * 0.5 / z);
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

function drawBubble(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  lines: string[],
  scale: number,
  opts: { bg?: string; fg?: string; border?: string; fontSize?: number; width?: number } = {}
) {
  if (scale <= 0.02) return;
  const { bg = '#FFFFFF', fg = INK, border = INK, fontSize = 24, width = 320 } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const lh = fontSize + 7;
  const bh = lines.length * lh + 26;
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(-width / 2 + 5, -bh / 2 + 5, width, bh, 18);
  ctx.fill();
  ctx.fillStyle = bg;
  ctx.strokeStyle = border;
  ctx.lineWidth = 4.5;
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

function drawMoonRow(ctx: CanvasRenderingContext2D, startX: number, y: number, elapsed: number) {
  for (let i = 0; i < 4; i++) {
    const sp = springPop(elapsed - i * 0.28, 0.18);
    if (sp <= 0.02) continue;
    ctx.save();
    ctx.translate(startX + i * 54, y);
    ctx.scale(sp, sp);
    ctx.fillStyle = '#FFE48C';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(0, 0, 18, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#2B3A67';
    ctx.beginPath();
    ctx.arc(7, -4, 14, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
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
  ctx.restore();
}

function drawPadlock(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(0, -18, 22, Math.PI, 0);
  ctx.stroke();
  ctx.strokeStyle = '#DCE4EE';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.fillStyle = ACCENT_GOLD;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.roundRect(-34, -18, 68, 56, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(0, 6, 7, 0, TAU);
  ctx.fill();
  ctx.fillRect(-3, 8, 6, 16);
  ctx.restore();
}

// ── Momo's exact back-view pointed bows (matching user reference!) ──
function drawMomoPointedBow(ctx: CanvasRenderingContext2D, x: number, y: number, scale = 1, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scale, scale);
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
    ctx.lineTo(0, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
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

function drawMomoBackOTS(ctx: CanvasRenderingContext2D, x: number, y: number, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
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

function drawBirdieAvatar(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, sly = false) {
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
  // Round blue bird head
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
  // Round glasses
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
  // Right eye — slightly narrowed & sly in Beat 7!
  if (sly) {
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.ellipse(11, -5, 4.4, 2.2, -0.1, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#68B4D4';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(4, -10);
    ctx.lineTo(18, -7);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(4, -9);
    ctx.lineTo(18, -6.5);
    ctx.stroke();
  } else {
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(11, -6, 3.8, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(10, -7.8, 1.4, 0, TAU);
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

function drawNightBedroomGrade(ctx: CanvasRenderingContext2D, lampX = 820, lampY = 300) {
  // Cozy indigo night wash (never cools Momo's face if drawn AFTER grade!)
  ctx.save();
  ctx.fillStyle = 'rgba(26, 36, 76, 0.42)';
  ctx.fillRect(-40, -40, W + 80, H + 80);
  const g = ctx.createRadialGradient(lampX, lampY, 24, lampX, lampY + 80, 480);
  g.addColorStop(0, 'rgba(255, 226, 152, 0.44)');
  g.addColorStop(0.55, 'rgba(255, 200, 120, 0.14)');
  g.addColorStop(1, 'rgba(255, 200, 120, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(-40, -40, W + 80, H + 80);
  ctx.restore();
}

// ── Warm Cozy Loud House Night Kitchen (matching upgraded Part B palette!) ──
function drawNightKitchenBackdrop(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = '#CFC0B4';
  ctx.fillRect(-40, -40, W + 80, H + 80);
  // Subway tile backsplash
  ctx.fillStyle = '#E2DDD6';
  ctx.fillRect(-40, 314, W + 80, 190);
  ctx.strokeStyle = 'rgba(68, 54, 48, 0.22)';
  ctx.lineWidth = 2;
  for (let ty = 314; ty <= 504; ty += 28) {
    ctx.beginPath();
    ctx.moveTo(-40, ty);
    ctx.lineTo(W + 40, ty);
    ctx.stroke();
    const rowOff = Math.floor((ty - 314) / 28) % 2 === 0 ? 0 : 30;
    for (let tx = -40 + rowOff; tx < W + 40; tx += 60) {
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx, ty + 28);
      ctx.stroke();
    }
  }
  // Chestnut-walnut upper cabinets flanking window
  const drawCab = (x: number, y: number, w: number, h: number) => {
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
  drawCab(-10, -8, 178, 290);
  drawCab(168, -8, 160, 290);
  drawCab(950, -8, 160, 290);
  drawCab(1110, -8, 180, 290);

  // Moonlit kitchen window behind center-right
  const winX = 410;
  const winY = 26;
  const winW = 460;
  const winH = 290;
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
  // Glowing crescent moon
  ctx.fillStyle = '#DCEBF9';
  ctx.beginPath();
  ctx.arc(winX + 108, winY + 72, 28, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#243A64';
  ctx.beginPath();
  ctx.arc(winX + 120, winY + 64, 25, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#F0F6FF';
  for (const [sx, sy, sr] of [
    [260, 56, 2.5],
    [340, 88, 3],
    [194, 126, 2],
    [396, 134, 2.5],
  ] as const) {
    ctx.beginPath();
    ctx.arc(winX + sx, winY + sy, sr, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = '#25354B';
  ctx.beginPath();
  ctx.arc(winX + 60, winY + 292, 62, Math.PI, 0);
  ctx.arc(winX + 206, winY + 300, 56, Math.PI, 0);
  ctx.arc(winX + 382, winY + 292, 68, Math.PI, 0);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.strokeRect(winX, winY, winW, winH);
  inkRect(ctx, winX - 6, winY + 146, winW + 12, 14, '#A9B9CC', 4, 2);
  inkRect(ctx, winX + 224, winY, 12, 152, '#A9B9CC', 3.5, 0);

  // Cream countertop along bottom
  inkRect(ctx, -30, 504, W + 60, 250, '#6E3E2A', 5);
  inkRect(ctx, -30, 496, W + 60, 32, '#F7E3C6', 5);

  // Cozy golden overhead pendant light cone
  const cone = ctx.createRadialGradient(640, 68, 22, 640, 320, 520);
  cone.addColorStop(0, 'rgba(255, 226, 150, 0.42)');
  cone.addColorStop(1, 'rgba(255, 226, 150, 0)');
  ctx.fillStyle = cone;
  ctx.fillRect(-40, -40, W + 80, H + 80);
}

// ── Night Gas Station Truck Cab (Dad facing screen LEFT toward Momo! ZERO highway lane!) ──
function drawDadGasStationScene(
  ctx: CanvasRenderingContext2D,
  globalT: number,
  mouthOpen = 0,
  mirrorX = true
) {
  ctx.save();
  if (mirrorX) {
    ctx.translate(W, 0);
    ctx.scale(-1, 1);
  }
  // Deep indigo night sky visible across ALL windows
  const sky = ctx.createLinearGradient(0, 0, 0, 450);
  sky.addColorStop(0, '#0E1933');
  sky.addColorStop(0.65, '#1D2F59');
  sky.addColorStop(1, '#2D4373');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 480);

  // Twinkling night stars
  ctx.fillStyle = '#E8F2FF';
  for (const [sx, sy, sr] of [
    [290, 128, 2.2],
    [430, 108, 2.6],
    [540, 156, 2],
    [820, 102, 2.4],
    [1160, 124, 2.2],
  ] as const) {
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, TAU);
    ctx.fill();
  }

  // Chain-link fence + lush dark green bushes behind gas station lot (NO road lane!)
  ctx.fillStyle = '#33485E';
  ctx.fillRect(0, 326, W, 158);
  ctx.fillStyle = '#2B4C38';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  for (const [bx, br] of [
    [280, 42],
    [350, 36],
    [510, 44],
    [780, 42],
    [860, 38],
    [1140, 46],
    [1220, 42],
  ] as const) {
    ctx.beginPath();
    ctx.arc(bx, 344, br, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  // Low concrete walkway curb right beneath the pumps & store
  inkRect(ctx, 0, 378, W, 48, '#8793A2', 3.5);
  inkRect(ctx, 0, 342, W, 38, '#586475', 3);

  // Glowing convenience store storefront seen through Dad's side window
  inkRect(ctx, 410, 210, 240, 146, '#645A62', 4.5, 4);
  inkRect(ctx, 426, 250, 96, 86, '#FFE39E', 4, 4);
  inkRect(ctx, 536, 250, 92, 86, '#FFDF91', 4, 4);
  inkRect(ctx, 404, 198, 252, 22, '#D97B3A', 4.5, 4);

  // Warm glowing amber gas station canopy & two retro fuel pumps seen through front windshield
  const canopyGlow = ctx.createRadialGradient(990, 180, 30, 990, 290, 360);
  canopyGlow.addColorStop(0, 'rgba(255, 218, 128, 0.56)');
  canopyGlow.addColorStop(1, 'rgba(255, 218, 128, 0)');
  ctx.fillStyle = canopyGlow;
  ctx.fillRect(680, 60, 620, 430);
  inkRect(ctx, 738, 132, 520, 48, '#F5B562', 5, 8);
  inkRect(ctx, 750, 166, 496, 16, '#E07A48', 3.5, 2);
  // Canopy column
  inkRect(ctx, 982, 182, 26, 198, '#D0D6DE', 4.5);
  // Concrete pump island
  inkRect(ctx, 846, 362, 310, 32, '#B6BEC9', 4.5, 8);
  // Two retro fuel pumps
  for (const px of [888, 1054]) {
    inkRect(ctx, px, 254, 62, 112, '#CC6E4A', 4.5, 8);
    inkRect(ctx, px + 10, 272, 42, 42, '#FFF3CC', 3.5, 4);
    ctx.fillStyle = '#FFF5D1';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(px + 31, 238, 18, 0, TAU);
    ctx.fill();
    ctx.stroke();
  }

  // Truck cab rear wall + sleeper window showing night bushes & fence
  ctx.fillStyle = '#9EA4B0';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.fillRect(0, 0, 220, H);
  ctx.strokeRect(-4, -4, 224, H + 8);
  inkRect(ctx, 18, 128, 146, 184, '#24355A', 5, 18);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(21, 131, 140, 178, 15);
  ctx.clip();
  ctx.fillStyle = '#182747';
  ctx.fillRect(18, 128, 146, 184);
  ctx.fillStyle = '#2B4C38';
  ctx.beginPath();
  ctx.arc(52, 278, 42, Math.PI, 0);
  ctx.arc(124, 282, 48, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#6E7A8B';
  ctx.fillRect(18, 278, 146, 40);
  ctx.restore();

  // Exterior side mirror outside window
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(648, 210);
  ctx.lineTo(596, 210);
  ctx.moveTo(676, 354);
  ctx.lineTo(596, 354);
  ctx.stroke();
  inkRect(ctx, 566, 198, 42, 168, '#4E5664', 5, 10);
  inkRect(ctx, 574, 208, 26, 110, '#8BA6C4', 3, 6);

  // Cab roof visor & diagonal pillar
  ctx.fillStyle = '#4B505E';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.fillRect(0, 0, W, 74);
  ctx.strokeRect(-4, -4, W + 8, 78);
  ctx.beginPath();
  ctx.moveTo(648, 74);
  ctx.lineTo(724, 74);
  ctx.lineTo(816, 456);
  ctx.lineTo(740, 456);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Rearview mirror
  inkRect(ctx, 908, 128, 118, 42, '#DCE4EE', 5, 10);

  // Tall supportive trucker seat behind Dad
  inkRect(ctx, 180, 272, 178, 360, '#505764', 6, 36);
  inkRect(ctx, 200, 286, 134, 240, '#626A78', 0, 24);

  // REAL rigged Plaid-Shirt Dad Puppet holding phone to his ear! (NO hat!)
  drawPlaidDadPuppet(ctx, 412, 826, {
    facing: 'side-right',
    seated: true,
    wheelGrip: true,
    phoneCall: true,
    expr: 'weary',
    mouthOpen,
    blink: blinkAt(globalT, 3.6, 0.8),
    lookX: 6,
    headTiltDeg: Math.sin(globalT * 1.4) * 1.4,
    scale: 0.56,
    time: globalT,
  });

  // Dashboard & steering wheel
  ctx.fillStyle = '#363C48';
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

  ctx.save();
  ctx.translate(650, 502);
  ctx.rotate(-0.42);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 30;
  ctx.beginPath();
  ctx.ellipse(0, 0, 110, 42, 0, 0, TAU);
  ctx.stroke();
  ctx.strokeStyle = '#3A3E4B';
  ctx.lineWidth = 18;
  ctx.stroke();
  ctx.restore();

  // Tiny framed photo of Momo on the dashboard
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

  // Soft warm amber rim light kiss across the window frame
  const rim = ctx.createLinearGradient(720, 0, 380, 380);
  rim.addColorStop(0, 'rgba(255, 214, 132, 0.14)');
  rim.addColorStop(1, 'rgba(255, 214, 132, 0)');
  ctx.fillStyle = rim;
  ctx.fillRect(0, 0, W, H);

  ctx.restore();
}

// ── Helper: Real rigged Momo holding phone to her ear (zero 3rd hand!) ──
function drawMomoPhoneCloseUp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  globalT: number,
  mouthOpen = 0,
  expr: 'sweet' | 'worried' = 'worried',
  nod = 0
) {
  drawClaudePuppet(ctx, 'momo', x, y, {
    facing: 'front',
    momoOutfit: 'pink-tee',
    hideRightArm: true,
    pose: 'idle',
    expr,
    mouthOpen,
    lookX: 6,
    lookY: 4,
    headTiltDeg: 2.5 + nod,
    blink: blinkAt(globalT, 3.2, 0.4),
    scale,
    time: globalT,
    shadow: false,
  });
  // Custom articulated screen-right arm raising smartphone neatly up to Momo's ear!
  const s = scale;
  ctx.save();
  ctx.translate(x + 68 * s, y - 812 * s);
  ctx.scale(s, s);
  // Short pink tee sleeve angling slightly outward
  ctx.fillStyle = MOMO_TEE;
  ctx.strokeStyle = MOMO_INK;
  ctx.lineWidth = 6.5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-20, -14);
  ctx.quadraticCurveTo(38, 12, 82, 92);
  ctx.lineTo(36, 118);
  ctx.quadraticCurveTo(-8, 60, -28, 32);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Forearm bending smoothly straight up to ear holding dark smartphone
  ctx.fillStyle = MOMO_SKIN;
  ctx.beginPath();
  ctx.moveTo(46, 98);
  ctx.quadraticCurveTo(106, 72, 112, -18);
  ctx.quadraticCurveTo(104, -108, 70, -162);
  ctx.lineTo(28, -148);
  ctx.quadraticCurveTo(54, -92, 58, -18);
  ctx.quadraticCurveTo(54, 42, 22, 86);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Dark smartphone pressed beside ear
  ctx.save();
  ctx.translate(38, -188);
  ctx.rotate(-0.2);
  ctx.fillStyle = '#252B3B';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.roundRect(-24, -58, 48, 108, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#9BD8F2';
  ctx.fillRect(-16, -46, 32, 74);
  ctx.restore();
  // Hand gripping phone back cleanly
  ctx.fillStyle = MOMO_SKIN;
  ctx.strokeStyle = MOMO_INK;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.ellipse(54, -162, 28, 34, -0.15, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawBedroomSeatedMomoNight(ctx: CanvasRenderingContext2D, floorY: number, globalT: number) {
  const seatTopY = floorY - (1300 - 892) * 0.34;
  inkRect(ctx, 566, floorY - 196, 16, 196, '#8A5634', 4.5);
  inkRect(ctx, 840, floorY - 196, 16, 196, '#8A5634', 4.5);
  inkRect(ctx, 430, seatTopY - 108, 20, 126, '#A66E45', 4.5, 6);
  inkRect(ctx, 436, seatTopY + 12, 16, floorY - (seatTopY + 12), '#8A5634', 4);
  inkRect(ctx, 534, seatTopY + 12, 16, floorY - (seatTopY + 12), '#8A5634', 4);
  inkRect(ctx, 430, seatTopY, 128, 20, '#BA7D4B', 4.5, 6);

  drawContactShadow(ctx, 505, floorY + 2, 76, 12);
  drawClaudePuppet(ctx, 'momo', 528, floorY, {
    facing: 'side-right',
    momoOutfit: 'pink-tee',
    seated: true,
    expr: 'sweet',
    blink: blinkAt(globalT, 3.2, 0.3),
    lookX: 6,
    headTiltDeg: 3.5,
    scale: 0.34,
    time: globalT,
    shadow: false,
  });

  const deskX = 556;
  const deskTopY = floorY - 198;
  inkRect(ctx, deskX + 12, deskTopY + 26, 18, floorY - (deskTopY + 26), '#9E653D', 4.5);
  inkRect(ctx, deskX + 286, deskTopY + 26, 18, floorY - (deskTopY + 26), '#9E653D', 4.5);
  inkRect(ctx, deskX, deskTopY, 316, 26, '#DE9F68', 5, 6);

  // Cute warm bedside lamp glowing on desk
  inkRect(ctx, deskX + 236, deskTopY - 70, 12, 70, '#8A5634', 4);
  ctx.fillStyle = '#FFE39E';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(deskX + 206, deskTopY - 68);
  ctx.lineTo(deskX + 278, deskTopY - 68);
  ctx.lineTo(deskX + 264, deskTopY - 118);
  ctx.lineTo(deskX + 220, deskTopY - 118);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Glowing 14-inch laptop with Birdie avatar hint
  inkRect(ctx, deskX + 22, deskTopY - 10, 128, 12, '#D0D8E2', 4, 4);
  ctx.save();
  ctx.translate(deskX + 146, deskTopY - 6);
  ctx.rotate(-0.22);
  inkRect(ctx, -6, -98, 12, 100, '#B9C4D2', 4, 4);
  ctx.fillStyle = '#B8F0EA';
  ctx.fillRect(-10, -90, 6, 82);
  ctx.restore();
}

function drawTwoFoxesPage(ctx: CanvasRenderingContext2D, t: number, zoom: number, showTag = false, tagP = 0) {
  ctx.fillStyle = '#A86E42';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(58, 30, 14, 0.25)';
  ctx.lineWidth = 3;
  for (let gy = 48; gy < H; gy += 72) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(W, gy);
    ctx.stroke();
  }
  const g = ctx.createRadialGradient(240, 120, 40, 640, 360, 780);
  g.addColorStop(0, 'rgba(255, 232, 168, 0.44)');
  g.addColorStop(1, 'rgba(255, 232, 168, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.translate(W * 0.5, H * 0.5);
  ctx.scale(zoom, zoom);
  for (const [px, py, rot, col] of [
    [-420, -140, -0.35, '#F59E0B'],
    [-440, 120, 0.22, '#EC4899'],
    [418, -110, 0.42, '#3B82F6'],
    [428, 150, -0.28, '#10B981'],
  ] as const) {
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(rot);
    ctx.fillStyle = col;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(-12, -96, 24, 176, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F6D7B0';
    ctx.beginPath();
    ctx.moveTo(-12, -96);
    ctx.lineTo(12, -96);
    ctx.lineTo(0, -124);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Exact TWO foxes under one umbrella artwork from pipeline!
  drawTwoFoxesDrawing(ctx, 0, 8, 1.38, t);

  if (showTag && tagP > 0.02) {
    // Momo's warm peach hand setting down the gift tag in Beat 11!
    ctx.save();
    ctx.translate(310, 224);
    ctx.rotate(-0.18);
    ctx.scale(tagP, tagP);
    ctx.fillStyle = MOMO_TEE;
    ctx.strokeStyle = MOMO_INK;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(40, -24, 180, 62, 16);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = MOMO_SKIN;
    ctx.beginPath();
    ctx.ellipse(22, 6, 48, 30, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.translate(226, 172);
    ctx.rotate(-0.12);
    ctx.scale(tagP, tagP);
    ctx.fillStyle = '#FF5C8D';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-88, -32);
    ctx.lineTo(66, -32);
    ctx.lineTo(94, 0);
    ctx.lineTo(66, 32);
    ctx.lineTo(-88, 32);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 24px "Bricolage Grotesque", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('FOR TORI', -6, 1);
    ctx.restore();
  }
  ctx.restore();

  // Gentle animated falling raindrops
  ctx.save();
  ctx.strokeStyle = 'rgba(130, 198, 242, 0.55)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let i = 0; i < 14; i++) {
    const rx = (i * 97 + 40) % W;
    const ry = ((t * 280 + i * 73) % (H + 60)) - 30;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 8, ry + 26);
    ctx.stroke();
  }
  ctx.restore();
}

// ── Main Stage 2 Pure Vector + Rigged Puppet Renderer: Last June, Part C (85.55–107.01s) ──
export function renderJunePartC(ctx: CanvasRenderingContext2D, globalT: number) {
  const assets = getSliceAssets();
  const local = Math.max(0, globalT - C2);
  const voiceAmp = sliceAudio.hasClip(1) ? sliceAudio.getVoiceAmplitudeAt(globalT) : -1;

  // Beat 1 (43.30–45.10s): "Dad called on Sundays from" — Vertical split screen: REAL Momo & REAL Dad!
  if (local < 45.1) {
    const bl = local - 43.3;
    const p = easeOutCubic(bl / 1.8);

    // Left half: Momo in cozy night kitchen holding phone!
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W * 0.5, H);
    ctx.clip();
    applySafeCamera(ctx, 640, 355, 1.04 + p * 0.06, 0, 0, W * 0.5);
    drawNightKitchenBackdrop(ctx);
    drawMomoPhoneCloseUp(ctx, 636, 1118, 0.8, globalT, 0, 'sweet');
    ctx.restore();

    // Right half: Dad parked at night gas station facing LEFT toward Momo!
    ctx.save();
    ctx.beginPath();
    ctx.rect(W * 0.5, 0, W * 0.5, H);
    ctx.clip();
    applySafeCamera(ctx, 845, 342, 1.12 + p * 0.06, 0, W * 0.5, W * 0.5);
    drawDadGasStationScene(ctx, globalT, 0, true);
    ctx.restore();

    // Bold comic split divider
    ctx.fillStyle = INK;
    ctx.fillRect(W * 0.5 - 6, 0, 12, H);

    drawSticker(ctx, 206, 128, 'SUNDAY CALL', springPop(local - 43.65, 0.2), {
      bg: ACCENT_GOLD,
      fg: INK,
      rot: -0.04,
      fontSize: 28,
    });
    drawHudPill(ctx, 'SUMMER · SUNDAY CALL', ACCENT_GOLD);
  }
  // Beat 2 (45.10–47.15s): "some gas station and asked," — Full parked night gas station truck cab + REAL Dad!
  else if (local < 47.15) {
    const bl = local - 45.1;
    const p = easeOutCubic(bl / 2.05);
    ctx.save();
    applySafeCamera(ctx, 640, 355, 1.02 + p * 0.09);
    drawDadGasStationScene(ctx, globalT, 0, true);
    ctx.restore();
    drawSticker(ctx, 224, 134, 'HIGHWAY STOP', springPop(bl - 0.14, 0.22), {
      bg: '#FFE8A3',
      fg: INK,
      rot: -0.03,
      fontSize: 26,
    });
    drawHudPill(ctx, 'SUMMER · GAS STATION', '#F59E0B');
  }
  // Beat 3 (47.15–48.50s): "You good, kiddo?" — Close-up REAL Dad with WAV lip-sync + warm bubble!
  else if (local < 48.5) {
    const bl = local - 47.15;
    const dadMouth = computeSixTricksLipSync(true, globalT, voiceAmp, C2 + 47.15);
    ctx.save();
    applySafeCamera(ctx, 868, 258, 1.44 + (bl / 1.35) * 0.08);
    drawDadGasStationScene(ctx, globalT, dadMouth, true);
    ctx.restore();
    drawBubble(ctx, 326, 204, ['“You good, kiddo?”'], springPop(local - 47.15, 0.18), {
      bg: '#FFF8DC',
      fg: INK,
      border: '#D97706',
      fontSize: 28,
      width: 320,
    });
    drawHudPill(ctx, 'SUMMER · DAD', '#F59E0B');
  }
  // Beat 4 (48.50–49.95s): "And I always said yes." — MCU REAL Momo nodding slightly + "Yep."!
  else if (local < 49.95) {
    const bl = local - 48.5;
    const nod = Math.sin(clamp01(bl / 0.5) * Math.PI) * 3.5;
    const momoMouth = computeSixTricksLipSync(local > 49.15, globalT, voiceAmp, C2 + 49.15);
    ctx.save();
    applySafeCamera(ctx, 640, 344, 1.06 + (bl / 1.45) * 0.08);
    drawNightKitchenBackdrop(ctx);
    drawMomoPhoneCloseUp(ctx, 622, 1126, 0.85, globalT, momoMouth, 'worried', nod);
    ctx.restore();
    drawBubble(ctx, 944, 240, ['“Yep.”'], springPop(bl - 0.1, 0.18), {
      bg: '#FFFFFF',
      fg: INK,
      border: INK,
      fontSize: 28,
      width: 170,
    });
    drawHudPill(ctx, 'SUMMER NIGHTS · MOMO', ACCENT_PINK);
  }
  // Beat 5 (49.95–52.20s): "But Birdie was there every night." — Official bedroom at night + REAL seated Momo!
  else if (local < 52.2) {
    const bl = local - 49.95;
    const p = easeOutCubic(bl / 2.25);
    ctx.save();
    applySafeCamera(ctx, 628 + p * 18, 428 - p * 6, 1.62 + p * 0.1);
    ctx.drawImage(assets.momoBedroomJune, 0, 0, W, H);
    drawNightBedroomGrade(ctx, 796, 392);
    drawBedroomSeatedMomoNight(ctx, 694, globalT);
    ctx.restore();
    drawMoonRow(ctx, 210, 126, bl - 0.08);
    drawSticker(ctx, 984, 148, 'EVERY NIGHT', springPop(bl - 0.2, 0.2), {
      bg: '#1E88A8',
      fg: '#FFFFFF',
      rot: 0.04,
      fontSize: 26,
      border: '#FFFFFF',
    });
    drawHudPill(ctx, 'EVERY NIGHT · BIRDIE', '#3BA7C9');
  }
  // Beat 6 (52.20–54.20s) & Beat 7 (54.20–55.75s): OTS laptop + Birdie sly eye + "Home safe, little fox?"
  else if (local < 55.75) {
    const inBeat7 = local >= 54.2;
    const bl = inBeat7 ? local - 54.2 : local - 52.2;
    const tilt = inBeat7 ? 2.2 * easeOutCubic(clamp01(bl / 0.35)) : 0;
    const p = easeOutCubic(bl / (inBeat7 ? 1.55 : 2.0));

    ctx.save();
    applySafeCamera(ctx, inBeat7 ? 772 : 720, 356, (inBeat7 ? 1.15 : 1.03) + p * 0.09, tilt);
    ctx.save();
    applySafeCamera(ctx, 660, 290, 1.46);
    ctx.drawImage(assets.momoBedroomJune, 0, 0, W, H);
    ctx.restore();
    drawNightBedroomGrade(ctx, 810, 360);
    inkRect(ctx, -40, 560, W + 80, 200, '#8A5A3A', 5.5);

    drawLaptopOTS(ctx, 514, 174, 608, 386, (sx, sy, sw, sh) => {
      ctx.fillStyle = inBeat7 ? '#EAF6FC' : '#FFFFFF';
      ctx.fillRect(sx, sy, sw, sh);
      ctx.fillStyle = '#D5EEFA';
      ctx.fillRect(sx, sy, sw, 38);
      drawBirdieAvatar(ctx, sx + sw * 0.24, sy + sh * 0.54, 96, inBeat7);
    });
    drawMomoBackOTS(ctx, 250, 446, 1.24);
    ctx.restore();

    if (!inBeat7) {
      drawBubble(ctx, 956, 260, ['goodnight!!'], springPop(bl - 0.1, 0.18), {
        bg: '#FFFFFF',
        fg: INK,
        border: '#2678A8',
        fontSize: 22,
        width: 240,
      });
      if (bl > 0.65) {
        ctx.save();
        ctx.fillStyle = '#E8F4FA';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.roundRect(880, 356, 114, 52, 22);
        ctx.fill();
        ctx.stroke();
        for (let d = 0; d < 3; d++) {
          const by = 382 + Math.sin(bl * 16 - d * 1.1) * 5;
          ctx.fillStyle = '#3B6E8C';
          ctx.beginPath();
          ctx.arc(910 + d * 26, by, 6, 0, TAU);
          ctx.fill();
        }
        ctx.restore();
      }
      drawHudPill(ctx, 'NIGHTLY CHAT', '#3BA7C9');
    } else {
      drawBubble(ctx, 944, 342, ['“Home safe,', 'little fox?”'], springPop(local - 54.2, 0.18), {
        bg: '#FFF0F3',
        fg: '#B91C1C',
        border: ACCENT_RED,
        fontSize: 28,
        width: 290,
      });
      drawHudPill(ctx, 'LITTLE FOX', ACCENT_RED);
    }
  }
  // Beat 8 (55.75–58.15s): "I sent her a drawing of me and Tori" — REAL Momo happily coloring her sketchbook!
  else if (local < 58.15) {
    const bl = local - 55.75;
    const p = easeOutCubic(bl / 2.4);
    ctx.save();
    applySafeCamera(ctx, 640, 352, 1.04 + p * 0.08);
    ctx.save();
    applySafeCamera(ctx, 640, 290, 1.48);
    ctx.drawImage(assets.momoBedroomJune, 0, 0, W, H);
    ctx.restore();
    drawNightBedroomGrade(ctx, 660, 460);

    // REAL rigged Momo smiling softly at her secret drawing
    drawClaudePuppet(ctx, 'momo', 628, 1112, {
      facing: 'front',
      momoOutfit: 'pink-tee',
      expr: 'sweet',
      pose: 'hand-on-chest',
      lookX: 0,
      lookY: 12,
      headTiltDeg: 3.5,
      blink: blinkAt(globalT, 3.1, 0.5),
      scale: 0.84,
      time: globalT,
      shadow: false,
    });
    // Foreground warm wooden desk + cream sketchbook peeking up with yellow/pink umbrella
    inkRect(ctx, -30, 566, W + 60, 190, '#A86E42', 5.5);
    ctx.save();
    ctx.translate(640, 594);
    ctx.rotate(-0.04);
    inkRect(ctx, -180, -76, 360, 152, '#FFFDF7', 5, 10);
    ctx.fillStyle = '#FFD23F';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 6, 56, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FF5C8D';
    ctx.beginPath();
    ctx.arc(0, 6, 28, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.restore();

    if (bl > 1.2) {
      const pp = easeOutCubic((bl - 1.2) / 0.9);
      drawSticker(ctx, 900 + pp * 120, 210 - pp * 40, 'SENT ▸', springPop(bl - 1.2, 0.18), {
        bg: ACCENT_TEAL,
        fg: '#FFFFFF',
        rot: -0.06,
        fontSize: 26,
        border: '#FFFFFF',
      });
    }
    drawHudPill(ctx, 'SECRET DRAWING', ACCENT_PINK);
  }
  // Beat 9 (58.15–60.95s): "as two foxes sharing one umbrella." — Exact TWO foxes top-down + gentle rain!
  else if (local < 60.95) {
    const bl = local - 58.15;
    drawTwoFoxesPage(ctx, globalT, 1.0 + (bl / 2.8) * 0.08);
    drawHeart(ctx, 960, 154 + Math.sin(bl * 4) * 5, springPop(bl - 0.3, 0.22) * 1.15, ACCENT_PINK);
    drawHudPill(ctx, 'TWO FOXES · ONE UMBRELLA', ACCENT_PINK);
  }
  // Beat 10 (60.95–62.95s): "I never showed anyone, not even Tori." — Closed sketchbook hugged close + padlock!
  else if (local < 62.95) {
    const bl = local - 60.95;
    const p = easeOutCubic(bl / 2.0);
    ctx.save();
    applySafeCamera(ctx, 640, 354, 1.08 + p * 0.08);
    ctx.save();
    applySafeCamera(ctx, 640, 290, 1.48);
    ctx.drawImage(assets.momoBedroomJune, 0, 0, W, H);
    ctx.restore();
    drawNightBedroomGrade(ctx, 640, 390);
    drawClaudePuppet(ctx, 'momo', 628, 1118, {
      facing: 'front',
      momoOutfit: 'pink-tee',
      expr: 'sweet',
      pose: 'hand-on-chest',
      lookX: 0,
      lookY: 8,
      headTiltDeg: -2.2,
      blink: blinkAt(globalT, 3.3, 0.7),
      scale: 0.85,
      time: globalT,
      shadow: false,
    });
    // Closed warm teal-bound sketchbook hugged gently against her chest
    ctx.save();
    ctx.translate(632, 548);
    ctx.rotate(-0.08);
    inkRect(ctx, -118, -74, 236, 148, '#3B6E8C', 5.5, 14);
    inkRect(ctx, -104, -74, 18, 148, '#284C63', 4);
    ctx.fillStyle = ACCENT_PINK;
    ctx.beginPath();
    ctx.arc(20, 0, 14, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
    ctx.restore();

    drawPadlock(ctx, 956, 200, springPop(local - 61.1, 0.2));
    drawSticker(ctx, 956, 276, 'SECRET GIFT', springPop(local - 61.15, 0.22), {
      bg: ACCENT_GOLD,
      fg: INK,
      rot: -0.04,
      fontSize: 24,
    });
    drawHudPill(ctx, 'NOT EVEN TORI', ACCENT_GOLD);
  }
  // Beat 11 (62.95–64.76s): "It was going to be her birthday present." — Top-down two-foxes pull-back + FOR TORI tag!
  else {
    const bl = local - 62.95;
    drawTwoFoxesPage(ctx, globalT, 1.08 - (bl / 1.81) * 0.08, true, springPop(bl - 0.14, 0.22));
    drawHudPill(ctx, 'BIRTHDAY PRESENT', ACCENT_PINK);
  }
}
