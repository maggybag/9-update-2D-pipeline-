// STAGE 1 — Playable Animated Image Storyboard (Animatic): Last June, Part B (66.15–85.55s global / 23.90–43.30s local)
// Follows Claude's approved Step 1 Blueprint beat-for-beat using the 6 newly generated 16:9 Loud House keyframes
// plus 2 approved Part A bedroom keyframes for Beat 4 & Beat 7 — STOP FOR USER APPROVAL before Stage 2!
// Features smooth zooms, pans, Dutch tilts, impact shake, animated overlays, calendar flip, clock, and exact WAV/SFX sync.

import imgRoomWide from '../assets/images/june_b2_room_wide_1798764175641.jpg';
import imgLaugh from '../assets/images/june_b7_laugh_comment_1798764178559.jpg';
import imgShading from '../assets/images/june_b2_blue_shading_1798789851766.jpg';
import imgSausage from '../assets/images/june_b3_sausage_hands_1798789850915.jpg';
import imgBirdieWink from '../assets/images/june_b6_birdie_wink_1798789852512.jpg';
import imgDadTruck from '../assets/images/june_b8_dad_truck_1798789851618.jpg';
import imgMomShift from '../assets/images/june_b9_mom_shift_1798789853873.jpg';
import imgCerealSink from '../assets/images/june_b10_cereal_sink_1798789853663.jpg';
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

function getShake(local: number, trigger: number, amp = 9, dur = 0.22): { x: number; y: number } {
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
  shading: loadImg(imgShading),
  sausage: loadImg(imgSausage),
  roomWide: loadImg(imgRoomWide),
  birdieWink: loadImg(imgBirdieWink),
  laugh: loadImg(imgLaugh),
  dadTruck: loadImg(imgDadTruck),
  momShift: loadImg(imgMomShift),
  cerealSink: loadImg(imgCerealSink),
};

// Edge-safe cover-fitted 16:9 keyframe draw (never shows black edges)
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

function drawStage1Badge(ctx: CanvasRenderingContext2D) {
  const label = 'STAGE 1 ANIMATIC · PART B';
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
  ctx.fillStyle = 'rgba(255,255,255,0.65)';
  ctx.beginPath();
  ctx.ellipse(-10, -12, 4.5, 8, -0.5, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function drawChatOverlayText(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  lines: string[],
  scale: number,
  opts: { bg?: string; fg?: string; border?: string; fontSize?: number; width?: number } = {}
) {
  if (scale <= 0.02) return;
  const { bg = 'rgba(255,255,255,0.96)', fg = INK, border = INK, fontSize = 23, width = 340 } = opts;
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
  // Diagonal paintbrush icon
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
  // Ticks
  ctx.strokeStyle = '#6B7280';
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (r - 12), Math.sin(a) * (r - 12));
    ctx.lineTo(Math.cos(a) * (r - 5), Math.sin(a) * (r - 5));
    ctx.stroke();
  }
  // Minute + hour hands spinning to show long double shift!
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
  ctx.fillStyle = '#FFFDF7';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.roundRect(-72, -62, 144, 124, 14);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = ACCENT_RED;
  ctx.beginPath();
  ctx.roundRect(-72, -62, 144, 38, [12, 12, 0, 0]);
  ctx.fill();
  ctx.stroke();
  // Rings
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  for (const rx of [-38, 38]) {
    ctx.beginPath();
    ctx.roundRect(rx - 6, -72, 12, 22, 6);
    ctx.fill();
    ctx.stroke();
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

// ── Main Stage 1 Animatic Renderer: Last June, Part B (66.15–85.55s global / 23.90–43.30s local) ──
export function renderJunePartBAnimatic(ctx: CanvasRenderingContext2D, globalT: number) {
  const local = Math.max(0, globalT - C2);

  // Beat 1 (23.90–25.55s): "She started teaching me things." — Teal wipe opens into sketchbook!
  if (local < 25.55) {
    const bl = local - 23.9;
    const p = easeOutCubic(bl / 1.65);
    drawKeyframe(ctx, SLOTS.shading, 670 - p * 22, 370, 1.04 + p * 0.14);
    drawLateAfternoonGrade(ctx, 0.1);

    const cardP = springPop(local - 24.15, 0.22);
    drawSticker(ctx, 980, 134, 'ART LESSON #1', cardP, {
      bg: ACCENT_GOLD,
      fg: INK,
      rot: 0.05,
      fontSize: 30,
    });
    drawBrushBadge(ctx, 816, 136, cardP);

    // Smooth opening teal iris wipe continuing out of Part A's circle wipe!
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
  // Beat 2 (25.55–26.60s): "How to shade." — Tight push onto blue-shaded horse + light direction arrow
  else if (local < 26.6) {
    const bl = local - 25.55;
    const p = easeOutCubic(bl / 1.05);
    drawKeyframe(ctx, SLOTS.shading, 706, 428, 1.38 + p * 0.18);
    drawLateAfternoonGrade(ctx, 0.08);

    const ap = springPop(bl - 0.08, 0.2);
    drawCurvedArrow(ctx, 910, 180, 810, 260, 725, 345, ACCENT_GOLD, ap);
    drawSticker(ctx, 988, 152, 'LIGHT SOURCE', ap, {
      bg: '#FFE999',
      fg: INK,
      rot: -0.04,
      fontSize: 22,
    });
    drawHudPill(ctx, 'LAST JUNE · SHADING', ACCENT_TEAL);
  }
  // Beat 3 (26.60–29.35s): "Hands without looking like sausages." — Impact shake + SAUSAGES?! sticker
  else if (local < 29.35) {
    const bl = local - 26.6;
    const shake = getShake(local, 26.8, 11, 0.22);
    const p = easeOutCubic(bl / 2.75);
    drawKeyframe(ctx, SLOTS.sausage, 740 + p * 26, 365, 1.04 + p * 0.1, -0.8, shake.x, shake.y);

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
  // Beat 4 (29.35–31.00s): "She noticed everything." — Approved Part A wide room + gold magnifier circle
  else if (local < 31.0) {
    const bl = local - 29.35;
    const p = easeOutCubic(bl / 1.65);
    drawKeyframe(ctx, SLOTS.roomWide, 660 + p * 44, 355, 1.05 + p * 0.12);
    drawLateAfternoonGrade(ctx, 0.16);

    const mp = springPop(bl - 0.1, 0.22);
    if (mp > 0.02) {
      const mx = 805 + Math.sin(bl * 2.5) * 10;
      const my = 435;
      ctx.save();
      ctx.translate(mx, my);
      ctx.scale(mp, mp);
      // Handle
      ctx.strokeStyle = INK;
      ctx.lineWidth = 18;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(56, 56);
      ctx.lineTo(106, 106);
      ctx.stroke();
      ctx.strokeStyle = ACCENT_GOLD;
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(56, 56);
      ctx.lineTo(106, 106);
      ctx.stroke();
      // Lens ring
      ctx.strokeStyle = INK;
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(0, 0, 78, 0, TAU);
      ctx.stroke();
      ctx.strokeStyle = ACCENT_GOLD;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(0, 0, 78, 0, TAU);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 240, 160, 0.16)';
      ctx.beginPath();
      ctx.arc(0, 0, 74, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
    drawSticker(ctx, 976, 128, 'NOTICED EVERYTHING', springPop(bl - 0.22, 0.22), {
      bg: ACCENT_GOLD,
      fg: INK,
      rot: -0.04,
      fontSize: 23,
    });
    drawHudPill(ctx, 'LAST JUNE · EAGLE EYE', ACCENT_GOLD);
  }
  // Beat 5 (31.00–32.55s): "You used blue in the shadows today." — Push toward Birdie + top bubble
  else if (local < 32.55) {
    const bl = local - 31.0;
    const p = easeOutCubic(bl / 1.55);
    drawKeyframe(ctx, SLOTS.birdieWink, 738 + p * 30, 354, 1.03 + p * 0.09);

    drawChatOverlayText(
      ctx,
      944,
      284,
      ['“You used blue in', 'the shadows today.”'],
      springPop(local - 31.04, 0.2),
      { bg: '#FFFFFF', fg: INK, border: '#2678A8', fontSize: 24, width: 320 }
    );
    drawHudPill(ctx, 'LAST JUNE · BIRDIE CHAT', '#3BA7C9');
  }
  // Beat 6 (32.55–34.70s): "Who taught you that? Oh wait. Me." — Tight Birdie wink + tilt at 33.15s
  else if (local < 34.7) {
    const bl = local - 32.55;
    const tilt = local >= 33.15 ? 2.4 * easeOutCubic(clamp01((local - 33.15) / 0.25)) : 0;
    const p = easeOutCubic(bl / 2.15);
    drawKeyframe(ctx, SLOTS.birdieWink, 770, 356, 1.14 + p * 0.08, tilt);

    drawChatOverlayText(
      ctx,
      944,
      282,
      ['“Who taught you that?”'],
      springPop(bl - 0.06, 0.2),
      { bg: '#FFFFFF', fg: INK, border: '#2678A8', fontSize: 22, width: 320 }
    );
    if (local >= 33.15) {
      drawChatOverlayText(
        ctx,
        944,
        452,
        ['“Oh wait. Me.”'],
        springPop(local - 33.15, 0.18),
        { bg: ACCENT_GOLD, fg: INK, border: INK, fontSize: 28, width: 320 }
      );
    }
    drawHudPill(ctx, 'LAST JUNE · BIRDIE CHAT', ACCENT_GOLD);
  }
  // Beat 7 (34.70–35.95s): "It was nice." — Warm gentle push-in on smiling Momo + soft floating heart
  else if (local < 35.95) {
    const bl = local - 34.7;
    const p = easeOutCubic(bl / 1.25);
    drawKeyframe(ctx, SLOTS.laugh, 595 + p * 20, 340, 1.06 + p * 0.08);
    drawLateAfternoonGrade(ctx, 0.12);

    const hp = springPop(bl - 0.12, 0.24);
    const bob = Math.sin(bl * 4.5) * 5;
    drawHeart(ctx, 976, 206 + bob, hp * 1.35, ACCENT_PINK);
    drawHudPill(ctx, 'LAST JUNE · SAFE?', ACCENT_PINK);
  }
  // Beat 8 (35.95–38.45s): "My dad drives trucks for weeks at a time," — Road parallax + flipping calendar
  else if (local < 38.45) {
    const bl = local - 35.95;
    const p = easeInOutCubic(bl / 2.5);
    drawKeyframe(ctx, SLOTS.dadTruck, 595 + p * 84, 360, 1.12);

    // Subtle animated sunset dust motes
    drawFlippingCalendar(ctx, 1084, 154, bl - 0.15);
    drawHudPill(ctx, 'SUMMER · DAD ON THE ROAD', '#F59E0B');
  }
  // Beat 9 (38.45–40.60s): "so Mom was working double shifts," — Mom at counter + clock + DOUBLE SHIFT
  else if (local < 40.6) {
    const bl = local - 38.45;
    const p = easeOutCubic(bl / 2.15);
    drawKeyframe(ctx, SLOTS.momShift, 610 + p * 24, 348, 1.03 + p * 0.1);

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
  // Beat 10 (40.60–43.30s): "and most nights I ate cereal over the sink." — Pull-back + moon/clock + glow wipe
  else {
    const bl = local - 40.6;
    const p = easeOutCubic(bl / 2.7);
    drawKeyframe(ctx, SLOTS.cerealSink, 640, 354, 1.14 - p * 0.11);

    const mp = springPop(bl - 0.18, 0.24);
    drawSticker(ctx, 212, 128, '10:30 PM', mp, {
      bg: '#2B3A67',
      fg: '#FFE8A3',
      rot: -0.05,
      fontSize: 28,
      border: '#FFE8A3',
    });

    // Subtle warm phone-glow wipe rising right at the edge to transition into Part C (Dad's Sunday call!)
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

  drawStage1Badge(ctx);
}
