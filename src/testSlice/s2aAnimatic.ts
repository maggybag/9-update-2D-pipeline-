// STAGE 1 — Playable Animated Image Storyboard (Animatic) — HIGH-ENERGY CUT EDITION:
// Section 2, Part A — "Chips & Silence" (0.00–27.70s of Ms_Cole_audio_4_1dc1df37.wav)
// Every 1.5–2s switches world, visual gag, split-screen, or comedic reaction so nothing drags!
// — STOP FOR USER APPROVAL before Stage 2 vector puppets!

import imgToriCryRef from '../assets/images/aug_c2_split_tori_crying_1798794960511.jpg';
import imgBirdieCoach from '../assets/images/s2a_gag_birdie_coach_1798801093793.jpg';
import imgMomoRun from '../assets/images/s2a_gag_momo_chips_run_1798801095404.jpg';
import imgNoFixXmas from '../assets/images/s2a_gag_no_fix_xmas_1798801095019.jpg';
import imgMomoLaptop from '../assets/images/s2a_k1_momo_laptop_1798800735911.jpg';
import imgMomoCloseup from '../assets/images/s2a_k2_momo_closeup_1798800736262.jpg';
import imgGlobe from '../assets/images/s2a_k3_globe_insert_1798800737940.jpg';
import imgChipsArrive from '../assets/images/s2a_k6a_chips_arrive_1798800738428.jpg';
import imgZipCry from '../assets/images/s2a_k6b_zip_cry_1798800738753.jpg';
import imgLaughChips from '../assets/images/s2a_k8_laugh_chips_1798800739477.jpg';
import { SLICE_H, SLICE_W } from './timeline';

export const S2_AUDIO4_URL = '/assets/aistudio/Ms_Cole_audio_4_1dc1df37.wav';
export const S2_AUDIO5_URL = '/assets/aistudio/Ms_Cole_audio_5_798c17e7.wav';
export const S2A_DURATION = 27.7;

const W = SLICE_W;
const H = SLICE_H;
const INK = '#18141E';
const ACCENT_GOLD = '#FFD23F';
const ACCENT_PINK = '#FF5C8D';
const ACCENT_TEAL = '#26B8A8';
const ACCENT_BLUE = '#38BDF8';
const ACCENT_RED = '#EF233C';
const ACCENT_GREEN = '#22C55E';

export interface S2BeatDef {
  id: string;
  index: number;
  label: string;
  start: number;
  end: number;
  dayTag: string;
}

export const S2A_BEATS: ReadonlyArray<S2BeatDef> = [
  { id: 's2a-b1', index: 1, label: 'Asked Birdie', start: 0.0, end: 1.9, dayTag: 'AUGUST · NIGHT' },
  { id: 's2a-b2', index: 2, label: 'Strangers Split', start: 1.9, end: 5.1, dayTag: 'DOESN’T COUNT' },
  { id: 's2a-b3', index: 3, label: 'Across World', start: 5.1, end: 6.8, dayTag: 'NEW ZEALAND' },
  { id: 's2a-b4', index: 4, label: 'Birdie Coach', start: 6.8, end: 10.7, dayTag: '10/10 ADVICE' },
  { id: 's2a-b5', index: 5, label: 'No Fix / Xmas', start: 10.7, end: 16.8, dayTag: 'THE PLAYBOOK' },
  { id: 's2a-b6', index: 6, label: 'Chips Run!', start: 16.8, end: 22.2, dayTag: 'NEXT DAY · TORI' },
  { id: 's2a-b7', index: 7, label: 'Cry · Laugh · Eat', start: 22.2, end: 26.2, dayTag: 'NEXT DAY · TORI' },
  { id: 's2a-b8', index: 8, label: 'It Worked', start: 26.2, end: 27.7, dayTag: 'NEXT DAY · TORI' },
];

export function getS2ABeatAt(t: number): S2BeatDef {
  for (const b of S2A_BEATS) {
    if (t >= b.start && t < b.end) return b;
  }
  return S2A_BEATS[S2A_BEATS.length - 1];
}

export interface S2SfxCue {
  id: string;
  time: number;
  kind: 'pop' | 'ping' | 'click' | 'whoosh' | 'thump';
  vol: number;
}

export const S2A_SFX_CUES: ReadonlyArray<S2SfxCue> = [
  { id: 's2a-chime1', time: 0.1, kind: 'ping', vol: 0.44 },
  { id: 's2a-excuse', time: 2.0, kind: 'pop', vol: 0.42 },
  { id: 's2a-split', time: 3.65, kind: 'whoosh', vol: 0.48 },
  { id: 's2a-nope-x', time: 4.1, kind: 'thump', vol: 0.46 },
  { id: 's2a-globe', time: 5.1, kind: 'whoosh', vol: 0.46 },
  { id: 's2a-nz', time: 5.95, kind: 'ping', vol: 0.48 },
  { id: 's2a-coach', time: 6.82, kind: 'whoosh', vol: 0.48 },
  { id: 's2a-grade', time: 7.45, kind: 'pop', vol: 0.46 },
  { id: 's2a-annoy', time: 8.95, kind: 'thump', vol: 0.48 },
  { id: 's2a-nofix', time: 10.76, kind: 'thump', vol: 0.56 },
  { id: 's2a-noxmas', time: 12.26, kind: 'thump', vol: 0.56 },
  { id: 's2a-chk1', time: 14.1, kind: 'pop', vol: 0.42 },
  { id: 's2a-chk2', time: 14.75, kind: 'pop', vol: 0.42 },
  { id: 's2a-chk3', time: 15.45, kind: 'ping', vol: 0.44 },
  { id: 's2a-run', time: 16.82, kind: 'whoosh', vol: 0.48 },
  { id: 's2a-arrive', time: 18.12, kind: 'pop', vol: 0.44 },
  { id: 's2a-zip', time: 19.4, kind: 'thump', vol: 0.52 },
  { id: 's2a-laugh', time: 23.52, kind: 'pop', vol: 0.46 },
  { id: 's2a-crunch1', time: 24.84, kind: 'click', vol: 0.5 },
  { id: 's2a-crunch2', time: 25.4, kind: 'click', vol: 0.5 },
  { id: 's2a-worked', time: 26.25, kind: 'ping', vol: 0.54 },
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
    return {
      text,
      start: wStart,
      end: cur,
      accent: accents[clean] ?? 'gold',
    };
  });
  return { start, end, words };
}

// 100% verbatim exact script lines for Ms Cole audio 4 (0.00–27.70s)
export const S2A_CAPTIONS: CaptionChunk[] = [
  buildWords(0.0, 1.88, ['That', 'night,', 'I', 'asked', 'Birdie.'], { birdie: 'cyan' }),
  buildWords(1.9, 3.65, ['I', 'told', 'myself', 'it', 'didn’t', 'count.']),
  buildWords(3.65, 5.08, ['Birdie', 'didn’t', 'know', 'Tori.'], { birdie: 'cyan', tori: 'pink' }),
  buildWords(5.1, 6.78, ['She', 'was', 'on', 'the', 'other', 'side', 'of', 'the', 'world.'], { world: 'cyan' }),
  buildWords(6.8, 8.92, ['And', 'Birdie', 'was', 'good', 'at', 'it.'], { birdie: 'cyan' }),
  buildWords(8.92, 10.68, ['That’s', 'the', 'annoying', 'part.'], { annoying: 'pink' }),
  buildWords(10.7, 12.22, ['“Don’t', 'try', 'to', 'fix', 'it,”', 'she', 'wrote.'], { fix: 'pink' }),
  buildWords(12.22, 13.98, ['“Don’t', 'say', 'anything', 'about', 'Christmas.'], { christmas: 'pink' }),
  buildWords(13.98, 16.78, ['Just', 'show', 'up', 'with', 'snacks', 'and', 'let', 'her', 'be', 'sad.”'], {
    snacks: 'cyan',
  }),
  buildWords(16.8, 19.38, ['So', 'I', 'did.', 'I', 'showed', 'up', 'with', 'two', 'bags', 'of', 'chips']),
  buildWords(19.38, 22.18, ['and', 'kept', 'my', 'mouth', 'shut,', 'which', 'was', 'very', 'hard', 'for', 'me.'], {
    shut: 'pink',
  }),
  buildWords(22.2, 23.5, ['Tori', 'cried,'], { tori: 'pink' }),
  buildWords(23.5, 24.8, ['then', 'laughed,']),
  buildWords(24.8, 26.18, ['then', 'ate', 'both', 'bags.'], { both: 'cyan' }),
  buildWords(26.2, 27.68, ['It', 'worked.'], { worked: 'cyan' }),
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

function getShake(local: number, trigger: number, amp = 8, dur = 0.2): { x: number; y: number } {
  const dt = local - trigger;
  if (dt < 0 || dt > dur) return { x: 0, y: 0 };
  const decay = 1 - dt / dur;
  return {
    x: Math.sin(dt * 210) * amp * decay,
    y: Math.cos(dt * 240) * amp * 0.65 * decay,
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
  momoLaptop: loadImg(imgMomoLaptop),
  momoCloseup: loadImg(imgMomoCloseup),
  globe: loadImg(imgGlobe),
  birdieCoach: loadImg(imgBirdieCoach),
  noFixXmas: loadImg(imgNoFixXmas),
  momoRun: loadImg(imgMomoRun),
  chipsArrive: loadImg(imgChipsArrive),
  zipCry: loadImg(imgZipCry),
  laughChips: loadImg(imgLaughChips),
  toriCryRef: loadImg(imgToriCryRef),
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
    ctx.fillStyle = '#33243B';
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
  ctx.arc(0, 0, 54, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, 51, 0, Math.PI * 2);
  ctx.clip();

  ctx.fillStyle = '#5BA4C4';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.ellipse(0, 28, 34, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FBF6EB';
  ctx.beginPath();
  ctx.ellipse(0, 34, 22, 22, 0, 0, Math.PI * 2);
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
  ctx.arc(0, -4, 27, 0, Math.PI * 2);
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
    ctx.arc(ex, -7, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(ex - 1, -8.5, 1.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(ex, -6, 10, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(-1, -6);
  ctx.lineTo(1, -6);
  ctx.stroke();
  ctx.restore();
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
  // Crisp white halo behind bold red ban symbol
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 34;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-r * 0.7, -r * 0.7);
  ctx.lineTo(r * 0.7, r * 0.7);
  ctx.stroke();

  ctx.strokeStyle = ACCENT_RED;
  ctx.lineWidth = 22;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-r * 0.7, -r * 0.7);
  ctx.lineTo(r * 0.7, r * 0.7);
  ctx.stroke();

  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(0, 0, r + 11, 0, Math.PI * 2);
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

function drawZipIcon(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#FFE4E8';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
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

function drawSpeedLines(ctx: CanvasRenderingContext2D, t: number, color = 'rgba(255,255,255,0.45)') {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + Math.sin(t * 6) * 0.05;
    const r0 = 330 + (i % 3) * 28;
    const r1 = 680;
    ctx.beginPath();
    ctx.moveTo(W * 0.5 + Math.cos(a) * r0, H * 0.5 + Math.sin(a) * r0);
    ctx.lineTo(W * 0.5 + Math.cos(a) * r1, H * 0.5 + Math.sin(a) * r1);
    ctx.stroke();
  }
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
    const a0 = (i / rays) * Math.PI * 2;
    const a1 = a0 + Math.PI / rays;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 920, a0, a1);
    ctx.closePath();
    ctx.fill();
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

function drawStage1Badge(ctx: CanvasRenderingContext2D) {
  const label = 'STAGE 1 ANIMATIC · S2 PART A';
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

// Helper to draw a cropped half of an image cleanly inside a box
function drawCroppedPanel(
  ctx: CanvasRenderingContext2D,
  slot: ImageSlot,
  srcFracX: number,
  srcFracW: number,
  destX: number,
  destY: number,
  destW: number,
  destH: number,
  zoom = 1
) {
  if (!slot.ready || slot.img.naturalWidth <= 0) {
    ctx.fillStyle = '#33243B';
    ctx.fillRect(destX, destY, destW, destH);
    return;
  }
  const iw = slot.img.naturalWidth;
  const ih = slot.img.naturalHeight;
  const sx = iw * srcFracX;
  const sw = iw * srcFracW;
  const scale = Math.max(destW / sw, destH / ih) * zoom;
  const dw = sw * scale;
  const dh = ih * scale;
  ctx.save();
  ctx.beginPath();
  ctx.rect(destX, destY, destW, destH);
  ctx.clip();
  ctx.drawImage(slot.img, sx, 0, sw, ih, destX + (destW - dw) * 0.5, destY + (destH - dh) * 0.5, dw, dh);
  ctx.restore();
}

export function renderS2AAnimatic(ctx: CanvasRenderingContext2D, tRaw: number, captionsOn = true) {
  const t = Math.max(0, Math.min(S2A_DURATION, tRaw));
  ctx.clearRect(0, 0, W, H);

  // ── 1) 0.00–1.90s: "That night, I asked Birdie." — Quick laptop + big live chat send! ──
  if (t < 1.9) {
    const p = easeOutCubic(t / 1.9);
    drawKeyframe(ctx, SLOTS.momoLaptop, 640, 356, 1.04 + p * 0.08);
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
  // ── 2A) 1.90–3.65s: "I told myself it didn't count." — Guilty close-up + excuse stamp! ──
  else if (t < 3.65) {
    const bl = t - 1.9;
    drawKeyframe(ctx, SLOTS.momoCloseup, 640, 344, 1.08 + (bl / 1.75) * 0.07, { rotDeg: 1.5 });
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
    drawSweatDrop(ctx, 790, 270, springPop(bl - 0.55, 0.18));
    drawHudPill(ctx, 'JUSTIFYING IT…', ACCENT_GOLD);
  }
  // ── 2B) 3.65–5.10s: "Birdie didn't know Tori." — DYNAMIC 50/50 STRANGERS SPLIT! ──
  else if (t < 5.1) {
    const bl = t - 3.65;
    const shake = getShake(bl, 0.45, 8, 0.18);
    ctx.save();
    ctx.translate(shake.x, shake.y);

    // Left panel: Birdie on bright mint-cyan burst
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

    // Right panel: Real Tori crying portrait from Clip 3!
    drawCroppedPanel(ctx, SLOTS.toriCryRef, 0.52, 0.46, W * 0.5, 0, W * 0.5, H, 1.06 + bl * 0.04);
    drawSticker(ctx, 960, 496, 'TORI', springPop(bl - 0.18, 0.18), {
      bg: ACCENT_PINK,
      fg: '#FFFFFF',
      rot: 0.03,
      fontSize: 28,
    });

    // Bold black/white divider + giant red "≠" strangers slam!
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
  // ── 3) 5.10–6.80s: "She was on the other side of the world." — Flying globe arc! ──
  else if (t < 6.8) {
    const bl = t - 5.1;
    const p = easeOutCubic(bl / 1.7);
    const arcP = clamp01((bl - 0.12) / 0.85);
    drawKeyframe(ctx, SLOTS.globe, 640, 360, 1.02 + p * 0.09);

    const sx = 635,
      sy = 238,
      cx = 445,
      cy = 345,
      ex = 562,
      ey = 516;
    if (arcP > 0) {
      ctx.save();
      ctx.setLineDash([12, 9]);
      ctx.strokeStyle = ACCENT_GOLD;
      ctx.lineWidth = 7;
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

      // Zooming golden rocket/message dot along the arc
      const u = arcP;
      const dx = (1 - u) * (1 - u) * sx + 2 * (1 - u) * u * cx + u * u * ex;
      const dy = (1 - u) * (1 - u) * sy + 2 * (1 - u) * u * cy + u * u * ey;
      ctx.save();
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(dx, dy, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    drawSticker(ctx, 816, 186, 'MOMO', springPop(bl - 0.05, 0.18), {
      bg: '#FFF0F5',
      rot: 0.05,
      fontSize: 22,
    });
    const bp = springPop(bl - 0.72, 0.2);
    drawBirdieAvatar(ctx, 308, 466, 48, bp);
    drawSticker(ctx, 308, 554, 'NEW ZEALAND · 9,000 MI', bp, {
      bg: ACCENT_GOLD,
      rot: -0.04,
      fontSize: 17,
    });
    drawHudPill(ctx, 'OTHER SIDE OF THE WORLD', ACCENT_GOLD);
  }
  // ── 4) 6.80–10.70s: "And Birdie was good at it. That's the annoying part." — COACH BIRDIE! ──
  else if (t < 10.7) {
    const bl = t - 6.8;
    const isAnnoy = bl >= 2.12;
    const shake = getShake(bl, 2.12, 7, 0.18);
    drawKeyframe(ctx, SLOTS.birdieCoach, 640, 360, 1.03 + (bl / 3.9) * 0.08, {
      shakeX: shake.x,
      shakeY: shake.y,
    });

    // Drop clean bold text right over the comic speech bubble slots!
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
      // Picture-in-picture Momo guilty side-eye reaction card + red stamp!
      const pip = springPop(bl - 2.12, 0.2);
      ctx.save();
      ctx.translate(210, 215);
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
      drawCroppedPanel(ctx, SLOTS.momoCloseup, 0.22, 0.56, -138, -92, 274, 182, 1.05);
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
  // ── 5A) 10.70–12.22s: "'Don't try to fix it,' she wrote." — TOOLBOX NO SLAM! ──
  else if (t < 12.22) {
    const bl = t - 10.7;
    const shake = getShake(bl, 0.18, 10, 0.22);
    ctx.save();
    ctx.translate(shake.x, shake.y);
    // Zoom clean into LEFT HALF of s2a_gag_no_fix_xmas (skipping outer black monitor bezel!)
    drawCroppedPanel(ctx, SLOTS.noFixXmas, 0.045, 0.445, 0, 0, W, H, 1.15 + bl * 0.05);
    drawNoSymbol(ctx, W * 0.5, 342, 148, springPop(bl - 0.16, 0.18));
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
  // ── 5B) 12.22–13.98s: "'Don't say anything about Christmas.'" — XMAS TREE NO SLAM! ──
  else if (t < 13.98) {
    const bl = t - 12.22;
    const shake = getShake(bl, 0.18, 10, 0.22);
    ctx.save();
    ctx.translate(shake.x, shake.y);
    // Zoom clean into RIGHT HALF of s2a_gag_no_fix_xmas (skipping outer black monitor bezel!)
    drawCroppedPanel(ctx, SLOTS.noFixXmas, 0.51, 0.445, 0, 0, W, H, 1.15 + bl * 0.05);
    drawNoSymbol(ctx, W * 0.5, 342, 148, springPop(bl - 0.16, 0.18));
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
  // ── 5C) 13.98–16.80s: "'Just show up with snacks and let her be sad.'" — PLAYBOOK! ──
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

    // Animated Checklist Card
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

      // Checkbox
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
  // ── 6A) 16.80–18.12s: "So I did." — SUNNY SIDEWALK CHIPS RUN!! ──
  else if (t < 18.12) {
    const bl = t - 16.8;
    const bounce = Math.abs(Math.sin(t * 16)) * 6;
    drawKeyframe(ctx, SLOTS.momoRun, 640, 355 - bounce, 1.03 + bl * 0.08);
    drawSpeedLines(ctx, t, 'rgba(255,255,255,0.48)');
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
    drawKeyframe(ctx, SLOTS.chipsArrive, 640, 355, 1.04 + (bl / 1.26) * 0.07);
    const pulse = 1 + Math.sin(t * 10) * 0.18;
    drawSparkle(ctx, 290, 344, 17 * pulse);
    drawSparkle(ctx, 492, 336, 15 * pulse);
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
    // Punch-in tight on Momo's hilarious puffed cheeks!
    const focusX = bl < 1.3 ? 520 : 620;
    const zoom = bl < 1.3 ? 1.18 + bl * 0.06 : 1.1 + (bl - 1.3) * 0.04;
    drawKeyframe(ctx, SLOTS.zipCry, focusX, 344, zoom, { shakeX: shake.x, shakeY: shake.y });
    drawZipIcon(ctx, 240, 292, springPop(bl - 0.1, 0.2));
    drawSweatDrop(ctx, 560, 212, springPop(bl - 0.55, 0.18));
    drawSticker(ctx, 240, 194, 'MMMPH!!', springPop(bl - 0.25, 0.18), {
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
    if (bl < 1.3) {
      drawKeyframe(ctx, SLOTS.zipCry, 765, 348, 1.16 + (bl / 1.3) * 0.07);
      drawHudPill(ctx, '1 · CRIED', ACCENT_BLUE);
    } else if (bl < 2.6) {
      const b2 = bl - 1.3;
      drawKeyframe(ctx, SLOTS.laughChips, 725, 346, 1.12 + (b2 / 1.3) * 0.06);
      drawSparkle(ctx, 1020, 220, 19 * (1 + Math.sin(t * 11) * 0.18));
      drawSticker(ctx, 1030, 152, 'HAHA!', springPop(b2 - 0.05, 0.16), {
        bg: ACCENT_GOLD,
        rot: 0.08,
        fontSize: 28,
      });
      drawHudPill(ctx, '2 · LAUGHED', ACCENT_GOLD);
    } else {
      const b3 = bl - 2.6;
      const shake = getShake(bl, 2.64, 6, 0.16);
      drawKeyframe(ctx, SLOTS.laughChips, 640, 368, 1.06 + (b3 / 1.4) * 0.06, {
        shakeX: shake.x,
        shakeY: shake.y,
      });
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
  // ── 8) 26.20–27.70s: "It worked." + teasing buzz preview into Part B ──
  else {
    const bl = t - 26.2;
    drawKeyframe(ctx, SLOTS.laughChips, 640, 344, 1.08 + (bl / 1.5) * 0.06);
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

  drawStage1Badge(ctx);
  if (captionsOn) {
    drawCaptions(ctx, t);
  }
}
