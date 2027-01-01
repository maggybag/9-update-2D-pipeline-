// Pixel-exact Riggable Cutout Puppet for Momo (sliced directly from Ref 3: 585869286_1798629374952466_7530c591.jpg)
// All PNG layers share a single unified 756x1344 canvas coordinate frame so pivots align to the exact pixel.
// Zero blind curve guessing — 100% Momo's real art with hierarchical shoulder/elbow/hip/waist/neck joints,
// clipped teal-sage eye tracking, skin-matched blinks, and warm-plum lip-sync mouths.

export const MOMO_SRC_W = 756;
export const MOMO_SRC_H = 1344;
export const MOMO_FOOT_Y = 1306;
export const MOMO_CENTER_X = 378;

export type MomoExpr =
  | 'sweet'
  | 'laugh'
  | 'smirk'
  | 'cold-smirk'
  | 'worried'
  | 'shock'
  | 'grimace'
  | 'sideeye';

export type MomoPose =
  | 'idle'
  | 'wave'
  | 'hold-phone'
  | 'shrug'
  | 'hand-on-chest'
  | 'walk'
  | 'smug-beckon';

export interface MomoSpriteOptions {
  expr?: MomoExpr;
  pose?: MomoPose;
  /** 0..1 natural blink closure */
  blink?: number;
  /** 0..1 talking mouth openness */
  mouthOpen?: number;
  /** -1..1 horizontal iris look target */
  lookX?: number;
  /** -1..1 vertical iris look target */
  lookY?: number;
  /** 0..1 breathing cycle */
  breath?: number;
  /** Walk phase in radians */
  walkPhase?: number;
  /** Head tilt override in degrees */
  headTiltDeg?: number;
  /** Overall scale (1.0 draws Momo at 1344px source height; ~0.46 matches full-body in 720p, ~0.88 fills waist-up!) */
  scale?: number;
  /** 1 = normal, -1 = mirrored */
  facing?: 1 | -1;
  /** Elapsed time in seconds for gentle hair/arm life */
  time?: number;
  /** Ground contact shadow under shoes */
  shadow?: boolean;
  /** Show joint pivot markers for rig inspection */
  showPivots?: boolean;
  /** Use untouched original Ref 3 eyes/mouth (for side-by-side accuracy check) */
  useOriginalFace?: boolean;
}

// Unified 756x1344 pixel-measured joint pivots
const PIVOT = {
  backHair: { x: 378, y: 295 },
  pelvis: { x: 378, y: 785 },
  hipL: { x: 326, y: 850 },
  hipR: { x: 434, y: 850 },
  waist: { x: 378, y: 678 },
  shoulderL: { x: 284, y: 516 },
  shoulderR: { x: 472, y: 516 },
  elbowL: { x: 258, y: 626 },
  elbowR: { x: 498, y: 626 },
  neck: { x: 378, y: 414 },
  eyeL: { cx: 316, cy: 286, rx: 27, ry: 23.5 },
  eyeR: { cx: 436, cy: 286.5, rx: 27, ry: 23.5 },
  mouth: { x: 377, y: 362 },
};

const INK = '#401e22';
const SKIN = '#fcba98';

interface MomoImages {
  backHair: HTMLImageElement;
  pelvis: HTMLImageElement;
  legL: HTMLImageElement;
  legR: HTMLImageElement;
  upperArmL: HTMLImageElement;
  forearmL: HTMLImageElement;
  upperArmR: HTMLImageElement;
  forearmR: HTMLImageElement;
  torso: HTMLImageElement;
  headEyeTrack: HTMLImageElement;
  headOrig: HTMLImageElement;
}

const IMAGE_URLS: Record<keyof MomoImages, string> = {
  backHair: '/assets/momo-rig/momo-back-hair.png',
  pelvis: '/assets/momo-rig/momo-pelvis.png',
  legL: '/assets/momo-rig/momo-leg-left.png',
  legR: '/assets/momo-rig/momo-leg-right.png',
  upperArmL: '/assets/momo-rig/momo-upper-arm-left.png',
  forearmL: '/assets/momo-rig/momo-forearm-left.png',
  upperArmR: '/assets/momo-rig/momo-upper-arm-right.png',
  forearmR: '/assets/momo-rig/momo-forearm-right.png',
  torso: '/assets/momo-rig/momo-torso.png',
  headEyeTrack: '/assets/momo-rig/momo-head-eyetrack.png',
  headOrig: '/assets/momo-rig/momo-head-orig.png',
};

let cachedImages: MomoImages | null = null;
let loadedReady = false;
let loadStarted = false;

function loadImage(src: string): HTMLImageElement {
  const img = new Image();
  img.decoding = 'async';
  img.src = src;
  return img;
}

export function ensureMomoSpriteLoaded(): boolean {
  if (!loadStarted && typeof Image !== 'undefined') {
    loadStarted = true;
    const keys = Object.keys(IMAGE_URLS) as Array<keyof MomoImages>;
    const map = {} as MomoImages;
    let remaining = keys.length;
    for (const k of keys) {
      const img = loadImage(IMAGE_URLS[k]);
      map[k] = img;
      const done = () => {
        remaining -= 1;
        if (remaining <= 0) loadedReady = true;
      };
      if (img.complete && img.naturalWidth > 0) done();
      else {
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
      }
    }
    cachedImages = map;
  }
  return loadedReady && cachedImages !== null;
}

// Kick off eager preload so Test Slice & Rig tab render instantly
if (typeof window !== 'undefined') {
  ensureMomoSpriteLoaded();
}

const deg = (d: number) => (d * Math.PI) / 180;

function drawFullLayer(ctx: CanvasRenderingContext2D, img: HTMLImageElement) {
  if (img.complete && img.naturalWidth > 0) {
    ctx.drawImage(img, 0, 0, MOMO_SRC_W, MOMO_SRC_H);
  }
}

// Draw sleek pastel-pink smartphone held in Momo's hand during 'hold-phone' pose
function drawHeldPhone(ctx: CanvasRenderingContext2D) {
  ctx.save();
  ctx.translate(226, 792);
  ctx.rotate(deg(14));
  ctx.fillStyle = '#f9c2d4';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.2;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.roundRect(-24, -46, 48, 86, 10);
  ctx.fill();
  ctx.stroke();

  // Glowing phone screen
  const g = ctx.createLinearGradient(0, -36, 0, 30);
  g.addColorStop(0, '#eef7ff');
  g.addColorStop(1, '#cde6ff');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.roundRect(-18, -36, 36, 66, 6);
  ctx.fill();

  // Tiny chat bubble hint lines
  ctx.fillStyle = '#8ec5fc';
  ctx.beginPath();
  ctx.roundRect(-13, -24, 22, 8, 4);
  ctx.fill();
  ctx.fillStyle = '#f79ac0';
  ctx.beginPath();
  ctx.roundRect(-9, -10, 22, 8, 4);
  ctx.fill();

  // Cute camera dot
  ctx.fillStyle = '#401e22';
  ctx.beginPath();
  ctx.arc(0, -40.5, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Pixel-matched teal-sage irises + pupils + dual specular highlights clipped inside Momo's real sclera!
function drawMomoEyes(
  ctx: CanvasRenderingContext2D,
  expr: MomoExpr,
  blink: number,
  lookX: number,
  lookY: number
) {
  const lx = expr === 'sideeye' ? Math.max(0.55, lookX) : lookX;
  const ly = expr === 'sideeye' ? -0.1 : lookY;
  const irisScale = expr === 'shock' ? 0.8 : 1.0;

  for (const eye of [PIVOT.eyeL, PIVOT.eyeR]) {
    ctx.save();
    // Clip cleanly inside Momo's exact real eye white ellipse
    ctx.beginPath();
    ctx.ellipse(eye.cx, eye.cy, eye.rx, eye.ry, 0, 0, Math.PI * 2);
    ctx.clip();

    // Pure white eye background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(eye.cx - eye.rx - 2, eye.cy - eye.ry - 2, eye.rx * 2 + 4, eye.ry * 2 + 4);

    // Subtle cool upper-lid sclera shadow
    ctx.fillStyle = 'rgba(205, 220, 228, 0.42)';
    ctx.beginPath();
    ctx.ellipse(eye.cx, eye.cy - eye.ry * 0.52, eye.rx * 1.15, eye.ry * 0.58, 0, 0, Math.PI * 2);
    ctx.fill();

    // Move iris smoothly inside sclera
    const ix = eye.cx + lx * 8.5;
    const iy = eye.cy + ly * 6.0;
    const ir = 16.5 * irisScale;

    // Outer teal-sage iris ring (matched directly to Ref 3 pixels!)
    ctx.fillStyle = '#5a8a84';
    ctx.strokeStyle = '#33524f';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(ix, iy, ir, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Lower soft sage sheen
    ctx.fillStyle = '#7ba8a2';
    ctx.beginPath();
    ctx.arc(ix, iy + ir * 0.25, ir * 0.62, 0, Math.PI);
    ctx.fill();

    // Dark warm espresso-plum pupil
    ctx.fillStyle = '#2d1c20';
    ctx.beginPath();
    ctx.arc(ix, iy, ir * 0.5, 0, Math.PI * 2);
    ctx.fill();

    // Crisp dual white catchlights (keeps Momo's signature sparkle!)
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(ix - ir * 0.34, iy - ir * 0.34, ir * 0.26, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(ix + ir * 0.3, iy + ir * 0.28, ir * 0.13, 0, Math.PI * 2);
    ctx.fill();

    // Optional upper half-lid for cold-smirk / sideeye
    const lidBase =
      expr === 'cold-smirk' ? 0.32 : expr === 'sideeye' ? 0.26 : expr === 'laugh' ? 0.16 : 0;
    const lidClose = Math.min(1, Math.max(blink, lidBase));
    if (lidClose > 0.02) {
      const lidBottom = eye.cy - eye.ry + lidClose * (eye.ry * 2 + 4);
      ctx.fillStyle = SKIN;
      ctx.fillRect(eye.cx - eye.rx - 4, eye.cy - eye.ry - 6, eye.rx * 2 + 8, lidBottom - (eye.cy - eye.ry - 6));
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(eye.cx - eye.rx - 2, lidBottom - 1);
      ctx.quadraticCurveTo(eye.cx, lidBottom + (lidClose > 0.78 ? 5 : 2), eye.cx + eye.rx + 2, lidBottom - 1);
      ctx.stroke();
    }

    ctx.restore();

    // Re-ink soft bottom sclera rim so moving pupils stay crisply framed
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.ellipse(eye.cx, eye.cy, eye.rx, eye.ry, 0, deg(22), deg(158));
    ctx.stroke();
  }
}

// Crisp Momo lip-sync & expression mouths matched to Ref 1 & Ref 3 warm-plum ink + rosy lips!
function drawMomoMouth(
  ctx: CanvasRenderingContext2D,
  expr: MomoExpr,
  mouthOpen: number
) {
  const { x, y } = PIVOT.mouth;
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const open = Math.max(0, Math.min(1, mouthOpen));

  if (expr === 'shock') {
    // Classic Momo Ref 1 surprised :O mouth!
    const h = 22 + open * 8;
    ctx.fillStyle = '#5c2028';
    ctx.beginPath();
    ctx.ellipse(0, 6, 17, h * 0.76, 0, 0, Math.PI * 2);
    ctx.fill();
    // Soft pink tongue inside bottom
    ctx.save();
    ctx.clip();
    ctx.fillStyle = '#f08793';
    ctx.beginPath();
    ctx.ellipse(0, 17, 13, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.beginPath();
    ctx.ellipse(0, 6, 17, h * 0.76, 0, 0, Math.PI * 2);
    ctx.stroke();
  } else if (expr === 'laugh' || (open > 0.55 && expr !== 'worried' && expr !== 'grimace')) {
    // Happy wide talking / laughing D-mouth
    const w = expr === 'laugh' ? 25 : 19;
    const h = expr === 'laugh' ? 24 : 11 + open * 15;
    ctx.fillStyle = '#5c2028';
    ctx.beginPath();
    ctx.moveTo(-w, -3);
    ctx.quadraticCurveTo(0, 0, w, -3);
    ctx.quadraticCurveTo(w * 0.85, h, 0, h);
    ctx.quadraticCurveTo(-w * 0.85, h, -w, -3);
    ctx.closePath();
    ctx.fill();
    ctx.save();
    ctx.clip();
    // Upper teeth glint
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(-w, -4, w * 2, 7.5);
    // Rosy tongue
    ctx.fillStyle = '#f08793';
    ctx.beginPath();
    ctx.ellipse(0, h + 1, w * 0.62, h * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.beginPath();
    ctx.moveTo(-w, -3);
    ctx.quadraticCurveTo(0, 0, w, -3);
    ctx.quadraticCurveTo(w * 0.85, h, 0, h);
    ctx.quadraticCurveTo(-w * 0.85, h, -w, -3);
    ctx.closePath();
    ctx.stroke();
  } else if (open > 0.14 && expr !== 'grimace') {
    // Natural speech vowel oval
    const h = 4 + open * 14;
    ctx.fillStyle = '#6d252f';
    ctx.beginPath();
    ctx.ellipse(0, 3, 14 + open * 5, h * 0.72, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = '#f08793';
    ctx.beginPath();
    ctx.ellipse(0, 10, 10, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.beginPath();
    ctx.ellipse(0, 3, 14 + open * 5, h * 0.72, 0, 0, Math.PI * 2);
    ctx.stroke();
  } else if (expr === 'smirk' || expr === 'cold-smirk' || expr === 'sideeye') {
    // Confident playful smirk
    ctx.fillStyle = '#eb8d93';
    ctx.beginPath();
    ctx.moveTo(-16, 4);
    ctx.quadraticCurveTo(4, 10, 22, -4);
    ctx.stroke();
  } else if (expr === 'worried') {
    // Small nervous wavy frown
    ctx.beginPath();
    ctx.moveTo(-17, 7);
    ctx.quadraticCurveTo(-6, -2, 0, 3);
    ctx.quadraticCurveTo(7, 8, 17, 2);
    ctx.stroke();
  } else if (expr === 'grimace') {
    // Clenched awkward teeth bar
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(-21, -5, 42, 16, 7);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-20, 3);
    ctx.lineTo(20, 3);
    ctx.stroke();
  } else {
    // Exact sweet Momo Ref 3 rosy closed smile!
    ctx.fillStyle = '#ec898d';
    ctx.beginPath();
    ctx.moveTo(-21, -1);
    ctx.quadraticCurveTo(-8, -5, 0, -2);
    ctx.quadraticCurveTo(8, -5, 21, -1);
    ctx.quadraticCurveTo(10, 14, 0, 13);
    ctx.quadraticCurveTo(-10, 14, -21, -1);
    ctx.closePath();
    ctx.fill();

    // Subtle soft lower-lip highlight
    ctx.fillStyle = 'rgba(255, 224, 226, 0.55)';
    ctx.beginPath();
    ctx.ellipse(0, 7, 7, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.lineWidth = 3.1;
    ctx.beginPath();
    ctx.moveTo(-22, -1);
    ctx.quadraticCurveTo(0, 6.5, 22, -1);
    ctx.stroke();
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.moveTo(-8, 12.2);
    ctx.quadraticCurveTo(0, 14, 8, 12.2);
    ctx.stroke();
  }
  ctx.restore();
}

// Expressive subtle reaction marks (keeps Momo's real painted brows untouched & pretty!)
function drawExprAccent(ctx: CanvasRenderingContext2D, expr: MomoExpr, time: number) {
  if (expr === 'worried') {
    // Cute nervous anime sweat drop
    const bob = Math.sin(time * 3.8) * 3;
    ctx.save();
    ctx.translate(474, 232 + bob);
    ctx.fillStyle = '#a8e1ff';
    ctx.strokeStyle = '#3b6b8c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -16);
    ctx.quadraticCurveTo(11, 2, 0, 14);
    ctx.quadraticCurveTo(-11, 2, 0, -16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-2.5, 1, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (expr === 'shock') {
    // Subtle dark panic vertical lines at upper cheeks
    ctx.save();
    ctx.strokeStyle = 'rgba(70, 28, 46, 0.28)';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    for (const [lx, ly] of [
      [272, 232],
      [284, 226],
      [472, 228],
      [484, 234],
    ]) {
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx, ly + 22);
      ctx.stroke();
    }
    ctx.restore();
  }
}

function drawPivotDot(ctx: CanvasRenderingContext2D, x: number, y: number, color: string, label: string) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = 'rgba(28, 16, 22, 0.84)';
  ctx.font = '700 13px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(label, x, y - 14);
  ctx.restore();
}

export function drawMomoSprite(
  ctx: CanvasRenderingContext2D,
  footX: number,
  footY: number,
  opts: MomoSpriteOptions = {}
): boolean {
  if (!ensureMomoSpriteLoaded() || !cachedImages) return false;
  const img = cachedImages;

  const {
    expr = 'sweet',
    pose = 'idle',
    blink = 0,
    mouthOpen = 0,
    lookX = 0,
    lookY = 0,
    breath = 0.5,
    walkPhase = 0,
    headTiltDeg = 0,
    scale = 0.46,
    facing = 1,
    time = 0,
    shadow = true,
    showPivots = false,
    useOriginalFace = false,
  } = opts;

  // Compute silky hierarchical joint angles (degrees) from pose preset!
  let armL = 2 + Math.sin(time * 1.9) * 1.4;
  let foreL = -2;
  let armR = -2 - Math.sin(time * 1.9 + 0.4) * 1.4;
  let foreR = 2;
  let legL = 0;
  let legR = 0;
  let torsoLean = Math.sin(time * 1.5) * 0.6;
  let headTilt = headTiltDeg + Math.sin(time * 1.4) * 1.2;
  let breathY = (breath - 0.5) * -5.2;
  let bodyBobY = 0;

  if (pose === 'wave') {
    armR = -118 + Math.sin(time * 7.2) * 8;
    foreR = -26 + Math.sin(time * 7.2 + 0.5) * 20;
    armL = 8;
    foreL = -4;
    headTilt += 4;
    torsoLean = -2;
  } else if (pose === 'hold-phone') {
    armL = 12;
    foreL = -34 + Math.sin(time * 2.1) * 1.5;
    armR = -6;
    foreR = 6;
    headTilt += 2;
  } else if (pose === 'shrug') {
    armL = 28;
    foreL = -28;
    armR = -28;
    foreR = 28;
    breathY -= 5;
    headTilt += 5;
  } else if (pose === 'hand-on-chest') {
    armR = -48;
    foreR = -82;
    armL = 6;
    torsoLean = 1.5;
    headTilt -= 2.5;
  } else if (pose === 'walk') {
    const sw = Math.sin(walkPhase);
    legL = sw * 13;
    legR = -sw * 13;
    armL = -sw * 18;
    armR = sw * 18;
    foreL = -8;
    foreR = 8;
    bodyBobY = -Math.abs(Math.cos(walkPhase)) * 8;
  } else if (pose === 'smug-beckon') {
    armR = -52 + Math.sin(time * 3.0) * 5;
    foreR = -54 + Math.sin(time * 3.0 + 0.6) * 8;
    armL = 10;
    torsoLean = -2.2;
    headTilt -= 3.5;
  }

  // Contact ground shadow under shoes
  if (shadow) {
    ctx.save();
    ctx.fillStyle = 'rgba(24, 26, 40, 0.24)';
    ctx.beginPath();
    ctx.ellipse(footX, footY - 2, 118 * scale, 22 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.save();
  ctx.translate(footX, footY + bodyBobY);
  ctx.scale(facing * scale, scale);
  // Map source canvas foot point (MOMO_CENTER_X, MOMO_FOOT_Y) to local (0, 0)
  ctx.translate(-MOMO_CENTER_X, -MOMO_FOOT_Y);

  // 1. BACK HAIR (sways gently behind shoulders/arms/head!)
  ctx.save();
  ctx.translate(PIVOT.backHair.x, PIVOT.backHair.y + breathY * 0.7);
  ctx.rotate(deg(Math.sin(time * 1.5) * 1.1 + torsoLean * 0.4));
  ctx.translate(-PIVOT.backHair.x, -PIVOT.backHair.y);
  drawFullLayer(ctx, img.backHair);
  ctx.restore();

  // 2. LEGS (separate left/right hips — stride swing!)
  ctx.save();
  ctx.translate(PIVOT.hipL.x, PIVOT.hipL.y);
  ctx.rotate(deg(legL));
  ctx.translate(-PIVOT.hipL.x, -PIVOT.hipL.y);
  drawFullLayer(ctx, img.legL);
  ctx.restore();

  ctx.save();
  ctx.translate(PIVOT.hipR.x, PIVOT.hipR.y);
  ctx.rotate(deg(legR));
  ctx.translate(-PIVOT.hipR.x, -PIVOT.hipR.y);
  drawFullLayer(ctx, img.legR);
  ctx.restore();

  // 3. UPPER BODY GROUP (waist pivot with extended skin overlap tucked behind jeans waistband!)
  ctx.save();
  ctx.translate(PIVOT.waist.x, PIVOT.waist.y + breathY);
  ctx.rotate(deg(torsoLean));
  ctx.translate(-PIVOT.waist.x, -PIVOT.waist.y);

  // 3a. LEFT ARM (drawn BEHIND torso hoodie shoulder seam — ZERO circle line on chest!)
  ctx.save();
  ctx.translate(PIVOT.shoulderL.x, PIVOT.shoulderL.y);
  ctx.rotate(deg(armL));
  ctx.translate(-PIVOT.shoulderL.x, -PIVOT.shoulderL.y);
  drawFullLayer(ctx, img.upperArmL);
  ctx.save();
  ctx.translate(PIVOT.elbowL.x, PIVOT.elbowL.y);
  ctx.rotate(deg(foreL));
  ctx.translate(-PIVOT.elbowL.x, -PIVOT.elbowL.y);
  drawFullLayer(ctx, img.forearmL);
  if (pose === 'hold-phone') drawHeldPhone(ctx);
  ctx.restore();
  ctx.restore();

  // 3b. RIGHT ARM (drawn BEHIND torso hoodie shoulder seam — intact strawberry patch!)
  ctx.save();
  ctx.translate(PIVOT.shoulderR.x, PIVOT.shoulderR.y);
  ctx.rotate(deg(armR));
  ctx.translate(-PIVOT.shoulderR.x, -PIVOT.shoulderR.y);
  drawFullLayer(ctx, img.upperArmR);
  ctx.save();
  ctx.translate(PIVOT.elbowR.x, PIVOT.elbowR.y);
  ctx.rotate(deg(foreR));
  ctx.translate(-PIVOT.elbowR.x, -PIVOT.elbowR.y);
  drawFullLayer(ctx, img.forearmR);
  ctx.restore();
  ctx.restore();

  // 3c. TORSO (cropped pink strawberry hoodie + white tee + tucked waist overlap)
  drawFullLayer(ctx, img.torso);

  // 3d. HEAD (rotates smoothly at neck pivot, ZERO chin gap!)
  ctx.save();
  ctx.translate(PIVOT.neck.x, PIVOT.neck.y);
  ctx.rotate(deg(headTilt));
  ctx.translate(-PIVOT.neck.x, -PIVOT.neck.y);
  if (useOriginalFace) {
    drawFullLayer(ctx, img.headOrig);
  } else {
    drawFullLayer(ctx, img.headEyeTrack);
    drawMomoEyes(ctx, expr, blink, lookX, lookY);
    drawMomoMouth(ctx, expr, mouthOpen);
    drawExprAccent(ctx, expr, time);
  }
  ctx.restore();

  ctx.restore(); // end upper body waist group

  // 4. PELVIS drawn ON TOP of torso's tucked skin flap so waistband/button stay razor crisp & NEVER tear!
  drawFullLayer(ctx, img.pelvis);

  // 5. Draw forearm IN FRONT of torso/pelvis for poses that cross across the body
  if (pose === 'hand-on-chest') {
    ctx.save();
    ctx.translate(PIVOT.waist.x, PIVOT.waist.y + breathY);
    ctx.rotate(deg(torsoLean));
    ctx.translate(-PIVOT.waist.x, -PIVOT.waist.y);
    ctx.translate(PIVOT.shoulderR.x, PIVOT.shoulderR.y);
    ctx.rotate(deg(armR));
    ctx.translate(-PIVOT.shoulderR.x, -PIVOT.shoulderR.y);
    ctx.translate(PIVOT.elbowR.x, PIVOT.elbowR.y);
    ctx.rotate(deg(foreR));
    ctx.translate(-PIVOT.elbowR.x, -PIVOT.elbowR.y);
    drawFullLayer(ctx, img.forearmR);
    ctx.restore();
  } else if (pose === 'hold-phone') {
    ctx.save();
    ctx.translate(PIVOT.waist.x, PIVOT.waist.y + breathY);
    ctx.rotate(deg(torsoLean));
    ctx.translate(-PIVOT.waist.x, -PIVOT.waist.y);
    ctx.translate(PIVOT.shoulderL.x, PIVOT.shoulderL.y);
    ctx.rotate(deg(armL));
    ctx.translate(-PIVOT.shoulderL.x, -PIVOT.shoulderL.y);
    ctx.translate(PIVOT.elbowL.x, PIVOT.elbowL.y);
    ctx.rotate(deg(foreL));
    ctx.translate(-PIVOT.elbowL.x, -PIVOT.elbowL.y);
    drawFullLayer(ctx, img.forearmL);
    drawHeldPhone(ctx);
    ctx.restore();
  }

  // Optional joint pivot inspection overlay
  if (showPivots) {
    drawPivotDot(ctx, PIVOT.neck.x, PIVOT.neck.y, '#10b981', 'NECK');
    drawPivotDot(ctx, PIVOT.shoulderL.x, PIVOT.shoulderL.y, '#e84d84', 'SH_L');
    drawPivotDot(ctx, PIVOT.shoulderR.x, PIVOT.shoulderR.y, '#e84d84', 'SH_R');
    drawPivotDot(ctx, PIVOT.elbowL.x, PIVOT.elbowL.y, '#3b82f6', 'EL_L');
    drawPivotDot(ctx, PIVOT.elbowR.x, PIVOT.elbowR.y, '#3b82f6', 'EL_R');
    drawPivotDot(ctx, PIVOT.waist.x, PIVOT.waist.y, '#f59e0b', 'WAIST');
    drawPivotDot(ctx, PIVOT.hipL.x, PIVOT.hipL.y, '#8b5cf6', 'HIP_L');
    drawPivotDot(ctx, PIVOT.hipR.x, PIVOT.hipR.y, '#8b5cf6', 'HIP_R');
  }

  ctx.restore();
  return true;
}
