// Lossless 100% Vector HTML5 Canvas Port of the 3 Uploaded Claude SVG Puppets:
//   - Momo     (/assets/aistudio/strawberry-girl-puppet-walk_25a89c44.html)
//   - Tori     (/assets/aistudio/yellow-dress-girl-puppet_fe2b34e1.html)
//   - Ms. Cole (/assets/aistudio/red-bob-glasses-puppet_8e534eb8.html)
//
// Uses native Path2D Bezier curves with round caps/joins — ZERO rasterization, ZERO jagged edges,
// exact colors, exact proportions, unified 756x1344 coordinate frame, plus BOTH Front & Side IK walk rigs!

export type PuppetId = 'momo' | 'tori' | 'msCole';
export type PuppetFacing = 'front' | 'side-right' | 'side-left';
export type PuppetExpr =
  | 'sweet'
  | 'laugh'
  | 'shock'
  | 'smirk'
  | 'worried'
  | 'grimace'
  | 'sideeye';
export type PuppetPose =
  | 'idle'
  | 'wave'
  | 'hold-phone'
  | 'shrug'
  | 'hand-on-chest'
  | 'walk';

export type MomoOutfitId =
  | 'strawberry'
  | 'black-olive'
  | 'pink-tee'
  | 'lavender-star'
  | 'sage-cream'
  | 'ringer'
  | 'purple-pj'
  | 'cream-skirt'
  | 'cream-brown'
  | 'brown-cargo';

export type ToriOutfitId =
  | 'yellow-dress'
  | 'coral-pj'
  | 'mint-plum'
  | 'teal-jeans'
  | 'red-plaid'
  | 'blue-star'
  | 'orange-denim'
  | 'mint-dress';

export type MsColeOutfitId =
  | 'mustard-default'
  | 'olive-skirt'
  | 'sage-slacks'
  | 'plum-dress';

export const MOMO_OUTFITS: ReadonlyArray<{ id: MomoOutfitId; label: string; day: string }> = [
  { id: 'strawberry', label: 'Strawberry Hoodie', day: 'Present Wed' },
  { id: 'black-olive', label: 'Black Top + Olive Pants', day: '3 Weeks Ago' },
  { id: 'pink-tee', label: 'Dusty Pink Tee', day: 'June Summer' },
  { id: 'lavender-star', label: 'Lavender Star Tee', day: 'S2 Next Day' },
  { id: 'sage-cream', label: 'Sage Ribbed + Cream Pants', day: 'S2 Late Summer' },
  { id: 'ringer', label: 'Pink Ringer Crop', day: 'August Call' },
  { id: 'purple-pj', label: 'Purple Plaid PJs', day: 'Sleepwear' },
  { id: 'cream-skirt', label: 'Cream Sweater + Skirt', day: 'School Alt' },
  { id: 'cream-brown', label: 'Cream Cardi + Brown Skirt', day: 'S2 Part C' },
  { id: 'brown-cargo', label: 'Brown Hoodie + Cargo', day: 'Casual Alt' },
];

export const TORI_OUTFITS: ReadonlyArray<{ id: ToriOutfitId; label: string; day: string }> = [
  { id: 'yellow-dress', label: 'Yellow Ruffle Dress', day: 'Present Wed' },
  { id: 'coral-pj', label: 'Coral PJ Set', day: 'August Call' },
  { id: 'mint-plum', label: 'Mint Tee + Plum Leggings', day: 'S2 Next Day' },
  { id: 'teal-jeans', label: 'Teal Tee + Jeans', day: 'Casual' },
  { id: 'red-plaid', label: 'Blouse + Red Plaid', day: 'School Alt' },
  { id: 'blue-star', label: 'Blue Star + Cargo', day: 'Weekend' },
  { id: 'orange-denim', label: 'Orange Tie + Denim', day: 'Summer' },
  { id: 'mint-dress', label: 'Mint Sundress', day: 'Spring' },
];

export const MSCOLE_OUTFITS: ReadonlyArray<{ id: MsColeOutfitId; label: string; day: string }> = [
  { id: 'mustard-default', label: 'Mustard Cardi (Green Flats)', day: 'Present Wed' },
  { id: 'olive-skirt', label: 'Olive Knit + Brown Skirt', day: '3 Weeks Ago' },
  { id: 'sage-slacks', label: 'Sage Blouse + Slacks', day: 'School Alt' },
  { id: 'plum-dress', label: 'Plum Dress + Scarf', day: 'Cool Day' },
];

export interface ClaudePuppetOpts {
  facing?: PuppetFacing;
  expr?: PuppetExpr;
  pose?: PuppetPose;
  /** Daily outfit overrides matching attached outfit sheets */
  momoOutfit?: MomoOutfitId;
  toriOutfit?: ToriOutfitId;
  msColeOutfit?: MsColeOutfitId;
  /** Art-teacher apron overlay for Ms. Cole (3-weeks-ago classroom flashback) */
  apron?: boolean;
  /** Tear-stained crying eyes & cheeks (Tori August phone call) */
  tearStained?: boolean;
  /** 0..1 natural blink closure */
  blink?: number;
  /** Optional explicit mouth shape override for lip-sync */
  mouth?: keyof typeof MOUTH_PATHS;
  /** Smooth continuous 0..1 talking mouth openness (matches 6 Calm Tricks Momo!) */
  mouthOpen?: number;
  /** Talking animation toggle when mouth override isn't given */
  talk?: boolean;
  /** -14..14 look X in puppet coords (also accepts normalized -1..1 if abs <= 1.2) */
  lookX?: number;
  /** -11..11 look Y in puppet coords */
  lookY?: number;
  /** Elapsed time in seconds */
  time?: number;
  /** Walk cycle phase in radians/cycles (auto-advances from time if omitted) */
  walkCycle?: number;
  /** 0..1 gait blend (defaults to 1 when pose === 'walk', 0 otherwise) */
  gait?: number;
  /** Breathing bob on/off */
  breathe?: boolean;
  /** Head tilt offset in degrees */
  headTiltDeg?: number;
  /** Overall scale relative to 756x1344 puppet space (0.44 => ~560px tall, 0.85 => big waist-up!) */
  scale?: number;
  /** Ground contact shadow under shoes */
  shadow?: boolean;
  /** Show blue joint pivot dots for rig inspection */
  showJoints?: boolean;
  /** Optional phone screen glow override on hold-phone */
  phoneGlow?: boolean;
  /** Disable rosy cute blush (for villain Ms. Cole / drained pale Momo) */
  noBlush?: boolean;
  /** Optional skin tone override (e.g. cold pale blue-white when terrified) */
  skinOverride?: string;
  /** Pupil radius multiplier (e.g. 0.45 for shrunk panic pupils) */
  pupilScale?: number;
  /** 0..1 hard cel-shaded dark ink shadow across forehead and upper eyes */
  foreheadShadow?: number;
  /** Vertical pitch-dark half-face villain shadow (extreme low-angle loom) */
  halfFaceShadow?: boolean;
  /** Hide screen-right arm (e.g. when attaching a custom pointing or phone arm pose) */
  hideRightArm?: boolean;
  /** Hide screen-left arm (e.g. when attaching a custom tear-wipe, chest, or phone arm pose) */
  hideLeftArm?: boolean;
  /** Seated side-view pose (90° bent legs grounded on footY + arms reaching gently forward for desk/laptop) */
  seated?: boolean;
  /** Render only Momo's head rig (eyes, brows, mouth, blush, front bangs, twin bows) for custom seated poses */
  headOnly?: boolean;
  /** Render only Momo's back hair layer behind custom seated torsos */
  backHairOnly?: boolean;
  /** Optional screen-left brow override [deltaY, tiltDeg] for asymmetric expressions */
  browLeft?: [number, number];
  /** Optional screen-right brow override [deltaY, tiltDeg] for asymmetric expressions */
  browRight?: [number, number];
  /** Optional screen-left upper eyelid closure (0..1) */
  lidLeft?: number;
  /** Optional screen-right upper eyelid closure (0..1) */
  lidRight?: number;
}

const TAU = Math.PI * 2;
const CYCLE = 1.15;
const rad = (deg: number) => (deg * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

// Cache Path2D instances lazily (safe in browser)
const pathCache = new Map<string, Path2D>();
function P(d: string): Path2D {
  let p = pathCache.get(d);
  if (!p) {
    p = new Path2D(d);
    pathCache.set(d, p);
  }
  return p;
}

function strokePath(
  ctx: CanvasRenderingContext2D,
  d: string,
  color: string,
  width = 4
) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke(P(d));
}

function fillPath(ctx: CanvasRenderingContext2D, d: string, color: string) {
  ctx.fillStyle = color;
  ctx.fill(P(d));
}

function foPath(
  ctx: CanvasRenderingContext2D,
  d: string,
  fill: string,
  ink: string,
  width = 4
) {
  const p = P(d);
  ctx.fillStyle = fill;
  ctx.fill(p);
  ctx.strokeStyle = ink;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke(p);
}

function circle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  fill: string | null,
  stroke?: string,
  sw = 4
) {
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, TAU);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = sw;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
}

function ellipse(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  fill: string | null,
  stroke?: string,
  sw = 4
) {
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = sw;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
}

function rotateAt(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  degAngle: number,
  fn: () => void
) {
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(rad(degAngle));
  ctx.translate(-px, -py);
  fn();
  ctx.restore();
}

function drawPivot(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  pivots: Array<[number, number]> | null
) {
  if (!pivots) return;
  const m = ctx.getTransform();
  const pt = new DOMPoint(x, y).matrixTransform(m);
  pivots.push([pt.x, pt.y]);
}

// =========================================================================
// SHARED MOUTHS & EXPRESSIONS (exact match to all 3 Claude puppet files!)
// =========================================================================

export const MOUTH_PATHS = {
  sweet: 'sweet',
  laugh: 'laugh',
  open: 'open',
  shock: 'shock',
  smirk: 'smirk',
  worried: 'worried',
  uneasy: 'uneasy',
  grimace: 'grimace',
} as const;

type MouthKey = keyof typeof MOUTH_PATHS;

// [mouth, browY, browTilt, lid, lookXOffset]
const EXPR_MAP: Record<PuppetExpr, [MouthKey, number, number, number, number]> = {
  sweet: ['sweet', 0, 0, 0, 0],
  laugh: ['laugh', -6, 0, 0.3, 0],
  shock: ['shock', -16, -4, 0, 0],
  smirk: ['smirk', 0, 8, 0.28, 4],
  worried: ['worried', -4, -16, 0, 0],
  grimace: ['grimace', 3, -9, 0.15, 0],
  sideeye: ['smirk', 4, 6, 0.4, -13],
};

// [left: [sh, el, wr], right: [sh, el, wr]] — positive rotates outward
const POSE_MAP: Record<PuppetPose, [[number, number, number], [number, number, number]]> = {
  idle: [[0, 0, 0], [0, 0, 0]],
  wave: [[0, 0, 0], [70, 105, 0]],
  'hold-phone': [[0, 0, 0], [-5, -145, 0]],
  shrug: [[14, 95, 25], [14, 95, 25]],
  'hand-on-chest': [[0, -128, -10], [0, 0, 0]],
  walk: [[0, 0, 0], [0, 0, 0]],
};

/**
 * Smooth talking lip-sync curve ported directly from the 6 Calm Tricks Momo renderer.
 * Blends live audio amplitude (when available) with a multi-harmonic syllable cadence
 * and brief natural word micro-pauses so mouths open and close fluidly.
 */
export function computeSixTricksLipSync(
  isTalking: boolean,
  timeSec: number,
  voiceAmp = 0,
  seed = 1.7
): number {
  if (!isTalking) return 0;
  // Lock mouth directly to real WAV audio envelope when provided (pass voiceAmp = -1 only if no audio buffer exists).
  // Never force the mouth open with a synthetic sine wave during silent pauses between words!
  if (voiceAmp >= 0) {
    if (voiceAmp < 0.045) return 0;
    return Math.max(0, Math.min(1, voiceAmp * 1.18));
  }
  const syllable =
    0.42 +
    0.34 * Math.sin(timeSec * 15.2) +
    0.22 * Math.sin(timeSec * 23.7 + 1.1) +
    0.16 * Math.cos(timeSec * 9.4);
  const cadence = Math.max(0, Math.min(1, syllable));
  const pauseGate = Math.sin(timeSec * 5.8 + seed) > -0.78 ? 1 : 0.14;
  return Math.max(0, Math.min(1, cadence * 0.8 * pauseGate));
}

// Smooth 6 Calm Tricks Momo mouths — continuous rx/ry interpolation with #6B1D35 berry interior,
// crisp #FFFFFF upper teeth band, soft #F2869C tongue, and delicate rounded resting curves!
function drawMouth(
  ctx: CanvasRenderingContext2D,
  shape: MouthKey,
  ink: string,
  mouthOpen = 0,
  lookX = 0
) {
  const m = Math.max(0, Math.min(1, mouthOpen));
  const K_M = 1.44; // maps 6 Calm Tricks head proportions cleanly into 756x1344 puppet space
  const cx = 378;
  const cy = 362;

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (m > 0.08 || shape === 'open') {
    // If legacy discrete 'open' was passed without mouthOpen, render a gentle mid-open vowel
    const mo = m > 0.08 ? m : 0.52;
    if (shape === 'shock') {
      // Smooth surprised rounded talking O mouth (6 Calm Tricks style)
      const rx = (9.2 + 3.8 * mo) * K_M;
      const ry = (6.6 + 11.2 * mo) * K_M;
      const my = cy + 2 * mo * K_M;
      ctx.beginPath();
      ctx.ellipse(cx, my, rx, ry, 0, 0, TAU);
      ctx.fillStyle = '#6B1D35';
      ctx.fill();
      ctx.save();
      ctx.clip();
      if (mo > 0.28) {
        ctx.fillStyle = '#F2869C';
        ctx.beginPath();
        ctx.ellipse(cx, my + ry * 0.72, rx * 0.74, ry * 0.52, 0, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3.4;
      ctx.stroke();
    } else if (shape === 'worried' || shape === 'uneasy' || shape === 'smirk' || shape === 'grimace') {
      // Exact 6 Calm Tricks emotion-matched smooth talking mouth (soft berry oval + subtle teeth/tongue!)
      const isTense = shape === 'grimace';
      const rx = (isTense ? 11.2 + 4.2 * mo : 9.4 + 4.4 * mo) * K_M;
      const ry = (isTense ? 4.2 + 7.4 * mo : 3.0 + 7.4 * mo) * K_M;
      const my = cy + (shape === 'worried' || shape === 'uneasy' ? 2.5 : 0);
      ctx.translate(cx, my);
      if (shape === 'smirk') ctx.rotate(lookX >= 0 ? -0.14 : 0.14);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, TAU);
      ctx.fillStyle = '#6B1D35';
      ctx.fill();
      ctx.save();
      ctx.clip();
      if (mo > 0.24 && shape !== 'worried') {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(-rx, -ry - 1, rx * 2, ry * 0.4 + 2.5);
      }
      if (mo > 0.32 && (shape === 'worried' || isTense)) {
        // Gentle hint of warm upper teeth line at peak syllables for crisp readability
        if (mo > 0.48 && shape === 'worried') {
          ctx.fillStyle = 'rgba(255,255,255,0.92)';
          ctx.fillRect(-rx, -ry - 1, rx * 2, ry * 0.32 + 1.5);
        }
        ctx.fillStyle = '#F2869C';
        ctx.beginPath();
        ctx.ellipse(0, ry * 0.72, rx * 0.68, ry * 0.48, 0, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3.2;
      ctx.stroke();
    } else {
      // Exact 6 Calm Tricks crisp happy D-shaped talking mouth with bright upper teeth & rosy tongue!
      const hw = (13.6 + 6.0 * mo) * K_M;
      const dh = (5.6 + 13.8 * mo) * K_M;
      const topY = cy - 7 + (1 - mo) * 3.8;
      ctx.beginPath();
      ctx.moveTo(cx - hw, topY);
      ctx.quadraticCurveTo(cx, topY + 3.5, cx + hw, topY);
      ctx.quadraticCurveTo(cx + hw * 0.9, topY + dh * 1.18, cx, topY + dh * 1.18);
      ctx.quadraticCurveTo(cx - hw * 0.9, topY + dh * 1.18, cx - hw, topY);
      ctx.closePath();
      ctx.fillStyle = '#6B1D35';
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(cx - hw - 2, topY - 1, hw * 2 + 4, (5.0 + mo * 2.6) * K_M);
      if (mo > 0.22) {
        ctx.fillStyle = '#F2869C';
        ctx.beginPath();
        ctx.ellipse(cx, topY + dh * 1.05, hw * 0.65, dh * 0.56, 0, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3.4;
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  // Delicate 6 Calm Tricks closed resting mouths (smooth & soft, never harsh!)
  switch (shape) {
    case 'sweet':
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.moveTo(cx - 17, cy - 3);
      ctx.quadraticCurveTo(cx, cy + 9.5, cx + 17, cy - 3);
      ctx.stroke();
      break;
    case 'laugh':
      ctx.beginPath();
      ctx.moveTo(cx - 28, cy - 9);
      ctx.quadraticCurveTo(cx, cy - 3, cx + 28, cy - 9);
      ctx.quadraticCurveTo(cx + 22, cy + 21, cx, cy + 21);
      ctx.quadraticCurveTo(cx - 22, cy + 21, cx - 28, cy - 9);
      ctx.closePath();
      ctx.fillStyle = '#6B1D35';
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(cx - 31, cy - 11, 62, 11);
      ctx.fillStyle = '#F2869C';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 20, 18.5, 11.5, 0, 0, TAU);
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3.4;
      ctx.stroke();
      break;
    case 'shock':
      ctx.beginPath();
      ctx.ellipse(cx, cy + 1, 13, 16.5, 0, 0, TAU);
      ctx.fillStyle = '#6B1D35';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3.4;
      ctx.stroke();
      break;
    case 'smirk':
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      if (lookX >= 0) {
        ctx.moveTo(cx - 16, cy + 1);
        ctx.quadraticCurveTo(cx + 2, cy + 6, cx + 20, cy - 10);
      } else {
        ctx.moveTo(cx - 20, cy - 10);
        ctx.quadraticCurveTo(cx - 2, cy + 6, cx + 16, cy + 1);
      }
      ctx.stroke();
      break;
    case 'worried':
      // Gentle small uneasy downturned curve (exact 6 Calm Tricks style!)
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.moveTo(cx - 15.5, cy + 5);
      ctx.quadraticCurveTo(cx, cy - 5.5, cx + 15.5, cy + 5);
      ctx.stroke();
      break;
    case 'uneasy':
      // Slightly lopsided hesitant mouth — subtle gut-feeling doubt ("that felt a little off")
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3.8;
      ctx.beginPath();
      ctx.moveTo(cx - 18, cy - 1);
      ctx.bezierCurveTo(cx - 7, cy - 5, cx + 6, cy + 1, cx + 18, cy + 8);
      ctx.stroke();
      break;
    case 'grimace':
      // Tidy rounded tense oval instead of chunky teeth grid
      ctx.beginPath();
      ctx.ellipse(cx, cy + 2, 18, 10.5, 0, 0, TAU);
      ctx.fillStyle = '#6B1D35';
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(cx - 20, cy - 9, 40, 6);
      ctx.restore();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3.2;
      ctx.stroke();
      break;
  }
  ctx.restore();
}

function drawPhone(ctx: CanvasRenderingContext2D, ink: string, y: number, glow?: boolean) {
  ctx.save();
  ctx.fillStyle = '#c9b3e6';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(200, y, 58, 105, 10);
  ctx.fill();
  ctx.stroke();
  if (glow) {
    ctx.fillStyle = '#e7f3ff';
    ctx.beginPath();
    ctx.roundRect(206, y + 8, 46, 74, 5);
    ctx.fill();
  }
  circle(ctx, 214, y + 90, 6, ink);
  ctx.restore();
}

// =========================================================================
// CHARACTER PALETTES & SHARED GEOMETRY CONFIG
// =========================================================================

interface Palette {
  ink: string;
  skin: string;
  hair: string;
  iris: string;
  blush: string;
  blushAlpha: number;
  eyeCx: number;
  eyeCy: number;
  eyeR: number;
  eyeMirrorAxis: number;
  limbMirrorAxis: number;
  eyeStrokeW: number;
  browStrokeW: number;
  mouthScale: number;
  mouthY: number;
  footY: number;
  centerX: number;
}

const PALETTES: Record<PuppetId, Palette> = {
  momo: {
    ink: '#3a1520',
    skin: '#f2b083',
    hair: '#2e1519',
    iris: '#5d827d',
    blush: '#ee8588',
    blushAlpha: 0.8,
    eyeCx: 315,
    eyeCy: 282,
    eyeR: 37,
    eyeMirrorAxis: 751,
    limbMirrorAxis: 762,
    eyeStrokeW: 5,
    browStrokeW: 5,
    mouthScale: 1,
    mouthY: 362,
    footY: 1300,
    centerX: 378,
  },
  tori: {
    ink: '#4a1830',
    skin: '#f8bb9c',
    hair: '#8b4a2b',
    iris: '#469b94',
    blush: '#f0898c',
    blushAlpha: 0.75,
    eyeCx: 318,
    eyeCy: 282,
    eyeR: 34,
    eyeMirrorAxis: 754,
    limbMirrorAxis: 756,
    eyeStrokeW: 6,
    browStrokeW: 6,
    mouthScale: 0.85,
    mouthY: 358,
    footY: 1304,
    centerX: 378,
  },
  msCole: {
    ink: '#4a1830',
    skin: '#f8bb9c',
    hair: '#c22f2c',
    iris: '#8a7a3a',
    blush: '#f0898c',
    blushAlpha: 0.7,
    eyeCx: 318,
    eyeCy: 282,
    eyeR: 34,
    eyeMirrorAxis: 754,
    limbMirrorAxis: 756,
    eyeStrokeW: 6,
    browStrokeW: 7,
    mouthScale: 0.85,
    mouthY: 358,
    footY: 1304,
    centerX: 378,
  },
};

function drawFrontEye(
  ctx: CanvasRenderingContext2D,
  id: PuppetId,
  pal: Palette,
  lid: number,
  lookX: number,
  lookY: number,
  mirrored: boolean,
  pupilScale = 1,
  skinColor?: string
) {
  ctx.save();
  if (mirrored) {
    ctx.translate(pal.eyeMirrorAxis, 0);
    ctx.scale(-1, 1);
  }
  ellipse(ctx, pal.eyeCx, pal.eyeCy, pal.eyeR, pal.eyeR, '#fff', pal.ink, pal.eyeStrokeW);

  ctx.save();
  ctx.beginPath();
  ctx.arc(pal.eyeCx, pal.eyeCy, pal.eyeR, 0, TAU);
  ctx.clip();

  // Keep iris tracking symmetric in world space when mirrored
  ctx.save();
  if (mirrored) {
    ctx.translate(pal.eyeCx * 2 + (id === 'momo' ? 4 : 0) - lookX, lookY);
    ctx.scale(-1, 1);
  } else {
    ctx.translate(lookX, lookY);
  }
  const pScale = Math.max(0.32, Math.min(1.25, pupilScale));
  if (id === 'momo') {
    circle(ctx, 316, 283, 20 * pScale, pal.iris, pal.ink, 4);
    circle(ctx, 316, 283, 11 * pScale, '#17242a');
    circle(ctx, 316 + 8 * pScale, 283 - 8 * pScale, Math.max(2.4, 5.5 * pScale), '#fff');
    if (pScale > 0.7) circle(ctx, 309, 291, 2.5, '#fff');
  } else {
    circle(ctx, 319, 283, 21 * pScale, pal.iris, pal.ink, 4);
    circle(ctx, 319, 283, 11 * pScale, '#132a33');
    circle(ctx, 319 + 8 * pScale, 283 - 8 * pScale, Math.max(2.6, 6 * pScale), '#fff');
  }
  ctx.restore();

  if (lid > 0.01) {
    const lidBottom = pal.eyeCy - pal.eyeR - 2 + lid * 78;
    ctx.fillStyle = skinColor ?? pal.skin;
    ctx.fillRect(pal.eyeCx - pal.eyeR - 4, pal.eyeCy - pal.eyeR - 2, pal.eyeR * 2 + 8, lid * 78);
    if (lid > 0.14 && lid <= 0.9) {
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 4.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(pal.eyeCx - pal.eyeR - 2, lidBottom);
      ctx.lineTo(pal.eyeCx + pal.eyeR + 2, lidBottom);
      ctx.stroke();
    }
  }
  ctx.restore();

  if (lid > 0.9) {
    const shut =
      id === 'momo'
        ? 'M270,285Q280,285 282,290Q315,315 350,288'
        : 'M284,284Q318,312 352,284';
    strokePath(ctx, shut, pal.ink, 7);
  } else {
    const lash =
      id === 'momo'
        ? 'M268,256Q277,262 286,261C304,239 344,243 353,275C339,253 305,247 283,271Q279,262 268,256Z'
        : 'M262,246L283,254C305,235 343,245 353,275C335,252 305,250 285,272Z';
    foPath(ctx, lash, pal.ink, pal.ink, 3);
  }
  ctx.restore();
}

function drawFrontBrow(
  ctx: CanvasRenderingContext2D,
  id: PuppetId,
  pal: Palette,
  by: number,
  br: number,
  mirrored: boolean,
  pivots: Array<[number, number]> | null
) {
  ctx.save();
  if (mirrored) {
    ctx.translate(pal.eyeMirrorAxis, 0);
    ctx.scale(-1, 1);
  }
  ctx.translate(0, by);
  const py = id === 'msCole' ? 218 : 222;
  rotateAt(ctx, 326, py, br, () => {
    drawPivot(ctx, 326, py, pivots);
    const d =
      id === 'momo'
        ? 'M292,236Q319,214 352,222'
        : id === 'tori'
          ? 'M298,230Q320,212 355,221'
          : 'M292,226Q318,208 350,218';
    strokePath(ctx, d, pal.ink, pal.browStrokeW);
  });
  ctx.restore();
}

// =========================================================================
// TWO-BONE IK HELPER (exact match to Claude's side walk rigs!)
// =========================================================================

function footTarget(p: number, S: number): [number, number, number] {
  if (p < 0.55) {
    const u = p / 0.55;
    return [S - 2 * S * u, 1235, u < 0.2 ? -14 * (1 - u / 0.2) : u > 0.7 ? (22 * (u - 0.7)) / 0.3 : 0];
  }
  const u = (p - 0.55) / 0.45;
  const e = (1 - Math.cos(Math.PI * u)) / 2;
  return [-S + 2 * S * e, 1235 - Math.sin(Math.PI * u) * 70, 22 * (1 - u) - 14 * u + Math.sin(Math.PI * u) * 24];
}

function solveIK(hx: number, hy: number, fx: number, fy: number, fr: number) {
  const A = 245;
  const B = 250;
  const dx = fx;
  const dy = fy - hy;
  const d = Math.min(Math.hypot(dx, dy), A + B - 0.5);
  const cos = Math.max(-1, Math.min(1, (A * A + d * d - B * B) / (2 * A * d)));
  const th = Math.atan2(dx, dy) + Math.acos(cos);
  const sh = Math.atan2(dx - A * Math.sin(th), dy - A * Math.cos(th));
  const hip = -deg(th);
  const knee = -deg(sh - th);
  return { hx, hy, hip, knee, ankle: fr - hip - knee };
}

function sideJeanPath(a: number, b: number, h: number) {
  return {
    fill: `M${-a},0C${-a},${h * 0.4} ${-b},${h * 0.6} ${-b},${h}Q0,${h + 18} ${b},${h}C${b},${h * 0.6} ${a},${h * 0.4} ${a},0Q0,-35 ${-a},0Z`,
    line: `M${-a},0C${-a},${h * 0.4} ${-b},${h * 0.6} ${-b},${h}M${a},0C${a},${h * 0.4} ${b},${h * 0.6} ${b},${h}`,
  };
}

function drawSideTube(
  ctx: CanvasRenderingContext2D,
  a: number,
  b: number,
  h: number,
  fill: string,
  ink: string
) {
  circle(ctx, 0, 0, a, fill);
  fillPath(ctx, `M${-a},0L${-b},${h}H${b}L${a},0Z`, fill);
  strokePath(ctx, `M${-a},0L${-b},${h}M${a},0L${b},${h}`, ink, 4);
}

function drawSideEye(
  ctx: CanvasRenderingContext2D,
  x: number,
  rx: number,
  irisColor: string,
  pal: Palette,
  lid: number,
  lookX: number,
  lookY: number
) {
  ellipse(ctx, x, 280, rx, 35, '#fff', pal.ink, 4);
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(x, 280, rx, 35, 0, 0, TAU);
  ctx.clip();
  ctx.save();
  ctx.translate(lookX * 0.5, lookY * 0.7);
  ellipse(ctx, x + 5, 281, rx * 0.52, 19.5, irisColor, pal.ink, 4);
  ellipse(ctx, x + 6, 281, rx * 0.28, 10.5, '#132a33');
  circle(ctx, x + 10, 273, 4.5, '#fff');
  circle(ctx, x, 290, 2.2, '#fff');
  ctx.restore();
  if (lid > 0.01) {
    ctx.fillStyle = pal.skin;
    ctx.fillRect(x - rx - 2, 244, rx * 2 + 4, lid * 78);
  }
  ctx.restore();
  if (lid > 0.9) {
    strokePath(ctx, `M${x - rx},284Q${x},312 ${x + rx},284`, pal.ink, 5);
  } else {
    foPath(
      ctx,
      `M${x - rx - 13},252L${x - rx + 4},257Q${x},232 ${x + rx + 2},266Q${x},246 ${x - rx},270Z`,
      pal.ink,
      pal.ink,
      3.5
    );
  }
}

// =========================================================================
// 1. MOMO (strawberry-girl-puppet-walk)
// =========================================================================

interface MomoTheme {
  top: string;
  topShade: string;
  bottom: string;
  shoe: string;
  shoeTrim: string;
  sleeve: 'long' | 'short';
  hoodie: boolean;
  patches: boolean;
  skirt: boolean;
  ringer?: string;
  pjPlaid?: boolean;
  cargo?: boolean;
  cableCardi?: boolean;
  sockColor?: string;
  pleatColor?: string;
}

const MOMO_THEMES: Record<MomoOutfitId, MomoTheme> = {
  strawberry: {
    top: '#f5a9c3',
    topShade: '#df87a6',
    bottom: '#668bab',
    shoe: '#f5a9c3',
    shoeTrim: '#fff',
    sleeve: 'long',
    hoodie: true,
    patches: true,
    skirt: false,
  },
  'black-olive': {
    top: '#2e2b33',
    topShade: '#1d1b22',
    bottom: '#6e7754',
    shoe: '#3c3942',
    shoeTrim: '#f5efe6',
    sleeve: 'long',
    hoodie: false,
    patches: false,
    skirt: false,
  },
  'pink-tee': {
    top: '#db96a8',
    topShade: '#c07b8d',
    bottom: '#6c94b8',
    shoe: '#f5a9c3',
    shoeTrim: '#fff',
    sleeve: 'short',
    hoodie: false,
    patches: false,
    skirt: false,
  },
  'lavender-star': {
    top: '#c8a8ea',
    topShade: '#ab88d4',
    bottom: '#6c94b8',
    shoe: '#f5a9c3',
    shoeTrim: '#fff',
    sleeve: 'short',
    hoodie: false,
    patches: false,
    skirt: false,
  },
  'sage-cream': {
    top: '#8fbf9f',
    topShade: '#70a181',
    bottom: '#f3e6cf',
    shoe: '#efeae1',
    shoeTrim: '#cfc8bd',
    sleeve: 'long',
    hoodie: false,
    patches: false,
    skirt: false,
  },
  ringer: {
    top: '#fff9fb',
    topShade: '#f0e2e8',
    bottom: '#678fb5',
    shoe: '#f5a9c3',
    shoeTrim: '#fff',
    sleeve: 'short',
    hoodie: false,
    patches: false,
    skirt: false,
    ringer: '#f09eb8',
  },
  'purple-pj': {
    top: '#a97dad',
    topShade: '#895f8e',
    bottom: '#a97dad',
    shoe: '#8f6494',
    shoeTrim: '#d8bddc',
    sleeve: 'long',
    hoodie: false,
    patches: false,
    skirt: false,
    pjPlaid: true,
  },
  'cream-skirt': {
    top: '#f2ead9',
    topShade: '#d9ceb9',
    bottom: '#2f2d34',
    shoe: '#2d2b32',
    shoeTrim: '#fff',
    sleeve: 'long',
    hoodie: false,
    patches: false,
    skirt: true,
  },
  'cream-brown': {
    top: '#f3ead6',
    topShade: '#dfd1b8',
    bottom: '#8b664b',
    shoe: '#8a6346',
    shoeTrim: '#f5ede0',
    sleeve: 'long',
    hoodie: false,
    patches: false,
    skirt: true,
    cableCardi: true,
    sockColor: '#f5eddc',
    pleatColor: '#5e412d',
  },
  'brown-cargo': {
    top: '#9c785c',
    topShade: '#7d5d45',
    bottom: '#b5a282',
    shoe: '#8c694d',
    shoeTrim: '#f7f1e6',
    sleeve: 'long',
    hoodie: true,
    patches: false,
    skirt: false,
    cargo: true,
  },
};

function drawMomoFront(
  ctx: CanvasRenderingContext2D,
  pal: Palette,
  st: RenderState
) {
  const { ink, hair } = pal;
  const skin = st.skinOverride ?? pal.skin;
  const pink = '#f5a9c3';
  const shade = '#df87a6';
  const theme = MOMO_THEMES[st.momoOutfit];
  const top = theme.top;
  const topShade = theme.topShade;
  const jean = theme.bottom;
  const s = Math.sin(st.phase * TAU);

  ctx.save();
  ctx.translate(s * 9 * st.gait, -Math.abs(Math.cos(st.phase * TAU)) * 9 * st.gait);

  // Back hair (locked to head neck pivot so head never shifts off hair when tilting or talking!)
  if (!st.headOnly) {
    ctx.save();
    ctx.translate(0, st.dy);
    rotateAt(ctx, 378, 400, st.headTilt, () => {
      drawPivot(ctx, 378, 400, st.pivots);
      foPath(
        ctx,
        'M378,40C280,40 228,95 226,200C224,300 235,370 218,440C205,495 222,510 212,560C205,605 180,635 182,668C205,685 232,672 240,650C245,682 285,668 292,630C300,648 325,635 330,600L430,600C440,640 462,655 476,632C485,675 522,685 534,652C548,685 572,678 579,650C545,625 540,590 552,550C565,500 520,470 532,400C542,330 532,270 530,200C526,95 475,40 378,40Z',
        hair,
        ink,
        4
      );
      strokePath(ctx, 'M240,650Q262,610 250,560M534,652Q505,610 515,550', ink, 4);
    });
    ctx.restore();
  }
  if (st.backHairOnly) {
    ctx.restore();
    return;
  }

  // Legs (left & mirrored right)
  if (!st.headOnly) {
  for (const [isRight, mir] of [[false, false], [true, true]] as const) {
    const v = (isRight ? -s : s) * st.gait;
    const lift = Math.max(0, v);
    const plant = Math.max(0, -v);
    ctx.save();
    if (mir) {
      ctx.translate(pal.limbMirrorAxis, 0);
      ctx.scale(-1, 1);
    }
    rotateAt(ctx, 335, 735, -2.5 * plant, () => {
      drawPivot(ctx, 335, 735, st.pivots);
      ctx.save();
      ctx.translate(0, 945);
      ctx.scale(1, 1 - 0.13 * lift + 0.025 * plant);
      ctx.translate(0, -945);
      drawPivot(ctx, 320, 945, st.pivots);
      ctx.save();
      ctx.translate(310, 1215);
      ctx.scale(1 + 0.07 * plant, 1 - 0.2 * lift + 0.07 * plant);
      ctx.translate(-310, -1215);
      drawPivot(ctx, 310, 1215, st.pivots);
      if (st.momoOutfit === 'purple-pj') {
        foPath(ctx, 'M278,1282C272,1255 292,1238 318,1238C344,1238 358,1256 355,1282Q316,1308 278,1282Z', theme.shoe, ink);
        foPath(ctx, 'M286,1268Q316,1244 346,1268Q316,1280 286,1268Z', theme.shoeTrim, ink);
      } else {
        foPath(ctx, 'M280,1280C278,1250 288,1225 295,1205L340,1205C345,1235 352,1250 352,1282Q316,1305 280,1280Z', theme.shoe, ink);
        foPath(ctx, 'M281,1275C285,1248 347,1248 351,1275C358,1310 274,1310 281,1275Z', theme.shoeTrim, ink);
        strokePath(ctx, 'M301,1220L333,1232M333,1220L301,1232M300,1237L334,1248M334,1237L300,1248', ink);
      }
      ctx.restore();
      if (theme.skirt) {
        fillPath(ctx, 'M296,945C294,1040 298,1120 297,1180H344C348,1120 352,1040 352,945Z', skin);
        strokePath(ctx, 'M296,945C294,1040 298,1120 297,1180M352,945C352,1040 348,1120 344,1180', ink);
        foPath(ctx, 'M294,1138Q320,1148 347,1138L345,1212Q320,1220 294,1212Z', theme.sockColor ?? '#fff', ink);
      } else {
        fillPath(ctx, 'M268,945C262,1040 250,1130 243,1220Q305,1242 372,1220C372,1130 369,1040 372,945Q320,915 268,945Z', jean);
        if (theme.pjPlaid) {
          strokePath(ctx, 'M295,940L280,1225M335,940L328,1225M255,1010H370M250,1080H370M246,1150H370', 'rgba(255,255,255,0.45)', 5);
          strokePath(ctx, 'M275,975H370M252,1045H370M248,1115H370M245,1185H370', 'rgba(92,58,98,0.45)', 4);
        }
        strokePath(ctx, 'M268,945C262,1040 250,1130 243,1220Q305,1242 372,1220C372,1130 369,1040 372,945M248,1195Q305,1214 370,1197', ink);
        if (theme.patches) strokePath(ctx, 'M270,1170q18,20 45,18', ink);
        if (theme.cargo) {
          foPath(ctx, 'M252,1015H296V1090H252Z', '#a18e70', ink);
          strokePath(ctx, 'M252,1034H296', ink);
        }
      }
      ctx.restore();
      if (theme.skirt) {
        fillPath(ctx, 'M304,820C298,870 296,910 296,948H352C354,910 356,870 358,820Z', skin);
        strokePath(ctx, 'M304,820C298,870 296,910 296,948M358,820C356,870 354,910 352,948', ink);
      } else {
        fillPath(ctx, 'M311,715C300,730 293,750 292,762C285,820 275,880 268,945Q320,978 372,945C375,890 379,850 381,802L381,715Z', jean);
        if (theme.pjPlaid) {
          strokePath(ctx, 'M302,750L288,950M340,730L334,955M280,810H378M274,880H374', 'rgba(255,255,255,0.45)', 5);
        }
        strokePath(ctx, 'M292,760C283,820 275,880 268,945M372,945C375,890 379,850 381,802', ink);
      }
    });
    if (theme.patches) {
      if (!isRight) {
        foPath(ctx, 'M303,985C325,975 340,1000 322,1025Q303,1050 286,1025C265,998 282,975 303,985Z', '#e8485f', ink);
        foPath(ctx, 'M303,988Q290,995 282,983Q297,983 298,970Q308,977 306,983Q318,975 325,984Q315,996 303,988Z', '#6fae5a', ink);
        strokePath(ctx, 'M293,1005v2M307,1000v2M319,1008v2M298,1022v2M311,1018v2', '#fff', 4);
        foPath(ctx, 'M278,1115C240,1090 260,1065 278,1083C296,1065 316,1090 278,1115Z', pink, ink);
      } else {
        foPath(ctx, 'M284,1075C246,1050 266,1025 284,1043C302,1025 322,1050 284,1075Z', pink, ink);
      }
    }
    ctx.restore();
  }

  // Torso (with hidden overlap flap behind jeans waistband!)
  ctx.save();
  ctx.translate(0, st.dy);
  fillPath(ctx, 'M310,620H452L458,750H304Z', skin);
  strokePath(ctx, 'M313,665Q308,690 304,720M449,665Q454,690 458,720', ink);
  foPath(ctx, 'M350,385L348,445L315,460L320,520H440L445,460L408,445L406,385Z', skin, ink);
  fillPath(ctx, 'M350,388Q376,415 406,388L406,412Q378,432 350,410Z', '#e2976f');

  if (theme.hoodie) {
    foPath(ctx, 'M325,480L360,495L380,515L402,495L437,480L448,665Q381,676 314,665Z', '#fff', ink);
    foPath(ctx, 'M342,438C300,450 270,470 268,510L305,560L305,648Q340,656 370,648L370,505Z', top, ink);
    foPath(ctx, 'M416,438C462,450 492,470 494,510L458,560L458,648Q425,656 392,648L392,505Z', top, ink);
    fillPath(ctx, 'M307,628Q340,636 368,628V646Q340,653 307,646ZM394,628Q425,636 456,628V646Q425,653 394,646Z', topShade);
    foPath(ctx, 'M342,430Q305,450 318,470Q340,495 370,510L372,490Q340,462 352,432ZM416,430Q453,450 444,470Q422,495 392,510L390,490Q420,462 406,432Z', top, ink);
    strokePath(ctx, 'M370,510V655M392,510V655M346,490V575M411,490V575M318,630v17M334,632v18M350,632v18M412,632v18M428,632v18M444,630v17', ink);
    ctx.save();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.setLineDash([1, 8]);
    ctx.stroke(P('M375,515V650M387,515V650'));
    ctx.restore();
    circle(ctx, 346, 575, 6, '#fff', ink, 4);
    circle(ctx, 411, 575, 6, '#fff', ink, 4);
    if (theme.patches) {
      foPath(ctx, 'M437,522C460,515 462,540 437,558C412,540 414,515 437,522Z', '#e8485f', ink);
      strokePath(ctx, 'M430,533v1M443,531v1M437,544v1', '#fff', 3);
      foPath(ctx, 'M424,523Q437,520 437,509Q441,520 452,523Q437,533 424,523Z', '#6fae5a', ink);
    }
  } else {
    // Fitted / relaxed tee, long-sleeve top, cream sweater, or purple plaid PJ button-up
    const hemY = st.momoOutfit === 'ringer' ? 644 : (st.momoOutfit === 'cream-skirt' || st.momoOutfit === 'cream-brown') ? 726 : 700;
    foPath(
      ctx,
      `M336,442Q380,478 424,442C462,452 484,476 488,518L460,565L454,${hemY}Q380,${hemY + 18} 308,${hemY}L302,565L274,518C278,476 300,452 336,442Z`,
      top,
      ink
    );
    if (theme.pjPlaid) {
      strokePath(ctx, 'M340,460V700M380,465V708M420,460V700M304,530H458M306,595H456M308,655H454', 'rgba(255,255,255,0.42)', 6);
      strokePath(ctx, 'M320,480V700M360,470V705M400,470V705M440,480V700M306,560H456M308,625H454', 'rgba(92,58,98,0.42)', 4);
      // PJ notch collar + buttons + chest pocket
      foPath(ctx, 'M338,440L380,502L356,522L318,468Z', topShade, ink);
      foPath(ctx, 'M422,440L380,502L404,522L442,468Z', topShade, ink);
      strokePath(ctx, 'M380,502V706', ink, 4);
      for (const by of [545, 588, 631, 672]) circle(ctx, 380, by, 5, '#f2e8f6', ink, 3);
      foPath(ctx, 'M408,540H442V584H408Z', top, ink);
    } else if (theme.ringer) {
      strokePath(ctx, 'M336,444Q380,484 424,444', theme.ringer, 14);
      strokePath(ctx, 'M336,444Q380,484 424,444', ink, 3.5);
    } else {
      strokePath(ctx, 'M336,444Q380,482 424,444', ink, 4);
      if (st.momoOutfit === 'cream-skirt') {
        fillPath(ctx, `M308,${hemY - 26}Q380,${hemY - 12} 454,${hemY - 26}V${hemY}Q380,${hemY + 14} 308,${hemY}Z`, topShade);
        strokePath(ctx, `M326,${hemY - 22}v24M346,${hemY - 19}v24M366,${hemY - 17}v24M386,${hemY - 17}v24M406,${hemY - 19}v24M426,${hemY - 22}v24`, ink, 3);
      }
      if (theme.cableCardi) {
        // Inner cream tee panel
        foPath(ctx, `M350,452Q380,486 410,452L408,${hemY}H352Z`, '#faf5e8', ink, 3.5);
        // Ribbed cream cardigan placket edges + hem
        fillPath(ctx, `M308,${hemY - 26}Q380,${hemY - 12} 454,${hemY - 26}V${hemY}Q380,${hemY + 14} 308,${hemY}Z`, topShade);
        foPath(ctx, `M342,452H362V${hemY + 4}H342Z`, top, ink, 3.5);
        foPath(ctx, `M398,452H418V${hemY + 4}H398Z`, top, ink, 3.5);
        // Soft cable-knit vertical braid hints
        strokePath(ctx, `M326,482Q319,520 328,558Q320,596 329,634Q322,668 328,700M434,482Q441,520 432,558Q440,596 431,634Q438,668 432,700`, '#d4c3a4', 4);
        // Ribbed hem tick marks
        strokePath(ctx, `M320,${hemY - 22}v22M336,${hemY - 19}v22M424,${hemY - 19}v22M440,${hemY - 22}v22`, '#c2b090', 3);
        // 4 warm brown wooden buttons down the right placket
        for (const by of [536, 588, 640, 692]) {
          circle(ctx, 408, by, 7, '#9e734e', ink, 3);
        }
      }
      if (st.momoOutfit === 'black-olive') {
        strokePath(ctx, 'M334,555Q380,572 428,552', 'rgba(255,255,255,0.16)', 4);
      }
      if (st.momoOutfit === 'lavender-star') {
        foPath(
          ctx,
          'M380,524L393,562L433,562L400,586L413,624L380,600L347,624L360,586L327,562L367,562Z',
          '#ffe04d',
          ink,
          4
        );
      }
      if (st.momoOutfit === 'sage-cream') {
        strokePath(
          ctx,
          'M334,470V692M358,476V696M380,478V698M402,476V696M426,470V692',
          'rgba(44, 82, 58, 0.28)',
          4
        );
      }
    }
  }
  ctx.restore();

  // Hips / pelvis (or black pleated mini skirt for cream-skirt)
  if (theme.skirt) {
    const skBot = theme.cableCardi ? 948 : 884;
    const skMid = theme.cableCardi ? 964 : 896;
    const skPleat = theme.pleatColor ?? '#17151c';
    foPath(ctx, `M304,696Q381,688 458,696L502,${skBot}Q440,${skMid + 6} 381,${skMid}Q322,${skMid + 6} 260,${skBot}Z`, jean, ink);
    strokePath(ctx, `M330,700L298,${skBot + 8}M360,700L344,${skMid + 2}M381,700V${skMid}M402,700L418,${skMid + 2}M432,700L464,${skBot + 8}`, skPleat, 4);
  } else {
    fillPath(ctx, 'M310,688Q381,678 452,688C462,715 466,735 470,760Q465,815 381,795Q300,815 292,760C296,735 300,715 310,688Z', jean);
    if (theme.pjPlaid) {
      strokePath(ctx, 'M340,686V798M381,682V795M422,686V798M298,740H466', 'rgba(255,255,255,0.42)', 5);
    }
    strokePath(ctx, 'M292,762C296,735 300,715 310,688Q381,678 452,688C462,715 466,735 470,762M308,714Q381,704 454,714M381,716V795M381,775Q402,772 402,745V716M306,718Q315,755 350,745M456,718Q447,755 412,745M330,684v32M432,684v32', ink);
    circle(ctx, 385, 699, 7, theme.pjPlaid ? topShade : '#fff', ink, 4);
  }

  // Arms (left & mirrored right)
  for (const [isRight, mir] of [[false, false], [true, true]] as const) {
    if (isRight && st.hideRightArm) continue;
    if (!isRight && st.hideLeftArm) continue;
    const a = st.arms[isRight ? 1 : 0];
    ctx.save();
    ctx.translate(0, st.dy);
    if (mir) {
      ctx.translate(pal.limbMirrorAxis, 0);
      ctx.scale(-1, 1);
    }
    rotateAt(ctx, 294, 500, a[0], () => {
      drawPivot(ctx, 294, 500, st.pivots);
      const sleeveCol = theme.sleeve === 'short' ? skin : top;
      circle(ctx, 256, 632, theme.sleeve === 'short' ? 22 : 34, sleeveCol, theme.sleeve === 'short' ? undefined : ink, 4);
      rotateAt(ctx, 256, 632, a[1], () => {
        drawPivot(ctx, 256, 632, st.pivots);
        rotateAt(ctx, 232, 752, a[2], () => {
          drawPivot(ctx, 232, 752, st.pivots);
          foPath(ctx, 'M218,745C205,775 188,800 190,825Q196,838 204,822L208,805L202,838Q208,848 216,835L224,815L220,840Q228,848 233,834L240,808Q246,825 253,820Q258,785 248,750Z', skin, ink);
          if (st.showPhone && isRight) drawPhone(ctx, ink, 770, st.phoneGlow);
        });
        if (theme.sleeve === 'short') {
          fillPath(ctx, 'M236,632L216,748L252,756L278,632Z', skin);
          strokePath(ctx, 'M236,632L216,748M278,632L252,756', ink);
        } else {
          fillPath(ctx, 'M222,632C222,587 290,587 290,632C296,690 285,730 258,760L212,750L203,728C195,695 222,665 222,632Z', top);
          strokePath(ctx, 'M222,632C222,665 195,695 203,728L212,750M290,632C296,690 285,730 258,760M258,742Q266,725 280,715', ink);
          foPath(ctx, 'M210,742Q234,756 262,754L256,778Q228,782 206,766Z', topShade, ink);
          if (theme.hoodie) strokePath(ctx, 'M220,752l-3,17M233,756l-2,19M246,757l-2,19', ink);
        }
      });
      if (theme.sleeve === 'short') {
        fillPath(ctx, 'M304,545L278,632L236,632L250,550Z', skin);
        strokePath(ctx, 'M250,550L236,632M304,545L278,632', ink);
        foPath(ctx, 'M322,462C276,466 250,502 240,558Q272,576 306,558L325,480Z', top, ink);
        if (theme.ringer) {
          strokePath(ctx, 'M242,556Q272,574 304,556', theme.ringer, 14);
          strokePath(ctx, 'M242,556Q272,574 304,556', ink, 3.5);
        }
      } else {
        fillPath(ctx, 'M322,462C275,465 250,500 240,545C232,575 222,600 222,632C222,677 290,677 290,632C290,605 296,575 304,545L325,480Z', top);
        strokePath(ctx, 'M322,462C275,465 250,500 240,545C232,575 222,600 222,632M290,632C290,605 296,575 304,540', ink);
      }
    });
    ctx.restore();
  }
  } // end if (!st.headOnly)

  // Head rig
  ctx.save();
  ctx.translate(0, st.dy);
  rotateAt(ctx, 378, 400, st.headTilt, () => {
    drawPivot(ctx, 378, 400, st.pivots);
    foPath(ctx, 'M255,200C255,130 305,100 376,100C448,100 497,130 498,205C500,250 503,290 492,325C475,382 430,409 378,409C325,409 278,384 260,328C250,295 255,245 255,200Z', skin, ink);
    if (!st.noBlush) {
      ctx.save();
      ctx.globalAlpha = pal.blushAlpha;
      ellipse(ctx, 291, 330, 25, 15, pal.blush);
      ellipse(ctx, 463, 330, 25, 15, pal.blush);
      ctx.restore();
    }
    strokePath(ctx, 'M372,318Q370,330 379,328', ink);

    drawFrontEye(ctx, 'momo', pal, st.lidLeft, st.lookX, st.lookY, false, st.pupilScale, skin);
    drawFrontEye(ctx, 'momo', pal, st.lidRight, st.lookX, st.lookY, true, st.pupilScale, skin);
    drawMouth(ctx, st.mouth, ink, st.mouthOpen, st.lookX);

    if (st.foreheadShadow > 0.01) {
      ctx.save();
      ctx.clip(P('M255,200C255,130 305,100 376,100C448,100 497,130 498,205C500,250 503,290 492,325C475,382 430,409 378,409C325,409 278,384 260,328C250,295 255,245 255,200Z'));
      ctx.fillStyle = `rgba(12, 28, 44, ${(st.foreheadShadow * 0.56).toFixed(3)})`;
      ctx.fillRect(230, 95, 295, 175);
      ctx.restore();
    }

    // Front hair + glossy highlights
    fillPath(ctx, 'M392,52C305,48 248,100 248,200L250,272C290,258 345,225 372,188C392,165 402,140 404,120Z', hair);
    fillPath(ctx, 'M392,52C465,52 505,105 503,205L501,262C488,232 470,212 445,200C420,188 405,155 404,120C385,100 378,75 392,52Z', hair);
    strokePath(ctx, 'M250,272C290,258 345,225 372,188C392,165 402,140 404,120C405,155 420,188 445,200C470,212 488,232 501,262', ink);
    strokePath(ctx, 'M288,110Q325,75 380,72M422,82Q455,92 472,115', '#77666b', 13);

    drawFrontBrow(ctx, 'momo', pal, st.browLeftY, st.browLeftTilt, false, st.pivots);
    drawFrontBrow(ctx, 'momo', pal, st.browRightY, st.browRightTilt, true, st.pivots);

    // Twin pastel pink notched bows
    rotateAt(ctx, 232, 180, Math.sin(st.time * 2.1) * 3, () => {
      drawPivot(ctx, 232, 180, st.pivots);
      foPath(ctx, 'M222,185Q212,280 191,386L212,374L230,388Q236,280 245,188ZM232,180L188,153V208ZM232,180L280,160L276,200Z', pink, ink);
      fillPath(ctx, 'M230,195Q226,290 214,368L224,375Q230,280 240,195Z', shade);
      circle(ctx, 232, 180, 10, shade, ink);
    });
    rotateAt(ctx, 520, 180, -Math.sin(st.time * 2.1 + 1) * 3, () => {
      drawPivot(ctx, 520, 180, st.pivots);
      foPath(ctx, 'M507,188Q516,280 522,388L540,374L561,386Q540,280 530,185ZM520,180L472,160L476,200ZM520,180L564,153V208Z', pink, ink);
      fillPath(ctx, 'M522,195Q526,290 538,368L530,377Q522,280 512,195Z', shade);
      circle(ctx, 520, 180, 10, shade, ink);
    });
  });
  ctx.restore();
  ctx.restore();
}

function drawMomoSide(ctx: CanvasRenderingContext2D, pal: Palette, st: RenderState) {
  const { ink, skin, hair } = pal;
  const theme = MOMO_THEMES[st.momoOutfit];
  const pink = theme.top;
  const shade = theme.topShade;
  const jean = theme.bottom;

  const S = 118 * st.gait;
  const a = footTarget(st.phase, S);
  const b = footTarget((st.phase + 0.5) % 1, S);
  const reach = (x: number) => Math.sqrt(Math.max(1, 494 * 494 - x * x));
  const hy = st.seated
    ? 852 - st.breath
    : 1235 - Math.min(493, reach(a[0]), reach(b[0]));
  const lerpF = (f: [number, number, number], rest: number): [number, number, number] => [
    rest + (f[0] - rest) * st.gait,
    1235 + (f[1] - 1235) * st.gait,
    f[2] * st.gait,
  ];
  const nearIK = solveIK(385, hy, ...lerpF(a, 8));
  const farIK = solveIK(372, hy, ...lerpF(b, -12));
  const dy = st.seated ? hy - 742 : hy - 742 - st.breath;
  const swing = Math.cos(st.phase * TAU) * st.gait;
  const isShort = theme.sleeve === 'short';

  const drawLeg = (ik: ReturnType<typeof solveIK>, near: boolean) => {
    ctx.save();
    if (!near) ctx.filter = 'brightness(0.86)';
    if (st.seated) {
      // Natural 90° bent seated teen leg: horizontal thigh across chair -> vertical shin -> sneaker flat on floor!
      ctx.translate(ik.hx + (near ? 0 : 10), hy);
      rotateAt(ctx, 0, 0, -88, () => {
        const th = sideJeanPath(50, 38, 224);
        fillPath(ctx, th.fill, jean);
        strokePath(ctx, th.line, ink);
        ctx.save();
        ctx.translate(0, 224);
        rotateAt(ctx, 0, 0, 88, () => {
          ctx.save();
          ctx.translate(0, 372);
          rotateAt(ctx, 0, 0, 0, () => {
            foPath(ctx, 'M-34,-30Q0,-42 28,-22Q45,0 80,12Q104,24 98,45H-38Q-48,5 -34,-30Z', theme.shoe, ink);
            foPath(ctx, 'M-42,42H100Q104,66 80,68H-30Q-46,64 -42,42Z', '#fff', ink);
            strokePath(ctx, 'M16,-20L34,-30M30,-6L50,-16M46,4L64,-6', ink);
          });
          ctx.restore();
          const sh = sideJeanPath(38, 52, 364);
          fillPath(ctx, sh.fill, jean);
          strokePath(ctx, sh.line, ink);
          if (near && theme.hoodie) {
            foPath(ctx, 'M10,45C35,35 48,65 30,88Q12,112 -6,86C-22,60 -10,38 10,45Z', '#e8485f', ink);
            foPath(ctx, 'M-5,48L10,40L12,28L19,42L35,48L12,56Z', '#6fae5a', ink);
            strokePath(ctx, 'M-44,322Q0,338 46,324', ink);
          }
        });
        ctx.restore();
      });
      ctx.restore();
      return;
    }
    ctx.translate(ik.hx, ik.hy);
    rotateAt(ctx, 0, 0, ik.hip, () => {
      const th = sideJeanPath(52, 40, 245);
      fillPath(ctx, th.fill, jean);
      strokePath(ctx, th.line, ink);
      ctx.save();
      ctx.translate(0, 245);
      rotateAt(ctx, 0, 0, ik.knee, () => {
        ctx.save();
        ctx.translate(0, 250);
        rotateAt(ctx, 0, 0, ik.ankle, () => {
          foPath(ctx, 'M-34,-30Q0,-42 28,-22Q45,0 80,12Q104,24 98,45H-38Q-48,5 -34,-30Z', theme.shoe, ink);
          foPath(ctx, 'M-42,42H100Q104,66 80,68H-30Q-46,64 -42,42Z', '#fff', ink);
          strokePath(ctx, 'M16,-20L34,-30M30,-6L50,-16M46,4L64,-6', ink);
        });
        ctx.restore();
        const sh = sideJeanPath(40, 58, 238);
        fillPath(ctx, sh.fill, jean);
        strokePath(ctx, sh.line, ink);
        if (near && theme.hoodie) {
          foPath(ctx, 'M10,45C35,35 48,65 30,88Q12,112 -6,86C-22,60 -10,38 10,45Z', '#e8485f', ink);
          foPath(ctx, 'M-5,48L10,40L12,28L19,42L35,48L12,56Z', '#6fae5a', ink);
          foPath(ctx, 'M5,165C-28,142 -10,120 5,137C22,120 40,142 5,165Z', pink, ink);
          strokePath(ctx, 'M-48,205Q0,222 52,208', ink);
        }
      });
      ctx.restore();
    });
    ctx.restore();
  };

  const drawArm = (x: number, d: number, near: boolean) => {
    const typingBob = st.seated ? Math.sin(st.time * 6.5 + (near ? 0 : 1.4)) * 3.5 : 0;
    const up = st.seated ? -24 + (near ? 0 : -6) : swing * d * 26;
    const elbow = st.seated ? -56 + typingBob : -10 - Math.max(0, -up) * 0.6;
    ctx.save();
    if (!near) ctx.filter = 'brightness(0.86)';
    ctx.translate(x + (st.seated && !near ? 14 : 0), 492 + dy);
    rotateAt(ctx, 0, 0, up, () => {
      if (isShort) {
        foPath(ctx, 'M-22,25L-18,128Q0,142 20,128L22,25Z', skin, ink);
        foPath(ctx, 'M-30,-4C-34,26 -34,54 -28,74Q0,92 28,74C32,54 32,26 26,-4Q0,-28 -30,-4Z', pink, ink);
      } else {
        foPath(ctx, 'M-30,0C-34,45 -36,90 -32,130Q0,160 32,130C32,90 34,40 28,0Q0,-30 -30,0Z', pink, ink);
      }
      ctx.save();
      ctx.translate(0, 130);
      rotateAt(ctx, 0, 0, elbow, () => {
        ctx.save();
        ctx.translate(0, 118);
        rotateAt(ctx, 0, 0, st.seated ? 6 : up * 0.2, () => {
          foPath(ctx, 'M-18,-8C-22,25 -16,55 -2,70Q8,74 8,58L10,40Q24,52 30,45Q28,25 18,10L17,-8Z', skin, ink);
        });
        ctx.restore();
        if (isShort) {
          circle(ctx, 0, 0, 20, skin);
          fillPath(ctx, 'M-20,0C-24,45 -22,82 -16,118H16C22,82 24,45 20,0Z', skin);
          strokePath(ctx, 'M-20,0C-24,45 -22,82 -16,118M20,0C24,45 22,82 16,118', ink);
        } else {
          circle(ctx, 0, 0, 30, pink);
          fillPath(ctx, 'M-30,0C-40,45 -40,80 -24,100H24C40,80 36,40 30,0Z', pink);
          strokePath(ctx, 'M-30,0C-40,45 -40,80 -24,100M30,0C36,40 40,80 24,100', ink);
          foPath(ctx, 'M-24,98Q0,108 24,98L20,120Q0,128 -20,120Z', shade, ink);
        }
      });
      ctx.restore();
    });
    ctx.restore();
  };

  // Back hair (locked to side head neck pivot!)
  ctx.save();
  ctx.translate(0, dy);
  rotateAt(ctx, 385, 400, Math.sin(st.phase * TAU * 2) * st.gait + st.headTilt * 0.4, () => {
    foPath(ctx, 'M385,45C270,40 220,130 232,250C240,340 215,430 220,500C225,570 185,610 160,665Q200,682 228,660Q232,695 275,672Q290,705 325,668Q360,690 382,650C350,590 395,500 390,420L470,220C470,110 450,50 385,45Z', hair, ink);
  });
  ctx.restore();

  if (!st.hideRightArm) drawArm(380, -1, false);
  drawLeg(farIK, false);
  drawLeg(nearIK, true);

  // Torso & hips
  ctx.save();
  ctx.translate(0, dy);
  foPath(ctx, 'M360,385V460H410V392Z', skin, ink);
  if (theme.hoodie) {
    fillPath(ctx, 'M328,610H425V720H328Z', skin);
    foPath(ctx, 'M335,500L425,480L428,665Q380,678 330,665Z', '#fff', ink);
    foPath(ctx, 'M352,440C305,455 310,540 325,640Q375,655 418,640L416,590Q450,540 420,470L400,440Q380,470 352,440Z', pink, ink);
    foPath(ctx, 'M360,432C300,420 278,455 295,500Q330,505 368,462Z', pink, ink);
    foPath(ctx, 'M325,625Q375,640 418,625V648Q375,662 325,648Z', shade, ink);
    strokePath(ctx, 'M405,455V640M392,465V560', ink);
    foPath(ctx, 'M420,515C438,508 442,532 424,550C408,535 406,510 420,515Z', '#e8485f', ink);
  } else {
    // Clean fitted teen tee / top tucked neatly into jeans
    foPath(ctx, 'M346,442C306,462 312,566 328,700Q378,714 426,700L428,596Q448,540 422,468L402,442Q376,468 346,442Z', pink, ink);
    foPath(ctx, 'M326,642Q378,656 426,642L426,700Q378,714 328,700Z', shade, ink);
  }
  foPath(ctx, 'M330,690Q378,682 424,690Q440,740 428,780Q378,815 328,780Q312,735 330,690Z', jean, ink);
  strokePath(ctx, 'M330,712Q378,704 427,712M395,712Q392,745 424,748', ink);
  ctx.restore();

  if (!st.hideRightArm) drawArm(372, 1, true);

  // Side head
  ctx.save();
  ctx.translate(0, dy);
  rotateAt(ctx, 385, 400, Math.sin(st.phase * TAU * 2) * st.gait + st.headTilt * 0.4, () => {
    foPath(ctx, 'M300,190C310,110 450,90 488,180C500,215 492,255 500,285L514,318Q510,330 494,330Q495,375 450,400Q400,420 355,385C310,350 295,270 300,190Z', skin, ink);
    ctx.save();
    ctx.globalAlpha = pal.blushAlpha;
    ellipse(ctx, 424, 338, 23, 15, pal.blush);
    ctx.restore();
    drawSideEye(ctx, 452, 25, pal.iris, pal, st.lid, st.lookX, st.lookY);
    ctx.save();
    ctx.translate(0, st.browY);
    rotateAt(ctx, 453, 222, st.browTilt * 0.4, () => {
      strokePath(ctx, 'M426,230Q452,214 480,226', ink);
    });
    ctx.restore();
    ctx.save();
    ctx.translate(473, 361);
    ctx.scale(0.5, 0.62);
    ctx.translate(-378, -361);
    drawMouth(ctx, st.mouth, ink, st.mouthOpen, st.lookX);
    ctx.restore();
    foPath(ctx, 'M390,48C290,48 238,115 248,230C255,320 290,390 280,480C275,540 295,570 320,590C305,520 345,460 335,380L332,270Q345,250 362,268Q372,225 410,190Q435,165 440,130Q450,190 497,230C515,130 475,48 390,48Z', hair, ink);
    foPath(ctx, 'M335,268C300,250 292,330 338,330', skin, ink);
    foPath(ctx, 'M350,250Q372,330 362,420Q358,470 382,500Q335,480 340,410Q345,330 330,265Z', hair, ink);
    strokePath(ctx, 'M330,95Q370,68 420,76', '#77666b', 12);
    rotateAt(ctx, 335, 190, 9 * st.gait + Math.sin(st.time * 3) * 3, () => {
      foPath(ctx, 'M327,195Q325,280 300,370L318,358L332,372Q345,280 343,195ZM335,190L295,165V212ZM335,190L378,170L376,212Z', pink, ink);
      circle(ctx, 335, 190, 10, shade, ink);
    });
  });
  ctx.restore();
}

// =========================================================================
// 2. TORI (yellow-dress-girl-puppet)
// =========================================================================

interface ToriTheme {
  dress: string;
  top: string;
  bottom: string;
  shoe: string;
  sock: string;
  mode: 'dress' | 'pj' | 'tee-pants' | 'plaid-skirt' | 'star-cargo' | 'orange-skirt' | 'mint-dress';
}

const TORI_THEMES: Record<ToriOutfitId, ToriTheme> = {
  'yellow-dress': { dress: '#fcc84a', top: '#fcc84a', bottom: '#fcc84a', shoe: '#fcc84a', sock: '#fbe3e6', mode: 'dress' },
  'coral-pj': { dress: '#f69382', top: '#f69382', bottom: '#f69382', shoe: '#ea7a68', sock: '#ffe4dc', mode: 'pj' },
  'mint-plum': { dress: '#8fe0bd', top: '#8fe0bd', bottom: '#7a5374', shoe: '#6c4866', sock: '#f3e8f0', mode: 'tee-pants' },
  'teal-jeans': { dress: '#4dc4be', top: '#4dc4be', bottom: '#5c87b5', shoe: '#e8eef5', sock: '#fff', mode: 'tee-pants' },
  'red-plaid': { dress: '#c43e46', top: '#fffaf7', bottom: '#c43e46', shoe: '#b8323a', sock: '#fff', mode: 'plaid-skirt' },
  'blue-star': { dress: '#446bd4', top: '#446bd4', bottom: '#3c3c44', shoe: '#2e2e34', sock: '#fff', mode: 'star-cargo' },
  'orange-denim': { dress: '#f58238', top: '#f58238', bottom: '#5278a6', shoe: '#f5b844', sock: '#fff', mode: 'orange-skirt' },
  'mint-dress': { dress: '#a2dfc5', top: '#a2dfc5', bottom: '#a2dfc5', shoe: '#7cc7a9', sock: '#fff', mode: 'mint-dress' },
};

function drawToriFront(ctx: CanvasRenderingContext2D, pal: Palette, st: RenderState) {
  const { ink, skin, hair } = pal;
  const theme = TORI_THEMES[st.toriOutfit];
  const dress = theme.dress;
  const sock = theme.sock;
  const isPants = theme.mode === 'pj' || theme.mode === 'tee-pants' || theme.mode === 'star-cargo';
  const s = Math.sin(st.phase * TAU);

  ctx.save();
  ctx.translate(s * 9 * st.gait, -Math.abs(Math.cos(st.phase * TAU)) * 9 * st.gait);

  // Back hair bun (locked to Tori head neck pivot!)
  ctx.save();
  ctx.translate(0, st.dy);
  rotateAt(ctx, 378, 405, st.headTilt, () => {
    drawPivot(ctx, 378, 105, st.pivots);
    ellipse(ctx, 377, 74, 58, 40, hair, ink, 4);
    strokePath(ctx, 'M345,48Q328,75 345,103M377,36Q362,70 372,104M410,48Q428,72 412,102M322,80q-14,2 -18,14M433,78q14,2 20,14', ink);
  });
  ctx.restore();

  // Legs
  for (const [isRight, mir] of [[false, false], [true, true]] as const) {
    const v = (isRight ? -s : s) * st.gait;
    const lift = Math.max(0, v);
    const plant = Math.max(0, -v);
    ctx.save();
    if (mir) {
      ctx.translate(pal.limbMirrorAxis, 0);
      ctx.scale(-1, 1);
    }
    rotateAt(ctx, 330, 850, -2.5 * plant, () => {
      drawPivot(ctx, 330, 850, st.pivots);
      ctx.save();
      ctx.translate(0, 1050);
      ctx.scale(1, 1 - 0.13 * lift + 0.025 * plant);
      ctx.translate(0, -1050);
      drawPivot(ctx, 325, 1050, st.pivots);
      ctx.save();
      ctx.translate(320, 1205);
      ctx.scale(1 + 0.07 * plant, 1 - 0.2 * lift + 0.07 * plant);
      ctx.translate(-320, -1205);
      drawPivot(ctx, 320, 1205, st.pivots);
      if (theme.mode === 'pj') {
        foPath(ctx, 'M278,1282C272,1255 292,1238 318,1238C344,1238 358,1256 355,1282Q316,1308 278,1282Z', theme.shoe, ink);
        foPath(ctx, 'M286,1268Q316,1244 346,1268Q316,1280 286,1268Z', '#ffc1b5', ink);
      } else {
        foPath(ctx, 'M302,1210H345C350,1245 356,1260 355,1275H279C280,1245 298,1240 302,1210Z', theme.shoe, ink);
        foPath(ctx, 'M279,1275C285,1245 350,1245 355,1275C362,1312 273,1312 279,1275Z', sock, ink);
        strokePath(ctx, 'M306,1220h34M304,1232h36M301,1244h40', ink);
      }
      ctx.restore();
      if (isPants) {
        fillPath(ctx, 'M274,945C268,1040 264,1130 260,1218Q310,1236 364,1218C366,1130 364,1040 364,945Z', theme.bottom);
        strokePath(ctx, 'M274,945C268,1040 264,1130 260,1218Q310,1236 364,1218C366,1130 364,1040 364,945', ink);
        if (theme.mode === 'pj') {
          strokePath(ctx, 'M263,1196Q312,1210 364,1196', '#ffe4dc', 5);
        } else if (theme.mode === 'tee-pants') {
          const cuffCol = st.toriOutfit === 'mint-plum' ? '#684362' : '#8bb0d6';
          foPath(ctx, 'M258,1184Q312,1196 366,1184L365,1218Q312,1230 260,1218Z', cuffCol, ink);
        } else if (theme.mode === 'star-cargo') {
          foPath(ctx, 'M264,1020H308V1090H264Z', '#2d2d34', ink);
          strokePath(ctx, 'M264,1038H308', ink);
        }
      } else {
        fillPath(ctx, 'M296,1050C292,1100 304,1150 303,1175H340C343,1120 352,1090 350,1050Z', skin);
        strokePath(ctx, 'M296,1050C292,1100 304,1150 303,1175M350,1050C352,1090 343,1120 340,1175', ink);
        foPath(ctx, 'M302,1172Q321,1178 341,1172L343,1212Q322,1220 302,1212Z', '#fff', ink);
      }
      ctx.restore();
      if (isPants) {
        fillPath(ctx, 'M302,718C288,765 280,860 274,948Q320,970 366,948C370,860 374,775 376,718Z', theme.bottom);
        strokePath(ctx, 'M302,718C288,765 280,860 274,948M376,718C374,775 370,860 366,948', ink);
      } else {
        circle(ctx, 323, 1050, 27, skin);
        fillPath(ctx, 'M292,850C290,930 297,990 296,1050H350C350,990 362,930 364,850Z', skin);
        strokePath(ctx, 'M292,850C290,930 297,990 296,1050M364,850C362,930 350,990 350,1050', ink);
      }
    });
    ctx.restore();
  }

  // Torso
  ctx.save();
  ctx.translate(0, st.dy);
  foPath(ctx, 'M354,385C355,430 345,448 312,460C285,470 272,490 270,540H486C484,490 470,470 444,460C412,448 402,430 402,385Z', skin, ink);
  if (theme.mode === 'dress') {
    foPath(ctx, 'M300,540H456C452,600 448,630 462,660Q440,690 378,680Q316,690 294,660C308,630 304,600 300,540Z', dress, ink);
    fillPath(ctx, 'M308,660H448L452,720H304Z', dress);
    foPath(ctx, 'M268,496Q378,515 490,496Q505,525 527,545Q505,560 488,548Q470,580 442,564Q410,582 378,564Q345,582 314,564Q286,580 268,548Q250,562 234,546Q255,525 268,496Z', dress, ink);
    strokePath(ctx, 'M310,515l-6,32M346,520l-2,30M410,520l2,30M448,515l6,32', ink);
  } else if (theme.mode === 'pj') {
    foPath(ctx, 'M316,458Q378,490 440,458L460,520L452,704Q378,722 304,704L296,520Z', theme.top, ink);
    foPath(ctx, 'M338,452L378,512L354,530L314,478Z', '#df7464', ink);
    foPath(ctx, 'M418,452L378,512L402,530L442,478Z', '#df7464', ink);
    strokePath(ctx, 'M378,512V712', ink, 4);
    strokePath(ctx, 'M306,684Q378,698 450,684', '#ffe4dc', 4.5);
    for (const by of [550, 594, 638, 680]) circle(ctx, 378, by, 5, '#ffe8e0', ink, 3);
    foPath(ctx, 'M405,546H439V588H405Z', theme.top, ink);
    strokePath(ctx, 'M405,556H439', '#ffe4dc', 3.5);
  } else if (theme.mode === 'mint-dress') {
    foPath(ctx, 'M312,502H444L456,686H300Z', theme.top, ink);
    foPath(ctx, 'M306,498Q378,514 450,498L450,526Q378,544 306,526Z', '#bfead8', ink);
    foPath(ctx, 'M316,456H332V506H316ZM424,456H440V506H424Z', theme.top, ink);
  } else {
    foPath(ctx, 'M324,454Q378,486 432,454L464,518L446,688Q378,704 310,688L292,518Z', theme.top, ink);
    if (theme.mode === 'plaid-skirt') {
      foPath(ctx, 'M336,452Q356,498 378,484Q360,518 326,488ZM420,452Q400,498 378,484Q396,518 430,488Z', '#fff', ink);
      for (const by of [530, 578, 626]) circle(ctx, 378, by, 5, '#e8e8ee', ink, 3);
    } else if (theme.mode === 'star-cargo') {
      // Bright yellow chest star
      foPath(ctx, 'M378,530L390,564L426,564L397,585L408,619L378,598L348,619L359,585L330,564L366,564Z', '#ffe04d', ink);
    } else if (theme.mode === 'orange-skirt') {
      // Front tie knot
      foPath(ctx, 'M378,668C354,650 342,684 366,690L352,718L374,704L378,690L382,704L404,718L390,690C414,684 402,650 378,668Z', '#e06c26', ink);
    }
  }
  ctx.restore();

  // Skirt / hips
  if (theme.mode === 'dress') {
    foPath(ctx, 'M310,688C285,730 270,780 258,850H498C486,780 472,730 448,688Z', dress, ink);
    foPath(ctx, 'M262,790C250,820 245,840 238,872Q260,890 290,870Q325,895 362,872Q400,895 436,872Q470,890 490,868Q505,878 518,868C505,830 495,805 488,790Q378,815 262,790Z', dress, ink);
    foPath(ctx, 'M245,862C240,885 235,900 228,915Q255,945 290,930Q325,960 365,942Q400,965 438,942Q470,955 495,930Q515,938 533,918C522,895 515,880 510,860Q470,890 436,872Q400,895 362,872Q325,895 290,870Q265,885 245,862Z', dress, ink);
    foPath(ctx, 'M308,672Q378,664 450,672V694Q378,686 308,694Z', dress, ink);
    strokePath(ctx, 'M330,700l-8,32M378,698v28M426,700l8,32M300,900l-8,30M378,905v35M456,900l8,30', ink);
  } else if (theme.mode === 'mint-dress') {
    foPath(ctx, 'M306,684C276,745 256,830 236,920Q308,950 378,936Q448,950 520,920C500,830 480,745 450,684Z', theme.top, ink);
    strokePath(ctx, 'M324,700L280,928M378,696V936M432,700L476,928', '#7ac7a8', 4);
  } else if (theme.mode === 'plaid-skirt') {
    foPath(ctx, 'M306,682Q378,674 450,682L506,906Q442,924 378,918Q314,924 250,906Z', theme.bottom, ink);
    strokePath(ctx, 'M330,688L290,912M360,686L344,916M396,686L412,916M426,688L466,912M284,760H472M266,830H490', 'rgba(255,220,220,0.45)', 5);
  } else if (theme.mode === 'orange-skirt') {
    foPath(ctx, 'M308,684Q378,676 448,684L478,892Q378,908 278,892Z', theme.bottom, ink);
    strokePath(ctx, 'M308,712Q378,704 448,712M378,712V898', ink, 4);
  } else {
    foPath(ctx, 'M308,684Q378,676 448,684C460,720 464,748 468,780Q378,808 288,780C292,748 296,720 308,684Z', theme.bottom, ink);
    if (theme.mode === 'pj') {
      strokePath(ctx, 'M306,708Q378,700 450,708', '#ffe4dc', 4.5);
    } else {
      strokePath(ctx, 'M308,712Q378,704 448,712M378,712V794', ink, 4);
      circle(ctx, 378, 699, 6, '#e5e7eb', ink, 3.5);
    }
  }

  // Arms
  for (const [isRight, mir] of [[false, false], [true, true]] as const) {
    if (isRight && st.hideRightArm) continue;
    if (!isRight && st.hideLeftArm) continue;
    const a = st.arms[isRight ? 1 : 0];
    ctx.save();
    ctx.translate(0, st.dy);
    if (mir) {
      ctx.translate(pal.limbMirrorAxis, 0);
      ctx.scale(-1, 1);
    }
    rotateAt(ctx, 290, 525, a[0], () => {
      drawPivot(ctx, 290, 525, st.pivots);
      circle(ctx, 262, 648, 18, skin);
      rotateAt(ctx, 262, 648, a[1], () => {
        drawPivot(ctx, 262, 648, st.pivots);
        rotateAt(ctx, 232, 765, a[2], () => {
          drawPivot(ctx, 232, 765, st.pivots);
          foPath(ctx, 'M220,755C205,780 190,800 188,838Q196,848 204,832L213,810L207,842Q215,852 222,836L228,815L228,838Q236,844 240,830L244,808L250,822Q260,825 256,805Q255,780 245,765Z', skin, ink);
          if (st.showPhone && isRight) drawPhone(ctx, ink, 775, st.phoneGlow);
        });
        fillPath(ctx, 'M244,648C240,690 222,735 220,762H245C255,725 275,690 280,648Z', skin);
        strokePath(ctx, 'M244,648C240,690 222,735 220,762M280,648C275,690 255,725 245,765', ink);
      });
      fillPath(ctx, 'M268,540C255,580 250,615 244,648H280C285,615 292,590 300,550Z', skin);
      strokePath(ctx, 'M244,648C248,625 250,610 253,595M280,648C283,625 288,605 296,575', ink);
      if (st.toriOutfit === 'mint-plum') {
        foPath(ctx, 'M304,516C268,512 246,544 236,598Q266,614 298,596L310,540Z', theme.top, ink);
      } else if (theme.mode !== 'mint-dress') {
        foPath(ctx, 'M300,520C270,515 245,545 242,600Q228,615 232,628Q245,622 250,634Q262,628 270,640Q280,630 292,636Q298,625 290,610L304,555Z', theme.top, ink);
        strokePath(ctx, 'M243,601Q265,615 290,610', theme.mode === 'pj' ? '#ffe4dc' : ink);
      }
    });
    ctx.restore();
  }

  // Head rig
  ctx.save();
  ctx.translate(0, st.dy);
  rotateAt(ctx, 378, 405, st.headTilt, () => {
    drawPivot(ctx, 378, 405, st.pivots);
    foPath(ctx, 'M250,285C215,255 205,320 232,335Q245,345 262,335M506,285C541,255 551,320 524,335Q511,345 494,335', skin, ink);
    foPath(ctx, 'M245,220C245,130 300,105 378,105C456,105 511,130 511,220C511,340 470,410 378,412C286,410 245,340 245,220Z', skin, ink);
    ctx.save();
    ctx.globalAlpha = st.tearStained ? 0.92 : pal.blushAlpha;
    ellipse(ctx, 291, 327, st.tearStained ? 31 : 25, st.tearStained ? 19 : 15, st.tearStained ? '#e85f74' : pal.blush);
    ellipse(ctx, 465, 327, st.tearStained ? 31 : 25, st.tearStained ? 19 : 15, st.tearStained ? '#e85f74' : pal.blush);
    if (st.tearStained) {
      ctx.globalAlpha = 0.55;
      ellipse(ctx, 378, 326, 15, 9, '#e85f74');
    }
    ctx.restore();
    strokePath(ctx, 'M374,320Q368,332 382,330', ink);

    drawFrontEye(ctx, 'tori', pal, st.lid, st.lookX, st.lookY, false);
    drawFrontEye(ctx, 'tori', pal, st.lid, st.lookX, st.lookY, true);

    if (st.tearStained) {
      // Shimmering tear pools & rolling teardrops for Tori's August phone call
      const drip = (st.time * 42) % 44;
      ctx.save();
      ctx.fillStyle = 'rgba(130, 212, 255, 0.85)';
      ctx.strokeStyle = '#4f9ec7';
      ctx.lineWidth = 2;
      for (const tx of [302, 452]) {
        ctx.beginPath();
        ctx.ellipse(tx, 314, 18, 6.5, 0, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(tx + (tx < 378 ? -10 : 10), 316 + drip * 0.4);
        ctx.quadraticCurveTo(tx + (tx < 378 ? -16 : 16), 332 + drip, tx + (tx < 378 ? -10 : 10), 338 + drip);
        ctx.quadraticCurveTo(tx + (tx < 378 ? -4 : 4), 332 + drip, tx + (tx < 378 ? -10 : 10), 316 + drip * 0.4);
        ctx.fill();
      }
      ctx.restore();
    }

    ctx.save();
    ctx.translate(378, pal.mouthY);
    ctx.scale(pal.mouthScale, pal.mouthScale);
    ctx.translate(-378, -362);
    drawMouth(ctx, st.mouth, ink, st.mouthOpen, st.lookX);
    ctx.restore();

    foPath(ctx, 'M236,272C228,150 290,98 378,98C466,98 530,150 520,272L498,265C500,225 490,195 450,172Q425,180 415,170Q405,200 385,205Q392,185 385,165C360,200 320,215 285,218C262,232 255,250 258,270Z', hair, ink);
    strokePath(ctx, 'M335,135Q375,150 418,132', ink);
    strokePath(ctx, 'M292,135Q325,108 375,110', '#c08a68', 12);
    foPath(ctx, 'M256,188L304,166L311,181L263,204Z', '#8fe0c0', ink);
    foPath(ctx, 'M268,218L316,196L322,211L275,234Z', '#ffdb4d', ink);

    drawFrontBrow(ctx, 'tori', pal, st.browY, st.browTilt, false, st.pivots);
    drawFrontBrow(ctx, 'tori', pal, st.browY, st.browTilt, true, st.pivots);

    // Gold hoop earrings
    rotateAt(ctx, 243, 333, Math.sin(st.time * 2.1) * 5, () => {
      drawPivot(ctx, 243, 333, st.pivots);
      ellipse(ctx, 247, 350, 13, 18, null, ink, 13);
      ellipse(ctx, 247, 350, 13, 18, null, '#ffcb3d', 6);
    });
    rotateAt(ctx, 513, 333, -Math.sin(st.time * 2.1 + 1) * 5, () => {
      drawPivot(ctx, 513, 333, st.pivots);
      ellipse(ctx, 509, 350, 13, 18, null, ink, 13);
      ellipse(ctx, 509, 350, 13, 18, null, '#ffcb3d', 6);
    });
  });
  ctx.restore();
  ctx.restore();
}

function drawToriSide(ctx: CanvasRenderingContext2D, pal: Palette, st: RenderState) {
  const { ink, skin, hair } = pal;
  const theme = TORI_THEMES[st.toriOutfit];
  const dress = theme.dress;
  const sock = theme.sock;

  const S = 118 * st.gait;
  const a = footTarget(st.phase, S);
  const b = footTarget((st.phase + 0.5) % 1, S);
  const reach = (x: number) => Math.sqrt(Math.max(1, 494 * 494 - x * x));
  const hy = 1235 - Math.min(493, reach(a[0]), reach(b[0]));
  const lerpF = (f: [number, number, number], rest: number): [number, number, number] => [
    rest + (f[0] - rest) * st.gait,
    1235 + (f[1] - 1235) * st.gait,
    f[2] * st.gait,
  ];
  const nearIK = solveIK(385, hy, ...lerpF(a, 8));
  const farIK = solveIK(372, hy, ...lerpF(b, -12));
  const dy = hy - 742 - st.breath;
  const swing = Math.cos(st.phase * TAU) * st.gait;

  const drawLeg = (ik: ReturnType<typeof solveIK>, near: boolean) => {
    ctx.save();
    if (!near) ctx.filter = 'brightness(0.88)';
    ctx.translate(ik.hx, ik.hy);
    rotateAt(ctx, 0, 0, ik.hip, () => {
      drawSideTube(ctx, 34, 24, 245, skin, ink);
      ctx.save();
      ctx.translate(0, 245);
      rotateAt(ctx, 0, 0, ik.knee, () => {
        ctx.save();
        ctx.translate(0, 250);
        rotateAt(ctx, 0, 0, ik.ankle, () => {
          foPath(ctx, 'M-26,-12H20Q40,8 80,18Q104,30 98,45H-34Q-42,10 -26,-12Z', dress, ink);
          foPath(ctx, 'M-38,42H100Q104,68 80,70H-26Q-44,66 -38,42Z', sock, ink);
          strokePath(ctx, 'M14,0L32,-4M28,10L46,6M44,18L60,14', ink);
        });
        ctx.restore();
        drawSideTube(ctx, 24, 17, 225, skin, ink);
        foPath(ctx, 'M-18,210H18L20,246Q0,254 -20,246Z', '#fff', ink);
      });
      ctx.restore();
    });
    ctx.restore();
  };

  const drawArm = (x: number, d: number, near: boolean) => {
    const up = swing * d * 26;
    ctx.save();
    if (!near) ctx.filter = 'brightness(0.88)';
    ctx.translate(x, 492 + dy);
    rotateAt(ctx, 0, 0, up, () => {
      drawSideTube(ctx, 20, 18, 130, skin, ink);
      foPath(ctx, 'M-26,-4C-20,-30 24,-28 28,2L36,78Q24,70 16,86Q4,74 -8,88Q-18,76 -34,82Z', dress, ink);
      ctx.save();
      ctx.translate(0, 130);
      rotateAt(ctx, 0, 0, -10 - Math.max(0, -up) * 0.6, () => {
        ctx.save();
        ctx.translate(0, 118);
        rotateAt(ctx, 0, 0, up * 0.2, () => {
          foPath(ctx, 'M-12,-6C-18,25 -14,55 -2,70Q10,72 8,55L10,38Q24,50 28,42Q26,22 14,8L12,-6Z', skin, ink);
        });
        ctx.restore();
        drawSideTube(ctx, 18, 13, 118, skin, ink);
      });
      ctx.restore();
    });
    ctx.restore();
  };

  // Hair bun (locked to Tori side head neck pivot!)
  ctx.save();
  ctx.translate(0, dy);
  rotateAt(ctx, 385, 400, Math.sin(st.phase * TAU * 2) * st.gait + st.headTilt * 0.4, () => {
    rotateAt(ctx, 315, 100, -30, () => {
      ellipse(ctx, 315, 100, 52, 42, hair, ink, 4);
    });
    strokePath(ctx, 'M285,80Q270,110 295,135M320,62Q300,95 325,135', ink);
  });
  ctx.restore();

  drawArm(380, -1, false);
  drawLeg(farIK, false);
  drawLeg(nearIK, true);

  ctx.save();
  ctx.translate(0, dy);
  foPath(ctx, 'M362,385C365,440 340,450 340,520V560H430C440,500 410,460 406,390Z', skin, ink);
  foPath(ctx, 'M338,540H428Q448,585 420,640L422,715H338Q350,620 338,540Z', dress, ink);
  foPath(ctx, 'M336,495Q390,515 425,492Q455,520 462,555Q440,572 425,558Q405,580 385,562Q360,580 340,560Q325,570 312,552Q330,528 336,495Z', dress, ink);
  foPath(ctx, 'M338,690H425C450,750 470,820 484,870H275C300,820 320,750 338,690Z', dress, ink);
  foPath(ctx, 'M282,850L262,918Q290,945 320,928Q350,955 385,936Q420,958 448,935Q475,948 497,918L478,850Q450,885 420,865Q385,895 350,868Q315,890 282,850Z', dress, ink);
  foPath(ctx, 'M336,674H425V695H336Z', dress, ink);
  strokePath(ctx, 'M355,700l-8,35M405,700l10,35', ink);
  ctx.restore();

  drawArm(372, 1, true);

  ctx.save();
  ctx.translate(0, dy);
  rotateAt(ctx, 385, 400, Math.sin(st.phase * TAU * 2) * st.gait + st.headTilt * 0.4, () => {
    foPath(ctx, 'M300,190C310,110 450,90 488,180C500,215 492,255 500,285L514,318Q510,330 494,330Q495,375 450,400Q420,415 385,405C320,385 295,290 300,190Z', skin, ink);
    ctx.save();
    ctx.globalAlpha = pal.blushAlpha;
    ellipse(ctx, 428, 338, 23, 15, pal.blush);
    ctx.restore();
    drawSideEye(ctx, 450, 26, pal.iris, pal, st.lid, st.lookX, st.lookY);
    ctx.save();
    ctx.translate(0, st.browY);
    rotateAt(ctx, 453, 222, st.browTilt * 0.4, () => {
      strokePath(ctx, 'M424,228Q450,212 480,224', ink);
    });
    ctx.restore();
    ctx.save();
    ctx.translate(473, 361);
    ctx.scale(0.5, 0.62);
    ctx.translate(-378, -361);
    drawMouth(ctx, st.mouth, ink, st.mouthOpen, st.lookX);
    ctx.restore();
    foPath(ctx, 'M300,330C255,300 240,230 260,170C285,110 340,95 390,100C455,108 495,150 500,215Q455,205 440,165Q430,200 400,205Q410,185 405,170Q385,215 355,230L358,265Q320,255 325,330Z', hair, ink);
    strokePath(ctx, 'M310,135Q350,108 410,118', '#c08a68', 12);
    foPath(ctx, 'M350,268C312,252 305,335 355,332', skin, ink);
    strokePath(ctx, 'M345,285Q325,295 342,312', ink);
    foPath(ctx, 'M352,180L400,160L406,174L358,194Z', '#8fe0c0', ink);
    foPath(ctx, 'M362,206L408,188L414,202L368,221Z', '#ffdb4d', ink);
    rotateAt(ctx, 340, 332, 6 * st.gait + Math.sin(st.time * 3) * 5, () => {
      ellipse(ctx, 340, 350, 14, 19, null, ink, 13);
      ellipse(ctx, 340, 350, 14, 19, null, '#ffcb3d', 6);
    });
  });
  ctx.restore();
}

// =========================================================================
// 3. MS. COLE (red-bob-glasses-puppet)
// =========================================================================

interface MsColeTheme {
  cardi: string;
  rib: string;
  blouse: string;
  skirt: string;
  skirtShade: string;
  shoe: string;
  mode: 'mustard' | 'olive' | 'sage' | 'plum';
}

const MSCOLE_THEMES: Record<MsColeOutfitId, MsColeTheme> = {
  'mustard-default': {
    cardi: '#d9a63a',
    rib: '#c08f2c',
    blouse: '#f8eeda',
    skirt: '#bf6147',
    skirtShade: '#a8503c',
    shoe: '#6f9460', // Signature GREEN FLATS per section map!
    mode: 'mustard',
  },
  'olive-skirt': {
    cardi: '#858643',
    rib: '#6d6e34',
    blouse: '#858643',
    skirt: '#b06c44',
    skirtShade: '#915532',
    shoe: '#8c5332',
    mode: 'olive',
  },
  'sage-slacks': {
    cardi: '#8da68a',
    rib: '#748d72',
    blouse: '#8da68a',
    skirt: '#efe5cf',
    skirtShade: '#ddd0b7',
    shoe: '#ece0c9',
    mode: 'sage',
  },
  'plum-dress': {
    cardi: '#7d4d6d',
    rib: '#653a57',
    blouse: '#7d4d6d',
    skirt: '#7d4d6d',
    skirtShade: '#663c58',
    shoe: '#673a58',
    mode: 'plum',
  },
};

function drawMsColeApron(ctx: CanvasRenderingContext2D, ink: string) {
  // Cream canvas art-teacher apron with neck strap, waist ties, paint splatters & brushes!
  strokePath(ctx, 'M348,448Q338,495 344,536M408,448Q418,495 412,536', '#d9ccb6', 14);
  strokePath(ctx, 'M348,448Q338,495 344,536M408,448Q418,495 412,536', ink, 3.5);
  foPath(ctx, 'M332,532Q378,524 424,532L440,676L468,948Q378,966 288,948L316,676Z', '#f6efe2', ink);
  // Waist sash
  foPath(ctx, 'M312,670Q378,660 444,670V694Q378,684 312,694Z', '#e4d6bf', ink);
  // Front pocket with paintbrushes peeking out
  strokePath(ctx, 'M370,746L362,704', '#8b5e34', 6);
  strokePath(ctx, 'M394,746L402,706', '#c24d3b', 6);
  foPath(ctx, 'M334,742H422V822Q378,832 334,822Z', '#ece1ce', ink);
  strokePath(ctx, 'M356,742V824M400,742V824', '#c5b49a', 3);
  // Subtle cheerful paint smudges on apron
  circle(ctx, 326, 868, 9, '#5aa9d6');
  circle(ctx, 344, 882, 6, '#e5a93c');
  circle(ctx, 426, 898, 8, '#d45a6b');
}

function drawMsColeFront(ctx: CanvasRenderingContext2D, pal: Palette, st: RenderState) {
  const { ink, hair } = pal;
  const skin = st.skinOverride ?? pal.skin;
  const theme = MSCOLE_THEMES[st.msColeOutfit];
  const cardi = theme.cardi;
  const rib = theme.rib;
  const s = Math.sin(st.phase * TAU);

  ctx.save();
  ctx.translate(s * 9 * st.gait, -Math.abs(Math.cos(st.phase * TAU)) * 9 * st.gait);

  // Back hair bob (locked to Ms. Cole head neck pivot!)
  ctx.save();
  ctx.translate(0, st.dy);
  rotateAt(ctx, 378, 405, st.headTilt, () => {
    drawPivot(ctx, 378, 110, st.pivots);
    foPath(ctx, 'M378,56C260,56 215,140 214,250C214,330 195,380 188,405Q230,445 295,440Q310,425 315,400H441Q448,425 462,442Q525,445 568,405C560,380 542,330 542,250C541,140 496,56 378,56Z', hair, ink);
  });
  ctx.restore();

  // Legs
  for (const [isRight, mir] of [[false, false], [true, true]] as const) {
    const v = (isRight ? -s : s) * st.gait;
    const lift = Math.max(0, v);
    const plant = Math.max(0, -v);
    ctx.save();
    if (mir) {
      ctx.translate(pal.limbMirrorAxis, 0);
      ctx.scale(-1, 1);
    }
    rotateAt(ctx, 335, 850, -2.5 * plant, () => {
      drawPivot(ctx, 335, 850, st.pivots);
      ctx.save();
      ctx.translate(0, 1050);
      ctx.scale(1, 1 - 0.13 * lift + 0.025 * plant);
      ctx.translate(0, -1050);
      drawPivot(ctx, 328, 1050, st.pivots);
      ctx.save();
      ctx.translate(320, 1205);
      ctx.scale(1 + 0.07 * plant, 1 - 0.2 * lift + 0.07 * plant);
      ctx.translate(-320, -1205);
      drawPivot(ctx, 320, 1205, st.pivots);
      foPath(ctx, 'M300,1248C290,1262 284,1285 292,1296Q325,1312 356,1296C364,1280 350,1258 348,1248Q325,1275 300,1248Z', theme.shoe, ink);
      ctx.restore();
      if (theme.mode === 'sage') {
        fillPath(ctx, 'M288,920L292,1195Q322,1208 352,1195L362,920Z', theme.skirt);
        strokePath(ctx, 'M288,920L292,1195Q322,1208 352,1195L362,920', ink);
        fillPath(ctx, 'M303,1196L305,1254Q325,1272 346,1254L345,1196Z', skin);
      } else {
        fillPath(ctx, 'M306,1050L307,1200Q300,1240 303,1258Q325,1278 346,1256Q348,1235 343,1200L348,1050Z', skin);
        strokePath(ctx, 'M307,1100V1200Q300,1240 303,1256M346,1100L343,1200Q348,1235 346,1254', ink);
      }
      ctx.restore();
    });
    ctx.restore();
  }

  // Torso blouse / knit
  ctx.save();
  ctx.translate(0, st.dy);
  foPath(ctx, 'M354,385V445L320,470V520H440V470L405,445V385Z', skin, ink);
  if (theme.mode === 'mustard') {
    foPath(ctx, 'M320,455Q380,478 438,455L425,600Q418,640 432,720H328Q345,640 335,600Z', theme.blouse, ink);
    strokePath(ctx, 'M350,590Q380,615 412,590M358,660l12,14M402,660l-12,14', ink);
  } else {
    foPath(ctx, 'M348,434Q378,448 408,434C446,448 470,476 472,516L438,600L438,712H318L318,600L284,516C286,476 310,448 348,434Z', theme.blouse, ink);
    if (theme.mode === 'olive') {
      // Turtleneck collar
      foPath(ctx, 'M346,408Q378,418 410,408L416,448Q378,458 340,448Z', theme.blouse, ink);
      strokePath(ctx, 'M354,418V446M368,420V448M384,420V448M400,418V446', theme.rib, 3.5);
    } else if (theme.mode === 'sage') {
      // V-notch Henley buttons
      strokePath(ctx, 'M378,446V520', ink, 4);
      for (const by of [474, 498]) circle(ctx, 378, by, 4, '#f2eadc', ink, 2.8);
    }
  }
  ctx.restore();

  // Skirt / slacks / sweater dress lower
  ctx.save();
  ctx.translate(378, 680);
  ctx.transform(1, 0, Math.tan(rad(s * 1.8 * st.gait)), 1, 0, 0);
  ctx.translate(-378, -680);
  if (theme.mode === 'mustard') {
    foPath(ctx, 'M325,678Q378,670 432,678C480,730 500,900 542,1140Q510,1165 470,1152Q430,1175 378,1166Q320,1178 290,1162Q250,1168 222,1138C250,950 270,740 325,678Z', theme.skirt, ink);
    fillPath(ctx, 'M300,940L282,1158L320,1166ZM378,960L364,1165H394ZM458,940L440,1164L478,1150Z', theme.skirtShade);
    strokePath(ctx, 'M300,900L282,1158M378,920V1164M460,900L476,1150M322,692Q378,684 436,692', ink);
  } else if (theme.mode === 'olive') {
    foPath(ctx, 'M320,676Q378,668 436,676C472,732 480,910 472,1124Q378,1146 284,1124C276,910 284,732 320,676Z', theme.skirt, ink);
    strokePath(ctx, 'M316,704Q378,696 440,704M378,708V1130', theme.skirtShade, 4);
  } else if (theme.mode === 'sage') {
    foPath(ctx, 'M310,674Q378,666 446,674C462,730 468,850 470,946H286C288,850 294,730 310,674Z', theme.skirt, ink);
    strokePath(ctx, 'M312,704Q378,696 444,704M378,706V936', ink, 3.5);
  } else {
    // Plum cable-knit sweater dress
    foPath(ctx, 'M318,676Q378,668 438,676C468,750 472,880 466,996Q378,1016 290,996C284,880 288,750 318,676Z', theme.skirt, ink);
    strokePath(ctx, 'M334,680Q320,760 334,840Q320,920 332,992M422,680Q436,760 422,840Q436,920 424,992M378,680V998', theme.skirtShade, 5);
    strokePath(ctx, 'M292,980Q378,996 464,980', theme.skirtShade, 8);
  }
  ctx.restore();

  // Mustard cardigan or scarf + signature beaded necklace!
  ctx.save();
  ctx.translate(0, st.dy);
  if (theme.mode === 'mustard') {
    foPath(ctx, 'M352,448C310,460 285,480 275,520L290,620C285,690 268,750 266,788Q300,802 334,798C340,700 345,650 345,590C345,540 335,490 352,448ZM406,448C448,460 473,480 483,520L468,620C473,690 490,750 492,788Q460,802 424,798C418,700 413,650 413,590C413,540 423,490 406,448Z', cardi, ink);
    strokePath(ctx, 'M338,470C355,540 325,650 322,798M420,470C403,540 433,650 436,798M267,765Q300,778 326,772M432,772Q460,778 491,765M280,772v18M296,776v20M312,776v20M446,776v20M462,776v20M478,772v18', ink);
  }
  const beads: Array<[number, number, number, string]> = [
    [344, 436, 9, '#d9a63a'],
    [412, 436, 9, '#d9a63a'],
    [340, 452, 10, '#b9533f'],
    [418, 452, 10, '#b9533f'],
    [340, 469, 10, '#b9533f'],
    [417, 469, 10, '#b9533f'],
    [346, 487, 11, '#5f8a55'],
    [412, 487, 11, '#5f8a55'],
    [359, 503, 12, '#d9a63a'],
    [399, 503, 12, '#d9a63a'],
    [379, 511, 13, '#b9533f'],
  ];
  for (const [bx, by, br, col] of beads) circle(ctx, bx, by, br, col, ink, 4);

  if (theme.mode === 'plum') {
    // Cozy mustard fringed scarf
    foPath(ctx, 'M324,424Q378,448 432,424C446,456 436,482 378,492C320,482 310,456 324,424Z', '#e0ac43', ink);
    foPath(ctx, 'M402,468L438,472L446,598L406,602Z', '#e0ac43', ink);
    strokePath(ctx, 'M412,602v16M424,602v18M436,600v16', '#c4912d', 4);
  }

  // Optional cream art-teacher apron overlay!
  if (st.apron) {
    drawMsColeApron(ctx, ink);
  }
  ctx.restore();

  // Arms
  for (const [isRight, mir] of [[false, false], [true, true]] as const) {
    const a = st.arms[isRight ? 1 : 0];
    ctx.save();
    ctx.translate(0, st.dy);
    if (mir) {
      ctx.translate(pal.limbMirrorAxis, 0);
      ctx.scale(-1, 1);
    }
    rotateAt(ctx, 290, 525, a[0], () => {
      drawPivot(ctx, 290, 525, st.pivots);
      circle(ctx, 255, 648, 28, cardi);
      rotateAt(ctx, 255, 648, a[1], () => {
        drawPivot(ctx, 255, 648, st.pivots);
        rotateAt(ctx, 232, 765, a[2], () => {
          drawPivot(ctx, 232, 765, st.pivots);
          foPath(ctx, 'M220,755C205,780 190,800 188,838Q196,848 204,832L213,810L207,842Q215,852 222,836L228,815L228,838Q236,844 240,830L244,808L250,822Q260,825 256,805Q255,780 245,765Z', skin, ink);
          if (st.showPhone && isRight) drawPhone(ctx, ink, 775, st.phoneGlow);
        });
        fillPath(ctx, 'M228,645L212,745L258,758L284,655Z', theme.mode === 'sage' ? skin : cardi);
        strokePath(ctx, 'M228,645L212,745M284,655L258,758', ink);
        if (theme.mode !== 'sage') {
          foPath(ctx, 'M212,738Q235,752 262,752L258,774Q232,776 208,762Z', rib, ink);
          strokePath(ctx, 'M222,748l-4,16M235,752l-3,20M248,754l-2,19', ink);
        } else {
          foPath(ctx, 'M226,642Q256,656 284,648L280,670Q254,678 224,664Z', rib, ink);
        }
      });
      fillPath(ctx, 'M320,462C270,480 260,540 250,580L228,645L284,655C292,625 300,590 308,560Z', cardi);
      strokePath(ctx, 'M320,462C270,480 260,540 250,580L228,645M284,655C292,625 300,590 306,562M255,630l20,-12', ink);
    });
    ctx.restore();
  }

  // Head rig
  ctx.save();
  ctx.translate(0, st.dy);
  rotateAt(ctx, 378, 405, st.headTilt, () => {
    drawPivot(ctx, 378, 405, st.pivots);
    foPath(ctx, 'M250,200C250,130 300,110 378,110C456,110 506,130 506,200C506,330 460,405 378,408C296,405 250,330 250,200Z', skin, ink);
    if (!st.noBlush) {
      ctx.save();
      ctx.globalAlpha = pal.blushAlpha;
      ellipse(ctx, 291, 327, 25, 15, pal.blush);
      ellipse(ctx, 465, 327, 25, 15, pal.blush);
      ctx.restore();
    }
    strokePath(ctx, 'M374,320Q368,332 382,330', ink);

    drawFrontEye(ctx, 'msCole', pal, st.lid, st.lookX, st.lookY, false, st.pupilScale, skin);
    drawFrontEye(ctx, 'msCole', pal, st.lid, st.lookX, st.lookY, true, st.pupilScale, skin);
    ctx.save();
    ctx.translate(378, pal.mouthY);
    ctx.scale(pal.mouthScale, pal.mouthScale);
    ctx.translate(-378, -362);
    drawMouth(ctx, st.mouth, ink, st.mouthOpen, st.lookX);
    ctx.restore();

    // Hard cel-shaded villain face shadows (forehead band and/or dramatic split half-face!)
    if (st.foreheadShadow > 0.01 || st.halfFaceShadow) {
      ctx.save();
      ctx.clip(P('M250,200C250,130 300,110 378,110C456,110 506,130 506,200C506,330 460,405 378,408C296,405 250,330 250,200Z'));
      if (st.foreheadShadow > 0.01) {
        ctx.fillStyle = `rgba(10, 24, 34, ${(st.foreheadShadow * 0.62).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(235, 100);
        ctx.lineTo(525, 100);
        ctx.lineTo(525, 290);
        ctx.lineTo(235, 266);
        ctx.closePath();
        ctx.fill();
      }
      if (st.halfFaceShadow) {
        ctx.fillStyle = 'rgba(7, 13, 20, 0.78)';
        ctx.beginPath();
        ctx.moveTo(230, 95);
        ctx.lineTo(378, 95);
        ctx.lineTo(372, 420);
        ctx.lineTo(230, 420);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    foPath(ctx, 'M378,56C262,56 218,140 215,250C212,340 200,385 188,408Q225,440 262,443C245,380 250,300 262,240L266,200Q290,212 310,200L320,170L316,202Q345,214 372,200L378,165L382,200Q410,215 438,202L436,170L448,200Q470,212 490,202L494,240C506,300 511,380 494,443Q532,440 568,408C556,385 544,340 541,250C538,140 494,56 378,56Z', hair, ink);
    strokePath(ctx, 'M285,112Q330,78 378,86M410,84Q455,90 480,125', st.foreheadShadow > 0.3 || st.halfFaceShadow ? '#922c28' : '#e05a50', 13);

    drawFrontBrow(ctx, 'msCole', pal, st.browY, st.browTilt, false, st.pivots);
    drawFrontBrow(ctx, 'msCole', pal, st.browY, st.browTilt, true, st.pivots);

    // Signature red cat-eye glasses
    const gd = 'M242,238Q300,226 355,258Q362,325 312,326Q260,322 252,262ZM514,238Q456,226 401,258Q394,325 444,326Q496,322 504,262ZM355,262Q378,250 401,262';
    strokePath(ctx, gd, ink, 18);
    strokePath(ctx, gd, '#c43a35', 10);
  });
  ctx.restore();
  ctx.restore();
}

function drawMsColeSide(ctx: CanvasRenderingContext2D, pal: Palette, st: RenderState) {
  const { ink, skin, hair } = pal;
  const theme = MSCOLE_THEMES[st.msColeOutfit];
  const cardi = theme.cardi;
  const rib = theme.rib;

  const S = 118 * st.gait;
  const a = footTarget(st.phase, S);
  const b = footTarget((st.phase + 0.5) % 1, S);
  const reach = (x: number) => Math.sqrt(Math.max(1, 494 * 494 - x * x));
  const hy = 1235 - Math.min(493, reach(a[0]), reach(b[0]));
  const lerpF = (f: [number, number, number], rest: number): [number, number, number] => [
    rest + (f[0] - rest) * st.gait,
    1235 + (f[1] - 1235) * st.gait,
    f[2] * st.gait,
  ];
  const nearIK = solveIK(385, hy, ...lerpF(a, 8));
  const farIK = solveIK(372, hy, ...lerpF(b, -12));
  const F = 385 + Math.max(80, Math.max(a[0], b[0]) * st.gait * 0.9 + 55);
  const R = 385 - Math.max(90, -Math.min(a[0], b[0]) * st.gait * 0.9 + 55);
  const dy = hy - 742 - st.breath;
  const swing = Math.cos(st.phase * TAU) * st.gait;

  const drawLeg = (ik: ReturnType<typeof solveIK>, near: boolean) => {
    ctx.save();
    if (!near) ctx.filter = 'brightness(0.88)';
    ctx.translate(ik.hx, ik.hy);
    rotateAt(ctx, 0, 0, ik.hip, () => {
      drawSideTube(ctx, 34, 24, 245, theme.mode === 'sage' ? theme.skirt : skin, ink);
      ctx.save();
      ctx.translate(0, 245);
      rotateAt(ctx, 0, 0, ik.knee, () => {
        ctx.save();
        ctx.translate(0, 250);
        rotateAt(ctx, 0, 0, ik.ankle, () => {
          foPath(ctx, 'M-24,8Q-44,40 -32,64Q20,76 90,66Q112,50 80,36Q40,34 24,8Q0,32 -24,8Z', theme.shoe, ink);
        });
        ctx.restore();
        drawSideTube(ctx, 24, 17, 225, theme.mode === 'sage' ? theme.skirt : skin, ink);
      });
      ctx.restore();
    });
    ctx.restore();
  };

  const drawArm = (x: number, d: number, near: boolean) => {
    const up = swing * d * 26;
    ctx.save();
    if (!near) ctx.filter = 'brightness(0.88)';
    ctx.translate(x, 492 + dy);
    rotateAt(ctx, 0, 0, up, () => {
      drawSideTube(ctx, 32, 24, 130, cardi, ink);
      ctx.save();
      ctx.translate(0, 130);
      rotateAt(ctx, 0, 0, -10 - Math.max(0, -up) * 0.6, () => {
        ctx.save();
        ctx.translate(0, 118);
        rotateAt(ctx, 0, 0, up * 0.2, () => {
          foPath(ctx, 'M-12,-6C-18,25 -14,55 -2,70Q10,72 8,55L10,38Q24,50 28,42Q26,22 14,8L12,-6Z', skin, ink);
        });
        ctx.restore();
        drawSideTube(ctx, 24, 20, 112, cardi, ink);
        foPath(ctx, 'M-22,104H22L18,126H-18Z', rib, ink);
      });
      ctx.restore();
    });
    ctx.restore();
  };

  ctx.save();
  ctx.translate(0, dy);
  rotateAt(ctx, 385, 400, Math.sin(st.phase * TAU * 2) * st.gait + st.headTilt * 0.4, () => {
    foPath(ctx, 'M385,70C290,70 255,150 260,250C262,330 245,390 232,415Q290,455 370,435L420,200Z', hair, ink);
  });
  ctx.restore();

  drawArm(380, -1, false);
  drawLeg(farIK, false);
  drawLeg(nearIK, true);

  ctx.save();
  ctx.translate(0, dy);
  foPath(ctx, 'M362,385V460H406V390Z', skin, ink);
  foPath(ctx, 'M345,450Q390,470 418,450Q450,540 420,620L425,715H340Z', theme.blouse, ink);
  foPath(ctx, `M335,678H425C445,780 ${F - 30},1000 ${F},1148Q${(F + R) / 2},1185 ${R},1148C${R + 30},980 320,780 335,678Z`, theme.skirt, ink);
  strokePath(ctx, `M375,850L${(F + R) / 2 - 25},1160M405,900L${F - 55},1155`, ink);
  if (theme.mode === 'mustard') {
    foPath(ctx, 'M360,445C310,460 320,560 325,640L312,788Q360,805 405,790L400,620Q410,520 392,450Z', cardi, ink);
    strokePath(ctx, 'M316,765Q360,780 403,768', ink);
  }
  circle(ctx, 400, 460, 10, '#b9533f', ink);
  circle(ctx, 412, 478, 11, '#5f8a55', ink);
  circle(ctx, 418, 498, 12, '#d9a63a', ink);
  if (st.apron) {
    foPath(ctx, 'M342,535H430L438,680L452,930H318L332,680Z', '#f6efe2', ink);
    foPath(ctx, 'M324,672H444V694H324Z', '#e4d6bf', ink);
  }
  ctx.restore();

  drawArm(372, 1, true);

  ctx.save();
  ctx.translate(0, dy);
  rotateAt(ctx, 385, 400, Math.sin(st.phase * TAU * 2) * st.gait + st.headTilt * 0.4, () => {
    foPath(ctx, 'M300,190C310,110 450,90 488,180C500,215 492,255 500,285L514,318Q510,330 494,330Q495,375 450,400Q420,415 385,405C320,385 295,290 300,190Z', skin, ink);
    ctx.save();
    ctx.globalAlpha = pal.blushAlpha;
    ellipse(ctx, 428, 340, 23, 14, pal.blush);
    ctx.restore();
    drawSideEye(ctx, 450, 26, pal.iris, pal, st.lid, st.lookX, st.lookY);
    ctx.save();
    ctx.translate(0, st.browY);
    rotateAt(ctx, 453, 222, st.browTilt * 0.4, () => {
      strokePath(ctx, 'M424,226Q450,210 480,222', ink);
    });
    ctx.restore();
    ctx.save();
    ctx.translate(473, 361);
    ctx.scale(0.5, 0.62);
    ctx.translate(-378, -361);
    drawMouth(ctx, st.mouth, ink, st.mouthOpen, st.lookX);
    ctx.restore();
    foPath(ctx, 'M388,68C285,68 240,150 248,260C255,340 235,390 225,415Q300,465 385,430C360,370 355,300 370,230Q400,220 425,198L428,175L440,200Q465,215 495,205L505,215C505,130 465,68 388,68Z', hair, ink);
    strokePath(ctx, 'M300,125Q350,85 420,95', '#e05a50', 12);
    const gd = 'M516,240Q450,228 420,260Q415,322 462,322Q505,320 508,265ZM420,265L360,270';
    strokePath(ctx, gd, ink, 17);
    strokePath(ctx, gd, '#c43a35', 9);
  });
  ctx.restore();
}

// =========================================================================
// PUBLIC ENTRY POINT: drawClaudePuppet()
// =========================================================================

interface RenderState {
  time: number;
  phase: number;
  gait: number;
  breath: number;
  dy: number;
  headTilt: number;
  arms: [[number, number, number], [number, number, number]];
  mouth: MouthKey;
  mouthOpen: number;
  browY: number;
  browTilt: number;
  browLeftY: number;
  browLeftTilt: number;
  browRightY: number;
  browRightTilt: number;
  lid: number;
  lidLeft: number;
  lidRight: number;
  lookX: number;
  lookY: number;
  showPhone: boolean;
  phoneGlow: boolean;
  momoOutfit: MomoOutfitId;
  toriOutfit: ToriOutfitId;
  msColeOutfit: MsColeOutfitId;
  apron: boolean;
  tearStained: boolean;
  noBlush: boolean;
  skinOverride?: string;
  pupilScale: number;
  foreheadShadow: number;
  halfFaceShadow: boolean;
  hideRightArm: boolean;
  hideLeftArm: boolean;
  seated: boolean;
  headOnly: boolean;
  backHairOnly: boolean;
  pivots: Array<[number, number]> | null;
}

export function drawClaudePuppet(
  ctx: CanvasRenderingContext2D,
  id: PuppetId,
  footX: number,
  footY: number,
  opts: ClaudePuppetOpts = {}
) {
  const pal = PALETTES[id];
  const {
    facing = 'front',
    expr = 'sweet',
    pose = 'idle',
    momoOutfit = 'strawberry',
    toriOutfit = 'yellow-dress',
    msColeOutfit = 'mustard-default',
    apron = false,
    tearStained = false,
    blink = 0,
    mouth: mouthOverride,
    mouthOpen: mouthOpenOverride,
    talk = false,
    lookX: rawLookX = 0,
    lookY = 0,
    time = 0,
    walkCycle,
    gait: gaitOverride,
    breathe = true,
    headTiltDeg = 0,
    scale = 0.45,
    shadow = true,
    showJoints = false,
    phoneGlow = true,
    noBlush = false,
    skinOverride,
    pupilScale = 1,
    foreheadShadow = 0,
    halfFaceShadow = false,
    hideRightArm = false,
    hideLeftArm = false,
    seated = false,
    headOnly = false,
    backHairOnly = false,
    browLeft,
    browRight,
    lidLeft: lidLeftOverride,
    lidRight: lidRightOverride,
  } = opts;

  const isWalk = pose === 'walk';
  const gait = gaitOverride ?? (isWalk ? 1 : 0);
  const phase = walkCycle !== undefined ? ((walkCycle % 1) + 1) % 1 : isWalk ? (time / CYCLE) % 1 : 0;

  const [exprMouth, browY, browTilt, exprLid, exprLookX] = EXPR_MAP[expr];
  // Smooth continuous 6 Calm Tricks lip-sync (replaces rough discrete snapping!)
  const mouthOpen =
    mouthOpenOverride !== undefined
      ? Math.max(0, Math.min(1, mouthOpenOverride))
      : talk && !mouthOverride
        ? computeSixTricksLipSync(true, time, -1, id === 'momo' ? 1.7 : id === 'tori' ? 3.1 : 4.5)
        : 0;
  const mouth: MouthKey = mouthOverride ?? exprMouth;

  // Accept either normalized (-1..1) or raw puppet px (-14..14) lookX
  const scaledLookX = Math.abs(rawLookX) <= 1.2 && rawLookX !== 0 ? rawLookX * 12 : rawLookX;
  const lookX = Math.max(-14, Math.min(14, scaledLookX + exprLookX));

  const breath = breathe && !isWalk ? (Math.sin(time * 2) + 1) * 2.5 : 0;
  const dy = isWalk ? 0 : -breath;

  const armsBase = POSE_MAP[pose];
  const arms: [[number, number, number], [number, number, number]] = [
    [...armsBase[0]] as [number, number, number],
    [...armsBase[1]] as [number, number, number],
  ];
  if (isWalk) {
    arms[0][0] = Math.sin(phase * TAU) * 7 * -1;
    arms[1][0] = Math.sin(phase * TAU) * 7 * 1;
  }
  if (pose === 'wave') {
    arms[1][2] = Math.sin(time * 9) * 25;
  }

  // Keep head rock-solid when talking (zero discontinuous mouthOpen threshold snapping!)
  const lid = blink > 0.85 ? 1 : Math.max(exprLid, blink);
  const lidLeft = blink > 0.85 ? 1 : Math.max(lidLeftOverride ?? exprLid, blink);
  const lidRight = blink > 0.85 ? 1 : Math.max(lidRightOverride ?? exprLid, blink);
  const st: RenderState = {
    time,
    phase,
    gait,
    breath,
    dy,
    headTilt: Math.sin(time * 1.1) * 0.9 + headTiltDeg,
    arms,
    mouth,
    mouthOpen,
    browY,
    browTilt,
    browLeftY: browLeft ? browLeft[0] : browY,
    browLeftTilt: browLeft ? browLeft[1] : browTilt,
    browRightY: browRight ? browRight[0] : browY,
    browRightTilt: browRight ? browRight[1] : browTilt,
    lid,
    lidLeft,
    lidRight,
    lookX,
    lookY,
    showPhone: pose === 'hold-phone',
    phoneGlow,
    momoOutfit,
    toriOutfit,
    msColeOutfit,
    apron,
    tearStained,
    noBlush,
    skinOverride,
    pupilScale,
    foreheadShadow,
    halfFaceShadow,
    hideRightArm,
    hideLeftArm,
    seated,
    headOnly,
    backHairOnly,
    pivots: showJoints ? [] : null,
  };

  if (shadow) {
    ctx.save();
    ctx.fillStyle = 'rgba(24, 26, 40, 0.24)';
    ctx.beginPath();
    ctx.ellipse(footX, footY - 2, (facing === 'front' ? 120 : 108) * scale, 22 * scale, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  ctx.save();
  ctx.translate(footX, footY);
  ctx.scale(scale, scale);
  ctx.translate(-pal.centerX, -pal.footY);

  if (facing === 'front') {
    if (id === 'momo') drawMomoFront(ctx, pal, st);
    else if (id === 'tori') drawToriFront(ctx, pal, st);
    else drawMsColeFront(ctx, pal, st);
  } else {
    ctx.save();
    if (facing === 'side-left') {
      ctx.translate(756, 0);
      ctx.scale(-1, 1);
    }
    if (id === 'momo') drawMomoSide(ctx, pal, st);
    else if (id === 'tori') drawToriSide(ctx, pal, st);
    else drawMsColeSide(ctx, pal, st);
    ctx.restore();
  }

  ctx.restore();

  // Joint pivot dots rendered crisp in screen space
  if (st.pivots) {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    for (const [px, py] of st.pivots) {
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, TAU);
      ctx.fillStyle = '#00b7ff';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#fff';
      ctx.stroke();
    }
    ctx.restore();
  }
}

// =========================================================================
// 4. DAD (Truck Cab Sunday Call Insert — Flannel & Trucker Cap!)
// =========================================================================
export function drawDadBust(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  opts: { scale?: number; mouthOpen?: number; blink?: number; time?: number; holdingPhone?: boolean } = {}
) {
  const { scale = 1, mouthOpen = 0, blink = 0, time = 0, holdingPhone = true } = opts;
  const ink = '#331d17';
  const skin = '#e8b38c';
  const breath = Math.sin(time * 2.1) * 2.5;

  ctx.save();
  ctx.translate(cx, cy + breath);
  ctx.scale(scale, scale);

  // Broad shoulders in red/navy trucker flannel over grey work tee
  ctx.fillStyle = '#b43e3b';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-148, 220);
  ctx.quadraticCurveTo(-144, 96, -54, 72);
  ctx.lineTo(54, 72);
  ctx.quadraticCurveTo(144, 96, 148, 220);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Subtle flannel plaid lines
  ctx.save();
  ctx.clip();
  ctx.strokeStyle = 'rgba(34, 42, 66, 0.45)';
  ctx.lineWidth = 14;
  for (const gx of [-108, -56, 0, 56, 108]) {
    ctx.beginPath();
    ctx.moveTo(gx, 60);
    ctx.lineTo(gx, 220);
    ctx.stroke();
  }
  for (const gy of [108, 158, 200]) {
    ctx.beginPath();
    ctx.moveTo(-150, gy);
    ctx.lineTo(150, gy);
    ctx.stroke();
  }
  ctx.restore();
  ctx.stroke();

  // Grey crew work tee V-neck
  ctx.fillStyle = '#8b949e';
  ctx.beginPath();
  ctx.moveTo(-38, 72);
  ctx.lineTo(0, 148);
  ctx.lineTo(38, 72);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Neck
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.roundRect(-28, 30, 56, 62, 16);
  ctx.fill();
  ctx.stroke();

  // Ears
  ellipse(ctx, -64, -18, 16, 22, skin, ink, 4.5);
  ellipse(ctx, 64, -18, 16, 22, skin, ink, 4.5);

  // Warm square-jawed head
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.moveTo(-64, -52);
  ctx.quadraticCurveTo(-68, 42, -30, 58);
  ctx.quadraticCurveTo(0, 68, 30, 58);
  ctx.quadraticCurveTo(68, 42, 64, -52);
  ctx.quadraticCurveTo(64, -110, 0, -110);
  ctx.quadraticCurveTo(-64, -110, -64, -52);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Warm stubble / short beard shadow
  ctx.fillStyle = 'rgba(72, 46, 36, 0.30)';
  ctx.beginPath();
  ctx.moveTo(-58, 4);
  ctx.quadraticCurveTo(-62, 42, -26, 56);
  ctx.quadraticCurveTo(0, 66, 26, 56);
  ctx.quadraticCurveTo(62, 42, 58, 4);
  ctx.quadraticCurveTo(28, 22, 0, 16);
  ctx.quadraticCurveTo(-28, 22, -58, 4);
  ctx.closePath();
  ctx.fill();

  // Eyes (kind tired eyes)
  for (const ex of [-24, 24]) {
    if (blink > 0.7) {
      strokePath(ctx, `M${ex - 12},-22Q${ex},-14 ${ex + 12},-22`, ink, 4.5);
    } else {
      ellipse(ctx, ex, -24, 11, 10, '#fff', ink, 3.5);
      circle(ctx, ex + 1, -23, 5.5, '#4b382e');
      circle(ctx, ex + 2.5, -25, 2, '#fff');
    }
    strokePath(ctx, `M${ex - 15},-42Q${ex},-48 ${ex + 15},-41`, '#4e3326', 6);
  }
  strokePath(ctx, 'M-4,-6Q0,4 8,-4', ink, 3.8);

  // Smooth 6 Calm Tricks talking mouth (mapped to Dad's head scale!)
  ctx.save();
  ctx.translate(0, 26);
  ctx.scale(0.86, 0.78);
  ctx.translate(-378, -362);
  drawMouth(ctx, 'sweet', ink, mouthOpen, 0);
  ctx.restore();

  // Warm cheeks
  ctx.save();
  ctx.globalAlpha = 0.45;
  ellipse(ctx, -40, 2, 12, 7, '#e27f7b');
  ellipse(ctx, 40, 2, 12, 7, '#e27f7b');
  ctx.restore();

  // Navy & cream trucker cap
  ctx.fillStyle = '#243a5e';
  ctx.beginPath();
  ctx.arc(0, -60, 68, Math.PI, 0, false);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#f5efe2';
  ctx.beginPath();
  ctx.arc(0, -60, 32, Math.PI * 1.12, -Math.PI * 0.12, false);
  ctx.closePath();
  ctx.fill();
  // Cap brim
  ctx.fillStyle = '#1d2f4d';
  ctx.beginPath();
  ctx.ellipse(6, -62, 78, 16, 0.04, 0, Math.PI, true);
  ctx.quadraticCurveTo(0, -52, 84, -58);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Phone pressed softly against his right ear
  if (holdingPhone) {
    ctx.save();
    ctx.translate(64, 6);
    ctx.rotate(0.28);
    ctx.fillStyle = '#2d3142';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(-14, -42, 28, 68, 7);
    ctx.fill();
    ctx.stroke();
    // Knuckles holding phone
    circle(ctx, 10, 6, 11, skin, ink, 3.8);
    circle(ctx, 10, 20, 10, skin, ink, 3.8);
    ctx.restore();
  }

  ctx.restore();
}
