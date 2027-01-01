// STAGE 2 — Pure Bold-Outlined Loud House Vector + Real Rigged Puppets:
// Clip 3 — August Split-Screen Phone Call (107.01–127.52s global / 0.00–20.51s local)
// Upgraded to match approved Momo_Clip3_August_Call_Step1_1f92c02e.pdf & Stage 1 storyboards:
//   - Momo: real rigged puppet ('pink-tee', signature wavy dark hair + twin notched pink bows)
//           with native puppet-space articulated arm holding phone beside her OUTER EAR (never over eye!)
//   - Tori: real rigged puppet in fresh August outfit ('coral-pj', cozy coral button-up PJs, tearStained),
//           EXACTLY TWO arms/hands (hideRightArm fixed in claudePuppets.ts!), phone beside her OUTER EAR!
//   - Mom:  front-view portrait (drawTealPoloMomPuppet) faithful port of teal-polo-puppet__1__ca7f3878.html smiling warmly with her glowing phone
//   - Dad:  front-view portrait (drawPlaidDadPuppet, facing: 'front', holdPhoneFront: true, NO hat!)
//           in parked night truck cab (trees, bushes & glowing gas station ONLY — ZERO road lane!)

import { computeSixTricksLipSync, drawClaudePuppet, PuppetExpr } from './claudePuppets';
import { getSliceAssets } from './environments2d';
import { drawPlaidDadPuppet } from './plaidDadPuppet';
import { drawTealPoloMomPuppet } from './tealPoloMomPuppet';
import { sliceAudio } from './sliceAudio';
import { C3, SLICE_H, SLICE_W } from './timeline';

const W = SLICE_W;
const H = SLICE_H;
const INK = '#18141E';
const MOMO_INK = '#3a1520';
const TORI_INK = '#4a1830';
const MOMO_SKIN = '#f2b083';
const MOMO_TEE = '#db96a8';
const TORI_SKIN = '#f8bb9c';
const TORI_PJ = '#f69382';
const TORI_PJ_TRIM = '#ffe4dc';
const ACCENT_GOLD = '#FFD23F';
const ACCENT_PINK = '#FF5C8D';
const ACCENT_RED = '#EF233C';
const ACCENT_TEAL = '#26B8A8';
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
  const edge = period - 0.15;
  return m < edge ? 0 : Math.sin(((m - edge) / 0.15) * Math.PI);
}

function getShake(local: number, trigger: number, amp = 8, dur = 0.22): { x: number; y: number } {
  const dt = local - trigger;
  if (dt < 0 || dt > dur) return { x: 0, y: 0 };
  const decay = 1 - dt / dur;
  return {
    x: Math.sin(dt * 195) * amp * decay,
    y: Math.cos(dt * 230) * amp * 0.65 * decay,
  };
}

function applyFullCamera(
  ctx: CanvasRenderingContext2D,
  focusX: number,
  focusY: number,
  zoom: number,
  rotDeg = 0,
  shakeX = 0,
  shakeY = 0
) {
  const rotMargin = Math.abs(rotDeg) > 0.05 ? 1.1 : 1.0;
  const shakeMargin = Math.max(Math.abs(shakeX), Math.abs(shakeY));
  const z = Math.max(rotMargin, 1 + (shakeMargin * 2 + 8) / W, zoom);
  ctx.translate(W * 0.5 + shakeX, H * 0.5 + shakeY);
  if (rotDeg) ctx.rotate((rotDeg * Math.PI) / 180);
  const maxOx = Math.max(0, (W * z - W) * 0.5 / z);
  const maxOy = Math.max(0, (H * z - H) * 0.5 / z);
  const fx = W * 0.5 + Math.max(-maxOx, Math.min(maxOx, focusX - W * 0.5));
  const fy = H * 0.5 + Math.max(-maxOy, Math.min(maxOy, focusY - H * 0.5));
  ctx.scale(z, z);
  ctx.translate(-fx, -fy);
}

// Safe half-screen zoom anchored inside [destX, destX + destW] — NEVER leaves a black gap!
function applyHalfZoom(
  ctx: CanvasRenderingContext2D,
  destX: number,
  destW: number,
  zoom: number,
  focusOffsetY = 0
) {
  const cx = destX + destW * 0.5;
  const cy = H * 0.5 + focusOffsetY;
  ctx.translate(cx, H * 0.5);
  ctx.scale(zoom, zoom);
  ctx.translate(-cx, -cy);
}

function inkRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  lw = 5,
  r = 0,
  stroke = INK
) {
  ctx.beginPath();
  if (r > 0) ctx.roundRect(x, y, w, h, r);
  else ctx.rect(x, y, w, h);
  ctx.fillStyle = fill;
  ctx.fill();
  if (lw > 0) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
}

function drawCapsuleLimb(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  thickness: number,
  fill: string,
  ink: string,
  inkW = 5.5
) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = ink;
  ctx.lineWidth = thickness + inkW * 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.strokeStyle = fill;
  ctx.lineWidth = thickness;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

function drawSticker(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  scale: number,
  opts: { bg?: string; fg?: string; rot?: number; fontSize?: number; padX?: number; padY?: number; border?: string } = {}
) {
  if (scale <= 0.02) return;
  const { bg = ACCENT_GOLD, fg = INK, rot = -0.04, fontSize = 26, padX = 20, padY = 10, border = INK } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scale, scale);
  ctx.font = `900 ${fontSize}px "Bricolage Grotesque", "Nunito", sans-serif`;
  const tw = ctx.measureText(text).width;
  const bw = tw + padX * 2;
  const bh = fontSize + padY * 2;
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
  const { bg = '#FFFFFF', fg = INK, border = INK, fontSize = 22, width = 320 } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const lh = fontSize + 6;
  const bh = lines.length * lh + 22;
  ctx.fillStyle = 'rgba(24, 20, 30, 0.25)';
  ctx.beginPath();
  ctx.roundRect(-width / 2 + 4, -bh / 2 + 5, width, bh, 18);
  ctx.fill();
  ctx.fillStyle = bg;
  ctx.strokeStyle = border;
  ctx.lineWidth = 4.5;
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

function drawHudPill(ctx: CanvasRenderingContext2D, text: string, accent = ACCENT_TEAL) {
  ctx.save();
  ctx.font = '900 17px "Nunito", sans-serif';
  const tw = ctx.measureText(text).width;
  const pw = tw + 38;
  ctx.fillStyle = 'rgba(22, 16, 28, 0.88)';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.roundRect(24, 20, pw, 38, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.roundRect(30, 27, 7, 24, 4);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(text, 45, 40);
  ctx.restore();
}

function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, color = ACCENT_PINK) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 18);
  ctx.bezierCurveTo(-34, -4, -30, -32, -8, -22);
  ctx.quadraticCurveTo(0, -16, 0, -10);
  ctx.quadraticCurveTo(0, -16, 8, -22);
  ctx.bezierCurveTo(30, -32, 34, -4, 0, 18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawWobblySoundWaves(ctx: CanvasRenderingContext2D, x: number, y: number, t: number) {
  ctx.save();
  ctx.strokeStyle = '#60A5FA';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const r = 20 + i * 16 + Math.sin(t * 14 + i) * 3.5;
    ctx.beginPath();
    ctx.arc(x, y, r, Math.PI * 0.72, Math.PI * 1.28);
    ctx.stroke();
  }
  ctx.restore();
}

function drawLightbulb(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const g = ctx.createRadialGradient(0, -8, 6, 0, -8, 66);
  g.addColorStop(0, 'rgba(255, 228, 120, 0.55)');
  g.addColorStop(1, 'rgba(255, 228, 120, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, -8, 66, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#FFE478';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, -8, 22, Math.PI * 0.78, Math.PI * 0.22, false);
  ctx.lineTo(10, 22);
  ctx.lineTo(-10, 22);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#94A3B8';
  ctx.fillRect(-10, 22, 20, 10);
  ctx.strokeRect(-10, 22, 20, 10);
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI + i * (Math.PI / 4);
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 32, -8 + Math.sin(a) * 32);
    ctx.lineTo(Math.cos(a) * 44, -8 + Math.sin(a) * 44);
    ctx.stroke();
  }
  ctx.restore();
}

function drawTinyTree(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, cracked = false) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#6B4226';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.fillRect(-7, 22, 14, 18);
  ctx.strokeRect(-7, 22, 14, 18);
  ctx.fillStyle = '#2E9E5B';
  for (const [ty, tw, th] of [
    [24, 34, 28],
    [6, 26, 24],
    [-10, 18, 22],
  ] as const) {
    ctx.beginPath();
    ctx.moveTo(0, ty - th);
    ctx.lineTo(tw, ty);
    ctx.lineTo(-tw, ty);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  if (cracked) {
    ctx.strokeStyle = ACCENT_RED;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-4, -30);
    ctx.lineTo(8, -8);
    ctx.lineTo(-6, 8);
    ctx.lineTo(10, 28);
    ctx.stroke();
  }
  ctx.restore();
}

function drawWarmLamp(ctx: CanvasRenderingContext2D, cx: number, tableY: number, glowR = 260) {
  const glow = ctx.createRadialGradient(cx, tableY - 110, 16, cx, tableY - 96, glowR);
  glow.addColorStop(0, 'rgba(255, 232, 152, 0.72)');
  glow.addColorStop(0.5, 'rgba(255, 200, 118, 0.24)');
  glow.addColorStop(1, 'rgba(255, 200, 118, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, tableY - 96, glowR, 0, TAU);
  ctx.fill();

  // Base + stem
  inkRect(ctx, cx - 24, tableY - 18, 48, 18, '#B8845A', 4.5, 6);
  inkRect(ctx, cx - 7, tableY - 82, 14, 66, '#A37048', 4);
  // Pleated cream lampshade
  ctx.fillStyle = '#FFF0C2';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 56, tableY - 78);
  ctx.lineTo(cx + 56, tableY - 78);
  ctx.lineTo(cx + 38, tableY - 152);
  ctx.lineTo(cx - 38, tableY - 152);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(208, 156, 78, 0.45)';
  ctx.lineWidth = 3;
  for (const px of [-24, 0, 24]) {
    ctx.beginPath();
    ctx.moveTo(cx + px * 0.85, tableY - 150);
    ctx.lineTo(cx + px * 1.45, tableY - 80);
    ctx.stroke();
  }
}

// ── Momo's Official Pipeline Bedroom (assets.momoBedroomJune) — consistent with Parts A, B & C! ──
function drawMomoBedroom(ctx: CanvasRenderingContext2D, x0: number, w: number, full = false) {
  const assets = getSliceAssets();
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, 0, w, H);
  ctx.clip();

  // Draw Momo's official June bedroom zoomed gently around her cozy bed & fairy-lights wall
  ctx.save();
  if (full) {
    ctx.translate(W * 0.5, H * 0.5);
    ctx.scale(1.36, 1.36);
    ctx.translate(-560, -295);
  } else {
    ctx.translate(x0 + w * 0.5, H * 0.5);
    ctx.scale(1.34, 1.34);
    ctx.translate(-510, -295);
  }
  ctx.drawImage(assets.momoBedroomJune, 0, 0, W, H);
  ctx.restore();

  // Subtle warm August evening ambience (keeps Momo's real room colors & healthy skin tones intact!)
  ctx.fillStyle = 'rgba(48, 30, 62, 0.24)';
  ctx.fillRect(x0, 0, w, H);
  const lx = full ? 920 : x0 + 506;
  const glow = ctx.createRadialGradient(lx, 320, 18, lx, 360, full ? 420 : 320);
  glow.addColorStop(0, 'rgba(255, 224, 148, 0.44)');
  glow.addColorStop(0.55, 'rgba(255, 190, 118, 0.16)');
  glow.addColorStop(1, 'rgba(255, 190, 118, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x0, 0, w, H);

  // Foreground wooden bed headboard, soft pillow & cozy duvet edge
  const hbX = full ? 250 : x0 + 36;
  const hbW = full ? 580 : 446;
  inkRect(ctx, hbX - 18, 396, 28, 310, '#8A5434', 5, 10);
  inkRect(ctx, hbX + hbW - 10, 396, 28, 310, '#8A5434', 5, 10);
  inkRect(ctx, hbX, 444, hbW, 250, '#784830', 5, 18);
  inkRect(ctx, hbX + 32, 488, 210, 116, '#E6D6F0', 4.5, 28);
  inkRect(ctx, x0 - 20, 588, w + 40, 158, '#B87294', 5.5, 22);

  ctx.restore();
}

// ── Cozy Twilight-Lavender & Warm-Cream Bedroom — Tori (pops her coral PJs beautifully!) ──
function drawToriBedroom(ctx: CanvasRenderingContext2D, x0: number, w: number) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, 0, w, H);
  ctx.clip();

  const wall = ctx.createLinearGradient(0, 0, 0, H);
  wall.addColorStop(0, '#C8C2E8');
  wall.addColorStop(0.58, '#DFD8F2');
  wall.addColorStop(1, '#B8AECE');
  ctx.fillStyle = wall;
  ctx.fillRect(x0, 0, w, H);

  // Soft dusk window drape on left edge
  inkRect(ctx, x0 + 18, 0, 74, 340, '#E8A5AE', 5, 6);
  ctx.strokeStyle = 'rgba(130, 70, 88, 0.35)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x0 + 42, 0);
  ctx.lineTo(x0 + 46, 336);
  ctx.moveTo(x0 + 68, 0);
  ctx.lineTo(x0 + 70, 336);
  ctx.stroke();

  // Warm bedside table & glowing cream lamp behind right
  const lx = x0 + w - 92;
  drawWarmLamp(ctx, lx, 474, 250);
  inkRect(ctx, lx - 64, 474, 128, 260, '#8A5638', 5, 6);

  // Framed crescent-moon picture on upper right wall
  inkRect(ctx, x0 + w - 168, 120, 108, 130, '#784A32', 5, 6);
  inkRect(ctx, x0 + w - 156, 132, 84, 106, '#39436B', 3.5, 3);
  ctx.fillStyle = '#FFE8A0';
  ctx.beginPath();
  ctx.arc(x0 + w - 114, 178, 20, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#39436B';
  ctx.beginPath();
  ctx.arc(x0 + w - 104, 172, 17, 0, TAU);
  ctx.fill();

  // Wooden bed headboard with finial posts + cream pillow + plum quilt
  const hbX = x0 + 148;
  const hbW = 430;
  inkRect(ctx, hbX - 18, 370, 26, 310, '#7F4D32', 5, 10);
  ctx.fillStyle = '#996040';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(hbX - 5, 362, 20, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(hbX, 424);
  ctx.quadraticCurveTo(hbX + hbW * 0.5, 354, hbX + hbW, 424);
  ctx.lineTo(hbX + hbW, 650);
  ctx.lineTo(hbX, 650);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  inkRect(ctx, hbX + 204, 466, 198, 122, '#FFF6EB', 4.5, 30);
  inkRect(ctx, x0 - 20, 586, w + 40, 160, '#7B6496', 5.5, 24);
  inkRect(ctx, x0 - 20, 586, w + 40, 36, '#F2D5DF', 4.5, 14);

  ctx.restore();
}

// ── Clean Articulated Cartoon Phone Arm in EXACT Puppet Coordinate Space (378, footY) ──
// Guarantees:
//   - REAL sleeve cap matching outfit
//   - Natural shoulder → elbow → ear line (NO spaghetti bends!)
//   - Smartphone sits beside the OUTER EAR/CHEEK (x = 516..534, y = 304..340) — NEVER over eye!
//   - Crisp 4-finger rounded cartoon hand wrapping phone edge
function drawPuppetPhoneArm(
  ctx: CanvasRenderingContext2D,
  opts: {
    skin: string;
    sleeve: string;
    sleeveTrim?: string;
    ink: string;
    lowered?: boolean;
  }
) {
  const { skin, sleeve, sleeveTrim, ink, lowered = false } = opts;

  if (lowered) {
    // Upper arm angled cleanly down-outward to elbow
    drawCapsuleLimb(ctx, 458, 492, 536, 616, 42, skin, ink, 5.5);
    // Sleeve cap matching shoulder
    ctx.fillStyle = sleeve;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 5.5;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(436, 456);
    ctx.quadraticCurveTo(494, 464, 514, 540);
    ctx.quadraticCurveTo(476, 560, 444, 544);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    if (sleeveTrim) {
      ctx.strokeStyle = sleeveTrim;
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(448, 544);
      ctx.quadraticCurveTo(478, 556, 510, 538);
      ctx.stroke();
    }
    // Forearm bent inward-forward holding phone down low to end the call
    drawCapsuleLimb(ctx, 536, 616, 488, 694, 38, skin, ink, 5.5);
    // Red hang-up screen glowing softly
    ctx.save();
    ctx.translate(476, 704);
    ctx.rotate(0.45);
    inkRect(ctx, -26, -50, 52, 100, '#252B3B', 5, 10, INK);
    ctx.fillStyle = '#FF6B7F';
    ctx.fillRect(-19, -40, 38, 72);
    // Small white end-call dot
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(0, 12, 7, 0, TAU);
    ctx.fill();
    ctx.restore();
    // Rounded cartoon fingers gripping side of phone
    ctx.fillStyle = skin;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4.5;
    for (const [fx, fy] of [
      [500, 690],
      [492, 708],
      [482, 724],
    ] as const) {
      ctx.beginPath();
      ctx.ellipse(fx, fy, 13, 10, 0.4, 0, TAU);
      ctx.fill();
      ctx.stroke();
    }
    return;
  }

  // Natural raised upper arm (shoulder 458,494 → elbow 566,574) + forearm (elbow → ear 532,334)
  drawCapsuleLimb(ctx, 458, 494, 566, 574, 42, skin, ink, 5.5);
  drawCapsuleLimb(ctx, 566, 574, 534, 344, 38, skin, ink, 5.5);

  // Matching shoulder short sleeve cap (drawn cleanly over upper arm joint!)
  ctx.fillStyle = sleeve;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 5.5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(436, 456);
  ctx.quadraticCurveTo(498, 464, 526, 534);
  ctx.quadraticCurveTo(492, 562, 454, 548);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  if (sleeveTrim) {
    ctx.strokeStyle = sleeveTrim;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(458, 547);
    ctx.quadraticCurveTo(492, 558, 522, 533);
    ctx.stroke();
  }

  // Smartphone held cleanly against OUTER EAR / JAWLINE (x = 516..534, 100% CLEAR of eyes!)
  ctx.save();
  ctx.translate(522, 314);
  ctx.rotate(0.22);
  inkRect(ctx, -24, -56, 48, 112, '#252B3B', 5, 10, INK);
  ctx.fillStyle = '#9AD4F0';
  ctx.fillRect(-17, -45, 34, 82);
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.fillRect(-13, -40, 8, 56);
  ctx.restore();

  // Neat rounded 4-finger cartoon hand wrapping outer back edge of phone (NO ugly blob!)
  ctx.fillStyle = skin;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.ellipse(534, 348, 22, 18, -0.2, 0, TAU);
  ctx.fill();
  ctx.stroke();
  for (const [fx, fy] of [
    [548, 304],
    [545, 322],
    [540, 340],
  ] as const) {
    ctx.beginPath();
    ctx.ellipse(fx, fy, 13, 9.5, 0.22, 0, TAU);
    ctx.fill();
    ctx.stroke();
  }
  // Thumb gently tucked near chin side of phone
  ctx.beginPath();
  ctx.ellipse(512, 356, 11, 13, -0.28, 0, TAU);
  ctx.fill();
  ctx.stroke();
}

// Optional clean left-side gesture arm in exact puppet coordinate space!
function drawPuppetLeftGestureArm(
  ctx: CanvasRenderingContext2D,
  mode: 'heart' | 'shrug' | 'wipe-tear',
  skin: string,
  sleeve: string,
  sleeveTrim: string | undefined,
  ink: string
) {
  if (mode === 'heart') {
    // Upper arm gently down-outward to elbow (224, 594), forearm straight across chest to heart (368, 540)
    drawCapsuleLimb(ctx, 294, 496, 232, 608, 42, skin, ink, 5.5);
    drawCapsuleLimb(ctx, 232, 608, 358, 546, 38, skin, ink, 5.5);
    ctx.save();
    ctx.translate(370, 540);
    ctx.rotate(-0.32);
    ctx.fillStyle = skin;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.ellipse(0, 0, 26, 20, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    // Cute rounded curled fingers over heart
    for (const [fx, fy] of [
      [18, -12],
      [23, -1],
      [19, 10],
    ] as const) {
      ctx.beginPath();
      ctx.ellipse(fx, fy, 10, 6.5, 0.15, 0, TAU);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  } else if (mode === 'shrug') {
    // Gentle outward-open hopeful shrug gesture!
    drawCapsuleLimb(ctx, 294, 496, 214, 590, 42, skin, ink, 5.5);
    drawCapsuleLimb(ctx, 214, 590, 178, 514, 38, skin, ink, 5.5);
    ctx.save();
    ctx.translate(168, 498);
    ctx.rotate(-0.55);
    ctx.fillStyle = skin;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.ellipse(0, 0, 24, 19, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    for (const fx of [-14, -4, 7, 16]) {
      ctx.beginPath();
      ctx.ellipse(fx, -18, 6.5, 11, fx * 0.02, 0, TAU);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  } else {
    // Soft tissue/hand gently wiping a tear beneath Tori's outer eye (274, 326)
    drawCapsuleLimb(ctx, 296, 496, 210, 560, 40, skin, ink, 5.5);
    drawCapsuleLimb(ctx, 210, 560, 256, 336, 36, skin, ink, 5.5);
    ctx.fillStyle = skin;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.ellipse(264, 326, 20, 16, -0.35, 0, TAU);
    ctx.fill();
    ctx.stroke();
  }

  // Matching short left sleeve cap
  ctx.fillStyle = sleeve;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 5.5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(318, 456);
  ctx.quadraticCurveTo(256, 464, 230, 534);
  ctx.quadraticCurveTo(266, 562, 304, 548);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  if (sleeveTrim) {
    ctx.strokeStyle = sleeveTrim;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(234, 533);
    ctx.quadraticCurveTo(266, 558, 298, 547);
    ctx.stroke();
  }
}

// ── Real Rigged Momo facing RIGHT with clean ear-phone arm (+ optional heart/shrug left hand) ──
function drawMomoWithPhone(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  globalT: number,
  opts: {
    expr?: PuppetExpr;
    mouthOpen?: number;
    lookX?: number;
    lookY?: number;
    tilt?: number;
    leftGesture?: 'heart' | 'shrug' | null;
  } = {}
) {
  const { expr = 'sweet', mouthOpen = 0, lookX = 7, lookY = 0, tilt = 1.5, leftGesture = null } = opts;
  const breath = (Math.sin(globalT * 2) + 1) * 2.5;

  drawClaudePuppet(ctx, 'momo', x, y, {
    facing: 'front',
    momoOutfit: 'pink-tee',
    hideRightArm: true,
    hideLeftArm: leftGesture !== null,
    pose: 'idle',
    expr,
    mouthOpen,
    lookX,
    lookY,
    headTiltDeg: tilt,
    blink: blinkAt(globalT, 3.2, 0.4),
    scale,
    time: globalT,
    shadow: false,
  });

  // Transform into EXACT Momo puppet coordinates (378, 1300) so sleeves & ear align pixel-perfect!
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.translate(-378, -1300 - breath);

  if (leftGesture) {
    drawPuppetLeftGestureArm(ctx, leftGesture, MOMO_SKIN, MOMO_TEE, undefined, MOMO_INK);
  }
  drawPuppetPhoneArm(ctx, {
    skin: MOMO_SKIN,
    sleeve: MOMO_TEE,
    ink: MOMO_INK,
  });
  ctx.restore();
}

// ── Real Rigged Tori in FRESH August Coral PJ Set (mirrored facing LEFT toward Momo, EXACTLY 2 hands!) ──
function drawToriWithPhone(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  globalT: number,
  opts: { expr?: PuppetExpr; mouthOpen?: number; lowerPhone?: boolean; wipeTear?: boolean } = {}
) {
  const { expr = 'worried', mouthOpen = 0, lowerPhone = false, wipeTear = false } = opts;
  const breath = (Math.sin(globalT * 2) + 1) * 2.5;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(-1, 1); // Mirror cleanly so Tori looks LEFT toward Momo & phone sits on her near-left ear!

  drawClaudePuppet(ctx, 'tori', 0, 0, {
    facing: 'front',
    toriOutfit: 'coral-pj',
    tearStained: true,
    hideRightArm: true,
    hideLeftArm: wipeTear,
    pose: 'idle',
    expr,
    mouthOpen,
    lookX: 8,
    lookY: lowerPhone ? 10 : 2,
    headTiltDeg: lowerPhone ? 5 : 1.5,
    blink: blinkAt(globalT, 2.9, 0.2),
    scale,
    time: globalT,
    shadow: false,
  });

  // Transform into EXACT Tori puppet coordinates (378, 1304)!
  ctx.save();
  ctx.scale(scale, scale);
  ctx.translate(-378, -1304 - breath);

  if (wipeTear) {
    drawPuppetLeftGestureArm(ctx, 'wipe-tear', TORI_SKIN, TORI_PJ, TORI_PJ_TRIM, TORI_INK);
  }
  drawPuppetPhoneArm(ctx, {
    skin: TORI_SKIN,
    sleeve: TORI_PJ,
    sleeveTrim: TORI_PJ_TRIM,
    ink: TORI_INK,
    lowered: lowerPhone,
  });
  ctx.restore();

  ctx.restore();
}

// ── Beat 8: Parents Thought-Bubble Cameo — BOTH IN WARM FRONT VIEW! (ZERO road lane!) ──
function drawParentsThoughtSplit(ctx: CanvasRenderingContext2D, globalT: number) {
  // LEFT HALF: Cozy Break Room + Front-View MOM smiling warmly with her glowing phone!
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, W * 0.5, H);
  ctx.clip();

  const rmWall = ctx.createLinearGradient(0, 0, 0, H);
  rmWall.addColorStop(0, '#EEDDC4');
  rmWall.addColorStop(1, '#DCC3A2');
  ctx.fillStyle = rmWall;
  ctx.fillRect(0, 0, W * 0.5, H);
  // Warm wainscoting
  inkRect(ctx, -10, 412, W * 0.5 + 20, 320, '#C9A47B', 4.5);

  // Break-room window behind Mom: dusk blue sky + soft bushes + warm distant gas-station canopy glow (NO road!)
  inkRect(ctx, 260, 78, 328, 286, '#7C889C', 5.5, 8);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(268, 86, 312, 270, 4);
  ctx.clip();
  const nsky = ctx.createLinearGradient(0, 86, 0, 356);
  nsky.addColorStop(0, '#1B2D52');
  nsky.addColorStop(1, '#46618C');
  ctx.fillStyle = nsky;
  ctx.fillRect(268, 86, 312, 270);
  // Distant glowing gas canopy silhouette
  inkRect(ctx, 430, 198, 168, 34, '#F5B864', 3.5, 4);
  ctx.fillStyle = 'rgba(255, 212, 130, 0.25)';
  ctx.fillRect(436, 232, 152, 86);
  inkRect(ctx, 488, 232, 16, 124, '#9BA5B4', 3);
  // Lush rounded night bushes
  ctx.fillStyle = '#2B513E';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  for (const [bx, br] of [
    [300, 48],
    [378, 56],
    [454, 46],
    [544, 52],
  ] as const) {
    ctx.beginPath();
    ctx.arc(bx, 356, br, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  // Cute framed photo of Dad smiling on wall
  inkRect(ctx, 86, 146, 114, 138, '#7D4D32', 5, 6);
  inkRect(ctx, 98, 158, 90, 114, '#FFE9CF', 3.5, 3);
  ctx.fillStyle = '#B9474A';
  ctx.beginPath();
  ctx.arc(143, 272, 34, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#543A30';
  ctx.beginPath();
  ctx.arc(143, 200, 24, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#FBC5A0';
  ctx.beginPath();
  ctx.arc(143, 212, 18, 0, TAU);
  ctx.fill();

  // Warm overhead glow cone
  const cone = ctx.createRadialGradient(320, 80, 18, 320, 320, 400);
  cone.addColorStop(0, 'rgba(255, 228, 154, 0.48)');
  cone.addColorStop(1, 'rgba(255, 228, 154, 0)');
  ctx.fillStyle = cone;
  ctx.fillRect(0, 0, W * 0.5, H);

  // Real attached teal-polo Mom puppet (front view, smiling warmly at her glowing phone!)
  drawTealPoloMomPuppet(ctx, 316, 1136, {
    facing: 'front',
    expr: 'sweet',
    holdPhoneFront: true,
    blink: blinkAt(globalT, 3.6, 0.4),
    lookX: 4,
    headTiltDeg: Math.sin(globalT * 1.3) * 1.2,
    scale: 0.78,
    time: globalT,
  });

  // Cozy wood break-room table + ceramic mug in foreground
  inkRect(ctx, -10, 594, W * 0.5 + 20, 150, '#B57B4C', 5.5);
  inkRect(ctx, 112, 536, 56, 68, '#FFFDF7', 4.5, 10);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(110, 570, 14, Math.PI * 0.5, Math.PI * 1.5);
  ctx.stroke();
  ctx.restore();

  // RIGHT HALF: Parked Truck Cab Interior — FRONT VIEW DAD (NO hat, ONLY bushes & gas station — ZERO road!)
  ctx.save();
  ctx.beginPath();
  ctx.rect(W * 0.5, 0, W * 0.5, H);
  ctx.clip();

  // Cab interior wall framing rear window
  ctx.fillStyle = '#6E7785';
  ctx.fillRect(W * 0.5, 0, W * 0.5, H);
  inkRect(ctx, W * 0.5, 0, W * 0.5, 86, '#48505E', 5); // roof liner
  inkRect(ctx, W * 0.5 + 48, 22, 196, 38, '#5C6575', 4, 8); // left sun visor
  inkRect(ctx, W * 0.5 + 396, 22, 196, 38, '#5C6575', 4, 8); // right sun visor

  // Wide rear cab window showing night sky, stars, lush bushes, and warm glowing gas-station canopy (NO road!)
  inkRect(ctx, W * 0.5 + 44, 114, 552, 300, '#3C4350', 6, 18);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(W * 0.5 + 52, 122, 536, 284, 12);
  ctx.clip();
  const csky = ctx.createLinearGradient(0, 122, 0, 406);
  csky.addColorStop(0, '#101F3F');
  csky.addColorStop(1, '#314C7D');
  ctx.fillStyle = csky;
  ctx.fillRect(W * 0.5 + 52, 122, 536, 284);
  // Subtle twinkling night stars
  ctx.fillStyle = '#FFF5CC';
  for (const [sx, sy, sr] of [
    [102, 160, 2.5],
    [186, 146, 3],
    [296, 174, 2.5],
    [522, 152, 3],
  ] as const) {
    ctx.beginPath();
    ctx.arc(W * 0.5 + sx, sy, sr, 0, TAU);
    ctx.fill();
  }
  // Glowing amber gas-station canopy & fuel pump outside cab window
  inkRect(ctx, W * 0.5 + 330, 192, 270, 42, '#F7BE68', 4, 6);
  ctx.fillStyle = 'rgba(255, 212, 130, 0.28)';
  ctx.fillRect(W * 0.5 + 338, 234, 250, 112);
  inkRect(ctx, W * 0.5 + 412, 234, 20, 170, '#9FA8B8', 3.5);
  inkRect(ctx, W * 0.5 + 474, 286, 62, 108, '#C8D0DC', 4, 6);
  inkRect(ctx, W * 0.5 + 484, 300, 42, 28, '#9BD8F2', 3, 4);
  // Lush green night bushes & low wooden fence (ZERO asphalt, ZERO lane lines!)
  ctx.fillStyle = '#2B513E';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  for (const [bx, br] of [
    [90, 56],
    [180, 62],
    [268, 52],
    [354, 58],
    [560, 54],
  ] as const) {
    ctx.beginPath();
    ctx.arc(W * 0.5 + bx, 404, br, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  // Cushioned dark grey driver seat backrest & headrest directly behind Dad
  inkRect(ctx, W * 0.5 + 190, 290, 256, 360, '#4E5663', 5.5, 42);
  inkRect(ctx, W * 0.5 + 228, 240, 180, 88, '#464E5B', 5, 28);

  // Real front-view Plaid Dad Puppet smiling warmly at his phone (NO hat!) — eye-line matched to Mom!
  drawPlaidDadPuppet(ctx, W * 0.5 + 308, 1136, {
    facing: 'front',
    holdPhoneFront: true,
    expr: 'sweet',
    blink: blinkAt(globalT, 3.8, 0.9),
    lookX: -2,
    headTiltDeg: Math.sin(globalT * 1.4) * 1.3,
    scale: 0.78,
    time: globalT,
  });

  // Subtle dashboard curve + steering wheel arc at bottom foreground
  ctx.strokeStyle = '#262B36';
  ctx.lineWidth = 24;
  ctx.beginPath();
  ctx.arc(W * 0.5 + 308, 728, 138, Math.PI * 1.12, Math.PI * 1.88);
  ctx.stroke();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(W * 0.5 + 308, 728, 150, Math.PI * 1.12, Math.PI * 1.88);
  ctx.stroke();
  inkRect(ctx, W * 0.5 - 10, 616, W * 0.5 + 20, 130, '#363C48', 5.5);

  ctx.restore();

  // Crisp center divider line
  ctx.fillStyle = INK;
  ctx.fillRect(W * 0.5 - 5, 0, 10, H);
}

// ── Main Stage 2 Pure Vector + Rigged Puppet Renderer: Clip 3 August Call (107.01–127.52s) ──
export function renderAugCall(ctx: CanvasRenderingContext2D, globalT: number) {
  const local = Math.max(0, globalT - C3);
  const voiceAmp = sliceAudio.hasClip(2) ? sliceAudio.getVoiceAmplitudeAt(globalT) : -1;

  // Beat 1 (0.00–2.00s): "Then in August, Tori called me,"
  if (local < 2.0) {
    const bl = local;
    const p = easeOutCubic(bl / 2.0);
    ctx.save();
    applyFullCamera(ctx, 640, 356, 1.03 + p * 0.08);
    drawMomoBedroom(ctx, 0, W, true);
    drawMomoWithPhone(ctx, 560, 1114, 0.85, globalT, { expr: 'sweet', lookX: 8 });
    ctx.restore();
    drawSticker(ctx, 212, 126, 'AUGUST', springPop(bl - 0.08, 0.2), {
      bg: ACCENT_GOLD,
      fg: INK,
      rot: -0.05,
      fontSize: 30,
    });
    drawBubble(ctx, 1018, 156, ['INCOMING CALL', 'TORI'], springPop(bl - 0.24, 0.22), {
      bg: '#E8FFF5',
      fg: INK,
      border: ACCENT_TEAL,
      fontSize: 22,
      width: 244,
    });
    drawHudPill(ctx, 'AUGUST · TORI CALLS', ACCENT_TEAL);
  }
  // Beat 2 (2.00–5.05s): "crying so hard I barely understood her." — ZERO black gap slide-in!
  else if (local < 5.05) {
    const bl = local - 2.0;
    const slideT = easeOutCubic(clamp01(bl / 0.34));
    const dividerX = W - (W * 0.5) * slideT;
    const p = easeOutCubic(bl / 3.05);
    const sobMouth = 0.25 + Math.abs(Math.sin(globalT * 10)) * 0.45;

    // Left half stays 100% locked while matching warm wall fills behind right slide (ZERO black gap, ZERO shifting props!)
    if (dividerX > W * 0.5) {
      drawMomoBedroom(ctx, W * 0.5 - 2, dividerX - W * 0.5 + 6, false);
    }
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, Math.min(W * 0.5, dividerX) + 2, H);
    ctx.clip();
    applyHalfZoom(ctx, 0, W * 0.5, 1.02 + p * 0.04, 0);
    drawMomoBedroom(ctx, 0, W * 0.5, false);
    drawMomoWithPhone(ctx, 318, 1126, 0.84, globalT, { expr: 'worried', lookX: 10 });
    ctx.restore();

    // Right half slides cleanly in from right edge!
    ctx.save();
    ctx.translate(dividerX - W * 0.5, 0);
    ctx.beginPath();
    ctx.rect(W * 0.5, 0, W * 0.5, H);
    ctx.clip();
    applyHalfZoom(ctx, W * 0.5, W * 0.5, 1.02 + p * 0.04, 0);
    drawToriBedroom(ctx, W * 0.5, W * 0.5);
    drawToriWithPhone(ctx, W * 0.5 + 324, 1122, 0.84, globalT, {
      expr: 'worried',
      mouthOpen: sobMouth,
      wipeTear: true,
    });
    ctx.restore();

    ctx.fillStyle = INK;
    ctx.fillRect(dividerX - 6, 0, 12, H);
    if (slideT > 0.85) drawWobblySoundWaves(ctx, 796, 336, globalT);
    drawHudPill(ctx, 'AUGUST · SPLIT CALL', ACCENT_PINK);
  }
  // Beat 3 (5.05–7.55s) & Beat 4 (7.55–9.65s): Tori divorce secret & promise
  else if (local < 9.65) {
    const inBeat4 = local >= 7.55;
    const bl = inBeat4 ? local - 7.55 : local - 5.05;
    const toriMouth = computeSixTricksLipSync(true, globalT, voiceAmp, C3 + (inBeat4 ? 7.55 : 5.05));
    const push = (inBeat4 ? 1.1 : 1.05) + easeOutCubic(bl / 2.2) * 0.06;

    // Left half: Momo listening closely
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W * 0.5, H);
    ctx.clip();
    drawMomoBedroom(ctx, 0, W * 0.5, false);
    drawMomoWithPhone(ctx, 318, 1126, 0.84, globalT, { expr: 'worried', lookX: 10 });
    ctx.restore();

    // Right half: Tori crying (fresh coral PJ outfit, clean 2 hands!)
    ctx.save();
    ctx.beginPath();
    ctx.rect(W * 0.5, 0, W * 0.5, H);
    ctx.clip();
    applyHalfZoom(ctx, W * 0.5, W * 0.5, push, -16);
    drawToriBedroom(ctx, W * 0.5, W * 0.5);
    drawToriWithPhone(ctx, W * 0.5 + 324, 1122, 0.84, globalT, { expr: 'worried', mouthOpen: toriMouth });
    ctx.restore();

    ctx.fillStyle = INK;
    ctx.fillRect(W * 0.5 - 6, 0, 12, H);
    if (!inBeat4) {
      drawBubble(ctx, 962, 86, ['“My parents are', 'getting divorced.”'], springPop(bl - 0.06, 0.2), {
        bg: '#FFF0F3',
        fg: '#B91C1C',
        border: ACCENT_RED,
        fontSize: 22,
        width: 294,
      });
      drawHudPill(ctx, 'AUGUST · SECRET', ACCENT_RED);
    } else {
      drawBubble(ctx, 960, 86, ['“You can’t tell anyone.', 'PROMISE?”'], springPop(bl - 0.08, 0.2), {
        bg: '#FFFFFF',
        fg: INK,
        border: ACCENT_TEAL,
        fontSize: 21,
        width: 326,
      });
      drawHudPill(ctx, 'AUGUST · PROMISE?', ACCENT_TEAL);
    }
  }
  // Beat 5 (9.65–10.70s), Beat 6 (10.70–11.65s), Beat 7 (11.65–13.45s): Momo promises, meant it, unsure
  else if (local < 13.45) {
    const inBeat6 = local >= 10.7 && local < 11.65;
    const inBeat7 = local >= 11.65;
    const bl = inBeat7 ? local - 11.65 : inBeat6 ? local - 10.7 : local - 9.65;
    const momoMouth = !inBeat6 && !inBeat7 ? computeSixTricksLipSync(true, globalT, voiceAmp, C3 + 9.65) : 0;
    const tilt = inBeat7 ? 1.8 * easeOutCubic(bl / 0.35) : 0;

    ctx.save();
    applyFullCamera(ctx, 640, 352, inBeat6 ? 1.14 : 1.06 + easeOutCubic(bl / 1.2) * 0.05, tilt);
    drawMomoBedroom(ctx, 0, W, true);
    drawMomoWithPhone(ctx, 594, 1126, 0.86, globalT, {
      expr: inBeat7 ? 'worried' : 'sweet',
      mouthOpen: momoMouth,
      lookX: inBeat7 ? -4 : 6,
      lookY: inBeat7 ? -6 : 0,
      tilt: inBeat6 ? 2.5 : 1.2,
      leftGesture: inBeat7 ? null : 'heart',
    });
    ctx.restore();

    if (inBeat7) {
      for (let i = 0; i < 3; i++) {
        const qp = springPop(bl - 0.12 - i * 0.18, 0.18);
        if (qp <= 0.02) continue;
        ctx.save();
        ctx.translate(918 + i * 74, 212 + Math.sin(globalT * 6 + i * 1.4) * 8);
        ctx.scale(qp, qp);
        ctx.font = '900 58px "Bricolage Grotesque", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 10;
        ctx.strokeText('?', 0, 0);
        ctx.fillStyle = ACCENT_GOLD;
        ctx.fillText('?', 0, 0);
        ctx.restore();
      }
      drawHudPill(ctx, 'WHAT DO YOU SAY?', ACCENT_PINK);
    } else if (inBeat6) {
      drawHeart(ctx, 932, 232 + Math.sin(bl * 6) * 4, springPop(bl - 0.06, 0.2) * 1.15, ACCENT_GOLD);
      drawHudPill(ctx, 'I MEANT IT', ACCENT_GOLD);
    } else {
      drawBubble(ctx, 948, 224, ['“I promise.”'], springPop(bl - 0.05, 0.18), {
        bg: '#FFF9E2',
        fg: INK,
        border: '#D97706',
        fontSize: 28,
        width: 228,
      });
      drawHudPill(ctx, 'AUGUST · PROMISE', ACCENT_GOLD);
    }
  }
  // Beat 8 (13.45–16.45s): "My parents missed each other so much." — FRONT VIEW Mom & Dad thought bubble!
  else if (local < 16.45) {
    const bl = local - 13.45;
    const pop = springPop(bl, 0.28);
    ctx.fillStyle = '#3B2B4B';
    ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.translate(W * 0.5, H * 0.5);
    ctx.scale(0.92 + pop * 0.08, 0.92 + pop * 0.08);
    ctx.beginPath();
    ctx.roundRect(-590, -304, 1180, 608, 56);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 10;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();
    ctx.clip();
    ctx.translate(-W * 0.5, -H * 0.5);
    drawParentsThoughtSplit(ctx, globalT);
    ctx.restore();

    drawHeart(ctx, W * 0.5, 134 + Math.sin(globalT * 4) * 5, springPop(bl - 0.22, 0.22) * 1.25, ACCENT_PINK);
    drawHudPill(ctx, 'MOM & DAD', ACCENT_PINK);
  }
  // Beat 9 (16.45–17.60s): "So I tried,"
  else if (local < 17.6) {
    const bl = local - 16.45;
    ctx.save();
    applyFullCamera(ctx, 640, 344, 1.1 + (bl / 1.15) * 0.08);
    drawMomoBedroom(ctx, 0, W, true);
    drawMomoWithPhone(ctx, 594, 1126, 0.86, globalT, { expr: 'sweet', lookX: 6, lookY: -4 });
    ctx.restore();
    drawLightbulb(ctx, 932, 198, springPop(bl - 0.14, 0.2));
    drawHudPill(ctx, 'SO I TRIED...', ACCENT_GOLD);
  }
  // Beat 10 (17.60–19.65s): "“At least you’ll get two Christmases.”"
  else if (local < 19.65) {
    const bl = local - 17.6;
    const cracked = local >= 19.2;
    const shake = getShake(local, 19.2, 10, 0.24);
    const momoMouth = computeSixTricksLipSync(!cracked, globalT, voiceAmp, C3 + 17.6);

    ctx.save();
    applyFullCamera(ctx, 640, 356, 1.02 + (bl / 2.05) * 0.04, 0, shake.x, shake.y);

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W * 0.5, H);
    ctx.clip();
    drawMomoBedroom(ctx, 0, W * 0.5, false);
    drawMomoWithPhone(ctx, 326, 1124, 0.84, globalT, {
      expr: 'sweet',
      mouthOpen: momoMouth,
      lookX: 10,
      leftGesture: 'shrug',
    });
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.rect(W * 0.5, 0, W * 0.5, H);
    ctx.clip();
    drawToriBedroom(ctx, W * 0.5, W * 0.5);
    drawToriWithPhone(ctx, W * 0.5 + 324, 1122, 0.84, globalT, { expr: 'shock' });
    ctx.restore();

    ctx.fillStyle = INK;
    ctx.fillRect(W * 0.5 - 6, 0, 12, H);
    ctx.restore();

    drawBubble(ctx, 326, 98, ['“At least you’ll get', 'two Christmases.”'], springPop(bl - 0.06, 0.2), {
      bg: '#FFF8DC',
      fg: INK,
      border: '#D97706',
      fontSize: 21,
      width: 298,
    });
    const tp = springPop(bl - 0.24, 0.22);
    drawTinyTree(ctx, 94, 594, tp, cracked);
    drawTinyTree(ctx, 182, 594, tp, cracked);
    drawHudPill(ctx, 'TWO CHRISTMASES', cracked ? ACCENT_RED : ACCENT_GOLD);
  }
  // Beat 11 (19.65–20.51s): "She hung up on me."
  else {
    const bl = local - 19.65;
    const fade = easeOutCubic(clamp01(bl / 0.72));
    const shake = getShake(local, 19.65, 9, 0.2);

    ctx.save();
    applyFullCamera(ctx, 640, 356, 1.04 + fade * 0.05, 0, shake.x, shake.y);

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W * 0.5, H);
    ctx.clip();
    drawMomoBedroom(ctx, 0, W * 0.5, false);
    drawMomoWithPhone(ctx, 326, 1124, 0.84, globalT, { expr: 'shock', lookX: 10 });
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.rect(W * 0.5, 0, W * 0.5, H);
    ctx.clip();
    drawToriBedroom(ctx, W * 0.5, W * 0.5);
    drawToriWithPhone(ctx, W * 0.5 + 324, 1122, 0.84, globalT, { expr: 'worried', lowerPhone: true });
    ctx.fillStyle = `rgba(18, 12, 24, ${(fade * 0.56).toFixed(3)})`;
    ctx.fillRect(W * 0.5, 0, W * 0.5, H);
    ctx.restore();

    ctx.fillStyle = INK;
    ctx.fillRect(W * 0.5 - 6, 0, 12, H);
    ctx.restore();

    drawSticker(ctx, 960, 148, 'CALL ENDED', springPop(bl - 0.05, 0.16), {
      bg: ACCENT_RED,
      fg: '#FFFFFF',
      rot: 0.05,
      fontSize: 32,
      border: '#FFFFFF',
    });
    drawHudPill(ctx, 'CALL ENDED', ACCENT_RED);
  }
}
