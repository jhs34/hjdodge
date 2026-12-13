---
name: threejs-horror-art-direction
description: Vanilla TypeScript + Three.js r187 horror art direction, AgX single tone-mapping ownership, PBR maps, N8AO corner grounding, fog, and flashlight rules for hjdodge. Use whenever modifying scenes, materials, lighting, textures, fog, or post-processing.
---

# Three.js Horror Art Direction (`hjdodge`)

Keep **Vanilla TypeScript + Three.js** (`r187+`). Every lighting, material, fog, and post-processing decision exists to deepen **claustrophobic 1990s-Korean-house dread**, never to make a bright architectural showroom.

## 1. Darkness-First Lighting & Restrained Environment
- Preserve chiaroscuro contrast: dark rooms must actually read as threatening without flashlight or ceiling switches.
- Never raise `HemisphereLight`, add daytime skyboxes, or use bright outdoor HDRIs.
- For PBR specular response on metals, tiles, and wet blood, generate a **low-intensity dark-room `PMREMGenerator` environment** (`environmentIntensity` around `0.15–0.28`) rather than flattening corners with uniform ambient light.
- Keep `renderer.outputColorSpace = THREE.SRGBColorSpace`.

## 2. Single `AgX` Tone Mapping Ownership (No Double Tone Mapping)
- **Strict rule**: Tone mapping MUST be applied **exactly once** per rendered frame.
  - When `EffectComposer` + `ToneMappingEffect({ mode: ToneMappingMode.AGX })` is active:
    - Set `renderer.toneMapping = THREE.NoToneMapping`.
  - When the composer is bypassed (`shadowQuality === 'off'` or software WebGL fallback):
    - Set `renderer.toneMapping = THREE.AgXToneMapping`.
- Tune `renderer.toneMappingExposure` carefully so dark hallways remain legible near the player (`~1.05–1.25`) without washing out blacks.

## 3. Zero Decorative Bloom
- Do **not** enable global `BloomEffect` or `UnrealBloomPass` by default.
- Horror cues (start-room light switch glow, keypad/thermostat LEDs, TV static sheen) rely on clean emissive material contrast against darkness — never muddy bloom halos.

## 4. PBR Materials & Linear Data Maps (`NoColorSpace`)
- Migrate legacy `MeshPhongMaterial` surfaces to `MeshStandardMaterial` (keeping lightweight `MeshBasicMaterial` only for unlit emissive indicators/FX).
- Enforce exact texture color spaces:
  - Color / albedo / emissive textures (`map`, `emissiveMap`): `THREE.SRGBColorSpace`.
  - Data textures (`normalMap`, `roughnessMap`, `metalnessMap`, `aoMap`, `bumpMap`): **`THREE.NoColorSpace`** (linear).
- **Never** reuse an sRGB diffuse `CanvasTexture` directly as a `bumpMap`. Generate paired linear procedural `normalMap` and `roughnessMap` textures.
- Material roughness/metalness guardrails:
  - Damp wallpaper / weathered plaster: `roughness 0.78–0.92`, `metalness 0.0`
  - Aged floor/wall wood & furniture: `roughness 0.55–0.80`, `metalness 0.0`
  - Bathroom porcelain & tiles: `roughness 0.25–0.45`, `metalness 0.0`
  - Fresh wet blood: `roughness 0.08–0.22`, `metalness 0.0`
  - Rusted iron / prison bars / knife blade: `roughness 0.35–0.70`, `metalness 0.75–0.92`

## 5. Post-Processing Pass Order (`HalfFloatType`)
When the post-processing pipeline is enabled (`medium` / `high` on hardware WebGL):
1. `EffectComposer(renderer, { frameBufferType: THREE.HalfFloatType, multisampling: 0 })` — `HalfFloatType` prevents dark-band quantization in dim horror gradients.
2. `RenderPass(mainScene, mainCamera)` — renders the house, props, and entities into the HDR buffer.
3. `N8AOPostPass(mainScene, mainCamera, width, height)` — adds crevice/corner grounding:
   - Use **world-meter** tuning: `aoRadius` `~0.6–1.3`, `distanceFalloff` `~0.6–1.0`, restrained `intensity` `~1.6–2.4`, dark warm-black `color` (`#080606`).
   - Quality tiers: `medium` enables `halfRes: true`; `high` uses full-res / higher sample tier; `off` disables composer + N8AO completely.
4. `HeldItemRenderPass` (`clear = false`, `clearDepth = true`) — renders the 1st-person `HeldItemView` overlay scene **after `N8AOPostPass` and before `EffectPass`**. This prevents screen-space AO halos against background geometry while ensuring the held item shares the exact `AgX` curve and subtle grain.
5. Single merged `EffectPass(mainCamera, ...)` containing:
   - `ToneMappingEffect({ mode: ToneMappingMode.AGX })`
   - Subtle `VignetteEffect` (peripheral dread without obscuring touch HUD buttons)
   - Subtle `NoiseEffect` (analog tape/film texture in shadows, low opacity)
   - `grannyDanger`-driven micro `ChromaticAberrationEffect` (`offset` = `(0, 0)` when calm; tiny radial split only near Granny chase/danger)

## 6. Fog & Flashlight Discipline
- Keep `scene.fog` (`THREE.FogExp2`) color synchronized with `scene.background`.
- Interpolate fog color & density smoothly by player floor/zone (e.g., upper house deep charcoal vs. denser damp B1 basement fog) — never abrupt snap cuts.
- Give the player `SpotLight` a soft procedural falloff cookie (`SpotLight.map`, `SRGBColorSpace` grayscale radial lens texture) and clean `shadow.bias` / `shadow.normalBias` so illuminated walls look like a real handheld flashlight rather than a uniform mathematical cone.
