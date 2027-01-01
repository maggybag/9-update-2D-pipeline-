import { CastId } from './wardrobeMap';

export const INK = '#452230';

export interface BodyGeom {
  shoulderW: number;
  chestW: number;
  waistW: number;
  hipW: number;
  shoulderY: number;
  chestY: number;
  waistY: number;
  hipY: number;
  crotchY: number;
  kneeY: number;
  ankleY: number;
  neckTopY: number;
  neckW: number;
  headCenterY: number;
  headRx: number;
  headRy: number;
  legCenterX: number;
  thighW: number;
  kneeW: number;
  ankleW: number;
  armUpperW: number;
  armWristW: number;
  bustCurve: boolean;
  matureJaw: boolean;
}

// ── Color & Pattern Helpers ───────────────────────────────────────────────────
function shade(hex: string, amt: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, Math.max(0, (num >> 16) + amt));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0xff) + amt));
  const b = Math.min(255, Math.max(0, (num & 0xff) + amt));
  return `rgb(${r},${g},${b})`;
}

const patCache = new Map<string, CanvasPattern | string>();

function tartanPattern(
  ctx: CanvasRenderingContext2D,
  key: string,
  base: string,
  darkBand: string,
  accentLine: string,
  thinWhite: string,
  cell = 24
): CanvasPattern | string {
  if (patCache.has(key)) return patCache.get(key)!;
  const c = document.createElement('canvas');
  c.width = c.height = cell;
  const g = c.getContext('2d');
  if (!g) return base;
  g.fillStyle = base;
  g.fillRect(0, 0, cell, cell);
  g.fillStyle = darkBand;
  g.fillRect(0, cell * 0.14, cell, cell * 0.28);
  g.fillRect(cell * 0.14, 0, cell * 0.28, cell);
  g.fillStyle = accentLine;
  g.fillRect(0, cell * 0.56, cell, 2.5);
  g.fillRect(cell * 0.56, 0, 2.5, cell);
  g.fillStyle = thinWhite;
  g.fillRect(0, cell * 0.82, cell, 1.8);
  g.fillRect(cell * 0.82, 0, 1.8, cell);
  const out = ctx.createPattern(c, 'repeat') || base;
  patCache.set(key, out);
  return out;
}

function stripePattern(
  ctx: CanvasRenderingContext2D,
  key: string,
  base: string,
  stripe: string,
  w = 12
): CanvasPattern | string {
  if (patCache.has(key)) return patCache.get(key)!;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = 16;
  const g = c.getContext('2d');
  if (!g) return base;
  g.fillStyle = base;
  g.fillRect(0, 0, w, 16);
  g.fillStyle = stripe;
  g.fillRect(0, 0, w * 0.44, 16);
  const out = ctx.createPattern(c, 'repeat') || base;
  patCache.set(key, out);
  return out;
}

function hStripePattern(
  ctx: CanvasRenderingContext2D,
  key: string,
  base: string,
  stripe: string,
  h = 22
): CanvasPattern | string {
  if (patCache.has(key)) return patCache.get(key)!;
  const c = document.createElement('canvas');
  c.width = 16;
  c.height = h;
  const g = c.getContext('2d');
  if (!g) return base;
  g.fillStyle = base;
  g.fillRect(0, 0, 16, h);
  g.fillStyle = stripe;
  g.fillRect(0, 0, 16, h * 0.48);
  const out = ctx.createPattern(c, 'repeat') || base;
  patCache.set(key, out);
  return out;
}

// ── Micro Motif Helpers ───────────────────────────────────────────────────────
function drawStrawberryPatch(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#E04156';
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(1.2, r * 0.17);
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.6);
  ctx.bezierCurveTo(r * 0.96, -r * 0.72, r * 0.92, r * 0.32, 0, r * 1.04);
  ctx.bezierCurveTo(-r * 0.92, r * 0.32, -r * 0.96, -r * 0.72, 0, -r * 0.6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Highlight gloss
  ctx.fillStyle = 'rgba(255,215,220,0.45)';
  ctx.beginPath();
  ctx.ellipse(-r * 0.34, -r * 0.08, r * 0.18, r * 0.32, 0.3, 0, Math.PI * 2);
  ctx.fill();
  // Seeds
  ctx.fillStyle = '#FFE4A3';
  for (const [sx, sy] of [[-0.25, -0.1], [0.28, -0.05], [0, 0.28], [-0.22, 0.54], [0.22, 0.5]]) {
    ctx.beginPath();
    ctx.ellipse(sx * r, sy * r, r * 0.075, r * 0.13, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Leaves + stem
  ctx.fillStyle = '#5CA85E';
  ctx.beginPath();
  ctx.moveTo(-r * 0.64, -r * 0.5);
  ctx.quadraticCurveTo(0, -r * 1.15, r * 0.64, -r * 0.5);
  ctx.quadraticCurveTo(r * 0.2, -r * 0.3, 0, -r * 0.52);
  ctx.quadraticCurveTo(-r * 0.2, -r * 0.3, -r * 0.64, -r * 0.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawHeartPatch(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, fill = '#F6AFC5') {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = fill;
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(1.1, r * 0.18);
  ctx.beginPath();
  ctx.moveTo(0, r * 0.85);
  ctx.bezierCurveTo(-r * 1.15, r * 0.1, -r * 0.95, -r * 0.9, 0, -r * 0.24);
  ctx.bezierCurveTo(r * 0.95, -r * 0.9, r * 1.15, r * 0.1, 0, r * 0.85);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawStarEmblem(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, fill = '#F7D147') {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = fill;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.44;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
    else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Soft inner bevel gleam
  ctx.fillStyle = 'rgba(255,252,220,0.48)';
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.72);
  ctx.lineTo(r * 0.18, -r * 0.2);
  ctx.lineTo(0, r * 0.05);
  ctx.lineTo(-r * 0.18, -r * 0.2);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// ── Knit & Cable Texture Helper ───────────────────────────────────────────────
function drawCableKnitLines(
  ctx: CanvasRenderingContext2D,
  xs: number[],
  yTop: number,
  yBot: number,
  color = 'rgba(69,34,48,0.22)'
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  for (const x of xs) {
    for (let y = yTop; y < yBot - 14; y += 16) {
      ctx.beginPath();
      ctx.moveTo(x - 3.5, y);
      ctx.quadraticCurveTo(x + 3.5, y + 6, x - 3.5, y + 12);
      ctx.moveTo(x + 3.5, y);
      ctx.quadraticCurveTo(x - 3.5, y + 6, x + 3.5, y + 12);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawRibbedBand(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  spacing = 5.5
) {
  ctx.save();
  ctx.fillStyle = fill;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 3);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(69,34,48,0.22)';
  ctx.lineWidth = 1.2;
  for (let rx = x + spacing; rx < x + w - 2; rx += spacing) {
    ctx.beginPath();
    ctx.moveTo(rx, y + 2);
    ctx.lineTo(rx, y + h - 2);
    ctx.stroke();
  }
  ctx.restore();
}

function drawButtonRow(
  ctx: CanvasRenderingContext2D,
  x: number,
  ys: number[],
  fill = '#F7F1E6',
  r = 2.9
) {
  ctx.save();
  ctx.fillStyle = fill;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.7;
  for (const y of ys) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

// ── Sculpted Open Hand ────────────────────────────────────────────────────────
function drawOpenHand(
  ctx: CanvasRenderingContext2D,
  hx: number,
  hy: number,
  side: -1 | 1,
  skin: string,
  scale = 1
) {
  ctx.save();
  ctx.translate(hx, hy);
  ctx.scale(side * scale, scale);
  ctx.rotate(-0.2);
  ctx.fillStyle = skin;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.3;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-6, -2);
  ctx.quadraticCurveTo(-12, 8, -14, 15);
  ctx.quadraticCurveTo(-14.5, 20, -10.5, 19.5);
  ctx.quadraticCurveTo(-7.5, 17.5, -5.5, 11);
  ctx.lineTo(-4.5, 24);
  ctx.quadraticCurveTo(-2.5, 28, 0.2, 24.5);
  ctx.lineTo(1.2, 14);
  ctx.lineTo(2.4, 27);
  ctx.quadraticCurveTo(4.8, 30.5, 7, 26.5);
  ctx.lineTo(6.8, 14.5);
  ctx.lineTo(9.2, 25);
  ctx.quadraticCurveTo(11.6, 27.5, 13, 23.2);
  ctx.lineTo(11.2, 12.5);
  ctx.lineTo(14.5, 20);
  ctx.quadraticCurveTo(17, 21.5, 17.2, 17.5);
  ctx.quadraticCurveTo(15, 7, 8, -2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

// ── Detailed Footwear (matches crisp rounded reference shoes) ─────────────────
export type ShoeStyle = 'sneaker' | 'flat' | 'maryjane' | 'slipper' | 'boot' | 'dress';

export function drawTailoredShoes(
  ctx: CanvasRenderingContext2D,
  legX: number,
  color: string,
  style: ShoeStyle,
  accent = '#FFFFFF',
  footW = 17
) {
  for (const s of [-1, 1] as const) {
    ctx.save();
    ctx.translate(s * legX, 0);
    ctx.scale(s, 1);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const w = footW;
    if (style === 'sneaker') {
      // Thick rubber sole bumper
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(-w * 0.74, -10);
      ctx.quadraticCurveTo(-w * 0.9, -2, -w * 0.78, 0.5);
      ctx.quadraticCurveTo(0, 4.5, w * 0.98, 0);
      ctx.quadraticCurveTo(w * 1.1, -6, w * 0.88, -14);
      ctx.quadraticCurveTo(w * 0.56, -26, 0, -26);
      ctx.quadraticCurveTo(-w * 0.68, -25, -w * 0.74, -10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Colored canvas upper with subtle shade
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(-w * 0.7, -14);
      ctx.quadraticCurveTo(0, -27, w * 0.86, -14);
      ctx.lineTo(w * 0.74, -8);
      ctx.quadraticCurveTo(0, -15, -w * 0.64, -8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Crisp rounded toe cap
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.ellipse(w * 0.14, -9.2, w * 0.64, 5.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Criss-cross laces
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(-5, -22); ctx.lineTo(6, -18.5);
      ctx.moveTo(6, -22); ctx.lineTo(-5, -18.5);
      ctx.moveTo(-5, -17.5); ctx.lineTo(6, -14.5);
      ctx.moveTo(6, -17.5); ctx.lineTo(-5, -14.5);
      ctx.stroke();

      // Sole stripe line
      ctx.strokeStyle = 'rgba(69,34,48,0.45)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-w * 0.74, -4.2);
      ctx.quadraticCurveTo(0, -1.0, w * 0.94, -4.2);
      ctx.stroke();
    } else if (style === 'flat' || style === 'maryjane') {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(-w * 0.72, -14);
      ctx.quadraticCurveTo(-w * 0.88, -3, -w * 0.68, 0);
      ctx.quadraticCurveTo(0, 3.8, w * 0.94, -0.5);
      ctx.quadraticCurveTo(w * 1.08, -9, w * 0.8, -19);
      ctx.quadraticCurveTo(w * 0.48, -23, 0, -21);
      ctx.quadraticCurveTo(-w * 0.56, -22, -w * 0.72, -14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Skin vamp
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.ellipse(w * 0.08, -16.8, w * 0.48, 5.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Gloss highlight on toe
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.beginPath();
      ctx.ellipse(w * 0.32, -8, w * 0.28, 2.8, -0.2, 0, Math.PI * 2);
      ctx.fill();

      if (style === 'maryjane') {
        ctx.strokeStyle = color;
        ctx.lineWidth = 4.0;
        ctx.beginPath();
        ctx.moveTo(-w * 0.46, -18.5);
        ctx.quadraticCurveTo(w * 0.1, -15, w * 0.58, -18.5);
        ctx.stroke();
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-w * 0.46, -20.5);
        ctx.quadraticCurveTo(w * 0.1, -17, w * 0.58, -20.5);
        ctx.moveTo(-w * 0.46, -16.5);
        ctx.quadraticCurveTo(w * 0.1, -13, w * 0.58, -16.5);
        ctx.stroke();
        // Tiny silver buckle dot
        ctx.fillStyle = '#E6E9ED';
        ctx.beginPath();
        ctx.arc(w * 0.44, -17.8, 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    } else if (style === 'slipper') {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(-w * 0.84, -10);
      ctx.quadraticCurveTo(-w * 0.98, -1, -w * 0.72, 1);
      ctx.quadraticCurveTo(w * 0.1, 4.2, w * 1.04, -0.5);
      ctx.quadraticCurveTo(w * 1.18, -15, w * 0.42, -22);
      ctx.quadraticCurveTo(-w * 0.68, -23, -w * 0.84, -10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Fluffy scalloped plush trim
      ctx.fillStyle = accent;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = Math.PI + (i / 5) * Math.PI;
        ctx.arc(Math.cos(a) * w * 0.42, -17 + Math.sin(a) * 3, 5.2, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.stroke();
    } else {
      // Laced leather boot or Oxford dress shoe
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(-w * 0.78, -24);
      ctx.lineTo(-w * 0.88, -4);
      ctx.quadraticCurveTo(-w * 0.82, 2, 0, 2.5);
      ctx.quadraticCurveTo(w * 1.02, 2.2, w * 1.12, -5.5);
      ctx.quadraticCurveTo(w * 1.12, -14, w * 0.72, -24);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Welt sole
      ctx.fillStyle = '#31231F';
      ctx.beginPath();
      ctx.moveTo(-w * 0.86, -4.5);
      ctx.quadraticCurveTo(0, 1, w * 1.08, -4.5);
      ctx.lineTo(w * 1.04, -0.2);
      ctx.quadraticCurveTo(0, 4.8, -w * 0.8, -0.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Shine & laces
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.beginPath();
      ctx.ellipse(w * 0.36, -9.5, w * 0.28, 3, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.9;
      for (const ly of [-19, -15, -11.5]) {
        ctx.beginPath();
        ctx.moveTo(-5, ly); ctx.lineTo(6, ly);
        ctx.stroke();
      }
    }
    ctx.restore();
  }
}

// ── Bare Sculpted Legs (exact clean silhouette + sock ribbing) ────────────────
function drawBareLegs(
  ctx: CanvasRenderingContext2D,
  g: BodyGeom,
  skin: string,
  skinShade: string,
  sockColor?: string,
  sockHeight = 44
) {
  for (const s of [-1, 1] as const) {
    ctx.save();
    ctx.scale(s, 1);
    const cx = g.legCenterX;
    ctx.fillStyle = skin;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.7;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    ctx.beginPath();
    ctx.moveTo(cx + g.thighW, g.hipY + 4);
    ctx.bezierCurveTo(cx + g.thighW + 3, g.hipY + 48, cx + g.kneeW + 4, g.kneeY - 26, cx + g.kneeW + 0.5, g.kneeY);
    ctx.bezierCurveTo(cx + g.kneeW + 4.4, g.kneeY + 28, cx + g.ankleW + 2.5, g.ankleY - 28, cx + g.ankleW, g.ankleY + 8);
    ctx.lineTo(cx - g.ankleW, g.ankleY + 8);
    ctx.bezierCurveTo(cx - g.ankleW - 2.2, g.ankleY - 28, cx - g.kneeW - 2.2, g.kneeY + 28, cx - g.kneeW + 0.5, g.kneeY);
    ctx.bezierCurveTo(cx - g.kneeW - 2.8, g.kneeY - 26, cx - g.thighW + 1, g.hipY + 48, cx - g.thighW + 2, g.hipY + 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Soft side-thigh contour shadow
    ctx.strokeStyle = skinShade;
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(cx - 4.5, g.kneeY - 4);
    ctx.quadraticCurveTo(cx, g.kneeY + 2.5, cx + 4.5, g.kneeY - 4);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 2.5, g.kneeY + 4);
    ctx.quadraticCurveTo(cx, g.kneeY + 6.5, cx + 2.5, g.kneeY + 4);
    ctx.stroke();

    if (sockColor) {
      const sy = g.ankleY - sockHeight + 16;
      ctx.fillStyle = sockColor;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx + g.ankleW + 3, sy);
      ctx.lineTo(cx + g.ankleW + 0.8, g.ankleY + 9);
      ctx.lineTo(cx - g.ankleW - 0.8, g.ankleY + 9);
      ctx.lineTo(cx - g.ankleW - 3, sy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Ribbed top stripes
      ctx.strokeStyle = 'rgba(69,34,48,0.26)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx - g.ankleW - 2.5, sy + 5); ctx.lineTo(cx + g.ankleW + 2.5, sy + 5);
      ctx.moveTo(cx - g.ankleW - 2.2, sy + 10); ctx.lineTo(cx + g.ankleW + 2.2, sy + 10);
      ctx.stroke();
    }
    ctx.restore();
  }
}

// ── Tailored Pants w/ Belt Loops, Stitching, Knee Drapes & Shading ────────────
type PantStyle = 'wide' | 'straight' | 'slim' | 'cuffed' | 'cargo' | 'jogger' | 'flare' | 'pj';

function drawTailoredPants(
  ctx: CanvasRenderingContext2D,
  g: BodyGeom,
  fill: string | CanvasPattern,
  style: PantStyle,
  opts: {
    baseHex?: string;
    fly?: boolean;
    pockets?: boolean;
    beltLoops?: boolean;
    patches?: boolean;
    doubleCargo?: boolean;
    ankleCrop?: number;
    waistTopY?: number;
    cuffColor?: string;
    piping?: string;
    utilityBelt?: boolean;
    drawstring?: boolean;
    denimFade?: boolean;
  } = {}
) {
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.8;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const topY = opts.waistTopY ?? g.waistY + 12;
  const botY = opts.ankleCrop ?? (style === 'cuffed' ? g.ankleY - 4 : g.ankleY + 6);
  const outHemW =
    style === 'wide'
      ? g.legCenterX + g.thighW + 13
      : style === 'flare'
        ? g.legCenterX + g.thighW + 12
        : style === 'cargo'
          ? g.legCenterX + g.thighW + 7
          : style === 'pj'
            ? g.legCenterX + g.thighW + 6
            : style === 'jogger'
              ? g.legCenterX + g.ankleW + 3
              : style === 'slim'
                ? g.legCenterX + g.ankleW + 3
                : g.legCenterX + g.ankleW + 7;
  const inHemW =
    style === 'wide' ? 6.2 : style === 'flare' ? 5.8 : style === 'pj' ? 7.2 : style === 'cargo' ? 7.8 : style === 'straight' ? 8.2 : 9.6;
  const midOut =
    style === 'jogger'
      ? g.hipW + 5
      : style === 'wide'
        ? g.hipW + 8
        : style === 'flare'
          ? g.hipW - 4
          : style === 'slim'
            ? g.hipW - 8
            : g.hipW - 0.5;

  const tracePath = () => {
    ctx.beginPath();
    ctx.moveTo(-g.waistW - 4, topY);
    ctx.quadraticCurveTo(0, topY + 6, g.waistW + 4, topY);
    ctx.bezierCurveTo(g.hipW + 4, g.hipY - 12, g.hipW + 6, g.hipY + 26, midOut, g.kneeY);
    if (style === 'wide' || style === 'cargo') {
      ctx.bezierCurveTo(midOut + 2, g.kneeY + 34, outHemW + 1, botY - 22, outHemW, botY);
    } else {
      ctx.lineTo(outHemW, botY);
    }
    ctx.quadraticCurveTo((outHemW + inHemW) / 2, botY + 4, inHemW, botY);
    ctx.bezierCurveTo(inHemW + 1, g.kneeY + 14, 6, g.crotchY + 38, 2.5, g.crotchY + 8);
    ctx.lineTo(-2.5, g.crotchY + 8);
    ctx.bezierCurveTo(-6, g.crotchY + 38, -inHemW - 1, g.kneeY + 14, -inHemW, botY);
    ctx.quadraticCurveTo(-(outHemW + inHemW) / 2, botY + 4, -outHemW, botY);
    if (style === 'wide' || style === 'cargo') {
      ctx.bezierCurveTo(-outHemW - 1, botY - 22, -midOut - 2, g.kneeY + 34, -midOut, g.kneeY);
    } else {
      ctx.lineTo(-midOut, g.kneeY);
    }
    ctx.bezierCurveTo(-g.hipW - 6, g.hipY + 26, -g.hipW - 4, g.hipY - 12, -g.waistW - 4, topY);
    ctx.closePath();
  };

  ctx.fillStyle = fill;
  tracePath();
  ctx.fill();

  // Clip interior shading, denim fade, fabric creases!
  ctx.save();
  tracePath();
  ctx.clip();
  // Subtle inner-leg core shadow along crotch & inner seam
  ctx.fillStyle = 'rgba(32,16,28,0.12)';
  ctx.beginPath();
  ctx.rect(-11, g.crotchY, 22, botY - g.crotchY + 6);
  ctx.fill();
  // Soft denim vertical thigh fade highlight
  if (opts.denimFade) {
    for (const s of [-1, 1]) {
      const fg = ctx.createRadialGradient(s * g.legCenterX, g.hipY + 52, 2, s * g.legCenterX, g.hipY + 56, 36);
      fg.addColorStop(0, 'rgba(255,255,255,0.22)');
      fg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = fg;
      ctx.fillRect(s * g.legCenterX - 38, g.hipY + 12, 76, 120);
    }
  }
  // Subtle horizontal knee & stacked ankle fold arcs
  ctx.strokeStyle = 'rgba(42,20,30,0.2)';
  ctx.lineWidth = 1.6;
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(s * (g.legCenterX - 9), g.kneeY + 2);
    ctx.quadraticCurveTo(s * g.legCenterX, g.kneeY + 6, s * (g.legCenterX + 8), g.kneeY + 1);
    ctx.stroke();
    if (style === 'wide' || style === 'cargo' || style === 'jogger') {
      ctx.beginPath();
      ctx.moveTo(s * (inHemW + 6), botY - 18);
      ctx.quadraticCurveTo(s * (inHemW + outHemW) * 0.5, botY - 13, s * (outHemW - 6), botY - 20);
      ctx.stroke();
    }
  }
  // Pressed trouser center crease line
  if (style === 'straight' || style === 'slim') {
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.lineWidth = 1.6;
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(s * g.legCenterX, g.crotchY + 24);
      ctx.lineTo(s * (outHemW + inHemW) * 0.5, botY - 12);
      ctx.stroke();
    }
  }
  // PJ contrast piping stripe at hem!
  if (opts.piping) {
    ctx.strokeStyle = opts.piping;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-outHemW, botY - 10); ctx.lineTo(-inHemW, botY - 10);
    ctx.moveTo(inHemW, botY - 10); ctx.lineTo(outHemW, botY - 10);
    ctx.stroke();
  }
  ctx.restore();

  // Outer crisp stroke
  tracePath();
  ctx.stroke();

  // Tailored Waistband + Belt Loops + Fly + Pockets
  if (style !== 'pj') {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(-g.waistW - 4, topY + 13);
    ctx.quadraticCurveTo(0, topY + 17, g.waistW + 4, topY + 13);
    ctx.stroke();

    if (opts.beltLoops !== false && style !== 'jogger') {
      ctx.fillStyle = typeof fill === 'string' ? shade(fill, -10) : 'rgba(0,0,0,0.08)';
      for (const bx of [-g.waistW + 7, -14, 14, g.waistW - 7]) {
        ctx.beginPath();
        ctx.roundRect(bx - 2.4, topY + 1, 4.8, 13, 1.5);
        ctx.fill();
        ctx.stroke();
      }
    }

    if (opts.fly !== false && style !== 'jogger') {
      ctx.beginPath();
      ctx.moveTo(0, topY + 14);
      ctx.lineTo(0, g.crotchY + 2);
      ctx.quadraticCurveTo(-5, g.crotchY - 4, -8, g.crotchY - 14);
      ctx.stroke();
      // Metal button
      ctx.fillStyle = '#D9D4CC';
      ctx.beginPath();
      ctx.arc(0, topY + 8, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    if (opts.pockets !== false) {
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(s * (g.waistW - 5), topY + 14);
        ctx.quadraticCurveTo(s * (g.hipW - 6), topY + 36, s * (g.hipW + 2), topY + 32);
        ctx.stroke();
        // Tiny rivet dot
        if (opts.denimFade) {
          ctx.fillStyle = '#C8A568';
          ctx.beginPath();
          ctx.arc(s * (g.waistW - 6), topY + 17, 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }

  // Cargo bellows pockets w/ buttoned flaps
  if (style === 'cargo') {
    const pFill = opts.baseHex ? shade(opts.baseHex, -12) : 'rgba(0,0,0,0.08)';
    const ys = opts.doubleCargo ? [g.hipY + 26, g.kneeY - 2] : [g.kneeY - 30];
    for (const s of [-1, 1]) {
      for (const py of ys) {
        const px = s === 1 ? g.hipW - 9 : -g.hipW - 11;
        ctx.save();
        ctx.fillStyle = pFill;
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.roundRect(px, py, 20, opts.doubleCargo ? 28 : 34, 3);
        ctx.fill();
        ctx.stroke();
        // Flap
        ctx.fillStyle = opts.baseHex ? shade(opts.baseHex, -5) : pFill;
        ctx.beginPath();
        ctx.roundRect(px - 1, py - 1, 22, 10, 2);
        ctx.fill();
        ctx.stroke();
        // Snap button
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.arc(px + 10, py + 5, 1.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
    if (opts.doubleCargo) {
      // Knee seam line across both legs (from Sheet D · 1 reference!)
      ctx.save();
      ctx.strokeStyle = 'rgba(69,34,48,0.28)';
      ctx.lineWidth = 1.6;
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(s * inHemW, g.kneeY - 12);
        ctx.lineTo(s * outHemW, g.kneeY - 12);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // Jogger gathered cuffs + crisp outlined drawstring bow
  if (style === 'jogger') {
    for (const s of [-1, 1]) {
      const x1 = Math.min(s * inHemW, s * outHemW);
      drawRibbedBand(ctx, x1, botY - 12, Math.abs(outHemW - inHemW), 12, opts.baseHex ? shade(opts.baseHex, -14) : '#7E828A', 4.5);
    }
    if (opts.drawstring !== false) {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-2, topY + 6); ctx.quadraticCurveTo(-8, topY + 22, -6, topY + 34);
      ctx.moveTo(2, topY + 6); ctx.quadraticCurveTo(8, topY + 20, 7, topY + 30);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4.6;
      ctx.stroke();
      ctx.strokeStyle = '#F2EFEA';
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.restore();
    }
  }

  // Thick double-stitched hem on wide jeans / cuffed jeans
  if (style === 'cuffed') {
    for (const s of [-1, 1]) {
      const a = Math.min(s * inHemW, s * outHemW);
      const w = Math.abs(outHemW - inHemW);
      ctx.fillStyle = opts.cuffColor || '#A8C1DA';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.roundRect(a - 1, botY - 10, w + 2, 13, 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (style === 'wide' && opts.denimFade) {
    ctx.strokeStyle = 'rgba(255,222,162,0.55)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 3]);
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(s * inHemW, botY - 7); ctx.lineTo(s * outHemW, botY - 7);
      ctx.stroke();
    }
    ctx.setLineDash([]);
  }

  // Momo hero patches
  if (opts.patches) {
    drawStrawberryPatch(ctx, -g.legCenterX - 5, g.kneeY + 18, 10.5);
    drawHeartPatch(ctx, g.legCenterX + 8, g.kneeY + 32, 8.2, '#F7B4CB');
    drawHeartPatch(ctx, -g.legCenterX - 7, g.kneeY + 66, 6.4, '#F7B4CB');
  }

  // Police Officer Heavy Duty Utility Belt
  if (opts.utilityBelt) {
    ctx.save();
    ctx.fillStyle = '#24272E';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.roundRect(-g.waistW - 7, topY - 4, (g.waistW + 7) * 2, 19, 3);
    ctx.fill();
    ctx.stroke();
    // Metallic silver buckle
    ctx.fillStyle = '#9BA4B0';
    ctx.beginPath();
    ctx.roundRect(-11, topY - 3, 22, 17, 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#24272E';
    ctx.fillRect(-5, topY + 2, 10, 7);
    // Duty pouches + radio holder
    for (const [px, pw] of [[-42, 15], [-25, 11], [18, 14], [34, 15]]) {
      ctx.fillStyle = '#1E2126';
      ctx.beginPath();
      ctx.roundRect(px, topY - 2, pw, 25, 3);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#4B525E';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(px + 2, topY + 9); ctx.lineTo(px + pw - 2, topY + 9);
      ctx.stroke();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.4;
    }
    ctx.restore();
  }

  ctx.restore();
}

// ── Detailed Pleated & Draped Skirts ──────────────────────────────────────────
function drawTailoredSkirt(
  ctx: CanvasRenderingContext2D,
  g: BodyGeom,
  fill: string | CanvasPattern,
  hemY: number,
  flare: number,
  mode: 'a-line' | 'pleated' | 'box-pleat' | 'pencil' | 'denim-mini' | 'tiered-yellow',
  baseHex?: string
) {
  ctx.save();
  const topY = g.waistY + 10;
  const hw = g.hipW + flare;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.7;
  ctx.lineJoin = 'round';

  const trace = () => {
    ctx.beginPath();
    ctx.moveTo(-g.waistW - 2, topY);
    ctx.quadraticCurveTo(0, topY + 5, g.waistW + 2, topY);
    if (mode === 'pencil') {
      ctx.bezierCurveTo(g.hipW + 8, topY + 34, g.hipW + 4, hemY - 26, hw, hemY);
      ctx.quadraticCurveTo(0, hemY + 8, -hw, hemY);
      ctx.bezierCurveTo(-(g.hipW + 4), hemY - 26, -(g.hipW + 8), topY + 34, -g.waistW - 2, topY);
    } else if (mode === 'pleated' || mode === 'box-pleat') {
      ctx.lineTo(hw, hemY);
      // Crisp pleated zigzag hem bottom
      const pleats = 8;
      for (let i = pleats; i > 0; i--) {
        const xR = -hw + (i / pleats) * hw * 2;
        const xM = -hw + ((i - 0.5) / pleats) * hw * 2;
        const xL = -hw + ((i - 1) / pleats) * hw * 2;
        ctx.quadraticCurveTo(xM, hemY + 7.5, xL, hemY + (i === 1 ? 0 : -1.5));
        if (xR === xL) break;
      }
      ctx.lineTo(-g.waistW - 2, topY);
    } else {
      ctx.bezierCurveTo(g.hipW + 6, topY + 32, g.hipW + flare * 0.72, (topY + hemY) * 0.56, hw, hemY);
      ctx.quadraticCurveTo(0, hemY + 12, -hw, hemY);
      ctx.bezierCurveTo(-(g.hipW + flare * 0.72), (topY + hemY) * 0.56, -(g.hipW + 6), topY + 32, -g.waistW - 2, topY);
    }
    ctx.closePath();
  };

  ctx.fillStyle = fill;
  trace();
  ctx.fill();

  // Interior shading & pleat folds
  ctx.save();
  trace();
  ctx.clip();
  if (mode === 'pleated' || mode === 'box-pleat') {
    const pleats = 8;
    for (let i = 0; i < pleats; i++) {
      const t0 = i / pleats;
      const t1 = (i + 0.5) / pleats;
      const xTop0 = -g.waistW + t0 * g.waistW * 2;
      const xTop1 = -g.waistW + t1 * g.waistW * 2;
      const xBot0 = -hw + t0 * hw * 2;
      const xBot1 = -hw + t1 * hw * 2;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(30,14,24,0.14)' : 'rgba(255,255,255,0.08)';
      ctx.beginPath();
      ctx.moveTo(xTop0, topY + 10);
      ctx.lineTo(xTop1, topY + 10);
      ctx.lineTo(xBot1, hemY + 12);
      ctx.lineTo(xBot0, hemY + 12);
      ctx.closePath();
      ctx.fill();
    }
    // Crisp pleat edges
    ctx.strokeStyle = 'rgba(42,18,28,0.44)';
    ctx.lineWidth = 1.9;
    for (let i = 1; i < pleats; i++) {
      const t = i / pleats;
      ctx.beginPath();
      ctx.moveTo(-g.waistW + t * g.waistW * 2, topY + 10);
      ctx.lineTo(-hw + t * hw * 2, hemY + 8);
      ctx.stroke();
    }
  } else if (mode === 'a-line') {
    // 4 soft vertical drapery shadow valleys
    for (const frac of [-0.55, -0.18, 0.22, 0.58]) {
      const grad = ctx.createLinearGradient(frac * hw - 8, 0, frac * hw + 8, 0);
      grad.addColorStop(0, 'rgba(38,16,28,0)');
      grad.addColorStop(0.5, 'rgba(38,16,28,0.13)');
      grad.addColorStop(1, 'rgba(38,16,28,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(frac * hw - 10, topY + 10, 20, hemY - topY + 14);
    }
  } else if (mode === 'pencil') {
    // Subtle center tailoring seam & waist darts
    ctx.strokeStyle = 'rgba(45,20,30,0.22)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, topY + 10); ctx.lineTo(0, hemY);
    ctx.stroke();
  }
  ctx.restore();

  trace();
  ctx.stroke();

  // Waistband
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(-g.waistW - 2, topY + 11);
  ctx.quadraticCurveTo(0, topY + 15, g.waistW + 2, topY + 11);
  ctx.stroke();

  // Denim mini skirt fly + stitched pockets + belt loops + button
  if (mode === 'denim-mini') {
    ctx.fillStyle = baseHex ? shade(baseHex, -8) : 'rgba(0,0,0,0.06)';
    for (const bx of [-g.waistW + 7, 13, -13, g.waistW - 7]) {
      ctx.beginPath();
      ctx.roundRect(bx - 2.2, topY + 1, 4.4, 11, 1);
      ctx.fill();
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(0, topY + 11); ctx.lineTo(0, hemY - 2);
    ctx.moveTo(0, topY + 46); ctx.quadraticCurveTo(-8, topY + 40, -10, topY + 11);
    ctx.stroke();
    ctx.fillStyle = '#E0D9CE';
    ctx.beginPath();
    ctx.arc(0, topY + 6.5, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(s * (g.waistW - 4), topY + 12);
      ctx.quadraticCurveTo(s * (g.hipW - 4), topY + 34, s * (g.hipW + 3), topY + 28);
      ctx.stroke();
    }
    // Dashed hem stitch
    ctx.save();
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = 'rgba(69,34,48,0.42)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-hw + 4, hemY - 5);
    ctx.quadraticCurveTo(0, hemY + 5, hw - 4, hemY - 5);
    ctx.stroke();
    ctx.restore();
  }

  // Tiered ruffled layers for Tori's yellow sundress!
  if (mode === 'tiered-yellow') {
    for (const ty of [topY + 46, topY + 90]) {
      const t = (ty - topY) / (hemY - topY);
      const rw = g.hipW + flare * t + 6;
      // Soft drop shadow beneath tier edge
      ctx.fillStyle = 'rgba(148,100,12,0.18)';
      ctx.beginPath();
      ctx.moveTo(-rw, ty + 2);
      ctx.quadraticCurveTo(0, ty + 18, rw, ty + 2);
      ctx.lineTo(rw, ty + 14);
      ctx.quadraticCurveTo(0, ty + 28, -rw, ty + 14);
      ctx.closePath();
      ctx.fill();
      // Scalloped ruffle stitch line
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      const waves = 6;
      for (let i = 0; i <= waves; i++) {
        const px = -rw + (i / waves) * rw * 2;
        if (i === 0) ctx.moveTo(px, ty);
        else {
          const prevX = -rw + ((i - 1) / waves) * rw * 2;
          ctx.quadraticCurveTo((prevX + px) / 2, ty + 11, px, ty);
        }
      }
      ctx.stroke();
    }
  }

  ctx.restore();
}

// ── Sleeved Arms w/ Ribbed Cuffs, Puff Gather & Natural Folds ────────────────
function drawTailoredArms(
  ctx: CanvasRenderingContext2D,
  g: BodyGeom,
  skin: string,
  sleeveFill: string | CanvasPattern | null,
  len: 'short' | 'threeQuarter' | 'long' | 'sleeveless',
  opts: { puff?: boolean; blouson?: boolean; dropShoulder?: boolean; cuffColor?: string; piping?: string; rolled?: boolean } = {}
) {
  for (const s of [-1, 1] as const) {
    ctx.save();
    ctx.scale(s, 1);
    const sx = g.shoulderW - 2;
    const sy = g.shoulderY + 8;
    const ex = g.shoulderW + 17;
    const ey = g.waistY - 4;
    const wx = g.shoulderW + 29;
    const wy = g.hipY + 18;

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const armPath = () => {
      ctx.beginPath();
      ctx.moveTo(sx - g.armUpperW * 0.4, sy - 6);
      if (opts.puff && len === 'short') {
        ctx.bezierCurveTo(sx + g.armUpperW + 13, sy - 2, ex + g.armUpperW + 4, sy + 32, ex + 4, sy + 42);
      } else if (opts.blouson && len === 'long') {
        // Softly rounded sweater/hoodie sleeve that billows above the cuff
        ctx.bezierCurveTo(sx + g.armUpperW + 9, sy + 18, ex + g.armUpperW + 9, ey + 18, wx + g.armWristW + 6, wy - 12);
      } else {
        ctx.quadraticCurveTo(sx + g.armUpperW + 3, sy + 16, ex + g.armUpperW, ey);
      }
      ctx.lineTo(wx + g.armWristW, wy);
      ctx.lineTo(wx - g.armWristW, wy + 2);
      ctx.lineTo(ex - g.armUpperW + (opts.blouson ? -2 : 2), ey + 2);
      ctx.quadraticCurveTo(sx - g.armUpperW + 6, sy + 20, sx - g.armUpperW * 0.4, sy - 6);
      ctx.closePath();
    };

    ctx.fillStyle = skin;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    armPath();
    ctx.fill();
    ctx.stroke();

    if (sleeveFill && len !== 'sleeveless') {
      const endY = opts.dropShoulder
        ? sy + 64
        : len === 'short'
          ? sy + 42
          : len === 'threeQuarter'
            ? ey + 16
            : wy - 6;
      ctx.save();
      if (opts.dropShoulder) {
        // Boxy oversized drop-shoulder short sleeve
        ctx.fillStyle = sleeveFill;
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(sx - 6, sy - 8);
        ctx.quadraticCurveTo(sx + 18, sy - 2, ex + 16, endY - 2);
        ctx.lineTo(ex - 11, endY + 5);
        ctx.lineTo(sx - 10, sy + 26);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        armPath();
        ctx.clip();
        ctx.fillStyle = sleeveFill;
        ctx.fillRect(sx - 24, sy - 24, 110, endY - sy + 24);
        // Inner elbow crease shading
        if (len === 'long' || len === 'threeQuarter') {
          ctx.strokeStyle = 'rgba(42,20,30,0.22)';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(ex - 7, ey + 2);
          ctx.quadraticCurveTo(ex + 1, ey - 3, ex + 7, ey + 2);
          ctx.stroke();
        }
        // Contrast cuff stripe / piping
        if (opts.piping) {
          ctx.strokeStyle = opts.piping;
          ctx.lineWidth = 4.6;
          ctx.beginPath();
          ctx.moveTo(sx - 20, endY - 5); ctx.lineTo(wx + 24, endY - 5);
          ctx.stroke();
        }
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(sx - 20, endY); ctx.lineTo(wx + 24, endY);
        ctx.stroke();
      }
      ctx.restore();

      if (len === 'long') {
        drawRibbedBand(
          ctx,
          wx - g.armWristW - (opts.blouson ? 3 : 2),
          wy - 14,
          g.armWristW * 2 + (opts.blouson ? 6 : 4),
          11,
          opts.cuffColor || (typeof sleeveFill === 'string' ? shade(sleeveFill, -9) : '#DDD'),
          4
        );
      } else if (opts.rolled && !opts.dropShoulder) {
        ctx.fillStyle = opts.cuffColor || (typeof sleeveFill === 'string' ? shade(sleeveFill, 10) : '#EEE');
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.roundRect(ex - g.armUpperW + 1, endY - 8, g.armUpperW * 2 + 3, 10, 3);
        ctx.fill();
        ctx.stroke();
      }
    }

    drawOpenHand(ctx, wx + 1, wy + 2, 1, skin, g.shoulderW > 44 ? 0.96 : 0.88);
    ctx.restore();
  }
}

// ── Torso Base w/ Soft Contoured Shading & Collar Trim ────────────────────────
function drawTailoredTorso(
  ctx: CanvasRenderingContext2D,
  g: BodyGeom,
  fill: string | CanvasPattern,
  hemY?: number,
  opts: {
    crop?: boolean;
    dropShoulder?: boolean;
    ribbedV?: boolean;
    crewTrim?: string;
    vNeck?: boolean;
    drapeFolds?: boolean;
  } = {}
) {
  ctx.save();
  const bot = hemY ?? (opts.crop ? g.waistY - 4 : g.waistY + 18);
  const wBot = opts.dropShoulder ? g.hipW - 1 : opts.crop ? g.waistW + 2 : g.waistW + 6.5;
  const shW = opts.dropShoulder ? g.shoulderW + 6 : g.shoulderW + 2;

  const trace = () => {
    ctx.beginPath();
    ctx.moveTo(-g.neckW - 5, g.shoulderY - 2);
    if (opts.vNeck) {
      ctx.lineTo(0, g.shoulderY + 26);
      ctx.lineTo(g.neckW + 5, g.shoulderY - 2);
    } else {
      ctx.quadraticCurveTo(0, g.shoulderY + 11, g.neckW + 5, g.shoulderY - 2);
    }
    ctx.quadraticCurveTo(shW, g.shoulderY + 4, shW, g.shoulderY + 26);
    if (opts.dropShoulder) {
      ctx.lineTo(wBot, bot);
    } else if (g.bustCurve) {
      ctx.bezierCurveTo(g.chestW + 4, g.chestY - 6, g.chestW + 3, g.chestY + 18, g.waistW + 2, g.waistY - 4);
      ctx.lineTo(wBot, bot);
    } else {
      ctx.lineTo(g.chestW + 1.5, g.chestY + 12);
      ctx.lineTo(g.waistW + 2, g.waistY - 2);
      ctx.lineTo(wBot, bot);
    }
    ctx.quadraticCurveTo(0, bot + 7, -wBot, bot);
    if (opts.dropShoulder) {
      ctx.lineTo(-shW, g.shoulderY + 26);
    } else if (g.bustCurve) {
      ctx.lineTo(-(g.waistW + 2), g.waistY - 2);
      ctx.bezierCurveTo(-(g.chestW + 3), g.chestY + 18, -(g.chestW + 4), g.chestY - 6, -shW, g.shoulderY + 26);
    } else {
      ctx.lineTo(-(g.waistW + 2), g.waistY - 2);
      ctx.lineTo(-(g.chestW + 1.5), g.chestY + 12);
      ctx.lineTo(-shW, g.shoulderY + 26);
    }
    ctx.quadraticCurveTo(-shW, g.shoulderY + 4, -g.neckW - 5, g.shoulderY - 2);
    ctx.closePath();
  };

  ctx.fillStyle = fill;
  trace();
  ctx.fill();

  // Smooth contoured interior shading following garment edges (no boxy fillRect!)
  ctx.save();
  trace();
  ctx.clip();
  const sGrad = ctx.createLinearGradient(-shW, 0, shW, 0);
  sGrad.addColorStop(0, 'rgba(38,16,28,0.12)');
  sGrad.addColorStop(0.22, 'rgba(38,16,28,0)');
  sGrad.addColorStop(0.78, 'rgba(38,16,28,0)');
  sGrad.addColorStop(1, 'rgba(38,16,28,0.12)');
  ctx.fillStyle = sGrad;
  ctx.fillRect(-shW - 8, g.shoulderY - 6, (shW + 8) * 2, bot - g.shoulderY + 20);

  // Vertical ribbed knit texture (e.g. Momo cream rib tee)
  if (opts.ribbedV) {
    ctx.strokeStyle = 'rgba(110,82,62,0.18)';
    ctx.lineWidth = 1.4;
    for (let rx = -shW + 6; rx <= shW - 6; rx += 5.5) {
      ctx.beginPath();
      ctx.moveTo(rx, g.shoulderY);
      ctx.lineTo(rx, bot + 8);
      ctx.stroke();
    }
  }

  if (g.bustCurve) {
    ctx.strokeStyle = 'rgba(48,22,34,0.18)';
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(-24, g.chestY + 12);
    ctx.quadraticCurveTo(-12, g.chestY + 20, -3, g.chestY + 14);
    ctx.moveTo(24, g.chestY + 12);
    ctx.quadraticCurveTo(12, g.chestY + 20, 3, g.chestY + 14);
    ctx.stroke();
  }
  if (opts.drapeFolds !== false) {
    ctx.strokeStyle = 'rgba(48,22,34,0.14)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-g.waistW + 6, g.waistY - 6);
    ctx.quadraticCurveTo(-6, g.waistY + 2, -12, bot - 8);
    ctx.moveTo(g.waistW - 6, g.waistY - 6);
    ctx.quadraticCurveTo(6, g.waistY + 2, 12, bot - 8);
    ctx.stroke();
  }
  ctx.restore();

  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.7;
  ctx.lineJoin = 'round';
  trace();
  ctx.stroke();

  // Ribbed crew neckband trim
  if (!opts.vNeck) {
    ctx.strokeStyle = opts.crewTrim || INK;
    ctx.lineWidth = opts.crewTrim ? 4.8 : 2.1;
    ctx.beginPath();
    ctx.moveTo(-g.neckW - 4, g.shoulderY + 2);
    ctx.quadraticCurveTo(0, g.shoulderY + 16, g.neckW + 4, g.shoulderY + 2);
    ctx.stroke();
  }
  ctx.restore();
}

// ── Open Cardigan / Hoodie Layer (with ribbed plackets, buttons, zipper, pockets) ──
function drawOpenOuterLayer(
  ctx: CanvasRenderingContext2D,
  g: BodyGeom,
  fill: string | CanvasPattern,
  hemY: number,
  opts: {
    baseHex: string;
    gapW?: number;
    ribbed?: boolean;
    cable?: boolean;
    buttons?: number;
    buttonColor?: string;
    zipper?: boolean;
    drawstrings?: boolean;
    hood?: boolean;
    pockets?: boolean;
    patch?: 'strawberry';
  }
) {
  const gap = opts.gapW ?? 11;
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.lineJoin = 'round';

  // Curved hood collar behind neck
  if (opts.hood) {
    ctx.fillStyle = shade(opts.baseHex, -12);
    ctx.beginPath();
    ctx.moveTo(-g.neckW - 14, g.shoulderY + 2);
    ctx.quadraticCurveTo(0, g.shoulderY - 14, g.neckW + 14, g.shoulderY + 2);
    ctx.quadraticCurveTo(0, g.shoulderY + 12, -g.neckW - 14, g.shoulderY + 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  for (const s of [-1, 1] as const) {
    const outerBot = g.waistW + 9;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(s * (g.neckW + 2), g.shoulderY - 1);
    ctx.quadraticCurveTo(s * (g.shoulderW + 1), g.shoulderY + 4, s * (g.shoulderW + 3), g.shoulderY + 25);
    ctx.bezierCurveTo(s * (g.chestW + 6), g.chestY + 8, s * (outerBot + 2), (g.waistY + hemY) * 0.5, s * outerBot, hemY);
    ctx.lineTo(s * gap, hemY + 2);
    ctx.lineTo(s * gap, g.shoulderY + 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Ribbed vertical front placket band
    if (opts.ribbed) {
      ctx.fillStyle = shade(opts.baseHex, -8);
      ctx.beginPath();
      ctx.rect(s === 1 ? gap : -gap - 6, g.shoulderY + 6, 6, hemY - g.shoulderY - 6);
      ctx.fill();
      ctx.stroke();
    }

    // Bottom ribbed hem band
    const bandX = s === 1 ? gap : -outerBot;
    drawRibbedBand(ctx, bandX, hemY - 9, outerBot - gap, 10, shade(opts.baseHex, -10), 5);

    // Cable knit vertical braid texture
    if (opts.cable) {
      drawCableKnitLines(ctx, [s * (gap + 14)], g.shoulderY + 28, hemY - 14);
    }

    // Patch pocket
    if (opts.pockets) {
      const px = s === 1 ? gap + 4 : -gap - 21;
      ctx.fillStyle = shade(opts.baseHex, -5);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.roundRect(px, hemY - 34, 17, 20, 3);
      ctx.fill();
      ctx.stroke();
    }
  }

  // Silver zipper track along both open edges
  if (opts.zipper) {
    ctx.save();
    ctx.strokeStyle = '#CFD5DD';
    ctx.lineWidth = 2.4;
    ctx.setLineDash([2.5, 2.5]);
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(s * (gap + 1.5), g.shoulderY + 10);
      ctx.lineTo(s * (gap + 1.5), hemY);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.restore();
  }

  // Hoodie strings w/ aglet tips
  if (opts.drawstrings) {
    ctx.save();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 3.0;
    ctx.lineCap = 'round';
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(s * (gap + 3), g.shoulderY + 8);
      ctx.quadraticCurveTo(s * (gap + 5), g.shoulderY + 26, s * (gap + 2), g.shoulderY + 40);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 5.2;
      ctx.stroke();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.8;
      ctx.stroke();
      // Small aglet tip
      ctx.fillStyle = '#D7DCE2';
      ctx.beginPath();
      ctx.arc(s * (gap + 2), g.shoulderY + 40, 2.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  if (opts.buttons && opts.buttons > 0) {
    const ys: number[] = [];
    for (let i = 0; i < opts.buttons; i++) {
      ys.push(g.shoulderY + 34 + i * ((hemY - g.shoulderY - 52) / Math.max(1, opts.buttons - 1)));
    }
    drawButtonRow(ctx, gap + 3, ys, opts.buttonColor || '#E8DEC8', 2.8);
  }

  if (opts.patch === 'strawberry') {
    drawStrawberryPatch(ctx, gap + 15, g.chestY + 2, 7.8);
  }

  ctx.restore();
}

// ── Accessories (Beaded Necklace & Gold Pendant) ──────────────────────────────
function drawBeadedNecklace(ctx: CanvasRenderingContext2D, g: BodyGeom) {
  const beads = [
    [-22, -338, '#53827A'],
    [-16, -327, '#D9A73E'],
    [-8, -320, '#C96548'],
    [0, -317, '#759B6F'],
    [8, -320, '#E3AE48'],
    [16, -327, '#C95A4E'],
    [22, -338, '#53827A'],
  ] as const;
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(-24, g.shoulderY - 2);
  ctx.quadraticCurveTo(0, g.shoulderY + 44, 24, g.shoulderY - 2);
  ctx.stroke();
  for (const [bx, by, col] of beads) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(bx, by + (g.shoulderY + 348), 5.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.beginPath();
    ctx.arc(bx - 1.8, by + (g.shoulderY + 348) - 1.8, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawGoldPendant(ctx: CanvasRenderingContext2D, g: BodyGeom) {
  ctx.save();
  ctx.strokeStyle = '#D9A52F';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(-13, g.shoulderY - 1);
  ctx.quadraticCurveTo(0, g.shoulderY + 36, 13, g.shoulderY - 1);
  ctx.stroke();
  ctx.fillStyle = '#F2C14E';
  ctx.strokeStyle = '#9C721A';
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.arc(0, g.shoulderY + 22, 4.0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

// ── Public Entry: Tailored Bottoms + Shoes ────────────────────────────────────
export function drawDetailedBottom(
  ctx: CanvasRenderingContext2D,
  castId: CastId,
  outfitId: string,
  g: BodyGeom,
  skin: string,
  skinShade: string
) {
  if (castId === 'momo') {
    // Landmarks measured from Momo Sheets A–D (mapped onto rig height H=495)
    switch (outfitId) {
      case 'momo-strawberry':
        // Sheet A·2: wide jeans hem f=0.945 (-24), midriff exposed above jeans top f=0.51 (-242)
        drawTailoredPants(ctx, g, '#6B8EAC', 'wide', { baseHex: '#6B8EAC', patches: true, denimFade: true, waistTopY: -242 });
        drawTailoredShoes(ctx, g.legCenterX + 1, '#EEACC7', 'sneaker', '#FFFFFF', 17);
        break;
      case 'momo-purple-pj':
        // Sheet A·3: mauve-purple tartan PJ set, hem f=0.92 (-36)
        drawTailoredPants(
          ctx,
          g,
          tartanPattern(ctx, 'momo-purple-tartan', '#9D6290', 'rgba(100,56,96,0.48)', 'rgba(205,156,192,0.68)', 'rgba(248,232,246,0.45)', 22),
          'pj',
          { piping: '#EEDCF2', ankleCrop: -32 }
        );
        drawTailoredShoes(ctx, g.legCenterX + 1, '#945B7E', 'slipper', '#DFC2DA', 18);
        break;
      case 'momo-cream-skirt':
        // Sheet A·4: charcoal pleated mini skirt hem f=0.640 (-174), white socks f=0.87 (-64)
        drawBareLegs(ctx, g, skin, skinShade, '#FFFFFF', 64);
        drawTailoredSkirt(ctx, g, '#4F3E3A', -174, 18, 'box-pleat', '#4F3E3A');
        drawTailoredShoes(ctx, g.legCenterX, '#2E3034', 'sneaker', '#FFFFFF', 16.5);
        break;
      case 'momo-pink-wrap':
        // Sheet B·1: white denim mini skirt hem f=0.683 (-158)
        drawBareLegs(ctx, g, skin, skinShade);
        drawTailoredSkirt(ctx, g, '#F9F8F4', -158, 10, 'denim-mini', '#F9F8F4');
        drawTailoredShoes(ctx, g.legCenterX, '#EEACC7', 'sneaker', '#FFFFFF', 16.5);
        break;
      case 'momo-lilac-midi':
        // Sheet B·2: flared lilac midi skirt hem f=0.834 (-82)
        drawBareLegs(ctx, g, skin, skinShade);
        drawTailoredSkirt(ctx, g, '#B88DAB', -82, 26, 'a-line', '#B88DAB');
        drawTailoredShoes(ctx, g.legCenterX, '#F5F4F2', 'flat', skin, 16);
        break;
      case 'momo-cable-brown':
        // Sheet B·3: brown pleated midi skirt hem f=0.836 (-82), cream socks
        drawBareLegs(ctx, g, skin, skinShade, '#EFE7D8', 50);
        drawTailoredSkirt(ctx, g, '#976D55', -82, 27, 'pleated', '#976D55');
        drawTailoredShoes(ctx, g.legCenterX, '#88675D', 'sneaker', '#F2E7D8', 16.5);
        break;
      case 'momo-black-olive':
        // Sheet B·4: olive wide-leg cargos hem f=0.943 (-26)
        drawTailoredPants(ctx, g, '#787856', 'cargo', { baseHex: '#787856' });
        drawTailoredShoes(ctx, g.legCenterX + 1, '#686A4A', 'sneaker', '#F3F0EA', 17);
        break;
      case 'momo-ringer':
        // Sheet C·1: straight medium-blue jeans hem f=0.94 (-26)
        drawTailoredPants(ctx, g, '#6589A5', 'straight', { baseHex: '#6589A5', denimFade: true, waistTopY: -242 });
        drawTailoredShoes(ctx, g.legCenterX, '#F1A1A4', 'sneaker', '#FFFFFF', 16.5);
        break;
      case 'momo-gingham-shorts':
        // Sheet C·2: cuffed denim shorts hem f=0.656 (-170)
        drawBareLegs(ctx, g, skin, skinShade);
        ctx.save();
        ctx.fillStyle = '#5E809E';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.7;
        ctx.beginPath();
        ctx.moveTo(-g.waistW - 2, g.waistY + 12);
        ctx.lineTo(g.waistW + 2, g.waistY + 12);
        ctx.lineTo(g.hipW + 5, -168);
        ctx.lineTo(5, -168);
        ctx.lineTo(0, -188);
        ctx.lineTo(-5, -168);
        ctx.lineTo(-(g.hipW + 5), -168);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Belt loops + fly + button + cuffed lighter denim hems
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(-g.waistW - 2, g.waistY + 23); ctx.lineTo(g.waistW + 2, g.waistY + 23);
        ctx.moveTo(0, g.waistY + 23); ctx.lineTo(0, -186);
        ctx.stroke();
        for (const bx of [-g.waistW + 7, -12, 12, g.waistW - 7]) {
          ctx.fillStyle = '#506F8B';
          ctx.beginPath(); ctx.roundRect(bx - 2, g.waistY + 12, 4, 11, 1); ctx.fill(); ctx.stroke();
        }
        ctx.fillStyle = '#E0D9CE';
        ctx.beginPath(); ctx.arc(0, g.waistY + 17.5, 2.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#9BBAD4';
        ctx.beginPath();
        ctx.roundRect(-(g.hipW + 6), -176, g.hipW + 1, 9, 2);
        ctx.roundRect(5, -176, g.hipW + 1, 9, 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        drawTailoredShoes(ctx, g.legCenterX, '#F2AECA', 'sneaker', '#FFFFFF', 16.5);
        break;
      case 'momo-pink-stripe-pj':
        // Sheet C·3: pink/white vertical stripe PJ pants hem f=0.944 (-28)
        drawTailoredPants(ctx, g, stripePattern(ctx, 'momo-pink-stripe', '#F4C2CD', '#FCEEF2', 11), 'pj', { piping: '#FFFFFF' });
        drawTailoredShoes(ctx, g.legCenterX + 1, '#F2B3C0', 'slipper', '#FCE8EE', 18);
        break;
      case 'momo-brown-plaid':
        // Sheet C·4: brown tartan wide-leg trousers hem f=0.939 (-28)
        drawTailoredPants(
          ctx,
          g,
          tartanPattern(ctx, 'momo-brown-tartan', '#9B6F54', 'rgba(84,54,34,0.44)', 'rgba(232,212,188,0.42)', 'rgba(255,244,228,0.28)', 22),
          'wide',
          { baseHex: '#9B6F54' }
        );
        drawTailoredShoes(ctx, g.legCenterX + 1, '#805346', 'sneaker', '#F5EEDD', 17);
        break;
      case 'momo-brown-cargo':
        // Sheet D·1: sand-khaki DOUBLE-pocket cargo pants (upper thigh + lower knee pockets!)
        drawTailoredPants(ctx, g, '#C8AF90', 'cargo', { baseHex: '#C8AF90', doubleCargo: true });
        drawTailoredShoes(ctx, g.legCenterX + 1, '#946D5F', 'sneaker', '#F5F1EA', 17);
        break;
      case 'momo-pink-cardigan-dress':
        // Sheet D·2: ivory A-line midi dress skirt hem f=0.864 (-68)
        drawBareLegs(ctx, g, skin, skinShade);
        drawTailoredSkirt(ctx, g, '#F4ECE4', -68, 25, 'a-line', '#F4ECE4');
        drawTailoredShoes(ctx, g.legCenterX, '#DDAAB6', 'flat', skin, 16);
        break;
      case 'momo-black-joggers':
        // Sheet D·3: baggy heather-grey sweatpants with drawstring waist & ribbed cuffs
        drawTailoredPants(ctx, g, '#B0B0B0', 'jogger', { baseHex: '#B0B0B0', drawstring: true, waistTopY: -236 });
        drawTailoredShoes(ctx, g.legCenterX, '#35373C', 'sneaker', '#FFFFFF', 17);
        break;
      case 'momo-gray-flare':
        // Sheet D·4: high-waisted black flared leggings tapering at knee (-104)
        drawTailoredPants(ctx, g, '#333333', 'flare', { baseHex: '#333333', beltLoops: false });
        drawTailoredShoes(ctx, g.legCenterX, '#927B78', 'sneaker', '#F5F4F2', 16.5);
        break;
      default: // momo-pink-tee (Sheet A·1)
        drawTailoredPants(ctx, g, '#6B8EAD', 'wide', { baseHex: '#6B8EAD', denimFade: true });
        drawTailoredShoes(ctx, g.legCenterX + 1, '#EEACC7', 'sneaker', '#FFFFFF', 17);
        break;
    }
  } else if (castId === 'tori') {
    switch (outfitId) {
      case 'tori-coral-pj':
        drawTailoredPants(ctx, g, '#EF8D84', 'pj', { piping: '#FBE0DC' });
        drawTailoredShoes(ctx, g.legCenterX + 1, '#E67A72', 'slipper', '#FBC9C4', 18);
        break;
      case 'tori-teal-jeans':
        drawTailoredPants(ctx, g, '#5C82AC', 'cuffed', { baseHex: '#5C82AC', cuffColor: '#A7C3DD', denimFade: true });
        drawTailoredShoes(ctx, g.legCenterX, '#5C82AC', 'sneaker', '#FFFFFF', 16.5);
        break;
      case 'tori-red-plaid':
        drawBareLegs(ctx, g, skin, skinShade, '#FFFFFF', 50);
        drawTailoredSkirt(
          ctx,
          g,
          tartanPattern(ctx, 'tori-red-tartan', '#B8383E', 'rgba(84,18,22,0.52)', 'rgba(255,222,222,0.52)', 'rgba(255,255,255,0.45)', 18),
          -132,
          22,
          'box-pleat',
          '#B8383E'
        );
        drawTailoredShoes(ctx, g.legCenterX, '#B43238', 'maryjane', skin, 16);
        break;
      case 'tori-blue-star':
        drawTailoredPants(ctx, g, '#46484C', 'cargo', { baseHex: '#46484C', drawstring: true });
        drawTailoredShoes(ctx, g.legCenterX, '#35363A', 'sneaker', '#77797E', 17);
        break;
      case 'tori-yellow-dress':
        drawBareLegs(ctx, g, skin, skinShade, '#FFFFFF', 44);
        drawTailoredSkirt(ctx, g, '#F6D052', -108, 30, 'tiered-yellow', '#F6D052');
        drawTailoredShoes(ctx, g.legCenterX, '#F5CB48', 'sneaker', '#FFFFFF', 16.5);
        break;
      case 'tori-mint-dress':
        drawBareLegs(ctx, g, skin, skinShade, '#FFFFFF', 44);
        drawTailoredSkirt(ctx, g, '#9FD5BC', -110, 28, 'a-line', '#9FD5BC');
        drawTailoredShoes(ctx, g.legCenterX, '#95CEB4', 'flat', skin, 16);
        break;
      default: // tori-orange-denim
        drawBareLegs(ctx, g, skin, skinShade, '#FFFFFF', 44);
        drawTailoredSkirt(ctx, g, '#5B7FA4', -138, 11, 'denim-mini', '#5B7FA4');
        drawTailoredShoes(ctx, g.legCenterX, '#F5C946', 'sneaker', '#FFFFFF', 16.5);
        break;
    }
  } else if (castId === 'msCole') {
    // Landmarks measured from Ms. Cole sheet 215649300 (mapped onto rig height H=518)
    switch (outfitId) {
      case 'cole-plum':
        // Fig 2: mauve-plum cable-knit sweater dress hem f=0.750 (-130) w/ ribbed band (-130..-144)
        drawBareLegs(ctx, g, skin, skinShade);
        drawTailoredSkirt(ctx, g, '#854A66', -130, 12, 'pencil', '#854A66');
        drawCableKnitLines(ctx, [-26, 0, 26], g.waistY + 18, -145, 'rgba(255,220,235,0.22)');
        drawRibbedBand(ctx, -g.hipW - 11, -142, (g.hipW + 11) * 2, 12, '#6E3952', 5);
        drawTailoredShoes(ctx, g.legCenterX, '#6B364F', 'flat', skin, 16);
        break;
      case 'cole-olive':
        // Fig 3: terracotta-rust pencil skirt hem f=0.872 (-66)
        drawBareLegs(ctx, g, skin, skinShade);
        drawTailoredSkirt(ctx, g, '#B26642', -66, 9, 'pencil', '#B26642');
        drawTailoredShoes(ctx, g.legCenterX, '#8A4F35', 'flat', skin, 16);
        break;
      case 'cole-mustard':
        // Fig 4: bright terracotta A-line midi skirt hem f=0.889 (-57), sage-green flats!
        drawBareLegs(ctx, g, skin, skinShade);
        drawTailoredSkirt(ctx, g, '#C6604A', -57, 30, 'a-line', '#C6604A');
        drawTailoredShoes(ctx, g.legCenterX, '#6F8C6D', 'flat', skin, 16.5);
        break;
      default: // cole-sage (Fig 1: warm cream ankle trousers ending at f=0.915 -> -44)
        drawTailoredPants(ctx, g, '#F0DFC5', 'slim', { baseHex: '#F0DFC5', ankleCrop: -44 });
        drawTailoredShoes(ctx, g.legCenterX, '#E7D5BA', 'flat', skin, 16);
        break;
    }
  } else if (castId === 'mom') {
    switch (outfitId) {
      case 'mom-cream-cardigan':
        drawTailoredPants(ctx, g, '#5C7FA2', 'slim', { baseHex: '#5C7FA2', denimFade: true });
        drawTailoredShoes(ctx, g.legCenterX, '#464852', 'sneaker', '#ECECEB', 16.5);
        break;
      case 'mom-rose-blouse':
        drawTailoredPants(ctx, g, '#323236', 'slim', { baseHex: '#323236' });
        drawTailoredShoes(ctx, g.legCenterX, '#2C2C30', 'flat', skin, 16);
        break;
      case 'mom-work-shirt':
        drawTailoredPants(ctx, g, '#64666B', 'straight', { baseHex: '#64666B' });
        drawTailoredShoes(ctx, g.legCenterX, '#35373C', 'flat', skin, 16);
        break;
      default:
        drawTailoredPants(ctx, g, '#3E4B63', 'slim', { baseHex: '#3E4B63' });
        drawTailoredShoes(ctx, g.legCenterX, '#3A3D45', 'flat', skin, 16);
        break;
    }
  } else if (castId === 'dad') {
    switch (outfitId) {
      case 'dad-green-hoodie':
        drawTailoredPants(ctx, g, '#4E5054', 'jogger', { baseHex: '#4E5054', drawstring: true });
        drawTailoredShoes(ctx, g.legCenterX + 1, '#3A3D42', 'sneaker', '#EAECEE', 18);
        break;
      case 'dad-navy-henley':
        drawTailoredPants(ctx, g, '#BEA986', 'straight', { baseHex: '#BEA986' });
        drawTailoredShoes(ctx, g.legCenterX + 1, '#7D5438', 'dress', '#5C3B24', 18.5);
        break;
      case 'dad-flannel':
        drawTailoredPants(ctx, g, '#3C4A5E', 'straight', { baseHex: '#3C4A5E', denimFade: true });
        drawTailoredShoes(ctx, g.legCenterX + 1, '#7B4E2D', 'boot', '#4E311D', 19);
        break;
      default:
        drawTailoredPants(ctx, g, '#56799C', 'straight', { baseHex: '#56799C', denimFade: true });
        drawTailoredShoes(ctx, g.legCenterX + 1, '#7C5336', 'dress', '#5C3B24', 18.5);
        break;
    }
  } else if (castId === 'mrGrant') {
    drawTailoredPants(ctx, g, '#BFA984', 'straight', { baseHex: '#BFA984' });
    drawTailoredShoes(ctx, g.legCenterX + 1, '#7A4F34', 'dress', '#52321E', 18.5);
  } else if (castId === 'officer') {
    drawTailoredPants(ctx, g, '#27344E', 'straight', { baseHex: '#27344E', utilityBelt: true });
    drawTailoredShoes(ctx, g.legCenterX + 1, '#262930', 'boot', '#16181C', 18);
  } else if (castId === 'realLaura') {
    drawTailoredPants(ctx, g, '#85878D', 'straight', { baseHex: '#85878D' });
    drawTailoredShoes(ctx, g.legCenterX, '#2C2C30', 'flat', skin, 16);
  }
}

// ── Public Entry: Tailored Tops, Arms, Collars, Knits & Accessories ───────────
export function drawDetailedTop(
  ctx: CanvasRenderingContext2D,
  castId: CastId,
  outfitId: string,
  g: BodyGeom,
  skin: string
) {
  if (castId === 'momo') {
    switch (outfitId) {
      case 'momo-strawberry':
        // Sheet A·2: pink cropped open zip hoodie (#F9AEC1) + white crop top to -252
        drawTailoredArms(ctx, g, skin, '#F9AEC1', 'long', { blouson: true, cuffColor: '#E597AC' });
        drawTailoredTorso(ctx, g, '#FFFFFF', -252, { crop: true, crewTrim: '#EAE5E0' });
        drawOpenOuterLayer(ctx, g, '#F9AEC1', -246, {
          baseHex: '#F9AEC1',
          gapW: 11,
          hood: true,
          zipper: true,
          drawstrings: true,
          patch: 'strawberry',
        });
        break;
      case 'momo-purple-pj': {
        // Sheet A·3: mauve-purple tartan PJ shirt down to f=0.596 (-198)
        const pat = tartanPattern(ctx, 'momo-purple-tartan', '#9D6290', 'rgba(100,56,96,0.48)', 'rgba(205,156,192,0.68)', 'rgba(248,232,246,0.45)', 22);
        drawTailoredArms(ctx, g, skin, pat, 'long', { piping: '#EEDCF2' });
        drawTailoredTorso(ctx, g, pat, -198, { vNeck: true });
        ctx.save();
        ctx.fillStyle = pat;
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.3;
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(s * 15, g.shoulderY - 2);
          ctx.lineTo(s * 26, g.shoulderY + 14);
          ctx.lineTo(s * 12, g.shoulderY + 22);
          ctx.lineTo(0, g.shoulderY + 34);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        ctx.strokeStyle = '#EEDCF2';
        ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(0, g.shoulderY + 34); ctx.lineTo(0, -196); ctx.stroke();
        ctx.fillStyle = pat;
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.roundRect(10, g.chestY - 8, 17, 19, 2); ctx.fill(); ctx.stroke();
        drawButtonRow(ctx, 0, [g.chestY - 2, g.chestY + 20, g.waistY + 12, -214], '#F9F2FA', 2.6);
        ctx.restore();
        break;
      }
      case 'momo-cream-skirt':
        // Sheet A·4: oversized cream knit sweater (#F3E4CF) hem f=0.57 (-210)
        drawTailoredArms(ctx, g, skin, '#F3E4CF', 'long', { blouson: true, cuffColor: '#DFD0B8' });
        drawTailoredTorso(ctx, g, '#F3E4CF', -210, { crewTrim: '#DFD0B8' });
        drawRibbedBand(ctx, -g.waistW - 7, -222, (g.waistW + 7) * 2, 13, '#E1D2BA', 5.5);
        break;
      case 'momo-pink-wrap':
        // Sheet B·1: pastel pink wrap blouse (#FBBDCA) w/ puff 3/4 sleeves & double bow
        drawTailoredArms(ctx, g, skin, '#FBBDCA', 'threeQuarter', { puff: true, rolled: true, cuffColor: '#E89EB2' });
        drawTailoredTorso(ctx, g, '#FBBDCA', g.waistY + 14, { vNeck: true });
        ctx.save();
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(-14, g.shoulderY + 1); ctx.lineTo(18, g.waistY + 10);
        ctx.moveTo(14, g.shoulderY + 1); ctx.lineTo(-4, g.chestY + 12);
        ctx.stroke();
        ctx.fillStyle = '#E89EB5';
        ctx.beginPath();
        ctx.roundRect(-g.waistW - 4, g.waistY + 4, (g.waistW + 4) * 2, 8, 3);
        ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(15, g.waistY + 7, 7.5, 4.4, -0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(27, g.waistY + 7, 7.5, 4.4, 0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(21, g.waistY + 8, 3.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(19, g.waistY + 10); ctx.lineTo(14, g.waistY + 34); ctx.lineTo(22, g.waistY + 30); ctx.closePath();
        ctx.moveTo(21, g.waistY + 10); ctx.lineTo(31, g.waistY + 32); ctx.lineTo(24, g.waistY + 35); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.restore();
        break;
      case 'momo-lilac-midi':
        // Sheet B·2: fitted ivory long-sleeve top (#FAF9F5) tucked cleanly
        drawTailoredArms(ctx, g, skin, '#FAF9F5', 'long', { cuffColor: '#EBE7E2' });
        drawTailoredTorso(ctx, g, '#FAF9F5', g.waistY + 14, { crewTrim: '#EBE7E2' });
        break;
      case 'momo-cable-brown':
        // Sheet B·3: cream cable-knit cropped cardigan (#E4CBAD) hem f=0.50 (-244)
        drawTailoredArms(ctx, g, skin, '#E4CBAD', 'long', { blouson: true, cuffColor: '#D4B999' });
        drawTailoredTorso(ctx, g, '#FAF6EE', -242, { crewTrim: '#EAE3D6' });
        drawOpenOuterLayer(ctx, g, '#E4CBAD', -238, {
          baseHex: '#E4CBAD',
          gapW: 10,
          ribbed: true,
          cable: true,
          buttons: 3,
          buttonColor: '#B5946F',
          pockets: true,
        });
        break;
      case 'momo-black-olive':
        // Sheet B·4: fitted black long-sleeve top (#313131)
        drawTailoredArms(ctx, g, skin, '#313131', 'long', { cuffColor: '#252629' });
        drawTailoredTorso(ctx, g, '#313131', g.waistY + 14, { crewTrim: '#404248' });
        break;
      case 'momo-ringer':
        // Sheet C·1: WHITE cropped ringer baby tee (#FFFAF7) w/ pink neck & sleeve trim!
        drawTailoredArms(ctx, g, skin, '#FFFAF7', 'short', { piping: '#E89EB6' });
        drawTailoredTorso(ctx, g, '#FFFAF7', -249, { crop: true, crewTrim: '#E89EB6' });
        break;
      case 'momo-gingham-shorts': {
        // Sheet C·2: HORIZONTAL PINK & WHITE WIDE-STRIPE cropped zip hoodie!
        const sPat = hStripePattern(ctx, 'momo-pink-hstripe', '#F6B0C6', '#FCEEF2', 20);
        drawTailoredArms(ctx, g, skin, sPat, 'long', { blouson: true, cuffColor: '#E59AB2' });
        drawTailoredTorso(ctx, g, '#FFFFFF', -238, { crewTrim: '#EFECE8' });
        drawOpenOuterLayer(ctx, g, sPat, -234, {
          baseHex: '#F6B0C6',
          gapW: 11,
          hood: true,
          zipper: true,
          drawstrings: true,
          pockets: true,
        });
        break;
      }
      case 'momo-pink-stripe-pj': {
        // Sheet C·3: pink/white vertical stripe PJ shirt hem f=0.615 (-190)
        const sp = stripePattern(ctx, 'momo-pink-stripe', '#F4C2CD', '#FCEEF2', 11);
        drawTailoredArms(ctx, g, skin, sp, 'long', { piping: '#FFFFFF' });
        drawTailoredTorso(ctx, g, sp, -190, { vNeck: true });
        ctx.save();
        ctx.fillStyle = sp;
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.2;
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(s * 15, g.shoulderY - 2);
          ctx.lineTo(s * 26, g.shoulderY + 14);
          ctx.lineTo(s * 12, g.shoulderY + 22);
          ctx.lineTo(0, g.shoulderY + 34);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(0, g.shoulderY + 34); ctx.lineTo(0, -188); ctx.stroke();
        ctx.fillStyle = sp;
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.roundRect(10, g.chestY - 8, 17, 19, 2); ctx.fill(); ctx.stroke();
        drawButtonRow(ctx, 0, [g.chestY - 2, g.chestY + 20, g.waistY + 14, -206], '#FFFFFF', 2.5);
        ctx.restore();
        break;
      }
      case 'momo-brown-plaid':
        // Sheet C·4: cream RIBBED vertical-knit short-sleeve top (#EEDCCA)
        drawTailoredArms(ctx, g, skin, '#EEDCCA', 'short', { cuffColor: '#DFCCB6' });
        drawTailoredTorso(ctx, g, '#EEDCCA', g.waistY + 14, { ribbedV: true, crewTrim: '#DEC9B1' });
        break;
      case 'momo-brown-cargo':
        // Sheet D·1: CLOSED warm brown zip-up hoodie (#9C6D53) hem f=0.59 (-203)
        drawTailoredArms(ctx, g, skin, '#9C6D53', 'long', { blouson: true, cuffColor: '#825740' });
        drawTailoredTorso(ctx, g, '#9C6D53', -203, { crewTrim: '#825740', drapeFolds: false });
        // Curved hood collar behind neck
        ctx.save();
        ctx.fillStyle = '#865B44';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-g.neckW - 15, g.shoulderY + 2);
        ctx.quadraticCurveTo(0, g.shoulderY - 14, g.neckW + 15, g.shoulderY + 2);
        ctx.quadraticCurveTo(0, g.shoulderY + 12, -g.neckW - 15, g.shoulderY + 2);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.restore();
        drawRibbedBand(ctx, -g.waistW - 7, -214, (g.waistW + 7) * 2, 12, '#825740', 5.5);
        // Full center metal zipper + outlined white drawstrings + split kangaroo pockets
        ctx.save();
        ctx.strokeStyle = '#D7DCE2';
        ctx.lineWidth = 2.8;
        ctx.setLineDash([2.5, 2.2]);
        ctx.beginPath(); ctx.moveTo(0, g.shoulderY + 10); ctx.lineTo(0, -203); ctx.stroke();
        ctx.setLineDash([]);
        // Zipper pull
        ctx.fillStyle = '#E5E9EE';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.roundRect(-2.5, g.shoulderY + 18, 5, 8, 1.5); ctx.fill(); ctx.stroke();
        // Outlined drawstrings
        ctx.lineCap = 'round';
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(s * 9, g.shoulderY + 8);
          ctx.quadraticCurveTo(s * 10, g.shoulderY + 26, s * 8, g.shoulderY + 42);
          ctx.strokeStyle = INK; ctx.lineWidth = 4.6; ctx.stroke();
          ctx.strokeStyle = '#EFECE6'; ctx.lineWidth = 2.4; ctx.stroke();
        }
        // Split kangaroo pockets
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.1;
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(s * 6, -214);
          ctx.lineTo(s * 28, -214);
          ctx.lineTo(s * 24, -242);
          ctx.lineTo(s * 6, -242);
          ctx.stroke();
        }
        ctx.restore();
        break;
      case 'momo-pink-cardigan-dress':
        // Sheet D·2: soft pink cable-knit open cardigan (#F4C4CF) hem f=0.509 (-242) over ivory dress
        drawTailoredArms(ctx, g, skin, '#F4C4CF', 'long', { blouson: true, cuffColor: '#E3AEC0' });
        drawTailoredTorso(ctx, g, '#F4ECE4', -238, { crewTrim: '#EAE0D6' });
        drawOpenOuterLayer(ctx, g, '#F4C4CF', -236, {
          baseHex: '#F4C4CF',
          gapW: 10,
          ribbed: true,
          cable: true,
          buttons: 4,
          buttonColor: '#FFF5F8',
          pockets: true,
        });
        break;
      case 'momo-black-joggers':
        // Sheet D·3: fitted black baby tee (#333333)
        drawTailoredArms(ctx, g, skin, '#333333', 'short');
        drawTailoredTorso(ctx, g, '#333333', -236, { crewTrim: '#404248' });
        break;
      case 'momo-gray-flare':
        // Sheet D·4: OVERSIZED boxy drop-shoulder grey tee (#ABABAB) hem f=0.627 (-185)!
        drawTailoredArms(ctx, g, skin, '#ABABAB', 'short', { dropShoulder: true });
        drawTailoredTorso(ctx, g, '#ABABAB', -185, { dropShoulder: true, crewTrim: '#989B9F' });
        break;
      default: // momo-pink-tee (Sheet A·1: untucked dusty-rose tee hem f=0.563 -> -218)
        drawTailoredArms(ctx, g, skin, '#DA929E', 'short', { rolled: true, cuffColor: '#C9808C' });
        drawTailoredTorso(ctx, g, '#DA929E', -218, { crewTrim: '#C9808C' });
        break;
    }
  } else if (castId === 'tori') {
    switch (outfitId) {
      case 'tori-coral-pj':
        drawTailoredArms(ctx, g, skin, '#EF8D84', 'short', { piping: '#FBE0DC' });
        drawTailoredTorso(ctx, g, '#EF8D84', g.waistY + 26, { vNeck: true });
        ctx.save();
        ctx.fillStyle = '#EF8D84';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.2;
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(s * 15, g.shoulderY - 2);
          ctx.lineTo(s * 25, g.shoulderY + 14);
          ctx.lineTo(s * 12, g.shoulderY + 22);
          ctx.lineTo(0, g.shoulderY + 32);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        ctx.strokeStyle = '#FBE0DC';
        ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(0, g.shoulderY + 32); ctx.lineTo(0, g.waistY + 28); ctx.stroke();
        drawButtonRow(ctx, 0, [g.chestY - 2, g.chestY + 18, g.waistY + 8], '#FCE4DF', 2.5);
        ctx.restore();
        break;
      case 'tori-teal-jeans':
        drawTailoredArms(ctx, g, skin, '#45BDB6', 'short', { rolled: true, cuffColor: '#3AA7A0' });
        drawTailoredTorso(ctx, g, '#45BDB6', g.waistY + 14, { crewTrim: '#3AA7A0' });
        break;
      case 'tori-red-plaid':
        drawTailoredArms(ctx, g, skin, '#FAF8F6', 'short', { puff: true, rolled: true, cuffColor: '#ECE8E2' });
        drawTailoredTorso(ctx, g, '#FAF8F6', g.waistY + 14, { crewTrim: '#ECE8E2' });
        ctx.save();
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.2;
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.ellipse(s * 14, g.shoulderY + 8, 14, 7.8, s * 0.28, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        drawButtonRow(ctx, 0, [g.shoulderY + 24, g.chestY + 4, g.chestY + 22], '#EBE5DC', 2.5);
        ctx.restore();
        break;
      case 'tori-blue-star':
        drawTailoredArms(ctx, g, skin, '#3F62C5', 'short', { rolled: true, cuffColor: '#3251A8' });
        drawTailoredTorso(ctx, g, '#3F62C5', g.waistY + 14, { crewTrim: '#3251A8' });
        drawStarEmblem(ctx, 0, g.chestY + 8, 14.5, '#F7D147');
        break;
      case 'tori-yellow-dress':
        drawTailoredArms(ctx, g, skin, '#F6D052', 'short', { puff: true });
        drawTailoredTorso(ctx, g, '#F6D052', g.waistY + 14, { drapeFolds: false });
        ctx.save();
        ctx.fillStyle = '#F6D052';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(-44, g.shoulderY + 14);
        ctx.quadraticCurveTo(0, g.shoulderY + 34, 44, g.shoulderY + 14);
        ctx.lineTo(48, g.shoulderY + 38);
        for (let i = 5; i >= 0; i--) {
          const px = -48 + (i / 5) * 96;
          if (i < 5) ctx.quadraticCurveTo(px + 9.6, g.shoulderY + 52, px, g.shoulderY + 38);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        break;
      case 'tori-mint-dress':
        drawTailoredArms(ctx, g, skin, '#9FD5BC', 'sleeveless');
        drawTailoredTorso(ctx, g, '#9FD5BC', g.waistY + 14, { crewTrim: '#82BFA3' });
        ctx.save();
        ctx.fillStyle = '#9FD5BC';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.2;
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.ellipse(s * 24, g.shoulderY + 6, 13, 6, s * 0.45, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
        break;
      default: // tori-orange-denim
        drawTailoredArms(ctx, g, skin, '#EC8538', 'short', { rolled: true, cuffColor: '#D6732A' });
        drawTailoredTorso(ctx, g, '#EC8538', g.waistY + 14, { crewTrim: '#D6732A' });
        ctx.save();
        ctx.fillStyle = '#EC8538';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.3;
        ctx.beginPath();
        ctx.ellipse(0, g.waistY + 12, 10, 6.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-4, g.waistY + 14); ctx.lineTo(-16, g.waistY + 30); ctx.lineTo(-6, g.waistY + 32); ctx.closePath();
        ctx.moveTo(4, g.waistY + 14); ctx.lineTo(16, g.waistY + 30); ctx.lineTo(6, g.waistY + 32); ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        break;
    }
  } else if (castId === 'msCole') {
    switch (outfitId) {
      case 'cole-plum':
        // Fig 2: rich mauve-plum cable-knit dress (#854A66) + mustard scarf (#E3A247)
        drawTailoredArms(ctx, g, skin, '#854A66', 'long', { blouson: true, cuffColor: '#6E3952' });
        drawTailoredTorso(ctx, g, '#854A66', g.waistY + 18, { drapeFolds: false });
        drawCableKnitLines(ctx, [-20, 0, 20], g.shoulderY + 28, g.waistY + 16, 'rgba(255,220,235,0.22)');
        drawBeadedNecklace(ctx, g);
        ctx.save();
        ctx.fillStyle = '#E3A247';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(-27, g.shoulderY - 12, 54, 24, 12);
        ctx.fill(); ctx.stroke();
        ctx.beginPath();
        ctx.roundRect(10, g.shoulderY + 4, 18, 66, 5);
        ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#C98A2E';
        ctx.lineWidth = 2.4;
        for (const fx of [13, 17, 21, 25]) {
          ctx.beginPath(); ctx.moveTo(fx, g.shoulderY + 69); ctx.lineTo(fx, g.shoulderY + 81); ctx.stroke();
        }
        ctx.restore();
        break;
      case 'cole-olive':
        // Fig 3: warm olive ribbed turtleneck (#8B874D)
        drawTailoredArms(ctx, g, skin, '#8B874D', 'long', { cuffColor: '#75713E' });
        drawTailoredTorso(ctx, g, '#8B874D', g.waistY + 16);
        drawRibbedBand(ctx, -15, g.shoulderY - 19, 30, 24, '#8B874D', 5);
        drawBeadedNecklace(ctx, g);
        break;
      case 'cole-mustard':
        // Fig 4: cream tee (#F9ECDA) + mustard ribbed open cardigan (#DD9B4B)
        drawTailoredArms(ctx, g, skin, '#DD9B4B', 'long', { blouson: true, cuffColor: '#C68538' });
        drawTailoredTorso(ctx, g, '#F9ECDA', g.waistY + 16, { crewTrim: '#EBE0CC' });
        drawOpenOuterLayer(ctx, g, '#DD9B4B', -236, {
          baseHex: '#DD9B4B',
          gapW: 11,
          ribbed: true,
          buttons: 4,
          buttonColor: '#9C6D24',
          pockets: true,
        });
        drawBeadedNecklace(ctx, g);
        break;
      default: // cole-sage (Fig 1: sage blouse #91A889 down to f=0.541 -> -238)
        drawTailoredArms(ctx, g, skin, '#91A889', 'threeQuarter', { puff: true, rolled: true, cuffColor: '#7B9173' });
        drawTailoredTorso(ctx, g, '#91A889', -238, { vNeck: true });
        drawButtonRow(ctx, 0, [g.shoulderY + 32, g.chestY - 4, g.chestY + 14], '#E8F0E8', 2.4);
        drawBeadedNecklace(ctx, g);
        break;
    }
  } else if (castId === 'mom') {
    switch (outfitId) {
      case 'mom-cream-cardigan':
        drawTailoredArms(ctx, g, skin, '#EFE5CF', 'long', { cuffColor: '#DED2B8' });
        drawTailoredTorso(ctx, g, '#EDA792', g.waistY + 16, { crewTrim: '#DB927D' });
        drawOpenOuterLayer(ctx, g, '#EFE5CF', g.waistY + 28, {
          baseHex: '#EFE5CF',
          gapW: 12,
          ribbed: true,
          pockets: true,
        });
        break;
      case 'mom-rose-blouse':
        drawTailoredArms(ctx, g, skin, '#D4949D', 'threeQuarter', { puff: true, rolled: true, cuffColor: '#BF7E88' });
        drawTailoredTorso(ctx, g, '#D4949D', g.waistY + 18, { vNeck: true });
        drawButtonRow(ctx, 0, [g.shoulderY + 30, g.chestY - 2, g.chestY + 16], '#F5E4E7', 2.5);
        drawGoldPendant(ctx, g);
        break;
      case 'mom-work-shirt':
        drawTailoredArms(ctx, g, skin, '#4EA1A8', 'short', { rolled: true, cuffColor: '#3E8A90' });
        drawTailoredTorso(ctx, g, '#4EA1A8', g.waistY + 16, { vNeck: true });
        // Folded polo collar + clipped white ID name badge!
        ctx.save();
        ctx.fillStyle = '#3F8C92';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.1;
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(s * 14, g.shoulderY - 1);
          ctx.lineTo(s * 24, g.shoulderY + 14);
          ctx.lineTo(s * 8, g.shoulderY + 18);
          ctx.lineTo(0, g.shoulderY + 26);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        // Crisp white ID badge
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.roundRect(10, g.chestY - 8, 22, 13, 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#4EA1A8';
        ctx.fillRect(13, g.chestY - 4, 15, 2.5);
        ctx.fillStyle = '#9BA4B0';
        ctx.fillRect(13, g.chestY, 11, 2);
        ctx.restore();
        drawGoldPendant(ctx, g);
        break;
      default:
        drawTailoredArms(ctx, g, skin, '#B4B7BD', 'long', { cuffColor: '#9DA0A6' });
        drawTailoredTorso(ctx, g, '#B4B7BD', g.waistY + 20, { crewTrim: '#9DA0A6' });
        drawRibbedBand(ctx, -g.waistW - 6, g.waistY + 9, (g.waistW + 6) * 2, 11, '#A0A3A9', 5);
        break;
    }
  } else if (castId === 'dad') {
    switch (outfitId) {
      case 'dad-green-hoodie':
        drawTailoredArms(ctx, g, skin, '#486A54', 'long', { cuffColor: '#395744' });
        drawTailoredTorso(ctx, g, '#486A54', g.waistY + 26, { crewTrim: '#395744' });
        drawRibbedBand(ctx, -g.waistW - 6, g.waistY + 15, (g.waistW + 6) * 2, 12, '#395744', 6);
        ctx.save();
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(-24, g.waistY + 4); ctx.lineTo(24, g.waistY + 4);
        ctx.lineTo(30, g.waistY + 18); ctx.lineTo(-30, g.waistY + 18);
        ctx.closePath();
        ctx.stroke();
        ctx.strokeStyle = '#EFECE6';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(-9, g.shoulderY + 8); ctx.lineTo(-10, g.shoulderY + 34);
        ctx.moveTo(9, g.shoulderY + 8); ctx.lineTo(10, g.shoulderY + 34);
        ctx.stroke();
        ctx.restore();
        break;
      case 'dad-navy-henley':
        drawTailoredArms(ctx, g, skin, '#3B4C66', 'long', { cuffColor: '#2E3D54' });
        drawTailoredTorso(ctx, g, '#3B4C66', g.waistY + 20, { crewTrim: '#2E3D54' });
        drawButtonRow(ctx, 0, [g.shoulderY + 20, g.shoulderY + 34, g.chestY + 2], '#DCE2EC', 2.6);
        break;
      case 'dad-flannel': {
        const fl = tartanPattern(ctx, 'dad-red-flannel', '#B63E42', 'rgba(32,36,42,0.58)', 'rgba(255,255,255,0.3)', 'rgba(24,24,28,0.45)', 18);
        drawTailoredArms(ctx, g, skin, fl, 'long', { rolled: true, cuffColor: '#9C3236' });
        drawTailoredTorso(ctx, g, '#BDBDC0', g.waistY + 20, { crewTrim: '#A4A4A8' });
        drawOpenOuterLayer(ctx, g, fl, g.waistY + 24, {
          baseHex: '#B63E42',
          gapW: 13,
          buttons: 3,
          buttonColor: '#362B2B',
          pockets: true,
        });
        break;
      }
      default:
        drawTailoredArms(ctx, g, skin, '#DEAE4D', 'short', { rolled: true, cuffColor: '#C99B3D' });
        drawTailoredTorso(ctx, g, '#DEAE4D', g.waistY + 18, { crewTrim: '#C99B3D' });
        break;
    }
  } else if (castId === 'mrGrant') {
    drawTailoredArms(ctx, g, skin, '#BDD1E6', 'long', { cuffColor: '#A9C0D8' });
    drawTailoredTorso(ctx, g, '#3E4D6B', g.waistY + 22, { vNeck: true });
    drawRibbedBand(ctx, -g.waistW - 6, g.waistY + 11, (g.waistW + 6) * 2, 11, '#313E57', 5.5);
    ctx.save();
    ctx.fillStyle = '#BDD1E6';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-17, g.shoulderY - 1);
    ctx.lineTo(0, g.chestY - 2);
    ctx.lineTo(17, g.shoulderY - 1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Burgundy silk tie w/ knot & specular sheen
    ctx.fillStyle = '#8C3C4C';
    ctx.beginPath();
    ctx.moveTo(-6, g.shoulderY + 12); ctx.lineTo(6, g.shoulderY + 12);
    ctx.lineTo(9, g.chestY - 8); ctx.lineTo(0, g.chestY + 8); ctx.lineTo(-9, g.chestY - 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(-6.5, g.shoulderY + 8, 13, 10, 3);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else if (castId === 'officer') {
    drawTailoredArms(ctx, g, skin, '#2C3A56', 'short', { rolled: true, cuffColor: '#212D44' });
    drawTailoredTorso(ctx, g, '#2C3A56', g.waistY + 14, { vNeck: true });
    ctx.save();
    ctx.fillStyle = '#2C3A56';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.1;
    // Shoulder epaulettes + shirt pockets + silver shield badge
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.roundRect(s === 1 ? g.shoulderW - 22 : -g.shoulderW + 4, g.shoulderY + 2, 18, 7, 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.roundRect(s === 1 ? 10 : -28, g.chestY - 2, 18, 22, 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.strokeStyle = INK;
    ctx.beginPath();
    ctx.moveTo(0, g.shoulderY + 18); ctx.lineTo(0, g.waistY + 14);
    ctx.stroke();
    // Silver police shield badge
    ctx.fillStyle = '#CFD6DE';
    ctx.beginPath();
    ctx.moveTo(12, g.chestY - 14);
    ctx.lineTo(28, g.chestY - 14);
    ctx.lineTo(27, g.chestY + 2);
    ctx.lineTo(20, g.chestY + 10);
    ctx.lineTo(13, g.chestY + 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else if (castId === 'realLaura') {
    drawTailoredArms(ctx, g, skin, '#C1A4D4', 'long', { cuffColor: '#AD8EC2' });
    drawTailoredTorso(ctx, g, '#F8F8FA', g.waistY + 18, { crewTrim: '#EAEAF0' });
    drawOpenOuterLayer(ctx, g, '#C1A4D4', g.waistY + 26, {
      baseHex: '#C1A4D4',
      gapW: 11,
      ribbed: true,
      buttons: 5,
      buttonColor: '#EBDFF3',
      pockets: true,
    });
  }
}
