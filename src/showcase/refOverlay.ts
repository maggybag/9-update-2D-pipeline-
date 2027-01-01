// Measured normalized crop boxes (0..1 of image width/height) extracted from
// the actual reference sheets in /public/assets/aistudio/ via ImageMagick.
export interface RefCrop {
  src: string;
  // Normalized crop rectangle containing one full figure head-to-toe
  x: number;
  y: number;
  w: number;
  h: number;
  // Normalized vertical landmarks (0 = crop top, 1 = crop bottom)
  waistFrac: number;
  hemFrac: number;
}

const SHEET_COLE = '/assets/aistudio/215649300_1798634572731671_90ee8fef.jpg';
const SHEET_MOMO_A = '/assets/aistudio/130166474_1798635459948579_ec46182d.jpg';
const SHEET_MOMO_B = '/assets/aistudio/155014704_1798635406506546_d1012f0c.jpg';
const SHEET_MOMO_C = '/assets/aistudio/888468434_1798635186708457_24186b6a.jpg';
const SHEET_MOMO_D = '/assets/aistudio/332339606_1798635402193421_3af04d90.jpg';

// Normalized helper for 1344x756 sheets (also matches 2688x1512 Sheet C proportionally)
const W = 1344;
const H = 756;
function crop(src: string, cx: number, yt: number, yb: number, waistFrac: number, hemFrac: number, padX = 122): RefCrop {
  const x0 = Math.max(0, cx - padX);
  const x1 = Math.min(W, cx + padX);
  const y0 = Math.max(0, yt - 8);
  const y1 = Math.min(H, yb + 8);
  return {
    src,
    x: x0 / W,
    y: y0 / H,
    w: (x1 - x0) / W,
    h: (y1 - y0) / H,
    waistFrac,
    hemFrac,
  };
}

export const REF_CROPS: Record<string, RefCrop> = {
  // ── Ms. Cole (4 outfits, measured from 215649300) ─────────────────────────
  'cole-sage': crop(SHEET_COLE, 198, 28, 736, 0.50, 0.541, 120),
  'cole-plum': crop(SHEET_COLE, 515, 28, 737, 0.50, 0.75, 120),
  'cole-olive': crop(SHEET_COLE, 831, 28, 737, 0.50, 0.872, 120),
  'cole-mustard': crop(SHEET_COLE, 1147, 28, 737, 0.50, 0.889, 120),

  // ── Momo Sheet A (4 outfits, measured from 130166474) ─────────────────────
  'momo-pink-tee': crop(SHEET_MOMO_A, 190, 27, 734, 0.52, 0.563, 125),
  'momo-strawberry': crop(SHEET_MOMO_A, 514, 27, 734, 0.50, 0.496, 125),
  'momo-purple-pj': crop(SHEET_MOMO_A, 834, 27, 733, 0.51, 0.596, 125),
  'momo-cream-skirt': crop(SHEET_MOMO_A, 1156, 27, 734, 0.50, 0.64, 125),

  // ── Momo Sheet B (4 outfits, measured from 155014704) ─────────────────────
  'momo-pink-wrap': crop(SHEET_MOMO_B, 168, 27, 734, 0.49, 0.683, 125),
  'momo-lilac-midi': crop(SHEET_MOMO_B, 504, 27, 734, 0.49, 0.834, 125),
  'momo-cable-brown': crop(SHEET_MOMO_B, 841, 25, 735, 0.49, 0.836, 125),
  'momo-black-olive': crop(SHEET_MOMO_B, 1176, 27, 735, 0.50, 0.943, 125),

  // ── Momo Sheet C (4 outfits, measured from 888468434) ─────────────────────
  'momo-ringer': crop(SHEET_MOMO_C, 183, 29, 732, 0.51, 0.508, 126),
  'momo-gingham-shorts': crop(SHEET_MOMO_C, 510, 29, 732, 0.525, 0.656, 126),
  'momo-pink-stripe-pj': crop(SHEET_MOMO_C, 837, 29, 731, 0.51, 0.615, 126),
  'momo-brown-plaid': crop(SHEET_MOMO_C, 1165, 29, 732, 0.514, 0.939, 126),

  // ── Momo Sheet D (4 outfits, measured from 332339606) ─────────────────────
  'momo-brown-cargo': crop(SHEET_MOMO_D, 178, 29, 732, 0.50, 0.59, 126),
  'momo-pink-cardigan-dress': crop(SHEET_MOMO_D, 508, 29, 731, 0.509, 0.864, 126),
  'momo-black-joggers': crop(SHEET_MOMO_D, 838, 29, 732, 0.56, 0.92, 126),
  'momo-gray-flare': crop(SHEET_MOMO_D, 1167, 29, 731, 0.627, 0.945, 126),
};
