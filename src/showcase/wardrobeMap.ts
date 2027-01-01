export type CastId =
  | 'momo'
  | 'tori'
  | 'msCole'
  | 'mom'
  | 'dad'
  | 'mrGrant'
  | 'officer'
  | 'realLaura'
  | 'torisMom'
  | 'secretary'
  | 'rosie'
  | 'npcStudentA'
  | 'npcStudentB'
  | 'npcStudentC';

export type ShowcaseExpr =
  | 'neutral'
  | 'sweet'
  | 'worried'
  | 'shock'
  | 'laugh'
  | 'crying'
  | 'sideeye'
  | 'smirk'
  | 'tired'
  | 'stern';

export interface OutfitMeta {
  id: string;
  label: string;
  dayTag: string;
  palette: string[];
  notes: string;
  refBoard?: string;
  sheetSlot?: string;
}

export interface CastMeta {
  id: CastId;
  name: string;
  role: string;
  ageGroup: 'teen' | 'adult-woman' | 'adult-man';
  heightScale: number; // relative to Momo = 1.00
  heightLabel: string;
  refImages: string[];
  summary: string;
  accent: string;
  tier?: 'hero' | 'supporting' | 'npc';
  outfits: OutfitMeta[];
}

export const REFERENCE_BOARDS = [
  {
    id: 'board-1',
    label: 'Board 1 · Coquette & Y2K Bows',
    src: '/assets/aistudio/f43e75067c27391e956ac2263390a876_873f6b5d.jpg',
  },
  {
    id: 'board-2',
    label: 'Board 2 · Sporty & Pastel Teen',
    src: '/assets/aistudio/67be436f4fc6eed083be426f696cf6e9_536add52.jpg',
  },
  {
    id: 'board-3',
    label: 'Board 3 · Cute Strawberry Collection',
    src: '/assets/aistudio/b991433c9e6e7bbc1f82b7b72371a2e7_f97d2a46.jpg',
  },
  {
    id: 'board-4',
    label: 'Board 4 · Preppy Plaid & Leg Warmers',
    src: '/assets/aistudio/9f0cff967f6fa3c03a5db9f147b87a4c_a2463bb7.jpg',
  },
  {
    id: 'board-5',
    label: 'Board 5 · Vibrant Adult Women',
    src: '/assets/aistudio/8bb3fdac9f76952d2bd727c7ec4197af_129a5ab0.jpg',
  },
];

export const SHOWCASE_EXPRESSIONS: { id: ShowcaseExpr; label: string }[] = [
  { id: 'sweet', label: 'Sweet' },
  { id: 'neutral', label: 'Neutral' },
  { id: 'worried', label: 'Worried' },
  { id: 'shock', label: 'Shock' },
  { id: 'laugh', label: 'Laugh' },
  { id: 'crying', label: 'Crying' },
  { id: 'sideeye', label: 'Side-Eye' },
  { id: 'smirk', label: 'Smirk' },
  { id: 'tired', label: 'Tired' },
  { id: 'stern', label: 'Stern' },
];

export const CAST_LIST: CastMeta[] = [
  {
    id: 'momo',
    name: 'Momo',
    role: 'Protagonist & Narrator (Teen)',
    ageGroup: 'teen',
    heightScale: 1.0,
    heightLabel: '5′3″ · 1.00× base',
    accent: '#E84D84',
    refImages: [
      REFERENCE_BOARDS[2].src,
      REFERENCE_BOARDS[1].src,
      REFERENCE_BOARDS[3].src,
      REFERENCE_BOARDS[0].src,
    ],
    summary:
      'Exact slim 6 Calm Tricks video body, face, twin pink satin bows & original hands. 16 vibrant, popping outfits pulled directly from your 5 reference boards—zero boring neutrals, zero day repeats.',
    outfits: [
      {
        id: 'momo-strawberry',
        label: 'Strawberry Zip Hoodie & Patch Jeans',
        dayTag: 'Wednesday · Present Parking Lot & Climax',
        palette: ['#FF9BB8', '#5A86B5', '#F0385E', '#FFF7FA'],
        notes: 'Hero cold-open & climax look: cropped strawberry pink hoodie over heart & berry patch jeans.',
        refBoard: 'Board 3 · Strawberry',
      },
      {
        id: 'momo-blue-pinafore',
        label: 'Sky Pinafore, Pink Tee & Leg Warmers',
        dayTag: 'June · Day 1 · Online Art Group',
        palette: ['#88B8EC', '#FFA8C5', '#98BCE8', '#FFD6E6'],
        notes: 'Pastel sky-blue pinafore layered over blush tee, pleated pink mini & blue/pink leg warmers.',
        refBoard: 'Board 2 · Pastel Teen',
      },
      {
        id: 'momo-hotpink-star',
        label: 'Hot-Pink Striped Star Sweater & Skirt',
        dayTag: 'Tuesday · Lock Screen Discovery',
        palette: ['#FF559C', '#2B2532', '#FFFFFF', '#FF94C2'],
        notes: 'Punchy hot-pink & black striped star knit paired with a black pleated mini & white socks.',
        refBoard: 'Board 3 · Strawberry',
      },
      {
        id: 'momo-berry-track',
        label: 'Berry Raglan Tee & Pink Track Pants',
        dayTag: 'August · Tori Call & Chips Day',
        palette: ['#FFFFFF', '#FF7FA7', '#F0385E', '#FFE169'],
        notes: 'Crisp strawberry graphic raglan tee with bright pink wide side-stripe track pants.',
        refBoard: 'Board 3 · Strawberry',
      },
      {
        id: 'momo-butter-dress',
        label: 'Butter Yellow Bow Sundress',
        dayTag: 'July · Summer Tutorial Day',
        palette: ['#FFE169', '#FFB938', '#FFFBF0', '#F9D547'],
        notes: 'Sunny butter-yellow A-line dress with chest ribbon bow & scalloped cream lace hem.',
        refBoard: 'Board 3 · Strawberry',
      },
      {
        id: 'momo-cream-hotpink',
        label: 'Bow Top & Hot-Pink Pleated Mini',
        dayTag: 'Art Class · New Teacher Week 1',
        palette: ['#FFF8F3', '#FF6FA3', '#FF9FC0', '#FFFFFF'],
        notes: 'Crisp cream off-shoulder top with 3 pink bows, hot-pink pleated mini & fluffy leg warmers.',
        refBoard: 'Board 3 · Strawberry',
      },
      {
        id: 'momo-star-striped',
        label: 'Star Tee, Striped Sleeves & Heart Cargos',
        dayTag: 'Friday · Skipped Movie Night',
        palette: ['#2D2936', '#FF8BB5', '#525560', '#FFFFFF'],
        notes: 'Layered black star tee over pink-and-white striped sleeves with pink heart keychain.',
        refBoard: 'Board 3 · Strawberry',
      },
      {
        id: 'momo-teal-pinafore',
        label: 'Teal Plaid Pinafore & White Blouse',
        dayTag: 'Saturday · Library "Art Club" #1',
        palette: ['#45A8B8', '#FFFFFF', '#2A7A8C', '#FFF0F5'],
        notes: 'Crisp teal-blue plaid pinafore over white collared blouse with puffy cream leg warmers.',
        refBoard: 'Board 4 · Preppy Plaid',
      },
      {
        id: 'momo-lilac-plaid',
        label: 'Lilac Turtleneck & Purple Plaid Skirt',
        dayTag: 'Art Class · Closed-Door Flashback',
        palette: ['#C088F0', '#7A4BA0', '#FFF0FA', '#8A5640'],
        notes: 'Vibrant lilac ribbed turtleneck paired with a royal purple plaid skirt & cocoa boots.',
        refBoard: 'Board 4 · Preppy Plaid',
      },
      {
        id: 'momo-floral-phones',
        label: 'Ringer Tee, Pink Headphones & Floral Jeans',
        dayTag: 'Saturday · Library #3 & Front Steps',
        palette: ['#FFFFFF', '#FF8FB8', '#6E9ED0', '#FF6B9C'],
        notes: 'Classic ringer baby tee, light-wash jeans with pink flowers & playful pink headphones.',
        refBoard: 'Board 2 · Pastel Teen',
      },
      {
        id: 'momo-striped-shorts',
        label: 'Pink Striped Hoodie & Lace Denim Shorts',
        dayTag: 'July · Sketching Two Foxes',
        palette: ['#FF8CB4', '#5B88B8', '#FFFFFF', '#E04156'],
        notes: 'Bubblegum horizontal-striped zip hoodie with lace-hem cuffed denim shorts & white socks.',
        refBoard: 'Board 3 · Strawberry',
      },
      {
        id: 'momo-red-plaid-pants',
        label: 'Star Off-Shoulder & Red Plaid Pants',
        dayTag: 'Friday · Noodles Movie Night',
        palette: ['#2C2833', '#D93B4B', '#FFD95A', '#8C1E2E'],
        notes: 'Sharp black star top paired with bright cherry-red tartan wide trousers.',
        refBoard: 'Board 1 · Coquette Bows',
      },
      {
        id: 'momo-cream-ruffle-bow',
        label: 'Pink Ribbon Crop & Cream Bow Mini',
        dayTag: 'Final Saturday · Recovery With Tori',
        palette: ['#FF96BA', '#FFF8EE', '#F06292', '#FFE4EE'],
        notes: 'Sweet pink ruffle top & tiered cream skirt with a statement pink side bow & high-tops.',
        refBoard: 'Board 3 · Strawberry',
      },
      {
        id: 'momo-pink-plaid-cami',
        label: 'White Bow Cami & Pink Plaid Mini',
        dayTag: '12-Day Wait · Quiet Bedroom',
        palette: ['#FFFFFF', '#FF75A8', '#FFC8DD', '#F04E88'],
        notes: 'Light crisp bow cami tucked into bright bubblegum plaid pleats with pink leg warmers.',
        refBoard: 'Board 3 · Strawberry',
      },
      {
        id: 'momo-bunny-pj',
        label: 'Pink Heart Pajamas & Bunny Slippers',
        dayTag: 'Late Night · Cereal & Bathroom Floor',
        palette: ['#FFA8C4', '#FFFFFF', '#FF5C8D', '#FFD4E2'],
        notes: 'Cozy strawberry-pink bow cami + heart-print PJ pants with fluffy pink bunny slippers.',
        refBoard: 'Board 1 · Coquette Bows',
      },
      {
        id: 'momo-bear-pj',
        label: 'Sweet Bear Pink Pajamas & Bear Slippers',
        dayTag: 'Night · Dad Late Call ("No, I\'m Not")',
        palette: ['#FFCEDB', '#FFF7F2', '#C88255', '#FF7AA2'],
        notes: 'Cream-and-blush cute bear print sleep set with matching fuzzy brown bear slippers.',
        refBoard: 'Board 3 · Strawberry',
      },
    ],
  },
  {
    id: 'tori',
    name: 'Tori',
    role: 'Best Friend (Teen)',
    ageGroup: 'teen',
    heightScale: 1.01,
    heightLabel: '5′3.5″ · 1.01×',
    accent: '#1FB2A6',
    refImages: [REFERENCE_BOARDS[1].src, REFERENCE_BOARDS[2].src, REFERENCE_BOARDS[3].src],
    summary:
      'Exact 6 Calm Tricks chestnut top bun, mint + yellow hair clips, gold hoops, slim body & original hands. 7 bold, energetic outfits that pop against Momo in every scene.',
    outfits: [
      {
        id: 'tori-sunshine-skate',
        label: 'Sunshine Yellow Tee & Black Shorts',
        dayTag: 'Wednesday · Parking Lot & Car Climax',
        palette: ['#FFD838', '#282A36', '#FF4D6D', '#FFFFFF'],
        notes: 'Hero climax look: bright sunshine-yellow oversized tee, black shorts, tall socks & red kicks.',
        refBoard: 'Board 2 · Pastel Teen',
      },
      {
        id: 'tori-red-tartan',
        label: 'Peter-Pan Blouse & Red Tartan Skirt',
        dayTag: 'Art Class · Clay & Glaze Knock',
        palette: ['#FFFFFF', '#D93644', '#8F1D2B', '#FFEB99'],
        notes: 'Crisp white collared blouse with red bow tie, bright red tartan skirt & red Mary Janes.',
        refBoard: 'Board 3 · Strawberry',
      },
      {
        id: 'tori-yellow-ruffle',
        label: 'Lemon Ruffle Top & Tiered Mini',
        dayTag: 'Final Saturday · Returning With Chips',
        palette: ['#FFE45C', '#FFB82E', '#FFFDF0', '#FFFFFF'],
        notes: 'Bright joyful lemon-yellow ruffle set for the happy front-steps reunion.',
        refBoard: 'Board 3 · Strawberry',
      },
      {
        id: 'tori-sky-tennis',
        label: 'Sky-Blue Collared Tennis Dress',
        dayTag: 'Summer · Fox Sketch Flashback',
        palette: ['#6BB8F2', '#FFFFFF', '#3E82C4', '#FFE46B'],
        notes: 'Crisp sky-blue sporty polo dress with white trim, ankle socks & blue sneakers.',
        refBoard: 'Board 2 · Pastel Teen',
      },
      {
        id: 'tori-jersey-07',
        label: 'Bubblegum "07" Jersey & Denim Shorts',
        dayTag: 'Saturday · Front Steps Confrontation',
        palette: ['#FF7AA8', '#5685B8', '#FFFFFF', '#FF4D80'],
        notes: 'Fun sporty pink "07" jersey tee with heart-trimmed denim shorts & pink high-tops.',
        refBoard: 'Board 3 · Strawberry',
      },
      {
        id: 'tori-berry-dress',
        label: 'Berry-Burgundy Dress & Tan Boots',
        dayTag: 'August · Chips on Floor',
        palette: ['#B83858', '#8A1E3A', '#C98A55', '#FFF2F5'],
        notes: 'Rich vibrant berry-red sleeveless dress paired with chunky tan lace-up boots.',
        refBoard: 'Board 4 · Preppy Plaid',
      },
      {
        id: 'tori-coral-bunny-pj',
        label: 'Coral Heart Pajamas & Bunny Slippers',
        dayTag: 'August · Divorce Phone Call',
        palette: ['#FF8E82', '#FFFFFF', '#FF5C6C', '#FFD8D4'],
        notes: 'Bright coral-pink heart pajama set worn curled up during the emotional call.',
        refBoard: 'Board 3 · Strawberry',
      },
    ],
  },
  {
    id: 'msCole',
    name: 'Ms. Cole (Jenna Brooks)',
    role: 'Fake Art Teacher / "Birdie" (Adult)',
    ageGroup: 'adult-woman',
    heightScale: 1.1,
    heightLabel: '5′8″ · 1.10× taller',
    accent: '#C63526',
    refImages: [REFERENCE_BOARDS[4].src],
    summary:
      'Red bob with wispy bangs, iconic red cat-eye glasses & colorful beaded necklace on the slim clean 6 Calm Tricks rig. Bold Board 5 outfits—including her script-crucial green flats.',
    outfits: [
      {
        id: 'cole-coral-navy',
        label: 'Coral-Pink Ruffle Blouse & Navy Skirt',
        dayTag: 'Art Class · First Day & Sour Candy',
        palette: ['#FF7F7A', '#2B3B5E', '#C88D5D', '#FFE4E2'],
        notes: 'Bright approachable coral ruffle blouse paired with a sleek navy skirt & tan boots.',
        refBoard: 'Board 5 · Vibrant Women',
      },
      {
        id: 'cole-lavender-suit',
        label: 'Lavender Puff Blouse & Wide Trousers',
        dayTag: 'Art Class · Lock Screen & Closed Door',
        palette: ['#B898F0', '#8F6FD6', '#C88D5D', '#FFFFFF'],
        notes: 'Head-to-toe vibrant lavender silk blouse & wide-leg trousers with tan crossbody.',
        refBoard: 'Board 5 · Vibrant Women',
      },
      {
        id: 'cole-colorblock',
        label: 'Geometric Colorblock Dress & Yellow Belt',
        dayTag: 'Saturday · Library "Art Club"',
        palette: ['#FFD84D', '#FF78A8', '#68C2E8', '#9B78E8'],
        notes: 'Playful pastel-geometric colorblock mini dress cinched with a bright yellow belt.',
        refBoard: 'Board 5 · Vibrant Women',
      },
      {
        id: 'cole-rainbow-flats',
        label: 'Rainbow Cardigan & Green Flats',
        dayTag: 'Wednesday · Recording, Stall & Climax',
        palette: ['#FF96C0', '#FFE066', '#7CE0C3', '#263554', '#3FB368'],
        notes: 'Rainbow pastel colorblock cardigan over navy dress + script-crucial emerald GREEN FLATS.',
        refBoard: 'Board 5 · Vibrant Women',
      },
    ],
  },
  {
    id: 'mom',
    name: 'Mom',
    role: 'Momo’s Mother (Adult)',
    ageGroup: 'adult-woman',
    heightScale: 1.09,
    heightLabel: '5′7.5″ · 1.09× taller',
    accent: '#1CB5B8',
    refImages: [REFERENCE_BOARDS[4].src],
    summary:
      'Exact 6 Calm Tricks shoulder-length brown hair, face & gold hoop earrings. Bright Board 5 everyday looks plus her script-crucial teal work polo with ID badge.',
    outfits: [
      {
        id: 'mom-floral-denim',
        label: 'Floral Midi Dress & Denim Jacket',
        dayTag: 'Weekend · At Home With Momo',
        palette: ['#6FA2DC', '#FF8BB5', '#FFE066', '#FFFFFF'],
        notes: 'Light-wash denim jacket layered over a joyful colorful floral midi dress & white sneakers.',
        refBoard: 'Board 5 · Vibrant Women',
      },
      {
        id: 'mom-cream-floral',
        label: 'Cream Sweater & Pink Floral Pants',
        dayTag: 'Friday · Noodles & Movie Night',
        palette: ['#FFF4E0', '#FF82A8', '#6BB88A', '#D98C5E'],
        notes: 'Soft cream puff-sleeve knit paired with crisp blush floral ankle pants.',
        refBoard: 'Board 5 · Vibrant Women',
      },
      {
        id: 'mom-pastel-stripe',
        label: 'Pastel-Striped Tee & Light-Blue Jeans',
        dayTag: 'Evening · Kitchen Talk / Recovery',
        palette: ['#FF98B0', '#88D0EC', '#FFE078', '#78A8D8'],
        notes: 'Vibrant pastel-striped V-neck knit tucked into cuffed sky-blue ankle jeans.',
        refBoard: 'Board 5 · Vibrant Women',
      },
      {
        id: 'mom-work-shirt',
        label: 'Bright Teal Work Polo & ID Badge',
        dayTag: 'Wednesday · Principal Office Rush',
        palette: ['#1CB5B8', '#354864', '#FFFFFF', '#FFD84D'],
        notes: 'Matches script: "still wearing her work shirt" with bright clipped ID badge.',
        refBoard: 'Script Cue',
      },
    ],
  },
  {
    id: 'dad',
    name: 'Dad',
    role: 'Long-Haul Truck Driver (Adult)',
    ageGroup: 'adult-man',
    heightScale: 1.13,
    heightLabel: '5′11″ · 1.13× taller',
    accent: '#F5BC38',
    refImages: ['/assets/aistudio/2631059_1798631524565926_37e660e3.jpg'],
    summary:
      'Redrawn from your new reference photo: handsome short swept brown hair, warm hazel-green eyes, soft groomed stubble, open crimson-plaid flannel over heather-gray tee & thick black outlines.',
    outfits: [
      {
        id: 'dad-mustard',
        label: 'Bright Mustard Tee & Blue Jeans',
        dayTag: 'June · First Sunday Call',
        palette: ['#F5BC38', '#4A7CB8', '#7C4F32'],
        notes: 'Warm golden-mustard summer tee with crisp denim.',
        refBoard: 'Vibrant Cab Palette',
      },
      {
        id: 'dad-emerald-hoodie',
        label: 'Emerald Hoodie & Slate Joggers',
        dayTag: 'Friday · Movie Night Video Call',
        palette: ['#2AA876', '#454E60', '#FFFFFF'],
        notes: 'Bright emerald cab hoodie with crisp white drawstrings.',
        refBoard: 'Vibrant Cab Palette',
      },
      {
        id: 'dad-cobalt-henley',
        label: 'Cobalt Henley & Warm Khakis',
        dayTag: 'Sunday · Post-Block Check-In',
        palette: ['#3672D8', '#D6B484', '#7A4C2E'],
        notes: 'Bold cobalt button henley for highway gas-station calls.',
        refBoard: 'Vibrant Cab Palette',
      },
      {
        id: 'dad-red-flannel',
        label: 'Crimson Plaid Flannel & Work Boots',
        dayTag: 'Wednesday Night · Turning Around',
        palette: ['#DF3644', '#365578', '#FFE484'],
        notes: 'Iconic bright red tartan flannel for the late-night drive home.',
        refBoard: 'Vibrant Cab Palette',
      },
    ],
  },
  {
    id: 'mrGrant',
    name: 'Mr. Grant',
    role: 'School Principal (Adult)',
    ageGroup: 'adult-man',
    heightScale: 1.12,
    heightLabel: '5′10.5″ · 1.12× taller',
    accent: '#2C4475',
    refImages: ['/assets/aistudio/750815293_1798631532219234_299f3b61.jpg'],
    summary:
      'Warm brown skin, salt-and-pepper hair, mustache & round tortoiseshell glasses. Crisp sky-blue shirt, navy sweater vest & punchy burgundy tie.',
    outfits: [
      {
        id: 'grant-default',
        label: 'Sky Shirt, Navy Vest & Burgundy Tie',
        dayTag: 'Wednesday · Principal Office & 911 Call',
        palette: ['#2C4475', '#9AD0FF', '#C83254', '#D8BA8B'],
        notes: 'Crisp high-contrast authority look against mahogany office wood.',
        refBoard: 'Core Cast',
      },
    ],
  },
  {
    id: 'officer',
    name: 'Officer Rivera',
    role: 'Police Officer (Adult)',
    ageGroup: 'adult-woman',
    heightScale: 1.11,
    heightLabel: '5′8.5″ · 1.11× taller',
    accent: '#28406E',
    refImages: ['/assets/aistudio/649280018_1798631535567790_5d9961a0.jpg'],
    summary:
      'Sleek low bun & calm steady stance. Sharp royal-navy duty uniform with gleaming silver badge, gold collar pins & black utility belt.',
    outfits: [
      {
        id: 'officer-default',
        label: 'Navy Duty Uniform & Silver Badge',
        dayTag: 'Cedar Rd Drive-Through · Dusk School Return',
        palette: ['#28406E', '#1F242E', '#E2E8F0', '#F2C94C'],
        notes: 'Clean instantly readable uniform silhouette at dusk.',
        refBoard: 'Core Cast',
      },
    ],
  },
  {
    id: 'realLaura',
    name: 'Real Laura Cole',
    role: 'Retired Substitute Teacher (60)',
    ageGroup: 'adult-woman',
    heightScale: 1.08,
    heightLabel: '5′7″ · 1.08× taller',
    accent: '#B288E8',
    refImages: [REFERENCE_BOARDS[4].src, '/assets/aistudio/922463148_1798631541017181_9c113152.jpg'],
    summary:
      'Silver-gray bob, dark glasses & white pearl earrings. Styled in a joyful vibrant lavender cardigan with bright teal scarf for the portal mismatch card.',
    outfits: [
      {
        id: 'laura-default',
        label: 'Lavender Cardigan & Teal Scarf',
        dayTag: 'Portal Photo · Identity Mismatch Card',
        palette: ['#B288E8', '#FFFFFF', '#38B2AC', '#5A6478'],
        notes: 'Retired in Arizona — bright warm contrast against the office screen.',
        refBoard: 'Board 5 · Vibrant Women',
      },
    ],
  },
  {
    id: 'torisMom',
    name: 'Tori’s Mom',
    role: 'Tori’s Mother (Adult)',
    ageGroup: 'adult-woman',
    heightScale: 1.08,
    heightLabel: '5′7″ · 1.08× taller',
    accent: '#D97B6C',
    tier: 'supporting',
    refImages: [],
    summary:
      'Warm chestnut shoulder-length hair swept back with a tortoiseshell clip, soft terracotta wrap cardigan over cream blouse & dark denim. Arrives at dusk after the police return Tori.',
    outfits: [
      {
        id: 'torismom-default',
        label: 'Terracotta Cardigan & Cream Blouse',
        dayTag: 'Dusk Return · Picking Up Tori',
        palette: ['#D97B6C', '#FFF7EE', '#3F526D', '#5D4037'],
        notes: 'Soft warm motherly silhouette echoing Tori’s chestnut coloring.',
        refBoard: 'Script Cast · Added',
      },
    ],
  },
  {
    id: 'secretary',
    name: 'School Secretary',
    role: 'Front Office Staff (Adult)',
    ageGroup: 'adult-woman',
    heightScale: 1.07,
    heightLabel: '5′6.5″ · 1.07× taller',
    accent: '#5B7FA6',
    tier: 'supporting',
    refImages: [],
    summary:
      'Neat dark espresso bob with pearl hair pin, soft slate-blue cardigan over white collared shirt, gold lanyard & office badge. Called on by Mr. Grant to phone both parents.',
    outfits: [
      {
        id: 'secretary-default',
        label: 'Slate Cardigan, Collar Shirt & Lanyard',
        dayTag: 'Wednesday · Principal Office Rush',
        palette: ['#5B7FA6', '#FFFFFF', '#3E4658', '#E9C46A'],
        notes: 'Clean office silhouette with clear lanyard badge.',
        refBoard: 'Script Cast · Added',
      },
    ],
  },
  {
    id: 'rosie',
    name: 'Rosie Brooks',
    role: 'Ms. Cole’s Estranged Daughter (Photo)',
    ageGroup: 'teen',
    heightScale: 0.98,
    heightLabel: '5′2″ · 0.98× (photo cameo)',
    accent: '#E07A5F',
    tier: 'supporting',
    refImages: [],
    summary:
      'Auburn ponytail with soft side bangs and warm amber freckles (echoing Jenna Brooks / Ms. Cole). Appears in the Identity File Card & backstory reference.',
    outfits: [
      {
        id: 'rosie-default',
        label: 'Sage Knit Sweater & Denim Skirt',
        dayTag: 'File Card · Two Years Prior Photo',
        palette: ['#84A98C', '#52796F', '#5E7DA0', '#B54B35'],
        notes: 'Soft nostalgic palette so the photo reads distinctly from present day.',
        refBoard: 'Script Cast · Added',
      },
    ],
  },
  {
    id: 'npcStudentA',
    name: 'Student NPC (Maya)',
    role: 'Background Crowd NPC (Art Class / Hall)',
    ageGroup: 'teen',
    heightScale: 0.99,
    heightLabel: '5′2.5″ · 0.99×',
    accent: '#8D99AE',
    tier: 'npc',
    refImages: [],
    summary:
      'Same rounded cute proportions as hero teens, styled in muted dusty-mauve sweater & slate trousers with thinner softer outlines and solid dot eyes (no sclera, lashes, or blush).',
    outfits: [
      {
        id: 'npc-a-default',
        label: 'Muted Mauve Sweater & Slate Pants',
        dayTag: 'Crowd · Classroom & Hallway',
        palette: ['#B8A5AC', '#8C929E', '#A89A96'],
        notes: 'Desaturated so hero characters (Momo, Tori, Ms. Cole) pop immediately.',
        refBoard: 'Background NPC Rule',
      },
    ],
  },
  {
    id: 'npcStudentB',
    name: 'Student NPC (Noah)',
    role: 'Background Crowd NPC (Art Class / Hall)',
    ageGroup: 'teen',
    heightScale: 1.04,
    heightLabel: '5′5″ · 1.04×',
    accent: '#7D9186',
    tier: 'npc',
    refImages: [],
    summary:
      'Rounded cute proportions with muted sage hoodie & stone chinos, thinner softer brown-gray outlines, and simple solid dot eyes (no sclera, lashes, or blush).',
    outfits: [
      {
        id: 'npc-b-default',
        label: 'Muted Sage Hoodie & Stone Chinos',
        dayTag: 'Crowd · Classroom & Parking Lot',
        palette: ['#8FA398', '#B5B0A4', '#8A8682'],
        notes: 'Quiet neutral hue designed to recede naturally behind hero action.',
        refBoard: 'Background NPC Rule',
      },
    ],
  },
  {
    id: 'npcStudentC',
    name: 'Student NPC (Chloe)',
    role: 'Background Crowd NPC (Art Class / Library)',
    ageGroup: 'teen',
    heightScale: 0.97,
    heightLabel: '5′1.5″ · 0.97×',
    accent: '#8E9AAF',
    tier: 'npc',
    refImages: [],
    summary:
      'Rounded cute proportions with muted powder-blue cardigan & oatmeal skirt, thinner softer outlines, and simple solid dot eyes (no sclera, lashes, or blush).',
    outfits: [
      {
        id: 'npc-c-default',
        label: 'Muted Powder Cardigan & Oatmeal Skirt',
        dayTag: 'Crowd · Classroom & Library',
        palette: ['#9AAABB', '#C8C0B4', '#94908E'],
        notes: 'Low-contrast crowd palette keeping focus sharply on speaking leads.',
        refBoard: 'Background NPC Rule',
      },
    ],
  },
];

export const CAST_BY_ID: Record<CastId, CastMeta> = Object.fromEntries(
  CAST_LIST.map((c) => [c.id, c])
) as Record<CastId, CastMeta>;

export interface EnvironmentMeta {
  id: string;
  num: string;
  title: string;
  timeOfDay: string;
  locationType: 'Exterior' | 'Interior' | 'Graphic Insert';
  storyBeat: string;
  assignedOutfits: string;
  props: string[];
  lighting: string;
}

export const ENVIRONMENTS: EnvironmentMeta[] = [
  {
    id: 'env-parking-lot-afternoon',
    num: '01',
    title: 'School Staff Parking Lot',
    timeOfDay: 'Afternoon',
    locationType: 'Exterior',
    storyBeat: 'Cold open & climax confrontation beside Ms. Cole’s sedan.',
    assignedOutfits: 'Momo: Strawberry Hoodie · Tori: Sunshine Yellow Tee · Ms. Cole: Rainbow Cardigan & Green Flats',
    props: ['Perspective brick HIGH SCHOOL wing', 'Yellow school bus', 'Staff cars & SUVs', 'Open chain-link gate', 'STAFF PARKING ONLY sign'],
    lighting: 'Crisp blue sky with bold black outlines matching your parking lot reference.',
  },
  {
    id: 'env-parking-lot-dusk',
    num: '02',
    title: 'School Curb & Lot (Police Return)',
    timeOfDay: 'Dusk',
    locationType: 'Exterior',
    storyBeat: 'Just before dark — Tori steps out of the police cruiser.',
    assignedOutfits: 'Momo: Strawberry Hoodie · Tori: Sunshine Yellow Tee · Officer: Duty Uniform',
    props: ['Cruiser w/ roof lightbar', 'School entry lamps', 'Warm window glow', 'Same lot continuity'],
    lighting: 'Amber-to-indigo sunset gradient with subtle blue/red cruiser glint.',
  },
  {
    id: 'env-art-classroom-day',
    num: '03',
    title: 'Art Classroom (Room 108)',
    timeOfDay: 'Midday',
    locationType: 'Interior',
    storyBeat: 'New teacher arrives, sour candy jar, clay bowl & glaze scene.',
    assignedOutfits: 'Momo: Bow Top & Hot-Pink Pleats · Tori: Red Tartan · Ms. Cole: Coral Blouse / Lavender Suit',
    props: ['Daisy meadow easel painting', 'ART ♥ banner & string drawings', 'Color wheel poster', 'Rainbow cubby shelves', 'Paint-packed tables & colorful stools'],
    lighting: 'Bright sunlit cream art room with thick black outlines matching your classroom reference.',
  },
  {
    id: 'env-art-classroom-after',
    num: '04',
    title: 'Art Classroom (Closed Door)',
    timeOfDay: 'Late Afternoon',
    locationType: 'Interior',
    storyBeat: 'Three weeks prior & Wednesday secret backpack recording.',
    assignedOutfits: 'Momo: Lilac Plaid / Strawberry · Ms. Cole: Lavender Suit / Rainbow & Green Flats',
    props: ['Closed door & silver latch', 'Teacher desk edge', 'Slanted window blinds', 'Tucked backpack'],
    lighting: 'Low golden slanted beams, long floor shadows, tense quiet contrast.',
  },
  {
    id: 'env-bedroom-desk-summer',
    num: '05',
    title: 'Momo’s Bedroom Desk',
    timeOfDay: 'Summer Afternoon',
    locationType: 'Interior',
    storyBeat: 'Joining the online art group, horse sketch, Birdie chats.',
    assignedOutfits: 'Momo: Sky Pinafore / Butter Yellow Dress / Pink Striped Hoodie',
    props: ['Open laptop & sketchbook', 'Corkboard w/ horse drawing', 'Pencil cup', 'Window w/ leafy green trees'],
    lighting: 'Your exact 6 Calm Tricks lavender bedroom with rainbow rug, corkboard & fairy lights.',
  },
  {
    id: 'env-bedroom-night',
    num: '06',
    title: 'Momo’s Bedroom (Late Call)',
    timeOfDay: 'Night',
    locationType: 'Interior',
    storyBeat: 'Dad calls off-schedule; Momo admits "No, Dad. I’m not."',
    assignedOutfits: 'Momo: Sweet Bear Pink PJs / Pink Plaid Cami',
    props: ['Same lavender bedroom as daytime', 'Starry window & crescent moon', 'Glowing floor lamp & fairy lights', 'Glowing phone on bed'],
    lighting: 'Identical daytime bedroom layout re-lit for night with cool moonlight & warm lamp glow.',
  },
  {
    id: 'env-kitchen-night',
    num: '07',
    title: 'Momo’s Kitchen (Over the Sink)',
    timeOfDay: 'Late Night',
    locationType: 'Interior',
    storyBeat: 'Double shifts — Momo eats cereal alone over the sink.',
    assignedOutfits: 'Momo: Pink Heart Bunny-Slipper PJs',
    props: ['Mint & blush shaker cabinets', 'Retro pink fridge w/ magnets', 'Pink gingham curtains & sink', 'Mint toaster, pastel clock & striped runner rug'],
    lighting: 'Cozy night lighting over your exact pastel mint-and-pink kitchen reference.',
  },
  {
    id: 'env-kitchen-friday',
    num: '08',
    title: 'Kitchen Table (Movie Night)',
    timeOfDay: 'Friday Evening',
    locationType: 'Interior',
    storyBeat: 'Mom brings noodles home; Dad joins via video call.',
    assignedOutfits: 'Momo: Red Plaid Pants · Mom: Cream & Floral Pants · Dad (screen): Emerald Hoodie',
    props: ['Same mint & pink kitchen', 'Two warm noodle bowls & chopsticks', 'Retro pink fridge w/ magnets', 'Striped runner rug & trailing ivy'],
    lighting: 'Warm golden evening dining light matching your pastel kitchen reference.',
  },
  {
    id: 'env-truck-cab-sunset',
    num: '09',
    title: 'Dad’s Semi-Truck Cab',
    timeOfDay: 'Sunset / Highway',
    locationType: 'Interior',
    storyBeat: 'Sunday gas station check-ins & "I’m turning around."',
    assignedOutfits: 'Dad: Bright Mustard Tee / Cobalt Henley / Crimson Flannel',
    props: ['Wide highway windshield', 'Gas station canopy glow', 'Steering wheel & gauges', 'Dashboard phone mount', 'Sleeper curtain'],
    lighting: 'Rich highway amber dusk across vinyl dash and chrome wheel.',
  },
  {
    id: 'env-tori-bedroom-floor',
    num: '10',
    title: 'Tori’s Bedroom Floor',
    timeOfDay: 'August Afternoon',
    locationType: 'Interior',
    storyBeat: 'Divorce phone call & Momo showing up quietly with two bags of chips.',
    assignedOutfits: 'Tori: Coral Heart PJs / Berry Dress · Momo: Berry Track Set',
    props: ['Two open chip bags', 'Throw pillows on rug', 'Bed frame & blinds', 'Framed wall art'],
    lighting: 'Soft overcast blue-beige daylight matching a gentle emotional scene.',
  },
  {
    id: 'env-bathroom-floor',
    num: '11',
    title: 'Momo’s Home Bathroom',
    timeOfDay: 'Night',
    locationType: 'Interior',
    storyBeat: 'Blocking Birdie & sitting on floor with tap running during Dad’s call.',
    assignedOutfits: 'Momo: Bunny PJs / Star Striped Sleeves',
    props: ['Subway ceramic tile', 'Porcelain tub/sink & tap', 'Vanity mirror', 'Bath mat & folded towels'],
    lighting: 'Cool muted night blue with soft mirror bounce.',
  },
  {
    id: 'env-library-saturday',
    num: '12',
    title: 'Public Library Reading Table',
    timeOfDay: 'Saturday 2 PM',
    locationType: 'Interior',
    storyBeat: 'Forced "Art Club" Saturdays with Ms. Cole.',
    assignedOutfits: 'Momo: Teal Plaid Pinafore / Floral Jeans · Ms. Cole: Colorblock Dress',
    props: ['Tall oak bookshelves', 'Brass green-shaded lamps', 'Arched daylight windows', 'Hardcover stacks & book cart'],
    lighting: 'Structured daylight through arched mullions with warm desk lamp pools.',
  },
  {
    id: 'env-front-steps-day',
    num: '13',
    title: 'Momo’s Front Steps & Porch',
    timeOfDay: 'Saturday Afternoon',
    locationType: 'Exterior',
    storyBeat: 'Tori confrontation w/ nail polish & joyful final chips return.',
    assignedOutfits: 'Tori: Pink "07" Jersey / Lemon Ruffle Set · Momo: Floral Jeans / Pink Ribbon Bow Mini',
    props: ['Yellow clapboard & blue siding', 'Oak glass door w/ green daisy wreath', 'Welcome mat & wood rails', 'Flower beds & cobblestone path'],
    lighting: 'Clear cheerful daylight with bold black outlines matching your porch reference.',
  },
  {
    id: 'env-school-bathroom-stalls',
    num: '14',
    title: 'School Bathroom Stalls',
    timeOfDay: 'Afternoon',
    locationType: 'Interior',
    storyBeat: 'Playing back the tablet recording — green flats stop outside the door.',
    assignedOutfits: 'Momo: Strawberry Hoodie · Ms. Cole (under door): Green Flats',
    props: ['Metal stall partitions w/ floor gap', 'Silver slide latch', 'Tile floor grout grid', 'Bank of sinks & mirror'],
    lighting: 'Cool flat overhead institutional lighting for thriller suspense.',
  },
  {
    id: 'env-principals-office',
    num: '15',
    title: 'Principal Mr. Grant’s Office',
    timeOfDay: 'Afternoon',
    locationType: 'Interior',
    storyBeat: 'Sandwich put down, portal identity mismatch & phone map tracking.',
    assignedOutfits: 'Mr. Grant: Navy Vest · Momo: Strawberry Hoodie · Mom: Bright Teal Work Polo',
    props: ['Angled desk w/ paper stacks & nameplate', 'Tall binder bookcase & trophies', 'Filing cabinets & corkboard', 'Readable PRINCIPAL glass door & blue chair'],
    lighting: 'Crisp cream-and-slate office light matching your principal office reference.',
  },
  {
    id: 'env-car-interior-moving',
    num: '16',
    title: 'Inside Ms. Cole’s Sedan',
    timeOfDay: 'Late Afternoon',
    locationType: 'Interior',
    storyBeat: 'Passing Maple St., doors relocked, "Can we get fries?"',
    assignedOutfits: 'Tori: Sunshine Yellow Tee · Ms. Cole: Rainbow Cardigan',
    props: ['Rearview mirror & lock button', 'Car radio dial', 'Tissue box', 'Passing MAPLE ST sign outside'],
    lighting: 'Claustrophobic shaded cabin interior with bright scrolling window.',
  },
  {
    id: 'env-drivethrough-dusk',
    num: '17',
    title: 'Cedar Road Drive-Through',
    timeOfDay: 'Dusk',
    locationType: 'Exterior',
    storyBeat: 'Purple dot stops — two police cruisers box the car in quietly.',
    assignedOutfits: 'Tori: Sunshine Yellow Tee · Ms. Cole: Rainbow Cardigan · Officer: Uniform',
    props: ['Glowing menu board', 'Awning & yellow bollards', 'Asphalt lane', 'Two unmarked-angle cruisers'],
    lighting: 'Deep sunset horizon, warm awning downlight, crisp subtle police glow.',
  },
  {
    id: 'env-sketchbook-inserts',
    num: '18',
    title: 'Key Story Inserts & Identity Board',
    timeOfDay: 'Graphic Board',
    locationType: 'Graphic Insert',
    storyBeat: 'Birdie avatar, Two Foxes umbrella art, lock screen, file card & Girl Guide note.',
    assignedOutfits: 'Matches Real Laura Cole portal portrait & Momo’s art style',
    props: ['Cartoon bird in glasses avatar', 'Two foxes under umbrella', 'Identity Mismatch file card', 'Girl Guide sticky note'],
    lighting: 'Clean crisp editorial studio board presentation.',
  },
];
