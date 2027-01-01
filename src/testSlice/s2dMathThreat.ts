// STAGE 2 — Pure Bold-Outlined Loud House / @DearKennedi 2D Vector + Real Rigged Puppets:
// Section 2, Part D — "Birdie's Guilt-Trip & The Math Test Threat"
// Exact segment: 82.40–110.10s of Ms_Cole_audio_4_1dc1df37.wav (27.70s local)
//
// Zero raster images! Reuses exact Part C living room couch world (drawCouchWorld) for
// Beat 1 & Beat 3B continuity (Mom ALWAYS seated left, Momo right — camera moves, nobody vanishes!),
// plus bold-black-outlined (#141118) vector cutaways:
//   - @DearKennedi-style full-screen striped chat app UI (typing dots vanish in dead silence!)
//   - Locked side-by-side couch two-shot (Mom left, Momo right — never opposite!)
//   - Momo twilight-lavender & slate-blue bedroom desk with real Momo puppet ('sage-cream')
//   - Wide desk notification storm with flipping calendar & buzzing pink phone
//   - Gripping sage-cuff hands + incoming video-call popup
//   - Maplewood High twilight exterior + pulsing radar location pin
//   - Sleek Birdie glasses-glint card (radial slate/lavender + golden rim halo)
//   - Spotlighted forged math test flash (red F- stamp + dashed signature box)
//
// 60fps mobile-safe: zero live ctx.filter, zero shadowBlur, zero saturation blend modes.

import { drawClaudePuppet } from './claudePuppets';
import { COUCH_MOMO_X, drawCouchWorld } from './s2cNoodlesMovieNight';
import { S2D_CAPTIONS, S2D_DURATION } from './s2dAnimatic';
import { SLICE_H, SLICE_W } from './timeline';

const W = SLICE_W;
const H = SLICE_H;
const INK = '#141118';
const TAU = Math.PI * 2;

const MOMO_SKIN = '#F2B083';
const MOMO_INK = '#3A1D28';
const MOMO_SAGE = '#8FBF9F';
const MOMO_SAGE_SHADE = '#6C9E7D';

const ACCENT_GOLD = '#FFD23F';
const ACCENT_PINK = '#FF5C8D';
const ACCENT_TEAL = '#3F7F8C';
const ACCENT_BLUE = '#38BDF8';
const ACCENT_LAVENDER = '#A78BFA';
const ACCENT_RED = '#EF4444';
const ACCENT_GREEN = '#22C55E';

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

function blinkAt(t: number, period = 3.2, offset = 0): number {
  const m = (t + offset) % period;
  if (m > period - 0.14) {
    const p = (m - (period - 0.14)) / 0.14;
    return Math.sin(p * Math.PI);
  }
  return 0;
}

function getShake(local: number, trigger: number, amp = 7, dur = 0.2): { x: number; y: number } {
  const dt = local - trigger;
  if (dt < 0 || dt > dur) return { x: 0, y: 0 };
  const decay = 1 - dt / dur;
  return { x: Math.sin(dt * 215) * amp * decay, y: Math.cos(dt * 245) * amp * 0.65 * decay };
}

function applyCamera(
  ctx: CanvasRenderingContext2D,
  focusX: number,
  focusY: number,
  zoom: number,
  opts: { rotDeg?: number; shakeX?: number; shakeY?: number } = {}
) {
  const { rotDeg = 0, shakeX = 0, shakeY = 0 } = opts;
  const rotMargin = Math.abs(rotDeg) > 0.05 ? 1.12 : 1.0;
  const shakeMargin = Math.max(Math.abs(shakeX), Math.abs(shakeY));
  const minZ = Math.max(rotMargin, 1 + (shakeMargin * 2 + 10) / W);
  const z = Math.max(minZ, zoom);
  ctx.translate(W * 0.5 + shakeX, H * 0.5 + shakeY);
  if (rotDeg) ctx.rotate((rotDeg * Math.PI) / 180);
  const maxOx = Math.max(0, ((W * z - W) * 0.5) / z);
  const maxOy = Math.max(0, ((H * z - H) * 0.5) / z);
  const fx = W * 0.5 + Math.max(-maxOx, Math.min(maxOx, focusX - W * 0.5));
  const fy = H * 0.5 + Math.max(-maxOy, Math.min(maxOy, focusY - H * 0.5));
  ctx.scale(z, z);
  ctx.translate(-fx, -fy);
}

function withPuppetSpace(
  ctx: CanvasRenderingContext2D,
  cx: number,
  footY: number,
  scale: number,
  footLocalY: number,
  draw: () => void
) {
  ctx.save();
  ctx.translate(cx, footY);
  ctx.scale(scale, scale);
  ctx.translate(-378, -footLocalY);
  draw();
  ctx.restore();
}

function drawTaperedArm(
  ctx: CanvasRenderingContext2D,
  pts: [number, number, number, number, number, number],
  w0: number,
  w1: number,
  fill: string,
  ink: string,
  shade?: string
) {
  const [x0, y0, x1, y1, x2, y2] = pts;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo(x1, y1, x2, y2);
  ctx.strokeStyle = ink;
  ctx.lineWidth = w0 + 13;
  ctx.stroke();

  ctx.strokeStyle = fill;
  ctx.lineWidth = (w0 + w1) * 0.5;
  ctx.stroke();

  if (shade) {
    ctx.beginPath();
    ctx.moveTo(x0 + 4, y0 + 5);
    ctx.quadraticCurveTo(x1 + 3, y1 + 5, x2 + 2, y2 + 4);
    ctx.strokeStyle = shade;
    ctx.lineWidth = w1 * 0.28;
    ctx.stroke();
  }
  ctx.restore();
}

function drawRoundedHand(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  fill: string,
  ink: string,
  rot = 0
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = fill;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 1.15, r * 0.92, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawPinkPhoneBack(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  w: number,
  h: number,
  rotDeg = 0,
  buzz = 0
) {
  ctx.save();
  ctx.translate(cx + buzz, cy);
  if (rotDeg) ctx.rotate((rotDeg * Math.PI) / 180);
  ctx.fillStyle = '#E89AB2';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.roundRect(-w / 2, -h / 2, w, h, w * 0.18);
  ctx.fill();
  ctx.stroke();

  // Matte sheen strip
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.beginPath();
  ctx.roundRect(-w * 0.42, -h * 0.44, w * 0.18, h * 0.86, 8);
  ctx.fill();

  // Dual camera bump (NO logo!)
  const bw = w * 0.42;
  const bh = h * 0.28;
  ctx.fillStyle = '#C97590';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(-w * 0.4, -h * 0.42, bw, bh, 12);
  ctx.fill();
  ctx.stroke();

  for (const ly of [-h * 0.34, -h * 0.22]) {
    ctx.fillStyle = '#2A2333';
    ctx.beginPath();
    ctx.arc(-w * 0.25, ly, w * 0.085, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#7DD3FC';
    ctx.beginPath();
    ctx.arc(-w * 0.275, ly - 3, w * 0.025, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = '#FFF5D6';
  ctx.beginPath();
  ctx.arc(-w * 0.08, -h * 0.28, w * 0.036, 0, TAU);
  ctx.fill();
  ctx.stroke();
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

// ── 2) Bold-outlined Vibrant Loud House Bedroom Desk World (twilight lavender -> slate blue!) ──
function drawBedroomBg(ctx: CanvasRenderingContext2D, mood: 'lavender' | 'slate', t: number) {
  const wallTop = mood === 'slate' ? '#4C5A82' : '#9B8DC2';
  const wallLow = mood === 'slate' ? '#6D7AA0' : '#B9AADA';
  const wainscot = mood === 'slate' ? '#D6DFEB' : '#F3EAF8';
  const skyTop = mood === 'slate' ? '#1E2A4A' : '#3C3566';
  const skyLow = mood === 'slate' ? '#364A75' : '#6A5B9A';

  ctx.fillStyle = wallTop;
  ctx.fillRect(0, 0, W, 430);
  ctx.fillStyle = wallLow;
  ctx.fillRect(0, 260, W, 170);

  // Side perspective lines for cozy Loud House room depth
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(0, 62);
  ctx.lineTo(188, 92);
  ctx.lineTo(188, 424);
  ctx.lineTo(0, 476);
  ctx.moveTo(W, 62);
  ctx.lineTo(1088, 92);
  ctx.lineTo(1088, 424);
  ctx.lineTo(W, 476);
  ctx.stroke();

  // White wainscoting
  ctx.fillStyle = wainscot;
  ctx.fillRect(188, 424, 900, 160);
  ctx.strokeRect(188, 424, 900, 160);
  ctx.strokeStyle = mood === 'slate' ? '#9EB0CC' : '#D5C5E6';
  ctx.lineWidth = 3;
  for (let x = 228; x < 1088; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 430);
    ctx.lineTo(x, 580);
    ctx.stroke();
  }

  // Hardwood floor
  ctx.fillStyle = mood === 'slate' ? '#6F5044' : '#8D6149';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.fillRect(0, 580, W, H - 580);
  ctx.beginPath();
  ctx.moveTo(0, 580);
  ctx.lineTo(W, 580);
  ctx.stroke();

  // Corkboard + varied framed art sketches behind desk
  const drawSketchFrame = (x: number, y: number, w: number, h: number, bg: string, strokeCol: string) => {
    ctx.fillStyle = '#8C5B3E';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.fillRect(x - 6, y - 6, w + 12, h + 12);
    ctx.strokeRect(x - 6, y - 6, w + 12, h + 12);
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, w, h);
    ctx.strokeRect(x, y, w, h);
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x + w * 0.5, y + h * 0.36, w * 0.22, 0, TAU);
    ctx.moveTo(x + w * 0.25, y + h * 0.85);
    ctx.quadraticCurveTo(x + w * 0.5, y + h * 0.54, x + w * 0.75, y + h * 0.85);
    ctx.stroke();
  };
  drawSketchFrame(238, 174, 86, 114, '#F9E8F0', '#9D174D');
  drawSketchFrame(356, 200, 74, 98, '#E0F2FE', '#0369A1');

  ctx.fillStyle = '#B8845A';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.fillRect(460, 172, 260, 126);
  ctx.strokeRect(460, 172, 260, 126);
  ctx.fillStyle = '#FFF8DC';
  ctx.fillRect(486, 196, 62, 72);
  ctx.strokeRect(486, 196, 62, 72);
  ctx.fillStyle = '#FBCFE8';
  ctx.fillRect(622, 204, 68, 58);
  ctx.strokeRect(622, 204, 68, 58);

  // Right grid-mullion window + night sky + curtains
  ctx.fillStyle = skyTop;
  ctx.fillRect(1110, 108, 150, 290);
  ctx.fillStyle = skyLow;
  ctx.fillRect(1110, 250, 150, 148);
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.beginPath();
  ctx.moveTo(1124, 108);
  ctx.lineTo(1152, 108);
  ctx.lineTo(1116, 398);
  ctx.lineTo(1110, 398);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.strokeRect(1110, 108, 150, 290);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(1180, 108, 10, 290);
  ctx.fillRect(1110, 246, 150, 10);
  ctx.strokeRect(1180, 108, 10, 290);
  ctx.strokeRect(1110, 246, 150, 10);

  // Curtain drape
  ctx.fillStyle = mood === 'slate' ? '#8B799B' : '#CE9CAE';
  ctx.beginPath();
  ctx.roundRect(1068, 92, 54, 344, 12);
  ctx.fill();
  ctx.stroke();

  // Twinkling fairy string lights draping across top wall!
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(202, 118);
  ctx.quadraticCurveTo(420, 168, 640, 116);
  ctx.quadraticCurveTo(850, 168, 1068, 116);
  ctx.stroke();
  for (let i = 0; i <= 10; i++) {
    const u = i / 10;
    const lx = 202 + u * 866;
    const ly = 118 + Math.sin(u * Math.PI * 2) * 28;
    const glow = 0.72 + Math.sin(t * 2.4 + i) * 0.28;
    ctx.fillStyle = `rgba(255, 224, 130, ${glow * 0.45})`;
    ctx.beginPath();
    ctx.arc(lx, ly + 8, 16, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#FFF3B0';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(lx, ly + 8, 5.5, 0, TAU);
    ctx.fill();
    ctx.stroke();
  }

  // Desk lamp right side casting warm golden amber glow cone!
  ctx.fillStyle = 'rgba(255, 206, 112, 0.24)';
  ctx.beginPath();
  ctx.moveTo(886, 250);
  ctx.lineTo(740, 444);
  ctx.lineTo(1038, 444);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#C97B4A';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(958, 424);
  ctx.lineTo(988, 286);
  ctx.lineTo(918, 232);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(898, 240, 32, Math.PI * 0.15, Math.PI * 1.15);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFF7C2';
  ctx.beginPath();
  ctx.arc(886, 256, 12, 0, TAU);
  ctx.fill();

  // Warm wooden desk top (drawn behind Momo if seated? No — drawn AFTER Momo legs so desk sits at lower ribs!)
}

function drawBedroomDeskForeground(ctx: CanvasRenderingContext2D, mood: 'lavender' | 'slate') {
  // Potted plant left corner
  ctx.fillStyle = '#C9744F';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.moveTo(294, 428);
  ctx.lineTo(356, 428);
  ctx.lineTo(346, 366);
  ctx.lineTo(304, 366);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#5B9A68';
  for (const ang of [-0.65, -0.22, 0.25, 0.68]) {
    ctx.save();
    ctx.translate(325, 360);
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.ellipse(0, -28, 12, 32, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Desk top & legs
  ctx.fillStyle = mood === 'slate' ? '#8E5F3E' : '#B87B4E';
  ctx.fillRect(198, 426, 884, 32);
  ctx.strokeRect(198, 426, 884, 32);
  ctx.fillStyle = mood === 'slate' ? '#704930' : '#96613D';
  ctx.fillRect(228, 458, 36, 260);
  ctx.strokeRect(228, 458, 36, 260);
  ctx.fillRect(880, 458, 174, 260);
  ctx.strokeRect(880, 458, 174, 260);

  // Pencil cup on desk right
  ctx.fillStyle = '#F5E7D3';
  ctx.fillRect(820, 366, 48, 60);
  ctx.strokeRect(820, 366, 48, 60);
  for (const [px, col] of [
    [830, '#FFD23F'],
    [844, '#38BDF8'],
    [856, '#FF5C8D'],
  ] as const) {
    ctx.fillStyle = col;
    ctx.fillRect(px - 4, 338, 8, 30);
    ctx.strokeRect(px - 4, 338, 8, 30);
  }
}

export function drawBedroomMomoWorld(
  ctx: CanvasRenderingContext2D,
  t: number,
  opts: {
    mood: 'lavender' | 'slate';
    expr: 'worried' | 'shock' | 'grimace';
    mouth?: 'sweet' | 'open' | 'shock' | 'worried' | 'uneasy' | 'grimace';
    lookX?: number;
    lookY?: number;
    headTilt?: number;
    phone?: 'hold' | 'low' | 'typing';
    blink?: number;
    sweat?: number;
    rimLight?: boolean;
  }
) {
  const {
    mood,
    expr,
    mouth,
    lookX = 0,
    lookY = 2.5,
    headTilt = 0,
    phone = 'hold',
    blink = 0,
    sweat = 0,
    rimLight = true,
  } = opts;

  drawBedroomBg(ctx, mood, t);
  drawBedroomDeskForeground(ctx, mood);

  const MOMO_X = 640;
  const MOMO_FOOT_Y = 786;
  const MOMO_SCALE = 0.56;

  // Warm rim glow halo behind Momo (keeps healthy peach skin vibrant against lavender/slate!)
  if (rimLight) {
    ctx.save();
    ctx.fillStyle = 'rgba(255, 198, 120, 0.24)';
    ctx.beginPath();
    ctx.ellipse(MOMO_X, 340, 210, 250, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  // Real Momo puppet in EXACT sage-green ribbed long-sleeve + cream trousers!
  drawClaudePuppet(ctx, 'momo', MOMO_X, MOMO_FOOT_Y, {
    facing: 'front',
    momoOutfit: 'sage-cream',
    expr,
    mouth,
    lookX,
    lookY,
    headTiltDeg: headTilt,
    hideLeftArm: true,
    hideRightArm: true,
    blink,
    scale: MOMO_SCALE,
    time: t,
  });

  // Custom sage-green ribbed sleeves holding plain matte pink phone BACK!
  const tap = phone === 'typing' ? Math.sin(t * 24) * 3 : 0;
  const pyOff = phone === 'low' ? 38 : 0;
  withPuppetSpace(ctx, MOMO_X, MOMO_FOOT_Y, MOMO_SCALE, 1300, () => {
    drawTaperedArm(ctx, [300, 494, 232, 588, 326, 616 + pyOff + tap], 48, 40, MOMO_SAGE, MOMO_INK, MOMO_SAGE_SHADE);
    drawTaperedArm(ctx, [462, 494, 526, 588, 434, 616 + pyOff - tap], 48, 40, MOMO_SAGE, MOMO_INK, MOMO_SAGE_SHADE);
    drawPinkPhoneBack(ctx, 380, 584 + pyOff, 108, 190, phone === 'typing' ? -2 : 0);
    drawRoundedHand(ctx, 320, 608 + pyOff + tap, 24, MOMO_SKIN, MOMO_INK, -0.15);
    drawRoundedHand(ctx, 440, 608 + pyOff - tap, 24, MOMO_SKIN, MOMO_INK, 0.15);
  });

  if (sweat > 0) {
    drawSweatDrop(ctx, 742, 232 + sweat * 20, Math.min(1, sweat * 4));
  }
}

// ── 3) Beat 4: Wide Dynamic Bedroom Desk + Buzzing Phone + Notif Storm ──
function drawDeskWideBuzz(ctx: CanvasRenderingContext2D, t: number, bl: number) {
  drawBedroomBg(ctx, 'lavender', t);
  drawBedroomDeskForeground(ctx, 'lavender');

  // Sketchbook on desk
  ctx.fillStyle = '#FFFDF7';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(408, 412, 168, 22, 6);
  ctx.fill();
  ctx.stroke();

  // Giant foreground angled vibrating pink phone table perspective
  ctx.fillStyle = '#B87B4E';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, 520);
  ctx.lineTo(W, 520);
  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  const buzz = Math.sin(t * 72) * 5;
  ctx.save();
  ctx.translate(640 + buzz, 578);
  ctx.rotate(-0.08);
  // Soft pink screen glow ring
  ctx.fillStyle = 'rgba(255, 110, 165, 0.34)';
  ctx.beginPath();
  ctx.ellipse(0, 8, 178, 56, 0, 0, TAU);
  ctx.fill();
  // Phone slab
  ctx.fillStyle = '#E89AB2';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(-130, -34, 260, 68, 18);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFE4EE';
  ctx.beginPath();
  ctx.roundRect(-108, -22, 216, 44, 12);
  ctx.fill();
  ctx.stroke();
  // Cartoon vibration lines
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  for (const sx of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sx * 146, -24);
    ctx.quadraticCurveTo(sx * 162, 0, sx * 146, 24);
    ctx.moveTo(sx * 164, -18);
    ctx.quadraticCurveTo(sx * 178, 0, sx * 164, 18);
    ctx.stroke();
  }
  ctx.restore();

  // Notification storm banners!
  drawNotifCard(ctx, 560, 464, 'BIRDIE · NOW', 'Hey? You awake??', springPop(bl - 0.15, 0.18), -0.05);
  drawNotifCard(ctx, 646, 386, 'BIRDIE · 2M AGO', 'Where did you go?', springPop(bl - 0.55, 0.18), 0.04);
  drawNotifCard(ctx, 738, 308, 'BIRDIE · 1M AGO', 'Answer me please', springPop(bl - 0.98, 0.18), -0.03);
  drawNotifCard(ctx, 594, 232, 'BIRDIE · NOW', 'Turn your phone on!', springPop(bl - 1.4, 0.18), 0.06);

  drawCalendarFlip(ctx, 180, 212, bl / 2.3, springPop(bl - 0.06, 0.2));
  const count = Math.min(68, 1 + Math.floor((bl / 2.3) * 67));
  drawSticker(ctx, 1054, 182, `${count} MESSAGES`, springPop(bl - 0.12, 0.18), {
    bg: ACCENT_RED,
    fg: '#FFFFFF',
    rot: 0.05,
    fontSize: 22,
  });
}

// ── 4) Beat 5B: Vector Tight Gripping Hands Insert + Vibrating Pink Phone Back ──
function drawGrippingHandsInsert(ctx: CanvasRenderingContext2D, t: number) {
  // Twilight bokeh backdrop
  ctx.fillStyle = '#4B4470';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#6D6298';
  ctx.beginPath();
  ctx.arc(240, 420, 260, 0, TAU);
  ctx.fill();
  for (const [bx, by, br, col] of [
    [210, 320, 82, 'rgba(255, 200, 112, 0.35)'],
    [320, 460, 32, 'rgba(255, 230, 150, 0.48)'],
    [980, 140, 18, 'rgba(255, 232, 160, 0.65)'],
    [1100, 110, 24, 'rgba(255, 232, 160, 0.65)'],
    [820, 190, 14, 'rgba(255, 232, 160, 0.55)'],
  ] as const) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, TAU);
    ctx.fill();
  }

  const vib = Math.sin(t * 68) * 4;
  ctx.save();
  ctx.translate(490 + vib, 376 + vib * 0.5);
  ctx.rotate(-0.22);

  // Cyan screen light spill
  ctx.fillStyle = 'rgba(130, 224, 255, 0.32)';
  ctx.beginPath();
  ctx.ellipse(30, -140, 200, 120, 0, 0, TAU);
  ctx.fill();

  drawPinkPhoneBack(ctx, 0, -20, 250, 460, 0);

  // Cartoon vibration lines
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5.5;
  ctx.lineCap = 'round';
  for (const sx of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sx * 150, -180);
    ctx.quadraticCurveTo(sx * 172, -100, sx * 150, -20);
    ctx.moveTo(sx * 174, -155);
    ctx.quadraticCurveTo(sx * 194, -100, sx * 174, -45);
    ctx.stroke();
  }

  // Gripping fingers (left behind edge, right fingers wrapping front)
  ctx.fillStyle = MOMO_SKIN;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  ctx.roundRect(-130, 56, 78, 52, 22);
  ctx.fill();
  ctx.stroke();

  // Right sage-green ribbed sleeve entering from bottom-right off-screen!
  ctx.fillStyle = MOMO_SAGE;
  ctx.beginPath();
  ctx.moveTo(220, 160);
  ctx.lineTo(860, 320);
  ctx.lineTo(860, 520);
  ctx.lineTo(180, 300);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Right hand palm + fingers gripping tight
  ctx.fillStyle = MOMO_SKIN;
  ctx.beginPath();
  ctx.roundRect(-36, 48, 250, 160, 64);
  ctx.fill();
  ctx.stroke();
  for (const fy of [62, 108, 152]) {
    ctx.beginPath();
    ctx.roundRect(-84, fy, 118, 42, 20);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

// ── 5) Beat 6: Vibrant Bold-Outlined Vector Maplewood High Exterior ──
function drawMaplewoodHighBg(ctx: CanvasRenderingContext2D) {
  // Twilight lavender/peach gradient sky
  const sky = ctx.createLinearGradient(0, 0, 0, 420);
  sky.addColorStop(0, '#5B5F9E');
  sky.addColorStop(0.55, '#9F86C0');
  sky.addColorStop(1, '#F7B27A');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 440);

  // Soft stylized clouds
  ctx.fillStyle = 'rgba(255, 220, 198, 0.55)';
  ctx.beginPath();
  ctx.ellipse(220, 165, 110, 26, 0, 0, TAU);
  ctx.ellipse(1040, 110, 140, 30, 0, 0, TAU);
  ctx.fill();

  // Lawn + walkway + parking edge
  ctx.fillStyle = '#6FA658';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.fillRect(0, 430, W, H - 430);
  ctx.fillStyle = '#D5CFC6';
  ctx.beginPath();
  ctx.moveTo(742, 430);
  ctx.lineTo(898, 430);
  ctx.lineTo(980, H);
  ctx.lineTo(540, H);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Asphalt edge left
  ctx.fillStyle = '#4B505E';
  ctx.beginPath();
  ctx.moveTo(0, 480);
  ctx.lineTo(390, 480);
  ctx.lineTo(220, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Brick school main body
  ctx.fillStyle = '#BD6649';
  ctx.fillRect(280, 210, 770, 260);
  ctx.strokeRect(280, 210, 770, 260);

  // Center clock tower
  ctx.fillStyle = '#A8563B';
  ctx.fillRect(674, 112, 232, 360);
  ctx.strokeRect(674, 112, 232, 360);
  // Roof peak
  ctx.fillStyle = '#3B4258';
  ctx.beginPath();
  ctx.moveTo(654, 112);
  ctx.lineTo(790, 24);
  ctx.lineTo(926, 112);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Clock face
  ctx.fillStyle = '#FFF7EB';
  ctx.beginPath();
  ctx.arc(790, 146, 36, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(790, 146);
  ctx.lineTo(790, 124);
  ctx.moveTo(790, 146);
  ctx.lineTo(810, 152);
  ctx.stroke();

  // Warm glowing amber hallway windows
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 10; col++) {
      const wx = 310 + col * 72;
      if (wx > 666 && wx < 900 && row === 1) continue;
      const wy = 246 + row * 94;
      ctx.fillStyle = '#FFE082';
      ctx.fillRect(wx, wy, 42, 62);
      ctx.strokeRect(wx, wy, 42, 62);
      ctx.beginPath();
      ctx.moveTo(wx, wy + 30);
      ctx.lineTo(wx + 42, wy + 30);
      ctx.stroke();
    }
  }

  // Blank sign plaque + double entry doors
  ctx.fillStyle = '#EFE5D1';
  ctx.fillRect(708, 294, 164, 40);
  ctx.strokeRect(708, 294, 164, 40);
  ctx.fillStyle = '#FFE082';
  ctx.fillRect(728, 356, 124, 114);
  ctx.strokeRect(728, 356, 124, 114);
  ctx.beginPath();
  ctx.moveTo(790, 356);
  ctx.lineTo(790, 470);
  ctx.stroke();

  // Flagpole
  ctx.fillStyle = '#CBD5E1';
  ctx.fillRect(492, 164, 10, 306);
  ctx.strokeRect(492, 164, 10, 306);
  ctx.fillStyle = '#9CA3AF';
  ctx.fillRect(502, 174, 82, 54);
  ctx.strokeRect(502, 174, 82, 54);

  // Cute parked cars left
  for (const [cx, cy, col] of [
    [60, 456, '#4B74B8'],
    [156, 466, '#DC5B50'],
    [252, 478, '#5E9A5A'],
  ] as const) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.roundRect(cx, cy, 86, 56, 14);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#B8E0F8';
    ctx.fillRect(cx + 12, cy + 10, 62, 18);
    ctx.strokeRect(cx + 12, cy + 10, 62, 18);
  }
}

// ── 6) Beat 9: Sleek Stylized Birdie Glasses-Glint Reveal Card ──
function drawBirdieGlintScene(ctx: CanvasRenderingContext2D, bl: number) {
  // Radial slate-blue & lavender striped backdrop
  ctx.fillStyle = '#3B486B';
  ctx.fillRect(0, 0, W, H);
  ctx.save();
  ctx.translate(640, 360);
  ctx.fillStyle = '#736599';
  for (let i = 0; i < 16; i++) {
    const a0 = (i / 16) * TAU;
    const a1 = a0 + TAU / 32;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 960, a0, a1);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Wooden perch branch
  ctx.fillStyle = '#9E683B';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(280, 680);
  ctx.quadraticCurveTo(660, 560, 1080, 610);
  ctx.lineTo(1080, 646);
  ctx.quadraticCurveTo(660, 600, 280, 720);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Golden rim glow halo behind Birdie!
  ctx.save();
  ctx.translate(640, 384);
  ctx.rotate(-0.06);
  ctx.fillStyle = 'rgba(255, 200, 102, 0.42)';
  ctx.beginPath();
  ctx.ellipse(0, -10, 232, 232, 0, 0, TAU);
  ctx.fill();

  // Tail feathers
  ctx.fillStyle = '#3A79C2';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(154, 16);
  ctx.lineTo(318, -120);
  ctx.lineTo(294, -18);
  ctx.lineTo(334, -2);
  ctx.lineTo(240, 118);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Feet
  ctx.fillStyle = '#4E5872';
  for (const fx of [-62, 68]) {
    ctx.fillRect(fx, 150, 18, 66);
    ctx.strokeRect(fx, 150, 18, 66);
  }

  // Round plump blue songbird body + tuft
  ctx.fillStyle = '#4389D4';
  ctx.beginPath();
  ctx.arc(0, -8, 198, 0, TAU);
  ctx.fill();
  ctx.stroke();
  // Head tuft
  ctx.beginPath();
  ctx.moveTo(-24, -196);
  ctx.lineTo(-42, -264);
  ctx.lineTo(12, -214);
  ctx.lineTo(22, -260);
  ctx.lineTo(54, -194);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Belly
  ctx.fillStyle = '#7FB7E8';
  ctx.beginPath();
  ctx.ellipse(0, 74, 128, 110, 0, 0, TAU);
  ctx.fill();
  // Wing
  ctx.fillStyle = '#3A79C2';
  ctx.beginPath();
  ctx.ellipse(140, 44, 68, 92, -0.3, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Large iconic round black-rimmed glasses + sly narrowed eyes!
  for (const gx of [-84, 72]) {
    ctx.fillStyle = '#DCEBF9';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(gx, -18, 86, 0, TAU);
    ctx.fill();
    ctx.stroke();

    // Sly narrowed eye
    ctx.fillStyle = '#FFFFFF';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(gx + 6, -12, 34, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(gx + 14, -12, 16, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#4389D4';
    ctx.fillRect(gx - 32, -52, 76, 26);

    // Animated diagonal glossy white glasses glint!
    const slashX = gx - 90 + clamp01((bl - 0.1) / 0.65) * 190;
    ctx.save();
    ctx.beginPath();
    ctx.arc(gx, -18, 78, 0, TAU);
    ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,0.78)';
    ctx.beginPath();
    ctx.moveTo(slashX, -110);
    ctx.lineTo(slashX + 36, -110);
    ctx.lineTo(slashX - 24, 90);
    ctx.lineTo(slashX - 60, 90);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  // Glasses bridge
  ctx.fillStyle = INK;
  ctx.fillRect(-16, -24, 24, 14);

  // Sly beak smirk
  ctx.fillStyle = '#6B728E';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(-26, 24);
  ctx.quadraticCurveTo(4, 10, 34, 34);
  ctx.quadraticCurveTo(-4, 78, -26, 24);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

// ── 7) Beat 10A: Spotlighted Forged Math Test Flash ──
function drawMathTestFlashScene(ctx: CanvasRenderingContext2D, bl: number) {
  // Deep slate shadowed desk corners
  ctx.fillStyle = '#2B3A4E';
  ctx.fillRect(0, 0, W, H);

  // Warm golden spotlight oval cone from desk lamp!
  ctx.fillStyle = '#C98A3E';
  ctx.beginPath();
  ctx.ellipse(640, 376, 540, 340, 0, 0, TAU);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 224, 130, 0.24)';
  ctx.beginPath();
  ctx.moveTo(420, 0);
  ctx.lineTo(900, 0);
  ctx.lineTo(1180, 420);
  ctx.lineTo(100, 420);
  ctx.closePath();
  ctx.fill();

  // Tilted white lined exam sheet
  ctx.save();
  ctx.translate(640, 370);
  ctx.rotate(0.08);
  ctx.fillStyle = 'rgba(0,0,0,0.34)';
  ctx.fillRect(-260 + 12, -250 + 14, 520, 500);
  ctx.fillStyle = '#FFFDF7';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.fillRect(-260, -250, 520, 500);
  ctx.strokeRect(-260, -250, 520, 500);

  // Exam lines
  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 4;
  for (let i = 0; i < 8; i++) {
    const ly = -120 + i * 44;
    ctx.beginPath();
    ctx.moveTo(-210, ly);
    ctx.lineTo(210, ly);
    ctx.stroke();
  }
  // Empty circle top-right + animated red F- stamp!
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(166, -168, 56, 0, TAU);
  ctx.stroke();

  const fScale = springPop(bl - 0.1, 0.18);
  if (fScale > 0.02) {
    ctx.save();
    ctx.translate(166, -168);
    ctx.scale(fScale, fScale);
    ctx.fillStyle = ACCENT_RED;
    ctx.font = '900 58px "Bricolage Grotesque", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('F-', 2, 2);
    ctx.restore();
  }

  // Squiggly forged signature + dashed red highlight box!
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(-120, 178);
  ctx.bezierCurveTo(-80, 152, -52, 200, -10, 166);
  ctx.bezierCurveTo(28, 146, 56, 194, 118, 162);
  ctx.stroke();
  if (bl > 0.22) {
    ctx.strokeStyle = ACCENT_RED;
    ctx.lineWidth = 5;
    ctx.setLineDash([12, 8]);
    ctx.strokeRect(-146, 134, 292, 68);
    ctx.setLineDash([]);
  }
  ctx.restore();

  // Pink eraser, yellow pencil, red grading pen on desk
  ctx.save();
  ctx.translate(256, 360);
  ctx.rotate(-0.3);
  ctx.fillStyle = '#F48FB1';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.fillRect(-52, -24, 104, 48);
  ctx.strokeRect(-52, -24, 104, 48);
  ctx.restore();

  ctx.save();
  ctx.translate(970, 412);
  ctx.rotate(0.55);
  ctx.fillStyle = '#FBBF24';
  ctx.fillRect(-18, -160, 32, 300);
  ctx.strokeRect(-18, -160, 32, 300);
  ctx.fillStyle = ACCENT_RED;
  ctx.fillRect(46, -150, 34, 290);
  ctx.strokeRect(46, -150, 34, 290);
  ctx.restore();
}

// ── Shared @DearKennedi-style Phone Chat App UI & Stickers ──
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

  const pw = 456;
  const ph = 594;
  ctx.translate(W * 0.5 + shakeX, H * 0.455 + shakeY);
  ctx.scale(phoneScale, phoneScale);

  ctx.fillStyle = 'rgba(12, 9, 18, 0.55)';
  ctx.beginPath();
  ctx.roundRect(-pw / 2 + 12, -ph / 2 + 12, pw, ph, 46);
  ctx.fill();

  ctx.fillStyle = '#1E1926';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(-pw / 2, -ph / 2, pw, ph, 46);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = ACCENT_PINK;
  ctx.beginPath();
  ctx.roundRect(pw / 2 - 2, -138, 12, 74, 5);
  ctx.fill();
  ctx.stroke();

  const sx = -pw / 2 + 16;
  const sy = -ph / 2 + 16;
  const sw = pw - 32;
  const sh = ph - 32;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(sx, sy, sw, sh, 34);
  ctx.clip();

  ctx.fillStyle = '#FFF9F5';
  ctx.fillRect(sx, sy, sw, sh);

  ctx.fillStyle = headerColor;
  ctx.fillRect(sx, sy, sw, 98);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(sx, sy + 98);
  ctx.lineTo(sx + sw, sy + 98);
  ctx.stroke();

  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(-52, sy + 10, 104, 22, 11);
  ctx.fill();

  drawBirdieAvatar(ctx, sx + 56, sy + 64, 26, 1);
  ctx.fillStyle = INK;
  ctx.font = '900 24px "Bricolage Grotesque", "Nunito", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Birdie', sx + 94, sy + 56);
  ctx.fillStyle = '#0F766E';
  ctx.font = '800 13px "JetBrains Mono", monospace';
  ctx.fillText(statusText ?? 'ONLINE · NZ', sx + 94, sy + 78);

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
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.roundRect(bx + 3, curY + 4, bw, bh, 18);
    ctx.fill();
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

function drawStage2Badge(ctx: CanvasRenderingContext2D) {
  const label = 'STAGE 2 VECTOR · S2 PART D';
  ctx.save();
  ctx.font = '900 14px "JetBrains Mono", monospace';
  const w = ctx.measureText(label).width + 26;
  ctx.fillStyle = '#22C55E';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(W - w - 24, 22, w, 34, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#052E16';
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

export function renderS2DMathThreat(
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
    ctx.save();
    applyCamera(ctx, 640 + p * 74, 356, 1.03 + p * 0.08);
    drawCouchWorld(ctx, t, {
      tvGlow: true,
      momExpr: 'sweet',
      momLookX: -6,
      momoExpr: 'worried',
      momoMouth: 'uneasy',
      momoLookX: 0,
      momoLookY: 2.5,
      momoPhone: 'low',
      momoPhoneBuzz: t > 0.12 && t < 0.75,
    });
    ctx.restore();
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
  // ── 2) 2.80–4.60s: "'No, just Fridays.'" (Chat reply -> locked side-by-side couch!) ──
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
    ctx.save();
    // Exact shared side-by-side couch two-shot (Mom left cushion, Momo right cushion!)
    applyCamera(ctx, 640 + p * 36, 354, 1.08 + p * 0.06);
    drawCouchWorld(ctx, t, {
      tvGlow: true,
      momExpr: 'sweet',
      momLookX: -6,
      momoExpr: 'worried',
      momoMouth: 'uneasy',
      momoLookX: 0,
      momoLookY: 2.5,
      momoPhone: 'typing',
    });
    ctx.restore();
    drawSticker(ctx, 210, 148, 'FAMILY NIGHT', springPop(bl - 0.1, 0.18), {
      bg: ACCENT_GOLD,
      rot: -0.05,
      fontSize: 20,
    });
    drawHudPill(ctx, 'COUCH · SIDE BY SIDE', ACCENT_GOLD);
  }
  // ── 3) 4.60–7.10s: "'I stayed up for you all summer.'" (Chat -> locked Couch guilty CU!) ──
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
    ctx.save();
    // Zoom directly onto Momo's right seat — Mom stays right there on the left sofa!
    applyCamera(ctx, COUCH_MOMO_X - 48, 360, 1.54 + p * 0.14);
    drawCouchWorld(ctx, t, {
      tvGlow: true,
      momExpr: 'sweet',
      momLookX: -6,
      momoExpr: 'worried',
      momoMouth: 'uneasy',
      momoLookX: 0,
      momoLookY: 4,
      momoHeadTilt: 5,
      momoPhone: 'low',
    });
    // Dusty peach mood shift ONLY on background veil (subtle so Momo's skin stays warm peach!)
    ctx.fillStyle = 'rgba(220, 138, 108, 0.12)';
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
    drawBubble(ctx, 326, 290, ['“I stayed up for you', 'all summer.”'], 1, {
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
    ctx.save();
    applyCamera(ctx, 640, 356, 1.02 + bl * 0.03, {
      shakeX: s1.x + s2.x + s3.x + s4.x,
      shakeY: s1.y + s2.y + s3.y + s4.y,
    });
    drawDeskWideBuzz(ctx, t, bl);
    ctx.restore();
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
    ctx.save();
    applyCamera(ctx, 640, 356, 1.03 + bl * 0.04, { shakeX: vib, shakeY: vib * 0.6 });
    drawGrippingHandsInsert(ctx, t);
    ctx.restore();
    drawVideoCallPopup(ctx, 926, 224, t, springPop(bl - 0.08, 0.2));
    drawHudPill(ctx, 'VIDEO CALL DEMAND', ACCENT_RED);
  } else if (t < 14.6) {
    const bl = t - 13.45;
    ctx.save();
    applyCamera(ctx, 640, 314, 1.46 + bl * 0.08, { rotDeg: -2.4 });
    drawBedroomMomoWorld(ctx, t, {
      mood: 'lavender',
      expr: 'worried',
      mouth: 'grimace',
      lookX: 6,
      lookY: 1,
      headTilt: -4,
      phone: 'low',
      sweat: bl,
    });
    ctx.restore();
    drawBubble(
      ctx,
      308,
      268,
      ['“Turn your camera on,', 'I want to see you’re', 'really home.”'],
      springPop(bl - 0.05, 0.16),
      { bg: '#FEE2E2', border: ACCENT_RED, fontSize: 18, width: 310 }
    );
    drawHudPill(ctx, 'CAMERA DEMAND', ACCENT_RED);
  }
  // ── 6) 14.60–16.80s: HARD CUT to Maplewood High exterior + radar target pin! ──
  else if (t < 16.8) {
    const bl = t - 14.6;
    const p = easeOutCubic(bl / 2.2);
    ctx.save();
    applyCamera(ctx, 680 + p * 70, 344, 1.03 + p * 0.12);
    drawMaplewoodHighBg(ctx);
    drawRadarPin(ctx, 790, 344, t, springPop(bl - 0.1, 0.22));
    ctx.restore();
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
    ctx.save();
    applyCamera(ctx, 640, 326, 1.28 + bl * 0.04);
    drawBedroomMomoWorld(ctx, t, {
      mood: 'lavender',
      expr: 'grimace',
      mouth: 'uneasy',
      lookX: 0,
      lookY: 2.5,
      phone: 'typing',
    });
    ctx.restore();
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
    const bl = t - 21.7;
    const snap = easeOutCubic(bl / 0.18) * 0.14;
    ctx.save();
    applyCamera(ctx, 640, 294, 1.56 + snap);
    drawBedroomMomoWorld(ctx, t, {
      mood: 'slate',
      expr: 'worried',
      mouth: 'grimace',
      lookX: 0,
      lookY: 3,
      headTilt: -2.5,
      phone: 'hold',
      blink: 0,
      sweat: bl,
    });
    ctx.restore();
    drawBirdieAvatar(ctx, 1026, 154, 46, 1);
    drawBubble(ctx, 1026, 250, ['•  •  •'], springPop(bl, 0.14), {
      bg: '#E0F2FE',
      border: ACCENT_TEAL,
      fontSize: 24,
      width: 124,
    });
    drawHudPill(ctx, 'TYPING AGAIN…', ACCENT_RED);
  }
  // ── 9) 23.20–25.40s: "'That's fine,' she wrote." (SLEEK BIRDIE GLASSES GLINT!) ──
  else if (t < 25.4) {
    const bl = t - 23.2;
    const p = easeOutCubic(bl / 2.2);
    ctx.save();
    applyCamera(ctx, 640, 356, 1.02 + p * 0.1);
    drawBirdieGlintScene(ctx, bl);
    ctx.restore();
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
    ctx.save();
    applyCamera(ctx, 640, 356, 1.03 + bl * 0.08, {
      rotDeg: -1.8,
      shakeX: shake.x,
      shakeY: shake.y,
    });
    drawMathTestFlashScene(ctx, bl);
    ctx.restore();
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
    ctx.save();
    applyCamera(ctx, 640, 274, 2.08 + p * 0.18, {
      rotDeg: -2.2 - p * 1.1,
      shakeX: shake.x,
      shakeY: shake.y,
    });
    drawBedroomMomoWorld(ctx, t, {
      mood: 'slate',
      expr: 'shock',
      mouth: 'shock',
      lookX: 0,
      lookY: 1,
      phone: 'hold',
      blink: 0,
      sweat: 0.75 + bl * 0.2,
    });
    ctx.restore();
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

  if (showBadge) drawStage2Badge(ctx);
  if (captionsOn) drawCaptions(ctx, t);
}
