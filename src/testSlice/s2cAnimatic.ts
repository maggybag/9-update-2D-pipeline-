// STAGE 1 — Playable Animated Image Storyboard (Animatic):
// Section 2, Part C — "Noodles, Movie Night & The Family Night Text"
// Exact segment: 58.20–82.40s of Ms_Cole_audio_4_1dc1df37.wav (24.20s local)
// Follows approved MGG_S2C_Step1_Blueprint_a40eea77.pdf beat-for-beat!
// — STOP FOR USER APPROVAL before Stage 2 vector puppets!

import imgMomDoor from '../assets/images/s2c_k1_mom_door_1798805314084.jpg';
import imgMomNoodles from '../assets/images/s2c_k2_mom_noodles_1798805315770.jpg';
import imgMomoSorry from '../assets/images/s2c_k3_momo_sorry_1798805315575.jpg';
import imgBothCry from '../assets/images/s2c_k4_both_cry_1798805315530.jpg';
import imgMomoSlurp from '../assets/images/s2c_k5_momo_slurp_1798805315973.jpg';
import imgCouchBlanket from '../assets/images/s2c_k6_couch_blanket_1798805315905.jpg';
import imgDadWave from '../assets/images/s2c_k7_dad_wave_1798805328097.jpg';
import imgDadPoint from '../assets/images/s2c_k8a_dad_point_1798805328858.jpg';
import imgCouchLaugh from '../assets/images/s2c_k8b_couch_laugh_v2_1798805349312.jpg';
import imgMomoType from '../assets/images/s2c_k9_momo_type_1798805329701.jpg';
import imgMomoHearts from '../assets/images/s2c_k10_momo_hearts_v2_1798805347161.jpg';
import imgMomoWait from '../assets/images/s2c_k11_momo_wait_1798805331709.jpg';
import type { S2BeatDef, S2SfxCue } from './s2aAnimatic';
import { SLICE_H, SLICE_W } from './timeline';

export const S2C_AUDIO_OFFSET = 58.2;
export const S2C_DURATION = 24.2;
export const S2_WITH_C_DURATION = S2C_AUDIO_OFFSET + S2C_DURATION; // 82.4s

const W = SLICE_W;
const H = SLICE_H;
const INK = '#18141E';
const ACCENT_GOLD = '#FFD23F';
const ACCENT_PINK = '#FF5C8D';
const ACCENT_TEAL = '#3F7F8C';
const ACCENT_BLUE = '#38BDF8';
const ACCENT_GREEN = '#22C55E';
const TAU = Math.PI * 2;

export const S2C_BEATS: ReadonlyArray<S2BeatDef> = [
  { id: 's2c-b1', index: 1, label: 'Normal Shift', start: 0.0, end: 1.9, dayTag: 'ONE FRIDAY' },
  { id: 's2c-b2', index: 2, label: 'Home With Noodles', start: 1.9, end: 4.0, dayTag: 'DINING TABLE' },
  { id: 's2c-b3', index: 3, label: 'Blurted Sorry', start: 4.0, end: 6.6, dayTag: 'DINING TABLE' },
  { id: 's2c-b4', index: 4, label: 'Cried In Noodles', start: 6.6, end: 8.8, dayTag: 'HEALING' },
  { id: 's2c-b5', index: 5, label: 'Gross & Nice', start: 8.8, end: 10.6, dayTag: 'DINING TABLE' },
  { id: 's2c-b6', index: 6, label: 'Movie Nights', start: 10.6, end: 12.8, dayTag: 'COZY COUCH' },
  { id: 's2c-b7', index: 7, label: 'Dad On Video', start: 12.8, end: 15.0, dayTag: 'TRUCK CAB' },
  { id: 's2c-b8', index: 8, label: "Who's That Guy?", start: 15.0, end: 17.6, dayTag: 'COMEDY GAG' },
  { id: 's2c-b9', index: 9, label: 'Family Night Text', start: 17.6, end: 20.4, dayTag: 'TEXTING BIRDIE' },
  { id: 's2c-b10', index: 10, label: 'Three Hearts', start: 20.4, end: 22.4, dayTag: 'SENT' },
  { id: 's2c-b11', index: 11, label: 'Typing Dots…', start: 22.4, end: 24.2, dayTag: 'WAITING' },
];

export function getS2CBeatAt(t: number): S2BeatDef {
  for (const b of S2C_BEATS) {
    if (t >= b.start && t < b.end) return b;
  }
  return S2C_BEATS[S2C_BEATS.length - 1];
}

export const S2C_SFX_CUES: ReadonlyArray<S2SfxCue> = [
  { id: 's2c-door', time: 0.25, kind: 'click', vol: 0.4 },
  { id: 's2c-bag', time: 2.05, kind: 'whoosh', vol: 0.28 },
  { id: 's2c-boxtap', time: 3.15, kind: 'thump', vol: 0.3 },
  { id: 's2c-sorry', time: 4.35, kind: 'pop', vol: 0.42 },
  { id: 's2c-plop1', time: 7.15, kind: 'click', vol: 0.26 },
  { id: 's2c-plop2', time: 7.85, kind: 'click', vol: 0.28 },
  { id: 's2c-slurp', time: 9.0, kind: 'pop', vol: 0.36 },
  { id: 's2c-blanket', time: 10.7, kind: 'whoosh', vol: 0.4 },
  { id: 's2c-popcorn', time: 11.45, kind: 'pop', vol: 0.32 },
  { id: 's2c-call', time: 12.9, kind: 'ping', vol: 0.46 },
  { id: 's2c-boing1', time: 15.1, kind: 'pop', vol: 0.38 },
  { id: 's2c-boing2', time: 15.75, kind: 'pop', vol: 0.4 },
  { id: 's2c-boing3', time: 16.5, kind: 'pop', vol: 0.42 },
  { id: 's2c-tap1', time: 17.85, kind: 'click', vol: 0.26 },
  { id: 's2c-tap2', time: 18.4, kind: 'click', vol: 0.26 },
  { id: 's2c-tap3', time: 18.95, kind: 'click', vol: 0.26 },
  { id: 's2c-send', time: 20.0, kind: 'whoosh', vol: 0.42 },
  { id: 's2c-h1', time: 20.55, kind: 'ping', vol: 0.34 },
  { id: 's2c-h2', time: 21.05, kind: 'ping', vol: 0.38 },
  { id: 's2c-h3', time: 21.55, kind: 'ping', vol: 0.42 },
  { id: 's2c-tick', time: 22.8, kind: 'click', vol: 0.2 },
];

interface CaptionWord {
  text: string;
  start: number;
  end: number;
  accent?: 'gold' | 'pink' | 'cyan';
}

interface CaptionChunk {
  start: number;
  end: number;
  words: CaptionWord[];
}

function buildWords(
  start: number,
  end: number,
  tokens: string[],
  accents: Record<string, 'pink' | 'cyan'> = {}
): CaptionChunk {
  const weights = tokens.map((tok) =>
    Math.max(1.8, tok.replace(/[^a-zA-Z0-9]/g, '').length * 0.72 + (/[.,!?—']/.test(tok) ? 0.9 : 0))
  );
  const totalW = weights.reduce((a, b) => a + b, 0);
  let cur = start;
  const words: CaptionWord[] = tokens.map((text, i) => {
    const dur = ((end - start) * weights[i]) / totalW;
    const wStart = cur;
    cur += dur;
    const clean = text.toLowerCase().replace(/[^a-z0-9]/g, '');
    return { text, start: wStart, end: cur, accent: accents[clean] ?? 'gold' };
  });
  return { start, end, words };
}

// 100% verbatim exact script lines for Ms Cole audio 4 (58.20–82.40s -> local 0.00–24.20s)
export const S2C_CAPTIONS: CaptionChunk[] = [
  buildWords(0.0, 1.9, ['Mom', 'got', 'a', 'normal', 'shift.'], { normal: 'cyan' }),
  buildWords(1.9, 4.0, ['One', 'Friday,', 'she', 'came', 'home', 'with', 'noodles,'], { noodles: 'pink' }),
  buildWords(4.0, 6.58, ['and', 'I', 'just', 'blurted', 'out', 'that', 'I', 'was', 'sorry.'], { sorry: 'pink' }),
  buildWords(6.6, 8.8, ['We', 'both', 'cried', 'into', 'the', 'noodles.'], { cried: 'cyan' }),
  buildWords(8.8, 10.58, ['Very', 'gross,', 'very', 'nice.'], { nice: 'pink' }),
  buildWords(10.6, 12.8, ['So', 'we', 'started', 'doing', 'Friday', 'movie', 'nights,'], { friday: 'pink' }),
  buildWords(12.8, 15.0, ['with', 'Dad', 'on', 'video', 'from', 'his', 'truck,'], { dad: 'cyan' }),
  buildWords(15.0, 17.58, ['asking', 'who', 'the', 'guy', 'in', 'the', 'movie', 'was', 'every', 'five', 'minutes.'], {
    guy: 'pink',
  }),
  buildWords(17.6, 20.4, ['I', 'messaged', 'Birdie,', '“Can’t', 'chat', 'Fridays', 'anymore,', 'it’s', 'family', 'night', 'now,”'], {
    birdie: 'cyan',
    family: 'pink',
  }),
  buildWords(20.4, 22.38, ['with', 'three', 'little', 'hearts.'], { hearts: 'pink' }),
  buildWords(22.4, 24.2, ['I', 'thought', 'she’d', 'be', 'happy', 'for', 'me.'], { happy: 'cyan' }),
];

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

function getShake(local: number, trigger: number, amp = 7, dur = 0.18): { x: number; y: number } {
  const dt = local - trigger;
  if (dt < 0 || dt > dur) return { x: 0, y: 0 };
  const decay = 1 - dt / dur;
  return { x: Math.sin(dt * 210) * amp * decay, y: Math.cos(dt * 240) * amp * 0.6 * decay };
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
  momDoor: loadImg(imgMomDoor),
  momNoodles: loadImg(imgMomNoodles),
  momoSorry: loadImg(imgMomoSorry),
  bothCry: loadImg(imgBothCry),
  momoSlurp: loadImg(imgMomoSlurp),
  couchBlanket: loadImg(imgCouchBlanket),
  dadWave: loadImg(imgDadWave),
  dadPoint: loadImg(imgDadPoint),
  couchLaugh: loadImg(imgCouchLaugh),
  momoType: loadImg(imgMomoType),
  momoHearts: loadImg(imgMomoHearts),
  momoWait: loadImg(imgMomoWait),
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
  const maxOx = Math.max(0, ((W * z - W) * 0.5) / z);
  const maxOy = Math.max(0, ((H * z - H) * 0.5) / z);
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
    ctx.fillStyle = '#3B2820';
    ctx.fillRect(0, 0, W, H);
  }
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

function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color = ACCENT_PINK) {
  if (r <= 1) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(0, r * 0.72);
  ctx.bezierCurveTo(-r * 1.15, r * 0.08, -r * 1.05, -r * 0.85, 0, -r * 0.28);
  ctx.bezierCurveTo(r * 1.05, -r * 0.85, r * 1.15, r * 0.08, 0, r * 0.72);
  ctx.closePath();
  ctx.fill();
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

function drawSteam(ctx: CanvasRenderingContext2D, cx: number, cy: number, t: number) {
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const x0 = cx + (i - 1) * 28;
    const phase = (t * 0.8 + i * 0.33) % 1;
    const alpha = Math.sin(phase * Math.PI) * 0.75;
    const rise = phase * 92;
    ctx.strokeStyle = `rgba(255, 250, 236, ${alpha.toFixed(3)})`;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(x0, cy - rise);
    ctx.bezierCurveTo(
      x0 - 18,
      cy - rise - 24,
      x0 + 18,
      cy - rise - 48,
      x0,
      cy - rise - 72
    );
    ctx.stroke();
  }
  ctx.restore();
}

function drawTearDrop(ctx: CanvasRenderingContext2D, x: number, y: number, scale = 1) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#7DD3FC';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.bezierCurveTo(11, -1, 12, 10, 0, 12);
  ctx.bezierCurveTo(-12, 10, -11, -1, 0, -14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawComicBurst(ctx: CanvasRenderingContext2D, cx: number, cy: number, p: number) {
  if (p <= 0.02) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = '#FFD23F';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  const alpha = Math.max(0, 1 - p * 0.65);
  ctx.globalAlpha = alpha;
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * TAU + 0.2;
    const r0 = 210 + p * 38;
    const r1 = 278 + p * 56;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
    ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
    ctx.stroke();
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
  const { bg = ACCENT_GOLD, fg = INK, rot = -0.05, fontSize = 24, border = INK } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scale, scale);
  ctx.font = `900 ${fontSize}px "Bricolage Grotesque", "Nunito", sans-serif`;
  const bw = ctx.measureText(text).width + 36;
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
  const { bg = '#FFFFFF', fg = INK, border = INK, fontSize = 20, width = 340 } = opts;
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

function drawTypingDotsBubble(ctx: CanvasRenderingContext2D, cx: number, cy: number, t: number, scale: number) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(-64 + 5, -30 + 5, 128, 60, 30);
  ctx.fill();
  ctx.fillStyle = '#E6F7FA';
  ctx.strokeStyle = ACCENT_TEAL;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.roundRect(-64, -30, 128, 60, 30);
  ctx.fill();
  ctx.stroke();

  for (let i = 0; i < 3; i++) {
    const bounce = Math.max(0, Math.sin(t * 7.2 - i * 1.05)) * 7;
    ctx.fillStyle = ACCENT_TEAL;
    ctx.beginPath();
    ctx.arc(-26 + i * 26, 2 - bounce, 8.5, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

function drawHudPill(ctx: CanvasRenderingContext2D, text: string, accent = ACCENT_GOLD) {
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

function drawStage1Badge(ctx: CanvasRenderingContext2D) {
  const label = 'STAGE 1 ANIMATIC · S2 PART C';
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

function drawCaptions(ctx: CanvasRenderingContext2D, t: number) {
  const chunk = S2C_CAPTIONS.find((c) => t >= c.start && t <= c.end);
  if (!chunk) return;
  ctx.save();
  ctx.font = '900 32px "Nunito", "Plus Jakarta Sans", sans-serif';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const gap = 10;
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

export function renderS2CAnimatic(
  ctx: CanvasRenderingContext2D,
  tRaw: number,
  captionsOn = true,
  showBadge = true
) {
  const t = Math.max(0, Math.min(S2C_DURATION, tRaw));
  ctx.clearRect(0, 0, W, H);

  // ── 1) 0.00–1.90s: "Mom got a normal shift." (Angle A: medium, slow pan right) ──
  if (t < 1.9) {
    const p = easeOutCubic(t / 1.9);
    drawKeyframe(ctx, SLOTS.momDoor, 610 + p * 60, 352, 1.08 + p * 0.04);
    drawHudPill(ctx, 'ONE FRIDAY', ACCENT_GOLD);
  }
  // ── 2) 1.90–4.00s: "One Friday, she came home with noodles," (Angle B: close-up, tilt down) ──
  else if (t < 4.0) {
    const bl = t - 1.9;
    const p = easeOutCubic(bl / 2.1);
    drawKeyframe(ctx, SLOTS.momNoodles, 640, 326 + p * 54, 1.1 + p * 0.06);
    drawSteam(ctx, 515, 492, t);
    drawSteam(ctx, 738, 492, t + 0.45);
    drawHudPill(ctx, 'TAKEOUT NOODLES', ACCENT_GOLD);
  }
  // ── 3) 4.00–6.60s: "and I just blurted out that I was sorry." (Angle C: snap zoom) ──
  else if (t < 6.6) {
    const bl = t - 4.0;
    const shake = getShake(bl, 0.3, 6, 0.16);
    const snap = easeOutCubic(bl / 0.25);
    ctx.save();
    ctx.translate(shake.x, shake.y);
    drawKeyframe(ctx, SLOTS.momoSorry, 640, 336, 1.04 + snap * 0.14 + bl * 0.02);
    if (bl >= 0.3 && bl < 1.4) {
      drawComicBurst(ctx, 640, 328, (bl - 0.3) / 1.1);
    }
    ctx.restore();
    drawSticker(ctx, 250, 168, 'I’M SORRY!', springPop(bl - 0.35, 0.18), {
      bg: ACCENT_PINK,
      fg: '#FFFFFF',
      rot: -0.06,
      fontSize: 26,
    });
    drawHudPill(ctx, 'BLURTED IT OUT', ACCENT_PINK);
  }
  // ── 4) 6.60–8.80s: "We both cried into the noodles." (Angle B: two-shot, gentle push-in) ──
  else if (t < 8.8) {
    const bl = t - 6.6;
    drawKeyframe(ctx, SLOTS.bothCry, 640, 344, 1.02 + (bl / 2.2) * 0.08);
    // Animated glossy teardrops falling into the two open noodle boxes
    const d1 = (bl * 0.9) % 1;
    const d2 = ((bl + 0.45) * 0.9) % 1;
    drawTearDrop(ctx, 488, 330 + d1 * 145, 1 - d1 * 0.25);
    drawTearDrop(ctx, 796, 330 + d2 * 145, 1 - d2 * 0.25);
    drawHeart(ctx, 640, 186 - bl * 10, 22 * springPop(bl - 0.2, 0.22));
    drawHudPill(ctx, 'HAPPY TEARS', ACCENT_BLUE);
  }
  // ── 5) 8.80–10.60s: "Very gross, very nice." (Angle C: close-up, quick bounce zoom) ──
  else if (t < 10.6) {
    const bl = t - 8.8;
    const bounce = Math.sin(Math.min(1, bl / 0.28) * Math.PI) * 0.06;
    drawKeyframe(ctx, SLOTS.momoSlurp, 640, 340, 1.06 + bounce + bl * 0.03);
    drawSparkle(ctx, 272, 224, 24 * springPop(bl - 0.14, 0.2));
    drawSparkle(ctx, 1004, 210, 28 * springPop(bl - 0.28, 0.2));
    drawSticker(ctx, 996, 326, 'VERY NICE ✓', springPop(bl - 0.4, 0.18), {
      bg: ACCENT_GOLD,
      rot: 0.05,
      fontSize: 22,
    });
    drawHudPill(ctx, 'VERY GROSS, VERY NICE', ACCENT_PINK);
  }
  // ── 6) 10.60–12.80s: "So we started doing Friday movie nights," (Angle E: medium two-shot) ──
  else if (t < 12.8) {
    const bl = t - 10.6;
    drawKeyframe(ctx, SLOTS.couchBlanket, 640, 344, 1.03 + (bl / 2.2) * 0.06);
    // Soft off-screen TV color flicker wash across the room
    const flickerA = 0.04 + 0.035 * Math.sin(t * 11);
    const flickerColor = Math.floor(t * 2) % 2 === 0 ? `rgba(110, 200, 255, ${flickerA})` : `rgba(255, 196, 120, ${flickerA})`;
    ctx.fillStyle = flickerColor;
    ctx.fillRect(0, 0, W, H);
    drawSticker(ctx, 252, 148, 'FRIDAY MOVIE NIGHT', springPop(bl - 0.18, 0.2), {
      bg: ACCENT_GOLD,
      rot: -0.04,
      fontSize: 20,
    });
    drawHudPill(ctx, 'MOVIE NIGHT', ACCENT_GOLD);
  }
  // ── 7) 12.80–15.00s: "with Dad on video from his truck," (Angle D: tablet insert) ──
  else if (t < 15.0) {
    const bl = t - 12.8;
    drawKeyframe(ctx, SLOTS.dadWave, 640, 356, 1.03 + (bl / 2.2) * 0.09);
    // Video call LIVE indicator pill
    const pillPop = springPop(bl - 0.08, 0.2);
    if (pillPop > 0.02) {
      ctx.save();
      ctx.translate(988, 130);
      ctx.scale(pillPop, pillPop);
      ctx.fillStyle = 'rgba(20, 18, 28, 0.88)';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(-84, -22, 168, 44, 22);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ACCENT_GREEN;
      ctx.beginPath();
      ctx.arc(-56, 0, 8, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 17px "Nunito", sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('DAD · LIVE', -40, 1);
      ctx.restore();
    }
    drawHudPill(ctx, 'VIDEO CALL · TRUCK CAB', ACCENT_BLUE);
  }
  // ── 8) 15.00–17.60s: "asking who the guy in the movie was every five minutes." (D -> E at 16.4) ──
  else if (t < 17.6) {
    const bl = t - 15.0;
    if (bl < 1.4) {
      const shake = getShake(bl, 0.1, 6, 0.14);
      ctx.save();
      ctx.translate(shake.x, shake.y);
      drawKeyframe(ctx, SLOTS.dadPoint, 640, 352, 1.06 + bl * 0.06);
      ctx.restore();
      drawSticker(ctx, 258, 164, 'WHO’S THAT GUY?', springPop(bl - 0.06, 0.16), {
        bg: ACCENT_GOLD,
        rot: -0.06,
        fontSize: 22,
      });
      if (bl > 0.72) {
        drawSticker(ctx, 1004, 220, 'WHO’S THAT GUY?', springPop(bl - 0.72, 0.16), {
          bg: ACCENT_PINK,
          fg: '#FFFFFF',
          rot: 0.07,
          fontSize: 20,
        });
      }
      drawHudPill(ctx, 'EVERY 5 MINUTES', ACCENT_GOLD);
    } else {
      const b2 = bl - 1.4;
      drawKeyframe(ctx, SLOTS.couchLaugh, 640, 344, 1.04 + b2 * 0.05);
      drawSticker(ctx, 992, 174, 'WHO’S THAT GUY?!', springPop(b2 - 0.06, 0.16), {
        bg: ACCENT_BLUE,
        fg: '#FFFFFF',
        rot: 0.05,
        fontSize: 21,
      });
      drawHudPill(ctx, 'COUCH LAUGHS', ACCENT_PINK);
    }
  }
  // ── 9) 17.60–20.40s: "I messaged Birdie, 'Can't chat Fridays anymore...'" (Angle F: phone-back) ──
  else if (t < 20.4) {
    const bl = t - 17.6;
    drawKeyframe(ctx, SLOTS.momoType, 640, 336, 1.02 + (bl / 2.8) * 0.09);
    drawBirdieAvatar(ctx, 226, 166, 52, springPop(bl - 0.06, 0.2));
    drawBubble(
      ctx,
      348,
      284,
      ['“Can’t chat Fridays anymore,', 'it’s family night now!”'],
      springPop(bl - 0.24, 0.2),
      { bg: '#FFF0F5', border: ACCENT_PINK, fontSize: 19, width: 356 }
    );
    if (bl >= 2.38) {
      drawSticker(ctx, 1020, 210, 'SENT ✓', springPop(bl - 2.38, 0.16), {
        bg: ACCENT_BLUE,
        fg: '#FFFFFF',
        rot: 0.05,
        fontSize: 22,
      });
    }
    drawHudPill(ctx, 'TEXTING BIRDIE', ACCENT_PINK);
  }
  // ── 10) 20.40–22.40s: "with three little hearts." (Angle F: close-up, tilt up) ──
  else if (t < 22.4) {
    const bl = t - 20.4;
    const p = easeOutCubic(bl / 2.0);
    drawKeyframe(ctx, SLOTS.momoHearts, 640, 360 - p * 42, 1.06 + p * 0.06);
    // Three little hearts float up one by one!
    const hTimes = [0.12, 0.62, 1.12];
    const hX = [940, 1018, 962];
    hTimes.forEach((ht, idx) => {
      if (bl >= ht) {
        const age = bl - ht;
        drawHeart(
          ctx,
          hX[idx] + Math.sin(age * 4 + idx) * 14,
          440 - age * 140,
          28 * springPop(age, 0.18),
          idx === 1 ? '#FF8FAB' : ACCENT_PINK
        );
      }
    });
    drawHudPill(ctx, 'THREE LITTLE HEARTS', ACCENT_PINK);
  }
  // ── 11) 22.40–24.20s: "I thought she'd be happy for me." (Full warm amber runway -> Part D!) ──
  else {
    const bl = t - 22.4;
    const p = easeOutCubic(bl / 1.8);
    drawKeyframe(ctx, SLOTS.momoWait, 640, 308, 1.04 + p * 0.14);
    drawBirdieAvatar(ctx, 1020, 178, 56, springPop(bl - 0.05, 0.2));
    drawTypingDotsBubble(ctx, 1020, 294, t, springPop(bl - 0.25, 0.2));
    if (bl > 1.15) {
      drawSticker(ctx, 250, 560, 'NEXT: PART D →', springPop(bl - 1.15, 0.18), {
        bg: ACCENT_TEAL,
        fg: '#FFFFFF',
        rot: -0.04,
        fontSize: 20,
      });
    }
    drawHudPill(ctx, 'WAITING FOR REPLY…', ACCENT_GOLD);
  }

  if (showBadge) drawStage1Badge(ctx);
  if (captionsOn) drawCaptions(ctx, t);
}
