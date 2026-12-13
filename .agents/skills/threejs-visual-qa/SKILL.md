---
name: threejs-visual-qa
description: Visual QA verification matrix, graphics defect checklist (double tone-mapping, AO halos, shadow acne), and horror game-feel checks for hjdodge. Use before finishing any graphics or camera milestone.
---

# Three.js Visual QA & Game-Feel (`hjdodge`)

Every graphics milestone must be visually verified on `preview` across both desktop and mobile landscape viewports before requesting `main` promotion.

## 1. Required Test Viewports & Scene Matrix
Test in a headless/live browser on the preview build:
- **Desktop**: `1280x720`
- **Mobile Landscape** (primary target): `844x390`

Inspect these critical locations across `shadowQuality` modes (`off`, `medium`, `high`):
1. **2F Start Room (Dark + Flashlight ON / Room Light ON)**:
   - Dark-room switch bezel indicator clearly readable without glowing Bloom blowout.
   - Flashlight beam has natural soft radial falloff (cookie) and clean corners without square frustum clipping.
2. **2F Bathroom (Wet Blood & Tile Specular + N8AO)**:
   - Tub/sink crevices show dark AO contact grounding without blotchy noise.
   - Tile & wet blood specular highlights react subtly under flashlight/PMREM environment without washing out walls.
3. **1F Living / Kitchen & Granny Encounter**:
   - Clock pendulum, TV static, Granny character shading, and `grannyDanger` subtle vignette/aberration look cohesive and readable.
4. **B1 Basement & Hallway**:
   - Deeper `FogExp2` dampness visibly adds depth down long corridors without clipping near surfaces or flickering at stair transitions.
5. **1st-Person Held Item Overlay**:
   - Held items (key, needle, jug, battery/light cues) never show dark N8AO silhouettes/halos from walls behind them and share consistent AgX exposure.

## 2. Graphics Defect Checklist (Zero Tolerance)
- **No Double Tone Mapping**: Compare `off` (renderer `AgXToneMapping`) vs `medium`/`high` (`ToneMappingEffect(AGX)` with `renderer.toneMapping = NoToneMapping`); highlights and midtones must match in curve without crushed blacks or blown highlights.
- **No Dark Color Banding**: Smooth flashlight falloff gradients on walls (`HalfFloatType` composer active).
- **No Shadow Acne or Floating Artifacts**: Check doorways, stairs, floorboards, and traps (`bias` / `normalBias` tuned cleanly).
- **Zero Console / WebGL Errors**: Toggling `shadowQuality` between `off` -> `medium` -> `high` live in Settings must produce zero WebGL shader/framebuffer errors or resize misalignment.
- **Production Safety**: Confirm `! grep -q devScene dist/assets/*.js` passes before pushing.

## 3. Horror Game-Feel Standards (Restrained & Functional)
- Flashlight inertia/sway should lag slightly behind camera rotation (`lerp` on damped target offset) to feel physically held in hand.
- Keep lag subtle so aiming at locks, tiny pickups, needles, and hiding prompts on mobile touch screens stays accurate and never causes motion sickness.
