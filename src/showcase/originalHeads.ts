import { ShowcaseExpr } from './wardrobeMap';

// Verbatim constants & SVG paths from the user's 6 Calm Tricks video (src/video/characters.ts)
export const ORIG_INK = '#111111';
export const ORIG_SKIN = '#f2c2a2';
export const ORIG_K = 500 / 591;

const HEAD_PATH = 'M133 165q0 82 67 85q67-3 67-85q0-75-67-75t-67 75';
const MOMO_BACK_HAIR =
  'M128 170C100 260 125 285 103 330c25 5 18 30 2 50c35 12 40-12 55-5h85c20 15 45 20 55-2c-30-18 0-40-10-60c-20-35 8-65-18-140z';
const MOMO_BANGS =
  'M127 180C115 100 160 72 200 74s88 25 74 112q-18-25-20-55q-20 22-40 22q8-18 6-35q-30 45-77 52q4-12 2-22q-10 12-18 32';
const MOMO_SIDES =
  'M130 160q-12 50 8 75t-8 60q28-18 18-52t-10-83M270 160q12 50-8 75t8 60q-28-18-18-52t10-83';
const MOMO_BOWS =
  'M131 137l-24-13v27zm0 0l20-16 3 24zM128 140l-20 100 12-6 6 12 8-103M269 137l24-13v27zm0 0l-20-16-3 24zM272 140l20 100-12-6-6 12-8-103';

const TORI_BANGS =
  'M130 185C118 115 155 92 200 92s82 23 70 93q-12-22-16-50q-18 8-30-8q-4 16-18 20q2-12-2-20q-14 24-34 26q2-10-1-15q-18 16-27 17q-10 8-12 30';

const MOM_BACK_HAIR =
  'M200 80C125 80 120 150 122 215q0 55-15 80q45 18 75-10h36q30 28 75 10q-15-25-15-80c2-65-3-135-78-135';
const MOM_BANGS =
  'M128 190C112 105 155 80 200 80s90 25 72 110q-10-35-28-58q-6-18-22-32q-20 40-65 52q-20 12-29 38';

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

function shine(ctx: CanvasRenderingContext2D, d: string) {
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,.28)';
  ctx.lineWidth *= 2;
  P(ctx, d);
  ctx.restore();
}

// Map showcase expressions directly to the 6 Calm Tricks video expressions
function mapExpr(expr: ShowcaseExpr): { e: string; crying: boolean } {
  if (expr === 'crying') return { e: 'worried', crying: true };
  if (expr === 'stern') return { e: 'firm', crying: false };
  return { e: expr, crying: false };
}

// Verbatim face() from src/video/characters.ts (lines 699–1410)
function origFace(
  ctx: CanvasRenderingContext2D,
  expr: ShowcaseExpr,
  blinkRaw: number,
  mouthOpen: number,
  iris: string,
  lashes: boolean,
  rawLookX = 0,
  lookY = 0
) {
  const { e, crying } = mapExpr(expr);
  const blink = Math.min(1, Math.max(0, blinkRaw));
  const faceShiftX = rawLookX * 5.8;
  const hasGazeTarget = Math.abs(rawLookX) > 0.08;
  const eyeGazeDir = (e === 'sideeye' || e === 'smirk') && !hasGazeTarget ? 1 : rawLookX;

  ctx.save();
  ctx.translate(faceShiftX, lookY * 2.2);

  // Soft rosy cheeks (exact gradient & placement)
  const extraRosy = e === 'laugh' || crying;
  [151, 249].forEach((cx) => {
    const cg = ctx.createRadialGradient(cx, 210, 2, cx, 210, extraRosy ? 20 : 15);
    if (extraRosy) {
      cg.addColorStop(0, 'rgba(255, 118, 152, 0.62)');
      cg.addColorStop(1, 'rgba(255, 118, 152, 0)');
    } else {
      cg.addColorStop(0, 'rgba(244, 142, 148, 0.48)');
      cg.addColorStop(1, 'rgba(244, 142, 148, 0)');
    }
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.ellipse(cx, 210, extraRosy ? 21 : 16, extraRosy ? 12.5 : 9.5, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  // Exact Ava-style glossy eyes & fanned eyelashes from 6 Calm Tricks video
  const m = Math.min(1, Math.max(0, mouthOpen));
  (
    [
      [170, -1],
      [230, 1],
    ] as const
  ).forEach(([x, s]) => {
    ctx.save();
    if (e === 'laugh') {
      ctx.save();
      ctx.strokeStyle = ORIG_INK;
      ctx.lineWidth = Math.max(3.6, ctx.lineWidth * 1.45);
      ctx.lineCap = 'round';
      P(ctx, `M${x - 18} 191Q${x} 168 ${x + 18} 191`);
      if (lashes) {
        ctx.lineWidth = Math.max(2.6, ctx.lineWidth * 0.72);
        P(ctx, `M${x + s * 17} 187l${s * 6} -6`);
      }
      ctx.restore();
      ctx.restore();
      return;
    }

    if (blink > 0.85) {
      ctx.save();
      ctx.strokeStyle = ORIG_INK;
      ctx.lineWidth = Math.max(3.2, ctx.lineWidth * 1.25);
      ctx.lineCap = 'round';
      P(ctx, `M${x - 18} 187Q${x} 200 ${x + 18} 187`);
      ctx.restore();
      ctx.restore();
      return;
    }

    const irisR = e === 'shock' ? 9.5 : 12.2;
    const eyeRy = e === 'shock' ? 19.5 : 18.2;
    ctx.save();
    ctx.translate(x, 187);
    ctx.scale(1, Math.max(0.08, 1 - blink));
    ctx.translate(-x, -187);

    ctx.save();
    if (e === 'tired' || e === 'worried') {
      ctx.beginPath();
      ctx.rect(x - 22, 182, 44, 28);
      ctx.clip();
    } else if (e === 'smirk') {
      ctx.beginPath();
      ctx.rect(x - 22, 180.5, 44, 28);
      ctx.clip();
    } else if (e === 'sideeye' || e === 'firm') {
      ctx.beginPath();
      ctx.rect(x - 22, 180, 44, 29);
      ctx.clip();
    }
    E(ctx, x, 186, 18.2, eyeRy, '#FFFFFF', true);
    ctx.clip();

    const glanceX =
      e === 'sideeye'
        ? eyeGazeDir * 6.5
        : e === 'smirk'
          ? hasGazeTarget
            ? eyeGazeDir * 5.2
            : 3.2
          : hasGazeTarget
            ? eyeGazeDir * 5.2
            : -s * 0.6;
    const glanceY = (e === 'sideeye' ? 189 : 187) + lookY * 3.0;
    E(ctx, x + glanceX, glanceY, irisR, irisR, iris);
    E(ctx, x + glanceX, glanceY - 1.5, irisR * 0.62, irisR * 0.62, '#22161E');
    E(ctx, x + glanceX + (rawLookX < 0 ? 3.2 : -3.4), glanceY - 4.4, 4.4, 4.2, '#FFFFFF');
    E(ctx, x + glanceX + (rawLookX < 0 ? -3.4 : 3.6), glanceY + 4.4, 2.2, 2.2, '#FFFFFF');
    ctx.restore();

    // Eyelid outlines + fanned eyelashes
    if (e === 'smirk') {
      ctx.save();
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = Math.max(4.4, ctx.lineWidth * 1.65);
      ctx.lineCap = 'round';
      P(ctx, `M${x - 20} 181Q${x} 177 ${x + 20} 181`);
      if (lashes) {
        ctx.lineWidth = Math.max(2.9, ctx.lineWidth * 0.7);
        P(ctx, `M${x + s * 19} 180l${s * 8} -5M${x + s * 16} 179l${s * 6} -7.5`);
      }
      ctx.restore();
    } else if (e === 'sideeye' || e === 'firm') {
      ctx.save();
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = Math.max(4.4, ctx.lineWidth * 1.65);
      ctx.lineCap = 'round';
      if (e === 'firm') {
        P(ctx, `M${x - 20} ${180 - s * 2}Q${x} 178 ${x + 20} ${180 + s * 2}`);
      } else {
        P(ctx, `M${x - 20} 181H${x + 20}`);
      }
      if (lashes) {
        ctx.lineWidth = Math.max(2.8, ctx.lineWidth * 0.68);
        P(ctx, `M${x + s * 19} 181l${s * 7.5} -4M${x + s * 17} 181l${s * 5.5} -8`);
      }
      ctx.restore();
    } else if (e === 'tired' || e === 'worried') {
      ctx.save();
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = Math.max(4.0, ctx.lineWidth * 1.45);
      ctx.lineCap = 'round';
      P(ctx, `M${x - 19} ${183 + s * -1.8}Q${x} 179 ${x + 19} ${183 + s * 1.8}`);
      if (lashes) {
        ctx.lineWidth = Math.max(2.6, ctx.lineWidth * 0.68);
        P(ctx, `M${x + s * 18} 183l${s * 6.5} -2`);
      }
      ctx.restore();
    } else {
      ctx.save();
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = Math.max(4.2, ctx.lineWidth * 1.6);
      ctx.lineCap = 'round';
      P(ctx, `M${x - 20} 177Q${x} 159 ${x + 20} 177`);
      if (lashes) {
        const len = 7.5;
        ctx.lineWidth = Math.max(2.5, ctx.lineWidth * 0.62);
        P(
          ctx,
          `M${x + s * 19} 175l${s * len} ${-len * 0.75}` +
            `M${x + s * 16} 171l${s * (len * 0.8)} ${-len * 0.95}` +
            `M${x + s * 20} 178l${s * (len * 0.72)} ${-len * 0.25}`
        );
      }
      ctx.restore();
    }

    // Subtle tear drop for crying state (while preserving exact original eye design!)
    if (crying) {
      ctx.save();
      ctx.fillStyle = 'rgba(135, 206, 238, 0.85)';
      ctx.strokeStyle = '#4B82A4';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x + s * 8, 202);
      ctx.quadraticCurveTo(x + s * 14, 214, x + s * 8, 218);
      ctx.quadraticCurveTo(x + s * 2, 214, x + s * 8, 202);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();
    ctx.restore();
  });

  if (e === 'tired') {
    ctx.save();
    ctx.strokeStyle = 'rgba(130, 82, 92, 0.55)';
    ctx.lineWidth = 2.0;
    P(ctx, 'M156 208q14 6 28 0M216 208q14 6 28 0');
    ctx.restore();
  }

  // Exact bold expressive eyebrows from src/video/characters.ts
  const browLift = (e === 'shock' ? -11 : e === 'laugh' ? -4.5 : 0) - m * 4.0;
  ctx.save();
  ctx.translate(0, browLift);
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 4.9;
  ctx.lineCap = 'round';
  if (e === 'tired' || e === 'worried') {
    P(ctx, 'M150 158q16-3 33-11M217 147q17 8 33 11');
  } else if (e === 'smirk') {
    if (eyeGazeDir >= 0) P(ctx, 'M150 156q17 2 33 1M217 150q16-14 33-1');
    else P(ctx, 'M150 149q17-14 33 1M217 157q16 1 33-2');
  } else if (e === 'firm') {
    P(ctx, 'M150 149q17 4 33 10M217 159q16-6 33-10');
  } else if (e === 'neutral') {
    P(ctx, 'M151 156q16-5 32-1M217 155q16-4 32 1');
  } else if (e === 'sideeye') {
    if (eyeGazeDir >= 0) P(ctx, 'M150 157q17 4 33 2M217 149q16-12 33-2');
    else P(ctx, 'M150 147q17-10 33 2M217 159q16 2 33-2');
  } else if (e === 'shock') {
    P(ctx, 'M150 156q17-15 33-2M217 154q16-13 33 2');
  } else if (e === 'laugh') {
    P(ctx, 'M151 154q17-12 32-2M217 152q15-10 32 2');
  } else {
    P(ctx, 'M151 156q16-9 32-1M217 155q16-8 32 1');
  }
  ctx.restore();

  // Exact cute tiny centered nose curve
  ctx.save();
  ctx.strokeStyle = 'rgba(130, 74, 68, 0.72)';
  ctx.lineWidth = 2.4;
  P(ctx, 'M198 205q2.5 3.5 5 0.5');
  ctx.restore();

  // Exact talking & closed mouths from src/video/characters.ts
  if (m > 0.08) {
    ctx.save();
    if (e === 'shock') {
      const rx = 9.5 + 4 * m;
      const ry = 7 + 12.5 * m;
      const my = 227 + 2 * m;
      ctx.beginPath();
      ctx.ellipse(200, my, rx, ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#6B1D35';
      ctx.fill();
      ctx.save();
      ctx.clip();
      if (m > 0.28) {
        ctx.fillStyle = '#F2869C';
        ctx.beginPath();
        ctx.ellipse(200, my + ry * 0.72, rx * 0.74, ry * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      ctx.strokeStyle = ORIG_INK;
      ctx.lineWidth = 2.6;
      ctx.stroke();
    } else if (e === 'sideeye' || e === 'smirk' || e === 'tired' || e === 'worried' || e === 'firm' || e === 'neutral') {
      const rx = 9.5 + 4.5 * m;
      const ry = 3.2 + 8.0 * m;
      const my = 228 + (e === 'worried' || e === 'tired' ? 1.5 : 0);
      ctx.translate(200, my);
      if (e === 'sideeye' || e === 'smirk') ctx.rotate(eyeGazeDir >= 0 ? -0.14 : 0.14);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#6B1D35';
      ctx.fill();
      ctx.save();
      ctx.clip();
      if (m > 0.25 && e !== 'worried') {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(-rx, -ry - 1, rx * 2, ry * 0.4 + 2);
      }
      ctx.restore();
      ctx.strokeStyle = ORIG_INK;
      ctx.lineWidth = 2.4;
      ctx.stroke();
    } else {
      const hw = 14 + 6.5 * m;
      const dh = 6 + 15 * m;
      const topY = 220 + (1 - m) * 2.5;
      ctx.beginPath();
      ctx.moveTo(200 - hw, topY);
      ctx.quadraticCurveTo(200, topY + 2.5, 200 + hw, topY);
      ctx.quadraticCurveTo(200 + hw * 0.9, topY + dh * 1.18, 200, topY + dh * 1.18);
      ctx.quadraticCurveTo(200 - hw * 0.9, topY + dh * 1.18, 200 - hw, topY);
      ctx.closePath();
      ctx.fillStyle = '#6B1D35';
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(200 - hw - 1, topY - 1, hw * 2 + 2, 5.2 + m * 2.8);
      if (m > 0.22) {
        ctx.fillStyle = '#F2869C';
        ctx.beginPath();
        ctx.ellipse(200, topY + dh * 1.05, hw * 0.65, dh * 0.56, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      ctx.strokeStyle = ORIG_INK;
      ctx.lineWidth = 2.6;
      ctx.stroke();
    }
    ctx.restore();
  } else if (e === 'laugh') {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(180, 219);
    ctx.quadraticCurveTo(200, 223, 220, 219);
    ctx.quadraticCurveTo(216, 240, 200, 240);
    ctx.quadraticCurveTo(184, 240, 180, 219);
    ctx.closePath();
    ctx.fillStyle = '#6B1D35';
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(178, 218, 44, 7.5);
    ctx.fillStyle = '#F2869C';
    ctx.beginPath();
    ctx.ellipse(200, 239, 13, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = ORIG_INK;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();
  } else if (e === 'shock') {
    E(ctx, 200, 228, 9, 11.5, '#6B1D35', true);
  } else if (e === 'smirk') {
    if (eyeGazeDir >= 0) P(ctx, 'M189 228q13 3.2 25-7.2');
    else P(ctx, 'M186 220.8q12 10.4 25 7.2');
  } else if (e === 'tired' || e === 'worried') {
    P(ctx, 'M189 231q11-7 22 0');
  } else if (e === 'firm') {
    P(ctx, 'M188 228q12-2 24 0');
  } else if (e === 'neutral') {
    P(ctx, 'M189 227q11 2.2 22 0');
  } else if (e === 'sideeye') {
    if (eyeGazeDir >= 0) P(ctx, 'M189 229q12 2 23-5');
    else P(ctx, 'M188 224q11 7 23 5');
  } else {
    P(ctx, 'M188 224q12 8.5 24 0', null);
  }

  ctx.restore();
}

// Helper to align original (200, 250 chin) head onto our rig neckTopY
function withOrigHeadSpace(
  ctx: CanvasRenderingContext2D,
  neckTopY: number,
  headScale: number,
  fn: () => void
) {
  ctx.save();
  ctx.translate(0, neckTopY + 12);
  ctx.scale(ORIG_K * headScale, ORIG_K * headScale);
  ctx.translate(-200, -250);
  ctx.strokeStyle = ORIG_INK;
  ctx.lineWidth = 4.2;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  fn();
  ctx.restore();
}

export function drawOriginalBackHair(
  ctx: CanvasRenderingContext2D,
  castId: 'momo' | 'tori' | 'mom',
  neckTopY: number
) {
  if (castId === 'momo') {
    withOrigHeadSpace(ctx, neckTopY, 1.0, () => {
      P(ctx, MOMO_BACK_HAIR, '#3a231f');
    });
  } else if (castId === 'tori') {
    withOrigHeadSpace(ctx, neckTopY, 1.0, () => {
      E(ctx, 200, 98, 30, 26, '#8a4b2d', true);
    });
  } else if (castId === 'mom') {
    withOrigHeadSpace(ctx, neckTopY, 0.92, () => {
      P(ctx, MOM_BACK_HAIR, '#33201d');
    });
  }
}

export function drawOriginalHeadAndFace(
  ctx: CanvasRenderingContext2D,
  castId: 'momo' | 'tori' | 'mom',
  neckTopY: number,
  expr: ShowcaseExpr,
  blink: number,
  mouthOpen: number,
  lookX = 0,
  lookY = 0
) {
  if (castId === 'momo') {
    withOrigHeadSpace(ctx, neckTopY, 1.0, () => {
      P(ctx, HEAD_PATH, ORIG_SKIN);
      origFace(ctx, expr, blink, mouthOpen, '#6f8580', true, lookX, lookY);
      P(ctx, MOMO_BANGS, '#3a231f');
      P(ctx, MOMO_SIDES, '#3a231f');
      shine(ctx, 'M155 105q20-18 48-20M222 90q18 6 28 18');
      P(ctx, MOMO_BOWS, '#f7c3d5');
    });
  } else if (castId === 'tori') {
    withOrigHeadSpace(ctx, neckTopY, 1.0, () => {
      P(ctx, HEAD_PATH, ORIG_SKIN);
      origFace(ctx, expr, blink, mouthOpen, '#1fa9a6', true, lookX, lookY);
      P(ctx, TORI_BANGS, '#8a4b2d');
      shine(ctx, 'M158 112q18-12 40-14M188 84q10-8 22-4');
      P(ctx, 'M180 112q20 10 40 0', null);
      P(ctx, 'M140 140l24-14 4 8-24 14z', '#8fe3c4');
      P(ctx, 'M146 154l24-12 3 8-23 12z', '#ffd447');
      ctx.save();
      ctx.strokeStyle = '#e8b23a';
      ctx.lineWidth *= 1.8;
      P(ctx, 'M135 212a11 11 0 1 0 1 0M265 212a11 11 0 1 0 1 0');
      ctx.restore();
    });
  } else if (castId === 'mom') {
    withOrigHeadSpace(ctx, neckTopY, 0.92, () => {
      P(ctx, HEAD_PATH, ORIG_SKIN);
      origFace(ctx, expr, blink, mouthOpen, '#6b4430', false, lookX, lookY);
      P(ctx, MOM_BANGS, '#33201d');
      shine(ctx, 'M150 112q16-18 40-23M238 98q14 8 22 22');
      E(ctx, 133, 214, 6, 8, '#f2c14e', true);
      E(ctx, 267, 214, 6, 8, '#f2c14e', true);
    });
  }
}
