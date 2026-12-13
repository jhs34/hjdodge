---
name: threejs-horror-performance
description: Mobile-first WebGL performance budgets, StaticBatcher preservation, light pooling, shadowQuality tiers, and memory disposal rules for hjdodge on GitHub Pages. Use when changing rendering passes, shaders, lights, textures, or Vite bundling.
---

# Three.js Horror Performance (`hjdodge`)

`hjdodge` targets **mobile landscape browsers first**, while scaling smoothly to desktop browsers via GitHub Pages. Visual upgrades must stay within strict mobile GPU frame budgets.

## 1. Preserve Batching & Draw-Call Discipline
- Keep `StaticBatcher` (`src/world/buildHouseScene.ts`) intact when adding/upgrading materials so walls, floors, ceilings, trims, and static props stay grouped by shared material.
- Do not assign unique cloned `MeshStandardMaterial` instances per wall/prop when a shared room/surface material works; share materials across static geometry buckets.
- Keep floor-visibility frustum/zone culling compatible with any material updates.

## 2. Strict Light & Shadow Budget
- Preserve the existing pooled lighting architecture:
  - Pooled non-shadow `PointLight` room fills (`4` active slots)
  - `1` dynamic shadow-casting room `SpotLight`
  - `1` player `flashlight` shadow-casting `SpotLight`
  - `1` base `HemisphereLight` + `1` close-range `nearLight`
- **Never** enable `castShadow = true` on `PointLight` instances (each shadow `PointLight` forces 6 cube-map render passes per frame and crushes mobile frame rates).
- Keep `renderer.shadowMap.autoUpdate = false` unless explicitly needed, and continue updating shadows cleanly per game-loop policy.

## 3. Explicit Quality Tiers & Software WebGL Fallback
Respect user settings (`src/game/settingsStore.ts`, `ShadowQuality = 'off' | 'medium' | 'high'`):

| `shadowQuality` | Renderer / Composer | `N8AOPostPass` | Dynamic Shadows |
| :--- | :--- | :--- | :--- |
| `'off'` | Direct WebGLRenderer + `AgXToneMapping` | Disabled | Minimal / off |
| `'medium'` (default) | `EffectComposer` (`HalfFloatType`) | **Enabled (`halfRes: true`)** | Balanced map size |
| `'high'` | `EffectComposer` (`HalfFloatType`) | **Enabled (full-res / high quality)** | Higher map size & room shadow |

- **Software WebGL Fallback**: When headless or software WebGL is detected (`isSoftwareRenderer` in `src/game/gameEngine.ts`), bypass `EffectComposer` and `N8AOPostPass`, cap DPR at `<= 0.75`, and use `THREE.AgXToneMapping` directly on the renderer so automated QA and low-end GPUs stay responsive.
- Hardware DPR cap: never exceed `Math.min(window.devicePixelRatio || 1, 1.5)`.

## 4. Zero Per-Frame Allocations & Lean Assets
- Pre-allocate `THREE.Vector3`, `THREE.Color`, and `THREE.Vector2` instances on class fields rather than constructing objects inside `requestAnimationFrame` / tick updates.
- Keep procedural textures concise (`256x256` to `512x512`), generate mipmaps (`generateMipmaps = true`, `LinearMipmapLinearFilter`), and clamp anisotropy (`<= 4` on mobile / hardware cap).
- Call `.dispose()` on geometries, materials, textures, `PMREMGenerator` targets, and `EffectComposer` / `N8AOPostPass` on scene teardown or pipeline rebuild.
- Maintain Vite manual vendor chunks in `vite.config.ts`:
  - `node_modules/three` -> `three-vendor`
  - `node_modules/postprocessing` and `node_modules/n8ao` -> `postfx-vendor`
