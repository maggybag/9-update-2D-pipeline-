// STAGE 1 — Playable Animated Image Storyboard (Animatic): Last June, Part C (85.55–107.01s global / 43.30–64.76s local)
// Follows Claude's Step 1 Blueprint beat-for-beat (11 beats) — STOP FOR USER APPROVAL before Stage 2!
// Uses our crisp newly generated 16:9 Loud House keyframes including dedicated night gas-station Dad call (consistent plaid Dad, no hat, bushes/curb/pumps outside!)
// and exact TWO-foxes umbrella drawing helper so the fox count matches the narration 100%!

import imgDadGas from '../assets/images/june_c_dad_gas_station_1798791804107.jpg';
import imgMomoPhone from '../assets/images/june_c4_momo_phone_yes_1798791313868.jpg';
import imgNightDesk from '../assets/images/june_c5_night_desk_1798791315751.jpg';
import imgBirdieFox from '../assets/images/june_c7_birdie_little_fox_1798791318193.jpg';
import imgSecretBook from '../assets/images/june_c10_momo_secret_book_1798791318106.jpg';
import { drawTwoFoxesDrawing } from './environments2d';
import { C2, SLICE_H, SLICE_W } from './timeline';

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
  dad: loadImg(imgDadGas),
  momoPhone: loadImg(imgMomoPhone),
  nightDesk: loadImg(imgNightDesk),
  birdieFox: loadImg(imgBirdieFox),
  secretBook: loadImg(imgSecretBook),
};

function drawKeyframe(
  ctx: CanvasRenderingContext2D,
  slot: ImageSlot,
  focusX: number,
  focusY: number,
  zoom: number,
  opts: { rotDeg?: number; mirrorX?: boolean; destX?: number; destW?: number } = {}
) {
  const { rotDeg = 0, mirrorX = false, destX = 0, destW = W } = opts;
  ctx.save();
  ctx.beginPath();
  ctx.rect(destX, 0, destW, H);
  ctx.clip();

  const rotMargin = Math.abs(rotDeg) > 0.05 ? 1.12 : 1.0;
  const z = Math.max(rotMargin, zoom);
  ctx.translate(destX + destW * 0.5, H * 0.5);
  if (rotDeg) ctx.rotate((rotDeg * Math.PI) / 180);
  if (mirrorX) ctx.scale(-1, 1);
  ctx.scale(z, z);
  ctx.translate(-focusX, -focusY);

  if (slot.ready && slot.img.naturalWidth > 0) {
    const iw = slot.img.naturalWidth;
    const ih = slot.img.naturalHeight;
    const scale = Math.max(W / iw, H / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    ctx.drawImage(slot.img, (W - dw) * 0.5, (H - dh) * 0.5, dw, dh);
  } else {
    ctx.fillStyle = '#25314B';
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

function drawStage1Badge(ctx: CanvasRenderingContext2D) {
  const label = 'STAGE 1 ANIMATIC · PART C';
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

function drawTwoFoxesPage(ctx: CanvasRenderingContext2D, t: number, zoom: number, showTag = false, tagP = 0) {
  // Cozy warm wooden desk top-down background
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
  // Soft warm lamp pool from top-left
  const g = ctx.createRadialGradient(240, 120, 40, 640, 360, 780);
  g.addColorStop(0, 'rgba(255, 232, 168, 0.42)');
  g.addColorStop(1, 'rgba(255, 232, 168, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.translate(W * 0.5, H * 0.5);
  ctx.scale(zoom, zoom);
  // Crisp scattered colored pencils on the desk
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

  // Small cute gift tag "FOR TORI" on Beat 11
  if (showTag && tagP > 0.02) {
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

// ── Main Stage 1 Animatic Renderer: Last June, Part C (85.55–107.01s global / 43.30–64.76s local) ──
export function renderJunePartCAnimatic(ctx: CanvasRenderingContext2D, globalT: number) {
  const local = Math.max(0, globalT - C2);

  // Beat 1 (43.30–45.10s): "Dad called on Sundays from" — Vertical split screen: Momo & Dad eyes meet!
  if (local < 45.1) {
    const bl = local - 43.3;
    const p = easeOutCubic(bl / 1.8);
    drawKeyframe(ctx, SLOTS.momoPhone, 640, 340, 1.08 + p * 0.06, { destX: 0, destW: W * 0.5 });
    // Dedicated night gas-station Dad call mirrored to face screen LEFT toward Momo across split line!
    drawKeyframe(ctx, SLOTS.dad, 435, 335, 1.15 + p * 0.06, { mirrorX: true, destX: W * 0.5, destW: W * 0.5 });
    ctx.fillStyle = INK;
    ctx.fillRect(W * 0.5 - 5, 0, 10, H);

    drawSticker(ctx, 206, 128, 'SUNDAY CALL', springPop(local - 43.65, 0.2), {
      bg: ACCENT_GOLD,
      fg: INK,
      rot: -0.04,
      fontSize: 28,
    });
    drawHudPill(ctx, 'SUMMER · SUNDAY CALL', ACCENT_GOLD);
  }
  // Beat 2 (45.10–47.15s): "some gas station and asked," — Dad parked at glowing night gas station
  else if (local < 47.15) {
    const bl = local - 45.1;
    const p = easeOutCubic(bl / 2.05);
    drawKeyframe(ctx, SLOTS.dad, 590, 355, 1.04 + p * 0.12, { mirrorX: true });
    drawSticker(ctx, 224, 134, 'HIGHWAY STOP', springPop(bl - 0.14, 0.22), {
      bg: '#FFE8A3',
      fg: INK,
      rot: -0.03,
      fontSize: 26,
    });
    drawHudPill(ctx, 'SUMMER · GAS STATION', '#F59E0B');
  }
  // Beat 3 (47.15–48.50s): "You good, kiddo?" — Close-up Dad on phone + warm bubble
  else if (local < 48.5) {
    const bl = local - 47.15;
    drawKeyframe(ctx, SLOTS.dad, 410, 258, 1.42 + (bl / 1.35) * 0.08, { mirrorX: true });
    drawBubble(ctx, 326, 204, ['“You good, kiddo?”'], springPop(local - 47.15, 0.18), {
      bg: '#FFF8DC',
      fg: INK,
      border: '#D97706',
      fontSize: 28,
      width: 320,
    });
    drawHudPill(ctx, 'SUMMER · DAD', '#F59E0B');
  }
  // Beat 4 (48.50–49.95s): "And I always said yes." — MCU Momo small unconvincing smile + "Yep."
  else if (local < 49.95) {
    const bl = local - 48.5;
    drawKeyframe(ctx, SLOTS.momoPhone, 640, 336, 1.08 + (bl / 1.45) * 0.08);
    drawBubble(ctx, 944, 240, ['“Yep.”'], springPop(bl - 0.1, 0.18), {
      bg: '#FFFFFF',
      fg: INK,
      border: INK,
      fontSize: 28,
      width: 170,
    });
    drawHudPill(ctx, 'SUMMER NIGHTS · MOMO', ACCENT_PINK);
  }
  // Beat 5 (49.95–52.20s): "But Birdie was there every night." — Wide night bedroom + moons counting
  else if (local < 52.2) {
    const bl = local - 49.95;
    drawKeyframe(ctx, SLOTS.nightDesk, 660 + (bl / 2.25) * 28, 355, 1.04 + (bl / 2.25) * 0.08);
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
  // Beat 6 (52.20–54.20s): "And every chat ended the same way." — OTS laptop + typing dots
  else if (local < 54.2) {
    const bl = local - 52.2;
    drawKeyframe(ctx, SLOTS.birdieFox, 728, 356, 1.03 + (bl / 2.0) * 0.1);
    drawBubble(ctx, 956, 260, ['goodnight!!'], springPop(bl - 0.1, 0.18), {
      bg: '#FFFFFF',
      fg: INK,
      border: '#2678A8',
      fontSize: 22,
      width: 240,
    });
    // Animated typing dots inside chat area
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
  }
  // Beat 7 (54.20–55.75s): "Home safe, little fox?" — Slight tilt + cool cyan tint + pink-red bubble!
  else if (local < 55.75) {
    const bl = local - 54.2;
    const tilt = 2.0 * easeOutCubic(clamp01(bl / 0.35));
    drawKeyframe(ctx, SLOTS.birdieFox, 780, 360, 1.18 + (bl / 1.55) * 0.08, { rotDeg: tilt });
    drawBubble(ctx, 944, 342, ['“Home safe,', 'little fox?”'], springPop(local - 54.2, 0.18), {
      bg: '#FFF0F3',
      fg: '#B91C1C',
      border: ACCENT_RED,
      fontSize: 28,
      width: 290,
    });
    drawHudPill(ctx, 'LITTLE FOX', ACCENT_RED);
  }
  // Beat 8 (55.75–58.15s): "I sent her a drawing of me and Tori" — Private sketchbook MCU + sent plane
  else if (local < 58.15) {
    const bl = local - 55.75;
    drawKeyframe(ctx, SLOTS.secretBook, 640, 350, 1.04 + (bl / 2.4) * 0.08);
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
  // Beat 10 (60.95–62.95s): "I never showed anyone, not even Tori." — Closed sketchbook + padlock
  else if (local < 62.95) {
    const bl = local - 60.95;
    drawKeyframe(ctx, SLOTS.secretBook, 640, 358, 1.12 + (bl / 2.0) * 0.08);
    drawPadlock(ctx, 956, 200, springPop(local - 61.1, 0.2));
    drawSticker(ctx, 956, 276, 'SECRET GIFT', springPop(local - 61.15, 0.22), {
      bg: ACCENT_GOLD,
      fg: INK,
      rot: -0.04,
      fontSize: 24,
    });
    drawHudPill(ctx, 'NOT EVEN TORI', ACCENT_GOLD);
  }
  // Beat 11 (62.95–64.76s): "It was going to be her birthday present." — Pull-back + FOR TORI gift tag!
  else {
    const bl = local - 62.95;
    drawTwoFoxesPage(ctx, globalT, 1.08 - (bl / 1.81) * 0.08, true, springPop(bl - 0.14, 0.22));
    drawHudPill(ctx, 'BIRTHDAY PRESENT', ACCENT_PINK);
  }

  drawStage1Badge(ctx);
}
