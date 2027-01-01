import { CastId, ShowcaseExpr } from './wardrobeMap';
import {
  drawOriginalBackHair,
  drawOriginalHeadAndFace,
  ORIG_INK,
  ORIG_K,
  ORIG_SKIN,
} from './originalHeads';

export const INK = ORIG_INK; // '#111111' verbatim from 6 Calm Tricks video
const NPC_INK = '#6C5E64'; // Softer muted outline for background/crowd NPCs
let activeInk = INK;
let activeLineMul = 1;
const K = ORIG_K; // 500 / 591

// Verbatim silhouette paths from src/video/characters.ts (slim, cute, NO wide hips!)
const HEAD_PATH = 'M133 165q0 82 67 85q67-3 67-85q0-75-67-75t-67 75';
const TORSO_SLIM = 'M183 268Q162 280 164 310q12 40-5 98h86q-18-55-2-95q-8-35-27-45z';
const TORSO_MAN = 'M176 266Q150 278 152 312q10 42-2 96h100q-12-54-2-96q2-34-24-46z';
const LEGS_FULL = 'M157 405H245L264 635H219L201 470L184 635H138Z';
const LEGS_MAN = 'M150 405H250L264 635H218L200 476L182 635H136Z';
const LEG_LEFT_BARE = 'M157 405H200L199 470L184 635H138Z';
const LEG_RIGHT_BARE = 'M202 405H245L264 635H219L203 470Z';

export interface CastDrawOpts {
  outfitId?: string;
  expr?: ShowcaseExpr;
  blink?: number;
  mouthOpen?: number;
  breath?: number;
  lookX?: number;
  lookY?: number;
  scale?: number;
  flipX?: boolean;
  shadow?: boolean;
  applyAgeScale?: boolean;
}

const SKIN_MAP: Record<CastId, string> = {
  momo: ORIG_SKIN,
  tori: ORIG_SKIN,
  mom: ORIG_SKIN,
  msCole: '#f3c7ae',
  dad: '#f2cbb0',
  mrGrant: '#9b6c51',
  officer: '#d99e7c',
  realLaura: '#f4ceb9',
  torisMom: '#f0c0a0',
  secretary: '#e8b99c',
  rosie: '#f5ccb4',
  npcStudentA: '#e5bea6',
  npcStudentB: '#cfa389',
  npcStudentC: '#edd0ba',
};

function isNpcCast(castId: CastId): boolean {
  return castId === 'npcStudentA' || castId === 'npcStudentB' || castId === 'npcStudentC';
}

export function getCastAgeHeightScale(castId: CastId): number {
  switch (castId) {
    case 'momo':
      return 1.0;
    case 'tori':
      return 1.01;
    case 'realLaura':
      return 1.08;
    case 'mom':
      return 1.09;
    case 'msCole':
      return 1.1;
    case 'officer':
      return 1.11;
    case 'mrGrant':
      return 1.12;
    case 'dad':
      return 1.13;
    case 'torisMom':
      return 1.08;
    case 'secretary':
      return 1.07;
    case 'rosie':
      return 0.98;
    case 'npcStudentA':
      return 0.99;
    case 'npcStudentB':
      return 1.04;
    case 'npcStudentC':
      return 0.97;
  }
}

const pCache = new Map<string, Path2D>();
function P(ctx: CanvasRenderingContext2D, d: string, fill?: string | null, stroke = true) {
  let p = pCache.get(d);
  if (!p) {
    p = new Path2D(d);
    pCache.set(d, p);
  }
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill(p);
  }
  if (stroke) ctx.stroke(p);
}

function E(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  fill: string,
  stroke = false
) {
  ctx.beginPath();
  ctx.ellipse(x, y, Math.max(rx, 0), Math.max(ry, 0), 0, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) ctx.stroke();
}

function clipPath(ctx: CanvasRenderingContext2D, d: string, fn: () => void) {
  ctx.save();
  let p = pCache.get(d);
  if (!p) {
    p = new Path2D(d);
    pCache.set(d, p);
  }
  ctx.clip(p);
  fn();
  ctx.restore();
}

function drawCurvedArmTube(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  cx: number,
  cy: number,
  x2: number,
  y2: number,
  thickness: number,
  fill: string,
  outline = true
) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (outline) {
    ctx.strokeStyle = activeInk;
    ctx.lineWidth = thickness + 7.6 * activeLineMul;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.stroke();
  }
  ctx.strokeStyle = fill;
  ctx.lineWidth = thickness;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.stroke();
  ctx.restore();
}

// Verbatim drawSculptedHand ('relaxed') from src/video/characters.ts
function drawOriginalHand(
  ctx: CanvasRenderingContext2D,
  hx: number,
  hy: number,
  angle: number,
  side: -1 | 1,
  skin: string
) {
  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate(angle);
  ctx.scale(side, 1);
  ctx.fillStyle = skin;
  ctx.strokeStyle = activeInk;
  ctx.lineWidth = 3.4 * activeLineMul;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-9.5, -7);
  ctx.quadraticCurveTo(-11, 6, -7.5, 16);
  ctx.quadraticCurveTo(-1, 21, 6.5, 17);
  ctx.quadraticCurveTo(11, 9, 9.5, -6);
  ctx.quadraticCurveTo(0, -11, -9.5, -7);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Gentle inner thumb curve
  ctx.beginPath();
  ctx.ellipse(-9, 1, 4.6, 7.2, 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Soft knuckle crease
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(75,36,53,0.35)';
  ctx.beginPath();
  ctx.moveTo(-1, 7);
  ctx.lineTo(-1, 15);
  ctx.moveTo(4, 6);
  ctx.lineTo(4, 14);
  ctx.stroke();
  ctx.restore();
}

function drawArm(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  tx: number,
  ty: number,
  side: -1 | 1,
  sleeveCol: string,
  skin: string,
  sleeveMode: 'long' | 'short' | 'stripe-long' | 'strap' | 'threequarter' = 'long',
  stripeCol = '#FFFFFF',
  cuffCol?: string
) {
  const mx = (sx + tx) * 0.5;
  const my = (sy + ty) * 0.5;
  const cx = mx + side * 20;
  const cy = my + 12;

  if (sleeveMode === 'long' || sleeveMode === 'stripe-long') {
    drawCurvedArmTube(ctx, sx, sy, cx, cy, tx, ty, 20.5, sleeveCol);
    if (sleeveMode === 'stripe-long') {
      ctx.save();
      ctx.strokeStyle = stripeCol;
      ctx.lineWidth = 10;
      ctx.lineCap = 'butt';
      for (const frac of [0.22, 0.42, 0.62, 0.8]) {
        const px = (1 - frac) * (1 - frac) * sx + 2 * (1 - frac) * frac * cx + frac * frac * tx;
        const py = (1 - frac) * (1 - frac) * sy + 2 * (1 - frac) * frac * cy + frac * frac * ty;
        const dx = 2 * (1 - frac) * (cx - sx) + 2 * frac * (tx - cx);
        const dy = 2 * (1 - frac) * (cy - sy) + 2 * frac * (ty - cy);
        const ang = Math.atan2(dy, dx);
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(ang);
        ctx.fillStyle = stripeCol;
        ctx.fillRect(-4.5, -9.8, 9, 19.6);
        ctx.restore();
      }
      ctx.restore();
    }
    ctx.save();
    const cuffAng = Math.atan2(ty - cy, tx - cx);
    ctx.translate(tx, ty);
    ctx.rotate(cuffAng);
    ctx.fillStyle = cuffCol ?? 'rgba(255,255,255,0.42)';
    ctx.strokeStyle = activeInk;
    ctx.lineWidth = cuffCol ? 2.2 * activeLineMul : 0;
    ctx.beginPath();
    ctx.roundRect(-8, -10.5, 9.5, 21, 4);
    ctx.fill();
    if (cuffCol) ctx.stroke();
    ctx.restore();
  } else if (sleeveMode === 'threequarter') {
    drawCurvedArmTube(ctx, sx, sy, cx, cy, tx, ty, 16.5, skin);
    const tCap = 0.68;
    const bx = (1 - tCap) * (1 - tCap) * sx + 2 * (1 - tCap) * tCap * cx + tCap * tCap * tx;
    const by = (1 - tCap) * (1 - tCap) * sy + 2 * (1 - tCap) * tCap * cy + tCap * tCap * ty;
    drawCurvedArmTube(ctx, sx, sy, (sx + bx) * 0.5 + side * 8, (sy + by) * 0.5 + 4, bx, by, 21.5, sleeveCol);
  } else if (sleeveMode === 'strap') {
    drawCurvedArmTube(ctx, sx, sy, cx, cy, tx, ty, 16.5, skin);
  } else {
    drawCurvedArmTube(ctx, sx, sy, cx, cy, tx, ty, 16.5, skin);
    const tCap = 0.42;
    const bx = (1 - tCap) * (1 - tCap) * sx + 2 * (1 - tCap) * tCap * cx + tCap * tCap * tx;
    const by = (1 - tCap) * (1 - tCap) * sy + 2 * (1 - tCap) * tCap * cy + tCap * tCap * ty;
    drawCurvedArmTube(ctx, sx, sy, (sx + bx) * 0.5 + side * 6, (sy + by) * 0.5 + 4, bx, by, 23, sleeveCol);
  }

  const tangentAng = Math.atan2(ty - cy, tx - cx);
  const autoHandAng = (tangentAng - Math.PI / 2) * 0.35;
  drawOriginalHand(ctx, tx, ty, autoHandAng, side, skin);
}

// ── Cute Drawing Motifs (strawberries, hearts, stars, bows, plaid) ───────────
function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, fill: string, stroke = true) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.beginPath();
  ctx.moveTo(0, 6);
  ctx.bezierCurveTo(-10, -2, -10, -10, -4, -10);
  ctx.bezierCurveTo(-1, -10, 0, -6, 0, -5);
  ctx.bezierCurveTo(0, -6, 1, -10, 4, -10);
  ctx.bezierCurveTo(10, -10, 10, -2, 0, 6);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6 / s;
    ctx.stroke();
  }
  ctx.restore();
}

function drawStrawberry(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#F0385E';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.0 / s;
  ctx.beginPath();
  ctx.moveTo(0, -8);
  ctx.bezierCurveTo(9, -8, 10, 4, 0, 12);
  ctx.bezierCurveTo(-10, 4, -9, -8, 0, -8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // tiny leafy top
  ctx.fillStyle = '#4EBA64';
  ctx.beginPath();
  ctx.moveTo(-7, -7);
  ctx.lineTo(-3, -12);
  ctx.lineTo(0, -8);
  ctx.lineTo(3, -12);
  ctx.lineTo(7, -7);
  ctx.closePath();
  ctx.fill();
  // golden seeds
  ctx.fillStyle = '#FFE46B';
  [
    [-3, -1],
    [3, -1],
    [0, 3],
    [-2.5, 6],
    [2.5, 6],
  ].forEach(([sx, sy]) => {
    ctx.beginPath();
    ctx.arc(sx, sy, 1.15, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}

function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, fill: string, stroke = true) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const ang = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = Math.cos(ang) * rad;
    const py = Math.sin(ang) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.0;
    ctx.stroke();
  }
  ctx.restore();
}

function drawBow(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, fill: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = fill;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.9 / s;
  // left & right loops
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-12, -7);
  ctx.lineTo(-12, 7);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(12, -7);
  ctx.lineTo(12, 7);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 3.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawBearIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#C88255';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6 / s;
  E(ctx, -6, -6, 3.2, 3.2, '#C88255', true);
  E(ctx, 6, -6, 3.2, 3.2, '#C88255', true);
  E(ctx, 0, 0, 7.5, 6.2, '#C88255', true);
  E(ctx, 0, 1.5, 3.2, 2.2, '#FFE8D2', false);
  E(ctx, -2.5, -1, 1.1, 1.1, INK, false);
  E(ctx, 2.5, -1, 1.1, 1.1, INK, false);
  ctx.restore();
}

function drawFlower(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, petalCol: string, centerCol = '#FFE066') {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = petalCol;
  for (let i = 0; i < 5; i++) {
    const a = (i * Math.PI * 2) / 5;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.72, r * 0.48, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = centerCol;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.36, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawPlaidOverlay(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  w: number,
  h: number,
  lineA: string,
  lineB: string,
  step = 18
) {
  ctx.save();
  ctx.strokeStyle = lineA;
  ctx.lineWidth = 5;
  for (let x = x0; x <= x0 + w; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, y0);
    ctx.lineTo(x, y0 + h);
    ctx.stroke();
  }
  for (let y = y0; y <= y0 + h; y += step) {
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(x0 + w, y);
    ctx.stroke();
  }
  ctx.strokeStyle = lineB;
  ctx.lineWidth = 1.6;
  for (let x = x0 + step / 2; x <= x0 + w; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, y0);
    ctx.lineTo(x, y0 + h);
    ctx.stroke();
  }
  for (let y = y0 + step / 2; y <= y0 + h; y += step) {
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(x0 + w, y);
    ctx.stroke();
  }
  ctx.restore();
}

// ── Cute Footwear matching exact 6 Calm Tricks proportions ───────────────────
type ShoeKind = 'sneaker' | 'maryjane' | 'flat' | 'boot' | 'bunny' | 'bear';
function drawFootwear(
  ctx: CanvasRenderingContext2D,
  ax: number,
  ay: number,
  color: string,
  kind: ShoeKind = 'sneaker',
  bows = false,
  soleCol = '#FFFFFF'
) {
  ctx.save();
  ctx.translate(ax, ay);
  ctx.strokeStyle = activeInk;
  ctx.lineWidth = 3.5 * activeLineMul;
  ctx.lineJoin = 'round';

  if (kind === 'bunny') {
    // Fluffy bunny slipper!
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(-25, -5, 50, 27, 13);
    ctx.fill();
    ctx.stroke();
    // ears
    E(ctx, -11, -10, 5.5, 11, color, true);
    E(ctx, 11, -10, 5.5, 11, color, true);
    E(ctx, -11, -9, 2.8, 6.5, '#FF9EC2', false);
    E(ctx, 11, -9, 2.8, 6.5, '#FF9EC2', false);
    // cute eyes + pink nose
    E(ctx, -6, 6, 2, 2, INK, false);
    E(ctx, 6, 6, 2, 2, INK, false);
    E(ctx, 0, 9.5, 3, 2.1, '#FF6F9F', false);
    ctx.restore();
    return;
  }

  if (kind === 'bear') {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(-25, -5, 50, 27, 13);
    ctx.fill();
    ctx.stroke();
    E(ctx, -13, -7, 6.5, 6.5, color, true);
    E(ctx, 13, -7, 6.5, 6.5, color, true);
    E(ctx, 0, 10, 7.5, 5.5, '#FFE8D2', false);
    E(ctx, -7, 4, 2, 2, INK, false);
    E(ctx, 7, 4, 2, 2, INK, false);
    E(ctx, 0, 8.5, 2.6, 2, INK, false);
    ctx.restore();
    return;
  }

  if (kind === 'boot') {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(-22, -52, 44, 72, 10);
    ctx.fill();
    ctx.stroke();
    // thick lug sole
    ctx.fillStyle = '#332028';
    ctx.beginPath();
    ctx.roundRect(-24, 12, 49, 10, 4);
    ctx.fill();
    ctx.stroke();
    // subtle laces
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 2;
    for (const ly of [-38, -26, -14, -2]) {
      ctx.beginPath();
      ctx.moveTo(-7, ly);
      ctx.lineTo(7, ly);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  if (kind === 'flat') {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(-23, 2, 48, 20, 10);
    ctx.fill();
    ctx.stroke();
    // crisp low sole + flat bow
    ctx.fillStyle = '#294833';
    ctx.beginPath();
    ctx.roundRect(-23, 17, 48, 5.5, 3);
    ctx.fill();
    ctx.stroke();
    if (bows) drawBow(ctx, 2, 6, 0.72, '#A7F0C4');
    ctx.restore();
    return;
  }

  if (kind === 'maryjane') {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(-24, -2, 50, 24, 11);
    ctx.fill();
    ctx.stroke();
    // crisp strap
    ctx.fillStyle = color;
    ctx.fillRect(-18, -3, 36, 5.5);
    ctx.strokeRect(-18, -3, 36, 5.5);
    E(ctx, 11, -0.5, 2.5, 2.5, '#FFE066', false);
    ctx.fillStyle = soleCol;
    ctx.beginPath();
    ctx.roundRect(-23, 15, 48, 7, 4);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    return;
  }

  // Exact cute rounded 6 Calm Tricks sneaker
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(-24, -4, 52, 25, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = soleCol;
  ctx.beginPath();
  ctx.roundRect(-23, 14, 50, 7.5, 4);
  ctx.fill();
  ctx.stroke();
  if (bows) {
    P(ctx, 'M2 0l-12-6v12zm0 0l12-6v12z', color);
  }
  ctx.restore();
}

function drawLegWarmers(
  ctx: CanvasRenderingContext2D,
  color: string,
  ribCol: string,
  startY = 515,
  sockTopY?: number,
  sockCol?: string
) {
  if (sockTopY && sockCol) {
    clipPath(ctx, LEG_LEFT_BARE, () => {
      ctx.fillStyle = sockCol;
      ctx.fillRect(130, sockTopY, 80, 645 - sockTopY);
    });
    clipPath(ctx, LEG_RIGHT_BARE, () => {
      ctx.fillStyle = sockCol;
      ctx.fillRect(195, sockTopY, 80, 645 - sockTopY);
    });
  }
  // Scrunched fluffy leg warmers around calves
  for (const [lx, rx] of [
    [135, 187],
    [214, 267],
  ]) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(lx + 7, startY);
    ctx.lineTo(rx - 7, startY);
    ctx.quadraticCurveTo(rx + 2, startY + 38, rx - 1, startY + 62);
    ctx.quadraticCurveTo(rx + 4, startY + 92, rx, 636);
    ctx.lineTo(lx, 636);
    ctx.quadraticCurveTo(lx - 4, startY + 92, lx + 1, startY + 62);
    ctx.quadraticCurveTo(lx - 2, startY + 38, lx + 7, startY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = ribCol;
    ctx.lineWidth = 2.0;
    for (const fy of [startY + 24, startY + 52, startY + 80, startY + 104]) {
      if (fy < 626) {
        ctx.beginPath();
        ctx.moveTo(lx + 4, fy);
        ctx.quadraticCurveTo((lx + rx) / 2, fy + 6, rx - 4, fy);
        ctx.stroke();
      }
    }
    ctx.restore();
  }
}

function drawCrewSocks(ctx: CanvasRenderingContext2D, color: string, startY = 550, stripeCol?: string) {
  clipPath(ctx, LEG_LEFT_BARE, () => {
    ctx.fillStyle = color;
    ctx.fillRect(130, startY, 80, 645 - startY);
    if (stripeCol) {
      ctx.fillStyle = stripeCol;
      ctx.fillRect(130, startY + 6, 80, 7);
      ctx.fillRect(130, startY + 17, 80, 5);
    }
  });
  clipPath(ctx, LEG_RIGHT_BARE, () => {
    ctx.fillStyle = color;
    ctx.fillRect(195, startY, 80, 645 - startY);
    if (stripeCol) {
      ctx.fillStyle = stripeCol;
      ctx.fillRect(195, startY + 6, 80, 7);
      ctx.fillRect(195, startY + 17, 80, 5);
    }
  });
  // crisp sock top rim lines
  P(ctx, `M144 ${startY}h47M210 ${startY}h47`, null);
}

function drawPleatedSkirt(
  ctx: CanvasRenderingContext2D,
  color: string,
  hemY = 482,
  pleatCol?: string,
  plaidA?: string,
  plaidB?: string,
  laceHem = false
) {
  const flare = (hemY - 402) * 0.22;
  const skirtPath = `M156 402H246L${246 + flare} ${hemY}H${156 - flare}Z`;
  clipPath(ctx, skirtPath, () => {
    ctx.fillStyle = color;
    ctx.fillRect(110, 398, 180, hemY - 392);
    if (plaidA && plaidB) {
      drawPlaidOverlay(ctx, 118, 400, 164, hemY - 398, plaidA, plaidB, 20);
    }
    if (pleatCol) {
      ctx.strokeStyle = pleatCol;
      ctx.lineWidth = 2.4;
      for (const px of [170, 185, 201, 217, 232]) {
        ctx.beginPath();
        ctx.moveTo(px, 404);
        ctx.lineTo(px + (px - 201) * 0.22, hemY);
        ctx.stroke();
      }
    }
  });
  P(ctx, skirtPath, null);
  if (laceHem) {
    ctx.save();
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.0;
    const xL = 156 - flare;
    const xR = 246 + flare;
    const steps = 8;
    const sw = (xR - xL) / steps;
    ctx.beginPath();
    for (let i = 0; i < steps; i++) {
      ctx.moveTo(xL + i * sw, hemY - 1);
      ctx.quadraticCurveTo(xL + (i + 0.5) * sw, hemY + 11, xL + (i + 1) * sw, hemY - 1);
    }
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

// ── Heads for Non-Original Supporting Cast (100% Matching 6 Calm Tricks Style!) ─
function drawMatchingHeadBack(ctx: CanvasRenderingContext2D, castId: CastId) {
  if (castId === 'msCole') {
    P(ctx, 'M126 156C106 238 118 282 146 294h108c28-12 40-56 20-138z', '#B82E20');
  } else if (castId === 'officer') {
    E(ctx, 250, 216, 22, 20, '#2C2A2E', true);
  } else if (castId === 'realLaura') {
    P(ctx, 'M128 162C112 222 122 262 150 272h100c28-10 38-50 22-110z', '#C4C8D0');
  } else if (castId === 'torisMom') {
    P(ctx, 'M126 156C106 226 116 278 144 294h112c28-16 38-68 18-138z', '#7B462B');
  } else if (castId === 'secretary') {
    P(ctx, 'M128 160C114 218 124 256 150 266h100c26-10 36-48 22-106z', '#3A2825');
  } else if (castId === 'rosie') {
    // Low bouncy auburn ponytail
    E(ctx, 256, 204, 24, 34, '#A9442D', true);
    E(ctx, 242, 186, 9, 9, '#E09F7D', true);
  } else if (castId === 'npcStudentA') {
    // Rounded shoulder-length dusty-brown hair
    P(ctx, 'M128 166C116 218 126 254 152 264h96c26-10 36-46 24-98z', '#76615A');
  } else if (castId === 'npcStudentB') {
    for (const ex of [131, 269]) E(ctx, ex, 190, 12, 15, SKIN_MAP.npcStudentB, true);
  } else if (castId === 'npcStudentC') {
    // Soft low bun
    E(ctx, 200, 92, 24, 20, '#8A7B74', true);
  } else if (castId === 'dad') {
    for (const ex of [130, 270]) {
      E(ctx, ex, 190, 14, 18, SKIN_MAP.dad, true);
      ctx.save();
      ctx.strokeStyle = '#C69072';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(ex + (ex < 200 ? 2 : -2), 190, 7, ex < 200 ? Math.PI * 0.65 : -0.9, ex < 200 ? Math.PI * 1.45 : 0.9);
      ctx.stroke();
      ctx.restore();
    }
  }
}

// Simple solid-dot-eye face for background/crowd NPCs (NO sclera, NO lashes, NO blush!)
function drawNpcDotFace(
  ctx: CanvasRenderingContext2D,
  expr: ShowcaseExpr,
  blinkRaw: number,
  mouthOpen: number,
  lookX: number,
  lookY: number
) {
  const blink = Math.min(1, Math.max(0, blinkRaw));
  ctx.save();
  ctx.translate(lookX * 3.5, lookY * 1.5);

  // Simple solid dark dot eyes only
  ctx.fillStyle = '#4B3E44';
  ctx.strokeStyle = '#4B3E44';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  for (const ex of [172, 228]) {
    if (blink > 0.7 || expr === 'laugh') {
      ctx.beginPath();
      ctx.moveTo(ex - 7, 188);
      ctx.quadraticCurveTo(ex, expr === 'laugh' ? 180 : 193, ex + 7, 188);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.ellipse(ex + (expr === 'sideeye' ? 3 : 0), 186, 5.2, 6.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Minimal soft brows
  ctx.strokeStyle = '#6A5B62';
  ctx.lineWidth = 2.2;
  if (expr === 'worried' || expr === 'crying' || expr === 'tired') {
    P(ctx, 'M162 167q8-3 16-7M222 160q8 4 16 7', null);
  } else if (expr === 'stern') {
    P(ctx, 'M162 160q8 3 16 6M222 166q8-3 16-6', null);
  } else {
    P(ctx, 'M162 166q8-4 16-1M222 165q8-3 16 1', null);
  }

  // Subtle nose tick
  ctx.strokeStyle = 'rgba(120, 88, 82, 0.45)';
  ctx.lineWidth = 1.6;
  P(ctx, 'M198 205q2 2.5 4 0.4', null);

  // Simple quiet mouth
  const m = Math.min(1, Math.max(0, mouthOpen));
  ctx.strokeStyle = '#5D4B52';
  ctx.lineWidth = 2.2;
  if (m > 0.12) {
    E(ctx, 200, 224, 7 + 3 * m, 3 + 5 * m, '#8C5B66', false);
  } else if (expr === 'worried' || expr === 'tired' || expr === 'crying') {
    P(ctx, 'M192 227q8-5 16 0', null);
  } else if (expr === 'neutral' || expr === 'stern') {
    P(ctx, 'M192 224h16', null);
  } else {
    P(ctx, 'M191 222q9 7 18 0', null);
  }

  ctx.restore();
}

function drawMatchingFace(
  ctx: CanvasRenderingContext2D,
  castId: CastId,
  expr: ShowcaseExpr,
  blinkRaw: number,
  mouthOpen: number,
  lookX: number,
  lookY: number
) {
  if (isNpcCast(castId)) {
    drawNpcDotFace(ctx, expr, blinkRaw, mouthOpen, lookX, lookY);
    return;
  }
  const blink = Math.min(1, Math.max(0, blinkRaw));
  const isMan = castId === 'dad' || castId === 'mrGrant';
  const irisMap: Partial<Record<CastId, string>> = {
    msCole: '#7E8F3E',
    dad: '#6E7F6B',
    mrGrant: '#593A2A',
    officer: '#4F3428',
    realLaura: '#5C8EB8',
    torisMom: '#2B9390',
    secretary: '#5A4336',
    rosie: '#7F934B',
  };
  const iris = irisMap[castId] ?? '#685549';

  ctx.save();
  ctx.translate(lookX * 4.5, lookY * 2.0);

  // Soft groomed warm stubble beard wrapping chin, jaw & upper lip!
  if (castId === 'dad') {
    ctx.save();
    ctx.fillStyle = 'rgba(130, 96, 72, 0.28)';
    ctx.beginPath();
    ctx.moveTo(138, 198);
    ctx.quadraticCurveTo(136, 248, 200, 250);
    ctx.quadraticCurveTo(264, 248, 262, 198);
    ctx.quadraticCurveTo(248, 214, 232, 218);
    ctx.quadraticCurveTo(200, 208, 168, 218);
    ctx.quadraticCurveTo(152, 214, 138, 198);
    ctx.closePath();
    ctx.fill();
    // Delicate clean stubble dots along chin
    ctx.fillStyle = 'rgba(92, 66, 50, 0.28)';
    for (let dx = -38; dx <= 38; dx += 8) {
      ctx.beginPath();
      ctx.arc(200 + dx, 236 + (Math.abs(dx) < 18 ? 3 : -2), 1.0, 0, Math.PI * 2);
      ctx.arc(200 + dx + 3, 242 - Math.abs(dx) * 0.08, 0.9, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    // Subtle warm under-eye smile creases matching reference photo
    ctx.save();
    ctx.strokeStyle = 'rgba(148, 98, 76, 0.55)';
    ctx.lineWidth = 2.0;
    P(ctx, 'M158 206q12 6 24 0M218 206q12 6 24 0', null);
    ctx.restore();
  }

  // Cheeks
  [151, 249].forEach((cx) => {
    const cg = ctx.createRadialGradient(cx, 210, 2, cx, 210, 15);
    cg.addColorStop(0, expr === 'crying' ? 'rgba(255,112,145,0.55)' : 'rgba(244,142,148,0.4)');
    cg.addColorStop(1, 'rgba(244,142,148,0)');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.ellipse(cx, 210, 16, 9.5, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  // Eyes matching 6 Calm Tricks gloss
  (
    [
      [170, -1],
      [230, 1],
    ] as const
  ).forEach(([ex, s]) => {
    ctx.save();
    if (expr === 'laugh') {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4.2;
      ctx.lineCap = 'round';
      P(ctx, `M${ex - 16} 191Q${ex} 170 ${ex + 16} 191`);
    } else if (blink > 0.85) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.6;
      ctx.lineCap = 'round';
      P(ctx, `M${ex - 16} 187Q${ex} 198 ${ex + 16} 187`);
    } else {
      ctx.translate(ex, 187);
      ctx.scale(1, Math.max(0.08, 1 - blink));
      ctx.translate(-ex, -187);
      ctx.save();
      if (expr === 'tired' || expr === 'worried' || expr === 'crying' || expr === 'smirk' || expr === 'sideeye' || expr === 'stern') {
        ctx.beginPath();
        ctx.rect(ex - 22, 180, 44, 30);
        ctx.clip();
      }
      E(ctx, ex, 186, isMan ? 15.5 : 17.5, isMan ? 15.5 : 17.5, '#FFFFFF', true);
      ctx.clip();
      const gx = expr === 'sideeye' ? 5.5 : lookX * 4;
      const gy = 187 + lookY * 2.5;
      const ir = expr === 'shock' ? 8.5 : isMan ? 10.5 : 11.5;
      E(ctx, ex + gx, gy, ir, ir, iris);
      E(ctx, ex + gx, gy - 1, ir * 0.6, ir * 0.6, '#22161E');
      E(ctx, ex + gx - 3.2, gy - 4, 4, 3.8, '#FFFFFF');
      E(ctx, ex + gx + 3.2, gy + 4, 2, 2, '#FFFFFF');
      ctx.restore();

      ctx.strokeStyle = '#111111';
      ctx.lineWidth = isMan ? 4.4 : 5.0;
      ctx.lineCap = 'round';
      if (expr === 'smirk' || expr === 'sideeye' || expr === 'stern' || expr === 'tired' || expr === 'worried' || expr === 'crying') {
        P(ctx, `M${ex - 18} 180Q${ex} 177 ${ex + 18} 180`);
      } else {
        P(ctx, `M${ex - 18} 177Q${ex} 162 ${ex + 18} 177`);
      }
      if (!isMan) {
        ctx.lineWidth = 2.8;
        P(ctx, `M${ex + s * 17} 176l${s * 7} -5`);
      }
      if (expr === 'crying') {
        ctx.fillStyle = 'rgba(135,206,238,0.85)';
        ctx.beginPath();
        ctx.moveTo(ex + s * 8, 202);
        ctx.quadraticCurveTo(ex + s * 13, 214, ex + s * 8, 218);
        ctx.quadraticCurveTo(ex + s * 3, 214, ex + s * 8, 202);
        ctx.fill();
      }
    }
    ctx.restore();
  });

  // Eyebrows
  ctx.strokeStyle = castId === 'realLaura' ? '#585C66' : castId === 'msCole' ? '#7D1E14' : '#111111';
  ctx.lineWidth = isMan ? 5.8 : 4.4;
  ctx.lineCap = 'round';
  const bLift = expr === 'shock' ? -10 : 0;
  ctx.save();
  ctx.translate(0, bLift);
  if (expr === 'worried' || expr === 'crying' || expr === 'tired') {
    P(ctx, 'M150 158q16-3 32-10M218 148q16 7 32 10');
  } else if (expr === 'stern') {
    P(ctx, 'M150 150q17 4 32 9M218 159q15-5 32-9');
  } else if (expr === 'smirk') {
    P(ctx, 'M150 157q17 2 32 1M218 151q16-12 32-1');
  } else {
    P(ctx, 'M151 156q16-8 32-1M217 155q16-7 32 1');
  }
  ctx.restore();

  // Cute tiny nose
  ctx.strokeStyle = 'rgba(130, 74, 68, 0.75)';
  ctx.lineWidth = 2.4;
  P(ctx, 'M198 205q2.5 3.5 5 0.5');

  // Mr. Grant mustache
  if (castId === 'mrGrant') {
    P(ctx, 'M174 221q26-14 52 0q-12 5-26-2q-14 7-26 2z', '#8F8C8C');
  }

  // Mouth
  const m = Math.min(1, Math.max(0, mouthOpen));
  if (m > 0.08) {
    E(ctx, 200, 226, 11 + 5 * m, 4 + 10 * m, '#6B1D35', true);
    if (m > 0.28) {
      E(ctx, 200, 229 + 3 * m, 7 + 2 * m, 3.2 * m, '#F2869C', false);
    }
  } else if (expr === 'laugh') {
    P(ctx, 'M180 219q20 4 40 0q-4 20-20 20t-20-20z', '#6B1D35');
  } else if (expr === 'shock') {
    E(ctx, 200, 228, 9, 11, '#6B1D35', true);
  } else if (expr === 'smirk') {
    P(ctx, 'M189 229q12 3 24-7');
  } else if (expr === 'worried' || expr === 'tired' || expr === 'crying') {
    P(ctx, 'M189 231q11-7 22 0');
  } else if (expr === 'stern') {
    P(ctx, 'M188 228h24');
  } else if (expr === 'neutral') {
    P(ctx, 'M189 227q11 2 22 0');
  } else {
    P(ctx, 'M188 224q12 9 24 0', null);
  }

  // Glasses / Earrings
  if (castId === 'msCole') {
    // Iconic vibrant red cat-eye glasses
    ctx.strokeStyle = '#D62828';
    ctx.lineWidth = 5.2;
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    for (const s of [-1, 1]) {
      ctx.save();
      ctx.translate(200, 0);
      ctx.scale(s, 1);
      ctx.beginPath();
      ctx.moveTo(8, 174);
      ctx.quadraticCurveTo(32, 160, 56, 166);
      ctx.lineTo(52, 198);
      ctx.quadraticCurveTo(30, 212, 10, 198);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    P(ctx, 'M190 182q10-4 20 0', null);
  } else if (castId === 'mrGrant') {
    ctx.strokeStyle = '#6B3D28';
    ctx.lineWidth = 5;
    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    E(ctx, 170, 186, 23, 23, 'rgba(255,255,255,0.1)', true);
    E(ctx, 230, 186, 23, 23, 'rgba(255,255,255,0.1)', true);
    P(ctx, 'M193 185h14', null);
  } else if (castId === 'realLaura') {
    ctx.strokeStyle = '#383238';
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.roundRect(146, 171, 46, 30, 7);
    ctx.roundRect(208, 171, 46, 30, 7);
    ctx.stroke();
    P(ctx, 'M192 184h16', null);
    E(ctx, 133, 212, 6, 6, '#FFFFFF', true);
    E(ctx, 267, 212, 6, 6, '#FFFFFF', true);
  } else if (castId === 'torisMom') {
    // Small warm gold hoop earrings matching Tori's family vibe
    ctx.save();
    ctx.strokeStyle = '#E6B24A';
    ctx.lineWidth = 3.2;
    E(ctx, 133, 212, 6, 7, 'rgba(0,0,0,0)', true);
    E(ctx, 267, 212, 6, 7, 'rgba(0,0,0,0)', true);
    ctx.restore();
  } else if (castId === 'secretary') {
    // Delicate silver-rimmed reading glasses + tiny pearl studs
    ctx.strokeStyle = '#5B6A7D';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.roundRect(148, 173, 44, 28, 8);
    ctx.roundRect(208, 173, 44, 28, 8);
    ctx.stroke();
    P(ctx, 'M192 185h16', null);
    E(ctx, 133, 210, 4.5, 4.5, '#FBF9F5', true);
    E(ctx, 267, 210, 4.5, 4.5, '#FBF9F5', true);
  } else if (castId === 'rosie') {
    // Soft freckles across cheeks/nose bridge
    ctx.fillStyle = 'rgba(176, 102, 72, 0.55)';
    for (const [fx, fy] of [
      [158, 204], [164, 208], [154, 210],
      [242, 204], [236, 208], [246, 210],
    ] as const) {
      ctx.beginPath();
      ctx.arc(fx, fy, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

function drawMatchingHairFront(ctx: CanvasRenderingContext2D, castId: CastId) {
  const shine = (d: string) => {
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.32)';
    ctx.lineWidth = 6.5;
    P(ctx, d, null);
    ctx.restore();
  };

  if (castId === 'msCole') {
    P(
      ctx,
      'M126 196C112 104 156 76 200 76s88 28 74 120q-12-34-26-48l-14 14-14-20-16 18-16-22-18 18-18-14q-16 20-26 54',
      '#CF3326'
    );
    shine('M156 108q20-18 48-20M226 92q16 6 24 18');
  } else if (castId === 'dad') {
    // Handsome textured short dark-brown hair swept cleanly like reference photo!
    P(
      ctx,
      'M130 170C120 100 156 72 200 72s80 28 70 98q-2-20-12-36q-12-22-34-18q-14 6-26-4q-16 14-36 8q-20 4-24 22z',
      '#5B3C2B'
    );
    // Cute crown hair tuft linework
    ctx.save();
    ctx.strokeStyle = '#3B2418';
    ctx.lineWidth = 2.4;
    P(ctx, 'M176 92q16-10 34 0M218 100q14-4 24 6', null);
    ctx.restore();
    shine('M162 102q18-13 42-14');
  } else if (castId === 'mrGrant') {
    P(ctx, 'M130 160C120 98 158 80 200 80s80 18 70 80l-9-30q-26-22-61-14q-35-8-61 14z', '#5A5252');
    E(ctx, 140, 146, 7, 16, '#CBC7C7', false);
    E(ctx, 260, 146, 7, 16, '#CBC7C7', false);
  } else if (castId === 'officer') {
    P(ctx, 'M129 178C115 102 156 80 200 80s85 22 71 98q-14-36-42-50q-32 16-74 18q-16 10-26 32', '#2C2A2E');
    shine('M160 110q18-16 42-18');
  } else if (castId === 'realLaura') {
    P(ctx, 'M128 190C114 104 156 80 200 80s86 24 72 110q-12-34-34-48q-26 16-72 22q-24 8-38 26', '#C8CBD0');
    shine('M160 112q18-15 44-16');
  } else if (castId === 'torisMom') {
    P(ctx, 'M126 190C112 104 156 78 200 78s88 26 74 112q-14-36-32-52q-28 16-76 22q-24 8-40 30', '#7B462B');
    // Tortoiseshell hair clip on left temple
    P(ctx, 'M140 138l26-10 4 9-26 10z', '#C98952');
    shine('M162 106q18-14 44-15');
  } else if (castId === 'secretary') {
    P(ctx, 'M127 188C114 102 156 78 200 78s86 24 73 110q-12-38-36-50q-24 12-66 18q-26 6-44 32', '#3A2825');
    // Small pearl hair pin
    E(ctx, 250, 142, 4.2, 4.2, '#FFFDF8', true);
    E(ctx, 240, 145, 3.6, 3.6, '#FFFDF8', true);
    shine('M158 106q18-14 44-16');
  } else if (castId === 'rosie') {
    P(ctx, 'M128 184C116 100 156 78 200 78s84 22 72 106q-14-32-30-46q-20 18-42 12q-16 16-42 14q-16 6-30 20', '#B54B35');
    shine('M160 108q18-14 42-15');
  } else if (castId === 'npcStudentA') {
    P(ctx, 'M129 184C118 106 156 82 200 82s82 24 71 102q-14-32-36-46q-24 14-68 18q-22 6-38 28', '#76615A');
  } else if (castId === 'npcStudentB') {
    P(ctx, 'M130 166C122 102 158 80 200 80s78 22 70 86q-8-22-24-34q-24-12-46 0q-22-12-46 0q-16 12-24 34', '#665D56');
  } else if (castId === 'npcStudentC') {
    P(ctx, 'M129 182C118 104 156 82 200 82s82 22 71 100q-14-36-38-48q-26 16-70 20q-20 6-34 28', '#8A7B74');
  }
}

// ── Main Wardrobe Renderer (Slim 6 Calm Tricks Body + Vibrant Popping Outfits!) ─
function drawOutfitBody(ctx: CanvasRenderingContext2D, castId: CastId, outfitId: string, skin: string) {
  const isMan = castId === 'dad' || castId === 'mrGrant';
  const torsoPath = isMan ? TORSO_MAN : TORSO_SLIM;
  const fullLegsPath = isMan ? LEGS_MAN : LEGS_FULL;

  // Neck
  P(ctx, 'M188 240h24v35h-24z', skin);

  // Subtle helper shortcuts
  const drawPants = (col: string, shoeCol: string, shoeKind: ShoeKind = 'sneaker', bows = false, extras?: () => void) => {
    clipPath(ctx, fullLegsPath, () => {
      ctx.fillStyle = col;
      ctx.fillRect(120, 400, 165, 245);
      extras?.();
    });
    P(ctx, fullLegsPath, null);
    drawFootwear(ctx, 160, 638, shoeCol, shoeKind, bows);
    drawFootwear(ctx, 242, 638, shoeCol, shoeKind, bows);
  };

  const drawBareLegs = (shoeCol: string, shoeKind: ShoeKind = 'sneaker', bows = false, extras?: () => void) => {
    P(ctx, LEG_LEFT_BARE, skin);
    P(ctx, LEG_RIGHT_BARE, skin);
    // tiny cute knee ticks
    ctx.save();
    ctx.strokeStyle = 'rgba(130, 74, 68, 0.35)';
    ctx.lineWidth = 2;
    P(ctx, 'M165 538q8 4 15 0M220 538q8 4 15 0', null);
    ctx.restore();
    extras?.();
    drawFootwear(ctx, 160, 638, shoeCol, shoeKind, bows);
    drawFootwear(ctx, 242, 638, shoeCol, shoeKind, bows);
  };

  // Back-layered sleeves for clean shoulder joints
  const armS = isMan ? 156 : 165;
  const armSX = isMan ? 244 : 235;
  const armHX = isMan ? 120 : 128;
  const armHXR = isMan ? 280 : 272;
  const armHY = isMan ? 438 : 430;

  // ── 1. MOMO (16 Vibrant Popping Outfits from the 5 Reference Boards!) ──────
  if (outfitId === 'momo-strawberry') {
    drawPants('#5A86B5', '#FF8FB4', 'sneaker', false, () => {
      // Strawberry & heart patches straight from Board 3!
      drawStrawberry(ctx, 164, 520, 1.35);
      drawHeart(ctx, 236, 488, 1.0, '#FF9BB8');
      drawHeart(ctx, 166, 588, 0.9, '#FF75A0');
    });
    // Crisp white inner tee + cropped strawberry pink zip hoodie
    P(ctx, torsoPath, '#FF9BB8');
    P(ctx, 'M184 268h32v140h-32z', '#FFF7FA');
    P(ctx, 'M172 268q28 20 56 0', null);
    drawStrawberry(ctx, 224, 326, 1.05);
    P(ctx, 'M158 394h86v14h-86z', '#FFE2EB');
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#FF9BB8', skin, 'long', '#FFFFFF', '#FFE2EB');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#FF9BB8', skin, 'long', '#FFFFFF', '#FFE2EB');
    return;
  }

  if (outfitId === 'momo-blue-pinafore') {
    drawBareLegs('#FFA8C5', 'sneaker', false, () => {
      drawLegWarmers(ctx, '#FFD6E6', '#F088B0', 524, 476, '#98BCE8');
    });
    P(ctx, torsoPath, '#88B8EC');
    // Pink inner ringer tee neckline & pinafore straps
    P(ctx, 'M176 268h48v44h-48z', '#FFA8C5');
    P(ctx, 'M169 270h15v136h-15zM216 270h15v136h-15z', '#88B8EC');
    drawPleatedSkirt(ctx, '#FFC2D8', 484, '#E885AC');
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#FFA8C5', skin, 'short');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#FFA8C5', skin, 'short');
    return;
  }

  if (outfitId === 'momo-hotpink-star') {
    drawBareLegs('#2B2532', 'boot', false, () => drawCrewSocks(ctx, '#FFFFFF', 540));
    clipPath(ctx, torsoPath, () => {
      ctx.fillStyle = '#FF559C';
      ctx.fillRect(140, 260, 125, 155);
      ctx.fillStyle = '#2B2532';
      for (const sy of [284, 316, 348, 380]) {
        ctx.fillRect(140, sy, 125, 15);
      }
    });
    P(ctx, torsoPath, null);
    drawStar(ctx, 200, 336, 20, '#FF94C2');
    drawPleatedSkirt(ctx, '#2B2532', 482, '#544B5E');
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#FF559C', skin, 'stripe-long', '#2B2532');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#FF559C', skin, 'stripe-long', '#2B2532');
    return;
  }

  if (outfitId === 'momo-berry-track') {
    drawPants('#FF7FA7', '#FF6698', 'sneaker', false, () => {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(142, 405, 8, 232);
      ctx.fillRect(250, 405, 8, 232);
      drawStrawberry(ctx, 232, 456, 0.95);
    });
    P(ctx, torsoPath, '#FFFFFF');
    P(ctx, 'M178 268q22 18 44 0', '#FF7FA7');
    drawStrawberry(ctx, 200, 346, 1.4);
    ctx.save();
    ctx.fillStyle = '#F0385E';
    ctx.font = '800 18px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Berry', 200, 322);
    ctx.restore();
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#FF7FA7', skin, 'short');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#FF7FA7', skin, 'short');
    return;
  }

  if (outfitId === 'momo-butter-dress') {
    drawBareLegs('#F9D547', 'maryjane', false, () => drawCrewSocks(ctx, '#FFFBF0', 562));
    P(ctx, torsoPath, '#FFE169');
    P(ctx, 'M176 270q24 14 48 0', '#FFF8D6');
    drawPleatedSkirt(ctx, '#FFE169', 518, '#F2BE32', undefined, undefined, true);
    drawBow(ctx, 200, 304, 1.25, '#FFB938');
    drawArm(ctx, armS, 286, armHX, armHY, -1, skin, skin, 'strap');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, skin, skin, 'strap');
    return;
  }

  if (outfitId === 'momo-cream-hotpink') {
    drawBareLegs('#FF80B0', 'maryjane', false, () => drawLegWarmers(ctx, '#FFC8DD', '#FF8FB8', 524));
    P(ctx, torsoPath, '#FFF8F3');
    P(ctx, 'M162 272q38 22 76 0', '#FFE4EE');
    [304, 336, 368].forEach((by) => drawBow(ctx, 200, by, 1.0, '#FF6FA3'));
    drawPleatedSkirt(ctx, '#FF6FA3', 484, '#E0447E', undefined, undefined, true);
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#FFF8F3', skin, 'long');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#FFF8F3', skin, 'long');
    return;
  }

  if (outfitId === 'momo-star-striped') {
    drawPants('#525560', '#2D2936', 'sneaker', false, () => {
      // Cargo side pockets + pink heart keychain
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      ctx.strokeRect(142, 482, 22, 34);
      ctx.strokeRect(238, 482, 22, 34);
      drawHeart(ctx, 232, 444, 0.9, '#FF75A8');
    });
    P(ctx, torsoPath, '#2D2936');
    drawStar(ctx, 200, 338, 23, '#FF8BB5');
    P(ctx, 'M158 402h86v10h-86z', '#231F29');
    E(ctx, 200, 407, 5, 5, '#E2E8F0', true);
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#FF8BB5', skin, 'stripe-long', '#FFFFFF');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#FF8BB5', skin, 'stripe-long', '#FFFFFF');
    return;
  }

  if (outfitId === 'momo-teal-pinafore') {
    drawBareLegs('#3A2622', 'maryjane', false, () => drawLegWarmers(ctx, '#FFF0F5', '#E8CAD5', 520));
    P(ctx, torsoPath, '#FFFFFF');
    // White Peter-Pan collar + teal pinafore
    P(ctx, 'M167 272h66v136h-66z', '#45A8B8');
    P(ctx, 'M174 268q12 22 26 2q14 20 26-2z', '#FFFFFF');
    drawPleatedSkirt(ctx, '#45A8B8', 488, '#2A7A8C', 'rgba(255,255,255,0.45)', '#216272');
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#FFFFFF', skin, 'long');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#FFFFFF', skin, 'long');
    return;
  }

  if (outfitId === 'momo-lilac-plaid') {
    drawBareLegs('#8A5640', 'boot', false, () => drawCrewSocks(ctx, '#FFF0FA', 540));
    P(ctx, torsoPath, '#C088F0');
    // Turtleneck collar
    P(ctx, 'M184 256h32v22h-32z', '#A86CE0');
    drawPleatedSkirt(ctx, '#7A4BA0', 486, '#583278', 'rgba(240,192,255,0.36)', '#4A2866');
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#C088F0', skin, 'long');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#C088F0', skin, 'long');
    return;
  }

  if (outfitId === 'momo-floral-phones') {
    drawPants('#6E9ED0', '#FF8FB8', 'sneaker', false, () => {
      drawFlower(ctx, 166, 476, 8, '#FF6B9C');
      drawFlower(ctx, 232, 464, 7.5, '#FFE066');
      drawFlower(ctx, 174, 520, 7, '#FFFFFF', '#FF6B9C');
      drawFlower(ctx, 224, 502, 7.5, '#FF8BB5');
    });
    P(ctx, torsoPath, '#FFFFFF');
    P(ctx, 'M178 268q22 16 44 0', '#2B2532');
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#2B2532', skin, 'short');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#2B2532', skin, 'short');
    return;
  }

  if (outfitId === 'momo-striped-shorts') {
    drawBareLegs('#FF8CB4', 'sneaker', false, () => {
      drawCrewSocks(ctx, '#FFFFFF', 550);
      // Cuffed lace-hem denim shorts
      P(ctx, 'M157 404H245L252 468H206L201 446L196 468H150Z', '#5B88B8');
      drawHeart(ctx, 232, 434, 0.72, '#FF75A8');
      P(ctx, 'M150 468q12 8 24 0t22 0M206 468q12 8 24 0t22 0', '#FFFFFF');
    });
    clipPath(ctx, torsoPath, () => {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(140, 260, 125, 155);
      ctx.fillStyle = '#FF8CB4';
      for (const sy of [276, 304, 332, 360, 388]) {
        ctx.fillRect(140, sy, 125, 14);
      }
    });
    P(ctx, torsoPath, null);
    P(ctx, 'M186 268h28v138h-28z', '#FFF7FA');
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#FF8CB4', skin, 'stripe-long', '#FFFFFF');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#FF8CB4', skin, 'stripe-long', '#FFFFFF');
    return;
  }

  if (outfitId === 'momo-red-plaid-pants') {
    drawPants('#D93B4B', '#2C2833', 'sneaker', false, () => {
      drawPlaidOverlay(ctx, 130, 405, 140, 230, 'rgba(110,18,32,0.52)', 'rgba(255,220,120,0.45)', 24);
    });
    P(ctx, torsoPath, '#2C2833');
    drawStar(ctx, 200, 336, 22, '#FFD95A');
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#2C2833', skin, 'long');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#2C2833', skin, 'long');
    return;
  }

  if (outfitId === 'momo-cream-ruffle-bow') {
    drawBareLegs('#FF8CB4', 'sneaker', false, () => drawCrewSocks(ctx, '#FFFFFF', 554));
    P(ctx, torsoPath, '#FF96BA');
    P(ctx, 'M164 274q36 22 72 0', '#FFE4EE');
    drawBow(ctx, 200, 314, 1.0, '#F04E88');
    drawPleatedSkirt(ctx, '#FFF8EE', 490, '#EADCC8', undefined, undefined, true);
    drawBow(ctx, 236, 428, 1.55, '#FF6FA3');
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#FF96BA', skin, 'short');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#FF96BA', skin, 'short');
    return;
  }

  if (outfitId === 'momo-pink-plaid-cami') {
    drawBareLegs('#FF75A8', 'maryjane', false, () => drawLegWarmers(ctx, '#FFC8DD', '#FF7AA8', 524));
    P(ctx, torsoPath, '#FFFFFF');
    drawBow(ctx, 200, 304, 1.1, '#FF5C98');
    drawPleatedSkirt(ctx, '#FF75A8', 486, '#D9447C', 'rgba(255,255,255,0.52)', '#FF3B80');
    drawArm(ctx, armS, 286, armHX, armHY, -1, skin, skin, 'strap');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, skin, skin, 'strap');
    return;
  }

  if (outfitId === 'momo-bunny-pj') {
    drawPants('#FFC6DA', '#FFA8C4', 'bunny', false, () => {
      for (const [hx, hy] of [
        [168, 466],
        [232, 492],
        [164, 536],
        [238, 578],
        [172, 602],
      ]) {
        drawHeart(ctx, hx, hy, 0.72, '#FF5C8D', false);
      }
    });
    P(ctx, torsoPath, '#FFA8C4');
    drawBow(ctx, 200, 314, 1.2, '#FF4F88');
    drawArm(ctx, armS, 286, armHX, armHY, -1, skin, skin, 'strap');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, skin, skin, 'strap');
    return;
  }

  if (outfitId === 'momo-bear-pj') {
    drawPants('#FFCEDB', '#C88255', 'bear', false, () => {
      drawBearIcon(ctx, 168, 466, 0.95);
      drawBearIcon(ctx, 232, 502, 0.95);
      drawBearIcon(ctx, 166, 558, 0.95);
      drawBearIcon(ctx, 234, 594, 0.95);
    });
    P(ctx, torsoPath, '#FFF7F2');
    P(ctx, 'M182 268l18 28 18-28M200 296v112', null);
    drawBearIcon(ctx, 224, 336, 1.15);
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#FFCEDB', skin, 'long');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#FFCEDB', skin, 'long');
    return;
  }

  // ── 2. TORI (7 Bold Vibrant Outfits!) ──────────────────────────────────────
  if (outfitId === 'tori-sunshine-skate') {
    drawBareLegs('#FF4D6D', 'sneaker', false, () => {
      drawCrewSocks(ctx, '#282A36', 514, '#FFFFFF');
      P(ctx, 'M157 404H245L252 468H206L201 446L196 468H150Z', '#282A36');
    });
    P(ctx, torsoPath, '#FFD838');
    P(ctx, 'M154 388h92v32h-92z', '#FFD838'); // slightly oversized tee hem
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#FFD838', skin, 'short');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#FFD838', skin, 'short');
    return;
  }

  if (outfitId === 'tori-red-tartan') {
    drawBareLegs('#D93644', 'maryjane', false, () => drawCrewSocks(ctx, '#FFFFFF', 536));
    P(ctx, torsoPath, '#FFFFFF');
    P(ctx, 'M172 268q14 22 28 2q14 20 28-2z', '#FFFFFF');
    drawBow(ctx, 200, 294, 1.15, '#D93644');
    drawPleatedSkirt(ctx, '#D93644', 488, '#8F1D2B', 'rgba(110,16,24,0.48)', 'rgba(255,235,153,0.58)');
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#FFFFFF', skin, 'short');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#FFFFFF', skin, 'short');
    return;
  }

  if (outfitId === 'tori-yellow-ruffle') {
    drawBareLegs('#FFB82E', 'sneaker', false, () => drawCrewSocks(ctx, '#FFFFFF', 552));
    P(ctx, torsoPath, '#FFE45C');
    P(ctx, 'M162 272q38 22 76 0', '#FFF9CF');
    drawBow(ctx, 200, 312, 1.0, '#FFB82E');
    drawPleatedSkirt(ctx, '#FFE45C', 494, '#F0A81E', undefined, undefined, true);
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#FFE45C', skin, 'short');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#FFE45C', skin, 'short');
    return;
  }

  if (outfitId === 'tori-sky-tennis') {
    drawBareLegs('#3E82C4', 'sneaker', false, () => drawCrewSocks(ctx, '#FFFFFF', 556));
    P(ctx, torsoPath, '#6BB8F2');
    P(ctx, 'M176 268l24 26 24-26z', '#FFFFFF');
    drawPleatedSkirt(ctx, '#6BB8F2', 490, '#3E82C4');
    P(ctx, 'M138 480H264', '#FFFFFF');
    drawArm(ctx, armS, 286, armHX, armHY, -1, skin, skin, 'strap');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, skin, skin, 'strap');
    return;
  }

  if (outfitId === 'tori-jersey-07') {
    drawBareLegs('#FF4D80', 'sneaker', false, () => {
      drawCrewSocks(ctx, '#FFFFFF', 546);
      P(ctx, 'M157 404H245L252 468H206L201 446L196 468H150Z', '#5685B8');
      drawHeart(ctx, 166, 434, 0.72, '#FF7AA8');
      P(ctx, 'M150 468q12 8 24 0t22 0M206 468q12 8 24 0t22 0', '#FFFFFF');
    });
    P(ctx, torsoPath, '#FF7AA8');
    P(ctx, 'M178 268q22 18 44 0', '#FFFFFF');
    ctx.save();
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.font = '900 44px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.strokeText('07', 200, 356);
    ctx.fillText('07', 200, 356);
    ctx.restore();
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#FF7AA8', skin, 'short');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#FF7AA8', skin, 'short');
    return;
  }

  if (outfitId === 'tori-berry-dress') {
    drawBareLegs('#C98A55', 'boot', false);
    P(ctx, torsoPath, '#B83858');
    P(ctx, 'M178 268q22 16 44 0', '#FFF2F5');
    drawPleatedSkirt(ctx, '#B83858', 506, '#8A1E3A');
    drawArm(ctx, armS, 286, armHX, armHY, -1, skin, skin, 'strap');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, skin, skin, 'strap');
    return;
  }

  if (outfitId === 'tori-coral-bunny-pj') {
    drawPants('#FF8E82', '#FFABA2', 'bunny', false, () => {
      for (const [hx, hy] of [
        [168, 468],
        [232, 504],
        [166, 558],
        [234, 594],
      ]) {
        drawHeart(ctx, hx, hy, 0.72, '#FFFFFF', false);
      }
    });
    P(ctx, torsoPath, '#FF8E82');
    P(ctx, 'M182 268l18 28 18-28M200 296v112', null);
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#FF8E82', skin, 'long');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#FF8E82', skin, 'long');
    return;
  }

  // ── 3. MS. COLE (Board 5 Vibrant Adult Looks + Green Flats!) ───────────────
  if (outfitId === 'cole-coral-navy') {
    drawBareLegs('#C88D5D', 'boot', false);
    P(ctx, torsoPath, '#FF7F7A');
    // Ruffle front cascade + beaded necklace
    P(ctx, 'M192 272q-10 22 8 34q-12 22 0 44q12-22 0-44q18-12 8-34z', '#FFA7A2');
    drawPleatedSkirt(ctx, '#2B3B5E', 536);
    drawColeBeads(ctx);
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#FF7F7A', skin, 'long');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#FF7F7A', skin, 'long');
    return;
  }

  if (outfitId === 'cole-lavender-suit') {
    drawPants('#9B7BE6', '#8F6FD6', 'flat', false, () => {
      P(ctx, 'M158 405h86v12h-86z', '#7B58CC');
    });
    P(ctx, torsoPath, '#C8AEFA');
    P(ctx, 'M182 268l18 32 18-32', null);
    drawColeBeads(ctx);
    // Tan crossbody strap & mini bag from Board 5!
    ctx.save();
    ctx.strokeStyle = '#C88D5D';
    ctx.lineWidth = 6.5;
    P(ctx, 'M230 278L156 440', null);
    ctx.restore();
    P(ctx, 'M132 426h44v34q0 10-10 10h-24q-10 0-10-10z', '#C88D5D');
    E(ctx, 154, 444, 4, 4, '#FFE066', true);
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#C8AEFA', skin, 'long');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#C8AEFA', skin, 'long');
    return;
  }

  if (outfitId === 'cole-colorblock') {
    drawBareLegs('#6852A8', 'sneaker', false, () => drawCrewSocks(ctx, '#FFFFFF', 562));
    clipPath(ctx, torsoPath, () => {
      ctx.fillStyle = '#FFD84D';
      ctx.fillRect(140, 260, 125, 155);
      ctx.fillStyle = '#FF78A8';
      ctx.fillRect(140, 260, 62, 82);
      ctx.fillStyle = '#68C2E8';
      ctx.fillRect(202, 290, 63, 72);
      ctx.fillStyle = '#9B78E8';
      ctx.fillRect(156, 342, 48, 66);
    });
    P(ctx, torsoPath, null);
    clipPath(ctx, 'M156 402H246L266 518H136Z', () => {
      ctx.fillStyle = '#68C2E8';
      ctx.fillRect(130, 400, 140, 120);
      ctx.fillStyle = '#FF78A8';
      ctx.fillRect(130, 400, 72, 70);
      ctx.fillStyle = '#9B78E8';
      ctx.fillRect(202, 434, 72, 86);
      ctx.fillStyle = '#FFF5CC';
      ctx.fillRect(156, 470, 56, 52);
    });
    P(ctx, 'M156 402H246L266 518H136Z', null);
    // Yellow belt from Board 5!
    P(ctx, 'M154 396h94v12h-94z', '#FFD84D');
    E(ctx, 200, 402, 5.5, 5.5, '#FFFFFF', true);
    drawColeBeads(ctx);
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#FF78A8', skin, 'short');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#68C2E8', skin, 'short');
    return;
  }

  if (outfitId === 'cole-rainbow-flats') {
    // Script-crucial EMERALD GREEN FLATS (#3FB368)!
    drawBareLegs('#3FB368', 'flat', true);
    // Navy inner dress + rainbow pastel colorblock cardigan from Board 5!
    P(ctx, torsoPath, '#263554');
    drawPleatedSkirt(ctx, '#263554', 554);
    // Rainbow cardigan side panels
    clipPath(ctx, 'M156 268h28v182h-28z', () => {
      ctx.fillStyle = '#FF96C0';
      ctx.fillRect(156, 268, 28, 46);
      ctx.fillStyle = '#FFE066';
      ctx.fillRect(156, 314, 28, 46);
      ctx.fillStyle = '#7CE0C3';
      ctx.fillRect(156, 360, 28, 46);
      ctx.fillStyle = '#B898F0';
      ctx.fillRect(156, 406, 28, 44);
    });
    P(ctx, 'M156 268h28v182h-28z', null);
    clipPath(ctx, 'M216 268h28v182h-28z', () => {
      ctx.fillStyle = '#7CE0C3';
      ctx.fillRect(216, 268, 28, 46);
      ctx.fillStyle = '#FF96C0';
      ctx.fillRect(216, 314, 28, 46);
      ctx.fillStyle = '#B898F0';
      ctx.fillRect(216, 360, 28, 46);
      ctx.fillStyle = '#FFE066';
      ctx.fillRect(216, 406, 28, 44);
    });
    P(ctx, 'M216 268h28v182h-28z', null);
    drawColeBeads(ctx);
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#FF96C0', skin, 'stripe-long', '#FFE066');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#7CE0C3', skin, 'stripe-long', '#B898F0');
    return;
  }

  // ── 4. MOM (Board 5 Vibrant Looks + Script Teal Work Polo!) ────────────────
  if (outfitId === 'mom-floral-denim') {
    drawBareLegs('#FFFFFF', 'sneaker', false);
    // Colorful floral midi dress
    P(ctx, torsoPath, '#FFF7F9');
    clipPath(ctx, 'M156 402H246L266 566H136Z', () => {
      ctx.fillStyle = '#FFF7F9';
      ctx.fillRect(130, 400, 145, 170);
      for (const [fx, fy, col] of [
        [168, 434, '#FF8BB5'],
        [218, 424, '#88C8F0'],
        [192, 472, '#FFE066'],
        [156, 514, '#B898F0'],
        [232, 508, '#FF8BB5'],
        [188, 542, '#6BB88A'],
        [226, 548, '#FFE066'],
      ] as const) {
        drawFlower(ctx, fx, fy, 11, col);
      }
    });
    P(ctx, 'M156 402H246L266 566H136Z', null);
    // Cropped light-wash denim jacket sides
    P(ctx, 'M156 268h28v126h-28zM216 268h28v126h-28z', '#6FA2DC');
    E(ctx, 176, 326, 3, 3, '#FFE066', true);
    E(ctx, 224, 326, 3, 3, '#FFE066', true);
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#6FA2DC', skin, 'threequarter');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#6FA2DC', skin, 'threequarter');
    return;
  }

  if (outfitId === 'mom-cream-floral') {
    drawPants('#FFF5F2', '#D98C5E', 'flat', false, () => {
      for (const [fx, fy, col] of [
        [166, 444, '#FF82A8'],
        [232, 458, '#6BB88A'],
        [174, 508, '#FFB85C'],
        [226, 524, '#FF82A8'],
        [162, 574, '#6BB88A'],
        [238, 588, '#FF82A8'],
      ] as const) {
        drawFlower(ctx, fx, fy, 10, col);
      }
    });
    P(ctx, torsoPath, '#FFF4E0');
    P(ctx, 'M178 268q22 16 44 0', '#EEDCC0');
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#FFF4E0', skin, 'long');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#FFF4E0', skin, 'long');
    return;
  }

  if (outfitId === 'mom-pastel-stripe') {
    drawPants('#78A8D8', '#FFFFFF', 'flat', false, () => {
      P(ctx, 'M138 614h48v18h-48zM218 614h48v18h-48z', '#B4D4F0');
    });
    clipPath(ctx, torsoPath, () => {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(140, 260, 125, 155);
      const cols = ['#FF98B0', '#88D0EC', '#FFE078', '#B898F0'];
      for (let i = 0; i < 8; i++) {
        ctx.fillStyle = cols[i % cols.length];
        ctx.fillRect(140, 268 + i * 18, 125, 9);
      }
    });
    P(ctx, torsoPath, null);
    P(ctx, 'M182 268l18 28 18-28', '#FFFFFF');
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#FF98B0', skin, 'short');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#88D0EC', skin, 'short');
    return;
  }

  if (outfitId === 'mom-work-shirt') {
    drawPants('#354864', '#2C2A32', 'flat', false);
    P(ctx, torsoPath, '#1CB5B8');
    P(ctx, 'M178 268l22 28 22-28z', '#FFFFFF');
    // Bright crisp ID badge clipped to chest pocket!
    P(ctx, 'M214 316h24v30h-24z', '#FFFFFF');
    ctx.fillStyle = '#FFD84D';
    ctx.fillRect(216, 318, 20, 7);
    ctx.fillStyle = '#1CB5B8';
    ctx.fillRect(218, 330, 16, 3);
    ctx.fillRect(218, 336, 12, 3);
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#1CB5B8', skin, 'short');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#1CB5B8', skin, 'short');
    return;
  }

  // ── 5. DAD, MR. GRANT, OFFICER, REAL LAURA ─────────────────────────────────
  if (outfitId === 'dad-mustard') {
    drawPants('#4A7CB8', '#7C4F32', 'sneaker', false);
    P(ctx, torsoPath, '#F5BC38');
    P(ctx, 'M178 268q22 16 44 0', null);
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#F5BC38', skin, 'short');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#F5BC38', skin, 'short');
    return;
  }

  if (outfitId === 'dad-emerald-hoodie') {
    drawPants('#454E60', '#FFFFFF', 'sneaker', false);
    P(ctx, torsoPath, '#2AA876');
    P(ctx, 'M172 272q28 24 56 0M188 292v34M212 292v34', '#FFFFFF');
    P(ctx, 'M172 358h56l8 36h-72z', '#1E8A5F');
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#2AA876', skin, 'long');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#2AA876', skin, 'long');
    return;
  }

  if (outfitId === 'dad-cobalt-henley') {
    drawPants('#D6B484', '#7A4C2E', 'sneaker', false);
    P(ctx, torsoPath, '#3672D8');
    P(ctx, 'M192 268v52M208 268v52', null);
    [282, 298, 314].forEach((by) => E(ctx, 200, by, 3, 3, '#FFFFFF', true));
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#3672D8', skin, 'long');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#3672D8', skin, 'long');
    return;
  }

  if (outfitId === 'dad-red-flannel') {
    drawPants('#3A5A7E', '#8C5E3C', 'boot', false);
    clipPath(ctx, torsoPath, () => {
      ctx.fillStyle = '#D93B44';
      ctx.fillRect(140, 260, 130, 155);
      drawPlaidOverlay(ctx, 140, 260, 130, 155, 'rgba(32,32,48,0.52)', 'rgba(255,255,255,0.48)', 22);
    });
    P(ctx, torsoPath, null);
    // Crisp heather-gray inner crew tee matching reference photo!
    P(ctx, 'M182 268h36v140h-36z', '#CFD2D6');
    P(ctx, 'M176 268l6 24-6 18M224 268l-6 24 6 18', null);
    [296, 326, 356, 384].forEach((by) => E(ctx, 178, by, 2.8, 2.8, '#2B2B30', false));
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#D93B44', skin, 'long', '#FFFFFF', '#A82630');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#D93B44', skin, 'long', '#FFFFFF', '#A82630');
    return;
  }

  if (outfitId === 'grant-default') {
    drawPants('#D8BA8B', '#4A3122', 'flat', false);
    P(ctx, torsoPath, '#2C4475');
    // Crisp sky-blue shirt collar + burgundy tie
    P(ctx, 'M182 268l18 46 18-46z', '#9AD0FF');
    P(ctx, 'M195 278l10 0 4 46-9 12-9-12z', '#C83254');
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#9AD0FF', skin, 'long');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#9AD0FF', skin, 'long');
    return;
  }

  if (outfitId === 'officer-default') {
    drawPants('#28406E', '#1F242E', 'boot', false);
    P(ctx, torsoPath, '#28406E');
    // Belt + silver buckle + badge
    P(ctx, 'M156 394h88v16h-88z', '#1F242E');
    P(ctx, 'M191 394h18v16h-18z', '#E2E8F0');
    drawStar(ctx, 224, 316, 10, '#F2C94C');
    P(ctx, 'M184 268l16 24 16-24', null);
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#28406E', skin, 'short');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#28406E', skin, 'short');
    return;
  }

  if (outfitId === 'laura-default') {
    drawPants('#5A6478', '#4A3A3A', 'flat', false);
    P(ctx, torsoPath, '#B288E8');
    P(ctx, 'M184 268h32v140h-32z', '#FFFFFF');
    // Vibrant teal scarf!
    P(ctx, 'M178 268q22 36 44 0l-6 18q-16 26-32 0z', '#38B2AC');
    P(ctx, 'M196 296l10 6-6 48-10-4z', '#38B2AC');
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#B288E8', skin, 'long');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#B288E8', skin, 'long');
    return;
  }

  // ── 6. NEW SCRIPT CAST (Tori's Mom, School Secretary, Rosie) ───────────────
  if (outfitId === 'torismom-default') {
    drawPants('#3F526D', '#5D4037', 'flat', false);
    P(ctx, torsoPath, '#FFF7EE');
    // Terracotta wrap cardigan panels + sash belt
    P(ctx, 'M156 268h29v140h-29zM215 268h29v140h-29z', '#D97B6C');
    P(ctx, 'M154 384h92v14h-92z', '#C4685A');
    E(ctx, 200, 391, 6, 5, '#C4685A', true);
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#D97B6C', skin, 'threequarter');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#D97B6C', skin, 'threequarter');
    return;
  }

  if (outfitId === 'secretary-default') {
    drawPants('#3E4658', '#2E323C', 'flat', false);
    P(ctx, torsoPath, '#5B7FA6');
    // Crisp white collared blouse V-panel
    P(ctx, 'M182 268h36l-18 68z', '#FFFFFF');
    P(ctx, 'M178 268l22 22 22-22', '#FFFFFF');
    // Gold lanyard + office ID card
    ctx.save();
    ctx.strokeStyle = '#E9C46A';
    ctx.lineWidth = 3.2;
    P(ctx, 'M186 268L200 326L214 268', null);
    ctx.restore();
    P(ctx, 'M188 326h24v28h-24z', '#FFFFFF');
    ctx.fillStyle = '#5B7FA6';
    ctx.fillRect(190, 328, 20, 7);
    ctx.fillStyle = '#94A3B8';
    ctx.fillRect(192, 340, 16, 3);
    ctx.fillRect(192, 346, 11, 3);
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#5B7FA6', skin, 'long');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#5B7FA6', skin, 'long');
    return;
  }

  if (outfitId === 'rosie-default') {
    drawBareLegs('#5A463E', 'boot', false, () => drawCrewSocks(ctx, '#F7F3EA', 540));
    P(ctx, torsoPath, '#84A98C');
    P(ctx, 'M178 268q22 18 44 0', '#52796F');
    P(ctx, 'M158 394h86v14h-86z', '#6B9074');
    drawPleatedSkirt(ctx, '#5E7DA0', 486, '#435C7A');
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#84A98C', skin, 'long');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#84A98C', skin, 'long');
    return;
  }

  // ── 7. MUTED BACKGROUND / CROWD NPCs ───────────────────────────────────────
  if (outfitId === 'npc-a-default') {
    drawPants('#8C929E', '#7A7678', 'sneaker', false);
    P(ctx, torsoPath, '#B8A5AC');
    P(ctx, 'M178 268q22 14 44 0', '#A4929A');
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#B8A5AC', skin, 'long');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#B8A5AC', skin, 'long');
    return;
  }

  if (outfitId === 'npc-b-default') {
    drawPants('#B5B0A4', '#7D7A74', 'sneaker', false);
    P(ctx, torsoPath, '#8FA398');
    P(ctx, 'M174 270q26 20 52 0', '#7B8F84');
    P(ctx, 'M172 356h56l6 34h-68z', '#7B8F84');
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#8FA398', skin, 'long');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#8FA398', skin, 'long');
    return;
  }

  if (outfitId === 'npc-c-default') {
    drawBareLegs('#8E8A88', 'flat', false, () => drawCrewSocks(ctx, '#DCD6CE', 550));
    P(ctx, torsoPath, '#9AAABB');
    P(ctx, 'M186 268h28v138h-28z', '#E4DFD8');
    drawPleatedSkirt(ctx, '#C8C0B4', 494, '#ABA397');
    drawArm(ctx, armS, 286, armHX, armHY, -1, '#9AAABB', skin, 'long');
    drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#9AAABB', skin, 'long');
    return;
  }

  // Fallback
  drawPants('#5A86B5', '#FF8FB4', 'sneaker', false);
  P(ctx, torsoPath, '#FF9BB8');
  drawArm(ctx, armS, 286, armHX, armHY, -1, '#FF9BB8', skin, 'long');
  drawArm(ctx, armSX, 286, armHXR, armHY, 1, '#FF9BB8', skin, 'long');
}

function drawColeBeads(ctx: CanvasRenderingContext2D) {
  const cols = ['#FF6B6B', '#FFD93D', '#6BCB77', '#4D96FF', '#FF96C0'];
  cols.forEach((col, i) => {
    const a = 0.2 + (i / (cols.length - 1)) * 2.74;
    const x = 200 + Math.cos(a) * 24;
    const y = 276 + Math.sin(a) * 18;
    E(ctx, x, y, 4.5, 4.5, col, true);
  });
}

// Helper to draw original heads directly inside 400×680 space with zero scaling drift
function drawOriginalHeadAligned(
  ctx: CanvasRenderingContext2D,
  castId: 'momo' | 'tori' | 'mom',
  part: 'back' | 'front',
  expr: ShowcaseExpr,
  blink: number,
  mouthOpen: number,
  lookX: number,
  lookY: number
) {
  ctx.save();
  ctx.translate(200, 250);
  ctx.scale(1 / K, 1 / K);
  if (part === 'back') {
    drawOriginalBackHair(ctx, castId, -12);
  } else {
    drawOriginalHeadAndFace(ctx, castId, -12, expr, blink, mouthOpen, lookX, lookY);
  }
  ctx.restore();
}

// ── Main Character Drawer ─────────────────────────────────────────────────────
export function drawCastCharacter(
  ctx: CanvasRenderingContext2D,
  castId: CastId,
  x: number,
  y: number,
  opts: CastDrawOpts = {}
) {
  const {
    outfitId = '',
    expr = 'sweet',
    blink = 0,
    mouthOpen = 0,
    breath = 0,
    lookX = 0,
    lookY = 0,
    scale = 1,
    flipX = false,
    shadow = true,
    applyAgeScale = true,
  } = opts;

  const ageScale = applyAgeScale ? getCastAgeHeightScale(castId) : 1;
  const skin = SKIN_MAP[castId];
  const isOriginal = castId === 'momo' || castId === 'tori' || castId === 'mom';
  const isNpc = isNpcCast(castId);

  const prevInk = activeInk;
  const prevMul = activeLineMul;
  activeInk = isNpc ? NPC_INK : INK;
  activeLineMul = isNpc ? 0.62 : 1;

  try {
    if (shadow) {
      ctx.save();
      ctx.fillStyle = isNpc ? 'rgba(72, 60, 66, 0.11)' : 'rgba(48, 26, 38, 0.18)';
      ctx.beginPath();
      ctx.ellipse(x, y - 2, Math.max(1, 58 * scale * ageScale), Math.max(1, 11 * scale), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    ctx.translate(x, y);
    if (flipX) ctx.scale(-1, 1);
    ctx.scale(scale * ageScale * K, scale * ageScale * K);
    ctx.translate(-200, -665);
    ctx.strokeStyle = activeInk;
    ctx.lineWidth = Math.max(isNpc ? 2.0 : 3.2, (isNpc ? 2.5 : 4.1) / (scale * ageScale * K));
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const breathLift = -breath * 3.5;

    // Back hair
    ctx.save();
    ctx.translate(0, breathLift * 0.5);
    if (isOriginal) {
      drawOriginalHeadAligned(ctx, castId, 'back', expr, blink, mouthOpen, lookX, lookY);
    } else {
      drawMatchingHairBack(ctx, castId);
    }
    ctx.restore();

    // Body + outfit + legs + arms + original hands
    ctx.save();
    ctx.translate(0, breathLift);
    drawOutfitBody(ctx, castId, outfitId, skin);
    ctx.restore();

    // Head + face + front hair
    ctx.save();
    ctx.translate(0, breathLift * 0.35);
    if (isOriginal) {
      drawOriginalHeadAligned(ctx, castId, 'front', expr, blink, mouthOpen, lookX, lookY);
    } else {
      P(ctx, HEAD_PATH, skin);
      drawMatchingFace(ctx, castId, expr, blink, mouthOpen, lookX, lookY);
      drawMatchingHairFront(ctx, castId);
    }

    // Playful pastel pink headphones accessory for Momo's floral-phones outfit!
    if (outfitId === 'momo-floral-phones') {
      ctx.save();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(200, 152, 74, Math.PI * 1.05, Math.PI * 1.95);
      ctx.stroke();
      ctx.strokeStyle = '#FF8FB8';
      ctx.lineWidth = 8.5;
      ctx.beginPath();
      ctx.arc(200, 152, 74, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();
      E(ctx, 126, 178, 13, 22, '#FF8FB8', true);
      E(ctx, 274, 178, 13, 22, '#FF8FB8', true);
      E(ctx, 126, 178, 7, 13, '#FFE4EE', false);
      E(ctx, 274, 178, 7, 13, '#FFE4EE', false);
      ctx.restore();
    }
    ctx.restore();

    ctx.restore();
  } finally {
    activeInk = prevInk;
    activeLineMul = prevMul;
  }
}

function drawMatchingHairBack(ctx: CanvasRenderingContext2D, castId: CastId) {
  drawMatchingHeadBack(ctx, castId);
}
