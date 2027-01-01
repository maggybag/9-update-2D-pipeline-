---
name: momo-girl-guide-storytime-pipeline
description: Project-specific handoff & directing skill for continuing "Momo's Girl Guide" (16:9 pure flat 2D coded HTML5 Canvas animated YouTube storytime) from GitHub without breaking character rigs, proportions, movie continuity, audio sync, or 60fps mobile smoothness.
---

# Momo's Girl Guide — Storytime Production & Handoff Skill

Read this file **completely** before changing or adding any shots in this repo. It records every hard-won rule, exact measurement, character scale ratio, performance rule, and user rejection so you continue seamlessly without repeating old mistakes.

---

## 1. Current Project Snapshot & File Map

- **Active feature:** Section 1 opening hook test slice (`0.00–21.30s`) for *"The New Teacher Is Actually My Online Stalker"*.
- **Logical canvas:** `1280×720` (`SLICE_W × SLICE_H`), pure flat 2D HTML5 Canvas.
- **Do NOT build past Section 1** until the user approves the opening slice.

| File | What it owns |
|---|---|
| `src/testSlice/claudePuppets.ts` | **ONLY approved main-cast rigs.** Lossless native `Path2D` HTML5 Canvas ports of the user's 3 uploaded Claude SVG puppets (`momo`, `tori`, `msCole`), unified `756×1344` space, `front` + `side-right` + `side-left` two-bone IK walk rigs, emotion-aware `talk` lip-sync. |
| `src/testSlice/backgroundStudents.ts` | Full-body teen-proportioned background students (`maya`, `leo`, `zoe`, `sam`, `dev`, `chloe`, `nina`) with real legs, jeans/pleated skirts, socks, sneakers, backpacks, subtle almond eyes, understated smiles, and props (`sketchbook`, `brush`, `backpack`, `coffee`, `apple`, `clap`, `wave`, `phone-snap`). Grounded at `(cx, footY)`. |
| `src/testSlice/environments2d.ts` | Thick-ink Loud House 2D environments (`INK_BG = '#221420'`, `INK_PROP = '#1B0F19'`), vibrant cel palettes, pre-baked offscreen caches (`lotA0`, `lotA6`, `lotA8Slate`, `classroom0`, `classroomShot3Glow`, `shot1WorldDesat`, `shot1SedanDesat`), plus `drawColeSedan`, `drawArtEasel`, `drawStudentArtTable`. |
| `src/testSlice/renderer.ts` | 10-shot deterministic canvas renderer (`renderSliceFrame`), edge-safe camera clamp (`applySafeCamera`), unified parking-lot world (`drawParkingLotWorldBase`), box-free karaoke captions (`drawKaraokeCaptions`). |
| `src/testSlice/timeline.ts` | Exact `ffmpeg`-measured WAV timings from `public/assets/aistudio/Ms_Cole_audio_1_1caf8d88.wav` (`42.25s` total; opening hook ends at **`20.68s`**), 10 shots, caption word chunks, and synced SFX cues. |
| `src/testSlice/sliceAudio.ts` | Phone-speaker-audible Web Audio soundtrack (`0.42` setup 118 BPM groove → drop chord swell → `0.38` suspense 108 BPM heartbeat groove), SFX synthesizer, and exact `getVoicePlaybackTime()` clock source. |
| `src/testSlice/TestSlicePlayer.tsx` | React player + Vector Puppets preview tab, `alpha: false` opaque canvas context, async asset pre-warming, throttled React HUD updates (`~12Hz`) while canvas renders at full `60fps`. |

> **Note:** Also see `CINEMATIC_STORY_SKILL.md` for general directing philosophy. For **this** project, the concrete rules below take priority.

---

## 2. CRITICAL: Character Proportions & Scale Math (Never Make Teens Look Like Babies!)

**Root bug that annoyed the user before:** `claudePuppets` (`756×1344` space) and `backgroundStudents` (`~440px` tall at `scale = 1.0`) use **different internal pixel units**.

Use this exact ratio table whenever placing characters together:

| Character | Rig | Reference Height Formula | Same-Plane Scale (beside Ms. Cole) | Midground / Back-Row Scale | Far Sidewalk Scale (`y ≈ 494`) |
|---|---|---|---|---|---|
| **Ms. Cole** (adult teacher) | `claudePuppets` | `~1198px × scale` | `0.38` (`~455–477px`, parking lot) / `0.43` (`~515px`, Shot 3) | — | — |
| **Momo / Tori** (high school teens) | `claudePuppets` | `~1198px × scale` | `0.35–0.36` (`~420–440px`) | — | — |
| **Background Students** (high school teens) | `backgroundStudents` | `~438px × scale` | **`1.06–1.10`** (`~465–482px`, eye/brow level with Ms. Cole!) | **`0.90–0.94`** (`~395–412px`) | **`0.46–0.49`** (`~205–215px`) |

**Never:**
- Never draw Shot 3 foreground students at `scale = 0.6–0.85` (they look like 8-year-olds / toddlers next to Ms. Cole!).
- Never draw legless waist-up stubs standing beside main characters. Always ground full-body characters cleanly at `(cx, footY)` with contact shadows.
- Never swap or replace `claudePuppets.ts` with hand-coded rough shapes or raster-traced images.

---

## 3. Movie Continuity & Framing Rules

1. **One real world per location (`drawParkingLotWorldBase`):**
   - Shots 1, 2, 4, and 8a share the exact same parking-lot coordinates:
     - Blue sedan: `x = 858, y = 556, scale = 1.56`
     - Ms. Cole: `x = 958, footY = 700, scale = 0.38` (`side-left` facing Tori)
     - Tori: `x = 720, footY = 700, scale = 0.35` (`side-right` facing Ms. Cole)
   - When zooming into Ms. Cole (*"That's Ms. Cole"* in Shot 2, cold smirk reveal in Shot 4), **physically push the camera** into her exact spot (`focusX ≈ 878–888, zoom ≈ 1.92–2.22`). **Do NOT** delete Tori, hide the car, or teleport characters to center screen.
   - Keep Shot 2/4 nameplates & badges positioned above Tori's head (`y ≈ 132–138`) so nothing covers Tori's face.
2. **Guaranteed zero black edges (`applySafeCamera`):**
   - Always apply camera zoom/pan/shake through `applySafeCamera(ctx, focusX, focusY, zoom, shakeX, shakeY)`. It raises `minZoom` for shakes and clamps `tx, ty` inside `[SLICE_W - SLICE_W * z, 0] × [SLICE_H - SLICE_H * z, 0]`.
   - Never apply raw `ctx.translate(...)` offsets to a `1280×720` background image.
3. **Emotion-aware acting & lip-sync:**
   - Ms. Cole in Shot 1/2 stands calmly talking to Tori (`idle` / `hand-on-chest`) — **never waving awkwardly at the camera**.
   - In Shot 3 (*"Everybody loves her"*), face Ms. Cole **`front`** with a warm beaming **`laugh`** smile surrounded by **7 full-scale high-school students** clapping, waving, snapping photos of the painted easel, and holding iced coffee / red apple gifts.
   - **`talk` lip-sync in `claudePuppets.ts` MUST stay emotion-aware.** Worried/shocked/grimace lines must NEVER flash smiling or laughing mouths. For hero close-up lines like Momo's finale (*"and I have about ten seconds to stop her."*), use an explicit syllable-beat mouth function (`getMomoFinaleMouth(t)`).
4. **Atmospheric depth, not ghost transparency:**
   - Keep background/midground characters at **solid `globalAlpha = 1.0`**. Push them back in depth using a subtle tinted atmospheric veil rectangle drawn *after* them.
5. **NEVER remove a co-located character or teleport to center on close-up zooms:**
   - Every room (parking lot, dining table, living room couch) MUST use **one unified world function** with locked coordinates for all present characters (e.g., `drawDiningWorld`, `drawCouchWorld`).
   - When cutting or zooming to Momo, Mom, or anyone else during a beat where another character is sitting/standing right beside them, **keep the other character rendered at their real world seat** and **move only the camera** (`applyCamera` / `applySafeCamera`). Never delete Mom to isolate Momo or snap Momo to the center of the frame.
6. **Real articulated walk cycles — NEVER slide characters:**
   - Whenever a script beat says a character walks or steps inside (`"Mom got a normal shift"`), use an articulated walk rig (`pose: 'walk'`, `walkCycle`, `gait` with alternating thigh/knee/foot rotation, hip sway, vertical body bounce, and arm swing). Never translate an `idle` standing puppet horizontally across the floor.
7. **Puppet-space prop anchoring & locked neck-pivot hair:**
   - Attach face/hand props (noodles, chopsticks, spoons, cups, phones) **inside `withPuppetSpace`** anchored to exact local character landmarks (e.g., Momo's front mouth at `(378, 366)`), NEVER to guessed screen coordinates that can drift into the nose or forehead.
   - Lock **all** back-hair / bun rotation pivots to the head's neck pivot (`(378, 400/405)` front, `(385, 400/405)` side) using the same `headTilt`, and never add discontinuous threshold snaps (like `mouthOpen > 0.1 ? ... : 0`) to `headTilt` — talking must NEVER shift or jerk a character's head off their hair/neck.
8. **Visually rich, bold-black-outlined (`#141118`) Loud House / `@DearKennedi` interiors:**
   - Never build flat monochrome beige walls with two empty boxes. Every home/indoor room must include crisp `#141118` rounded ink outlines, vibrant contrasting color blocks (mint/sage/teal walls, crisp white wainscoting & chair rails, grid-mullion windows with glossy diagonal glass sheen & flower boxes, tied-back coral curtains, floating bookshelves with colorful books & pothos plants, wall clocks, varied framed gallery art, plush rose-coral sofas with throw pillows, patterned rugs, and detailed furniture).

---

## 4. Exact Measured Voiceover Timings (`Ms_Cole_audio_1_1caf8d88.wav`)

Do not guess timings — these were measured with `ffmpeg silencedetect` on the real WAV:

- `0.02–2.49s` — *"See the woman standing by that car with my best friend?"*
- `2.95–3.62s` — *"That's Ms. Cole—"*
- `3.92–4.69s` — *"our new art teacher."*
- `4.89–5.59s` — *"Everybody loves her."*
- `6.21–6.65s` — *"Except,"*
- `7.12–8.21s` — *"she's not Ms. Cole."*
- `8.51–9.84s` — *"And she's not even a real teacher."*
- `10.63–11.27s` — *"She's Birdie,"*
- `11.70–14.84s` — *"a stranger who told me she was a 20-year-old girl living in New Zealand."*
- `15.55–16.33s` — *"And right now,"*
- `16.73–20.68s` — *"my best friend Tori is reaching for her car door and I have about ten seconds to stop her."*

Silence drop window: `6.14–7.90s`. Opening hook ends strictly at **`20.68s`** (before `"Three weeks ago..."` at `22.07s`).

---

## 5. Mandatory 60fps Mobile Smoothness Rules

If you violate **any** of these, playback visibly skips on Android/iOS phones:

1. **NO live per-frame `ctx.filter`** (never blur, saturate, or contrast on a `1280×720` canvas inside `renderSliceFrame`). Pre-bake filtered canvases **once** in `environments2d.ts` (`bakeFiltered`).
2. **NO live `globalCompositeOperation = 'saturation'`** (causes slow CPU fallback on mobile WebViews). Use pre-baked grayscale canvases (`shot1WorldDesat`, `shot1SedanDesat`) + simple `rgba(...)` tint veils.
3. **NO `ctx.shadowBlur`** on text or shapes inside `renderSliceFrame` (especially `drawKaraokeCaptions`). Use crisp double-offset hard shadows (`strokeText` at `y + 4` in `rgba(0,0,0,0.62)`).
4. **NO full-screen `createRadialGradient` allocations inside hot shot loops** — bake static glow layers once in `environments2d.ts` (`classroomShot3Glow`).
5. **Keep main `<canvas>` opaque:** `canvas.getContext('2d', { alpha: false })`.
6. **Throttle React UI state (`setTimeSec`)** to `~12Hz` (`ms - lastUiMs >= 80` or shot change) while `renderSliceFrame` runs at full `60fps`.
7. **Lock playback clock to Web Audio:** use `sliceAudio.getVoicePlaybackTime()` so audio and captions never drift on mobile.
8. **Pre-warm `getSliceAssets()`** asynchronously right after mount so pressing Play never stalls frame 1.

---

## 6. Hard "DO NOT DO" List (User Already Rejected These)

- ❌ Cheesy comic starbursts (`MS. COLE?!`, `SO POPULAR!`, `CREEPY!`, `CLICK!`, `STOP HER!`) or laser target rings.
- ❌ Floating clipart hearts above smiling toddlers for *"Everybody loves her."*
- ❌ Ghost/transparent background characters (`globalAlpha < 1`).
- ❌ Legless waist-up stubs standing next to the main cast.
- ❌ Baby-sized/short background teens compared to Ms. Cole, Momo, or Tori.
- ❌ Disconnected floating arm/hand rectangles in close-up inserts (anchor sleeves solidly off-screen past the canvas edge).
- ❌ Moving/panning backgrounds without `applySafeCamera` (causes black bars/edges).
- ❌ Unrequested AI/chatbot/tutorial UI panels.
- ❌ Renaming the app in `metadata.json`.

---

## 7. Next Sections Workflow & Copy-Paste Resume Prompt

When continuing this repo in a fresh session (after syncing to GitHub), paste this prompt:

> Read `MOMO_STORYTIME_SKILL.md` and `CINEMATIC_STORY_SKILL.md` completely before editing anything. Follow every scale ratio, movie continuity rule, Loud House thick-ink style rule, emotion-aware lip-sync rule, and 60fps mobile smoothness rule strictly. Keep `src/testSlice/claudePuppets.ts` as the sole rig for Momo, Tori, and Ms. Cole. Do not introduce live `ctx.filter`, `shadowBlur`, `globalCompositeOperation: 'saturation'`, transparent NPCs, legless stubs, baby-sized teens, cheesy starbursts, or unrequested UI. After making changes, verify with `npm run build` and `tsc --noEmit`.
>
> **Task:** [Describe what you want tweaked or which next section of the script to build.]
