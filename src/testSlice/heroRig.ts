// Bold Rounded Cute 2D Storytime Hero Puppet Rig ("Momo's Girl Guide")
// Built faithfully to match Momo's Ref 1 & Ref 3:
//   - Warm dark plum ink (#461c2e) — bold ~3.6px outer silhouette, ~2.0px internal details
//   - Exact Ref 1 & 3 Momo head shape: wider, rounder cute cheeks & soft rounded chin
//   - Big round sparkling teal-sage eyes (#5d827d) with bold winged upper lash flicks
//   - Smooth horizontal rosy blush ovals (clean Ref 1 & 3 cartoon clarity!)
//   - Thick wavy dark espresso-brown hair (#3d2220) with dual glossy crown shine bars
//   - Twin pastel pink triangular bows (#fbc0da) with long notched ribbons on the SIDES
//   - SOLID, CONNECTED, STURDY body (~1:3.6 storytime ratio, ZERO gap between hoodie & jeans!)
//   - Cropped pastel pink zip-up strawberry hoodie + white tee overlapping seamlessly into
//     high-waisted wide-leg blue jeans with strawberry & heart patches + pink/white sneakers!
//
// Local origin: (0, 0) = ground floor between feet.
//   Crown top:   y ≈ -532 (Tori bun ≈ -560; Ms. Cole scaled 1.10x ≈ -585)
//   Eyes center: y ≈ -452
//   Chin:        y ≈ -384
//   Neck:        y = -384 to -360 (sturdy 34px wide — zero stick neck!)
//   Shoulders:   y ≈ -358 (broad cute rounded hoodie shoulders)
//   Waist/hem:   y ≈ -268 (hoodie/tee overlaps 14px DOWN into jeans at -282 — ZERO gap!)
//   Hips/crotch: y ≈ -232
//   Floor:       y = 0

export type HeroId = 'momo' | 'tori' | 'msCole';

export type HeroExpr =
  | 'sweet'
  | 'laugh'
  | 'smirk'
  | 'cold-smirk'
  | 'worried'
  | 'shock'
  | 'grimace'
  | 'sideeye';

export type HeroPose =
  | 'idle'
  | 'shrug'
  | 'hand-on-chest'
  | 'worried-observe'
  | 'hold-phone'
  | 'smug-beckon'
  | 'wave-teach'
  | 'walk';

export interface HeroDrawOpts {
  outfit?: 'default' | 'art-class';
  facing?: 1 | -1; // +1 = slight 3/4 facing RIGHT, -1 = mirrored LEFT
  expr?: HeroExpr;
  pose?: HeroPose;
  walkPhase?: number;
  headTiltDeg?: number;
  breath?: number;
  blink?: number;
  lookX?: number;
  lookY?: number;
  mouthOpen?: number;
  scale?: number;
  time?: number;
  shadow?: boolean;
}

interface HeroPalette {
  ink: string;
  skin: string;
  skinShade: string;
  blush: string;
  hairBase: string;
  hairShade: string;
  hairHighlight: string;
  hairLine: string;
  iris: string;
  irisDeep: string;
  brow: string;
  lip: string;
}

const PALETTES: Record<HeroId, HeroPalette> = {
  // Exact Ref 1 & Ref 3 warm plum & espresso-brown palette!
  momo: {
    ink: '#461c2e',
    skin: '#f9be9c',
    skinShade: '#e59e7d',
    blush: '#f290a0',
    hairBase: '#3d2220',
    hairShade: '#281515',
    hairHighlight: '#7c5d54',
    hairLine: '#5a3532',
    iris: '#5f8b85',
    irisDeep: '#355752',
    brow: '#3d2220',
    lip: '#e48592',
  },
  // Warm chestnut-brown high bun + ponytail matching Tori's sunshine skate look
  tori: {
    ink: '#461c2e',
    skin: '#f5c1a0',
    skinShade: '#dea07e',
    blush: '#f39898',
    hairBase: '#7c4127',
    hairShade: '#542919',
    hairHighlight: '#bd7c58',
    hairLine: '#9d5938',
    iris: '#8f5d32',
    irisDeep: '#523217',
    brow: '#5c2e1b',
    lip: '#df7d82',
  },
  // Sleek layered auburn-copper waves + vibrant red cat-eye glasses
  msCole: {
    ink: '#3c1824',
    skin: '#f4c3a6',
    skinShade: '#db9d7f',
    blush: '#eb9398',
    hairBase: '#8f2c1f',
    hairShade: '#5e1a12',
    hairHighlight: '#cf6b4e',
    hairLine: '#ae3f2e',
    iris: '#728c36',
    irisDeep: '#405419',
    brow: '#661d14',
    lip: '#c45866',
  },
};

// ── Cute Strawberry Patch (Ref 3 exact style!) ────────────────────────────────
function drawStrawberry(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, ink: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#ea4659';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(0, -8);
  ctx.bezierCurveTo(11, -13, 18, -3, 12, 7);
  ctx.quadraticCurveTo(6.5, 16, 0, 18);
  ctx.quadraticCurveTo(-6.5, 16, -12, 7);
  ctx.bezierCurveTo(-18, -3, -11, -13, 0, -8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#73ab5e';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(-10, -8);
  ctx.lineTo(-3.5, -10);
  ctx.lineTo(0, -15);
  ctx.lineTo(3.5, -10);
  ctx.lineTo(10, -8);
  ctx.lineTo(3.5, -5);
  ctx.lineTo(0, -1.5);
  ctx.lineTo(-3.5, -5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffe0e0';
  for (const [dx, dy] of [
    [-4.5, 0],
    [3.5, -0.5],
    [6, 5],
    [-1.5, 7],
    [0.5, 11.5],
  ]) {
    ctx.beginPath();
    ctx.ellipse(dx, dy, 1.3, 2.0, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawHeartPatch(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, ink: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#fbc0da';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(0, 9);
  ctx.bezierCurveTo(-13, -2, -13, -13, -5, -13);
  ctx.bezierCurveTo(-1.5, -13, 0, -8, 0, -6.5);
  ctx.bezierCurveTo(0, -8, 1.5, -13, 5, -13);
  ctx.bezierCurveTo(13, -13, 13, -2, 0, 9);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

// ── EXACT Ref 1 & 3 Momo Triangular Pink Bows + Bold Notched Side Ribbons! ───
function drawMomoSideBow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  ink: string,
  sway = 0,
  side: -1 | 1 = -1
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s * side, s);
  ctx.rotate(sway * 0.025);
  ctx.fillStyle = '#fbc0da';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 3.2;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Iconic LONG notched trailing ribbon hanging boldly along the side of her head (Ref 1 & 3!)
  ctx.beginPath();
  ctx.moveTo(-4, 2);
  ctx.lineTo(14 + sway * 2, 114);
  ctx.lineTo(2 + sway * 2, 98);
  ctx.lineTo(-10 + sway * 1.5, 114);
  ctx.lineTo(-12, 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Soft ribbon sheen highlight stripe
  ctx.fillStyle = '#ffe2ef';
  ctx.beginPath();
  ctx.moveTo(-6, 12);
  ctx.lineTo(1, 90);
  ctx.lineTo(-3, 88);
  ctx.lineTo(-9, 12);
  ctx.closePath();
  ctx.fill();

  // Crisp Ref 1/3 triangular-flare bow loops!
  ctx.fillStyle = '#fbc0da';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-28, -22);
  ctx.lineTo(-34, 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(34, -14);
  ctx.lineTo(26, 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Center knot
  ctx.fillStyle = '#f59bc2';
  ctx.beginPath();
  ctx.roundRect(-7, -7, 14, 14, 5);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

// ── Solid, Sturdy Cute Articulated Arms (ZERO thin stick limbs!) ──────────────
function drawSolidArm(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  ex: number,
  ey: number,
  hx: number,
  hy: number,
  sleeveCol: string,
  sleeveShade: string,
  skinCol: string,
  ink: string,
  style: 'hoodie' | 'cardigan' | 'short-tee',
  prop: 'none' | 'phone' = 'none'
) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const drawLimb = (x1: number, y1: number, x2: number, y2: number, w: number, fill: string) => {
    ctx.strokeStyle = ink;
    ctx.lineWidth = w + 7.2; // crisp ~3.6px outline on each side!
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.strokeStyle = fill;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  };

  if (style === 'hoodie') {
    // Cozy blouson puffy pink hoodie sleeves (matches Ref 3 exact silhouette!)
    drawLimb(sx, sy, ex, ey, 34, sleeveCol);
    drawLimb(ex, ey, hx, hy, 36, sleeveCol);
    // Soft underside cel fold
    ctx.strokeStyle = sleeveShade;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(ex - 2, ey + 9);
    ctx.lineTo(hx - 2, hy + 8);
    ctx.stroke();
    // Ribbed cuff
    const ang = Math.atan2(hy - ey, hx - ex);
    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(ang);
    ctx.fillStyle = sleeveCol;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.roundRect(-14, -15, 16, 30, 5);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = sleeveShade;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-9, -13);
    ctx.lineTo(-9, 13);
    ctx.moveTo(-4, -13);
    ctx.lineTo(-4, 13);
    ctx.stroke();
    ctx.restore();
  } else if (style === 'cardigan') {
    drawLimb(sx, sy, ex, ey, 28, sleeveCol);
    drawLimb(ex, ey, hx, hy, 24, sleeveCol);
    ctx.strokeStyle = sleeveShade;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(ex - 1, ey + 7);
    ctx.lineTo(hx - 1, hy + 6);
    ctx.stroke();
    const ang = Math.atan2(hy - ey, hx - ex);
    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(ang);
    ctx.fillStyle = sleeveCol;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-11, -12, 13, 24, 4);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else {
    // Tori short-sleeve yellow tee + sturdy cute bare forearm!
    const mx = sx + (ex - sx) * 0.56;
    const my = sy + (ey - sy) * 0.56;
    drawLimb(mx, my, ex, ey, 22, skinCol);
    drawLimb(ex, ey, hx, hy, 20, skinCol);
    drawLimb(sx, sy, mx, my, 32, sleeveCol);
    const ang = Math.atan2(my - sy, mx - sx);
    ctx.save();
    ctx.translate(mx, my);
    ctx.rotate(ang);
    ctx.fillStyle = sleeveShade;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.roundRect(-5, -17, 10, 34, 4);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Optional glowing smartphone gripped neatly in hand!
  if (prop === 'phone') {
    ctx.save();
    ctx.translate(hx + 14, hy - 18);
    ctx.rotate(0.18);
    ctx.fillStyle = '#22242d';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.roundRect(-17, -34, 34, 68, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#c4eef8';
    ctx.fillRect(-12, -26, 24, 48);
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.fillRect(-10, -23, 8, 26);
    ctx.restore();
  }

  // Cute expressive rounded hand with thumb & dainty finger marks (Ref 1 & @DearKennedi!)
  const hang = Math.atan2(hy - ey, hx - ex);
  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate(hang);
  ctx.fillStyle = skinCol;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 3.1;
  ctx.beginPath();
  ctx.ellipse(12, 0, 14, 11.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(5, -11, 7.5, 4.6, -0.55, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(14, -3);
  ctx.lineTo(23, -3);
  ctx.moveTo(14, 3);
  ctx.lineTo(23, 3);
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

// ── Thick Wavy Bold Back Hair (Ref 1 & 3 exact silhouettes!) ─────────────────
function drawBackHair(ctx: CanvasRenderingContext2D, id: HeroId, p: HeroPalette, sway: number) {
  ctx.save();
  ctx.strokeStyle = p.ink;
  ctx.lineWidth = 3.8;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (id === 'momo') {
    // Wide lush espresso-brown wavy hair framing BOTH shoulders (EXACT Ref 1 & Ref 3!)
    ctx.fillStyle = p.hairBase;
    ctx.beginPath();
    ctx.moveTo(-88, -16);
    ctx.bezierCurveTo(-94, -76, -54, -100, 0, -100);
    ctx.bezierCurveTo(54, -100, 94, -74, 88, -14);
    ctx.bezierCurveTo(100, 46, 112, 102, 100, 152);
    ctx.quadraticCurveTo(114, 178 + sway * 2, 94, 200);
    ctx.quadraticCurveTo(68, 212, 46, 196);
    ctx.lineTo(-48, 198);
    ctx.quadraticCurveTo(-76, 214, -102, 196 + sway * 2);
    ctx.quadraticCurveTo(-116, 172, -100, 148);
    ctx.bezierCurveTo(-114, 98, -102, 42, -88, -16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Subtle deep inner wave accents (Ref 1 & 3!)
    ctx.strokeStyle = p.hairLine;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-76, 36);
    ctx.quadraticCurveTo(-56, 92, -78, 166);
    ctx.moveTo(76, 36);
    ctx.quadraticCurveTo(56, 96, 78, 168);
    ctx.stroke();
  } else if (id === 'tori') {
    // Big fluffy chestnut high bun + bouncy wavy ponytail + coral scrunchie!
    ctx.fillStyle = p.hairBase;
    ctx.beginPath();
    ctx.moveTo(-36, -78);
    ctx.bezierCurveTo(-112, -98, -146, -12, -124, 58 + sway * 3);
    ctx.quadraticCurveTo(-140, 104, -104, 136 + sway * 4);
    ctx.quadraticCurveTo(-72, 112, -62, 74);
    ctx.bezierCurveTo(-46, 22, -44, -34, -36, -78);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = p.hairHighlight;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(-76, -62);
    ctx.quadraticCurveTo(-108, -22, -108, 34);
    ctx.stroke();

    // High cute top bun
    ctx.fillStyle = p.hairBase;
    ctx.strokeStyle = p.ink;
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.ellipse(-26, -92, 38, 32, -0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Coral scrunchie band
    ctx.fillStyle = '#ff5d78';
    ctx.beginPath();
    ctx.ellipse(-34, -64, 24, 11, -0.24, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Soft neck-hugging lower volume
    ctx.fillStyle = p.hairBase;
    ctx.beginPath();
    ctx.ellipse(0, -10, 86, 84, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    // Ms. Cole: Lush layered auburn-copper shoulder curls!
    ctx.fillStyle = p.hairBase;
    ctx.beginPath();
    ctx.moveTo(-88, -14);
    ctx.bezierCurveTo(-96, -76, -54, -98, 2, -96);
    ctx.bezierCurveTo(56, -94, 96, -70, 88, -12);
    ctx.bezierCurveTo(106, 42, 114, 102, 92, 138 + sway * 2);
    ctx.quadraticCurveTo(64, 156, 44, 132);
    ctx.lineTo(-46, 136);
    ctx.quadraticCurveTo(-76, 156, -96, 130 + sway * 2);
    ctx.bezierCurveTo(-114, 86, -102, 34, -88, -14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = p.hairLine;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(-76, 36);
    ctx.quadraticCurveTo(-56, 84, -74, 124);
    ctx.moveTo(76, 34);
    ctx.quadraticCurveTo(56, 82, 74, 124);
    ctx.stroke();
  }

  ctx.restore();
}

// ── Front Hair, Swept Bangs, Glossy Crown Shine & Side Bows ──────────────────
function drawFrontHair(ctx: CanvasRenderingContext2D, id: HeroId, p: HeroPalette, sway: number) {
  ctx.save();
  ctx.strokeStyle = p.ink;
  ctx.lineWidth = 3.5;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (id === 'momo') {
    // EXACT Ref 1 & Ref 3 crown curve + bold curved side-swept bangs!
    ctx.fillStyle = p.hairBase;
    ctx.beginPath();
    ctx.moveTo(-84, -4);
    ctx.bezierCurveTo(-88, -72, -52, -100, 2, -100);
    ctx.bezierCurveTo(56, -100, 88, -70, 84, -6);
    // Right feathered bang edge
    ctx.lineTo(70, 12);
    ctx.quadraticCurveTo(60, -24, 46, -34);
    ctx.quadraticCurveTo(32, -8, 18, -4);
    ctx.quadraticCurveTo(22, -32, 10, -48);
    // Iconic Ref 1 & 3 big curved sweeping fringe over left forehead!
    ctx.bezierCurveTo(-12, -18, -46, 0, -68, -4);
    ctx.quadraticCurveTo(-62, -24, -64, -40);
    ctx.quadraticCurveTo(-74, -20, -84, -4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cute side locks gently framing rounded cheeks
    ctx.beginPath();
    ctx.moveTo(-84, -18);
    ctx.quadraticCurveTo(-98, 42, -74, 92 + sway * 1.5);
    ctx.quadraticCurveTo(-64, 52, -64, -2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(82, -16);
    ctx.quadraticCurveTo(96, 40, 74, 88 + sway * 1.5);
    ctx.quadraticCurveTo(64, 50, 64, -2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // EXACT Ref 1 & Ref 3 dual glossy curved hair highlight bars!
    ctx.strokeStyle = p.hairHighlight;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(-48, -62);
    ctx.quadraticCurveTo(-16, -86, 22, -85);
    ctx.stroke();
    ctx.lineWidth = 8.5;
    ctx.beginPath();
    ctx.moveTo(42, -76);
    ctx.quadraticCurveTo(62, -64, 70, -44);
    ctx.stroke();

    // Bold Twin Pastel Pink Bows with LONG Notched Ribbons right on the sides! (Ref 1 & 3!)
    drawMomoSideBow(ctx, -84, -36, 0.96, p.ink, sway, -1);
    drawMomoSideBow(ctx, 82, -36, 0.88, p.ink, -sway, 1);
  } else if (id === 'tori') {
    ctx.fillStyle = p.hairBase;
    ctx.beginPath();
    ctx.moveTo(-82, -6);
    ctx.bezierCurveTo(-86, -68, -48, -95, 2, -95);
    ctx.bezierCurveTo(52, -95, 86, -66, 82, -6);
    ctx.lineTo(70, 8);
    ctx.quadraticCurveTo(58, -26, 40, -32);
    ctx.quadraticCurveTo(26, -8, 12, -14);
    ctx.quadraticCurveTo(8, -36, -8, -44);
    ctx.quadraticCurveTo(-22, -12, -48, -16);
    ctx.quadraticCurveTo(-58, -34, -66, -42);
    ctx.quadraticCurveTo(-74, -22, -82, -6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = p.hairHighlight;
    ctx.lineWidth = 8.5;
    ctx.beginPath();
    ctx.moveTo(-48, -60);
    ctx.quadraticCurveTo(-14, -84, 24, -82);
    ctx.stroke();

    // Yellow bobby clip on left bang
    ctx.strokeStyle = '#ffd838';
    ctx.lineWidth = 5.5;
    ctx.beginPath();
    ctx.moveTo(-64, -34);
    ctx.lineTo(-42, -44);
    ctx.stroke();
  } else {
    // Ms. Cole chic side-swept auburn wave
    ctx.fillStyle = p.hairBase;
    ctx.beginPath();
    ctx.moveTo(-84, -4);
    ctx.bezierCurveTo(-88, -72, -48, -96, 4, -96);
    ctx.bezierCurveTo(56, -94, 88, -66, 84, -6);
    ctx.lineTo(70, 20);
    ctx.quadraticCurveTo(60, -24, 42, -38);
    ctx.bezierCurveTo(14, -52, -32, -26, -68, 4);
    ctx.quadraticCurveTo(-76, 0, -84, -4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = p.hairHighlight;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(-46, -60);
    ctx.quadraticCurveTo(-10, -84, 34, -78);
    ctx.stroke();
  }

  ctx.restore();
}

// ── EXACT Ref 1 & 3 Cute Rounded Momo Face (Bold, Clean, Super Expressive!) ──
function drawCuteFace(
  ctx: CanvasRenderingContext2D,
  id: HeroId,
  p: HeroPalette,
  expr: HeroExpr,
  blink: number,
  mouthOpen: number,
  lookX: number,
  lookY: number
) {
  ctx.save();
  // Very subtle 3/4 shift (+4px) keeps Ref 1 & 3 adorable symmetry!
  ctx.translate(4, 0);

  // Clean horizontal rosy oval blush (EXACT Ref 1 & Ref 3!)
  ctx.fillStyle = p.blush;
  ctx.globalAlpha = expr === 'shock' ? 0.55 : 0.72;
  for (const cx of [-46, 44]) {
    ctx.beginPath();
    ctx.ellipse(cx, 32, 18, 9, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Big Round Cute Eyes with Bold Winged Upper Lashes (EXACT Ref 1 & 3!)
  const eyes = [
    { ex: -32, side: -1 },
    { ex: 30, side: 1 },
  ];

  eyes.forEach(({ ex, side }) => {
    ctx.save();
    ctx.translate(ex, 4);

    if (expr === 'laugh') {
      ctx.strokeStyle = p.ink;
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-20, 6);
      ctx.quadraticCurveTo(0, -16, 20, 6);
      ctx.stroke();
    } else if (blink > 0.78) {
      ctx.strokeStyle = p.ink;
      ctx.lineWidth = 4.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-20, 2);
      ctx.quadraticCurveTo(0, 12, 20, 2);
      ctx.stroke();
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(side * 19, 0);
      ctx.lineTo(side * 28, -6);
      ctx.stroke();
    } else {
      const lidDrop =
        expr === 'cold-smirk'
          ? 0.34
          : expr === 'smirk'
            ? 0.24
            : expr === 'sideeye'
              ? 0.22
              : expr === 'worried' || expr === 'grimace'
                ? 0.14
                : 0;
      const openScale = Math.max(0.08, 1 - blink);
      const rx = 22.5;
      const ry = (expr === 'shock' ? 24.5 : 22) * openScale;

      ctx.save();
      if (lidDrop > 0) {
        ctx.beginPath();
        ctx.rect(-rx - 4, -ry + ry * lidDrop * 1.35, (rx + 4) * 2, ry * 2.4);
        ctx.clip();
      }

      // Crisp white sclera + bold warm plum outline
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = p.ink;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, Math.max(1, ry), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Clip iris inside sclera
      ctx.beginPath();
      ctx.ellipse(0, 0, rx - 1.5, Math.max(1, ry - 1.5), 0, 0, Math.PI * 2);
      ctx.clip();

      const gx = expr === 'sideeye' ? 7 : lookX * 4.5;
      const gy = lookY * 2.2 + (expr === 'cold-smirk' ? 2 : 0.8);
      const ir = expr === 'shock' ? 10.5 : 13.5;

      // Rich teal-sage iris (Ref 1 & 3!)
      const ig = ctx.createLinearGradient(0, gy - ir, 0, gy + ir);
      ig.addColorStop(0, p.irisDeep);
      ig.addColorStop(1, p.iris);
      ctx.fillStyle = ig;
      ctx.beginPath();
      ctx.arc(gx, gy, ir, 0, Math.PI * 2);
      ctx.fill();

      // Crisp dark pupil
      ctx.fillStyle = '#24141d';
      ctx.beginPath();
      ctx.arc(gx, gy, ir * (expr === 'shock' ? 0.5 : 0.56), 0, Math.PI * 2);
      ctx.fill();

      // Clean bright white catchlights (EXACT Ref 1 & 3 sparkle!)
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(gx - 4.2, gy - 4.2, 4.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(gx + 3.8, gy + 4.4, 2.0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Iconic bold winged upper liner curving UP at outer corner (Ref 1 & 3!)
      const topY = -ry + ry * lidDrop * 1.35;
      ctx.strokeStyle = p.ink;
      ctx.lineWidth = 5.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (lidDrop > 0) {
        ctx.moveTo(-rx - 2, topY + 3);
        ctx.quadraticCurveTo(0, topY - 4, rx + 2, topY + 3);
      } else {
        ctx.moveTo(-rx - 2, -5);
        ctx.quadraticCurveTo(0, -ry - 6, rx + 2, -5);
      }
      ctx.stroke();

      // Signature upturned outer wing flick!
      ctx.lineWidth = 4.6;
      ctx.beginPath();
      ctx.moveTo(side * (rx + 1), lidDrop > 0 ? topY + 2 : -6);
      ctx.quadraticCurveTo(
        side * (rx + 8),
        lidDrop > 0 ? topY - 2 : -10,
        side * (rx + 12),
        lidDrop > 0 ? topY - 8 : -17
      );
      ctx.stroke();
    }
    ctx.restore();
  });

  // Cute arched eyebrows
  ctx.strokeStyle = p.brow;
  ctx.lineWidth = 3.8;
  ctx.lineCap = 'round';
  if (expr === 'shock') {
    ctx.beginPath();
    ctx.moveTo(-50, -30);
    ctx.quadraticCurveTo(-32, -44, -14, -30);
    ctx.moveTo(12, -30);
    ctx.quadraticCurveTo(30, -44, 48, -30);
    ctx.stroke();
  } else if (expr === 'worried' || expr === 'grimace') {
    ctx.beginPath();
    ctx.moveTo(-50, -20);
    ctx.quadraticCurveTo(-30, -24, -14, -34);
    ctx.moveTo(12, -34);
    ctx.quadraticCurveTo(28, -24, 48, -20);
    ctx.stroke();
  } else if (expr === 'cold-smirk' || expr === 'smirk') {
    ctx.beginPath();
    ctx.moveTo(-50, -22);
    ctx.lineTo(-14, -20);
    ctx.moveTo(12, -24);
    ctx.quadraticCurveTo(30, -38, 48, -28);
    ctx.stroke();
  } else if (expr === 'sideeye') {
    ctx.beginPath();
    ctx.moveTo(-50, -24);
    ctx.lineTo(-14, -20);
    ctx.moveTo(12, -20);
    ctx.lineTo(48, -24);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(-50, -22);
    ctx.quadraticCurveTo(-32, -36, -14, -25);
    ctx.moveTo(12, -25);
    ctx.quadraticCurveTo(30, -36, 48, -22);
    ctx.stroke();
  }

  // Dainty tiny Ref 1 & 3 curved nose hook!
  ctx.strokeStyle = p.ink;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(-1, 20);
  ctx.quadraticCurveTo(4, 27, -2, 28);
  ctx.stroke();

  // Expressive Cute Mouths (EXACT Ref 1 :O shock & Ref 3 soft rosy smile!)
  const m = Math.max(0, Math.min(1, mouthOpen));
  if (m > 0.1) {
    ctx.fillStyle = '#7c2438';
    ctx.strokeStyle = p.ink;
    ctx.lineWidth = 3.0;
    ctx.beginPath();
    ctx.ellipse(0, 44, 13 + m * 4, 6 + m * 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ee8290';
    ctx.beginPath();
    ctx.ellipse(0, 49 + m * 2, 8.5, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (expr === 'laugh') {
    ctx.fillStyle = '#7c2438';
    ctx.strokeStyle = p.ink;
    ctx.lineWidth = 3.0;
    ctx.beginPath();
    ctx.moveTo(-22, 36);
    ctx.quadraticCurveTo(0, 40, 22, 36);
    ctx.quadraticCurveTo(18, 60, 0, 60);
    ctx.quadraticCurveTo(-18, 60, -22, 36);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ee8290';
    ctx.beginPath();
    ctx.ellipse(0, 53, 10, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (expr === 'shock') {
    // EXACT Ref 1 open :O mouth with cute pink tongue!
    ctx.fillStyle = '#6f2234';
    ctx.strokeStyle = p.ink;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.ellipse(0, 45, 13, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ea8290';
    ctx.beginPath();
    ctx.ellipse(0, 53.5, 8.5, 5.2, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (expr === 'grimace') {
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = p.ink;
    ctx.lineWidth = 3.0;
    ctx.beginPath();
    ctx.roundRect(-18, 39, 36, 12, 6);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-16, 45);
    ctx.lineTo(16, 45);
    ctx.stroke();
  } else if (expr === 'cold-smirk' || expr === 'smirk') {
    ctx.strokeStyle = p.ink;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(-13, 46);
    ctx.quadraticCurveTo(4, 46, 20, 36);
    ctx.stroke();
  } else if (expr === 'worried') {
    ctx.strokeStyle = p.ink;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-14, 49);
    ctx.quadraticCurveTo(0, 39, 14, 49);
    ctx.stroke();
  } else {
    // Cute Ref 3 soft rosy shaped smile!
    ctx.fillStyle = p.lip;
    ctx.beginPath();
    ctx.moveTo(-17, 44);
    ctx.quadraticCurveTo(0, 37, 17, 44);
    ctx.quadraticCurveTo(0, 54, -17, 44);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = p.ink;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-17.5, 43.5);
    ctx.quadraticCurveTo(0, 48.5, 17.5, 43.5);
    ctx.stroke();
  }

  // Ms. Cole iconic vibrant red cat-eye glasses!
  if (id === 'msCole') {
    ctx.save();
    ctx.strokeStyle = '#d1262b';
    ctx.lineWidth = 5;
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    for (const s of [-1, 1]) {
      ctx.save();
      ctx.translate(s === -1 ? -32 : 30, 4);
      ctx.scale(s, 1);
      ctx.beginPath();
      ctx.moveTo(-25, -15);
      ctx.quadraticCurveTo(-2, -26, 27, -23);
      ctx.lineTo(24, 12);
      ctx.quadraticCurveTo(2, 26, -23, 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.34)';
      ctx.beginPath();
      ctx.moveTo(-10, -18);
      ctx.lineTo(2, -18);
      ctx.lineTo(-12, 16);
      ctx.lineTo(-20, 12);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      ctx.restore();
    }
    ctx.beginPath();
    ctx.moveTo(-9, 0);
    ctx.lineTo(8, 0);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

// ── Main Bold Connected Storytime Hero Puppet Drawer ─────────────────────────
export function drawHeroPuppet(
  ctx: CanvasRenderingContext2D,
  id: HeroId,
  x: number,
  y: number,
  opts: HeroDrawOpts = {}
) {
  const {
    outfit = 'default',
    facing = 1,
    expr = 'sweet',
    pose = 'idle',
    walkPhase = 0,
    headTiltDeg = 0,
    breath = 0,
    blink = 0,
    lookX = 0.2,
    lookY = 0,
    mouthOpen = 0,
    scale = 1,
    time = 0,
    shadow = true,
  } = opts;

  const p = PALETTES[id];
  const ageScale = id === 'msCole' ? 1.1 : 1.0;
  const sway = Math.sin(time * 2.2);
  const bLift = -breath * 2.5;

  const isWalk = pose === 'walk';
  const stride = isWalk ? Math.sin(walkPhase) : 0;
  const liftA = isWalk ? Math.max(0, Math.sin(walkPhase)) * 12 : 0;
  const liftB = isWalk ? Math.max(0, -Math.sin(walkPhase)) * 12 : 0;

  // Limb targets (broad sturdy rounded shoulders at (±54, -342)!)
  let bArm = { sx: -54, sy: -340, ex: -78, ey: -262, hx: -72, hy: -194, prop: 'none' as 'none' | 'phone' };
  let fArm = { sx: 54, sy: -340, ex: 78, ey: -262, hx: 72, hy: -194, prop: 'none' as 'none' | 'phone' };

  if (pose === 'worried-observe') {
    bArm = { sx: -54, sy: -340, ex: -78, ey: -268, hx: -30, hy: -258, prop: 'none' };
    fArm = { sx: 54, sy: -340, ex: 78, ey: -272, hx: 22, hy: -276, prop: 'none' };
  } else if (pose === 'hand-on-chest') {
    bArm = { sx: -54, sy: -340, ex: -76, ey: -264, hx: -64, hy: -198, prop: 'none' };
    fArm = { sx: 54, sy: -340, ex: 84, ey: -282, hx: 18, hy: -312, prop: 'none' };
  } else if (pose === 'shrug') {
    bArm = { sx: -54, sy: -340, ex: -102, ey: -282, hx: -136, hy: -316, prop: 'none' };
    fArm = { sx: 54, sy: -340, ex: 102, ey: -282, hx: 136, hy: -316, prop: 'none' };
  } else if (pose === 'hold-phone') {
    bArm = { sx: -54, sy: -340, ex: -76, ey: -264, hx: -62, hy: -200, prop: 'none' };
    fArm = { sx: 54, sy: -340, ex: 96, ey: -286, hx: 82, hy: -350, prop: 'phone' };
  } else if (pose === 'smug-beckon') {
    bArm = { sx: -54, sy: -340, ex: -94, ey: -276, hx: -46, hy: -236, prop: 'none' };
    fArm = { sx: 54, sy: -340, ex: 96, ey: -286, hx: 126, hy: -316, prop: 'none' };
  } else if (pose === 'wave-teach') {
    bArm = { sx: -54, sy: -340, ex: -76, ey: -264, hx: -60, hy: -198, prop: 'none' };
    fArm = {
      sx: 54,
      sy: -340,
      ex: 104,
      ey: -322,
      hx: 118 + Math.sin(time * 6.5) * 10,
      hy: -386,
      prop: 'none',
    };
  } else if (pose === 'walk') {
    bArm = {
      sx: -54,
      sy: -340,
      ex: -68 - stride * 20,
      ey: -262,
      hx: -54 - stride * 34,
      hy: -196,
      prop: 'none',
    };
    fArm = {
      sx: 54,
      sy: -340,
      ex: 68 + stride * 20,
      ey: -262,
      hx: 76 + stride * 34,
      hy: -196,
      prop: 'none',
    };
  }

  // Ground contact shadow oval
  if (shadow) {
    ctx.save();
    ctx.fillStyle = 'rgba(70, 28, 46, 0.16)';
    ctx.beginPath();
    ctx.ellipse(x, y - 1, Math.max(4, 62 * scale * ageScale), Math.max(2, 10 * scale), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale * ageScale * facing, scale * ageScale);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // ── 1. Sturdy Connected Legs, Wide-Leg Jeans / Trousers & Shoes ─────────────
  if (id === 'momo') {
    // EXACT Ref 3 Wide-Leg Baggy Blue Jeans + Strawberry & Heart Patches!
    const drawJeanLeg = (hipX: number, footX: number, footY: number, isFront: boolean) => {
      ctx.save();
      // White & pink sneaker
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = p.ink;
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.ellipse(footX + 8, footY - 10, 29, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f9bdd0';
      ctx.beginPath();
      ctx.ellipse(footX + 2, footY - 15, 19, 8.5, -0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Wide baggy blue denim leg going ALL the way up past hip (-246)
      ctx.fillStyle = isFront ? '#6d91b2' : '#5f81a2';
      ctx.beginPath();
      ctx.moveTo(hipX - 28, -246);
      ctx.lineTo(hipX + 30, -246);
      ctx.lineTo(footX + 36, footY - 24);
      ctx.lineTo(footX - 32, footY - 24);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Cuffed hem
      ctx.fillStyle = '#5a7b9c';
      ctx.beginPath();
      ctx.roundRect(footX - 33, footY - 38, 70, 15, 4);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    };

    drawJeanLeg(-24, -26 - stride * 24, -liftB, false);
    drawJeanLeg(24, 26 + stride * 24, -liftA, true);

    // Ref 3 Strawberry + Heart patches on wide-leg jeans
    drawStrawberry(ctx, -32 - stride * 12, -124 - liftB * 0.4, 0.96, p.ink);
    drawHeartPatch(ctx, -40 - stride * 15, -74 - liftB * 0.6, 0.86, p.ink);
    drawHeartPatch(ctx, 40 + stride * 15, -92 - liftA * 0.5, 0.82, p.ink);

    // Solid High-Waisted Denim Pelvis/Waist (connects seamlessly to BOTH legs & hoodie!)
    ctx.fillStyle = '#6d91b2';
    ctx.strokeStyle = p.ink;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(-54, -284);
    ctx.lineTo(54, -284);
    ctx.lineTo(56, -234);
    ctx.lineTo(-56, -234);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Button, fly & front pockets
    ctx.fillStyle = '#dfe8f2';
    ctx.beginPath();
    ctx.arc(4, -270, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#3b5670';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(4, -262);
    ctx.lineTo(4, -236);
    ctx.moveTo(-54, -264);
    ctx.quadraticCurveTo(-30, -258, -24, -238);
    ctx.moveTo(54, -264);
    ctx.quadraticCurveTo(30, -258, 24, -238);
    ctx.stroke();
  } else if (id === 'tori') {
    const drawToriLeg = (hipX: number, footX: number, footY: number) => {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.strokeStyle = p.ink;
      ctx.lineWidth = 32;
      ctx.beginPath();
      ctx.moveTo(hipX, -238);
      ctx.lineTo(footX, footY - 14);
      ctx.stroke();
      ctx.strokeStyle = p.skin;
      ctx.lineWidth = 25;
      ctx.beginPath();
      ctx.moveTo(hipX, -238);
      ctx.lineTo(footX, footY - 14);
      ctx.stroke();

      // Tall dark crew sock
      const sx = hipX + (footX - hipX) * 0.56;
      const sy = -238 + (footY + 224) * 0.56;
      ctx.strokeStyle = p.ink;
      ctx.lineWidth = 33;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(footX, footY - 14);
      ctx.stroke();
      ctx.strokeStyle = '#282a36';
      ctx.lineWidth = 26;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(footX, footY - 14);
      ctx.stroke();

      ctx.fillStyle = '#ff5470';
      ctx.strokeStyle = p.ink;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.ellipse(footX + 9, footY - 10, 29, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(footX + 9, footY - 4, 26, 5, 0, 0, Math.PI);
      ctx.fill();
      ctx.restore();
    };
    drawToriLeg(-24, -26 - stride * 24, -liftB);
    drawToriLeg(24, 26 + stride * 24, -liftA);

    ctx.fillStyle = '#282a36';
    ctx.strokeStyle = p.ink;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(-52, -284);
    ctx.lineTo(52, -284);
    ctx.lineTo(56, -214);
    ctx.lineTo(8, -214);
    ctx.lineTo(0, -238);
    ctx.lineTo(-8, -214);
    ctx.lineTo(-56, -214);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    // Ms. Cole wide tailored navy trousers + coral flats
    const drawTrouserLeg = (hipX: number, footX: number, footY: number, isFront: boolean) => {
      ctx.save();
      ctx.fillStyle = '#d94d66';
      ctx.strokeStyle = p.ink;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.ellipse(footX + 9, footY - 9, 27, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isFront ? '#314161' : '#273552';
      ctx.beginPath();
      ctx.moveTo(hipX - 27, -246);
      ctx.lineTo(hipX + 29, -246);
      ctx.lineTo(footX + 28, footY - 16);
      ctx.lineTo(footX - 26, footY - 16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    };
    drawTrouserLeg(-22, -24 - stride * 18, -liftB, false);
    drawTrouserLeg(22, 24 + stride * 18, -liftA, true);

    ctx.fillStyle = '#314161';
    ctx.strokeStyle = p.ink;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(-52, -284);
    ctx.lineTo(52, -284);
    ctx.lineTo(54, -234);
    ctx.lineTo(-54, -234);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // ── 2. Upper Body Breath Group (ZERO separation — overlaps 18px DOWN into pants!) ──
  ctx.save();
  ctx.translate(0, bLift);

  // Back Hair layer behind torso & shoulders!
  ctx.save();
  ctx.translate(0, -456);
  ctx.rotate((headTiltDeg * 0.45 * Math.PI) / 180);
  drawBackHair(ctx, id, p, sway);
  ctx.restore();

  // Back Arm
  if (id === 'momo') {
    drawSolidArm(ctx, bArm.sx, bArm.sy, bArm.ex, bArm.ey, bArm.hx, bArm.hy, '#f9bdd0', '#e69cb5', p.skin, p.ink, 'hoodie', bArm.prop);
  } else if (id === 'tori') {
    drawSolidArm(ctx, bArm.sx, bArm.sy, bArm.ex, bArm.ey, bArm.hx, bArm.hy, '#ffd838', '#e6b81c', p.skin, p.ink, 'short-tee', bArm.prop);
  } else {
    const col = outfit === 'art-class' ? '#e6786a' : '#f4eee4';
    const sh = outfit === 'art-class' ? '#c85a4c' : '#d6ccbc';
    drawSolidArm(ctx, bArm.sx, bArm.sy, bArm.ex, bArm.ey, bArm.hx, bArm.hy, col, sh, p.skin, p.ink, 'cardigan', bArm.prop);
  }

  // Solid Connected Torso (goes DOWN to y = -266, overlapping 18px over jeans waistband at -284!)
  ctx.strokeStyle = p.ink;
  ctx.lineWidth = 3.6;

  if (id === 'momo') {
    // Solid white inner tee underneath hoodie (connects CONTINUOUSLY into jeans!)
    ctx.fillStyle = '#fff9f8';
    ctx.beginPath();
    ctx.roundRect(-48, -360, 96, 94, 16);
    ctx.fill();
    ctx.stroke();

    // Bold cozy cropped pastel pink zip-up hoodie panels (EXACT Ref 3!)
    ctx.fillStyle = '#f9bdd0';
    ctx.beginPath();
    ctx.moveTo(-58, -358);
    ctx.quadraticCurveTo(-24, -368, -12, -358);
    ctx.lineTo(-12, -268);
    ctx.lineTo(-54, -268);
    ctx.quadraticCurveTo(-64, -314, -58, -358);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(58, -358);
    ctx.quadraticCurveTo(24, -368, 12, -358);
    ctx.lineTo(12, -268);
    ctx.lineTo(54, -268);
    ctx.quadraticCurveTo(64, -314, 58, -358);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Ribbed hem trim along hoodie bottom
    ctx.fillStyle = '#f3a4be';
    ctx.fillRect(-54, -281, 42, 13);
    ctx.strokeRect(-54, -281, 42, 13);
    ctx.fillRect(12, -281, 42, 13);
    ctx.strokeRect(12, -281, 42, 13);

    // Cute puffy hood collar folds
    ctx.fillStyle = '#f9bdd0';
    ctx.beginPath();
    ctx.moveTo(-28, -368);
    ctx.quadraticCurveTo(-56, -360, -60, -342);
    ctx.quadraticCurveTo(-30, -340, -12, -356);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(28, -368);
    ctx.quadraticCurveTo(56, -360, 60, -342);
    ctx.quadraticCurveTo(30, -340, 12, -356);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Zipper teeth + white drawstring ties!
    ctx.strokeStyle = '#9aa3b2';
    ctx.lineWidth = 2.8;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(-11, -356);
    ctx.lineTo(-11, -270);
    ctx.moveTo(11, -356);
    ctx.lineTo(11, -270);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-18, -354);
    ctx.lineTo(-20, -304);
    ctx.moveTo(18, -354);
    ctx.lineTo(20, -304);
    ctx.stroke();

    // Signature strawberry badge on left chest!
    drawStrawberry(ctx, 34, -324, 0.92, p.ink);
  } else if (id === 'tori') {
    // Solid bright sunshine yellow tee overlapping solidly over dark shorts!
    ctx.fillStyle = '#ffd838';
    ctx.beginPath();
    ctx.moveTo(-58, -358);
    ctx.quadraticCurveTo(0, -370, 58, -358);
    ctx.lineTo(54, -264);
    ctx.quadraticCurveTo(0, -258, -54, -264);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#e6b81c';
    ctx.fillRect(-52, -280, 104, 14);
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-22, -360);
    ctx.quadraticCurveTo(0, -342, 22, -360);
    ctx.stroke();
  } else {
    // Ms. Cole solid blouse + tailored open cardigan overlapping solidly over trousers!
    ctx.fillStyle = outfit === 'art-class' ? '#f4a595' : '#4a9e9b';
    ctx.beginPath();
    ctx.roundRect(-50, -360, 100, 96, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = outfit === 'art-class' ? '#e6786a' : '#f4eee4';
    ctx.beginPath();
    ctx.moveTo(-58, -360);
    ctx.lineTo(-14, -358);
    ctx.lineTo(-18, -262);
    ctx.lineTo(-54, -264);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(58, -360);
    ctx.lineTo(14, -358);
    ctx.lineTo(18, -262);
    ctx.lineTo(54, -264);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#d4a23d';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-18, -360);
    ctx.quadraticCurveTo(0, -326, 18, -360);
    ctx.stroke();
    ctx.fillStyle = '#ffda66';
    ctx.beginPath();
    ctx.arc(0, -338, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Front Arm
  if (id === 'momo') {
    drawSolidArm(ctx, fArm.sx, fArm.sy, fArm.ex, fArm.ey, fArm.hx, fArm.hy, '#f9bdd0', '#e69cb5', p.skin, p.ink, 'hoodie', fArm.prop);
  } else if (id === 'tori') {
    drawSolidArm(ctx, fArm.sx, fArm.sy, fArm.ex, fArm.ey, fArm.hx, fArm.hy, '#ffd838', '#e6b81c', p.skin, p.ink, 'short-tee', fArm.prop);
  } else {
    const col = outfit === 'art-class' ? '#e6786a' : '#f4eee4';
    const sh = outfit === 'art-class' ? '#c85a4c' : '#d6ccbc';
    drawSolidArm(ctx, fArm.sx, fArm.sy, fArm.ex, fArm.ey, fArm.hx, fArm.hy, col, sh, p.skin, p.ink, 'cardigan', fArm.prop);
  }

  // Sturdy cute neck + chin shadow (34px wide — zero stick neck!)
  ctx.fillStyle = p.skin;
  ctx.strokeStyle = p.ink;
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.roundRect(-17, -392, 34, 40, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = p.skinShade;
  ctx.beginPath();
  ctx.ellipse(0, -380, 16, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // ── 3. Independent Head Group (EXACT Wider Rounded Cute Ref 1 & 3 Momo!) ───
  ctx.save();
  ctx.translate(0, -456);
  ctx.rotate((headTiltDeg * Math.PI) / 180);

  // Wider adorable soft rounded face/cheeks/chin (width ±82, chin +72, crown -78!)
  ctx.fillStyle = p.skin;
  ctx.strokeStyle = p.ink;
  ctx.lineWidth = 3.8;
  ctx.beginPath();
  ctx.moveTo(-82, -6);
  ctx.bezierCurveTo(-84, -62, -46, -84, 0, -84);
  ctx.bezierCurveTo(46, -84, 84, -62, 82, -6);
  ctx.bezierCurveTo(82, 42, 46, 72, 0, 74);
  ctx.bezierCurveTo(-46, 72, -82, 42, -82, -6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  drawCuteFace(ctx, id, p, expr, blink, mouthOpen, lookX, lookY);
  drawFrontHair(ctx, id, p, sway);

  ctx.restore(); // end Head
  ctx.restore(); // end Breath body
  ctx.restore(); // end Hero transform
}
