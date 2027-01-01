# Storytime Animation Pipeline — Master Workflow Guide (Updated 2-Stage Approval Flow)

Use this exact workflow for every new 15–25 second section of your video so every shot gets **real movie pacing, true spatial logic, natural appealing skin tones, and zero wasted effort** before putting your rigged puppets in.

---

## Step 1 — Beat Sheet & Spatial Blueprint (Claude)
Send **one small script section (15–25 seconds max)** to Claude and ask for a frame-by-frame cinematic beat sheet.

**Tone rule (ALWAYS include):**
> This is a **juicy, high-tension teen mystery-drama** (Loud House thick-black-line flat 2D cartoon style — bright, glossy, expressive, zero dull moments, like `@HeadsUpNia` / `@DearKennedi`), **NOT a horror/ghost movie**. Keep everyone’s **warm natural healthy skin tones at all times** (never pale, white, grey, or zombie-blue faces). Create tension by tinting the background only (e.g., twilight lavender/peach or slate blue/sunset gold with warm rim light), plus tight close-ups, sly smirks, glasses glints, sweat drops, shock lines, punchy red/gold callouts, and smart silence drops.

Ask Claude for:
- **Mini floorplan FIRST** with labeled camera angles (`A, B, C...`) and locked 180° eye-lines.
- **Real scale & props** (full-size sedan roofline at adult chin/shoulder height, real chairs at every desk, doors taller than adults).
- **ONE clear action per beat** (no cramming walking + locking + sitting into 2 seconds).
- **Exact WAV timings, graphics/pop-ups, and SFX/silence cues.**

---

## Step 2 — STAGE 1: Playable Animated Image Storyboard (Animatic) — **APPROVE FIRST!**
**Do NOT jump straight to coding vector backgrounds or inserting rigged puppets yet.**
1. Generate a **bright, glossy 16:9 Loud House flat 2D cartoon keyframe image** for **every single beat** of the approved beat sheet (consistent character outfits, warm natural skin tones, real scale, zero baked-in text).
2. Load **those generated images directly into the video player** and animate them like a real studio animatic:
   - Smooth camera zooms, pans, slight Dutch tilts, and impact shakes (safe cover-scaling, zero black edges).
   - Pop-up motion graphics (arrows, target circles, name cards, `"FAKE!"` stamps, typing chat bubbles, NZ maps, countdown dials, `"CLICK!"`, `1 PERSON` icon grids, floorplan pin stabs).
   - Synced captions, real WAV voiceover, music mood shifts, and exact SFX/silence drops.
3. **Hit Play and inspect the animatic!** Fix any beat, framing, scale, or pacing issue RIGHT HERE in the storyboard pass until you love every single second.

---

## Step 3 — STAGE 2: Pure Vector + Real Animated Puppets (**ONLY After Approval!**)
Once you explicitly approve the playable animatic:
1. Swap out the storyboard images **shot-for-shot** for:
   - **Pure bold-outlined Loud House vector Canvas2D backgrounds** (`#18141E` thick rounded ink lines, flat cel-shaded fills, warm → tense mystery-drama palettes matching the approved animatic).
   - **Your real rigged animated puppets** (`drawClaudePuppet`: `momo`, `tori`, `msCole` with blinking eyes, lip-sync, eye-line tracking, head tilts, and exact daily outfits — **natural warm skin tones preserved!**).
   - **On-model custom vector poses** only for angles the front standing puppet can’t do (seated back view zipping bag, perched on desk edge, pushing door shut, reaching car door handle, overhead hands gripping desk).
2. Verify exact ground-plane alignment (shoes & tires on the same baseline, desks/chairs firmly grounded, zero floating arms or overlapping legs).
3. Mandatory Stage 2 quality checklist (NEVER violate):
   - **Co-located continuity:** One locked world function per room — on close-up zooms, pan/zoom the camera toward the speaker and **never** delete the person beside them or teleport the speaker to the center of the frame.
   - **Real walk cycles:** Walking beats must use real articulated stepping legs, bounce, and arm swing (`pose: 'walk'`, `walkCycle`, `gait`) — never slide a standing puppet horizontally.
   - **Stable head/hair rigs & talking:** Lock back hair/buns to the neck pivot (`(378, 400/405)` front, `(385, 400/405)` side) with smooth `headTilt` — never snap head rotation on `mouthOpen` thresholds.
   - **Exact prop anchoring:** Anchor noodles, chopsticks, cups, and face/hand props inside `withPuppetSpace` at actual local landmarks (e.g., Momo's mouth `(378, 366)`), never guessed screen coordinates.
   - **Vibrant `@DearKennedi` / Loud House interiors:** Crisp `#141118` rounded black ink outlines, contrasting walls + white wainscoting/chair rails, grid-mullion windows with glossy diagonal sheen & flower boxes, tied-back curtains, bookshelves with books/plants, clocks, varied art, throw pillows, and patterned rugs — never plain beige monochrome rooms.
4. Run `compile_applet` + `lint_applet` before moving on to the next 15–25 second chunk.
