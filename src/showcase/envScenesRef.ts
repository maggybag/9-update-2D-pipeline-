import { INK } from './castRig';
import { drawBackground } from '../video/backgrounds';
import {
  circle,
  drawBrickPoly,
  drawBushCluster,
  drawChainLinkFence,
  drawCloud,
  drawDetailedSedan,
  drawDetailedTree,
  drawFlowerBed,
  drawGlossWindow,
  drawGridTileWall,
  drawPottedPlant,
  drawSchoolBus,
  drawSunbeam,
  drawSuv,
  drawTrailingIvy,
  ENV_H,
  ENV_W,
  line,
  poly,
  rRect,
} from './envHelpers';

// ── 06. MOMO'S BEDROOM AT NIGHT (EXACT SAME ROOM AS DAYTIME!) ────────────────
export function drawMomoBedroomNight(ctx: CanvasRenderingContext2D, timeSec: number) {
  // 1) Draw the EXACT same beloved 6 Calm Tricks daytime bedroom first!
  drawBackground(ctx, 'bedroom-desk', timeSec);

  // 2) Replace ONLY the sky outside the exact window (470, 122, 340, 214, r=24) with starry midnight + crescent moon!
  const wx = 470;
  const wy = 122;
  const ww = 340;
  const wh = 214;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(wx, wy, ww, wh, 24);
  ctx.clip();
  const nightSky = ctx.createLinearGradient(0, wy, 0, wy + wh);
  nightSky.addColorStop(0, '#1B1D47');
  nightSky.addColorStop(0.55, '#2E346E');
  nightSky.addColorStop(1, '#514A8A');
  ctx.fillStyle = nightSky;
  ctx.fillRect(wx, wy, ww, wh);
  // Twinkling stars
  const stars = [
    [515, 152, 2.5], [568, 168, 1.8], [608, 144, 2.6], [662, 160, 1.9],
    [728, 146, 2.2], [774, 172, 2.4], [540, 206, 1.6], [696, 198, 2.0],
    [756, 216, 1.8], [500, 190, 2.0],
  ];
  stars.forEach(([sx, sy, sr], idx) => {
    const twinkle = 0.55 + 0.45 * Math.sin(timeSec * 3.0 + idx * 1.3);
    ctx.fillStyle = `rgba(255, 250, 210, ${twinkle})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  });
  // Soft glowing crescent moon
  const mg = ctx.createRadialGradient(738, 170, 6, 738, 170, 52);
  mg.addColorStop(0, 'rgba(255, 246, 186, 0.48)');
  mg.addColorStop(1, 'rgba(255, 246, 186, 0)');
  ctx.fillStyle = mg;
  ctx.beginPath();
  ctx.arc(738, 170, 52, 0, Math.PI * 2);
  ctx.fill();
  circle(ctx, 738, 170, 20, '#FFF5C4', false);
  circle(ctx, 747, 164, 17, '#262A5E', false);
  // Night silhouette skyline & treetops
  ctx.fillStyle = '#202448';
  for (let i = 0; i < 6; i++) {
    const bx = wx + i * (ww / 5.5);
    const bh = 62 + ((i * 29) % 58);
    ctx.fillRect(bx, wy + wh - bh, ww / 5.2, bh);
  }
  ctx.fillStyle = '#171C3B';
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.arc(wx + i * (ww / 6), wy + wh - 18, 36 + (i % 2) * 14, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Re-stroke exact window frame & sill vase so they pop cleanly
  rRect(ctx, wx, wy, ww, wh, 24, undefined, true, 12);
  ctx.save();
  ctx.strokeStyle = '#CFCBE8';
  ctx.lineWidth = 8;
  ctx.strokeRect(wx + 4, wy + 4, ww - 8, wh - 8);
  ctx.restore();
  rRect(ctx, wx, wy, ww, wh, 24, undefined, true, 3.6);
  rRect(ctx, wx + ww / 2 - 4, wy + 4, 8, wh - 8, 0, '#D8D4ED', true, 2.4);
  rRect(ctx, wx + ww * 0.18, wy + wh - 40, 22, 32, 9, '#DCD6EA', true, 2.2);
  circle(ctx, wx + ww * 0.18 + 11, wy + wh - 50, 10, '#8A6AB8', true, 2.2);

  // 3) Cool indigo moonlight wash over the EXACT same room furniture & lavender walls
  ctx.save();
  ctx.fillStyle = 'rgba(26, 22, 68, 0.42)';
  ctx.fillRect(0, 0, ENV_W, ENV_H);
  ctx.restore();

  // 4) Soft moonlight shaft angled gently onto the bed & rainbow rug
  drawSunbeam(ctx, wx + 4, wy + 6, wx + ww - 4, wy + 6, 1040, 720, 400, 720, '168, 198, 255', 0.16);

  // 5) Cozy glowing floor lamp pool & warm lampshade highlight
  const lampGlow = ctx.createRadialGradient(354, 278, 10, 354, 278, 220);
  lampGlow.addColorStop(0, 'rgba(255, 224, 132, 0.56)');
  lampGlow.addColorStop(0.55, 'rgba(255, 204, 118, 0.22)');
  lampGlow.addColorStop(1, 'rgba(255, 204, 118, 0)');
  ctx.fillStyle = lampGlow;
  ctx.beginPath();
  ctx.arc(354, 278, 220, 0, Math.PI * 2);
  ctx.fill();
  poly(
    ctx,
    [
      [318, 224],
      [390, 224],
      [410, 314],
      [298, 314],
    ],
    '#FFE19C',
    true,
    3.2
  );

  // 6) Re-illuminate the EXACT same fairy string lights with glowing warm halos!
  const bulbs = ['#FFE78A', '#FFB5CE', '#B8F2E6', '#FFD9B3', '#D6C2FF'];
  for (let i = 0; i < 16; i++) {
    const t = i / 15;
    const bx = 40 + t * 1200;
    const by = 66 + Math.sin(t * Math.PI * 2) * 32 + 10;
    const bg = ctx.createRadialGradient(bx, by, 2, bx, by, 30);
    bg.addColorStop(0, 'rgba(255, 232, 160, 0.58)');
    bg.addColorStop(1, 'rgba(255, 232, 160, 0)');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(bx, by, 30, 0, Math.PI * 2);
    ctx.fill();
    circle(ctx, bx, by, 9.5, bulbs[i % bulbs.length], true, 2.2);
  }

  // 7) Subtle glowing smartphone resting on the bed for Dad's late call cue!
  ctx.save();
  ctx.translate(604, 488);
  ctx.rotate(-0.18);
  const pg = ctx.createRadialGradient(0, 0, 4, 0, 0, 46);
  pg.addColorStop(0, 'rgba(130, 212, 255, 0.55)');
  pg.addColorStop(1, 'rgba(130, 212, 255, 0)');
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.arc(0, 0, 46, 0, Math.PI * 2);
  ctx.fill();
  rRect(ctx, -18, -12, 36, 22, 5, '#1B1E28', true, 2.6);
  rRect(ctx, -14, -9, 28, 16, 3, '#A2E0FF', true, 1.4);
  ctx.restore();
}

// ── 01 & 02. SCHOOL STAFF PARKING LOT & CURB (Refs 5 & 2!) ──────────────────
export function drawStaffParkingLotRef(ctx: CanvasRenderingContext2D, dusk: boolean, t: number) {
  // Bright blue sky (or vivid purple-pink-amber dusk!)
  const sky = ctx.createLinearGradient(0, 0, 0, 380);
  if (dusk) {
    sky.addColorStop(0, '#302364');
    sky.addColorStop(0.5, '#A85DA0');
    sky.addColorStop(1, '#FFBC85');
  } else {
    sky.addColorStop(0, '#6BC3F5');
    sky.addColorStop(0.65, '#B4E4FA');
    sky.addColorStop(1, '#E6F7FF');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, ENV_W, ENV_H);

  // Subtle city skyline silhouette on horizon (Ref 5)
  ctx.fillStyle = dusk ? '#544675' : '#96BCCE';
  [
    [350, 240, 56, 120],
    [414, 218, 42, 142],
    [462, 252, 62, 108],
    [532, 234, 48, 126],
  ].forEach(([bx, by, bw, bh]) => ctx.fillRect(bx, by, bw, bh));

  // Crisp fluffy white clouds (Ref 5)
  drawCloud(ctx, 130 + ((t * 4) % 1400) - 80, 92, 1.15, dusk ? '#DBA4C6' : '#FFFFFF', dusk ? 0.85 : 1);
  drawCloud(ctx, 640 + ((t * 3) % 1400) - 180, 76, 0.82, dusk ? '#E6B8C8' : '#FFFFFF', dusk ? 0.82 : 1);

  // Background trees behind chain-link fence
  drawDetailedTree(ctx, 66, 360, 0.96, dusk ? '#2B6154' : '#58B665', dusk ? '#488A78' : '#8DE082', dusk ? '#1D443D' : '#3A8E4A');
  drawDetailedTree(ctx, 212, 370, 0.72, dusk ? '#2B6154' : '#64BE6E', dusk ? '#488A78' : '#96E48A', dusk ? '#1D443D' : '#3A8E4A');
  drawDetailedTree(ctx, 710, 355, 0.82, dusk ? '#2B6154' : '#58B665', dusk ? '#488A78' : '#8DE082', dusk ? '#1D443D' : '#3A8E4A');

  // Chain-link perimeter fence
  drawChainLinkFence(ctx, 0, 278, 760, 88, 16);

  // Grassy strip behind lot
  rRect(ctx, 0, 358, ENV_W, 38, 0, dusk ? '#326A58' : '#8AD26C', true, 3.2);

  // Asphalt parking lot / pickup lane
  const roadG = ctx.createLinearGradient(0, 380, 0, ENV_H);
  roadG.addColorStop(0, dusk ? '#4A4E62' : '#73767D');
  roadG.addColorStop(1, dusk ? '#323548' : '#5B5E66');
  ctx.fillStyle = roadG;
  ctx.fillRect(0, 380, ENV_W, ENV_H - 380);

  // Crisp angled parking lines (Ref 5) or curved yellow curb sidewalk (Ref 2 dusk!)
  if (dusk) {
    // Sweeping concrete sidewalk + bright yellow curb on right
    poly(
      ctx,
      [
        [520, 380],
        [1280, 380],
        [1280, 720],
        [680, 720],
        [540, 560],
        [610, 480],
      ],
      dusk ? '#B4A9BC' : '#DFDDD8',
      true,
      3.8
    );
    poly(
      ctx,
      [
        [502, 380],
        [520, 380],
        [610, 480],
        [540, 560],
        [680, 720],
        [650, 720],
        [516, 562],
        [584, 480],
      ],
      '#F2C94C',
      true,
      3.8
    );
    // Sidewalk joints
    for (const jy of [440, 510, 590, 668]) {
      line(ctx, 560, jy, 1280, jy - 22, 'rgba(17,17,17,0.22)', 2.4);
    }
    // White crosswalk bar & directional lane arrows
    poly(ctx, [[120, 536], [496, 536], [478, 558], [94, 558]], '#F4F4F4', true, 2.4);
    poly(ctx, [[220, 616], [244, 616], [230, 668], [202, 668]], '#F4F4F4', false);
    poly(ctx, [[188, 618], [236, 588], [276, 618]], '#F4F4F4', false);
    // Yellow School Bus pulling out down the lane!
    drawSchoolBus(ctx, 290, 404, 0.96);
  } else {
    // Crisp white parking stall lines (Ref 5!)
    [
      [[90, 556], [430, 540]],
      [[100, 614], [470, 590]],
      [[816, 554], [1166, 546]],
      [[842, 622], [1226, 608]],
      [[340, 456], [560, 452]],
    ].forEach(([[x1, y1], [x2, y2]]) => {
      line(ctx, x1, y1, x2, y2, '#FFFFFF', 10);
      line(ctx, x1, y1, x2, y2, 'rgba(17,17,17,0.18)', 2);
    });
    // Iconic Yellow School Bus tucked in back-left
    drawSchoolBus(ctx, 238, 356, 0.84);
  }

  // ── PERSPECTIVE RED-BRICK "HIGH SCHOOL" BUILDING (Refs 2 & 5!) ─────────────
  const bShades = dusk
    ? ['#8F5258', '#7D464C', '#9C5C62', '#733F45']
    : ['#C8795E', '#BD6D52', '#D4866B', '#B26349'];
  const bMortar = dusk ? '#4E2C32' : '#E2C9BD';
  drawBrickPoly(
    ctx,
    [
      [756, 128],
      [1280, 12],
      [1280, 444],
      [756, 408],
    ],
    bMortar,
    bShades,
    40,
    18
  );
  // Cream stone roofline cornice
  poly(
    ctx,
    [
      [744, 114],
      [1280, -4],
      [1280, 26],
      [744, 134],
    ],
    dusk ? '#B8A8AC' : '#E6DCC8',
    true,
    4.0
  );
  // Middle horizontal stone belt course
  poly(
    ctx,
    [
      [756, 264],
      [1280, 198],
      [1280, 214],
      [756, 276],
    ],
    dusk ? '#B0A0A4' : '#DDD2BE',
    true,
    3.2
  );

  // Upper & lower framed multi-pane windows along perspective wing
  const winGlow = dusk ? ['#FFE294', '#F5A65B'] : ['#9AD5EC', '#DFF4FF'];
  // Left bay upper & lower
  drawGlossWindow(ctx, 782, 166, 94, 78, winGlow[0], winGlow[1], '#E6E2DC', dusk);
  drawGlossWindow(ctx, 782, 294, 94, 78, winGlow[0], winGlow[1], '#E6E2DC', dusk);
  // Right bay huge center window above entrance
  drawGlossWindow(ctx, 944, 64, 152, 118, winGlow[0], winGlow[1], '#E6E2DC', dusk);
  drawGlossWindow(ctx, 1144, 52, 116, 122, winGlow[0], winGlow[1], '#E6E2DC', dusk);
  drawGlossWindow(ctx, 1144, 240, 116, 134, winGlow[0], winGlow[1], '#E6E2DC', dusk);

  // Entrance concrete canopy + "HIGH SCHOOL" plaque + glass double doors!
  rRect(ctx, 910, 198, 206, 46, 4, '#EFECE6', true, 3.8);
  ctx.fillStyle = INK;
  ctx.font = '900 22px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('HIGH SCHOOL', 1013, 230);
  // Thick concrete overhang & pillars
  rRect(ctx, 896, 244, 234, 18, 3, '#CFCBC4', true, 3.6);
  rRect(ctx, 898, 262, 22, 158, 0, '#D8D4CD', true, 3.6);
  rRect(ctx, 1106, 262, 22, 158, 0, '#D8D4CD', true, 3.6);
  // Double glass entrance doors with chrome push-bars
  rRect(ctx, 924, 268, 178, 152, 2, '#6A7A86', true, 3.6);
  drawGlossWindow(ctx, 936, 282, 72, 112, dusk ? '#FFE394' : '#B8DEEE', dusk ? '#F2A052' : '#EBF7FF', '#CBD2D8', dusk);
  drawGlossWindow(ctx, 1018, 282, 72, 112, dusk ? '#FFE394' : '#B8DEEE', dusk ? '#F2A052' : '#EBF7FF', '#CBD2D8', dusk);
  rRect(ctx, 944, 344, 54, 7, 2, '#E8EEF2', true, 2.0);
  rRect(ctx, 1026, 344, 54, 7, 2, '#E8EEF2', true, 2.0);

  // Cute bushes tucked neatly along brick building base
  drawBushCluster(ctx, 726, 422, 174, 48, false, dusk);
  drawBushCluster(ctx, 1128, 444, 156, 56, false, dusk);

  // Parked cars / hero vehicles!
  if (dusk) {
    // Tall streetlamp casting warm golden pool over curb
    rRect(ctx, 738, 124, 14, 304, 4, '#2E3440', true, 3.4);
    rRect(ctx, 718, 114, 54, 22, 8, '#FFF2A8', true, 3.4);
    drawSunbeam(ctx, 722, 136, 768, 136, 896, 442, 600, 442, '255,232,148', 0.34);
    // Police cruiser pulled tightly against the yellow curb
    const glint = 0.5 + 0.5 * Math.sin(t * 4.5);
    drawDetailedSedan(ctx, 844, 592, '#28406E', 1.24, false, true, glint);
  } else {
    // Ref 5's vibrant realistic lineup of parked staff cars!
    drawDetailedSedan(ctx, 512, 434, '#E0C04E', 0.58, false);
    drawDetailedSedan(ctx, 792, 442, '#4A7EB8', 0.64, true);
    drawSuv(ctx, 412, 496, '#4B5E6E', 0.92, false);
    drawSuv(ctx, 902, 492, '#C2CCD2', 0.88, true);
    // Hero foreground sedans: dusty-rose sedan left + Ms. Cole's dark teal sedan right!
    drawDetailedSedan(ctx, 214, 536, '#D8A29C', 1.06, false);
    drawDetailedSedan(ctx, 1020, 564, '#1F9B9D', 1.08, true);

    // Foreground corner grass beds + open split chain-link gates (Ref 5!)
    poly(ctx, [[0, 626], [190, 636], [234, 720], [0, 720]], '#98CE70', true, 3.6);
    poly(ctx, [[1056, 626], [1280, 616], [1280, 720], [1002, 720]], '#98CE70', true, 3.6);
    drawBushCluster(ctx, -8, 720, 146, 70, false, false);
    drawBushCluster(ctx, 1148, 720, 146, 66, false, false);
    drawChainLinkFence(ctx, -6, 516, 128, 174, 15);
    drawChainLinkFence(ctx, 1152, 516, 134, 174, 15);

    // Crisp iconic STAFF PARKING ONLY sign (Ref 5!)
    rRect(ctx, 1054, 498, 14, 214, 3, '#8D95A2', true, 3.4);
    rRect(ctx, 974, 356, 154, 152, 16, '#F4F5F7', true, 4.2);
    rRect(ctx, 986, 368, 130, 128, 10, undefined, true, 2.4);
    ctx.fillStyle = INK;
    ctx.font = '900 22px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('STAFF', 1051, 408);
    ctx.fillText('PARKING', 1051, 439);
    ctx.fillText('ONLY', 1051, 470);
  }
}

// ── 03 & 04. ART CLASSROOM (Exact match to Ref 3!) ─────────────────────────
export function drawArtClassroomRef(ctx: CanvasRenderingContext2D, afterHours: boolean) {
  // Warm cream ceiling & perspective walls
  ctx.fillStyle = '#FFF9E8';
  ctx.fillRect(0, 0, ENV_W, ENV_H);
  // Perspective left wall panel
  poly(
    ctx,
    [
      [0, 0],
      [288, 110],
      [288, 520],
      [0, 620],
    ],
    '#F5EBCA',
    true,
    3.6
  );
  // Ceiling fluorescent light panels
  poly(ctx, [[390, 0], [560, 0], [520, 62], [360, 62]], '#FFFFFF', true, 3.4);
  poly(ctx, [[890, 0], [1070, 0], [1120, 64], [930, 64]], '#FFFFFF', true, 3.4);
  // Warm wood-toned floor
  poly(
    ctx,
    [
      [0, 520],
      [288, 496],
      [1280, 496],
      [1280, 720],
      [0, 720],
    ],
    '#F2DFC6',
    true,
    3.6
  );

  // Huge sunlit multi-pane left window overlooking trees & low school wing (Ref 3)
  poly(
    ctx,
    [
      [0, 74],
      [268, 146],
      [268, 366],
      [0, 398],
    ],
    '#D5C3B0',
    true,
    3.8
  );
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 88);
  ctx.lineTo(254, 156);
  ctx.lineTo(254, 354);
  ctx.lineTo(0, 384);
  ctx.closePath();
  ctx.clip();
  const winSky = ctx.createLinearGradient(0, 88, 0, 384);
  if (afterHours) {
    winSky.addColorStop(0, '#FFA882');
    winSky.addColorStop(1, '#FFE6A8');
  } else {
    winSky.addColorStop(0, '#B2E4FA');
    winSky.addColorStop(1, '#EEFAFF');
  }
  ctx.fillStyle = winSky;
  ctx.fillRect(0, 84, 260, 310);
  // Outside school wing & lush trees
  rRect(ctx, 4, 270, 250, 72, 0, '#EFE6D2', true, 2.4);
  drawDetailedTree(ctx, 64, 360, 0.72, '#69B86D', '#A4DF88', '#448C4A');
  drawDetailedTree(ctx, 200, 354, 0.78, '#73C276', '#B2E694', '#448C4A');
  // Window mullions
  line(ctx, 130, 88, 130, 386, '#C8BAAC', 9);
  line(ctx, 0, 236, 258, 256, '#C8BAAC', 9);
  line(ctx, 130, 88, 130, 386, INK, 2.4);
  line(ctx, 0, 236, 258, 256, INK, 2.4);
  if (afterHours) {
    for (let by = 110; by < 340; by += 26) {
      line(ctx, 0, by, 256, by + 18, '#EBDAC6', 10);
      line(ctx, 0, by, 256, by + 18, INK, 1.8);
    }
  }
  ctx.restore();
  // Gray-blue window counter cabinet crammed with paint cups & jars
  poly(
    ctx,
    [
      [0, 396],
      [276, 376],
      [276, 514],
      [0, 560],
    ],
    '#A4B2BE',
    true,
    3.6
  );
  [
    [18, 366, '#E87A5D'],
    [76, 354, '#88C87A'],
    [142, 346, '#F29AB2'],
  ].forEach(([jx, jy, jc]) => {
    rRect(ctx, jx as number, jy as number, 34, 44, 5, jc as string, true, 2.6);
    line(ctx, (jx as number) + 8, jy as number, (jx as number) + 4, (jy as number) - 24, '#6E4832', 4);
    line(ctx, (jx as number) + 22, jy as number, (jx as number) + 28, (jy as number) - 28, '#6E4832', 4);
  });

  // Cute hanging string of student drawings across upper left (Ref 3)
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(0, 118);
  ctx.quadraticCurveTo(220, 134, 466, 20);
  ctx.stroke();
  const artCols = ['#FFD8E4', '#C8F2DC', '#FFF0B8', '#D4E4FF', '#E8D8FF'];
  for (let i = 0; i < 6; i++) {
    const px = 40 + i * 68;
    const py = 104 - i * 16;
    rRect(ctx, px, py, 44, 54, 4, artCols[i % artCols.length], true, 2.4);
  }
  ctx.restore();

  // Iconic "A R T ♥" colorful pennant banner across back wall (Ref 3!)
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(520, 96);
  ctx.quadraticCurveTo(790, 146, 1020, 74);
  ctx.stroke();
  [
    [762, 108, '#FF8AA8', 'A'],
    [826, 104, '#FFE066', 'R'],
    [890, 94, '#7CD8B8', 'T'],
    [954, 78, '#FF78A8', '♥'],
  ].forEach(([bx, by, col, ch]) => {
    poly(
      ctx,
      [
        [(bx as number) - 24, by as number],
        [(bx as number) + 24, by as number],
        [(bx as number) + 22, (by as number) + 46],
        [bx as number, (by as number) + 60],
        [(bx as number) - 22, (by as number) + 46],
      ],
      col as string,
      true,
      3.0
    );
    ctx.fillStyle = INK;
    ctx.font = '900 26px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(ch as string, bx as number, (by as number) + 34);
  });
  ctx.restore();

  // Color wheel poster & vibrant art poster (upper right, Ref 3!)
  rRect(ctx, 1026, 100, 142, 152, 6, '#FFFFFF', true, 3.4);
  const wheelCols = ['#FF5C5C', '#FF9F43', '#FFE066', '#4CC96C', '#45AAF2', '#8868E8', '#E868C8', '#FF6B8A'];
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = wheelCols[i];
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(1097, 174);
    ctx.arc(1097, 174, 52, (i * Math.PI) / 4, ((i + 1) * Math.PI) / 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  circle(ctx, 1097, 174, 18, '#FFFFFF', true, 2.4);
  circle(ctx, 1091, 171, 2.2, INK, false);
  circle(ctx, 1103, 171, 2.2, INK, false);

  rRect(ctx, 1192, 92, 88, 142, 6, '#FFD2E0', true, 3.4);
  rRect(ctx, 1204, 104, 68, 22, 3, '#FFFFFF', false);
  ctx.fillStyle = '#E03E72';
  ctx.font = '900 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('POSTER', 1238, 120);

  // Back wall corkboard with rainbow painting!
  rRect(ctx, 492, 198, 240, 140, 8, '#D2A679', true, 3.6);
  rRect(ctx, 506, 212, 212, 112, 4, '#E6C29C', true, 2.2);
  rRect(ctx, 520, 226, 68, 84, 3, '#FFFDF7', true, 2.2);
  // Mini rainbow arc
  ['#FF6B8A', '#FFE066', '#6FD89E', '#72C2FF'].forEach((rc, i) => {
    ctx.save();
    ctx.strokeStyle = rc;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(554, 286, 26 - i * 5, Math.PI, 0);
    ctx.stroke();
    ctx.restore();
  });

  // Two wide wood cubby shelving units crammed with rainbow paper, clay & bins (Ref 3!)
  const drawShelfUnit = (sx: number, sy: number, sw: number, sh: number) => {
    rRect(ctx, sx, sy, sw, sh, 8, '#C89262', true, 3.8);
    rRect(ctx, sx + 12, sy + 12, sw - 24, sh - 24, 4, '#8A5C38', true, 2.4);
    const cols = 3;
    const rows = 3;
    const cw = (sw - 24) / cols;
    const ch = (sh - 24) / rows;
    const paperCols = ['#FF6B8A', '#FFD84D', '#6AD0A0', '#70B8F5', '#C298F0', '#FFA866'];
    const binCols = ['#FF7F9E', '#62C4C4', '#A894E8', '#FFE066'];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const bx = sx + 12 + c * cw + 4;
        const by = sy + 12 + r * ch + 4;
        if (r === 2) {
          rRect(ctx, bx + 4, by + ch * 0.25, cw - 16, ch * 0.62, 6, binCols[(r + c) % binCols.length], true, 2.6);
          rRect(ctx, bx + cw * 0.34, by + ch * 0.44, cw * 0.32, 8, 3, '#FFFFFF', true, 1.8);
        } else {
          for (let s = 0; s < 4; s++) {
            rRect(
              ctx,
              bx + 6,
              by + ch - 20 - s * 10,
              cw - 20,
              9,
              2,
              paperCols[(r * 3 + c + s) % paperCols.length],
              true,
              1.6
            );
          }
        }
      }
      if (r > 0) rRect(ctx, sx + 8, sy + 12 + r * ch - 4, sw - 16, 10, 2, '#D8A270', true, 2.4);
    }
    // Clay sculptures & jars on top shelf
    circle(ctx, sx + 120, sy - 22, 22, '#B69478', true, 2.8);
    circle(ctx, sx + 120, sy - 50, 14, '#C8A88A', true, 2.8);
    rRect(ctx, sx + 22, sy - 52, 40, 52, 6, '#90D0E8', true, 2.8);
  };
  drawShelfUnit(748, 286, 260, 240);
  drawShelfUnit(1028, 286, 244, 240);

  // Cute framed sunset hill & daisy print between shelf and color wheel
  rRect(ctx, 902, 166, 86, 104, 4, '#FFFFFF', true, 3.0);
  rRect(ctx, 910, 174, 70, 88, 2, '#D8F2FF', true, 1.8);
  circle(ctx, 945, 206, 14, '#FFE066', true, 2.0);
  poly(ctx, [[910, 262], [910, 234], [945, 224], [980, 238], [980, 262]], '#74C882', true, 1.8);

  // Wooden Easel with blooming meadow & daisy painting
  line(ctx, 412, 228, 356, 616, '#9C6A42', 14);
  line(ctx, 466, 228, 526, 616, '#9C6A42', 14);
  line(ctx, 438, 232, 438, 608, '#7A4E2C', 11);
  rRect(ctx, 376, 250, 134, 174, 4, '#D9A06C', true, 3.6);
  rRect(ctx, 386, 260, 114, 154, 2, '#EAF8FF', true, 2.6);
  circle(ctx, 468, 290, 18, '#FFE066', true, 2.0);
  poly(ctx, [[386, 414], [386, 360], [442, 344], [500, 366], [500, 414]], '#72C982', true, 2.2);
  // Pretty painted daisies & tulips
  line(ctx, 422, 386, 422, 326, '#3B8A49', 3.4);
  circle(ctx, 422, 320, 13, '#FFA6C8', true, 2.0);
  circle(ctx, 422, 320, 5.5, '#FFE066', true, 1.4);
  line(ctx, 464, 392, 464, 346, '#3B8A49', 3.4);
  circle(ctx, 464, 342, 11, '#FFFFFF', true, 2.0);
  circle(ctx, 464, 342, 4.5, '#FFE066', true, 1.4);

  // Two angled foreground work tables packed with art supplies & colorful stools (Ref 3!)
  // Left table
  poly(ctx, [[0, 488], [430, 482], [450, 560], [0, 610]], '#E8BC8A', true, 4.0);
  poly(ctx, [[0, 610], [450, 560], [450, 580], [0, 632]], '#C99866', true, 3.6);
  rRect(ctx, 380, 578, 22, 142, 2, '#5C6672', true, 3.4);
  // Paint bottles & brush jar
  [
    [16, 444, '#4CC96C'],
    [60, 448, '#FF5C82'],
    [104, 444, '#FFE066'],
    [148, 456, '#A86EE8'],
  ].forEach(([px, py, pc]) => {
    rRect(ctx, px as number, py as number, 34, 62, 10, pc as string, true, 3.0);
    rRect(ctx, (px as number) + 8, (py as number) - 10, 18, 12, 3, '#FFFFFF', true, 2.2);
  });
  rRect(ctx, 204, 458, 52, 62, 8, '#D8F0FA', true, 3.0);
  line(ctx, 214, 462, 202, 412, '#7D4E32', 5);
  line(ctx, 228, 462, 226, 404, '#7D4E32', 5);
  line(ctx, 242, 462, 258, 416, '#7D4E32', 5);
  rRect(ctx, 296, 486, 86, 48, 6, '#FFFFFF', true, 2.6);
  // Spilled paint puddle!
  circle(ctx, 134, 540, 14, '#FF6B8A', false);
  circle(ctx, 166, 546, 12, '#6AD0A0', false);
  // Round stools (left)
  for (const [sx, sy, sc] of [[24, 650, '#F5BC42'], [190, 666, '#E87AA2'], [372, 624, '#5CC4BE']] as [number, number, string][]) {
    rRect(ctx, sx - 8, sy + 20, 14, 66, 4, '#5C6672', true, 3.0);
    rRect(ctx, sx + 74, sy + 20, 14, 66, 4, '#5C6672', true, 3.0);
    ctx.fillStyle = sc;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.ellipse(sx + 40, sy, 52, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Right table
  poly(ctx, [[752, 520], [1280, 484], [1280, 616], [768, 616]], '#E8BC8A', true, 4.0);
  poly(ctx, [[768, 616], [1280, 616], [1280, 636], [768, 636]], '#C99866', true, 3.6);
  rRect(ctx, 788, 636, 22, 84, 2, '#5C6672', true, 3.4);
  // Watercolor palettes & brush cup
  [
    [820, 520],
    [906, 558],
  ].forEach(([wx, wy]) => {
    rRect(ctx, wx, wy, 92, 42, 6, '#FFFFFF', true, 2.8);
    ['#FF5C5C', '#FFE066', '#4CC96C', '#45AAF2', '#B272E8'].forEach((pc, i) => {
      circle(ctx, wx + 16 + i * 15, wy + 20, 5.5, pc, true, 1.4);
    });
  });
  rRect(ctx, 1020, 468, 48, 64, 8, '#FFE4EE', true, 3.0);
  rRect(ctx, 1094, 486, 52, 56, 8, '#C8F0FA', true, 3.0);
  // Round stools (right)
  for (const [sx, sy, sc] of [[730, 668, '#F27278'], [884, 686, '#7EC868'], [1096, 686, '#6286C8']] as [number, number, string][]) {
    ctx.fillStyle = sc;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.ellipse(sx + 40, sy, 54, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // After-hours golden slanted beams & closed-door suspense lighting!
  if (afterHours) {
    drawSunbeam(ctx, 0, 110, 260, 180, 1180, 720, 420, 720, '255, 198, 112', 0.30);
    ctx.save();
    ctx.fillStyle = 'rgba(255, 156, 98, 0.16)';
    ctx.fillRect(0, 0, ENV_W, ENV_H);
    ctx.restore();
  }
}

// ── 07 & 08. COZY MINT & BLUSH PASTEL KITCHEN (Exact match to Ref 4!) ────────
export function drawPastelKitchenRef(ctx: CanvasRenderingContext2D, mode: 'night' | 'friday') {
  // Cream upper walls
  ctx.fillStyle = '#FFF9E8';
  ctx.fillRect(0, 0, ENV_W, ENV_H);
  // Pink-and-white ceramic grid tile backsplash!
  drawGridTileWall(ctx, 0, 250, ENV_W, 250, '#E8C8D4', '#FFFFFF', '#FFF2F6', 42);
  // Warm honey wood plank floor
  rRect(ctx, 0, 500, ENV_W, 220, 0, '#D49A6E', true, 3.8);
  for (let fy = 542; fy < ENV_H; fy += 44) {
    line(ctx, 0, fy, ENV_W, fy, 'rgba(92,50,24,0.22)', 2.4);
  }
  // Woven cream & pastel striped runner rug
  poly(
    ctx,
    [
      [428, 524],
      [964, 524],
      [1050, 706],
      [500, 706],
    ],
    '#FFF6EB',
    true,
    3.6
  );
  poly(ctx, [[452, 558], [978, 558], [992, 586], [464, 586]], '#A6DFC6', false);
  poly(ctx, [[474, 616], [1006, 616], [1018, 642], [484, 642]], '#FFC2D6', false);
  poly(ctx, [[490, 668], [1030, 668], [1040, 686], [498, 686]], '#FFE084', false);

  // Far-back mint & pink shaker cabinet (left of shelves)
  rRect(ctx, 594, 42, 168, 222, 6, '#A6DFC6', true, 3.8);
  rRect(ctx, 610, 58, 62, 188, 4, '#FFC2D6', true, 2.8);
  rRect(ctx, 684, 58, 62, 188, 4, '#FFC2D6', true, 2.8);

  // Big left upper mint-and-pink cabinet over counter
  rRect(ctx, -4, -4, 348, 266, 4, '#A6DFC6', true, 4.0);
  rRect(ctx, 18, 12, 130, 234, 4, '#FFC2D6', true, 3.2);
  rRect(ctx, 166, 12, 152, 234, 4, '#FFC2D6', true, 3.2);
  circle(ctx, 134, 210, 7, '#FFE084', true, 2.2);
  circle(ctx, 184, 210, 7, '#FF9EC2', true, 2.2);

  // Sunny/Night window with cute pink gingham tie-back curtains!
  const skyA = mode === 'night' ? '#1E2252' : '#FFE4A8';
  const skyB = mode === 'night' ? '#4B4488' : '#BCE8FF';
  drawGlossWindow(ctx, 358, 72, 204, 250, skyA, skyB, '#FFFFFF', mode === 'friday');
  if (mode === 'night') {
    circle(ctx, 488, 122, 18, '#FFF5C4', false);
    circle(ctx, 496, 118, 15, '#25295E', false);
  }
  // Wooden curtain rod + pink gingham curtains
  rRect(ctx, 338, 60, 242, 14, 7, '#B8845C', true, 3.0);
  rRect(ctx, 348, 72, 54, 148, 12, '#FFB2C8', true, 3.0);
  rRect(ctx, 514, 72, 54, 148, 12, '#FFB2C8', true, 3.0);
  rRect(ctx, 348, 224, 52, 92, 10, '#FFC6D6', true, 2.8);
  rRect(ctx, 514, 224, 52, 92, 10, '#FFC6D6', true, 2.8);

  // Back L-counter & mint/pink lower cabinets with checkered dish towel
  rRect(ctx, 314, 340, 760, 24, 4, '#E8BA92', true, 3.6);
  rRect(ctx, 738, 364, 336, 198, 4, '#A6DFC6', true, 3.8);
  rRect(ctx, 756, 384, 144, 48, 4, '#FFC2D6', true, 2.6);
  rRect(ctx, 912, 384, 144, 48, 4, '#FFC2D6', true, 2.6);
  rRect(ctx, 756, 444, 144, 104, 4, '#A6DFC6', true, 2.6);
  rRect(ctx, 912, 444, 144, 104, 4, '#A6DFC6', true, 2.6);
  // Crisp sage & cream striped dish towel draped over right cabinet
  rRect(ctx, 924, 412, 62, 108, 8, '#FFF9F2', true, 2.8);
  rRect(ctx, 926, 442, 58, 12, 0, '#9AD4BA', false);
  rRect(ctx, 926, 474, 58, 12, 0, '#FFC2D6', false);
  rRect(ctx, 926, 502, 58, 10, 0, '#9AD4BA', false);

  // Curved stainless faucet behind island
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(418, 342);
  ctx.lineTo(418, 286);
  ctx.arc(442, 286, 24, Math.PI, 0, false);
  ctx.lineTo(466, 304);
  ctx.stroke();
  ctx.strokeStyle = '#C8D2DC';
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.restore();

  // Floating open oak shelves loaded with colorful stacked mugs, bowls, trailing ivy & pastel clock
  for (const sy of [118, 206]) {
    rRect(ctx, 796, sy, 260, 14, 4, '#CF9A72', true, 3.2);
  }
  // Upper shelf mugs & trailing ivy
  [
    [814, 70, '#FF8AA8'],
    [864, 76, '#FFE066'],
    [916, 70, '#8AD8B2'],
    [966, 76, '#C29AF0'],
  ].forEach(([mx, my, mc]) => rRect(ctx, mx as number, my as number, 38, 48, 8, mc as string, true, 2.6));
  drawTrailingIvy(ctx, 1030, 82, 92);
  // Lower shelf bowls & cute pastel wall clock
  rRect(ctx, 816, 160, 48, 46, 12, '#A2D8F2', true, 2.6);
  rRect(ctx, 886, 168, 62, 38, 12, '#FFB2CC', true, 2.6);
  circle(ctx, 1022, 182, 26, '#FFFFFF', true, 3.0);
  circle(ctx, 1022, 182, 20, '#E0F4EE', false);
  line(ctx, 1022, 182, 1022, 168, INK, 2.6);
  line(ctx, 1022, 182, 1034, 186, '#3B8A76', 2.4);

  // Cute mint retro toaster & cream kettle on counter
  rRect(ctx, 844, 272, 84, 68, 18, '#B2E6CE', true, 3.4);
  rRect(ctx, 858, 256, 56, 18, 6, '#F2C088', true, 2.6);
  circle(ctx, 886, 308, 9, '#E8EEF2', true, 2.4);
  rRect(ctx, 976, 266, 58, 74, 22, '#FFF2B8', true, 3.4);
  rRect(ctx, 984, 258, 42, 12, 6, '#383C46', true, 2.6);

  // ICONIC RETRO ROUNDED PINK FRIDGE covered in star/circle/polaroid magnets
  rRect(ctx, 1056, 152, 214, 492, 32, '#FF9EC2', true, 4.2);
  line(ctx, 1056, 356, 1270, 356, INK, 3.8);
  rRect(ctx, 1074, 300, 56, 14, 6, '#E2E8F0', true, 2.8);
  rRect(ctx, 1074, 382, 56, 14, 6, '#E2E8F0', true, 2.8);
  // Fridge magnets!
  circle(ctx, 1142, 462, 13, '#A2DFC8', true, 2.4);
  circle(ctx, 1196, 240, 14, '#FFE066', true, 2.4);
  circle(ctx, 1112, 222, 14, '#FF6B8A', true, 2.4);
  circle(ctx, 1212, 420, 13, '#88D8F5', true, 2.4);
  rRect(ctx, 1184, 272, 44, 52, 4, '#FFFFFF', true, 2.4);
  rRect(ctx, 1192, 280, 28, 28, 2, '#B2E6CE', false);
  // Potted plant on top of fridge
  drawPottedPlant(ctx, 1164, 152, 0.88, '#D8825A');

  // Foreground mint & pink kitchen island packed with baking/meal props (Ref 4!)
  poly(
    ctx,
    [
      [0, 412],
      [602, 444],
      [602, 688],
      [0, 720],
    ],
    '#A2D8C2',
    true,
    4.0
  );
  poly(
    ctx,
    [
      [272, 488],
      [584, 482],
      [584, 682],
      [272, 704],
    ],
    '#FFC0D4',
    true,
    3.6
  );
  poly(
    ctx,
    [
      [0, 388],
      [614, 424],
      [614, 462],
      [0, 442],
    ],
    '#E8BA92',
    true,
    4.0
  );

  // Foreground island props
  drawPottedPlant(ctx, 64, 404, 0.72, '#D8825A');
  if (mode === 'friday') {
    // Two cozy warm noodle bowls with chopsticks for Mom & Momo's movie night!
    for (const bx of [210, 406]) {
      rRect(ctx, bx, 382, 104, 48, 22, '#FF8AA8', true, 3.2);
      rRect(ctx, bx + 8, 376, 88, 16, 8, '#FFE68A', true, 2.4);
      line(ctx, bx + 20, 354, bx + 86, 382, '#8C5834', 4.5);
      line(ctx, bx + 32, 348, bx + 92, 382, '#8C5834', 4.5);
    }
  } else {
    // Vintage cream FLOUR baking bag, egg carton, rolling pin & rainbow mixing bowl
    rRect(ctx, 134, 326, 76, 94, 8, '#FFF9F4', true, 3.2);
    rRect(ctx, 144, 354, 56, 38, 4, '#E8BA92', false);
    ctx.fillStyle = INK;
    ctx.font = '800 12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('FLOUR', 172, 378);
    // Egg carton + golden eggs
    rRect(ctx, 212, 392, 88, 34, 6, '#DCD6D0', true, 2.8);
    for (let i = 0; i < 4; i++) circle(ctx, 228 + i * 19, 392, 9.5, '#F5D0A8', true, 2.2);
    // Wooden rolling pin
    rRect(ctx, 290, 412, 112, 18, 9, '#DDA272', true, 2.8);
    // Rainbow ceramic mixing bowl!
    ctx.fillStyle = '#FFE066';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(432, 390, 44, 0, Math.PI, false);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    rRect(ctx, 390, 392, 84, 14, 0, '#FF9EC2', true, 2.2);
    // Spice jars
    rRect(ctx, 512, 394, 24, 38, 5, '#D87A62', true, 2.4);
    rRect(ctx, 540, 394, 24, 38, 5, '#88C87A', true, 2.4);
  }

  // Lighting pass: cozy indigo late-night wash + warm sink/window lamp pool OR golden Friday dinner glow!
  if (mode === 'night') {
    ctx.save();
    ctx.fillStyle = 'rgba(26, 30, 68, 0.34)';
    ctx.fillRect(0, 0, ENV_W, ENV_H);
    ctx.restore();
    drawSunbeam(ctx, 390, 0, 560, 0, 740, 540, 240, 540, '255, 232, 152', 0.24);
  } else {
    drawSunbeam(ctx, 360, 74, 560, 74, 900, 720, 220, 720, '255, 234, 156', 0.24);
  }
}

// ── 13. MOMO'S FRONT STEPS & PORCH (Exact match to Ref 6!) ───────────────────
export function drawFrontStepsRef(ctx: CanvasRenderingContext2D) {
  // Background lush trees & sky
  ctx.fillStyle = '#BCE8FF';
  ctx.fillRect(0, 0, ENV_W, ENV_H);
  drawDetailedTree(ctx, 18, 340, 1.32, '#58B665', '#8BE082', '#3B8A49');
  // Neighbor house peeking on left behind cedar fence
  rRect(ctx, 74, 82, 220, 260, 0, '#96B8C8', true, 3.4);
  // Backyard wooden picket fence
  for (let fx = 0; fx < 260; fx += 34) {
    poly(
      ctx,
      [
        [fx, 338],
        [fx + 16, 314],
        [fx + 32, 338],
        [fx + 32, 470],
        [fx, 470],
      ],
      '#C89462',
      true,
      3.0
    );
  }

  // Lawn green ground
  rRect(ctx, 0, 444, ENV_W, 276, 0, '#8AD066', true, 3.6);

  // Main cozy pale-yellow clapboard house (Ref 6!)
  rRect(ctx, 210, 82, 870, 410, 0, '#F7EBBE', true, 4.0);
  // Horizontal clapboard siding lines
  for (let sy = 104; sy < 492; sy += 28) {
    line(ctx, 210, sy, 1080, sy, 'rgba(130, 110, 62, 0.28)', 2.0);
  }
  // Right sky-blue side wall & stone foundation!
  poly(
    ctx,
    [
      [1080, 82],
      [1280, 20],
      [1280, 424],
      [1080, 492],
    ],
    '#8CB8C8',
    true,
    4.0
  );
  poly(
    ctx,
    [
      [1080, 456],
      [1280, 386],
      [1280, 502],
      [1080, 576],
    ],
    '#9CA0A4',
    true,
    3.8
  );
  // Stone block grid on foundation
  for (let ry = 0; ry < 3; ry++) {
    line(ctx, 1080, 494 + ry * 28, 1280, 424 + ry * 28, INK, 2.2);
  }
  // Porch sloped sky-blue awning roof & white fascia trim
  poly(
    ctx,
    [
      [130, 48],
      [1156, 48],
      [1156, -8],
      [212, -8],
    ],
    '#9EC6D2',
    true,
    4.0
  );
  rRect(ctx, 146, 48, 988, 36, 4, '#FFF9EE', true, 4.0);

  // Left porch window with blush pink curtains & red flower box!
  drawGlossWindow(ctx, 434, 152, 174, 218, '#B8E0F8', '#EBF7FF', '#FFFFFF', false);
  rRect(ctx, 444, 162, 42, 180, 12, '#FFBAC8', true, 2.6);
  rRect(ctx, 558, 162, 42, 180, 12, '#FFBAC8', true, 2.6);
  rRect(ctx, 424, 344, 194, 38, 6, '#B8784E', true, 3.4);
  drawFlowerBed(ctx, 426, 344, 190, false);

  // Warm oak paneled front door with 6-pane glass & green eucalyptus wreath
  rRect(ctx, 738, 134, 186, 344, 4, '#F5EFE0', true, 4.0);
  rRect(ctx, 756, 152, 150, 316, 4, '#CC8E56', true, 3.8);
  // 6 glass panes
  drawGlossWindow(ctx, 774, 170, 114, 126, '#BCE0F2', '#EEF8FF', '#8A562E', false);
  // Lower recessed oak panels
  rRect(ctx, 774, 326, 50, 112, 4, '#BA7D46', true, 2.8);
  rRect(ctx, 840, 326, 50, 112, 4, '#BA7D46', true, 2.8);
  circle(ctx, 768, 336, 9, '#C49A48', true, 2.4);
  // Lush green daisy wreath (zero berries!)
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 24;
  ctx.beginPath();
  ctx.arc(832, 232, 28, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#6AB056';
  ctx.lineWidth = 17;
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    circle(ctx, 832 + Math.cos(a) * 28, 232 + Math.sin(a) * 28, 5, '#FFF8E0', true, 1.8);
  }
  ctx.restore();

  // Warm glowing brass porch sconces
  for (const lx of [692, 962]) {
    const lg = ctx.createRadialGradient(lx, 224, 6, lx, 224, 58);
    lg.addColorStop(0, 'rgba(255, 226, 128, 0.56)');
    lg.addColorStop(1, 'rgba(255, 226, 128, 0)');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.arc(lx, 224, 58, 0, Math.PI * 2);
    ctx.fill();
    rRect(ctx, lx - 14, 196, 28, 42, 6, '#FFE47A', true, 3.0);
    rRect(ctx, lx - 18, 188, 36, 10, 4, '#7A4E36', true, 2.6);
  }
  // Mailbox right of door
  rRect(ctx, 960, 294, 68, 56, 4, '#B0744E', true, 3.4);

  // Porch concrete deck & wide crisp front steps!
  rRect(ctx, 200, 464, 886, 48, 4, '#C8C6C0', true, 3.8);
  rRect(ctx, 434, 496, 460, 32, 3, '#D2D0CA', true, 3.6);
  rRect(ctx, 434, 528, 460, 36, 3, '#C4C2BC', true, 3.6);
  rRect(ctx, 434, 564, 460, 38, 3, '#B8B6B0', true, 3.6);
  // Crisp Welcome doormat
  poly(
    ctx,
    [
      [708, 464],
      [940, 464],
      [964, 496],
      [682, 496],
    ],
    '#D4A868',
    true,
    3.2
  );
  ctx.fillStyle = INK;
  ctx.font = 'italic 700 22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Welcome', 822, 486);

  // White porch columns + warm honey-wood porch & stair railings!
  rRect(ctx, 200, 82, 40, 408, 0, '#FFF8EE', true, 3.8);
  rRect(ctx, 560, 82, 40, 386, 0, '#FFF8EE', true, 3.8);
  rRect(ctx, 1044, 82, 40, 408, 0, '#FFF8EE', true, 3.8);
  // Left porch railing & spindles
  rRect(ctx, 240, 344, 320, 18, 4, '#C4844C', true, 3.4);
  for (let sx = 258; sx < 556; sx += 28) rRect(ctx, sx, 362, 12, 102, 2, '#B0703E', true, 2.4);
  // Potted fern on porch left
  drawPottedPlant(ctx, 360, 464, 1.38, '#C86E48');
  // Stair handrails (left & right angled!)
  for (const hx of [432, 874]) {
    line(ctx, hx + 112, 366, hx, 476, '#C4844C', 18);
    line(ctx, hx + 112, 366, hx, 476, INK, 3.4);
    rRect(ctx, hx - 12, 468, 28, 174, 4, '#B0703E', true, 3.8);
  }

  // Charming cobblestone walkway curving toward front steps (Ref 6!)
  [
    [120, 628, 86, 46], [220, 648, 72, 42], [312, 656, 84, 48],
    [418, 668, 92, 46], [534, 672, 98, 44], [656, 664, 90, 48],
    [770, 672, 88, 46], [24, 608, 78, 40], [164, 688, 96, 44],
    [320, 704, 106, 40], [500, 708, 114, 38],
  ].forEach(([cx, cy, cw, ch], i) => {
    rRect(ctx, cx, cy, cw, ch, 14, i % 3 === 0 ? '#C8C4BA' : '#DBD6CC', true, 3.2);
  });

  // Blooming pink/coral/yellow garden beds framing both sides of the porch!
  drawFlowerBed(ctx, 134, 594, 290, false);
  drawFlowerBed(ctx, 904, 660, 390, false);
}

// ── 15. PRINCIPAL MR. GRANT'S OFFICE (Exact match to Ref 1!) ─────────────────
export function drawPrincipalsOfficeRef(ctx: CanvasRenderingContext2D) {
  // Warm cream walls & ceiling
  ctx.fillStyle = '#F7EED6';
  ctx.fillRect(0, 0, ENV_W, ENV_H);
  // Perspective left wall corner & baseboard
  poly(
    ctx,
    [
      [0, 0],
      [234, 70],
      [234, 470],
      [0, 560],
    ],
    '#EFE4C8',
    true,
    3.6
  );
  // Crisp slate-blue office carpet (Ref 1!)
  poly(
    ctx,
    [
      [0, 558],
      [234, 470],
      [1280, 470],
      [1280, 720],
      [0, 720],
    ],
    '#7F9CAE',
    true,
    3.8
  );

  // Left window with slatted blinds & tree outside (Ref 1)
  poly(ctx, [[0, 4], [148, 60], [148, 354], [0, 378]], '#C4B6A4', true, 3.8);
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 18);
  ctx.lineTo(136, 70);
  ctx.lineTo(136, 342);
  ctx.lineTo(0, 364);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = '#BCE4FA';
  ctx.fillRect(0, 10, 148, 360);
  drawDetailedTree(ctx, 56, 370, 0.72, '#7CC884', '#A8E4A8', '#529E5A');
  for (let by = 32; by < 200; by += 18) {
    line(ctx, 0, by, 140, by + 26, '#FFFFFF', 10);
    line(ctx, 0, by, 140, by + 26, INK, 1.8);
  }
  ctx.restore();

  // "SCHOOL MASCOT" poster left
  rRect(ctx, 160, 114, 70, 162, 4, '#C8A8E0', true, 3.2);
  ctx.fillStyle = INK;
  ctx.font = '800 10px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('MASCOT', 195, 134);
  circle(ctx, 195, 184, 18, '#F5B842', true, 2.2);

  // Tall wood bookcase crammed with colorful binders, green box & gold trophy (Ref 1!)
  rRect(ctx, 240, 74, 260, 412, 6, '#B07C56', true, 3.8);
  rRect(ctx, 254, 88, 232, 384, 3, '#7D5436', true, 2.4);
  const binderCols = ['#4C7CB8', '#E06B6B', '#4AA878', '#E8B842', '#9A78C8', '#E88856'];
  for (let r = 0; r < 3; r++) {
    const ry = 104 + r * 124;
    for (let i = 0; i < 8; i++) {
      rRect(ctx, 264 + i * 26, ry + 14, 22, 92, 2, binderCols[(r * 3 + i) % binderCols.length], true, 2.0);
      rRect(ctx, 268 + i * 26, ry + 26, 14, 24, 1, '#FFFFFF', false);
    }
    rRect(ctx, 248, ry + 106, 244, 14, 2, '#C89268', true, 2.6);
  }
  // Storage box & gold trophy on top!
  rRect(ctx, 256, 24, 82, 50, 4, '#7BA078', true, 3.0);
  rRect(ctx, 366, 20, 40, 42, 10, '#F5C942', true, 3.0);
  rRect(ctx, 376, 62, 20, 14, 2, '#C89A2A', true, 2.4);

  // Wall clock center-top
  circle(ctx, 672, 72, 42, '#FFFFFF', true, 4.0);
  line(ctx, 672, 72, 672, 46, INK, 3.2);
  line(ctx, 672, 72, 650, 62, INK, 3.0);

  // Blue & gold "SCHOOL" pennant banner
  poly(
    ctx,
    [
      [786, 48],
      [1018, 92],
      [786, 134],
    ],
    '#3B6AA8',
    true,
    3.6
  );
  ctx.fillStyle = '#FFE066';
  ctx.font = '900 22px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('SCHOOL', 834, 98);

  // Twin steel filing cabinets with books & trophies
  rRect(ctx, 514, 246, 198, 224, 4, '#92A4B2', true, 3.6);
  line(ctx, 613, 246, 613, 470, INK, 3.0);
  for (const fx of [536, 636]) {
    rRect(ctx, fx, 272, 54, 14, 3, '#D8E2EA', true, 2.2);
    rRect(ctx, fx, 344, 54, 14, 3, '#D8E2EA', true, 2.2);
  }
  rRect(ctx, 650, 192, 42, 42, 10, '#F5C942', true, 2.8);
  rRect(ctx, 660, 234, 22, 14, 2, '#C89A2A', true, 2.2);

  // Corkboard with "SCHOOL POSTERS", notes & calendar!
  rRect(ctx, 732, 150, 260, 154, 6, '#C8986E', true, 3.6);
  rRect(ctx, 744, 162, 236, 130, 3, '#E0B992', true, 2.0);
  rRect(ctx, 756, 174, 66, 84, 3, '#BCE0F2', true, 2.2);
  rRect(ctx, 892, 174, 78, 92, 3, '#FFFFFF', true, 2.2);
  rRect(ctx, 898, 180, 66, 32, 2, '#9BD498', false);
  rRect(ctx, 768, 266, 48, 20, 2, '#FFE47A', true, 1.8);

  // Lower wood credenza under corkboard
  rRect(ctx, 718, 342, 314, 148, 4, '#C89468', true, 3.6);
  line(ctx, 875, 342, 875, 490, INK, 2.6);

  // Right office wood door with READABLE frosted "PRINCIPAL" glass (NOT backwards!)
  poly(
    ctx,
    [
      [1100, 102],
      [1280, 56],
      [1280, 646],
      [1100, 562],
    ],
    '#A87248',
    true,
    4.0
  );
  poly(
    ctx,
    [
      [1132, 150],
      [1258, 122],
      [1258, 312],
      [1132, 320],
    ],
    '#DCECF2',
    true,
    3.6
  );
  ctx.fillStyle = INK;
  ctx.font = '900 18px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PRINCIPAL', 1196, 232);
  circle(ctx, 1126, 404, 14, '#C8CED6', true, 3.0);

  // Left side desk counter with stacked papers
  poly(ctx, [[0, 398], [186, 408], [186, 562], [0, 608]], '#C89262', true, 3.8);
  rRect(ctx, 14, 386, 86, 28, 3, '#FFFFFF', true, 2.6);

  // Big angled hero mahogany desk packed with stacks, monitor, nameplate & mascot plushie (Ref 1!)
  poly(
    ctx,
    [
      [154, 488],
      [584, 422],
      [756, 470],
      [350, 558],
    ],
    '#BC8458',
    true,
    4.0
  );
  poly(
    ctx,
    [
      [154, 488],
      [350, 558],
      [350, 720],
      [154, 650],
    ],
    '#9E6B44',
    true,
    4.0
  );
  poly(
    ctx,
    [
      [350, 558],
      [756, 470],
      [756, 616],
      [350, 720],
    ],
    '#B07950',
    true,
    4.0
  );
  // Taped posters on front of desk
  rRect(ctx, 486, 576, 66, 98, 2, '#FFFDF7', true, 2.6);
  rRect(ctx, 574, 556, 58, 86, 2, '#FFFDF7', true, 2.6);
  rRect(ctx, 580, 584, 46, 36, 2, '#9AD89A', false);
  // Blue storage bin full of files in front of desk
  rRect(ctx, 130, 622, 198, 98, 8, '#6B8296', true, 3.8);
  rRect(ctx, 152, 572, 118, 56, 3, '#FFFFFF', true, 2.8);

  // Paper stacks, pencil cup, sticky note & brass "PRINCIPAL" nameplate on desk
  rRect(ctx, 186, 434, 146, 48, 3, '#FFFFFF', true, 3.0);
  rRect(ctx, 336, 468, 102, 30, 3, '#FFF8E0', true, 2.6);
  rRect(ctx, 428, 466, 42, 62, 6, '#5FA2C8', true, 2.8);
  line(ctx, 440, 468, 434, 436, '#FF5C5C', 5);
  line(ctx, 452, 468, 458, 432, '#FFE066', 5);
  rRect(ctx, 514, 464, 96, 30, 4, '#2A2F38', true, 2.8);
  ctx.fillStyle = '#FFE47A';
  ctx.font = '800 12px sans-serif';
  ctx.fillText('PRINCIPAL', 562, 484);

  // Office Monitor displaying IDENTITY MISMATCH screen
  rRect(ctx, 554, 286, 114, 128, 8, '#3B404C', true, 3.6);
  rRect(ctx, 562, 294, 98, 104, 4, '#F4F7FC', true, 2.0);
  rRect(ctx, 568, 302, 86, 18, 3, '#E03E52', false);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 8px monospace';
  ctx.fillText('MISMATCH!', 611, 314);
  rRect(ctx, 594, 414, 34, 18, 2, '#3B404C', true, 2.4);

  // Cute sandwich plate next to monitor
  rRect(ctx, 484, 432, 62, 12, 6, '#FFFFFF', true, 2.4);
  poly(ctx, [[494, 432], [538, 432], [516, 408]], '#F5CC88', true, 2.4);

  // Blue student/visitor chair on right (Ref 1!)
  rRect(ctx, 888, 360, 146, 152, 28, '#5E86A8', true, 3.8);
  rRect(ctx, 898, 520, 166, 36, 14, '#5E86A8', true, 3.8);
  line(ctx, 926, 556, 916, 672, '#8D95A0', 9);
  line(ctx, 1034, 556, 1046, 672, '#8D95A0', 9);
}
