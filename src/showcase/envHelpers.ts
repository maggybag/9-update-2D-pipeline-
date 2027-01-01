import { INK } from './castRig';

export const ENV_W = 1280;
export const ENV_H = 720;

export function rRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill?: string | CanvasGradient,
  stroke = true,
  lw = 3.4
) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = lw;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
  ctx.restore();
}

export function poly(
  ctx: CanvasRenderingContext2D,
  pts: [number, number][],
  fill?: string | CanvasGradient,
  stroke = true,
  lw = 3.4
) {
  if (pts.length < 3) return;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = lw;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
  ctx.restore();
}

export function line(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color = INK,
  lw = 3.0
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

export function circle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  fill: string | CanvasGradient,
  stroke = true,
  lw = 3.0
) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
  ctx.restore();
}

export function drawSunbeam(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  x3: number,
  y3: number,
  x4: number,
  y4: number,
  rgb = '255, 244, 186',
  alpha = 0.28
) {
  ctx.save();
  const g = ctx.createLinearGradient(x1, y1, (x3 + x4) * 0.5, (y3 + y4) * 0.5);
  g.addColorStop(0, `rgba(${rgb}, ${alpha})`);
  g.addColorStop(0.65, `rgba(${rgb}, ${alpha * 0.35})`);
  g.addColorStop(1, `rgba(${rgb}, 0)`);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.lineTo(x4, y4);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// ── REAL Staggered Running-Bond Brick Masonry Texture ────────────────────────
export function drawBrickWall(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  mortarCol: string,
  shades: string[],
  bw = 44,
  bh = 19,
  outerStroke = true
) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = mortarCol;
  ctx.fillRect(x, y, w, h);

  const gap = 2.6;
  let row = 0;
  for (let by = y; by < y + h + bh; by += bh) {
    const offset = row % 2 === 0 ? 0 : Math.floor(bw * 0.5);
    let colIdx = 0;
    for (let bx = x - offset; bx < x + w + bw; bx += bw) {
      const hash = Math.abs(Math.sin(row * 12.9898 + colIdx * 78.233) * 43758.5453);
      ctx.fillStyle = shades[Math.floor(hash) % shades.length];
      ctx.beginPath();
      ctx.roundRect(bx + gap * 0.5, by + gap * 0.5, bw - gap, bh - gap, 1.5);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      ctx.fillRect(bx + gap * 0.5 + 1, by + gap * 0.5 + 1, bw - gap - 2, 2.5);
      ctx.fillStyle = 'rgba(17,17,17,0.14)';
      ctx.fillRect(bx + gap * 0.5 + 1, by + bh - gap * 0.5 - 2.5, bw - gap - 2, 2);
      colIdx++;
    }
    row++;
  }

  const shadeG = ctx.createLinearGradient(0, y, 0, y + h);
  shadeG.addColorStop(0, 'rgba(255,248,236,0.10)');
  shadeG.addColorStop(0.65, 'rgba(0,0,0,0)');
  shadeG.addColorStop(1, 'rgba(20,10,16,0.16)');
  ctx.fillStyle = shadeG;
  ctx.fillRect(x, y, w, h);
  ctx.restore();

  if (outerStroke) {
    ctx.save();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.8;
    ctx.strokeRect(x, y, w, h);
    ctx.restore();
  }
}

// ── Brick texture clipped to any polygon (for perspective school walls!) ────
export function drawBrickPoly(
  ctx: CanvasRenderingContext2D,
  pts: [number, number][],
  mortarCol: string,
  shades: string[],
  bw = 42,
  bh = 18
) {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  pts.forEach(([px, py]) => {
    minX = Math.min(minX, px);
    maxX = Math.max(maxX, px);
    minY = Math.min(minY, py);
    maxY = Math.max(maxY, py);
  });
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  ctx.clip();
  drawBrickWall(ctx, minX - 4, minY - 4, maxX - minX + 8, maxY - minY + 8, mortarCol, shades, bw, bh, false);
  ctx.restore();
  poly(ctx, pts, undefined, true, 3.8);
}

// ── REAL Beveled Subway Ceramic Tile Wall ────────────────────────────────────
export function drawSubwayTileWall(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  groutCol: string,
  tileShades: string[],
  tw = 62,
  th = 28
) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = groutCol;
  ctx.fillRect(x, y, w, h);

  let row = 0;
  for (let ty = y; ty < y + h + th; ty += th) {
    const off = row % 2 === 0 ? 0 : Math.floor(tw * 0.5);
    let col = 0;
    for (let tx = x - off; tx < x + w + tw; tx += tw) {
      ctx.fillStyle = tileShades[(row * 5 + col * 3) % tileShades.length];
      ctx.fillRect(tx + 1.5, ty + 1.5, tw - 3, th - 3);
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.fillRect(tx + 2.5, ty + 2.5, tw - 5, 2.8);
      col++;
    }
    row++;
  }
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, 'rgba(255,255,255,0.14)');
  g.addColorStop(0.5, 'rgba(255,255,255,0)');
  g.addColorStop(1, 'rgba(40,60,70,0.08)');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  ctx.restore();
}

// ── Crisp Square/Grid Tile Wall (like the cozy pastel kitchen reference!) ───
export function drawGridTileWall(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  groutCol: string,
  tileCol: string,
  altCol: string,
  size = 42
) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = tileCol;
  ctx.fillRect(x, y, w, h);
  for (let ty = y; ty < y + h; ty += size) {
    for (let tx = x; tx < x + w; tx += size) {
      if ((Math.round((tx - x) / size) + Math.round((ty - y) / size)) % 2 === 1) {
        ctx.fillStyle = altCol;
        ctx.fillRect(tx, ty, size, size);
      }
      ctx.strokeStyle = groutCol;
      ctx.lineWidth = 2;
      ctx.strokeRect(tx, ty, size, size);
      ctx.fillStyle = 'rgba(255,255,255,0.38)';
      ctx.fillRect(tx + 3, ty + 3, size - 6, 3);
    }
  }
  ctx.restore();
}

// ── Fluffy Black-Outlined Clouds ─────────────────────────────────────────────
export function drawCloud(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  s = 1,
  fill = '#FFFFFF',
  alpha = 1
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.globalAlpha = alpha;
  const puffs = [
    [-38, 10, 24],
    [0, -10, 34],
    [36, -2, 28],
    [64, 12, 20],
    [-12, 16, 22],
    [24, 16, 26],
  ];
  ctx.fillStyle = INK;
  puffs.forEach(([px, py, pr]) => {
    ctx.beginPath();
    ctx.arc(px, py, pr + 3.6, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = fill;
  puffs.forEach(([px, py, pr]) => {
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = 'rgba(210, 225, 255, 0.36)';
  ctx.beginPath();
  ctx.ellipse(14, 18, 56, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// ── Detailed Multi-Layer Tree with Bark & Scalloped Canopy ───────────────────
export function drawDetailedTree(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  scale = 1,
  baseCol = '#58B665',
  hiCol = '#8DE082',
  shadeCol = '#3A8E4A',
  trunkCol = '#8C5B3E'
) {
  ctx.save();
  ctx.translate(x, groundY);
  ctx.scale(scale, scale);

  ctx.fillStyle = trunkCol;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.6;
  ctx.beginPath();
  ctx.moveTo(-22, 0);
  ctx.quadraticCurveTo(-13, -44, -12, -138);
  ctx.lineTo(12, -138);
  ctx.quadraticCurveTo(13, -44, 22, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  line(ctx, -4, -20, -3, -98, '#5E3824', 2.4);
  line(ctx, 6, -34, 5, -74, '#5E3824', 2.0);

  const puffs = [
    [-46, -142, 42],
    [48, -140, 42],
    [-26, -184, 48],
    [28, -180, 46],
    [0, -162, 56],
    [0, -210, 42],
  ];
  ctx.fillStyle = INK;
  puffs.forEach(([px, py, pr]) => {
    ctx.beginPath();
    ctx.arc(px, py, pr + 3.8, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = shadeCol;
  puffs.forEach(([px, py, pr]) => {
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = baseCol;
  puffs.forEach(([px, py, pr]) => {
    ctx.beginPath();
    ctx.arc(px - 2, py - 8, pr * 0.88, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = hiCol;
  [
    [-16, -212, 24],
    [-34, -172, 18],
    [16, -196, 18],
  ].forEach(([px, py, pr]) => {
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}

export function drawBushCluster(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h = 46,
  flowers = false,
  dusk = false
) {
  ctx.save();
  const count = Math.max(2, Math.floor(w / 42));
  const shadeC = dusk ? '#27594A' : '#3C8E4B';
  const baseC = dusk ? '#357462' : '#58B665';
  const hiC = dusk ? '#4E9680' : '#8ADF80';
  const puffs: [number, number, number][] = [];
  for (let i = 0; i < count; i++) {
    const px = x + 22 + (i / Math.max(1, count - 1)) * Math.max(0, w - 44);
    const pr = h * (0.52 + (i % 2) * 0.16);
    puffs.push([px, y - pr * 0.55, pr]);
  }
  ctx.fillStyle = INK;
  puffs.forEach(([px, py, pr]) => {
    ctx.beginPath();
    ctx.arc(px, py, pr + 3.6, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = shadeC;
  puffs.forEach(([px, py, pr]) => {
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = baseC;
  puffs.forEach(([px, py, pr]) => {
    ctx.beginPath();
    ctx.arc(px - 2, py - 5, pr * 0.85, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = hiC;
  puffs.forEach(([px, py, pr]) => {
    ctx.beginPath();
    ctx.arc(px - 6, py - pr * 0.36, pr * 0.34, 0, Math.PI * 2);
    ctx.fill();
  });
  if (flowers) {
    const fCols = ['#FF85A2', '#FFE066', '#FF9EC2', '#FFFFFF', '#FF6B8A'];
    for (let i = 0; i < count * 2; i++) {
      const fx = x + 16 + ((i * 29) % Math.max(20, w - 30));
      const fy = y - 14 - (i % 3) * 12;
      circle(ctx, fx, fy, 6.2, fCols[i % fCols.length], true, 2.0);
      circle(ctx, fx, fy, 2.2, '#FFB830', false);
    }
  }
  ctx.restore();
}

export function drawFlowerBed(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  dusk = false
) {
  drawBushCluster(ctx, x, y, w, 40, true, dusk);
}

export function drawPottedPlant(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  potCol = '#D98562'
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const leafAngs = [-1.15, -0.7, -0.25, 0.25, 0.7, 1.15];
  leafAngs.forEach((ang, i) => {
    ctx.save();
    ctx.translate(0, -48);
    ctx.rotate(ang);
    ctx.fillStyle = i % 2 === 0 ? '#49AA5D' : '#6FD17D';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-18, -26, 0, -64 + (i % 2) * 12);
    ctx.quadraticCurveTo(18, -26, 0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    line(ctx, 0, -4, 0, -44 + (i % 2) * 8, '#2C753B', 2);
    ctx.restore();
  });
  ctx.fillStyle = potCol;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(-26, -42);
  ctx.lineTo(26, -42);
  ctx.lineTo(19, 0);
  ctx.lineTo(-19, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  rRect(ctx, -31, -54, 62, 14, 5, potCol, true, 3.4);
  ctx.restore();
}

// ── Trailing hanging ivy vine (for cozy kitchen shelves & rooms!) ──────────
export function drawTrailingIvy(ctx: CanvasRenderingContext2D, x: number, y: number, len = 100) {
  ctx.save();
  line(ctx, x, y, x + 8, y + len * 0.5, '#2E703B', 3);
  line(ctx, x + 8, y + len * 0.5, x - 4, y + len, '#2E703B', 3);
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    const lx = x + Math.sin(t * Math.PI * 2) * 8 + (i % 2 === 0 ? -12 : 12);
    const ly = y + t * len;
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(i % 2 === 0 ? -0.55 : 0.55);
    ctx.fillStyle = i % 2 === 0 ? '#50B362' : '#7DD682';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(0, 0, 12, 7.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

// ── Glossy Architectural Window helper ───────────────────────────────────────
export function drawGlossWindow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  skyA: string,
  skyB: string,
  frameCol = '#FFFFFF',
  glow = false
) {
  ctx.save();
  ctx.fillStyle = 'rgba(17,17,17,0.16)';
  ctx.beginPath();
  ctx.roundRect(x + 4, y + 6, w, h, 6);
  ctx.fill();

  rRect(ctx, x, y, w, h, 6, frameCol, true, 3.6);
  const gx = x + 7;
  const gy = y + 7;
  const gw = w - 14;
  const gh = h - 14;
  const gg = ctx.createLinearGradient(gx, gy, gx, gy + gh);
  gg.addColorStop(0, skyA);
  gg.addColorStop(1, skyB);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(gx, gy, gw, gh, 3);
  ctx.clip();
  ctx.fillStyle = gg;
  ctx.fillRect(gx, gy, gw, gh);
  ctx.fillStyle = glow ? 'rgba(255,255,230,0.38)' : 'rgba(255,255,255,0.44)';
  ctx.beginPath();
  ctx.moveTo(gx - 10, gy + gh * 0.6);
  ctx.lineTo(gx + gw * 0.52, gy - 10);
  ctx.lineTo(gx + gw * 0.68, gy - 10);
  ctx.lineTo(gx - 10, gy + gh * 0.78);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(gx + gw * 0.25, gy + gh + 10);
  ctx.lineTo(gx + gw * 0.92, gy - 10);
  ctx.lineTo(gx + gw * 1.0, gy - 10);
  ctx.lineTo(gx + gw * 0.34, gy + gh + 10);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  line(ctx, x + w * 0.5, gy, x + w * 0.5, gy + gh, frameCol, 6);
  line(ctx, gx, y + h * 0.5, gx + gw, y + h * 0.5, frameCol, 6);
  line(ctx, x + w * 0.5, gy, x + w * 0.5, gy + gh, INK, 2.2);
  line(ctx, gx, y + h * 0.5, gx + gw, y + h * 0.5, INK, 2.2);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.strokeRect(gx, gy, gw, gh);
  rRect(ctx, x - 7, y + h - 4, w + 14, 13, 4, frameCol, true, 3.4);
  ctx.restore();
}

// ── Crisp Chain-Link Fence ───────────────────────────────────────────────────
export function drawChainLinkFence(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  gap = 18
) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.strokeStyle = 'rgba(28, 34, 42, 0.55)';
  ctx.lineWidth = 1.6;
  for (let i = -h; i < w + h; i += gap) {
    ctx.beginPath();
    ctx.moveTo(x + i, y);
    ctx.lineTo(x + i + h, y + h);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + i + h, y);
    ctx.lineTo(x + i, y + h);
    ctx.stroke();
  }
  ctx.restore();
  // Top & bottom metal rails + posts
  rRect(ctx, x, y - 4, w, 9, 4, '#AEB6C2', true, 3.0);
  rRect(ctx, x, y + h - 4, w, 8, 3, '#9AA3B0', true, 2.8);
  const step = Math.max(120, Math.min(220, w));
  for (let px = x; px <= x + w + 2; px += step) {
    rRect(ctx, px - 6, y - 10, 12, h + 18, 4, '#B9C1CC', true, 3.0);
    circle(ctx, px, y - 10, 8, '#C8D0DC', true, 2.6);
  }
}

// ── Iconic Yellow SCHOOL BUS (Rear 3/4 view matching Ref 2 & Ref 5!) ─────────
export function drawSchoolBus(ctx: CanvasRenderingContext2D, x: number, y: number, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // Contact shadow
  ctx.fillStyle = 'rgba(17,17,17,0.32)';
  ctx.beginPath();
  ctx.ellipse(0, 82, 92, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  // Rear tires
  rRect(ctx, -78, 46, 28, 40, 8, '#262930', true, 3.6);
  rRect(ctx, 50, 46, 28, 40, 8, '#262930', true, 3.6);
  // Main rounded yellow bus body
  rRect(ctx, -82, -78, 164, 134, 24, '#F7BD2C', true, 4.0);
  // Roof highlight
  ctx.fillStyle = '#FFE074';
  ctx.beginPath();
  ctx.roundRect(-70, -73, 140, 26, 14);
  ctx.fill();
  // Black rub-rails
  rRect(ctx, -82, -2, 164, 7, 0, '#2B2F38', true, 2.2);
  rRect(ctx, -82, 22, 164, 7, 0, '#2B2F38', true, 2.2);
  // Header banner
  ctx.fillStyle = INK;
  ctx.font = '900 13px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SCHOOL BUS', 0, -52);
  // Flashing warning lights
  circle(ctx, -56, -56, 7, '#FF4D4D', true, 2.4);
  circle(ctx, -40, -56, 7, '#FF9E2C', true, 2.4);
  circle(ctx, 40, -56, 7, '#FF9E2C', true, 2.4);
  circle(ctx, 56, -56, 7, '#FF4D4D', true, 2.4);
  // Back windows + emergency door
  rRect(ctx, -26, -42, 52, 82, 6, '#E8AD1E', true, 3.2);
  rRect(ctx, -18, -34, 36, 32, 4, '#A9D6EC', true, 2.6);
  rRect(ctx, -18, 4, 36, 26, 4, '#A9D6EC', true, 2.6);
  rRect(ctx, -68, -42, 34, 36, 5, '#A9D6EC', true, 2.8);
  rRect(ctx, 34, -42, 34, 36, 5, '#A9D6EC', true, 2.8);
  // Brake & signal lights
  circle(ctx, -64, 10, 6.5, '#FF3E3E', true, 2.2);
  circle(ctx, -46, 10, 5.5, '#FF9E2C', true, 2.0);
  circle(ctx, 46, 10, 5.5, '#FF9E2C', true, 2.0);
  circle(ctx, 64, 10, 6.5, '#FF3E3E', true, 2.2);
  // Steel rear bumper + license plate
  rRect(ctx, -86, 44, 172, 16, 4, '#2E333E', true, 3.4);
  rRect(ctx, -20, 46, 40, 14, 3, '#E8EEF5', true, 2.0);
  ctx.restore();
}

// ── Sleek Detailed Sedan & Police Cruiser ────────────────────────────────────
export function drawDetailedSedan(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  bodyCol: string,
  scale = 1,
  flip = false,
  police = false,
  glint = 0
) {
  ctx.save();
  ctx.translate(x, y);
  if (flip) ctx.scale(-scale, scale);
  else ctx.scale(scale, scale);

  ctx.fillStyle = 'rgba(17,17,17,0.28)';
  ctx.beginPath();
  ctx.ellipse(0, 32, 166, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  if (police) {
    rRect(ctx, -28, -86, 56, 14, 5, '#252A34', true, 3.2);
    rRect(ctx, -26, -84, 24, 10, 3, '#FF3B4E', true, 2.2);
    rRect(ctx, 2, -84, 24, 10, 3, '#3B82FF', true, 2.2);
    const rg = ctx.createRadialGradient(-14, -79, 4, -14, -79, 72);
    rg.addColorStop(0, `rgba(255,59,78,${0.34 + glint * 0.35})`);
    rg.addColorStop(1, 'rgba(255,59,78,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(-100, -160, 170, 160);
    const bg = ctx.createRadialGradient(14, -79, 4, 14, -79, 72);
    bg.addColorStop(0, `rgba(59,130,255,${0.69 - glint * 0.35})`);
    bg.addColorStop(1, 'rgba(59,130,255,0)');
    ctx.fillStyle = bg;
    ctx.fillRect(-50, -160, 170, 160);
  }

  ctx.fillStyle = bodyCol;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.0;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-102, -24);
  ctx.quadraticCurveTo(-76, -74, -28, -74);
  ctx.lineTo(44, -74);
  ctx.quadraticCurveTo(88, -74, 108, -24);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  const winG = ctx.createLinearGradient(0, -68, 0, -24);
  winG.addColorStop(0, '#A5DCFF');
  winG.addColorStop(1, '#3D6C8A');
  ctx.fillStyle = winG;
  ctx.beginPath();
  ctx.moveTo(-88, -28);
  ctx.quadraticCurveTo(-66, -64, -24, -64);
  ctx.lineTo(-4, -64);
  ctx.lineTo(-4, -28);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(6, -64);
  ctx.lineTo(42, -64);
  ctx.quadraticCurveTo(76, -64, 92, -28);
  ctx.lineTo(6, -28);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.beginPath();
  ctx.moveTo(-54, -28);
  ctx.lineTo(-32, -64);
  ctx.lineTo(-20, -64);
  ctx.lineTo(-42, -28);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = bodyCol;
  ctx.beginPath();
  ctx.moveTo(-162, 16);
  ctx.quadraticCurveTo(-164, -18, -138, -24);
  ctx.lineTo(118, -24);
  ctx.quadraticCurveTo(156, -20, 162, 8);
  ctx.lineTo(162, 24);
  ctx.lineTo(-162, 24);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (police) {
    rRect(ctx, -46, -22, 88, 44, 4, '#FFFFFF', true, 2.8);
    circle(ctx, -2, 0, 11, '#FFD84D', true, 2.0);
  }
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.fillRect(-132, -16, 260, 8);
  line(ctx, 2, -22, 2, 22, INK, 2.6);
  rRect(ctx, -30, -10, 18, 5, 2, '#E2E8F0', true, 1.8);
  rRect(ctx, 44, -10, 18, 5, 2, '#E2E8F0', true, 1.8);
  rRect(ctx, 76, -32, 18, 12, 5, bodyCol, true, 2.6);
  rRect(ctx, 138, -8, 22, 14, 5, '#FFF5B8', true, 2.6);
  rRect(ctx, -160, -8, 18, 14, 4, '#FF4D6D', true, 2.6);
  rRect(ctx, -166, 14, 24, 12, 4, '#2A2F3A', true, 2.6);
  rRect(ctx, 142, 14, 24, 12, 4, '#2A2F3A', true, 2.6);

  for (const wx of [-96, 98]) {
    circle(ctx, wx, 24, 29, '#23262E', true, 4.0);
    circle(ctx, wx, 24, 17, '#DDE4ED', true, 2.8);
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5;
      line(ctx, wx, 24, wx + Math.cos(a) * 15, 24 + Math.sin(a) * 15, '#5E6878', 2.8);
    }
    circle(ctx, wx, 24, 5.5, '#7A8596', true, 2.0);
  }
  ctx.restore();
}

// ── Chunky Compact SUV (matching Ref 5 parked cars!) ─────────────────────────
export function drawSuv(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  bodyCol: string,
  scale = 1,
  flip = false
) {
  ctx.save();
  ctx.translate(x, y);
  if (flip) ctx.scale(-scale, scale);
  else ctx.scale(scale, scale);
  ctx.fillStyle = 'rgba(17,17,17,0.28)';
  ctx.beginPath();
  ctx.ellipse(0, 34, 150, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  // Cabin
  ctx.fillStyle = bodyCol;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.0;
  ctx.beginPath();
  ctx.moveTo(-124, -22);
  ctx.lineTo(-104, -84);
  ctx.quadraticCurveTo(-96, -92, -80, -92);
  ctx.lineTo(42, -92);
  ctx.quadraticCurveTo(68, -92, 92, -22);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Roof rack
  line(ctx, -90, -96, 40, -96, '#2A2F3A', 5);
  // Windows
  const wg = ctx.createLinearGradient(0, -86, 0, -24);
  wg.addColorStop(0, '#A5DCFF');
  wg.addColorStop(1, '#3D6C8A');
  rRect(ctx, -102, -80, 48, 52, 6, wg, true, 3.0);
  rRect(ctx, -46, -80, 56, 52, 6, wg, true, 3.0);
  rRect(ctx, 18, -80, 56, 52, 6, wg, true, 3.0);
  // Lower body
  rRect(ctx, -144, -26, 288, 54, 16, bodyCol, true, 4.0);
  ctx.fillStyle = 'rgba(255,255,255,0.2)';
  ctx.fillRect(-130, -18, 256, 8);
  rRect(ctx, -144, -8, 22, 20, 4, '#FF4D6D', true, 2.6);
  rRect(ctx, 122, -8, 22, 16, 4, '#FFF5B8', true, 2.6);
  rRect(ctx, -148, 18, 28, 12, 4, '#2A2F3A', true, 2.6);
  rRect(ctx, 120, 18, 28, 12, 4, '#2A2F3A', true, 2.6);
  for (const wx of [-88, 88]) {
    circle(ctx, wx, 28, 29, '#23262E', true, 4.0);
    circle(ctx, wx, 28, 17, '#DDE4ED', true, 2.8);
    circle(ctx, wx, 28, 6, '#7A8596', true, 2.0);
  }
  ctx.restore();
}
