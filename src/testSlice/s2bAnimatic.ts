// STAGE 1 — Playable Animated Image Storyboard (Animatic):
// Section 2, Part B — "Secrets, Math & The Cold Warning"
// Exact segment: 27.70–58.20s of Ms_Cole_audio_4_1dc1df37.wav (30.50s local)
// Follows approved MGG_S2B_Step1_Blueprint_5a59e201.pdf beat-for-beat!
// — STOP FOR USER APPROVAL before Stage 2 vector puppets!

import imgMomoTexting from '../assets/images/s2b_k1a_momo_texting_1798802618110.jpg';
import imgToriBoxes from '../assets/images/s2b_k2a_tori_call_boxes_1798803007348.jpg';
import imgMathTest from '../assets/images/s2b_k3a_math_test_1798802621265.jpg';
import imgForgeSign from '../assets/images/s2b_k3b_forge_sign_1798802622272.jpg';
import imgMomoGuilty from '../assets/images/s2b_k3c_momo_guilty_1798802620036.jpg';
import imgMomoYell from '../assets/images/s2b_k4a_momo_yell_1798802638391.jpg';
import imgMomoRegret from '../assets/images/s2b_k4b_momo_regret_1798802638899.jpg';
import imgBathroomDoor from '../assets/images/s2b_k4c_bathroom_door_1798802642403.jpg';
import imgHallSit from '../assets/images/s2b_k4d_hall_sit_1798802660844.jpg';
import imgBirdieChill from '../assets/images/s2b_k5b_birdie_chill_1798802642267.jpg';
import imgReliefWarm from '../assets/images/s2b_k6b_relief_warm_1798802658986.jpg';
import imgSunriseHope from '../assets/images/s2b_k7b_sunrise_hope_1798802639659.jpg';
import { S2A_SFX_CUES, type S2BeatDef, type S2SfxCue } from './s2aAnimatic';
import { SLICE_H, SLICE_W } from './timeline';

export const S2B_AUDIO_OFFSET = 27.7;
export const S2B_DURATION = 30.5;
export const S2_TOTAL_DURATION = S2B_AUDIO_OFFSET + S2B_DURATION; // 58.2s

const W = SLICE_W;
const H = SLICE_H;
const INK = '#18141E';
const ACCENT_GOLD = '#FFD23F';
const ACCENT_PINK = '#FF5C8D';
const ACCENT_TEAL = '#3F7F8C';
const ACCENT_BLUE = '#38BDF8';
const ACCENT_RED = '#EF233C';
const TAU = Math.PI * 2;

export const S2B_BEATS: ReadonlyArray<S2BeatDef> = [
  { id: 's2b-b1', index: 1, label: 'Trusted Birdie', start: 0.0, end: 3.1, dayTag: 'LATE SUMMER' },
  { id: 's2b-b2', index: 2, label: 'Dad Moved Out', start: 3.1, end: 6.5, dayTag: 'TORI’S SECRET' },
  { id: 's2b-b3', index: 3, label: 'Math Test Forged', start: 6.5, end: 11.3, dayTag: 'MOMO’S DESK' },
  { id: 's2b-b4', index: 4, label: 'Yelled & Shower', start: 11.3, end: 17.4, dayTag: 'UPSTAIRS HALL' },
  { id: 's2b-b5', index: 5, label: 'Birdie’s Reply', start: 17.4, end: 21.3, dayTag: 'COLD WARNING' },
  { id: 's2b-b6', index: 6, label: 'Felt A Little Off', start: 21.3, end: 26.3, dayTag: 'CONFLICTED' },
  { id: 's2b-b7', index: 7, label: 'Things Got Better', start: 26.3, end: 30.5, dayTag: 'SUNRISE HOPE' },
];

export function getS2BBeatAt(t: number): S2BeatDef {
  for (const b of S2B_BEATS) {
    if (t >= b.start && t < b.end) return b;
  }
  return S2B_BEATS[S2B_BEATS.length - 1];
}

export const S2B_SFX_CUES: ReadonlyArray<S2SfxCue> = [
  { id: 's2b-pop1', time: 0.12, kind: 'pop', vol: 0.4 },
  { id: 's2b-pop2', time: 0.72, kind: 'pop', vol: 0.4 },
  { id: 's2b-chime1', time: 1.56, kind: 'ping', vol: 0.46 },
  { id: 's2b-box', time: 3.18, kind: 'thump', vol: 0.34 },
  { id: 's2b-send2', time: 5.05, kind: 'whoosh', vol: 0.42 },
  { id: 's2b-fslam', time: 6.62, kind: 'thump', vol: 0.56 },
  { id: 's2b-pen', time: 8.2, kind: 'click', vol: 0.38 },
  { id: 's2b-send3', time: 9.85, kind: 'whoosh', vol: 0.42 },
  { id: 's2b-yell', time: 11.35, kind: 'thump', vol: 0.52 },
  { id: 's2b-regret', time: 12.92, kind: 'click', vol: 0.32 },
  { id: 's2b-send4', time: 16.0, kind: 'pop', vol: 0.36 },
  { id: 's2b-cold1', time: 17.52, kind: 'ping', vol: 0.42 },
  { id: 's2b-cold2', time: 19.62, kind: 'thump', vol: 0.4 },
  { id: 's2b-warm', time: 23.0, kind: 'ping', vol: 0.38 },
  { id: 's2b-split', time: 24.65, kind: 'pop', vol: 0.38 },
  { id: 's2b-sun', time: 26.4, kind: 'whoosh', vol: 0.45 },
  { id: 's2b-hope', time: 28.35, kind: 'ping', vol: 0.48 },
];

// Combined global SFX cues for Section 2 (Part A + Part B)
export const S2_COMBINED_SFX_CUES: ReadonlyArray<S2SfxCue> = [
  ...S2A_SFX_CUES,
  ...S2B_SFX_CUES.map((c) => ({ ...c, time: c.time + S2B_AUDIO_OFFSET })),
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

// 100% verbatim exact script lines for Ms Cole audio 4 (27.70–58.20s -> local 0.00–30.50s)
export const S2B_CAPTIONS: CaptionChunk[] = [
  buildWords(0.0, 3.08, ['After', 'that,', 'I', 'trusted', 'Birdie', 'with', 'everything.'], { birdie: 'cyan' }),
  buildWords(3.1, 6.48, ['When', 'Tori', 'said', 'her', 'dad', 'had', 'moved', 'out,', 'I', 'told', 'Birdie.'], {
    tori: 'pink',
    birdie: 'cyan',
  }),
  buildWords(6.5, 9.1, ['When', 'I', 'bombed', 'math', 'and', 'signed', 'my', 'mom’s', 'name'], { bombed: 'pink' }),
  buildWords(9.1, 11.28, ['so', 'she', 'wouldn’t', 'see', 'the', 'grade,', 'I', 'told', 'Birdie.'], { birdie: 'cyan' }),
  buildWords(11.3, 14.3, ['When', 'I', 'yelled', 'at', 'Mom', 'that', 'I', 'wished', 'she', 'was', 'never', 'home,'], {
    yelled: 'pink',
  }),
  buildWords(14.3, 17.38, ['and', 'then', 'heard', 'her', 'crying', 'in', 'the', 'shower,', 'I', 'told', 'Birdie', 'that', 'too.'], {
    birdie: 'cyan',
  }),
  buildWords(17.4, 19.58, ['“You', 'don’t', 'need', 'to', 'tell', 'her', 'you’re', 'sorry,”', 'Birdie', 'wrote.'], {
    birdie: 'cyan',
  }),
  buildWords(19.58, 21.28, ['“She', 'should’ve', 'been', 'there.”'], { been: 'pink' }),
  buildWords(21.3, 23.1, ['That', 'one', 'felt', 'a', 'little', 'off.']),
  buildWords(23.1, 26.28, ['But', 'it', 'also', 'felt', 'good', 'to', 'have', 'someone', 'on', 'my', 'side.'], {
    side: 'cyan',
  }),
  buildWords(26.3, 28.9, ['Then', 'something', 'happened', 'that', 'I', 'didn’t', 'see', 'coming.']),
  buildWords(28.9, 30.48, ['Things', 'got', 'better.'], { better: 'cyan' }),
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
  return { x: Math.sin(dt * 210) * amp * decay, y: Math.cos(dt * 240) * amp * 0.65 * decay };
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
  momoTexting: loadImg(imgMomoTexting),
  toriBoxes: loadImg(imgToriBoxes),
  mathTest: loadImg(imgMathTest),
  forgeSign: loadImg(imgForgeSign),
  momoGuilty: loadImg(imgMomoGuilty),
  momoYell: loadImg(imgMomoYell),
  momoRegret: loadImg(imgMomoRegret),
  bathroomDoor: loadImg(imgBathroomDoor),
  hallSit: loadImg(imgHallSit),
  birdieChill: loadImg(imgBirdieChill),
  reliefWarm: loadImg(imgReliefWarm),
  sunriseHope: loadImg(imgSunriseHope),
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
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, r * 0.72);
  ctx.bezierCurveTo(-r * 1.15, r * 0.08, -r * 1.05, -r * 0.85, 0, -r * 0.28);
  ctx.bezierCurveTo(r * 1.05, -r * 0.85, r * 1.15, r * 0.08, 0, r * 0.72);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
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
  const { bg = '#FFFFFF', fg = INK, border = INK, fontSize = 21, width = 340 } = opts;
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

function drawSpeedLines(ctx: CanvasRenderingContext2D, t: number, color = 'rgba(255,140,66,0.55)') {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * TAU + Math.sin(t * 7) * 0.04;
    const r0 = 310 + (i % 3) * 32;
    const r1 = 690;
    ctx.beginPath();
    ctx.moveTo(W * 0.5 + Math.cos(a) * r0, H * 0.5 + Math.sin(a) * r0);
    ctx.lineTo(W * 0.5 + Math.cos(a) * r1, H * 0.5 + Math.sin(a) * r1);
    ctx.stroke();
  }
  ctx.restore();
}

function drawHudPill(ctx: CanvasRenderingContext2D, text: string, accent = ACCENT_PINK) {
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
  const label = 'STAGE 1 ANIMATIC · S2 PART B';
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

function drawCaptions(ctx: CanvasRenderingContext2D, t: number) {
  const chunk = S2B_CAPTIONS.find((c) => t >= c.start && t <= c.end);
  if (!chunk) return;
  ctx.save();
  ctx.font = '900 34px "Nunito", "Plus Jakarta Sans", sans-serif';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const gap = 11;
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

export function renderS2BAnimatic(
  ctx: CanvasRenderingContext2D,
  tRaw: number,
  captionsOn = true,
  showBadge = true
) {
  const t = Math.max(0, Math.min(S2B_DURATION, tRaw));
  ctx.clearRect(0, 0, W, H);

  // ── 1) 0.00–3.10s: "After that, I trusted Birdie with everything." ──
  if (t < 3.1) {
    const isClose = t >= 1.5;
    if (!isClose) {
      drawKeyframe(ctx, SLOTS.momoTexting, 640, 344, 1.02 + easeOutCubic(t / 1.5) * 0.08);
      drawHeart(ctx, 290, 240 - t * 24, 24 * springPop(t - 0.15, 0.2));
      drawHeart(ctx, 976, 260 - t * 20, 20 * springPop(t - 0.45, 0.2), '#FF8FAB');
      drawBubble(ctx, 260, 168, ['Sent!', '“She actually gets me”'], springPop(t - 0.3, 0.2), {
        bg: '#FFF0F5',
        border: ACCENT_PINK,
        fontSize: 18,
        width: 268,
      });
    } else {
      const b = t - 1.5;
      drawKeyframe(ctx, SLOTS.momoTexting, 640, 270, 1.24 + (b / 1.6) * 0.06);
      drawBirdieAvatar(ctx, 1020, 178, 56, springPop(b, 0.22));
      drawHeart(ctx, 960, 148, 18 * springPop(b - 0.25, 0.18));
      drawSparkle(ctx, 248, 224, 22 * springPop(b - 0.12, 0.2));
      drawSticker(ctx, 248, 152, 'BESTIE MODE?', springPop(b - 0.2, 0.2), {
        bg: ACCENT_PINK,
        fg: '#FFFFFF',
        rot: -0.05,
        fontSize: 22,
      });
    }
    drawHudPill(ctx, 'TRUSTING BIRDIE', ACCENT_PINK);
  }
  // ── 2) 3.10–6.50s: "When Tori said her dad had moved out, I told Birdie." ──
  else if (t < 6.5) {
    const bl = t - 3.1;
    if (bl < 1.85) {
      drawKeyframe(ctx, SLOTS.toriBoxes, 640, 344, 1.02 + (bl / 1.85) * 0.08);
      drawSticker(ctx, 250, 156, '📞 CALLING MOMO', springPop(bl - 0.08, 0.18), {
        bg: ACCENT_BLUE,
        fg: '#FFFFFF',
        rot: -0.04,
        fontSize: 20,
      });
      drawBubble(ctx, 996, 206, ['“My dad', 'moved out…”'], springPop(bl - 0.25, 0.2), {
        bg: '#FFF8F0',
        border: ACCENT_PINK,
        fontSize: 21,
        width: 248,
      });
      drawHudPill(ctx, 'TORI CALLS MOMO', ACCENT_BLUE);
    } else {
      const b2 = bl - 1.85;
      const shake = getShake(bl, 2.0, 6, 0.16);
      ctx.save();
      ctx.translate(shake.x, shake.y);
      drawKeyframe(ctx, SLOTS.momoGuilty, 640, 336, 1.12 + b2 * 0.06);
      drawBirdieAvatar(ctx, 1018, 182, 52, springPop(b2, 0.18));
      drawBubble(ctx, 286, 198, ['Momo → Birdie:', '“Tori’s dad moved out.”'], springPop(b2 - 0.08, 0.18), {
        bg: '#FFE8F0',
        border: ACCENT_PINK,
        fontSize: 19,
        width: 310,
      });
      drawSticker(ctx, 1010, 290, 'SENT ✓', springPop(b2 - 0.35, 0.16), {
        bg: ACCENT_BLUE,
        fg: '#FFFFFF',
        rot: 0.05,
        fontSize: 20,
      });
      ctx.restore();
      drawHudPill(ctx, 'TOLD BIRDIE · #1', ACCENT_PINK);
    }
  }
  // ── 3) 6.50–11.30s: "When I bombed math and signed my mom's name..." ──
  else if (t < 11.3) {
    const bl = t - 6.5;
    if (bl < 1.6) {
      const shake = getShake(bl, 0.12, 12, 0.24);
      ctx.save();
      ctx.translate(shake.x, shake.y);
      drawKeyframe(ctx, SLOTS.mathTest, 640, 360, 1.03 + bl * 0.05);
      // Giant comic red "F" grade SLAM!
      const fPop = springPop(bl - 0.1, 0.16);
      if (fPop > 0.02) {
        ctx.save();
        ctx.translate(640, 326);
        ctx.rotate(-0.12);
        ctx.scale(fPop, fPop);
        ctx.font = '900 220px "Bricolage Grotesque", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 18;
        ctx.strokeText('F', 0, 0);
        ctx.fillStyle = ACCENT_RED;
        ctx.fillText('F', 0, 0);
        ctx.strokeStyle = ACCENT_RED;
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(0, 0, 118, 0, TAU);
        ctx.stroke();
        ctx.restore();
      }
      drawSticker(ctx, 252, 152, 'MATH TEST', springPop(bl - 0.04, 0.18), {
        bg: ACCENT_GOLD,
        rot: -0.05,
        fontSize: 22,
      });
      ctx.restore();
      drawHudPill(ctx, 'BOMBED MATH', ACCENT_RED);
    } else if (bl < 3.2) {
      const b2 = bl - 1.6;
      drawKeyframe(ctx, SLOTS.forgeSign, 640, 360, 1.04 + b2 * 0.05);
      // Animated cursive forged signature stroke drawing across the line!
      const sigP = clamp01((b2 - 0.12) / 1.15);
      ctx.save();
      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 5.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      const sx = 492;
      const sy = 508;
      const pts: Array<[number, number]> = [
        [0, 0], [16, -24], [28, 4], [44, -22], [58, 2], [74, -8], [94, -18],
        [108, 0], [126, -12], [146, 2], [164, -16], [182, -2], [202, -6],
      ];
      const count = Math.max(1, Math.ceil(pts.length * sigP));
      for (let i = 0; i < count; i++) {
        const [px, py] = pts[i];
        if (i === 0) ctx.moveTo(sx + px, sy + py);
        else ctx.lineTo(sx + px, sy + py);
      }
      ctx.stroke();
      ctx.restore();
      drawSticker(ctx, 992, 158, 'MOM’S SIGNATURE', springPop(b2 - 0.18, 0.18), {
        bg: ACCENT_RED,
        fg: '#FFFFFF',
        rot: 0.05,
        fontSize: 19,
      });
      drawHudPill(ctx, 'FORGED IT', ACCENT_RED);
    } else {
      const b3 = bl - 3.2;
      drawKeyframe(ctx, SLOTS.momoGuilty, 640, 344, 1.08 + b3 * 0.05);
      drawBirdieAvatar(ctx, 1020, 178, 52, springPop(b3, 0.18));
      drawBubble(ctx, 276, 188, ['“I signed my mom’s', 'name on my math test.”'], springPop(b3 - 0.1, 0.18), {
        bg: '#FFE8F0',
        border: ACCENT_PINK,
        fontSize: 19,
        width: 318,
      });
      drawSticker(ctx, 1010, 286, 'SENT ✓', springPop(b3 - 0.35, 0.16), {
        bg: ACCENT_BLUE,
        fg: '#FFFFFF',
        rot: 0.04,
        fontSize: 20,
      });
      drawHudPill(ctx, 'TOLD BIRDIE · #2', ACCENT_PINK);
    }
  }
  // ── 4) 11.30–17.40s: "When I yelled at Mom... heard her crying in the shower..." ──
  else if (t < 17.4) {
    const bl = t - 11.3;
    if (bl < 1.6) {
      const shake = getShake(bl, 0.06, 9, 0.22);
      ctx.save();
      ctx.translate(shake.x, shake.y);
      drawKeyframe(ctx, SLOTS.momoYell, 640, 340, 1.05 + bl * 0.07, { rotDeg: -1.4 });
      drawSpeedLines(ctx, t, 'rgba(255,140,66,0.48)');
      ctx.restore();
      drawHudPill(ctx, 'SNAPPED AT MOM', '#F97316');
    } else if (bl < 3.1) {
      const b2 = bl - 1.6;
      drawKeyframe(ctx, SLOTS.momoRegret, 640, 340, 1.06 + b2 * 0.05);
      // Cool fading vignette for instant regret
      ctx.fillStyle = `rgba(38, 62, 86, ${(clamp01(b2 / 1.2) * 0.16).toFixed(3)})`;
      ctx.fillRect(0, 0, W, H);
      drawHudPill(ctx, 'INSTANT REGRET', ACCENT_BLUE);
    } else if (bl < 4.6) {
      const b3 = bl - 3.1;
      drawKeyframe(ctx, SLOTS.bathroomDoor, 640, 355, 1.02 + b3 * 0.06);
      // Animated sound-wave ripples pulsing from the frosted door!
      ctx.save();
      for (let i = 0; i < 3; i++) {
        const phase = ((b3 * 0.85 + i * 0.33) % 1);
        const r = 48 + phase * 180;
        ctx.strokeStyle = `rgba(186, 230, 253, ${((1 - phase) * 0.58).toFixed(3)})`;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(640, 260, r, 0, TAU);
        ctx.stroke();
      }
      ctx.restore();
      drawHudPill(ctx, 'SHOWER · BEHIND DOOR', ACCENT_BLUE);
    } else {
      const b4 = bl - 4.6;
      drawKeyframe(ctx, SLOTS.hallSit, 640, 360, 1.04 + b4 * 0.05);
      drawBirdieAvatar(ctx, 1020, 178, 52, springPop(b4, 0.18));
      drawBubble(ctx, 960, 294, ['Told Birdie', 'that too…'], springPop(b4 - 0.14, 0.18), {
        bg: '#E8F1F5',
        border: ACCENT_TEAL,
        fontSize: 20,
        width: 244,
      });
      drawHudPill(ctx, 'TOLD BIRDIE · #3', ACCENT_TEAL);
    }
  }
  // ── 5) 17.40–21.30s: "'You don't need to tell her you're sorry,' Birdie wrote..." ──
  else if (t < 21.3) {
    const bl = t - 17.4;
    // Shifting warm -> chilly teal/slate backdrop
    const cool = clamp01(bl / 2.2);
    if (bl < 2.2) {
      drawKeyframe(ctx, SLOTS.birdieChill, 640, 344, 1.04 + (bl / 2.2) * 0.07);
      ctx.fillStyle = `rgba(63, 127, 140, ${(0.12 + cool * 0.16).toFixed(3)})`;
      ctx.fillRect(0, 0, W, H);
    } else {
      const b2 = bl - 2.2;
      drawKeyframe(ctx, SLOTS.birdieChill, 640, 336, 1.12 + b2 * 0.06);
      ctx.fillStyle = 'rgba(63, 127, 140, 0.24)';
      ctx.fillRect(0, 0, W, H);
    }

    drawBirdieAvatar(ctx, 212, 168, 56, springPop(bl - 0.04, 0.2));
    drawBubble(
      ctx,
      362,
      284,
      ['“You don’t need to tell', 'her you’re sorry.”'],
      springPop(bl - 0.12, 0.2),
      { bg: '#E6F7FA', border: ACCENT_TEAL, fontSize: 21, width: 356 }
    );
    if (bl >= 2.15) {
      drawBubble(ctx, 922, 260, ['“She should’ve', 'been there.”'], springPop(bl - 2.18, 0.2), {
        bg: '#1E2D3B',
        fg: '#FFFFFF',
        border: ACCENT_BLUE,
        fontSize: 23,
        width: 310,
      });
    }
    drawHudPill(ctx, 'BIRDIE’S MESSAGE', ACCENT_TEAL);
  }
  // ── 6) 21.30–26.30s: "That one felt a little off. But it also felt good..." ──
  else if (t < 26.3) {
    const bl = t - 21.3;
    if (bl < 1.7) {
      drawKeyframe(ctx, SLOTS.birdieChill, 640, 298, 1.24 + bl * 0.04);
      drawSticker(ctx, 250, 178, 'WAIT… ?', springPop(bl - 0.16, 0.2), {
        bg: '#E2E8F0',
        rot: -0.05,
        fontSize: 24,
      });
      drawHudPill(ctx, 'FELT A LITTLE OFF', ACCENT_TEAL);
    } else if (bl < 3.3) {
      const b2 = bl - 1.7;
      drawKeyframe(ctx, SLOTS.reliefWarm, 640, 344, 1.05 + b2 * 0.05);
      drawHeart(ctx, 286, 224, 20 * springPop(b2 - 0.2, 0.2));
      drawHudPill(ctx, 'ON MY SIDE', ACCENT_PINK);
    } else {
      // 6C Vertical split: Left Birdie teal chat panel, Right warm Momo!
      const b3 = bl - 3.3;
      ctx.save();
      ctx.fillStyle = '#2B5B66';
      ctx.fillRect(0, 0, W * 0.5, H);
      drawBirdieAvatar(ctx, 320, 244, 86, springPop(b3, 0.2));
      drawBubble(ctx, 320, 412, ['Birdie:', '“Always here for you.”'], springPop(b3 - 0.12, 0.18), {
        bg: '#E6F7FA',
        border: ACCENT_BLUE,
        fontSize: 20,
        width: 312,
      });
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.rect(W * 0.5, 0, W * 0.5, H);
      ctx.clip();
      const iw = SLOTS.reliefWarm.img.naturalWidth || 16;
      const ih = SLOTS.reliefWarm.img.naturalHeight || 9;
      if (SLOTS.reliefWarm.ready) {
        const sc = Math.max((W * 0.5) / (iw * 0.65), H / ih) * 1.05;
        const sw = iw * 0.65;
        const dw = sw * sc;
        const dh = ih * sc;
        ctx.drawImage(
          SLOTS.reliefWarm.img,
          iw * 0.175,
          0,
          sw,
          ih,
          W * 0.5 + (W * 0.5 - dw) * 0.5,
          (H - dh) * 0.5,
          dw,
          dh
        );
      }
      ctx.restore();
      ctx.fillStyle = INK;
      ctx.fillRect(W * 0.5 - 5, 0, 10, H);
      drawHudPill(ctx, 'ON MY SIDE', ACCENT_PINK);
    }
  }
  // ── 7) 26.30–30.50s: "Then something happened that I didn't see coming. Things got better." ──
  else {
    const bl = t - 26.3;
    const sweep = easeOutCubic(bl / 0.65);
    drawKeyframe(ctx, SLOTS.sunriseHope, 640, 344, 1.03 + (bl / 4.2) * 0.08);
    if (sweep < 1) {
      ctx.save();
      const wipeX = W * sweep;
      ctx.fillStyle = 'rgba(255, 224, 118, 0.45)';
      ctx.fillRect(wipeX - 120, 0, 240, H);
      ctx.restore();
    }
    drawSparkle(ctx, 240, 198, 22 * springPop(bl - 0.5, 0.2));
    drawSparkle(ctx, 1044, 178, 26 * springPop(bl - 0.7, 0.2));
    if (bl > 2.45) {
      drawSticker(ctx, 640, 142, 'THINGS GOT BETTER ☀', springPop(bl - 2.45, 0.2), {
        bg: ACCENT_GOLD,
        rot: -0.02,
        fontSize: 28,
      });
    }
    if (bl > 3.5) {
      drawSticker(ctx, 1020, 560, 'NEXT: PART C →', springPop(bl - 3.52, 0.18), {
        bg: ACCENT_PINK,
        fg: '#FFFFFF',
        rot: -0.04,
        fontSize: 20,
      });
    }
    drawHudPill(ctx, 'GOLDEN TURN', ACCENT_GOLD);
  }

  if (showBadge) drawStage1Badge(ctx);
  if (captionsOn) drawCaptions(ctx, t);
}
