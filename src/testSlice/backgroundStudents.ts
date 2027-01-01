// Natural Teen-Proportioned Vector Background Students (Full-Body + Waist-Up!)
// Designed to match Momo, Tori & Ms. Cole's clean flat 2D ink aesthetic WITHOUT looking
// childish/chibi or legless — real legs, jeans/skirts, sneakers, backpacks, natural eyelines,
// and optional props (sketchbook, paintbrush) for authentic movie staging!

export type BgStudentId = 'maya' | 'leo' | 'zoe' | 'sam' | 'dev' | 'chloe' | 'nina';

interface BgStudentSpec {
  skin: string;
  skinShade: string;
  hair: string;
  hairHi: string;
  top: string;
  topShade: string;
  accent: string;
  pants: string;
  pantsShade: string;
  shoe: string;
  backpack: string;
  eye: string;
  ink: string;
  style: 'bob' | 'short' | 'curly' | 'ponytail';
  isSkirt?: boolean;
}

const SPECS: Record<BgStudentId, BgStudentSpec> = {
  maya: {
    skin: '#f2ba99',
    skinShade: '#dc9c78',
    hair: '#2d232e',
    hairHi: '#5a495c',
    top: '#4f86b8',
    topShade: '#396894',
    accent: '#f6f1e6',
    pants: '#445873',
    pantsShade: '#314258',
    shoe: '#e8e4dc',
    backpack: '#c96f7b',
    eye: '#3e5e4d',
    ink: '#2d1520',
    style: 'bob',
  },
  leo: {
    skin: '#ecc09f',
    skinShade: '#d49d79',
    hair: '#8d4c30',
    hairHi: '#b87250',
    top: '#5f8b6f',
    topShade: '#456a52',
    accent: '#e6decb',
    pants: '#3f4656',
    pantsShade: '#2d3340',
    shoe: '#d9d3c7',
    backpack: '#4a5568',
    eye: '#3e5573',
    ink: '#2d1520',
    style: 'short',
  },
  zoe: {
    skin: '#9d684a',
    skinShade: '#815035',
    hair: '#22171b',
    hairHi: '#4a353b',
    top: '#9573be',
    topShade: '#725398',
    accent: '#f2d37c',
    pants: '#49617d',
    pantsShade: '#344962',
    shoe: '#f2efe9',
    backpack: '#d9a452',
    eye: '#3b251c',
    ink: '#241219',
    style: 'curly',
    isSkirt: true,
  },
  sam: {
    skin: '#f4c7a6',
    skinShade: '#ddaa85',
    hair: '#5a3a29',
    hairHi: '#855b42',
    top: '#c96c62',
    topShade: '#a45047',
    accent: '#fff5e0',
    pants: '#3d4c63',
    pantsShade: '#2b374a',
    shoe: '#e5dfd5',
    backpack: '#627d73',
    eye: '#4b3b30',
    ink: '#2d1520',
    style: 'ponytail',
  },
  dev: {
    skin: '#c68863',
    skinShade: '#a86e4b',
    hair: '#1e191c',
    hairHi: '#42383e',
    top: '#d48244',
    topShade: '#b0642c',
    accent: '#fff3d6',
    pants: '#344055',
    pantsShade: '#242d3d',
    shoe: '#edeae4',
    backpack: '#4a5568',
    eye: '#2d1c15',
    ink: '#221219',
    style: 'short',
  },
  chloe: {
    skin: '#f6ceb0',
    skinShade: '#e0ad88',
    hair: '#c98842',
    hairHi: '#e6ae6b',
    top: '#e06c8e',
    topShade: '#b94e6f',
    accent: '#fff6fa',
    pants: '#445978',
    pantsShade: '#304159',
    shoe: '#f7f4f0',
    backpack: '#7da8d6',
    eye: '#4b7396',
    ink: '#2d1520',
    style: 'ponytail',
    isSkirt: true,
  },
  nina: {
    skin: '#84543a',
    skinShade: '#693f28',
    hair: '#1c1518',
    hairHi: '#3d2f35',
    top: '#3da09c',
    topShade: '#2a7b77',
    accent: '#ffefc2',
    pants: '#3c3e52',
    pantsShade: '#2a2b3b',
    shoe: '#eae6de',
    backpack: '#d46c5c',
    eye: '#261712',
    ink: '#201016',
    style: 'bob',
  },
};

export interface BgStudentOpts {
  expr?: 'smile' | 'focused' | 'neutral' | 'admire';
  lookX?: number; // -1..1
  blink?: number; // 0..1
  walkPhase?: number; // radians — drives real walking leg stride & arm swing!
  gesturePhase?: number; // radians — gentle clapping/waving motion
  facing?: 1 | -1;
  scale?: number; // 1.0 => ~460px tall head-to-toe grounded at (cx, footY)
  prop?:
    | 'none'
    | 'sketchbook'
    | 'brush'
    | 'backpack'
    | 'coffee'
    | 'apple'
    | 'clap'
    | 'wave'
    | 'phone-snap';
  shadow?: boolean;
  headTiltDeg?: number;
}

// Draws FULL-BODY teen student grounded solidly at (cx, footY)!
// Always has real legs, knees, shoes & backpack option — NEVER floating legless stubs!
export function drawBgStudent(
  ctx: CanvasRenderingContext2D,
  id: BgStudentId,
  cx: number,
  footY: number,
  opts: BgStudentOpts = {}
) {
  const s = SPECS[id];
  const {
    expr = 'smile',
    lookX = 0.25,
    blink = 0,
    walkPhase = 0,
    gesturePhase = 0,
    facing = 1,
    scale = 1,
    prop = 'none',
    shadow = true,
    headTiltDeg = 0,
  } = opts;

  const isWalking = walkPhase !== 0;
  const stride = isWalking ? Math.sin(walkPhase) : 0;
  const bob = isWalking
    ? Math.abs(Math.sin(walkPhase)) * 7
    : prop === 'clap' || prop === 'wave'
      ? Math.abs(Math.sin(gesturePhase * 0.5)) * 4
      : 0;

  // Ground contact shadow anchored directly at footY
  if (shadow) {
    ctx.save();
    ctx.fillStyle = 'rgba(20, 14, 24, 0.24)';
    ctx.beginPath();
    ctx.ellipse(cx, footY - 2, 46 * scale, 10 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.save();
  ctx.translate(cx, footY - bob);
  ctx.scale(scale * facing, scale);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = s.ink;
  ctx.lineWidth = 4.6;

  // Optional backpack behind shoulders
  if (prop === 'backpack') {
    ctx.fillStyle = s.backpack;
    ctx.beginPath();
    ctx.roundRect(-58, -326, 46, 112, 16);
    ctx.fill();
    ctx.stroke();
    // Pocket detail
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    ctx.beginPath();
    ctx.roundRect(-56, -264, 34, 40, 10);
    ctx.fill();
  }

  // ── 1. FULL LEGS & SNEAKERS (Real 1:4.8 teen proportions!) ─────────────────
  const drawLeg = (hipX: number, swingDeg: number, isBack: boolean) => {
    ctx.save();
    ctx.translate(hipX, -184);
    ctx.rotate((swingDeg * Math.PI) / 180);

    // Thigh + calf tapered teen leg
    ctx.fillStyle = s.isSkirt
      ? isBack
        ? s.skinShade
        : s.skin
      : isBack
        ? s.pantsShade
        : s.pants;
    ctx.beginPath();
    ctx.moveTo(-18, 0);
    ctx.lineTo(18, 0);
    ctx.lineTo(14, 166);
    ctx.lineTo(-14, 166);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cute white sock cuff for skirted outfit
    if (s.isSkirt) {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-14, 134, 28, 32);
      ctx.strokeRect(-14, 134, 28, 32);
    }

    // Grounded chunky sneaker
    ctx.fillStyle = s.shoe;
    ctx.beginPath();
    ctx.moveTo(-16, 158);
    ctx.lineTo(16, 158);
    ctx.quadraticCurveTo(34, 164, 32, 182);
    ctx.lineTo(-18, 182);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Rubber sole line
    ctx.beginPath();
    ctx.moveTo(-16, 175);
    ctx.lineTo(31, 175);
    ctx.stroke();

    ctx.restore();
  };

  drawLeg(-14, -stride * 18, true);
  drawLeg(14, stride * 18, false);

  // Back arm (swings on walk, or raises to clap!)
  ctx.save();
  ctx.translate(-34, -310);
  if (prop === 'clap') {
    const clapAmt = Math.sin(gesturePhase * 2) * 8;
    ctx.rotate(((-108 + clapAmt) * Math.PI) / 180);
  } else {
    ctx.rotate((stride * 14 * Math.PI) / 180);
  }
  ctx.fillStyle = s.topShade;
  ctx.beginPath();
  ctx.roundRect(-14, -8, 28, 118, 14);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = s.skinShade;
  ctx.beginPath();
  ctx.arc(0, 112, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Optional pleated skirt
  if (s.isSkirt) {
    ctx.fillStyle = s.pants;
    ctx.beginPath();
    ctx.moveTo(-40, -206);
    ctx.lineTo(40, -206);
    ctx.lineTo(54, -138);
    ctx.lineTo(-54, -138);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-16, -204);
    ctx.lineTo(-22, -138);
    ctx.moveTo(16, -204);
    ctx.lineTo(22, -138);
    ctx.stroke();
  }

  // ── 2. TORSO (Slimmer believable teen hoodie/sweater!) ──────────────────────
  ctx.fillStyle = s.top;
  ctx.beginPath();
  ctx.moveTo(-44, -182);
  ctx.lineTo(-42, -304);
  ctx.quadraticCurveTo(-38, -328, -14, -332);
  ctx.lineTo(14, -332);
  ctx.quadraticCurveTo(38, -328, 42, -304);
  ctx.lineTo(44, -182);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = s.topShade;
  ctx.fillRect(-46, -334, 22, 156);
  // Subtle collar / hem stripe
  ctx.fillStyle = s.accent;
  ctx.beginPath();
  ctx.arc(0, -330, 18, 0, Math.PI);
  ctx.fill();
  ctx.fillRect(-46, -196, 92, 14);
  ctx.restore();
  ctx.stroke();

  // Backpack shoulder strap
  if (prop === 'backpack') {
    ctx.strokeStyle = s.backpack;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(-22, -326);
    ctx.quadraticCurveTo(-16, -278, -22, -234);
    ctx.stroke();
    ctx.strokeStyle = s.ink;
    ctx.lineWidth = 4.6;
  }

  // Front arm (swinging naturally or holding sketchbook / paintbrush!)
  ctx.save();
  ctx.translate(32, -306);
  if (prop === 'sketchbook') {
    ctx.rotate((-24 * Math.PI) / 180);
    ctx.fillStyle = s.top;
    ctx.beginPath();
    ctx.roundRect(-13, -6, 26, 96, 13);
    ctx.fill();
    ctx.stroke();
    // Held sketchbook!
    ctx.fillStyle = '#F7EFE0';
    ctx.beginPath();
    ctx.roundRect(-16, 62, 54, 68, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = s.accent;
    ctx.fillRect(-10, 62, 8, 68);
    ctx.fillStyle = s.skin;
    ctx.beginPath();
    ctx.arc(8, 92, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (prop === 'brush') {
    ctx.rotate((-48 * Math.PI) / 180);
    ctx.fillStyle = s.top;
    ctx.beginPath();
    ctx.roundRect(-13, -6, 26, 98, 13);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#7C5335';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(0, 96);
    ctx.lineTo(38, 128);
    ctx.stroke();
    ctx.strokeStyle = s.ink;
    ctx.lineWidth = 4.6;
    ctx.fillStyle = s.skin;
    ctx.beginPath();
    ctx.arc(0, 96, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (prop === 'coffee') {
    ctx.rotate((-74 * Math.PI) / 180);
    ctx.fillStyle = s.top;
    ctx.beginPath();
    ctx.roundRect(-13, -6, 26, 98, 13);
    ctx.fill();
    ctx.stroke();
    // Gift iced coffee cup with lid & straw!
    ctx.save();
    ctx.translate(4, 108);
    ctx.rotate((74 * Math.PI) / 180);
    ctx.fillStyle = '#E8D0B4';
    ctx.beginPath();
    ctx.moveTo(-18, -32);
    ctx.lineTo(18, -32);
    ctx.lineTo(13, 22);
    ctx.lineTo(-13, 22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Coffee sleeve
    ctx.fillStyle = '#9C6B43';
    ctx.fillRect(-16, -8, 32, 16);
    ctx.strokeRect(-16, -8, 32, 16);
    // Dome lid + green straw
    ctx.fillStyle = '#F7FBFF';
    ctx.beginPath();
    ctx.arc(0, -32, 18, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#38A169';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(4, -36);
    ctx.lineTo(10, -64);
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = s.ink;
    ctx.lineWidth = 4.6;
    ctx.fillStyle = s.skin;
    ctx.beginPath();
    ctx.arc(4, 102, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (prop === 'apple') {
    ctx.rotate((-78 * Math.PI) / 180);
    ctx.fillStyle = s.top;
    ctx.beginPath();
    ctx.roundRect(-13, -6, 26, 98, 13);
    ctx.fill();
    ctx.stroke();
    ctx.save();
    ctx.translate(8, 110);
    ctx.rotate((78 * Math.PI) / 180);
    // Bright glossy red teacher apple!
    ctx.fillStyle = '#E53E3E';
    ctx.beginPath();
    ctx.arc(-6, 0, 14, 0, Math.PI * 2);
    ctx.arc(6, 0, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#48BB78';
    ctx.beginPath();
    ctx.ellipse(8, -16, 10, 5, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = s.skin;
    ctx.beginPath();
    ctx.arc(4, 102, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (prop === 'clap') {
    const clapAmt = Math.sin(gesturePhase * 2) * 10;
    ctx.rotate(((-112 - clapAmt) * Math.PI) / 180);
    ctx.fillStyle = s.top;
    ctx.beginPath();
    ctx.roundRect(-13, -6, 26, 104, 13);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = s.skin;
    ctx.beginPath();
    ctx.arc(0, 100, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (prop === 'wave') {
    const waveSwing = Math.sin(gesturePhase * 1.4) * 18;
    ctx.rotate(((-142 + waveSwing) * Math.PI) / 180);
    ctx.fillStyle = s.top;
    ctx.beginPath();
    ctx.roundRect(-13, -6, 26, 108, 13);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = s.skin;
    ctx.beginPath();
    ctx.arc(0, 106, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (prop === 'phone-snap') {
    ctx.rotate((-92 * Math.PI) / 180);
    ctx.fillStyle = s.top;
    ctx.beginPath();
    ctx.roundRect(-13, -6, 26, 98, 13);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#2B2B38';
    ctx.beginPath();
    ctx.roundRect(-10, 96, 24, 38, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFF5B8';
    ctx.beginPath();
    ctx.arc(2, 110, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = s.skin;
    ctx.beginPath();
    ctx.arc(0, 100, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.rotate((-stride * 15 * Math.PI) / 180);
    ctx.fillStyle = s.top;
    ctx.beginPath();
    ctx.roundRect(-13, -6, 26, 114, 13);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = s.skin;
    ctx.beginPath();
    ctx.arc(0, 110, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  // ── 3. NECK & HEAD (Natural teen head-to-body ratio, NOT oversized toddler!) ─
  ctx.save();
  ctx.translate(0, -340);
  ctx.rotate((headTiltDeg * Math.PI) / 180);

  // Back hair
  ctx.fillStyle = s.hair;
  ctx.lineWidth = 4.6;
  if (s.style === 'bob') {
    ctx.beginPath();
    ctx.moveTo(-50, -56);
    ctx.quadraticCurveTo(-58, -12, -52, 10);
    ctx.quadraticCurveTo(0, 20, 52, 10);
    ctx.quadraticCurveTo(58, -12, 50, -56);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (s.style === 'curly') {
    for (const [hx, hy, hr] of [
      [-46, -42, 26],
      [46, -42, 26],
      [-40, -6, 24],
      [40, -6, 24],
      [0, -86, 30],
      [-32, -74, 27],
      [32, -74, 27],
    ]) {
      ctx.beginPath();
      ctx.arc(hx, hy, hr, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (s.style === 'ponytail') {
    ctx.beginPath();
    ctx.moveTo(-34, -64);
    ctx.bezierCurveTo(-82, -56, -84, 8, -56, 32);
    ctx.bezierCurveTo(-40, 14, -38, -28, -24, -50);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = s.accent;
    ctx.beginPath();
    ctx.ellipse(-34, -58, 9, 7, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Neck
  ctx.fillStyle = s.skin;
  ctx.beginPath();
  ctx.roundRect(-13, -10, 26, 26, 8);
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = s.skinShade;
  ctx.fillRect(-14, -10, 28, 10);
  ctx.restore();
  ctx.stroke();

  // Head oval (slimmer realistic teen face shape)
  ctx.fillStyle = s.skin;
  ctx.beginPath();
  ctx.ellipse(0, -48, 45, 50, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Ear
  ctx.beginPath();
  ctx.ellipse(-44, -44, 8, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Subtle almond teen eyes (NOT giant bug-eyed toddler circles!)
  const gx = lookX * 5;
  for (const ex of [-15, 19]) {
    const ey = -47;
    if (blink > 0.72) {
      ctx.lineWidth = 3.8;
      ctx.beginPath();
      ctx.arc(ex + 2, ey, 8, 0.12 * Math.PI, 0.88 * Math.PI);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#FFFFFF';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.ellipse(ex + 2, ey, 9.5, 8.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.fillStyle = s.eye;
      ctx.beginPath();
      ctx.arc(ex + 2 + gx, ey + 0.5, 5.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = s.ink;
      ctx.beginPath();
      ctx.arc(ex + 2 + gx, ey + 0.5, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(ex + 0.8 + gx, ey - 1.5, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.stroke();
    }
    // Natural slim eyebrows
    ctx.lineWidth = 3.2;
    const byOff = expr === 'admire' ? -3 : 0;
    ctx.beginPath();
    ctx.moveTo(ex - 6, ey - 14 + byOff);
    ctx.quadraticCurveTo(ex + 2, ey - 17 + byOff, ex + 10, ey - 13 + byOff);
    ctx.stroke();
  }

  // Subtle tiny nose
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(4, -39);
  ctx.quadraticCurveTo(7, -34, 2, -33);
  ctx.stroke();

  // Natural understated mouth (NOT giant goofy toddler grins!)
  ctx.lineWidth = 3.0;
  const my = -22;
  if (expr === 'admire') {
    ctx.save();
    ctx.fillStyle = 'rgba(232, 128, 128, 0.28)';
    ctx.beginPath();
    ctx.ellipse(-22, -32, 8, 4.5, 0, 0, Math.PI * 2);
    ctx.ellipse(26, -32, 8, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#FFFFFF';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(-8, my - 2);
    ctx.quadraticCurveTo(3, my + 12, 14, my - 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (expr === 'neutral' || expr === 'focused') {
    ctx.beginPath();
    ctx.moveTo(-5, my + 1);
    ctx.lineTo(10, my);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(-5, my);
    ctx.quadraticCurveTo(3, my + 6, 11, my);
    ctx.stroke();
  }

  // Front hair bangs (clean natural teen styling!)
  ctx.fillStyle = s.hair;
  ctx.lineWidth = 4.6;
  ctx.beginPath();
  if (s.style === 'short') {
    ctx.moveTo(-46, -54);
    ctx.bezierCurveTo(-48, -104, 48, -104, 46, -54);
    ctx.quadraticCurveTo(28, -74, 8, -68);
    ctx.quadraticCurveTo(-18, -76, -46, -54);
  } else {
    ctx.moveTo(-46, -50);
    ctx.bezierCurveTo(-48, -108, 48, -108, 46, -50);
    ctx.quadraticCurveTo(24, -76, 6, -68);
    ctx.lineTo(-4, -80);
    ctx.quadraticCurveTo(-22, -68, -46, -50);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = s.hairHi;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(0, -54, 34, -Math.PI * 0.72, -Math.PI * 0.34);
  ctx.stroke();

  ctx.restore();
  ctx.restore();
}
