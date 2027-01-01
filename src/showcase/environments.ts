import { INK } from './castRig';
import { drawBackground } from '../video/backgrounds';
import {
  circle,
  drawBrickWall,
  drawCloud,
  drawDetailedSedan,
  drawDetailedTree,
  drawGlossWindow,
  drawPottedPlant,
  drawSubwayTileWall,
  drawSunbeam,
  ENV_H,
  ENV_W,
  line,
  rRect,
} from './envHelpers';
import {
  drawArtClassroomRef,
  drawFrontStepsRef,
  drawMomoBedroomNight,
  drawPastelKitchenRef,
  drawPrincipalsOfficeRef,
  drawStaffParkingLotRef,
} from './envScenesRef';

export { ENV_W, ENV_H };

// ── 09. DAD'S SEMI-TRUCK CAB (Vibrant Sunset Highway!) ───────────────────────
function drawTruckCab(ctx: CanvasRenderingContext2D, t: number) {
  const sky = ctx.createLinearGradient(0, 0, 0, 430);
  sky.addColorStop(0, '#3C276D');
  sky.addColorStop(0.5, '#D4669E');
  sky.addColorStop(1, '#FFC478');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, ENV_W, 430);

  circle(ctx, 320, 290, 58, '#FFF09E', true, 3.4);
  drawCloud(ctx, 180, 126, 0.92, '#F7BED4', 0.9);
  drawCloud(ctx, 880, 108, 0.78, '#FFD6C4', 0.88);

  ctx.fillStyle = '#382B54';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(0, 360);
  ctx.quadraticCurveTo(280, 290, 580, 340);
  ctx.quadraticCurveTo(920, 280, 1280, 340);
  ctx.lineTo(1280, 390);
  ctx.lineTo(0, 390);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  rRect(ctx, 0, 362, ENV_W, 88, 0, '#44465C', true, 3.2);
  ctx.fillStyle = '#FFE478';
  for (let i = 0; i < 6; i++) {
    ctx.fillRect(((i * 220 + t * 24) % 1340) - 60, 402, 74, 7);
  }

  rRect(ctx, 730, 206, 368, 34, 8, '#FFFFFF', true, 3.8);
  rRect(ctx, 730, 224, 368, 16, 0, '#FF4D6D', true, 3.0);
  rRect(ctx, 774, 240, 22, 134, 2, '#E8EEF5', true, 3.2);
  rRect(ctx, 1030, 240, 22, 134, 2, '#E8EEF5', true, 3.2);
  drawSunbeam(ctx, 750, 240, 1080, 240, 1140, 378, 700, 378, '255,244,180', 0.25);
  for (const px of [846, 946]) {
    rRect(ctx, px, 298, 42, 72, 6, '#FF6B8A', true, 3.2);
    rRect(ctx, px + 7, 308, 28, 20, 3, '#FFF5C4', true, 2.2);
  }

  ctx.fillStyle = '#252936';
  ctx.fillRect(0, 0, 96, ENV_H);
  ctx.fillRect(ENV_W - 96, 0, ENV_W, ENV_H);
  ctx.fillRect(0, 0, ENV_W, 56);
  rRect(ctx, 628, 48, 24, 390, 0, '#252936', true, 3.8);
  line(ctx, 180, 412, 410, 340, '#161820', 7);
  line(ctx, 720, 412, 950, 340, '#161820', 7);

  line(ctx, 640, 56, 640, 134, '#E8EEF2', 3);
  ctx.fillStyle = '#48C78E';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(640, 128);
  ctx.lineTo(614, 180);
  ctx.lineTo(666, 180);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  rRect(ctx, 0, 412, ENV_W, 308, 0, '#3C4254', true, 4.0);
  rRect(ctx, 96, 444, 442, 118, 22, '#242836', true, 4.0);
  for (const gx of [200, 316, 432]) {
    circle(ctx, gx, 502, 40, '#161922', true, 3.8);
    circle(ctx, gx, 502, 33, '#22283A', true, 2.0);
    line(ctx, gx, 502, gx + 18, 482, '#FF5C77', 4.0);
    circle(ctx, gx, 502, 6, '#FFE066', true, 1.8);
  }
  for (let i = 0; i < 6; i++) {
    rRect(ctx, 678 + i * 32, 466, 20, 16, 4, i % 2 === 0 ? '#4ADEDE' : '#FF85A1', true, 2.2);
  }
  rRect(ctx, 564, 344, 78, 124, 12, '#1B1E28', true, 3.8);
  rRect(ctx, 572, 354, 62, 104, 6, '#92D8FF', true, 2.2);
  circle(ctx, 603, 396, 16, '#FFD2B8', true, 2.0);
  rRect(ctx, 926, 366, 46, 54, 8, '#FFE169', true, 3.4);
  rRect(ctx, 922, 358, 54, 12, 4, '#2B2F3A', true, 2.8);

  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 34;
  ctx.beginPath();
  ctx.arc(316, 622, 152, Math.PI * 1.05, Math.PI * 1.95);
  ctx.stroke();
  ctx.strokeStyle = '#2B303E';
  ctx.lineWidth = 24;
  ctx.beginPath();
  ctx.arc(316, 622, 152, Math.PI * 1.05, Math.PI * 1.95);
  ctx.stroke();
  ctx.restore();
}

// ── 10. TORI'S BEDROOM FLOOR (Rich Mint & Blush Girlie Sanctuary!) ───────────
function drawToriBedroom(ctx: CanvasRenderingContext2D) {
  const wg = ctx.createLinearGradient(0, 0, 0, 490);
  wg.addColorStop(0, '#B2EBE2');
  wg.addColorStop(1, '#E6FBF7');
  ctx.fillStyle = wg;
  ctx.fillRect(0, 0, ENV_W, 488);

  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  for (let wx = 0; wx < ENV_W; wx += 74) {
    ctx.fillRect(wx, 0, 32, 488);
  }
  ctx.restore();

  rRect(ctx, 0, 366, ENV_W, 122, 0, '#FFFFFF', true, 3.6);
  for (let px = 28; px < ENV_W - 40; px += 128) {
    rRect(ctx, px, 384, 102, 86, 4, undefined, true, 2.4);
  }
  rRect(ctx, 0, 356, ENV_W, 14, 0, '#FFF6F8', true, 3.2);

  rRect(ctx, 0, 488, ENV_W, 232, 0, '#F5DBE4', true, 4.0);
  for (let fy = 526; fy < ENV_H; fy += 42) {
    line(ctx, 0, fy, ENV_W, fy, 'rgba(130, 72, 92, 0.22)', 2.2);
  }

  rRect(ctx, 160, 526, 960, 160, 46, '#FF9EC2', true, 4.2);
  rRect(ctx, 192, 546, 896, 120, 34, '#FFF3F7', true, 3.0);
  ctx.save();
  ctx.strokeStyle = 'rgba(255,142,184,0.38)';
  ctx.lineWidth = 3;
  for (let rx = 250; rx < 1030; rx += 92) {
    ctx.beginPath();
    ctx.moveTo(rx, 558);
    ctx.lineTo(rx + 42, 606);
    ctx.lineTo(rx, 654);
    ctx.lineTo(rx - 42, 606);
    ctx.closePath();
    ctx.stroke();
  }
  ctx.restore();

  drawGlossWindow(ctx, 104, 82, 268, 250, '#72CFFF', '#DFF5FF', '#FFFFFF', false);
  drawSunbeam(ctx, 108, 86, 368, 86, 560, 720, 80, 720, '255,244,186', 0.24);
  rRect(ctx, 74, 68, 56, 294, 18, '#FF88B4', true, 4.0);
  rRect(ctx, 346, 68, 56, 294, 18, '#FF88B4', true, 4.0);
  line(ctx, 96, 84, 96, 346, '#E05A8E', 3.0);
  line(ctx, 378, 84, 378, 346, '#E05A8E', 3.0);
  rRect(ctx, 56, 58, 364, 16, 8, '#FFD84D', true, 3.6);
  circle(ctx, 56, 66, 12, '#FFE88A', true, 3.2);
  circle(ctx, 420, 66, 12, '#FFE88A', true, 3.2);

  rRect(ctx, 466, 98, 138, 176, 8, '#FFFFFF', true, 4.0);
  rRect(ctx, 478, 110, 114, 132, 4, '#FFA8C5', true, 2.8);
  circle(ctx, 535, 178, 28, '#FFE47A', true, 2.6);
  rRect(ctx, 478, 196, 114, 46, 0, '#6BC4FF', true, 2.2);

  rRect(ctx, 636, 116, 124, 152, 8, '#FFFFFF', true, 4.0);
  rRect(ctx, 648, 128, 100, 112, 4, '#EDE2FA', true, 2.8);
  rRect(ctx, 678, 156, 40, 64, 8, '#8DE8B2', true, 2.8);
  line(ctx, 702, 136, 696, 158, '#FF7AA8', 5);
  circle(ctx, 688, 208, 4.5, '#3B2328', false);
  circle(ctx, 702, 206, 4.5, '#3B2328', false);
  circle(ctx, 710, 211, 4.5, '#3B2328', false);

  rRect(ctx, 846, 154, 344, 18, 6, '#FFD84D', true, 3.6);
  rRect(ctx, 868, 100, 18, 54, 3, '#FF7AA8', true, 2.6);
  rRect(ctx, 888, 110, 16, 44, 3, '#88C8F0', true, 2.6);
  rRect(ctx, 906, 94, 18, 60, 3, '#B898F0', true, 2.6);
  drawPottedPlant(ctx, 1120, 154, 0.72, '#FF9EC2');

  rRect(ctx, 842, 290, 412, 128, 22, '#3BA89E', true, 4.2);
  rRect(ctx, 830, 376, 434, 154, 24, '#FFF9F4', true, 4.2);
  rRect(ctx, 830, 442, 434, 88, 18, '#FFE169', true, 4.0);
  rRect(ctx, 830, 432, 434, 22, 10, '#FF8FB8', true, 3.6);
  rRect(ctx, 858, 346, 164, 62, 26, '#FFFFFF', true, 3.6);
  rRect(ctx, 1044, 346, 164, 62, 26, '#FFD4E6', true, 3.6);
  circle(ctx, 1018, 358, 18, '#D9A072', true, 3.0);
  circle(ctx, 1006, 342, 7, '#D9A072', true, 2.6);
  circle(ctx, 1030, 342, 7, '#D9A072', true, 2.6);
  circle(ctx, 1018, 362, 7, '#FFF2E0', false);
  circle(ctx, 1012, 355, 2.2, INK, false);
  circle(ctx, 1024, 355, 2.2, INK, false);

  drawPottedPlant(ctx, 130, 514, 0.96, '#FFE066');
  rRect(ctx, 294, 488, 124, 72, 30, '#FF8E82', true, 3.8);
  rRect(ctx, 738, 494, 118, 66, 28, '#FFE066', true, 3.8);

  rRect(ctx, 502, 516, 78, 92, 10, '#FF5C42', true, 3.8);
  rRect(ctx, 502, 516, 78, 18, 4, '#FFE066', true, 3.0);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 16px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('CHIPS', 541, 570);
  rRect(ctx, 598, 528, 76, 86, 10, '#22BDB0', true, 3.8);
  rRect(ctx, 598, 528, 76, 16, 4, '#B5F5E6', true, 3.0);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 14px sans-serif';
  ctx.fillText('SOUR', 636, 578);
  [
    [556, 618],
    [578, 624],
    [616, 622],
    [592, 614],
  ].forEach(([cx, cy]) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((cx % 5) * 0.3);
    ctx.fillStyle = '#FFD84D';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.ellipse(0, 0, 9, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });
}

// ── 14. SCHOOL BATHROOM STALLS (Real Subway Tile + Hardware + Green Flats!) ─
function drawSchoolBathroomStalls(ctx: CanvasRenderingContext2D) {
  drawSubwayTileWall(ctx, 0, 0, ENV_W, 504, '#9FC9C2', ['#D8F4F0', '#CCEFE9', '#E2F8F5', '#C6EBE5'], 68, 28);
  rRect(ctx, 0, 314, ENV_W, 18, 0, '#4AC2B8', true, 2.8);

  rRect(ctx, 0, 504, ENV_W, 216, 0, '#EEF5F5', true, 4.0);
  const rows = 5;
  const cols = 12;
  for (let r = 0; r < rows; r++) {
    const y0 = 504 + (r / rows) * 216;
    const y1 = 504 + ((r + 1) / rows) * 216;
    for (let c = 0; c < cols; c++) {
      const spread0 = 0.72 + (r / rows) * 0.56;
      const spread1 = 0.72 + ((r + 1) / rows) * 0.56;
      const x0L = 640 + ((c / cols) - 0.5) * ENV_W * spread0;
      const x0R = 640 + (((c + 1) / cols) - 0.5) * ENV_W * spread0;
      const x1R = 640 + (((c + 1) / cols) - 0.5) * ENV_W * spread1;
      const x1L = 640 + ((c / cols) - 0.5) * ENV_W * spread1;
      if ((r + c) % 2 === 0) {
        ctx.fillStyle = '#CFE4E6';
        ctx.beginPath();
        ctx.moveTo(x0L, y0);
        ctx.lineTo(x0R, y0);
        ctx.lineTo(x1R, y1);
        ctx.lineTo(x1L, y1);
        ctx.closePath();
        ctx.fill();
      }
      ctx.strokeStyle = 'rgba(17,17,17,0.16)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x0L, y0);
      ctx.lineTo(x0R, y0);
      ctx.lineTo(x1R, y1);
      ctx.lineTo(x1L, y1);
      ctx.closePath();
      ctx.stroke();
    }
  }

  rRect(ctx, 390, 22, 500, 28, 8, '#FFFFFF', true, 3.6);
  drawSunbeam(ctx, 410, 50, 870, 50, 1080, 504, 200, 504, '230,255,252', 0.24);

  const stallX = [120, 464, 808];
  for (let i = 0; i < stallX.length; i++) {
    const sx = stallX[i];
    rRect(ctx, sx, 134, 290, 370, 0, '#4E6B80', true, 3.4);
    rRect(ctx, sx + 122, 434, 46, 70, 10, '#DDE8ED', true, 2.4);
    rRect(ctx, sx - 16, 122, 24, 430, 3, '#3E7796', true, 3.8);
    rRect(ctx, sx + 282, 122, 24, 430, 3, '#3E7796', true, 3.8);
    rRect(ctx, sx - 18, 114, 326, 14, 4, '#2F5E78', true, 3.4);

    rRect(ctx, sx + 10, 132, 270, 328, 6, '#7EC4E0', true, 4.0);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(sx + 12, 134, 266, 324, 4);
    ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.beginPath();
    ctx.moveTo(sx + 30, 132);
    ctx.lineTo(sx + 110, 132);
    ctx.lineTo(sx + 20, 460);
    ctx.lineTo(sx - 60, 460);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    rRect(ctx, sx + 6, 192, 14, 32, 2, '#E2E8F0', true, 2.2);
    rRect(ctx, sx + 6, 366, 14, 32, 2, '#E2E8F0', true, 2.2);
    rRect(ctx, sx + 234, 286, 32, 18, 4, '#E8EEF5', true, 2.6);
    circle(ctx, sx + 244, 295, 4.5, '#7A8699', true, 1.6);
    circle(ctx, sx + 145, 192, 6, '#CBD5E1', true, 2.0);
    ctx.fillStyle = 'rgba(17,17,17,0.22)';
    ctx.fillRect(sx + 10, 460, 270, 14);

    if (i === 1) {
      ctx.fillStyle = 'rgba(17,17,17,0.26)';
      ctx.beginPath();
      ctx.ellipse(sx + 145, 524, 72, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      rRect(ctx, sx + 110, 456, 26, 46, 4, '#F3C7AE', true, 3.0);
      rRect(ctx, sx + 154, 456, 26, 46, 4, '#F3C7AE', true, 3.0);
      rRect(ctx, sx + 102, 492, 40, 32, 12, '#30B86B', true, 3.6);
      rRect(ctx, sx + 148, 492, 40, 32, 12, '#30B86B', true, 3.6);
      circle(ctx, sx + 122, 498, 5, '#A7F0C4', true, 1.6);
      circle(ctx, sx + 168, 498, 5, '#A7F0C4', true, 1.6);
    }
  }
}

// ── 16. INSIDE MS. COLE'S SEDAN (Scrolling Neighborhood & Red LOCK!) ────────
function drawCarInterior(ctx: CanvasRenderingContext2D, t: number) {
  const sky = ctx.createLinearGradient(0, 0, 0, 360);
  sky.addColorStop(0, '#5CB8FF');
  sky.addColorStop(1, '#E0F5FF');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, ENV_W, 380);
  drawCloud(ctx, 220, 88, 0.85);
  drawCloud(ctx, 840, 104, 0.78);

  const scroll = (t * 95) % 420;
  const houseCols = ['#FFD4E0', '#FFF0B8', '#C8F2E4', '#D8D4FA'];
  const roofCols = ['#FF6B8A', '#F59E42', '#3BA89E', '#7B68C8'];
  for (let i = -1; i < 4; i++) {
    const hx = i * 420 - scroll + 210;
    drawDetailedTree(ctx, hx - 70, 388, 0.85, '#3DB57A', '#7FE3A8', '#258758');
    const cIdx = (i + 4) % houseCols.length;
    rRect(ctx, hx, 208, 148, 174, 4, houseCols[cIdx], true, 3.6);
    ctx.fillStyle = roofCols[cIdx];
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.moveTo(hx - 14, 212);
    ctx.lineTo(hx + 74, 152);
    ctx.lineTo(hx + 162, 212);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    drawGlossWindow(ctx, hx + 24, 240, 44, 48, '#7AD2FF', '#E2F6FF', '#FFFFFF');
    rRect(ctx, hx + 86, 286, 40, 96, 3, '#FF8FB8', true, 2.8);
  }

  const signX = (((ENV_W - ((t * 145) % 1600)) + 1600) % 1600) - 160;
  rRect(ctx, signX, 176, 12, 204, 3, '#6C7380', true, 3.2);
  rRect(ctx, signX - 64, 146, 140, 42, 6, '#28965A', true, 3.6);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 18px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('MAPLE ST', signX + 6, 174);

  ctx.fillStyle = '#2B303E';
  ctx.fillRect(0, 0, ENV_W, 66);
  ctx.fillRect(0, 0, 84, ENV_H);
  ctx.fillRect(ENV_W - 84, 0, 84, ENV_H);
  rRect(ctx, 560, 62, 28, 350, 0, '#232632', true, 3.8);

  line(ctx, 640, 66, 640, 122, '#1A1C24', 7);
  rRect(ctx, 536, 116, 208, 54, 12, '#222630', true, 3.8);
  rRect(ctx, 548, 126, 184, 36, 6, '#84C6E0', true, 2.4);

  rRect(ctx, 134, 312, 294, 268, 40, '#4F5A72', true, 4.0);
  rRect(ctx, 176, 274, 210, 56, 22, '#4F5A72', true, 3.8);
  rRect(ctx, 842, 312, 294, 268, 40, '#4F5A72', true, 4.0);
  rRect(ctx, 884, 274, 210, 56, 22, '#4F5A72', true, 3.8);

  rRect(ctx, 0, 384, ENV_W, 336, 0, '#363C4C', true, 4.0);
  rRect(ctx, 1084, 412, 92, 34, 8, '#E03E52', true, 3.4);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('LOCKED', 1130, 434);

  rRect(ctx, 502, 432, 276, 98, 12, '#1E222D', true, 3.8);
  rRect(ctx, 524, 452, 232, 38, 6, '#62D2E8', true, 2.4);
  ctx.fillStyle = '#1E222D';
  ctx.font = '800 15px monospace';
  ctx.fillText('98.5 FM · SUNSET', 640, 476);
}

// ── 17. CEDAR ROAD DRIVE-THROUGH (Real Brick + Striped Awning + Sunset!) ─────
function drawDriveThrough(ctx: CanvasRenderingContext2D, t: number) {
  const sky = ctx.createLinearGradient(0, 0, 0, 400);
  sky.addColorStop(0, '#3B256B');
  sky.addColorStop(0.55, '#D46EA2');
  sky.addColorStop(1, '#FFC07A');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, ENV_W, 400);
  drawCloud(ctx, 180, 90, 0.9, '#F5B8D2', 0.9);
  drawCloud(ctx, 980, 118, 0.85, '#FFD4C0', 0.88);

  rRect(ctx, 0, 400, ENV_W, 320, 0, '#4E5066', true, 3.8);
  ctx.fillStyle = 'rgba(255,224,102,0.55)';
  for (const ax of [340, 910]) {
    ctx.beginPath();
    ctx.moveTo(ax, 468);
    ctx.lineTo(ax + 44, 444);
    ctx.lineTo(ax + 44, 492);
    ctx.closePath();
    ctx.fill();
  }

  drawBrickWall(
    ctx,
    72,
    176,
    404,
    228,
    '#E8DCD0',
    ['#FFF4E6', '#F5E4D0', '#FAECE0', '#EDE0CE'],
    40,
    18,
    true
  );
  rRect(ctx, 56, 146, 436, 42, 8, '#FF5C82', true, 4.0);
  for (let sx = 72; sx < 476; sx += 44) {
    rRect(ctx, sx, 148, 22, 38, 0, '#FFFFFF', false);
  }
  drawGlossWindow(ctx, 134, 224, 152, 110, '#FFE48A', '#FFB86B', '#FFFFFF', true);
  rRect(ctx, 150, 82, 240, 56, 12, '#FFE066', true, 4.0);
  ctx.fillStyle = '#E03E52';
  ctx.font = '900 22px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('CEDAR DINER', 270, 118);

  rRect(ctx, 558, 206, 224, 188, 12, '#252936', true, 4.0);
  rRect(ctx, 574, 222, 192, 156, 6, '#FFF2AC', true, 2.8);
  ctx.fillStyle = '#E03E52';
  ctx.font = '900 18px sans-serif';
  ctx.fillText('DRIVE-THRU', 670, 254);
  ctx.fillStyle = INK;
  ctx.font = '800 15px sans-serif';
  ctx.fillText('FRIES · $2.99', 670, 294);
  ctx.fillText('BURGER · $5.49', 670, 326);
  ctx.fillText('SHAKE · $3.99', 670, 358);

  for (const bx of [526, 804]) rRect(ctx, bx, 344, 24, 78, 10, '#FFD84D', true, 3.6);

  const glint = 0.5 + 0.5 * Math.sin(t * 4.5);
  drawDetailedSedan(ctx, 180, 564, '#28406E', 0.94, false, true, glint);
  drawDetailedSedan(ctx, 636, 568, '#1F9B9D', 1.04, false, false);
  drawDetailedSedan(ctx, 1084, 564, '#28406E', 0.94, true, true, 1 - glint);
}

// ── 18. KEY STORY INSERTS & IDENTITY BOARD (Polished Pastel Scrapbook!) ─────
function drawInsertsBoard(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = '#F2E8FC';
  ctx.fillRect(0, 0, ENV_W, ENV_H);
  ctx.fillStyle = 'rgba(216, 178, 244, 0.35)';
  for (let py = 24; py < ENV_H; py += 44) {
    for (let px = 24; px < ENV_W; px += 44) {
      ctx.beginPath();
      ctx.arc(px + ((py / 44) % 2) * 22, py, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  rRect(ctx, 56, 54, 276, 286, 16, '#FFFFFF', true, 4.0);
  rRect(ctx, 144, 38, 100, 26, 4, '#FF8FB8', true, 2.4);
  ctx.save();
  ctx.translate(194, 186);
  circle(ctx, 0, 0, 78, '#D2F2FA', true, 3.6);
  ctx.fillStyle = '#5BA8C9';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.6;
  ctx.beginPath();
  ctx.ellipse(0, 12, 42, 44, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFAD4D';
  ctx.beginPath();
  ctx.moveTo(-10, 6);
  ctx.lineTo(10, 6);
  ctx.lineTo(0, 22);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 4.0;
  ctx.beginPath();
  ctx.arc(-18, -6, 14, 0, Math.PI * 2);
  ctx.arc(18, -6, 14, 0, Math.PI * 2);
  ctx.moveTo(-4, -6);
  ctx.lineTo(4, -6);
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = INK;
  ctx.font = '800 17px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('“Birdie” Avatar', 194, 308);

  rRect(ctx, 372, 54, 536, 286, 16, '#322C46', true, 4.0);
  rRect(ctx, 396, 76, 488, 242, 10, '#DFF0FC', true, 3.0);
  ctx.save();
  for (let rx = 430; rx < 860; rx += 46) {
    line(ctx, rx, 94, rx - 10, 124, '#78B8E8', 2.6);
    line(ctx, rx + 20, 146, rx + 10, 174, '#78B8E8', 2.6);
  }
  ctx.fillStyle = '#FF6B98';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.6;
  ctx.beginPath();
  ctx.arc(640, 178, 96, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  line(ctx, 640, 178, 640, 272, INK, 4.5);
  for (const fx of [596, 684]) {
    ctx.fillStyle = '#F28044';
    ctx.beginPath();
    ctx.ellipse(fx, 250, 24, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(fx, 212, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(fx - 18, 198);
    ctx.lineTo(fx - 22, 174);
    ctx.lineTo(fx - 4, 190);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(fx + 18, 198);
    ctx.lineTo(fx + 22, 174);
    ctx.lineTo(fx + 4, 190);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    circle(ctx, fx - 7, 212, 2.5, INK, false);
    circle(ctx, fx + 7, 212, 2.5, INK, false);
  }
  ctx.restore();
  ctx.fillStyle = INK;
  ctx.font = '800 15px sans-serif';
  ctx.fillText('Lock Screen & Sketchbook · Two Foxes, One Umbrella', 640, 304);

  rRect(ctx, 948, 54, 276, 286, 16, '#FFFFFF', true, 4.0);
  rRect(ctx, 968, 76, 236, 38, 6, '#E03E52', true, 2.8);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 14px monospace';
  ctx.fillText('IDENTITY MISMATCH', 1086, 100);
  rRect(ctx, 976, 134, 98, 122, 8, '#EDE4F8', true, 2.8);
  ctx.fillStyle = '#5B5E68';
  ctx.font = '800 12px sans-serif';
  ctx.fillText('REAL', 1025, 278);
  ctx.fillText('LAURA COLE', 1025, 296);
  rRect(ctx, 1096, 134, 98, 122, 8, '#FFE0DC', true, 2.8);
  ctx.fillStyle = '#D62828';
  ctx.fillText('JENNA', 1145, 278);
  ctx.fillText('BROOKS', 1145, 296);

  rRect(ctx, 190, 390, 900, 270, 12, '#FFE97F', true, 4.2);
  rRect(ctx, 594, 372, 96, 34, 4, '#FF9EC2', true, 2.6);
  ctx.fillStyle = '#D63876';
  ctx.font = '900 20px sans-serif';
  ctx.fillText('MOMO’S GIRL GUIDE RULE', 640, 456);
  ctx.fillStyle = INK;
  ctx.font = '700 28px sans-serif';
  ctx.fillText('Anyone who says “don’t tell your mom”', 640, 520);
  ctx.fillText('is not keeping you safe. Tell her anyway,', 640, 560);
  ctx.fillText('even if you have to start with the worst part.', 640, 600);
}

// ── Main Environment Router ──────────────────────────────────────────────────
export function drawEnvironment(
  ctx: CanvasRenderingContext2D,
  envId: string,
  timeSec = 0
) {
  ctx.save();
  ctx.clearRect(0, 0, ENV_W, ENV_H);
  switch (envId) {
    // 6 reference-matched ultra-detailed bold-outline environments!
    case 'env-parking-lot-afternoon':
      drawStaffParkingLotRef(ctx, false, timeSec);
      break;
    case 'env-parking-lot-dusk':
      drawStaffParkingLotRef(ctx, true, timeSec);
      break;
    case 'env-art-classroom-day':
      drawArtClassroomRef(ctx, false);
      break;
    case 'env-art-classroom-after':
      drawArtClassroomRef(ctx, true);
      break;
    case 'env-kitchen-night':
      drawPastelKitchenRef(ctx, 'night');
      break;
    case 'env-kitchen-friday':
      drawPastelKitchenRef(ctx, 'friday');
      break;
    case 'env-front-steps-day':
      drawFrontStepsRef(ctx);
      break;
    case 'env-principals-office':
      drawPrincipalsOfficeRef(ctx);
      break;

    // Momo's EXACT 6 Calm Tricks bedroom — IDENTICAL layout & furniture day AND night!
    case 'env-bedroom-desk-summer':
      drawBackground(ctx, 'bedroom-desk', timeSec);
      break;
    case 'env-bedroom-night':
      drawMomoBedroomNight(ctx, timeSec);
      break;

    // Kept beloved 6 Calm Tricks rooms (library & home bathroom)
    case 'env-bathroom-floor':
      drawBackground(ctx, 'bathroom-vanity', timeSec);
      ctx.save();
      ctx.fillStyle = 'rgba(36, 48, 84, 0.24)';
      ctx.fillRect(0, 0, ENV_W, ENV_H);
      ctx.restore();
      break;
    case 'env-library-saturday':
      drawBackground(ctx, 'library', timeSec);
      break;

    // Remaining richly painted custom scenes
    case 'env-truck-cab-sunset':
      drawTruckCab(ctx, timeSec);
      break;
    case 'env-tori-bedroom-floor':
      drawToriBedroom(ctx);
      break;
    case 'env-school-bathroom-stalls':
      drawSchoolBathroomStalls(ctx);
      break;
    case 'env-car-interior-moving':
      drawCarInterior(ctx, timeSec);
      break;
    case 'env-drivethrough-dusk':
      drawDriveThrough(ctx, timeSec);
      break;
    case 'env-sketchbook-inserts':
      drawInsertsBoard(ctx);
      break;
    default:
      drawStaffParkingLotRef(ctx, false, timeSec);
  }
  ctx.restore();
}
