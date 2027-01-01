import { CastId } from '../showcase/wardrobeMap';

export const SVG_INK = '#4B2435';

export const CAST_SKIN: Record<CastId, { base: string; shade: string; blush: string }> = {
  momo: { base: '#f2c2a2', shade: '#e0aa87', blush: '#F48E94' },
  tori: { base: '#f2c2a2', shade: '#e0aa87', blush: '#F48E94' },
  msCole: { base: '#F4C8AE', shade: '#DFAB8D', blush: '#E99496' },
  mom: { base: '#F2C2A2', shade: '#DDAA8A', blush: '#E89B9B' },
  dad: { base: '#EFC0A0', shade: '#D6A17E', blush: '#DE9D8E' },
  mrGrant: { base: '#9A694E', shade: '#7E523B', blush: '#BC6B5D' },
  officer: { base: '#DCA07E', shade: '#C08362', blush: '#D47F78' },
  realLaura: { base: '#F4CEB9', shade: '#DEB098', blush: '#E79CA0' },
  torisMom: { base: '#F0C0A0', shade: '#D6A182', blush: '#E89B96' },
  secretary: { base: '#E8B99C', shade: '#CE9D7F', blush: '#E29894' },
  rosie: { base: '#F5CCB4', shade: '#DDA98E', blush: '#EA9E9A' },
  npcStudentA: { base: '#E5BEA6', shade: '#CCA38B', blush: '#D8A2A0' },
  npcStudentB: { base: '#CFA389', shade: '#B58970', blush: '#C48E8A' },
  npcStudentC: { base: '#EDD0BA', shade: '#D5B59E', blush: '#E0AEAA' },
};

// ── Verbatim Original Hand from 6 Calm Tricks (src/video/characters.ts lines 326-350) ──
// Used for ALL 8 characters so every hand matches the user's exact show style!
export function origHandSvg(
  hx: number,
  hy: number,
  angleDeg: number,
  side: -1 | 1,
  skin: string,
  scale = 0.92
): string {
  return `<g transform="translate(${hx.toFixed(1)} ${hy.toFixed(1)}) rotate(${angleDeg.toFixed(1)}) scale(${(side * scale).toFixed(3)} ${scale.toFixed(3)})" stroke-linejoin="round" stroke-linecap="round">
    <path d="M-9.5 -7 Q-11 6 -7.5 16 Q-1 21 6.5 17 Q11 9 9.5 -6 Q0 -11 -9.5 -7 Z" fill="${skin}" stroke="${SVG_INK}" stroke-width="2.55" />
    <ellipse cx="-9" cy="1" rx="4.6" ry="7.2" transform="rotate(14.3 -9 1)" fill="${skin}" stroke="${SVG_INK}" stroke-width="2.55" />
    <path d="M-1 7 L-1 15 M4 6 L4 14" stroke="rgba(75,36,53,0.38)" stroke-width="1.55" stroke-linecap="round" />
  </g>`;
}

// Shared SVG <defs> gradients & eye clips for crisp head rendering
export function headDefsSvg(uid: string): string {
  return `
    <radialGradient id="${uid}-blush-pink" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F48E94" stop-opacity="0.48" />
      <stop offset="100%" stop-color="#F48E94" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="${uid}-blush-warm" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#E58B8A" stop-opacity="0.34" />
      <stop offset="100%" stop-color="#E58B8A" stop-opacity="0" />
    </radialGradient>
    <clipPath id="${uid}-eyeL"><ellipse cx="170" cy="186" rx="18.2" ry="18.2" /></clipPath>
    <clipPath id="${uid}-eyeR"><ellipse cx="230" cy="186" rx="18.2" ry="18.2" /></clipPath>
    <clipPath id="${uid}-aEyeL"><ellipse cx="127" cy="153" rx="15" ry="15" /></clipPath>
    <clipPath id="${uid}-aEyeR"><ellipse cx="173" cy="153" rx="15" ry="15" /></clipPath>
  `;
}

// ── Verbatim 6 Calm Tricks Faces for Momo & Tori (UNTOUCHED!) ───────────────
function origFaceMarkup(uid: string, iris: string): string {
  return `
    <ellipse cx="151" cy="210" rx="16" ry="9.5" fill="url(#${uid}-blush-pink)" />
    <ellipse cx="249" cy="210" rx="16" ry="9.5" fill="url(#${uid}-blush-pink)" />
    <g clip-path="url(#${uid}-eyeL)">
      <ellipse cx="170" cy="186" rx="18.2" ry="18.2" fill="#FFFFFF" stroke="${SVG_INK}" stroke-width="3.2" />
      <circle cx="170.6" cy="187" r="12.2" fill="${iris}" />
      <circle cx="170.6" cy="185.5" r="7.56" fill="#22161E" />
      <ellipse cx="167.2" cy="182.6" rx="4.4" ry="4.2" fill="#FFFFFF" />
      <circle cx="174.2" cy="191.4" r="2.2" fill="#FFFFFF" />
    </g>
    <ellipse cx="170" cy="186" rx="18.2" ry="18.2" fill="none" stroke="${SVG_INK}" stroke-width="3.2" />
    <path d="M150 177Q170 159 190 177" fill="none" stroke="#331A27" stroke-width="5.1" stroke-linecap="round" />
    <path d="M151 175l-7.5-5.6M154 171l-6-7.1M150 178l-5.4-1.9" fill="none" stroke="#331A27" stroke-width="3.0" stroke-linecap="round" />

    <g clip-path="url(#${uid}-eyeR)">
      <ellipse cx="230" cy="186" rx="18.2" ry="18.2" fill="#FFFFFF" stroke="${SVG_INK}" stroke-width="3.2" />
      <circle cx="229.4" cy="187" r="12.2" fill="${iris}" />
      <circle cx="229.4" cy="185.5" r="7.56" fill="#22161E" />
      <ellipse cx="226" cy="182.6" rx="4.4" ry="4.2" fill="#FFFFFF" />
      <circle cx="233" cy="191.4" r="2.2" fill="#FFFFFF" />
    </g>
    <ellipse cx="230" cy="186" rx="18.2" ry="18.2" fill="none" stroke="${SVG_INK}" stroke-width="3.2" />
    <path d="M210 177Q230 159 250 177" fill="none" stroke="#331A27" stroke-width="5.1" stroke-linecap="round" />
    <path d="M249 175l7.5-5.6M246 171l6-7.1M250 178l5.4-1.9" fill="none" stroke="#331A27" stroke-width="3.0" stroke-linecap="round" />

    <path d="M151 156q16-9 32-1M217 155q16-8 32 1" fill="none" stroke="#3B2129" stroke-width="4.6" stroke-linecap="round" />
    <path d="M198 205q2.5 3.5 5 0.5" fill="none" stroke="rgba(130,74,68,0.72)" stroke-width="2.4" stroke-linecap="round" />
    <path d="M188 224q12 8.5 24 0" fill="none" stroke="${SVG_INK}" stroke-width="3.2" stroke-linecap="round" />
  `;
}

// ── Shared Adult Face Helper (Redrawn to match reference sheets cleanly!) ─────
function adultEyesMarkup(
  uid: string,
  iris: string,
  lashes: boolean,
  browColor: string,
  browW = 4.0,
  tiredLines = false,
  eyeYOffset = 0
): string {
  const cy = 153 + eyeYOffset;
  return `
    <ellipse cx="111" cy="${cy + 20}" rx="12" ry="7" fill="url(#${uid}-blush-warm)" />
    <ellipse cx="189" cy="${cy + 20}" rx="12" ry="7" fill="url(#${uid}-blush-warm)" />
    ${[127, 173].map((ex, i) => {
      const s = i === 0 ? -1 : 1;
      return `
        <g>
          <ellipse cx="${ex}" cy="${cy}" rx="14.5" ry="15" fill="#FFFFFF" stroke="${SVG_INK}" stroke-width="2.6" />
          <circle cx="${ex}" cy="${cy + 0.5}" r="9.6" fill="${iris}" />
          <circle cx="${ex}" cy="${cy}" r="5.6" fill="#23181E" />
          <ellipse cx="${ex - 3.2}" cy="${cy - 3.6}" rx="3.4" ry="3.2" fill="#FFFFFF" />
          <circle cx="${ex + 3.2}" cy="${cy + 3.4}" r="1.7" fill="#FFFFFF" />
          <path d="M${ex - 15.5} ${cy - 7} Q${ex} ${cy - 20} ${ex + 15.5} ${cy - 7}" fill="none" stroke="#311B24" stroke-width="${lashes ? 3.8 : 2.9}" stroke-linecap="round" />
          ${lashes ? `<path d="M${ex + s * 14} ${cy - 7} l${s * 5} -4.5 M${ex + s * 12} ${cy - 10} l${s * 4} -5.2" stroke="#311B24" stroke-width="2.2" stroke-linecap="round" />` : ''}
        </g>
      `;
    }).join('')}
    ${tiredLines ? `<path d="M116 ${cy + 19} q11 4.5 22 0 M162 ${cy + 19} q11 4.5 22 0" fill="none" stroke="rgba(128,78,86,0.48)" stroke-width="1.6" stroke-linecap="round" />` : ''}
    <path d="M113 ${cy - 24} q14 -7 27 -1 M160 ${cy - 25} q13 -6 27 1" fill="none" stroke="${browColor}" stroke-width="${browW}" stroke-linecap="round" />
    <path d="M148 ${cy + 16} q2 3.2 4.5 0.5" fill="none" stroke="rgba(115,68,62,0.72)" stroke-width="2.1" stroke-linecap="round" />
  `;
}

export interface HeadLayers {
  backHair: string;
  face: string;
  frontHair: string;
  accessories: string;
}

export function buildCastHeadLayers(castId: CastId, uid: string, chinY = 216): HeadLayers {
  const skin = CAST_SKIN[castId].base;

  // ── MOMO: Exact Verbatim 6 Calm Tricks Head, Face, Hair & Pink Bows ─────────
  if (castId === 'momo') {
    const tf = `translate(150 ${chinY}) scale(0.955) translate(-200 -250)`;
    return {
      backHair: `<g transform="${tf}">
        <path d="M128 170C100 260 125 285 103 330c25 5 18 30 2 50c35 12 40-12 55-5h85c20 15 45 20 55-2c-30-18 0-40-10-60c-20-35 8-65-18-140z" fill="#3A231F" stroke="${SVG_INK}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round" />
      </g>`,
      face: `<g transform="${tf}">
        <path d="M133 165q0 82 67 85q67-3 67-85q0-75-67-75t-67 75" fill="${skin}" stroke="${SVG_INK}" stroke-width="3.2" stroke-linejoin="round" />
        ${origFaceMarkup(uid, '#6F8580')}
      </g>`,
      frontHair: `<g transform="${tf}">
        <path d="M127 180C115 100 160 72 200 74s88 25 74 112q-18-25-20-55q-20 22-40 22q8-18 6-35q-30 45-77 52q4-12 2-22q-10 12-18 32" fill="#3A231F" stroke="${SVG_INK}" stroke-width="3.2" stroke-linejoin="round" />
        <path d="M130 160q-12 50 8 75t-8 60q28-18 18-52t-10-83M270 160q12 50-8 75t8 60q-28-18-18-52t10-83" fill="#3A231F" stroke="${SVG_INK}" stroke-width="3.2" stroke-linejoin="round" />
        <path d="M155 105q20-18 48-20M222 90q18 6 28 18" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="6.4" stroke-linecap="round" />
      </g>`,
      accessories: `<g transform="${tf}">
        <path d="M131 137l-24-13v27zm0 0l20-16 3 24zM128 140l-20 100 12-6 6 12 8-103M269 137l24-13v27zm0 0l-20-16-3 24zM272 140l20 100-12-6-6 12-8-103" fill="#F7C3D5" stroke="${SVG_INK}" stroke-width="3.2" stroke-linejoin="round" />
      </g>`,
    };
  }

  // ── TORI: Exact Verbatim 6 Calm Tricks Head, Face, Bun, Clips & Hoops ───────
  if (castId === 'tori') {
    const tf = `translate(150 ${chinY}) scale(0.955) translate(-200 -250)`;
    return {
      backHair: `<g transform="${tf}">
        <ellipse cx="200" cy="98" rx="30" ry="26" fill="#8A4B2D" stroke="${SVG_INK}" stroke-width="3.2" />
      </g>`,
      face: `<g transform="${tf}">
        <path d="M133 165q0 82 67 85q67-3 67-85q0-75-67-75t-67 75" fill="${skin}" stroke="${SVG_INK}" stroke-width="3.2" stroke-linejoin="round" />
        ${origFaceMarkup(uid, '#1FA9A6')}
      </g>`,
      frontHair: `<g transform="${tf}">
        <path d="M130 185C118 115 155 92 200 92s82 23 70 93q-12-22-16-50q-18 8-30-8q-4 16-18 20q2-12-2-20q-14 24-34 26q2-10-1-15q-18 16-27 17q-10 8-12 30" fill="#8A4B2D" stroke="${SVG_INK}" stroke-width="3.2" stroke-linejoin="round" />
        <path d="M158 112q18-12 40-14M188 84q10-8 22-4" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="6.2" stroke-linecap="round" />
        <path d="M180 112q20 10 40 0" fill="none" stroke="${SVG_INK}" stroke-width="2.6" stroke-linecap="round" />
      </g>`,
      accessories: `<g transform="${tf}">
        <path d="M140 140l24-14 4 8-24 14z" fill="#8FE3C4" stroke="${SVG_INK}" stroke-width="3.0" stroke-linejoin="round" />
        <path d="M146 154l24-12 3 8-23 12z" fill="#FFD447" stroke="${SVG_INK}" stroke-width="3.0" stroke-linejoin="round" />
        <circle cx="135" cy="212" r="10.5" fill="none" stroke="#E8B23A" stroke-width="5.2" />
        <circle cx="265" cy="212" r="10.5" fill="none" stroke="#E8B23A" stroke-width="5.2" />
      </g>`,
    };
  }

  // ── MS. COLE: Vibrant Red Bob, Red Cat-Eye Glasses, Olive Eyes ──────────────
  if (castId === 'msCole') {
    const dy = chinY - 216;
    return {
      backHair: `<g transform="translate(0 ${dy})">
        <path d="M84 155 C72 95 102 68 150 68 C198 68 228 95 216 155 C218 192 225 215 204 228 Q186 236 172 224 L128 224 Q114 236 96 228 C75 215 82 192 84 155 Z" fill="#B92E22" stroke="${SVG_INK}" stroke-width="2.8" stroke-linejoin="round" />
      </g>`,
      face: `<g transform="translate(0 ${dy})">
        <ellipse cx="92" cy="166" rx="9" ry="13" fill="${skin}" stroke="${SVG_INK}" stroke-width="2.5" />
        <ellipse cx="208" cy="166" rx="9" ry="13" fill="${skin}" stroke="${SVG_INK}" stroke-width="2.5" />
        <path d="M93 148 C93 96 116 86 150 86 C184 86 207 96 207 148 C207 194 180 216 150 216 C120 216 93 194 93 148 Z" fill="${skin}" stroke="${SVG_INK}" stroke-width="2.7" />
        ${adultEyesMarkup(uid, '#8B7B3D', true, '#8D231A', 3.6)}
        <path d="M139 190 Q150 198 161 190" fill="none" stroke="${SVG_INK}" stroke-width="2.7" stroke-linecap="round" />
      </g>`,
      frontHair: `<g transform="translate(0 ${dy})">
        <path d="M92 152 C80 100 106 66 150 66 C194 66 220 100 208 152 L203 128 C184 128 168 124 156 122 L152 132 L144 121 C129 124 114 127 97 128 Z" fill="#C93728" stroke="${SVG_INK}" stroke-width="2.7" stroke-linejoin="round" />
        <path d="M92 150 C82 184 88 214 103 226 C100 204 100 176 99 156 Z" fill="#C93728" stroke="${SVG_INK}" stroke-width="2.6" stroke-linejoin="round" />
        <path d="M208 150 C218 184 212 214 197 226 C200 204 200 176 201 156 Z" fill="#C93728" stroke="${SVG_INK}" stroke-width="2.6" stroke-linejoin="round" />
        <path d="M116 90 Q150 74 184 90" fill="none" stroke="rgba(255,220,210,0.34)" stroke-width="5.2" stroke-linecap="round" />
      </g>`,
      accessories: `<g transform="translate(0 ${dy})">
        <!-- Bold Red Cat-Eye Glasses -->
        <path d="M96 138 Q121 134 146 144 Q146 172 124 174 Q98 174 96 138 Z" fill="rgba(255,255,255,0.22)" stroke="#B82A20" stroke-width="5.2" stroke-linejoin="round" />
        <path d="M204 138 Q179 134 154 144 Q154 172 176 174 Q202 174 204 138 Z" fill="rgba(255,255,255,0.22)" stroke="#B82A20" stroke-width="5.2" stroke-linejoin="round" />
        <path d="M145 147 Q150 144 155 147" fill="none" stroke="#B82A20" stroke-width="4.5" stroke-linecap="round" />
        <path d="M96 138 Q121 134 146 144 Q146 172 124 174 Q98 174 96 138 Z" fill="none" stroke="${SVG_INK}" stroke-width="1.4" />
        <path d="M204 138 Q179 134 154 144 Q154 172 176 174 Q202 174 204 138 Z" fill="none" stroke="${SVG_INK}" stroke-width="1.4" />
      </g>`,
    };
  }

  // ── MOM: Shoulder-Length Warm Brown Hair, Gold Hoops, Subtle Under-Eye ───────
  if (castId === 'mom') {
    const dy = chinY - 216;
    return {
      backHair: `<g transform="translate(0 ${dy})">
        <path d="M84 154 C74 92 104 68 150 68 C196 68 226 92 216 154 C216 205 232 232 210 248 Q188 256 174 242 L126 242 Q112 256 90 248 C68 232 84 205 84 154 Z" fill="#462F26" stroke="${SVG_INK}" stroke-width="2.8" stroke-linejoin="round" />
      </g>`,
      face: `<g transform="translate(0 ${dy})">
        <ellipse cx="92" cy="164" rx="9" ry="13" fill="${skin}" stroke="${SVG_INK}" stroke-width="2.5" />
        <ellipse cx="208" cy="164" rx="9" ry="13" fill="${skin}" stroke="${SVG_INK}" stroke-width="2.5" />
        <path d="M93 148 C93 96 116 86 150 86 C184 86 207 96 207 148 C207 194 180 216 150 216 C120 216 93 194 93 148 Z" fill="${skin}" stroke="${SVG_INK}" stroke-width="2.7" />
        ${adultEyesMarkup(uid, '#634131', true, '#3B261E', 3.6, true)}
        <path d="M139 190 Q150 197 161 190" fill="none" stroke="${SVG_INK}" stroke-width="2.6" stroke-linecap="round" />
      </g>`,
      frontHair: `<g transform="translate(0 ${dy})">
        <path d="M90 156 C78 96 108 66 150 66 C192 66 222 96 210 156 C202 126 186 106 164 102 C148 124 126 138 96 142 Z" fill="#50362C" stroke="${SVG_INK}" stroke-width="2.7" stroke-linejoin="round" />
        <path d="M116 92 Q150 76 184 90" fill="none" stroke="rgba(255,240,230,0.26)" stroke-width="5.2" stroke-linecap="round" />
      </g>`,
      accessories: `<g transform="translate(0 ${dy})">
        <circle cx="91" cy="179" r="7.2" fill="none" stroke="#E8B23A" stroke-width="3.6" />
        <circle cx="209" cy="179" r="7.2" fill="none" stroke="#E8B23A" stroke-width="3.6" />
      </g>`,
    };
  }

  // ── DAD: Short Brown Hair, Light Jaw Stubble, Warm Friendly Smile ───────────
  if (castId === 'dad') {
    const dy = chinY - 216;
    return {
      backHair: '',
      face: `<g transform="translate(0 ${dy})">
        <ellipse cx="89" cy="158" rx="10" ry="15" fill="${skin}" stroke="${SVG_INK}" stroke-width="2.6" />
        <ellipse cx="211" cy="158" rx="10" ry="15" fill="${skin}" stroke="${SVG_INK}" stroke-width="2.6" />
        <path d="M91 142 C91 92 114 82 150 82 C186 82 209 92 209 142 C209 190 186 216 150 216 C114 216 91 190 91 142 Z" fill="${skin}" stroke="${SVG_INK}" stroke-width="2.8" />
        <!-- Soft Jawline Stubble -->
        <path d="M98 172 Q150 212 202 172 Q198 214 150 215 Q102 214 98 172 Z" fill="rgba(102,76,62,0.18)" />
        ${adultEyesMarkup(uid, '#69574B', false, '#442D20', 4.6, false, -2)}
        <path d="M137 188 Q150 195 163 188" fill="none" stroke="${SVG_INK}" stroke-width="2.7" stroke-linecap="round" />
      </g>`,
      frontHair: `<g transform="translate(0 ${dy})">
        <path d="M88 144 C78 96 106 66 150 66 C194 66 222 96 212 144 L204 128 C202 108 188 100 166 102 C148 104 128 102 102 110 C94 114 92 128 92 142 Z" fill="#5A3C2C" stroke="${SVG_INK}" stroke-width="2.8" stroke-linejoin="round" />
        <path d="M114 88 Q148 74 182 88" fill="none" stroke="rgba(255,240,220,0.22)" stroke-width="5" stroke-linecap="round" />
      </g>`,
      accessories: '',
    };
  }

  // ── MR. GRANT: Salt-and-Pepper Hair, Mustache, Tortoiseshell Glasses ────────
  if (castId === 'mrGrant') {
    const dy = chinY - 216;
    return {
      backHair: '',
      face: `<g transform="translate(0 ${dy})">
        <ellipse cx="89" cy="158" rx="10" ry="15" fill="${skin}" stroke="${SVG_INK}" stroke-width="2.6" />
        <ellipse cx="211" cy="158" rx="10" ry="15" fill="${skin}" stroke="${SVG_INK}" stroke-width="2.6" />
        <path d="M91 142 C91 90 114 80 150 80 C186 80 209 90 209 142 C209 190 186 216 150 216 C114 216 91 190 91 142 Z" fill="${skin}" stroke="${SVG_INK}" stroke-width="2.8" />
        <!-- Gentle forehead lines -->
        <path d="M126 112 Q150 108 174 112 M132 118 Q150 115 168 118" fill="none" stroke="rgba(75,36,53,0.34)" stroke-width="1.5" stroke-linecap="round" />
        ${adultEyesMarkup(uid, '#543728', false, '#585250', 4.4, false, -2)}
        <!-- Mustache -->
        <path d="M132 182 Q142 174 150 179 Q158 174 168 182 Q160 189 150 184 Q140 189 132 182 Z" fill="#9E9A98" stroke="${SVG_INK}" stroke-width="2.1" stroke-linejoin="round" />
        <path d="M141 194 Q150 199 159 194" fill="none" stroke="${SVG_INK}" stroke-width="2.3" stroke-linecap="round" />
      </g>`,
      frontHair: `<g transform="translate(0 ${dy})">
        <path d="M88 142 C78 96 102 64 150 64 C198 64 222 96 212 142 L204 128 C200 106 184 96 150 96 C116 96 100 106 96 128 Z" fill="#59504D" stroke="${SVG_INK}" stroke-width="2.8" stroke-linejoin="round" />
        <!-- Grey temple streaks -->
        <path d="M90 124 Q94 114 98 122 M210 124 Q206 114 202 122 M120 82 Q132 76 144 82" fill="none" stroke="#C8C4C2" stroke-width="3.6" stroke-linecap="round" />
      </g>`,
      accessories: `<g transform="translate(0 ${dy})">
        <!-- Round tortoiseshell glasses -->
        <circle cx="127" cy="151" r="21" fill="rgba(255,255,255,0.16)" stroke="#74452B" stroke-width="5.2" />
        <circle cx="173" cy="151" r="21" fill="rgba(255,255,255,0.16)" stroke="#74452B" stroke-width="5.2" />
        <path d="M148 150 Q150 146 152 150" fill="none" stroke="#74452B" stroke-width="4.5" />
        <circle cx="127" cy="151" r="21" fill="none" stroke="${SVG_INK}" stroke-width="1.3" />
        <circle cx="173" cy="151" r="21" fill="none" stroke="${SVG_INK}" stroke-width="1.3" />
      </g>`,
    };
  }

  // ── OFFICER RIVERA: Sleek Dark Low Bun, Calm Steady Gaze ────────────────────
  if (castId === 'officer') {
    const dy = chinY - 216;
    return {
      backHair: `<g transform="translate(0 ${dy})">
        <circle cx="204" cy="198" r="21" fill="#262428" stroke="${SVG_INK}" stroke-width="2.8" />
        <path d="M194 192 Q204 186 214 194" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="2.5" stroke-linecap="round" />
      </g>`,
      face: `<g transform="translate(0 ${dy})">
        <ellipse cx="92" cy="162" rx="9" ry="13" fill="${skin}" stroke="${SVG_INK}" stroke-width="2.5" />
        <ellipse cx="208" cy="162" rx="9" ry="13" fill="${skin}" stroke="${SVG_INK}" stroke-width="2.5" />
        <path d="M93 146 C93 94 116 84 150 84 C184 84 207 94 207 146 C207 192 180 216 150 216 C120 216 93 192 93 146 Z" fill="${skin}" stroke="${SVG_INK}" stroke-width="2.7" />
        ${adultEyesMarkup(uid, '#4F3428', true, '#242126', 3.8)}
        <path d="M139 190 Q150 196 161 190" fill="none" stroke="${SVG_INK}" stroke-width="2.6" stroke-linecap="round" />
      </g>`,
      frontHair: `<g transform="translate(0 ${dy})">
        <path d="M91 148 C82 94 110 66 150 66 C190 66 218 94 209 148 C196 116 178 96 146 98 C122 100 104 118 91 148 Z" fill="#2A272C" stroke="${SVG_INK}" stroke-width="2.7" stroke-linejoin="round" />
        <path d="M116 92 Q148 76 180 90" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="4.8" stroke-linecap="round" />
      </g>`,
      accessories: '',
    };
  }

  // ── REAL LAURA: Silver-Gray Bob, Soft Glasses, Pearls, Gentle Smile Lines ───
  const dy = chinY - 216;
  return {
    backHair: `<g transform="translate(0 ${dy})">
      <path d="M82 156 C72 96 102 68 150 68 C198 68 228 96 218 156 C220 198 228 214 204 224 L96 224 C72 214 80 198 82 156 Z" fill="#BDC0C7" stroke="${SVG_INK}" stroke-width="2.7" stroke-linejoin="round" />
    </g>`,
    face: `<g transform="translate(0 ${dy})">
      <ellipse cx="92" cy="164" rx="9" ry="13" fill="${skin}" stroke="${SVG_INK}" stroke-width="2.5" />
      <ellipse cx="208" cy="164" rx="9" ry="13" fill="${skin}" stroke="${SVG_INK}" stroke-width="2.5" />
      <path d="M93 148 C93 96 116 86 150 86 C184 86 207 96 207 148 C207 194 180 216 150 216 C120 216 93 194 93 148 Z" fill="${skin}" stroke="${SVG_INK}" stroke-width="2.7" />
      <path d="M130 116 Q150 112 170 116" fill="none" stroke="rgba(120,88,92,0.34)" stroke-width="1.4" stroke-linecap="round" />
      ${adultEyesMarkup(uid, '#698EB0', true, '#8E929B', 3.4)}
      <!-- Warm gentle smile lines -->
      <path d="M132 184 Q129 190 133 194 M168 184 Q171 190 167 194" fill="none" stroke="rgba(120,80,82,0.36)" stroke-width="1.5" stroke-linecap="round" />
      <path d="M139 189 Q150 197 161 189" fill="none" stroke="${SVG_INK}" stroke-width="2.5" stroke-linecap="round" />
    </g>`,
    frontHair: `<g transform="translate(0 ${dy})">
      <path d="M88 158 C76 96 108 66 150 66 C192 66 224 96 212 158 C204 128 190 108 166 104 C148 124 124 136 94 140 Z" fill="#C9CCD3" stroke="${SVG_INK}" stroke-width="2.7" stroke-linejoin="round" />
      <path d="M86 154 C76 184 82 212 98 222 C96 200 96 176 96 158 Z" fill="#C9CCD3" stroke="${SVG_INK}" stroke-width="2.6" stroke-linejoin="round" />
      <path d="M214 154 C224 184 218 212 202 222 C204 200 204 176 204 158 Z" fill="#C9CCD3" stroke="${SVG_INK}" stroke-width="2.6" stroke-linejoin="round" />
      <path d="M118 90 Q150 76 184 90" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="4.8" stroke-linecap="round" />
    </g>`,
    accessories: `<g transform="translate(0 ${dy})">
      <rect x="104" y="139" width="41" height="28" rx="9" fill="rgba(255,255,255,0.22)" stroke="#6B7482" stroke-width="3.6" />
      <rect x="155" y="139" width="41" height="28" rx="9" fill="rgba(255,255,255,0.22)" stroke="#6B7482" stroke-width="3.6" />
      <path d="M145 150 Q150 147 155 150" fill="none" stroke="#6B7482" stroke-width="3.4" />
      <circle cx="92" cy="174" r="4.2" fill="#FFFFFF" stroke="${SVG_INK}" stroke-width="1.5" />
      <circle cx="208" cy="174" r="4.2" fill="#FFFFFF" stroke="${SVG_INK}" stroke-width="1.5" />
    </g>`,
  };
}
