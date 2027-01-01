// STAGE 1 — Playable Animated Image Storyboard (Animatic):
// Clip 3 — August Split-Screen Phone Call (107.01–127.52s global / 0.00–20.51s local)
// Follows Momo_Clip3_August_Call_Step1_1f92c02e.pdf beat-for-beat (11 beats) — STOP FOR USER APPROVAL before Stage 2!

import imgMomoCurious from '../assets/images/aug_c1_momo_curious_1798794959514.jpg';
import imgSplitCrying from '../assets/images/aug_c2_split_tori_crying_1798794960511.jpg';
import imgMomoPromise from '../assets/images/aug_c5_momo_promise_1798794960989.jpg';
import imgParentsMissed from '../assets/images/aug_c8_parents_missed_1798794961834.jpg';
import imgSplitTwoXmas from '../assets/images/aug_c10_split_two_xmas_1798794962863.jpg';
import imgSplitHangup from '../assets/images/aug_c11_split_hangup_1798794963678.jpg';
import { C3, SLICE_H, SLICE_W } from './timeline';

const W = SLICE_W;
const H = SLICE_H;
const INK = '#18141E';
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

function getShake(local: number, trigger: number, amp = 8, dur = 0.22): { x: number; y: number } {
  const dt = local - trigger;
  if (dt < 0 || dt > dur) return { x: 0, y: 0 };
  const decay = 1 - dt / dur;
  return {
    x: Math.sin(dt * 195) * amp * decay,
    y: Math.cos(dt * 230) * amp * 0.65 * decay,
  };
}

interface ImageSlot {
  img: HTMLImageElement;
  ready: boolean;
}

function loadImg(src: string): ImageSlot {
  const img = new Image();
  const slot: ImageSlot = { img, ready: false };
  img.onload = () => {
    slot.ready = true;
  };
  img.src = src;
  if (img.complete && img.naturalWidth > 0) slot.ready = true;
  return slot;
}

const SLOTS = {
  momoCurious: loadImg(imgMomoCurious),
  splitCrying: loadImg(imgSplitCrying),
  momoPromise: loadImg(imgMomoPromise),
  parentsMissed: loadImg(imgParentsMissed),
  splitTwoXmas: loadImg(imgSplitTwoXmas),
  splitHangup: loadImg(imgSplitHangup),
};

function drawKeyframe(
  ctx: CanvasRenderingContext2D,
  slot: ImageSlot,
  focusX: number,
  focusY: number,
  zoom: number,
  opts: { rotDeg?: number; shakeX?: number; shakeY?: number } = {}
) {
  const { rotDeg = 0, shakeX = 0, shakeY = 0 } = opts;
  ctx.save();
  const rotMargin = Math.abs(rotDeg) > 0.05 ? 1.12 : 1.0;
  const shakeMargin = Math.max(Math.abs(shakeX), Math.abs(shakeY));
  const minZ = Math.max(rotMargin, 1 + (shakeMargin * 2 + 8) / W);
  const z = Math.max(minZ, zoom);

  ctx.translate(W * 0.5 + shakeX, H * 0.5 + shakeY);
  if (rotDeg) ctx.rotate((rotDeg * Math.PI) / 180);
  const maxOx = Math.max(0, (W * z - W) * 0.5 / z);
  const maxOy = Math.max(0, (H * z - H) * 0.5 / z);
  const fx = W * 0.5 + Math.max(-maxOx, Math.min(maxOx, focusX - W * 0.5));
  const fy = H * 0.5 + Math.max(-maxOy, Math.min(maxOy, focusY - H * 0.5));
  ctx.scale(z, z);
  ctx.translate(-fx, -fy);

  if (slot.ready && slot.img.naturalWidth > 0) {
    const iw = slot.img.naturalWidth;
    const ih = slot.img.naturalHeight;
    const scale = Math.max(W / iw, H / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    ctx.drawImage(slot.img, (W - dw) * 0.5, (H - dh) * 0.5, dw, dh);
  } else {
    ctx.fillStyle = '#33243B';
    ctx.fillRect(0, 0, W, H);
  }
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

function drawBubble(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  lines: string[],
  scale: number,
  opts: { bg?: string; fg?: string; border?: string; fontSize?: number; width?: number } = {}
) {
  if (scale <= 0.02) return;
  const { bg = '#FFFFFF', fg = INK, border = INK, fontSize = 24, width = 340 } = opts;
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

function drawStage1Badge(ctx: CanvasRenderingContext2D) {
  const label = 'STAGE 1 ANIMATIC · CLIP 3';
  ctx.save();
  ctx.font = '900 14px "JetBrains Mono", monospace';
  const w = ctx.measureText(label).width + 26;
  ctx.fillStyle = 'rgba(255, 210, 63, 0.94)';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(W - w - 24, 22, w, 34, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, W - w * 0.5 - 24, 40);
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
  ctx.restore();
}

function drawWobblySoundWaves(ctx: CanvasRenderingContext2D, x: number, y: number, t: number) {
  ctx.save();
  ctx.strokeStyle = '#60A5FA';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const r = 24 + i * 18 + Math.sin(t * 14 + i) * 4;
    ctx.beginPath();
    ctx.arc(x, y, r, Math.PI * 0.72, Math.PI * 1.28);
    ctx.stroke();
  }
  ctx.restore();
}

function drawLightbulb(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#FFE478';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, -8, 22, Math.PI * 0.78, Math.PI * 0.22, false);
  ctx.lineTo(10, 22);
  ctx.lineTo(-10, 22);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#94A3B8';
  ctx.fillRect(-10, 22, 20, 10);
  ctx.strokeRect(-10, 22, 20, 10);
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI + i * (Math.PI / 4);
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 32, -8 + Math.sin(a) * 32);
    ctx.lineTo(Math.cos(a) * 44, -8 + Math.sin(a) * 44);
    ctx.stroke();
  }
  ctx.restore();
}

function drawTinyTree(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, cracked = false) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#6B4226';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.fillRect(-7, 22, 14, 18);
  ctx.strokeRect(-7, 22, 14, 18);
  ctx.fillStyle = '#2E9E5B';
  for (const [ty, tw, th] of [
    [24, 34, 28],
    [6, 26, 24],
    [-10, 18, 22],
  ] as const) {
    ctx.beginPath();
    ctx.moveTo(0, ty - th);
    ctx.lineTo(tw, ty);
    ctx.lineTo(-tw, ty);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  if (cracked) {
    ctx.strokeStyle = ACCENT_RED;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-4, -30);
    ctx.lineTo(8, -8);
    ctx.lineTo(-6, 8);
    ctx.lineTo(10, 28);
    ctx.stroke();
  }
  ctx.restore();
}

// ── Main Stage 1 Animatic Renderer: Clip 3 August Call (107.01–127.52s global / 0.00–20.51s local) ──
export function renderAugCallAnimatic(ctx: CanvasRenderingContext2D, globalT: number) {
  const local = Math.max(0, globalT - C3);

  // Beat 1 (0.00–2.00s): "Then in August, Tori called me,"
  if (local < 2.0) {
    const bl = local;
    const p = easeOutCubic(bl / 2.0);
    drawKeyframe(ctx, SLOTS.momoCurious, 640, 355, 1.03 + p * 0.08);
    drawSticker(ctx, 214, 128, 'AUGUST', springPop(bl - 0.08, 0.2), {
      bg: ACCENT_GOLD,
      fg: INK,
      rot: -0.05,
      fontSize: 30,
    });
    drawBubble(ctx, 1020, 178, ['INCOMING CALL', 'TORI'], springPop(bl - 0.24, 0.22), {
      bg: '#E8FFF5',
      fg: INK,
      border: ACCENT_TEAL,
      fontSize: 22,
      width: 240,
    });
    drawHudPill(ctx, 'AUGUST · TORI CALLS', ACCENT_TEAL);
  }
  // Beat 2 (2.00–5.05s): "crying so hard I barely understood her."
  else if (local < 5.05) {
    const bl = local - 2.0;
    const p = easeOutCubic(bl / 3.05);
    drawKeyframe(ctx, SLOTS.splitCrying, 640, 356, 1.02 + p * 0.06);
    drawWobblySoundWaves(ctx, 782, 336, globalT);
    drawHudPill(ctx, 'AUGUST · SPLIT CALL', ACCENT_PINK);
  }
  // Beat 3 (5.05–7.55s): "“My parents are getting divorced.”"
  else if (local < 7.55) {
    const bl = local - 5.05;
    const p = easeOutCubic(bl / 2.5);
    drawKeyframe(ctx, SLOTS.splitCrying, 718, 356, 1.08 + p * 0.08);
    drawBubble(ctx, 972, 162, ['“My parents are', 'getting divorced.”'], springPop(bl - 0.06, 0.2), {
      bg: '#FFF0F3',
      fg: '#B91C1C',
      border: ACCENT_RED,
      fontSize: 24,
      width: 310,
    });
    drawHudPill(ctx, 'AUGUST · SECRET', ACCENT_RED);
  }
  // Beat 4 (7.55–9.65s): "“You can’t tell anyone. Promise?”"
  else if (local < 9.65) {
    const bl = local - 7.55;
    const p = easeOutCubic(bl / 2.1);
    drawKeyframe(ctx, SLOTS.splitCrying, 742, 344, 1.14 + p * 0.08);
    drawBubble(ctx, 962, 168, ['“You can’t tell anyone.', 'PROMISE?”'], springPop(bl - 0.08, 0.2), {
      bg: '#FFFFFF',
      fg: INK,
      border: ACCENT_TEAL,
      fontSize: 23,
      width: 344,
    });
    drawHudPill(ctx, 'AUGUST · PROMISE?', ACCENT_TEAL);
  }
  // Beat 5 (9.65–10.70s): "“I promise.”"
  else if (local < 10.7) {
    const bl = local - 9.65;
    const p = easeOutCubic(bl / 1.05);
    drawKeyframe(ctx, SLOTS.momoPromise, 640, 352, 1.04 + p * 0.1);
    drawBubble(ctx, 948, 224, ['“I promise.”'], springPop(bl - 0.05, 0.18), {
      bg: '#FFF9E2',
      fg: INK,
      border: '#D97706',
      fontSize: 28,
      width: 228,
    });
    drawHudPill(ctx, 'AUGUST · PROMISE', ACCENT_GOLD);
  }
  // Beat 6 (10.70–11.65s): "I meant it."
  else if (local < 11.65) {
    const bl = local - 10.7;
    drawKeyframe(ctx, SLOTS.momoPromise, 640, 342, 1.15 + (bl / 0.95) * 0.06);
    drawHeart(ctx, 932, 232 + Math.sin(bl * 6) * 4, springPop(bl - 0.06, 0.2) * 1.15, ACCENT_GOLD);
    drawHudPill(ctx, 'I MEANT IT', ACCENT_GOLD);
  }
  // Beat 7 (11.65–13.45s): "What do you even say to that?"
  else if (local < 13.45) {
    const bl = local - 11.65;
    drawKeyframe(ctx, SLOTS.momoPromise, 640, 342, 1.12, { rotDeg: 1.8 * easeOutCubic(bl / 0.35) });
    for (let i = 0; i < 3; i++) {
      const qp = springPop(bl - 0.12 - i * 0.18, 0.18);
      if (qp <= 0.02) continue;
      ctx.save();
      ctx.translate(908 + i * 74, 212 + Math.sin(globalT * 6 + i * 1.4) * 8);
      ctx.scale(qp, qp);
      ctx.font = '900 58px "Bricolage Grotesque", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 10;
      ctx.strokeText('?', 0, 0);
      ctx.fillStyle = ACCENT_GOLD;
      ctx.fillText('?', 0, 0);
      ctx.restore();
    }
    drawHudPill(ctx, 'WHAT DO YOU SAY?', ACCENT_PINK);
  }
  // Beat 8 (13.45–16.45s): "My parents missed each other so much."
  else if (local < 16.45) {
    const bl = local - 13.45;
    const pop = springPop(bl, 0.28);
    // Soft dreamy lavender backdrop behind thought-bubble card
    ctx.fillStyle = '#3B2B4B';
    ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.translate(W * 0.5, H * 0.5);
    ctx.scale(0.92 + pop * 0.08, 0.92 + pop * 0.08);
    ctx.beginPath();
    ctx.roundRect(-590, -304, 1180, 608, 56);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 10;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();
    ctx.clip();
    ctx.translate(-W * 0.5, -H * 0.5);
    drawKeyframe(ctx, SLOTS.parentsMissed, 640, 355, 1.0 + (bl / 3.0) * 0.06);
    ctx.restore();

    drawHeart(ctx, W * 0.5, 146 + Math.sin(globalT * 4) * 5, springPop(bl - 0.22, 0.22) * 1.25, ACCENT_PINK);
    drawHudPill(ctx, 'MOM & DAD', ACCENT_PINK);
  }
  // Beat 9 (16.45–17.60s): "So I tried,"
  else if (local < 17.6) {
    const bl = local - 16.45;
    drawKeyframe(ctx, SLOTS.momoPromise, 640, 344, 1.12 + (bl / 1.15) * 0.08);
    drawLightbulb(ctx, 932, 198, springPop(bl - 0.14, 0.2));
    drawHudPill(ctx, 'SO I TRIED...', ACCENT_GOLD);
  }
  // Beat 10 (17.60–19.65s): "“At least you’ll get two Christmases.”"
  else if (local < 19.65) {
    const bl = local - 17.6;
    const cracked = local >= 19.2;
    const shake = getShake(local, 19.2, 10, 0.24);
    drawKeyframe(ctx, SLOTS.splitTwoXmas, 640, 356, 1.03 + (bl / 2.05) * 0.06, {
      shakeX: shake.x,
      shakeY: shake.y,
    });
    drawBubble(ctx, 336, 148, ['“At least you’ll get', 'two Christmases.”'], springPop(bl - 0.06, 0.2), {
      bg: '#FFF8DC',
      fg: INK,
      border: '#D97706',
      fontSize: 23,
      width: 316,
    });
    const tp = springPop(bl - 0.24, 0.22);
    drawTinyTree(ctx, 214, 594, tp, cracked);
    drawTinyTree(ctx, 304, 594, tp, cracked);
    drawHudPill(ctx, 'TWO CHRISTMASES', cracked ? ACCENT_RED : ACCENT_GOLD);
  }
  // Beat 11 (19.65–20.51s): "She hung up on me."
  else {
    const bl = local - 19.65;
    const fade = easeOutCubic(clamp01(bl / 0.72));
    const shake = getShake(local, 19.65, 9, 0.2);
    drawKeyframe(ctx, SLOTS.splitHangup, 640, 356, 1.06 + fade * 0.06, {
      shakeX: shake.x,
      shakeY: shake.y,
    });
    // Right half dims away as call ends
    ctx.fillStyle = `rgba(18, 12, 24, ${(fade * 0.56).toFixed(3)})`;
    ctx.fillRect(W * 0.5, 0, W * 0.5, H);
    drawSticker(ctx, 960, 156, 'CALL ENDED', springPop(bl - 0.05, 0.16), {
      bg: ACCENT_RED,
      fg: '#FFFFFF',
      rot: 0.05,
      fontSize: 32,
      border: '#FFFFFF',
    });
    drawHudPill(ctx, 'CALL ENDED', ACCENT_RED);
  }

  drawStage1Badge(ctx);
}
