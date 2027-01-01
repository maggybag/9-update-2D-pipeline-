// STAGE 2 — Pure Vector + Real Rigged Puppets: Room 108 Flashback (21.55–42.25s, Beats 1–11)
// Shot-for-shot replacement of the approved Stage 1 Room 108 animatic using:
//   - Bold-outlined Loud House vector Canvas2D classroom & mystery-drama tinted backdrops
//   - Real rigged animated puppets (drawClaudePuppet: momo 'pink-tee', msCole 'olive-skirt')
//   - Natural warm healthy skin tones preserved at all times (ZERO pale/horror faces!)
//   - On-model custom vector poses: seated back-3/4 Momo zipping backpack, Ms. Cole hand shutting door,
//     side-view Ms. Cole perched on teacher desk edge, overhead Momo hands gripping desk

import { computeSixTricksLipSync, drawClaudePuppet } from './claudePuppets';
import {
  drawContactShadow,
  drawForgedMathTest,
  getSliceAssets,
} from './environments2d';
import { sliceAudio } from './sliceAudio';
import { getSfxTime, SLICE_H, SLICE_W } from './timeline';

const W = SLICE_W;
const H = SLICE_H;
const INK = '#18141E';
const MOMO_INK = '#3a1520';
const MOMO_SKIN = '#f2b083';
const MOMO_SKIN_SHADE = '#d99368';
const MOMO_HAIR = '#2e1519';
const MOMO_TEE = '#db96a8';
const MOMO_TEE_SHADE = '#c07b8d';
const MOMO_JEANS = '#6c94b8';
const MOMO_SHOE = '#f5a9c3';
const COLE_INK = '#4a1830';
const COLE_SKIN = '#f8bb9c';
const COLE_SKIN_SHADE = '#e89d7d';
const COLE_HAIR = '#c22f2c';
const COLE_OLIVE = '#858643';
const COLE_OLIVE_SHADE = '#6d6e34';
const COLE_SKIRT = '#b06c44';
const COLE_SKIRT_SHADE = '#915532';
const COLE_SHOE = '#8c5332';
const TAU = Math.PI * 2;
const ACCENT_RED = '#E63946';
const ACCENT_GOLD = '#FFD23F';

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

function blinkAt(t: number, period: number, phase: number): number {
  const m = (t + phase) % period;
  const edge = period - 0.15;
  return m < edge ? 0 : Math.sin(((m - edge) / 0.15) * Math.PI);
}

function getShake(t: number, trigger: number, amp = 8, dur = 0.18): { x: number; y: number } {
  const dt = t - trigger;
  if (dt < 0 || dt > dur) return { x: 0, y: 0 };
  const decay = 1 - dt / dur;
  return {
    x: Math.sin(dt * 185) * amp * decay,
    y: Math.cos(dt * 220) * amp * 0.65 * decay,
  };
}

function applySafeCamera(
  ctx: CanvasRenderingContext2D,
  focusX: number,
  focusY: number,
  zoom: number,
  shakeX = 0,
  shakeY = 0,
  rotDeg = 0
) {
  const rotMargin = Math.abs(rotDeg) > 0.1 ? 1.12 : 1.0;
  const margin = Math.max(Math.abs(shakeX), Math.abs(shakeY));
  const minZoom = Math.max(rotMargin, 1 + (margin * 2 + 6) / W);
  const z = Math.max(minZoom, zoom);
  ctx.translate(W * 0.5 + shakeX, H * 0.5 + shakeY);
  if (rotDeg) ctx.rotate((rotDeg * Math.PI) / 180);
  const maxOx = Math.max(0, (W * z - W) * 0.5 / z);
  const maxOy = Math.max(0, (H * z - H) * 0.5 / z);
  const fx = W * 0.5 + Math.max(-maxOx, Math.min(maxOx, focusX - W * 0.5));
  const fy = H * 0.5 + Math.max(-maxOy, Math.min(maxOy, focusY - H * 0.5));
  ctx.scale(z, z);
  ctx.translate(-fx, -fy);
}

function inkRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  lw = 5,
  r = 0
) {
  ctx.beginPath();
  if (r > 0) ctx.roundRect(x, y, w, h, r);
  else ctx.rect(x, y, w, h);
  ctx.fillStyle = fill;
  ctx.fill();
  if (lw > 0) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = lw;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
}

function drawSticker(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  scale: number,
  opts: { bg?: string; fg?: string; rot?: number; fontSize?: number; padX?: number; padY?: number } = {}
) {
  if (scale <= 0.02) return;
  const { bg = ACCENT_GOLD, fg = INK, rot = -0.025, fontSize = 24, padX = 20, padY = 10 } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scale, scale);
  ctx.font = `900 ${fontSize}px "Bricolage Grotesque", system-ui, sans-serif`;
  const tw = ctx.measureText(text).width;
  const bw = tw + padX * 2;
  const bh = fontSize + padY * 2;
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(-bw / 2 + 5, -bh / 2 + 5, bw, bh, 12);
  ctx.fill();
  inkRect(ctx, -bw / 2, -bh / 2, bw, bh, bg, 5, 12);
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, 1);
  ctx.restore();
}

function drawGlint(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  if (r <= 1) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = ACCENT_GOLD;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(r * 0.14, -r * 0.14, r, 0);
  ctx.quadraticCurveTo(r * 0.14, r * 0.14, 0, r);
  ctx.quadraticCurveTo(-r * 0.14, r * 0.14, -r, 0);
  ctx.quadraticCurveTo(-r * 0.14, -r * 0.14, 0, -r);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawSweatDrop(ctx: CanvasRenderingContext2D, cx: number, cy: number, s = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  ctx.fillStyle = '#A8E6FF';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.quadraticCurveTo(16, 4, 0, 18);
  ctx.quadraticCurveTo(-16, 4, 0, -18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(-4, 4, 3.2, 6, -0.2, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function drawVignette(ctx: CanvasRenderingContext2D, alpha: number, color = '#1A1328') {
  const g = ctx.createRadialGradient(W * 0.5, H * 0.48, W * 0.28, W * 0.5, H * 0.5, W * 0.72);
  g.addColorStop(0, 'rgba(26,19,40,0)');
  g.addColorStop(1, color);
  ctx.save();
  ctx.globalAlpha = clamp01(alpha);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

// Reusable grounded wooden student desk + real chair!
function drawStudentDeskAndChair(ctx: CanvasRenderingContext2D, x: number, floorY: number, scale = 1) {
  ctx.save();
  ctx.translate(x, floorY);
  ctx.scale(scale, scale);
  drawContactShadow(ctx, 18, 0, 118, 12);

  // Chair back + legs
  inkRect(ctx, -96, -86, 10, 86, '#5D4037', 3.5, 3);
  inkRect(ctx, -38, -86, 10, 86, '#5D4037', 3.5, 3);
  inkRect(ctx, -104, -178, 18, 104, '#D9A066', 4, 6);
  inkRect(ctx, -104, -96, 82, 16, '#C58B52', 4, 5);

  // Desk metal legs
  inkRect(ctx, 12, -118, 10, 118, '#546E7A', 3.5, 3);
  inkRect(ctx, 112, -118, 10, 118, '#546E7A', 3.5, 3);
  // Desk cubby + top
  inkRect(ctx, 2, -138, 132, 34, '#B57B48', 4, 5);
  inkRect(ctx, -6, -154, 148, 20, '#E3AF76', 4.5, 6);
  ctx.restore();
}

// Grounded wooden teacher desk
function drawRoom108TeacherDesk(ctx: CanvasRenderingContext2D, x: number, floorY: number, w = 360, h = 166) {
  ctx.save();
  ctx.translate(x, floorY);
  drawContactShadow(ctx, w * 0.5, 0, w * 0.54, 14);
  inkRect(ctx, 12, -h + 18, w - 24, h - 18, '#C8894B', 5, 6);
  inkRect(ctx, 28, -h + 38, w - 56, h - 54, '#B4743A', 3.5, 4);
  // Top slab overhanging cleanly
  inkRect(ctx, -8, -h, w + 16, 26, '#E4AD72', 5, 7);
  ctx.restore();
}

// ── Custom On-Model Seated Back-3/4 Teen Momo Zipping Backpack (Beat 1) ─────
// Proper high-school teen proportions + exact back-view long wavy dark brown hair & long notched pink ribbon bows!
function drawSeatedMomoZipping(ctx: CanvasRenderingContext2D, x: number, floorY: number, t: number) {
  ctx.save();
  ctx.translate(x, floorY);
  const bob = Math.sin(t * 6.2) * 2.5;
  ctx.strokeStyle = MOMO_INK;
  ctx.lineWidth = 5;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Seated teen legs (long slim thigh + shin bent cleanly at 90°, pink/white sneakers flat on floorY!)
  ctx.fillStyle = MOMO_JEANS;
  // Thigh resting across chair seat
  ctx.beginPath();
  ctx.roundRect(-42, -138, 146, 38, 14);
  ctx.fill();
  ctx.stroke();
  // Calf dropping cleanly to floor
  ctx.beginPath();
  ctx.roundRect(66, -126, 38, 108, 12);
  ctx.fill();
  ctx.stroke();
  // Subtle jean seam & pocket accent
  ctx.save();
  ctx.strokeStyle = '#4A6E8F';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-24, -134);
  ctx.lineTo(-24, -106);
  ctx.moveTo(10, -120);
  ctx.lineTo(80, -120);
  ctx.stroke();
  ctx.restore();
  // Pink/white sneaker resting flat on floorY = 0
  inkRect(ctx, 58, -28, 70, 28, MOMO_SHOE, 4.5, 11);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(62, -10, 62, 7);
  ctx.strokeStyle = MOMO_INK;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(62, -10);
  ctx.lineTo(124, -10);
  ctx.stroke();

  // Tall slender teen torso (Room 108 pink tee #db96a8, leaning slightly forward toward desk)
  ctx.lineWidth = 5;
  ctx.fillStyle = MOMO_TEE;
  ctx.beginPath();
  ctx.moveTo(-54, -136);
  ctx.quadraticCurveTo(-60, -228, -24, -282);
  ctx.lineTo(36, -278);
  ctx.quadraticCurveTo(46, -214, 18, -136);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = MOMO_TEE_SHADE;
  ctx.fillRect(-66, -286, 32, 158);
  ctx.restore();
  ctx.stroke();

  // Small belt loop / waistband transition at hip
  ctx.fillStyle = MOMO_JEANS;
  ctx.beginPath();
  ctx.roundRect(-56, -148, 78, 22, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#4A6E8F';
  ctx.beginPath();
  ctx.moveTo(-42, -142);
  ctx.lineTo(-18, -142);
  ctx.lineTo(-22, -124);
  ctx.lineTo(-30, -118);
  ctx.lineTo(-38, -124);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Blue backpack resting ON the taller desk top (desk top sits around y = -212)
  inkRect(ctx, 88, -296, 78, 86, '#4C82B5', 4.5, 18);
  ctx.fillStyle = '#36618C';
  ctx.beginPath();
  ctx.roundRect(118, -264, 38, 46, 9);
  ctx.fill();
  ctx.stroke();
  // Zipper arc
  ctx.strokeStyle = ACCENT_GOLD;
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.moveTo(100, -280);
  ctx.quadraticCurveTo(126, -298 + bob, 154, -272);
  ctx.stroke();

  // Arm reaching forward to zip backpack
  ctx.strokeStyle = MOMO_INK;
  ctx.lineWidth = 4.8;
  ctx.fillStyle = MOMO_TEE;
  ctx.beginPath();
  ctx.roundRect(-4, -268, 56, 30, 14);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = MOMO_SKIN;
  ctx.beginPath();
  ctx.moveTo(40, -262);
  ctx.lineTo(116, -272 + bob);
  ctx.lineTo(116, -252 + bob);
  ctx.lineTo(40, -242);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(122, -262 + bob, 13, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Teen neck
  inkRect(ctx, -14, -310, 32, 34, MOMO_SKIN, 4.5, 10);

  // Back-view long flowing wavy dark chocolate brown hair (NO round pigtails!)
  ctx.fillStyle = MOMO_HAIR;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-58, -356);
  ctx.bezierCurveTo(-56, -424, 52, -424, 54, -356);
  // Flowing wavy lock draping down right side toward shoulder
  ctx.bezierCurveTo(60, -314, 62, -270, 50, -234);
  ctx.quadraticCurveTo(36, -240, 26, -252);
  ctx.quadraticCurveTo(8, -220, -14, -214);
  // Flowing wavy hair cascading down Momo's back
  ctx.quadraticCurveTo(-36, -208, -56, -198);
  ctx.bezierCurveTo(-68, -236, -78, -274, -70, -314);
  ctx.bezierCurveTo(-64, -334, -60, -346, -58, -356);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Glossy crown shine arcs (#5b4247 matching reference)
  ctx.strokeStyle = '#5b4247';
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.arc(-2, -356, 42, -Math.PI * 0.78, -Math.PI * 0.52);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-2, -356, 42, -Math.PI * 0.4, -Math.PI * 0.18);
  ctx.stroke();

  // Subtle curved interior hair strand lines
  ctx.strokeStyle = '#4B2830';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-8, -366);
  ctx.quadraticCurveTo(-22, -304, -36, -236);
  ctx.moveTo(14, -356);
  ctx.quadraticCurveTo(18, -304, 6, -246);
  ctx.stroke();

  // Subtle warm right ear peeking as she turns slightly right toward Ms. Cole
  ctx.fillStyle = MOMO_SKIN;
  ctx.strokeStyle = MOMO_INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(42, -348, 9, 13, 0.2, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Two sleek pointed pastel-pink bows with LONG trailing notched ribbon tails
  for (const [bx, by, side] of [
    [-46, -372, -1],
    [36, -374, 1],
  ] as const) {
    ctx.save();
    ctx.translate(bx, by);
    ctx.strokeStyle = MOMO_INK;
    ctx.lineWidth = 3.8;
    ctx.fillStyle = '#f5a9c3';
    // Long notched ribbon tail
    ctx.beginPath();
    ctx.moveTo(-2, 4);
    ctx.quadraticCurveTo(side * 6, 40, side * 10, 82);
    ctx.lineTo(side * 2, 74);
    ctx.lineTo(side * -6, 84);
    ctx.quadraticCurveTo(side * -4, 42, 3, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Pointed bow wings
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(side * 18, -10);
    ctx.lineTo(side * 19, 9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-side * 14, -8);
    ctx.lineTo(-side * 12, 7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Knot
    ctx.fillStyle = '#df87a6';
    ctx.beginPath();
    ctx.roundRect(-4.5, -4.5, 9, 9, 3);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

// ── Custom On-Model Seated Side-View Teen Momo Hugging Backpack (Beat 4) ─────
function drawSeatedMomoWorriedSide(ctx: CanvasRenderingContext2D, x: number, floorY: number, t: number) {
  ctx.save();
  ctx.translate(x, floorY);
  const breathe = Math.sin(t * 2.6) * 2;
  ctx.strokeStyle = MOMO_INK;
  ctx.lineWidth = 5;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Seated teen jeans + pink/white sneakers resting flat on floorY
  ctx.fillStyle = MOMO_JEANS;
  ctx.beginPath();
  ctx.roundRect(-34, -128, 136, 36, 13);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(62, -118, 36, 100, 11);
  ctx.fill();
  ctx.stroke();
  inkRect(ctx, 56, -26, 66, 26, MOMO_SHOE, 4.5, 10);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(60, -10, 58, 6);

  // Flowing back hair draping behind her shoulders (long wavy dark hair, NO round pigtail!)
  ctx.fillStyle = MOMO_HAIR;
  ctx.beginPath();
  ctx.moveTo(-48, -326 + breathe);
  ctx.bezierCurveTo(-82, -296 + breathe, -86, -242 + breathe, -74, -196 + breathe);
  ctx.quadraticCurveTo(-56, -206 + breathe, -42, -184 + breathe);
  ctx.quadraticCurveTo(-24, -220 + breathe, -22, -280 + breathe);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Tall slender teen torso (pink tee)
  ctx.fillStyle = MOMO_TEE;
  ctx.beginPath();
  ctx.roundRect(-42, -264 + breathe, 84, 140, 26);
  ctx.fill();
  ctx.stroke();

  // Backpack hugged tightly against chest
  inkRect(ctx, 18, -252 + breathe, 60, 82, '#4C82B5', 4.5, 16);

  // Arms hugging backpack nervously
  ctx.fillStyle = MOMO_SKIN;
  ctx.beginPath();
  ctx.roundRect(-8, -226 + breathe, 74, 22, 11);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(64, -215 + breathe, 13, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Teen neck
  inkRect(ctx, -12, -294 + breathe, 30, 34, MOMO_SKIN, 4.5, 10);

  // Warm natural skin head facing 3/4 right looking up toward Ms. Cole!
  ctx.fillStyle = MOMO_SKIN;
  ctx.beginPath();
  ctx.ellipse(4, -334 + breathe, 54, 56, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Long dark hair cap + crown shine
  ctx.fillStyle = MOMO_HAIR;
  ctx.beginPath();
  ctx.moveTo(-50, -326 + breathe);
  ctx.quadraticCurveTo(-54, -398 + breathe, 16, -392 + breathe);
  ctx.quadraticCurveTo(58, -384 + breathe, 52, -346 + breathe);
  ctx.quadraticCurveTo(10, -362 + breathe, -18, -338 + breathe);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#5b4247';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(0, -340 + breathe, 42, -Math.PI * 0.72, -Math.PI * 0.42);
  ctx.stroke();

  // Ear
  ctx.fillStyle = MOMO_SKIN;
  ctx.strokeStyle = MOMO_INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(-36, -328 + breathe, 11, 15, -0.15, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Sleek pastel-pink bow with long trailing notched ribbon tail
  ctx.save();
  ctx.translate(-34, -368 + breathe);
  ctx.fillStyle = '#f5a9c3';
  ctx.lineWidth = 3.8;
  ctx.beginPath();
  ctx.moveTo(-2, 4);
  ctx.quadraticCurveTo(-12, 42, -16, 86);
  ctx.lineTo(-6, 76);
  ctx.lineTo(2, 86);
  ctx.quadraticCurveTo(2, 44, 3, 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-20, -10);
  ctx.lineTo(-19, 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(15, -8);
  ctx.lineTo(14, 7);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#df87a6';
  ctx.beginPath();
  ctx.roundRect(-4.5, -4.5, 9, 9, 3);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Big worried Loud House eyes looking up-right at Ms. Cole
  for (const [ex, ey] of [
    [12, -334 + breathe],
    [38, -334 + breathe],
  ] as const) {
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = MOMO_INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(ex, ey, 14, 17, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = MOMO_INK;
    ctx.beginPath();
    ctx.arc(ex + 5, ey - 3, 5.5, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(ex + 6.5, ey - 5, 2, 0, TAU);
    ctx.fill();
  }
  // Worried eyebrows + small frown
  ctx.strokeStyle = MOMO_INK;
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.moveTo(0, -358 + breathe);
  ctx.lineTo(20, -364 + breathe);
  ctx.moveTo(30, -364 + breathe);
  ctx.lineTo(50, -356 + breathe);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(24, -300 + breathe, 11, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();

  ctx.restore();
}

// ── Custom On-Model Perched Ms. Cole Sitting on Teacher Desk (Beat 4) ────────
function drawMsColePerchedOnDesk(ctx: CanvasRenderingContext2D, x: number, deskTopY: number, t: number) {
  ctx.save();
  ctx.translate(x, deskTopY);
  const breathe = Math.sin(t * 2.1) * 2.2;
  ctx.strokeStyle = COLE_INK;
  ctx.lineWidth = 5;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Crossed legs swinging confidently down over front edge of desk!
  ctx.fillStyle = COLE_SKIN;
  // Back leg
  ctx.beginPath();
  ctx.moveTo(-16, 4);
  ctx.lineTo(-42, 118);
  ctx.lineTo(-22, 122);
  ctx.lineTo(10, 12);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  inkRect(ctx, -60, 112, 42, 22, COLE_SHOE, 4.5, 9);

  // Front crossed leg swinging slightly
  ctx.fillStyle = COLE_SKIN;
  ctx.beginPath();
  ctx.moveTo(-28, 2);
  ctx.lineTo(-96, 86);
  ctx.lineTo(-76, 98);
  ctx.lineTo(16, 12);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.save();
  ctx.translate(-92, 92);
  ctx.rotate(0.5);
  inkRect(ctx, -28, -10, 42, 22, COLE_SHOE, 4.5, 9);
  ctx.restore();

  // Brown/rust pencil skirt seated on desk edge
  ctx.fillStyle = COLE_SKIRT;
  ctx.beginPath();
  ctx.roundRect(-52, -34, 116, 52, 20);
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = COLE_SKIRT_SHADE;
  ctx.fillRect(10, -34, 60, 56);
  ctx.restore();
  ctx.stroke();

  // Olive knit cardigan torso
  ctx.fillStyle = COLE_OLIVE;
  ctx.beginPath();
  ctx.roundRect(-30, -142 + breathe, 86, 114, 24);
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = COLE_OLIVE_SHADE;
  ctx.fillRect(26, -142 + breathe, 40, 120);
  ctx.restore();
  ctx.stroke();

  // Collar V
  ctx.fillStyle = '#E8DFC8';
  ctx.beginPath();
  ctx.moveTo(-12, -138 + breathe);
  ctx.lineTo(12, -96 + breathe);
  ctx.lineTo(30, -138 + breathe);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Folded arms resting smugly
  ctx.fillStyle = COLE_OLIVE;
  ctx.beginPath();
  ctx.roundRect(-48, -98 + breathe, 98, 28, 13);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = COLE_SKIN;
  ctx.beginPath();
  ctx.arc(-44, -84 + breathe, 13, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Back of red bob hair
  ctx.fillStyle = COLE_HAIR;
  ctx.beginPath();
  ctx.moveTo(-62, -238 + breathe);
  ctx.quadraticCurveTo(-76, -146 + breathe, -44, -142 + breathe);
  ctx.lineTo(66, -144 + breathe);
  ctx.quadraticCurveTo(88, -196 + breathe, 64, -264 + breathe);
  ctx.quadraticCurveTo(0, -304 + breathe, -62, -238 + breathe);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Warm natural skin head facing left toward Momo!
  ctx.fillStyle = COLE_SKIN;
  ctx.beginPath();
  ctx.ellipse(2, -216 + breathe, 54, 58, -0.06, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Red bob bangs framing forehead
  ctx.fillStyle = COLE_HAIR;
  ctx.beginPath();
  ctx.moveTo(-54, -220 + breathe);
  ctx.quadraticCurveTo(-56, -284 + breathe, 18, -280 + breathe);
  ctx.quadraticCurveTo(72, -270 + breathe, 60, -212 + breathe);
  ctx.quadraticCurveTo(22, -242 + breathe, -14, -246 + breathe);
  ctx.quadraticCurveTo(-36, -238 + breathe, -54, -220 + breathe);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Iconic sharp red cat-eye glasses looking down-left at Momo
  for (const [ex, ey] of [
    [-26, -218 + breathe],
    [12, -218 + breathe],
  ] as const) {
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#B81D38';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.ellipse(ex, ey, 17, 13, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = COLE_INK;
    ctx.beginPath();
    ctx.arc(ex - 5, ey + 2, 5, 0, TAU);
    ctx.fill();
  }
  // Sly smirk
  ctx.strokeStyle = COLE_INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-26, -182 + breathe);
  ctx.quadraticCurveTo(-6, -172 + breathe, 14, -188 + breathe);
  ctx.stroke();

  // Glasses glint!
  drawGlint(ctx, -40, -230 + breathe, 18);

  ctx.restore();
}

// ── BEAT 1 (21.55–23.15s): Wide Golden Room 108 Master + Calendar Rip Back ──
function renderBeat1(ctx: CanvasRenderingContext2D, t: number) {
  const local = t - 21.55;
  const p = easeOutCubic(local / 1.6);

  ctx.save();
  applySafeCamera(ctx, 640 + p * 22, 360, 1.02 + p * 0.06);

  // Warm golden afternoon Room 108 pure vector master!
  const wallGrad = ctx.createLinearGradient(0, 0, 0, 506);
  wallGrad.addColorStop(0, '#FFF1D4');
  wallGrad.addColorStop(1, '#F2D8B0');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, W, 506);
  // Lower teal wainscot
  ctx.fillStyle = '#8FB9B0';
  ctx.fillRect(0, 420, W, 86);
  inkRect(ctx, -6, 416, W + 12, 12, '#6C8E87', 4);
  // Floor
  ctx.fillStyle = '#D9C2A3';
  ctx.fillRect(0, 506, W, H - 506);
  ctx.strokeStyle = 'rgba(72, 46, 28, 0.2)';
  ctx.lineWidth = 3;
  for (let fx = 80; fx < W; fx += 140) {
    ctx.beginPath();
    ctx.moveTo(fx, 506);
    ctx.lineTo(fx - 40, H);
    ctx.stroke();
  }

  // Sunlit left windows + warm golden diagonal shafts
  for (const wx of [62, 194]) {
    inkRect(ctx, wx, 96, 108, 268, '#FFF6C8', 5, 6);
    ctx.fillStyle = 'rgba(255, 224, 130, 0.26)';
    ctx.beginPath();
    ctx.moveTo(wx, 364);
    ctx.lineTo(wx + 108, 364);
    ctx.lineTo(wx + 310, 620);
    ctx.lineTo(wx + 110, 620);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(wx + 54, 96);
    ctx.lineTo(wx + 54, 364);
    ctx.moveTo(wx, 230);
    ctx.lineTo(wx + 108, 230);
    ctx.stroke();
  }

  // Chalkboard + ROOM 108 sign
  inkRect(ctx, 646, 114, 526, 274, '#2E5B47', 6, 8);
  ctx.strokeStyle = '#6C422B';
  ctx.lineWidth = 14;
  ctx.strokeRect(646, 114, 526, 274);
  ctx.fillStyle = 'rgba(255,255,255,0.82)';
  ctx.font = '900 34px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ART CLASS', 909, 178);
  ctx.fillStyle = '#4A3628';
  ctx.font = '900 24px "Bricolage Grotesque", sans-serif';
  ctx.fillText('ROOM 108', 909, 86);

  // Ms. Cole (olive-skirt) warmly calling out from farther back behind teacher desk!
  drawClaudePuppet(ctx, 'msCole', 972, 602, {
    facing: 'front',
    expr: 'sweet',
    pose: 'wave',
    msColeOutfit: 'olive-skirt',
    mouthOpen: computeSixTricksLipSync(t > 23.0, t, sliceAudio.getVoiceAmplitudeAt(t), 22.1),
    blink: blinkAt(t, 3.3, 0.5),
    lookX: -9,
    scale: 0.285,
    time: t,
    shadow: false,
  });
  drawRoom108TeacherDesk(ctx, 800, 602, 344, 148);

  // Background student desk/chair
  drawStudentDeskAndChair(ctx, 340, 562, 0.72);
  // Foreground tall teen Momo's grounded desk + chair + seated Momo zipping backpack!
  drawStudentDeskAndChair(ctx, 502, 694, 1.38);
  drawSeatedMomoZipping(ctx, 486, 694, t);

  ctx.restore();

  // Animated calendar pages ripping backward in clean open wall space between windows & board!
  for (let i = 0; i < 3; i++) {
    const start = i * 0.24;
    if (local > start && local < start + 0.5) {
      const rp = (local - start) / 0.5;
      ctx.save();
      ctx.translate(454 + rp * 76, 126 - rp * 44);
      ctx.rotate(-0.12 - rp * 0.85);
      ctx.globalAlpha = 1 - rp;
      inkRect(ctx, -46, -54, 92, 108, '#FFFDF7', 4.5, 8);
      inkRect(ctx, -46, -54, 92, 26, ACCENT_RED, 0, 6);
      ctx.fillStyle = INK;
      ctx.font = '900 28px "Bricolage Grotesque", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(24 - i * 7), 0, 14);
      ctx.restore();
    }
  }
  drawSticker(ctx, 468, 104, '3 WEEKS AGO', springPop(local, 0.24), {
    bg: ACCENT_GOLD,
    fg: INK,
    rot: -0.025,
    fontSize: 28,
  });
}

// ── BEAT 2 (23.15–25.25s): Warm Friendly Ms. Cole Calling Momo Over ──────────
function renderBeat2(ctx: CanvasRenderingContext2D, t: number) {
  const assets = getSliceAssets();
  const local = t - 23.15;
  const p = easeOutCubic(local / 2.1);
  const voiceAmp = sliceAudio.getVoiceAmplitudeAt(t);
  const mouthOpen = computeSixTricksLipSync(t >= 23.15 && t <= 24.72, t, voiceAmp, 23.15);

  ctx.save();
  applySafeCamera(ctx, 640 - p * 18, 360, 1.03 + p * 0.08);
  ctx.drawImage(assets.room108ColeMCU, 0, 0, W, H);

  drawClaudePuppet(ctx, 'msCole', 640, 1184, {
    facing: 'front',
    expr: 'sweet',
    pose: 'hand-on-chest',
    msColeOutfit: 'olive-skirt',
    mouthOpen,
    headTiltDeg: Math.sin(t * 2.4) * 2.2,
    blink: blinkAt(t, 3.2, 0.8),
    lookX: -6,
    scale: 0.78,
    time: t,
    shadow: false,
  });

  // Grounded desk edge at bottom
  inkRect(ctx, -20, 626, W + 40, 110, '#C8894B', 6);
  ctx.restore();

  drawVignette(ctx, 0.08, '#3B2308');
}

// ── BEAT 3 (25.25–26.60s): Exact storyboard match — Wooden ROOM 108 Door + Chrome Handle + Ms. Cole Left Hand Closing Shut ────
function renderBeat3(ctx: CanvasRenderingContext2D, t: number) {
  const local = t - 25.25;
  const clickAt = 0.92;
  const clicked = local >= clickAt;
  const closeP = easeOutCubic(clamp01(local / clickAt));
  const shake = getShake(t, 25.25 + clickAt, 11, 0.18);

  // Subtle horizontal door push closing the golden hallway light strip on the right!
  const gapW = (1 - closeP) * 98;
  const doorLeft = 516 + closeP * 38;
  const doorRight = 1094 - gapW;

  ctx.save();
  applySafeCamera(ctx, W * 0.5 + closeP * 18, H * 0.5, 1.03 + closeP * 0.05, shake.x, shake.y);

  // 1. Cool slate-blue classroom wall on left & right surround
  const wallGrad = ctx.createLinearGradient(0, 0, 520, H);
  wallGrad.addColorStop(0, '#5A7696');
  wallGrad.addColorStop(1, '#4C6480');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(-40, -40, W + 80, H + 80);

  // Right-side classroom wall trim flanking the closing door frame
  ctx.fillStyle = '#536D8B';
  ctx.fillRect(1086, -40, 240, H + 80);

  // 2. Vertical slate door jamb molding strip (left of wooden door)
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.fillStyle = '#6A839E';
  ctx.fillRect(384, -40, 146, H + 80);
  ctx.strokeRect(384, -40, 146, H + 80);
  // Subtle inner vertical jamb bevel highlight
  ctx.fillStyle = '#40566E';
  ctx.fillRect(468, -40, 62, H + 80);
  ctx.beginPath();
  ctx.moveTo(468, -40);
  ctx.lineTo(468, H + 40);
  ctx.stroke();

  // 3. Warm glowing golden hallway light gap peeking along the RIGHT edge (narrows to a tight seam!)
  if (gapW > 3) {
    const glowGrad = ctx.createLinearGradient(doorRight, 0, 1118, 0);
    glowGrad.addColorStop(0, '#FFF8CF');
    glowGrad.addColorStop(0.55, '#FFD966');
    glowGrad.addColorStop(1, '#D49A35');
    ctx.fillStyle = glowGrad;
    ctx.fillRect(doorRight - 10, -40, 1126 - (doorRight - 10), H + 80);
  }
  // Right outer door frame strip
  ctx.fillStyle = '#6E859E';
  ctx.fillRect(1088, -40, 34, H + 80);
  ctx.strokeRect(1088, -40, 34, H + 80);

  // 4. Golden-amber wooden ROOM 108 door slab
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(doorLeft, -40);
  ctx.lineTo(doorRight, -40);
  ctx.lineTo(doorRight - 12, H + 40);
  ctx.lineTo(doorLeft - 10, H + 40);
  ctx.closePath();
  ctx.fillStyle = '#DC923B';
  ctx.fill();
  ctx.clip();

  // Subtle diagonal warm shadow across top-left of door (matching storyboard lighting)
  ctx.fillStyle = '#BC7324';
  ctx.beginPath();
  ctx.moveTo(doorLeft - 20, -40);
  ctx.lineTo(doorLeft + 260, -40);
  ctx.lineTo(doorLeft - 20, 420);
  ctx.closePath();
  ctx.fill();

  // Vertical wood edge thickness/bevel shading along right latch edge
  ctx.fillStyle = '#B86E22';
  ctx.fillRect(doorRight - 46, -40, 56, H + 80);

  // Delicate curved vertical woodgrain ink lines
  ctx.strokeStyle = '#5B3414';
  ctx.lineWidth = 2.8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(doorLeft + 102, 20);
  ctx.bezierCurveTo(doorLeft + 88, 190, doorLeft + 132, 340, doorLeft + 92, 560);
  ctx.moveTo(doorLeft + 148, 86);
  ctx.bezierCurveTo(doorLeft + 130, 260, doorLeft + 162, 420, doorLeft + 134, 680);
  ctx.moveTo(doorLeft + 340, 0);
  ctx.bezierCurveTo(doorLeft + 312, 160, doorLeft + 362, 290, doorLeft + 324, 520);
  ctx.moveTo(doorLeft + 436, 40);
  ctx.bezierCurveTo(doorLeft + 410, 220, doorLeft + 448, 410, doorLeft + 418, 690);
  ctx.moveTo(doorLeft + 224, 480);
  ctx.bezierCurveTo(doorLeft + 214, 570, doorLeft + 238, 640, doorLeft + 220, 740);
  ctx.stroke();

  // White angled "108" placard near top center of door!
  ctx.save();
  ctx.translate(doorLeft + 204, 18);
  ctx.rotate(-0.16);
  ctx.fillStyle = '#F7F8FA';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(-64, -42, 128, 86, 4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = '900 56px "Bricolage Grotesque", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('108', 0, 8);
  ctx.restore();

  ctx.restore();

  // Bold outer ink border of wooden door
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  ctx.moveTo(doorLeft, -40);
  ctx.lineTo(doorRight, -40);
  ctx.lineTo(doorRight - 12, H + 40);
  ctx.lineTo(doorLeft - 10, H + 40);
  ctx.closePath();
  ctx.stroke();

  // 5. Brushed silver/chrome vertical lock plate + keyhole + L-shaped lever handle (pointing LEFT)
  const plateX = doorRight - 118;
  const plateY = 278;
  ctx.save();
  // Dark side bevel shadow behind plate
  ctx.fillStyle = '#607080';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.roundRect(plateX + 8, plateY - 4, 86, 412, 8);
  ctx.fill();
  ctx.stroke();

  // Main brushed chrome lock plate
  ctx.fillStyle = '#DCE5EE';
  ctx.beginPath();
  ctx.roundRect(plateX, plateY, 84, 410, 8);
  ctx.fill();
  ctx.save();
  ctx.clip();
  // Diagonal white glossy shine slashes
  ctx.fillStyle = 'rgba(255,255,255,0.72)';
  ctx.beginPath();
  ctx.moveTo(plateX - 10, plateY + 90);
  ctx.lineTo(plateX + 94, plateY + 18);
  ctx.lineTo(plateX + 94, plateY + 46);
  ctx.lineTo(plateX - 10, plateY + 118);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(plateX - 10, plateY + 340);
  ctx.lineTo(plateX + 94, plateY + 258);
  ctx.lineTo(plateX + 94, plateY + 292);
  ctx.lineTo(plateX - 10, plateY + 374);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.stroke();

  // Classic black keyhole slot in lower half of plate
  ctx.fillStyle = '#14171E';
  ctx.beginPath();
  ctx.arc(plateX + 42, plateY + 242, 14, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(plateX + 32, plateY + 250);
  ctx.lineTo(plateX + 52, plateY + 250);
  ctx.lineTo(plateX + 58, plateY + 290);
  ctx.lineTo(plateX + 26, plateY + 290);
  ctx.closePath();
  ctx.fill();

  // L-shaped chrome lever handle dropping down and bending LEFT!
  ctx.lineWidth = 5.5;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  // Drop-shadow cast by lever on plate
  ctx.fillStyle = 'rgba(24,20,30,0.22)';
  ctx.beginPath();
  ctx.roundRect(plateX - 104, plateY + 114, 152, 34, 16);
  ctx.fill();
  // Main bent lever tube
  ctx.fillStyle = '#C9D5E0';
  ctx.strokeStyle = INK;
  ctx.beginPath();
  ctx.moveTo(plateX + 48, plateY + 96);
  ctx.quadraticCurveTo(plateX - 4, plateY + 92, plateX - 10, plateY + 140);
  ctx.lineTo(plateX - 14, plateY + 248);
  ctx.quadraticCurveTo(plateX - 14, plateY + 278, plateX - 44, plateY + 278);
  ctx.lineTo(plateX - 154, plateY + 278);
  ctx.quadraticCurveTo(plateX - 174, plateY + 278, plateX - 174, plateY + 294);
  ctx.quadraticCurveTo(plateX - 174, plateY + 310, plateX - 152, plateY + 310);
  ctx.lineTo(plateX - 28, plateY + 310);
  ctx.quadraticCurveTo(plateX + 14, plateY + 310, plateX + 16, plateY + 262);
  ctx.lineTo(plateX + 20, plateY + 142);
  ctx.quadraticCurveTo(plateX + 24, plateY + 124, plateX + 52, plateY + 124);
  ctx.quadraticCurveTo(plateX + 64, plateY + 110, plateX + 48, plateY + 96);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  // Crisp bright chrome top highlight along lever
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(plateX - 166, plateY + 282, 148, 8);
  ctx.fillRect(plateX - 4, plateY + 100, 62, 10);
  ctx.restore();
  ctx.stroke();
  ctx.restore();

  // 6. Ms. Cole's slender olive-knit LEFT ARM entering from the LEFT, pushing the door shut!
  const handOffsetX = closeP * 38;
  ctx.save();
  ctx.translate(handOffsetX, 0);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Warm peach wrist & slim open hand (4 slender fingers angled up-right + tucked thumb)
  ctx.strokeStyle = COLE_INK;
  ctx.lineWidth = 6.5;
  ctx.fillStyle = COLE_SKIN;
  ctx.beginPath();
  ctx.moveTo(576, 372);
  ctx.lineTo(660, 356);
  // 4 slender fingers pressed flat upward-right against the wooden door!
  ctx.quadraticCurveTo(682, 336, 708, 286);
  ctx.lineTo(752, 186);
  ctx.quadraticCurveTo(766, 158, 788, 168);
  ctx.quadraticCurveTo(806, 178, 796, 206);
  // Index/middle outer contour down to thumb notch
  ctx.lineTo(806, 204);
  ctx.quadraticCurveTo(824, 212, 814, 240);
  ctx.lineTo(784, 304);
  // Thumb pressed right toward the handle plate
  ctx.quadraticCurveTo(808, 290, 824, 308);
  ctx.quadraticCurveTo(836, 326, 812, 354);
  ctx.quadraticCurveTo(778, 396, 742, 424);
  ctx.quadraticCurveTo(696, 456, 650, 456);
  ctx.lineTo(576, 458);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = COLE_SKIN_SHADE;
  ctx.fillRect(646, 412, 170, 56);
  ctx.restore();
  ctx.stroke();

  // Subtle slim finger separation creases
  ctx.strokeStyle = COLE_INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(776, 188);
  ctx.lineTo(724, 286);
  ctx.moveTo(796, 214);
  ctx.lineTo(748, 304);
  ctx.moveTo(794, 282);
  ctx.quadraticCurveTo(774, 302, 766, 326);
  ctx.stroke();

  // Olive-knit cardigan sleeve curving down from the upper-left frame edge
  ctx.strokeStyle = COLE_INK;
  ctx.lineWidth = 6.5;
  ctx.fillStyle = COLE_OLIVE;
  ctx.beginPath();
  ctx.moveTo(-60, 12);
  ctx.bezierCurveTo(100, 206, 224, 302, 492, 338);
  ctx.lineTo(596, 350);
  ctx.lineTo(594, 480);
  ctx.lineTo(480, 474);
  ctx.bezierCurveTo(176, 452, 42, 378, -60, 226);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = COLE_OLIVE_SHADE;
  ctx.beginPath();
  ctx.moveTo(-60, 198);
  ctx.bezierCurveTo(60, 356, 210, 426, 598, 444);
  ctx.lineTo(598, 492);
  ctx.lineTo(-60, 492);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.stroke();

  // Ribbed olive knit cuff + round brown button!
  ctx.fillStyle = COLE_OLIVE_SHADE;
  ctx.beginPath();
  ctx.roundRect(512, 340, 86, 140, 6);
  ctx.fill();
  ctx.stroke();
  ctx.lineWidth = 3.2;
  for (let cy = 358; cy <= 466; cy += 18) {
    ctx.beginPath();
    ctx.moveTo(516, cy);
    ctx.lineTo(594, cy);
    ctx.stroke();
  }
  // Small brown cuff button with highlight
  ctx.fillStyle = '#8C5332';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(542, 444, 12, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#D99E73';
  ctx.beginPath();
  ctx.arc(538, 440, 3.5, 0, TAU);
  ctx.fill();
  ctx.restore();

  ctx.restore();

  if (clicked) {
    drawSticker(ctx, 948, 220, 'CLICK!', springPop(local - clickAt, 0.16), {
      bg: ACCENT_RED,
      fg: '#FFFFFF',
      rot: -0.07,
      fontSize: 42,
    });
  }
}

// ── BEAT 4 (26.60–27.85s): Cool Slate-Blue Room 108 Two-Shot — Perched on Desk! ─
function renderBeat4(ctx: CanvasRenderingContext2D, t: number) {
  const local = t - 26.6;
  const p = easeOutCubic(local / 1.25);

  ctx.save();
  applySafeCamera(ctx, 640, 360, 1.0 + p * 0.04);

  // Mystery-drama slate blue walls + warm sunset gold window light (characters stay warm!)
  ctx.fillStyle = '#566C96';
  ctx.fillRect(0, 0, W, 560);
  ctx.fillStyle = '#485A7F';
  ctx.fillRect(0, 560, W, H - 560);
  ctx.fillStyle = '#9BA9C4';
  ctx.fillRect(0, 548, W, 14);

  // Windows with warm golden light shafts
  for (const wx of [18, 434]) {
    inkRect(ctx, wx, 96, 178, 252, '#FFE89E', 6, 4);
    inkRect(ctx, wx - 6, 88, 190, 28, '#90A4AE', 4, 3);
    ctx.fillStyle = 'rgba(255, 224, 130, 0.22)';
    ctx.beginPath();
    ctx.moveTo(wx, 348);
    ctx.lineTo(wx + 178, 348);
    ctx.lineTo(wx + 420, 720);
    ctx.lineTo(wx + 140, 720);
    ctx.closePath();
    ctx.fill();
  }

  // Chalkboard behind Ms. Cole
  inkRect(ctx, 846, 98, 460, 322, '#2F6E65', 6, 6);
  ctx.strokeStyle = '#DCE4EE';
  ctx.lineWidth = 10;
  ctx.strokeRect(846, 98, 460, 322);

  // Warm sunlight floor patches
  ctx.fillStyle = 'rgba(255, 224, 148, 0.55)';
  ctx.fillRect(102, 598, 200, 44);
  ctx.fillRect(496, 598, 210, 44);

  // Grounded desk & chair + worried seated Momo on LEFT (floorY = 668)
  drawStudentDeskAndChair(ctx, 294, 668, 1.06);
  drawSeatedMomoWorriedSide(ctx, 274, 668, t);

  // Grounded teacher desk + perched Ms. Cole on RIGHT (floorY = 668, deskTopY = 486)
  drawRoom108TeacherDesk(ctx, 738, 668, 434, 182);
  drawMsColePerchedOnDesk(ctx, 948, 486, t);

  ctx.restore();
  drawVignette(ctx, 0.16, '#141B30');
}

// ── BEAT 5 (27.85–29.20s): Low-Angle ECU Warm-Skin Smirk + Glasses Glint ──────
function renderBeat5(ctx: CanvasRenderingContext2D, t: number) {
  const local = t - 27.85;
  const p = easeOutCubic(local / 1.35);

  ctx.save();
  applySafeCamera(ctx, 640, 356, 1.0 + p * 0.08);

  // Slate-blue dramatic background with warm sunset rim light
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#3C507A');
  bg.addColorStop(1, '#6879A3');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const rim = ctx.createRadialGradient(640, 296, 50, 640, 296, 330);
  rim.addColorStop(0, 'rgba(255, 206, 128, 0.62)');
  rim.addColorStop(1, 'rgba(255, 206, 128, 0)');
  ctx.fillStyle = rim;
  ctx.beginPath();
  ctx.arc(640, 296, 330, 0, TAU);
  ctx.fill();

  // Giant ECU rigged Ms. Cole (warm natural healthy skin, sly smirk!)
  drawClaudePuppet(ctx, 'msCole', 640, 1460, {
    facing: 'front',
    expr: 'smirk',
    pose: 'idle',
    msColeOutfit: 'olive-skirt',
    noBlush: true,
    headTiltDeg: 3.6,
    blink: blinkAt(t, 4.0, 1.5),
    lookX: -8,
    scale: 1.12,
    time: t,
    shadow: false,
  });

  drawGlint(ctx, 738, 250, 42 * springPop(local - 0.14, 0.22));
  ctx.restore();
  drawVignette(ctx, 0.2, '#11162A');
}

// ── BEAT 6 (29.20–30.65s): Slight Dutch-Tilt OTS on Worried Momo ─────────────
function renderBeat6(ctx: CanvasRenderingContext2D, t: number) {
  const assets = getSliceAssets();
  const local = t - 29.2;
  const p = easeOutCubic(local / 1.45);

  ctx.save();
  applySafeCamera(ctx, 640, 360, 1.08 + p * 0.07, 0, 0, -3.5);
  ctx.drawImage(assets.room108MomoMCU, 0, 0, W, H);
  // Subtle slate tint on background ONLY so Momo keeps warm healthy skin!
  ctx.fillStyle = 'rgba(46, 62, 108, 0.22)';
  ctx.fillRect(-100, -100, W + 200, H + 200);

  drawClaudePuppet(ctx, 'momo', 518, 1210, {
    facing: 'front',
    expr: 'worried',
    pose: 'hand-on-chest',
    momoOutfit: 'pink-tee',
    blink: blinkAt(t, 3.0, 0.2),
    lookX: 11,
    headTiltDeg: -2.4,
    scale: 0.84,
    time: t,
    shadow: false,
  });
  drawSweatDrop(ctx, 668, 224 + Math.sin(t * 4) * 3, 1.05);

  // Foreground OTS Ms. Cole olive-knit shoulder & red bob framing right edge
  ctx.fillStyle = COLE_OLIVE;
  ctx.strokeStyle = COLE_INK;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.ellipse(1160, 620, 210, 270, -0.18, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = COLE_HAIR;
  ctx.beginPath();
  ctx.ellipse(1134, 246, 152, 178, -0.08, 0, TAU);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
  drawVignette(ctx, 0.22, '#141B30');
}

// ── BEAT 7 (30.65–32.35s): Macro Forged Math Test + Red Circle Snap ──────────
function renderBeat7(ctx: CanvasRenderingContext2D, t: number) {
  const local = t - 30.65;
  const p = easeOutCubic(local / 1.7);

  ctx.save();
  applySafeCamera(ctx, 640, 360, 1.02 + p * 0.08);
  ctx.fillStyle = '#5F4D42';
  ctx.fillRect(0, 0, W, H);
  // Warm sepia desk wash
  ctx.fillStyle = 'rgba(255, 214, 152, 0.14)';
  ctx.fillRect(0, 0, W, H);
  drawForgedMathTest(ctx, 640, 360, 1.18, local > 0.52 ? easeOutCubic((local - 0.52) / 0.35) : 0);
  ctx.restore();

  if (local > 0.55) {
    const cp = springPop(local - 0.55, 0.2);
    ctx.save();
    ctx.translate(640, 506);
    ctx.rotate(-0.04);
    ctx.scale(cp, cp);
    ctx.strokeStyle = ACCENT_RED;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.ellipse(0, 0, 168, 54, 0, 0, TAU);
    ctx.stroke();
    ctx.restore();
  }
  drawVignette(ctx, 0.22, '#281A14');
}

// ── BEAT 8 (32.35–33.85s): Crash Zoom Hold on Shocked Warm-Skin Momo ─────────
function renderBeat8(ctx: CanvasRenderingContext2D, t: number) {
  const local = t - 32.35;
  const punch = easeOutBack(clamp01(local / 0.18));

  // Punchy graphic shock-line backdrop (warm healthy skin preserved!)
  const bg = ctx.createRadialGradient(640, 360, 90, 640, 360, 740);
  bg.addColorStop(0, '#5E72A6');
  bg.addColorStop(1, '#2D3A60');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.translate(640, 340);
  ctx.strokeStyle = 'rgba(255, 245, 210, 0.45)';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * TAU;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 280, Math.sin(a) * 280);
    ctx.lineTo(Math.cos(a) * 860, Math.sin(a) * 860);
    ctx.stroke();
  }
  ctx.restore();

  ctx.save();
  applySafeCamera(ctx, 640, 360, 1.0 + punch * 0.08);
  drawClaudePuppet(ctx, 'momo', 640, 1320, {
    facing: 'front',
    expr: 'shock',
    pose: 'hand-on-chest',
    momoOutfit: 'pink-tee',
    pupilScale: 0.72,
    blink: 0,
    lookX: 0,
    scale: 0.96,
    time: t,
    shadow: false,
  });
  drawSweatDrop(ctx, 818, 224, 1.3);
  ctx.restore();

  drawVignette(ctx, 0.24, '#13182E');
}

// ── BEAT 9 (33.85–36.85s): Overhead Hands on Desk + Vanishing Icon Grid → "1 PERSON" ─
function renderBeat9(ctx: CanvasRenderingContext2D, t: number) {
  const local = t - 33.85;
  const p = easeOutCubic(local / 3.0);

  ctx.save();
  applySafeCamera(ctx, 640, 360, 1.0 + p * 0.07);
  // Overhead wooden desk
  ctx.fillStyle = '#BA8254';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(72, 42, 22, 0.25)';
  ctx.lineWidth = 4;
  for (let ly = 80; ly < H; ly += 92) {
    ctx.beginPath();
    ctx.moveTo(0, ly);
    ctx.lineTo(W, ly);
    ctx.stroke();
  }

  // On-model Momo pink-tee sleeves + gripping warm-skin hands at bottom edge
  for (const side of [-1, 1] as const) {
    const cx = 640 + side * 268;
    ctx.fillStyle = MOMO_TEE;
    ctx.strokeStyle = MOMO_INK;
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.roundRect(cx - 56, 560, 112, 210, 28);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = MOMO_SKIN;
    ctx.beginPath();
    ctx.roundRect(cx - 42, 474, 84, 112, 34);
    ctx.fill();
    ctx.stroke();
    // Fingers slightly curled on heartbeat tension
    for (let f = -1.5; f <= 1.5; f += 1) {
      ctx.beginPath();
      ctx.roundRect(cx + f * 18 - 8, 456, 16, 42, 8);
      ctx.fill();
      ctx.stroke();
    }
  }
  ctx.restore();

  // Tiny person icon grid vanishing one by one down to 1 golden icon!
  const cols = 7;
  const rows = 2;
  const total = cols * rows;
  const vanishCount = Math.floor(clamp01(local / 1.8) * (total - 1));
  for (let i = 0; i < total; i++) {
    const isLast = i === 10;
    const alive = isLast || i >= vanishCount;
    if (!alive) continue;
    const c = i % cols;
    const r = Math.floor(i / cols);
    const ix = 330 + c * 102;
    const iy = 212 + r * 92;
    const s = isLast && local > 1.75 ? 1.4 : 0.92;
    ctx.save();
    ctx.translate(ix, iy);
    ctx.scale(s, s);
    ctx.fillStyle = isLast ? ACCENT_GOLD : 'rgba(255,253,247,0.92)';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, -14, 13, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 18, 20, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  if (local > 1.55) {
    drawSticker(ctx, 640, 114, '1 PERSON', springPop(local - 1.55, 0.22), {
      bg: ACCENT_GOLD,
      fg: INK,
      rot: -0.02,
      fontSize: 40,
    });
  }
  drawVignette(ctx, 0.18, '#2C1C14');
}

// ── BEAT 10 (36.85–39.95s): Pure Vector NZ Map → Room 108 Floorplan Pin Stab ─
function renderBeat10(ctx: CanvasRenderingContext2D, t: number) {
  const local = t - 36.85;
  if (local < 1.85) {
    ctx.save();
    applySafeCamera(ctx, 640, 360, 1.0 + easeOutCubic(local / 1.85) * 0.14);
    ctx.fillStyle = '#6AC4F0';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(255,255,255,0.34)';
    ctx.lineWidth = 3;
    for (let gx = 40; gx < W; gx += 76) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, H);
      ctx.stroke();
    }
    for (let gy = 40; gy < H; gy += 76) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(W, gy);
      ctx.stroke();
    }
    // Thick-inked NZ islands
    ctx.save();
    ctx.translate(640, 386);
    ctx.scale(2.05, 2.05);
    ctx.fillStyle = '#6AD17E';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(46, -124);
    ctx.quadraticCurveTo(96, -86, 84, -36);
    ctx.quadraticCurveTo(46, -12, 26, -34);
    ctx.quadraticCurveTo(18, -76, 46, -124);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(14, -18);
    ctx.quadraticCurveTo(46, 22, -4, 92);
    ctx.quadraticCurveTo(-52, 128, -78, 92);
    ctx.quadraticCurveTo(-60, 22, 14, -18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.restore();

    drawSticker(ctx, 640, 118, 'NEW ZEALAND', 1, { bg: '#FFFDF7', fg: INK, rot: 0, fontSize: 32 });
    const pinRip = Math.max(0, (local - 1.05) / 0.5);
    ctx.save();
    ctx.translate(716, 268 - pinRip * 120);
    ctx.fillStyle = ACCENT_RED;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, -28, 28, Math.PI * 0.78, Math.PI * 2.22);
    ctx.lineTo(0, 16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(0, -28, 10, 0, TAU);
    ctx.fill();
    ctx.restore();
    return;
  }

  // Stylized Room 108 floorplan blueprint card + slamming red pin stab!
  const stab = springPop(local - 1.98, 0.2);
  const shake = getShake(t, 36.85 + 2.0, 10, 0.2);
  ctx.fillStyle = '#364A7A';
  ctx.fillRect(0, 0, W, H);
  ctx.save();
  ctx.translate(W * 0.5 + shake.x, H * 0.5 + shake.y);
  inkRect(ctx, -380, -220, 760, 440, '#EEF2FA', 8, 18);
  inkRect(ctx, -300, -160, 220, 72, '#4DB6AC', 5, 6);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 22px "Bricolage Grotesque", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ROOM 108', -190, -118);
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      inkRect(ctx, -200 + c * 220, 20 + r * 92, 130, 52, '#D99A4E', 4.5, 6);
    }
  }
  ctx.save();
  ctx.translate(20, 62 - (1 - stab) * 160);
  ctx.fillStyle = ACCENT_RED;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(0, -34, 34, Math.PI * 0.78, Math.PI * 2.22);
  ctx.lineTo(0, 18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(0, -34, 12, 0, TAU);
  ctx.fill();
  ctx.restore();
  ctx.restore();
  drawSticker(ctx, 640, 118, 'RIGHT HERE', stab, {
    bg: ACCENT_RED,
    fg: '#FFFFFF',
    rot: -0.04,
    fontSize: 32,
  });
}

// ── BEAT 11 (39.95–42.25s): Low-Angle Warm-Skin Looming Ms. Cole → "BIRDIE" ──
function renderBeat11(ctx: CanvasRenderingContext2D, t: number) {
  const local = t - 39.95;
  const p = easeOutCubic(local / 2.3);

  ctx.save();
  applySafeCamera(ctx, 640, 356, 1.0 + p * 0.14);

  // Dramatic slate-blue ceiling/walls with golden sunlit doorway halo behind Ms. Cole!
  ctx.fillStyle = '#3B4F80';
  ctx.fillRect(0, 0, W, H);
  // Open hallway transom glow behind her
  inkRect(ctx, 434, 118, 412, 560, '#FFEFA8', 7, 6);
  ctx.fillStyle = 'rgba(255, 224, 130, 0.36)';
  ctx.beginPath();
  ctx.moveTo(434, 118);
  ctx.lineTo(846, 118);
  ctx.lineTo(980, 720);
  ctx.lineTo(300, 720);
  ctx.closePath();
  ctx.fill();

  // Tilted ROOM 108 doorway sign left
  ctx.save();
  ctx.translate(226, 250);
  ctx.rotate(-0.18);
  inkRect(ctx, -108, -76, 216, 152, '#EEF2FA', 6, 10);
  ctx.fillStyle = '#364A7A';
  ctx.font = '900 32px "Bricolage Grotesque", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ROOM', 0, -14);
  ctx.font = '900 58px "Bricolage Grotesque", sans-serif';
  ctx.fillText('108', 0, 44);
  ctx.restore();

  // Low-angle towering rigged Ms. Cole (olive-skirt, warm healthy skin, sly smirk!)
  drawClaudePuppet(ctx, 'msCole', 640, 996, {
    facing: 'front',
    expr: 'smirk',
    pose: 'idle',
    msColeOutfit: 'olive-skirt',
    noBlush: true,
    headTiltDeg: -1.4,
    blink: blinkAt(t, 4.2, 0.5),
    lookX: 0,
    scale: 0.72,
    time: t,
    shadow: false,
  });
  drawGlint(ctx, 706, 240, 32 * springPop(local - 0.35, 0.22));

  // Foreground wooden student desks framing left & right edges for dramatic low angle
  inkRect(ctx, -40, 502, 224, 240, '#BA8254', 7, 10);
  inkRect(ctx, W - 184, 502, 224, 240, '#BA8254', 7, 10);
  ctx.restore();

  if (local > 0.85) {
    drawSticker(ctx, 640, 124, 'BIRDIE', springPop(local - 0.85, 0.22), {
      bg: ACCENT_RED,
      fg: ACCENT_GOLD,
      rot: -0.04,
      fontSize: 56,
      padX: 34,
      padY: 14,
    });
  }
  drawVignette(ctx, 0.18, '#131A30');
}

export function renderRoom108Flashback(ctx: CanvasRenderingContext2D, t: number) {
  if (t < 23.15) renderBeat1(ctx, t);
  else if (t < 25.25) renderBeat2(ctx, t);
  else if (t < 26.6) renderBeat3(ctx, t);
  else if (t < 27.85) renderBeat4(ctx, t);
  else if (t < 29.2) renderBeat5(ctx, t);
  else if (t < 30.65) renderBeat6(ctx, t);
  else if (t < 32.35) renderBeat7(ctx, t);
  else if (t < 33.85) renderBeat8(ctx, t);
  else if (t < 36.85) renderBeat9(ctx, t);
  else if (t < 39.95) renderBeat10(ctx, t);
  else renderBeat11(ctx, t);
}
