// STAGE 1 — Playable Animated Image Storyboard (Animatic) — HIGH-ENERGY EDITION:
// Section 2, Part D — "Birdie's Guilt-Trip & The Math Test Threat"
// Exact segment: 82.40–110.10s of Ms_Cole_audio_4_1dc1df37.wav (27.70s local)
// Alternates rapidly between living room wide/OTS, @DearKennedi-style full-screen
// chat app UI, bedroom wide notification storm, gripping hands + video-call popup,
// Maplewood High exterior radar flash, Birdie glasses glint, math test spotlight,
// and Momo's reaction close-ups — zero lingering on one face!

import imgCouchDrop from '../assets/images/s2d_k1_couch_drop_1798807125840.jpg';
import imgCouchGuilty from '../assets/images/s2d_k3_couch_guilty_1798807124656.jpg';
import imgDeskTired from '../assets/images/s2d_k4_desk_tired_1798807126243.jpg';
import imgDeskAnxious from '../assets/images/s2d_k5_desk_anxious_1798807127638.jpg';
import imgDeskDots from '../assets/images/s2d_k8_desk_dots_1798807127757.jpg';
import imgDeskShock from '../assets/images/s2d_k10_desk_shock_1798807128742.jpg';
import imgOtsCouch from '../assets/images/s2d_cut_ots_couch_1798807426539.jpg';
import imgWeekMontage from '../assets/images/s2d_cut_week_montage_1798807426746.jpg';
import imgPhoneHand from '../assets/images/s2d_cut_phone_hand_1798807427113.jpg';
import imgSchoolFlash from '../assets/images/s2d_cut_school_flash_1798807427804.jpg';
import imgBirdieGlint from '../assets/images/s2d_cut_birdie_glint_1798807429090.jpg';
import imgMathFlash from '../assets/images/s2d_cut_math_flash_1798807427284.jpg';
import type { S2BeatDef, S2SfxCue } from './s2aAnimatic';
import { SLICE_H, SLICE_W } from './timeline';

export const S2D_AUDIO_OFFSET = 82.4;
export const S2D_DURATION = 27.7;
export const S2_WITH_D_DURATION = S2D_AUDIO_OFFSET + S2D_DURATION; // 110.1s

const W = SLICE_W;
const H = SLICE_H;
const INK = '#141118';
const ACCENT_GOLD = '#FFD23F';
const ACCENT_PINK = '#FF5C8D';
const ACCENT_TEAL = '#3F7F8C';
const ACCENT_BLUE = '#38BDF8';
const ACCENT_LAVENDER = '#A78BFA';
const ACCENT_RED = '#EF4444';
const ACCENT_GREEN = '#22C55E';
const TAU = Math.PI * 2;

export const S2D_BEATS: ReadonlyArray<S2BeatDef> = [
  { id: 's2d-b1', index: 1, label: 'Done With Me', start: 0.0, end: 2.8, dayTag: 'COUCH + CHAT' },
  { id: 's2d-b2', index: 2, label: 'Just Fridays', start: 2.8, end: 4.6, dayTag: 'CHAT + OTS' },
  { id: 's2d-b3', index: 3, label: 'All Summer', start: 4.6, end: 7.1, dayTag: 'CHAT + GUILT' },
  { id: 's2d-b4', index: 4, label: 'Every Day', start: 7.1, end: 9.4, dayTag: 'NOTIF STORM' },
  { id: 's2d-b5', index: 5, label: 'Where Are You?', start: 9.4, end: 14.6, dayTag: 'RAPID TEXTS' },
  { id: 's2d-b6', index: 6, label: 'Which School?', start: 14.6, end: 16.8, dayTag: 'SCHOOL FLASH' },
  { id: 's2d-b7', index: 7, label: "Didn't Want To", start: 16.8, end: 18.8, dayTag: 'CHAT REFUSAL' },
  { id: 's2d-b8', index: 8, label: 'Typing Dots…', start: 18.8, end: 23.2, dayTag: 'SILENCE DROP' },
  { id: 's2d-b9', index: 9, label: "That's Fine", start: 23.2, end: 25.4, dayTag: 'BIRDIE GLINT' },
  { id: 's2d-b10', index: 10, label: 'Math Test!', start: 25.4, end: 27.7, dayTag: 'CLIFFHANGER' },
];

export function getS2DBeatAt(t: number): S2BeatDef {
  for (const b of S2D_BEATS) {
    if (t >= b.start && t < b.end) return b;
  }
  return S2D_BEATS[S2D_BEATS.length - 1];
}

export const S2D_SFX_CUES: ReadonlyArray<S2SfxCue> = [
  { id: 's2d-ping1', time: 0.14, kind: 'ping', vol: 0.42 },
  { id: 's2d-cut-chat1', time: 1.05, kind: 'whoosh', vol: 0.32 },
  { id: 's2d-msg1', time: 1.18, kind: 'ping', vol: 0.46 },
  { id: 's2d-tap1', time: 2.95, kind: 'click', vol: 0.28 },
  { id: 's2d-send1', time: 3.18, kind: 'whoosh', vol: 0.36 },
  { id: 's2d-pop-heavy', time: 4.72, kind: 'thump', vol: 0.36 },
  { id: 's2d-flip', time: 7.18, kind: 'whoosh', vol: 0.35 },
  { id: 's2d-buzz1', time: 7.55, kind: 'click', vol: 0.32 },
  { id: 's2d-buzz2', time: 7.95, kind: 'click', vol: 0.32 },
  { id: 's2d-buzz3', time: 8.35, kind: 'click', vol: 0.34 },
  { id: 's2d-buzz4', time: 8.75, kind: 'click', vol: 0.34 },
  { id: 's2d-q1', time: 9.52, kind: 'ping', vol: 0.45 },
  { id: 's2d-q2', time: 10.65, kind: 'ping', vol: 0.48 },
  { id: 's2d-cam', time: 12.12, kind: 'ping', vol: 0.5 },
  { id: 's2d-school', time: 14.68, kind: 'thump', vol: 0.48 },
  { id: 's2d-refuse-tap', time: 17.0, kind: 'click', vol: 0.26 },
  { id: 's2d-refuse-send', time: 17.45, kind: 'whoosh', vol: 0.34 },
  { id: 's2d-dot1', time: 18.95, kind: 'click', vol: 0.25 },
  // 20.3–21.7s: Total dead silence on "disappeared,"
  { id: 's2d-dot2', time: 21.78, kind: 'click', vol: 0.3 },
  { id: 's2d-heart', time: 22.02, kind: 'thump', vol: 0.48 },
  { id: 's2d-glint', time: 23.34, kind: 'ping', vol: 0.42 },
  { id: 's2d-math-slam', time: 25.48, kind: 'thump', vol: 0.52 },
  // Low boom lands right as shock cuts
  { id: 's2d-boom', time: 27.0, kind: 'thump', vol: 0.68 },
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

// 100% verbatim exact script lines for Ms Cole audio 4 (82.40–110.10s -> local 0.00–27.70s)
export const S2D_CAPTIONS: CaptionChunk[] = [
  buildWords(0.0, 2.78, ['“Wow,”', 'she', 'wrote.', '“So', 'you’re', 'done', 'with', 'me.”'], { done: 'pink' }),
  buildWords(2.8, 4.58, ['“No,', 'just', 'Fridays.”'], { fridays: 'cyan' }),
  buildWords(4.6, 7.08, ['“I', 'stayed', 'up', 'for', 'you', 'all', 'summer.”'], { summer: 'pink' }),
  buildWords(7.1, 9.38, ['By', 'the', 'next', 'week,', 'it', 'was', 'every', 'day.'], { every: 'pink', day: 'pink' }),
  buildWords(9.4, 11.98, ['“Who', 'are', 'you', 'with?', 'Why', 'did', 'it', 'take', 'you', 'an', 'hour', 'to', 'answer?”'], {
    who: 'pink',
    hour: 'cyan',
  }),
  buildWords(12.0, 14.58, ['“Turn', 'your', 'camera', 'on,', 'I', 'want', 'to', 'see', 'you’re', 'really', 'home.”'], {
    camera: 'pink',
    home: 'cyan',
  }),
  buildWords(14.6, 16.78, ['Then', 'she', 'asked', 'which', 'school', 'I', 'went', 'to.'], { school: 'pink' }),
  buildWords(16.8, 18.78, ['I', 'said', 'I', 'didn’t', 'want', 'to', 'say.'], { didnt: 'cyan' }),
  buildWords(18.8, 20.28, ['The', 'typing', 'dots', 'appeared,'], { typing: 'cyan' }),
  buildWords(20.3, 21.68, ['disappeared,'], { disappeared: 'pink' }),
  buildWords(21.7, 23.18, ['and', 'appeared', 'again.'], { again: 'pink' }),
  buildWords(23.2, 25.38, ['“That’s', 'fine,”', 'she', 'wrote.'], { fine: 'cyan' }),
  buildWords(25.4, 27.7, ['“I', 'wonder', 'if', 'your', 'mom', 'would', 'like', 'to', 'see', 'that', 'math', 'test.”'], {
    math: 'pink',
    test: 'pink',
  }),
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

function getShake(local: number, trigger: number, amp = 7, dur = 0.2): { x: number; y: number } {
  const dt = local - trigger;
  if (dt < 0 || dt > dur) return { x: 0, y: 0 };
  const decay = 1 - dt / dur;
  return { x: Math.sin(dt * 215) * amp * decay, y: Math.cos(dt * 245) * amp * 0.65 * decay };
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
  couchDrop: loadImg(imgCouchDrop),
  couchGuilty: loadImg(imgCouchGuilty),
  deskTired: loadImg(imgDeskTired),
  deskAnxious: loadImg(imgDeskAnxious),
  deskDots: loadImg(imgDeskDots),
  deskShock: loadImg(imgDeskShock),
  otsCouch: loadImg(imgOtsCouch),
  weekMontage: loadImg(imgWeekMontage),
  phoneHand: loadImg(imgPhoneHand),
  schoolFlash: loadImg(imgSchoolFlash),
  birdieGlint: loadImg(imgBirdieGlint),
  mathFlash: loadImg(imgMathFlash),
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
  const rotMargin = Math.abs(rotDeg) > 0.05 ? 1.1 : 1.0;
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
    ctx.fillStyle = '#2B2238';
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

// @DearKennedi-style FULL-SCREEN angled-stripe backdrop + bold-black-outlined smartphone chat UI!
interface ChatMsg {
  from: 'birdie' | 'momo';
  lines: string[];
  popScale: number;
  tint?: 'normal' | 'alert' | 'calm';
}

function drawPhoneChatScene(
  ctx: CanvasRenderingContext2D,
  opts: {
    backdrop: [string, string];
    messages: ChatMsg[];
    typingDots?: { active: boolean; t: number; scale?: number };
    statusText?: string;
    shakeX?: number;
    shakeY?: number;
    phoneScale?: number;
    headerColor?: string;
    footerPill?: string;
  }
) {
  const {
    backdrop,
    messages,
    typingDots,
    statusText,
    shakeX = 0,
    shakeY = 0,
    phoneScale = 1,
    headerColor = '#FFE4EE',
    footerPill,
  } = opts;

  // Dynamic diagonal striped cartoon backdrop (just like @DearKennedi!)
  ctx.save();
  ctx.fillStyle = backdrop[0];
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = backdrop[1];
  for (let x = -H; x < W + H; x += 116) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 58, 0);
    ctx.lineTo(x - 120 + 58, H);
    ctx.lineTo(x - 120, H);
    ctx.closePath();
    ctx.fill();
  }

  // Phone frame centered nicely above captions
  const pw = 456;
  const ph = 594;
  ctx.translate(W * 0.5 + shakeX, H * 0.455 + shakeY);
  ctx.scale(phoneScale, phoneScale);

  // Bold hard shadow
  ctx.fillStyle = 'rgba(12, 9, 18, 0.55)';
  ctx.beginPath();
  ctx.roundRect(-pw / 2 + 12, -ph / 2 + 12, pw, ph, 46);
  ctx.fill();

  // Outer bezel
  ctx.fillStyle = '#1E1926';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(-pw / 2, -ph / 2, pw, ph, 46);
  ctx.fill();
  ctx.stroke();

  // Pink side button accent
  ctx.fillStyle = ACCENT_PINK;
  ctx.beginPath();
  ctx.roundRect(pw / 2 - 2, -138, 12, 74, 5);
  ctx.fill();
  ctx.stroke();

  // Inner screen
  const sx = -pw / 2 + 16;
  const sy = -ph / 2 + 16;
  const sw = pw - 32;
  const sh = ph - 32;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(sx, sy, sw, sh, 34);
  ctx.clip();

  // Clean cream chat screen
  ctx.fillStyle = '#FFF9F5';
  ctx.fillRect(sx, sy, sw, sh);

  // Header bar
  ctx.fillStyle = headerColor;
  ctx.fillRect(sx, sy, sw, 98);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(sx, sy + 98);
  ctx.lineTo(sx + sw, sy + 98);
  ctx.stroke();

  // Dynamic Island notch
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(-52, sy + 10, 104, 22, 11);
  ctx.fill();

  // Avatar + Name in header
  drawBirdieAvatar(ctx, sx + 56, sy + 64, 26, 1);
  ctx.fillStyle = INK;
  ctx.font = '900 24px "Bricolage Grotesque", "Nunito", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Birdie', sx + 94, sy + 56);
  ctx.fillStyle = '#0F766E';
  ctx.font = '800 13px "JetBrains Mono", monospace';
  ctx.fillText(statusText ?? 'ONLINE · NZ', sx + 94, sy + 78);

  // Messages stacked vertically
  let curY = sy + 124;
  for (const m of messages) {
    if (m.popScale <= 0.02) continue;
    const isBirdie = m.from === 'birdie';
    ctx.font = '800 21px "Nunito", system-ui, sans-serif';
    const maxLineW = Math.max(...m.lines.map((l) => ctx.measureText(l).width));
    const bw = Math.min(sw - 64, maxLineW + 38);
    const lh = 27;
    const bh = m.lines.length * lh + 24;
    const bx = isBirdie ? sx + 22 : sx + sw - 22 - bw;

    ctx.save();
    const anchorX = isBirdie ? bx : bx + bw;
    ctx.translate(anchorX, curY + bh * 0.5);
    ctx.scale(m.popScale, m.popScale);
    ctx.translate(-anchorX, -(curY + bh * 0.5));

    // Offset shadow
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.roundRect(bx + 3, curY + 4, bw, bh, 18);
    ctx.fill();

    // Fill by sender & mood
    ctx.fillStyle = !isBirdie
      ? '#FFD6E4'
      : m.tint === 'alert'
        ? '#FEE2E2'
        : m.tint === 'calm'
          ? '#E2E8F0'
          : '#FFFFFF';
    ctx.strokeStyle = !isBirdie ? '#BE185D' : m.tint === 'alert' ? ACCENT_RED : INK;
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.roundRect(bx, curY, bw, bh, 18);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = m.tint === 'alert' ? '#7F1D1D' : INK;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    m.lines.forEach((line, idx) => {
      ctx.fillText(line, bx + 19, curY + 12 + idx * lh + lh * 0.5);
    });
    ctx.restore();

    curY += bh + 18;
  }

  // Typing dots bubble right inside the chat thread!
  if (typingDots?.active && (typingDots.scale ?? 1) > 0.02) {
    const bx = sx + 22;
    const bw = 114;
    const bh = 52;
    ctx.save();
    ctx.translate(bx + bw / 2, curY + bh / 2);
    ctx.scale(typingDots.scale ?? 1, typingDots.scale ?? 1);
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.roundRect(-bw / 2 + 3, -bh / 2 + 4, bw, bh, 26);
    ctx.fill();
    ctx.fillStyle = '#E0F2FE';
    ctx.strokeStyle = ACCENT_TEAL;
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.roundRect(-bw / 2, -bh / 2, bw, bh, 26);
    ctx.fill();
    ctx.stroke();
    for (let i = 0; i < 3; i++) {
      const bounce = Math.max(0, Math.sin(typingDots.t * 8.2 - i * 1.1)) * 7;
      ctx.fillStyle = ACCENT_TEAL;
      ctx.beginPath();
      ctx.arc(-26 + i * 26, 2 - bounce, 7.5, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  // Bottom message bar
  ctx.fillStyle = '#F3EDF7';
  ctx.fillRect(sx, sy + sh - 54, sw, 54);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(sx, sy + sh - 54);
  ctx.lineTo(sx + sw, sy + sh - 54);
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(sx + 18, sy + sh - 43, sw - 92, 32, 16);
  ctx.fill();
  ctx.stroke();

  if (footerPill) {
    ctx.fillStyle = '#6B7280';
    ctx.font = '700 15px "Nunito", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(footerPill, sx + 32, sy + sh - 26);
  }

  ctx.fillStyle = ACCENT_PINK;
  ctx.beginPath();
  ctx.arc(sx + sw - 40, sy + sh - 27, 17, 0, TAU);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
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
  const lh = fontSize + 8;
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

function drawSticker(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  scale: number,
  opts: { bg?: string; fg?: string; rot?: number; fontSize?: number; border?: string } = {}
) {
  if (scale <= 0.02) return;
  const { bg = ACCENT_GOLD, fg = INK, rot = -0.05, fontSize = 22, border = INK } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scale, scale);
  ctx.font = `900 ${fontSize}px "Bricolage Grotesque", "Nunito", sans-serif`;
  const bw = ctx.measureText(text).width + 34;
  const bh = fontSize + 18;
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(-bw / 2 + 5, -bh / 2 + 5, bw, bh, 12);
  ctx.fill();
  ctx.fillStyle = bg;
  ctx.strokeStyle = border;
  ctx.lineWidth = 4.2;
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

function drawNotifCard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  title: string,
  body: string,
  scale: number,
  rot = 0
) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scale, scale);
  const w = 310;
  const h = 76;
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(-w / 2 + 5, -h / 2 + 5, w, h, 18);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(-w / 2, -h / 2, w, h, 18);
  ctx.fill();
  ctx.stroke();
  drawBirdieAvatar(ctx, -w / 2 + 38, 0, 22, 1);
  ctx.fillStyle = INK;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = '900 15px "JetBrains Mono", monospace';
  ctx.fillText(title, -w / 2 + 72, -13);
  ctx.fillStyle = '#475569';
  ctx.font = '800 16px "Nunito", sans-serif';
  ctx.fillText(body, -w / 2 + 72, 13);
  ctx.restore();
}

function drawCalendarFlip(ctx: CanvasRenderingContext2D, cx: number, cy: number, p: number, scale: number) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  const w = 132;
  const h = 142;
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(-w / 2 + 6, -h / 2 + 6, w, h, 16);
  ctx.fill();
  ctx.fillStyle = '#FFFDF7';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.roundRect(-w / 2, -h / 2, w, h, 16);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = ACCENT_PINK;
  ctx.beginPath();
  ctx.roundRect(-w / 2, -h / 2, w, 38, [16, 16, 0, 0]);
  ctx.fill();
  ctx.stroke();
  for (const rx of [-34, 0, 34]) {
    ctx.fillStyle = '#E2E8F0';
    ctx.beginPath();
    ctx.roundRect(rx - 6, -h / 2 - 12, 12, 24, 6);
    ctx.fill();
    ctx.stroke();
  }
  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  const day = days[Math.min(6, Math.floor(p * 7))];
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 16px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('NEXT WK', 0, -h / 2 + 20);
  ctx.fillStyle = INK;
  ctx.font = '900 40px "Bricolage Grotesque", sans-serif';
  ctx.fillText(day, 0, 12);
  ctx.font = '800 12px "JetBrains Mono", monospace';
  ctx.fillStyle = '#DC2626';
  ctx.fillText('EVERY DAY', 0, 48);
  ctx.restore();
}

function drawVideoCallPopup(ctx: CanvasRenderingContext2D, cx: number, cy: number, t: number, scale: number) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  const w = 360;
  const h = 152;
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(-w / 2 + 6, -h / 2 + 6, w, h, 24);
  ctx.fill();
  ctx.fillStyle = '#1E1B2E';
  ctx.strokeStyle = ACCENT_RED;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.roundRect(-w / 2, -h / 2, w, h, 24);
  ctx.fill();
  ctx.stroke();

  // Pulsing ring around avatar
  const pulse = 1 + Math.sin(t * 14) * 0.12;
  ctx.strokeStyle = 'rgba(239,68,68,0.65)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(-116, 0, 40 * pulse, 0, TAU);
  ctx.stroke();
  drawBirdieAvatar(ctx, -116, 0, 32, 1);

  ctx.fillStyle = '#FCA5A5';
  ctx.font = '900 13px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('INCOMING VIDEO CALL', -64, -30);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 26px "Bricolage Grotesque", sans-serif';
  ctx.fillText('Birdie', -64, -2);

  // Red & Green call buttons
  for (const [bx, col, lbl] of [
    [-24, ACCENT_RED, '✕'],
    [76, ACCENT_GREEN, 'CAM'],
  ] as const) {
    ctx.fillStyle = col;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.roundRect(bx - 38, 22, 76, 36, 18);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 15px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(lbl, bx, 41);
  }
  ctx.restore();
}

function drawSweatDrop(ctx: CanvasRenderingContext2D, x: number, y: number, scale = 1) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#BAE6FD';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.bezierCurveTo(13, -1, 13, 14, 0, 16);
  ctx.bezierCurveTo(-13, 14, -13, -1, 0, -18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(-4, 2, 2.5, 5, -0.3, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function drawRadarPin(ctx: CanvasRenderingContext2D, cx: number, cy: number, t: number, scale: number) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  for (let i = 0; i < 2; i++) {
    const p = (t * 1.4 + i * 0.5) % 1;
    ctx.strokeStyle = `rgba(239, 68, 68, ${(1 - p) * 0.85})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(0, 26, 36 + p * 120, 16 + p * 44, 0, 0, TAU);
    ctx.stroke();
  }
  // Map pin drop
  ctx.fillStyle = ACCENT_RED;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, 24);
  ctx.bezierCurveTo(-36, -12, -38, -68, 0, -68);
  ctx.bezierCurveTo(38, -68, 36, -12, 0, 24);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(0, -34, 15, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawHudPill(ctx: CanvasRenderingContext2D, text: string, accent = ACCENT_GOLD) {
  ctx.save();
  ctx.font = '900 16px "Nunito", sans-serif';
  const pw = ctx.measureText(text).width + 38;
  ctx.fillStyle = 'rgba(20, 16, 28, 0.88)';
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
  const label = 'STAGE 1 ANIMATIC · S2 PART D';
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
  const chunk = S2D_CAPTIONS.find((c) => t >= c.start && t <= c.end);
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
  const baseY = H * 0.905;

  chunk.words.forEach((w, idx) => {
    const active = t >= w.start && t < w.end;
    const ww = widths[idx];
    const cx = curX + ww * 0.5;
    const scale = active ? (t - w.start < 0.08 ? 1.1 : 1.03) : 1;
    const fill = w.accent === 'pink' ? '#FF6B9E' : w.accent === 'cyan' ? '#38BDF8' : '#FFE45E';

    ctx.save();
    ctx.translate(cx, baseY);
    ctx.scale(scale, scale);
    ctx.strokeStyle = 'rgba(0,0,0,0.68)';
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

export function renderS2DAnimatic(
  ctx: CanvasRenderingContext2D,
  tRaw: number,
  captionsOn = true,
  showBadge = true
) {
  const t = Math.max(0, Math.min(S2D_DURATION, tRaw));
  ctx.clearRect(0, 0, W, H);

  // ── 1) 0.00–2.80s: "'Wow,' she wrote. 'So you're done with me.'" ──
  if (t < 1.05) {
    const p = easeOutCubic(t / 1.05);
    drawKeyframe(ctx, SLOTS.couchDrop, 640 + p * 60, 356, 1.02 + p * 0.08);
    drawSticker(ctx, 1020, 148, 'NEW TEXT', springPop(t - 0.14, 0.18), {
      bg: ACCENT_PINK,
      fg: '#FFFFFF',
      rot: 0.06,
      fontSize: 22,
    });
    drawHudPill(ctx, 'COUCH · AMBER', ACCENT_GOLD);
  } else if (t < 2.8) {
    const bl = t - 1.05;
    drawPhoneChatScene(ctx, {
      backdrop: ['#5B4B8A', '#6D5C9E'],
      phoneScale: 0.96 + easeOutCubic(bl / 0.25) * 0.04,
      headerColor: '#FFE4EE',
      messages: [
        { from: 'momo', lines: ['Can’t chat Fridays—', 'family night! ❤️❤️❤️'], popScale: 1 },
        { from: 'birdie', lines: ['Wow.', 'So you’re done with me.'], popScale: springPop(bl - 0.1, 0.2) },
      ],
      footerPill: 'Reply…',
    });
    drawHudPill(ctx, 'BIRDIE TEXT', ACCENT_PINK);
  }
  // ── 2) 2.80–4.60s: "'No, just Fridays.'" (Chat reply -> OTS couch showing Mom!) ──
  else if (t < 3.75) {
    const bl = t - 2.8;
    drawPhoneChatScene(ctx, {
      backdrop: ['#5B4B8A', '#6D5C9E'],
      headerColor: '#FFE4EE',
      messages: [
        { from: 'birdie', lines: ['Wow.', 'So you’re done with me.'], popScale: 1 },
        { from: 'momo', lines: ['No, just Fridays.'], popScale: springPop(bl - 0.22, 0.18) },
      ],
      footerPill: bl > 0.38 ? 'Sent ✓' : 'Typing…',
    });
    drawHudPill(ctx, 'MOMO REPLIES', ACCENT_BLUE);
  } else if (t < 4.6) {
    const bl = t - 3.75;
    const p = easeOutCubic(bl / 0.85);
    drawKeyframe(ctx, SLOTS.otsCouch, 610 - p * 34, 354, 1.04 + p * 0.05);
    drawSticker(ctx, 250, 148, 'FAMILY NIGHT', springPop(bl - 0.1, 0.18), {
      bg: ACCENT_GOLD,
      rot: -0.05,
      fontSize: 20,
    });
    drawHudPill(ctx, 'OVER THE SHOULDER', ACCENT_GOLD);
  }
  // ── 3) 4.60–7.10s: "'I stayed up for you all summer.'" (Chat guilt-trip -> Couch guilty CU) ──
  else if (t < 5.9) {
    const bl = t - 4.6;
    const shake = getShake(bl, 0.12, 6, 0.16);
    drawPhoneChatScene(ctx, {
      backdrop: ['#78506A', '#8C5E7B'],
      headerColor: '#FDE8EF',
      statusText: 'TYPING STOP',
      shakeX: shake.x,
      shakeY: shake.y,
      messages: [
        { from: 'momo', lines: ['No, just Fridays.'], popScale: 1 },
        { from: 'birdie', lines: ['I stayed up for you', 'all summer.'], popScale: springPop(bl - 0.08, 0.2), tint: 'calm' },
      ],
      footerPill: 'Read',
    });
    drawHudPill(ctx, 'GUILT TRIP', '#F59E0B');
  } else if (t < 7.1) {
    const bl = t - 5.9;
    const p = easeOutCubic(bl / 1.2);
    drawKeyframe(ctx, SLOTS.couchGuilty, 742, 344, 1.04 + p * 0.1);
    drawBubble(ctx, 340, 290, ['“I stayed up for you', 'all summer.”'], 1, {
      bg: '#E6F1F5',
      border: '#2D5F6B',
      fontSize: 20,
      width: 310,
    });
    drawHudPill(ctx, 'DUSTY PEACH', '#F59E0B');
  }
  // ── 4) 7.10–9.40s: "By the next week, it was every day." (Wide desk + notif storm!) ──
  else if (t < 9.4) {
    const bl = t - 7.1;
    const s1 = getShake(bl, 0.45, 4, 0.1);
    const s2 = getShake(bl, 0.85, 5, 0.1);
    const s3 = getShake(bl, 1.25, 5, 0.1);
    const s4 = getShake(bl, 1.65, 6, 0.12);
    drawKeyframe(ctx, SLOTS.weekMontage, 640, 346, 1.03 + bl * 0.04, {
      shakeX: s1.x + s2.x + s3.x + s4.x,
      shakeY: s1.y + s2.y + s3.y + s4.y,
    });
    // Notification storm cards cover lower-center cleanly (hiding any stray tiny phone text!)
    drawNotifCard(ctx, 560, 480, 'BIRDIE · NOW', 'Hey? You awake??', springPop(bl - 0.15, 0.18), -0.05);
    drawNotifCard(ctx, 642, 404, 'BIRDIE · 2M AGO', 'Where did you go?', springPop(bl - 0.55, 0.18), 0.04);
    drawNotifCard(ctx, 738, 326, 'BIRDIE · 1M AGO', 'Answer me please', springPop(bl - 0.98, 0.18), -0.03);
    drawNotifCard(ctx, 594, 248, 'BIRDIE · NOW', 'Turn your phone on!', springPop(bl - 1.4, 0.18), 0.06);

    drawCalendarFlip(ctx, 180, 212, bl / 2.3, springPop(bl - 0.06, 0.2));
    const count = Math.min(68, 1 + Math.floor((bl / 2.3) * 67));
    drawSticker(ctx, 1054, 182, `${count} MESSAGES`, springPop(bl - 0.12, 0.18), {
      bg: ACCENT_RED,
      fg: '#FFFFFF',
      rot: 0.05,
      fontSize: 22,
    });
    drawHudPill(ctx, 'NEXT WEEK · EVERY DAY', ACCENT_LAVENDER);
  }
  // ── 5A) 9.40–12.00s: Rapid-fire @DearKennedi chat phone! ──
  else if (t < 12.0) {
    const bl = t - 9.4;
    const shake = getShake(bl, 1.24, 6, 0.15);
    drawPhoneChatScene(ctx, {
      backdrop: ['#3D3466', '#4E4380'],
      headerColor: '#FEE2E2',
      statusText: 'ACTIVE NOW',
      shakeX: shake.x,
      shakeY: shake.y,
      messages: [
        { from: 'birdie', lines: ['Who are you with?'], popScale: springPop(bl - 0.08, 0.18) },
        {
          from: 'birdie',
          lines: ['Why did it take you', 'an hour to answer?'],
          popScale: springPop(bl - 1.22, 0.18),
          tint: 'alert',
        },
      ],
      footerPill: 'Reply now…',
    });
    drawHudPill(ctx, 'INTERROGATION', ACCENT_RED);
  }
  // ── 5B) 12.00–14.60s: Gripping hands insert + video call popup -> anxious Dutch CU! ──
  else if (t < 13.45) {
    const bl = t - 12.0;
    const vib = Math.sin(bl * 60) * 3;
    drawKeyframe(ctx, SLOTS.phoneHand, 640, 356, 1.04 + bl * 0.05, { shakeX: vib, shakeY: vib * 0.6 });
    drawVideoCallPopup(ctx, 926, 224, t, springPop(bl - 0.08, 0.2));
    drawHudPill(ctx, 'VIDEO CALL DEMAND', ACCENT_RED);
  } else if (t < 14.6) {
    const bl = t - 13.45;
    drawKeyframe(ctx, SLOTS.deskAnxious, 640, 326, 1.15 + bl * 0.07, { rotDeg: -2.4 });
    drawBubble(
      ctx,
      308,
      268,
      ['“Turn your camera on,', 'I want to see you’re', 'really home.”'],
      springPop(bl - 0.05, 0.16),
      { bg: '#FEE2E2', border: ACCENT_RED, fontSize: 18, width: 310 }
    );
    drawSweatDrop(ctx, 804, 244 + bl * 18, 1);
    drawHudPill(ctx, 'CAMERA DEMAND', ACCENT_RED);
  }
  // ── 6) 14.60–16.80s: HARD CUT to Maplewood High exterior + radar target pin! ──
  else if (t < 16.8) {
    const bl = t - 14.6;
    const p = easeOutCubic(bl / 2.2);
    drawKeyframe(ctx, SLOTS.schoolFlash, 690 + p * 60, 350, 1.02 + p * 0.14);
    drawRadarPin(ctx, 822, 336, t, springPop(bl - 0.1, 0.22));
    drawBirdieAvatar(ctx, 214, 174, 48, springPop(bl - 0.06, 0.18));
    drawBubble(
      ctx,
      310,
      290,
      ['“Which school', 'do you go to?”'],
      springPop(bl - 0.18, 0.2),
      { bg: '#FEF3C7', border: '#D97706', fontSize: 21, width: 280 }
    );
    drawHudPill(ctx, 'RED FLAG · LOCATION', ACCENT_RED);
  }
  // ── 7) 16.80–18.80s: Chat app refusal -> quick firm bedroom shot ──
  else if (t < 18.0) {
    const bl = t - 16.8;
    drawPhoneChatScene(ctx, {
      backdrop: ['#3D3466', '#4E4380'],
      headerColor: '#E0F2FE',
      statusText: 'ACTIVE NOW',
      messages: [
        { from: 'birdie', lines: ['Which school do you go to?'], popScale: 1, tint: 'alert' },
        { from: 'momo', lines: ['I don’t really want', 'to say.'], popScale: springPop(bl - 0.22, 0.18) },
      ],
      footerPill: bl > 0.65 ? 'Delivered' : 'Typing…',
    });
    drawHudPill(ctx, 'HOLDING BOUNDARY', ACCENT_BLUE);
  } else if (t < 18.8) {
    const bl = t - 18.0;
    drawKeyframe(ctx, SLOTS.deskTired, 640, 326, 1.15 + bl * 0.04);
    drawSticker(ctx, 976, 260, 'REFUSED', springPop(bl - 0.05, 0.16), {
      bg: '#FFE4E6',
      fg: '#9F1239',
      rot: 0.04,
      fontSize: 21,
    });
    drawHudPill(ctx, 'HOLDING BOUNDARY', ACCENT_BLUE);
  }
  // ── 8) 18.80–23.20s: Full-screen chat typing dots -> vanish silence -> Momo tense eyes! ──
  else if (t < 20.3) {
    // 8A: Appeared in chat thread
    const bl = t - 18.8;
    drawPhoneChatScene(ctx, {
      backdrop: ['#283152', '#333F69'],
      headerColor: '#CBD5E1',
      statusText: 'TYPING…',
      messages: [{ from: 'momo', lines: ['I don’t really want', 'to say.'], popScale: 1 }],
      typingDots: { active: true, t, scale: springPop(bl - 0.08, 0.18) },
      footerPill: '…',
    });
    drawHudPill(ctx, 'TYPING…', ACCENT_LAVENDER);
  } else if (t < 21.7) {
    // 8B: Disappeared — dead still, total silence!
    drawPhoneChatScene(ctx, {
      backdrop: ['#1E2540', '#273152'],
      headerColor: '#CBD5E1',
      statusText: 'READ',
      messages: [{ from: 'momo', lines: ['I don’t really want', 'to say.'], popScale: 1 }],
      typingDots: { active: false, t },
      footerPill: 'Read',
    });
    drawHudPill(ctx, '…SILENCE', '#64748B');
  } else if (t < 23.2) {
    // 8C: Appeared again — snap zoom on Momo's tense eyes + heartbeat!
    const bl = t - 21.7;
    const snap = easeOutCubic(bl / 0.18) * 0.1;
    drawKeyframe(ctx, SLOTS.deskDots, 640, 304, 1.07 + snap);
    drawBirdieAvatar(ctx, 1026, 154, 46, 1);
    drawBubble(ctx, 1026, 250, ['•  •  •'], springPop(bl, 0.14), {
      bg: '#E0F2FE',
      border: ACCENT_TEAL,
      fontSize: 24,
      width: 124,
    });
    drawSweatDrop(ctx, 818, 240 + bl * 18, springPop(bl - 0.06, 0.16));
    drawHudPill(ctx, 'TYPING AGAIN…', ACCENT_RED);
  }
  // ── 9) 23.20–25.40s: "'That's fine,' she wrote." (SLEEK BIRDIE GLASSES GLINT!) ──
  else if (t < 25.4) {
    const bl = t - 23.2;
    const p = easeOutCubic(bl / 2.2);
    drawKeyframe(ctx, SLOTS.birdieGlint, 640, 356, 1.02 + p * 0.1);
    // Animated glossy slash glint sweeping across Birdie's glasses!
    const gx = 320 + clamp01((bl - 0.15) / 0.7) * 680;
    if (bl > 0.15 && bl < 1.0) {
      ctx.save();
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(gx, 160);
      ctx.lineTo(gx + 54, 160);
      ctx.lineTo(gx - 38, 490);
      ctx.lineTo(gx - 92, 490);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    drawBubble(
      ctx,
      276,
      250,
      ['“That’s fine.”'],
      springPop(bl - 0.18, 0.2),
      { bg: '#F1F5F9', border: INK, fontSize: 26, width: 274 }
    );
    drawHudPill(ctx, 'FALSE CALM', ACCENT_BLUE);
  }
  // ── 10) 25.40–27.70s: MATH TEST FLASH -> EXTREME SHOCK CLIFFHANGER! ──
  else if (t < 26.45) {
    const bl = t - 25.4;
    const shake = getShake(bl, 0.08, 8, 0.2);
    drawKeyframe(ctx, SLOTS.mathFlash, 640, 356, 1.04 + bl * 0.09, {
      rotDeg: -1.8,
      shakeX: shake.x,
      shakeY: shake.y,
    });
    // Red F- stamp lands right inside the blank top-right exam circle!
    const fScale = springPop(bl - 0.1, 0.18);
    if (fScale > 0.02) {
      ctx.save();
      ctx.translate(932, 248);
      ctx.rotate(0.18);
      ctx.scale(fScale, fScale);
      ctx.fillStyle = ACCENT_RED;
      ctx.strokeStyle = '#7F1D1D';
      ctx.lineWidth = 4;
      ctx.font = '900 54px "Bricolage Grotesque", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('F-', 0, 0);
      ctx.restore();
    }
    // Dashed red highlight box on the forged signature line
    if (bl > 0.25) {
      ctx.save();
      ctx.translate(684, 512);
      ctx.rotate(0.08);
      ctx.strokeStyle = ACCENT_RED;
      ctx.lineWidth = 5;
      ctx.setLineDash([12, 8]);
      ctx.strokeRect(-146, -26, 292, 52);
      ctx.restore();
    }
    drawBubble(
      ctx,
      276,
      244,
      ['“I wonder if your mom', 'would like to see', 'that math test.”'],
      springPop(bl - 0.08, 0.18),
      { bg: '#FEE2E2', border: ACCENT_RED, fontSize: 19, width: 326 }
    );
    drawHudPill(ctx, 'BLACKMAIL THREAT', ACCENT_RED);
  } else {
    const bl = t - 26.45;
    const p = easeOutCubic(bl / 1.25);
    const shake = getShake(bl, 0.55, 9, 0.24);
    drawKeyframe(ctx, SLOTS.deskShock, 640, 336, 1.06 + p * 0.1, {
      rotDeg: -2.2 - p * 1.1,
      shakeX: shake.x,
      shakeY: shake.y,
    });
    drawBubble(
      ctx,
      292,
      268,
      ['“I wonder if your mom', 'would like to see', 'that math test.”'],
      1,
      { bg: '#FEE2E2', border: ACCENT_RED, fontSize: 19, width: 326 }
    );
    if (bl > 0.35) {
      drawSticker(ctx, 1054, 518, 'NEXT: PART E →', springPop(bl - 0.35, 0.18), {
        bg: ACCENT_TEAL,
        fg: '#FFFFFF',
        rot: -0.04,
        fontSize: 20,
      });
    }
    drawHudPill(ctx, 'CLIFFHANGER · 110.1s', ACCENT_RED);
  }

  if (showBadge) drawStage1Badge(ctx);
  if (captionsOn) drawCaptions(ctx, t);
}
