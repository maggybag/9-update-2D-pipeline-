import { CastId } from '../showcase/wardrobeMap';
import { buildCastHeadLayers, CAST_SKIN, headDefsSvg, origHandSvg, SVG_INK } from './svgHeads';
import { TRACED_OUTFITS, TracedOutfit } from './tracedContours';

// ── Color Utilities ───────────────────────────────────────────────────────────
function shade(hex: string, amt: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, Math.max(0, (num >> 16) + amt));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0xff) + amt));
  const b = Math.min(255, Math.max(0, (num & 0xff) + amt));
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

// Smooth Catmull-Rom curve builder from [x, y] points
function smoothPathSegment(pts: [number, number][]): string {
  if (pts.length < 2) return '';
  if (pts.length === 2) return `L${pts[1][0].toFixed(1)} ${pts[1][1].toFixed(1)}`;
  const d: string[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d.push(`C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`);
  }
  return d.join(' ');
}

// ── Pattern & Motif Helpers ───────────────────────────────────────────────────
function tartanDef(id: string, base: string, band: string, accent: string, white: string, size = 24): string {
  return `<pattern id="${id}" width="${size}" height="${size}" patternUnits="userSpaceOnUse">
    <rect width="${size}" height="${size}" fill="${base}" />
    <rect x="0" y="${size * 0.14}" width="${size}" height="${size * 0.28}" fill="${band}" />
    <rect x="${size * 0.14}" y="0" width="${size * 0.28}" height="${size}" fill="${band}" />
    <rect x="0" y="${size * 0.56}" width="${size}" height="2.6" fill="${accent}" />
    <rect x="${size * 0.56}" y="0" width="2.6" height="${size}" fill="${accent}" />
    <rect x="0" y="${size * 0.82}" width="${size}" height="1.6" fill="${white}" />
    <rect x="${size * 0.82}" y="0" width="1.6" height="${size}" fill="${white}" />
  </pattern>`;
}

function vStripeDef(id: string, base: string, stripe: string, w = 12): string {
  return `<pattern id="${id}" width="${w}" height="16" patternUnits="userSpaceOnUse">
    <rect width="${w}" height="16" fill="${base}" />
    <rect width="${w * 0.44}" height="16" fill="${stripe}" />
  </pattern>`;
}

function hStripeDef(id: string, base: string, stripe: string, h = 22): string {
  return `<pattern id="${id}" width="16" height="${h}" patternUnits="userSpaceOnUse">
    <rect width="16" height="${h}" fill="${base}" />
    <rect width="16" height="${h * 0.48}" fill="${stripe}" />
  </pattern>`;
}

function strawberrySvg(cx: number, cy: number, scale = 1, rot = 0): string {
  return `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${scale})">
    <path d="M0 -13 C17 -16 17 8 0 21 C-17 8 -17 -16 0 -13 Z" fill="#E04D67" stroke="${SVG_INK}" stroke-width="2.3" />
    <path d="M-8 -4 C-9 2 -7 7 -4 10" fill="none" stroke="#FF9FB1" stroke-width="2.5" stroke-linecap="round" opacity="0.68" />
    <ellipse cx="-6" cy="-2" rx="1.3" ry="2.1" fill="#FFE5A8" />
    <ellipse cx="5" cy="-3" rx="1.3" ry="2.1" fill="#FFE5A8" />
    <ellipse cx="0" cy="4" rx="1.3" ry="2.1" fill="#FFE5A8" />
    <ellipse cx="-5" cy="10" rx="1.3" ry="2.1" fill="#FFE5A8" />
    <ellipse cx="5" cy="9" rx="1.3" ry="2.1" fill="#FFE5A8" />
    <path d="M-12 -11 Q-5 -19 0 -12 Q5 -19 12 -11 Q6 -7 0 -10 Q-6 -7 -12 -11 Z" fill="#8BB877" stroke="${SVG_INK}" stroke-width="2.0" />
    <path d="M0 -14 Q1 -19 -2 -22" fill="none" stroke="${SVG_INK}" stroke-width="2.3" stroke-linecap="round" />
  </g>`;
}

function heartSvg(cx: number, cy: number, fill = '#FFB2CD', scale = 1): string {
  return `<g transform="translate(${cx} ${cy}) scale(${scale})">
    <path d="M0 9.5 C-11 2 -12 -9 -4.5 -9.5 C-1.5 -9.8 0 -7 0 -5 C0 -7 1.5 -9.8 4.5 -9.5 C12 -9 11 2 0 9.5 Z" fill="${fill}" stroke="#D97C9F" stroke-width="1.5" />
  </g>`;
}

function starSvg(cx: number, cy: number, r = 17, fill = '#F7D147'): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.44;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push(`${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}" stroke="${SVG_INK}" stroke-width="2.3" stroke-linejoin="round" />
    <path d="M${cx} ${cy - r * 0.65} L${cx + r * 0.16} ${cy - r * 0.16} L${cx} ${cy + r * 0.04} L${cx - r * 0.16} ${cy - r * 0.16} Z" fill="rgba(255,252,220,0.52)" />`;
}

function cableLinesSvg(xs: number[], y0: number, y1: number, color = 'rgba(75,36,53,0.2)'): string {
  let out = '';
  for (const x of xs) {
    for (let y = y0; y < y1 - 12; y += 16) {
      out += `<path d="M${x - 3.6} ${y} Q${x + 3.6} ${y + 6} ${x - 3.6} ${y + 12} M${x + 3.6} ${y} Q${x - 3.6} ${y + 6} ${x + 3.6} ${y + 12}" fill="none" stroke="${color}" stroke-width="1.5" stroke-linecap="round" />`;
    }
  }
  return out;
}

function ribLinesSvg(x0: number, x1: number, y0: number, y1: number, step = 6.2, color = 'rgba(75,36,53,0.26)'): string {
  let out = '';
  for (let x = x0; x <= x1; x += step) {
    out += `<line x1="${x.toFixed(1)}" y1="${y0}" x2="${x.toFixed(1)}" y2="${y1}" stroke="${color}" stroke-width="1.35" />`;
  }
  return out;
}

function buttonsSvg(cx: number, ys: number[], fill = '#F7F1E6', r = 3.0): string {
  return ys
    .map((y) => `<circle cx="${cx}" cy="${y}" r="${r}" fill="${fill}" stroke="${SVG_INK}" stroke-width="1.6" />`)
    .join('');
}

function beadNecklaceSvg(y: number, cx = 150): string {
  const colors = ['#C63526', '#E59A3D', '#62875D', '#D9A73E', '#9E3E52', '#52807A', '#C63526'];
  let out = `<path d="M${cx - 24} ${y - 6} Q${cx} ${y + 28} ${cx + 24} ${y - 6}" fill="none" stroke="${SVG_INK}" stroke-width="1.6" />`;
  colors.forEach((col, i) => {
    const t = i / (colors.length - 1);
    const x = cx - 22 + t * 44;
    const cy = y + Math.sin(t * Math.PI) * 16;
    out += `<circle cx="${x.toFixed(1)}" cy="${cy.toFixed(1)}" r="4.8" fill="${col}" stroke="${SVG_INK}" stroke-width="1.7" />`;
  });
  return out;
}

// ── Normalized Geometry Derived Directly from Pixel-Traced Measurements ───────
interface FitGeom {
  cx: number;
  chinY: number;
  neckHW: number;
  shY: number;
  shW: number;
  waistY: number;
  waistW: number;
  hipY: number;
  hipW: number;
  crotchY: number;
  kneeY: number;
  ankleY: number;
  shoeBot: number;
  shoeCxL: number;
  shoeCxR: number;
  shoeHW: number;
  wristX: number; // symmetric offset from cx
  wristY: number;
  handScale: number;
  isMan: boolean;
  bust: boolean;
  tr: TracedOutfit;
}

function getFitGeom(castId: CastId, outfitId: string): FitGeom {
  const tr = TRACED_OUTFITS[outfitId];
  const isMan = castId === 'dad' || castId === 'mrGrant';
  const isTeen = castId === 'momo' || castId === 'tori';
  const cx = 150; // keep centered cleanly over normalized 300px canvas
  const chinY = tr ? Math.max(210, Math.min(226, tr.chinY)) : 215;
  const neckHW = tr ? Math.max(11, Math.min(19, tr.neckHW)) : isMan ? 17 : 13;
  const shY = chinY + 28;
  const shW = tr ? Math.max(isMan ? 50 : 39, Math.min(isMan ? 59 : 48, tr.shHW * 0.88)) : isMan ? 54 : 42;
  const waistY = isMan ? 388 : isTeen ? 366 : 378;
  const waistW = isMan ? 45 : isTeen ? 34 : 35;
  const hipY = isMan ? 422 : isTeen ? 404 : 416;
  const hipW = isMan ? 50 : isTeen ? 48 : 51;
  const crotchY = tr ? Math.max(444, Math.min(480, tr.crotchY)) : isMan ? 468 : 458;
  const shoeBot = tr ? Math.max(702, Math.min(722, tr.shoeBot)) : 716;
  const rawOffL = tr ? Math.abs(tr.cx - tr.shoeCxL) : 29;
  const rawOffR = tr ? Math.abs(tr.shoeCxR - tr.cx) : 29;
  const shoeOff = Math.max(25, Math.min(35, (rawOffL + rawOffR) / 2));
  const shoeHW = tr ? Math.max(17, Math.min(25, tr.shoeHW)) : isMan ? 24 : 20;

  // Measured wrist symmetrical offset from figure center!
  const wxOff = tr
    ? Math.max(isMan ? 72 : 66, Math.min(isMan ? 90 : 82, (Math.abs(tr.cx - tr.wristL[0]) + Math.abs(tr.wristR[0] - tr.cx)) / 2))
    : isMan ? 80 : 73;
  const wristY = tr ? Math.max(404, Math.min(430, Math.round((tr.wristL[1] + tr.wristR[1]) / 2))) : 415;

  return {
    cx,
    chinY,
    neckHW,
    shY,
    shW,
    waistY,
    waistW,
    hipY,
    hipW,
    crotchY,
    kneeY: 558,
    ankleY: shoeBot - 44,
    shoeBot,
    shoeCxL: cx - shoeOff,
    shoeCxR: cx + shoeOff,
    shoeHW,
    wristX: wxOff,
    wristY,
    handScale: isMan ? 1.14 : isTeen ? 1.04 : 1.03,
    isMan,
    bust: !isMan && !isTeen,
    tr,
  };
}

// ── Build EXACT Pixel-Traced Symmetric Lower-Body Contour ─────────────────────
function tracedPantPath(g: FitGeom, style: 'wide' | 'straight' | 'slim' | 'cuffed' | 'cargo' | 'jogger' | 'flare' | 'pj' | 'shorts', topY: number, botY: number): string {
  const { cx, hipY, hipW, crotchY, kneeY, waistW, tr } = g;
  // Blend pixel-measured leg outer widths symmetrically around cx!
  const measuredW = (y: number, fallback: number): number => {
    if (!tr || !tr.legYs.length || y > 670 || y < 370) return fallback;
    let best = 0;
    let bd = 999;
    for (let i = 0; i < tr.legYs.length; i++) {
      const d = Math.abs(tr.legYs[i] - y);
      if (d < bd) { bd = d; best = i; }
    }
    if (bd > 24) return fallback;
    const hw = ((tr.cx - tr.legOL[best]) + (tr.legOR[best] - tr.cx)) / 2;
    return Math.max(24, Math.min(82, hw));
  };

  const wTop = waistW + 2;
  const wHip = style === 'slim' ? hipW - 2 : style === 'wide' ? hipW + 4 : Math.max(hipW, measuredW(hipY + 12, hipW));
  const wKnee =
    style === 'wide' ? Math.max(hipW + 10, measuredW(kneeY, hipW + 10)) :
    style === 'flare' ? Math.max(hipW - 4, measuredW(kneeY, hipW - 4)) :
    style === 'cargo' ? Math.max(hipW + 6, measuredW(kneeY, hipW + 6)) :
    style === 'jogger' ? Math.max(hipW + 3, measuredW(kneeY, hipW + 3)) :
    style === 'slim' ? Math.min(hipW - 4, measuredW(kneeY, hipW - 6)) :
    Math.min(hipW + 4, Math.max(38, measuredW(kneeY, hipW - 2)));
  const wHem =
    style === 'wide' ? Math.max(hipW + 16, measuredW(botY - 12, hipW + 16)) :
    style === 'flare' ? Math.max(hipW + 15, measuredW(botY - 12, hipW + 15)) :
    style === 'cargo' ? Math.max(hipW + 8, measuredW(botY - 12, hipW + 8)) :
    style === 'pj' ? Math.max(hipW + 6, measuredW(botY - 12, hipW + 6)) :
    style === 'shorts' ? Math.max(hipW + 3, measuredW(botY - 6, hipW + 3)) :
    style === 'jogger' || style === 'slim' ? Math.abs(g.shoeCxL - cx) + g.shoeHW * 0.55 :
    Math.abs(g.shoeCxL - cx) + g.shoeHW * 0.85;
  const inHem = style === 'wide' || style === 'flare' ? 6.5 : 8.8;

  const rPts: [number, number][] = style === 'shorts'
    ? [[cx + wTop, topY], [cx + wHip + 2, hipY + 12], [cx + wHem, botY]]
    : [[cx + wTop, topY], [cx + wHip + 2, hipY + 14], [cx + wKnee, kneeY], [cx + wHem, botY - 12], [cx + wHem - 1, botY]];
  const lPts: [number, number][] = [...rPts].reverse().map(([x, y]) => [cx - (x - cx), y]);

  return `M${rPts[0][0].toFixed(1)} ${rPts[0][1].toFixed(1)} ${smoothPathSegment(rPts)}
    Q${(cx + (wHem + inHem) / 2).toFixed(1)} ${botY + 5} ${(cx + inHem).toFixed(1)} ${botY}
    C${(cx + inHem + 1).toFixed(1)} ${(kneeY + 10).toFixed(1)} ${(cx + 6).toFixed(1)} ${(crotchY + 30).toFixed(1)} ${(cx + 3).toFixed(1)} ${crotchY}
    L${(cx - 3).toFixed(1)} ${crotchY}
    C${(cx - 6).toFixed(1)} ${(crotchY + 30).toFixed(1)} ${(cx - inHem - 1).toFixed(1)} ${(kneeY + 10).toFixed(1)} ${(cx - inHem).toFixed(1)} ${botY}
    Q${(cx - (wHem + inHem) / 2).toFixed(1)} ${botY + 5} ${lPts[0][0].toFixed(1)} ${lPts[0][1].toFixed(1)}
    ${smoothPathSegment(lPts)}
    Q${cx} ${topY + 6} ${rPts[0][0].toFixed(1)} ${rPts[0][1].toFixed(1)} Z`;
}

// ── Unified Continuous Upper-Body (NO Floating Sticker Arms!) ─────────────────
// Draws continuous outer torso + shoulders + sleeves with clean diagonal seam lines
// only where real garments have drop-shoulder or armhole seams!
function buildUnifiedUpperSvg(
  uid: string,
  g: FitGeom,
  skin: string,
  skinShade: string,
  fill: string,
  sleeveFill: string,
  hemY: number,
  sleeveMode: 'sleeveless' | 'short' | 'dropShort' | 'puff' | 'threeQuarter' | 'long' | 'blouson',
  opts: {
    baseHex?: string;
    sleeveBaseHex?: string;
    cuffHex?: string;
    ribHemHex?: string;
    crewTrim?: string;
    piping?: string;
    dropShoulder?: boolean;
    vNeck?: boolean;
    cable?: boolean;
    collar?: 'peterpan' | 'notched' | 'polo' | 'turtle' | 'police' | 'shirt';
    buttons?: number[];
    pocket?: boolean;
    star?: boolean;
    tieKnot?: boolean;
    badge?: 'id' | 'police';
    vestColor?: string;
    tieColor?: string;
    openOuter?: {
      fill: string;
      baseHex: string;
      hemY: number;
      hood?: boolean;
      zip?: boolean;
      drawstrings?: boolean;
      cable?: boolean;
      buttons?: boolean;
      strawberry?: boolean;
      flannelGap?: boolean;
    };
    closedHoodie?: { drawColor: string; pocketColor: string; zip?: boolean };
    wrapRibbon?: boolean;
  } = {}
): string {
  const { cx, shY, shW, wristX, wristY, neckHW, bust, isMan } = g;
  const baseC = opts.baseHex || (fill.startsWith('#') ? fill : '#D9B8C4');
  const slBaseC = opts.sleeveBaseHex || (sleeveFill.startsWith('#') ? sleeveFill : baseC);
  const wBot = opts.dropShoulder ? g.hipW - 4 : g.waistW + 5;
  const awU = isMan ? 15.5 : 13;
  const awW = isMan ? 11 : 9.2;
  const ey = shY + 86;

  // 1. Bare skin arms tucked seamlessly behind sleeve openings + ORIGINAL 6 CALM TRICKS HANDS
  let armsUnder = '';
  for (const s of [-1, 1] as const) {
    const sx = cx + s * (shW - 6);
    const sy = shY + 12;
    const ex = cx + s * (shW + 17);
    const wx = cx + s * wristX;
    const wy = wristY;
    armsUnder += `<path d="M${sx} ${sy} C${sx + s * (awU + 4)} ${sy + 14} ${ex + s * (awU + 3)} ${ey - 8} ${wx + s * awW} ${wy} L${wx - s * awW} ${wy + 2} L${ex - s * (awU - 1)} ${ey + 4} C${sx - s * (awU - 2)} ${sy + 26} ${sx - s * 4} ${sy + 14} ${sx} ${sy} Z" fill="${skin}" stroke="${SVG_INK}" stroke-width="2.5" stroke-linejoin="round" />`;
    // Soft wrist shadow directly under cuff/hem
    armsUnder += `<rect x="${wx - awW}" y="${wy - 4}" width="${awW * 2}" height="7" fill="${skinShade}" opacity="0.6" />`;
    // EXACT ORIGINAL 6 CALM TRICKS RELAXED HAND (skin-matched!)
    armsUnder += origHandSvg(wx + s * 1, wy + 8, s === -1 ? 15 : -15, s === -1 ? 1 : -1, skin, g.handScale);
  }

  // 2. Continuous Garment Outer Contour (Shoulders → Sleeves → Torso)
  const buildSleeve = (s: -1 | 1): string => {
    if (sleeveMode === 'sleeveless') return '';
    const sx = cx + s * (shW - 5);
    const sy = shY + 4;
    const ex = cx + s * (shW + 17);
    const wx = cx + s * wristX;
    const wy = wristY;
    const clipId = `${uid}-sl${s === -1 ? 'L' : 'R'}`;
    let d = '';
    let cuff = '';

    if (sleeveMode === 'short') {
      const endY = sy + 52;
      d = `M${cx + s * (shW - 8)} ${sy} Q${cx + s * (shW + 4)} ${sy + 4} ${cx + s * (shW + 18)} ${endY - 4} Q${cx + s * (shW + 5)} ${endY + 6} ${cx + s * (shW - 14)} ${endY - 2} Z`;
      if (opts.piping) {
        cuff = `<path d="M${cx + s * (shW - 12)} ${endY - 8} Q${cx + s * (shW + 4)} ${endY + 1} ${cx + s * (shW + 17)} ${endY - 9}" fill="none" stroke="${opts.piping}" stroke-width="5.0" stroke-linecap="round" />`;
      }
    } else if (sleeveMode === 'dropShort') {
      const endY = sy + 72;
      d = `M${sx - s * 4} ${sy - 4} C${sx + s * 22} ${sy + 2} ${ex + s * 16} ${endY - 12} ${ex + s * 16} ${endY} Q${ex - s * 2} ${endY + 8} ${sx - s * 12} ${sy + 36} Z`;
    } else if (sleeveMode === 'puff') {
      const endY = sy + 56;
      d = `M${sx - s * 2} ${sy - 2} C${sx + s * 32} ${sy - 6} ${sx + s * 35} ${endY - 2} ${sx + s * 24} ${endY} Q${sx + s * 6} ${endY + 6} ${sx - s * 10} ${endY - 3} Z`;
      cuff = `<path d="M${sx - s * 10} ${endY - 4} Q${sx + s * 6} ${endY + 4} ${sx + s * 24} ${endY - 1}" fill="none" stroke="${SVG_INK}" stroke-width="2.1" />`;
    } else if (sleeveMode === 'threeQuarter') {
      const endY = ey + 28;
      d = `M${sx - s * 3} ${sy - 2} C${sx + s * 20} ${sy + 8} ${ex + s * 17} ${ey + 4} ${ex + s * 11} ${endY} Q${ex} ${endY + 7} ${ex - s * 12} ${endY - 2} C${sx - s * 10} ${sy + 48} ${sx - s * 6} ${sy + 22} ${sx - s * 3} ${sy - 2} Z`;
      cuff = `<path d="M${ex - s * 12} ${endY - 6} Q${ex} ${endY + 3} ${ex + s * 11} ${endY - 5}" fill="${opts.cuffHex || shade(slBaseC, -12)}" stroke="${SVG_INK}" stroke-width="2.1" />`;
    } else if (sleeveMode === 'blouson') {
      const cuffY = wy - 10;
      const outX = wx + s * (awW + 12);
      d = `M${sx - s * 2} ${sy - 2} C${sx + s * 18} ${sy + 8} ${ex + s * 22} ${ey + 18} ${outX} ${cuffY - 14} C${outX + s * 2} ${cuffY + 2} ${wx - s * (awW + 2)} ${cuffY + 5} ${wx - s * (awW + 3)} ${cuffY - 6} C${ex - s * (awU + 4)} ${ey + 14} ${sx - s * 6} ${sy + 42} ${sx - s * 4} ${sy + 14} Z`;
      const cx0 = Math.min(wx - s * (awW + 3), wx + s * (awW + 5));
      const cw = awW * 2 + 8;
      cuff = `<g><rect x="${cx0}" y="${cuffY - 2}" width="${cw}" height="12" rx="3" fill="${opts.cuffHex || shade(slBaseC, -14)}" stroke="${SVG_INK}" stroke-width="2.3" />${ribLinesSvg(cx0 + 4, cx0 + cw - 4, cuffY - 1, cuffY + 9, 4.8)}</g>`;
    } else {
      const cuffY = wy - 8;
      d = `M${sx - s * 3} ${sy - 2} C${sx + s * 18} ${sy + 10} ${ex + s * 14} ${ey} ${wx + s * (awW + 2)} ${cuffY} Q${wx} ${cuffY + 6} ${wx - s * (awW + 2)} ${cuffY + 1} L${ex - s * (awU + 1)} ${ey + 6} C${sx - s * 6} ${sy + 40} ${sx - s * 6} ${sy + 16} ${sx - s * 3} ${sy - 2} Z`;
      if (opts.piping) {
        cuff = `<line x1="${wx - s * (awW + 2)}" y1="${cuffY - 4}" x2="${wx + s * (awW + 2)}" y2="${cuffY - 4}" stroke="${opts.piping}" stroke-width="3.8" />`;
      } else if (opts.cuffHex) {
        const cx0 = Math.min(wx - s * (awW + 2), wx + s * (awW + 2));
        cuff = `<rect x="${cx0}" y="${cuffY - 2}" width="${(awW + 2) * 2}" height="11" rx="2.5" fill="${opts.cuffHex}" stroke="${SVG_INK}" stroke-width="2.2" />`;
      }
    }

    // Soft internal shading + highlight inside sleeve (NO heavy double line cutting shoulder!)
    return `<g>
      <defs><clipPath id="${clipId}"><path d="${d}" /></clipPath></defs>
      <path d="${d}" fill="${sleeveFill}" />
      <g clip-path="url(#${clipId})">
        <path d="M${sx + s * 10} ${sy + 18} C${ex + s * 9} ${ey - 8} ${wx + s * 5} ${wristY - 26} ${wx + s * 4} ${wristY - 18}" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="5" stroke-linecap="round" />
        <path d="M${sx - s * 5} ${sy + 26} L${ex - s * 7} ${ey + 8} L${wx - s * 6} ${wristY - 12}" fill="none" stroke="${shade(slBaseC, -28)}" stroke-width="6" opacity="0.28" stroke-linecap="round" />
        ${sleeveMode === 'long' || sleeveMode === 'blouson' || sleeveMode === 'threeQuarter' ? `<path d="M${ex - s * 8} ${ey + 2} Q${ex} ${ey + 7} ${ex + s * 8} ${ey + 1}" fill="none" stroke="rgba(60,26,38,0.28)" stroke-width="1.6" />` : ''}
      </g>
      <path d="${d}" fill="none" stroke="${SVG_INK}" stroke-width="2.5" stroke-linejoin="round" />
      ${cuff}
    </g>`;
  };

  // 3. Fitted Continuous Torso (covers armhole overlap smoothly so sleeves grow OUT of shoulders!)
  const neckL = cx - neckHW - 6;
  const neckR = cx + neckHW + 6;
  const neckDip = opts.vNeck ? shY + 32 : shY + 13;
  const torsoW = opts.dropShoulder ? shW + 5 : shW + 1;
  const td = `M${neckL} ${shY} Q${cx} ${neckDip} ${neckR} ${shY}
    Q${cx + torsoW} ${shY + 3} ${cx + torsoW} ${shY + 26}
    ${opts.dropShoulder ? `L${cx + wBot} ${hemY}` : bust ? `C${cx + torsoW - 2} ${shY + 56} ${cx + g.waistW + 2} ${g.waistY - 22} ${cx + wBot} ${hemY}` : `L${cx + torsoW - 3} ${shY + 62} L${cx + wBot} ${hemY}`}
    Q${cx} ${hemY + 9} ${cx - wBot} ${hemY}
    ${opts.dropShoulder ? `L${cx - torsoW} ${shY + 26}` : bust ? `C${cx - g.waistW - 2} ${g.waistY - 22} ${cx - torsoW + 2} ${shY + 56} ${cx - torsoW} ${shY + 26}` : `L${cx - torsoW + 3} ${shY + 62} L${cx - torsoW} ${shY + 26}`}
    Q${cx - torsoW} ${shY + 3} ${neckL} ${shY} Z`;

  // Continuous side-edge soft cel shadow inside torso clip
  const tClipId = `${uid}-tc`;
  let torsoDetails = '';
  if (opts.crewTrim) {
    torsoDetails += `<path d="M${neckL} ${shY + 1} Q${cx} ${neckDip + 1} ${neckR} ${shY + 1}" fill="none" stroke="${opts.crewTrim}" stroke-width="5.2" stroke-linecap="round" />`;
  }
  if (opts.cable) {
    torsoDetails += cableLinesSvg([cx - 22, cx, cx + 22], shY + 26, hemY - 12);
  }
  if (opts.ribHemHex) {
    torsoDetails += `<rect x="${cx - wBot + 1}" y="${hemY - 12}" width="${(wBot - 1) * 2}" height="12" rx="2" fill="${opts.ribHemHex}" stroke="${SVG_INK}" stroke-width="2.1" />
      ${ribLinesSvg(cx - wBot + 6, cx + wBot - 6, hemY - 11, hemY - 1, 6.2)}`;
  }
  if (opts.collar === 'turtle') {
    torsoDetails += `<rect x="${cx - neckHW - 3}" y="${g.chinY + 8}" width="${(neckHW + 3) * 2}" height="${shY - g.chinY + 2}" rx="4" fill="${fill}" stroke="${SVG_INK}" stroke-width="2.4" />
      ${ribLinesSvg(cx - neckHW, cx + neckHW, g.chinY + 10, shY + 8, 5.5)}`;
  } else if (opts.collar === 'peterpan') {
    torsoDetails += `<path d="M${cx} ${shY + 10} C${cx - 6} ${shY + 22} ${cx - 24} ${shY + 18} ${cx - 24} ${shY + 4} Q${cx - 12} ${shY - 2} ${cx} ${shY + 10} Z" fill="#FFFFFF" stroke="${SVG_INK}" stroke-width="2.1" />
      <path d="M${cx} ${shY + 10} C${cx + 6} ${shY + 22} ${cx + 24} ${shY + 18} ${cx + 24} ${shY + 4} Q${cx + 12} ${shY - 2} ${cx} ${shY + 10} Z" fill="#FFFFFF" stroke="${SVG_INK}" stroke-width="2.1" />`;
  } else if (opts.collar === 'notched' || opts.collar === 'police' || opts.collar === 'polo' || opts.collar === 'shirt') {
    torsoDetails += `<path d="M${cx} ${shY + 16} L${cx - 22} ${shY + 2} L${cx - 16} ${shY + 24} Z M${cx} ${shY + 16} L${cx + 22} ${shY + 2} L${cx + 16} ${shY + 24} Z" fill="${shade(baseC, -8)}" stroke="${SVG_INK}" stroke-width="2.1" stroke-linejoin="round" />`;
  }
  if (opts.vestColor) {
    torsoDetails += `<path d="M${neckL} ${shY + 2} L${cx} ${shY + 46} L${neckR} ${shY + 2} L${cx + torsoW - 2} ${shY + 20} L${cx + g.waistW + 6} ${hemY} Q${cx} ${hemY + 7} ${cx - g.waistW - 6} ${hemY} L${cx - torsoW + 2} ${shY + 20} Z" fill="${opts.vestColor}" stroke="${SVG_INK}" stroke-width="2.5" stroke-linejoin="round" />
      <rect x="${cx - g.waistW - 5}" y="${hemY - 12}" width="${(g.waistW + 5) * 2}" height="12" rx="2" fill="${shade(opts.vestColor, -14)}" stroke="${SVG_INK}" stroke-width="2.0" />
      ${ribLinesSvg(cx - g.waistW, cx + g.waistW, hemY - 11, hemY - 1, 6.2)}`;
    if (opts.tieColor) {
      torsoDetails += `<path d="M${cx - 6} ${shY + 10} L${cx + 6} ${shY + 10} L${cx + 9} ${shY + 34} L${cx} ${shY + 46} L${cx - 9} ${shY + 34} Z" fill="${opts.tieColor}" stroke="${SVG_INK}" stroke-width="2.1" />`;
    }
  }
  if (opts.buttons) {
    torsoDetails += `<line x1="${cx}" y1="${shY + 18}" x2="${cx}" y2="${hemY}" stroke="${SVG_INK}" stroke-width="1.6" opacity="0.65" />${buttonsSvg(cx, opts.buttons)}`;
  }
  if (opts.pocket) {
    torsoDetails += `<rect x="${cx + 10}" y="${shY + 40}" width="20" height="22" rx="2" fill="${shade(baseC, -6)}" stroke="${SVG_INK}" stroke-width="1.9" />`;
  }
  if (opts.star) {
    torsoDetails += starSvg(cx, shY + 56, 17, '#F7D147');
  }
  if (opts.tieKnot) {
    torsoDetails += `<path d="M${cx - 12} ${hemY - 2} L${cx + 12} ${hemY - 2} L${cx + 8} ${hemY + 13} L${cx - 8} ${hemY + 13} Z" fill="${fill}" stroke="${SVG_INK}" stroke-width="2.1" />
      <path d="M${cx - 4} ${hemY + 6} Q${cx - 13} ${hemY + 18} ${cx - 9} ${hemY + 28} M${cx + 4} ${hemY + 6} Q${cx + 13} ${hemY + 18} ${cx + 9} ${hemY + 28}" fill="none" stroke="${fill}" stroke-width="6" stroke-linecap="round" />
      <path d="M${cx - 4} ${hemY + 6} Q${cx - 13} ${hemY + 18} ${cx - 9} ${hemY + 28} M${cx + 4} ${hemY + 6} Q${cx + 13} ${hemY + 18} ${cx + 9} ${hemY + 28}" fill="none" stroke="${SVG_INK}" stroke-width="2.0" stroke-linecap="round" />`;
  }
  if (opts.badge === 'id') {
    torsoDetails += `<rect x="${cx + 12}" y="${shY + 42}" width="20" height="13" rx="2" fill="#FFFFFF" stroke="${SVG_INK}" stroke-width="1.8" />
      <rect x="${cx + 15}" y="${shY + 46}" width="10" height="2.5" rx="1" fill="#4EA1A8" />`;
  }
  if (opts.badge === 'police') {
    torsoDetails += `<path d="M${cx + 20} ${shY + 34} L${cx + 32} ${shY + 38} L${cx + 30} ${shY + 52} Q${cx + 20} ${shY + 58} ${cx + 10} ${shY + 52} L${cx + 8} ${shY + 38} Z" fill="#D5DBE2" stroke="${SVG_INK}" stroke-width="2.0" />
      <rect x="${cx - 32}" y="${shY + 56}" width="24" height="18" rx="2" fill="#232F48" stroke="${SVG_INK}" stroke-width="1.9" />
      <rect x="${cx + 8}" y="${shY + 56}" width="24" height="18" rx="2" fill="#232F48" stroke="${SVG_INK}" stroke-width="1.9" />`;
  }
  if (opts.closedHoodie) {
    torsoDetails += `<path d="M${cx - 22} ${shY - 2} Q${cx} ${shY + 22} ${cx + 22} ${shY - 2}" fill="none" stroke="${SVG_INK}" stroke-width="2.3" />
      ${opts.closedHoodie.zip ? `<line x1="${cx}" y1="${shY + 10}" x2="${cx}" y2="${hemY}" stroke="#D8DCE2" stroke-width="2.8" />` : ''}
      <path d="M${cx - 12} ${shY + 8} L${cx - 12} ${shY + 52} M${cx + 12} ${shY + 8} L${cx + 12} ${shY + 52}" stroke="${SVG_INK}" stroke-width="5.2" stroke-linecap="round" />
      <path d="M${cx - 12} ${shY + 8} L${cx - 12} ${shY + 52} M${cx + 12} ${shY + 8} L${cx + 12} ${shY + 52}" stroke="${opts.closedHoodie.drawColor}" stroke-width="2.4" stroke-linecap="round" />
      <path d="M${cx - 36} ${hemY - 46} L${cx - 4} ${hemY - 46} L${cx - 4} ${hemY - 16} L${cx - 30} ${hemY - 16} Z M${cx + 36} ${hemY - 46} L${cx + 4} ${hemY - 46} L${cx + 4} ${hemY - 16} L${cx + 30} ${hemY - 16} Z" fill="${opts.closedHoodie.pocketColor}" stroke="${SVG_INK}" stroke-width="2.0" />`;
  }
  if (opts.wrapRibbon) {
    torsoDetails += `<path d="M${cx - 24} ${shY + 10} L${cx + 28} ${hemY}" fill="none" stroke="${SVG_INK}" stroke-width="2.1" />
      <ellipse cx="${cx + 27}" cy="${hemY - 4}" rx="9" ry="5" fill="${shade(baseC, -16)}" stroke="${SVG_INK}" stroke-width="1.8" transform="rotate(-18 ${cx + 27} ${hemY - 4})" />
      <path d="M${cx + 27} ${hemY - 3} Q${cx + 22} ${hemY + 16} ${cx + 26} ${hemY + 28} M${cx + 28} ${hemY - 3} Q${cx + 36} ${hemY + 14} ${cx + 34} ${hemY + 26}" fill="none" stroke="${SVG_INK}" stroke-width="2.1" />`;
  }

  // Open outer layer (open hoodie / cardigan / flannel)
  let openMarkup = '';
  if (opts.openOuter) {
    const o = opts.openOuter;
    const gap = o.flannelGap ? 14 : 11;
    const drawSide = (s: -1 | 1) => {
      const innerX = cx + s * gap;
      const outX = cx + s * (shW + 2);
      const outBot = cx + s * (g.waistW + 7);
      const p = `M${cx + s * (neckHW + 2)} ${shY - 2} Q${outX} ${shY + 4} ${outX} ${shY + 26} L${outBot} ${o.hemY} L${innerX} ${o.hemY} L${innerX} ${shY + 18} Z`;
      return `<path d="${p}" fill="${o.fill}" stroke="${SVG_INK}" stroke-width="2.6" stroke-linejoin="round" />
        <rect x="${Math.min(innerX, outBot)}" y="${o.hemY - 12}" width="${Math.abs(outBot - innerX)}" height="12" rx="2" fill="${shade(o.baseHex, -12)}" stroke="${SVG_INK}" stroke-width="2.0" />
        ${ribLinesSvg(Math.min(innerX, outBot) + 5, Math.max(innerX, outBot) - 5, o.hemY - 11, o.hemY - 1, 6.2)}
        ${o.cable ? cableLinesSvg([cx + s * 28], shY + 28, o.hemY - 16) : ''}`;
    };
    openMarkup = drawSide(-1) + drawSide(1);
    if (o.hood) {
      openMarkup += `<path d="M${cx - 12} ${shY - 6} C${cx - 28} ${shY - 6} ${cx - 44} ${shY} ${cx - 48} ${shY + 10} L${cx - 10} ${shY + 28} Z M${cx + 12} ${shY - 6} C${cx + 28} ${shY - 6} ${cx + 44} ${shY} ${cx + 48} ${shY + 10} L${cx + 10} ${shY + 28} Z" fill="${o.fill}" stroke="${SVG_INK}" stroke-width="2.4" stroke-linejoin="round" />`;
    }
    if (o.zip) {
      openMarkup += `<line x1="${cx - gap + 1}" y1="${shY + 20}" x2="${cx - gap + 1}" y2="${o.hemY}" stroke="#FFFFFF" stroke-width="3.0" />
        <line x1="${cx + gap - 1}" y1="${shY + 20}" x2="${cx + gap - 1}" y2="${o.hemY}" stroke="#FFFFFF" stroke-width="3.0" />
        <line x1="${cx - gap + 2.5}" y1="${shY + 20}" x2="${cx - gap + 2.5}" y2="${o.hemY}" stroke="${SVG_INK}" stroke-width="1.4" stroke-dasharray="2.4 2.4" />
        <line x1="${cx + gap - 2.5}" y1="${shY + 20}" x2="${cx + gap - 2.5}" y2="${o.hemY}" stroke="${SVG_INK}" stroke-width="1.4" stroke-dasharray="2.4 2.4" />
        <path d="M${cx + gap - 1} ${o.hemY} L${cx + gap + 1} ${o.hemY + 12} Q${cx + gap - 1} ${o.hemY + 15} ${cx + gap - 3} ${o.hemY + 12} Z" fill="#DDE2E8" stroke="${SVG_INK}" stroke-width="1.8" />`;
    }
    if (o.drawstrings) {
      openMarkup += `<path d="M${cx - 22} ${shY + 12} L${cx - 22} ${shY + 66} M${cx + 22} ${shY + 12} L${cx + 22} ${shY + 66}" stroke="${SVG_INK}" stroke-width="6.0" stroke-linecap="round" />
        <path d="M${cx - 22} ${shY + 12} L${cx - 22} ${shY + 66} M${cx + 22} ${shY + 12} L${cx + 22} ${shY + 66}" stroke="#FFF9FB" stroke-width="3.0" stroke-linecap="round" />
        <rect x="${cx - 25.5}" y="${shY + 52}" width="7" height="5" rx="2" fill="#FFF4F7" stroke="${SVG_INK}" stroke-width="1.7" />
        <rect x="${cx + 18.5}" y="${shY + 52}" width="7" height="5" rx="2" fill="#FFF4F7" stroke="${SVG_INK}" stroke-width="1.7" />`;
    }
    if (o.buttons) {
      openMarkup += buttonsSvg(cx - gap - 6, [shY + 42, shY + 66, shY + 90], '#E8D8C2', 2.8);
    }
    if (o.strawberry) {
      openMarkup += strawberrySvg(cx + 34, shY + 44, 0.68, 4);
    }
  }

  // Smooth soft cel-shading inside torso clip!
  const torsoLayer = `<g>
    <defs>
      <clipPath id="${tClipId}"><path d="${td}" /></clipPath>
      <linearGradient id="${uid}-tsh" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${shade(baseC, -28)}" stop-opacity="0.34" />
        <stop offset="22%" stop-color="${shade(baseC, -10)}" stop-opacity="0" />
        <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.14" />
        <stop offset="78%" stop-color="${shade(baseC, -10)}" stop-opacity="0" />
        <stop offset="100%" stop-color="${shade(baseC, -28)}" stop-opacity="0.34" />
      </linearGradient>
    </defs>
    <path d="${td}" fill="${fill}" />
    <g clip-path="url(#${tClipId})">
      <rect x="${cx - 75}" y="${shY - 6}" width="150" height="${hemY - shY + 20}" fill="url(#${uid}-tsh)" />
      ${bust ? `<path d="M${cx - 28} ${shY + 62} Q${cx} ${shY + 72} ${cx + 28} ${shY + 62}" fill="none" stroke="${shade(baseC, -36)}" stroke-width="4" opacity="0.22" stroke-linecap="round" />` : ''}
    </g>
    <path d="${td}" fill="none" stroke="${SVG_INK}" stroke-width="2.6" stroke-linejoin="round" />
    ${torsoDetails}
    ${openMarkup}
  </g>`;

  // Layer order: bare arms+orig hands → sleeves growing from behind → torso overlapping shoulder seam smoothly!
  // Wait: if openOuter exists, sleeves sit under outer panels cleanly!
  return {
    arms: armsUnder,
    top: buildSleeve(-1) + buildSleeve(1) + torsoLayer,
  } as unknown as string;
}

// Clean wrapper returning { arms, top }
function buildUnifiedUpper(
  uid: string,
  g: FitGeom,
  skin: string,
  skinShade: string,
  fill: string,
  sleeveFill: string,
  hemY: number,
  sleeveMode: 'sleeveless' | 'short' | 'dropShort' | 'puff' | 'threeQuarter' | 'long' | 'blouson',
  opts: Parameters<typeof buildUnifiedUpperSvg>[8] = {}
): { arms: string; top: string } {
  return buildUnifiedUpperSvg(uid, g, skin, skinShade, fill, sleeveFill, hemY, sleeveMode, opts) as unknown as {
    arms: string;
    top: string;
  };
}

// ── Traced Skirt / Dress Builder ──────────────────────────────────────────────
function buildTracedSkirt(
  g: FitGeom,
  fill: string,
  baseHex: string,
  hemY: number,
  mode: 'a-line' | 'pleated' | 'pencil' | 'denim-mini' | 'tiered-yellow'
): string {
  const { cx, waistY, waistW, hipW, tr } = g;
  const topY = waistY + 4;
  // Measure actual skirt bottom flare directly from pixel trace!
  let hw = mode === 'pencil' ? hipW + 6 : mode === 'denim-mini' ? hipW + 7 : hipW + 28;
  if (tr && tr.legYs.length) {
    let best = 0, bd = 999;
    for (let i = 0; i < tr.legYs.length; i++) {
      const d = Math.abs(tr.legYs[i] - (hemY - 12));
      if (d < bd) { bd = d; best = i; }
    }
    if (bd < 30) {
      const mhw = ((tr.cx - tr.legOL[best]) + (tr.legOR[best] - tr.cx)) / 2;
      hw = Math.max(hipW + 4, Math.min(92, mhw));
    }
  }
  const topL = cx - waistW - 2;
  const topR = cx + waistW + 2;

  let path = '';
  let detail = '';
  if (mode === 'pencil') {
    path = `M${topL} ${topY} Q${cx} ${topY + 6} ${topR} ${topY} C${cx + hipW + 8} ${topY + 34} ${cx + hipW + 2} ${hemY - 26} ${cx + hw} ${hemY} Q${cx} ${hemY + 7} ${cx - hw} ${hemY} C${cx - hipW - 2} ${hemY - 26} ${cx - hipW - 8} ${topY + 34} ${topL} ${topY} Z`;
    detail = `<line x1="${cx}" y1="${topY + 14}" x2="${cx}" y2="${hemY}" stroke="rgba(75,36,53,0.22)" stroke-width="1.6" />`;
  } else if (mode === 'pleated') {
    path = `M${topL} ${topY} Q${cx} ${topY + 6} ${topR} ${topY} L${cx + hw} ${hemY} Q${cx} ${hemY + 9} ${cx - hw} ${hemY} Z`;
    for (let i = 1; i < 8; i++) {
      const t = i / 8;
      detail += `<line x1="${(topL + t * (topR - topL)).toFixed(1)}" y1="${topY + 12}" x2="${(cx - hw + t * hw * 2).toFixed(1)}" y2="${hemY + 5}" stroke="rgba(45,20,30,0.42)" stroke-width="1.9" />`;
    }
  } else {
    path = `M${topL} ${topY} Q${cx} ${topY + 6} ${topR} ${topY} C${cx + hipW + 6} ${topY + 34} ${cx + hw * 0.88} ${(topY + hemY) * 0.56} ${cx + hw} ${hemY} Q${cx} ${hemY + 11} ${cx - hw} ${hemY} C${cx - hw * 0.88} ${(topY + hemY) * 0.56} ${cx - hipW - 6} ${topY + 34} ${topL} ${topY} Z`;
    if (mode === 'denim-mini') {
      detail = `<line x1="${cx}" y1="${topY + 13}" x2="${cx}" y2="${hemY}" stroke="${SVG_INK}" stroke-width="1.9" />
        <circle cx="${cx}" cy="${topY + 7}" r="3" fill="#E0D9CE" stroke="${SVG_INK}" stroke-width="1.7" />
        <path d="M${cx - waistW + 6} ${topY + 13} Q${cx - hipW + 4} ${topY + 34} ${cx - hipW} ${topY + 28}" fill="none" stroke="${SVG_INK}" stroke-width="1.8" />
        <path d="M${cx + waistW - 6} ${topY + 13} Q${cx + hipW - 4} ${topY + 34} ${cx + hipW} ${topY + 28}" fill="none" stroke="${SVG_INK}" stroke-width="1.8" />`;
    } else if (mode === 'tiered-yellow') {
      for (const ty of [topY + 54, topY + 104]) {
        const t = (ty - topY) / (hemY - topY);
        const rw = hipW + (hw - hipW) * t + 6;
        detail += `<path d="M${cx - rw} ${ty} Q${cx - rw * 0.5} ${ty + 11} ${cx} ${ty} Q${cx + rw * 0.5} ${ty + 11} ${cx + rw} ${ty}" fill="none" stroke="${SVG_INK}" stroke-width="2.1" />
          <path d="M${cx - rw} ${ty + 2} Q${cx} ${ty + 14} ${cx + rw} ${ty + 2}" fill="none" stroke="${shade(baseHex, -32)}" stroke-width="4" opacity="0.28" />`;
      }
    } else {
      detail = `<line x1="${cx - 18}" y1="${topY + 18}" x2="${cx - hw * 0.45}" y2="${hemY}" stroke="rgba(45,20,30,0.16)" stroke-width="3.6" />
        <line x1="${cx + 18}" y1="${topY + 18}" x2="${cx + hw * 0.45}" y2="${hemY}" stroke="rgba(45,20,30,0.16)" stroke-width="3.6" />`;
    }
  }
  const wb = `<path d="M${topL} ${topY + 12} Q${cx} ${topY + 18} ${topR} ${topY + 12}" fill="none" stroke="${SVG_INK}" stroke-width="2.0" />`;
  return `<path d="${path}" fill="${fill}" stroke="${SVG_INK}" stroke-width="2.6" stroke-linejoin="round" />${detail}${wb}`;
}

// ── Traced Pant Details ───────────────────────────────────────────────────────
function buildTracedPants(
  g: FitGeom,
  fill: string,
  baseHex: string,
  style: 'wide' | 'straight' | 'slim' | 'cuffed' | 'cargo' | 'jogger' | 'flare' | 'pj' | 'shorts',
  opts: { topY?: number; botY?: number; doubleCargo?: boolean; drawstring?: boolean; piping?: string; utilityBelt?: boolean; patches?: 'strawberry' } = {}
): string {
  const { cx, waistW, hipW, crotchY, kneeY } = g;
  const topY = opts.topY ?? g.waistY + 4;
  const botY = opts.botY ?? (style === 'shorts' ? crotchY + 62 : style === 'cuffed' ? g.ankleY - 6 : g.ankleY + 10);
  const path = tracedPantPath(g, style, topY, botY);

  let d = `<path d="${path}" fill="${fill}" stroke="${SVG_INK}" stroke-width="2.6" stroke-linejoin="round" />`;
  d += `<path d="M${cx - 24} ${crotchY - 4} Q${cx - 4} ${crotchY + 3} ${cx} ${crotchY} Q${cx + 4} ${crotchY + 3} ${cx + 24} ${crotchY - 4}" fill="none" stroke="rgba(42,20,30,0.28)" stroke-width="2.0" />`;

  if (style !== 'pj') {
    d += `<path d="M${cx - waistW - 2} ${topY + 14} Q${cx} ${topY + 20} ${cx + waistW + 2} ${topY + 14}" fill="none" stroke="${SVG_INK}" stroke-width="2.0" />`;
    if (style !== 'jogger') {
      d += `<path d="M${cx} ${topY + 15} L${cx} ${crotchY - 1} M${cx} ${crotchY - 26} Q${cx + 7} ${crotchY - 28} ${cx + 8} ${crotchY - 40} L${cx + 8} ${topY + 15}" fill="none" stroke="${SVG_INK}" stroke-width="1.8" />
        <circle cx="${cx}" cy="${topY + 8.5}" r="3.4" fill="#DFE3E8" stroke="${SVG_INK}" stroke-width="1.9" />`;
      if (!opts.utilityBelt) {
        for (const bx of [cx - waistW + 8, cx - 14, cx + 14, cx + waistW - 8]) {
          d += `<rect x="${bx - 2.4}" y="${topY + 2}" width="4.8" height="13" rx="1.4" fill="${shade(baseHex, -12)}" stroke="${SVG_INK}" stroke-width="1.6" />`;
        }
        for (const s of [-1, 1]) {
          d += `<path d="M${cx + s * (waistW - 8)} ${topY + 15} Q${cx + s * (hipW - 10)} ${topY + 34} ${cx + s * (hipW - 2)} ${topY + 31}" fill="none" stroke="${SVG_INK}" stroke-width="1.9" />`;
        }
      }
    }
  }
  if (style === 'cargo') {
    const ys = opts.doubleCargo ? [g.hipY + 24, kneeY - 2] : [kneeY - 28];
    for (const s of [-1, 1]) {
      for (const py of ys) {
        const px = s === 1 ? cx + hipW - 12 : cx - hipW - 10;
        d += `<rect x="${px}" y="${py}" width="22" height="30" rx="3" fill="${shade(baseHex, -14)}" stroke="${SVG_INK}" stroke-width="2.0" />
          <rect x="${px - 1}" y="${py - 1}" width="24" height="10" rx="2" fill="${shade(baseHex, -4)}" stroke="${SVG_INK}" stroke-width="1.9" />
          <circle cx="${px + 11}" cy="${py + 4.5}" r="1.6" fill="${SVG_INK}" />`;
      }
    }
  }
  if (style === 'jogger') {
    const wHem = Math.abs(g.shoeCxL - cx) + g.shoeHW * 0.55;
    for (const s of [-1, 1]) {
      const xa = cx + s * 8.8;
      const xb = cx + s * wHem;
      const x0 = Math.min(xa, xb);
      const w = Math.abs(xb - xa);
      d += `<rect x="${x0}" y="${botY - 13}" width="${w}" height="13" rx="3" fill="${shade(baseHex, -16)}" stroke="${SVG_INK}" stroke-width="2.1" />${ribLinesSvg(x0 + 4, x0 + w - 4, botY - 12, botY - 1, 4.5)}`;
    }
    if (opts.drawstring !== false) {
      d += `<path d="M${cx - 2} ${topY + 6} Q${cx - 8} ${topY + 22} ${cx - 6} ${topY + 36} M${cx + 2} ${topY + 6} Q${cx + 8} ${topY + 20} ${cx + 7} ${topY + 32}" fill="none" stroke="${SVG_INK}" stroke-width="5.2" stroke-linecap="round" />
        <path d="M${cx - 2} ${topY + 6} Q${cx - 8} ${topY + 22} ${cx - 6} ${topY + 36} M${cx + 2} ${topY + 6} Q${cx + 8} ${topY + 20} ${cx + 7} ${topY + 32}" fill="none" stroke="#F4F1EC" stroke-width="2.5" stroke-linecap="round" />`;
    }
  }
  if (style === 'cuffed' || style === 'shorts') {
    const wHem = style === 'shorts' ? hipW + 3 : Math.abs(g.shoeCxL - cx) + g.shoeHW * 0.85;
    for (const s of [-1, 1]) {
      const xa = cx + s * 8.5;
      const xb = cx + s * wHem;
      const x0 = Math.min(xa, xb);
      d += `<rect x="${x0}" y="${botY - 14}" width="${Math.abs(xb - xa)}" height="14" rx="2" fill="${shade(baseHex, 8)}" stroke="${SVG_INK}" stroke-width="2.1" />`;
    }
  }
  if (opts.utilityBelt) {
    d += `<rect x="${cx - waistW - 5}" y="${topY - 2}" width="${(waistW + 5) * 2}" height="15" rx="3" fill="#21252C" stroke="${SVG_INK}" stroke-width="2.3" />
      <rect x="${cx - 8}" y="${topY - 3}" width="16" height="17" rx="2" fill="#3A404A" stroke="${SVG_INK}" stroke-width="2.0" />
      <rect x="${cx - waistW - 1}" y="${topY + 3}" width="18" height="24" rx="3" fill="#292D36" stroke="${SVG_INK}" stroke-width="2.0" />
      <rect x="${cx + waistW - 17}" y="${topY + 3}" width="18" height="24" rx="3" fill="#292D36" stroke="${SVG_INK}" stroke-width="2.0" />`;
  }
  if (opts.patches === 'strawberry') {
    d += strawberrySvg(106, 553, 0.92, -6) + heartSvg(93, 602, '#FFB2CD', 1.05) + heartSvg(207, 581, '#FFB2CD', 1.05);
  }
  if (opts.piping) {
    d += `<line x1="${cx - hipW - 6}" y1="${botY - 10}" x2="${cx - 8}" y2="${botY - 10}" stroke="${opts.piping}" stroke-width="3.4" />
      <line x1="${cx + 8}" y1="${botY - 10}" x2="${cx + hipW + 6}" y2="${botY - 10}" stroke="${opts.piping}" stroke-width="3.4" />`;
  }
  return d;
}

// ── Legs, Socks & Shoes Positioned on Exact Measured Centers ──────────────────
function buildLegsAndSocks(g: FitGeom, skin: string, skinShade: string, sockColor?: string, sockH = 44): string {
  const { cx, hipY, kneeY, ankleY, shoeCxL, shoeCxR } = g;
  const mk = (legX: number) => {
    let out = `<path d="M${legX - 18} ${hipY + 12} L${legX + 18} ${hipY + 12} L${legX + 15} ${kneeY} L${legX + 11.5} ${ankleY + 24} L${legX - 11.5} ${ankleY + 24} L${legX - 15} ${kneeY} Z" fill="${skin}" stroke="${SVG_INK}" stroke-width="2.5" stroke-linejoin="round" />
      <ellipse cx="${legX}" cy="${kneeY}" rx="7.5" ry="4.5" fill="${skinShade}" opacity="0.32" />`;
    if (sockColor) {
      const topY = ankleY - sockH + 22;
      out += `<rect x="${legX - 12.5}" y="${topY}" width="25" height="${sockH + 4}" rx="3" fill="${sockColor}" stroke="${SVG_INK}" stroke-width="2.2" />
        <line x1="${legX - 12}" y1="${topY + 6}" x2="${legX + 12}" y2="${topY + 6}" stroke="rgba(75,36,53,0.2)" stroke-width="1.4" />`;
    }
    return out;
  };
  void cx;
  return mk(shoeCxL) + mk(shoeCxR);
}

type ShoeKind = 'sneaker' | 'flat' | 'maryjane' | 'slipper' | 'boot' | 'dress';
function buildShoes(g: FitGeom, kind: ShoeKind, main: string, trim = '#FFFFFF'): string {
  const mk = (cx: number, s: -1 | 1) => {
    const y0 = g.shoeBot - 36;
    const y1 = g.shoeBot;
    const w = g.shoeHW;
    if (kind === 'sneaker') {
      return `<g>
        <path d="M${cx - w + 2} ${y0} Q${cx} ${y0 - 6} ${cx + w - 2} ${y0} L${cx + w} ${y1 - 8} Q${cx} ${y1 + 5} ${cx - w} ${y1 - 8} Z" fill="${main}" stroke="${SVG_INK}" stroke-width="2.5" stroke-linejoin="round" />
        <path d="M${cx - 9} ${y0 - 1} Q${cx} ${y0 - 5} ${cx + 9} ${y0 - 1} L${cx + 11} ${y0 + 16} Q${cx} ${y0 + 13} ${cx - 11} ${y0 + 16} Z" fill="${trim}" stroke="${SVG_INK}" stroke-width="2.0" />
        <line x1="${cx - 8}" y1="${y0 + 4}" x2="${cx + 8}" y2="${y0 + 4}" stroke="${SVG_INK}" stroke-width="1.9" />
        <line x1="${cx - 9}" y1="${y0 + 9}" x2="${cx + 9}" y2="${y0 + 9}" stroke="${SVG_INK}" stroke-width="1.9" />
        <path d="M${cx - w + 1} ${y1 - 10} Q${cx} ${y1 - 22} ${cx + w - 1} ${y1 - 10} Q${cx + w + 1} ${y1 + 2} ${cx} ${y1 + 2} Q${cx - w - 1} ${y1 + 2} ${cx - w + 1} ${y1 - 10} Z" fill="${trim}" stroke="${SVG_INK}" stroke-width="2.5" />
      </g>`;
    }
    if (kind === 'slipper') {
      return `<g><path d="M${cx - w} ${y0 + 10} Q${cx} ${y0 - 3} ${cx + w} ${y0 + 10} Q${cx + w + 2} ${y1 + 1} ${cx} ${y1 + 2} Q${cx - w - 2} ${y1 + 1} ${cx - w} ${y0 + 10} Z" fill="${main}" stroke="${SVG_INK}" stroke-width="2.5" />
        <ellipse cx="${cx}" cy="${y0 + 8}" rx="${w - 4}" ry="6.5" fill="${trim}" stroke="${SVG_INK}" stroke-width="2.0" /></g>`;
    }
    if (kind === 'maryjane') {
      return `<g><path d="M${cx - w + 4} ${y0 + 4} Q${cx} ${y0 + 12} ${cx + w - 4} ${y0 + 4} L${cx + w} ${y1 - 4} Q${cx} ${y1 + 5} ${cx - w} ${y1 - 4} Z" fill="${main}" stroke="${SVG_INK}" stroke-width="2.5" />
        <line x1="${cx - w + 5}" y1="${y0 + 9}" x2="${cx + w - 5}" y2="${y0 + 9}" stroke="${SVG_INK}" stroke-width="2.8" />
        <circle cx="${cx + s * 9}" cy="${y0 + 9}" r="2.2" fill="#E8D2A2" stroke="${SVG_INK}" stroke-width="1.2" /></g>`;
    }
    if (kind === 'boot' || kind === 'dress') {
      return `<g><path d="M${cx - w + 4} ${y0 - 6} L${cx + w - 4} ${y0 - 6} L${cx + w + 2} ${y1 - 8} Q${cx} ${y1 + 4} ${cx - w - 2} ${y1 - 8} Z" fill="${main}" stroke="${SVG_INK}" stroke-width="2.6" stroke-linejoin="round" />
        <path d="M${cx - w} ${y1 - 9} Q${cx} ${y1 - 2} ${cx + w} ${y1 - 9}" fill="none" stroke="${shade(main, -24)}" stroke-width="3.6" /></g>`;
    }
    return `<g><path d="M${cx - w + 4} ${y0 + 6} Q${cx} ${y0 + 16} ${cx + w - 4} ${y0 + 6} Q${cx + w + 1} ${y1 + 1} ${cx} ${y1 + 2} Q${cx - w - 1} ${y1 + 1} ${cx - w + 4} ${y0 + 6} Z" fill="${main}" stroke="${SVG_INK}" stroke-width="2.5" /></g>`;
  };
  return mk(g.shoeCxL, -1) + mk(g.shoeCxR, 1);
}

// ── Main Pure-SVG Character Builder (All 38 Outfits Measured & Traced!) ────────
export function buildCharacterSvg(castId: CastId, outfitId: string, uid = `c_${outfitId}`): string {
  const g = getFitGeom(castId, outfitId);
  const skin = CAST_SKIN[castId];
  const head = buildCastHeadLayers(castId, uid, g.chinY);
  const defs: string[] = [headDefsSvg(uid)];

  const neckAndMidriff = `<path d="M${g.cx - g.neckHW} ${g.chinY - 8} L${g.cx + g.neckHW} ${g.chinY - 8} L${g.cx + g.neckHW + 2} ${g.shY + 18} L${g.cx - g.neckHW - 2} ${g.shY + 18} Z" fill="${skin.base}" stroke="${SVG_INK}" stroke-width="2.5" />
    <path d="M${g.cx - g.neckHW} ${g.chinY - 2} Q${g.cx} ${g.chinY + 11} ${g.cx + g.neckHW} ${g.chinY - 2} L${g.cx + g.neckHW} ${g.chinY + 10} Q${g.cx} ${g.chinY + 19} ${g.cx - g.neckHW} ${g.chinY + 10} Z" fill="${skin.shade}" />
    <path d="M${g.cx - 36} ${g.waistY - 20} L${g.cx + 36} ${g.waistY - 20} L${g.cx + 38} ${g.waistY + 16} L${g.cx - 38} ${g.waistY + 16} Z" fill="${skin.base}" stroke="${SVG_INK}" stroke-width="2.4" />`;

  let sockColor: string | undefined;
  let sockH = 44;
  let shoes = '';
  let bottom = '';
  let upper = { arms: '', top: '' };
  let extraNeckAcc = '';

  switch (outfitId) {
    // ── MOMO (16 OUTFITS) ────────────────────────────────────────────────────
    case 'momo-pink-tee':
      bottom = buildTracedPants(g, '#6B8EAD', '#6B8EAD', 'wide', { topY: 368 });
      shoes = buildShoes(g, 'sneaker', '#EEACC7', '#FFFFFF');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#DA929E', '#DA929E', 376, 'short', { baseHex: '#DA929E', crewTrim: '#C98290' });
      break;

    case 'momo-strawberry':
      bottom = buildTracedPants(g, '#6B8EAC', '#6B8EAC', 'wide', { topY: 366, patches: 'strawberry' });
      shoes = buildShoes(g, 'sneaker', '#F5B4CA', '#FFFFFF');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#F9F4F5', '#F9B1C4', 356, 'blouson', {
        baseHex: '#F9F4F5',
        sleeveBaseHex: '#F9B1C4',
        cuffHex: '#F29FB7',
        openOuter: { fill: '#F9B1C4', baseHex: '#F9B1C4', hemY: 346, hood: true, zip: true, drawstrings: true, strawberry: true },
      });
      break;

    case 'momo-purple-pj':
      defs.push(tartanDef(`${uid}-ppj`, '#9D6290', 'rgba(84,42,78,0.44)', '#C993B3', 'rgba(255,235,250,0.45)', 24));
      bottom = buildTracedPants(g, `url(#${uid}-ppj)`, '#9D6290', 'pj', { topY: 372, piping: '#EEDCF2' });
      shoes = buildShoes(g, 'slipper', '#A66996', '#EEDCF2');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, `url(#${uid}-ppj)`, `url(#${uid}-ppj)`, 392, 'long', {
        baseHex: '#9D6290', collar: 'notched', buttons: [272, 298, 324, 350], pocket: true, piping: '#EEDCF2',
      });
      break;

    case 'momo-cream-skirt':
      bottom = buildTracedSkirt(g, '#4F3E3A', '#4F3E3A', 474, 'pleated');
      sockColor = '#FFFFFF'; sockH = 48;
      shoes = buildShoes(g, 'sneaker', '#2F2E32', '#FFFFFF');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#F3E4CF', '#F3E4CF', 384, 'blouson', {
        baseHex: '#F3E4CF', crewTrim: '#E2D0B7', ribHemHex: '#E4D2BA', cuffHex: '#E4D2BA',
      });
      break;

    case 'momo-pink-wrap':
      bottom = buildTracedSkirt(g, '#F9F8F4', '#F9F8F4', 494, 'denim-mini');
      shoes = buildShoes(g, 'sneaker', '#EEACC7', '#FFFFFF');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#FBBDCA', '#FBBDCA', 368, 'blouson', {
        baseHex: '#FBBDCA', vNeck: true, cuffHex: '#EDA4B4', wrapRibbon: true,
      });
      break;

    case 'momo-lilac-midi':
      bottom = buildTracedSkirt(g, '#B88DAB', '#B88DAB', 588, 'a-line');
      shoes = buildShoes(g, 'flat', '#F5EEF3');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#FAF9F5', '#FAF9F5', 376, 'long', {
        baseHex: '#FAF9F5', crewTrim: '#EAE5DF', cuffHex: '#ECE8E2',
      });
      break;

    case 'momo-cable-brown':
      bottom = buildTracedSkirt(g, '#976D55', '#976D55', 596, 'pleated');
      sockColor = '#EFE7D8'; sockH = 46;
      shoes = buildShoes(g, 'sneaker', '#9D6D52', '#EFE7D8');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#FAF6EE', '#E4CBAD', 372, 'blouson', {
        baseHex: '#FAF6EE', sleeveBaseHex: '#E4CBAD', cuffHex: '#D4B693',
        openOuter: { fill: '#E4CBAD', baseHex: '#E4CBAD', hemY: 362, cable: true, buttons: true },
      });
      break;

    case 'momo-black-olive':
      bottom = buildTracedPants(g, '#787856', '#787856', 'cargo', { topY: 368 });
      shoes = buildShoes(g, 'sneaker', '#48483E', '#E8E6DC');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#313131', '#313131', 376, 'long', { baseHex: '#313131', cuffHex: '#262626' });
      break;

    case 'momo-ringer':
      bottom = buildTracedPants(g, '#6589A5', '#6589A5', 'straight', { topY: 366 });
      shoes = buildShoes(g, 'sneaker', '#F5B4CA', '#FFFFFF');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#FFFAF7', '#FFFAF7', 352, 'short', {
        baseHex: '#FFFAF7', crewTrim: '#E89EB6', piping: '#E89EB6',
      });
      break;

    case 'momo-gingham-shorts':
      defs.push(hStripeDef(`${uid}-hpk`, '#FCEEF2', '#F6B0C6', 20));
      bottom = buildTracedPants(g, '#5E809E', '#5E809E', 'shorts', { topY: 368, botY: 508 });
      shoes = buildShoes(g, 'sneaker', '#F5B4CA', '#FFFFFF');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#FFFFFF', `url(#${uid}-hpk)`, 356, 'blouson', {
        baseHex: '#FFFFFF', sleeveBaseHex: '#F6B0C6', cuffHex: '#F2A0BC',
        openOuter: { fill: `url(#${uid}-hpk)`, baseHex: '#F6B0C6', hemY: 348, hood: true, zip: true, drawstrings: true },
      });
      break;

    case 'momo-pink-stripe-pj':
      defs.push(vStripeDef(`${uid}-vpj`, '#FFFFFF', '#F4C2CD', 12));
      bottom = buildTracedPants(g, `url(#${uid}-vpj)`, '#F4C2CD', 'pj', { topY: 372, piping: '#E59BB5' });
      shoes = buildShoes(g, 'slipper', '#F4B8C8', '#FFFFFF');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, `url(#${uid}-vpj)`, `url(#${uid}-vpj)`, 392, 'long', {
        baseHex: '#F4C2CD', collar: 'notched', buttons: [272, 298, 324, 350], pocket: true, piping: '#E59BB5',
      });
      break;

    case 'momo-brown-plaid':
      defs.push(tartanDef(`${uid}-bpl`, '#9B6F54', 'rgba(82,52,36,0.44)', '#C29A7C', 'rgba(246,232,216,0.45)', 24));
      bottom = buildTracedPants(g, `url(#${uid}-bpl)`, '#9B6F54', 'wide', { topY: 368 });
      shoes = buildShoes(g, 'flat', '#6E4C38');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#EEDCCA', '#EEDCCA', 376, 'short', { baseHex: '#EEDCCA', crewTrim: '#DEC8B2' });
      break;

    case 'momo-brown-cargo':
      bottom = buildTracedPants(g, '#C8AF90', '#C8AF90', 'cargo', { topY: 368, doubleCargo: true });
      shoes = buildShoes(g, 'sneaker', '#8F6A50', '#EFE7DC');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#9C6D53', '#9C6D53', 392, 'blouson', {
        baseHex: '#9C6D53', cuffHex: '#855A42', ribHemHex: '#855A42',
        closedHoodie: { drawColor: '#F4EFEA', pocketColor: '#8E6249', zip: true },
      });
      break;

    case 'momo-pink-cardigan-dress':
      bottom = buildTracedSkirt(g, '#F4ECE4', '#F4ECE4', 604, 'a-line');
      shoes = buildShoes(g, 'flat', '#E9C4D0');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#F4ECE4', '#F4C4CF', 378, 'blouson', {
        baseHex: '#F4ECE4', sleeveBaseHex: '#F4C4CF', cuffHex: '#E5B0BD',
        openOuter: { fill: '#F4C4CF', baseHex: '#F4C4CF', hemY: 366, cable: true, buttons: true },
      });
      break;

    case 'momo-black-joggers':
      bottom = buildTracedPants(g, '#B0B0B0', '#B0B0B0', 'jogger', { topY: 368 });
      shoes = buildShoes(g, 'sneaker', '#3A3B40', '#FFFFFF');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#333333', '#333333', 356, 'short', { baseHex: '#333333' });
      break;

    case 'momo-gray-flare':
      bottom = buildTracedPants(g, '#333333', '#333333', 'flare', { topY: 368 });
      shoes = buildShoes(g, 'sneaker', '#FFFFFF', '#E6E6EA');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#ABABAB', '#ABABAB', 416, 'dropShort', {
        baseHex: '#ABABAB', dropShoulder: true, crewTrim: '#989898',
      });
      break;

    // ── TORI (7 OUTFITS) ─────────────────────────────────────────────────────
    case 'tori-coral-pj':
      bottom = buildTracedPants(g, '#EF8D84', '#EF8D84', 'pj', { topY: 372, piping: '#FCE4DF' });
      shoes = buildShoes(g, 'slipper', '#EF8D84', '#FCE4DF');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#EF8D84', '#EF8D84', 392, 'short', {
        baseHex: '#EF8D84', collar: 'notched', buttons: [272, 298, 324, 350], pocket: true, piping: '#FCE4DF',
      });
      break;

    case 'tori-teal-jeans':
      bottom = buildTracedPants(g, '#5C82AC', '#5C82AC', 'cuffed', { topY: 368 });
      shoes = buildShoes(g, 'sneaker', '#FFFFFF', '#5C82AC');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#45BDB6', '#45BDB6', 374, 'short', { baseHex: '#45BDB6' });
      break;

    case 'tori-red-plaid':
      defs.push(tartanDef(`${uid}-rpl`, '#B4373D', 'rgba(105,22,28,0.52)', '#E88B8C', 'rgba(255,235,235,0.58)', 22));
      bottom = buildTracedSkirt(g, `url(#${uid}-rpl)`, '#B4373D', 498, 'pleated');
      sockColor = '#FFFFFF'; sockH = 46;
      shoes = buildShoes(g, 'maryjane', '#B4373D');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#FAF8F6', '#FAF8F6', 376, 'puff', {
        baseHex: '#FAF8F6', collar: 'peterpan', buttons: [276, 304, 332],
      });
      break;

    case 'tori-blue-star':
      bottom = buildTracedPants(g, '#46484C', '#46484C', 'cargo', { topY: 368 });
      shoes = buildShoes(g, 'sneaker', '#34363A', '#E0E2E6');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#3F62C5', '#3F62C5', 374, 'short', { baseHex: '#3F62C5', star: true });
      break;

    case 'tori-orange-denim':
      bottom = buildTracedSkirt(g, '#5B7FA4', '#5B7FA4', 494, 'denim-mini');
      sockColor = '#FFFFFF'; sockH = 38;
      shoes = buildShoes(g, 'sneaker', '#F0AA46', '#FFFFFF');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#EC8538', '#EC8538', 356, 'short', { baseHex: '#EC8538', tieKnot: true });
      break;

    case 'tori-yellow-dress':
      bottom = buildTracedSkirt(g, '#F6D052', '#F6D052', 524, 'tiered-yellow');
      shoes = buildShoes(g, 'sneaker', '#F6D052', '#FFFFFF');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#F6D052', '#F6D052', 376, 'puff', { baseHex: '#F6D052', crewTrim: '#DDA824' });
      break;

    case 'tori-mint-dress':
      bottom = buildTracedSkirt(g, '#9FD5BC', '#9FD5BC', 514, 'a-line');
      sockColor = '#FFFFFF'; sockH = 46;
      shoes = buildShoes(g, 'maryjane', '#9FD5BC');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#9FD5BC', '#9FD5BC', 376, 'sleeveless', { baseHex: '#9FD5BC', crewTrim: '#75B096' });
      break;

    // ── MS. COLE (4 OUTFITS) ─────────────────────────────────────────────────
    case 'cole-sage':
      bottom = buildTracedPants(g, '#F0DFC5', '#F0DFC5', 'straight', { topY: 382, botY: 654 });
      shoes = buildShoes(g, 'flat', '#EDE0CC');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#91A889', '#91A889', 388, 'threeQuarter', {
        baseHex: '#91A889', cuffHex: '#809878', vNeck: true, buttons: [286, 310],
      });
      extraNeckAcc = beadNecklaceSvg(g.shY + 8, g.cx);
      break;

    case 'cole-plum':
      bottom = buildTracedSkirt(g, '#854A66', '#854A66', 554, 'pencil');
      shoes = buildShoes(g, 'flat', '#703D56');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#854A66', '#854A66', 392, 'long', {
        baseHex: '#854A66', cuffHex: '#703D56', cable: true,
      });
      extraNeckAcc =
        beadNecklaceSvg(g.shY + 10, g.cx) +
        `<path d="M122 ${g.shY - 2} Q150 ${g.shY + 26} 178 ${g.shY - 2} Q172 ${g.shY + 34} 150 ${g.shY + 34} Q128 ${g.shY + 34} 122 ${g.shY - 2} Z" fill="#E3A247" stroke="${SVG_INK}" stroke-width="2.4" />
         <rect x="158" y="${g.shY + 20}" width="16" height="58" rx="4" fill="#E3A247" stroke="${SVG_INK}" stroke-width="2.2" />
         <line x1="160" y1="${g.shY + 78}" x2="160" y2="${g.shY + 88}" stroke="${SVG_INK}" stroke-width="1.8" />
         <line x1="166" y1="${g.shY + 78}" x2="166" y2="${g.shY + 88}" stroke="${SVG_INK}" stroke-width="1.8" />
         <line x1="172" y1="${g.shY + 78}" x2="172" y2="${g.shY + 88}" stroke="${SVG_INK}" stroke-width="1.8" />`;
      break;

    case 'cole-olive':
      bottom = buildTracedSkirt(g, '#B26642', '#B26642', 610, 'pencil');
      shoes = buildShoes(g, 'flat', '#945334');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#8B874D', '#8B874D', 388, 'long', {
        baseHex: '#8B874D', cuffHex: '#76723E', collar: 'turtle',
      });
      extraNeckAcc = beadNecklaceSvg(g.shY + 12, g.cx);
      break;

    case 'cole-mustard':
      bottom = buildTracedSkirt(g, '#C6604A', '#C6604A', 626, 'a-line');
      shoes = buildShoes(g, 'flat', '#6F8C6D'); // Script-crucial green flats!
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#F9ECDA', '#DD9B4B', 384, 'blouson', {
        baseHex: '#F9ECDA', sleeveBaseHex: '#DD9B4B', cuffHex: '#C8893A',
        openOuter: { fill: '#DD9B4B', baseHex: '#DD9B4B', hemY: 384, buttons: true },
      });
      extraNeckAcc = beadNecklaceSvg(g.shY + 10, g.cx);
      break;

    // ── MOM (4 OUTFITS) ──────────────────────────────────────────────────────
    case 'mom-gray-sweater':
      bottom = buildTracedPants(g, '#3E4B63', '#3E4B63', 'straight', { topY: 382, botY: 656 });
      shoes = buildShoes(g, 'flat', '#47322A');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#B4B7BD', '#B4B7BD', 392, 'blouson', {
        baseHex: '#B4B7BD', crewTrim: '#9DA1A8', ribHemHex: '#9DA1A8', cuffHex: '#9DA1A8',
      });
      break;

    case 'mom-cream-cardigan':
      bottom = buildTracedPants(g, '#5C7FA2', '#5C7FA2', 'slim', { topY: 382, botY: 658 });
      shoes = buildShoes(g, 'sneaker', '#52545A', '#FFFFFF');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#EDA792', '#EFE5CF', 384, 'long', {
        baseHex: '#EDA792', sleeveBaseHex: '#EFE5CF', cuffHex: '#DFD3B9',
        openOuter: { fill: '#EFE5CF', baseHex: '#EFE5CF', hemY: 402, buttons: true },
      });
      break;

    case 'mom-rose-blouse':
      bottom = buildTracedPants(g, '#323236', '#323236', 'straight', { topY: 382, botY: 656 });
      shoes = buildShoes(g, 'flat', '#2F2D32');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#D4949D', '#D4949D', 388, 'blouson', {
        baseHex: '#D4949D', vNeck: true, buttons: [288, 314], cuffHex: '#BE7E88',
      });
      extraNeckAcc = `<path d="M138 ${g.shY} Q150 ${g.shY + 26} 162 ${g.shY}" fill="none" stroke="#E8B23A" stroke-width="1.8" /><circle cx="150" cy="${g.shY + 18}" r="3.4" fill="#F2C14E" stroke="${SVG_INK}" stroke-width="1.2" />`;
      break;

    case 'mom-work-shirt':
      bottom = buildTracedPants(g, '#64666B', '#64666B', 'straight', { topY: 382 });
      shoes = buildShoes(g, 'flat', '#3C3D42');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#4EA1A8', '#4EA1A8', 392, 'short', {
        baseHex: '#4EA1A8', collar: 'polo', buttons: [272, 294], badge: 'id',
      });
      break;

    // ── DAD (4 OUTFITS) ──────────────────────────────────────────────────────
    case 'dad-mustard':
      bottom = buildTracedPants(g, '#56799C', '#56799C', 'straight', { topY: 392 });
      shoes = buildShoes(g, 'boot', '#7C5336');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#DEAE4D', '#DEAE4D', 404, 'short', { baseHex: '#DEAE4D' });
      break;

    case 'dad-green-hoodie':
      bottom = buildTracedPants(g, '#4E5054', '#4E5054', 'jogger', { topY: 392 });
      shoes = buildShoes(g, 'sneaker', '#383A3E', '#FFFFFF');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#486A54', '#486A54', 410, 'blouson', {
        baseHex: '#486A54', cuffHex: '#385543', ribHemHex: '#385543',
        closedHoodie: { drawColor: '#6E9279', pocketColor: '#3D5C48' },
      });
      break;

    case 'dad-navy-henley':
      bottom = buildTracedPants(g, '#BEA986', '#BEA986', 'straight', { topY: 392 });
      shoes = buildShoes(g, 'boot', '#7A5134');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#3B4C66', '#3B4C66', 404, 'long', {
        baseHex: '#3B4C66', cuffHex: '#2F3E54', buttons: [264, 282, 300],
      });
      break;

    case 'dad-flannel':
      defs.push(tartanDef(`${uid}-fl`, '#B63E42', 'rgba(42,36,48,0.48)', '#E2E4E8', 'rgba(255,215,215,0.4)', 22));
      bottom = buildTracedPants(g, '#3C4A5E', '#3C4A5E', 'straight', { topY: 392 });
      shoes = buildShoes(g, 'boot', '#754C2E');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#D2D4D8', `url(#${uid}-fl)`, 400, 'long', {
        baseHex: '#D2D4D8', sleeveBaseHex: '#B63E42', cuffHex: '#8F2D31',
        openOuter: { fill: `url(#${uid}-fl)`, baseHex: '#B63E42', hemY: 408, flannelGap: true, buttons: true },
      });
      break;

    // ── MR. GRANT (1 OUTFIT) ─────────────────────────────────────────────────
    case 'grant-default':
      bottom = buildTracedPants(g, '#CAB798', '#CAB798', 'straight', { topY: 392 });
      shoes = buildShoes(g, 'dress', '#784F32');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#BDD1E6', '#BDD1E6', 400, 'long', {
        baseHex: '#BDD1E6', cuffHex: '#A6BFD9', collar: 'shirt', vestColor: '#3E4D6B', tieColor: '#8C3C4C',
      });
      break;

    // ── OFFICER RIVERA (1 OUTFIT) ────────────────────────────────────────────
    case 'officer-default':
      bottom = buildTracedPants(g, '#2C3A56', '#2C3A56', 'straight', { topY: 382, utilityBelt: true });
      shoes = buildShoes(g, 'boot', '#21252B');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#2C3A56', '#2C3A56', 386, 'short', {
        baseHex: '#2C3A56', collar: 'police', buttons: [280, 306, 332, 358], badge: 'police',
      });
      break;

    // ── REAL LAURA COLE (1 OUTFIT) ───────────────────────────────────────────
    case 'laura-default':
    default:
      bottom = buildTracedPants(g, '#85878D', '#85878D', 'straight', { topY: 382 });
      shoes = buildShoes(g, 'flat', '#42444A');
      upper = buildUnifiedUpper(uid, g, skin.base, skin.shade, '#F8F8FA', '#C1A4D4', 384, 'long', {
        baseHex: '#F8F8FA', sleeveBaseHex: '#C1A4D4', cuffHex: '#AC8EC2',
        openOuter: { fill: '#C1A4D4', baseHex: '#C1A4D4', hemY: 416, buttons: true },
      });
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 728" data-cast="${castId}" data-outfit="${outfitId}">
    <defs>${defs.join('')}</defs>
    <g id="layer-back-hair">${head.backHair}</g>
    <g id="layer-legs">${buildLegsAndSocks(g, skin.base, skin.shade, sockColor, sockH)}</g>
    <g id="layer-shoes">${shoes}</g>
    <g id="layer-torso">${neckAndMidriff}</g>
    <g id="layer-clothes-bottom">${bottom}</g>
    <g id="layer-arms">${upper.arms}</g>
    <g id="layer-clothes-top">${upper.top}${extraNeckAcc}</g>
    <g id="layer-face">${head.face}</g>
    <g id="layer-front-hair">${head.frontHair}</g>
    <g id="layer-accessories">${head.accessories}</g>
  </svg>`;
}
