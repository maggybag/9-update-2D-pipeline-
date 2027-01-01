// Pure Flat 2D HTML5 Canvas Environments — Loud House Graphic Cartoon Style!
// Bold thick black-ink outlines (#1E121B / #231521), vibrant sunny palettes, stepped cel shadows,
// playful asymmetric charm, and subtle pre-baked blurs so the thick outlines STAY CRISP!
// ZERO live per-frame ctx.filter!

import { drawMomoBedroomNight } from '../showcase/envScenesRef';
import { drawBackground } from '../video/backgrounds';
import { drawClaudePuppet } from './claudePuppets';
import { SCHOOL_NAME, SLICE_H, SLICE_W } from './timeline';

const INK_BG = '#221420'; // Bold 3.5-4px Loud House architectural ink
const INK_PROP = '#1B0F19'; // Chunky 5-6px foreground/midground prop ink

function ink(ctx: CanvasRenderingContext2D, color = INK_BG, width = 3.5) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
}

function makeCanvas(w: number, h: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

// Bake subtle blur + optional dramatic indigo-slate grade ONCE onto cached offscreen canvas
function bakeFiltered(
  source: HTMLCanvasElement,
  blurPx: number,
  desat = false,
  brightness = 1,
  coolSlateTint = false
): HTMLCanvasElement {
  const pad = blurPx > 0 ? Math.ceil(blurPx * 3) : 0;
  const out = makeCanvas(source.width, source.height);
  const ctx = out.getContext('2d');
  if (!ctx) return out;

  if (blurPx === 0 && !desat && brightness === 1 && !coolSlateTint) {
    ctx.drawImage(source, 0, 0);
    return out;
  }

  const tmp = makeCanvas(source.width + pad * 2, source.height + pad * 2);
  const tctx = tmp.getContext('2d');
  if (!tctx) return out;
  tctx.drawImage(source, pad, pad);
  if (pad > 0) {
    tctx.drawImage(source, 0, 0, 1, source.height, 0, pad, pad, source.height);
    tctx.drawImage(source, source.width - 1, 0, 1, source.height, source.width + pad, pad, pad, source.height);
    tctx.drawImage(source, 0, 0, source.width, 1, pad, 0, source.width, pad);
    tctx.drawImage(source, 0, source.height - 1, source.width, 1, pad, source.height + pad, source.width, pad);
  }

  const filters: string[] = [];
  if (blurPx > 0) filters.push(`blur(${blurPx}px)`);
  if (desat) filters.push(coolSlateTint ? 'saturate(0%) contrast(106%)' : 'saturate(0%)');
  if (brightness !== 1) filters.push(`brightness(${Math.round(brightness * 100)}%)`);
  ctx.filter = filters.join(' ');
  ctx.drawImage(tmp, -pad, -pad);
  ctx.filter = 'none';

  // Crisp subtle cool tint ONLY for suspense scenes (Shot 1 spotlight stays crisp B&W like @HeadsUpNia!)
  if (coolSlateTint) {
    ctx.fillStyle = 'rgba(56, 68, 92, 0.14)';
    ctx.fillRect(0, 0, out.width, out.height);
  }
  return out;
}

// Grounded contact shadow oval
export function drawContactShadow(ctx: CanvasRenderingContext2D, x: number, y: number, rx = 48, ry = 11) {
  ctx.save();
  ctx.fillStyle = 'rgba(26, 14, 24, 0.28)';
  ctx.beginPath();
  ctx.ellipse(x, y, Math.max(2, rx), Math.max(2, ry), 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Chunky Loud House puffy cartoon cloud with thick black outline!
function drawLoudCloud(ctx: CanvasRenderingContext2D, cx: number, cy: number, s = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  ink(ctx, INK_BG, 3.8);
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(-64, 16);
  ctx.bezierCurveTo(-84, 16, -88, -14, -58, -16);
  ctx.bezierCurveTo(-52, -46, -12, -52, 8, -28);
  ctx.bezierCurveTo(30, -48, 72, -32, 66, -4);
  ctx.bezierCurveTo(92, -2, 88, 16, 66, 16);
  ctx.closePath();
  ctx.fill();
  // Cute flat pale-blue bottom cel shadow
  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#D7F0FF';
  ctx.fillRect(-90, 5, 190, 20);
  ctx.restore();
  ctx.stroke();
  ctx.restore();
}

// Chunky Loud House bubble tree with thick ink + flat cel shade!
function drawLoudTree(ctx: CanvasRenderingContext2D, tx: number, groundY: number, s = 1, hue: 'green' | 'lime' = 'green') {
  ctx.save();
  ctx.translate(tx, groundY);
  ctx.scale(s, s);
  ink(ctx, INK_BG, 4);

  // Tapered chunky cartoon trunk
  ctx.fillStyle = '#9C6644';
  ctx.beginPath();
  ctx.moveTo(-18, 0);
  ctx.lineTo(-12, -135);
  ctx.lineTo(12, -135);
  ctx.lineTo(20, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Bark notch lines
  ctx.beginPath();
  ctx.moveTo(-5, -45);
  ctx.lineTo(-3, -72);
  ctx.moveTo(6, -88);
  ctx.lineTo(8, -108);
  ctx.stroke();

  const mainCol = hue === 'green' ? '#52BE6E' : '#80CE5B';
  const shadeCol = hue === 'green' ? '#369250' : '#58A33E';
  const hiCol = hue === 'green' ? '#7CE08C' : '#A9EC7E';

  ctx.fillStyle = mainCol;
  ctx.beginPath();
  ctx.moveTo(-58, -110);
  ctx.arc(-52, -148, 42, Math.PI * 0.5, Math.PI * 1.6);
  ctx.arc(-4, -182, 54, Math.PI * 0.95, Math.PI * 2.02);
  ctx.arc(54, -148, 40, Math.PI * 1.4, Math.PI * 0.5);
  ctx.closePath();
  ctx.fill();

  ctx.save();
  ctx.clip();
  ctx.fillStyle = shadeCol;
  ctx.beginPath();
  ctx.arc(38, -112, 86, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = hiCol;
  ctx.beginPath();
  ctx.arc(-36, -192, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.stroke();

  ctx.restore();
}

// Chunky bright cartoon parked car (Loud House thick-outlined background car!)
function drawBgParkedCar(
  ctx: CanvasRenderingContext2D,
  x: number,
  curbY: number,
  bodyCol: string,
  shadeCol: string,
  scale = 1
) {
  ctx.save();
  ctx.translate(x, curbY);
  ctx.scale(scale, scale);
  drawContactShadow(ctx, 88, -6, 92, 9);
  ink(ctx, INK_BG, 4);

  // Cabin
  ctx.fillStyle = bodyCol;
  ctx.beginPath();
  ctx.moveTo(26, -64);
  ctx.lineTo(54, -100);
  ctx.lineTo(128, -100);
  ctx.lineTo(150, -64);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Windows
  ctx.fillStyle = '#B2E4FF';
  ctx.beginPath();
  ctx.moveTo(38, -66);
  ctx.lineTo(58, -92);
  ctx.lineTo(88, -92);
  ctx.lineTo(88, -66);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(96, -66);
  ctx.lineTo(96, -92);
  ctx.lineTo(122, -92);
  ctx.lineTo(138, -66);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Body
  ctx.fillStyle = bodyCol;
  ctx.beginPath();
  ctx.roundRect(0, -66, 178, 52, 16);
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = shadeCol;
  ctx.fillRect(0, -34, 178, 22);
  ctx.restore();
  ctx.stroke();

  // Taillight & headlight
  ctx.fillStyle = '#FF5C6C';
  ctx.fillRect(160, -56, 16, 12);
  ctx.strokeRect(160, -56, 16, 12);
  ctx.fillStyle = '#FFF280';
  ctx.fillRect(2, -56, 16, 12);
  ctx.strokeRect(2, -56, 16, 12);

  // Chunky wheels
  for (const wx of [38, 138]) {
    ctx.fillStyle = '#2B2B38';
    ctx.beginPath();
    ctx.arc(wx, -14, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#E8EEF5';
    ctx.beginPath();
    ctx.arc(wx, -14, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

// ── School Staff Parking Lot — Angle A (Vibrant Loud House Cartoon Style!) ──
function paintParkingLotAngleA(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const curbY = Math.round(h * 0.69); // 497px
  const sidewalkTop = curbY - 44;

  // 1. Cheerful Loud House sunny blue sky!
  const sky = ctx.createLinearGradient(0, 0, 0, sidewalkTop);
  sky.addColorStop(0, '#6BC8F5');
  sky.addColorStop(0.65, '#A8E2FF');
  sky.addColorStop(1, '#DFF5FF');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, sidewalkTop);

  // Cute comic sun corner peeking top-left
  ctx.save();
  ctx.fillStyle = '#FFE45E';
  ink(ctx, INK_BG, 4);
  ctx.beginPath();
  ctx.arc(62, 54, 40, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Chunky thick-outlined clouds
  drawLoudCloud(ctx, 250, 92, 1.15);
  drawLoudCloud(ctx, 740, 68, 0.96);
  drawLoudCloud(ctx, 1110, 108, 1.12);

  // Rolling bright green cartoon hills with thick outline!
  ink(ctx, INK_BG, 3.8);
  ctx.fillStyle = '#8AD979';
  ctx.beginPath();
  ctx.moveTo(-10, 392);
  ctx.quadraticCurveTo(220, 294, 520, 358);
  ctx.quadraticCurveTo(920, 272, w + 10, 344);
  ctx.lineTo(w + 10, sidewalkTop);
  ctx.lineTo(-10, sidewalkTop);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Chunky trees framing the school
  drawLoudTree(ctx, 74, sidewalkTop + 2, 1.1, 'green');
  drawLoudTree(ctx, 152, sidewalkTop + 2, 0.78, 'lime');
  drawLoudTree(ctx, 1152, sidewalkTop + 2, 1.12, 'green');
  drawLoudTree(ctx, 1236, sidewalkTop + 2, 0.85, 'lime');

  // 2. MAPLEWOOD HIGH School Building — Warm Terracotta Brick & Cream Trim, THICK INK!
  const bX = 166;
  const bW = 816;
  const bTop = 172;
  const bH = sidewalkTop - bTop;

  ink(ctx, INK_BG, 4.2);
  ctx.fillStyle = '#F2B88D';
  ctx.fillRect(bX, bTop, bW, bH);

  // Playful comic brick accent patches
  ctx.fillStyle = '#E1996C';
  for (const [bx, by] of [
    [194, 212], [290, 360], [640, 210], [820, 378], [910, 224], [408, 356],
  ]) {
    ctx.fillRect(bx, by, 34, 12);
    ctx.fillRect(bx + 18, by + 16, 26, 10);
  }
  ctx.strokeRect(bX, bTop, bW, bH);

  // Bold cream mid-band & heavy roof parapet
  ctx.fillStyle = '#FFF0D6';
  ctx.fillRect(bX, bTop + 148, bW, 20);
  ctx.strokeRect(bX, bTop + 148, bW, 20);

  ctx.fillStyle = '#536D9E';
  ctx.fillRect(bX - 18, bTop - 26, bW + 36, 30);
  ctx.strokeRect(bX - 18, bTop - 26, bW + 36, 30);
  ctx.fillStyle = 'rgba(25, 16, 28, 0.2)';
  ctx.fillRect(bX, bTop + 4, bW, 18);

  // Flagpole with waving school pennant
  ctx.fillStyle = '#DCE4EC';
  ctx.fillRect(108, 128, 10, sidewalkTop - 128);
  ctx.strokeRect(108, 128, 10, sidewalkTop - 128);
  ctx.fillStyle = '#FFD43B';
  ctx.beginPath();
  ctx.arc(113, 124, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#E84D84';
  ctx.beginPath();
  ctx.moveTo(118, 134);
  ctx.lineTo(188, 150);
  ctx.lineTo(118, 168);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Entrance awning + chunky pillars + bright teal double doors
  const doorX = 486;
  ctx.fillStyle = '#3B71B8';
  ctx.beginPath();
  ctx.moveTo(doorX - 38, bTop + 136);
  ctx.lineTo(doorX + 154, bTop + 136);
  ctx.lineTo(doorX + 166, bTop + 168);
  ctx.lineTo(doorX - 50, bTop + 168);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Awning stripes
  ctx.fillStyle = '#FFF5DD';
  for (let ax = doorX - 24; ax < doorX + 148; ax += 38) {
    ctx.beginPath();
    ctx.moveTo(ax, bTop + 138);
    ctx.lineTo(ax + 16, bTop + 138);
    ctx.lineTo(ax + 12, bTop + 166);
    ctx.lineTo(ax - 4, bTop + 166);
    ctx.closePath();
    ctx.fill();
  }
  ctx.stroke();

  for (const px of [doorX - 18, doorX + 120]) {
    ctx.fillStyle = '#FFF4E0';
    ctx.fillRect(px, bTop + 168, 14, sidewalkTop - (bTop + 168));
    ctx.strokeRect(px, bTop + 168, 14, sidewalkTop - (bTop + 168));
  }
  ctx.fillStyle = '#8AD2F0';
  ctx.fillRect(doorX, bTop + 178, 116, sidewalkTop - (bTop + 178));
  ctx.fillStyle = 'rgba(255,255,255,0.48)';
  ctx.beginPath();
  ctx.moveTo(doorX + 10, bTop + 178);
  ctx.lineTo(doorX + 42, bTop + 178);
  ctx.lineTo(doorX + 10, sidewalkTop);
  ctx.closePath();
  ctx.fill();
  ctx.strokeRect(doorX, bTop + 178, 116, sidewalkTop - (bTop + 178));
  ctx.beginPath();
  ctx.moveTo(doorX + 58, bTop + 178);
  ctx.lineTo(doorX + 58, sidewalkTop);
  ctx.stroke();
  // Yellow push bars
  ctx.fillStyle = '#FFE055';
  ctx.fillRect(doorX + 10, sidewalkTop - 48, 38, 10);
  ctx.strokeRect(doorX + 10, sidewalkTop - 48, 38, 10);
  ctx.fillRect(doorX + 68, sidewalkTop - 48, 38, 10);
  ctx.strokeRect(doorX + 68, sidewalkTop - 48, 38, 10);

  // Bold tilted/chunky "MAPLEWOOD HIGH" fascia sign
  ctx.fillStyle = '#2B4270';
  ctx.beginPath();
  ctx.roundRect(doorX - 66, bTop + 86, 248, 38, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFE45E';
  ctx.font = '900 17px "Nunito", "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(SCHOOL_NAME, doorX + 58, bTop + 111);

  // Thick-outlined glossy windows with bright sills
  for (const wx of [214, 316, 654, 756, 858]) {
    for (const wy of [bTop + 42, bTop + 186]) {
      ctx.fillStyle = '#A6DEFF';
      ctx.fillRect(wx, wy, 72, 62);
      ctx.fillStyle = 'rgba(255,255,255,0.58)';
      ctx.beginPath();
      ctx.moveTo(wx + 8, wy);
      ctx.lineTo(wx + 32, wy);
      ctx.lineTo(wx + 8, wy + 62);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(30, 56, 98, 0.16)';
      ctx.fillRect(wx, wy, 72, 10);
      ink(ctx, INK_BG, 3.6);
      ctx.strokeRect(wx, wy, 72, 62);
      ctx.beginPath();
      ctx.moveTo(wx + 36, wy);
      ctx.lineTo(wx + 36, wy + 62);
      ctx.moveTo(wx, wy + 31);
      ctx.lineTo(wx + 72, wy + 31);
      ctx.stroke();
      ctx.fillStyle = '#FFF0D6';
      ctx.fillRect(wx - 5, wy + 62, 82, 10);
      ctx.strokeRect(wx - 5, wy + 62, 82, 10);
    }
  }

  // Bouncy cartoon hedges along school wall
  for (const [hx, hw] of [
    [186, 224],
    [638, 220],
  ] as const) {
    ctx.fillStyle = '#53B86C';
    ctx.beginPath();
    ctx.roundRect(hx, sidewalkTop - 34, hw, 34, [18, 18, 0, 0]);
    ctx.fill();
    ctx.fillStyle = '#36904E';
    ctx.fillRect(hx + 2, sidewalkTop - 12, hw - 4, 12);
    ink(ctx, INK_BG, 3.8);
    ctx.beginPath();
    ctx.roundRect(hx, sidewalkTop - 34, hw, 34, [18, 18, 0, 0]);
    ctx.stroke();
  }

  // Bike rack + bright red hydrant
  ink(ctx, INK_BG, 4.5);
  for (let bx = 874; bx <= 952; bx += 22) {
    ctx.beginPath();
    ctx.moveTo(bx, sidewalkTop);
    ctx.lineTo(bx, sidewalkTop - 24);
    ctx.arc(bx + 7, sidewalkTop - 24, 7, Math.PI, 0, false);
    ctx.lineTo(bx + 14, sidewalkTop);
    ctx.stroke();
  }

  // Chain-link fence right (chunky bold bars)
  ink(ctx, INK_BG, 3.4);
  ctx.beginPath();
  ctx.moveTo(982, sidewalkTop - 102);
  ctx.lineTo(w, sidewalkTop - 102);
  for (let fx = 982; fx <= w; fx += 68) {
    ctx.moveTo(fx, sidewalkTop - 102);
    ctx.lineTo(fx, sidewalkTop);
  }
  ctx.stroke();

  // Bold STAFF PARKING sign
  ctx.fillStyle = '#8B95A8';
  ctx.fillRect(994, sidewalkTop - 150, 10, 150);
  ctx.strokeRect(994, sidewalkTop - 150, 10, 150);
  ctx.fillStyle = '#FFFFFF';
  ink(ctx, INK_BG, 3.8);
  ctx.beginPath();
  ctx.roundRect(960, sidewalkTop - 196, 78, 54, 7);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#E63946';
  ctx.fillRect(962, sidewalkTop - 194, 74, 17);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 10px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('STAFF', 999, sidewalkTop - 182);
  ctx.fillStyle = INK_BG;
  ctx.font = '900 9px "Nunito", sans-serif';
  ctx.fillText('PARKING', 999, sidewalkTop - 163);
  ctx.fillText('ONLY', 999, sidewalkTop - 151);

  // Bright colorful Loud House parked background cars!
  drawBgParkedCar(ctx, 12, curbY, '#FF7F8A', '#D65B68', 1.0);
  drawBgParkedCar(ctx, 212, curbY - 2, '#FFD25A', '#DBAA38', 0.88);
  drawBgParkedCar(ctx, 1072, curbY - 2, '#73D2A2', '#4FB080', 0.94);

  // 3. Chunky Sidewalk & Curb
  ctx.fillStyle = '#EDE4D5';
  ctx.fillRect(0, sidewalkTop, w, curbY - sidewalkTop);
  ink(ctx, INK_BG, 3);
  for (let sx = 64; sx < w; sx += 116) {
    ctx.beginPath();
    ctx.moveTo(sx, sidewalkTop);
    ctx.lineTo(sx - 30, curbY - 12);
    ctx.stroke();
  }
  ctx.fillStyle = '#C9BFB0';
  ctx.fillRect(0, curbY - 12, w, 12);
  ink(ctx, INK_BG, 4);
  ctx.strokeRect(-2, sidewalkTop, w + 4, curbY - sidewalkTop);
  ctx.beginPath();
  ctx.moveTo(0, curbY - 12);
  ctx.lineTo(w, curbY - 12);
  ctx.stroke();

  // 4. Bold Cartoon Asphalt Parking Lot
  const roadGrad = ctx.createLinearGradient(0, curbY, 0, h);
  roadGrad.addColorStop(0, '#6B7791');
  roadGrad.addColorStop(1, '#4C5670');
  ctx.fillStyle = roadGrad;
  ctx.fillRect(0, curbY, w, h - curbY);
  ctx.fillStyle = 'rgba(20, 14, 24, 0.24)';
  ctx.fillRect(0, curbY, w, 16);

  // Thick-outlined sunny yellow parking stripes
  for (const px of [150, 480, 810, 1140]) {
    ctx.fillStyle = '#FFE055';
    ink(ctx, INK_BG, 2.8);
    ctx.beginPath();
    ctx.moveTo(px, curbY + 6);
    ctx.lineTo(px + 18, curbY + 6);
    ctx.lineTo(px - 66, h);
    ctx.lineTo(px - 88, h);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Warm comic sun-spill diagonal bar
  ctx.fillStyle = 'rgba(255, 246, 194, 0.16)';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(420, 0);
  ctx.lineTo(800, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();
}

// ── School Staff Parking Lot — Angle B (Tight Car-Side Loud House Background) ──
function paintParkingLotAngleB(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const curbY = Math.round(h * 0.66);
  const sky = ctx.createLinearGradient(0, 0, 0, curbY);
  sky.addColorStop(0, '#6BC8F5');
  sky.addColorStop(1, '#DFF5FF');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, curbY);

  drawLoudCloud(ctx, 940, 86, 1.05);
  drawLoudCloud(ctx, 1190, 134, 0.85);

  ink(ctx, INK_BG, 4.5);
  ctx.fillStyle = '#F2B88D';
  ctx.fillRect(-4, 116, 788, curbY - 116);
  ctx.fillStyle = '#536D9E';
  ctx.fillRect(-4, 96, 804, 28);
  ctx.strokeRect(-4, 96, 804, 28);
  ctx.strokeRect(-4, 116, 788, curbY - 116);

  for (const wx of [68, 242, 416, 590]) {
    ctx.fillStyle = '#A6DEFF';
    ctx.fillRect(wx, 188, 112, 118);
    ctx.fillStyle = 'rgba(255,255,255,0.52)';
    ctx.beginPath();
    ctx.moveTo(wx + 12, 188);
    ctx.lineTo(wx + 44, 188);
    ctx.lineTo(wx + 12, 306);
    ctx.closePath();
    ctx.fill();
    ctx.strokeRect(wx, 188, 112, 118);
    ctx.beginPath();
    ctx.moveTo(wx + 56, 188);
    ctx.lineTo(wx + 56, 306);
    ctx.moveTo(wx, 247);
    ctx.lineTo(wx + 112, 247);
    ctx.stroke();
  }

  drawLoudTree(ctx, 965, curbY, 1.4, 'green');
  drawLoudTree(ctx, 1168, curbY, 1.65, 'lime');
  drawBgParkedCar(ctx, 64, curbY, '#FFD25A', '#DBAA38', 1.0);

  ctx.fillStyle = '#EDE4D5';
  ctx.fillRect(0, curbY - 30, w, 30);
  ctx.strokeRect(-2, curbY - 30, w + 4, 30);
  const roadGrad = ctx.createLinearGradient(0, curbY, 0, h);
  roadGrad.addColorStop(0, '#6B7791');
  roadGrad.addColorStop(1, '#4C5670');
  ctx.fillStyle = roadGrad;
  ctx.fillRect(0, curbY, w, h - curbY);
  ctx.fillStyle = 'rgba(20,14,24,0.22)';
  ctx.fillRect(0, curbY, w, 14);
}

// ── Art Classroom Room 108 — Bright Mint & Honey Wood Loud House Style! ──
function paintArtClassroom(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const horizonY = Math.round(h * 0.64);
  const leftCornerX = 214;
  const rightWallX = w - 82;

  ink(ctx, INK_BG, 4);

  // Back wall (cheerful warm buttercream/mint!)
  ctx.fillStyle = '#FFF5DD';
  ctx.fillRect(0, 0, w, horizonY);
  ctx.fillStyle = '#CBEAD8';
  ctx.fillRect(0, 326, w, horizonY - 326);
  ctx.beginPath();
  ctx.moveTo(0, 326);
  ctx.lineTo(w, 326);
  ctx.stroke();

  // Ceiling trim
  ctx.fillStyle = '#97CBB1';
  ctx.fillRect(0, 0, w, 30);
  ctx.strokeRect(-2, -2, w + 4, 32);

  // 3/4 Left wall
  ctx.fillStyle = '#F7E7C6';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(leftCornerX, 30);
  ctx.lineTo(leftCornerX, horizonY);
  ctx.lineTo(0, Math.round(h * 0.84));
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Right angled edge wall
  ctx.fillStyle = '#F0DEC0';
  ctx.beginPath();
  ctx.moveTo(w, 0);
  ctx.lineTo(rightWallX, 30);
  ctx.lineTo(rightWallX, horizonY);
  ctx.lineTo(w, Math.round(h * 0.78));
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Baseboard + warm honey wood plank floor!
  ctx.fillStyle = '#B87E4E';
  ctx.fillRect(-2, horizonY - 14, w + 4, 14);
  ctx.strokeRect(-2, horizonY - 14, w + 4, 14);
  const floorGrad = ctx.createLinearGradient(0, horizonY, 0, h);
  floorGrad.addColorStop(0, '#E8B87E');
  floorGrad.addColorStop(1, '#CC8E56');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, horizonY, w, h - horizonY);

  ink(ctx, '#8F5A31', 2.8);
  for (let fx = -160; fx <= w + 180; fx += 136) {
    ctx.beginPath();
    ctx.moveTo(420 + (fx - 420) * 0.34, horizonY);
    ctx.lineTo(fx, h);
    ctx.stroke();
  }

  // Tall sunlit window on left wall
  ink(ctx, INK_BG, 4.4);
  ctx.fillStyle = '#9FE0FF';
  ctx.beginPath();
  ctx.moveTo(26, 66);
  ctx.lineTo(178, 102);
  ctx.lineTo(178, 338);
  ctx.lineTo(26, 386);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#6BD17D';
  ctx.beginPath();
  ctx.moveTo(26, 294);
  ctx.lineTo(178, 286);
  ctx.lineTo(178, 338);
  ctx.lineTo(26, 386);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(26, 66);
  ctx.lineTo(178, 102);
  ctx.lineTo(178, 338);
  ctx.lineTo(26, 386);
  ctx.closePath();
  ctx.stroke();
  // Window mullions
  ctx.beginPath();
  ctx.moveTo(102, 84);
  ctx.lineTo(102, 362);
  ctx.moveTo(26, 226);
  ctx.lineTo(178, 220);
  ctx.stroke();

  // Chunky Whiteboard ("COLOR & SHADING")
  ctx.fillStyle = '#FFFFFF';
  ink(ctx, INK_BG, 4.5);
  ctx.beginPath();
  ctx.roundRect(434, 92, 448, 214, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#2CA58D';
  ctx.font = '900 24px "Nunito", "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('COLOR & SHADING', 658, 140);
  // Chunky shapes with black outlines
  ink(ctx, INK_BG, 3.2);
  ctx.fillStyle = '#FFD43B';
  ctx.beginPath();
  ctx.arc(574, 222, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#53A8E2';
  ctx.fillRect(630, 198, 56, 48);
  ctx.strokeRect(630, 198, 56, 48);
  ctx.fillStyle = '#FF7B9C';
  ctx.beginPath();
  ctx.moveTo(736, 194);
  ctx.lineTo(766, 250);
  ctx.lineTo(706, 250);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Warm student-drawn sticky note taped to whiteboard corner ("BEST TEACHER!")
  ctx.save();
  ctx.translate(822, 146);
  ctx.rotate(0.11);
  ctx.fillStyle = '#FFE97D';
  ink(ctx, INK_BG, 2.8);
  ctx.fillRect(-38, -28, 76, 56);
  ctx.strokeRect(-38, -28, 76, 56);
  ctx.fillStyle = '#FF6B9E';
  ctx.fillRect(-14, -35, 28, 12);
  ctx.strokeRect(-14, -35, 28, 12);
  ctx.fillStyle = INK_BG;
  ctx.font = '900 9.5px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('BEST', 0, -5);
  ctx.fillText('TEACHER!', 0, 8);
  ctx.fillStyle = '#F59E0B';
  ctx.font = '900 13px sans-serif';
  ctx.fillText('★', 0, 22);
  ctx.restore();

  // Poster 1: "ELEMENTS OF ART"
  ink(ctx, INK_BG, 3.8);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(252, 112, 146, 182);
  ctx.strokeRect(252, 112, 146, 182);
  ctx.fillStyle = '#3B71B8';
  ctx.fillRect(252, 112, 146, 32);
  ctx.strokeRect(252, 112, 146, 32);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 11px "Nunito", sans-serif';
  ctx.fillText('ELEMENTS OF ART', 325, 132);
  const wheelCols = ['#FF6B6B', '#FFA94D', '#FFE066', '#69DB7C', '#4DABF7', '#B197FC'];
  wheelCols.forEach((col, i) => {
    ctx.beginPath();
    ctx.moveTo(325, 214);
    ctx.arc(325, 214, 46, (i * Math.PI) / 3, ((i + 1) * Math.PI) / 3);
    ctx.closePath();
    ctx.fillStyle = col;
    ctx.fill();
    ctx.stroke();
  });

  // Corkboard with colorful student doodles
  ctx.fillStyle = '#D69F66';
  ink(ctx, INK_BG, 4);
  ctx.fillRect(918, 110, 186, 140);
  ctx.strokeRect(918, 110, 186, 140);
  for (const [px, py, pc] of [
    [934, 126, '#74C0FC'],
    [1010, 128, '#FF8787'],
    [938, 186, '#8CE99A'],
    [1012, 184, '#FFE066'],
  ] as const) {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(px, py, 60, 48);
    ctx.strokeRect(px, py, 60, 48);
    ctx.fillStyle = pc;
    ctx.fillRect(px + 6, py + 6, 48, 30);
  }

  // Chunky cartoon wall clock
  ctx.fillStyle = '#FFFFFF';
  ink(ctx, INK_BG, 4);
  ctx.beginPath();
  ctx.arc(984, 66, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(984, 66);
  ctx.lineTo(984, 50);
  ctx.moveTo(984, 66);
  ctx.lineTo(998, 70);
  ctx.stroke();

  // Bright Loud House pennant banner!
  const bannerCols = ['#FF6B9E', '#FFD43B', '#52BE6E', '#53A8E2', '#B197FC'];
  ink(ctx, INK_BG, 3.2);
  ctx.beginPath();
  ctx.moveTo(320, 40);
  ctx.lineTo(920, 40);
  ctx.stroke();
  for (let i = 0; i < 10; i++) {
    const bx = 344 + i * 56;
    ctx.fillStyle = bannerCols[i % bannerCols.length];
    ctx.beginPath();
    ctx.moveTo(bx, 40);
    ctx.lineTo(bx + 44, 40);
    ctx.lineTo(bx + 22, 78);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Back left drying rack
  ink(ctx, INK_BG, 3.5);
  ctx.fillStyle = '#B0B8C9';
  ctx.fillRect(236, 338, 12, 134);
  ctx.strokeRect(236, 338, 12, 134);
  ctx.fillRect(360, 338, 12, 134);
  ctx.strokeRect(360, 338, 12, 134);
  for (let ry = 352; ry <= 448; ry += 24) {
    ctx.fillStyle = '#FFFDF5';
    ctx.fillRect(244, ry, 120, 8);
    ctx.strokeRect(244, ry, 120, 8);
  }

  // Back right art cabinet + colorful paint jars
  ctx.fillStyle = '#C9935E';
  ink(ctx, INK_PROP, 4);
  ctx.fillRect(914, 344, 218, 128);
  ctx.strokeRect(914, 344, 218, 128);
  ctx.fillStyle = 'rgba(26,14,24,0.18)';
  ctx.fillRect(916, 358, 214, 12);
  for (const [jx, col] of [
    [936, '#FF6B9E'],
    [972, '#4DABF7'],
    [1008, '#FFD43B'],
    [1044, '#69DB7C'],
    [1080, '#B197FC'],
  ] as const) {
    ctx.fillStyle = col;
    ctx.fillRect(jx, 308, 26, 36);
    ctx.strokeRect(jx, 308, 26, 36);
  }

  // Warm diagonal sunbeam cone!
  ctx.fillStyle = 'rgba(255, 245, 178, 0.24)';
  ctx.beginPath();
  ctx.moveTo(26, 66);
  ctx.lineTo(178, 102);
  ctx.lineTo(660, h);
  ctx.lineTo(120, h);
  ctx.closePath();
  ctx.fill();
}

// Midground student art table (thick black Loud House ink!)
export function drawStudentArtTable(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  backpackColor?: string
) {
  drawContactShadow(ctx, x + w * 0.5, y + h + 6, w * 0.52, 10);
  ctx.save();
  ink(ctx, INK_PROP, 4.2);
  ctx.fillStyle = '#6C7589';
  ctx.fillRect(x + 14, y + 18, 14, h - 14);
  ctx.strokeRect(x + 14, y + 18, 14, h - 14);
  ctx.fillRect(x + w - 28, y + 18, 14, h - 14);
  ctx.strokeRect(x + w - 28, y + 18, 14, h - 14);

  ctx.fillStyle = 'rgba(24, 14, 24, 0.22)';
  ctx.fillRect(x + 12, y + 22, w - 24, 14);

  ctx.fillStyle = '#E8C394';
  ctx.beginPath();
  ctx.roundRect(x, y, w, 26, 7);
  ctx.fill();
  ctx.stroke();

  if (backpackColor) {
    ctx.fillStyle = backpackColor;
    ctx.beginPath();
    ctx.roundRect(x - 18, y + 16, 40, 52, 12);
    ctx.fill();
    ctx.stroke();
  }

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(x + 28, y - 10, 58, 14);
  ctx.strokeRect(x + 28, y - 10, 58, 14);
  ctx.fillStyle = '#FF6B9E';
  ctx.beginPath();
  ctx.ellipse(x + 104, y - 1, 16, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4DABF7';
  ctx.fillRect(x + w - 60, y - 28, 20, 30);
  ctx.strokeRect(x + w - 60, y - 28, 20, 30);
  ctx.fillStyle = '#FF6B6B';
  ctx.fillRect(x + w - 36, y - 22, 18, 24);
  ctx.strokeRect(x + w - 36, y - 22, 18, 24);
  ctx.restore();
}

export function drawTeacherDeskFg(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  ctx.save();
  ink(ctx, INK_PROP, 5);
  ctx.fillStyle = '#C68F5A';
  ctx.fillRect(x, y + 20, w, h);
  ctx.strokeRect(x, y + 20, w, h);
  ctx.fillStyle = '#E0AE79';
  ctx.fillRect(x - 16, y, w + 32, 26);
  ctx.strokeRect(x - 16, y, w + 32, 26);
  ctx.fillStyle = 'rgba(24,14,24,0.22)';
  ctx.fillRect(x, y + 26, w, 16);

  // Cute glossy candy jar
  ctx.fillStyle = 'rgba(220, 244, 255, 0.92)';
  ctx.beginPath();
  ctx.roundRect(x + 54, y - 62, 60, 66, 14);
  ctx.fill();
  ctx.stroke();
  for (const [cx, cy, ccol] of [
    [x + 72, y - 16, '#FF5C77'],
    [x + 96, y - 18, '#FFE055'],
    [x + 84, y - 34, '#69DB7C'],
    [x + 98, y - 40, '#FF8CC6'],
    [x + 72, y - 44, '#53B4F7'],
  ] as const) {
    ctx.fillStyle = ccol;
    ctx.beginPath();
    ctx.arc(cx, cy, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 2.6;
    ctx.stroke();
  }
  ink(ctx, INK_PROP, 4.5);
  ctx.fillStyle = '#FF5C77';
  ctx.fillRect(x + 62, y - 72, 44, 14);
  ctx.strokeRect(x + 62, y - 72, 44, 14);

  // Brush cup
  ctx.fillStyle = '#3B71B8';
  ctx.fillRect(x + w - 102, y - 42, 38, 46);
  ctx.strokeRect(x + w - 102, y - 42, 38, 46);
  ctx.strokeStyle = '#6E4C36';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x + w - 88, y - 42);
  ctx.lineTo(x + w - 100, y - 74);
  ctx.moveTo(x + w - 76, y - 42);
  ctx.lineTo(x + w - 66, y - 72);
  ctx.stroke();
  ctx.restore();
}

// ── Chunky Loud House Sedan (thick black 5.5px ink, glossy teal-blue paint!) ──
export function drawColeSedan(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  doorOpen = 0,
  highlightHandle = false
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  drawContactShadow(ctx, 0, 70, 246, 16);
  ink(ctx, INK_PROP, 5.2);

  // Roof & cabin
  ctx.fillStyle = '#4B8EC2';
  ctx.beginPath();
  ctx.moveTo(-156, -14);
  ctx.lineTo(-98, -94);
  ctx.lineTo(96, -94);
  ctx.lineTo(158, -14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Bright comic windows
  for (const pts of [
    [
      [-128, -18],
      [-86, -78],
      [-6, -78],
      [-6, -18],
    ],
    [
      [8, -18],
      [8, -78],
      [88, -78],
      [136, -18],
    ],
  ]) {
    ctx.fillStyle = '#B2E4FF';
    ctx.beginPath();
    pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
    ctx.closePath();
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,0.52)';
    ctx.beginPath();
    ctx.moveTo(pts[1][0] + 10, -82);
    ctx.lineTo(pts[1][0] + 38, -82);
    ctx.lineTo(pts[1][0] - 8, -14);
    ctx.lineTo(pts[1][0] - 34, -14);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.stroke();
  }

  // Body
  ctx.fillStyle = '#589ED1';
  ctx.beginPath();
  ctx.roundRect(-226, -16, 452, 76, 24);
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.fillRect(-198, -4, 396, 11);
  ctx.fillStyle = '#366F9C';
  ctx.fillRect(-226, 28, 452, 34);
  ctx.restore();
  ctx.stroke();

  // Side mirror
  ctx.fillStyle = '#3E7FB0';
  ctx.beginPath();
  ctx.roundRect(-110, -28, 28, 18, 7);
  ctx.fill();
  ctx.stroke();

  // Open door interior peek
  if (doorOpen > 0.02) {
    ctx.save();
    ctx.fillStyle = '#1E1E2E';
    ctx.fillRect(-108, -12, 92, 64);
    ctx.fillStyle = '#62A8D8';
    ctx.beginPath();
    ctx.moveTo(-108, -12);
    ctx.lineTo(-108 + 76 * (1 - doorOpen * 0.45), -20);
    ctx.lineTo(-108 + 76 * (1 - doorOpen * 0.45), 58);
    ctx.lineTo(-108, 52);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Door seam
  ctx.beginPath();
  ctx.moveTo(2, -14);
  ctx.lineTo(2, 58);
  ctx.stroke();

  // Chrome door handle
  const hx = -28;
  const hy = 5;
  ctx.fillStyle = '#F2F6FA';
  ctx.beginPath();
  ctx.roundRect(hx - 17, hy - 5, 34, 11, 5);
  ctx.fill();
  ctx.stroke();
  if (highlightHandle) {
    ctx.save();
    ctx.strokeStyle = '#FF2E55';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(hx, hy, 28, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Taillight & headlight
  ctx.fillStyle = '#FF4D5A';
  ctx.fillRect(202, -4, 20, 18);
  ctx.strokeRect(202, -4, 20, 18);
  ctx.fillStyle = '#FFF280';
  ctx.fillRect(-222, -4, 20, 18);
  ctx.strokeRect(-222, -4, 20, 18);

  // Tires
  for (const wx of [-140, 136]) {
    ctx.fillStyle = '#242430';
    ctx.beginPath();
    ctx.arc(wx, 54, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#DCE4EC';
    ctx.beginPath();
    ctx.arc(wx, 54, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#8F99A8';
    ctx.beginPath();
    ctx.arc(wx, 54, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

// ── TRUE Back-3/4 OTS Foreground Tori Silhouette (thick ink, crisp yellow dress!) ──
function bakeFgToriBackOts9(): HTMLCanvasElement {
  const c = makeCanvas(SLICE_W, SLICE_H);
  const ctx = c.getContext('2d');
  if (!ctx) return c;

  ctx.save();
  ctx.strokeStyle = '#4a1830';
  ctx.lineWidth = 9;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  ctx.fillStyle = '#fcc84a';
  ctx.beginPath();
  ctx.moveTo(-40, 740);
  ctx.lineTo(-40, 488);
  ctx.quadraticCurveTo(42, 412, 166, 428);
  ctx.quadraticCurveTo(286, 444, 314, 588);
  ctx.lineTo(318, 740);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#f8bb9c';
  ctx.beginPath();
  ctx.roundRect(96, 376, 86, 86, 28);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#8b4a2b';
  ctx.beginPath();
  ctx.arc(138, 250, 128, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(98, 120, 64, 52, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#c08a68';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(146, 240, 92, -Math.PI * 0.65, -Math.PI * 0.2);
  ctx.stroke();

  ctx.strokeStyle = '#4a1830';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.ellipse(262, 336, 14, 19, 0.15, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#ffcb3d';
  ctx.lineWidth = 5;
  ctx.stroke();

  ctx.fillStyle = '#f8bb9c';
  ctx.strokeStyle = '#4a1830';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.ellipse(258, 266, 22, 34, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
  return bakeFiltered(c, 4.5, false, 0.94);
}

// ── Pre-baked Crisp B&W Parking Lot Backdrop ONLY (actors render live in world space!) ──
function bakeShot1WorldDesat(lotABase: HTMLCanvasElement): HTMLCanvasElement {
  return bakeFiltered(lotABase, 0, true, 0.96, false);
}

// ── Chunky Loud House Wooden Art Easel + Painted Canvas for Shot 3 Acting ──
export function drawArtEasel(ctx: CanvasRenderingContext2D, x: number, y: number, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ink(ctx, INK_PROP, 4.5);

  // Back angled legs
  ctx.fillStyle = '#B57B48';
  ctx.beginPath();
  ctx.moveTo(-10, -240);
  ctx.lineTo(-68, 0);
  ctx.lineTo(-50, 0);
  ctx.lineTo(8, -240);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-8, -240);
  ctx.lineTo(52, 0);
  ctx.lineTo(70, 0);
  ctx.lineTo(10, -240);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Horizontal ledge
  ctx.fillStyle = '#D59C66';
  ctx.fillRect(-74, -84, 150, 16);
  ctx.strokeRect(-74, -84, 150, 16);

  // Painted sunset/mountain canvas!
  ctx.fillStyle = '#FFFDF7';
  ctx.fillRect(-66, -248, 134, 164);
  ctx.save();
  ctx.beginPath();
  ctx.rect(-62, -244, 126, 156);
  ctx.clip();
  const sky = ctx.createLinearGradient(0, -244, 0, -140);
  sky.addColorStop(0, '#4FA3DF');
  sky.addColorStop(1, '#FFD280');
  ctx.fillStyle = sky;
  ctx.fillRect(-62, -244, 126, 156);
  ctx.fillStyle = '#FFE875';
  ctx.beginPath();
  ctx.arc(24, -184, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4B7D5A';
  ctx.beginPath();
  ctx.moveTo(-66, -120);
  ctx.lineTo(-18, -190);
  ctx.lineTo(26, -138);
  ctx.lineTo(56, -166);
  ctx.lineTo(70, -120);
  ctx.lineTo(70, -80);
  ctx.lineTo(-66, -80);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.strokeRect(-66, -248, 134, 164);

  ctx.restore();
}

// ── SECTION 1 FLASHBACK BACKDROPS (Pre-baked once, ZERO per-frame blur cost!) ──

// 1. Art Classroom Reverse Angle (Closed Wooden Door + Teacher Desk Front Edge)
function paintClassroomDoorAngle(ctx: CanvasRenderingContext2D, w: number, h: number) {
  // Warm cream plaster walls with teal wainscoting
  const wallG = ctx.createLinearGradient(0, 0, 0, h * 0.72);
  wallG.addColorStop(0, '#F5E7CE');
  wallG.addColorStop(1, '#E6D0AC');
  ctx.fillStyle = wallG;
  ctx.fillRect(0, 0, w, h * 0.72);

  // Lower sage-teal wainscot paneling
  ctx.fillStyle = '#8FB4AC';
  ctx.fillRect(0, h * 0.56, w, h * 0.16);
  ink(ctx, INK_PROP, 4);
  ctx.strokeRect(-4, h * 0.56, w + 8, h * 0.16);

  // Warm wood floor planks
  ctx.fillStyle = '#BA8654';
  ctx.fillRect(0, h * 0.72, w, h * 0.28);
  ctx.strokeStyle = '#916239';
  ctx.lineWidth = 2.5;
  for (let fy = h * 0.76; fy < h; fy += 34) {
    ctx.beginPath();
    ctx.moveTo(0, fy);
    ctx.lineTo(w, fy);
    ctx.stroke();
  }
  ctx.strokeStyle = INK_PROP;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.72);
  ctx.lineTo(w, h * 0.72);
  ctx.stroke();

  // Closed Classroom Door (left-center)
  const dx = 128;
  const dy = 110;
  const dw = 216;
  const dh = 412;
  ctx.fillStyle = '#6C422B';
  ctx.strokeStyle = INK_PROP;
  ctx.lineWidth = 5;
  ctx.fillRect(dx - 16, dy - 16, dw + 32, dh + 18);
  ctx.strokeRect(dx - 16, dy - 16, dw + 32, dh + 18);
  ctx.fillStyle = '#9B6441';
  ctx.fillRect(dx, dy, dw, dh);
  ctx.strokeRect(dx, dy, dw, dh);
  // Frosted narrow glass pane in door
  ctx.fillStyle = '#C9E1EA';
  ctx.fillRect(dx + 66, dy + 34, 84, 152);
  ctx.strokeRect(dx + 66, dy + 34, 84, 152);
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.beginPath();
  ctx.moveTo(dx + 72, dy + 38);
  ctx.lineTo(dx + 112, dy + 38);
  ctx.lineTo(dx + 72, dy + 132);
  ctx.closePath();
  ctx.fill();
  // Door knob & latch plate
  ctx.fillStyle = '#E5BE5E';
  ctx.beginPath();
  ctx.roundRect(dx + dw - 42, dy + 224, 24, 48, 8);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(dx + dw - 30, dy + 248, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Room 108 plaque above door
  ctx.fillStyle = '#2B3A4A';
  ctx.beginPath();
  ctx.roundRect(dx + 44, dy - 62, 128, 36, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFE45E';
  ctx.font = '800 18px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('RM 108', dx + 108, dy - 44);

  // Dark green chalkboard behind teacher desk (center-right)
  ctx.fillStyle = '#2E5B47';
  ctx.strokeStyle = '#6C422B';
  ctx.lineWidth = 10;
  ctx.fillRect(468, 92, 650, 268);
  ctx.strokeRect(468, 92, 650, 268);
  ctx.strokeStyle = INK_PROP;
  ctx.lineWidth = 3.5;
  ctx.strokeRect(463, 87, 660, 278);
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(520, 146);
  ctx.lineTo(740, 146);
  ctx.moveTo(520, 184);
  ctx.lineTo(680, 184);
  ctx.stroke();
  // Subtle chalk sketch of a shaded sphere
  ctx.beginPath();
  ctx.arc(970, 214, 52, 0, Math.PI * 2);
  ctx.stroke();

  // Wall clock above door
  ctx.fillStyle = '#FFFDF7';
  ctx.strokeStyle = INK_PROP;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(406, 84, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(406, 84);
  ctx.lineTo(406, 60);
  ctx.moveTo(406, 84);
  ctx.lineTo(426, 92);
  ctx.stroke();

  // Shelves with jars & paint bottles far right
  ctx.fillStyle = '#B57B48';
  ctx.fillRect(1144, 210, 130, 18);
  ctx.strokeRect(1144, 210, 130, 18);
  for (const [bx, col] of [[1162, '#E06C75'], [1192, '#61AFEF'], [1222, '#E5C07B'], [1248, '#98C379']] as const) {
    ctx.fillStyle = col;
    ctx.fillRect(bx, 168, 20, 42);
    ctx.strokeRect(bx, 168, 20, 42);
  }

  // Teacher's desk edge (lower right anchor for Ms. Cole to perch on!)
  ctx.fillStyle = '#8F5A38';
  ctx.fillRect(720, 456, 480, 178);
  ctx.strokeRect(720, 456, 480, 178);
  ctx.fillStyle = '#BA8154';
  ctx.fillRect(700, 434, 520, 32);
  ctx.strokeRect(700, 434, 520, 32);
  // Sour candy jar on desk corner!
  ctx.fillStyle = 'rgba(218, 242, 255, 0.85)';
  ctx.beginPath();
  ctx.roundRect(1080, 376, 54, 62, 12);
  ctx.fill();
  ctx.stroke();
  for (const [cx, cy, col] of [[1096, 418, '#FF6B9E'], [1114, 420, '#FFE45E'], [1106, 402, '#69DB7C'], [1096, 396, '#74C0FC']] as const) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#E11D48';
  ctx.fillRect(1082, 368, 50, 12);
  ctx.strokeRect(1082, 368, 50, 12);

  // Subtle cool after-school dusk rays from high right
  const ray = ctx.createLinearGradient(0, 0, w, h);
  ray.addColorStop(0, 'rgba(62, 74, 108, 0.14)');
  ray.addColorStop(1, 'rgba(255, 200, 130, 0.14)');
  ctx.fillStyle = ray;
  ctx.fillRect(0, 0, w, h);
}

// 2. Momo's Bedroom Desk (Summer / June + August Left Split — Cozy Warm Teal/Cream, NO muddy purple!)
function paintMomoBedroomJune(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const wallG = ctx.createLinearGradient(0, 0, 0, h);
  wallG.addColorStop(0, '#506B82');
  wallG.addColorStop(0.55, '#6C8A9E');
  wallG.addColorStop(1, '#3E5568');
  ctx.fillStyle = wallG;
  ctx.fillRect(0, 0, w, h);

  // Subtle wallpaper vertical stripes
  ctx.fillStyle = 'rgba(255,250,235,0.06)';
  for (let x = 0; x < w; x += 68) ctx.fillRect(x, 0, 26, h);

  // Summer night window on left with soft moon & stars
  ctx.fillStyle = '#182442';
  ctx.strokeStyle = '#382745';
  ctx.lineWidth = 10;
  ctx.fillRect(92, 92, 276, 300);
  ctx.strokeRect(92, 92, 276, 300);
  ctx.fillStyle = '#FFF5D0';
  ctx.beginPath();
  ctx.arc(286, 168, 34, 0, Math.PI * 2);
  ctx.fill();
  for (const [sx, sy] of [[142, 138], [188, 210], [234, 128], [326, 250], [156, 286]]) {
    ctx.fillStyle = '#FFFDF0';
    ctx.beginPath();
    ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#E8D5C4';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(230, 92);
  ctx.lineTo(230, 392);
  ctx.moveTo(92, 242);
  ctx.lineTo(368, 242);
  ctx.stroke();

  // Cute pink curtains framing window
  ctx.fillStyle = '#D989A6';
  ctx.strokeStyle = INK_PROP;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(68, 78);
  ctx.lineTo(132, 78);
  ctx.quadraticCurveTo(106, 250, 128, 412);
  ctx.lineTo(68, 412);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(392, 78);
  ctx.lineTo(328, 78);
  ctx.quadraticCurveTo(354, 250, 332, 412);
  ctx.lineTo(392, 412);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // String fairy lights across wall!
  ctx.strokeStyle = '#2A1D33';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 62);
  ctx.quadraticCurveTo(w * 0.25, 118, w * 0.5, 68);
  ctx.quadraticCurveTo(w * 0.75, 124, w, 64);
  ctx.stroke();
  for (let i = 0; i < 13; i++) {
    const u = (i + 0.5) / 13;
    const lx = u * w;
    const ly = u < 0.5
      ? (1 - u * 2) * (1 - u * 2) * 62 + 2 * (1 - u * 2) * (u * 2) * 118 + (u * 2) * (u * 2) * 68
      : (1 - (u - 0.5) * 2) * (1 - (u - 0.5) * 2) * 68 + 2 * (1 - (u - 0.5) * 2) * ((u - 0.5) * 2) * 124 + ((u - 0.5) * 2) * ((u - 0.5) * 2) * 64;
    ctx.fillStyle = 'rgba(255, 226, 138, 0.30)';
    ctx.beginPath();
    ctx.arc(lx, ly + 8, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFE99A';
    ctx.beginPath();
    ctx.arc(lx, ly + 8, 6.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Corkboard with pastel art sketches on right wall
  ctx.fillStyle = '#C99869';
  ctx.strokeStyle = '#5A3A28';
  ctx.lineWidth = 6;
  ctx.fillRect(838, 152, 326, 228);
  ctx.strokeRect(838, 152, 326, 228);
  for (const [px, py, rot, col] of [
    [868, 182, -0.06, '#FFF7DE'],
    [992, 178, 0.05, '#FFE4EE'],
    [926, 272, 0.04, '#E0F6FF'],
  ] as const) {
    ctx.save();
    ctx.translate(px + 42, py + 48);
    ctx.rotate(rot);
    ctx.fillStyle = col;
    ctx.strokeStyle = INK_PROP;
    ctx.lineWidth = 3;
    ctx.fillRect(-42, -48, 84, 96);
    ctx.strokeRect(-42, -48, 84, 96);
    ctx.fillStyle = '#E11D48';
    ctx.beginPath();
    ctx.arc(0, -38, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Warm wooden bedroom desk across foreground bottom
  ctx.fillStyle = '#A86D44';
  ctx.strokeStyle = INK_PROP;
  ctx.lineWidth = 5;
  ctx.fillRect(-4, 522, w + 8, h - 518);
  ctx.strokeRect(-4, 522, w + 8, h - 518);
  ctx.fillStyle = '#C98A5C';
  ctx.fillRect(-4, 502, w + 8, 28);
  ctx.strokeRect(-4, 502, w + 8, 28);

  // Soft cyan laptop glow radiating across desk surface
  const lapGlow = ctx.createRadialGradient(640, 445, 24, 640, 465, 420);
  lapGlow.addColorStop(0, 'rgba(130, 222, 255, 0.34)');
  lapGlow.addColorStop(1, 'rgba(130, 222, 255, 0)');
  ctx.fillStyle = lapGlow;
  ctx.fillRect(0, 0, w, h);
}

// 3. Momo's Kitchen Sink at Night (Window above sink, quiet lonely glow)
function paintMomoKitchenNight(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = '#2B3648';
  ctx.fillRect(0, 0, w, h);

  // Cream/blue backsplash tiles behind counter
  ctx.fillStyle = '#7E98A8';
  ctx.fillRect(0, 356, w, 170);
  ctx.strokeStyle = 'rgba(40, 56, 72, 0.45)';
  ctx.lineWidth = 2.5;
  for (let ty = 356; ty < 526; ty += 36) {
    ctx.beginPath();
    ctx.moveTo(0, ty);
    ctx.lineTo(w, ty);
    ctx.stroke();
  }
  for (let tx = 0; tx < w; tx += 62) {
    ctx.beginPath();
    ctx.moveTo(tx, 356);
    ctx.lineTo(tx, 526);
    ctx.stroke();
  }

  // Big kitchen window right over the sink looking at night sky & neighbor silhouettes
  ctx.fillStyle = '#131D36';
  ctx.strokeStyle = '#E6DFD2';
  ctx.lineWidth = 10;
  ctx.fillRect(360, 74, 560, 290);
  ctx.strokeRect(360, 74, 560, 290);
  ctx.fillStyle = '#FFF6D6';
  ctx.beginPath();
  ctx.arc(820, 146, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1D2940';
  ctx.fillRect(360, 280, 170, 84);
  ctx.fillRect(580, 298, 220, 66);
  ctx.fillStyle = '#FFE48C';
  ctx.fillRect(420, 314, 24, 24);
  ctx.strokeStyle = '#E6DFD2';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(640, 74);
  ctx.lineTo(640, 364);
  ctx.stroke();

  // Warm upper kitchen cabinets flanking window
  ctx.fillStyle = '#536278';
  ctx.strokeStyle = INK_PROP;
  ctx.lineWidth = 4.5;
  ctx.fillRect(-4, 0, 310, 340);
  ctx.strokeRect(-4, 0, 310, 340);
  ctx.fillRect(974, 0, 310, 340);
  ctx.strokeRect(974, 0, 310, 340);

  // Granite-blue counter & stainless sink
  ctx.fillStyle = '#CBD5DF';
  ctx.fillRect(-4, 514, w + 8, 52);
  ctx.strokeRect(-4, 514, w + 8, 52);
  ctx.fillStyle = '#4B5A70';
  ctx.fillRect(-4, 566, w + 8, 160);
  ctx.strokeRect(-4, 566, w + 8, 160);

  // Gooseneck chrome sink faucet
  ctx.strokeStyle = INK_PROP;
  ctx.lineWidth = 22;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(640, 526);
  ctx.lineTo(640, 442);
  ctx.arc(610, 442, 30, 0, Math.PI, true);
  ctx.lineTo(580, 464);
  ctx.stroke();
  ctx.strokeStyle = '#D9E4EE';
  ctx.lineWidth = 12;
  ctx.stroke();

  // Soft amber pendant light pool from above
  const lamp = ctx.createRadialGradient(640, 120, 40, 640, 420, 540);
  lamp.addColorStop(0, 'rgba(255, 224, 150, 0.28)');
  lamp.addColorStop(1, 'rgba(255, 224, 150, 0)');
  ctx.fillStyle = lamp;
  ctx.fillRect(0, 0, w, h);
}

// 4. Dad's Truck Cab at Gas Station (Night Sunday Call Insert)
function paintDadTruckCab(ctx: CanvasRenderingContext2D, w: number, h: number) {
  // Deep indigo night sky visible outside windshield
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.6);
  sky.addColorStop(0, '#0C1429');
  sky.addColorStop(1, '#1E2A4A');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Glowing gas station canopy outside windshield
  ctx.fillStyle = '#2B3552';
  ctx.fillRect(0, 320, w, 200);
  ctx.fillStyle = '#F2F6FA';
  ctx.fillRect(140, 148, 720, 44);
  ctx.fillStyle = '#E04646';
  ctx.fillRect(140, 174, 720, 18);
  // Warm canopy downlight cone
  const cone = ctx.createLinearGradient(0, 192, 0, 430);
  cone.addColorStop(0, 'rgba(255, 240, 185, 0.42)');
  cone.addColorStop(1, 'rgba(255, 240, 185, 0)');
  ctx.fillStyle = cone;
  ctx.beginPath();
  ctx.moveTo(160, 192);
  ctx.lineTo(840, 192);
  ctx.lineTo(980, 440);
  ctx.lineTo(60, 440);
  ctx.closePath();
  ctx.fill();
  // Gas pumps & neon sign
  ctx.fillStyle = '#D9E0E8';
  ctx.strokeStyle = INK_PROP;
  ctx.lineWidth = 3.5;
  ctx.fillRect(280, 290, 48, 92);
  ctx.strokeRect(280, 290, 48, 92);
  ctx.fillRect(460, 290, 48, 92);
  ctx.strokeRect(460, 290, 48, 92);
  ctx.fillStyle = '#FF5C77';
  ctx.font = '900 28px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('FUEL', 228, 134);

  // Dark truck cab interior ceiling & pillars framing the shot
  ctx.fillStyle = '#1E212B';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(w, 0);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.moveTo(116, 72);
  ctx.lineTo(1164, 72);
  ctx.lineTo(1196, 486);
  ctx.lineTo(84, 486);
  ctx.closePath();
  ctx.fill('evenodd');

  // Truck headrest seat behind Dad
  ctx.fillStyle = '#3B3638';
  ctx.strokeStyle = INK_PROP;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(454, 240, 372, 340, 42);
  ctx.fill();
  ctx.stroke();

  // Dashboard & soft glowing steering wheel rim
  ctx.fillStyle = '#252834';
  ctx.fillRect(0, 520, w, 200);
  ctx.strokeRect(0, 520, w, 200);
  ctx.strokeStyle = '#171922';
  ctx.lineWidth = 28;
  ctx.beginPath();
  ctx.arc(260, 690, 175, Math.PI * 1.12, Math.PI * 1.92);
  ctx.stroke();
  // Glowing green dash gauge dot
  ctx.fillStyle = '#5BE39C';
  ctx.beginPath();
  ctx.arc(230, 588, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFB84D';
  ctx.beginPath();
  ctx.arc(276, 584, 7, 0, Math.PI * 2);
  ctx.fill();
}

// 5. Tori's Bedroom (August Right Split — Warm Soft Terracotta/Rose Night Lamp)
function paintToriBedroomAug(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const wall = ctx.createLinearGradient(0, 0, 0, h);
  wall.addColorStop(0, '#8A5F62');
  wall.addColorStop(0.55, '#A87978');
  wall.addColorStop(1, '#614144');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, w, h);

  // Framed happy sunset photo on wall
  ctx.fillStyle = '#FFF7EA';
  ctx.strokeStyle = '#4A2B30';
  ctx.lineWidth = 6;
  ctx.fillRect(860, 118, 178, 138);
  ctx.strokeRect(860, 118, 178, 138);
  ctx.fillStyle = '#F7C179';
  ctx.fillRect(872, 130, 154, 114);
  ctx.fillStyle = '#6FA2A8';
  ctx.fillRect(872, 192, 154, 52);

  // Soft nightstand lamp glow
  const glow = ctx.createRadialGradient(1130, 310, 20, 1130, 320, 360);
  glow.addColorStop(0, 'rgba(255, 214, 146, 0.42)');
  glow.addColorStop(1, 'rgba(255, 214, 146, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Lamp stand & warm shade
  ctx.fillStyle = '#FFE4A8';
  ctx.strokeStyle = INK_PROP;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(1078, 326);
  ctx.lineTo(1182, 326);
  ctx.lineTo(1158, 246);
  ctx.lineTo(1102, 246);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#6D4B3B';
  ctx.fillRect(1122, 326, 16, 128);
  ctx.strokeRect(1122, 326, 16, 128);

  // Bed headboard & crumpled pillows
  ctx.fillStyle = '#8C5B44';
  ctx.fillRect(580, 420, 720, 160);
  ctx.strokeRect(580, 420, 720, 160);
  ctx.fillStyle = '#F5E5E8';
  ctx.beginPath();
  ctx.roundRect(660, 466, 190, 92, 28);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(880, 474, 190, 92, 28);
  ctx.fill();
  ctx.stroke();

  // Coral-pink duvet bed surface
  ctx.fillStyle = '#D97B84';
  ctx.fillRect(560, 540, 740, 200);
  ctx.strokeRect(560, 540, 740, 200);

  // Tissue box resting on nightstand edge!
  ctx.fillStyle = '#9ED8E8';
  ctx.fillRect(1048, 428, 86, 52);
  ctx.strokeRect(1048, 428, 86, 52);
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(1072, 428);
  ctx.lineTo(1086, 392);
  ctx.lineTo(1110, 404);
  ctx.lineTo(1104, 428);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

// ── EXPORTED STORYTELLING PROP DRAWERS ──────────────────────────────────────

// Hilarious "Sad Couch With Legs" Horse Drawing (Audio 2!)
export function drawHorseDrawing(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Cream sketchbook sheet with gentle tilt
  ctx.fillStyle = '#FFFDF5';
  ctx.strokeStyle = INK_PROP;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(-190, -140, 380, 280, 12);
  ctx.fill();
  ctx.stroke();

  // Notebook spiral rings along left edge
  for (let ry = -110; ry <= 110; ry += 36) {
    ctx.strokeStyle = '#6B7280';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(-190, ry, 10, Math.PI * 0.5, Math.PI * 1.5);
    ctx.stroke();
  }

  // Penciled wobbly "sad couch horse"
  ctx.strokeStyle = '#3B3438';
  ctx.fillStyle = '#B89578';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Four very stiff wooden couch legs
  for (const lx of [-104, -56, 38, 82]) {
    ctx.fillStyle = '#9E7B5F';
    ctx.fillRect(lx, 26, 18, 72);
    ctx.strokeRect(lx, 26, 18, 72);
  }
  // Boxy saggy sofa-shaped horse body!
  ctx.fillStyle = '#C9A789';
  ctx.beginPath();
  ctx.roundRect(-114, -36, 224, 72, 22);
  ctx.fill();
  ctx.stroke();
  // Droopy tiny tail
  ctx.beginPath();
  ctx.moveTo(-114, -12);
  ctx.quadraticCurveTo(-144, 18, -138, 56);
  ctx.stroke();
  // Long awkward potato head drooping sadly down
  ctx.fillStyle = '#C9A789';
  ctx.beginPath();
  ctx.moveTo(82, -26);
  ctx.quadraticCurveTo(108, -94, 134, -84);
  ctx.quadraticCurveTo(166, -66, 152, -16);
  ctx.quadraticCurveTo(126, 2, 100, -14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Sad slanted eye & frown
  ctx.fillStyle = '#3B3438';
  ctx.beginPath();
  ctx.arc(128, -56, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(118, -68);
  ctx.lineTo(138, -62);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(122, -26);
  ctx.quadraticCurveTo(136, -34, 148, -22);
  ctx.stroke();
  // Cute label underneath
  ctx.fillStyle = '#7A6870';
  ctx.font = '700 italic 19px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('“horse (trying his best)”', 0, 120);

  ctx.restore();
}

// Overhead Two Foxes Sharing One Umbrella Sketch (Audio 2 finale!)
export function drawTwoFoxesDrawing(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale = 1,
  reveal = 1
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Cream sketchbook page
  ctx.fillStyle = '#FFFDF5';
  ctx.strokeStyle = INK_PROP;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(-240, -195, 480, 390, 16);
  ctx.fill();
  ctx.stroke();

  // Gentle pastel watercolor rain wash behind foxes
  const wash = ctx.createRadialGradient(0, -10, 20, 0, 0, 210);
  wash.addColorStop(0, '#E8F3FF');
  wash.addColorStop(1, 'rgba(220, 236, 255, 0.32)');
  ctx.fillStyle = wash;
  ctx.beginPath();
  ctx.roundRect(-218, -172, 436, 344, 10);
  ctx.fill();

  // Soft diagonal raindrops
  ctx.strokeStyle = 'rgba(104, 152, 204, 0.45)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let i = 0; i < 16; i++) {
    const rx = -205 + ((i * 63) % 410);
    const ry = -158 + ((i * 89) % 300);
    if (Math.hypot(rx, ry + 18) < 116) continue;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 8, ry + 20);
    ctx.stroke();
  }

  ctx.save();
  ctx.globalAlpha = Math.max(0.1, Math.min(1, reveal));

  // Umbrella handle & big cozy red-coral dome!
  ctx.strokeStyle = '#3B232B';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(0, -124);
  ctx.lineTo(0, 74);
  ctx.arc(-14, 74, 14, 0, Math.PI, false);
  ctx.stroke();

  ctx.fillStyle = '#EF6E7B';
  ctx.beginPath();
  ctx.arc(0, -28, 128, Math.PI, 0, false);
  ctx.quadraticCurveTo(96, -42, 64, -26);
  ctx.quadraticCurveTo(32, -42, 0, -26);
  ctx.quadraticCurveTo(-32, -42, -64, -26);
  ctx.quadraticCurveTo(-96, -42, -128, -28);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Cute umbrella scallop highlight
  ctx.fillStyle = '#FF9AA6';
  ctx.beginPath();
  ctx.ellipse(-52, -96, 46, 20, -0.45, 0, Math.PI * 2);
  ctx.fill();

  // Helper to draw a cozy cartoon sitting fox
  const drawFox = (fx: number, bodyCol: string, bowCol: string, flip: number) => {
    ctx.save();
    ctx.translate(fx, 86);
    ctx.scale(flip, 1);
    ctx.strokeStyle = '#3B232B';
    ctx.lineWidth = 4.5;
    ctx.lineJoin = 'round';
    // Fluffy tail
    ctx.fillStyle = bodyCol;
    ctx.beginPath();
    ctx.moveTo(-18, 22);
    ctx.quadraticCurveTo(-78, 14, -68, -28);
    ctx.quadraticCurveTo(-38, -20, -16, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFDF5';
    ctx.beginPath();
    ctx.arc(-62, -22, 12, 0, Math.PI * 2);
    ctx.fill();
    // Round body
    ctx.fillStyle = bodyCol;
    ctx.beginPath();
    ctx.ellipse(0, 12, 34, 42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Cream belly
    ctx.fillStyle = '#FFF6EC';
    ctx.beginPath();
    ctx.ellipse(4, 18, 18, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    // Cute triangular ears
    for (const ex of [-22, 22]) {
      ctx.fillStyle = bodyCol;
      ctx.beginPath();
      ctx.moveTo(ex - 14, -40);
      ctx.lineTo(ex + (ex < 0 ? -4 : 4), -76);
      ctx.lineTo(ex + 14, -40);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    // Head
    ctx.fillStyle = bodyCol;
    ctx.beginPath();
    ctx.ellipse(0, -34, 38, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Cream cheeks
    ctx.fillStyle = '#FFF6EC';
    ctx.beginPath();
    ctx.ellipse(0, -24, 28, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    // Happy eyes & tiny nose
    ctx.strokeStyle = '#3B232B';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(-13, -36, 5.5, Math.PI, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(13, -36, 5.5, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = '#3B232B';
    ctx.beginPath();
    ctx.arc(0, -26, 4.5, 0, Math.PI * 2);
    ctx.fill();
    // Little signature bow / scarf color tying them to Momo (pink) & Tori (yellow)!
    ctx.fillStyle = bowCol;
    ctx.beginPath();
    ctx.arc(16, -60, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  };

  drawFox(-58, '#E78A4A', '#F5A9C3', 1); // Momo fox (pink bow)
  drawFox(58, '#D97B40', '#FCC84A', -1); // Tori fox (yellow bow)

  // Ground puddle
  ctx.fillStyle = 'rgba(130, 180, 224, 0.42)';
  ctx.beginPath();
  ctx.ellipse(0, 138, 138, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
  ctx.restore();
}

// Overhead Art Lesson Card: Shaded Sphere + Sausage Hands -> Clean Hands
export function drawHandShadingLesson(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  ctx.fillStyle = '#FFFDF5';
  ctx.strokeStyle = INK_PROP;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(-270, -155, 540, 310, 14);
  ctx.fill();
  ctx.stroke();

  // Left: Blue-shadow shaded sphere!
  const sg = ctx.createRadialGradient(-164, -36, 12, -135, 0, 92);
  sg.addColorStop(0, '#FFF6DA');
  sg.addColorStop(0.55, '#9BC3E6');
  sg.addColorStop(1, '#3B5C8A');
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.arc(-135, 0, 82, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#3B5C8A';
  ctx.font = '800 18px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('blue in the shadows!', -135, 118);

  // Right: Sausage hand crossed out -> nice sculpted hand
  ctx.strokeStyle = '#9E4242';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(38, -68, 86, 108, 34);
  ctx.stroke();
  ctx.strokeStyle = '#E11D48';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(32, -74);
  ctx.lineTo(128, 44);
  ctx.stroke();

  // Arrow -> Clean sculpted hand
  ctx.strokeStyle = INK_PROP;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(138, -14);
  ctx.lineTo(172, -14);
  ctx.lineTo(160, -26);
  ctx.moveTo(172, -14);
  ctx.lineTo(160, -2);
  ctx.stroke();

  ctx.fillStyle = '#F8CFAF';
  ctx.beginPath();
  ctx.roundRect(184, -34, 58, 72, 16);
  ctx.fill();
  ctx.stroke();
  for (const [fx, fy, fh] of [[186, -86, 54], [202, -98, 66], [218, -94, 62], [233, -76, 46]] as const) {
    ctx.beginPath();
    ctx.roundRect(fx, fy, 13, fh, 6);
    ctx.fill();
    ctx.stroke();
  }
  ctx.fillStyle = '#2B5B4A';
  ctx.font = '800 18px "Nunito", sans-serif';
  ctx.fillText('no more sausages ✓', 135, 118);

  ctx.restore();
}

// Forged Math Test Sheet Insert (Audio 1 3-weeks-ago confrontation!)
export function drawForgedMathTest(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale = 1,
  highlightSign = 1
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  ctx.fillStyle = '#FFFDF7';
  ctx.strokeStyle = INK_PROP;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(-146, -180, 292, 360, 10);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#334155';
  ctx.font = '900 22px "Nunito", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('ALGEBRA QUIZ', -118, -138);

  // Big circled red F / 42%
  ctx.strokeStyle = '#E11D48';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(82, -132, 38, 30, -0.14, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#E11D48';
  ctx.font = '900 32px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('D-', 82, -122);

  // Fake math problem lines
  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 3.5;
  for (let ly = -76; ly <= 44; ly += 32) {
    ctx.beginPath();
    ctx.moveTo(-114, ly);
    ctx.lineTo(74, ly);
    ctx.stroke();
    ctx.strokeStyle = '#E11D48';
    ctx.beginPath();
    ctx.moveTo(92, ly - 9);
    ctx.lineTo(108, ly + 9);
    ctx.moveTo(108, ly - 9);
    ctx.lineTo(92, ly + 9);
    ctx.stroke();
    ctx.strokeStyle = '#94A3B8';
  }

  // Highlighted parent signature box at bottom
  if (highlightSign > 0) {
    ctx.fillStyle = `rgba(255, 224, 94, ${(0.45 * highlightSign).toFixed(3)})`;
    ctx.beginPath();
    ctx.roundRect(-124, 88, 248, 72, 10);
    ctx.fill();
  }
  ctx.fillStyle = '#475569';
  ctx.font = '800 13px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('PARENT SIGNATURE:', -112, 108);
  ctx.strokeStyle = INK_PROP;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-112, 146);
  ctx.lineTo(112, 146);
  ctx.stroke();
  // Shaky forged cursive signature
  ctx.strokeStyle = '#1D4ED8';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-98, 138);
  ctx.bezierCurveTo(-82, 114, -74, 148, -56, 128);
  ctx.bezierCurveTo(-44, 118, -32, 144, -14, 132);
  ctx.quadraticCurveTo(6, 116, 22, 138);
  ctx.quadraticCurveTo(40, 124, 62, 136);
  ctx.stroke();

  ctx.restore();
}

export function drawCerealBowl(ctx: CanvasRenderingContext2D, x: number, y: number, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  // Spoon sticking out
  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(22, -6);
  ctx.lineTo(54, -46);
  ctx.stroke();
  // Milk + cereal loops
  ctx.fillStyle = '#FFFDF8';
  ctx.strokeStyle = INK_PROP;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(0, 0, 56, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  for (const [ox, oy, col] of [[-24, 2, '#E5A93C'], [-4, -4, '#E07A5F'], [18, 2, '#F2CC8F'], [0, 5, '#81B29A']] as const) {
    ctx.strokeStyle = col;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(ox, oy, 6, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Pastel ceramic bowl body
  ctx.fillStyle = '#98C1D9';
  ctx.strokeStyle = INK_PROP;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(0, 0, 56, 0, Math.PI, false);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

// ── TRUE-SCALE MULTI-ANGLE ROOM 108 (Matching @HeadsUpNia spatial logic!) ──
// Door is ALWAYS taller than characters (582px door vs 512px Ms. Cole!),
// chalkboard & table match real human proportions, and MCU angles zoom the
// background perspective to match close-up characters!

export function drawRoom108DoorSwing(ctx: CanvasRenderingContext2D, openP: number) {
  // Doorway opening frame: x=468, y=76, w=248, h=582 (floor at y=658)
  const dx = 468;
  const dy = 76;
  const dw = 248;
  const dh = 582;
  const p = Math.max(0, Math.min(1, openP));

  // Swinging wooden door hinged on RIGHT edge (x = dx + dw = 716)
  // When open (p=1), door foreshortens into room right side revealing lockers!
  const doorW = dw * (1 - p * 0.72);
  const hingeX = dx + dw;
  const tipX = hingeX - doorW;
  const tipSkew = p * 26;

  ctx.save();
  // Hallway sunlight wedge across classroom floor when door is open
  if (p > 0.04) {
    ctx.fillStyle = `rgba(255, 249, 212, ${(0.34 * p).toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(dx, dy + dh);
    ctx.lineTo(dx + dw * p * 0.92, dy + dh);
    ctx.lineTo(dx + dw * p * 1.45 - 60, SLICE_H);
    ctx.lineTo(dx - 240 * p, SLICE_H);
    ctx.closePath();
    ctx.fill();
  }

  // Door leaf
  ctx.fillStyle = '#9E6842';
  ctx.strokeStyle = INK_PROP;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(hingeX, dy);
  ctx.lineTo(tipX, dy + tipSkew);
  ctx.lineTo(tipX, dy + dh - tipSkew * 0.4);
  ctx.lineTo(hingeX, dy + dh);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Frosted door glass pane (scales with perspective foreshortening)
  const gx1 = tipX + doorW * 0.24;
  const gx2 = tipX + doorW * 0.76;
  if (doorW > 64) {
    ctx.fillStyle = '#CBE4F0';
    ctx.strokeStyle = INK_PROP;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(gx1, dy + 48 + tipSkew * 0.7);
    ctx.lineTo(gx2, dy + 48 + tipSkew * 0.2);
    ctx.lineTo(gx2, dy + 230 + tipSkew * 0.1);
    ctx.lineTo(gx1, dy + 230 + tipSkew * 0.4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Brass lock plate & lever handle on left edge of door
    ctx.fillStyle = '#E5BE5E';
    ctx.beginPath();
    ctx.roundRect(tipX + Math.max(8, doorW * 0.08), dy + 312, Math.max(12, doorW * 0.09), 52, 5);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(tipX + Math.max(14, doorW * 0.125), dy + 340, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

// Angle A — Room 108 Table & Chalkboard Establishing (TRUE human-to-furniture scale!)
function paintRoom108TableAngle(ctx: CanvasRenderingContext2D, w: number, h: number) {
  // Warm cream plaster wall & sage-teal wainscoting
  const wallG = ctx.createLinearGradient(0, 0, 0, h * 0.74);
  wallG.addColorStop(0, '#F5E7CE');
  wallG.addColorStop(1, '#E6D0AC');
  ctx.fillStyle = wallG;
  ctx.fillRect(0, 0, w, h * 0.74);
  ctx.fillStyle = '#8FB4AC';
  ctx.fillRect(0, h * 0.6, w, h * 0.14);
  ink(ctx, INK_PROP, 4);
  ctx.strokeRect(-4, h * 0.6, w + 8, h * 0.14);

  // Tiled warm beige floor
  ctx.fillStyle = '#D8C5A8';
  ctx.fillRect(0, h * 0.74, w, h * 0.26);
  ctx.strokeStyle = 'rgba(110, 84, 56, 0.28)';
  ctx.lineWidth = 2.5;
  for (let fy = h * 0.8; fy < h; fy += 48) {
    ctx.beginPath();
    ctx.moveTo(0, fy);
    ctx.lineTo(w, fy);
    ctx.stroke();
  }
  for (let fx = 100; fx < w; fx += 160) {
    ctx.beginPath();
    ctx.moveTo(fx, h * 0.74);
    ctx.lineTo(fx - 90, h);
    ctx.stroke();
  }
  ink(ctx, INK_PROP, 4);
  ctx.beginPath();
  ctx.moveTo(0, h * 0.74);
  ctx.lineTo(w, h * 0.74);
  ctx.stroke();

  // Tall wooden bookshelf LEFT (connecting directly to Door Angle!)
  ctx.fillStyle = '#9C6640';
  ctx.fillRect(36, 152, 200, 382);
  ctx.strokeRect(36, 152, 200, 382);
  ctx.fillStyle = '#6E452A';
  for (let sy = 178; sy < 490; sy += 86) {
    ctx.fillRect(48, sy, 176, 66);
    ctx.strokeRect(48, sy, 176, 66);
    for (let bx = 58; bx < 208; bx += 28) {
      const cols = ['#E06C75', '#61AFEF', '#E5C07B', '#98C379', '#C678DD'];
      ctx.fillStyle = cols[(bx + sy) % cols.length];
      ctx.fillRect(bx, sy + 18, 20, 48);
      ctx.strokeRect(bx, sy + 18, 20, 48);
    }
    ctx.fillStyle = '#6E452A';
  }

  // Huge Dark Green Chalkboard CENTER (well above heads, real school scale!)
  ctx.fillStyle = '#2E5B47';
  ctx.strokeStyle = '#6C422B';
  ctx.lineWidth = 14;
  ctx.fillRect(306, 94, 680, 294);
  ctx.strokeRect(306, 94, 680, 294);
  ink(ctx, INK_PROP, 4);
  ctx.strokeRect(299, 87, 694, 308);
  // Chalk art notes
  ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
  ctx.font = '800 28px "Nunito", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('AFTER SCHOOL ART', 344, 154);
  ctx.strokeStyle = 'rgba(255,255,255,0.68)';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(344, 172);
  ctx.lineTo(598, 172);
  ctx.stroke();
  ctx.font = '700 21px "Nunito", sans-serif';
  ctx.fillText('• shading & blue shadows', 344, 214);
  ctx.fillText('• portrait sketches: FRI', 344, 252);
  // Shaded sphere chalk sketch on right
  ctx.beginPath();
  ctx.arc(822, 232, 68, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.beginPath();
  ctx.arc(804, 216, 40, 0, Math.PI * 2);
  ctx.fill();

  // Supply / Storage door far right (connecting room layout cleanly!)
  ctx.fillStyle = '#6C422B';
  ctx.fillRect(1080, 88, 168, 446);
  ctx.strokeRect(1080, 88, 168, 446);
  ctx.fillStyle = '#C9986E';
  ctx.fillRect(1092, 100, 144, 434);
  ctx.strokeRect(1092, 100, 144, 434);
  ctx.fillStyle = '#2B3A4A';
  ctx.beginPath();
  ctx.roundRect(1096, 36, 136, 36, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFE45E';
  ctx.font = '800 15px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SUPPLIES', 1164, 54);
  // Brass knob
  ctx.fillStyle = '#E5BE5E';
  ctx.beginPath();
  ctx.arc(1118, 336, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Teacher wall clock above chalkboard right
  ctx.fillStyle = '#FFFDF7';
  ctx.beginPath();
  ctx.arc(1038, 148, 36, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(1038, 148);
  ctx.lineTo(1038, 124);
  ctx.moveTo(1038, 148);
  ctx.lineTo(1058, 158);
  ctx.stroke();
}

// Foreground Oak Demo Table drawn IN FRONT of seated/standing characters in Angle A!
export function drawRoom108ForegroundTable(ctx: CanvasRenderingContext2D, showCandyJar = true) {
  ink(ctx, INK_PROP, 5);
  // Under-table legs & panel shadow
  ctx.fillStyle = '#6E4528';
  ctx.fillRect(156, 514, 968, 32);
  ctx.strokeRect(156, 514, 968, 32);
  for (const lx of [178, 1068]) {
    ctx.fillStyle = '#7E5030';
    ctx.fillRect(lx, 544, 34, 180);
    ctx.strokeRect(lx, 544, 34, 180);
  }
  // Table surface slab
  ctx.fillStyle = '#BA8254';
  ctx.beginPath();
  ctx.moveTo(132, 484);
  ctx.lineTo(1148, 484);
  ctx.lineTo(1196, 524);
  ctx.lineTo(84, 524);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#9C6942';
  ctx.fillRect(84, 524, 1112, 22);
  ctx.strokeRect(84, 524, 1112, 22);

  if (showCandyJar) {
    ctx.fillStyle = 'rgba(218, 242, 255, 0.88)';
    ctx.beginPath();
    ctx.roundRect(1022, 420, 56, 68, 12);
    ctx.fill();
    ctx.stroke();
    for (const [cx, cy, col] of [
      [1040, 466, '#FF6B9E'],
      [1058, 468, '#FFE45E'],
      [1049, 448, '#69DB7C'],
      [1039, 442, '#74C0FC'],
    ] as const) {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#E11D48';
    ctx.fillRect(1024, 412, 52, 12);
    ctx.strokeRect(1024, 412, 52, 12);
  }
}

// Angle B — Reverse Doorway Angle with REAL Hallway Blue Lockers (TALL 582px door!)
function paintRoom108DoorHallway(ctx: CanvasRenderingContext2D, w: number, h: number) {
  // Cream classroom wall & teal wainscot
  ctx.fillStyle = '#F5E7CE';
  ctx.fillRect(0, 0, w, 490);
  ctx.fillStyle = '#8FB4AC';
  ctx.fillRect(0, 490, w, 168);
  ink(ctx, INK_PROP, 4);
  ctx.strokeRect(-4, 490, w + 8, 168);

  // Tiled floor
  ctx.fillStyle = '#D8C5A8';
  ctx.fillRect(0, 658, w, h - 658);
  ctx.strokeStyle = 'rgba(110, 84, 56, 0.28)';
  ctx.lineWidth = 2.5;
  for (let fx = 60; fx < w; fx += 150) {
    ctx.beginPath();
    ctx.moveTo(fx, 658);
    ctx.lineTo(fx - 70, h);
    ctx.stroke();
  }
  ink(ctx, INK_PROP, 4);
  ctx.beginPath();
  ctx.moveTo(0, 658);
  ctx.lineTo(w, 658);
  ctx.stroke();

  // Left wall Corkboard with pinned student sketches (like Nia 0:03!)
  ctx.fillStyle = '#8C5B36';
  ctx.fillRect(42, 146, 316, 268);
  ctx.strokeRect(42, 146, 316, 268);
  ctx.fillStyle = '#C9986B';
  ctx.fillRect(58, 162, 284, 236);
  ctx.strokeRect(58, 162, 284, 236);
  for (const [px, py, col] of [
    [82, 186, '#FFFDF7'],
    [186, 198, '#FFE8A3'],
    [118, 294, '#D8F5E5'],
  ] as const) {
    ctx.fillStyle = col;
    ctx.fillRect(px, py, 82, 88);
    ctx.strokeRect(px, py, 82, 88);
    ctx.fillStyle = '#EF233C';
    ctx.beginPath();
    ctx.arc(px + 41, py + 12, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Sunlit School Hallway visible THROUGH the tall RM 108 doorway (468..716, 76..658)!
  ctx.fillStyle = '#EAEFF5';
  ctx.fillRect(468, 76, 248, 582);
  // Hallway blue lockers!
  for (let lx = 482; lx < 692; lx += 56) {
    ctx.fillStyle = '#4B82B8';
    ctx.fillRect(lx, 178, 50, 392);
    ink(ctx, INK_PROP, 3.2);
    ctx.strokeRect(lx, 178, 50, 392);
    ctx.fillStyle = '#2E5984';
    ctx.fillRect(lx + 10, 206, 30, 8);
    ctx.fillRect(lx + 10, 222, 30, 8);
    ctx.fillStyle = '#CBD5E1';
    ctx.fillRect(lx + 38, 354, 6, 24);
  }
  // Hallway tile floor strip
  ctx.fillStyle = '#E8E0D2';
  ctx.fillRect(468, 570, 248, 88);
  ink(ctx, INK_PROP, 3);
  ctx.beginPath();
  ctx.moveTo(468, 570);
  ctx.lineTo(716, 570);
  ctx.stroke();

  // Tall dark wood door casing + RM 108 plaque above
  ctx.fillStyle = '#6C422B';
  ink(ctx, INK_PROP, 5);
  ctx.fillRect(444, 54, 24, 608);
  ctx.strokeRect(444, 54, 24, 608);
  ctx.fillRect(716, 54, 24, 608);
  ctx.strokeRect(716, 54, 24, 608);
  ctx.fillRect(444, 52, 296, 24);
  ctx.strokeRect(444, 52, 296, 24);

  ctx.fillStyle = '#2B3A4A';
  ctx.beginPath();
  ctx.roundRect(528, 12, 128, 34, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFE45E';
  ctx.font = '800 17px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('RM 108', 592, 29);

  // Right bookshelf + chalkboard edge (connecting right back to Angle A!)
  ctx.fillStyle = '#9C6640';
  ctx.fillRect(784, 162, 210, 420);
  ctx.strokeRect(784, 162, 210, 420);
  for (let sy = 188; sy < 520; sy += 92) {
    ctx.fillStyle = '#6E452A';
    ctx.fillRect(798, sy, 182, 72);
    ctx.strokeRect(798, sy, 182, 72);
    for (let bx = 808; bx < 956; bx += 30) {
      const cols = ['#E06C75', '#61AFEF', '#E5C07B', '#98C379'];
      ctx.fillStyle = cols[(bx + sy) % cols.length];
      ctx.fillRect(bx, sy + 20, 22, 52);
      ctx.strokeRect(bx, sy + 20, 22, 52);
    }
  }
  ctx.fillStyle = '#2E5B47';
  ctx.strokeStyle = '#6C422B';
  ctx.lineWidth = 14;
  ctx.fillRect(1056, 114, 240, 326);
  ctx.strokeRect(1056, 114, 240, 326);
  ink(ctx, INK_PROP, 4);
  ctx.strokeRect(1049, 107, 254, 340);
}

// Macro Insert — Hallway Light Strip Closing Across Classroom Floor (Nia 0:27–0:29!)
export function drawDoorFloorLightClosing(ctx: CanvasRenderingContext2D, closeP: number) {
  const p = Math.max(0, Math.min(1, closeP));
  // Darkened classroom tile floor seen from above/door threshold
  const shade = Math.round(28 + (1 - p) * 24);
  ctx.fillStyle = `rgb(${156 - shade}, ${134 - shade}, ${108 - shade})`;
  ctx.fillRect(0, 0, SLICE_W, SLICE_H);

  // Perspective tile grid
  ctx.strokeStyle = 'rgba(42, 28, 18, 0.35)';
  ctx.lineWidth = 4;
  for (let ty = 120; ty < SLICE_H; ty += 130) {
    ctx.beginPath();
    ctx.moveTo(0, ty);
    ctx.lineTo(SLICE_W, ty);
    ctx.stroke();
  }
  for (let tx = 80; tx < SLICE_W; tx += 220) {
    ctx.beginPath();
    ctx.moveTo(SLICE_W * 0.5 + (tx - SLICE_W * 0.5) * 0.72, 0);
    ctx.lineTo(tx, SLICE_H);
    ctx.stroke();
  }

  // Bright warm wedge of hallway light narrowing to ZERO as the door shuts!
  const halfTop = Math.max(0, 175 * (1 - p));
  const halfBot = Math.max(0, 360 * (1 - p));
  if (p < 0.98) {
    ctx.fillStyle = `rgba(255, 247, 208, ${(0.88 * (1 - p * 0.45)).toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(SLICE_W * 0.5 - halfTop, 0);
    ctx.lineTo(SLICE_W * 0.5 + halfTop, 0);
    ctx.lineTo(SLICE_W * 0.5 + halfBot, SLICE_H);
    ctx.lineTo(SLICE_W * 0.5 - halfBot, SLICE_H);
    ctx.closePath();
    ctx.fill();
  }

  // Dark vertical door jamb silhouettes framing left/right edges
  ctx.fillStyle = '#2B1B14';
  ctx.fillRect(0, 0, 96, SLICE_H);
  ctx.fillRect(SLICE_W - 96, 0, 96, SLICE_H);
}

// Angle C — TRUE 2x Close-Up Background for Ms. Cole (BIG chalkboard behind her!)
function paintRoom108ColeMCU(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = '#EFE0C4';
  ctx.fillRect(0, 0, w, h);
  // Massive close-up chalkboard behind Ms. Cole's shoulders (matches chest-up scale!)
  ctx.fillStyle = '#2E5B47';
  ctx.strokeStyle = '#6C422B';
  ctx.lineWidth = 22;
  ctx.fillRect(-40, 26, 1180, 500);
  ctx.strokeRect(-40, 26, 1180, 500);
  // Oversized chalk text + shaded sphere matching Table Angle!
  ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.font = '800 56px "Nunito", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('AFTER SCHOOL', 62, 132);
  ctx.font = '700 42px "Nunito", sans-serif';
  ctx.fillText('• shading', 62, 224);
  ctx.fillText('• blue shadows', 62, 294);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.52)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(980, 260, 128, 0, Math.PI * 2);
  ctx.stroke();

  // Foreground wooden desk edge at bottom of close-up!
  ctx.fillStyle = '#BA8254';
  ink(ctx, INK_PROP, 6);
  ctx.fillRect(-20, 628, w + 40, 110);
  ctx.strokeRect(-20, 628, w + 40, 110);
}

// Angle D — TRUE 2x Close-Up Background for Momo (BIG corkboard + doorway behind her!)
function paintRoom108MomoMCU(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = '#F2E2C6';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#8FB4AC';
  ctx.fillRect(0, 490, w, h - 490);
  // Close-up tall door frame right behind Momo's left edge
  ctx.fillStyle = '#6C422B';
  ink(ctx, INK_PROP, 6);
  ctx.fillRect(72, -10, 42, 650);
  ctx.strokeRect(72, -10, 42, 650);
  ctx.fillStyle = '#9E6842';
  ctx.fillRect(-10, -10, 86, 650);
  ctx.strokeRect(-10, -10, 86, 650);
  // Close-up green chalkboard left edge behind Momo's right shoulder (matches spatial logic!)
  ctx.fillStyle = '#2E5B47';
  ctx.strokeStyle = '#6C422B';
  ctx.lineWidth = 22;
  ctx.fillRect(880, 28, 460, 490);
  ctx.strokeRect(880, 28, 460, 490);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.font = '800 50px "Nunito", sans-serif';
  ctx.fillText('ART', 940, 148);
  // Bookshelf softly between door & chalkboard
  ctx.fillStyle = '#9C6640';
  ink(ctx, INK_PROP, 5);
  ctx.fillRect(218, 92, 540, 490);
  ctx.strokeRect(218, 92, 540, 490);
  for (let sy = 132; sy < 520; sy += 160) {
    ctx.fillStyle = '#6E452A';
    ctx.fillRect(242, sy, 492, 124);
    ctx.strokeRect(242, sy, 492, 124);
    for (let bx = 266; bx < 680; bx += 56) {
      const cols = ['#E06C75', '#61AFEF', '#E5C07B', '#98C379'];
      ctx.fillStyle = cols[(bx + sy) % cols.length];
      ctx.fillRect(bx, sy + 32, 42, 92);
      ctx.strokeRect(bx, sy + 32, 42, 92);
    }
  }
  // Foreground wooden desk edge at bottom of close-up!
  ctx.fillStyle = '#BA8254';
  ink(ctx, INK_PROP, 6);
  ctx.fillRect(-20, 628, w + 40, 110);
  ctx.strokeRect(-20, 628, w + 40, 110);
}

// Close-up Classroom Door Handle & Thumbturn Deadbolt Locking!
export function drawDoorLockCloseUp(
  ctx: CanvasRenderingContext2D,
  lockP: number,
  handP: number
) {
  // Bright cream wall & wood doorframe filling frame
  ctx.fillStyle = '#EFE2C9';
  ctx.fillRect(0, 0, SLICE_W, SLICE_H);
  // Dark wood frame vertical trim
  ctx.fillStyle = '#6C422B';
  ctx.strokeStyle = INK_PROP;
  ctx.lineWidth = 6;
  ctx.fillRect(790, -10, 86, SLICE_H + 20);
  ctx.strokeRect(790, -10, 86, SLICE_H + 20);
  // Closed honey-walnut classroom door panel
  ctx.fillStyle = '#A86E46';
  ctx.fillRect(-10, -10, 800, SLICE_H + 20);
  ctx.strokeRect(-10, -10, 800, SLICE_H + 20);
  // Vertical wood grain planks
  ctx.strokeStyle = 'rgba(72, 42, 22, 0.25)';
  ctx.lineWidth = 4;
  for (let gx = 90; gx < 760; gx += 120) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, SLICE_H);
    ctx.stroke();
  }
  // Brushed brass escutcheon lock plate
  ctx.fillStyle = '#E8C568';
  ctx.strokeStyle = INK_PROP;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(576, 178, 154, 368, 22);
  ctx.fill();
  ctx.stroke();
  // Inner subtle highlight
  ctx.fillStyle = '#F7E09C';
  ctx.fillRect(594, 198, 26, 326);

  // Deadbolt strike latch sliding into doorframe as lockP 0->1
  const boltSlide = Math.max(0, Math.min(1, lockP));
  ctx.fillStyle = '#CBD5E1';
  ctx.strokeStyle = INK_PROP;
  ctx.lineWidth = 5;
  ctx.fillRect(760, 262, 24 + boltSlide * 54, 48);
  ctx.strokeRect(760, 262, 24 + boltSlide * 54, 48);

  // Rotating thumbturn deadbolt knob (vertical -> horizontal LOCKED!)
  const knobAngle = boltSlide * (Math.PI * 0.5);
  ctx.save();
  ctx.translate(653, 286);
  ctx.fillStyle = '#D4AF4E';
  ctx.beginPath();
  ctx.arc(0, 0, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.rotate(knobAngle);
  ctx.fillStyle = '#F7E09C';
  ctx.beginPath();
  ctx.roundRect(-14, -36, 28, 72, 10);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Lower lever door handle
  ctx.fillStyle = '#D4AF4E';
  ctx.beginPath();
  ctx.arc(653, 456, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#F7E09C';
  ctx.beginPath();
  ctx.roundRect(500, 438, 166, 36, 16);
  ctx.fill();
  ctx.stroke();

  // Ms. Cole's hand reaching in from left & twisting the thumbturn!
  if (handP > 0.01) {
    const reachX = 120 + Math.min(1, handP) * 498;
    ctx.save();
    // Mustard/olive sweater sleeve
    ctx.fillStyle = '#737D3E';
    ctx.strokeStyle = INK_PROP;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.roundRect(-60, 248, reachX - 18, 92, 28);
    ctx.fill();
    ctx.stroke();
    // Hand & fingers pinching thumbturn
    ctx.fillStyle = '#F4B99B';
    ctx.beginPath();
    ctx.ellipse(reachX + 20, 294, 54, 42, -0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(reachX + 4, 246, 56, 24, 12);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(reachX + 10, 314, 54, 22, 11);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

// Highway Semi-Truck Side-View Insert ("My dad drives trucks for weeks...")
export function drawTruckHighwayInsert(ctx: CanvasRenderingContext2D, t: number, cx: number, cy: number, w = 520, h = 250) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.beginPath();
  ctx.roundRect(-w * 0.5, -h * 0.5, w, h, 20);
  ctx.fillStyle = '#1E3A5F';
  ctx.fill();
  ctx.save();
  ctx.clip();

  // Sunset highway sky
  const sk = ctx.createLinearGradient(0, -h * 0.5, 0, h * 0.25);
  sk.addColorStop(0, '#3B4C84');
  sk.addColorStop(0.55, '#E2846E');
  sk.addColorStop(1, '#FCD385');
  ctx.fillStyle = sk;
  ctx.fillRect(-w * 0.5, -h * 0.5, w, h);

  // Rolling distant desert/hills
  ctx.fillStyle = '#33425E';
  ctx.beginPath();
  ctx.moveTo(-w * 0.5, h * 0.16);
  ctx.quadraticCurveTo(-w * 0.2, -h * 0.1, 20, h * 0.12);
  ctx.quadraticCurveTo(w * 0.28, -h * 0.08, w * 0.5, h * 0.16);
  ctx.lineTo(w * 0.5, h * 0.5);
  ctx.lineTo(-w * 0.5, h * 0.5);
  ctx.closePath();
  ctx.fill();

  // Moving asphalt highway + dashed yellow center line
  ctx.fillStyle = '#32384A';
  ctx.fillRect(-w * 0.5, h * 0.18, w, h * 0.35);
  const dashOff = (t * 280) % 72;
  ctx.fillStyle = '#FFE45E';
  for (let dx = -w * 0.5 - 72; dx < w * 0.5 + 72; dx += 72) {
    ctx.fillRect(dx - dashOff, h * 0.34, 42, 7);
  }

  // Big cartoon 18-wheeler semi-truck cruising!
  const bob = Math.sin(t * 14) * 2;
  ctx.translate(0, bob);
  // Trailer
  ctx.fillStyle = '#F8FAFC';
  ctx.strokeStyle = INK_PROP;
  ctx.lineWidth = 4;
  ctx.fillRect(-195, -24, 240, 84);
  ctx.strokeRect(-195, -24, 240, 84);
  ctx.fillStyle = '#E04646';
  ctx.fillRect(-195, 22, 240, 14);
  // Cab
  ctx.fillStyle = '#E04646';
  ctx.beginPath();
  ctx.roundRect(52, -10, 92, 70, [10, 22, 6, 6]);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#BAE6FD';
  ctx.fillRect(88, 0, 42, 26);
  ctx.strokeRect(88, 0, 42, 26);
  // Headlight beam
  ctx.fillStyle = 'rgba(255, 246, 178, 0.36)';
  ctx.beginPath();
  ctx.moveTo(144, 34);
  ctx.lineTo(270, 12);
  ctx.lineTo(270, 74);
  ctx.lineTo(144, 52);
  ctx.closePath();
  ctx.fill();
  // Wheels
  for (const wx of [-154, -112, 72, 124]) {
    ctx.fillStyle = '#1E212B';
    ctx.beginPath();
    ctx.arc(wx, 62, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#CBD5E1';
    ctx.beginPath();
    ctx.arc(wx, 62, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  ctx.strokeStyle = INK_PROP;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(-w * 0.5, -h * 0.5, w, h, 20);
  ctx.stroke();
  ctx.restore();
}

export interface SliceAssetCache {
  lotA0: HTMLCanvasElement;
  lotA6: HTMLCanvasElement;
  lotA8Slate: HTMLCanvasElement;
  lotABlurredBright: HTMLCanvasElement;
  lotB4: HTMLCanvasElement;
  classroom0: HTMLCanvasElement;
  classroomShot3Glow: HTMLCanvasElement;
  classroom8: HTMLCanvasElement;
  classroomDoorAngle: HTMLCanvasElement;
  classroomDoorBlurred: HTMLCanvasElement;
  room108Table: HTMLCanvasElement;
  room108DoorHallway: HTMLCanvasElement;
  room108ColeMCU: HTMLCanvasElement;
  room108MomoMCU: HTMLCanvasElement;
  momoBedroomJune: HTMLCanvasElement;
  momoBedroomNight: HTMLCanvasElement;
  momoKitchenNight: HTMLCanvasElement;
  dadTruckCab: HTMLCanvasElement;
  toriBedroomAug: HTMLCanvasElement;
  shot1WorldDesat: HTMLCanvasElement;
  shot1SedanDesat: HTMLCanvasElement;
  fgToriBackOts9: HTMLCanvasElement;
  fgMomoCarEdge5: HTMLCanvasElement;
}

let cachedAssets: SliceAssetCache | null = null;

export function getSliceAssets(): SliceAssetCache {
  if (cachedAssets) return cachedAssets;

  const lotABase = makeCanvas(SLICE_W, SLICE_H);
  paintParkingLotAngleA(lotABase.getContext('2d')!, SLICE_W, SLICE_H);

  const lotBBase = makeCanvas(SLICE_W, SLICE_H);
  paintParkingLotAngleB(lotBBase.getContext('2d')!, SLICE_W, SLICE_H);

  const classBase = makeCanvas(SLICE_W, SLICE_H);
  paintArtClassroom(classBase.getContext('2d')!, SLICE_W, SLICE_H);

  const classDoor = makeCanvas(SLICE_W, SLICE_H);
  paintClassroomDoorAngle(classDoor.getContext('2d')!, SLICE_W, SLICE_H);

  const room108Table = makeCanvas(SLICE_W, SLICE_H);
  paintRoom108TableAngle(room108Table.getContext('2d')!, SLICE_W, SLICE_H);

  const room108DoorHallway = makeCanvas(SLICE_W, SLICE_H);
  paintRoom108DoorHallway(room108DoorHallway.getContext('2d')!, SLICE_W, SLICE_H);

  const room108ColeMCU = makeCanvas(SLICE_W, SLICE_H);
  paintRoom108ColeMCU(room108ColeMCU.getContext('2d')!, SLICE_W, SLICE_H);

  const room108MomoMCU = makeCanvas(SLICE_W, SLICE_H);
  paintRoom108MomoMCU(room108MomoMCU.getContext('2d')!, SLICE_W, SLICE_H);

  // Use Momo's EXACT 6 Calm Tricks bedroom (daytime & nighttime!)
  const bedroomJune = makeCanvas(SLICE_W, SLICE_H);
  drawBackground(bedroomJune.getContext('2d')!, 'bedroom-desk', 0);

  const bedroomNight = makeCanvas(SLICE_W, SLICE_H);
  drawMomoBedroomNight(bedroomNight.getContext('2d')!, 0);

  const kitchenNight = makeCanvas(SLICE_W, SLICE_H);
  paintMomoKitchenNight(kitchenNight.getContext('2d')!, SLICE_W, SLICE_H);

  const truckCab = makeCanvas(SLICE_W, SLICE_H);
  paintDadTruckCab(truckCab.getContext('2d')!, SLICE_W, SLICE_H);

  const toriBed = makeCanvas(SLICE_W, SLICE_H);
  paintToriBedroomAug(toriBed.getContext('2d')!, SLICE_W, SLICE_H);

  const classGlow = makeCanvas(SLICE_W, SLICE_H);
  const cgCtx = classGlow.getContext('2d')!;
  cgCtx.drawImage(classBase, 0, 0);
  const warmGlow = cgCtx.createRadialGradient(640, 320, 40, 640, 340, 540);
  warmGlow.addColorStop(0, 'rgba(255, 232, 138, 0.36)');
  warmGlow.addColorStop(0.6, 'rgba(255, 224, 150, 0.12)');
  warmGlow.addColorStop(1, 'rgba(255, 224, 150, 0)');
  cgCtx.fillStyle = warmGlow;
  cgCtx.fillRect(0, 0, SLICE_W, SLICE_H);

  const sedanRaw = makeCanvas(SLICE_W, SLICE_H);
  drawColeSedan(sedanRaw.getContext('2d')!, 858, 576, 1.98, 0.22, false);

  const carEdgeRaw = makeCanvas(SLICE_W, SLICE_H);
  drawColeSedan(carEdgeRaw.getContext('2d')!, 930, 520, 1.32, 0.14, false);

  // Pre-baked soft blurred real environments (ZERO dark purple voids, ZERO live ctx.filter!)
  cachedAssets = {
    lotA0: lotABase,
    lotA6: bakeFiltered(lotABase, 3, false, 1),
    lotA8Slate: bakeFiltered(lotABase, 3, true, 0.86, true),
    lotABlurredBright: bakeFiltered(lotABase, 4.5, false, 1.03, false),
    lotB4: bakeFiltered(lotBBase, 2.2, false, 1),
    classroom0: classBase,
    classroomShot3Glow: classGlow,
    classroom8: bakeFiltered(classBase, 3.2, false, 0.96),
    classroomDoorAngle: classDoor,
    classroomDoorBlurred: bakeFiltered(classDoor, 4.5, false, 0.98, false),
    room108Table,
    room108DoorHallway,
    room108ColeMCU: bakeFiltered(room108ColeMCU, 2.6, false, 1.0, false),
    room108MomoMCU: bakeFiltered(room108MomoMCU, 2.6, false, 1.0, false),
    momoBedroomJune: bedroomJune,
    momoBedroomNight: bedroomNight,
    momoKitchenNight: kitchenNight,
    dadTruckCab: truckCab,
    toriBedroomAug: toriBed,
    shot1WorldDesat: bakeShot1WorldDesat(lotABase),
    shot1SedanDesat: bakeFiltered(sedanRaw, 0, true, 0.94, false),
    fgToriBackOts9: bakeFgToriBackOts9(),
    fgMomoCarEdge5: bakeFiltered(carEdgeRaw, 3, false, 0.92),
  };
  return cachedAssets;
}
