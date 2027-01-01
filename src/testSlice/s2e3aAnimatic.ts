// STAGE 1 — Playable Animated Image Storyboard (Animatic):
// Section 2 End ("Blocking Birdie & The Three Quiet Weeks") + Section 3 Start ("Ms. Cole Arrives")
// Exact audio segments joined seamlessly (63.37s total):
//   - E1: Ms_Cole_audio_4_1dc1df37.wav  110.10–129.01s  (local  0.00–18.91s)
//   - E2: Ms_Cole_audio_5_798c17e7.wav    0.00– 10.96s  (local 18.91–29.87s)
//   - F : Ms_Cole_audio_6_abc22cd3.wav    0.00– 33.50s  (local 29.87–63.37s)
//
// Alternates 12 bright glossy Loud House hero keyframes (H1–H12, zero baked-in text)
// with crisp bold-outlined coded motion graphics (BLOCK tap, DELETE APP, DELETE ACCOUNT,
// 3 flashback cards, spinning globe, school shield, 3-week calendar sweep, candy jar close-up,
// birthday wall calendar, sketchbook shading insert) + dynamic zooms, pans, pops & SFX cues.
//
// 60fps mobile-safe: zero live ctx.filter, zero shadowBlur, zero saturation blend modes.

import imgH1Cold from '../assets/images/s2e_h1_desk_cold_1798809184255.jpg';
import imgH2Bath from '../assets/images/s2e_h2_bathroom_mat_1798809183941.jpg';
import imgH3MomMem from '../assets/images/s2e_h3_mom_memory_1798809184965.jpg';
import imgH4Sunday from '../assets/images/s2e_h4_sunday_table_1798809183872.jpg';
import imgH5DadTab from '../assets/images/s2e_h5_dad_tablet_1798809185561.jpg';
import imgH6MomoTori from '../assets/images/s2f_h6_momo_tori_1798809186222.jpg';
import imgH7Cole from '../assets/images/s2f_h7_cole_solo_1798809227296.jpg';
import imgH8Shading from '../assets/images/s2f_h8_lovely_shading_1798809207339.jpg';
import imgH9Momo from '../assets/images/s2f_h9_its_momo_1798809206482.jpg';
import imgH10Sorry from '../assets/images/s2f_h10_sorry_sweetheart_1798809206735.jpg';
import imgH11DeskPhone from '../assets/images/s2f_h11_desk_phone_1798809210126.jpg';
import imgH12Nosy from '../assets/images/s2f_h12_little_nosy_1798809208763.jpg';
import type { S2BeatDef, S2SfxCue } from './s2aAnimatic';
import { SLICE_H, SLICE_W } from './timeline';

export const S2E_AUDIO4_URL = '/assets/aistudio/Ms_Cole_audio_4_1dc1df37.wav';
export const S2E_AUDIO5_URL = '/assets/aistudio/Ms_Cole_audio_5_798c17e7.wav';
export const S2E_AUDIO6_URL = '/assets/aistudio/Ms_Cole_audio_6_abc22cd3.wav';

export const S2E1_AUDIO4_START = 110.1;
export const S2E1_DURATION = 18.91; // 110.10–129.01s
export const S2E2_START = S2E1_DURATION; // 18.91s
export const S2E2_DURATION = 10.96; // 0.00–10.96s of Audio 5
export const S2F_START = S2E2_START + S2E2_DURATION; // 29.87s
export const S2F_DURATION = 33.5; // 0.00–33.50s of Audio 6
export const S2E3A_DURATION = S2F_START + S2F_DURATION; // 63.37s

const W = SLICE_W;
const H = SLICE_H;
const INK = '#141118';
const TAU = Math.PI * 2;

const GOLD = '#FFD23F';
const PINK = '#FF5C8D';
const TEAL = '#26B8A8';
const BLUE = '#38BDF8';
const LAVENDER = '#A78BFA';
const RED = '#EF4444';
const GREEN = '#22C55E';
const PEACH = '#FDBA74';

export const S2E3A_BEATS: ReadonlyArray<S2BeatDef> = [
  { id: 'e-b1', index: 1, label: 'Face Went Cold', start: 0.0, end: 3.0, dayTag: 'E1 · SHOCK' },
  { id: 'e-b2', index: 2, label: 'Block & Delete', start: 3.0, end: 7.2, dayTag: 'E1 · PHONE UI' },
  { id: 'e-b3', index: 3, label: 'Bathroom Floor', start: 7.2, end: 11.8, dayTag: 'E1 · SAME NIGHT' },
  { id: 'e-b4', index: 4, label: 'Mom Memory', start: 11.8, end: 13.9, dayTag: 'E1 · MEMORY' },
  { id: 'e-b5', index: 5, label: '3 Secrets', start: 13.9, end: 18.91, dayTag: 'E1 · CARDS' },
  { id: 'e-b6', index: 6, label: 'Dad Checks In', start: 18.91, end: 23.41, dayTag: 'E2 · SUNDAY' },
  { id: 'e-b7', index: 7, label: 'Other Side', start: 23.41, end: 27.37, dayTag: 'E2 · GLOBE' },
  { id: 'e-b8', index: 8, label: '3 Quiet Weeks', start: 27.37, end: 29.87, dayTag: 'E2 · CALENDAR' },
  { id: 'f-b1', index: 9, label: 'Ms. Cole Arrives', start: 29.87, end: 35.47, dayTag: 'S3 · ART CLASS' },
  { id: 'f-b2', index: 10, label: 'Candy & Birthdays', start: 35.47, end: 40.27, dayTag: 'S3 · CUTAWAYS' },
  { id: 'f-b3', index: 11, label: 'Normal Adult', start: 40.27, end: 44.07, dayTag: 'S3 · TORI' },
  { id: 'f-b4', index: 12, label: 'Called Me Rosie', start: 44.07, end: 49.67, dayTag: 'S3 · SKETCH' },
  { id: 'f-b5', index: 13, label: "It's Momo", start: 49.67, end: 53.47, dayTag: 'S3 · GLINT' },
  { id: 'f-b6', index: 14, label: 'Phone Lit Up', start: 53.47, end: 59.97, dayTag: 'S3 · 3 WKS AGO' },
  { id: 'f-b7', index: 15, label: 'A Little Nosy', start: 59.97, end: 63.37, dayTag: 'S3 · HANDOFF' },
];

export function getS2E3ABeatAt(t: number): S2BeatDef {
  for (const b of S2E3A_BEATS) {
    if (t >= b.start && t < b.end) return b;
  }
  return S2E3A_BEATS[S2E3A_BEATS.length - 1];
}

export const S2E3A_SFX_CUES: ReadonlyArray<S2SfxCue> = [
  // E1
  { id: 'e-cold-thump', time: 0.08, kind: 'thump', vol: 0.34 },
  { id: 'e-block-tap', time: 3.12, kind: 'click', vol: 0.36 },
  { id: 'e-block-lock', time: 3.45, kind: 'thump', vol: 0.38 },
  { id: 'e-del-pop', time: 4.55, kind: 'pop', vol: 0.34 },
  { id: 'e-acct-whoosh', time: 5.55, kind: 'whoosh', vol: 0.34 },
  { id: 'e-acct-stamp', time: 6.42, kind: 'thump', vol: 0.38 },
  { id: 'e-bath-cut', time: 7.22, kind: 'whoosh', vol: 0.24 },
  { id: 'e-mem-whoosh', time: 11.82, kind: 'whoosh', vol: 0.28 },
  { id: 'e-card0', time: 13.95, kind: 'click', vol: 0.28 },
  { id: 'e-card1', time: 15.52, kind: 'pop', vol: 0.32 },
  { id: 'e-card2', time: 16.72, kind: 'pop', vol: 0.32 },
  { id: 'e-card3', time: 17.82, kind: 'pop', vol: 0.34 },
  // E2
  { id: 'e-sun-ping', time: 19.05, kind: 'ping', vol: 0.32 },
  { id: 'e-dad-pop', time: 20.65, kind: 'pop', vol: 0.28 },
  { id: 'e-globe-whoosh', time: 23.45, kind: 'whoosh', vol: 0.36 },
  { id: 'e-globe-ping', time: 24.55, kind: 'ping', vol: 0.3 },
  { id: 'e-shield-ping', time: 25.8, kind: 'ping', vol: 0.32 },
  { id: 'e-cal1', time: 27.6, kind: 'click', vol: 0.3 },
  { id: 'e-cal2', time: 28.2, kind: 'click', vol: 0.3 },
  { id: 'e-cal3', time: 28.8, kind: 'click', vol: 0.3 },
  // F
  { id: 'f-bell', time: 29.95, kind: 'ping', vol: 0.34 },
  { id: 'f-cole-pop', time: 31.5, kind: 'pop', vol: 0.34 },
  { id: 'f-candy-clink', time: 37.2, kind: 'click', vol: 0.32 },
  { id: 'f-candy-pop', time: 37.6, kind: 'pop', vol: 0.3 },
  { id: 'f-bday-pop1', time: 38.85, kind: 'pop', vol: 0.28 },
  { id: 'f-bday-pop2', time: 39.2, kind: 'pop', vol: 0.28 },
  { id: 'f-bday-pop3', time: 39.55, kind: 'pop', vol: 0.3 },
  { id: 'f-tori-pop', time: 40.45, kind: 'pop', vol: 0.32 },
  { id: 'f-rosie-stamp', time: 45.95, kind: 'thump', vol: 0.34 },
  { id: 'f-momo-blip', time: 49.75, kind: 'click', vol: 0.3 },
  { id: 'f-glint-ping', time: 51.3, kind: 'ping', vol: 0.34 },
  { id: 'f-rewind', time: 53.5, kind: 'whoosh', vol: 0.34 },
  { id: 'f-phone-chime', time: 56.75, kind: 'ping', vol: 0.44 },
  { id: 'f-nosy-tick', time: 60.05, kind: 'click', vol: 0.28 },
  { id: 'f-nosy-pop', time: 61.65, kind: 'pop', vol: 0.3 },
];

export interface S2E3ACaption {
  start: number;
  end: number;
  text: string;
  speaker?: string;
}

export const S2E3A_CAPTIONS: ReadonlyArray<S2E3ACaption> = [
  { start: 0.0, end: 2.1, text: 'My whole face went cold.' },
  { start: 2.1, end: 4.0, text: "I didn't answer. I blocked her." },
  { start: 4.0, end: 7.2, text: 'I deleted the app, then the whole account,' },
  { start: 7.2, end: 10.1, text: 'and I sat on my bathroom floor until my legs fell asleep.' },
  { start: 10.1, end: 13.9, text: "I didn't tell Mom. We'd only just gotten good again." },
  { start: 13.9, end: 18.91, text: "To explain Birdie, I'd have to explain the signature, and the shower, and Tori's secret." },
  { start: 18.91, end: 20.61, text: 'That Sunday, Dad asked,' },
  { start: 20.61, end: 21.91, text: '"You good, kiddo?"', speaker: 'DAD' },
  { start: 21.91, end: 25.71, text: 'I said yes, and told myself Birdie was on the other side of the world.' },
  { start: 25.71, end: 27.37, text: "She didn't even know my school." },
  { start: 27.37, end: 29.87, text: 'For three weeks, nothing happened.' },
  { start: 29.87, end: 33.07, text: 'Then our art teacher left, and we got Ms. Cole.' },
  { start: 33.07, end: 35.47, text: 'She was lovely. That was the worst part.' },
  { start: 35.47, end: 40.27, text: "She had a soft voice, a jar of sour candy, and remembered everyone's birthday." },
  { start: 40.27, end: 44.07, text: "Tori called her 'the only normal adult alive.'" },
  { start: 44.07, end: 47.87, text: 'The only weird thing was that she kept calling me Rosie.' },
  { start: 47.87, end: 49.67, text: '"Lovely shading, Rosie."', speaker: 'MS. COLE' },
  { start: 49.67, end: 50.87, text: '"It\'s Momo."', speaker: 'MOMO' },
  { start: 50.87, end: 53.47, text: '"Of course it is. Sorry, sweetheart."', speaker: 'MS. COLE' },
  { start: 53.47, end: 59.97, text: 'Three weeks before that parking lot, her phone lit up right next to my sketchbook.' },
  { start: 59.97, end: 63.37, text: "I wasn't being nosy. Okay, I was being a little nosy." },
];

// ── Preloaded keyframe image cache ──
const IMG_MAP = {
  h1: imgH1Cold,
  h2: imgH2Bath,
  h3: imgH3MomMem,
  h4: imgH4Sunday,
  h5: imgH5DadTab,
  h6: imgH6MomoTori,
  h7: imgH7Cole,
  h8: imgH8Shading,
  h9: imgH9Momo,
  h10: imgH10Sorry,
  h11: imgH11DeskPhone,
  h12: imgH12Nosy,
} as const;

type ImgKey = keyof typeof IMG_MAP;
const CACHE: Partial<Record<ImgKey, HTMLImageElement>> = {};

function getImg(key: ImgKey): HTMLImageElement | null {
  let el = CACHE[key];
  if (!el) {
    el = new Image();
    el.src = IMG_MAP[key];
    CACHE[key] = el;
  }
  return el.complete && el.naturalWidth > 0 ? el : null;
}

if (typeof window !== 'undefined') {
  (Object.keys(IMG_MAP) as ImgKey[]).forEach((k) => {
    getImg(k);
  });
}

// ── Helpers ──
function clamp01(x: number): number {
  return x <= 0 ? 0 : x >= 1 ? 1 : x;
}
function easeOutCubic(x: number): number {
  const c = clamp01(x);
  return 1 - (1 - c) ** 3;
}
function springPop(elapsed: number, dur = 0.22): number {
  if (elapsed <= 0) return 0;
  if (elapsed >= dur) return 1;
  const p = elapsed / dur;
  return 1 + Math.sin(p * Math.PI * 1.35) * (1 - p) * 0.28 * (1 - (1 - p) ** 2) - (1 - p) ** 3;
}

function drawCover(
  ctx: CanvasRenderingContext2D,
  key: ImgKey,
  focusX = 0.5,
  focusY = 0.5,
  zoom = 1,
  tiltDeg = 0,
  shakeX = 0,
  shakeY = 0
) {
  const img = getImg(key);
  ctx.save();
  ctx.translate(W * 0.5 + shakeX, H * 0.5 + shakeY);
  if (tiltDeg !== 0) ctx.rotate((tiltDeg * Math.PI) / 180);
  if (img) {
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const baseScale = Math.max(W / iw, H / ih) * zoom;
    const dw = iw * baseScale;
    const dh = ih * baseScale;
    const dx = -dw * 0.5 + (0.5 - focusX) * Math.max(0, dw - W);
    const dy = -dh * 0.5 + (0.5 - focusY) * Math.max(0, dh - H);
    ctx.drawImage(img, dx, dy, dw, dh);
  } else {
    ctx.fillStyle = '#2A2238';
    ctx.fillRect(-W * 0.6, -H * 0.6, W * 1.2, H * 1.2);
  }
  ctx.restore();
}

export function drawSticker(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  text: string,
  scale: number,
  opts: { bg?: string; fg?: string; rot?: number; fontSize?: number } = {}
) {
  if (scale <= 0.02) return;
  const { bg = GOLD, fg = INK, rot = 0, fontSize = 24 } = opts;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.scale(scale, scale);
  ctx.font = `900 ${fontSize}px system-ui, -apple-system, sans-serif`;
  const tw = ctx.measureText(text).width;
  const pw = tw + 36;
  const ph = fontSize + 24;
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(-pw * 0.5 + 5, -ph * 0.5 + 6, pw, ph, 14);
  ctx.fill();
  ctx.fillStyle = bg;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.roundRect(-pw * 0.5, -ph * 0.5, pw, ph, 14);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, 1);
  ctx.restore();
}

export function drawHudPill(ctx: CanvasRenderingContext2D, label: string, accent: string, stageTag = 'STAGE 1 ANIMATIC · S2E + S3A', badgeBg = '#FFD23F', badgeFg = INK) {
  ctx.save();
  ctx.font = '800 13px system-ui, -apple-system, sans-serif';
  const tw = ctx.measureText(label).width;
  const pw = tw + 34;
  ctx.fillStyle = 'rgba(20,17,24,0.88)';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(18, 16, pw, 30, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.roundRect(26, 22, 6, 18, 3);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 40, 31.5);

  // Stage badge top-right
  ctx.font = '800 11px monospace';
  const mw = ctx.measureText(stageTag).width + 20;
  ctx.fillStyle = badgeBg;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(W - mw - 18, 16, mw, 26, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = badgeFg;
  ctx.textAlign = 'center';
  ctx.fillText(stageTag, W - mw * 0.5 - 18, 29.5);
  ctx.restore();
}

export function drawSpeechBubble(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  lines: string[],
  scale: number,
  opts: { bg?: string; fg?: string; fontSize?: number; tail?: 'left' | 'right' | 'bottom' | 'none' } = {}
) {
  if (scale <= 0.02) return;
  const { bg = '#FFFFFF', fg = INK, fontSize = 22, tail = 'bottom' } = opts;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.font = `900 ${fontSize}px system-ui, -apple-system, sans-serif`;
  const maxW = Math.max(...lines.map((l) => ctx.measureText(l).width));
  const pw = maxW + 44;
  const lh = fontSize + 7;
  const ph = lines.length * lh + 26;

  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(-pw * 0.5 + 5, -ph * 0.5 + 6, pw, ph, 20);
  ctx.fill();

  ctx.fillStyle = bg;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.roundRect(-pw * 0.5, -ph * 0.5, pw, ph, 20);
  ctx.fill();
  ctx.stroke();

  if (tail !== 'none') {
    ctx.beginPath();
    if (tail === 'bottom') {
      ctx.moveTo(-14, ph * 0.5 - 3);
      ctx.lineTo(0, ph * 0.5 + 18);
      ctx.lineTo(14, ph * 0.5 - 3);
    } else if (tail === 'left') {
      ctx.moveTo(-pw * 0.5 + 3, -10);
      ctx.lineTo(-pw * 0.5 - 20, 4);
      ctx.lineTo(-pw * 0.5 + 3, 14);
    } else {
      ctx.moveTo(pw * 0.5 - 3, -10);
      ctx.lineTo(pw * 0.5 + 20, 4);
      ctx.lineTo(pw * 0.5 - 3, 14);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const y0 = -((lines.length - 1) * lh) * 0.5;
  lines.forEach((l, i) => ctx.fillText(l, 0, y0 + i * lh));
  ctx.restore();
}

export function drawCaption(ctx: CanvasRenderingContext2D, t: number) {
  const cap = S2E3A_CAPTIONS.find((c) => t >= c.start && t < c.end);
  if (!cap) return;
  ctx.save();
  ctx.font = '800 22px system-ui, -apple-system, sans-serif';
  const txt = cap.speaker ? `${cap.speaker}: ${cap.text}` : cap.text;
  const tw = ctx.measureText(txt).width;
  const pw = Math.min(W - 60, tw + 40);
  const ph = 46;
  const cx = W * 0.5;
  const cy = H - 38;
  ctx.fillStyle = 'rgba(20,17,24,0.88)';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(cx - pw * 0.5, cy - ph * 0.5, pw, ph, 14);
  ctx.fill();
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (cap.speaker) {
    const prefix = `${cap.speaker}: `;
    const pwPre = ctx.measureText(prefix).width;
    const totalW = ctx.measureText(txt).width;
    ctx.textAlign = 'left';
    const x0 = cx - totalW * 0.5;
    ctx.fillStyle = GOLD;
    ctx.fillText(prefix, x0, cy + 1);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(cap.text, x0 + pwPre, cy + 1);
  } else {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(txt, cx, cy + 1);
  }
  ctx.restore();
}

function drawStripedBg(ctx: CanvasRenderingContext2D, c1: string, c2: string) {
  ctx.fillStyle = c1;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = c2;
  const sw = 44;
  for (let x = -H; x < W + H; x += sw * 2) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + sw, 0);
    ctx.lineTo(x + sw - 180, H);
    ctx.lineTo(x - 180, H);
    ctx.closePath();
    ctx.fill();
  }
}

export function drawSparkle(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, col = GOLD, rot = 0) {
  if (r <= 1) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.fillStyle = col;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.lineTo(r * 0.3, -r * 0.3);
  ctx.lineTo(r, 0);
  ctx.lineTo(r * 0.3, r * 0.3);
  ctx.lineTo(0, r);
  ctx.lineTo(-r * 0.3, r * 0.3);
  ctx.lineTo(-r, 0);
  ctx.lineTo(-r * 0.3, -r * 0.3);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

// ── Coded Cutaway 1: Phone UI BLOCK tap (3.00–4.00s) ──
export function drawBlockUi(ctx: CanvasRenderingContext2D, bl: number) {
  drawStripedBg(ctx, '#4C4378', '#5B518D');
  const popped = springPop(bl, 0.22);
  ctx.save();
  ctx.translate(W * 0.5, H * 0.5);
  ctx.scale(0.95 + popped * 0.05, 0.95 + popped * 0.05);

  // Phone shell
  ctx.fillStyle = '#F28FB0';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.roundRect(-210, -290, 420, 580, 44);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FAF5FF';
  ctx.beginPath();
  ctx.roundRect(-186, -264, 372, 528, 30);
  ctx.fill();
  ctx.stroke();

  // Header
  ctx.fillStyle = '#EDE9FE';
  ctx.beginPath();
  ctx.roundRect(-182, -260, 364, 92, [26, 26, 0, 0]);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-182, -168);
  ctx.lineTo(182, -168);
  ctx.stroke();

  // Birdie avatar badge
  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.arc(0, -214, 28, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 22px system-ui';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('B', 0, -213);

  // Threat bubble hint
  ctx.fillStyle = '#FEE2E2';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(-156, -138, 312, 74, 18);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = '800 18px system-ui';
  ctx.fillText('"See that math test?"', 0, -101);

  // Action sheet card
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(-156, -26, 312, 240, 22);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#64748B';
  ctx.font = '800 17px system-ui';
  ctx.fillText('Block @birdie_nz?', 0, 18);

  // Red BLOCK button (presses down at bl=0.35!)
  const pressed = bl > 0.35;
  ctx.save();
  if (pressed) ctx.translate(0, 5);
  ctx.fillStyle = pressed ? '#B91C1C' : RED;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(-124, 62, 248, 72, 18);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 26px system-ui';
  ctx.fillText(pressed ? 'BLOCKED 🔒' : 'BLOCK USER', 0, 99);
  ctx.restore();

  // Animated tap ring
  if (bl > 0.25 && bl < 0.72) {
    const rp = (bl - 0.25) / 0.47;
    ctx.strokeStyle = `rgba(255,210,63,${1 - rp})`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(40, 98, 22 + rp * 54, 0, TAU);
    ctx.stroke();
  }

  ctx.fillStyle = '#E2E8F0';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(-124, 152, 248, 44, 14);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = '800 17px system-ui';
  ctx.fillText('Cancel', 0, 174);
  ctx.restore();

  if (pressed) {
    drawSticker(ctx, 940, 180, 'BLOCKED!', springPop(bl - 0.35, 0.2), {
      bg: RED,
      fg: '#FFFFFF',
      rot: 0.08,
      fontSize: 30,
    });
  }
}

// ── Coded Cutaway 2: Delete App Icon (4.00–5.50s) ──
export function drawDeleteAppUi(ctx: CanvasRenderingContext2D, bl: number) {
  drawStripedBg(ctx, '#334155', '#3E4E66');
  ctx.save();
  ctx.translate(W * 0.5, H * 0.5);

  // Clean phone home grid behind
  const icons = [
    [-210, -140, '#38BDF8', '📷'],
    [0, -140, '#F59E0B', '🎵'],
    [210, -140, '#22C55E', '📅'],
    [-210, 80, '#A78BFA', '🎨'],
    [210, 80, '#FB7185', '✉️'],
  ] as const;

  for (const [ix, iy, col, em] of icons) {
    ctx.fillStyle = col;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(ix - 64, iy - 64, 128, 128, 30);
    ctx.fill();
    ctx.stroke();
    ctx.font = '52px system-ui';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(em, ix, iy + 3);
  }

  // Center Birdie app icon jiggles -> pops -> shrinks away!
  const shrink = bl < 0.65 ? 1 : Math.max(0, 1 - easeOutCubic((bl - 0.65) / 0.4));
  const wig = bl < 0.65 ? Math.sin(bl * 42) * 0.08 : 0;
  ctx.save();
  ctx.translate(0, 80);
  ctx.rotate(wig);
  ctx.scale(shrink * 1.18, shrink * 1.18);
  ctx.fillStyle = '#FF5C8D';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(-72, -72, 144, 144, 34);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 58px system-ui';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('🐦', 0, 2);

  // Tiny red X badge
  ctx.fillStyle = RED;
  ctx.beginPath();
  ctx.arc(-62, -62, 22, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 22px system-ui';
  ctx.fillText('×', -62, -61);
  ctx.restore();

  if (bl > 0.65) {
    const sp = (bl - 0.65) / 0.5;
    for (let i = 0; i < 6; i++) {
      const a = (i * TAU) / 6;
      const dist = 36 + sp * 110;
      drawSparkle(ctx, Math.cos(a) * dist, 80 + Math.sin(a) * dist, 20 * (1 - sp * 0.7), GOLD, a);
    }
  }
  ctx.restore();

  drawSticker(ctx, 640, 128, 'APP DELETED', springPop(bl - 0.65, 0.2), {
    bg: GOLD,
    rot: -0.04,
    fontSize: 28,
  });
}

// ── Coded Cutaway 3: DELETE ACCOUNT fill + shatter wipe (5.50–7.20s) ──
export function drawDeleteAccountUi(ctx: CanvasRenderingContext2D, bl: number) {
  drawStripedBg(ctx, '#1E293B', '#28354D');
  const fillP = easeOutCubic(bl / 0.9);
  ctx.save();
  ctx.translate(W * 0.5, H * 0.46);
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.roundRect(-340, -140, 680, 280, 32);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = INK;
  ctx.font = '900 32px system-ui';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('DELETE ACCOUNT?', 0, -68);

  // Progress button bar
  ctx.fillStyle = '#FEE2E2';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(-270, 0, 540, 82, 20);
  ctx.fill();
  ctx.stroke();

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(-266, 4, 532, 74, 16);
  ctx.clip();
  ctx.fillStyle = RED;
  ctx.fillRect(-266, 4, 532 * fillP, 74);
  ctx.restore();

  ctx.fillStyle = fillP > 0.5 ? '#FFFFFF' : RED;
  ctx.font = '900 26px system-ui';
  ctx.fillText(fillP >= 0.95 ? 'ACCOUNT WIPED' : 'DELETING…', 0, 42);
  ctx.restore();

  if (bl > 0.95) {
    const wipe = easeOutCubic((bl - 0.95) / 0.65);
    ctx.fillStyle = `rgba(255,255,255,${Math.sin(wipe * Math.PI) * 0.55})`;
    ctx.fillRect(0, 0, W, H);
    drawSticker(ctx, 640, 550, 'GONE FOR GOOD', springPop(bl - 0.92, 0.2), {
      bg: GOLD,
      rot: 0.04,
      fontSize: 28,
    });
  }
}

// ── Coded Cutaway 4: Birdie Card + 3 Secret Flash Cards (13.90–18.91s) ──
export function drawSecretCard(ctx: CanvasRenderingContext2D, bl: number, variant: 0 | 1 | 2 | 3) {
  const pals: [string, string, string, string][] = [
    ['#4338CA', '#5146D8', LAVENDER, 'TO EXPLAIN BIRDIE…'],
    ['#B45309', '#C96112', GOLD, '1 / 3 · THE SIGNATURE'],
    ['#0F766E', '#148D84', BLUE, '2 / 3 · THE SHOWER'],
    ['#9D174D', '#B6225F', PINK, "3 / 3 · TORI'S SECRET"],
  ];
  const [c1, c2, accent, title] = pals[variant];
  drawStripedBg(ctx, c1, c2);

  const pop = springPop(bl, 0.22);
  ctx.save();
  ctx.translate(W * 0.5, H * 0.48);
  ctx.rotate(variant === 0 ? 0 : variant % 2 === 1 ? -0.03 : 0.03);
  ctx.scale(pop, pop);

  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(-248 + 8, -188 + 10, 496, 376, 30);
  ctx.fill();

  ctx.fillStyle = '#FFFDF7';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.roundRect(-248, -188, 496, 376, 30);
  ctx.fill();
  ctx.stroke();

  if (variant === 0) {
    // Birdie card
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.arc(0, -16, 86, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.font = '88px system-ui';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🐦', 0, -10);
    ctx.fillStyle = INK;
    ctx.font = '900 30px system-ui';
    ctx.fillText('@birdie_nz', 0, 118);
  } else if (variant === 1) {
    // Signature card
    ctx.fillStyle = '#FEF3C7';
    ctx.fillRect(-190, -100, 380, 160);
    ctx.strokeRect(-190, -100, 380, 160);
    ctx.fillStyle = RED;
    ctx.font = '900 52px system-ui';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('F-', 118, -44);
    // Squiggle signature
    ctx.strokeStyle = '#1D4ED8';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(-140, 24);
    ctx.bezierCurveTo(-90, -18, -50, 48, 0, 10);
    ctx.bezierCurveTo(40, -18, 90, 36, 130, 8);
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = '900 28px system-ui';
    ctx.fillText('MOM’S SIGNATURE', 0, 116);
  } else if (variant === 2) {
    // Shower card
    ctx.fillStyle = '#CCFBF1';
    ctx.beginPath();
    ctx.roundRect(-110, -124, 220, 210, 18);
    ctx.fill();
    ctx.stroke();
    ctx.font = '82px system-ui';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🚿', 0, -18);
    ctx.fillStyle = INK;
    ctx.font = '900 28px system-ui';
    ctx.fillText('LOCKED DOOR & STEAM', 0, 122);
  } else {
    // Tori moving box card
    ctx.fillStyle = '#FDBA74';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.roundRect(-130, -100, 260, 190, 14);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FEF08A';
    ctx.fillRect(-130, -40, 260, 30);
    ctx.strokeRect(-130, -40, 260, 30);
    ctx.fillStyle = INK;
    ctx.font = '900 30px system-ui';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('MOVING OUT', 0, 122);
  }
  ctx.restore();

  drawSticker(ctx, W * 0.5, 112, title, springPop(bl, 0.18), { bg: accent, fontSize: 24 });
}

// ── Coded Cutaway 5: Spinning Globe "Other Side of the World" (23.41–25.71s) ──
export function drawGlobeCutaway(ctx: CanvasRenderingContext2D, bl: number) {
  drawStripedBg(ctx, '#0EA5E9', '#1DB1F2');
  const p = easeOutCubic(bl / 1.4);
  ctx.save();
  ctx.translate(W * 0.5, H * 0.47);

  // Globe sphere
  ctx.fillStyle = '#38BDF8';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(0, 0, 200, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Scrolling continents clipped to globe
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, 196, 0, TAU);
  ctx.clip();
  ctx.fillStyle = '#4ADE80';
  const pan = -bl * 55;
  for (const [cx, cy, rx, ry] of [
    [-105 + pan, -40, 68, 86],
    [135 + pan, 45, 58, 72],
    [325 + pan, -30, 64, 80],
  ]) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, -0.25, 0, TAU);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  // Dashed flight arc from Momo left -> NZ right
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 6;
  ctx.setLineDash([12, 10]);
  ctx.beginPath();
  ctx.moveTo(-125, -35);
  ctx.quadraticCurveTo(0, -210, -125 + p * 260, -35 + p * 85);
  ctx.stroke();
  ctx.setLineDash([]);

  // Pin drop
  if (p > 0.4) {
    const px = 135;
    const py = 50;
    const ps = springPop(bl - 0.55, 0.22);
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(ps, ps);
    ctx.fillStyle = PINK;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, -28, 22, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-14, -14);
    ctx.lineTo(0, 8);
    ctx.lineTo(14, -14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  drawSticker(ctx, W * 0.5, 114, 'OTHER SIDE OF THE WORLD', springPop(bl - 0.15, 0.2), {
    bg: GOLD,
    rot: -0.02,
    fontSize: 25,
  });
}

// ── Coded Cutaway 6: School Protected Behind Shield (25.71–27.37s) ──
export function drawSchoolShieldCutaway(ctx: CanvasRenderingContext2D, bl: number) {
  drawStripedBg(ctx, '#0F766E', '#118B81');
  const pop = springPop(bl, 0.22);
  ctx.save();
  ctx.translate(W * 0.5, H * 0.47);
  ctx.scale(pop, pop);

  // Cute bold-outlined school card
  ctx.fillStyle = '#FEF3C7';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.roundRect(-210, -140, 420, 270, 28);
  ctx.fill();
  ctx.stroke();
  ctx.font = '96px system-ui';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('🏫', 0, -22);
  ctx.fillStyle = INK;
  ctx.font = '900 26px system-ui';
  ctx.fillText('MY SCHOOL · SAFE?', 0, 80);

  // Protective teal shield stamp
  const sp = springPop(bl - 0.25, 0.22);
  ctx.save();
  ctx.translate(152, -96);
  ctx.scale(sp, sp);
  ctx.fillStyle = GREEN;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(0, 0, 48, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 42px system-ui';
  ctx.fillText('🛡️', 0, 4);
  ctx.restore();
  ctx.restore();
}

// ── Coded Cutaway 7: 3-Week Calendar Sweep (27.37–29.87s) ──
export function drawThreeWeeksCal(ctx: CanvasRenderingContext2D, bl: number) {
  drawStripedBg(ctx, '#FBBF24', '#F9CE56');
  const wk = bl < 0.7 ? 1 : bl < 1.35 ? 2 : 3;
  const page = bl < 0.7 ? bl / 0.7 : bl < 1.35 ? (bl - 0.7) / 0.65 : (bl - 1.35) / 0.65;
  const bounce = 1 + Math.sin(page * Math.PI) * 0.06;

  ctx.save();
  ctx.translate(W * 0.5, H * 0.48);
  ctx.scale(bounce, bounce);
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(-240 + 8, -170 + 10, 480, 340, 28);
  ctx.fill();
  ctx.fillStyle = '#FFFDF7';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.roundRect(-240, -170, 480, 340, 28);
  ctx.fill();
  ctx.stroke();

  // Red calendar header bar
  ctx.fillStyle = TEAL;
  ctx.beginPath();
  ctx.roundRect(-240, -170, 480, 88, [26, 26, 0, 0]);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 38px system-ui';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`WEEK ${wk} OF 3`, 0, -124);

  // Quiet checkmarks grid
  for (let i = 0; i < 7; i++) {
    const x = -186 + i * 62;
    ctx.fillStyle = '#DCFCE7';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(x - 24, -44, 48, 120, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = GREEN;
    ctx.font = '900 28px system-ui';
    ctx.fillText('✓', x, 16);
  }

  ctx.fillStyle = '#475569';
  ctx.font = '900 26px system-ui';
  ctx.fillText('NOTHING HAPPENED.', 0, 122);
  ctx.restore();
}

// ── Coded Cutaway 8: Sour Candy Jar Close-Up (37.07–38.67s) ──
export function drawCandyJarCutaway(ctx: CanvasRenderingContext2D, bl: number) {
  drawStripedBg(ctx, '#F9A8D4', '#FBCFE8');
  ctx.save();
  ctx.translate(W * 0.5, H * 0.52);

  // Glass jar body
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.roundRect(-165, -180, 330, 360, 44);
  ctx.fill();
  ctx.stroke();

  // Metal lid
  ctx.fillStyle = '#38BDF8';
  ctx.beginPath();
  ctx.roundRect(-130, -230, 260, 56, 18);
  ctx.fill();
  ctx.stroke();

  // Colorful gummy beans inside
  const colors = ['#FF5C8D', '#FFD23F', '#22C55E', '#38BDF8', '#A78BFA', '#FB923C'];
  for (let i = 0; i < 16; i++) {
    const cx = -110 + (i % 4) * 74 + ((i * 19) % 18) - 9;
    const cy = 128 - Math.floor(i / 4) * 58;
    const bounce = Math.sin(bl * 9 + i) * 3;
    ctx.fillStyle = colors[i % colors.length];
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(cx - 28, cy - 18 + bounce, 56, 36, 16);
    ctx.fill();
    ctx.stroke();
  }

  // Dropping candy piece!
  const dropY = -300 + easeOutCubic(bl / 0.55) * 190;
  ctx.fillStyle = GOLD;
  ctx.beginPath();
  ctx.roundRect(-30, dropY - 20, 60, 40, 18);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  drawSticker(ctx, 290, 148, 'SOUR CANDY JAR', springPop(bl, 0.2), {
    bg: GOLD,
    rot: -0.05,
    fontSize: 24,
  });
}

// ── Coded Cutaway 9: Birthday Wall Calendar (38.67–40.27s) ──
export function drawBirthdayCalendar(ctx: CanvasRenderingContext2D, bl: number) {
  drawStripedBg(ctx, '#38BDF8', '#56C8FA');
  ctx.save();
  ctx.translate(W * 0.5, H * 0.49);
  ctx.fillStyle = '#FFFDF7';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.roundRect(-340, -196, 680, 392, 28);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = PINK;
  ctx.beginPath();
  ctx.roundRect(-340, -196, 680, 82, [26, 26, 0, 0]);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 32px system-ui';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('CLASS BIRTHDAYS 🎂', 0, -154);

  const slots = [
    [-210, -28, 0.1],
    [0, -28, 0.4],
    [210, -28, 0.7],
    [-105, 108, 0.95],
    [105, 108, 1.15],
  ] as const;
  for (const [sx, sy, delay] of slots) {
    ctx.fillStyle = '#FEF3C7';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(sx - 80, sy - 50, 160, 100, 18);
    ctx.fill();
    ctx.stroke();
    const s = springPop(bl - delay, 0.22);
    if (s > 0.05) {
      ctx.save();
      ctx.translate(sx, sy);
      ctx.scale(s, s);
      ctx.font = '50px system-ui';
      ctx.fillText('🧁', 0, 2);
      ctx.restore();
    }
  }
  ctx.restore();
}

// ── Coded Cutaway 10: Sketchbook Shading Insert (44.07–45.87s) ──
export function drawSketchInsert(ctx: CanvasRenderingContext2D, bl: number) {
  drawStripedBg(ctx, '#FDBA74', '#FCCA92');
  const p = easeOutCubic(bl / 1.2);
  ctx.save();
  ctx.translate(W * 0.5, H * 0.48);
  ctx.rotate(-0.025);
  ctx.fillStyle = '#FFFDF5';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.roundRect(-290, -180, 580, 360, 18);
  ctx.fill();
  ctx.stroke();

  // Animated pencil hatch lines
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 4;
  const count = Math.floor(p * 12);
  for (let i = 0; i < count; i++) {
    ctx.beginPath();
    ctx.moveTo(-160 + i * 28, -90);
    ctx.lineTo(-190 + i * 28, 70);
    ctx.stroke();
  }

  // Animated pencil moving across page
  ctx.save();
  ctx.translate(-150 + p * 310, Math.sin(bl * 22) * 18);
  ctx.rotate(-0.65);
  ctx.fillStyle = GOLD;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.fillRect(0, -14, 150, 28);
  ctx.strokeRect(0, -14, 150, 28);
  ctx.fillStyle = PEACH;
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(-34, 0);
  ctx.lineTo(0, 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  ctx.restore();

  drawSticker(ctx, 640, 118, 'THE ONLY WEIRD THING…', springPop(bl - 0.1, 0.2), {
    bg: LAVENDER,
    fg: '#FFFFFF',
    rot: 0.03,
    fontSize: 24,
  });
}

// ── Main Renderer ──
export function renderS2E3AAnimatic(
  ctx: CanvasRenderingContext2D,
  tRaw: number,
  captionsOn = true,
  showBadge = true
) {
  const t = Math.max(0, Math.min(S2E3A_DURATION, tRaw));
  ctx.clearRect(0, 0, W, H);

  // ── E1: 0.00–18.91s ──
  if (t < 2.1) {
    const p = easeOutCubic(t / 2.1);
    drawCover(ctx, 'h1', 0.5, 0.48, 1.02 + p * 0.12);
    ctx.fillStyle = `rgba(56,189,248,${0.12 * (1 - p * 0.4)})`;
    ctx.fillRect(0, 0, W, H);
    drawSticker(ctx, 1020, 152, 'FROZE COLD', springPop(t - 0.12, 0.2), {
      bg: BLUE,
      fg: INK,
      rot: 0.06,
      fontSize: 24,
    });
    if (showBadge) drawHudPill(ctx, 'E1 · BEDROOM SHOCK', BLUE);
  } else if (t < 3.0) {
    const bl = t - 2.1;
    drawCover(ctx, 'h1', 0.5, 0.42, 1.24 + bl * 0.06);
    if (showBadge) drawHudPill(ctx, 'E1 · NO REPLY', BLUE);
  } else if (t < 4.0) {
    drawBlockUi(ctx, t - 3.0);
    if (showBadge) drawHudPill(ctx, 'E1 · BLOCK BIRDIE', RED);
  } else if (t < 5.5) {
    drawDeleteAppUi(ctx, t - 4.0);
    if (showBadge) drawHudPill(ctx, 'E1 · SILENCE DROP', GOLD);
  } else if (t < 7.2) {
    drawDeleteAccountUi(ctx, t - 5.5);
    if (showBadge) drawHudPill(ctx, 'E1 · ACCOUNT WIPED', RED);
  } else if (t < 10.1) {
    const bl = t - 7.2;
    drawCover(ctx, 'h2', 0.5, 0.54, 1.02 + easeOutCubic(bl / 2.9) * 0.07);
    // Cute pins-and-needles sparks around knees/ankles
    for (let i = 0; i < 6; i++) {
      const a = bl * 6 + i * 1.1;
      const sx = 640 + Math.cos(a) * 140;
      const sy = 560 + Math.sin(a * 1.5) * 44;
      drawSparkle(ctx, sx, sy, 10 + (Math.sin(bl * 12 + i) * 5 + 5), GOLD, a);
    }
    drawSticker(ctx, 265, 160, 'LEGS ASLEEP', springPop(bl - 0.5, 0.22), {
      bg: LAVENDER,
      fg: '#FFFFFF',
      rot: -0.05,
      fontSize: 22,
    });
    if (showBadge) drawHudPill(ctx, 'E1 · BATHROOM FLOOR', LAVENDER);
  } else if (t < 11.8) {
    const bl = t - 10.1;
    drawCover(ctx, 'h2', 0.5, 0.34, 1.38 + bl * 0.05);
    if (showBadge) drawHudPill(ctx, "E1 · DIDN'T TELL MOM", LAVENDER);
  } else if (t < 13.9) {
    const bl = t - 11.8;
    drawCover(ctx, 'h3', 0.5, 0.5, 1.03 + easeOutCubic(bl / 2.1) * 0.06);
    drawSparkle(ctx, 240, 175, 18 * (0.7 + Math.sin(bl * 6) * 0.3), GOLD, 0.2);
    drawSparkle(ctx, 1030, 165, 16 * (0.7 + Math.cos(bl * 6) * 0.3), GOLD, -0.2);
    drawSticker(ctx, 640, 118, 'GOOD AGAIN', springPop(bl - 0.2, 0.2), {
      bg: GOLD,
      rot: -0.02,
      fontSize: 24,
    });
    if (showBadge) drawHudPill(ctx, 'E1 · GOLDEN MEMORY', GOLD);
  } else if (t < 15.5) {
    drawSecretCard(ctx, t - 13.9, 0);
    if (showBadge) drawHudPill(ctx, 'E1 · TO EXPLAIN BIRDIE', LAVENDER);
  } else if (t < 16.7) {
    drawSecretCard(ctx, t - 15.5, 1);
    if (showBadge) drawHudPill(ctx, 'E1 · SECRET 1 OF 3', GOLD);
  } else if (t < 17.8) {
    drawSecretCard(ctx, t - 16.7, 2);
    if (showBadge) drawHudPill(ctx, 'E1 · SECRET 2 OF 3', BLUE);
  } else if (t < S2E2_START) {
    drawSecretCard(ctx, t - 17.8, 3);
    if (showBadge) drawHudPill(ctx, 'E1 · SECRET 3 OF 3', PINK);
  }
  // ── E2: 18.91–29.87s ──
  else if (t < 20.61) {
    const bl = t - S2E2_START;
    drawCover(ctx, 'h4', 0.5, 0.5, 1.02 + easeOutCubic(bl / 1.7) * 0.06);
    drawSticker(ctx, 250, 148, 'SUNDAY MORNING', springPop(bl - 0.12, 0.2), {
      bg: GOLD,
      rot: -0.04,
      fontSize: 22,
    });
    if (showBadge) drawHudPill(ctx, 'E2 · SUNDAY KITCHEN', GOLD);
  } else if (t < 21.91) {
    const bl = t - 20.61;
    drawCover(ctx, 'h5', 0.5, 0.46, 1.04 + easeOutCubic(bl / 1.3) * 0.05);
    drawSpeechBubble(ctx, 980, 198, ['"You good, kiddo?"'], springPop(bl - 0.08, 0.2), {
      bg: '#DCFCE7',
      tail: 'left',
      fontSize: 24,
    });
    if (showBadge) drawHudPill(ctx, 'E2 · DAD CALLS', GREEN);
  } else if (t < 23.41) {
    const bl = t - 21.91;
    drawCover(ctx, 'h4', 0.56, 0.38, 1.24 + easeOutCubic(bl / 1.5) * 0.08);
    drawSpeechBubble(ctx, 320, 224, ['"Yes!"'], springPop(bl - 0.1, 0.18), {
      bg: '#FFFFFF',
      tail: 'right',
      fontSize: 28,
    });
    if (showBadge) drawHudPill(ctx, 'E2 · SMALL SMILE', GOLD);
  } else if (t < 25.71) {
    drawGlobeCutaway(ctx, t - 23.41);
    if (showBadge) drawHudPill(ctx, 'E2 · GLOBE PIN', BLUE);
  } else if (t < 27.37) {
    drawSchoolShieldCutaway(ctx, t - 25.71);
    if (showBadge) drawHudPill(ctx, 'E2 · SCHOOL SHIELD', TEAL);
  } else if (t < S2F_START) {
    drawThreeWeeksCal(ctx, t - 27.37);
    if (showBadge) drawHudPill(ctx, 'E2 · 3 QUIET WEEKS', GOLD);
  }
  // ── F: 29.87–63.37s ──
  else if (t < 31.47) {
    const bl = t - S2F_START;
    drawCover(ctx, 'h6', 0.5, 0.5, 1.02 + easeOutCubic(bl / 1.6) * 0.06);
    drawSticker(ctx, 250, 148, 'NEW ART TEACHER', springPop(bl - 0.12, 0.2), {
      bg: TEAL,
      fg: '#FFFFFF',
      rot: -0.04,
      fontSize: 22,
    });
    if (showBadge) drawHudPill(ctx, 'S3 · ART CLASSROOM', TEAL);
  } else if (t < 33.07) {
    const bl = t - 31.47;
    drawCover(ctx, 'h7', 0.5, 0.44, 1.02 + easeOutCubic(bl / 1.6) * 0.06);
    drawSticker(ctx, 980, 152, 'MS. COLE', springPop(bl - 0.15, 0.22), {
      bg: GOLD,
      rot: 0.05,
      fontSize: 28,
    });
    if (showBadge) drawHudPill(ctx, 'S3 · MS. COLE', GOLD);
  } else if (t < 35.47) {
    const bl = t - 33.07;
    drawCover(ctx, 'h7', 0.5, 0.38, 1.12 + easeOutCubic(bl / 2.4) * 0.12);
    if (bl > 1.15) {
      ctx.fillStyle = `rgba(38,184,168,${Math.min(0.18, (bl - 1.15) * 0.22)})`;
      ctx.fillRect(0, 0, W, H);
      drawSticker(ctx, 980, 156, 'THE WORST PART', springPop(bl - 1.15, 0.2), {
        bg: PINK,
        fg: '#FFFFFF',
        rot: 0.04,
        fontSize: 22,
      });
    }
    if (showBadge) drawHudPill(ctx, 'S3 · SO LOVELY', PINK);
  } else if (t < 37.07) {
    const bl = t - 35.47;
    drawCover(ctx, 'h7', 0.5, 0.4, 1.18 + bl * 0.04);
    for (let i = 0; i < 3; i++) {
      const rp = ((bl * 1.4 + i * 0.33) % 1);
      ctx.strokeStyle = `rgba(255,255,255,${(1 - rp) * 0.7})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(640, 290, 90 + rp * 110, -0.5, 0.5);
      ctx.stroke();
    }
    if (showBadge) drawHudPill(ctx, 'S3 · SOFT VOICE', TEAL);
  } else if (t < 38.67) {
    drawCandyJarCutaway(ctx, t - 37.07);
    if (showBadge) drawHudPill(ctx, 'S3 · SOUR CANDY', PINK);
  } else if (t < 40.27) {
    drawBirthdayCalendar(ctx, t - 38.67);
    if (showBadge) drawHudPill(ctx, 'S3 · BIRTHDAYS', BLUE);
  } else if (t < 44.07) {
    const bl = t - 40.27;
    // Keep Momo in frame beside Tori as we gently favor Tori on the right!
    drawCover(ctx, 'h6', 0.54, 0.48, 1.06 + easeOutCubic(bl / 3.8) * 0.14);
    drawSpeechBubble(
      ctx,
      900,
      166,
      ['"The only normal', 'adult alive."'],
      springPop(bl - 0.25, 0.22),
      { bg: '#FEF9C3', tail: 'bottom', fontSize: 22 }
    );
    if (showBadge) drawHudPill(ctx, 'S3 · TORI AGREES', GOLD);
  } else if (t < 45.87) {
    drawSketchInsert(ctx, t - 44.07);
    if (showBadge) drawHudPill(ctx, 'S3 · SKETCHBOOK', PEACH);
  } else if (t < 47.87) {
    const bl = t - 45.87;
    drawCover(ctx, 'h8', 0.5, 0.48, 1.02 + easeOutCubic(bl / 2.0) * 0.06);
    drawSticker(ctx, 975, 148, 'ROSIE?!', springPop(bl - 0.22, 0.2), {
      bg: PINK,
      fg: '#FFFFFF',
      rot: 0.07,
      fontSize: 30,
    });
    if (showBadge) drawHudPill(ctx, 'S3 · WRONG NAME', PINK);
  } else if (t < 49.67) {
    const bl = t - 47.87;
    drawCover(ctx, 'h8', 0.46, 0.44, 1.18 + easeOutCubic(bl / 1.8) * 0.08);
    drawSpeechBubble(ctx, 410, 154, ['"Lovely shading, Rosie."'], springPop(bl - 0.12, 0.2), {
      bg: '#FFFFFF',
      tail: 'bottom',
      fontSize: 22,
    });
    if (showBadge) drawHudPill(ctx, 'S3 · MS. COLE', TEAL);
  } else if (t < 50.87) {
    const bl = t - 49.67;
    drawCover(ctx, 'h9', 0.52, 0.46, 1.05 + easeOutCubic(bl / 1.2) * 0.06);
    drawSpeechBubble(ctx, 955, 154, ['"It’s Momo."'], springPop(bl - 0.08, 0.18), {
      bg: '#FFF0F5',
      tail: 'bottom',
      fontSize: 24,
    });
    if (showBadge) drawHudPill(ctx, 'S3 · MOMO CORRECTS', PINK);
  } else if (t < 53.47) {
    const bl = t - 50.87;
    drawCover(ctx, 'h10', 0.5, 0.46, 1.03 + easeOutCubic(bl / 2.6) * 0.08);
    // Extra crisp animated glint pulse right on Ms. Cole's glasses!
    if (bl > 0.3 && bl < 1.1) {
      const gp = Math.sin(((bl - 0.3) / 0.8) * Math.PI);
      drawSparkle(ctx, 540, 260, gp * 34, '#FFFFFF', 0.2);
    }
    drawSpeechBubble(ctx, 330, 148, ['"Sorry, sweetheart."'], springPop(bl - 0.2, 0.2), {
      bg: '#FEF9C3',
      tail: 'bottom',
      fontSize: 22,
    });
    if (showBadge) drawHudPill(ctx, 'S3 · ONE GLINT', GOLD);
  } else if (t < 56.67) {
    const bl = t - 53.47;
    drawCover(ctx, 'h11', 0.5, 0.52, 1.02 + easeOutCubic(bl / 3.2) * 0.06);
    drawSticker(ctx, 250, 148, '◀◀ 3 WEEKS EARLIER', springPop(bl - 0.1, 0.2), {
      bg: GOLD,
      rot: -0.04,
      fontSize: 21,
    });
    if (showBadge) drawHudPill(ctx, 'S3 · PACKING UP', GOLD);
  } else if (t < 59.97) {
    const bl = t - 56.67;
    drawCover(ctx, 'h11', 0.58, 0.68, 1.24 + easeOutCubic(bl / 3.3) * 0.12);
    // Soft cyan pulse halo around glowing desk phone
    const pulse = 0.5 + 0.5 * Math.sin(bl * 6);
    ctx.strokeStyle = `rgba(56,189,248,${0.4 + pulse * 0.5})`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(655, 495, 68 + pulse * 24, 0, TAU);
    ctx.stroke();
    drawSticker(ctx, 970, 152, 'PHONE LIT UP!', springPop(bl - 0.12, 0.22), {
      bg: BLUE,
      fg: INK,
      rot: 0.06,
      fontSize: 24,
    });
    if (showBadge) drawHudPill(ctx, 'S3 · DESK GLOW', BLUE);
  } else if (t < 61.57) {
    const bl = t - 59.97;
    drawCover(ctx, 'h12', 0.5, 0.44, 1.04 + easeOutCubic(bl / 1.6) * 0.06);
    if (showBadge) drawHudPill(ctx, 'S3 · NOT NOSY?', TEAL);
  } else {
    const bl = t - 61.57;
    drawCover(ctx, 'h12', 0.5, 0.48, 1.14 + easeOutCubic(bl / 1.8) * 0.08);
    drawSticker(ctx, 980, 152, 'A LITTLE NOSY 👀', springPop(bl - 0.1, 0.2), {
      bg: PINK,
      fg: '#FFFFFF',
      rot: 0.05,
      fontSize: 24,
    });
    if (showBadge) drawHudPill(ctx, 'S3 · NEXT: 2 FOXES', PINK);
  }

  if (captionsOn) drawCaption(ctx, t);
}
