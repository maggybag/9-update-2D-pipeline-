// STAGE 2 — Pure Bold-Outlined Loud House / @DearKennedi 2D Vector + Real Rigged Puppets:
// Section 2 End ("Blocking Birdie & The Three Quiet Weeks") + Section 3 Start ("Ms. Cole Arrives")
// Exact audio segments joined seamlessly (63.37s total):
//   - E1: Ms_Cole_audio_4_1dc1df37.wav  110.10–129.01s  (local  0.00–18.91s)
//   - E2: Ms_Cole_audio_5_798c17e7.wav    0.00– 10.96s  (local 18.91–29.87s)
//   - F : Ms_Cole_audio_6_abc22cd3.wav    0.00– 33.50s  (local 29.87–63.37s)
//
// Zero raster images! Real rigged puppets in exact approved outfits:
//   - Momo: 'sage-cream' (E1), 'cream-brown' (Mom memory), 'pink-tee' (Sunday), 'cream-skirt' (Art class)
//   - Mom : 'cream-cardigan' (Mom golden dining memory)
//   - Dad : 'navy-henley' (Sunday tablet video call from daytime truck cab)
//   - Tori: 'teal-jeans' (Art class shared table side-by-side)
//   - Ms. Cole: 'olive-skirt' (Art class arrival, candy jar, sketchbook, sink)
//
// Locked continuity rules:
//   - Side-by-side seating ONLY (no opposite-room OTS illusion!)
//   - Co-located characters stay in frame on camera zooms
//   - Real chairs at every table, doors taller than adults, shoes grounded on baselines
//   - Warm healthy peach skin tones at all times, zero baked-in horror pallor
//   - 60fps mobile-safe: zero ctx.filter, zero shadowBlur

import { drawClassmate } from '../video/characters';
import { computeSixTricksLipSync, drawClaudePuppet, type MsColeOutfitId, type PuppetExpr } from './claudePuppets';
import { getSliceAssets } from './environments2d';
import { drawPlaidDadPuppet } from './plaidDadPuppet';
import { drawDiningWorld } from './s2cNoodlesMovieNight';
import {
  drawBirthdayCalendar,
  drawBlockUi,
  drawCandyJarCutaway,
  drawCaption,
  drawDeleteAccountUi,
  drawDeleteAppUi,
  drawGlobeCutaway,
  drawHudPill,
  drawSchoolShieldCutaway,
  drawSecretCard,
  drawSketchInsert,
  drawSparkle,
  drawSpeechBubble,
  drawSticker,
  drawThreeWeeksCal,
  S2E2_START,
  S2E3A_DURATION,
  S2F_START,
} from './s2e3aAnimatic';
import { SLICE_H, SLICE_W } from './timeline';

const W = SLICE_W;
const H = SLICE_H;
const INK = '#141118';
const TAU = Math.PI * 2;

const GOLD = '#FFD23F';
const PINK = '#FF5C8D';
const TEAL = '#26B8A8';
const BLUE = '#38BDF8';
const LAVENDER = '#A78BFA';
const RED = '#EF4444';
const GREEN = '#22C55E';
const PEACH = '#FDBA74';

const STAGE2_TAG = 'STAGE 2 VECTOR · S2E + S3A';
const STAGE2_BG = '#22C55E';

function clamp01(x: number): number {
  return x <= 0 ? 0 : x >= 1 ? 1 : x;
}
function easeOutCubic(x: number): number {
  const c = clamp01(x);
  return 1 - (1 - c) ** 3;
}
function springPop(elapsed: number, dur = 0.22): number {
  if (elapsed <= 0) return 0;
  if (elapsed >= dur) return 1;
  const p = elapsed / dur;
  return 1 + Math.sin(p * Math.PI * 1.35) * (1 - p) * 0.28 * (1 - (1 - p) ** 2) - (1 - p) ** 3;
}
function blinkAt(t: number, period = 3.2, offset = 0): number {
  const u = (t + offset) % period;
  if (u > 0.14) return 0;
  return Math.sin((u / 0.14) * Math.PI);
}
function applyCam(ctx: CanvasRenderingContext2D, cx: number, cy: number, zoom: number) {
  ctx.translate(W * 0.5, H * 0.5);
  ctx.scale(zoom, zoom);
  ctx.translate(-cx, -cy);
}

// Reusable bold-outlined wooden chair back
function drawChairBack(ctx: CanvasRenderingContext2D, cx: number, topY: number, w = 136, h = 152, col = '#C98A52') {
  ctx.save();
  ctx.fillStyle = col;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(cx - w * 0.5, topY, w, 28, 10);
  ctx.fill();
  ctx.stroke();
  for (const sx of [-w * 0.36, w * 0.36]) {
    ctx.fillRect(cx + sx - 9, topY + 24, 18, h - 24);
    ctx.strokeRect(cx + sx - 9, topY + 24, 18, h - 24);
  }
  ctx.fillStyle = '#B2743E';
  ctx.fillRect(cx - w * 0.34, topY + 56, w * 0.68, 22);
  ctx.strokeRect(cx - w * 0.34, topY + 56, w * 0.68, 22);
  ctx.restore();
}

// Reusable clear glass jar of colorful sour candy (always ONE jar per desk!)
function drawDeskCandyJar(ctx: CanvasRenderingContext2D, cx: number, baseY: number, s = 1) {
  ctx.save();
  ctx.translate(cx, baseY);
  ctx.scale(s, s);
  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.roundRect(-36, -86, 72, 86, 16);
  ctx.fill();
  ctx.stroke();
  const cols = ['#FF5C8D', '#FFD23F', '#22C55E', '#38BDF8', '#A78BFA', '#FB923C'];
  for (let i = 0; i < 9; i++) {
    const gx = -20 + (i % 3) * 20;
    const gy = -16 - Math.floor(i / 3) * 19;
    ctx.fillStyle = cols[i % cols.length];
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.roundRect(gx - 10, gy - 7, 20, 14, 6);
    ctx.fill();
    ctx.stroke();
  }
  // Gloss highlight strip
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.beginPath();
  ctx.roundRect(-27, -76, 10, 62, 5);
  ctx.fill();
  // Lid
  ctx.fillStyle = BLUE;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(-30, -104, 60, 20, 7);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

// ── WORLD 1 (E1 H1): Official pipeline Momo bedroom (getSliceAssets().momoBedroomJune) + twilight grade! ──
function drawOfficialBedroomShockWorld(
  ctx: CanvasRenderingContext2D,
  t: number,
  opts: {
    expr?: PuppetExpr;
    mouth?: 'shock' | 'worried' | 'uneasy' | 'sweet';
    blink?: number;
    sweat?: number;
  } = {}
) {
  const { expr = 'shock', mouth = 'shock', blink = 0, sweat = 0 } = opts;
  const assets = getSliceAssets();

  // Official pipeline bedroom plate (EXACT match to Parts A, B, C, S2A, S2B & augCall!)
  ctx.drawImage(assets.momoBedroomJune, 0, 0, W, H);

  // Twilight slate-blue evening mood wash (keeps room calm & moody without dulling Momo's skin)
  ctx.fillStyle = 'rgba(28, 38, 76, 0.36)';
  ctx.fillRect(0, 0, W, H);

  // Gentle twinkling fairy lights matching s2bSecretsMath
  for (let i = 0; i < 6; i++) {
    const lx = 150 + i * 74;
    const ly = 136 + Math.sin(i * 1.1) * 18;
    const a = 0.28 + 0.32 * Math.sin(t * 3.4 + i * 1.7);
    ctx.fillStyle = `rgba(255, 240, 175, ${a.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(lx, ly, 16, 0, TAU);
    ctx.fill();
  }

  // Warm rim glow halo behind Momo so her peach skin stays vibrant & healthy!
  const MOMO_X = 640;
  const MOMO_FOOT_Y = 1044;
  const MOMO_SCALE = 0.66;
  ctx.fillStyle = 'rgba(255, 200, 128, 0.28)';
  ctx.beginPath();
  ctx.ellipse(MOMO_X, 344, 215, 265, 0, 0, TAU);
  ctx.fill();

  // Real Momo puppet in exact 'sage-cream' outfit!
  drawClaudePuppet(ctx, 'momo', MOMO_X, MOMO_FOOT_Y, {
    facing: 'front',
    momoOutfit: 'sage-cream',
    expr,
    mouth,
    lookX: 0,
    lookY: 1,
    hideLeftArm: true,
    hideRightArm: true,
    blink,
    scale: MOMO_SCALE,
    shadow: false,
    time: t,
  });

  // Sage-green ribbed sleeves & rounded hands holding matte pink phone back (dual camera bump, no logo!)
  ctx.save();
  ctx.translate(MOMO_X, MOMO_FOOT_Y);
  ctx.scale(MOMO_SCALE, MOMO_SCALE);
  ctx.translate(-378, -1300);

  const drawSleeve = (pts: readonly [number, number, number, number, number, number]) => {
    const [x0, y0, x1, y1, x2, y2] = pts;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(x1, y1, x2, y2);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 61;
    ctx.stroke();
    ctx.strokeStyle = '#8FBF9F';
    ctx.lineWidth = 44;
    ctx.stroke();
    ctx.strokeStyle = '#6D9E7D';
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.moveTo(x0 + 4, y0 + 5);
    ctx.quadraticCurveTo(x1 + 3, y1 + 5, x2 + 2, y2 + 4);
    ctx.stroke();
    ctx.restore();
  };
  drawSleeve([300, 494, 232, 588, 326, 616]);
  drawSleeve([462, 494, 526, 588, 434, 616]);

  // Plain matte pink phone back with dual camera bump facing viewer
  ctx.save();
  ctx.translate(380, 584);
  ctx.fillStyle = '#E89AB2';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.roundRect(-54, -95, 108, 190, 20);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.24)';
  ctx.beginPath();
  ctx.roundRect(-45, -83, 18, 162, 8);
  ctx.fill();
  ctx.fillStyle = '#C97590';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(-43, -79, 45, 53, 12);
  ctx.fill();
  ctx.stroke();
  for (const ly of [-64, -42]) {
    ctx.fillStyle = '#2A2333';
    ctx.beginPath();
    ctx.arc(-27, ly, 9, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#7DD3FC';
    ctx.beginPath();
    ctx.arc(-29, ly - 3, 2.8, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = '#FFF5D6';
  ctx.beginPath();
  ctx.arc(-9, -53, 4, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Warm peach hands gripping edges of phone
  for (const [hx, hy, rot] of [
    [320, 608, -0.15],
    [440, 608, 0.15],
  ] as const) {
    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(rot);
    ctx.fillStyle = '#F2B083';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.ellipse(0, 0, 27, 22, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  // Single glossy sweat drop beside Momo's temple
  if (sweat > 0) {
    const sy = 250 + Math.min(1, sweat * 0.5) * 24;
    ctx.save();
    ctx.translate(742, sy);
    ctx.fillStyle = '#BAE6FD';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, -22);
    ctx.quadraticCurveTo(18, 4, 0, 20);
    ctx.quadraticCurveTo(-18, 4, 0, -22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-4, 2, 4, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
}

// ── WORLD 2 (E1 H2): Cohesive seated hug-knees Momo on bath mat WITH HER 100% REAL PUPPET FACE & HAIR ──
function drawSeatedHugMomo(ctx: CanvasRenderingContext2D, cx: number, matY: number, t: number) {
  const breathe = Math.sin(t * 2.2) * 2.2;
  const blink = blinkAt(t, 3.4, 0.3);
  const SKIN = '#F2B083';
  const SAGE = '#8FBF9F';
  const SAGE_DARK = '#6D9E7D';
  const CREAM = '#F1E6CE';
  const CREAM_SHADE = '#DFD0B1';

  // Exact scale & anchor placing Momo's puppet neck pivot (378, 400) right on top of her seated shoulders!
  const HEAD_SCALE = 0.68;
  const NECK_Y = -248 + breathe;
  const HEAD_FOOT_Y = NECK_Y + (1300 - 400) * HEAD_SCALE;

  ctx.save();
  ctx.translate(cx, matY);

  // Soft contact shadow directly on the bath mat
  ctx.fillStyle = 'rgba(20,17,24,0.16)';
  ctx.beginPath();
  ctx.ellipse(4, -2, 124, 18, 0, 0, TAU);
  ctx.fill();

  // 1) REAL Momo wavy dark-brown back hair layer (from claudePuppets.ts!)
  drawClaudePuppet(ctx, 'momo', 0, HEAD_FOOT_Y, {
    facing: 'front',
    momoOutfit: 'sage-cream',
    expr: 'worried',
    mouth: 'worried',
    backHairOnly: true,
    breathe: false,
    headTiltDeg: -1.5,
    scale: HEAD_SCALE,
    shadow: false,
    time: t,
  });

  // 2) Unified seated cream wide-leg trousers + tucked thigh & shin (ONE solid connected shape!)
  ctx.fillStyle = CREAM;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.moveTo(-78, -114);
  ctx.bezierCurveTo(-96, -34, -56, -4, 12, -8);
  ctx.lineTo(54, -10);
  ctx.bezierCurveTo(96, -14, 108, -72, 92, -142);
  ctx.bezierCurveTo(82, -188, 34, -198, -2, -162);
  ctx.lineTo(-78, -114);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Leg crease separating near thigh & folded knee
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(-2, -162);
  ctx.quadraticCurveTo(16, -98, 22, -10);
  ctx.stroke();
  ctx.fillStyle = CREAM_SHADE;
  ctx.beginPath();
  ctx.ellipse(-28, -58, 34, 42, -0.25, 0, TAU);
  ctx.fill();

  // Grounded sneakers resting directly on bath mat baseline
  for (const [sx, sy, off] of [
    [82, -14, 1],
    [34, -10, 0],
  ] as const) {
    ctx.save();
    ctx.translate(sx, sy);
    ctx.fillStyle = off ? '#D9CEBF' : '#FFFDF7';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-30, 6);
    ctx.quadraticCurveTo(-30, -18, 2, -20);
    ctx.lineTo(36, -6);
    ctx.quadraticCurveTo(46, 2, 36, 10);
    ctx.lineTo(-28, 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#9C7F63';
    ctx.beginPath();
    ctx.roundRect(-28, 2, 66, 8, 4);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(4, -14);
    ctx.lineTo(14, -10);
    ctx.moveTo(14, -11);
    ctx.lineTo(24, -6);
    ctx.stroke();
    ctx.restore();
  }

  // 3) Unified sage-green ribbed long-sleeve torso curving directly from hip up to neck!
  ctx.fillStyle = SAGE;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.moveTo(-88, -116);
  ctx.bezierCurveTo(-104, -172 + breathe, -74, -242 + breathe, -28, -252 + breathe);
  ctx.lineTo(28, -248 + breathe);
  ctx.bezierCurveTo(64, -238 + breathe, 78, -182 + breathe, 70, -138);
  ctx.quadraticCurveTo(18, -124, -88, -116);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Ribbed vertical sweater lines
  ctx.strokeStyle = SAGE_DARK;
  ctx.lineWidth = 3;
  for (const rx of [-58, -32, -8, 18]) {
    ctx.beginPath();
    ctx.moveTo(rx, -238 + breathe);
    ctx.quadraticCurveTo(rx - 8, -184 + breathe, rx - 4, -132);
    ctx.stroke();
  }

  // Upper sage sleeve & forearm wrapping snugly around her tucked knees!
  ctx.fillStyle = SAGE;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.moveTo(-64, -214 + breathe);
  ctx.quadraticCurveTo(-78, -144 + breathe, -20, -116);
  ctx.lineTo(74, -118);
  ctx.quadraticCurveTo(96, -122, 94, -148);
  ctx.quadraticCurveTo(92, -168, 66, -168);
  ctx.lineTo(-10, -164 + breathe);
  ctx.quadraticCurveTo(-24, -188 + breathe, -20, -218 + breathe);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cuff rib band near hand
  ctx.fillStyle = SAGE_DARK;
  ctx.beginPath();
  ctx.roundRect(54, -168, 22, 50, 8);
  ctx.fill();
  ctx.stroke();

  // Rounded warm peach hand gripping cleanly over her bent knee
  ctx.fillStyle = SKIN;
  ctx.beginPath();
  ctx.roundRect(74, -162, 34, 40, 16);
  ctx.fill();
  ctx.stroke();
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(92, -150);
  ctx.lineTo(106, -148);
  ctx.moveTo(92, -140);
  ctx.lineTo(106, -138);
  ctx.stroke();

  // Short neck joining torso and real puppet chin seamlessly
  ctx.fillStyle = SKIN;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.fillRect(-16, -264 + breathe, 34, 28);
  ctx.beginPath();
  ctx.moveTo(-16, -264 + breathe);
  ctx.lineTo(-16, -242 + breathe);
  ctx.moveTo(18, -264 + breathe);
  ctx.lineTo(18, -242 + breathe);
  ctx.stroke();

  // 4) 100% REAL Momo puppet head rig (exact teal eyes, lashes, twin pink notched bows, bangs, blush, nose & worried mouth!)
  drawClaudePuppet(ctx, 'momo', 0, HEAD_FOOT_Y, {
    facing: 'front',
    momoOutfit: 'sage-cream',
    expr: 'worried',
    mouth: 'worried',
    lookX: -2,
    lookY: 3,
    headTiltDeg: -1.5,
    blink,
    headOnly: true,
    breathe: false,
    scale: HEAD_SCALE,
    shadow: false,
    time: t,
  });

  ctx.restore();
}

function drawBathroomFloorWorld(ctx: CanvasRenderingContext2D, t: number, bl: number) {
  // Upper pastel lavender wall
  ctx.fillStyle = '#DDD3F2';
  ctx.fillRect(0, 0, W, H);

  // Glossy pastel mint & cream alternating tile backsplash
  const tileS = 68;
  for (let y = 160; y < 560; y += tileS) {
    for (let x = 0; x < W; x += tileS) {
      const alt = ((x / tileS + y / tileS) | 0) % 2 === 0;
      ctx.fillStyle = alt ? '#CBEFE3' : '#FAF7EA';
      ctx.fillRect(x, y, tileS, tileS);
      ctx.strokeStyle = '#7FB4A4';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(x, y, tileS, tileS);
    }
  }
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.fillRect(-4, 152, W + 8, 22);
  ctx.strokeRect(-4, 152, W + 8, 22);

  // Floor tile plane
  ctx.fillStyle = '#EFF8F5';
  ctx.fillRect(0, 558, W, H - 558);
  ctx.beginPath();
  ctx.moveTo(0, 558);
  ctx.lineTo(W, 558);
  ctx.stroke();
  ctx.strokeStyle = '#B8CFC7';
  ctx.lineWidth = 3;
  for (let x = 80; x < W; x += 150) {
    ctx.beginPath();
    ctx.moveTo(x, 558);
    ctx.lineTo(x - 45, H);
    ctx.stroke();
  }

  // Left vanity cabinet + sink + faucet + dripping water droplet
  ctx.fillStyle = '#8CCBBF';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.fillRect(-6, 300, 356, 268);
  ctx.strokeRect(-6, 300, 356, 268);
  ctx.fillStyle = '#FFF5D6';
  ctx.fillRect(190, 336, 134, 210);
  ctx.strokeRect(190, 336, 134, 210);
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(158, 294, 146, 34, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#CBD5E1';
  ctx.beginPath();
  ctx.roundRect(102, 198, 22, 92, 10);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(102, 198, 64, 20, 9);
  ctx.fill();
  ctx.stroke();
  const dripP = (t * 0.9) % 1;
  ctx.fillStyle = '#7DD3FC';
  ctx.beginPath();
  ctx.arc(158, 224 + dripP * 68, 7 * (1 - dripP * 0.3), 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Towel bar + coral towel behind Momo
  ctx.fillStyle = '#CBD5E1';
  ctx.fillRect(520, 62, 240, 14);
  ctx.strokeRect(520, 62, 240, 14);
  ctx.fillStyle = '#F7A986';
  ctx.beginPath();
  ctx.roundRect(566, 74, 148, 128, 14);
  ctx.fill();
  ctx.stroke();

  // Right coral & white striped shower curtain
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#F27D72' : '#FFFDF8';
    ctx.fillRect(942 + i * 58, 0, 58, 578);
    ctx.strokeRect(942 + i * 58, 0, 58, 578);
  }

  // Fluffy pastel peach bath mat on floor baseline
  ctx.fillStyle = '#FBC2A6';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(354, 574, 560, 88, 36);
  ctx.fill();
  ctx.stroke();

  // Face-down pink phone resting beside Momo's sneakers
  ctx.save();
  ctx.translate(454, 616);
  ctx.rotate(0.18);
  ctx.fillStyle = '#E89AB2';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(-42, -16, 84, 32, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#334155';
  ctx.fillRect(-32, -10, 64, 20);
  ctx.restore();

  // Cohesive unified seated hug-knees Momo (matches Stage 1 H2 shot-for-shot!)
  drawSeatedHugMomo(ctx, 642, 624, t);

  // Cute pins-and-needles sparks around knees/ankles during Beat 3
  if (bl < 2.9) {
    for (let i = 0; i < 6; i++) {
      const a = bl * 6 + i * 1.1;
      const sx = 642 + Math.cos(a) * 145;
      const sy = 562 + Math.sin(a * 1.5) * 38;
      drawSparkle(ctx, sx, sy, 10 + (Math.sin(bl * 12 + i) * 5 + 5), GOLD, a);
    }
  }
}

// ── WORLD 4 (E2 H4 & H5): EXACT Home Kitchen (junePartC walnut cabinets + subway tile, sunny morning!) ──
function drawDayHomeKitchenBackdrop(ctx: CanvasRenderingContext2D) {
  // Warm plaster upper wall
  ctx.fillStyle = '#E8DFD2';
  ctx.fillRect(-40, -40, W + 80, H + 80);

  // Subway tile backsplash (exact same rows & proportions as junePartC!)
  ctx.fillStyle = '#F4F1EC';
  ctx.fillRect(-40, 314, W + 80, 190);
  ctx.strokeStyle = 'rgba(110, 92, 82, 0.22)';
  ctx.lineWidth = 2;
  for (let ty = 314; ty <= 504; ty += 28) {
    ctx.beginPath();
    ctx.moveTo(-40, ty);
    ctx.lineTo(W + 40, ty);
    ctx.stroke();
    const rowOff = Math.floor((ty - 314) / 28) % 2 === 0 ? 0 : 30;
    for (let tx = -40 + rowOff; tx < W + 40; tx += 60) {
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx, ty + 28);
      ctx.stroke();
    }
  }

  // Chestnut-walnut upper cabinets flanking center window (EXACT match to junePartC!)
  const drawCab = (x: number, y: number, w: number, h: number) => {
    ctx.fillStyle = '#6E3E2A';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#583020';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.roundRect(x + 14, y + 14, w - 28, h - 28, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#DFC39B';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x + w - 26, y + h - 24, 5.5, 0, TAU);
    ctx.fill();
    ctx.stroke();
  };
  drawCab(-10, -8, 178, 290);
  drawCab(168, -8, 160, 290);
  drawCab(950, -8, 160, 290);
  drawCab(1110, -8, 180, 290);

  // Matching center kitchen window (410..870, 26..316) — bright golden Sunday morning!
  const winX = 410;
  const winY = 26;
  const winW = 460;
  const winH = 290;
  ctx.fillStyle = '#EFE9DF';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.roundRect(winX - 14, winY - 12, winW + 28, winH + 24, 6);
  ctx.fill();
  ctx.stroke();

  ctx.save();
  ctx.beginPath();
  ctx.rect(winX, winY, winW, winH);
  ctx.clip();
  ctx.fillStyle = '#8CD8FC';
  ctx.fillRect(winX, winY, winW, winH);
  ctx.fillStyle = '#FFF49E';
  ctx.beginPath();
  ctx.arc(winX + 350, winY + 72, 42, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#5BB36A';
  ctx.beginPath();
  ctx.arc(winX + 60, winY + 292, 62, Math.PI, 0);
  ctx.arc(winX + 206, winY + 300, 56, Math.PI, 0);
  ctx.arc(winX + 382, winY + 292, 68, Math.PI, 0);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.strokeRect(winX, winY, winW, winH);
  ctx.fillStyle = '#EFE9DF';
  ctx.fillRect(winX + winW * 0.5 - 6, winY, 12, winH);
  ctx.strokeRect(winX + winW * 0.5 - 6, winY, 12, winH);
  ctx.fillRect(winX, winY + winH * 0.5 - 6, winW, 12);
  ctx.strokeRect(winX, winY + winH * 0.5 - 6, winW, 12);

  // Lower counter apron right beneath subway tile
  ctx.fillStyle = '#C9BBA8';
  ctx.fillRect(-40, 496, W + 80, 260);
  ctx.beginPath();
  ctx.moveTo(-40, 496);
  ctx.lineTo(W + 40, 496);
  ctx.stroke();

  // Warm morning sunlight wash
  ctx.fillStyle = 'rgba(255,226,142,0.16)';
  ctx.fillRect(-40, -40, W + 80, H + 80);
}

function drawSundayKitchenWorld(ctx: CanvasRenderingContext2D, t: number, politeTight = false) {
  drawDayHomeKitchenBackdrop(ctx);

  // Wooden chair behind Momo
  drawChairBack(ctx, 738, 396, 168, 176);

  // Real rigged Momo ('pink-tee') sitting at kitchen table looking left at Dad's tablet!
  drawClaudePuppet(ctx, 'momo', 738, 862, {
    facing: 'front',
    momoOutfit: 'pink-tee',
    expr: politeTight ? 'worried' : 'sweet',
    mouth: 'sweet',
    lookX: -9,
    lookY: 2,
    headTiltDeg: politeTight ? -3 : -1,
    blink: blinkAt(t, 3.3, 0.5),
    scale: 0.52,
    time: t,
  });

  // Wooden kitchen table
  ctx.fillStyle = '#B87B49';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(-20, 566, 1320, 174, 12);
  ctx.fill();
  ctx.stroke();

  // Cheerful striped ceramic mug
  ctx.fillStyle = '#FFFDF5';
  ctx.beginPath();
  ctx.roundRect(910, 514, 92, 96, 18);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PINK;
  ctx.fillRect(914, 538, 84, 14);
  ctx.fillStyle = GOLD;
  ctx.fillRect(914, 560, 84, 14);
  ctx.fillStyle = TEAL;
  ctx.fillRect(914, 582, 84, 14);

  // Tablet propped screen-left facing Momo (dark back faces viewer!)
  ctx.fillStyle = '#3B3D52';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(222, 424);
  ctx.lineTo(486, 404);
  ctx.lineTo(526, 616);
  ctx.lineTo(260, 646);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#141118';
  ctx.beginPath();
  ctx.arc(466, 434, 8, 0, TAU);
  ctx.fill();
}

// ── WORLD 5 (E2 H5): Dad Video Call Inside Daytime Truck Cab on Tablet in SAME Home Kitchen ──
function drawDadTabletWorld(ctx: CanvasRenderingContext2D, t: number, bl: number) {
  drawDayHomeKitchenBackdrop(ctx);

  // Wooden kitchen table top edge
  ctx.fillStyle = '#B87B49';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.fillRect(-20, 566, 1320, 174);
  ctx.strokeRect(-20, 566, 1320, 174);

  // Bold tablet stand + bezel
  ctx.fillStyle = '#252634';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.roundRect(190, 74, 900, 540, 38);
  ctx.fill();
  ctx.stroke();

  // Clipped tablet screen showing bright daytime truck cab!
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(236, 112, 808, 464, 18);
  ctx.clip();

  ctx.fillStyle = '#5CC5FA';
  ctx.fillRect(236, 112, 808, 300);
  ctx.fillStyle = '#64748B';
  ctx.fillRect(236, 330, 808, 120);
  ctx.fillStyle = '#E2E8F0';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.fillRect(820 - (bl * 26) % 120, 268, 120, 86);
  ctx.strokeRect(820 - (bl * 26) % 120, 268, 120, 86);

  ctx.fillStyle = '#475569';
  ctx.fillRect(236, 408, 808, 180);
  ctx.strokeRect(236, 408, 808, 180);
  ctx.strokeStyle = '#1E293B';
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.arc(410, 444, 82, 0, TAU);
  ctx.stroke();

  const talking = Math.max(0, Math.sin(bl * 20) * 0.5 + 0.5);
  drawPlaidDadPuppet(ctx, 640, 855, {
    facing: 'front',
    outfit: 'navy-henley',
    expr: 'smile',
    mouthOpen: bl < 1.15 ? talking * 0.65 : 0,
    lookX: 0,
    lookY: 0,
    headTiltDeg: Math.sin(bl * 3.5) * 4,
    blink: blinkAt(t, 3.0, 0.2),
    scale: 0.53,
    time: t,
  });

  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath();
  ctx.moveTo(236, 112);
  ctx.lineTo(540, 112);
  ctx.lineTo(390, 576);
  ctx.lineTo(236, 576);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// ── WORLD 6 (S3 F): Proper Sunlit Teal / Peach / Mint Art Classroom matching Stage 1 H6/H7/H8! ──
function drawArtClassroomBg(ctx: CanvasRenderingContext2D, lateAfternoon = false) {
  // Acoustic ceiling strip across top
  ctx.fillStyle = lateAfternoon ? '#E8D5B7' : '#FFF4DC';
  ctx.fillRect(0, 0, W, 46);
  ctx.strokeStyle = 'rgba(20,17,24,0.16)';
  ctx.lineWidth = 2;
  for (let x = 160; x < W; x += 220) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 46);
    ctx.stroke();
  }

  // Back wall teal/mint split + warm peach right window wall (exact H6/H7/H8 palette!)
  ctx.fillStyle = lateAfternoon ? '#599E9A' : '#3AB6A7';
  ctx.fillRect(0, 46, 780, 454);
  ctx.fillStyle = lateAfternoon ? '#6BB2A4' : '#7EE0B9';
  ctx.fillRect(780, 46, 260, 454);
  ctx.fillStyle = lateAfternoon ? '#E89B75' : '#FFC4A3';
  ctx.fillRect(1040, 46, 240, 520);

  // Subtle wall corner lines + baseboard
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(0, 46);
  ctx.lineTo(W, 46);
  ctx.moveTo(780, 46);
  ctx.lineTo(780, 500);
  ctx.moveTo(1040, 46);
  ctx.lineTo(1040, 500);
  ctx.stroke();

  // Tiled mint floor plane with soft perspective lines
  ctx.fillStyle = lateAfternoon ? '#81BEB0' : '#A9EDD4';
  ctx.fillRect(0, 500, W, H - 500);
  ctx.fillStyle = lateAfternoon ? '#769F93' : '#96DAC1';
  ctx.fillRect(0, 488, W, 14);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(0, 500);
  ctx.lineTo(W, 500);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(20,17,24,0.12)';
  ctx.lineWidth = 2.5;
  for (let x = -120; x < W + 240; x += 170) {
    ctx.beginPath();
    ctx.moveTo(x, 500);
    ctx.lineTo(x + (x - 640) * 0.28, H);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(0, 565);
  ctx.lineTo(W, 565);
  ctx.moveTo(0, 640);
  ctx.lineTo(W, 640);
  ctx.stroke();

  // Framed cork bulletin board packed with student artworks (zero text!)
  ctx.fillStyle = '#B87B49';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.fillRect(102, 74, 384, 198);
  ctx.strokeRect(102, 74, 384, 198);
  ctx.fillStyle = '#D99B5E';
  ctx.fillRect(114, 86, 360, 174);
  ctx.strokeRect(114, 86, 360, 174);
  const papers = [
    [128, 98, 66, 76, '#FF8FAB'],
    [206, 102, 72, 62, '#FFD23F'],
    [292, 96, 62, 82, '#38BDF8'],
    [368, 100, 92, 72, '#A7F3D0'],
    [152, 184, 78, 62, '#FFFFFF'],
    [244, 176, 86, 68, '#FEF08A'],
    [346, 184, 102, 62, '#FBCFE8'],
  ] as const;
  for (const [px, py, pw, ph, col] of papers) {
    ctx.fillStyle = col;
    ctx.lineWidth = 3;
    ctx.fillRect(px, py, pw, ph);
    ctx.strokeRect(px, py, pw, ph);
  }
  // Tiny cute art doodles inside pinned pages
  ctx.fillStyle = '#FB7185';
  ctx.beginPath();
  ctx.arc(161, 134, 16, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#22C55E';
  ctx.beginPath();
  ctx.moveTo(216, 152);
  ctx.lineTo(242, 118);
  ctx.lineTo(268, 152);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#F59E0B';
  ctx.beginPath();
  ctx.arc(414, 132, 14, 0, TAU);
  ctx.fill();

  // Double-basin stainless classroom sink + exposed P-trap pipe + peach counter + brush cup!
  ctx.fillStyle = '#94A3B8';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(190, 356, 22, 60, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#F7A986';
  ctx.lineWidth = 5;
  ctx.fillRect(104, 356, 266, 144);
  ctx.strokeRect(104, 356, 266, 144);
  ctx.strokeRect(237, 370, 0, 120);
  ctx.beginPath();
  ctx.moveTo(237, 356);
  ctx.lineTo(237, 500);
  ctx.stroke();
  // Stainless basin lip
  ctx.fillStyle = '#E2E8F0';
  ctx.fillRect(96, 304, 282, 54);
  ctx.strokeRect(96, 304, 282, 54);
  // Twin chrome gooseneck faucets
  for (const fx of [186, 284]) {
    ctx.fillStyle = '#CBD5E1';
    ctx.beginPath();
    ctx.roundRect(fx - 8, 258, 16, 48, 6);
    ctx.fill();
    ctx.stroke();
  }
  // Yellow cup with colorful paintbrushes
  ctx.fillStyle = GOLD;
  ctx.fillRect(390, 314, 44, 44);
  ctx.strokeRect(390, 314, 44, 44);
  for (const [bx, col] of [
    [400, '#EF4444'],
    [412, '#3B82F6'],
    [424, '#22C55E'],
  ] as const) {
    ctx.fillStyle = col;
    ctx.fillRect(bx - 3, 284, 6, 30);
    ctx.strokeRect(bx - 3, 284, 6, 30);
  }

  // Rolling wire painting drying rack filled with colorful paintings
  ctx.fillStyle = '#94A3B8';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.fillRect(548, 162, 166, 336);
  ctx.strokeRect(548, 162, 166, 336);
  const rackCols = ['#FF8FAB', '#FFD23F', '#38BDF8', '#A78BFA', '#4ADE80'];
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = rackCols[i % rackCols.length];
    ctx.fillRect(560, 182 + i * 36, 142, 14);
    ctx.strokeRect(560, 182 + i * 36, 142, 14);
  }

  // Tall classroom door with transom & glass panel (noticeably taller than adults!)
  ctx.fillStyle = '#EFE9DF';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.fillRect(850, 62, 162, 438);
  ctx.strokeRect(850, 62, 162, 438);
  ctx.fillStyle = '#CFEBF5';
  ctx.fillRect(868, 78, 126, 48);
  ctx.strokeRect(868, 78, 126, 48);
  ctx.fillStyle = '#D98E6C';
  ctx.fillRect(864, 138, 134, 362);
  ctx.strokeRect(864, 138, 134, 362);
  ctx.fillStyle = '#CFEBF5';
  ctx.fillRect(888, 174, 86, 122);
  ctx.strokeRect(888, 174, 86, 122);
  ctx.fillStyle = '#CBD5E1';
  ctx.beginPath();
  ctx.arc(980, 342, 9, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Right mullioned classroom window on warm peach wall
  ctx.fillStyle = '#EFE9DF';
  ctx.fillRect(1088, 92, 198, 250);
  ctx.strokeRect(1088, 92, 198, 250);
  ctx.fillStyle = lateAfternoon ? '#FDBA74' : '#FEF9C3';
  ctx.fillRect(1102, 106, 172, 222);
  ctx.strokeRect(1102, 106, 172, 222);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(1188, 106);
  ctx.lineTo(1188, 328);
  ctx.moveTo(1102, 217);
  ctx.lineTo(1274, 217);
  ctx.stroke();

  // Left wooden easel
  ctx.fillStyle = '#C98A52';
  ctx.lineWidth = 4.5;
  ctx.fillRect(28, 300, 12, 222);
  ctx.strokeRect(28, 300, 12, 222);
  ctx.fillStyle = '#FFFDF5';
  ctx.fillRect(-16, 252, 102, 146);
  ctx.strokeRect(-16, 252, 102, 146);

  // Soft sunlit window rays + floor sun patches
  ctx.fillStyle = lateAfternoon ? 'rgba(255,196,112,0.22)' : 'rgba(255,252,196,0.24)';
  ctx.beginPath();
  ctx.moveTo(1280, 106);
  ctx.lineTo(1280, 330);
  ctx.lineTo(740, 620);
  ctx.lineTo(590, 620);
  ctx.closePath();
  ctx.fill();
}

// Helper: EXACT matching Loud House classmate puppet (reusing src/video/characters.ts drawClassmate!)
// Positioned behind its own desk baseline so legs stay cleanly occluded behind desk with zero mismatched art!
function drawSeatedLoudHouseStudent(
  ctx: CanvasRenderingContext2D,
  cx: number,
  deskTopY: number,
  scale: number,
  spec: Parameters<typeof drawClassmate>[4],
  chairBehind = true
) {
  const kScale = scale * (500 / 591);
  // Align torso bottom (y=424) right behind deskTopY + 12
  const anchorY = deskTopY + 16 + (665 - 424) * kScale;

  if (chairBehind && spec.facing !== 'back') {
    drawChairBack(ctx, cx, deskTopY - 62 * (scale / 0.68), 104 * (scale / 0.68), 96 * (scale / 0.68));
  }

  ctx.save();
  ctx.beginPath();
  ctx.rect(cx - 260, -80, 520, deskTopY + 104);
  ctx.clip();
  drawClassmate(ctx, cx, anchorY, scale, {
    ...spec,
    bustOnly: true,
  });
  ctx.restore();
}

// H6: Momo & Tori side-by-side at shared art table + matching Loud House classmates at flanking student desks!
function drawClassroomGirlsWorld(ctx: CanvasRenderingContext2D, t: number, toriSpeaking = false) {
  drawArtClassroomBg(ctx, false);

  // Far-left & far-right classmates at SEPARATE student tables (same Loud House character design!)
  drawSeatedLoudHouseStudent(ctx, 166, 488, 0.6, {
    shirt: '#60A5FA',
    hair: '#2B1F1B',
    skin: '#E6B08E',
    iris: '#4A5D4E',
    style: 'boy-fade',
    expr: 'sweet',
    lookX: -4,
    blink: blinkAt(t, 3.8, 0.5),
  });
  ctx.fillStyle = '#B87B49';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.fillRect(62, 488, 198, 22);
  ctx.strokeRect(62, 488, 198, 22);

  drawSeatedLoudHouseStudent(ctx, 1142, 488, 0.6, {
    shirt: '#F472B6',
    hair: '#1E1418',
    skin: '#C88D6B',
    iris: '#5B463C',
    style: 'braids',
    hairClip: '#FFD23F',
    expr: 'sweet',
    lookX: -5,
    blink: blinkAt(t, 3.5, 1.1),
  });
  ctx.fillStyle = '#B87B49';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.fillRect(1048, 488, 198, 22);
  ctx.strokeRect(1048, 488, 198, 22);

  // Chairs behind BOTH Momo & Tori
  drawChairBack(ctx, 480, 396, 124, 168);
  drawChairBack(ctx, 816, 396, 124, 168);

  // Side-by-side real puppets!
  drawClaudePuppet(ctx, 'momo', 480, 742, {
    facing: 'front',
    momoOutfit: 'cream-skirt',
    expr: 'sweet',
    mouth: 'sweet',
    lookX: toriSpeaking ? 9 : -8,
    lookY: 0,
    blink: blinkAt(t, 3.1, 0.3),
    scale: 0.43,
    time: t,
  });

  drawClaudePuppet(ctx, 'tori', 816, 742, {
    facing: 'front',
    toriOutfit: 'teal-jeans',
    expr: toriSpeaking ? 'laugh' : 'sweet',
    mouth: toriSpeaking ? 'laugh' : 'sweet',
    mouthOpen: toriSpeaking ? computeSixTricksLipSync(true, t, -1, 3.1) * 0.72 : 0,
    lookX: -8,
    lookY: 0,
    blink: blinkAt(t, 3.4, 0.8),
    scale: 0.43,
    time: t,
  });

  // Shared wooden art table
  ctx.fillStyle = '#C98A52';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.fillRect(216, 488, 860, 36);
  ctx.strokeRect(216, 488, 860, 36);
  ctx.fillRect(256, 524, 24, 176);
  ctx.strokeRect(256, 524, 24, 176);
  ctx.fillRect(1012, 524, 24, 176);
  ctx.strokeRect(1012, 524, 24, 176);
}

// H7: Ms. Cole at FRONT of room behind teacher desk beside ONE sour candy jar!
// ZERO students behind Ms. Cole — on wide shots, seated Loud House classmates sit in the FOREGROUND facing her!
function drawColeSoloDeskWorld(
  ctx: CanvasRenderingContext2D,
  t: number,
  opts: {
    coolShift?: number;
    coleOutfit?: MsColeOutfitId;
    coleExpr?: PuppetExpr;
    colePose?: 'idle' | 'hand-on-chest' | 'wave';
    coleMouthOpen?: number;
    coleHeadTilt?: number;
    showForegroundClass?: boolean;
  } = {}
) {
  const {
    coolShift = 0,
    coleOutfit = 'sage-slacks',
    coleExpr = 'sweet',
    colePose = 'idle',
    coleMouthOpen = 0,
    coleHeadTilt = 0,
    showForegroundClass = false,
  } = opts;

  drawArtClassroomBg(ctx, false);

  drawClaudePuppet(ctx, 'msCole', 640, 845, {
    facing: 'front',
    msColeOutfit: coleOutfit,
    expr: coleExpr,
    pose: colePose,
    mouth: 'sweet',
    mouthOpen: coleMouthOpen,
    headTiltDeg: coleHeadTilt,
    lookX: 0,
    lookY: 1,
    blink: blinkAt(t, 3.4, 0.4),
    scale: 0.51,
    time: t,
  });

  // Wooden teacher desk
  ctx.fillStyle = '#C98A52';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.fillRect(184, 528, 912, 192);
  ctx.strokeRect(184, 528, 912, 192);
  ctx.fillStyle = '#A86E3E';
  ctx.fillRect(184, 528, 912, 24);
  ctx.strokeRect(184, 528, 912, 24);

  // SINGLE glass jar of colorful sour candy on Ms. Cole's desk!
  drawDeskCandyJar(ctx, 356, 540, 1.15);

  if (coolShift > 0) {
    ctx.fillStyle = `rgba(38,184,168,${coolShift * 0.16})`;
    ctx.fillRect(0, 0, W, H);
  }

  // On wide intro shot: matching Loud House students seated in FRONT ROW looking TOWARD Ms. Cole (facing back!)
  if (showForegroundClass) {
    drawSeatedLoudHouseStudent(
      ctx,
      118,
      748,
      0.86,
      {
        shirt: '#FACC15',
        hair: '#3B2820',
        skin: '#F3B892',
        style: 'ponytail',
        facing: 'back',
      },
      false
    );
    drawSeatedLoudHouseStudent(
      ctx,
      1166,
      748,
      0.88,
      {
        shirt: '#A78BFA',
        hair: '#241816',
        skin: '#D69A72',
        style: 'curly',
        facing: 'back',
      },
      false
    );
  }
}

// H8 / H9 / H10: Ms. Cole + Momo + Tori together at shared art table + matching Loud House classmate!
function drawClassroomTrioWorld(
  ctx: CanvasRenderingContext2D,
  t: number,
  opts: {
    coleExpr: PuppetExpr;
    coleOutfit?: MsColeOutfitId;
    colePose?: 'idle' | 'hand-on-chest';
    coleMouthOpen?: number;
    coleHeadTilt?: number;
    momoExpr: PuppetExpr;
    momoMouth?: 'sweet' | 'worried' | 'uneasy' | 'shock' | 'grimace';
    momoOpen?: number;
    glint?: number;
  }
) {
  drawArtClassroomBg(ctx, false);

  // Matching Loud House student seated at separate far-right art desk (NEVER behind Ms. Cole!)
  drawSeatedLoudHouseStudent(ctx, 1188, 492, 0.56, {
    shirt: '#4ADE80',
    hair: '#592E23',
    skin: '#F0B68A',
    iris: '#4B6B65',
    style: 'straight',
    expr: 'sweet',
    lookX: -4,
    blink: blinkAt(t, 3.6, 0.7),
  });
  ctx.fillStyle = '#B87B49';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.fillRect(1106, 492, 184, 22);
  ctx.strokeRect(1106, 492, 184, 22);

  // Chairs for Momo and Tori
  drawChairBack(ctx, 710, 412, 120, 158);
  drawChairBack(ctx, 1045, 412, 120, 158);

  // Ms. Cole standing screen-left leaning slightly warmly toward sketchbook
  drawClaudePuppet(ctx, 'msCole', 392, 684, {
    facing: 'front',
    msColeOutfit: opts.coleOutfit ?? 'sage-slacks',
    expr: opts.coleExpr,
    pose: opts.colePose ?? 'idle',
    mouth: 'sweet',
    mouthOpen: opts.coleMouthOpen ?? 0,
    lookX: 9,
    lookY: 3,
    headTiltDeg: opts.coleHeadTilt ?? 6,
    blink: blinkAt(t, 3.6, 0.2),
    scale: 0.43,
    time: t,
  });

  // Momo seated center-right looking up at Ms. Cole
  drawClaudePuppet(ctx, 'momo', 710, 748, {
    facing: 'front',
    momoOutfit: 'cream-skirt',
    expr: opts.momoExpr,
    mouth: opts.momoMouth,
    mouthOpen: opts.momoOpen,
    lookX: -9,
    lookY: -3,
    headTiltDeg: -4,
    blink: blinkAt(t, 3.2, 0.6),
    scale: 0.42,
    time: t,
  });

  // Tori painting cheerfully on far right
  drawClaudePuppet(ctx, 'tori', 1045, 748, {
    facing: 'front',
    toriOutfit: 'teal-jeans',
    expr: 'laugh',
    mouth: 'laugh',
    lookX: -4,
    lookY: 2,
    blink: blinkAt(t, 3.3, 1.0),
    scale: 0.42,
    time: t,
  });

  // Shared wooden table foreground
  ctx.fillStyle = '#C98A52';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.fillRect(216, 496, 1010, 34);
  ctx.strokeRect(216, 496, 1010, 34);
  ctx.fillRect(246, 530, 22, 168);
  ctx.strokeRect(246, 530, 22, 168);

  // Open sketchbook right in front of Momo
  ctx.fillStyle = '#FFFDF5';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(574, 480, 174, 30, 6);
  ctx.fill();
  ctx.stroke();

  // Cute wooden tabletop mini-easel in front of Tori matching Stage 1 H8!
  ctx.fillStyle = '#B87B49';
  ctx.lineWidth = 4;
  ctx.fillRect(928, 392, 12, 106);
  ctx.strokeRect(928, 392, 12, 106);
  ctx.fillStyle = '#FFFDF5';
  ctx.fillRect(882, 398, 92, 96);
  ctx.strokeRect(882, 398, 92, 96);

  // Animated crisp white glasses glint sparkle on Ms. Cole's cat-eye glasses!
  if (opts.glint && opts.glint > 0.02) {
    drawSparkle(ctx, 434, 246, opts.glint * 32, '#FFFFFF', 0.22);
  }
}

// H11 (3 WEEKS AGO — NEW DAY OUTFITS!):
// Momo = 'black-olive' (official 3 Weeks Ago outfit!), Ms. Cole = 'olive-skirt' (official 3 Weeks Ago outfit!)
function drawDeskPhoneWorld(ctx: CanvasRenderingContext2D, t: number, pulseOn: boolean, bl: number) {
  drawArtClassroomBg(ctx, true);

  // Far background: Ms. Cole ('olive-skirt') turned slightly rinsing brushes at sink
  drawClaudePuppet(ctx, 'msCole', 256, 616, {
    facing: 'side-left',
    msColeOutfit: 'olive-skirt',
    expr: 'sweet',
    scale: 0.34,
    time: t,
  });

  // Mid-ground behind desk: Momo ('black-olive' new-day outfit!) glancing down at glowing phone
  drawClaudePuppet(ctx, 'momo', 835, 760, {
    facing: 'front',
    momoOutfit: 'black-olive',
    expr: 'sweet',
    mouth: 'sweet',
    lookX: -6,
    lookY: 8,
    headTiltDeg: -4,
    blink: blinkAt(t, 3.2, 0.3),
    scale: 0.45,
    time: t,
  });

  // Purple backpack straps on Momo's shoulders
  ctx.strokeStyle = INK;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(790, 424);
  ctx.lineTo(784, 520);
  ctx.moveTo(880, 424);
  ctx.lineTo(886, 520);
  ctx.stroke();
  ctx.strokeStyle = '#9E7BB5';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(790, 424);
  ctx.lineTo(784, 520);
  ctx.moveTo(880, 424);
  ctx.lineTo(886, 520);
  ctx.stroke();

  // Foreground teacher desk
  ctx.fillStyle = '#C98A52';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-20, 488);
  ctx.lineTo(1060, 488);
  ctx.lineTo(1160, 740);
  ctx.lineTo(-20, 740);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Single glass sour candy jar on desk corner
  drawDeskCandyJar(ctx, 272, 502, 0.92);

  // Closed hardcover sketchbook
  ctx.fillStyle = '#B8A89A';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(318, 524);
  ctx.lineTo(548, 524);
  ctx.lineTo(582, 594);
  ctx.lineTo(298, 594);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Blank glowing smartphone right beside sketchbook!
  const glow = pulseOn ? 0.5 + 0.5 * Math.sin(bl * 6) : 0.25;
  ctx.fillStyle = `rgba(56,189,248,${0.2 + glow * 0.28})`;
  ctx.beginPath();
  ctx.ellipse(696, 560, 128 + glow * 28, 48 + glow * 14, 0, 0, TAU);
  ctx.fill();

  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.moveTo(626, 530);
  ctx.lineTo(744, 530);
  ctx.lineTo(772, 588);
  ctx.lineTo(616, 588);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#E0F7FF';
  ctx.beginPath();
  ctx.moveTo(638, 536);
  ctx.lineTo(736, 536);
  ctx.lineTo(760, 580);
  ctx.lineTo(628, 580);
  ctx.closePath();
  ctx.fill();
}

// H12 (3 WEEKS AGO — EXACT SAME late-afternoon art classroom as H11!):
// Keeps Ms. Cole at the sink, candy jar & sketchbook corners, and warm late-afternoon light!
function drawNosyCloseUpWorld(ctx: CanvasRenderingContext2D, t: number, bl: number) {
  drawArtClassroomBg(ctx, true);

  // Keep Ms. Cole softly at the sink in the background (EXACT room continuity with H11!)
  drawClaudePuppet(ctx, 'msCole', 256, 616, {
    facing: 'side-left',
    msColeOutfit: 'olive-skirt',
    expr: 'sweet',
    scale: 0.34,
    time: t,
  });

  // Subtle localized phone glow only near bottom center of desk/chin (NOT a huge blue wall circle!)
  const glow = 0.55 + 0.25 * Math.sin(bl * 5);
  ctx.fillStyle = `rgba(125,211,252,${0.22 * glow})`;
  ctx.beginPath();
  ctx.ellipse(640, 560, 170, 96, 0, 0, TAU);
  ctx.fill();

  drawClaudePuppet(ctx, 'momo', 640, 1080, {
    facing: 'front',
    momoOutfit: 'black-olive',
    expr: 'smirk',
    mouth: 'smirk',
    lookX: Math.sin(bl * 3) * 3,
    lookY: 7,
    headTiltDeg: 3,
    blink: blinkAt(t, 3.3, 0.5),
    scale: 0.78,
    time: t,
  });

  // Matching teacher desk + candy jar edge + phone edge right where H11 placed them
  ctx.fillStyle = '#C98A52';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.fillRect(-10, 594, W + 20, 140);
  ctx.strokeRect(-10, 594, W + 20, 140);

  drawDeskCandyJar(ctx, 210, 608, 0.9);

  // Closed sketchbook edge left of phone
  ctx.fillStyle = '#B8A89A';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(356, 578, 176, 26, 6);
  ctx.fill();
  ctx.stroke();

  // Glowing phone face edge right under Momo's chin
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.roundRect(574, 576, 132, 22, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#E0F7FF';
  ctx.fillRect(584, 581, 112, 12);
}

// ── Main Stage 2 Pure Vector + Real Puppets Renderer ──
export function renderS2E3AVector(
  ctx: CanvasRenderingContext2D,
  tRaw: number,
  captionsOn = true,
  showBadge = true
) {
  const t = Math.max(0, Math.min(S2E3A_DURATION, tRaw));
  ctx.clearRect(0, 0, W, H);

  // ── E1: 0.00–18.91s ──
  if (t < 2.1) {
    const p = easeOutCubic(t / 2.1);
    ctx.save();
    applyCam(ctx, 640, 344, 1.12 + p * 0.16);
    drawOfficialBedroomShockWorld(ctx, t, {
      expr: 'shock',
      mouth: 'shock',
      blink: 0,
      sweat: t,
    });
    ctx.restore();
    ctx.fillStyle = `rgba(56,189,248,${0.12 * (1 - p * 0.4)})`;
    ctx.fillRect(0, 0, W, H);
    drawSticker(ctx, 1020, 152, 'FROZE COLD', springPop(t - 0.12, 0.2), {
      bg: BLUE,
      fg: INK,
      rot: 0.06,
      fontSize: 24,
    });
    if (showBadge) drawHudPill(ctx, 'E1 · BEDROOM SHOCK', BLUE, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 3.0) {
    const bl = t - 2.1;
    ctx.save();
    applyCam(ctx, 640, 304, 1.48 + bl * 0.08);
    drawOfficialBedroomShockWorld(ctx, t, {
      expr: 'shock',
      mouth: 'shock',
      blink: 0,
    });
    ctx.restore();
    if (showBadge) drawHudPill(ctx, 'E1 · NO REPLY', BLUE, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 4.0) {
    drawBlockUi(ctx, t - 3.0);
    if (showBadge) drawHudPill(ctx, 'E1 · BLOCK BIRDIE', RED, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 5.5) {
    drawDeleteAppUi(ctx, t - 4.0);
    if (showBadge) drawHudPill(ctx, 'E1 · SILENCE DROP', GOLD, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 7.2) {
    drawDeleteAccountUi(ctx, t - 5.5);
    if (showBadge) drawHudPill(ctx, 'E1 · ACCOUNT WIPED', RED, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 10.1) {
    const bl = t - 7.2;
    ctx.save();
    applyCam(ctx, 640, 360, 1.0 + easeOutCubic(bl / 2.9) * 0.08);
    drawBathroomFloorWorld(ctx, t, bl);
    ctx.restore();
    drawSticker(ctx, 265, 160, 'LEGS ASLEEP', springPop(bl - 0.5, 0.22), {
      bg: LAVENDER,
      fg: '#FFFFFF',
      rot: -0.05,
      fontSize: 22,
    });
    if (showBadge) drawHudPill(ctx, 'E1 · BATHROOM FLOOR', LAVENDER, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 11.8) {
    const bl = t - 10.1;
    ctx.save();
    applyCam(ctx, 644, 286, 1.56 + bl * 0.08);
    drawBathroomFloorWorld(ctx, t, 4);
    ctx.restore();
    if (showBadge) drawHudPill(ctx, "E1 · DIDN'T TELL MOM", LAVENDER, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 13.9) {
    const bl = t - 11.8;
    ctx.save();
    applyCam(ctx, 640, 356, 1.04 + easeOutCubic(bl / 2.1) * 0.08);
    // EXACT same dining room from Part C where Momo & Mom ate noodles!
    drawDiningWorld(ctx, t, {
      boxesOpen: true,
      momExpr: 'sweet',
      momLookX: 9,
      momoExpr: 'sweet',
      momoMouth: 'sweet',
      momoLookX: -9,
      momoLookY: 0,
      steam: true,
    });
    // Soft warm golden memory tint!
    ctx.fillStyle = 'rgba(255, 224, 130, 0.14)';
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
    drawSparkle(ctx, 240, 175, 18 * (0.7 + Math.sin(bl * 6) * 0.3), GOLD, 0.2);
    drawSparkle(ctx, 1030, 165, 16 * (0.7 + Math.cos(bl * 6) * 0.3), GOLD, -0.2);
    drawSticker(ctx, 640, 118, 'GOOD AGAIN', springPop(bl - 0.2, 0.2), {
      bg: GOLD,
      rot: -0.02,
      fontSize: 24,
    });
    if (showBadge) drawHudPill(ctx, 'E1 · GOLDEN MEMORY', GOLD, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 15.5) {
    drawSecretCard(ctx, t - 13.9, 0);
    if (showBadge) drawHudPill(ctx, 'E1 · TO EXPLAIN BIRDIE', LAVENDER, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 16.7) {
    drawSecretCard(ctx, t - 15.5, 1);
    if (showBadge) drawHudPill(ctx, 'E1 · SECRET 1 OF 3', GOLD, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 17.8) {
    drawSecretCard(ctx, t - 16.7, 2);
    if (showBadge) drawHudPill(ctx, 'E1 · SECRET 2 OF 3', BLUE, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < S2E2_START) {
    drawSecretCard(ctx, t - 17.8, 3);
    if (showBadge) drawHudPill(ctx, 'E1 · SECRET 3 OF 3', PINK, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  }
  // ── E2: 18.91–29.87s ──
  else if (t < 20.61) {
    const bl = t - S2E2_START;
    ctx.save();
    applyCam(ctx, 640, 360, 1.02 + easeOutCubic(bl / 1.7) * 0.06);
    drawSundayKitchenWorld(ctx, t, false);
    ctx.restore();
    drawSticker(ctx, 250, 148, 'SUNDAY MORNING', springPop(bl - 0.12, 0.2), {
      bg: GOLD,
      rot: -0.04,
      fontSize: 22,
    });
    if (showBadge) drawHudPill(ctx, 'E2 · SUNDAY KITCHEN', GOLD, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 21.91) {
    const bl = t - 20.61;
    ctx.save();
    applyCam(ctx, 640, 360, 1.02 + easeOutCubic(bl / 1.3) * 0.06);
    drawDadTabletWorld(ctx, t, bl);
    ctx.restore();
    drawSpeechBubble(ctx, 980, 198, ['"You good, kiddo?"'], springPop(bl - 0.08, 0.2), {
      bg: '#DCFCE7',
      tail: 'left',
      fontSize: 24,
    });
    if (showBadge) drawHudPill(ctx, 'E2 · DAD CALLS', GREEN, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 23.41) {
    const bl = t - 21.91;
    ctx.save();
    applyCam(ctx, 738, 324, 1.48 + easeOutCubic(bl / 1.5) * 0.08);
    drawSundayKitchenWorld(ctx, t, true);
    ctx.restore();
    drawSpeechBubble(ctx, 320, 224, ['"Yes!"'], springPop(bl - 0.1, 0.18), {
      bg: '#FFFFFF',
      tail: 'right',
      fontSize: 28,
    });
    if (showBadge) drawHudPill(ctx, 'E2 · SMALL SMILE', GOLD, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 25.71) {
    drawGlobeCutaway(ctx, t - 23.41);
    if (showBadge) drawHudPill(ctx, 'E2 · GLOBE PIN', BLUE, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 27.37) {
    drawSchoolShieldCutaway(ctx, t - 25.71);
    if (showBadge) drawHudPill(ctx, 'E2 · SCHOOL SHIELD', TEAL, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < S2F_START) {
    drawThreeWeeksCal(ctx, t - 27.37);
    if (showBadge) drawHudPill(ctx, 'E2 · 3 QUIET WEEKS', GOLD, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  }
  // ── F: 29.87–63.37s ──
  else if (t < 31.47) {
    const bl = t - S2F_START;
    ctx.save();
    applyCam(ctx, 640, 356, 1.04 + easeOutCubic(bl / 1.6) * 0.06);
    drawClassroomGirlsWorld(ctx, t, false);
    ctx.restore();
    drawSticker(ctx, 250, 148, 'NEW ART TEACHER', springPop(bl - 0.12, 0.2), {
      bg: TEAL,
      fg: '#FFFFFF',
      rot: -0.04,
      fontSize: 22,
    });
    if (showBadge) drawHudPill(ctx, 'S3 · ART CLASSROOM', TEAL, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 33.07) {
    const bl = t - 31.47;
    ctx.save();
    applyCam(ctx, 640, 350, 1.04 + easeOutCubic(bl / 1.6) * 0.08);
    drawColeSoloDeskWorld(ctx, t, {
      coleOutfit: 'sage-slacks',
      colePose: 'wave',
      showForegroundClass: true,
    });
    ctx.restore();
    drawSticker(ctx, 980, 152, 'MS. COLE', springPop(bl - 0.15, 0.22), {
      bg: GOLD,
      rot: 0.05,
      fontSize: 28,
    });
    if (showBadge) drawHudPill(ctx, 'S3 · MS. COLE', GOLD, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 35.47) {
    const bl = t - 33.07;
    // TRUE close-up on Ms. Cole warmly speaking before "That was the worst part."
    ctx.save();
    applyCam(ctx, 640, 294, 1.58 + easeOutCubic(bl / 2.4) * 0.14);
    drawColeSoloDeskWorld(ctx, t, {
      coolShift: bl > 1.15 ? clamp01((bl - 1.15) * 1.3) : 0,
      coleOutfit: 'sage-slacks',
      coleMouthOpen: bl < 1.15 ? computeSixTricksLipSync(true, t, -1, 3.6) * 0.65 : 0,
      coleHeadTilt: bl < 1.15 ? Math.sin(bl * 3.5) * 2.5 : -1.5,
    });
    ctx.restore();
    if (bl > 1.15) {
      drawSticker(ctx, 980, 156, 'THE WORST PART', springPop(bl - 1.15, 0.2), {
        bg: PINK,
        fg: '#FFFFFF',
        rot: 0.04,
        fontSize: 22,
      });
    }
    if (showBadge) drawHudPill(ctx, 'S3 · CLOSE-UP', PINK, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 37.07) {
    const bl = t - 35.47;
    // Alive close-up: Ms. Cole actively talking softly with gentle head nod, hand on chest, voice ripples & sparkles!
    ctx.save();
    applyCam(ctx, 640, 290, 1.68 + bl * 0.06);
    drawColeSoloDeskWorld(ctx, t, {
      coleOutfit: 'sage-slacks',
      colePose: 'hand-on-chest',
      coleMouthOpen: computeSixTricksLipSync(true, t, -1, 4.4) * 0.85,
      coleHeadTilt: Math.sin(bl * 4.2) * 3.8,
    });
    ctx.restore();
    for (let i = 0; i < 3; i++) {
      const rp = (bl * 1.4 + i * 0.33) % 1;
      ctx.strokeStyle = `rgba(255,255,255,${(1 - rp) * 0.78})`;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(690, 326, 90 + rp * 135, -0.55, 0.55);
      ctx.stroke();
    }
    drawSparkle(ctx, 845, 240 - Math.sin(bl * 5) * 14, 16, GOLD, bl);
    drawSparkle(ctx, 882, 292 - Math.cos(bl * 4.5) * 12, 13, '#FFFFFF', -bl);
    if (showBadge) drawHudPill(ctx, 'S3 · SOFT VOICE', TEAL, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 38.67) {
    drawCandyJarCutaway(ctx, t - 37.07);
    if (showBadge) drawHudPill(ctx, 'S3 · SOUR CANDY', PINK, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 40.27) {
    drawBirthdayCalendar(ctx, t - 38.67);
    if (showBadge) drawHudPill(ctx, 'S3 · BIRTHDAYS', BLUE, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 44.07) {
    const bl = t - 40.27;
    // Keep Momo in frame beside Tori as camera drifts slightly right!
    ctx.save();
    applyCam(ctx, 660 + easeOutCubic(bl / 3.8) * 32, 344, 1.18 + easeOutCubic(bl / 3.8) * 0.14);
    drawClassroomGirlsWorld(ctx, t, true);
    ctx.restore();
    drawSpeechBubble(
      ctx,
      900,
      166,
      ['"The only normal', 'adult alive."'],
      springPop(bl - 0.25, 0.22),
      { bg: '#FEF9C3', tail: 'bottom', fontSize: 22 }
    );
    if (showBadge) drawHudPill(ctx, 'S3 · TORI AGREES', GOLD, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 45.87) {
    drawSketchInsert(ctx, t - 44.07);
    if (showBadge) drawHudPill(ctx, 'S3 · SKETCHBOOK', PEACH, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 47.87) {
    const bl = t - 45.87;
    ctx.save();
    applyCam(ctx, 570, 348, 1.1 + easeOutCubic(bl / 2.0) * 0.08);
    drawClassroomTrioWorld(ctx, t, {
      coleExpr: 'sweet',
      coleOutfit: 'sage-slacks',
      momoExpr: 'worried',
      momoMouth: 'uneasy',
    });
    ctx.restore();
    drawSticker(ctx, 975, 148, 'ROSIE?!', springPop(bl - 0.22, 0.2), {
      bg: PINK,
      fg: '#FFFFFF',
      rot: 0.07,
      fontSize: 30,
    });
    if (showBadge) drawHudPill(ctx, 'S3 · WRONG NAME', PINK, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 49.67) {
    const bl = t - 47.87;
    // Proper close-up favoring Ms. Cole leaning beside Momo!
    ctx.save();
    applyCam(ctx, 438, 286, 1.66 + easeOutCubic(bl / 1.8) * 0.1);
    drawClassroomTrioWorld(ctx, t, {
      coleExpr: 'sweet',
      coleOutfit: 'sage-slacks',
      coleMouthOpen: bl < 1.55 ? computeSixTricksLipSync(true, t, -1, 3.8) * 0.8 : 0,
      coleHeadTilt: 6 + Math.sin(bl * 4) * 2.2,
      momoExpr: 'worried',
      momoMouth: 'uneasy',
    });
    ctx.restore();
    drawSpeechBubble(ctx, 900, 156, ['"Lovely shading, Rosie."'], springPop(bl - 0.12, 0.2), {
      bg: '#FFFFFF',
      tail: 'left',
      fontSize: 22,
    });
    if (showBadge) drawHudPill(ctx, 'S3 · MS. COLE CU', TEAL, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 50.87) {
    const bl = t - 49.67;
    // Punchy close-up on Momo correcting her name!
    ctx.save();
    applyCam(ctx, 690, 344, 1.56 + easeOutCubic(bl / 1.2) * 0.08);
    drawClassroomTrioWorld(ctx, t, {
      coleExpr: 'sweet',
      coleOutfit: 'sage-slacks',
      momoExpr: 'worried',
      momoOpen: Math.max(0, Math.sin(bl * 20) * 0.5 + 0.5) * 0.7,
    });
    ctx.restore();
    drawSpeechBubble(ctx, 310, 158, ['"It’s Momo."'], springPop(bl - 0.08, 0.18), {
      bg: '#FFF0F5',
      tail: 'right',
      fontSize: 26,
    });
    if (showBadge) drawHudPill(ctx, 'S3 · MOMO CU', PINK, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 53.47) {
    const bl = t - 50.87;
    const glint = bl > 0.3 && bl < 1.1 ? Math.sin(((bl - 0.3) / 0.8) * Math.PI) : 0;
    // Tight close-up on Ms. Cole actively speaking "Of course it is. Sorry, sweetheart." + glasses glint!
    ctx.save();
    applyCam(ctx, 412, 274, 1.78 + easeOutCubic(bl / 2.6) * 0.08);
    drawClassroomTrioWorld(ctx, t, {
      coleExpr: 'sweet',
      coleOutfit: 'sage-slacks',
      colePose: 'hand-on-chest',
      coleMouthOpen: bl < 2.25 ? computeSixTricksLipSync(true, t, -1, 4.2) * 0.82 : 0,
      coleHeadTilt: 5 + Math.sin(bl * 3.8) * 3.2,
      momoExpr: 'sweet',
      momoMouth: 'sweet',
      glint,
    });
    ctx.restore();
    drawSpeechBubble(ctx, 940, 156, ['"Of course it is.', 'Sorry, sweetheart."'], springPop(bl - 0.2, 0.2), {
      bg: '#FEF9C3',
      tail: 'left',
      fontSize: 22,
    });
    if (showBadge) drawHudPill(ctx, 'S3 · ONE GLINT CU', GOLD, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 56.67) {
    const bl = t - 53.47;
    ctx.save();
    applyCam(ctx, 640, 360, 1.0 + easeOutCubic(bl / 3.2) * 0.06);
    drawDeskPhoneWorld(ctx, t, false, bl);
    ctx.restore();
    drawSticker(ctx, 250, 148, '◀◀ 3 WEEKS EARLIER', springPop(bl - 0.1, 0.2), {
      bg: GOLD,
      rot: -0.04,
      fontSize: 21,
    });
    if (showBadge) drawHudPill(ctx, 'S3 · NEW DAY', GOLD, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 59.97) {
    const bl = t - 56.67;
    ctx.save();
    applyCam(ctx, 695, 500, 1.26 + easeOutCubic(bl / 3.3) * 0.12);
    drawDeskPhoneWorld(ctx, t, true, bl);
    ctx.restore();
    drawSticker(ctx, 970, 152, 'PHONE LIT UP!', springPop(bl - 0.12, 0.22), {
      bg: BLUE,
      fg: INK,
      rot: 0.06,
      fontSize: 24,
    });
    if (showBadge) drawHudPill(ctx, 'S3 · DESK GLOW', BLUE, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else if (t < 61.57) {
    const bl = t - 59.97;
    ctx.save();
    applyCam(ctx, 640, 340, 1.04 + easeOutCubic(bl / 1.6) * 0.08);
    drawNosyCloseUpWorld(ctx, t, bl);
    ctx.restore();
    if (showBadge) drawHudPill(ctx, 'S3 · NOT NOSY?', TEAL, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  } else {
    const bl = t - 61.57;
    ctx.save();
    applyCam(ctx, 640, 354, 1.18 + easeOutCubic(bl / 1.8) * 0.08);
    drawNosyCloseUpWorld(ctx, t, bl + 1.6);
    ctx.restore();
    drawSticker(ctx, 980, 152, 'A LITTLE NOSY 👀', springPop(bl - 0.1, 0.2), {
      bg: PINK,
      fg: '#FFFFFF',
      rot: 0.05,
      fontSize: 24,
    });
    if (showBadge) drawHudPill(ctx, 'S3 · NEXT: 2 FOXES', PINK, STAGE2_TAG, STAGE2_BG, '#FFFFFF');
  }

  if (captionsOn) drawCaption(ctx, t);
}
