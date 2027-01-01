// Faithful Canvas2D port of the user's attached plaid-guy-puppet_30f7e1fe.html SVG rig (Momo's Dad)
// plus Momo's Mom puppet matching the approved Stage 1 Last June Part B look!
// Natural warm healthy skin tones preserved at all times.

const INK = '#3d1a22';
const TAU = Math.PI * 2;

let cachedPlaidPattern: CanvasPattern | null = null;

function getPlaidFill(ctx: CanvasRenderingContext2D): CanvasPattern | string {
  if (cachedPlaidPattern) return cachedPlaidPattern;
  const tile = document.createElement('canvas');
  tile.width = 44;
  tile.height = 44;
  const tctx = tile.getContext('2d');
  if (!tctx) return '#b9474a';
  tctx.fillStyle = '#b9474a';
  tctx.fillRect(0, 0, 44, 44);
  tctx.fillStyle = 'rgba(51, 40, 58, 0.6)';
  tctx.fillRect(4, 0, 12, 44);
  tctx.fillRect(0, 4, 44, 12);
  tctx.fillStyle = 'rgba(240, 213, 208, 0.55)';
  tctx.fillRect(30.75, 0, 2.5, 44);
  tctx.fillRect(0, 30.75, 44, 2.5);
  cachedPlaidPattern = ctx.createPattern(tile, 'repeat');
  return cachedPlaidPattern ?? '#b9474a';
}

function pFillStroke(
  ctx: CanvasRenderingContext2D,
  d: string,
  fill: string | CanvasPattern,
  stroke = INK,
  lw = 4
) {
  const p = new Path2D(d);
  ctx.fillStyle = fill;
  ctx.fill(p);
  if (lw > 0) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke(p);
  }
}

function pStroke(ctx: CanvasRenderingContext2D, d: string, stroke = INK, lw = 4) {
  const p = new Path2D(d);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke(p);
}

function drawTube(
  ctx: CanvasRenderingContext2D,
  a: number,
  b: number,
  h: number,
  fill: string | CanvasPattern
) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(0, 0, a, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-a, 0);
  ctx.lineTo(-b, h);
  ctx.lineTo(b, h);
  ctx.lineTo(a, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-a, 0);
  ctx.lineTo(-b, h);
  ctx.moveTo(a, 0);
  ctx.lineTo(b, h);
  ctx.stroke();
}

export interface PlaidDadOpts {
  facing?: 'front' | 'side-right' | 'side-left';
  outfit?: 'plaid' | 'navy-henley';
  seated?: boolean;
  wheelGrip?: boolean;
  phoneCall?: boolean;
  holdPhoneFront?: boolean;
  hideLeftArm?: boolean;
  hideRightArm?: boolean;
  squint?: number;
  browLift?: number;
  expr?: 'sweet' | 'weary' | 'smile' | 'laugh' | 'worried' | 'open';
  mouthOpen?: number;
  blink?: number;
  lookX?: number;
  lookY?: number;
  headTiltDeg?: number;
  scale?: number;
  time?: number;
}

// Anchored at foot center (x, y) matching SVG rig coordinates (centerX = 378, footY = 1306)
export function drawPlaidDadPuppet(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  opts: PlaidDadOpts = {}
) {
  const {
    facing = 'side-right',
    outfit = 'plaid',
    seated = false,
    wheelGrip = false,
    phoneCall = false,
    holdPhoneFront = false,
    hideLeftArm = false,
    hideRightArm = false,
    squint = 0,
    browLift = 0,
    expr = 'weary',
    mouthOpen = 0,
    blink = 0,
    lookX = 2,
    lookY = 0,
    headTiltDeg = 0,
    scale = 0.5,
    time = 0,
  } = opts;

  const isHenley = outfit === 'navy-henley';
  const skin = '#fbc5a0';
  const hair = '#543a30';
  const hairShine = '#8a6657';
  const plaid = isHenley ? '#364962' : getPlaidFill(ctx);
  const henleyDark = '#253447';
  const jean = isHenley ? '#ad9a77' : '#3d4e66';
  const boot = '#95643f';
  const undershirt = isHenley ? '#364962' : '#c6c3c0';
  const breath = (Math.sin(time * 2.0) + 1) * 2.5;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  if (facing === 'side-left') {
    ctx.scale(-1, 1);
  }
  ctx.translate(-378, -1306);

  if (facing === 'front') {
    const dy = -breath;
    // Back hair
    ctx.save();
    ctx.translate(0, dy);
    pFillStroke(
      ctx,
      'M245,150C220,180 218,240 228,290Q245,300 258,270H498Q510,300 522,285C535,230 535,180 515,140Z',
      hair
    );
    ctx.restore();

    // Legs (mirrored)
    for (const mirror of [false, true]) {
      ctx.save();
      if (mirror) {
        ctx.translate(756, 0);
        ctx.scale(-1, 1);
      }
      // Upper leg
      pFillStroke(
        ctx,
        'M258,850C260,920 262,970 261,1032Q300,1050 340,1032C350,975 362,935 378,915V850Z',
        jean
      );
      // Lower leg
      ctx.fillStyle = jean;
      ctx.beginPath();
      ctx.arc(300, 1030, 38, 0, TAU);
      ctx.fill();
      pFillStroke(
        ctx,
        'M261,1025C257,1090 254,1160 252,1218Q295,1232 340,1218C340,1150 340,1085 340,1025Z',
        jean
      );
      pStroke(ctx, 'M255,1198Q295,1210 338,1198');
      // Boot
      pFillStroke(
        ctx,
        'M262,1210C258,1235 245,1245 228,1255C208,1265 202,1290 214,1304C245,1318 310,1320 338,1306C350,1285 342,1240 336,1210Z',
        boot
      );
      pStroke(ctx, 'M212,1293Q275,1308 342,1294M262,1240l36,8M254,1254l36,8M236,1262Q262,1268 268,1292');
      ctx.restore();
    }

    // Torso & undershirt
    ctx.save();
    ctx.translate(0, dy);
    pFillStroke(ctx, 'M338,390V470Q378,510 418,470V390Z', skin);
    pFillStroke(ctx, 'M340,415Q378,442 416,415V430Q378,462 340,430Z', '#e8a583', INK, 0);
    pFillStroke(
      ctx,
      'M318,470Q340,466 338,460Q378,500 418,460L440,470C435,600 445,720 438,850Q378,865 318,850C312,720 322,600 318,470Z',
      undershirt
    );
    ctx.restore();

    // Hips
    pFillStroke(
      ctx,
      'M262,795Q378,780 494,795L498,865Q430,875 392,905L378,935L364,905Q326,875 258,865Z',
      jean
    );
    pStroke(ctx, 'M378,805V915M262,850Q305,845 322,812M494,850Q451,845 434,812');

    // Shirt front (navy henley OR open plaid flannel)
    ctx.save();
    ctx.translate(0, dy);
    if (isHenley) {
      pFillStroke(
        ctx,
        'M336,456Q378,484 420,456C460,468 488,478 504,504C494,565 496,650 502,832Q378,852 254,832C260,650 262,565 252,504C268,478 296,468 336,456Z',
        plaid
      );
      // Henley neckline & 2-button placket
      pFillStroke(ctx, 'M348,458Q378,488 408,458L402,472Q378,502 354,472Z', henleyDark, INK, 3.5);
      pFillStroke(ctx, 'M366,482H390V576H366Z', henleyDark, INK, 3.5);
      for (const by of [512, 548]) {
        ctx.fillStyle = '#526582';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(378, by, 5.5, 0, TAU);
        ctx.fill();
        ctx.stroke();
      }
    } else {
      pFillStroke(
        ctx,
        'M338,450C300,465 270,470 250,495C265,540 268,600 262,660C258,730 250,790 252,832Q295,842 338,836C335,720 345,600 338,470Z',
        plaid
      );
      pFillStroke(
        ctx,
        'M418,450C456,465 486,470 506,495C491,540 488,600 494,660C498,730 506,790 504,832Q465,842 425,836C422,720 412,600 418,470Z',
        plaid
      );
      pFillStroke(ctx, 'M338,450L308,470L315,535L343,508L342,470Z', plaid);
      pFillStroke(ctx, 'M418,450L448,470L441,535L413,508L414,470Z', plaid);
      for (const [bx, by] of [
        [329, 543],
        [327, 600],
        [325, 657],
        [323, 714],
        [321, 770],
      ]) {
        ctx.fillStyle = '#d9c3bd';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(bx, by, 5, 0, TAU);
        ctx.fill();
        ctx.stroke();
      }
    }
    ctx.restore();

    // Arms
    for (const mirror of [false, true]) {
      if (!mirror && hideLeftArm) continue;
      if (mirror && hideRightArm) continue;
      ctx.save();
      ctx.translate(0, dy);
      if (mirror && holdPhoneFront) {
        // Clean bent front-view right arm holding glowing smartphone naturally in front of Dad!
        // Upper arm sleeve
        ctx.fillStyle = plaid;
        ctx.strokeStyle = INK;
        ctx.lineWidth = 4.5;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(466, 474);
        ctx.quadraticCurveTo(526, 490, 548, 560);
        ctx.lineTo(564, 650);
        ctx.quadraticCurveTo(522, 668, 494, 646);
        ctx.lineTo(480, 566);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Rolled plaid cuff + forearm reaching cleanly inward-up toward chest/phone
        ctx.beginPath();
        ctx.moveTo(564, 644);
        ctx.quadraticCurveTo(558, 692, 514, 682);
        ctx.lineTo(480, 622);
        ctx.lineTo(506, 594);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Warm skin forearm angle up to phone
        ctx.fillStyle = skin;
        ctx.beginPath();
        ctx.moveTo(492, 608);
        ctx.lineTo(528, 516);
        ctx.lineTo(558, 530);
        ctx.lineTo(532, 626);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Sleek glowing smartphone angled softly toward Dad
        ctx.save();
        ctx.translate(544, 496);
        ctx.rotate(0.18);
        ctx.fillStyle = '#252B3B';
        ctx.strokeStyle = '#18141E';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.roundRect(-28, -56, 56, 108, 11);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#EBF6FF';
        ctx.fillRect(-20, -45, 40, 82);
        ctx.restore();
        // Clean rounded cartoon fingers wrapping outer edge of phone
        ctx.fillStyle = skin;
        ctx.strokeStyle = INK;
        ctx.lineWidth = 4;
        for (const [fy, fr] of [
          [480, 12],
          [498, 12],
          [516, 11],
        ] as const) {
          ctx.beginPath();
          ctx.ellipse(570, fy, fr + 3, 10, 0.16, 0, TAU);
          ctx.fill();
          ctx.stroke();
        }
        // Thumb tucked on inner lower side
        ctx.beginPath();
        ctx.ellipse(518, 520, 11, 14, -0.35, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        continue;
      }
      if (mirror) {
        ctx.translate(756, 0);
        ctx.scale(-1, 1);
      }
      pFillStroke(
        ctx,
        'M292,470C250,485 235,510 225,545C210,580 200,610 188,648Q220,668 256,657C262,620 275,590 288,565Z',
        plaid
      );
      pFillStroke(
        ctx,
        'M188,645C180,690 170,730 164,775L226,790C238,740 250,690 256,655Z',
        plaid
      );
      pFillStroke(ctx, 'M164,762Q195,778 229,778L224,802Q190,804 161,786Z', plaid);
      pFillStroke(
        ctx,
        'M172,778C160,805 155,840 165,858Q176,862 176,842L180,828Q174,870 188,884Q198,886 196,868L200,848Q198,885 212,886Q222,884 217,862L216,835Q224,860 230,852Q228,815 216,780Z',
        skin
      );
      ctx.restore();
    }

    // Head
    ctx.save();
    ctx.translate(0, dy);
    ctx.translate(378, 425);
    ctx.rotate((headTiltDeg * Math.PI) / 180);
    ctx.translate(-378, -425);
    pFillStroke(ctx, 'M255,270C230,250 205,270 212,305C218,340 240,352 262,340Z', skin);
    pFillStroke(ctx, 'M501,270C526,250 551,270 544,305C538,340 516,352 494,340Z', skin);
    pFillStroke(
      ctx,
      'M248,200C250,120 300,100 378,100C456,100 506,120 508,200C510,270 505,320 495,350C475,400 430,430 378,430C326,430 281,400 261,350C251,320 246,270 248,200Z',
      skin
    );
    ctx.save();
    ctx.globalAlpha = 0.28;
    pFillStroke(
      ctx,
      'M262,335C285,365 305,345 340,348Q378,338 416,348C451,345 471,365 494,335C485,395 435,428 378,428C321,428 271,395 262,335Z',
      '#a97f6d',
      INK,
      0
    );
    ctx.restore();
    pStroke(ctx, 'M360,333Q378,348 396,333M345,405Q378,415 411,405');
    // Eyes
    for (const mirror of [false, true]) {
      ctx.save();
      if (mirror) {
        ctx.translate(758, 0);
        ctx.scale(-1, 1);
      }
      ctx.fillStyle = '#fff';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(315, 281, 37, 35, 0, 0, TAU);
      ctx.fill();
      ctx.stroke();
      if (blink > 0.72) {
        pStroke(ctx, 'M279,284Q315,308 351,284', INK, 6);
      } else {
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(315, 281, 36, 34, 0, 0, TAU);
        ctx.clip();
        ctx.fillStyle = '#6f7f72';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(315 + lookX * (mirror ? -1 : 1), 281 + lookY, 25, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#2a1a22';
        ctx.beginPath();
        ctx.arc(315 + lookX * (mirror ? -1 : 1), 281 + lookY, 13, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(325 + lookX * (mirror ? -1 : 1), 271 + lookY, 7, 0, TAU);
        ctx.fill();
        if (squint > 0.05) {
          ctx.fillStyle = skin;
          ctx.fillRect(276, 245, 80, squint * 28);
          ctx.fillRect(276, 318 - squint * 22, 80, squint * 24);
        }
        ctx.restore();
        pFillStroke(ctx, 'M270,268Q285,238 320,243Q345,246 354,270Q335,250 315,251Q290,250 270,268Z', INK, INK, 2);
      }
      ctx.restore();
      // Brow
      ctx.save();
      if (mirror) {
        ctx.translate(756, 0);
        ctx.scale(-1, 1);
      }
      ctx.translate(0, -browLift);
      if (squint > 0.25) {
        ctx.translate(315, 224);
        ctx.rotate((7 * Math.PI) / 180);
        ctx.translate(-315, -224);
      }
      pFillStroke(ctx, 'M274,234Q285,208 345,217Q352,228 343,231Q305,222 274,234Z', '#4a322b', INK, 4);
      ctx.restore();
    }
    // Mouth
    if (mouthOpen > 0.25 || expr === 'open') {
      ctx.fillStyle = '#7c2634';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(378, 363, 18, 9 + Math.max(mouthOpen, 0.35) * 12, 0, 0, TAU);
      ctx.fill();
      ctx.stroke();
    } else if (expr === 'laugh') {
      pFillStroke(ctx, 'M336,348Q378,360 420,348Q412,394 378,394Q344,394 336,348Z', '#7c2634', INK, 4);
      pFillStroke(ctx, 'M344,354Q378,364 412,354L408,366Q378,373 348,366Z', '#fff', INK, 0);
    } else if (expr === 'smile') {
      pStroke(ctx, 'M336,352Q378,386 420,352', INK, 4.5);
    } else {
      pStroke(ctx, 'M340,356Q378,382 416,356', INK, 4);
    }
    // Front hair bangs + shine
    pFillStroke(
      ctx,
      'M224,285C215,220 218,160 245,125C265,95 300,90 320,88C350,62 420,55 455,72Q458,58 466,62Q470,80 482,90C525,105 540,150 535,200C535,240 525,270 515,288L500,285C505,240 498,215 485,190C470,165 455,150 450,135C420,165 340,150 300,165C275,175 268,200 265,230C258,250 258,270 250,288Z',
      hair
    );
    pStroke(ctx, 'M290,135Q310,115 335,122T385,112M495,140Q510,150 515,170', hairShine, 9);
    ctx.restore();

    ctx.restore();
    return;
  }

  // ── SIDE RIGHT (exact SVG side-rig from plaid-guy-puppet_30f7e1fe.html!) ──
  const hy = seated ? 865 : 850;
  const dy = hy - 850 - breath;

  const drawSideLeg = (hx: number, near: boolean) => {
    ctx.save();
    if (!near) ctx.filter = 'brightness(0.85)';
    ctx.translate(hx, hy);
    if (seated) {
      // Natural seated bent legs inside the truck cab
      ctx.rotate((-86 * Math.PI) / 180);
      drawTube(ctx, 46, 36, 190, jean);
      ctx.translate(0, 190);
      ctx.rotate((86 * Math.PI) / 180);
      drawTube(ctx, 36, 32, 198, jean);
      ctx.translate(0, 198);
      pFillStroke(ctx, 'M-32,-8Q-42,40 -34,72Q25,82 88,72Q100,45 60,36Q35,30 30,-8Z', boot);
      pStroke(ctx, 'M-34,60Q30,70 92,60');
    } else {
      drawTube(ctx, 46, 36, 190, jean);
      ctx.translate(0, 190);
      drawTube(ctx, 36, 32, 190, jean);
      ctx.translate(0, 198);
      pFillStroke(ctx, 'M-32,-8Q-42,40 -34,72Q25,82 88,72Q100,45 60,36Q35,30 30,-8Z', boot);
      pStroke(ctx, 'M-34,60Q30,70 92,60');
    }
    ctx.restore();
  };

  const drawSideArm = (ax: number, near: boolean) => {
    ctx.save();
    if (!near) ctx.filter = 'brightness(0.85)';
    ctx.translate(ax, 505 + dy);
    if (near && phoneCall) {
      // Near arm raised cleanly so Dad's hand holds the smartphone right against his ear (404, 325)!
      ctx.rotate((-122 * Math.PI) / 180);
      drawTube(ctx, 40, 34, 134, plaid);
      ctx.translate(0, 134);
      ctx.rotate((-95 * Math.PI) / 180);
      drawTube(ctx, 34, 30, 136, plaid);
      pFillStroke(ctx, 'M-32,118H32L30,142H-30Z', plaid);
      ctx.translate(0, 136);
      // Smartphone tucked upright against ear & hand
      ctx.save();
      ctx.translate(4, 24);
      ctx.rotate((12 * Math.PI) / 180);
      ctx.fillStyle = '#252B3B';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(-20, -48, 40, 86, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#9BD8F2';
      ctx.fillRect(-13, -38, 26, 60);
      ctx.restore();
      pFillStroke(
        ctx,
        'M-18,-6C-24,26 -18,60 -2,72Q16,74 12,52L16,34Q30,48 34,38Q32,16 18,4L18,-6Z',
        skin
      );
      ctx.restore();
      return;
    }
    const up = wheelGrip ? (near ? -58 : -68) : 0;
    const elbow = wheelGrip ? (near ? -26 : -20) : -10;
    ctx.rotate((up * Math.PI) / 180);
    drawTube(ctx, 40, 34, 140, plaid);
    ctx.translate(0, 140);
    ctx.rotate((elbow * Math.PI) / 180);
    drawTube(ctx, 34, 30, 135, plaid);
    pFillStroke(ctx, 'M-32,122H32L30,146H-30Z', plaid);
    ctx.translate(0, 140);
    pFillStroke(
      ctx,
      'M-18,-6C-24,30 -20,75 -4,90Q14,92 10,70L12,48Q28,62 32,52Q30,28 18,8L18,-6Z',
      skin
    );
    ctx.restore();
  };

  // Back hair
  ctx.save();
  ctx.translate(0, dy);
  pFillStroke(ctx, 'M300,120C260,170 262,260 300,330L360,300V140Z', hair);
  ctx.restore();

  // Far arm & far leg
  drawSideArm(385, false);
  drawSideLeg(372, false);
  // Near leg
  drawSideLeg(385, true);

  // Body (neck, grey tee, jeans hips, plaid overshirt & collar)
  ctx.save();
  ctx.translate(0, dy);
  pFillStroke(ctx, 'M355,390V470H410V395Z', skin);
  pFillStroke(ctx, 'M345,460Q390,490 420,460Q450,560 432,660L435,850H330Z', undershirt);
  pFillStroke(
    ctx,
    'M325,800H440Q452,860 425,892Q378,915 335,890Q310,850 325,800Z',
    jean
  );
  pFillStroke(
    ctx,
    'M358,450C305,470 305,570 318,660C320,740 308,800 312,835Q360,850 408,835C400,700 420,560 395,452Z',
    plaid
  );
  pFillStroke(ctx, 'M360,448L390,505L414,462L395,448Z', plaid);
  ctx.restore();

  // Near arm
  drawSideArm(372, true);

  // Side head
  ctx.save();
  ctx.translate(0, dy);
  ctx.translate(385, 425);
  ctx.rotate((headTiltDeg * Math.PI) / 180);
  ctx.translate(-385, -425);

  pFillStroke(
    ctx,
    'M285,200C290,100 450,80 490,180C500,215 494,255 500,290Q525,325 518,338Q505,345 492,342C495,375 485,420 440,428C400,432 370,410 340,385C300,350 282,280 285,200Z',
    skin
  );
  // Subtle warm stubble jaw shade
  ctx.save();
  ctx.globalAlpha = 0.28;
  pFillStroke(
    ctx,
    'M385,345Q450,360 492,342C495,375 485,420 440,428C415,428 390,415 385,345Z',
    '#a97f6d',
    INK,
    0
  );
  ctx.restore();

  // Side eye
  ctx.fillStyle = '#fff';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(450, 280, 26, 35, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();
  if (blink > 0.72) {
    pStroke(ctx, 'M424,284Q450,312 476,284', INK, 5.5);
  } else {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(450, 280, 25, 34, 0, 0, TAU);
    ctx.clip();
    // Slight tired eyelid droop for weary road-trip dad
    ctx.fillStyle = '#6f7f72';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.ellipse(455 + lookX * 0.5, 281 + lookY * 0.7, 14, 20, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#132a33';
    ctx.beginPath();
    ctx.ellipse(457 + lookX * 0.5, 281 + lookY * 0.7, 7, 11, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(461 + lookX * 0.5, 272 + lookY * 0.7, 5, 0, TAU);
    ctx.fill();
    if (expr === 'weary') {
      ctx.fillStyle = skin;
      ctx.fillRect(424, 244, 54, 18);
    }
    ctx.restore();
    pFillStroke(ctx, 'M410,250L428,256Q450,232 478,266Q450,246 424,270Z', INK, INK, 2);
  }
  // Brow (slightly lifted gentle tired brow when weary)
  ctx.save();
  ctx.translate(0, expr === 'weary' ? -4 : 0);
  pFillStroke(ctx, 'M420,232Q445,205 488,220Q492,232 482,232Q450,220 420,232Z', '#4a322b', INK, 4);
  ctx.restore();

  // Side mouth
  ctx.save();
  ctx.translate(475, 374);
  if (mouthOpen > 0.25) {
    ctx.fillStyle = '#7c2634';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(0, 0, 12, 8 + mouthOpen * 8, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
  } else {
    pStroke(ctx, 'M-18,-2Q2,10 18,-6', INK, 4.2);
  }
  ctx.restore();

  // Hair & ear
  pFillStroke(
    ctx,
    'M280,300C250,220 260,130 320,95C350,65 420,55 455,75Q458,60 468,65Q470,82 482,92C520,115 520,160 500,185C480,150 460,140 450,140C430,165 400,160 390,180C385,230 400,240 398,300L380,300Q375,250 350,260L325,355Q295,340 280,300Z',
    hair
  );
  pStroke(ctx, 'M304,132Q338,108 378,104M398,92Q428,84 446,90', hairShine, 8);
  pFillStroke(ctx, 'M372,275C345,255 325,285 340,320C350,345 372,345 380,330Z', skin);

  ctx.restore();
  ctx.restore();
}

// =========================================================================
// MOMO'S MOM (Double-Shift Service Counter Side Puppet — Teal Uniform!)
// Matches approved Stage 1 keyframe: warm healthy peach skin #f2b083, neat
// low chocolate brown bun #2e1519, teal short-sleeve uniform #268f8b + blank tag!
// =========================================================================
export function drawMomSidePuppet(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  opts: { scale?: number; blink?: number; time?: number; rubNeck?: boolean; holdPhone?: boolean } = {}
) {
  const { scale = 1, blink = 0, time = 0, rubNeck = true, holdPhone = false } = opts;
  const ink = '#3a1520';
  const skin = '#f2b083';
  const skinShade = '#dc966b';
  const hair = '#2e1519';
  const hairShine = '#5b4247';
  const teal = '#268f8b';
  const tealShade = '#1d6f6c';
  const breath = Math.sin(time * 2.1) * 3.5;
  const neckRub = rubNeck ? Math.sin(time * 3.2) * 3.5 : 0;

  ctx.save();
  ctx.translate(x, y + breath);
  ctx.scale(scale, scale);

  // Far hand resting gently forward on the counter
  ctx.fillStyle = skin;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.roundRect(108, 178, 96, 30, 14);
  ctx.fill();
  ctx.stroke();

  // Torso (teal uniform shirt)
  ctx.fillStyle = teal;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.moveTo(-104, 240);
  ctx.quadraticCurveTo(-96, 76, -54, 48);
  ctx.lineTo(44, 48);
  ctx.quadraticCurveTo(96, 78, 108, 240);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Collar lapels
  ctx.fillStyle = tealShade;
  ctx.beginPath();
  ctx.moveTo(-48, 48);
  ctx.lineTo(14, 96);
  ctx.lineTo(44, 48);
  ctx.lineTo(24, 38);
  ctx.lineTo(-24, 38);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Blank crisp rectangular name tag shape (NO text baked in)
  ctx.fillStyle = '#9CE0DC';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.roundRect(22, 108, 56, 26, 4);
  ctx.fill();
  ctx.stroke();

  // Neck
  ctx.fillStyle = skin;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(-34, -22, 68, 76, 16);
  ctx.fill();
  ctx.stroke();

  // Low neat hair bun behind head
  ctx.fillStyle = hair;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.arc(-108, -74, 52, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = hairShine;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(-114, -84, 26, Math.PI * 1.1, Math.PI * 1.75);
  ctx.stroke();

  // Head profile facing screen right
  ctx.fillStyle = skin;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.moveTo(-88, -148);
  ctx.bezierCurveTo(-92, -238, 66, -242, 86, -140);
  ctx.quadraticCurveTo(92, -104, 108, -88);
  ctx.quadraticCurveTo(108, -76, 90, -76);
  ctx.bezierCurveTo(90, -28, 70, 22, 14, 26);
  ctx.bezierCurveTo(-48, 28, -94, -24, -88, -148);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Subtle warm cheek blush & soft jaw shadow
  ctx.fillStyle = skinShade;
  ctx.globalAlpha = 0.28;
  ctx.beginPath();
  ctx.ellipse(24, 6, 42, 16, -0.1, 0, TAU);
  ctx.fill();
  ctx.globalAlpha = 0.36;
  ctx.fillStyle = '#eb8486';
  ctx.beginPath();
  ctx.ellipse(42, -52, 22, 11, 0, 0, TAU);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Hair cap over top & side wave
  ctx.fillStyle = hair;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.moveTo(-98, -78);
  ctx.bezierCurveTo(-132, -162, -96, -252, -4, -256);
  ctx.bezierCurveTo(72, -256, 106, -198, 92, -142);
  ctx.bezierCurveTo(56, -186, 4, -188, -32, -138);
  ctx.quadraticCurveTo(-50, -90, -64, -56);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = hairShine;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-64, -196);
  ctx.quadraticCurveTo(-14, -234, 42, -214);
  ctx.stroke();

  // Ear
  ctx.fillStyle = skin;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(-42, -94, 18, 26, -0.2, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(-40, -94, 8, -0.7, 1.8);
  ctx.stroke();

  // Eye (kind slightly weary downward gaze toward counter/phone)
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.ellipse(46, -108, 21, 25, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();
  if (blink > 0.7) {
    ctx.strokeStyle = ink;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(26, -104);
    ctx.quadraticCurveTo(46, -90, 66, -104);
    ctx.stroke();
  } else {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(46, -108, 20, 24, 0, 0, TAU);
    ctx.clip();
    ctx.fillStyle = '#402622';
    ctx.beginPath();
    ctx.ellipse(52, -102, 11, 14, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(56, -107, 4, 0, TAU);
    ctx.fill();
    if (!holdPhone) {
      ctx.fillStyle = skin;
      ctx.fillRect(24, -134, 46, 15);
    }
    ctx.restore();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(24, -118);
    ctx.quadraticCurveTo(48, -128, 70, -116);
    ctx.stroke();
  }
  // Soft lifted brow
  ctx.strokeStyle = hair;
  ctx.lineWidth = 6.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(20, -148);
  ctx.quadraticCurveTo(44, -158, 68, -142);
  ctx.stroke();

  // Warm gentle smile (slightly wider when texting Dad!)
  ctx.strokeStyle = ink;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(32, -28);
  ctx.quadraticCurveTo(56, holdPhone ? -4 : -14, 74, holdPhone ? -36 : -32);
  ctx.stroke();

  // Near arm: either rubbing back of neck OR holding smartphone warmly in front!
  ctx.save();
  ctx.fillStyle = skin;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 5.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (holdPhone) {
    // Bent arm reaching forward holding glowing smartphone up to smile at!
    ctx.beginPath();
    ctx.moveTo(-24, 128);
    ctx.quadraticCurveTo(46, 168, 128, 134);
    ctx.lineTo(192, 48);
    ctx.lineTo(160, 26);
    ctx.lineTo(106, 98);
    ctx.quadraticCurveTo(42, 118, -22, 82);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Dark smartphone glowing softly
    ctx.save();
    ctx.translate(182, 18);
    ctx.rotate(0.32);
    ctx.fillStyle = '#252B3B';
    ctx.strokeStyle = '#18141E';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.roundRect(-22, -48, 44, 92, 9);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFE8B6';
    ctx.fillRect(-15, -38, 30, 68);
    ctx.restore();
    // Hand cupping back of phone
    ctx.fillStyle = skin;
    ctx.strokeStyle = ink;
    ctx.beginPath();
    ctx.ellipse(176, 40, 22, 20, -0.25, 0, TAU);
    ctx.fill();
    ctx.stroke();
  } else {
    // Bent elbow coming forward-up rubbing neck
    ctx.beginPath();
    ctx.moveTo(-22, 120);
    ctx.quadraticCurveTo(46, 134, 62 + neckRub * 0.4, 88);
    ctx.quadraticCurveTo(72, 46, 20, 14);
    ctx.lineTo(-42, 4 + neckRub);
    ctx.lineTo(-48, 34 + neckRub);
    ctx.lineTo(14, 46);
    ctx.quadraticCurveTo(28, 68, -22, 80);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(-52, 16 + neckRub, 22, 16, -0.35, 0, TAU);
    ctx.fill();
    ctx.stroke();
  }

  // Short teal sleeve cap
  ctx.fillStyle = teal;
  ctx.beginPath();
  ctx.moveTo(-64, 58);
  ctx.quadraticCurveTo(-36, 44, -6, 62);
  ctx.lineTo(-10, 148);
  ctx.quadraticCurveTo(-40, 158, -68, 142);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

// =========================================================================
// MOMO'S MOM — FRONT-VIEW PORTRAIT (Cozy Break Room Call / Text!)
// Matches Momo's exact eye style, warm peach skin #f2b083, neat low hair
// bun #2e1519, teal short-sleeve work uniform #268f8b & blank mint name tag.
// =========================================================================
export function drawMomFrontPuppet(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  opts: { scale?: number; blink?: number; time?: number; lookX?: number; holdPhone?: boolean } = {}
) {
  const { scale = 1, blink = 0, time = 0, lookX = 3, holdPhone = true } = opts;
  const ink = '#3a1520';
  const skin = '#f2b083';
  const skinShade = '#dc966b';
  const hair = '#2e1519';
  const hairShine = '#5b4247';
  const teal = '#268f8b';
  const tealShade = '#1d6f6c';
  const breath = Math.sin(time * 2.0) * 3;

  ctx.save();
  ctx.translate(x, y + breath);
  ctx.scale(scale, scale);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Neat low hair bun peeking softly behind left side of head/neck
  ctx.fillStyle = hair;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.arc(-104, 18, 48, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = hairShine;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(-112, 8, 22, Math.PI * 1.1, Math.PI * 1.8);
  ctx.stroke();

  // Left arm (relaxed gently forward toward table mug)
  ctx.fillStyle = skin;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.moveTo(-124, 178);
  ctx.lineTo(-144, 290);
  ctx.lineTo(-98, 296);
  ctx.lineTo(-82, 186);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Short teal left sleeve
  ctx.fillStyle = teal;
  ctx.beginPath();
  ctx.moveTo(-98, 100);
  ctx.quadraticCurveTo(-152, 118, -158, 198);
  ctx.quadraticCurveTo(-122, 214, -84, 198);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Torso (teal short-sleeve uniform shirt)
  ctx.fillStyle = teal;
  ctx.beginPath();
  ctx.moveTo(-116, 298);
  ctx.quadraticCurveTo(-114, 128, -58, 92);
  ctx.lineTo(58, 92);
  ctx.quadraticCurveTo(114, 128, 116, 298);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Collar lapels
  ctx.fillStyle = tealShade;
  ctx.beginPath();
  ctx.moveTo(-54, 92);
  ctx.lineTo(-22, 142);
  ctx.lineTo(0, 120);
  ctx.lineTo(22, 142);
  ctx.lineTo(54, 92);
  ctx.lineTo(30, 82);
  ctx.lineTo(-30, 82);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Button placket
  ctx.strokeStyle = ink;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 120);
  ctx.lineTo(0, 296);
  ctx.stroke();
  for (const by of [168, 216, 264]) {
    ctx.fillStyle = '#e8f7f6';
    ctx.beginPath();
    ctx.arc(0, by, 5, 0, TAU);
    ctx.fill();
    ctx.stroke();
  }

  // Blank crisp rectangular mint name tag
  ctx.fillStyle = '#9CE0DC';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.roundRect(24, 152, 58, 26, 4);
  ctx.fill();
  ctx.stroke();

  // Neck + soft chin shadow
  ctx.fillStyle = skin;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(-30, 42, 60, 62, 14);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = skinShade;
  ctx.beginPath();
  ctx.ellipse(0, 58, 30, 14, 0, 0, Math.PI);
  ctx.fill();

  // Ears
  for (const side of [-1, 1] as const) {
    ctx.fillStyle = skin;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(side * 106, -26, 19, 27, side * 0.14, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = skinShade;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(side * 104, -26, 8, -0.7, 1.8);
    ctx.stroke();
    ctx.strokeStyle = ink;
  }

  // Warm rounded head (front view, matching Momo's exact proportions!)
  ctx.fillStyle = skin;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.moveTo(-104, -70);
  ctx.bezierCurveTo(-106, -158, 106, -158, 104, -70);
  ctx.bezierCurveTo(106, 20, 64, 68, 0, 68);
  ctx.bezierCurveTo(-64, 68, -106, 20, -104, -70);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Rosy gentle cheek blush
  ctx.save();
  ctx.globalAlpha = 0.42;
  ctx.fillStyle = '#ee8588';
  ctx.beginPath();
  ctx.ellipse(-60, 2, 22, 11, 0, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(60, 2, 22, 11, 0, 0, TAU);
  ctx.fill();
  ctx.restore();

  // Nose
  ctx.strokeStyle = ink;
  ctx.lineWidth = 3.8;
  ctx.beginPath();
  ctx.moveTo(-3, -12);
  ctx.quadraticCurveTo(-5, 0, 5, -2);
  ctx.stroke();

  // Kind expressive front-view eyes (exact match to Momo's eye DNA!)
  for (const side of [-1, 1] as const) {
    const ex = side * 44;
    const ey = -34;
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.ellipse(ex, ey, 26, 28, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    if (blink > 0.72) {
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.moveTo(ex - 22, ey + 2);
      ctx.quadraticCurveTo(ex, ey + 18, ex + 22, ey + 2);
      ctx.stroke();
    } else {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(ex, ey, 25, 27, 0, 0, TAU);
      ctx.clip();
      ctx.fillStyle = '#53352b';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(ex + lookX, ey + 2, 14, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1b1214';
      ctx.beginPath();
      ctx.arc(ex + lookX, ey + 2, 7.5, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(ex + lookX + 5.5, ey - 5, 4.2, 0, TAU);
      ctx.fill();
      ctx.restore();
      // Upper lash arc
      ctx.strokeStyle = ink;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(ex - 27, ey - 10);
      ctx.quadraticCurveTo(ex, ey - 31, ex + 27, ey - 10);
      ctx.stroke();
    }
    // Gentle lifted eyebrows
    ctx.strokeStyle = hair;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(ex - 22, ey - 42);
    ctx.quadraticCurveTo(ex, ey - 50, ex + 22, ey - 40);
    ctx.stroke();
  }

  // Tender warm smile
  ctx.strokeStyle = ink;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(-24, 24);
  ctx.quadraticCurveTo(0, 44, 24, 24);
  ctx.stroke();

  // Neat parted chocolate-brown front hair + glossy crown shine arcs
  ctx.fillStyle = hair;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.moveTo(-108, -46);
  ctx.bezierCurveTo(-124, -126, -72, -172, 0, -174);
  ctx.bezierCurveTo(72, -172, 124, -126, 108, -46);
  ctx.bezierCurveTo(86, -86, 48, -104, 14, -110);
  ctx.quadraticCurveTo(0, -112, -10, -106);
  ctx.bezierCurveTo(-48, -88, -86, -78, -108, -46);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = hairShine;
  ctx.lineWidth = 8.5;
  ctx.beginPath();
  ctx.moveTo(-62, -128);
  ctx.quadraticCurveTo(-24, -152, 14, -148);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(32, -142);
  ctx.quadraticCurveTo(60, -134, 76, -116);
  ctx.stroke();

  // Right arm holding glowing smartphone cleanly in front (zero awkward side twist!)
  ctx.fillStyle = teal;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.moveTo(98, 100);
  ctx.quadraticCurveTo(152, 118, 162, 196);
  ctx.quadraticCurveTo(126, 212, 86, 198);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (holdPhone) {
    // Upper-to-elbow bare arm going slightly outward
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.moveTo(106, 192);
    ctx.lineTo(132, 268);
    ctx.lineTo(176, 256);
    ctx.lineTo(154, 184);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Forearm bent cleanly inward-up to smartphone
    ctx.beginPath();
    ctx.moveTo(142, 268);
    ctx.lineTo(166, 152);
    ctx.lineTo(202, 162);
    ctx.lineTo(182, 264);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Warm softly glowing smartphone
    ctx.save();
    ctx.translate(184, 128);
    ctx.rotate(-0.16);
    ctx.fillStyle = '#252B3B';
    ctx.strokeStyle = '#18141E';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(-28, -56, 56, 108, 11);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFE9BA';
    ctx.fillRect(-20, -45, 40, 82);
    ctx.restore();
    // Crisp cartoon fingers wrapping outer edge of phone
    ctx.fillStyle = skin;
    ctx.lineWidth = 4;
    for (const [fy, fr] of [
      [112, 12],
      [130, 12],
      [148, 11],
    ] as const) {
      ctx.beginPath();
      ctx.ellipse(212, fy, fr + 3, 9.5, -0.16, 0, TAU);
      ctx.fill();
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.ellipse(158, 148, 11, 14, 0.3, 0, TAU);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.moveTo(98, 190);
    ctx.lineTo(116, 292);
    ctx.lineTo(160, 286);
    ctx.lineTo(148, 186);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}
