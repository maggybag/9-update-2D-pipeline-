// Full Section 1 Timeline — "The New Teacher Is Actually My Online Stalker" (127.52s / 2m 07.5s)
// Exact measured durations from all 3 uploaded real WAV files on disk:
// - Clip 1 (0.00–42.25s): Ms_Cole_audio_1_1caf8d88.wav (42.250s)
// - Clip 2 (42.25–107.01s): Ms_Cole_audio_2_d6e9abab.wav (64.760s)
// - Clip 3 (107.01–127.52s): Ms_Cole_audio_3_5c09fa8e.wav (20.510s)

export const SLICE_W = 1280;
export const SLICE_H = 720;
export const CLIP1_URL = '/assets/aistudio/Ms_Cole_audio_1_1caf8d88.wav';
export const CLIP2_URL = '/assets/aistudio/Ms_Cole_audio_2_d6e9abab.wav';
export const CLIP3_URL = '/assets/aistudio/Ms_Cole_audio_3_5c09fa8e.wav';
export const DEFAULT_VO_URL = CLIP1_URL;
export const DEFAULT_VO_LABEL = 'Ms Cole audio 1.wav';

export const C2 = 42.25; // Clip 2 global start
export const C3 = 107.01; // Clip 3 global start
export const SLICE_DURATION = 127.52;

export const SCHOOL_NAME = 'MAPLEWOOD HIGH';

export interface SectionClipMeta {
  index: 0 | 1 | 2;
  id: string;
  label: string;
  shortLabel: string;
  start: number;
  end: number;
  duration: number;
  dayTag: string;
  defaultUrl: string | null;
}

export const SECTION1_CLIPS: ReadonlyArray<SectionClipMeta> = [
  {
    index: 0,
    id: 'clip1',
    label: 'Ms Cole audio 1.wav',
    shortLabel: 'Clip 1',
    start: 0.0,
    end: C2,
    duration: 42.25,
    dayTag: 'WED + 3 WKS AGO',
    defaultUrl: CLIP1_URL,
  },
  {
    index: 1,
    id: 'clip2',
    label: 'Ms Cole audio 2.wav',
    shortLabel: 'Clip 2',
    start: C2,
    end: C3,
    duration: 64.76,
    dayTag: 'LAST JUNE',
    defaultUrl: CLIP2_URL,
  },
  {
    index: 2,
    id: 'clip3',
    label: 'Ms Cole audio 3.wav',
    shortLabel: 'Clip 3',
    start: C3,
    end: SLICE_DURATION,
    duration: 20.51,
    dayTag: 'AUGUST CALL',
    defaultUrl: CLIP3_URL,
  },
];

// Rulebook Section 11 pure silence drop window (1.76s, within 0.8-1.8s rule)
export const SILENCE_DROP_START = 6.14;
export const SILENCE_DROP_END = 7.9;

export type ShotId =
  | 's1-lot-spotlight'
  | 's2-cole-nameplate'
  | 's3-classroom-loved'
  | 's4-cole-desat-x'
  | 's5-fake-id-stamp'
  | 's6-birdie-chat'
  | 's7-nz-profile-map'
  | 's8a-tori-walk'
  | 's8b-door-handle'
  | 's9-momo-10sec'
  // Clip 1 cont. (3 weeks ago flashback)
  | 's10-3wks-stay'
  | 's11-door-shut-desk'
  | 's12-math-test-line'
  | 's13-momo-freeze'
  | 's14-nz-reveal'
  // Clip 2 (Last June summer flashback)
  | 's15-june-backup'
  | 's16-horse-drawing'
  | 's17-birdie-comment'
  | 's18-art-lessons'
  | 's19-blue-shadows'
  | 's20-cereal-sink'
  | 's21-dad-and-birdie'
  | 's22-two-foxes'
  // Clip 3 (August split-screen call)
  | 's23-aug-call-open'
  | 's24-divorce-secret'
  | 's25-two-christmases'
  | 's26-hang-up';

export interface ShotDef {
  id: ShotId;
  index: number;
  clipIndex: 0 | 1 | 2;
  dayTag: string;
  label: string;
  start: number;
  end: number;
  transition: 'hard' | 'flash';
  musicMood: 'setup' | 'silence' | 'suspense' | 'flashback' | 'quiet';
}

export const SHOTS: ShotDef[] = [
  // ── Clip 1: Present Day (Wednesday Afternoon) Opening Hook (0.00–21.50s) ──
  { id: 's1-lot-spotlight', index: 1, clipIndex: 0, dayTag: 'WED · PRESENT', label: 'Lot Spotlight', start: 0.0, end: 2.9, transition: 'hard', musicMood: 'setup' },
  { id: 's2-cole-nameplate', index: 2, clipIndex: 0, dayTag: 'WED · PRESENT', label: 'Ms. Cole OTS', start: 2.9, end: 4.82, transition: 'hard', musicMood: 'setup' },
  { id: 's3-classroom-loved', index: 3, clipIndex: 0, dayTag: 'WED · PRESENT', label: 'Art Class', start: 4.82, end: 6.14, transition: 'hard', musicMood: 'setup' },
  { id: 's4-cole-desat-x', index: 4, clipIndex: 0, dayTag: 'WED · PRESENT', label: 'Not Ms. Cole', start: 6.14, end: 8.44, transition: 'hard', musicMood: 'silence' },
  { id: 's5-fake-id-stamp', index: 5, clipIndex: 0, dayTag: 'WED · PRESENT', label: 'FAKE ID Stamp', start: 8.44, end: 10.56, transition: 'hard', musicMood: 'suspense' },
  { id: 's6-birdie-chat', index: 6, clipIndex: 0, dayTag: 'WED · PRESENT', label: 'Birdie Chat', start: 10.56, end: 12.6, transition: 'flash', musicMood: 'suspense' },
  { id: 's7-nz-profile-map', index: 7, clipIndex: 0, dayTag: 'WED · PRESENT', label: 'New Zealand', start: 12.6, end: 15.48, transition: 'hard', musicMood: 'suspense' },
  { id: 's8a-tori-walk', index: 8, clipIndex: 0, dayTag: 'WED · PRESENT', label: 'Tori Walk-Up', start: 15.48, end: 17.3, transition: 'hard', musicMood: 'suspense' },
  { id: 's8b-door-handle', index: 9, clipIndex: 0, dayTag: 'WED · PRESENT', label: 'Door Handle', start: 17.3, end: 18.96, transition: 'hard', musicMood: 'suspense' },
  { id: 's9-momo-10sec', index: 10, clipIndex: 0, dayTag: 'WED · PRESENT', label: '10 Seconds', start: 18.96, end: 21.55, transition: 'hard', musicMood: 'suspense' },

  // ── Clip 1 cont.: Flashback 3 Weeks Ago (21.55–42.25s) ──
  { id: 's10-3wks-stay', index: 11, clipIndex: 0, dayTag: '3 WEEKS AGO', label: 'Stay After Class', start: 21.55, end: 25.25, transition: 'flash', musicMood: 'flashback' },
  { id: 's11-door-shut-desk', index: 12, clipIndex: 0, dayTag: '3 WEEKS AGO', label: 'Lock Door & Desk', start: 25.25, end: 29.0, transition: 'hard', musicMood: 'suspense' },
  { id: 's12-math-test-line', index: 13, clipIndex: 0, dayTag: '3 WEEKS AGO', label: 'Math Test OTS', start: 29.0, end: 32.35, transition: 'hard', musicMood: 'suspense' },
  { id: 's13-momo-freeze', index: 14, clipIndex: 0, dayTag: '3 WEEKS AGO', label: 'Stopped Breathing', start: 32.35, end: 36.85, transition: 'hard', musicMood: 'suspense' },
  { id: 's14-nz-reveal', index: 15, clipIndex: 0, dayTag: '3 WEEKS AGO', label: 'NZ vs Right Here', start: 36.85, end: C2, transition: 'hard', musicMood: 'suspense' },

  // ── Clip 2: Flashback Last June / Summer (42.25–107.01s) ──
  { id: 's15-june-backup', index: 16, clipIndex: 1, dayTag: 'LAST JUNE', label: 'June Art Group', start: C2, end: C2 + 8.2, transition: 'flash', musicMood: 'flashback' },
  { id: 's16-horse-drawing', index: 17, clipIndex: 1, dayTag: 'LAST JUNE', label: 'Couch Horse', start: C2 + 8.2, end: C2 + 12.6, transition: 'hard', musicMood: 'flashback' },
  { id: 's17-birdie-comment', index: 18, clipIndex: 1, dayTag: 'LAST JUNE', label: 'Birdie Profile', start: C2 + 12.6, end: C2 + 23.9, transition: 'hard', musicMood: 'flashback' },
  { id: 's18-art-lessons', index: 19, clipIndex: 1, dayTag: 'LAST JUNE', label: 'Art Lessons', start: C2 + 23.9, end: C2 + 30.8, transition: 'hard', musicMood: 'flashback' },
  { id: 's19-blue-shadows', index: 20, clipIndex: 1, dayTag: 'LAST JUNE', label: 'Blue Shadows', start: C2 + 30.8, end: C2 + 35.8, transition: 'hard', musicMood: 'flashback' },
  { id: 's20-cereal-sink', index: 21, clipIndex: 1, dayTag: 'SUMMER NIGHTS', label: 'Truck · Shifts · Sink', start: C2 + 35.8, end: C2 + 43.3, transition: 'hard', musicMood: 'quiet' },
  { id: 's21-dad-and-birdie', index: 22, clipIndex: 1, dayTag: 'SUMMER NIGHTS', label: 'Dad & Little Fox', start: C2 + 43.3, end: C2 + 55.6, transition: 'hard', musicMood: 'quiet' },
  { id: 's22-two-foxes', index: 23, clipIndex: 1, dayTag: 'SUMMER NIGHTS', label: 'Two Foxes Gift', start: C2 + 55.6, end: C3, transition: 'hard', musicMood: 'flashback' },

  // ── Clip 3: Flashback August Call (107.01–127.52s) ──
  { id: 's23-aug-call-open', index: 24, clipIndex: 2, dayTag: 'AUGUST · CALL', label: 'August Call', start: C3, end: C3 + 4.85, transition: 'flash', musicMood: 'quiet' },
  { id: 's24-divorce-secret', index: 25, clipIndex: 2, dayTag: 'AUGUST · CALL', label: 'Tori Secret', start: C3 + 4.85, end: C3 + 10.5, transition: 'hard', musicMood: 'quiet' },
  { id: 's25-two-christmases', index: 26, clipIndex: 2, dayTag: 'AUGUST · CALL', label: 'Two Christmases', start: C3 + 10.5, end: C3 + 19.4, transition: 'hard', musicMood: 'quiet' },
  { id: 's26-hang-up', index: 27, clipIndex: 2, dayTag: 'AUGUST · CALL', label: 'Hung Up', start: C3 + 19.4, end: SLICE_DURATION, transition: 'hard', musicMood: 'suspense' },
];

export interface CaptionWord {
  text: string;
  start: number;
  end: number;
  accent?: 'gold' | 'pink' | 'cyan';
}

export interface CaptionChunk {
  start: number;
  end: number;
  words: CaptionWord[];
}

function buildWords(
  start: number,
  end: number,
  tokens: string[],
  accents: Record<string, 'pink' | 'cyan'> = {}
): CaptionChunk {
  const weights = tokens.map((t) =>
    Math.max(1.8, t.replace(/[^a-zA-Z0-9]/g, '').length * 0.72 + (/[.,!?—]/.test(t) ? 1.1 : 0))
  );
  const totalW = weights.reduce((a, b) => a + b, 0);
  let cur = start;
  const words: CaptionWord[] = tokens.map((text, i) => {
    const dur = ((end - start) * weights[i]) / totalW;
    const wStart = cur;
    cur += dur;
    const clean = text.toLowerCase().replace(/[^a-z0-9]/g, '');
    return {
      text,
      start: wStart,
      end: cur,
      accent: accents[clean] ?? 'gold',
    };
  });
  return { start, end, words };
}

function buildWordsLead(
  start: number,
  end: number,
  tokens: string[],
  accents: Record<string, 'pink' | 'cyan'> = {}
): CaptionChunk {
  const lead = -0.04;
  return buildWords(Math.max(0, start + lead), Math.max(0.05, end + lead), tokens, accents);
}

export const CAPTION_CHUNKS: CaptionChunk[] = [
  // ── Clip 1 Opening Hook (0.00–20.70s, measured WAV!) ──
  buildWordsLead(0.02, 1.18, ['See', 'the', 'woman', 'standing', 'by']),
  buildWordsLead(1.18, 2.44, ['that', 'car', 'with', 'my', 'best', 'friend?'], {
    woman: 'pink',
    friend: 'cyan',
  }),
  buildWordsLead(2.95, 3.58, ['That’s', 'Ms.', 'Cole—']),
  buildWordsLead(3.9, 4.7, ['our', 'new', 'art', 'teacher.']),
  buildWordsLead(4.82, 5.62, ['Everybody', 'loves', 'her.']),
  buildWordsLead(6.2, 6.68, ['Except,']),
  buildWordsLead(7.1, 8.22, ['she’s', 'not', 'Ms.', 'Cole.'], { not: 'pink' }),
  buildWordsLead(8.5, 9.86, ['And', 'she’s', 'not', 'even', 'a', 'real', 'teacher.'], {
    not: 'pink',
    real: 'cyan',
  }),
  buildWordsLead(10.6, 11.27, ['She’s', 'Birdie,'], { birdie: 'cyan' }),
  buildWordsLead(11.7, 12.66, ['a', 'stranger', 'who', 'told', 'me']),
  buildWordsLead(12.66, 13.78, ['she', 'was', 'a', '20-year-old', 'girl'], { '20yearold': 'cyan' }),
  buildWordsLead(13.78, 14.74, ['living', 'in', 'New', 'Zealand.'], { zealand: 'cyan' }),
  buildWordsLead(15.5, 16.36, ['And', 'right', 'now,']),
  buildWordsLead(16.75, 17.75, ['my', 'best', 'friend', 'Tori', 'is']),
  buildWordsLead(17.75, 18.96, ['reaching', 'for', 'her', 'car', 'door']),
  buildWordsLead(18.96, 19.56, ['and', 'I', 'have', 'about']),
  buildWordsLead(19.56, 20.72, ['ten', 'seconds', 'to', 'stop', 'her.'], {
    ten: 'pink',
    stop: 'pink',
  }),

  // ── Clip 1 cont. — 3 Weeks Ago Flashback (22.05–42.25s, measured WAV!) ──
  buildWordsLead(22.05, 22.75, ['Three', 'weeks', 'ago,']),
  buildWordsLead(23.15, 24.65, ['Ms.', 'Cole', 'asked', 'me', 'to', 'stay', 'after', 'class.']),
  buildWordsLead(25.45, 26.2, ['She', 'shut', 'the', 'door,']),
  buildWordsLead(26.6, 27.6, ['sat', 'on', 'the', 'edge', 'of', 'her', 'desk,']),
  buildWordsLead(27.85, 28.25, ['and', 'smiled.']),
  buildWordsLead(29.2, 30.65, ['“Does', 'your', 'mom', 'know', 'you'], { mom: 'cyan' }),
  buildWordsLead(30.65, 31.78, ['signed', 'her', 'name', 'on', 'your', 'math', 'test?”'], {
    math: 'pink',
    test: 'pink',
  }),
  buildWordsLead(32.55, 33.35, ['I', 'stopped', 'breathing.'], { stopped: 'pink' }),
  buildWordsLead(33.85, 35.15, ['I', 'have', 'told', 'exactly', 'one']),
  buildWordsLead(35.15, 36.45, ['person', 'on', 'this', 'planet', 'about', 'that.'], { one: 'cyan' }),
  buildWordsLead(37.1, 38.2, ['And', 'that', 'person', 'was', 'supposed']),
  buildWordsLead(38.2, 39.2, ['to', 'be', 'in', 'New', 'Zealand.'], { zealand: 'cyan' }),
  buildWordsLead(39.95, 40.45, ['Instead,']),
  buildWordsLead(40.8, 42.25, ['she', 'was', 'standing', 'right', 'in', 'front', 'of', 'me.'], {
    front: 'pink',
  }),

  // ── Clip 2 — Last June Online Art Group (C2 + measured WAV 0.0–64.76s!) ──
  buildWordsLead(C2 + 0.0, C2 + 0.72, ['Okay.', 'Back', 'up.']),
  buildWordsLead(C2 + 1.1, C2 + 3.12, ['Last', 'June,', 'I', 'joined', 'an', 'online', 'art', 'group,'], {
    june: 'cyan',
  }),
  buildWordsLead(C2 + 3.5, C2 + 5.75, ['the', 'kind', 'where', 'you', 'post', 'a', 'drawing']),
  buildWordsLead(C2 + 5.75, C2 + 7.98, ['and', 'strangers', 'are', 'really', 'nice', 'or', 'really', 'honest.']),
  buildWordsLead(C2 + 8.4, C2 + 9.38, ['I', 'posted', 'a', 'horse.']),
  buildWordsLead(C2 + 9.75, C2 + 12.18, ['It', 'looked', 'like', 'a', 'sad', 'couch', 'with', 'legs.'], {
    couch: 'pink',
  }),
  buildWordsLead(C2 + 12.75, C2 + 14.0, ['One', 'person', 'commented,']),
  buildWordsLead(C2 + 14.0, C2 + 16.02, ['“I', 'love', 'him.', 'He’s', 'been', 'through', 'so', 'much.”']),
  buildWordsLead(C2 + 16.65, C2 + 17.52, ['That', 'was', 'Birdie.'], { birdie: 'cyan' }),
  buildWordsLead(C2 + 18.15, C2 + 20.58, ['Her', 'picture', 'was', 'a', 'little', 'cartoon', 'bird', 'in', 'glasses.']),
  buildWordsLead(C2 + 20.85, C2 + 22.1, ['She', 'said', 'she', 'was', 'twenty,']),
  buildWordsLead(C2 + 22.1, C2 + 23.68, ['studying', 'art', 'in', 'New', 'Zealand.'], { zealand: 'cyan' }),
  buildWordsLead(C2 + 24.1, C2 + 25.55, ['She', 'started', 'teaching', 'me', 'things.']),
  buildWordsLead(C2 + 25.55, C2 + 26.6, ['How', 'to', 'shade.']),
  buildWordsLead(C2 + 26.6, C2 + 29.08, ['Hands', 'without', 'looking', 'like', 'sausages.'], {
    sausages: 'pink',
  }),
  buildWordsLead(C2 + 29.35, C2 + 30.42, ['She', 'noticed', 'everything.']),
  buildWordsLead(C2 + 31.0, C2 + 32.55, ['“You', 'used', 'blue', 'in', 'the', 'shadows', 'today.'], {
    blue: 'cyan',
  }),
  buildWordsLead(C2 + 32.55, C2 + 33.92, ['Who', 'taught', 'you', 'that?', 'Oh', 'wait.', 'Me.”']),
  buildWordsLead(C2 + 34.7, C2 + 35.48, ['It', 'was', 'nice.']),
  buildWordsLead(C2 + 35.95, C2 + 38.45, ['My', 'dad', 'drives', 'trucks', 'for', 'weeks', 'at', 'a', 'time,']),
  buildWordsLead(C2 + 38.45, C2 + 40.6, ['so', 'Mom', 'was', 'working', 'double', 'shifts,']),
  buildWordsLead(C2 + 40.6, C2 + 43.02, ['and', 'most', 'nights', 'I', 'ate', 'cereal', 'over', 'the', 'sink.']),
  buildWordsLead(C2 + 43.55, C2 + 45.1, ['Dad', 'called', 'on', 'Sundays', 'from']),
  buildWordsLead(C2 + 45.1, C2 + 46.38, ['some', 'gas', 'station', 'and', 'asked,']),
  buildWordsLead(C2 + 47.15, C2 + 47.82, ['“You', 'good,', 'kiddo?”'], { kiddo: 'cyan' }),
  buildWordsLead(C2 + 48.5, C2 + 49.48, ['And', 'I', 'always', 'said', 'yes.']),
  buildWordsLead(C2 + 49.95, C2 + 51.62, ['But', 'Birdie', 'was', 'there', 'every', 'night.'], {
    birdie: 'cyan',
  }),
  buildWordsLead(C2 + 52.2, C2 + 53.72, ['And', 'every', 'chat', 'ended', 'the', 'same', 'way.']),
  buildWordsLead(C2 + 54.2, C2 + 55.28, ['“Home', 'safe,', 'little', 'fox?”'], { fox: 'pink' }),
  buildWordsLead(C2 + 55.75, C2 + 58.15, ['I', 'sent', 'her', 'a', 'drawing', 'of', 'me', 'and', 'Tori']),
  buildWordsLead(C2 + 58.15, C2 + 60.52, ['as', 'two', 'foxes', 'sharing', 'one', 'umbrella.'], {
    foxes: 'pink',
  }),
  buildWordsLead(C2 + 60.95, C2 + 62.95, ['I', 'never', 'showed', 'anyone,', 'not', 'even', 'Tori.']),
  buildWordsLead(C2 + 62.95, C2 + 64.72, ['It', 'was', 'going', 'to', 'be', 'her', 'birthday', 'present.']),

  // ── Clip 3 — August Split-Screen Phone Call (C3 + measured WAV 0.0–20.51s, exact script!) ──
  buildWordsLead(C3 + 0.0, C3 + 2.0, ['Then', 'in', 'August,', 'Tori', 'called', 'me,'], {
    august: 'cyan',
  }),
  buildWordsLead(C3 + 2.0, C3 + 4.95, ['crying', 'so', 'hard', 'I', 'could', 'barely', 'understand', 'her.']),
  buildWordsLead(C3 + 5.05, C3 + 7.12, ['“My', 'parents', 'are', 'getting', 'divorced.”'], {
    divorced: 'pink',
  }),
  buildWordsLead(C3 + 7.55, C3 + 9.08, ['“You', 'can’t', 'tell', 'anyone.', 'Promise?”'], {
    promise: 'cyan',
  }),
  buildWordsLead(C3 + 9.65, C3 + 10.38, ['“I', 'promise.”']),
  buildWordsLead(C3 + 10.7, C3 + 11.28, ['I', 'meant', 'it.']),
  buildWordsLead(C3 + 11.65, C3 + 13.18, ['But', 'what', 'do', 'you', 'even', 'say', 'to', 'that?']),
  buildWordsLead(C3 + 13.45, C3 + 16.18, ['My', 'parents', 'missed', 'each', 'other', 'so', 'much', 'it', 'was', 'embarrassing.']),
  buildWordsLead(C3 + 16.45, C3 + 17.18, ['So', 'I', 'tried,']),
  buildWordsLead(C3 + 17.6, C3 + 19.18, ['“At', 'least', 'you’ll', 'get', 'two', 'Christmases.”'], {
    christmases: 'pink',
  }),
  buildWordsLead(C3 + 19.65, C3 + 20.5, ['She', 'hung', 'up', 'on', 'me.'], { hung: 'pink' }),
];

export type SfxKind =
  | 'whoosh'
  | 'pop'
  | 'click'
  | 'stamp'
  | 'ping'
  | 'tick'
  | 'latch'
  | 'thump'
  | 'shutter'
  | 'heartbeat'
  | 'slash'
  | 'hangup';

export interface SfxCue {
  id: string;
  time: number;
  kind: SfxKind;
  vol: number; // % of voice (0..1)
}

export const SFX_CUES: SfxCue[] = [
  // Opening hook (0.00–21.55s)
  { id: 's1-open', time: 0.0, kind: 'whoosh', vol: 0.44 },
  { id: 's1-spot', time: 0.36, kind: 'thump', vol: 0.78 },
  { id: 's1-ring', time: 0.4, kind: 'pop', vol: 0.56 },
  { id: 's1-tori', time: 1.72, kind: 'pop', vol: 0.44 },
  { id: 's2-cut', time: 2.86, kind: 'whoosh', vol: 0.44 },
  { id: 's2-badge', time: 3.0, kind: 'pop', vol: 0.58 },
  { id: 's3-cut', time: 4.78, kind: 'whoosh', vol: 0.42 },
  { id: 's3-pop', time: 4.98, kind: 'pop', vol: 0.48 },
  { id: 's4-thump', time: 6.14, kind: 'thump', vol: 0.8 },
  { id: 's4-slash', time: 7.36, kind: 'slash', vol: 0.7 },
  { id: 's4-badge', time: 7.48, kind: 'pop', vol: 0.58 },
  { id: 's5-cut', time: 8.4, kind: 'whoosh', vol: 0.46 },
  { id: 's5-stamp', time: 9.52, kind: 'stamp', vol: 0.96 },
  { id: 's6-whoosh', time: 10.52, kind: 'whoosh', vol: 0.48 },
  { id: 's6-flash', time: 10.56, kind: 'shutter', vol: 0.62 },
  { id: 's6-bub1', time: 10.62, kind: 'ping', vol: 0.48 },
  { id: 's6-bub2', time: 11.01, kind: 'pop', vol: 0.42 },
  { id: 's6-bub3', time: 11.51, kind: 'ping', vol: 0.56 },
  { id: 's7-pop', time: 12.6, kind: 'ping', vol: 0.48 },
  { id: 's7-pin', time: 13.8, kind: 'click', vol: 0.54 },
  { id: 's7-warn', time: 14.5, kind: 'thump', vol: 0.64 },
  { id: 's8a-cut', time: 15.44, kind: 'whoosh', vol: 0.46 },
  { id: 's8b-cut', time: 17.26, kind: 'whoosh', vol: 0.48 },
  { id: 's8b-hb0', time: 17.5, kind: 'heartbeat', vol: 0.52 },
  { id: 's8b-latch', time: 18.65, kind: 'latch', vol: 0.72 },
  { id: 's9-hb1', time: 19.0, kind: 'heartbeat', vol: 0.68 },
  { id: 's9-ck1', time: 19.04, kind: 'tick', vol: 0.52 },
  { id: 's9-hb2', time: 19.95, kind: 'heartbeat', vol: 0.74 },
  { id: 's9-ck2', time: 20.0, kind: 'tick', vol: 0.54 },
  { id: 's9-hb3', time: 20.85, kind: 'heartbeat', vol: 0.8 },
  { id: 's9-ck3', time: 20.92, kind: 'tick', vol: 0.56 },

  // 3 Weeks Ago Room 108 Flashback (21.55–42.25s — snapped to 11 cinematic beats!)
  { id: 'r108-rewind', time: 21.55, kind: 'shutter', vol: 0.56 },
  { id: 'r108-rip1', time: 21.65, kind: 'pop', vol: 0.34 },
  { id: 'r108-rip2', time: 21.92, kind: 'pop', vol: 0.34 },
  { id: 'r108-rip3', time: 22.18, kind: 'pop', vol: 0.36 },
  { id: 'r108-latch', time: 26.22, kind: 'latch', vol: 0.92 },
  { id: 'r108-creak', time: 26.64, kind: 'click', vol: 0.38 },
  { id: 'r108-smirk', time: 28.05, kind: 'ping', vol: 0.58 },
  { id: 'r108-tick1', time: 29.6, kind: 'tick', vol: 0.55 },
  { id: 'r108-tick2', time: 30.1, kind: 'tick', vol: 0.55 },
  { id: 'r108-stamp', time: 31.38, kind: 'stamp', vol: 0.88 },
  { id: 'r108-hb1', time: 34.2, kind: 'heartbeat', vol: 0.72 },
  { id: 'r108-hb2', time: 35.1, kind: 'heartbeat', vol: 0.76 },
  { id: 'r108-hb3', time: 36.0, kind: 'heartbeat', vol: 0.8 },
  { id: 'r108-one', time: 35.9, kind: 'pop', vol: 0.52 },
  { id: 'r108-crack', time: 38.35, kind: 'slash', vol: 0.65 },
  { id: 'r108-whip', time: 38.72, kind: 'whoosh', vol: 0.62 },
  { id: 'r108-stab', time: 39.08, kind: 'thump', vol: 0.98 },
  { id: 'r108-boom', time: 42.08, kind: 'thump', vol: 0.96 },

  // June Flashback (C2 + measured local cues)
  { id: 's15-flash', time: C2, kind: 'shutter', vol: 0.58 },
  { id: 's15-group', time: C2 + 1.15, kind: 'pop', vol: 0.46 },
  { id: 's15-split', time: C2 + 5.65, kind: 'pop', vol: 0.42 },
  { id: 's16-post', time: C2 + 8.45, kind: 'pop', vol: 0.5 },
  { id: 's16-couch', time: C2 + 10.1, kind: 'thump', vol: 0.45 },
  { id: 's17-ping', time: C2 + 12.8, kind: 'ping', vol: 0.52 },
  { id: 's17-heart', time: C2 + 14.3, kind: 'pop', vol: 0.42 },
  { id: 's17-prof', time: C2 + 18.15, kind: 'whoosh', vol: 0.46 },
  { id: 's17-nz', time: C2 + 22.1, kind: 'click', vol: 0.48 },
  { id: 's18-pop', time: C2 + 24.15, kind: 'click', vol: 0.44 },
  { id: 's18-sausage', time: C2 + 26.8, kind: 'pop', vol: 0.48 },
  { id: 's19-ping', time: C2 + 31.0, kind: 'ping', vol: 0.52 },
  { id: 's19-me', time: C2 + 33.15, kind: 'pop', vol: 0.4 },
  { id: 's20-cut', time: C2 + 35.95, kind: 'whoosh', vol: 0.38 },
  { id: 's20-mom', time: C2 + 38.45, kind: 'click', vol: 0.42 },
  { id: 's20-cereal', time: C2 + 40.6, kind: 'pop', vol: 0.42 },
  { id: 's21-ring', time: C2 + 43.65, kind: 'ping', vol: 0.5 },
  { id: 's21-kiddo', time: C2 + 47.15, kind: 'click', vol: 0.4 },
  { id: 's21-montage', time: C2 + 49.95, kind: 'whoosh', vol: 0.38 },
  { id: 's21-fox', time: C2 + 54.2, kind: 'ping', vol: 0.6 },
  { id: 's22-cut', time: C2 + 55.75, kind: 'whoosh', vol: 0.42 },
  { id: 's22-lock', time: C2 + 61.1, kind: 'latch', vol: 0.52 },

  // August Phone Call (C3 + measured local cues)
  { id: 's23-flash', time: C3, kind: 'shutter', vol: 0.54 },
  { id: 's23-ring', time: C3 + 0.15, kind: 'ping', vol: 0.48 },
  { id: 's23-pick', time: C3 + 1.15, kind: 'click', vol: 0.44 },
  { id: 's24-divorce', time: C3 + 5.05, kind: 'thump', vol: 0.58 },
  { id: 's24-prom', time: C3 + 9.65, kind: 'pop', vol: 0.38 },
  { id: 's25-parents', time: C3 + 13.45, kind: 'pop', vol: 0.42 },
  { id: 's25-pop', time: C3 + 17.6, kind: 'pop', vol: 0.5 },
  { id: 's26-hang', time: C3 + 19.65, kind: 'hangup', vol: 0.72 },
];

const SFX_TIME_MAP = new Map<string, number>(SFX_CUES.map((c) => [c.id, c.time]));

export function getSfxTime(id: string, fallback: number): number {
  return SFX_TIME_MAP.get(id) ?? fallback;
}

export function getShotAt(t: number): ShotDef {
  for (const s of SHOTS) {
    if (t >= s.start && t < s.end) return s;
  }
  return SHOTS[SHOTS.length - 1];
}

export function getClipAt(t: number): SectionClipMeta {
  for (const c of SECTION1_CLIPS) {
    if (t >= c.start && t < c.end) return c;
  }
  return SECTION1_CLIPS[SECTION1_CLIPS.length - 1];
}

export function getCaptionAt(t: number): CaptionChunk | null {
  for (const c of CAPTION_CHUNKS) {
    if (t >= c.start && t <= c.end) return c;
  }
  return null;
}
