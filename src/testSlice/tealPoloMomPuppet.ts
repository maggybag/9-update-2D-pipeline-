// Faithful Canvas2D vector port of the user's attached teal-polo-puppet__1__ca7f3878.html SVG rig (Momo's Mom)
// Unified 756x1344 coordinate space (centerX = 378, footY = 1300), exact colors, outlines,
// gold pendant necklace, white clipped name badge, gold hoop earrings, flowing dark brown hair,
// charcoal slacks, dark flats, plus BOTH Front & Side IK rigs!

const INK = '#3d1a22';
const SKIN = '#fcc6a2';
const SKIN_SHADE = '#eaa684';
const HAIR = '#47302b';
const HAIR_SHADE = '#33211f';
const HAIR_SHINE = '#86675c';
const TOP = '#4b979e';
const TOP_DARK = '#2f6d75';
const PANT = '#5e5e63';
const SHOE = '#3f3e44';
const BLUSH = '#f0898c';
const GOLD = '#e8bb4c';
const GOLD_CHAIN = '#d9a63a';
const IRIS = '#8a5232';
const TAU = Math.PI * 2;

const pathCache = new Map<string, Path2D>();
function P(d: string): Path2D {
  let p = pathCache.get(d);
  if (!p) {
    p = new Path2D(d);
    pathCache.set(d, p);
  }
  return p;
}

function pFill(ctx: CanvasRenderingContext2D, d: string, fill: string) {
  ctx.fillStyle = fill;
  ctx.fill(P(d));
}

function pStroke(ctx: CanvasRenderingContext2D, d: string, stroke = INK, lw = 4) {
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke(P(d));
}

function pFO(ctx: CanvasRenderingContext2D, d: string, fill: string, stroke = INK, lw = 4) {
  const path = P(d);
  ctx.fillStyle = fill;
  ctx.fill(path);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke(path);
}

function drawTube(ctx: CanvasRenderingContext2D, a: number, b: number, h: number, fill: string) {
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

function drawMomMouth(
  ctx: CanvasRenderingContext2D,
  shape: 'sweet' | 'laugh' | 'open' | 'shock' | 'smirk' | 'worried' | 'grimace',
  mouthOpen = 0
) {
  if (mouthOpen > 0.22 || shape === 'open') {
    const ry = 8 + Math.max(mouthOpen, 0.35) * 14;
    ctx.fillStyle = '#7c2634';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(378, 361, 19, ry, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    return;
  }
  switch (shape) {
    case 'sweet':
      pFill(ctx, 'M358,364Q378,358 398,364Q378,386 358,364Z', '#dc7775');
      pStroke(ctx, 'M346,354Q378,373 412,353', INK, 4);
      break;
    case 'laugh':
      pFO(ctx, 'M340,345Q378,357 416,345Q410,392 378,392Q346,392 340,345Z', '#7c2634', INK, 4);
      pFill(ctx, 'M347,350Q378,361 409,350L405,361Q378,369 351,361Z', '#fff');
      break;
    case 'shock':
      ctx.fillStyle = '#7c2634';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(378, 366, 17, 23, 0, 0, TAU);
      ctx.fill();
      ctx.stroke();
      break;
    case 'smirk':
      pStroke(ctx, 'M350,362Q385,370 408,345', INK, 4);
      break;
    case 'worried':
      pStroke(ctx, 'M354,368Q378,348 402,368', INK, 4);
      break;
    case 'grimace':
      pFO(ctx, 'M344,350Q378,344 412,350Q418,377 400,376H356Q338,377 344,350Z', '#fff', INK, 4);
      pStroke(ctx, 'M344,363H412M366,350V375M390,350V375', INK, 4);
      break;
  }
}

export interface TealPoloMomOpts {
  facing?: 'front' | 'side-right' | 'side-left';
  outfit?: 'teal-polo' | 'cream-cardigan';
  pose?: 'idle' | 'walk';
  walkCycle?: number;
  gait?: number;
  expr?: 'sweet' | 'laugh' | 'shock' | 'smirk' | 'worried' | 'grimace' | 'sideeye';
  mouth?: 'sweet' | 'laugh' | 'open' | 'shock' | 'smirk' | 'worried' | 'grimace';
  holdPhoneFront?: boolean;
  hideLeftArm?: boolean;
  hideRightArm?: boolean;
  rubNeck?: boolean;
  mouthOpen?: number;
  blink?: number;
  lookX?: number;
  lookY?: number;
  headTiltDeg?: number;
  browLeft?: [number, number];
  browRight?: [number, number];
  lidLeft?: number;
  lidRight?: number;
  /** 0..1 glossy tears pooling on lower lids and cheeks */
  tears?: number;
  scale?: number;
  time?: number;
}

const EXPR_MAP: Record<
  NonNullable<TealPoloMomOpts['expr']>,
  ['sweet' | 'laugh' | 'open' | 'shock' | 'smirk' | 'worried' | 'grimace', number, number, number, number]
> = {
  sweet: ['sweet', 0, 0, 0, 0],
  laugh: ['laugh', -6, 0, 0.3, 0],
  shock: ['shock', -16, -4, 0, 0],
  smirk: ['smirk', 0, 8, 0.28, 4],
  worried: ['worried', -4, -14, 0, 0],
  grimace: ['grimace', 3, -9, 0.15, 0],
  sideeye: ['smirk', 4, 6, 0.4, -13],
};

// Anchored at foot center (x, y), exact match to SVG rig (centerX = 378, footY = 1300)
export function drawTealPoloMomPuppet(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  opts: TealPoloMomOpts = {}
) {
  const {
    facing = 'front',
    outfit = 'teal-polo',
    pose = 'idle',
    walkCycle,
    gait: gaitOverride,
    expr = 'sweet',
    mouth: mouthOverride,
    holdPhoneFront = false,
    hideLeftArm = false,
    hideRightArm = false,
    rubNeck = false,
    mouthOpen = 0,
    blink = 0,
    lookX: rawLookX = 0,
    lookY = 0,
    headTiltDeg = 0,
    browLeft,
    browRight,
    lidLeft,
    lidRight,
    tears = 0,
    scale = 0.78,
    time = 0,
  } = opts;

  const isCardi = outfit === 'cream-cardigan';
  const isWalk = pose === 'walk';
  const gait = gaitOverride ?? (isWalk ? 1 : 0);
  const phase = walkCycle !== undefined ? ((walkCycle % 1) + 1) % 1 : isWalk ? (time / 1.05) % 1 : 0;
  const walkSin = Math.sin(phase * TAU);
  const walkBounce = -Math.abs(Math.cos(phase * TAU)) * 12 * gait;
  const topFill = isCardi ? '#f3b5a0' : TOP;
  const cardiFill = '#f3ead6';
  const cardiShade = '#dfd1b8';
  const pantFill = isCardi ? '#4f7698' : PANT;
  const [defaultMouth, browY, browTilt, exprLid, exprLookX] = EXPR_MAP[expr];
  const mouth = mouthOverride ?? defaultMouth;
  const baseLid = blink > 0.78 ? 1 : Math.max(exprLid, blink);
  const lookX = rawLookX + exprLookX;
  const breath = isWalk ? 0 : (Math.sin(time * 2.0) + 1) * 2.5;
  const dy = -breath;
  const totalHeadTilt = Math.sin(time * 1.1) * 0.9 + headTiltDeg;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  if (facing === 'side-left') ctx.scale(-1, 1);
  ctx.translate(-378, -1300);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (facing === 'front') {
    ctx.translate(walkSin * 8 * gait, walkBounce);
    // ── Back hair (locked to head neck pivot!) ──
    ctx.save();
    ctx.translate(0, dy);
    ctx.translate(378, 405);
    ctx.rotate((totalHeadTilt * Math.PI) / 180);
    ctx.translate(-378, -405);
    pFO(
      ctx,
      'M378,60C270,60 235,130 228,230C222,330 205,400 192,440Q205,438 212,430Q210,455 228,472Q232,455 245,450Q260,485 300,485H456Q496,485 511,450Q522,458 526,476Q546,455 545,432Q550,442 558,440C540,390 532,330 528,230C520,130 486,60 378,60Z',
      HAIR
    );
    pFill(ctx, 'M260,340C250,400 258,450 300,470H456C498,450 506,400 496,340Z', HAIR_SHADE);
    ctx.restore();

    // ── Legs (mirrored with real alternating walk lift & stride!) ──
    for (const mirror of [false, true]) {
      const legWave = (mirror ? -walkSin : walkSin) * gait;
      const lift = Math.max(0, legWave);
      const plant = Math.max(0, -legWave);
      ctx.save();
      if (mirror) {
        ctx.translate(756, 0);
        ctx.scale(-1, 1);
      }
      ctx.translate(316, 785);
      ctx.rotate((-3.2 * plant * Math.PI) / 180);
      ctx.translate(-316, -785);
      ctx.translate(0, -lift * 46);
      // Ankle & flat shoe
      ctx.save();
      ctx.translate(0, -lift * 26);
      pFO(ctx, 'M298,1200C300,1230 298,1245 296,1260H340C336,1240 336,1220 338,1200Z', SKIN);
      pFO(
        ctx,
        'M298,1238C280,1250 274,1280 284,1295Q315,1310 348,1296C360,1275 352,1245 336,1238Q318,1262 298,1238Z',
        SHOE
      );
      pStroke(ctx, 'M284,1285Q316,1298 350,1285');
      ctx.restore();
      // Lower leg slacks / blue jeans
      ctx.fillStyle = pantFill;
      ctx.beginPath();
      ctx.arc(316, 1010, 33, 0, TAU);
      ctx.fill();
      pFill(ctx, 'M283,1005C282,1080 282,1150 283,1215Q315,1230 344,1215C344,1150 347,1080 350,1005Z', pantFill);
      pStroke(ctx, 'M283,1008C282,1080 282,1150 283,1215Q315,1230 344,1215C344,1150 347,1080 350,1008');
      if (isCardi) {
        pFO(ctx, 'M280,1194Q313,1208 346,1194L345,1218Q313,1232 281,1218Z', '#6a8fb0', INK, 3.5);
      }
      // Upper leg slacks / blue jeans
      pFill(ctx, 'M277,790C268,860 282,930 283,1012Q316,1030 350,1012C354,940 372,880 378,840V790Z', pantFill);
      pStroke(ctx, 'M277,790C268,860 282,930 283,1010M378,840C372,880 354,940 350,1010');
      ctx.restore();
    }

    // ── Torso (neck, shadow, inner fill) ──
    ctx.save();
    ctx.translate(0, dy);
    pFO(ctx, 'M350,385V450L320,480V520H436V480L406,450V385Z', SKIN);
    pFill(ctx, 'M352,398Q378,422 404,398V412Q378,442 352,412Z', SKIN_SHADE);
    pFill(ctx, 'M292,600H464L472,800H284Z', topFill);
    ctx.restore();

    // ── Hips / slacks or blue jeans waist ──
    pFO(
      ctx,
      'M280,735Q378,725 476,735C485,770 486,800 482,825Q430,830 390,815L378,840L366,815Q326,830 274,825C270,800 271,770 280,735Z',
      pantFill
    );
    pStroke(ctx, 'M378,755V840M282,788Q302,778 305,750M474,788Q454,778 451,750');

    if (isCardi) {
      // Soft peach scoop-neck tee + cream open cardigan (matches mom-cream-cardigan.png!)
      ctx.save();
      ctx.translate(0, dy);
      pFO(
        ctx,
        'M340,450Q378,484 416,450L446,482L450,746Q378,766 306,746L310,482Z',
        '#f3b5a0'
      );
      pStroke(ctx, 'M342,462Q378,494 414,462', '#df9b84', 4);
      // Left open cardigan panel
      pFO(
        ctx,
        'M338,448C302,462 276,476 268,504L262,768Q302,782 346,776L348,476Z',
        cardiFill
      );
      pFO(ctx, 'M328,452L348,454L346,776H326Z', cardiShade, INK, 3);
      // Right open cardigan panel
      pFO(
        ctx,
        'M418,448C454,462 480,476 488,504L494,768Q454,782 410,776L408,476Z',
        cardiFill
      );
      pFO(ctx, 'M408,454L428,452L430,776H410Z', cardiShade, INK, 3);
      // Ribbed bottom hems
      pStroke(ctx, 'M274,752v20M294,756v20M314,758v18M442,758v18M462,756v20M482,752v20', '#c9b89b', 3);
      ctx.restore();
    } else {
      // ── Teal polo shirt, collar, gold pendant necklace & clipped white name badge ──
      ctx.save();
      ctx.translate(0, dy);
      pFO(
        ctx,
        'M345,448C320,470 285,470 272,495L290,545C305,600 305,640 295,675C282,710 280,735 279,752Q378,775 478,752C475,720 470,700 462,675C450,640 452,600 466,545L484,495C470,470 436,470 411,448L378,500Z',
        TOP
      );
      pStroke(ctx, 'M350,607Q380,595 412,609M368,500V550H390V500');
      // Gold chain + pendant
      pStroke(ctx, 'M348,442Q355,466 378,470Q400,466 408,442', GOLD_CHAIN, 3);
      ctx.fillStyle = GOLD;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(378, 472, 6, 0, TAU);
      ctx.fill();
      ctx.stroke();
      // Polo collar flaps
      pFO(
        ctx,
        'M346,440L320,468L325,495Q355,488 378,505Q358,470 346,440ZM410,440L436,468L431,495Q401,488 378,505Q398,470 410,440Z',
        TOP
      );
      // Two dark teal polo buttons
      for (const by of [520, 540]) {
        ctx.fillStyle = TOP_DARK;
        ctx.beginPath();
        ctx.arc(379, by, 4, 0, TAU);
        ctx.fill();
        ctx.stroke();
      }
      // Clipped white name badge
      pFO(ctx, 'M408,528Q430,525 450,528Q456,541 450,555Q430,558 408,555Q402,541 408,528Z', '#fff');
      ctx.fillStyle = '#b9b4c4';
      ctx.beginPath();
      ctx.ellipse(428, 524, 6, 9, 0, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // ── Arms (mirrored left & right, with optional holdPhoneFront right arm!) ──
    for (const mirror of [false, true]) {
      if (!mirror && hideLeftArm) continue;
      if (mirror && hideRightArm) continue;
      ctx.save();
      ctx.translate(0, dy);
      if (mirror && holdPhoneFront) {
        // Screen-right arm bent naturally holding glowing smartphone right in front!
        ctx.fillStyle = SKIN;
        ctx.strokeStyle = INK;
        ctx.lineWidth = 4.5;
        // Upper arm from shoulder cap to elbow
        ctx.beginPath();
        ctx.moveTo(466, 566);
        ctx.lineTo(526, 650);
        ctx.lineTo(564, 636);
        ctx.lineTo(510, 558);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Forearm bent cleanly up to smartphone
        ctx.beginPath();
        ctx.moveTo(526, 650);
        ctx.lineTo(508, 514);
        ctx.lineTo(546, 518);
        ctx.lineTo(564, 636);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Matching teal short sleeve cap
        pFO(ctx, 'M444,472C481,475 494,495 500,515L516,575Q491,595 458,592L444,540Z', TOP);
        pStroke(ctx, 'M511,562Q486,580 456,578');
        // Softly glowing smartphone angled gently toward Mom's eyes
        ctx.save();
        ctx.translate(534, 492);
        ctx.rotate(-0.14);
        ctx.fillStyle = '#252B3B';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.roundRect(-27, -54, 54, 104, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FFE9BA';
        ctx.fillRect(-19, -43, 38, 78);
        ctx.restore();
        // Clean rounded cartoon fingers wrapping outer edge of phone
        ctx.fillStyle = SKIN;
        ctx.lineWidth = 4;
        for (const [fy, fr] of [
          [476, 12],
          [494, 12],
          [512, 11],
        ] as const) {
          ctx.beginPath();
          ctx.ellipse(560, fy, fr + 2, 9.5, -0.14, 0, TAU);
          ctx.fill();
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.ellipse(508, 516, 10, 13, 0.28, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        continue;
      }
      if (mirror) {
        ctx.translate(756, 0);
        ctx.scale(-1, 1);
      }
      pFO(
        ctx,
        'M209,768C200,785 185,805 188,838Q197,845 201,828L208,812Q200,840 208,843Q216,843 220,822Q216,842 224,838Q232,832 234,805L236,798Q240,825 250,818Q254,795 238,770Z',
        SKIN
      );
      ctx.fillStyle = SKIN;
      ctx.beginPath();
      ctx.arc(252, 655, 20, 0, TAU);
      ctx.fill();
      if (isCardi) {
        // Long cream cardigan sleeve with ribbed cuff
        pFO(ctx, 'M304,474C268,480 250,504 242,544L228,650L206,746Q228,764 252,756L278,660L302,546Z', cardiFill);
        pFO(ctx, 'M206,736Q228,754 254,746L250,770Q224,778 202,758Z', cardiShade);
        pStroke(ctx, 'M216,746v18M229,750v18M242,750v18', '#c9b89b', 2.8);
      } else {
        pFill(ctx, 'M232,650C226,695 215,730 208,772L239,778C250,735 264,695 272,660Z', SKIN);
        pStroke(ctx, 'M232,650C226,695 215,730 209,770M272,660C264,695 250,735 238,776');
        pFill(ctx, 'M252,575L232,652Q250,672 272,662L295,590Z', SKIN);
        pStroke(ctx, 'M252,580L232,650M295,590L272,660');
        pFO(ctx, 'M312,472C275,475 262,495 256,515L240,575Q265,595 298,592L312,540Z', TOP);
        pStroke(ctx, 'M245,562Q270,580 300,578');
      }
      ctx.restore();
    }

    // ── Head rig ──
    ctx.save();
    ctx.translate(0, dy);
    ctx.translate(378, 405);
    ctx.rotate((totalHeadTilt * Math.PI) / 180);
    ctx.translate(-378, -405);

    pFO(
      ctx,
      'M258,270C235,250 218,270 224,298C230,325 250,335 264,325ZM498,270C521,250 538,270 532,298C526,325 506,335 492,325Z',
      SKIN
    );
    pFO(
      ctx,
      'M250,210C250,120 300,95 378,95C456,95 506,120 506,210C510,300 495,340 465,368C435,395 405,406 378,406C351,406 321,395 291,368C261,340 246,300 250,210Z',
      SKIN
    );
    pStroke(ctx, 'M234,285Q250,285 248,305M522,285Q506,285 508,305', INK, 3);
    ctx.save();
    ctx.globalAlpha = 0.65;
    ctx.fillStyle = BLUSH;
    ctx.beginPath();
    ctx.ellipse(291, 327, 23, 14, 0, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(462, 327, 23, 14, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
    pStroke(ctx, 'M372,318Q367,332 382,329');

    // Eyes (mirrored)
    for (const mirror of [false, true]) {
      ctx.save();
      if (mirror) {
        ctx.translate(752, 0);
        ctx.scale(-1, 1);
      }
      ctx.fillStyle = '#fff';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.ellipse(315, 280, 36, 35, 0, 0, TAU);
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.beginPath();
      ctx.ellipse(315, 280, 36, 35, 0, 0, TAU);
      ctx.clip();
      ctx.save();
      if (mirror) {
        ctx.translate(630 - lookX, lookY);
        ctx.scale(-1, 1);
      } else {
        ctx.translate(lookX, lookY);
      }
      ctx.fillStyle = IRIS;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(317, 281, 23, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#2a1518';
      ctx.beginPath();
      ctx.arc(317, 281, 12, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(326, 271, 6, 0, TAU);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(308, 292, 3, 0, TAU);
      ctx.fill();
      ctx.restore();
      const eyeLid = mirror ? (lidRight ?? baseLid) : (lidLeft ?? baseLid);
      if (eyeLid > 0.01) {
        ctx.fillStyle = SKIN;
        ctx.fillRect(276, 242, 80, eyeLid * 78);
      }
      ctx.restore();

      if (eyeLid > 0.9) {
        pStroke(ctx, 'M280,283Q315,308 350,283', INK, 6);
      } else {
        pFO(
          ctx,
          'M262,249L282,255C300,238 340,240 352,274C333,251 303,247 283,268Z',
          INK,
          INK,
          3
        );
      }
      if (tears > 0.05) {
        // Glossy wet tear rim pooling on lower lid + cheek drop
        ctx.save();
        ctx.globalAlpha = Math.min(1, tears);
        ctx.fillStyle = '#9BE4FF';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(314, 311, 20, 7, 0, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(298, 326, 7, 10, -0.25, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(308, 309, 3.2, 0, TAU);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    // Mouth
    ctx.save();
    ctx.translate(378, 357);
    ctx.scale(0.85, 0.85);
    ctx.translate(-378, -362);
    drawMomMouth(ctx, mouth, mouthOpen);
    ctx.restore();

    // Front hair bangs + glossy shine arcs
    pFO(
      ctx,
      'M378,48C280,48 230,120 228,220C225,310 215,390 192,440Q215,442 235,420C260,380 250,320 255,265C258,215 275,200 295,190C340,180 390,150 415,115C425,160 465,195 495,215C505,250 500,300 502,350C505,390 525,425 558,440C535,390 530,320 528,220C525,120 475,48 378,48Z',
      HAIR
    );
    pStroke(ctx, 'M370,165Q400,140 415,115');
    pStroke(ctx, 'M272,125Q295,95 325,85M455,100Q490,118 500,145', HAIR_SHINE, 10);

    // Gold hoop earrings
    for (const ex of [248, 506]) {
      ctx.beginPath();
      ctx.arc(ex, 338, 13, 0, TAU);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 12;
      ctx.stroke();
      ctx.strokeStyle = GOLD;
      ctx.lineWidth = 6;
      ctx.stroke();
    }

    // Eyebrows
    for (const mirror of [false, true]) {
      const bY = mirror ? (browRight?.[0] ?? browY) : (browLeft?.[0] ?? browY);
      const bT = mirror ? (browRight?.[1] ?? browTilt) : (browLeft?.[1] ?? browTilt);
      ctx.save();
      if (mirror) {
        ctx.translate(752, 0);
        ctx.scale(-1, 1);
      }
      ctx.translate(0, bY);
      ctx.translate(315, 220);
      ctx.rotate((bT * Math.PI) / 180);
      ctx.translate(-315, -220);
      pFO(ctx, 'M283,229Q305,207 346,216Q348,224 340,223Q310,218 283,229Z', '#3d2422');
      ctx.restore();
    }

    ctx.restore();
    ctx.restore();
    return;
  }

  // ── SIDE RIGHT (exact SVG side rig + real articulated stride when walking!) ──
  const neckRub = rubNeck ? Math.sin(time * 3.2) * 4 : 0;
  const sideSwing = Math.sin(phase * TAU) * gait;
  const sideBob = -Math.abs(Math.cos(phase * TAU)) * 18 * gait;

  const drawSideLeg = (hx: number, near: boolean) => {
    const legPhase = near ? sideSwing : -sideSwing;
    const thighDeg = legPhase * 28;
    const kneeDeg = Math.max(0, -legPhase) * 32 + Math.max(0, legPhase) * 10;
    const footDeg = -thighDeg * 0.45 - kneeDeg * 0.4;
    ctx.save();
    if (!near) ctx.filter = 'brightness(0.85)';
    ctx.translate(hx, 800 + sideBob);
    ctx.rotate((thighDeg * Math.PI) / 180);
    drawTube(ctx, 40, 29, 215, pantFill);
    ctx.translate(0, 215);
    ctx.rotate((kneeDeg * Math.PI) / 180);
    drawTube(ctx, 29, 23, 215, pantFill);
    ctx.translate(0, 222);
    ctx.rotate((footDeg * Math.PI) / 180);
    pFO(ctx, 'M-14,-20V30H16V-20Z', SKIN);
    pFO(ctx, 'M-24,12Q-40,45 -30,70Q25,80 75,70Q88,45 45,38Q22,34 16,12Q-4,32 -24,12Z', SHOE);
    ctx.restore();
  };

  const drawSideArm = (ax: number, near: boolean) => {
    if (near && hideRightArm) return;
    if (!near && hideLeftArm) return;
    const armPhase = near ? -sideSwing : sideSwing;
    ctx.save();
    if (!near) ctx.filter = 'brightness(0.85)';
    ctx.translate(ax, 505 + dy + sideBob);
    if (near && rubNeck) {
      // Gentle weary neck-rubbing pose placing hand cleanly at side/back of neck (416, 461)
      ctx.rotate((-62 * Math.PI) / 180);
      drawTube(ctx, 23, 18, 132, isCardi ? cardiFill : SKIN);
      pFO(ctx, 'M-30,0C-30,-36 30,-36 30,0L26,80Q0,90 -26,80Z', isCardi ? cardiFill : TOP);
      ctx.translate(0, 132);
      ctx.rotate(((-152 + neckRub * 1.2) * Math.PI) / 180);
      drawTube(ctx, 18, 15, 128, isCardi ? cardiFill : SKIN);
      ctx.translate(0, 128);
      pFO(ctx, 'M-14,-6C-20,25 -16,58 -2,70Q12,72 8,54L10,36Q24,48 28,38Q24,20 14,8L14,-6Z', SKIN);
      ctx.restore();
      return;
    }
    ctx.rotate((armPhase * 22 * Math.PI) / 180);
    drawTube(ctx, 23, 18, 140, isCardi ? cardiFill : SKIN);
    pFO(ctx, 'M-30,0C-30,-36 30,-36 30,0L26,80Q0,90 -26,80Z', isCardi ? cardiFill : TOP);
    ctx.translate(0, 140);
    ctx.rotate(((-10 - Math.max(0, armPhase) * 14) * Math.PI) / 180);
    drawTube(ctx, 18, 15, 125, isCardi ? cardiFill : SKIN);
    ctx.translate(0, 125);
    pFO(ctx, 'M-14,-6C-20,25 -16,60 -3,72Q12,74 8,55L10,38Q24,50 28,40Q24,22 14,8L14,-6Z', SKIN);
    ctx.restore();
  };

  // Back hair (locked to side head neck pivot!)
  ctx.save();
  ctx.translate(0, dy + sideBob);
  ctx.translate(385, 405);
  ctx.rotate((totalHeadTilt * 0.4 * Math.PI) / 180);
  ctx.translate(-385, -405);
  pFO(
    ctx,
    'M390,60C290,60 255,140 258,250C260,340 240,420 215,460Q260,490 300,470Q350,495 390,460L420,200Z',
    HAIR
  );
  ctx.restore();

  // Far arm & legs
  drawSideArm(385, false);
  drawSideLeg(372, false);
  drawSideLeg(385, true);

  // Body
  ctx.save();
  ctx.translate(0, dy + sideBob);
  pFO(ctx, 'M362,385V460H406V390Z', SKIN);
  pFO(ctx, 'M335,740H425Q448,805 420,840Q375,865 335,838Q315,800 335,740Z', pantFill);
  pFO(
    ctx,
    'M355,448C315,465 318,540 335,610C345,660 318,710 322,760Q375,775 432,756C420,690 420,660 438,610Q475,530 415,455Z',
    isCardi ? cardiFill : TOP
  );
  pFO(ctx, 'M355,448L392,492L420,455L400,445Z', isCardi ? '#f3b5a0' : TOP);
  ctx.restore();

  // Near arm
  drawSideArm(372, true);

  // Side head
  ctx.save();
  ctx.translate(0, dy + sideBob);
  ctx.translate(385, 405);
  ctx.rotate((totalHeadTilt * 0.4 * Math.PI) / 180);
  ctx.translate(-385, -405);

  pFO(
    ctx,
    'M285,200C290,90 450,75 490,180C500,215 494,250 500,285L515,318Q510,330 495,328C495,370 465,400 420,405C355,410 285,320 285,200Z',
    SKIN
  );
  ctx.save();
  ctx.globalAlpha = 0.65;
  ctx.fillStyle = BLUSH;
  ctx.beginPath();
  ctx.ellipse(445, 335, 22, 13, 0, 0, TAU);
  ctx.fill();
  ctx.restore();

  // Side eye
  ctx.fillStyle = '#fff';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(452, 280, 26, 35, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();
  if (baseLid > 0.9) {
    pStroke(ctx, 'M426,284Q452,312 478,284', INK, 5);
  } else {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(452, 280, 26, 35, 0, 0, TAU);
    ctx.clip();
    ctx.fillStyle = IRIS;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(457 + lookX * 0.5, 281 + lookY * 0.7, 14, 20, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#132a33';
    ctx.beginPath();
    ctx.ellipse(459 + lookX * 0.5, 281 + lookY * 0.7, 7, 11, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(463 + lookX * 0.5, 272 + lookY * 0.7, 5, 0, TAU);
    ctx.fill();
    if (baseLid > 0.01) {
      ctx.fillStyle = SKIN;
      ctx.fillRect(426, 244, 52, baseLid * 78);
    }
    ctx.restore();
    pFO(ctx, 'M412,250L430,256Q452,232 480,266Q452,246 426,270Z', INK, INK, 3);
  }

  // Brow
  ctx.save();
  ctx.translate(0, browY);
  ctx.translate(453, 222);
  ctx.rotate((browTilt * 0.4 * Math.PI) / 180);
  ctx.translate(-453, -222);
  pFO(ctx, 'M425,226Q448,205 486,218Q488,228 480,226Q450,218 425,226Z', '#3d2422');
  ctx.restore();

  // Side mouth
  ctx.save();
  ctx.translate(475, 360);
  ctx.scale(0.45, 0.62);
  ctx.translate(-378, -361);
  drawMomMouth(ctx, mouth, mouthOpen);
  ctx.restore();

  // Side hair, ear & gold hoop earring
  pFO(
    ctx,
    'M390,55C280,55 240,140 245,250C248,340 232,420 210,455Q290,480 345,440C370,400 360,330 370,270C385,220 430,190 445,140C455,175 480,195 500,205C515,110 465,55 390,55Z',
    HAIR
  );
  pFO(ctx, 'M372,270C350,255 335,285 347,312Q360,335 378,318Z', SKIN);
  ctx.beginPath();
  ctx.arc(360, 340, 13, 0, TAU);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 12;
  ctx.stroke();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 6;
  ctx.stroke();

  ctx.restore();
  ctx.restore();
}
