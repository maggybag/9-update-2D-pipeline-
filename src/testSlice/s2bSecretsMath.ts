// STAGE 2 (POLISHED) — Pure Bold-Outlined Glossy Loud House 2D Vector + Real Rigged Puppets:
// Section 2, Part B — "Secrets, Math & The Cold Warning"
// Exact segment: 27.70–58.20s of Ms_Cole_audio_4_1dc1df37.wav (30.50s local)
//
// Key polish vs first pass:
//   - Proper phone orientation: viewer ALWAYS sees the BACK of Momo's phone (matte case + dual camera bump + flash)
//     when she is typing/reading, and the slim angled case edge when Tori holds her phone to her ear.
//   - Natural tapered Bezier arms & slender multi-fingered hands (ZERO floating puffy shoulder blobs or oval mitts!).
//   - Rich 3D-perspective Loud House environments matching approved Stage 1 storyboard mood & framing:
//       * Tori's perspective foyer (left doorway, front door + frosted side-window, brass lock, 3D moving boxes)
//       * Official Momo bedroom plate with live twinkling lights, dusk tint & golden sunrise billowing curtains
//       * Top-down warm wood math desk + spiral notebook + glowing lamp + red "F" slam + macro signing fingers
//       * Perspective upstairs hallway with open wooden bedroom door (orange anger slash -> cool slate regret)
//       * Perspective closed white bathroom door with sconce, rug, frosted glow, rising steam & sound ripples
//       * Dramatic curved teal-slate spotlight corridor framing Beat 5 ("cold warning")
//   - Distinct, expressive, sincere facial acting on EVERY beat (zero copy-pasted faces!)

import { drawClaudePuppet, type PuppetId } from './claudePuppets';
import { getSliceAssets } from './environments2d';
import { S2B_CAPTIONS, S2B_DURATION } from './s2bAnimatic';
import { SLICE_H, SLICE_W } from './timeline';

const W = SLICE_W;
const H = SLICE_H;
const INK = '#18141E';
const MOMO_INK = '#3a1520';
const TORI_INK = '#4a1830';
const MOMO_SKIN = '#f2b083';
const MOMO_SAGE = '#8fbf9f';
const MOMO_SAGE_SHADE = '#6d9e7e';
const TORI_SKIN = '#f8bb9c';
const TORI_MINT = '#8fe0bd';

const ACCENT_GOLD = '#FFD23F';
const ACCENT_PINK = '#FF5C8D';
const ACCENT_TEAL = '#3F7F8C';
const ACCENT_BLUE = '#38BDF8';
const ACCENT_RED = '#EF233C';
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

function getShake(local: number, trigger: number, amp = 8, dur = 0.2): { x: number; y: number } {
  const dt = local - trigger;
  if (dt < 0 || dt > dur) return { x: 0, y: 0 };
  const decay = 1 - dt / dur;
  return {
    x: Math.sin(dt * 210) * amp * decay,
    y: Math.cos(dt * 240) * amp * 0.65 * decay,
  };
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
  id: PuppetId,
  footX: number,
  footY: number,
  scale: number,
  fn: () => void
) {
  const pFootY = id === 'momo' ? 1300 : 1304;
  ctx.save();
  ctx.translate(footX, footY);
  ctx.scale(scale, scale);
  ctx.translate(-378, -pFootY);
  fn();
  ctx.restore();
}

function fo(ctx: CanvasRenderingContext2D, d: string, fill: string, ink: string, lw = 5) {
  const p = new Path2D(d);
  ctx.fillStyle = fill;
  ctx.fill(p);
  ctx.strokeStyle = ink;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke(p);
}

// =========================================================================
// PROPER BACK-OF-PHONE PROP (When character faces viewer and reads/types!)
// =========================================================================

function drawPhoneBack(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  w: number,
  h: number,
  rot = 0,
  opts: { caseColor?: string; shadeColor?: string; ink?: string; sticker?: boolean } = {}
) {
  const { caseColor = '#7d6e96', shadeColor = '#66577d', ink = MOMO_INK, sticker = false } = opts;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);

  // Main outer phone body (back side!)
  ctx.fillStyle = caseColor;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 5.5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.roundRect(-w * 0.5, -h * 0.5, w, h, 15);
  ctx.fill();
  ctx.stroke();

  // Subtle side shading strip
  ctx.fillStyle = shadeColor;
  ctx.beginPath();
  ctx.roundRect(w * 0.24, -h * 0.5 + 3, w * 0.25, h - 6, [0, 13, 13, 0]);
  ctx.fill();

  // Clean diagonal specular sheen
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.beginPath();
  ctx.moveTo(-w * 0.22, -h * 0.45);
  ctx.lineTo(w * 0.04, -h * 0.45);
  ctx.lineTo(-w * 0.34, h * 0.14);
  ctx.lineTo(-w * 0.45, h * 0.14);
  ctx.closePath();
  ctx.fill();

  // Dual-lens camera bump square (top-left of phone back!)
  const bw = w * 0.42;
  const bh = w * 0.42;
  const bx = -w * 0.42;
  const by = -h * 0.44;
  ctx.fillStyle = shadeColor;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 8);
  ctx.fill();
  ctx.stroke();

  // 2 dark glossy camera lenses + tiny warm flash dot
  for (const ly of [by + bh * 0.31, by + bh * 0.72]) {
    ctx.fillStyle = '#1f2330';
    ctx.beginPath();
    ctx.arc(bx + bw * 0.34, ly, Math.max(4, w * 0.075), 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.beginPath();
    ctx.arc(bx + bw * 0.31, ly - 1.5, Math.max(1.5, w * 0.024), 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = '#fef3c7';
  ctx.beginPath();
  ctx.arc(bx + bw * 0.74, by + bh * 0.33, Math.max(2.6, w * 0.045), 0, TAU);
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Tiny cute pastel heart charm/sticker on Momo's phone back
  if (sticker) {
    ctx.fillStyle = '#f9a8d4';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.22);
    ctx.bezierCurveTo(-w * 0.17, h * 0.12, -w * 0.16, h * 0.0, 0, h * 0.08);
    ctx.bezierCurveTo(w * 0.16, h * 0.0, w * 0.17, h * 0.12, 0, h * 0.22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}

// Slim angled phone held snugly against ear during a call (side/back edge visible!)
function drawPhoneAtEar(ctx: CanvasRenderingContext2D, cx: number, cy: number, rot: number, ink = TORI_INK) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  // Subtle slim outer edge (screen pressed inward toward ear, back facing slightly out!)
  ctx.fillStyle = '#f7a9c4';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(-20, -48, 40, 96, 10);
  ctx.fill();
  ctx.stroke();
  // Dark side bezel strip facing cheek
  ctx.fillStyle = '#2d2638';
  ctx.fillRect(-19, -42, 8, 84);
  // Top rear camera bump dot
  ctx.fillStyle = '#23202e';
  ctx.beginPath();
  ctx.arc(6, -30, 5.5, 0, TAU);
  ctx.fill();
  ctx.restore();
}

// =========================================================================
// NATURAL TAPERED ARMS & MULTI-FINGERED HANDS (Exact 2 hands every time!)
// =========================================================================

// Tori calling Momo: natural smooth mint short sleeves attached cleanly to shoulders,
// graceful slender left hand resting over heart, right arm lifting slim phone to ear
// with 4 delicate fingers wrapping around the phone back!
function drawToriCallingArms(ctx: CanvasRenderingContext2D, footX: number, footY: number, scale: number, t: number) {
  const sway = Math.sin(t * 2.4) * 2.5;
  withPuppetSpace(ctx, 'tori', footX, footY, scale, () => {
    // ── Screen-left arm: resting gently over her chest/heart ──
    // Bare forearm & upper arm flowing cleanly into torso
    fo(
      ctx,
      'M264,568 C242,616 232,658 242,684 C252,708 286,704 328,674 L366,646 C378,636 364,614 348,622 L292,654 C282,660 278,650 282,636 L300,572 Z',
      TORI_SKIN,
      TORI_INK,
      5.5
    );
    // Natural smooth mint short sleeve blended onto left shoulder
    fo(
      ctx,
      'M308,510 C272,506 244,536 236,590 Q268,608 302,590 L314,532 Z',
      TORI_MINT,
      TORI_INK,
      5.5
    );
    // Slender multi-fingered left hand gently resting over heart (3 curved finger lines + thumb)
    ctx.save();
    ctx.translate(362, 622);
    ctx.rotate(-0.42);
    fo(
      ctx,
      'M-26,18 C-30,0 -22,-18 -6,-26 L26,-42 C36,-46 44,-36 36,-28 L12,-14 L46,-26 C56,-28 60,-18 50,-12 L16,4 L46,-2 C54,-4 56,8 46,12 L12,20 L34,20 C42,22 40,32 30,32 L-8,32 C-20,32 -26,26 -26,18 Z',
      TORI_SKIN,
      TORI_INK,
      5
    );
    // Thumb angled gently upward toward collarbone
    fo(
      ctx,
      'M-6,-18 C-14,-34 -10,-48 0,-46 C10,-44 10,-28 4,-16 Z',
      TORI_SKIN,
      TORI_INK,
      4.5
    );
    ctx.restore();

    // ── Screen-right arm: raised smoothly holding slim phone beside outer ear ──
    const px = 508;
    const py = 324 + sway;
    // Smooth continuous upper arm -> elbow -> forearm going UP behind hair/ear edge
    fo(
      ctx,
      `M484,562 C522,576 558,566 566,530 C576,488 558,418 ${px + 42},${py + 22} L${px + 10},${py + 36} C516,422 528,480 518,512 C512,530 492,528 468,518 Z`,
      TORI_SKIN,
      TORI_INK,
      5.5
    );
    // Natural smooth mint short sleeve blended onto right shoulder
    fo(
      ctx,
      'M448,510 C484,506 512,536 520,590 Q488,608 454,590 L442,532 Z',
      TORI_MINT,
      TORI_INK,
      5.5
    );

    // Slim phone angled cleanly against outer right cheek/ear (NOT screen facing viewer!)
    drawPhoneAtEar(ctx, px, py, -0.26, TORI_INK);

    // Delicate slender right hand fingers wrapping cleanly around phone back edge
    ctx.save();
    ctx.translate(px + 20, py + 10);
    ctx.rotate(-0.26);
    fo(
      ctx,
      'M-6,-28 C6,-30 14,-22 14,-10 L14,24 C14,34 4,38 -6,34 L-10,22 L-10,-22 Z',
      TORI_SKIN,
      TORI_INK,
      4.8
    );
    // Crisp finger crease lines (4 natural wrapped fingers)
    ctx.strokeStyle = TORI_INK;
    ctx.lineWidth = 3.6;
    ctx.lineCap = 'round';
    for (const fy of [-12, 2, 16]) {
      ctx.beginPath();
      ctx.moveTo(-10, fy);
      ctx.lineTo(10, fy);
      ctx.stroke();
    }
    ctx.restore();
  });
}

// Momo holding BACK of phone low in BOTH hands with smooth tapered sage ribbed sleeves
// & distinct wrapped cartoon fingers! (Never covers her face, never shows screen!)
function drawMomoPhoneChestArms(
  ctx: CanvasRenderingContext2D,
  footX: number,
  footY: number,
  scale: number,
  opts: {
    liftY?: number;
    glowColor?: string;
    caseColor?: string;
    shadeColor?: string;
    typing?: boolean;
    t?: number;
    sticker?: boolean;
  } = {}
) {
  const {
    liftY = 0,
    glowColor,
    caseColor = '#7d6e96',
    shadeColor = '#66577d',
    typing = false,
    t = 0,
    sticker = true,
  } = opts;
  withPuppetSpace(ctx, 'momo', footX, footY, scale, () => {
    const px = 378;
    const bob = typing ? Math.sin(t * 14) * 3.5 : Math.sin(t * 2.4) * 2.2;
    const py = 584 + liftY + bob;

    // Soft screen-light bounce hitting chest & sleeves from the HIDDEN front screen facing Momo!
    if (glowColor) {
      const gr = ctx.createRadialGradient(px, py - 88, 12, px, py - 88, 195);
      gr.addColorStop(0, glowColor);
      gr.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = gr;
      ctx.beginPath();
      ctx.arc(px, py - 88, 195, 0, TAU);
      ctx.fill();
    }

    // ── Left tapered sage ribbed sleeve flowing from shoulder (296, 488) to left cuff ──
    fo(
      ctx,
      `M322,458 C278,464 246,496 234,556 C224,602 222,638 242,652 C264,666 300,654 338,630 L328,582 C302,598 282,606 276,598 C270,590 282,554 294,522 L322,482 Z`,
      MOMO_SAGE,
      MOMO_INK,
      5.5
    );
    // Subtle rib line along left sleeve
    ctx.strokeStyle = 'rgba(44, 82, 58, 0.34)';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(272, 496);
    ctx.quadraticCurveTo(246, 566, 252, 628);
    ctx.stroke();
    // Darker sage ribbed cuff left
    fo(
      ctx,
      `M316,580 L338,572 L348,632 L326,640 Z`,
      MOMO_SAGE_SHADE,
      MOMO_INK,
      4.5
    );

    // ── Right tapered sage ribbed sleeve flowing from shoulder (460, 488) to right cuff ──
    fo(
      ctx,
      `M434,458 C478,464 510,496 522,556 C532,602 534,638 514,652 C492,666 456,654 418,630 L428,582 C454,598 474,606 480,598 C486,590 474,554 462,522 L434,482 Z`,
      MOMO_SAGE,
      MOMO_INK,
      5.5
    );
    ctx.strokeStyle = 'rgba(44, 82, 58, 0.34)';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(484, 496);
    ctx.quadraticCurveTo(510, 566, 504, 628);
    ctx.stroke();
    // Darker sage ribbed cuff right
    fo(
      ctx,
      `M440,572 L418,580 L408,640 L430,632 Z`,
      MOMO_SAGE_SHADE,
      MOMO_INK,
      4.5
    );

    // ── BACK OF PHONE (case + dual camera module + flash + optional heart sticker!) ──
    drawPhoneBack(ctx, px, py - 10, 82, 134, 0, {
      caseColor,
      shadeColor,
      ink: MOMO_INK,
      sticker,
    });

    // ── Structured multi-finger hands curling neatly around the LEFT and RIGHT edges of phone back! ──
    const lTap = typing ? Math.max(0, Math.sin(t * 18)) * 5 : 0;
    const rTap = typing ? Math.max(0, Math.sin(t * 18 + Math.PI)) * 5 : 0;

    // Left fingers wrapping over left phone edge
    ctx.save();
    ctx.translate(px - 36, py + 8 - lTap);
    fo(
      ctx,
      'M-18,-28 C-26,-26 -28,-16 -22,-10 L2,-10 C12,-10 14,-28 2,-28 Z M-20,-10 C-28,-8 -30,4 -22,10 L6,10 C16,10 16,-10 6,-10 Z M-18,10 C-26,12 -26,24 -18,28 L4,28 C14,28 14,10 4,10 Z',
      MOMO_SKIN,
      MOMO_INK,
      4.4
    );
    ctx.restore();

    // Right fingers wrapping over right phone edge
    ctx.save();
    ctx.translate(px + 36, py + 8 - rTap);
    fo(
      ctx,
      'M18,-28 C26,-26 28,-16 22,-10 L-2,-10 C-12,-10 -14,-28 -2,-28 Z M20,-10 C28,-8 30,4 22,10 L-6,10 C-16,10 -16,-10 -6,-10 Z M18,10 C26,12 26,24 18,28 L-4,28 C-14,28 -14,10 -4,10 Z',
      MOMO_SKIN,
      MOMO_INK,
      4.4
    );
    ctx.restore();
  });
}

// Momo's smooth tapered right sage arm lifting a graceful hand softly toward her chin/lips (Beat 4B regret)
function drawMomoHandToLips(
  ctx: CanvasRenderingContext2D,
  footX: number,
  footY: number,
  scale: number,
  lift = 1
) {
  withPuppetSpace(ctx, 'momo', footX, footY, scale, () => {
    const hx = 418 + (1 - lift) * 68;
    const hy = 384 + (1 - lift) * 145;
    fo(
      ctx,
      `M438,462 C486,472 522,516 534,578 C540,606 520,626 496,608 L${hx + 8},${hy + 18} L${hx + 34},${hy - 8} L492,554 C484,522 464,498 442,486 Z`,
      MOMO_SAGE,
      MOMO_INK,
      5.5
    );
    // Ribbed cuff
    fo(
      ctx,
      `M${hx - 2},${hy + 14} L${hx + 30},${hy - 18} L${hx + 46},${hy - 2} L${hx + 14},${hy + 30} Z`,
      MOMO_SAGE_SHADE,
      MOMO_INK,
      4.5
    );
    // Delicate slender fingertips touching softly near lower lip
    ctx.save();
    ctx.translate(hx - 6, hy - 8);
    ctx.rotate(-0.55);
    fo(
      ctx,
      'M-26,4 C-28,-12 -14,-24 4,-24 C20,-24 28,-12 24,2 L16,22 C10,30 -14,28 -22,18 Z',
      MOMO_SKIN,
      MOMO_INK,
      4.8
    );
    ctx.strokeStyle = MOMO_INK;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-10, -20);
    ctx.lineTo(-10, -4);
    ctx.moveTo(4, -22);
    ctx.lineTo(4, -4);
    ctx.stroke();
    ctx.restore();
  });
}

// =========================================================================
// DISTINCT, EXPRESSIVE FACIAL ACTING OVERLAYS (Zero copy-pasted faces!)
// =========================================================================

// Sharp fierce angry V-brows + wide open shouting mouth (Beat 4A: "I yelled at Mom!")
function drawYellingOverlay(ctx: CanvasRenderingContext2D, footX: number, footY: number, scale: number) {
  withPuppetSpace(ctx, 'momo', footX, footY, scale, () => {
    // Bold angry lowered V-brows
    ctx.save();
    ctx.fillStyle = MOMO_SKIN;
    ctx.fillRect(272, 198, 212, 46);
    ctx.strokeStyle = MOMO_INK;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(286, 210);
    ctx.lineTo(356, 240);
    ctx.moveTo(470, 210);
    ctx.lineTo(400, 240);
    ctx.stroke();

    // Fierce wide shouting D-mouth
    ctx.fillStyle = '#5c1428';
    ctx.strokeStyle = MOMO_INK;
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.moveTo(324, 344);
    ctx.quadraticCurveTo(378, 336, 432, 344);
    ctx.quadraticCurveTo(436, 404, 378, 408);
    ctx.quadraticCurveTo(320, 404, 324, 344);
    ctx.closePath();
    ctx.fill();
    ctx.save();
    ctx.clip();
    // Upper teeth band
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(322, 338, 112, 16);
    // Warm tongue
    ctx.fillStyle = '#f2829a';
    ctx.beginPath();
    ctx.ellipse(378, 404, 36, 20, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
    ctx.stroke();
    ctx.restore();
  });
}

// Cute nervous biting/wavy guilty lip (Beat 3C) or gentle sad wavy mouth (Tori 2A)
function drawWavyMouthOverlay(
  ctx: CanvasRenderingContext2D,
  id: PuppetId,
  footX: number,
  footY: number,
  scale: number,
  skinColor: string,
  inkColor: string,
  style: 'nervous' | 'tremble'
) {
  withPuppetSpace(ctx, id, footX, footY, scale, () => {
    const cy = id === 'momo' ? 362 : 358;
    ctx.save();
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.ellipse(378, cy, 48, 22, 0, 0, TAU);
    ctx.fill();

    ctx.strokeStyle = inkColor;
    ctx.lineWidth = 5.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    if (style === 'tremble') {
      ctx.moveTo(344, cy + 8);
      ctx.bezierCurveTo(356, cy - 8, 368, cy + 6, 378, cy - 4);
      ctx.bezierCurveTo(388, cy - 12, 400, cy + 8, 412, cy + 4);
    } else {
      // Cute slight nervous uneven line with tiny corner dimple
      ctx.moveTo(350, cy + 4);
      ctx.quadraticCurveTo(378, cy - 4, 406, cy + 1);
    }
    ctx.stroke();
    ctx.restore();
  });
}

// Sparkly star catchlights inside Momo's happy eyes (Beats 1B & 7B!)
function drawEyeSparkles(ctx: CanvasRenderingContext2D, footX: number, footY: number, scale: number, t: number) {
  const pulse = 0.88 + Math.sin(t * 9) * 0.14;
  withPuppetSpace(ctx, 'momo', footX, footY, scale, () => {
    for (const [ex, ey] of [
      [325, 272],
      [444, 272],
    ] as const) {
      drawSparkle(ctx, ex, ey, 11 * pulse, '#FFFFFF');
    }
  });
}

// Soft upward phone-screen bounce glow across chin & cheeks (proves screen faces Momo!)
function drawFacePhoneGlow(
  ctx: CanvasRenderingContext2D,
  footX: number,
  footY: number,
  scale: number,
  color: string
) {
  withPuppetSpace(ctx, 'momo', footX, footY, scale, () => {
    ctx.save();
    const g = ctx.createRadialGradient(378, 430, 20, 378, 370, 175);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(378, 360, 150, 110, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  });
}

// =========================================================================
// SHARED GLOSSY VECTOR OVERLAYS & CAPTIONS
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
  ctx.lineWidth = 3;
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
  ctx.lineWidth = 2.6;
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

function drawSweatDrop(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#60D2FF';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.bezierCurveTo(14, -2, 16, 12, 0, 16);
  ctx.bezierCurveTo(-16, 12, -14, -2, 0, -18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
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
  const { bg = '#FFFFFF', fg = INK, border = INK, fontSize = 21, width = 340 } = opts;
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

function drawFlyingDot(ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, p: number) {
  const u = clamp01(p);
  if (u <= 0 || u >= 1) return;
  const x = x0 + (x1 - x0) * u;
  const y = y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * 95;
  ctx.save();
  ctx.setLineDash([10, 9]);
  ctx.strokeStyle = 'rgba(255, 92, 141, 0.72)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo((x0 + x1) * 0.5, Math.min(y0, y1) - 110, x, y);
  ctx.stroke();
  ctx.restore();
  drawHeart(ctx, x, y, 16, ACCENT_PINK);
}

function drawSpeedLines(ctx: CanvasRenderingContext2D, t: number, color = 'rgba(255,140,66,0.52)') {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU + Math.sin(t * 7) * 0.04;
    const r0 = 290 + (i % 3) * 34;
    const r1 = 720;
    ctx.beginPath();
    ctx.moveTo(W * 0.5 + Math.cos(a) * r0, H * 0.5 + Math.sin(a) * r0);
    ctx.lineTo(W * 0.5 + Math.cos(a) * r1, H * 0.5 + Math.sin(a) * r1);
    ctx.stroke();
  }
  ctx.restore();
}

function drawHudPill(ctx: CanvasRenderingContext2D, text: string, accent = ACCENT_PINK) {
  ctx.save();
  ctx.font = '900 16px "Nunito", sans-serif';
  const pw = ctx.measureText(text).width + 38;
  ctx.fillStyle = 'rgba(22, 16, 28, 0.88)';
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

function drawCaptions(ctx: CanvasRenderingContext2D, t: number) {
  const chunk = S2B_CAPTIONS.find((c) => t >= c.start && t <= c.end);
  if (!chunk) return;
  ctx.save();
  ctx.font = '900 34px "Nunito", "Plus Jakarta Sans", sans-serif';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const gap = 11;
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
// RICH 3D-PERSPECTIVE LOUD HOUSE VECTOR ENVIRONMENTS
// =========================================================================

function drawMomoOfficialRoom(
  ctx: CanvasRenderingContext2D,
  t: number,
  opts: { tint?: string; twinkle?: boolean; sunSweep?: number; curtains?: number } = {}
) {
  const assets = getSliceAssets();
  ctx.drawImage(assets.momoBedroomJune, 0, 0, W, H);

  if (opts.tint) {
    ctx.fillStyle = opts.tint;
    ctx.fillRect(0, 0, W, H);
  }

  // Subtle living fairy-light sparkles around upper wall
  if (opts.twinkle) {
    ctx.save();
    for (let i = 0; i < 6; i++) {
      const lx = 150 + i * 74;
      const ly = 136 + Math.sin(i * 1.1) * 18;
      const a = 0.25 + 0.35 * Math.sin(t * 3.5 + i * 1.7);
      ctx.fillStyle = `rgba(255, 240, 170, ${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(lx, ly, 16, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  // Radiant golden sunrise sweep + billowing curtains! (Beat 7)
  if (opts.sunSweep && opts.sunSweep > 0) {
    const s = opts.sunSweep;
    const glow = ctx.createRadialGradient(W * 0.5, 220, 40, W * 0.5, 260, 720);
    glow.addColorStop(0, `rgba(255, 244, 176, ${(0.72 * s).toFixed(3)})`);
    glow.addColorStop(0.55, `rgba(255, 210, 118, ${(0.34 * s).toFixed(3)})`);
    glow.addColorStop(1, 'rgba(255, 200, 110, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    // Floating warm golden dust motes
    ctx.fillStyle = 'rgba(255, 250, 210, 0.72)';
    for (let i = 0; i < 16; i++) {
      const mx = ((i * 97 + 40) % (W - 80)) + 40;
      const my = (H - ((t * 34 + i * 67) % H));
      ctx.beginPath();
      ctx.arc(mx, my, 2.5 + (i % 3) * 1.6, 0, TAU);
      ctx.fill();
    }
  }

  if (opts.curtains && opts.curtains > 0) {
    const sway = Math.sin(t * 2.2) * 14;
    // Left billowing cream curtain
    fo(
      ctx,
      `M0,0 L${230 + sway},0 Q${190 + sway * 0.7},260 ${268 + sway},540 L210,720 L0,720 Z`,
      '#fff5dc',
      MOMO_INK,
      5.5
    );
    ctx.strokeStyle = 'rgba(196, 152, 102, 0.48)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(118, 0);
    ctx.quadraticCurveTo(96 + sway * 0.5, 340, 134, 720);
    ctx.stroke();

    // Right billowing cream curtain
    fo(
      ctx,
      `M${W},0 L${W - 230 - sway},0 Q${W - 190 - sway * 0.7},260 ${W - 268 - sway},540 L${W - 210},720 L${W},720 Z`,
      '#fff5dc',
      MOMO_INK,
      5.5
    );
    ctx.strokeStyle = 'rgba(196, 152, 102, 0.48)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(W - 118, 0);
    ctx.quadraticCurveTo(W - 96 - sway * 0.5, 340, W - 134, 720);
    ctx.stroke();
  }
}

// 3D perspective cardboard moving box (front, side plane, crisp jagged packing tape!)
function drawBox3D(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  sideDir: 'left' | 'right',
  sw = 34
) {
  ctx.save();
  // Grounded shadow if sitting near floor
  ctx.fillStyle = 'rgba(42, 24, 14, 0.16)';
  ctx.fillRect(x - 6, y + h - 8, w + sw + 12, 12);

  // Front face
  ctx.fillStyle = '#c99361';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.lineJoin = 'round';
  ctx.fillRect(x, y, w, h);
  ctx.strokeRect(x, y, w, h);

  // 3D angled side face
  ctx.fillStyle = '#aa764a';
  ctx.beginPath();
  if (sideDir === 'right') {
    ctx.moveTo(x + w, y);
    ctx.lineTo(x + w + sw, y - 10);
    ctx.lineTo(x + w + sw, y + h - 10);
    ctx.lineTo(x + w, y + h);
  } else {
    ctx.moveTo(x, y);
    ctx.lineTo(x - sw, y - 10);
    ctx.lineTo(x - sw, y + h - 10);
    ctx.lineTo(x, y + h);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Jagged packing tape flap down top-center!
  const tx = x + w * 0.36;
  const tw = w * 0.28;
  ctx.fillStyle = '#eed3a6';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(tx, y);
  ctx.lineTo(tx + tw, y);
  ctx.lineTo(tx + tw, y + 48);
  ctx.lineTo(tx + tw * 0.78, y + 41);
  ctx.lineTo(tx + tw * 0.56, y + 50);
  ctx.lineTo(tx + tw * 0.32, y + 42);
  ctx.lineTo(tx + tw * 0.12, y + 49);
  ctx.lineTo(tx, y + 42);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

// Rich 3-wall perspective Tori front foyer matching approved s2b_k2a_tori_call_boxes!
function drawToriFrontHallway(ctx: CanvasRenderingContext2D) {
  // Back wall (warm butter yellow)
  ctx.fillStyle = '#f8e9a4';
  ctx.fillRect(290, 0, 700, 560);

  // Left angled perspective wall + shadowy slate doorway opening
  fo(ctx, 'M0,0 L290,62 L290,560 L0,640 Z', '#e8d78e', INK, 4.5);
  fo(ctx, 'M24,62 L226,104 L226,574 L24,628 Z', '#fffdf6', INK, 4.5);
  fo(ctx, 'M48,88 L206,118 L206,578 L48,620 Z', '#6b8594', INK, 4.5);
  // Cool diagonal wall shadow inside left doorway
  ctx.fillStyle = 'rgba(20, 32, 46, 0.22)';
  ctx.beginPath();
  ctx.moveTo(48, 88);
  ctx.lineTo(130, 102);
  ctx.lineTo(130, 600);
  ctx.lineTo(48, 620);
  ctx.closePath();
  ctx.fill();

  // Right perspective pillar & muted hallway alcove
  fo(ctx, 'M990,0 L1280,0 L1280,640 L990,560 Z', '#dfd08f', INK, 4.5);
  fo(ctx, 'M958,0 L994,0 L994,580 L958,580 Z', '#fffdf6', INK, 4.5);

  // Crisp baseboard wrapping back wall
  ctx.fillStyle = '#fffdf7';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.fillRect(290, 536, 700, 26);
  ctx.strokeRect(290, 536, 700, 26);

  // Honey hardwood floor with perspective planks
  const fl = ctx.createLinearGradient(0, 558, 0, H);
  fl.addColorStop(0, '#c89564');
  fl.addColorStop(1, '#a8764b');
  ctx.fillStyle = fl;
  ctx.fillRect(0, 558, W, H - 558);
  ctx.strokeStyle = 'rgba(64, 38, 18, 0.34)';
  ctx.lineWidth = 3.5;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(W * 0.5 + i * 110, 558);
    ctx.lineTo(W * 0.5 + i * 240, H);
    ctx.stroke();
  }

  // Tall centered front door frame (behind Tori!)
  ctx.fillStyle = '#fffdf9';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.fillRect(362, 132, 514, 430);
  ctx.strokeRect(362, 132, 514, 430);

  // Tall blue-tinted frosted sidelight window (left of door)
  const glass = ctx.createLinearGradient(392, 162, 444, 520);
  glass.addColorStop(0, '#bce8f5');
  glass.addColorStop(1, '#84cadb');
  ctx.fillStyle = glass;
  ctx.fillRect(392, 162, 54, 376);
  ctx.strokeRect(392, 162, 54, 376);
  ctx.strokeStyle = '#fffdf9';
  ctx.lineWidth = 6;
  for (const gy of [280, 410]) {
    ctx.beginPath();
    ctx.moveTo(392, gy);
    ctx.lineTo(446, gy);
    ctx.stroke();
  }

  // Cream paneled front door + hinges + brass lock plate
  ctx.fillStyle = '#f2ede1';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.fillRect(468, 158, 382, 404);
  ctx.strokeRect(468, 158, 382, 404);
  // Subtle inset panels
  ctx.strokeStyle = '#b9afa0';
  ctx.lineWidth = 4;
  ctx.strokeRect(512, 198, 294, 156);
  ctx.strokeRect(512, 392, 294, 146);
  // Brass hinges + keyhole plate
  ctx.fillStyle = '#d4a43f';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.fillRect(466, 214, 12, 36);
  ctx.strokeRect(466, 214, 12, 36);
  ctx.fillRect(466, 442, 12, 36);
  ctx.strokeRect(466, 442, 12, 36);
  ctx.fillRect(800, 362, 32, 86);
  ctx.strokeRect(800, 362, 32, 86);
  ctx.fillStyle = '#f6c945';
  ctx.beginPath();
  ctx.arc(816, 386, 16, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Stacked 3D perspective cardboard moving boxes framing BOTH edges!
  drawBox3D(ctx, 18, 206, 146, 160, 'right', 32);
  drawBox3D(ctx, 6, 368, 174, 184, 'right', 38);
  drawBox3D(ctx, 32, 540, 202, 180, 'right', 42);

  drawBox3D(ctx, 1110, 178, 150, 164, 'left', 34);
  drawBox3D(ctx, 1084, 344, 180, 188, 'left', 40);
  drawBox3D(ctx, 1034, 524, 214, 196, 'left', 44);

  // Subtle muted afternoon emotional atmosphere tint
  ctx.fillStyle = 'rgba(72, 92, 114, 0.08)';
  ctx.fillRect(0, 0, W, H);
}

// Rich top-down desk with ruled worksheet, spiral notebook, glowing lamp shade & crisp F slam!
function drawTopDownMathDesk(ctx: CanvasRenderingContext2D, fPop = 0, sigProgress = -1) {
  const wood = ctx.createLinearGradient(0, 0, 0, H);
  wood.addColorStop(0, '#dfa975');
  wood.addColorStop(1, '#bd8351');
  ctx.fillStyle = wood;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(90, 50, 22, 0.22)';
  ctx.lineWidth = 4;
  for (let y = 44; y < H; y += 60) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(W * 0.35, y + 12, W * 0.65, y - 12, W, y + 4);
    ctx.stroke();
  }

  // Pastel spiral notebook on left with wire rings
  ctx.save();
  ctx.translate(154, 280);
  ctx.rotate(-0.18);
  ctx.fillStyle = 'rgba(38,20,10,0.22)';
  ctx.beginPath();
  ctx.roundRect(-142, -198, 250, 384, 14);
  ctx.fill();
  ctx.fillStyle = '#f8b4cb';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(-152, -208, 250, 384, 14);
  ctx.fill();
  ctx.stroke();
  for (let ry = -168; ry <= 140; ry += 34) {
    ctx.fillStyle = '#e5e7eb';
    ctx.fillRect(82, ry, 28, 10);
    ctx.strokeRect(82, ry, 28, 10);
  }
  ctx.restore();

  // Pink/blue eraser
  ctx.save();
  ctx.translate(226, 558);
  ctx.rotate(0.28);
  fo(ctx, 'M-48,-24 H48 V24 H-48 Z', '#ff8fb3', INK, 4.5);
  fo(ctx, 'M-48,-24 H-10 V24 H-48 Z', '#7dd3fc', INK, 4.5);
  ctx.restore();

  // Centered ruled white math worksheet
  ctx.save();
  ctx.translate(W * 0.5, 360);
  ctx.rotate(-0.02);
  ctx.fillStyle = 'rgba(32, 18, 12, 0.25)';
  ctx.beginPath();
  ctx.roundRect(-248, -264, 512, 548, 8);
  ctx.fill();
  ctx.fillStyle = '#fffdf8';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.roundRect(-256, -272, 512, 548, 8);
  ctx.fill();
  ctx.stroke();

  // Light blue ruled lines + pink margin
  ctx.strokeStyle = '#bfdbfe';
  ctx.lineWidth = 3;
  for (let ly = -168; ly <= 214; ly += 42) {
    ctx.beginPath();
    ctx.moveTo(-212, ly);
    ctx.lineTo(212, ly);
    ctx.stroke();
  }
  ctx.strokeStyle = '#fda4af';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(-176, -244);
  ctx.lineTo(-176, 246);
  ctx.stroke();

  // Neat scribbled math lines
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const ry = -126 + i * 42;
    ctx.beginPath();
    ctx.moveTo(-152, ry - 10);
    ctx.lineTo(68 - (i % 2) * 58, ry - 10);
    ctx.stroke();
  }
  // Signature line
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(-148, 174);
  ctx.lineTo(186, 174);
  ctx.stroke();

  if (sigProgress >= 0) {
    const sx = -122;
    const sy = 158;
    const pts: Array<[number, number]> = [
      [0, 6], [16, -24], [32, 8], [48, -22], [66, 6], [84, -10], [104, -22],
      [120, 4], [140, -14], [162, 6], [182, -20], [204, 2], [228, -8], [250, -2],
    ];
    const p = clamp01(sigProgress);
    const totalSeg = pts.length - 1;
    const exactIdx = p * totalSeg;
    const full = Math.floor(exactIdx);
    const frac = exactIdx - full;

    ctx.strokeStyle = '#1d4ed8';
    ctx.lineWidth = 6.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(sx + pts[0][0], sy + pts[0][1]);
    for (let i = 1; i <= full; i++) ctx.lineTo(sx + pts[i][0], sy + pts[i][1]);
    if (full < totalSeg) {
      const a = pts[full];
      const b = pts[full + 1];
      ctx.lineTo(sx + a[0] + (b[0] - a[0]) * frac, sy + a[1] + (b[1] - a[1]) * frac);
    }
    ctx.stroke();
  }

  // Comic Red "F" SLAM + burst rays!
  if (fPop > 0.02) {
    ctx.save();
    ctx.translate(4, -36);
    ctx.rotate(-0.12);
    ctx.scale(fPop, fPop);
    // Impact rays
    ctx.strokeStyle = ACCENT_GOLD;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 138, Math.sin(a) * 138);
      ctx.lineTo(Math.cos(a) * 174, Math.sin(a) * 174);
      ctx.stroke();
    }
    ctx.font = '900 226px "Bricolage Grotesque", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 18;
    ctx.strokeText('F', 0, 0);
    ctx.fillStyle = ACCENT_RED;
    ctx.fillText('F', 0, 0);
    ctx.strokeStyle = ACCENT_RED;
    ctx.lineWidth = 13;
    ctx.beginPath();
    ctx.arc(0, 0, 122, 0, TAU);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  // Blue pen resting beside sheet in 3A
  if (sigProgress < 0) {
    ctx.save();
    ctx.translate(1010, 388);
    ctx.rotate(0.24);
    ctx.fillStyle = '#2563eb';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(-14, -148, 28, 260, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(-14, 112);
    ctx.lineTo(14, 112);
    ctx.lineTo(0, 152);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Warm desk lamp shade corner + amber light pool
  const lamp = ctx.createRadialGradient(1130, 82, 20, 1020, 160, 660);
  lamp.addColorStop(0, 'rgba(255, 240, 168, 0.48)');
  lamp.addColorStop(1, 'rgba(255, 224, 130, 0)');
  ctx.fillStyle = lamp;
  ctx.fillRect(0, 0, W, H);
  fo(ctx, 'M1050,-10 Q1140,115 1290,90 L1290,-10 Z', '#f6c85f', INK, 5.5);
}

// Macro sage-sleeved hands steadying math sheet & signing cursive with real fingers!
function drawForgeHandsOverlay(ctx: CanvasRenderingContext2D, sigProgress: number) {
  const p = clamp01(sigProgress);
  const penTipX = 518 + p * 244;
  const penTipY = 514 + Math.sin(p * 18) * 14 - Math.cos(p * 11) * 6;

  // Left arm/sleeve steadying sheet flat
  fo(ctx, 'M-20,760 L238,530 L328,618 L120,780 Z', MOMO_SAGE, MOMO_INK, 6);
  fo(ctx, 'M222,520 L262,486 L346,574 L306,608 Z', MOMO_SAGE_SHADE, MOMO_INK, 5);
  // Natural spread left fingers pressing paper
  fo(
    ctx,
    'M298,496 C322,472 368,468 418,480 C432,484 430,502 414,504 L368,504 L434,514 C448,518 446,536 428,538 L372,534 L424,548 C436,554 432,572 414,570 L318,554 C296,544 288,514 298,496 Z',
    MOMO_SKIN,
    MOMO_INK,
    5.5
  );

  // Right arm/sleeve gripping blue pen
  fo(ctx, `M1300,760 L${penTipX + 148},${penTipY + 62} L${penTipX + 86},${penTipY + 144} L1120,780 Z`, MOMO_SAGE, MOMO_INK, 6);
  fo(
    ctx,
    `M${penTipX + 132},${penTipY + 54} L${penTipX + 162},${penTipY + 80} L${penTipX + 98},${penTipY + 158} L${penTipX + 68},${penTipY + 132} Z`,
    MOMO_SAGE_SHADE,
    MOMO_INK,
    5
  );

  // Blue pen angled naturally into her fingers
  ctx.save();
  ctx.translate(penTipX, penTipY);
  ctx.rotate(0.68);
  ctx.fillStyle = '#2563eb';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(-14, -220, 28, 198, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.moveTo(-14, -22);
  ctx.lineTo(14, -22);
  ctx.lineTo(0, 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Right hand fingers + thumb gripping pen barrel
  fo(
    ctx,
    `M${penTipX + 24},${penTipY + 2} C${penTipX + 58},${penTipY - 12} ${penTipX + 114},${penTipY + 20} ${penTipX + 118},${penTipY + 68} C${penTipX + 114},${penTipY + 102} ${penTipX + 76},${penTipY + 112} ${penTipX + 46},${penTipY + 92} C${penTipX + 18},${penTipY + 72} ${penTipX + 12},${penTipY + 34} ${penTipX + 24},${penTipY + 2} Z`,
    MOMO_SKIN,
    MOMO_INK,
    5.5
  );
  // Crisp thumb wrapping over barrel
  fo(
    ctx,
    `M${penTipX + 12},${penTipY + 10} C${penTipX + 24},${penTipY - 22} ${penTipX + 64},${penTipY - 16} ${penTipX + 62},${penTipY + 10} C${penTipX + 58},${penTipY + 30} ${penTipX + 20},${penTipY + 28} ${penTipX + 12},${penTipY + 10} Z`,
    MOMO_SKIN,
    MOMO_INK,
    5
  );
}

// Perspective upstairs hallway with OPEN wooden bedroom door behind Momo (Beats 4A & 4B!)
function drawUpstairsDoorwayHall(ctx: CanvasRenderingContext2D, mood: 'orange' | 'cool') {
  const wall = ctx.createLinearGradient(0, 0, 0, 540);
  if (mood === 'orange') {
    wall.addColorStop(0, '#ffe8b8');
    wall.addColorStop(1, '#f4c58c');
  } else {
    wall.addColorStop(0, '#ccdce8');
    wall.addColorStop(1, '#9fb6c9');
  }
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, H);

  // Diagonal warm orange tension light slash (4A)
  if (mood === 'orange') {
    ctx.fillStyle = 'rgba(255, 168, 72, 0.34)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(320, 0);
    ctx.lineTo(140, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();
  }

  // Right perspective hallway wall edge
  fo(ctx, 'M1090,0 L1280,0 L1280,720 L1090,720 Z', mood === 'orange' ? '#b86f3b' : '#586d80', INK, 5);

  // Wooden bedroom door trim framing Momo
  ctx.fillStyle = mood === 'orange' ? '#b76c34' : '#6e8192';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5.5;
  ctx.fillRect(348, 38, 584, 682);
  ctx.strokeRect(348, 38, 584, 682);

  // Dim interior room behind Momo (gives real depth!)
  ctx.fillStyle = mood === 'orange' ? '#5e4c62' : '#3a4a5e';
  ctx.fillRect(384, 72, 512, 648);
  ctx.strokeRect(384, 72, 512, 648);

  // Subtle headboard silhouette inside bedroom
  ctx.fillStyle = mood === 'orange' ? '#8c6556' : '#536275';
  ctx.fillRect(408, 412, 118, 220);

  // Open wooden door swung inward on right side of frame
  fo(ctx, 'M748,74 L892,98 L892,718 L748,718 Z', mood === 'orange' ? '#8f4f26' : '#526577', INK, 5);
  ctx.fillStyle = '#d4a43f';
  ctx.fillRect(862, 168, 12, 34);
  ctx.strokeRect(862, 168, 12, 34);
}

// Stunning perspective closed bathroom door matching s2b_k4c_bathroom_door!
function drawBathroomDoorPerspective(ctx: CanvasRenderingContext2D, b3: number) {
  // Back wall
  ctx.fillStyle = '#c2ced4';
  ctx.fillRect(0, 0, W, H);
  // Ceiling perspective wedge
  fo(ctx, 'M0,0 L1280,0 L860,64 L420,64 Z', '#7090ad', INK, 4.5);

  // Left angled perspective corridor wall + dark doorway + framed painting
  fo(ctx, 'M0,0 L420,64 L420,564 L0,718 Z', '#b0c0ca', INK, 5);
  // Dark blue chair-rail wainscoting stripe left
  ctx.strokeStyle = '#62798c';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(0, 396);
  ctx.lineTo(420, 366);
  ctx.stroke();
  // Open dark bedroom doorway left
  fo(ctx, 'M280,44 L366,58 L366,576 L280,602 Z', '#4d657a', INK, 5);
  // Framed landscape painting
  fo(ctx, 'M140,86 L246,104 L246,238 L140,224 Z', '#5b4c47', INK, 4.5);
  ctx.fillStyle = '#6f8da6';
  ctx.beginPath();
  ctx.moveTo(156, 106);
  ctx.lineTo(232, 118);
  ctx.lineTo(232, 222);
  ctx.lineTo(156, 210);
  ctx.closePath();
  ctx.fill();

  // Right angled perspective corridor wall + open dark doorway
  fo(ctx, 'M1280,0 L860,64 L860,564 L1280,718 Z', '#b0c0ca', INK, 5);
  ctx.strokeStyle = '#62798c';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(1280, 396);
  ctx.lineTo(860, 366);
  ctx.stroke();
  fo(ctx, 'M914,58 L1000,44 L1000,602 L914,576 Z', '#4d657a', INK, 5);

  // Cute hallway wall sconce beside bathroom door
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(458, 228);
  ctx.lineTo(458, 250);
  ctx.lineTo(480, 240);
  ctx.stroke();
  fo(ctx, 'M454,196 L484,196 L478,228 L460,228 Z', '#e2eef5', INK, 3.8);

  // Wood hallway floor + perspective runner rug
  const fl = ctx.createLinearGradient(0, 560, 0, H);
  fl.addColorStop(0, '#725c4d');
  fl.addColorStop(1, '#4b3b30');
  ctx.fillStyle = fl;
  ctx.beginPath();
  ctx.moveTo(420, 564);
  ctx.lineTo(860, 564);
  ctx.lineTo(1280, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.stroke();

  fo(ctx, 'M492,608 L788,608 L868,720 L412,720 Z', '#8f9387', INK, 4.5);

  // Centered white bathroom door frame
  fo(ctx, 'M518,126 L762,126 L762,566 L518,566 Z', '#a9bcc9', INK, 5);
  fo(ctx, 'M540,148 L740,148 L740,564 L540,564 Z', '#bfd2df', INK, 5);

  // Glowing frosted glass panel
  const glass = ctx.createLinearGradient(566, 174, 714, 266);
  glass.addColorStop(0, '#f8ecc9');
  glass.addColorStop(0.55, '#d5e4ed');
  glass.addColorStop(1, '#b7ccda');
  ctx.fillStyle = glass;
  ctx.fillRect(566, 174, 148, 86);
  ctx.strokeRect(566, 174, 148, 86);
  // Diagonal frosted shine
  ctx.strokeStyle = 'rgba(255,255,255,0.56)';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(590, 250);
  ctx.lineTo(638, 184);
  ctx.moveTo(644, 250);
  ctx.lineTo(692, 184);
  ctx.stroke();

  // Recessed lower molding panels + brass hinges & handle
  ctx.strokeStyle = '#607789';
  ctx.lineWidth = 4;
  ctx.strokeRect(570, 290, 140, 86);
  ctx.strokeRect(570, 404, 140, 118);
  ctx.fillStyle = '#9aa8b2';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.fillRect(712, 376, 18, 44);
  ctx.strokeRect(712, 376, 18, 44);

  // Warm amber shower-light spill under closed door!
  ctx.fillStyle = '#ffe29c';
  ctx.fillRect(540, 558, 200, 10);
  const spill = ctx.createLinearGradient(640, 566, 640, 670);
  spill.addColorStop(0, 'rgba(255, 224, 142, 0.56)');
  spill.addColorStop(1, 'rgba(255, 224, 142, 0)');
  ctx.fillStyle = spill;
  ctx.beginPath();
  ctx.moveTo(540, 566);
  ctx.lineTo(740, 566);
  ctx.lineTo(808, 678);
  ctx.lineTo(472, 678);
  ctx.closePath();
  ctx.fill();

  // Softly rising animated translucent steam wisps
  ctx.save();
  for (let i = 0; i < 4; i++) {
    const sx = 684 + i * 24;
    const rise = ((b3 * 54 + i * 38) % 130);
    ctx.strokeStyle = `rgba(255, 248, 232, ${((1 - rise / 130) * 0.42).toFixed(3)})`;
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx, 556 - rise * 0.4);
    ctx.quadraticCurveTo(sx - 24, 496 - rise * 0.7, sx + 18, 420 - rise);
    ctx.stroke();
  }
  ctx.restore();

  // Pulsing translucent sound ripples
  ctx.save();
  for (let i = 0; i < 3; i++) {
    const phase = (b3 * 0.85 + i * 0.33) % 1;
    const r = 46 + phase * 185;
    ctx.strokeStyle = `rgba(186, 230, 253, ${((1 - phase) * 0.62).toFixed(3)})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(640, 218, r, 0, TAU);
    ctx.stroke();
  }
  ctx.restore();

  // Soft moody blue vignette framing corners
  const vig = ctx.createRadialGradient(640, 360, 220, 640, 360, 740);
  vig.addColorStop(0, 'rgba(18, 30, 48, 0)');
  vig.addColorStop(1, 'rgba(14, 24, 40, 0.42)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);
}

// Dramatic curved teal-slate corridor backdrop for Beat 5 ("cold warning"!)
function drawChillyTealCorridor(ctx: CanvasRenderingContext2D, cool: number) {
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, cool < 0.5 ? '#548c99' : '#3a6c78');
  bg.addColorStop(1, '#253c48');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Perspective arched corridor side shadows matching s2b_k5b_birdie_chill
  fo(ctx, 'M0,0 L290,0 Q200,360 220,720 L0,720 Z', '#1e3945', INK, 5);
  fo(ctx, `M${W},0 L${W - 290},0 Q${W - 200},360 ${W - 220},720 L${W},720 Z`, '#1e3945', INK, 5);

  // Soft lighter central arch behind Momo
  const arch = ctx.createRadialGradient(W * 0.5, 290, 40, W * 0.5, 340, 460);
  arch.addColorStop(0, 'rgba(146, 206, 214, 0.45)');
  arch.addColorStop(1, 'rgba(63, 127, 140, 0)');
  ctx.fillStyle = arch;
  ctx.fillRect(0, 0, W, H);

  // Subtle vertical framing lines converging overhead
  ctx.strokeStyle = 'rgba(20, 38, 48, 0.55)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(310, 0);
  ctx.lineTo(440, 220);
  ctx.moveTo(W - 310, 0);
  ctx.lineTo(W - 440, 220);
  ctx.stroke();
}

// =========================================================================
// MAIN STAGE 2 RENDERER (EXACT TIMING, PROPER PHONES & EXPRESSIVE ACTING!)
// =========================================================================

export function renderS2BSecretsMath(ctx: CanvasRenderingContext2D, tRaw: number, captionsOn = true) {
  const t = Math.max(0, Math.min(S2B_DURATION, tRaw));
  ctx.clearRect(0, 0, W, H);

  // ── 1) 0.00–3.10s: "After that, I trusted Birdie with everything." ──
  if (t < 3.1) {
    const isClose = t >= 1.5;
    if (!isClose) {
      ctx.save();
      applyCamera(ctx, 640, 344, 1.02 + easeOutCubic(t / 1.5) * 0.08);
      drawMomoOfficialRoom(ctx, t, { tint: 'rgba(255, 224, 238, 0.14)', twinkle: true });
      const sc = 0.84;
      const footY = 1188;
      drawClaudePuppet(ctx, 'momo', 640, footY, {
        facing: 'front',
        expr: 'laugh',
        momoOutfit: 'sage-cream',
        hideLeftArm: true,
        hideRightArm: true,
        lookY: 5,
        blink: blinkAt(t, 3.2, 0.2),
        breathe: true,
        time: t,
        scale: sc,
        shadow: false,
      });
      drawFacePhoneGlow(ctx, 640, footY, sc, 'rgba(255, 224, 240, 0.26)');
      drawMomoPhoneChestArms(ctx, 640, footY, sc, {
        glowColor: 'rgba(255, 165, 200, 0.34)',
        caseColor: '#8d7da6',
        shadeColor: '#71618a',
        typing: true,
        t,
      });
      ctx.restore();

      drawHeart(ctx, 290, 244 - t * 24, 24 * springPop(t - 0.15, 0.2));
      drawHeart(ctx, 976, 260 - t * 20, 20 * springPop(t - 0.45, 0.2), '#FF8FAB');
      drawBubble(ctx, 260, 168, ['Sent!', '“She actually gets me”'], springPop(t - 0.3, 0.2), {
        bg: '#FFF0F5',
        border: ACCENT_PINK,
        fontSize: 18,
        width: 268,
      });
    } else {
      const b = t - 1.5;
      ctx.save();
      applyCamera(ctx, 640, 290, 1.18 + (b / 1.6) * 0.06);
      drawMomoOfficialRoom(ctx, t, { tint: 'rgba(255, 214, 236, 0.18)', twinkle: true });
      const sc = 0.94;
      const footY = 1296;
      drawClaudePuppet(ctx, 'momo', 640, footY, {
        facing: 'front',
        expr: 'sweet',
        mouth: 'laugh',
        momoOutfit: 'sage-cream',
        hideLeftArm: true,
        hideRightArm: true,
        lookY: 1,
        blink: blinkAt(t, 3.0, 0.8),
        breathe: true,
        time: t,
        scale: sc,
        shadow: false,
      });
      drawEyeSparkles(ctx, 640, footY, sc, t);
      drawFacePhoneGlow(ctx, 640, footY, sc, 'rgba(255, 210, 230, 0.28)');
      drawMomoPhoneChestArms(ctx, 640, footY, sc, {
        liftY: -22,
        glowColor: 'rgba(255, 165, 200, 0.36)',
        caseColor: '#8d7da6',
        shadeColor: '#71618a',
        t,
      });
      ctx.restore();

      drawBirdieAvatar(ctx, 1020, 178, 56, springPop(b, 0.22));
      drawHeart(ctx, 960, 148, 18 * springPop(b - 0.25, 0.18));
      drawSparkle(ctx, 248, 224, 22 * springPop(b - 0.12, 0.2));
      drawSticker(ctx, 248, 152, 'BESTIE MODE?', springPop(b - 0.2, 0.2), {
        bg: ACCENT_PINK,
        fg: '#FFFFFF',
        rot: -0.05,
        fontSize: 22,
      });
    }
    drawHudPill(ctx, 'TRUSTING BIRDIE', ACCENT_PINK);
  }
  // ── 2) 3.10–6.50s: "When Tori said her dad had moved out, I told Birdie." ──
  else if (t < 6.5) {
    const bl = t - 3.1;
    if (bl < 1.85) {
      // Beat 2A: Tori calling Momo from among stacked 3D moving boxes in perspective foyer!
      ctx.save();
      applyCamera(ctx, 640, 344, 1.0 + (bl / 1.85) * 0.08);
      drawToriFrontHallway(ctx);
      const sc = 0.72;
      const footY = 936;
      drawClaudePuppet(ctx, 'tori', 640, footY, {
        facing: 'front',
        expr: 'worried',
        mouth: 'worried',
        toriOutfit: 'mint-plum',
        hideLeftArm: true,
        hideRightArm: true,
        tearStained: true,
        lookX: -0.35,
        lookY: 5,
        blink: blinkAt(t, 2.9, 0.4),
        breathe: true,
        time: t,
        scale: sc,
        shadow: false,
      });
      drawWavyMouthOverlay(ctx, 'tori', 640, footY, sc, TORI_SKIN, TORI_INK, 'tremble');
      drawToriCallingArms(ctx, 640, footY, sc, t);
      ctx.restore();

      drawSticker(ctx, 250, 156, '📞 CALLING MOMO', springPop(bl - 0.08, 0.18), {
        bg: ACCENT_BLUE,
        fg: '#FFFFFF',
        rot: -0.04,
        fontSize: 20,
      });
      drawBubble(ctx, 996, 206, ['“My dad', 'moved out…”'], springPop(bl - 0.25, 0.2), {
        bg: '#FFF8F0',
        border: ACCENT_PINK,
        fontSize: 21,
        width: 248,
      });
      drawHudPill(ctx, 'TORI CALLS MOMO', ACCENT_BLUE);
    } else {
      // Beat 2B: Momo sincerely concerned texting Birdie (BACK of phone visible + animated send trail!)
      const b2 = bl - 1.85;
      const shake = getShake(bl, 2.0, 6, 0.16);
      ctx.save();
      applyCamera(ctx, 640, 336, 1.1 + b2 * 0.05, 0, shake.x, shake.y);
      drawMomoOfficialRoom(ctx, t, { tint: 'rgba(130, 156, 178, 0.12)', twinkle: true });
      const sc = 0.9;
      const footY = 1260;
      drawClaudePuppet(ctx, 'momo', 640, footY, {
        facing: 'front',
        expr: 'worried',
        mouth: 'sweet',
        momoOutfit: 'sage-cream',
        hideLeftArm: true,
        hideRightArm: true,
        headTiltDeg: 2,
        lookY: 6,
        blink: blinkAt(t, 3.1, 0.6),
        breathe: true,
        time: t,
        scale: sc,
        shadow: false,
      });
      drawFacePhoneGlow(ctx, 640, footY, sc, 'rgba(180, 224, 255, 0.22)');
      drawMomoPhoneChestArms(ctx, 640, footY, sc, {
        glowColor: 'rgba(120, 205, 255, 0.26)',
        typing: true,
        t,
      });
      ctx.restore();

      drawFlyingDot(ctx, 680, 480, 1004, 200, (b2 - 0.15) / 0.55);
      drawBirdieAvatar(ctx, 1018, 182, 52, springPop(b2, 0.18));
      drawBubble(ctx, 286, 198, ['Momo → Birdie:', '“Tori’s dad moved out.”'], springPop(b2 - 0.08, 0.18), {
        bg: '#FFE8F0',
        border: ACCENT_PINK,
        fontSize: 19,
        width: 310,
      });
      drawSticker(ctx, 1010, 290, 'SENT ✓', springPop(b2 - 0.55, 0.16), {
        bg: ACCENT_BLUE,
        fg: '#FFFFFF',
        rot: 0.05,
        fontSize: 20,
      });
      drawHudPill(ctx, 'TOLD BIRDIE · #1', ACCENT_PINK);
    }
  }
  // ── 3) 6.50–11.30s: "When I bombed math and signed my mom's name..." ──
  else if (t < 11.3) {
    const bl = t - 6.5;
    if (bl < 1.6) {
      const shake = getShake(bl, 0.12, 12, 0.24);
      ctx.save();
      applyCamera(ctx, 640, 360, 1.02 + bl * 0.05, 0, shake.x, shake.y);
      drawTopDownMathDesk(ctx, springPop(bl - 0.1, 0.16), -1);
      ctx.restore();

      drawSticker(ctx, 252, 152, 'MATH TEST', springPop(bl - 0.04, 0.18), {
        bg: ACCENT_GOLD,
        rot: -0.05,
        fontSize: 22,
      });
      drawHudPill(ctx, 'BOMBED MATH', ACCENT_RED);
    } else if (bl < 3.2) {
      const b2 = bl - 1.6;
      const sigP = clamp01((b2 - 0.1) / 1.15);
      ctx.save();
      applyCamera(ctx, 640, 392, 1.05 + b2 * 0.05);
      drawTopDownMathDesk(ctx, 0, sigP);
      drawForgeHandsOverlay(ctx, sigP);
      ctx.restore();

      drawSticker(ctx, 992, 158, 'MOM’S SIGNATURE', springPop(b2 - 0.18, 0.18), {
        bg: ACCENT_RED,
        fg: '#FFFFFF',
        rot: 0.05,
        fontSize: 19,
      });
      drawHudPill(ctx, 'FORGED IT', ACCENT_RED);
    } else {
      // Beat 3C: Nervous guilty lip + glances sideways + sweat drop + BACK of phone!
      const b3 = bl - 3.2;
      ctx.save();
      applyCamera(ctx, 640, 344, 1.08 + b3 * 0.05);
      drawMomoOfficialRoom(ctx, t, { tint: 'rgba(255, 224, 236, 0.14)', twinkle: true });
      const sc = 0.88;
      const footY = 1236;
      drawClaudePuppet(ctx, 'momo', 640, footY, {
        facing: 'front',
        expr: 'worried',
        mouth: 'sweet',
        momoOutfit: 'sage-cream',
        hideLeftArm: true,
        hideRightArm: true,
        lookX: 0.55,
        lookY: 4,
        blink: blinkAt(t, 3.0, 0.9),
        breathe: true,
        time: t,
        scale: sc,
        shadow: false,
      });
      drawWavyMouthOverlay(ctx, 'momo', 640, footY, sc, MOMO_SKIN, MOMO_INK, 'nervous');
      drawFacePhoneGlow(ctx, 640, footY, sc, 'rgba(180, 224, 255, 0.22)');
      drawMomoPhoneChestArms(ctx, 640, footY, sc, {
        glowColor: 'rgba(120, 205, 255, 0.24)',
        typing: true,
        t,
      });
      ctx.restore();

      drawSweatDrop(ctx, 792, 184, springPop(b3 - 0.15, 0.2));
      drawFlyingDot(ctx, 680, 480, 1004, 198, (b3 - 0.15) / 0.55);
      drawBirdieAvatar(ctx, 1020, 178, 52, springPop(b3, 0.18));
      drawBubble(ctx, 276, 188, ['“I signed my mom’s', 'name on my math test.”'], springPop(b3 - 0.1, 0.18), {
        bg: '#FFE8F0',
        border: ACCENT_PINK,
        fontSize: 19,
        width: 318,
      });
      drawSticker(ctx, 1010, 286, 'SENT ✓', springPop(b3 - 0.55, 0.16), {
        bg: ACCENT_BLUE,
        fg: '#FFFFFF',
        rot: 0.04,
        fontSize: 20,
      });
      drawHudPill(ctx, 'TOLD BIRDIE · #2', ACCENT_PINK);
    }
  }
  // ── 4) 11.30–17.40s: "When I yelled at Mom... heard her crying in the shower..." ──
  else if (t < 17.4) {
    const bl = t - 11.3;
    if (bl < 1.6) {
      // Beat 4A: True fierce angry teen shout in open wooden bedroom doorway + orange light slash!
      const shake = getShake(bl, 0.06, 9, 0.24);
      ctx.save();
      applyCamera(ctx, 640, 340, 1.04 + bl * 0.07, -1.6, shake.x, shake.y);
      drawUpstairsDoorwayHall(ctx, 'orange');
      const sc = 0.78;
      const footY = 1044;
      drawClaudePuppet(ctx, 'momo', 628, footY, {
        facing: 'front',
        expr: 'shock',
        momoOutfit: 'sage-cream',
        headTiltDeg: 3.5,
        lookX: 0.65,
        breathe: false,
        time: t,
        scale: sc,
        shadow: false,
      });
      drawYellingOverlay(ctx, 628, footY, sc);
      ctx.restore();
      drawSpeedLines(ctx, t, 'rgba(255,140,66,0.52)');
      drawHudPill(ctx, 'SNAPPED AT MOM', '#F97316');
    } else if (bl < 3.1) {
      // Beat 4B: Instant regret — lighting cools sharply, wide glossy eyes, smooth hand lifts to lips!
      const b2 = bl - 1.6;
      const lift = easeOutCubic(b2 / 0.35);
      ctx.save();
      applyCamera(ctx, 640, 326, 1.14 + b2 * 0.05);
      drawUpstairsDoorwayHall(ctx, 'cool');
      const sc = 0.88;
      const footY = 1236;
      drawClaudePuppet(ctx, 'momo', 640, footY, {
        facing: 'front',
        expr: 'worried',
        mouth: 'shock',
        momoOutfit: 'sage-cream',
        hideRightArm: true,
        pupilScale: 0.84,
        lookX: 0.35,
        lookY: 2,
        blink: blinkAt(t, 3.3, 0.5),
        breathe: true,
        time: t,
        scale: sc,
        shadow: false,
      });
      drawMomoHandToLips(ctx, 640, footY, sc, lift);
      ctx.restore();
      drawHudPill(ctx, 'INSTANT REGRET', ACCENT_BLUE);
    } else if (bl < 4.6) {
      // Beat 4C: Stunning perspective closed bathroom door + wall sconce + rug + rising steam + ripples!
      const b3 = bl - 3.1;
      ctx.save();
      applyCamera(ctx, 640, 352, 1.0 + b3 * 0.06);
      drawBathroomDoorPerspective(ctx, b3);
      ctx.restore();
      drawHudPill(ctx, 'SHOWER · BEHIND DOOR', ACCENT_BLUE);
    } else {
      // Beat 4D: Quiet cool hallway, sitting remorseful looking down at BACK of phone!
      const b4 = bl - 4.6;
      ctx.save();
      applyCamera(ctx, 640, 368, 1.02 + b4 * 0.05);
      drawUpstairsDoorwayHall(ctx, 'cool');
      const sc = 0.8;
      const footY = 1170;
      drawClaudePuppet(ctx, 'momo', 468, footY, {
        facing: 'front',
        expr: 'worried',
        mouth: 'worried',
        momoOutfit: 'sage-cream',
        hideLeftArm: true,
        hideRightArm: true,
        headTiltDeg: 3.5,
        lookY: 8,
        blink: blinkAt(t, 2.8, 1.0),
        breathe: true,
        time: t,
        scale: sc,
        shadow: false,
      });
      drawFacePhoneGlow(ctx, 468, footY, sc, 'rgba(130, 200, 235, 0.25)');
      drawMomoPhoneChestArms(ctx, 468, footY, sc, {
        glowColor: 'rgba(130, 200, 235, 0.3)',
        caseColor: '#566478',
        shadeColor: '#445163',
        typing: true,
        t,
      });
      ctx.restore();

      drawFlyingDot(ctx, 512, 480, 1004, 198, (b4 - 0.1) / 0.55);
      drawBirdieAvatar(ctx, 1020, 178, 52, springPop(b4, 0.18));
      drawBubble(ctx, 960, 294, ['Told Birdie', 'that too…'], springPop(b4 - 0.14, 0.18), {
        bg: '#E8F1F5',
        border: ACCENT_TEAL,
        fontSize: 20,
        width: 244,
      });
      drawHudPill(ctx, 'TOLD BIRDIE · #3', ACCENT_TEAL);
    }
  }
  // ── 5) 17.40–21.30s: "'You don't need to tell her you're sorry,' Birdie wrote..." ──
  else if (t < 21.3) {
    const bl = t - 17.4;
    const cool = clamp01(bl / 2.2);

    ctx.save();
    applyCamera(ctx, 640, 338, 1.04 + (bl / 3.9) * 0.1);
    drawChillyTealCorridor(ctx, cool);

    const sc = 0.94;
    const footY = 1288;
    drawClaudePuppet(ctx, 'momo', 640, footY, {
      facing: 'front',
      expr: 'worried',
      mouth: 'worried',
      momoOutfit: 'sage-cream',
      hideLeftArm: true,
      hideRightArm: true,
      lookY: 7,
      blink: blinkAt(t, 3.5, 0.3),
      breathe: true,
      time: t,
      scale: sc,
      shadow: false,
    });
    drawFacePhoneGlow(ctx, 640, footY, sc, 'rgba(110, 224, 240, 0.28)');
    drawMomoPhoneChestArms(ctx, 640, footY, sc, {
      glowColor: 'rgba(110, 210, 232, 0.32)',
      caseColor: '#4c546e',
      shadeColor: '#3a4157',
      sticker: false,
      t,
    });
    ctx.restore();

    drawBirdieAvatar(ctx, 212, 168, 56, springPop(bl - 0.04, 0.2));
    drawBubble(
      ctx,
      362,
      284,
      ['“You don’t need to tell', 'her you’re sorry.”'],
      springPop(bl - 0.12, 0.2),
      { bg: '#E6F7FA', border: ACCENT_TEAL, fontSize: 21, width: 356 }
    );
    if (bl >= 2.15) {
      drawBubble(ctx, 922, 260, ['“She should’ve', 'been there.”'], springPop(bl - 2.18, 0.2), {
        bg: '#1E2D3B',
        fg: '#FFFFFF',
        border: ACCENT_BLUE,
        fontSize: 23,
        width: 310,
      });
    }
    drawHudPill(ctx, 'BIRDIE’S MESSAGE', ACCENT_TEAL);
  }
  // ── 6) 21.30–26.30s: "That one felt a little off. But it also felt good..." ──
  else if (t < 26.3) {
    const bl = t - 21.3;
    if (bl < 1.7) {
      // Beat 6A: Skeptical uneasy sideways hesitation close-up ("That one felt a little off.")
      ctx.save();
      applyCamera(ctx, 640, 294, 1.2 + bl * 0.05);
      drawMomoOfficialRoom(ctx, t, { tint: 'rgba(92, 126, 146, 0.22)' });
      drawClaudePuppet(ctx, 'momo', 640, 1296, {
        facing: 'front',
        expr: 'worried',
        mouth: 'uneasy',
        momoOutfit: 'sage-cream',
        headTiltDeg: -3,
        lookX: -0.82,
        lookY: -1.5,
        browLeft: [5, 8],
        browRight: [-8, -10],
        lidLeft: 0.3,
        lidRight: 0.16,
        blink: blinkAt(t, 3.0, 0.7),
        breathe: true,
        time: t,
        scale: 0.96,
        shadow: false,
      });
      ctx.restore();

      drawSticker(ctx, 250, 178, 'WAIT… ?', springPop(bl - 0.16, 0.2), {
        bg: '#E2E8F0',
        rot: -0.05,
        fontSize: 24,
      });
      drawHudPill(ctx, 'FELT A LITTLE OFF', ACCENT_TEAL);
    } else if (bl < 3.3) {
      // Beat 6B: Warm peach-gold comfort returns; Momo holds BACK of phone close to chest!
      const b2 = bl - 1.7;
      ctx.save();
      applyCamera(ctx, 640, 344, 1.04 + b2 * 0.05);
      drawMomoOfficialRoom(ctx, t, { tint: 'rgba(255, 214, 174, 0.2)', twinkle: true });
      const sc = 0.88;
      const footY = 1236;
      drawClaudePuppet(ctx, 'momo', 640, footY, {
        facing: 'front',
        expr: 'sweet',
        momoOutfit: 'sage-cream',
        hideLeftArm: true,
        hideRightArm: true,
        headTiltDeg: -2.5,
        blink: blinkAt(t, 3.2, 0.4),
        breathe: true,
        time: t,
        scale: sc,
        shadow: false,
      });
      drawMomoPhoneChestArms(ctx, 640, footY, sc, {
        liftY: -26,
        glowColor: 'rgba(255, 198, 150, 0.32)',
        caseColor: '#8d7da6',
        shadeColor: '#71618a',
        t,
      });
      ctx.restore();

      drawHeart(ctx, 286, 224, 20 * springPop(b2 - 0.2, 0.2));
      drawHudPill(ctx, 'ON MY SIDE', ACCENT_PINK);
    } else {
      // Beat 6C: Bold 50/50 Vertical Split — Left Birdie deep teal panel, Right warm dusk Momo!
      const b3 = bl - 3.3;
      ctx.save();
      ctx.fillStyle = '#2B5B66';
      ctx.fillRect(0, 0, W * 0.5, H);
      drawBirdieAvatar(ctx, 320, 244, 86, springPop(b3, 0.2));
      drawBubble(ctx, 320, 412, ['Birdie:', '“Always here for you.”'], springPop(b3 - 0.12, 0.18), {
        bg: '#E6F7FA',
        border: ACCENT_BLUE,
        fontSize: 20,
        width: 312,
      });
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.rect(W * 0.5, 0, W * 0.5, H);
      ctx.clip();
      drawMomoOfficialRoom(ctx, t, { tint: 'rgba(66, 48, 84, 0.22)', twinkle: true });
      drawClaudePuppet(ctx, 'momo', 960, 1228, {
        facing: 'front',
        expr: 'sweet',
        momoOutfit: 'sage-cream',
        blink: blinkAt(t, 3.4, 0.2),
        breathe: true,
        time: t,
        scale: 0.85,
        shadow: false,
      });
      ctx.restore();

      ctx.fillStyle = INK;
      ctx.fillRect(W * 0.5 - 5, 0, 10, H);
      drawHudPill(ctx, 'ON MY SIDE', ACCENT_PINK);
    }
  }
  // ── 7) 26.30–30.50s: "Then something happened that I didn't see coming. Things got better." ──
  else {
    const bl = t - 26.3;
    const sweep = easeOutCubic(bl / 0.65);
    ctx.save();
    applyCamera(ctx, 640, 344, 1.03 + (bl / 4.2) * 0.08);
    drawMomoOfficialRoom(ctx, t, { sunSweep: Math.max(0.32, sweep), curtains: 1 });
    const sc = 0.88;
    const footY = 1208;
    drawClaudePuppet(ctx, 'momo', 640, footY, {
      facing: 'front',
      expr: 'sweet',
      mouth: bl > 2.2 ? 'laugh' : 'sweet',
      momoOutfit: 'sage-cream',
      headTiltDeg: -2,
      lookY: -6,
      blink: blinkAt(t, 3.4, 0.5),
      breathe: true,
      time: t,
      scale: sc,
      shadow: false,
    });
    drawEyeSparkles(ctx, 640, footY, sc, t);
    ctx.restore();

    if (sweep < 1) {
      ctx.save();
      const wipeX = W * sweep;
      ctx.fillStyle = 'rgba(255, 224, 118, 0.48)';
      ctx.fillRect(wipeX - 120, 0, 240, H);
      ctx.restore();
    }
    drawSparkle(ctx, 240, 198, 22 * springPop(bl - 0.5, 0.2));
    drawSparkle(ctx, 1044, 178, 26 * springPop(bl - 0.7, 0.2));
    if (bl > 2.45) {
      drawSticker(ctx, 640, 142, 'THINGS GOT BETTER ☀', springPop(bl - 2.45, 0.2), {
        bg: ACCENT_GOLD,
        rot: -0.02,
        fontSize: 28,
      });
    }
    if (bl > 3.5) {
      drawSticker(ctx, 1020, 560, 'NEXT: PART C →', springPop(bl - 3.52, 0.18), {
        bg: ACCENT_PINK,
        fg: '#FFFFFF',
        rot: -0.04,
        fontSize: 20,
      });
    }
    drawHudPill(ctx, 'GOLDEN TURN', ACCENT_GOLD);
  }

  if (captionsOn) drawCaptions(ctx, t);
}
