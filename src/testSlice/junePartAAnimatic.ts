// STAGE 1 — Playable Animated Image Storyboard (Animatic): Last June, Part A (42.25–66.15s global / 0.00–23.90s local)
// Follows Claude's approved Step 1 Blueprint beat-for-beat using the 6 generated 16:9 Loud House keyframes:
//   - Zero rigged puppets yet — awaiting user approval of pacing, framing, and Birdie avatar before Stage 2!
//   - Smooth camera zooms, pans, Dutch tilts, impact shake, pop-up chat bubbles/stamps/NZ map pin, and exact WAV/SFX sync.

import imgB1Backup from '../assets/images/june_b1_backup_mcu_1798764175087.jpg';
import imgB2RoomWide from '../assets/images/june_b2_room_wide_1798764175641.jpg';
import imgB4NiceHonest from '../assets/images/june_b4_nice_honest_1798764176949.jpg';
import imgB6Horse from '../assets/images/june_b6_sad_couch_horse_1798764177171.jpg';
import imgB7Laugh from '../assets/images/june_b7_laugh_comment_1798764178559.jpg';
import imgB8Birdie from '../assets/images/june_b8_birdie_profile_1798764178582.jpg';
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

function getShake(local: number, trigger: number, amp = 10, dur = 0.22): { x: number; y: number } {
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
  if (img.complete && img.naturalWidth > 0) {
    slot.ready = true;
  }
  return slot;
}

const SLOTS = {
  b1: loadImg(imgB1Backup),
  b2: loadImg(imgB2RoomWide),
  b4: loadImg(imgB4NiceHonest),
  b6: loadImg(imgB6Horse),
  b7: loadImg(imgB7Laugh),
  b8: loadImg(imgB8Birdie),
};

// Draw cover-fitted 16:9 image with edge-safe camera transform (never exposes black bars!)
function drawKeyframe(
  ctx: CanvasRenderingContext2D,
  slot: ImageSlot,
  focusX: number,
  focusY: number,
  zoom: number,
  rotDeg = 0,
  shakeX = 0,
  shakeY = 0
) {
  ctx.save();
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

  if (slot.ready && slot.img.naturalWidth > 0) {
    const iw = slot.img.naturalWidth;
    const ih = slot.img.naturalHeight;
    const scale = Math.max(W / iw, H / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    ctx.drawImage(slot.img, (W - dw) * 0.5, (H - dh) * 0.5, dw, dh);
  } else {
    ctx.fillStyle = '#FCE6BA';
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

  // Crisp comic offset shadow
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(-bw / 2 + 6, -bh / 2 + 6, bw, bh, 20);
  ctx.fill();

  // Bubble body
  ctx.fillStyle = bg;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.roundRect(-bw / 2, -bh / 2, bw, bh, 20);
  ctx.fill();
  ctx.stroke();

  // Pointer tail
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

  // Cover seam inside bubble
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

function drawHudPill(ctx: CanvasRenderingContext2D, text: string, accent = ACCENT_GOLD) {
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

function drawStage1Badge(ctx: CanvasRenderingContext2D) {
  const label = 'STAGE 1 · ANIMATIC';
  ctx.save();
  ctx.font = '900 14px "Nunito", sans-serif';
  const tw = ctx.measureText(label).width;
  const pw = tw + 26;
  const px = W - pw - 24;
  ctx.fillStyle = 'rgba(255, 210, 63, 0.94)';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(px, 22, pw, 32, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, px + pw * 0.5, 39);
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

// ── Stylized bright vector New Zealand silhouette + animated pin drop ────────
function drawNewZealandMapPanel(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, scale: number, pinElapsed: number) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(x + w * 0.5, y + h * 0.5);
  ctx.scale(scale, scale);
  ctx.translate(-w * 0.5, -h * 0.5);

  // Soft card shadow + bright ocean card
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(6, 6, w, h, 14);
  ctx.fill();
  ctx.fillStyle = '#D7F2FC';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(0, 0, w, h, 14);
  ctx.fill();
  ctx.stroke();

  // Subtle decorative latitude lines
  ctx.strokeStyle = 'rgba(38, 130, 168, 0.22)';
  ctx.lineWidth = 2;
  for (let ly = 34; ly < h - 20; ly += 32) {
    ctx.beginPath();
    ctx.moveTo(10, ly);
    ctx.lineTo(w - 10, ly);
    ctx.stroke();
  }

  // Stylized North Island & South Island shapes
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

  // Map header strip
  ctx.fillStyle = '#1D3557';
  ctx.font = '900 16px "Bricolage Grotesque", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('NEW ZEALAND', w * 0.5, h - 14);

  // Animated red map pin dropping onto North Island at local 22.10s
  if (pinElapsed > 0) {
    const drop = easeOutBack(clamp01(pinElapsed / 0.28));
    const px = w * 0.64;
    const py = h * 0.38 - (1 - drop) * 62;
    // Ripple ring
    const rip = clamp01(pinElapsed / 0.6);
    ctx.strokeStyle = ACCENT_RED;
    ctx.lineWidth = 3;
    ctx.globalAlpha = (1 - rip) * 0.85;
    ctx.beginPath();
    ctx.ellipse(px, h * 0.39, 8 + rip * 26, 4 + rip * 11, 0, 0, TAU);
    ctx.stroke();
    ctx.globalAlpha = 1;
    // Pin body
    ctx.fillStyle = ACCENT_RED;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.bezierCurveTo(px - 18, py - 24, px - 18, py - 46, px, py - 46);
    ctx.bezierCurveTo(px + 18, py - 46, px + 18, py - 24, px, py);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(px, py - 30, 6.5, 0, TAU);
    ctx.fill();
  }

  ctx.restore();
}

// ── Main Renderer for Last June, Part A (global t in 42.25–66.15s) ───────────
export function renderJunePartAAnimatic(ctx: CanvasRenderingContext2D, globalT: number) {
  const local = Math.max(0, globalT - C2);

  // Beat 1 (0.00–1.10s): "Okay. Back up." — Quick pull-back + rewind swirl + LAST JUNE sticker
  if (local < 1.1) {
    const p = easeOutCubic(local / 1.1);
    drawKeyframe(ctx, SLOTS.b1, 640, 340, 1.18 - p * 0.14);

    // Playful animated rewind swirl arcs framing Momo
    ctx.save();
    ctx.translate(640, 360);
    ctx.rotate(-local * 5.2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, 300 + p * 70, 0.2, 1.25);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 300 + p * 70, Math.PI + 0.2, Math.PI + 1.25);
    ctx.stroke();
    ctx.restore();

    drawSticker(ctx, 210, 118, '◄◄ LAST JUNE', springPop(local - 0.08, 0.22), {
      bg: ACCENT_GOLD,
      fg: INK,
      rot: -0.05,
      fontSize: 30,
    });
  }
  // Beat 2 (1.10–3.50s): "Last June, I joined an online art group,"
  else if (local < 3.5) {
    const bl = local - 1.1;
    const p = easeOutCubic(bl / 2.4);
    drawKeyframe(ctx, SLOTS.b2, 650 + p * 44, 360 - p * 8, 1.02 + p * 0.08);

    // Floating "ART CLUB ONLINE" window with mini art thumbnail tiles
    const wp = springPop(local - 1.15, 0.26);
    if (wp > 0.02) {
      ctx.save();
      ctx.translate(930, 214);
      ctx.scale(wp, wp);
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.roundRect(-174, -104, 360, 220, 18);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.roundRect(-180, -110, 360, 220, 18);
      ctx.fill();
      ctx.stroke();

      // Window header
      ctx.fillStyle = ACCENT_TEAL;
      ctx.beginPath();
      ctx.roundRect(-180, -110, 360, 48, [16, 16, 0, 0]);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 20px "Bricolage Grotesque", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('ART CLUB ONLINE', 0, -85);

      // Cute colorful thumbnail tiles
      const tiles = [
        { x: -158, y: -44, c: '#FFE4A3', s: 'sun' },
        { x: -50, y: -44, c: '#B8E4FF', s: 'cloud' },
        { x: 58, y: -44, c: '#FFC6D8', s: 'heart' },
      ];
      for (const tile of tiles) {
        ctx.fillStyle = tile.c;
        ctx.strokeStyle = INK;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.roundRect(tile.x, tile.y, 96, 128, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = tile.s === 'sun' ? '#FFB703' : tile.s === 'cloud' ? '#FFFFFF' : ACCENT_PINK;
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
  }
  // Beat 3 (3.50–5.75s): "the kind where you post a drawing" — Tight pan to laptop + upload panel + cursor
  else if (local < 5.75) {
    const bl = local - 3.5;
    const p = easeInOutCubic(bl / 2.25);
    drawKeyframe(ctx, SLOTS.b2, 820 + p * 82, 340, 1.38 + p * 0.14);

    // Floating upload panel + drifting art cards + cursor arrow
    const up = springPop(bl - 0.08, 0.24);
    if (up > 0.02) {
      ctx.save();
      ctx.translate(902, 336);
      ctx.scale(up, up);
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.roundRect(-162, -110, 336, 232, 18);
      ctx.fill();
      ctx.fillStyle = '#F7FBFF';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.roundRect(-168, -116, 336, 232, 18);
      ctx.fill();
      ctx.stroke();

      // Upload dashed drop box
      ctx.strokeStyle = ACCENT_TEAL;
      ctx.lineWidth = 4;
      ctx.setLineDash([12, 8]);
      ctx.beginPath();
      ctx.roundRect(-138, -88, 276, 118, 12);
      ctx.stroke();
      ctx.setLineDash([]);

      // Drifting mini drawing cards inside drop zone
      const drift = Math.sin(bl * 3.8) * 6;
      ctx.save();
      ctx.translate(-56, -32 + drift);
      ctx.rotate(-0.14);
      ctx.fillStyle = '#FFE4A3';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(-34, -38, 68, 76, 8);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      ctx.save();
      ctx.translate(48, -28 - drift);
      ctx.rotate(0.1);
      ctx.fillStyle = '#FFD0E0';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(-34, -38, 68, 76, 8);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Bold UPLOAD button
      ctx.fillStyle = ACCENT_TEAL;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(-102, 48, 204, 52, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 22px "Bricolage Grotesque", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('▲ UPLOAD ART', 0, 75);

      // Animated cursor sliding toward the Upload button
      const cp = easeOutCubic(clamp01(bl / 1.1));
      drawCursorArrow(ctx, -110 + cp * 126, 20 + cp * 56, 1.12);
      ctx.restore();
    }

    // Slightly-early split preview beat at 5.65s matches SFX pop
    if (local >= 5.65) {
      drawSpeechBubble(ctx, 250, 260, ['SO CUTE!!'], springPop(local - 5.65, 0.14), {
        bg: '#FFF4F7',
        fg: '#D6286B',
        tailSide: 'right',
        fontSize: 28,
      });
    }
  }
  // Beat 4 (5.75–8.40s): "and strangers are either really nice or really honest."
  else if (local < 8.4) {
    const bl = local - 5.75;
    const tilt = Math.sin(bl * 2.8) * 1.8;
    drawKeyframe(ctx, SLOTS.b4, 640, 356, 1.06 + (bl / 2.65) * 0.05, tilt);

    drawSpeechBubble(ctx, 252, 264, ['SO CUTE!!'], springPop(local - 5.65, 0.2), {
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
  // Beat 5 (8.40–9.75s): "I posted a horse." — Snap push-in onto the horse drawing + POSTED! stamp
  else if (local < 9.75) {
    const bl = local - 8.4;
    const p = easeOutCubic(bl / 0.45);
    drawKeyframe(ctx, SLOTS.b6, 740, 360, 1.02 + p * 0.14);

    drawSticker(ctx, 978, 138, 'POSTED!', springPop(local - 8.45, 0.2), {
      bg: ACCENT_TEAL,
      fg: '#FFFFFF',
      rot: 0.08,
      fontSize: 34,
    });
  }
  // Beat 6 (9.75–12.75s): "It looked like a sad couch with legs." — Impact shake at 10.10 + arrow + SAD COUCH stamp
  else if (local < 12.75) {
    const bl = local - 9.75;
    const shake = getShake(local, 10.1, 13, 0.24);
    drawKeyframe(ctx, SLOTS.b6, 792, 356, 1.18 + clamp01(bl / 3.0) * 0.06, -1.2, shake.x, shake.y);

    if (local >= 10.1) {
      const sp = springPop(local - 10.1, 0.2);
      // Red curved arrow pointing right at the lumpy couch-shaped body
      ctx.save();
      ctx.strokeStyle = ACCENT_RED;
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(960, 560);
      ctx.quadraticCurveTo(910, 512, 838, 456);
      ctx.stroke();
      ctx.fillStyle = ACCENT_RED;
      ctx.beginPath();
      ctx.moveTo(818, 438);
      ctx.lineTo(862, 444);
      ctx.lineTo(840, 480);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      drawSticker(ctx, 964, 594, 'SAD COUCH', sp, {
        bg: ACCENT_RED,
        fg: '#FFFFFF',
        rot: -0.06,
        fontSize: 36,
        border: '#FFFFFF',
      });
    }
  }
  // Beat 7 (12.75–16.65s): "One person commented, 'I love him. He's been through so much.'"
  else if (local < 16.65) {
    const bl = local - 12.75;
    const p = easeOutCubic(bl / 3.9);
    drawKeyframe(ctx, SLOTS.b7, 600 + p * 34, 348, 1.02 + p * 0.08);

    // Notification dot bouncing at 12.80s
    if (local >= 12.8) {
      const np = springPop(local - 12.8, 0.18);
      ctx.save();
      ctx.translate(778, 148);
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

    // Comment quote bubble popping at 14.00s
    if (local >= 14.0) {
      drawSpeechBubble(
        ctx,
        960,
        246,
        ['“I love him.', 'He’s been through', 'so much.”'],
        springPop(local - 14.0, 0.24),
        { bg: '#FFFFFF', fg: INK, tailSide: 'bottom-left', fontSize: 27 }
      );
    }

    // Bouncing heart sticker at 14.30s
    if (local >= 14.3) {
      const hp = springPop(local - 14.3, 0.22);
      const bob = Math.sin((local - 14.3) * 6.5) * 4;
      drawHeart(ctx, 1142, 132 + bob, hp * 1.15);
    }
  }
  // Beat 8 (16.65–20.85s): "That was Birdie. Her picture was a little cartoon bird in glasses."
  else if (local < 20.85) {
    const bl = local - 16.65;
    const zoomP = easeOutCubic(clamp01((local - 18.15) / 1.1));
    drawKeyframe(ctx, SLOTS.b8, 720 + zoomP * 116, 336 - zoomP * 12, 1.04 + zoomP * 0.24);

    if (local >= 16.75) {
      drawSticker(ctx, 846, 514, 'BIRDIE', springPop(local - 16.75, 0.22), {
        bg: '#1E88A8',
        fg: '#FFFFFF',
        rot: -0.04,
        fontSize: 32,
        border: '#FFFFFF',
      });
    }
  }
  // Beat 9 (20.85–23.90s): "She said she was twenty, studying art and living in New Zealand."
  else {
    const bl = local - 20.85;
    const panP = easeInOutCubic(clamp01(bl / 1.2));
    drawKeyframe(ctx, SLOTS.b8, 836 + panP * 88, 326, 1.26 - panP * 0.06);

    // Profile detail tags inside the laptop's empty pale-blue right panel
    if (local >= 20.85) {
      drawSticker(ctx, 976, 182, 'AGE: 20', springPop(local - 20.85, 0.2), {
        bg: ACCENT_GOLD,
        fg: INK,
        rot: -0.02,
        fontSize: 25,
      });
    }
    if (local >= 21.5) {
      drawSticker(ctx, 1006, 250, 'ART STUDENT', springPop(local - 21.5, 0.2), {
        bg: '#FFFFFF',
        fg: '#1D3557',
        rot: 0.02,
        fontSize: 23,
      });
    }
    // Stylized New Zealand map card + bouncing red pin drop at 22.10s!
    if (local >= 21.9) {
      drawNewZealandMapPanel(
        ctx,
        882,
        294,
        250,
        244,
        springPop(local - 21.9, 0.24),
        local - 22.1
      );
    }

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
  drawStage1Badge(ctx);
}
