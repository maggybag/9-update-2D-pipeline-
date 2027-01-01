// STAGE 2 (OVERHAULED) — Pure Bold-Outlined Glossy Loud House 2D Vector + Real Rigged Puppets:
// Section 2, Part C — "Noodles, Movie Night & The Family Night Text"
// Exact segment: 58.20–82.40s of Ms_Cole_audio_4_1dc1df37.wav (24.20s local)
//
// Major upgrades:
//   - Crisp bold-black-outlined (#141118) vibrant Loud House / @DearKennedi-grade home interiors:
//       * Entryway with sage/cream wainscoting, teal paneled front door, grid sidelights, flower boxes,
//         coat hooks with scarf & tote, runner rug, framed gallery trio, brass sconce.
//       * Dining room with mint-cream upper wall, dusty-teal wainscoting, panoramic twilight window with
//         white grid mullions & sill plants, tied-back coral curtains, credenza sideboard, braided rug,
//         varied bright gallery art, amber chandelier pendant.
//       * Living room with sage-mint paneled wall, white wainscoting, grid evening window & coral curtains,
//         floating bookshelf with colorful books & pothos vine, wall clock, plush rose-coral sofa with
//         mustard/cream/teal throw pillows, geometric area rug, walnut coffee table, brass tripod lamp.
//   - Beat 1: Mom genuinely WALKS in using her real articulated walk cycle (NO horizontal sliding!).
//   - GOLDEN CONTINUITY RULE: Characters stay LOCKED at their real world seats in multi-person rooms!
//       * Dining room (Beats 2–5): momX = 412 (left), momoX = 868 (right) ALWAYS in frame — camera pans/zooms!
//       * Couch (Beats 6, 8B, 9–11): momX = 456 (left), momoX = 824 (right) ALWAYS in frame — camera pans/zooms!
//   - Beat 5 noodle & chopsticks anchored INSIDE withPuppetSpace straight to Momo's actual mouth (378, 362)!
//   - Phone-back rule: Viewer ALWAYS sees the BACK of Momo's plain matte pink phone case + dual camera bump.

import { drawClaudePuppet, type MOUTH_PATHS, type PuppetExpr } from './claudePuppets';
import { drawPlaidDadPuppet } from './plaidDadPuppet';
import { S2C_CAPTIONS, S2C_DURATION } from './s2cAnimatic';
import { drawTealPoloMomPuppet } from './tealPoloMomPuppet';
import { SLICE_H, SLICE_W } from './timeline';

const W = SLICE_W;
const H = SLICE_H;
const INK = '#141118';
const MOMO_INK = '#3a1520';
const MOM_INK = '#3d1a22';
const DAD_INK = '#3d1a22';

const MOMO_SKIN = '#f2b083';
const MOMO_CARDI = '#f3ead6';
const MOMO_CARDI_SHADE = '#dfd1b8';
const MOM_SKIN = '#fcc6a2';
const MOM_CARDI = '#f3ead6';
const MOM_CARDI_SHADE = '#dfd1b8';
const DAD_SKIN = '#fbc5a0';
const DAD_HENLEY = '#364962';

const ACCENT_GOLD = '#FFD23F';
const ACCENT_PINK = '#FF5C8D';
const ACCENT_TEAL = '#26B8A8';
const ACCENT_BLUE = '#38BDF8';
const ACCENT_GREEN = '#22C55E';
const TAU = Math.PI * 2;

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
  const edge = period - 0.14;
  return m < edge ? 0 : Math.sin(((m - edge) / 0.14) * Math.PI);
}

function getShake(local: number, trigger: number, amp = 7, dur = 0.18): { x: number; y: number } {
  const dt = local - trigger;
  if (dt < 0 || dt > dur) return { x: 0, y: 0 };
  const decay = 1 - dt / dur;
  return { x: Math.sin(dt * 210) * amp * decay, y: Math.cos(dt * 240) * amp * 0.6 * decay };
}

function applyCamera(
  ctx: CanvasRenderingContext2D,
  focusX: number,
  focusY: number,
  zoom: number,
  rotDeg = 0,
  shakeX = 0,
  shakeY = 0
) {
  const rotMargin = Math.abs(rotDeg) > 0.05 ? 1.12 : 1.0;
  const shakeMargin = Math.max(Math.abs(shakeX), Math.abs(shakeY));
  const z = Math.max(rotMargin, 1 + (shakeMargin * 2 + 8) / W, zoom);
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
  footX: number,
  footY: number,
  scale: number,
  pFootY: number,
  fn: () => void
) {
  ctx.save();
  ctx.translate(footX, footY);
  ctx.scale(scale, scale);
  ctx.translate(-378, -pFootY);
  fn();
  ctx.restore();
}

function drawTaperedArm(
  ctx: CanvasRenderingContext2D,
  pts: [number, number, number, number, number, number],
  w1: number,
  w2: number,
  fill: string,
  ink: string,
  cuffColor?: string
) {
  const [x0, y0, cx, cy, x1, y1] = pts;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = ink;
  ctx.lineWidth = w1 + 9;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo(cx, cy, x1, y1);
  ctx.stroke();
  ctx.strokeStyle = fill;
  ctx.lineWidth = w1;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo(cx, cy, x1, y1);
  ctx.stroke();
  if (cuffColor) {
    const ang = Math.atan2(y1 - cy, x1 - cx);
    ctx.save();
    ctx.translate(x1, y1);
    ctx.rotate(ang);
    ctx.fillStyle = cuffColor;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(-16, -w2 * 0.56, 20, w2 * 1.12, 6);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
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
  ang = 0
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang);
  ctx.fillStyle = fill;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 1.1, r * 0.9, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(-r * 0.25, -r * 0.25);
  ctx.lineTo(r * 0.35, -r * 0.25);
  ctx.moveTo(-r * 0.25, r * 0.16);
  ctx.lineTo(r * 0.35, r * 0.16);
  ctx.stroke();
  ctx.restore();
}

// =========================================================================
// VIBRANT CRISP BLACK-OUTLINED LOUD HOUSE / KENNEDI-GRADE INTERIORS
// =========================================================================

function drawWarmAmberGlow(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, a = 0.2) {
  const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, r);
  g.addColorStop(0, `rgba(255, 224, 150, ${a})`);
  g.addColorStop(0.55, `rgba(255, 180, 100, ${a * 0.38})`);
  g.addColorStop(1, 'rgba(255, 150, 70, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

// Three distinct charming framed artworks (ZERO text!)
function drawArtFrame(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  theme: 'plant' | 'sunset' | 'abstract' | 'hearts',
  frameCol = '#FFFFFF'
) {
  ctx.save();
  ctx.fillStyle = frameCol;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.fill();
  ctx.stroke();

  const ix = x + 11;
  const iy = y + 11;
  const iw = w - 22;
  const ih = h - 22;
  ctx.save();
  ctx.beginPath();
  ctx.rect(ix, iy, iw, ih);
  ctx.clip();

  if (theme === 'plant') {
    ctx.fillStyle = '#E6F5EC';
    ctx.fillRect(ix, iy, iw, ih);
    ctx.fillStyle = '#D97B5E';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(ix + iw * 0.32, iy + ih * 0.66);
    ctx.lineTo(ix + iw * 0.68, iy + ih * 0.66);
    ctx.lineTo(ix + iw * 0.62, iy + ih * 0.92);
    ctx.lineTo(ix + iw * 0.38, iy + ih * 0.92);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#38A169';
    for (const [dx, dy, ang] of [
      [-14, -22, -0.45],
      [0, -34, 0.05],
      [15, -20, 0.45],
    ] as const) {
      ctx.save();
      ctx.translate(ix + iw * 0.5 + dx, iy + ih * 0.64 + dy);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.ellipse(0, 0, iw * 0.14, ih * 0.22, 0, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  } else if (theme === 'sunset') {
    ctx.fillStyle = '#89CFF0';
    ctx.fillRect(ix, iy, iw, ih);
    ctx.fillStyle = '#FFB38A';
    ctx.fillRect(ix, iy + ih * 0.44, iw, ih * 0.56);
    ctx.fillStyle = '#FFE066';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(ix + iw * 0.65, iy + ih * 0.4, Math.min(iw, ih) * 0.18, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#3F8F8B';
    ctx.beginPath();
    ctx.moveTo(ix, iy + ih * 0.72);
    ctx.quadraticCurveTo(ix + iw * 0.4, iy + ih * 0.54, ix + iw, iy + ih * 0.78);
    ctx.lineTo(ix + iw, iy + ih);
    ctx.lineTo(ix, iy + ih);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (theme === 'abstract') {
    ctx.fillStyle = '#FFF5DC';
    ctx.fillRect(ix, iy, iw, ih);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.5;
    ctx.fillStyle = '#FF7AA2';
    ctx.beginPath();
    ctx.arc(ix + iw * 0.36, iy + ih * 0.42, iw * 0.26, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#38A3A5';
    ctx.beginPath();
    ctx.roundRect(ix + iw * 0.44, iy + ih * 0.42, iw * 0.4, ih * 0.4, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFD166';
    ctx.beginPath();
    ctx.arc(ix + iw * 0.68, iy + ih * 0.26, iw * 0.12, 0, TAU);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.fillStyle = '#FCE8F0';
    ctx.fillRect(ix, iy, iw, ih);
    ctx.fillStyle = '#FF6B9E';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.5;
    ctx.save();
    ctx.translate(ix + iw * 0.5, iy + ih * 0.52);
    const r = Math.min(iw, ih) * 0.26;
    ctx.beginPath();
    ctx.moveTo(0, r * 0.75);
    ctx.bezierCurveTo(-r * 1.2, r * 0.05, -r * 1.05, -r * 0.9, 0, -r * 0.26);
    ctx.bezierCurveTo(r * 1.05, -r * 0.9, r * 1.2, r * 0.05, 0, r * 0.75);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.strokeRect(ix, iy, iw, ih);
  ctx.restore();
}

function drawWainscoting(ctx: CanvasRenderingContext2D, topY: number, bottomY: number, color: string) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.fillRect(0, topY, W, bottomY - topY);
  // Vertical crisp wainscoting panel boxes
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  for (let x = 24; x < W; x += 156) {
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.fillRect(x, topY + 26, 128, bottomY - topY - 46);
    ctx.strokeRect(x, topY + 26, 128, bottomY - topY - 46);
  }
  // Crisp white chair rail molding
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.fillRect(-4, topY, W + 8, 18);
  ctx.strokeRect(-4, topY, W + 8, 18);
  // Crisp white baseboard
  ctx.fillRect(-4, bottomY - 22, W + 8, 24);
  ctx.strokeRect(-4, bottomY - 22, W + 8, 24);
  ctx.restore();
}

function drawHardwoodFloor(ctx: CanvasRenderingContext2D, topY: number) {
  ctx.fillStyle = '#D5A26E';
  ctx.fillRect(0, topY, W, H - topY);
  ctx.strokeStyle = 'rgba(20, 17, 24, 0.34)';
  ctx.lineWidth = 3.2;
  for (let i = 0; i < 6; i++) {
    const py = topY + (i + 1) * ((H - topY) / 6.2);
    ctx.beginPath();
    ctx.moveTo(0, py);
    ctx.lineTo(W, py);
    ctx.stroke();
  }
  for (let i = -3; i < 12; i++) {
    const bx = i * 165;
    ctx.beginPath();
    ctx.moveTo(bx + (W * 0.5 - bx) * 0.34, topY);
    ctx.lineTo(bx, H);
    ctx.stroke();
  }
}

function drawPottedPlant(ctx: CanvasRenderingContext2D, cx: number, baseY: number, scale = 1, potCol = '#E07A5F') {
  ctx.save();
  ctx.translate(cx, baseY);
  ctx.scale(scale, scale);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  // Leaves
  ctx.fillStyle = '#2E9B6B';
  for (const [dx, dy, ang, rx, ry] of [
    [-28, -96, -0.58, 20, 44],
    [28, -94, 0.58, 20, 44],
    [-12, -124, -0.22, 18, 48],
    [14, -122, 0.22, 18, 48],
    [0, -142, 0, 17, 46],
  ] as const) {
    ctx.save();
    ctx.translate(dx, dy);
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  // Terracotta / ceramic pot
  ctx.fillStyle = potCol;
  ctx.beginPath();
  ctx.moveTo(-36, -66);
  ctx.lineTo(36, -66);
  ctx.lineTo(26, 0);
  ctx.lineTo(-26, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Pot rim
  ctx.fillStyle = '#F0977B';
  ctx.beginPath();
  ctx.roundRect(-42, -82, 84, 20, 6);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

// Vibrant Kennedi-style twilight window with crisp white mullions, glossy sheen & tied-back coral curtains!
function drawHomeWindow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  showFlowerBox = false
) {
  ctx.save();
  // Outer white casing
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(x - 14, y - 14, w + 28, h + 28, 10);
  ctx.fill();
  ctx.stroke();

  // Bright twilight-indigo / peach sky glass (vivid, crisp, never muddy!)
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, '#3C5BA0');
  sky.addColorStop(0.58, '#8C9EE0');
  sky.addColorStop(1, '#FFD4A3');
  ctx.fillStyle = sky;
  ctx.fillRect(x, y, w, h);

  // Diagonal glossy glass sheen stripes (exact @DearKennedi cartoon pop!)
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.beginPath();
  ctx.moveTo(x + w * 0.08, y);
  ctx.lineTo(x + w * 0.24, y);
  ctx.lineTo(x + w * 0.02, y + h);
  ctx.lineTo(x - w * 0.14, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + w * 0.34, y);
  ctx.lineTo(x + w * 0.41, y);
  ctx.lineTo(x + w * 0.19, y + h);
  ctx.lineTo(x + w * 0.12, y + h);
  ctx.closePath();
  ctx.fill();
  // Crisp white stars / evening twinkle
  ctx.fillStyle = '#FFFFFF';
  for (const [sx, sy, sr] of [
    [0.72, 0.2, 4],
    [0.86, 0.34, 3],
    [0.18, 0.26, 3.5],
  ] as const) {
    ctx.beginPath();
    ctx.arc(x + w * sx, y + h * sy, sr, 0, TAU);
    ctx.fill();
  }
  ctx.restore();

  // Crisp white grid mullions with bold black edges
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.fillRect(x + w * 0.5 - 7, y, 14, h);
  ctx.strokeRect(x + w * 0.5 - 7, y, 14, h);
  ctx.fillRect(x, y + h * 0.52 - 7, w, 14);
  ctx.strokeRect(x, y + h * 0.52 - 7, w, 14);
  ctx.strokeRect(x, y, w, h);

  // Cute windowsill + optional colorful flower box (Kennedi nod!)
  ctx.fillStyle = '#FFFFFF';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(x - 24, y + h + 4, w + 48, 22, 6);
  ctx.fill();
  ctx.stroke();

  if (showFlowerBox) {
    ctx.fillStyle = '#A86240';
    ctx.beginPath();
    ctx.roundRect(x - 6, y + h - 8, w + 12, 26, 6);
    ctx.fill();
    ctx.stroke();
    for (const [fx, fc] of [
      [0.2, '#FF6B9E'],
      [0.42, '#FFD23F'],
      [0.64, '#FFFFFF'],
      [0.84, '#FF6B9E'],
    ] as const) {
      ctx.fillStyle = '#38A169';
      ctx.beginPath();
      ctx.arc(x + w * fx, y + h - 10, 14, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = fc;
      ctx.beginPath();
      ctx.arc(x + w * fx, y + h - 18, 11, 0, TAU);
      ctx.fill();
      ctx.stroke();
    }
  }

  // Tied-back coral-pink curtains
  ctx.fillStyle = '#FF7E9D';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  // Left curtain
  ctx.beginPath();
  ctx.moveTo(x - 36, y - 22);
  ctx.lineTo(x + 42, y - 22);
  ctx.quadraticCurveTo(x + 26, y + h * 0.45, x - 6, y + h * 0.62);
  ctx.quadraticCurveTo(x + 22, y + h * 0.85, x + 28, y + h + 42);
  ctx.lineTo(x - 42, y + h + 42);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Right curtain
  ctx.beginPath();
  ctx.moveTo(x + w + 36, y - 22);
  ctx.lineTo(x + w - 42, y - 22);
  ctx.quadraticCurveTo(x + w - 26, y + h * 0.45, x + w + 6, y + h * 0.62);
  ctx.quadraticCurveTo(x + w - 22, y + h * 0.85, x + w - 28, y + h + 42);
  ctx.lineTo(x + w + 42, y + h + 42);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Curtain rod & gold tie-backs
  ctx.fillStyle = '#F2C14E';
  ctx.fillRect(x - 56, y - 34, w + 112, 14);
  ctx.strokeRect(x - 56, y - 34, w + 112, 14);
  ctx.beginPath();
  ctx.arc(x - 58, y - 27, 11, 0, TAU);
  ctx.arc(x + w + 58, y - 27, 11, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

// ── 1) ENTRYWAY (Beat 1) — Crisp Kennedi-grade teal front door, sidelights, flower boxes, runner! ──
function drawEntrywayBg(ctx: CanvasRenderingContext2D) {
  // Fresh bright cream-mint upper wall
  ctx.fillStyle = '#EAF7F3';
  ctx.fillRect(0, 0, W, 558);
  // Subtle crisp wallpaper dots/stripes
  ctx.fillStyle = 'rgba(38, 184, 168, 0.08)';
  for (let x = 0; x < W; x += 68) ctx.fillRect(x, 0, 26, 372);

  drawWainscoting(ctx, 372, 558, '#8ECAC2');
  drawHardwoodFloor(ctx, 558);

  // Cute coral & cream striped entry runner rug grounded on floor
  ctx.fillStyle = '#FF7E9D';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(220, 608);
  ctx.lineTo(1060, 608);
  ctx.lineTo(1160, 696);
  ctx.lineTo(120, 696);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#FFF5E4';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(240, 622);
  ctx.lineTo(1040, 622);
  ctx.moveTo(156, 680);
  ctx.lineTo(1124, 680);
  ctx.stroke();

  // Sidelight windows flanking the teal front door (Kennedi aesthetic!)
  drawHomeWindow(ctx, 76, 134, 146, 204, true);
  drawHomeWindow(ctx, 704, 134, 146, 204, false);

  // Tall teal-emerald front door with crisp white casing (top y=46, bottom y=586 -> clearly taller than Mom!)
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(298, 42, 326, 548, [12, 12, 0, 0]);
  ctx.fill();
  ctx.stroke();
  // Evening sky visible through swung-open doorway
  const sky = ctx.createLinearGradient(0, 64, 0, 560);
  sky.addColorStop(0, '#3C5BA0');
  sky.addColorStop(0.65, '#9BA9E3');
  sky.addColorStop(1, '#FFD4A3');
  ctx.fillStyle = sky;
  ctx.fillRect(320, 64, 282, 520);
  ctx.fillStyle = '#48A173';
  ctx.beginPath();
  ctx.arc(366, 514, 54, 0, TAU);
  ctx.arc(542, 520, 48, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#D5A26E';
  ctx.fillRect(320, 540, 282, 44);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.strokeRect(320, 64, 282, 520);

  // Swung-open bold teal front door with raised panels & bright gold knob
  ctx.fillStyle = '#1D7874';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(320, 64);
  ctx.lineTo(436, 86);
  ctx.lineTo(436, 566);
  ctx.lineTo(320, 584);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Raised panels & glass inset
  ctx.fillStyle = '#B8E8FF';
  ctx.fillRect(342, 114, 70, 140);
  ctx.strokeRect(342, 114, 70, 140);
  ctx.fillStyle = '#155C59';
  ctx.fillRect(342, 294, 70, 210);
  ctx.strokeRect(342, 294, 70, 210);
  // Gold brass doorknob
  ctx.fillStyle = '#FFD23F';
  ctx.beginPath();
  ctx.arc(416, 358, 12, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Right wall console table + coat rack + teal tote bag + ceramic lamp + big potted plant
  ctx.fillStyle = '#9D6239';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(920, 434, 240, 28, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillRect(942, 462, 20, 118);
  ctx.strokeRect(942, 462, 20, 118);
  ctx.fillRect(1118, 462, 20, 118);
  ctx.strokeRect(1118, 462, 20, 118);
  // Bright yellow table lamp
  ctx.fillStyle = '#FFD23F';
  ctx.beginPath();
  ctx.ellipse(1040, 412, 32, 22, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFF7D6';
  ctx.beginPath();
  ctx.moveTo(990, 392);
  ctx.lineTo(1008, 322);
  ctx.lineTo(1072, 322);
  ctx.lineTo(1090, 392);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Framed bright wall art & cute brass sconce
  drawArtFrame(ctx, 974, 132, 132, 152, 'plant');
  drawPottedPlant(ctx, 1204, 594, 0.92, '#FF7E9D');
  drawWarmAmberGlow(ctx, 1040, 358, 520, 0.18);
}

// ── 2) DINING ROOM (Beats 2–5) — Vibrant mint-cream, teal wainscoting, coral curtains, sideboard! ──
function drawDiningBg(ctx: CanvasRenderingContext2D) {
  // Fresh warm cream-mint wall
  ctx.fillStyle = '#FFF6E8';
  ctx.fillRect(0, 0, W, 540);
  // Soft mint accent vertical bands
  ctx.fillStyle = 'rgba(38, 184, 168, 0.08)';
  for (let x = 0; x < W; x += 64) ctx.fillRect(x, 0, 28, 360);

  drawWainscoting(ctx, 360, 540, '#72B7B2');
  drawHardwoodFloor(ctx, 540);

  // Geometric braided dining rug under table
  ctx.fillStyle = '#26B8A8';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(180, 596);
  ctx.lineTo(1100, 596);
  ctx.lineTo(1220, 718);
  ctx.lineTo(60, 718);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#FFE499';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(214, 616);
  ctx.lineTo(1066, 616);
  ctx.stroke();

  // Panoramic center twilight window with glossy glass & coral curtains
  drawHomeWindow(ctx, 456, 76, 368, 224, true);

  // Charming wooden sideboard credenza peeking behind left & right edges
  ctx.fillStyle = '#B87245';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(68, 386, 220, 162, 10);
  ctx.fill();
  ctx.stroke();
  ctx.strokeRect(86, 406, 86, 120);
  ctx.strokeRect(184, 406, 86, 120);
  // Ceramic teapot + fruit bowl on sideboard
  ctx.fillStyle = '#FFD23F';
  ctx.beginPath();
  ctx.arc(138, 364, 22, 0, TAU);
  ctx.fill();
  ctx.stroke();
  drawPottedPlant(ctx, 232, 386, 0.56, '#FFFFFF');

  // Right floating shelf with dishes & trailing plant
  ctx.fillStyle = '#A8673C';
  ctx.fillRect(974, 344, 240, 20);
  ctx.strokeRect(974, 344, 240, 20);
  ctx.fillStyle = '#FF7E9D';
  ctx.beginPath();
  ctx.roundRect(1002, 304, 44, 40, 8);
  ctx.fill();
  ctx.stroke();
  drawPottedPlant(ctx, 1142, 344, 0.58, '#FFD23F');

  // Varied bright gallery wall frames (ZERO duplicate identical paintings!)
  drawArtFrame(ctx, 110, 118, 146, 174, 'sunset');
  drawArtFrame(ctx, 1020, 116, 146, 174, 'abstract');

  // Bold tiered amber pendant chandelier centered above table
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(640, 0);
  ctx.lineTo(640, 74);
  ctx.stroke();
  ctx.fillStyle = '#FFD23F';
  ctx.beginPath();
  ctx.moveTo(560, 126);
  ctx.quadraticCurveTo(640, 42, 720, 126);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFF7C2';
  ctx.beginPath();
  ctx.ellipse(640, 126, 26, 11, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();

  drawWarmAmberGlow(ctx, 640, 180, 680, 0.2);
}

// ── 3) LIVING ROOM COUCH (Beats 6, 8B, 9–11) — Plush rose-coral sofa, teal wall, bookshelf, clock! ──
function drawLivingRoomCouchBg(ctx: CanvasRenderingContext2D, tvGlowPhase = 0) {
  // Crisp sage-mint upper wall (inspired by @DearKennedi's high-contrast bright rooms!)
  ctx.fillStyle = '#DDF2EC';
  ctx.fillRect(0, 0, W, 550);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
  for (let x = 40; x < W; x += 220) ctx.fillRect(x, 0, 12, 376);

  drawWainscoting(ctx, 376, 550, '#FFFFFF');
  drawHardwoodFloor(ctx, 550);

  // Big patterned teal-and-cream area rug
  ctx.fillStyle = '#26B8A8';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(116, 594);
  ctx.lineTo(1164, 594);
  ctx.lineTo(1254, 718);
  ctx.lineTo(26, 718);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#FFF8EC';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(148, 616);
  ctx.lineTo(1132, 616);
  ctx.stroke();

  // Wide panoramic evening window centered left-mid behind couch
  drawHomeWindow(ctx, 274, 62, 344, 198, false);

  // Floating bookshelf packed with colorful bold-outlined books & trailing pothos plant
  ctx.fillStyle = '#B87245';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.fillRect(722, 196, 268, 20);
  ctx.strokeRect(722, 196, 268, 20);
  const bookCols = ['#FF6B9E', '#FFD23F', '#38BDF8', '#26B8A8', '#FF9F68'];
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = bookCols[i];
    ctx.fillRect(746 + i * 24, 140 + (i % 2) * 10, 22, 56 - (i % 2) * 10);
    ctx.strokeRect(746 + i * 24, 140 + (i % 2) * 10, 22, 56 - (i % 2) * 10);
  }
  drawPottedPlant(ctx, 928, 196, 0.56, '#FF7E9D');

  // Cute round mid-century wall clock right
  ctx.fillStyle = '#FFFFFF';
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.arc(1096, 134, 48, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFD23F';
  ctx.beginPath();
  ctx.arc(1096, 134, 6, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(1096, 134);
  ctx.lineTo(1096, 102);
  ctx.moveTo(1096, 134);
  ctx.lineTo(1122, 144);
  ctx.stroke();

  // Gallery frame above right side of couch
  drawArtFrame(ctx, 742, 232, 118, 92, 'hearts');
  drawArtFrame(ctx, 882, 232, 118, 92, 'sunset');

  // Tall brass tripod floor lamp left
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(112, 186);
  ctx.lineTo(112, 578);
  ctx.stroke();
  ctx.strokeStyle = '#FFD23F';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = '#FFF0B8';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(58, 196);
  ctx.lineTo(84, 98);
  ctx.lineTo(140, 98);
  ctx.lineTo(166, 196);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Potted corner monstera plant right
  drawPottedPlant(ctx, 1158, 592, 0.94, '#FFD23F');

  // Plush ROSE-CORAL bold-outlined sofa (inspired by Kennedi's crisp vibrant booth color!)
  ctx.save();
  // Walnut legs
  ctx.fillStyle = '#6B3E26';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.fillRect(216, 616, 30, 30);
  ctx.strokeRect(216, 616, 30, 30);
  ctx.fillRect(1034, 616, 30, 30);
  ctx.strokeRect(1034, 616, 30, 30);
  // Backrest outer shell
  ctx.fillStyle = '#E86882';
  ctx.beginPath();
  ctx.roundRect(210, 294, 860, 224, [36, 36, 14, 14]);
  ctx.fill();
  ctx.stroke();
  // Plush tufted seat back cushions
  ctx.fillStyle = '#F77E96';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.roundRect(242 + i * 268, 314, 258, 178, 26);
    ctx.fill();
    ctx.stroke();
  }
  // Patterned throw pillows tucked cleanly at sofa corners
  ctx.fillStyle = '#FFD23F';
  ctx.beginPath();
  ctx.roundRect(246, 386, 86, 86, 18);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#26B8A8';
  ctx.beginPath();
  ctx.roundRect(948, 386, 86, 86, 18);
  ctx.fill();
  ctx.stroke();
  // Rolled armrests
  ctx.fillStyle = '#DF5B76';
  ctx.beginPath();
  ctx.roundRect(172, 412, 84, 198, 28);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(1024, 412, 84, 198, 28);
  ctx.fill();
  ctx.stroke();
  // Seat base
  ctx.fillStyle = '#F2748E';
  ctx.beginPath();
  ctx.roundRect(228, 492, 824, 126, 20);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  drawWarmAmberGlow(ctx, 112, 165, 580, 0.26);
  if (tvGlowPhase > 0) {
    const tvA = 0.05 + 0.035 * Math.sin(tvGlowPhase * 10.5);
    ctx.fillStyle = Math.floor(tvGlowPhase * 2) % 2 === 0 ? `rgba(120, 210, 255, ${tvA})` : `rgba(255, 215, 145, ${tvA})`;
    ctx.fillRect(0, 0, W, H);
  }
}

function drawChairBack(ctx: CanvasRenderingContext2D, cx: number, topY: number, w = 144, h = 230) {
  ctx.save();
  ctx.fillStyle = '#1D7874';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(cx - w / 2, topY, 20, h, 8);
  ctx.roundRect(cx + w / 2 - 20, topY, 20, h, 8);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(cx - w / 2 - 4, topY, w + 8, 30, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#26948F';
  for (const dx of [-24, 0, 24]) {
    ctx.fillRect(cx + dx - 7, topY + 30, 14, h - 68);
    ctx.strokeRect(cx + dx - 7, topY + 30, 14, h - 68);
  }
  ctx.restore();
}

function drawDiningTable(ctx: CanvasRenderingContext2D, topY: number, leftX = 110, rightX = 1170) {
  ctx.save();
  ctx.fillStyle = 'rgba(20, 17, 24, 0.22)';
  ctx.fillRect(leftX + 28, topY + 46, rightX - leftX - 56, H - topY);

  ctx.fillStyle = '#C98A54';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(leftX + 44, topY);
  ctx.lineTo(rightX - 44, topY);
  ctx.lineTo(rightX, topY + 86);
  ctx.lineTo(leftX, topY + 86);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cream runner strip across table center
  ctx.fillStyle = '#FFF7E8';
  ctx.beginPath();
  ctx.moveTo(570, topY);
  ctx.lineTo(710, topY);
  ctx.lineTo(732, topY + 86);
  ctx.lineTo(548, topY + 86);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#8F5732';
  ctx.fillRect(leftX, topY + 86, rightX - leftX, 34);
  ctx.strokeRect(leftX, topY + 86, rightX - leftX, 34);
  ctx.fillStyle = '#734424';
  ctx.fillRect(leftX + 46, topY + 120, 34, H - topY);
  ctx.strokeRect(leftX + 46, topY + 120, 34, H - topY);
  ctx.fillRect(rightX - 80, topY + 120, 34, H - topY);
  ctx.strokeRect(rightX - 80, topY + 120, 34, H - topY);
  ctx.restore();
}

function drawNoodleBox(ctx: CanvasRenderingContext2D, cx: number, baseY: number, scale = 1, open = false) {
  ctx.save();
  ctx.translate(cx, baseY);
  ctx.scale(scale, scale);

  ctx.fillStyle = 'rgba(20, 17, 24, 0.22)';
  ctx.beginPath();
  ctx.ellipse(0, 6, 52, 11, 0, 0, TAU);
  ctx.fill();

  ctx.strokeStyle = '#9BA3AE';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(0, -68, 36, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(-36, 0);
  ctx.lineTo(36, 0);
  ctx.lineTo(48, -74);
  ctx.lineTo(-48, -74);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#EFE8DA';
  ctx.beginPath();
  ctx.moveTo(-14, 0);
  ctx.lineTo(36, 0);
  ctx.lineTo(48, -74);
  ctx.lineTo(14, -74);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (open) {
    ctx.fillStyle = '#F7F1E3';
    ctx.beginPath();
    ctx.moveTo(-48, -74);
    ctx.lineTo(-68, -98);
    ctx.lineTo(-14, -104);
    ctx.lineTo(0, -74);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(48, -74);
    ctx.lineTo(68, -98);
    ctx.lineTo(14, -104);
    ctx.lineTo(0, -74);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFD25A';
    ctx.beginPath();
    ctx.ellipse(0, -82, 42, 20, 0, Math.PI, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#C99032';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-26, -86);
    ctx.quadraticCurveTo(-8, -98, 12, -84);
    ctx.moveTo(-12, -79);
    ctx.quadraticCurveTo(8, -92, 28, -80);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(-48, -74);
    ctx.lineTo(-22, -92);
    ctx.lineTo(22, -92);
    ctx.lineTo(48, -74);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function drawChopsticks(ctx: CanvasRenderingContext2D, x: number, y: number, ang = 0.25, len = 112) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang);
  for (const off of [-6, 6]) {
    ctx.fillStyle = '#DEB179';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-len * 0.5, off - 3);
    ctx.lineTo(len * 0.5, off - 1);
    ctx.lineTo(len * 0.5, off + 2.5);
    ctx.lineTo(-len * 0.5, off + 3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function drawPopcornBowl(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#FFF3C4';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.8;
  for (const [px, py, pr] of [
    [-38, -22, 17],
    [-16, -34, 19],
    [10, -32, 20],
    [34, -22, 17],
    [-22, -16, 16],
    [2, -18, 18],
    [24, -14, 16],
  ] as const) {
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, TAU);
    ctx.fill();
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(-54, -18);
  ctx.lineTo(54, -18);
  ctx.lineTo(40, 48);
  ctx.lineTo(-40, 48);
  ctx.closePath();
  ctx.fillStyle = '#FAF3E3';
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#D94B4B';
  for (const sx of [-44, -14, 16, 44]) {
    ctx.fillRect(sx - 9, -22, 16, 76);
  }
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(-54, -18);
  ctx.lineTo(54, -18);
  ctx.lineTo(40, 48);
  ctx.lineTo(-40, 48);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

function drawCoffeeTable(ctx: CanvasRenderingContext2D, topY: number) {
  ctx.save();
  ctx.fillStyle = '#A8673C';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.roundRect(170, topY, 940, 56, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#7D4722';
  ctx.fillRect(190, topY + 56, 900, 34);
  ctx.strokeRect(190, topY + 56, 900, 34);
  ctx.restore();
}

// =========================================================================
// LOCKED TWO-PERSON WORLDS (NEVER delete Mom or teleport Momo!)
// =========================================================================

const DINING_MOM_X = 412;
const DINING_MOMO_X = 868;
const DINING_FOOT_Y = 890;
const DINING_SCALE = 0.51;

export function drawDiningWorld(
  ctx: CanvasRenderingContext2D,
  t: number,
  opts: {
    boxesOpen?: boolean;
    dropY?: number;
    momExpr?: 'sweet' | 'laugh' | 'worried';
    momTears?: number;
    momLookX?: number;
    momoExpr?: 'sweet' | 'laugh' | 'worried';
    momoMouth?: 'sweet' | 'laugh' | 'open' | 'worried';
    momoMouthOpen?: number;
    momoLookX?: number;
    momoLookY?: number;
    momoHeadTilt?: number;
    momoBrow?: [number, number];
    momoLid?: number;
    momoGripTable?: boolean;
    momoSlurp?: boolean;
    tearsFalling?: number;
    steam?: boolean;
  }
) {
  const {
    boxesOpen = true,
    dropY = 0,
    momExpr = 'sweet',
    momTears = 0,
    momLookX = 9,
    momoExpr = 'sweet',
    momoMouth = 'sweet',
    momoMouthOpen = 0,
    momoLookX = -0.78,
    momoLookY = 2,
    momoHeadTilt = -3,
    momoBrow,
    momoLid,
    momoGripTable = false,
    momoSlurp = false,
    tearsFalling = 0,
    steam = true,
  } = opts;

  drawDiningBg(ctx);
  drawChairBack(ctx, DINING_MOM_X, 290, 148, 250);
  drawChairBack(ctx, DINING_MOMO_X, 296, 144, 240);

  // Mom ALWAYS seated screen-left looking right!
  drawTealPoloMomPuppet(ctx, DINING_MOM_X, DINING_FOOT_Y, {
    facing: 'front',
    outfit: 'cream-cardigan',
    expr: momExpr,
    mouth: momExpr === 'laugh' ? 'laugh' : 'sweet',
    browLeft: momTears > 0.2 ? [-4, -12] : undefined,
    browRight: momTears > 0.2 ? [-4, -12] : undefined,
    lookX: momLookX,
    lookY: 3,
    headTiltDeg: 4,
    tears: momTears,
    hideLeftArm: true,
    hideRightArm: true,
    blink: blinkAt(t, 3.4, 0.3),
    scale: DINING_SCALE,
    time: t,
  });

  // Momo ALWAYS seated screen-right looking left!
  drawClaudePuppet(ctx, 'momo', DINING_MOMO_X, DINING_FOOT_Y + 10, {
    facing: 'front',
    momoOutfit: 'cream-brown',
    expr: momoExpr,
    mouth: momoMouth,
    mouthOpen: momoMouthOpen,
    browLeft: momoBrow,
    browRight: momoBrow,
    lidLeft: momoLid,
    lidRight: momoLid,
    lookX: momoLookX,
    lookY: momoLookY,
    headTiltDeg: momoHeadTilt,
    hideLeftArm: true,
    hideRightArm: true,
    blink: momoLid ? 0 : blinkAt(t, 3.0, 1.1),
    scale: DINING_SCALE + 0.01,
    time: t,
  });

  // Dining table & two plain white takeout noodle boxes
  drawDiningTable(ctx, 492, 110, 1170);
  drawNoodleBox(ctx, 498, 548 - dropY, 0.98, boxesOpen);
  if (!momoSlurp) {
    drawNoodleBox(ctx, 782, 548 - dropY, 0.98, boxesOpen);
    drawChopsticks(ctx, 566, 552, -0.18, 96);
    drawChopsticks(ctx, 714, 552, 0.18, 96);
  } else {
    drawChopsticks(ctx, 566, 552, -0.18, 96);
  }

  // Mom's custom tapered arms resting gently next to her noodle box
  withPuppetSpace(ctx, DINING_MOM_X, DINING_FOOT_Y, DINING_SCALE, 1300, () => {
    drawTaperedArm(ctx, [286, 504, 232, 578, 250, 628], 46, 40, MOM_CARDI, MOM_INK, MOM_CARDI_SHADE);
    drawRoundedHand(ctx, 254, 636, 24, MOM_SKIN, MOM_INK, 0.15);
    drawTaperedArm(ctx, [468, 504, 534, 578, 538, 630 - dropY], 46, 40, MOM_CARDI, MOM_INK, MOM_CARDI_SHADE);
    drawRoundedHand(ctx, 542, 638 - dropY, 25, MOM_SKIN, MOM_INK, 0.1);
  });

  // Momo's custom arms + EXACT mouth-locked noodle slurp inside puppet local coords!
  withPuppetSpace(ctx, DINING_MOMO_X, DINING_FOOT_Y + 10, DINING_SCALE + 0.01, 1300, () => {
    if (momoSlurp) {
      const slurpBob = Math.sin(t * 14) * 6;
      // Hold noodle box right beneath her chin/mouth (NOT nose!)
      drawNoodleBox(ctx, 316, 616, 1.56, true);
      // Long golden noodle locked DIRECTLY to Momo's ACTUAL mouth (378, 362)!
      ctx.save();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(378, 366);
      ctx.bezierCurveTo(384 + slurpBob, 424, 344 - slurpBob, 466, 336, 504);
      ctx.stroke();
      ctx.strokeStyle = '#FFD25A';
      ctx.lineWidth = 8.5;
      ctx.beginPath();
      ctx.moveTo(378, 366);
      ctx.bezierCurveTo(384 + slurpBob, 424, 344 - slurpBob, 466, 336, 504);
      ctx.stroke();
      ctx.restore();
      // Left arm cradling box
      drawTaperedArm(ctx, [300, 492, 212, 570, 224, 594], 50, 42, MOMO_CARDI, MOMO_INK, MOMO_CARDI_SHADE);
      drawRoundedHand(ctx, 224, 598, 28, MOMO_SKIN, MOMO_INK, 0.15);
      // Right arm holding chopsticks up right beside mouth!
      drawChopsticks(ctx, 470, 414 + slurpBob * 0.4, 0.2, 168);
      drawTaperedArm(ctx, [462, 492, 548, 542, 558, 434], 50, 42, MOMO_CARDI, MOMO_INK, MOMO_CARDI_SHADE);
      drawRoundedHand(ctx, 558, 426, 28, MOMO_SKIN, MOMO_INK, -0.2);
      // Happy tear drops on cheeks
      drawTearDrop(ctx, 304, 356, 1.15);
      drawTearDrop(ctx, 452, 356, 1.15);
    } else if (momoGripTable) {
      drawTaperedArm(ctx, [298, 492, 228, 578, 218, 636], 50, 42, MOMO_CARDI, MOMO_INK, MOMO_CARDI_SHADE);
      drawRoundedHand(ctx, 216, 646, 28, MOMO_SKIN, MOMO_INK, 0);
      drawTaperedArm(ctx, [462, 492, 532, 578, 542, 636], 50, 42, MOMO_CARDI, MOMO_INK, MOMO_CARDI_SHADE);
      drawRoundedHand(ctx, 544, 646, 28, MOMO_SKIN, MOMO_INK, 0);
    } else {
      drawTaperedArm(ctx, [300, 498, 224, 576, 220, 630], 48, 40, MOMO_CARDI, MOMO_INK, MOMO_CARDI_SHADE);
      drawRoundedHand(ctx, 214, 638, 25, MOMO_SKIN, MOMO_INK, -0.1);
      drawTaperedArm(ctx, [462, 498, 532, 576, 524, 630], 48, 40, MOMO_CARDI, MOMO_INK, MOMO_CARDI_SHADE);
      drawRoundedHand(ctx, 528, 638, 25, MOMO_SKIN, MOMO_INK, 0.1);
    }
  });

  if (tearsFalling > 0) {
    const d1 = (tearsFalling * 0.95) % 1;
    const d2 = ((tearsFalling + 0.45) * 0.95) % 1;
    drawTearDrop(ctx, 444, 342 + d1 * 124, 0.95 - d1 * 0.2);
    drawTearDrop(ctx, 834, 352 + d2 * 116, 0.95 - d2 * 0.2);
  }
  if (steam) {
    drawSteam(ctx, 498, 442 - dropY, t);
    if (!momoSlurp) drawSteam(ctx, 782, 442 - dropY, t + 0.5);
  }
}

export const COUCH_MOM_X = 456;
export const COUCH_MOMO_X = 824;
export const COUCH_MOM_FOOT_Y = 740;
export const COUCH_MOMO_FOOT_Y = 750;
export const COUCH_SCALE = 0.42;

export function drawCouchWorld(
  ctx: CanvasRenderingContext2D,
  t: number,
  opts: {
    tvGlow?: boolean;
    blanketPop?: number;
    momExpr?: 'sweet' | 'laugh';
    momLookX?: number;
    momLookY?: number;
    momoExpr?: PuppetExpr;
    momoMouth?: keyof typeof MOUTH_PATHS;
    momoLookX?: number;
    momoLookY?: number;
    momoHeadTilt?: number;
    momoPhone?: 'none' | 'typing' | 'low';
    momoPhoneBuzz?: boolean;
    momoBlink?: number;
  }
) {
  const {
    tvGlow = false,
    blanketPop = 0,
    momExpr = 'sweet',
    momLookX = 6,
    momLookY = 2,
    momoExpr = 'sweet',
    momoMouth,
    momoLookX = -0.35,
    momoLookY = 2,
    momoHeadTilt = -3,
    momoPhone = 'none',
    momoPhoneBuzz = false,
    momoBlink,
  } = opts;

  drawLivingRoomCouchBg(ctx, tvGlow ? t : 0);

  // Mom ALWAYS seated screen-left on the rose-coral sofa!
  drawTealPoloMomPuppet(ctx, COUCH_MOM_X, COUCH_MOM_FOOT_Y, {
    facing: 'front',
    outfit: 'cream-cardigan',
    expr: momExpr,
    lookX: momLookX,
    lookY: momLookY,
    headTiltDeg: 4,
    hideLeftArm: blanketPop > 0,
    hideRightArm: blanketPop > 0,
    blink: blinkAt(t, 3.2, 0.4),
    scale: COUCH_SCALE,
    time: t,
  });

  // Momo ALWAYS seated screen-right on the rose-coral sofa!
  drawClaudePuppet(ctx, 'momo', COUCH_MOMO_X, COUCH_MOMO_FOOT_Y, {
    facing: 'front',
    momoOutfit: 'cream-brown',
    expr: momoExpr,
    mouth: momoMouth ?? (momoExpr === 'laugh' ? 'laugh' : momoExpr === 'sweet' ? 'sweet' : undefined),
    lookX: momoLookX,
    lookY: momoLookY,
    headTiltDeg: momoHeadTilt,
    hideLeftArm: momoPhone !== 'none',
    hideRightArm: momoPhone !== 'none',
    blink: momoBlink ?? blinkAt(t, 3.0, 0.9),
    scale: COUCH_SCALE + 0.01,
    time: t,
  });

  // Cozy teal-and-cream knit blanket draped smoothly across BOTH laps!
  ctx.save();
  ctx.fillStyle = '#26B8A8';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(348, 480 - blanketPop);
  ctx.quadraticCurveTo(640, 444 - blanketPop, 932, 480 - blanketPop);
  ctx.lineTo(948, 622);
  ctx.lineTo(334, 622);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#FFF7E8';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(356, 514 - blanketPop * 0.5);
  ctx.quadraticCurveTo(640, 486 - blanketPop * 0.5, 924, 514 - blanketPop * 0.5);
  ctx.moveTo(346, 560);
  ctx.quadraticCurveTo(640, 540, 934, 560);
  ctx.stroke();
  ctx.restore();

  if (blanketPop > 0) {
    withPuppetSpace(ctx, COUCH_MOM_X, COUCH_MOM_FOOT_Y, COUCH_SCALE, 1300, () => {
      drawTaperedArm(ctx, [286, 500, 224, 580, 250, 646], 46, 40, MOM_CARDI, MOM_INK, MOM_CARDI_SHADE);
      drawRoundedHand(ctx, 256, 650, 26, MOM_SKIN, MOM_INK, 0.2);
      drawTaperedArm(ctx, [470, 500, 564, 566, 648, 608], 46, 40, MOM_CARDI, MOM_INK, MOM_CARDI_SHADE);
      drawRoundedHand(ctx, 658, 610, 26, MOM_SKIN, MOM_INK, -0.1);
    });
  }

  // Momo holding plain matte pink phone (BACK facing viewer — zero logo!) right in her own couch seat!
  if (momoPhone !== 'none') {
    const tap = momoPhone === 'typing' ? Math.sin(t * 22) * 3 : 0;
    const buzz = momoPhoneBuzz ? Math.sin(t * 68) * 3.5 : 0;
    const pyOff = momoPhone === 'low' ? 32 : 0;
    withPuppetSpace(ctx, COUCH_MOMO_X, COUCH_MOMO_FOOT_Y, COUCH_SCALE + 0.01, 1300, () => {
      drawTaperedArm(ctx, [300, 494, 236, 592, 326 + buzz, 616 + pyOff + tap], 48, 40, MOMO_CARDI, MOMO_INK, MOMO_CARDI_SHADE);
      drawTaperedArm(ctx, [462, 494, 524, 592, 434 + buzz, 616 + pyOff - tap], 48, 40, MOMO_CARDI, MOMO_INK, MOMO_CARDI_SHADE);
      drawPinkPhoneBack(ctx, 380 + buzz, 586 + pyOff, 102, 180, momoPhone === 'typing' ? -2 : 0);
      drawRoundedHand(ctx, 320 + buzz, 608 + pyOff + tap, 23, MOMO_SKIN, MOMO_INK, -0.15);
      drawRoundedHand(ctx, 440 + buzz, 608 + pyOff - tap, 23, MOMO_SKIN, MOMO_INK, 0.15);
    });
  }

  // Coffee table + blank striped popcorn bowl + angled tablet back
  drawCoffeeTable(ctx, 604);
  drawPopcornBowl(ctx, 640, 560, 0.98);
  ctx.fillStyle = '#252B36';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(968, 520);
  ctx.lineTo(1068, 512);
  ctx.lineTo(1056, 616);
  ctx.lineTo(956, 618);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

// Tablet POV insert framing Dad in his warm amber night-time truck cab
function drawTabletWithDad(ctx: CanvasRenderingContext2D, t: number, mode: 'wave' | 'point', localT: number) {
  // Crisp matching living room backdrop behind coffee table
  ctx.fillStyle = '#DDF2EC';
  ctx.fillRect(0, 0, W, 558);
  drawWainscoting(ctx, 380, 558, '#FFFFFF');
  ctx.fillStyle = '#A8673C';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.fillRect(0, 558, W, H - 558);
  ctx.strokeRect(-4, 558, W + 8, H - 550);

  ctx.fillStyle = 'rgba(20, 17, 24, 0.28)';
  ctx.beginPath();
  ctx.ellipse(640, 622, 360, 22, 0, 0, TAU);
  ctx.fill();

  ctx.fillStyle = '#252B36';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.roundRect(196, 68, 888, 546, 36);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#4B5563';
  ctx.beginPath();
  ctx.arc(640, 92, 6, 0, TAU);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(228, 108, 824, 466, 18);
  ctx.clip();

  const sky = ctx.createLinearGradient(0, 108, 0, 420);
  sky.addColorStop(0, '#1B2542');
  sky.addColorStop(0.65, '#2E3A63');
  sky.addColorStop(1, '#584B6E');
  ctx.fillStyle = sky;
  ctx.fillRect(228, 108, 824, 466);

  ctx.fillStyle = '#FFF5CC';
  for (let i = 0; i < 16; i++) {
    const sx = ((i * 73 + t * 18) % 820) + 230;
    const sy = 140 + (i % 5) * 32;
    ctx.globalAlpha = 0.35 + (i % 3) * 0.2;
    ctx.beginPath();
    ctx.arc(sx, sy, (i % 2) + 1.8, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  for (let i = 0; i < 3; i++) {
    const lx = ((i * 340 + 900 - t * 65) % 980) + 150;
    ctx.fillStyle = 'rgba(255, 200, 110, 0.22)';
    ctx.beginPath();
    ctx.arc(lx, 316, 26, 0, TAU);
    ctx.fill();
  }

  ctx.fillStyle = '#3B343E';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.fillRect(228, 108, 120, 466);
  ctx.fillRect(932, 108, 120, 466);
  ctx.fillRect(228, 108, 824, 42);
  ctx.strokeRect(228, 108, 824, 42);
  ctx.fillStyle = '#FFE499';
  ctx.beginPath();
  ctx.ellipse(640, 152, 48, 14, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#5C463B';
  ctx.beginPath();
  ctx.roundRect(450, 290, 340, 290, 42);
  ctx.fill();
  ctx.stroke();

  const cabGlow = ctx.createRadialGradient(640, 175, 20, 640, 310, 460);
  cabGlow.addColorStop(0, 'rgba(255, 214, 130, 0.34)');
  cabGlow.addColorStop(1, 'rgba(255, 160, 70, 0)');
  ctx.fillStyle = cabGlow;
  ctx.fillRect(228, 108, 824, 466);

  const dadX = 638;
  const dadFootY = mode === 'wave' ? 992 : 1036;
  const dadScale = mode === 'wave' ? 0.64 : 0.72 + Math.min(0.08, localT * 0.05);
  const waveAng = Math.sin(t * 7.5) * 0.22;

  drawPlaidDadPuppet(ctx, dadX, dadFootY, {
    facing: 'front',
    outfit: 'navy-henley',
    expr: mode === 'wave' ? 'laugh' : 'open',
    mouthOpen: mode === 'point' ? 0.35 + Math.sin(t * 14) * 0.14 : 0,
    squint: mode === 'point' ? 0.58 : 0,
    browLift: mode === 'wave' ? 6 : 0,
    lookX: mode === 'wave' ? 0 : 2,
    lookY: mode === 'point' ? 2 : 0,
    headTiltDeg: mode === 'wave' ? Math.sin(t * 3.5) * 2.5 : -3,
    hideRightArm: true,
    blink: blinkAt(t, 3.3, 0.9),
    scale: dadScale,
    time: t,
  });

  withPuppetSpace(ctx, dadX, dadFootY, dadScale, 1306, () => {
    if (mode === 'wave') {
      drawTaperedArm(ctx, [472, 488, 578, 496, 616 + waveAng * 56, 366], 54, 46, DAD_HENLEY, DAD_INK, '#253447');
      drawRoundedHand(ctx, 620 + waveAng * 64, 344, 30, DAD_SKIN, DAD_INK, waveAng - 0.15);
    } else {
      drawTaperedArm(ctx, [472, 488, 548, 546, 518, 412], 54, 46, DAD_HENLEY, DAD_INK, '#253447');
      ctx.save();
      ctx.translate(514, 386);
      ctx.rotate(-0.14);
      ctx.fillStyle = DAD_SKIN;
      ctx.strokeStyle = DAD_INK;
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.roundRect(-12, -52, 24, 56, 12);
      ctx.fill();
      ctx.stroke();
      drawRoundedHand(ctx, 0, 12, 28, DAD_SKIN, DAD_INK, 0.1);
      ctx.restore();
    }
  });

  ctx.strokeStyle = '#1E1A22';
  ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.arc(410, 620, 165, Math.PI * 1.15, Math.PI * 1.72);
  ctx.stroke();
  ctx.strokeStyle = '#3C3542';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(410, 620, 165, Math.PI * 1.15, Math.PI * 1.72);
  ctx.stroke();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.beginPath();
  ctx.moveTo(228, 108);
  ctx.lineTo(420, 108);
  ctx.lineTo(228, 320);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawPinkPhoneBack(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, rotDeg = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate((rotDeg * Math.PI) / 180);
  ctx.fillStyle = 'rgba(255, 232, 178, 0.35)';
  ctx.beginPath();
  ctx.roundRect(-w * 0.5 - 6, -h * 0.5 - 6, w + 12, h + 12, 24);
  ctx.fill();
  ctx.fillStyle = '#F2B4C6';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(-w * 0.5, -h * 0.5, w, h, 20);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#E69FB5';
  ctx.lineWidth = 3.8;
  ctx.beginPath();
  ctx.roundRect(-w * 0.4, -h * 0.42, w * 0.42, h * 0.28, 10);
  ctx.fill();
  ctx.stroke();
  for (const [cx, cy] of [
    [-w * 0.24, -h * 0.34],
    [-w * 0.24, -h * 0.21],
  ] as const) {
    ctx.fillStyle = '#2A2530';
    ctx.beginPath();
    ctx.arc(cx, cy, w * 0.08, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#6D7A8E';
    ctx.beginPath();
    ctx.arc(cx - 2, cy - 2, w * 0.025, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = '#FFF7D6';
  ctx.beginPath();
  ctx.arc(-w * 0.08, -h * 0.28, w * 0.032, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

// =========================================================================
// OVERLAYS
// =========================================================================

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
    const x0 = cx + (i - 1) * 26;
    const phase = (t * 0.85 + i * 0.33) % 1;
    const alpha = Math.sin(phase * Math.PI) * 0.82;
    const rise = phase * 86;
    ctx.strokeStyle = `rgba(255, 250, 236, ${alpha.toFixed(3)})`;
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.moveTo(x0, cy - rise);
    ctx.bezierCurveTo(x0 - 16, cy - rise - 22, x0 + 16, cy - rise - 46, x0, cy - rise - 66);
    ctx.stroke();
  }
  ctx.restore();
}

function drawTearDrop(ctx: CanvasRenderingContext2D, x: number, y: number, scale = 1) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#85DCFF';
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
  ctx.globalAlpha = Math.max(0, 1 - p * 0.65);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * TAU + 0.2;
    const r0 = 155 + p * 34;
    const r1 = 215 + p * 48;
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
  ctx.strokeStyle = '#3F7F8C';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.roundRect(-64, -30, 128, 60, 30);
  ctx.fill();
  ctx.stroke();
  for (let i = 0; i < 3; i++) {
    const bounce = Math.max(0, Math.sin(t * 7.2 - i * 1.05)) * 7;
    ctx.fillStyle = '#3F7F8C';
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
  ctx.fillStyle = 'rgba(22, 16, 28, 0.9)';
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
  const label = 'STAGE 2 VECTOR · S2 PART C';
  ctx.save();
  ctx.font = '900 14px "JetBrains Mono", monospace';
  const w = ctx.measureText(label).width + 26;
  ctx.fillStyle = 'rgba(34, 197, 94, 0.95)';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(W - w - 24, 22, w, 34, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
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

// =========================================================================
// MAIN STAGE 2 RENDERER — Section 2, Part C (0.00–24.20s local)
// =========================================================================

export function renderS2CNoodlesMovieNight(
  ctx: CanvasRenderingContext2D,
  tRaw: number,
  captionsOn = true,
  showBadge = true
) {
  const t = Math.max(0, Math.min(S2C_DURATION, tRaw));
  ctx.clearRect(0, 0, W, H);

  // ── BEAT 1 (0.00–1.90s): "Mom got a normal shift." — Real WALKING Mom stepping inside! ──
  if (t < 1.9) {
    const p = t / 1.9;
    ctx.save();
    applyCamera(ctx, 595 + p * 65, 356, 1.05 + p * 0.04);
    drawEntrywayBg(ctx);

    // Real articulated side-right WALK cycle (NO sliding!)
    const momX = 436 + p * 195;
    const momFootY = 642;
    const momScale = 0.36;
    ctx.fillStyle = 'rgba(20, 17, 24, 0.28)';
    ctx.beginPath();
    ctx.ellipse(momX, momFootY + 2, 54, 11, 0, 0, TAU);
    ctx.fill();

    drawTealPoloMomPuppet(ctx, momX, momFootY, {
      facing: 'side-right',
      outfit: 'cream-cardigan',
      pose: 'walk',
      walkCycle: t * 1.12,
      gait: 0.92,
      expr: 'sweet',
      lookX: 6,
      lookY: 0,
      headTiltDeg: 2,
      hideRightArm: true,
      blink: blinkAt(t, 3.2, 0.5),
      scale: momScale,
      time: t,
    });

    // Near arm carrying the plain kraft paper takeaway bag (bobbing cleanly with Mom's walk stride!)
    const bagBob = -Math.abs(Math.cos(t * 1.12 * TAU)) * 16;
    withPuppetSpace(ctx, momX, momFootY, momScale, 1300, () => {
      drawTaperedArm(ctx, [378, 505 + bagBob, 420, 590 + bagBob, 468, 668 + bagBob], 44, 38, MOM_CARDI, MOM_INK, MOM_CARDI_SHADE);
      // Plain kraft takeaway bag (zero text!)
      ctx.fillStyle = '#CFA16E';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.roundRect(416, 690 + bagBob, 152, 198, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#B88754';
      ctx.beginPath();
      ctx.moveTo(416, 690 + bagBob);
      ctx.lineTo(568, 690 + bagBob);
      ctx.lineTo(552, 718 + bagBob);
      ctx.lineTo(432, 718 + bagBob);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawRoundedHand(ctx, 470, 678 + bagBob, 25, MOM_SKIN, MOM_INK, 0.12);
    });

    ctx.restore();
    drawHudPill(ctx, 'ONE FRIDAY', ACCENT_GOLD);
  }
  // ── BEAT 2 (1.90–4.00s): "One Friday, she came home with noodles," (Locked dining world, focus Mom!) ──
  else if (t < 4.0) {
    const bl = t - 1.9;
    const p = easeOutCubic(bl / 2.1);
    const dropY = Math.max(0, 1 - easeOutCubic(bl / 0.8)) * 22;
    ctx.save();
    applyCamera(ctx, 560 - p * 22, 344 + p * 26, 1.12 + p * 0.06);
    drawDiningWorld(ctx, t, {
      boxesOpen: false,
      dropY,
      momExpr: 'sweet',
      momLookX: 8,
      momoExpr: 'sweet',
      momoLookX: -0.78,
      momoHeadTilt: -3,
      steam: true,
    });
    ctx.restore();
    drawHudPill(ctx, 'TAKEOUT NOODLES', ACCENT_GOLD);
  }
  // ── BEAT 3 (4.00–6.60s): "and I just blurted out that I was sorry." (Mom STAYS in frame! Zoom Momo!) ──
  else if (t < 6.6) {
    const bl = t - 4.0;
    const shake = getShake(bl, 0.3, 6, 0.16);
    const snap = easeOutCubic(bl / 0.28);
    const talking = bl >= 0.22 && bl <= 2.3;
    ctx.save();
    applyCamera(ctx, 738 + snap * 36, 336, 1.16 + snap * 0.18 + bl * 0.02, 0, shake.x, shake.y);
    drawDiningWorld(ctx, t, {
      boxesOpen: false,
      momExpr: 'sweet',
      momLookX: 10,
      momoExpr: 'worried',
      momoMouth: talking ? 'open' : 'worried',
      momoMouthOpen: talking ? 0.5 + Math.sin(t * 17) * 0.22 : 0.15,
      momoBrow: [-6, -18],
      momoLookX: -0.82,
      momoLookY: -1,
      momoHeadTilt: -3,
      momoGripTable: true,
      steam: true,
    });
    if (bl >= 0.3 && bl < 1.4) {
      drawComicBurst(ctx, DINING_MOMO_X, 326, (bl - 0.3) / 1.1);
    }
    ctx.restore();
    drawSticker(ctx, 252, 168, 'I’M SORRY!', springPop(bl - 0.35, 0.18), {
      bg: ACCENT_PINK,
      fg: '#FFFFFF',
      rot: -0.06,
      fontSize: 26,
    });
    drawHudPill(ctx, 'BLURTED IT OUT', ACCENT_PINK);
  }
  // ── BEAT 4 (6.60–8.80s): "We both cried into the noodles." (Locked wide two-shot!) ──
  else if (t < 8.8) {
    const bl = t - 6.6;
    ctx.save();
    applyCamera(ctx, 640, 344, 1.03 + (bl / 2.2) * 0.07);
    drawDiningWorld(ctx, t, {
      boxesOpen: true,
      momExpr: 'sweet',
      momTears: 0.96,
      momoExpr: 'sweet',
      momoBrow: [-4, -14],
      momoLookX: -0.78,
      momoLookY: 3,
      momoHeadTilt: -4,
      tearsFalling: bl,
      steam: true,
    });
    drawHeart(ctx, 640, 206 - bl * 10, 22 * springPop(bl - 0.18, 0.22));
    ctx.restore();
    drawHudPill(ctx, 'HAPPY TEARS', ACCENT_BLUE);
  }
  // ── BEAT 5 (8.80–10.60s): "Very gross, very nice." (Mom STAYS beside her! Noodle locked to mouth!) ──
  else if (t < 10.6) {
    const bl = t - 8.8;
    const bounce = Math.sin(Math.min(1, bl / 0.28) * Math.PI) * 0.05;
    ctx.save();
    applyCamera(ctx, 678, 344, 1.08 + bounce + bl * 0.03);
    drawDiningWorld(ctx, t, {
      boxesOpen: true,
      momExpr: 'laugh',
      momTears: 0.88,
      momLookX: 10,
      momoExpr: 'laugh',
      momoMouth: 'open',
      momoMouthOpen: 0.28,
      momoLid: 0.56,
      momoHeadTilt: 2,
      momoSlurp: true,
      steam: true,
    });
    drawSparkle(ctx, 272, 224, 24 * springPop(bl - 0.14, 0.2));
    drawSparkle(ctx, 1084, 210, 26 * springPop(bl - 0.28, 0.2));
    ctx.restore();
    drawSticker(ctx, 1020, 152, 'VERY NICE ✓', springPop(bl - 0.4, 0.18), {
      bg: ACCENT_GOLD,
      rot: 0.05,
      fontSize: 22,
    });
    drawHudPill(ctx, 'VERY GROSS, VERY NICE', ACCENT_PINK);
  }
  // ── BEAT 6 (10.60–12.80s): "So we started doing Friday movie nights," (Locked couch world!) ──
  else if (t < 12.8) {
    const bl = t - 10.6;
    const blanketPop = Math.sin(Math.min(1, bl / 0.35) * Math.PI) * 18;
    ctx.save();
    applyCamera(ctx, 640, 344, 1.03 + (bl / 2.2) * 0.06);
    drawCouchWorld(ctx, t, {
      tvGlow: true,
      blanketPop: Math.max(0.5, blanketPop),
      momExpr: 'sweet',
      momoExpr: 'sweet',
    });
    ctx.restore();
    drawSticker(ctx, 252, 148, 'FRIDAY MOVIE NIGHT', springPop(bl - 0.18, 0.2), {
      bg: ACCENT_GOLD,
      rot: -0.04,
      fontSize: 20,
    });
    drawHudPill(ctx, 'MOVIE NIGHT', ACCENT_GOLD);
  }
  // ── BEAT 7 (12.80–15.00s): "with Dad on video from his truck," (Tablet insert!) ──
  else if (t < 15.0) {
    const bl = t - 12.8;
    ctx.save();
    applyCamera(ctx, 640, 344, 1.02 + (bl / 2.2) * 0.08);
    drawTabletWithDad(ctx, t, 'wave', bl);
    ctx.restore();
    const pillPop = springPop(bl - 0.08, 0.2);
    if (pillPop > 0.02) {
      ctx.save();
      ctx.translate(988, 130);
      ctx.scale(pillPop, pillPop);
      ctx.fillStyle = 'rgba(20, 18, 28, 0.9)';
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
  // ── BEAT 8 (15.00–17.60s): "asking who the guy in the movie was every five minutes." (D -> E at 16.4) ──
  else if (t < 17.6) {
    const bl = t - 15.0;
    if (bl < 1.4) {
      const shake = getShake(bl, 0.1, 6, 0.14);
      ctx.save();
      applyCamera(ctx, 640, 342, 1.04 + bl * 0.05, 0, shake.x, shake.y);
      drawTabletWithDad(ctx, t, 'point', bl);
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
      ctx.save();
      applyCamera(ctx, 640, 344, 1.04 + b2 * 0.05);
      drawCouchWorld(ctx, t, {
        tvGlow: true,
        momExpr: 'laugh',
        momLookX: 11,
        momLookY: 5,
        momoExpr: 'laugh',
        momoLookX: 0.85,
        momoLookY: 5,
        momoHeadTilt: 4,
      });
      ctx.restore();
      drawSticker(ctx, 992, 174, 'WHO’S THAT GUY?!', springPop(b2 - 0.06, 0.16), {
        bg: ACCENT_BLUE,
        fg: '#FFFFFF',
        rot: 0.05,
        fontSize: 21,
      });
      drawHudPill(ctx, 'COUCH LAUGHS', ACCENT_PINK);
    }
  }
  // ── BEAT 9 (17.60–20.40s): "I messaged Birdie..." (Mom STAYS right on the couch! Camera zooms Momo!) ──
  else if (t < 20.4) {
    const bl = t - 17.6;
    ctx.save();
    applyCamera(ctx, 738 + bl * 14, 346, 1.32 + (bl / 2.8) * 0.1);
    drawCouchWorld(ctx, t, {
      momExpr: 'sweet',
      momLookX: 6,
      momLookY: 4,
      momoExpr: 'sweet',
      momoLookX: 0,
      momoLookY: 5,
      momoHeadTilt: 2,
      momoPhone: 'typing',
    });
    ctx.restore();
    drawBirdieAvatar(ctx, 214, 166, 50, springPop(bl - 0.06, 0.2));
    drawBubble(
      ctx,
      336,
      284,
      ['“Can’t chat Fridays anymore,', 'it’s family night now!”'],
      springPop(bl - 0.24, 0.2),
      { bg: '#FFF0F5', border: ACCENT_PINK, fontSize: 19, width: 348 }
    );
    if (bl >= 2.38) {
      drawSticker(ctx, 1020, 206, 'SENT ✓', springPop(bl - 2.38, 0.16), {
        bg: ACCENT_BLUE,
        fg: '#FFFFFF',
        rot: 0.05,
        fontSize: 22,
      });
    }
    drawHudPill(ctx, 'TEXTING BIRDIE', ACCENT_PINK);
  }
  // ── BEAT 10 (20.40–22.40s): "with three little hearts." (Same couch! Closer push on Momo!) ──
  else if (t < 22.4) {
    const bl = t - 20.4;
    const p = easeOutCubic(bl / 2.0);
    ctx.save();
    applyCamera(ctx, 766 + p * 16, 358 - p * 26, 1.46 + p * 0.1);
    drawCouchWorld(ctx, t, {
      momExpr: 'sweet',
      momLookX: 6,
      momLookY: 4,
      momoExpr: 'sweet',
      momoLookX: 0,
      momoLookY: -2,
      momoHeadTilt: -3,
      momoPhone: 'low',
    });
    ctx.restore();
    const hTimes = [0.12, 0.62, 1.12];
    const hX = [988, 1054, 1004];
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
  // ── BEAT 11 (22.40–24.20s): "I thought she'd be happy for me." (Intimate zoom into Momo IN THE SAME COUCH!) ──
  else {
    const bl = t - 22.4;
    const p = easeOutCubic(bl / 1.8);
    ctx.save();
    applyCamera(ctx, 816, 316, 1.85 + p * 0.25);
    drawCouchWorld(ctx, t, {
      momExpr: 'sweet',
      momLookX: 6,
      momoExpr: 'sweet',
      momoLookX: 0,
      momoLookY: 4,
      momoHeadTilt: 2,
      momoPhone: 'low',
    });
    drawWarmAmberGlow(ctx, COUCH_MOMO_X, 326, 340, 0.24);
    ctx.restore();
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

  if (showBadge) drawStage2Badge(ctx);
  if (captionsOn) drawCaptions(ctx, t);
}
