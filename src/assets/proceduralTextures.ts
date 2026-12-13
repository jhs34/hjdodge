import * as THREE from 'three';

export interface HouseTextureSet {
  woodFloor: THREE.CanvasTexture;
  woodFloorNormal: THREE.DataTexture;
  woodFloorRoughness: THREE.DataTexture;
  wallpaper: THREE.CanvasTexture;
  wallpaperNormal: THREE.DataTexture;
  wallpaperRoughness: THREE.DataTexture;
  ceiling: THREE.CanvasTexture;
  ceilingNormal: THREE.DataTexture;
  ceilingRoughness: THREE.DataTexture;
  walnutWood: THREE.CanvasTexture;
  walnutWoodNormal: THREE.DataTexture;
  walnutWoodRoughness: THREE.DataTexture;
  fabric: THREE.CanvasTexture;
  fabricNormal: THREE.DataTexture;
  fabricRoughness: THREE.DataTexture;
  rustedMetal: THREE.CanvasTexture;
  rustedMetalNormal: THREE.DataTexture;
  rustedMetalRm: THREE.DataTexture;
  windowGlass: THREE.CanvasTexture;
  paperNote: THREE.CanvasTexture;
  bloodTile: THREE.CanvasTexture;
  bloodTileNormal: THREE.DataTexture;
  bloodTileRoughness: THREE.DataTexture;
  concreteFloor: THREE.CanvasTexture;
  concreteFloorNormal: THREE.DataTexture;
  concreteFloorRoughness: THREE.DataTexture;
  concreteWall: THREE.CanvasTexture;
  concreteWallNormal: THREE.DataTexture;
  concreteWallRoughness: THREE.DataTexture;
  kitchenTile: THREE.CanvasTexture;
  kitchenTileNormal: THREE.DataTexture;
  kitchenTileRoughness: THREE.DataTexture;
  carpet: THREE.CanvasTexture;
  carpetNormal: THREE.DataTexture;
  carpetRoughness: THREE.DataTexture;
  prisonStone: THREE.CanvasTexture;
  prisonStoneNormal: THREE.DataTexture;
  prisonStoneRoughness: THREE.DataTexture;
  garageShutter: THREE.CanvasTexture;
  garageShutterNormal: THREE.DataTexture;
  garageShutterRm: THREE.DataTexture;
  portraitFallback: THREE.CanvasTexture;
}

export function buildNormalDataFromHeights(
  heights: Float32Array,
  width: number,
  height: number,
  strength: number,
): Uint8Array {
  const out = new Uint8Array(width * height * 4);
  for (let y = 0; y < height; y++) {
    const ym = (y - 1 + height) % height;
    const yp = (y + 1) % height;
    for (let x = 0; x < width; x++) {
      const xm = (x - 1 + width) % width;
      const xp = (x + 1) % width;

      const hLeft = heights[y * width + xm];
      const hRight = heights[y * width + xp];
      const hUp = heights[ym * width + x];
      const hDown = heights[yp * width + x];

      const nx = (hLeft - hRight) * strength;
      // flipY = true maps row y+1 downward (-V) and y-1 upward (+V), so +Y up tangent normal uses (hDown - hUp)
      const ny = (hDown - hUp) * strength;
      const nz = 1.0;
      const invLen = 1 / Math.hypot(nx, ny, nz);

      const offset = (y * width + x) * 4;
      out[offset] = Math.max(0, Math.min(255, Math.round((nx * invLen * 0.5 + 0.5) * 255)));
      out[offset + 1] = Math.max(0, Math.min(255, Math.round((ny * invLen * 0.5 + 0.5) * 255)));
      out[offset + 2] = Math.max(0, Math.min(255, Math.round((nz * invLen * 0.5 + 0.5) * 255)));
      out[offset + 3] = 255;
    }
  }
  return out;
}

export function packRoughnessMetalnessData(
  roughness: Float32Array,
  metalness: Float32Array | null,
  width: number,
  height: number,
): Uint8Array {
  const count = width * height;
  const out = new Uint8Array(count * 4);
  const clampByte = (v: number): number =>
    Math.max(0, Math.min(255, Math.round(v * 255)));

  for (let i = 0; i < count; i++) {
    const offset = i * 4;
    out[offset] = 255;
    out[offset + 1] = clampByte(roughness[i]);
    out[offset + 2] = metalness ? clampByte(metalness[i]) : 0;
    out[offset + 3] = 255;
  }
  return out;
}

function configureLinearDataTexture(
  data: Uint8Array,
  width: number,
  height: number,
  repeatX = 1,
  repeatY = 1,
): THREE.DataTexture {
  const tex = new THREE.DataTexture(
    data,
    width,
    height,
    THREE.RGBAFormat,
    THREE.UnsignedByteType,
  );
  tex.colorSpace = THREE.NoColorSpace;
  tex.flipY = true;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

function sampleCanvasPixels(
  canvas: HTMLCanvasElement,
  size: number,
): Uint8ClampedArray {
  if (canvas.width === size && canvas.height === size) {
    const ctx = canvas.getContext('2d');
    if (ctx) {
      return ctx.getImageData(0, 0, size, size).data;
    }
  }
  const [_scratch, sCtx] = makeCanvas(size, size);
  sCtx.drawImage(canvas, 0, 0, size, size);
  return sCtx.getImageData(0, 0, size, size).data;
}

function buildPbrMapsFromCanvas(
  sourceCanvas: HTMLCanvasElement,
  size: number,
  repeatX: number,
  repeatY: number,
  normalStrength: number,
  classify: (
    r: number,
    g: number,
    b: number,
    luma: number,
    index: number,
  ) => { height: number; roughness: number; metalness?: number },
  packMetalness = false,
): { normal: THREE.DataTexture; surface: THREE.DataTexture } {
  const pixels = sampleCanvasPixels(sourceCanvas, size);
  const count = size * size;
  const heights = new Float32Array(count);
  const roughness = new Float32Array(count);
  const metalness = packMetalness ? new Float32Array(count) : null;

  for (let i = 0; i < count; i++) {
    const p = i * 4;
    const r = pixels[p];
    const g = pixels[p + 1];
    const b = pixels[p + 2];
    const luma = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    const sample = classify(r, g, b, luma, i);
    heights[i] = sample.height;
    roughness[i] = sample.roughness;
    if (metalness) {
      metalness[i] = sample.metalness ?? 0;
    }
  }

  const normalData = buildNormalDataFromHeights(
    heights,
    size,
    size,
    normalStrength,
  );
  const surfaceData = packRoughnessMetalnessData(
    roughness,
    metalness,
    size,
    size,
  );

  return {
    normal: configureLinearDataTexture(normalData, size, size, repeatX, repeatY),
    surface: configureLinearDataTexture(
      surfaceData,
      size,
      size,
      repeatX,
      repeatY,
    ),
  };
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(
  width: number,
  height: number,
): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('2D canvas context unavailable');
  }
  return [canvas, ctx];
}

function configureTexture(
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createWoodFloorTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  const rand = mulberry32(101);

  ctx.fillStyle = '#2c2017';
  ctx.fillRect(0, 0, 512, 512);

  const plankCount = 8;
  const plankH = 512 / plankCount;

  for (let i = 0; i < plankCount; i++) {
    const y = i * plankH;
    const toneOffset = Math.floor((rand() - 0.5) * 18);
    ctx.fillStyle = `rgb(${54 + toneOffset}, ${38 + Math.floor(toneOffset * 0.7)}, ${26 + Math.floor(toneOffset * 0.5)})`;
    ctx.fillRect(0, y + 1, 512, plankH - 2);

    for (let g = 0; g < 26; g++) {
      const gy = y + 2 + rand() * (plankH - 4);
      ctx.strokeStyle =
        rand() > 0.5 ? 'rgba(20, 13, 8, 0.35)' : 'rgba(90, 65, 44, 0.2)';
      ctx.lineWidth = 1 + rand() * 1.4;
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.bezierCurveTo(
        170,
        gy + (rand() - 0.5) * 5,
        340,
        gy + (rand() - 0.5) * 5,
        512,
        gy,
      );
      ctx.stroke();
    }

    ctx.fillStyle = '#140d09';
    ctx.fillRect(0, y, 512, 2);
    const jointX = Math.floor(((i * 193 + 80) % 440) + 32);
    ctx.fillRect(jointX, y, 2, plankH);

    ctx.fillStyle = '#1b1410';
    ctx.fillRect(jointX - 6, y + 10, 3, 3);
    ctx.fillRect(jointX - 6, y + plankH - 13, 3, 3);
  }

  for (let s = 0; s < 900; s++) {
    ctx.fillStyle = `rgba(12, 9, 7, ${0.08 + rand() * 0.14})`;
    ctx.fillRect(rand() * 512, rand() * 512, 1 + rand() * 3, 1 + rand() * 3);
  }

  return configureTexture(canvas, 3, 3);
}

function createWallpaperTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  const rand = mulberry32(202);

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#2b251f');
  grad.addColorStop(0.2, '#4a4134');
  grad.addColorStop(0.78, '#41382c');
  grad.addColorStop(1, '#221c16');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  for (let x = 0; x < 512; x += 32) {
    ctx.fillStyle =
      x % 64 === 0 ? 'rgba(28, 22, 17, 0.25)' : 'rgba(95, 82, 65, 0.1)';
    ctx.fillRect(x, 0, 14, 512);
  }

  for (let i = 0; i < 18; i++) {
    const cx = rand() * 512;
    const cy = 60 + rand() * 420;
    const r = 18 + rand() * 44;
    const stain = ctx.createRadialGradient(cx, cy, 4, cx, cy, r);
    stain.addColorStop(0, 'rgba(22, 16, 12, 0.36)');
    stain.addColorStop(1, 'rgba(22, 16, 12, 0)');
    ctx.fillStyle = stain;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let s = 0; s < 1000; s++) {
    ctx.fillStyle = `rgba(18, 14, 11, ${0.06 + rand() * 0.1})`;
    ctx.fillRect(rand() * 512, rand() * 512, 2, 2);
  }

  return configureTexture(canvas, 2, 1);
}

function createCeilingTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  const rand = mulberry32(303);

  ctx.fillStyle = '#2d2823';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 45; i++) {
    ctx.fillStyle = `rgba(18, 15, 12, ${0.12 + rand() * 0.2})`;
    ctx.beginPath();
    ctx.arc(rand() * 512, rand() * 512, 12 + rand() * 38, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = 'rgba(14, 11, 9, 0.55)';
  ctx.lineWidth = 1.4;
  for (let c = 0; c < 6; c++) {
    let x = rand() * 512;
    let y = rand() * 512;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let step = 0; step < 8; step++) {
      x += (rand() - 0.5) * 60;
      y += (rand() - 0.5) * 60;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  return configureTexture(canvas, 2, 2);
}

function createWalnutWoodTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  const rand = mulberry32(404);

  ctx.fillStyle = '#3b2619';
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 3) {
    ctx.fillStyle =
      rand() > 0.5 ? 'rgba(22, 13, 8, 0.28)' : 'rgba(84, 55, 36, 0.16)';
    ctx.fillRect(0, y, 256, 2);
  }
  return configureTexture(canvas, 1, 1);
}

function createFabricTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  const rand = mulberry32(505);

  ctx.fillStyle = '#4e3531';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 256; i += 4) {
    ctx.fillStyle = 'rgba(24, 14, 13, 0.2)';
    ctx.fillRect(i, 0, 1, 256);
    ctx.fillRect(0, i, 256, 1);
  }
  for (let i = 0; i < 400; i++) {
    ctx.fillStyle = `rgba(18, 11, 10, ${0.12 + rand() * 0.18})`;
    ctx.fillRect(rand() * 256, rand() * 256, 2, 2);
  }

  return configureTexture(canvas, 2, 2);
}

function createRustedMetalTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  const rand = mulberry32(606);

  ctx.fillStyle = '#4a4c4e';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 360; i++) {
    ctx.fillStyle =
      rand() > 0.4 ? 'rgba(110, 52, 24, 0.36)' : 'rgba(25, 25, 27, 0.36)';
    ctx.fillRect(rand() * 256, rand() * 256, 3 + rand() * 10, 3 + rand() * 10);
  }
  return configureTexture(canvas, 1, 1);
}

function createWindowGlassTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#1e2c3f');
  grad.addColorStop(0.65, '#131d2b');
  grad.addColorStop(1, '#090e15');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const moon = ctx.createRadialGradient(175, 68, 6, 175, 68, 72);
  moon.addColorStop(0, 'rgba(195, 218, 245, 0.72)');
  moon.addColorStop(1, 'rgba(195, 218, 245, 0)');
  ctx.fillStyle = moon;
  ctx.fillRect(0, 0, 256, 256);

  return configureTexture(canvas, 1, 1);
}

function createPaperNoteTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(128, 128);
  ctx.fillStyle = '#cbb998';
  ctx.fillRect(0, 0, 128, 128);

  ctx.fillStyle = '#3b2b20';
  for (let y = 22; y <= 98; y += 14) {
    ctx.fillRect(16, y, 68 + ((y * 13) % 28), 3);
  }
  return configureTexture(canvas, 1, 1);
}

function createBloodTileTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  const rand = mulberry32(707);

  ctx.fillStyle = '#5c5a55';
  ctx.fillRect(0, 0, 512, 512);

  const step = 64;
  for (let y = 0; y < 512; y += step) {
    for (let x = 0; x < 512; x += step) {
      const shade = Math.floor(78 + (rand() - 0.5) * 18);
      ctx.fillStyle = `rgb(${shade}, ${shade - 3}, ${shade - 8})`;
      ctx.fillRect(x + 2, y + 2, step - 4, step - 4);
    }
  }

  // Grout grime
  ctx.strokeStyle = '#1f1b19';
  ctx.lineWidth = 3;
  for (let p = 0; p <= 512; p += step) {
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(512, p);
    ctx.stroke();
  }

  // Dried crimson blood smears, splatters, and vertical drips
  for (let i = 0; i < 22; i++) {
    const bx = 30 + rand() * 452;
    const by = 40 + rand() * 410;
    const br = 12 + rand() * 38;
    const g = ctx.createRadialGradient(bx, by, 2, bx, by, br);
    g.addColorStop(0, 'rgba(92, 11, 11, 0.85)');
    g.addColorStop(0.6, 'rgba(64, 8, 8, 0.55)');
    g.addColorStop(1, 'rgba(64, 8, 8, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();

    // Vertical drip streaks
    ctx.fillStyle = 'rgba(78, 9, 9, 0.72)';
    const drips = 1 + Math.floor(rand() * 3);
    for (let d = 0; d < drips; d++) {
      const dx = bx + (rand() - 0.5) * br;
      const len = 18 + rand() * 90;
      ctx.fillRect(dx, by, 2 + rand() * 3, Math.min(len, 510 - by));
    }
  }

  return configureTexture(canvas, 2, 2);
}

function createConcreteTexture(
  seed: number,
  baseTone: number,
  repeat: number,
): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  const rand = mulberry32(seed);

  ctx.fillStyle = `rgb(${baseTone}, ${baseTone - 2}, ${baseTone - 5})`;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 65; i++) {
    const cx = rand() * 512;
    const cy = rand() * 512;
    const r = 16 + rand() * 55;
    const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, r);
    const dark = rand() > 0.45 ? 18 : 65;
    g.addColorStop(0, `rgba(${dark}, ${dark}, ${dark}, 0.22)`);
    g.addColorStop(1, `rgba(${dark}, ${dark}, ${dark}, 0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = 'rgba(12, 11, 10, 0.48)';
  ctx.lineWidth = 1.5;
  for (let c = 0; c < 7; c++) {
    let x = rand() * 512;
    let y = rand() * 512;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let s = 0; s < 10; s++) {
      x += (rand() - 0.5) * 48;
      y += (rand() - 0.5) * 48;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  for (let s = 0; s < 1600; s++) {
    ctx.fillStyle = `rgba(10, 10, 10, ${0.07 + rand() * 0.14})`;
    ctx.fillRect(rand() * 512, rand() * 512, 2, 2);
  }

  return configureTexture(canvas, repeat, repeat);
}

function createKitchenTileTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  const rand = mulberry32(808);
  const cell = 32;

  for (let y = 0; y < 256; y += cell) {
    for (let x = 0; x < 256; x += cell) {
      const even = ((x + y) / cell) % 2 === 0;
      const base = even ? 78 : 42;
      const jitter = Math.floor((rand() - 0.5) * 10);
      ctx.fillStyle = `rgb(${base + jitter}, ${base - 4 + jitter}, ${base - 10 + jitter})`;
      ctx.fillRect(x, y, cell, cell);
    }
  }
  for (let s = 0; s < 350; s++) {
    ctx.fillStyle = `rgba(16, 12, 9, ${0.08 + rand() * 0.16})`;
    ctx.fillRect(rand() * 256, rand() * 256, 2, 2);
  }
  return configureTexture(canvas, 3, 3);
}

function createCarpetTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  const rand = mulberry32(909);
  ctx.fillStyle = '#471e1c';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = '#7b5b32';
  ctx.lineWidth = 8;
  ctx.strokeRect(14, 14, 228, 228);
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, 200, 200);

  for (let i = 0; i < 600; i++) {
    ctx.fillStyle = `rgba(15, 8, 8, ${0.12 + rand() * 0.2})`;
    ctx.fillRect(rand() * 256, rand() * 256, 2, 2);
  }
  return configureTexture(canvas, 1, 1);
}

function createPrisonStoneTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  const rand = mulberry32(1010);

  ctx.fillStyle = '#252627';
  ctx.fillRect(0, 0, 512, 512);

  const rows = 8;
  const rowH = 512 / rows;
  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * 64;
    for (let x = -64; x < 512; x += 128) {
      const tone = Math.floor(42 + (rand() - 0.5) * 14);
      ctx.fillStyle = `rgb(${tone}, ${tone + 1}, ${tone + 3})`;
      ctx.fillRect(x + offset + 3, r * rowH + 3, 122, rowH - 6);
    }
  }
  for (let s = 0; s < 1000; s++) {
    ctx.fillStyle = `rgba(10, 10, 12, ${0.1 + rand() * 0.16})`;
    ctx.fillRect(rand() * 512, rand() * 512, 2, 2);
  }
  return configureTexture(canvas, 2, 1);
}

function createGarageShutterTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  const rand = mulberry32(1111);
  ctx.fillStyle = '#383b3e';
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 16) {
    ctx.fillStyle = 'rgba(20, 22, 24, 0.55)';
    ctx.fillRect(0, y, 256, 4);
    ctx.fillStyle = 'rgba(92, 96, 100, 0.25)';
    ctx.fillRect(0, y + 4, 256, 3);
  }
  for (let s = 0; s < 250; s++) {
    ctx.fillStyle = `rgba(88, 42, 20, ${0.1 + rand() * 0.22})`;
    ctx.fillRect(rand() * 256, rand() * 256, 3 + rand() * 6, 3);
  }
  return configureTexture(canvas, 1, 1);
}

function createPortraitFallbackTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  const grad = ctx.createRadialGradient(128, 110, 10, 128, 128, 145);
  grad.addColorStop(0, '#3a2c24');
  grad.addColorStop(1, '#120d0b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Eerie silhouette
  ctx.fillStyle = '#090706';
  ctx.beginPath();
  ctx.ellipse(128, 96, 42, 52, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(128, 215, 76, 68, 0, Math.PI, 0, false);
  ctx.fill();

  // Faint hollow eyes
  ctx.fillStyle = '#c8b28e';
  ctx.beginPath();
  ctx.arc(112, 92, 4, 0, Math.PI * 2);
  ctx.arc(144, 92, 4, 0, Math.PI * 2);
  ctx.fill();

  return configureTexture(canvas, 1, 1);
}

export class AnimatedTvStatic {
  public readonly canvas: HTMLCanvasElement;
  public readonly texture: THREE.CanvasTexture;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly imgData: ImageData;
  private photoImage: HTMLImageElement | null = null;
  private active = false;
  private timer = 0;

  constructor() {
    [this.canvas, this.ctx] = makeCanvas(128, 96);
    this.imgData = this.ctx.createImageData(128, 96);
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.drawOff();
  }

  public setStaticPhoto(img: HTMLImageElement): void {
    this.photoImage = img;
  }

  public setActive(on: boolean): void {
    this.active = on;
    if (!on) {
      this.drawOff();
    }
  }

  private drawOff(): void {
    this.ctx.fillStyle = '#0c0e0e';
    this.ctx.fillRect(0, 0, 128, 96);
    this.texture.needsUpdate = true;
  }

  public update(dt: number): void {
    if (!this.active) return;
    this.timer += dt;
    if (this.timer < 0.06) return;
    this.timer = 0;

    const data = this.imgData.data;
    for (let i = 0; i < data.length; i += 4) {
      const v = Math.floor(Math.random() * 215);
      data[i] = v;
      data[i + 1] = v;
      data[i + 2] = Math.min(255, v + 12);
      data[i + 3] = 255;
    }
    this.ctx.putImageData(this.imgData, 0, 0);

    // Occasional VHS horizontal tear bar
    this.ctx.fillStyle = 'rgba(220, 235, 240, 0.45)';
    this.ctx.fillRect(0, Math.floor(Math.random() * 90), 128, 5);

    // Ghostly photo flash if user added tv_static_photo.*
    if (this.photoImage && Math.random() > 0.58) {
      this.ctx.save();
      this.ctx.globalAlpha = 0.72;
      this.ctx.drawImage(this.photoImage, 0, 0, 128, 96);
      this.ctx.restore();
    }

    this.texture.needsUpdate = true;
  }
}

function drawGrannyFaceOnCanvas(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  jumpscare: boolean,
): void {
  const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, 8, w * 0.5, h * 0.5, w * 0.6);
  grad.addColorStop(0, jumpscare ? '#c9bfa8' : '#b7ad98');
  grad.addColorStop(0.7, jumpscare ? '#6e5e50' : '#736558');
  grad.addColorStop(1, '#1a1412');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Deep wrinkles & sunken cheeks
  ctx.strokeStyle = 'rgba(30, 18, 15, 0.55)';
  ctx.lineWidth = jumpscare ? 3 : 2;
  for (let i = 0; i < 6; i++) {
    const y = h * (0.24 + i * 0.045);
    ctx.beginPath();
    ctx.moveTo(w * 0.25, y);
    ctx.quadraticCurveTo(w * 0.5, y + (i % 2 === 0 ? 5 : -3), w * 0.75, y);
    ctx.stroke();
  }

  // Hollow eye sockets + piercing pale/red pupils
  for (const ex of [w * 0.34, w * 0.66]) {
    ctx.fillStyle = '#0e0909';
    ctx.beginPath();
    ctx.ellipse(ex, h * 0.42, w * 0.11, h * 0.09, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = jumpscare ? '#e32626' : '#f0eadb';
    ctx.beginPath();
    ctx.arc(ex, h * 0.42, jumpscare ? w * 0.042 : w * 0.032, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#050505';
    ctx.beginPath();
    ctx.arc(ex, h * 0.42, w * 0.015, 0, Math.PI * 2);
    ctx.fill();
  }

  // Gaunt nose shadow
  ctx.fillStyle = 'rgba(25, 16, 14, 0.65)';
  ctx.beginPath();
  ctx.moveTo(w * 0.5, h * 0.44);
  ctx.lineTo(w * 0.45, h * 0.6);
  ctx.lineTo(w * 0.55, h * 0.6);
  ctx.closePath();
  ctx.fill();

  // Jagged open horror mouth
  ctx.fillStyle = '#120707';
  ctx.beginPath();
  ctx.ellipse(
    w * 0.5,
    h * 0.76,
    w * (jumpscare ? 0.24 : 0.16),
    h * (jumpscare ? 0.14 : 0.075),
    0,
    0,
    Math.PI * 2,
  );
  ctx.fill();

  ctx.fillStyle = '#d4cab4';
  const teeth = 6;
  for (let t = 0; t < teeth; t++) {
    const tx = w * (0.37 + t * 0.048);
    ctx.fillRect(tx, h * 0.69, w * 0.028, h * 0.045);
    ctx.fillRect(tx + 2, h * 0.8, w * 0.024, h * 0.04);
  }
}

export function createGrannyFaceFallbackTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  drawGrannyFaceOnCanvas(ctx, 256, 256, false);
  return configureTexture(canvas, 1, 1);
}

export function createGrannyJumpscareDataUrl(): string {
  const [canvas, ctx] = makeCanvas(512, 512);
  drawGrannyFaceOnCanvas(ctx, 512, 512, true);
  return canvas.toDataURL('image/png');
}

export function createTeacherParkFallbackTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#d3b89c';
  ctx.fillRect(0, 0, 256, 256);

  // Subtle hair border at top
  ctx.fillStyle = '#292421';
  ctx.fillRect(0, 0, 256, 46);

  // Round glasses
  ctx.strokeStyle = '#1f1d1b';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(82, 118, 30, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(174, 118, 30, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(112, 118);
  ctx.lineTo(144, 118);
  ctx.stroke();

  // Closed peaceful sleeping eyes
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(82, 120, 14, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(174, 120, 14, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  // Nose & gentle sleeping mouth + mustache shadow
  ctx.fillStyle = '#b49272';
  ctx.fillRect(120, 128, 16, 28);
  ctx.fillStyle = '#2f2925';
  ctx.fillRect(98, 170, 60, 8);
  ctx.fillStyle = '#5c3b36';
  ctx.beginPath();
  ctx.ellipse(128, 194, 12, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  return configureTexture(canvas, 1, 1);
}

export function createZzzSpriteTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 128);
  ctx.clearRect(0, 0, 256, 128);
  ctx.font = 'bold 54px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#d7e2ec';
  ctx.strokeStyle = '#12151a';
  ctx.lineWidth = 6;
  ctx.strokeText('Zzz...', 128, 82);
  ctx.fillText('Zzz...', 128, 82);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createEnding1FallbackDataUrl(): string {
  const [canvas, ctx] = makeCanvas(640, 360);
  const grad = ctx.createLinearGradient(0, 0, 0, 360);
  grad.addColorStop(0, '#090b10');
  grad.addColorStop(0.6, '#14171f');
  grad.addColorStop(1, '#1c1816');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 640, 360);

  // Moonlight & dark asphalt road
  ctx.fillStyle = '#c8d6e6';
  ctx.beginPath();
  ctx.arc(520, 72, 26, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#141313';
  ctx.beginPath();
  ctx.moveTo(220, 175);
  ctx.lineTo(420, 175);
  ctx.lineTo(640, 360);
  ctx.lineTo(0, 360);
  ctx.closePath();
  ctx.fill();

  // Road center dashes
  ctx.fillStyle = '#8b794a';
  ctx.fillRect(316, 195, 8, 22);
  ctx.fillRect(314, 240, 12, 34);
  ctx.fillRect(311, 298, 18, 50);

  // Speeding car silhouette + bright red taillights
  ctx.fillStyle = '#2d3730';
  ctx.fillRect(235, 165, 170, 56);
  ctx.fillRect(262, 134, 116, 36);
  ctx.fillStyle = '#e62c2c';
  ctx.fillRect(245, 182, 24, 12);
  ctx.fillRect(371, 182, 24, 12);

  // Granny sprinting furiously behind on the road!
  ctx.fillStyle = '#181110';
  ctx.fillRect(298, 244, 44, 72);
  ctx.fillStyle = '#cfc3ad';
  ctx.beginPath();
  ctx.arc(320, 228, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d92828';
  ctx.fillRect(311, 222, 5, 5);
  ctx.fillRect(324, 222, 5, 5);
  // Bat raised
  ctx.strokeStyle = '#4e311d';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(342, 262);
  ctx.lineTo(372, 222);
  ctx.stroke();

  return canvas.toDataURL('image/png');
}

export function createEnding2FallbackDataUrl(): string {
  const [canvas, ctx] = makeCanvas(640, 360);
  ctx.fillStyle = '#171310';
  ctx.fillRect(0, 0, 640, 360);

  // Checkered kitchen floor & broken metal sink
  ctx.fillStyle = '#2c251f';
  ctx.fillRect(0, 250, 640, 110);
  ctx.fillStyle = '#5c6066';
  ctx.fillRect(90, 180, 190, 115);
  ctx.fillStyle = '#3d4146';
  ctx.fillRect(104, 192, 162, 42);
  // Dent & water puddle
  ctx.strokeStyle = '#9ea6b0';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(130, 190);
  ctx.lineTo(155, 222);
  ctx.lineTo(205, 208);
  ctx.stroke();

  // Granny clutching her injured crimson hand
  ctx.fillStyle = '#2a1f1c';
  ctx.fillRect(350, 140, 96, 175);
  ctx.fillStyle = '#cfc3ad';
  ctx.beginPath();
  ctx.arc(398, 108, 38, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#110a0a';
  ctx.beginPath();
  ctx.arc(384, 102, 5, 0, Math.PI * 2);
  ctx.arc(412, 102, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(398, 128, 14, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // Hurt hand & blood splash
  ctx.fillStyle = '#c92626';
  ctx.beginPath();
  ctx.arc(335, 210, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d9b594';
  ctx.fillRect(324, 196, 22, 28);

  return canvas.toDataURL('image/png');
}

export function createBloodPuddleTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  const rand = mulberry32(3301);
  ctx.clearRect(0, 0, 256, 256);

  // Outer wet blood stain lobes (organic silhouette)
  const lobes = [
    [122, 128, 78, 62, 0.25],
    [82, 92, 46, 36, -0.4],
    [164, 152, 54, 42, 0.55],
    [146, 82, 34, 28, -0.2],
    [92, 174, 42, 30, 0.3],
  ];
  for (const [cx, cy, rx, ry, rot] of lobes) {
    const grad = ctx.createRadialGradient(cx, cy, rx * 0.15, cx, cy, Math.max(rx, ry));
    grad.addColorStop(0, 'rgba(68, 4, 6, 0.96)');
    grad.addColorStop(0.55, 'rgba(116, 10, 12, 0.88)');
    grad.addColorStop(0.85, 'rgba(138, 18, 18, 0.48)');
    grad.addColorStop(1, 'rgba(90, 8, 8, 0)');
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Dark coagulated core + streaks + scattered blood droplets
  const core = ctx.createRadialGradient(120, 126, 6, 120, 126, 48);
  core.addColorStop(0, 'rgba(38, 2, 3, 0.95)');
  core.addColorStop(1, 'rgba(85, 6, 8, 0)');
  ctx.fillStyle = core;
  ctx.fillRect(60, 60, 130, 140);

  for (let i = 0; i < 42; i++) {
    const a = rand() * Math.PI * 2;
    const d = 55 + rand() * 58;
    const sx = 126 + Math.cos(a) * d;
    const sy = 128 + Math.sin(a) * d;
    const r = 1.8 + rand() * 5.2;
    ctx.fillStyle = `rgba(${78 + Math.floor(rand() * 48)}, 7, 9, ${0.42 + rand() * 0.45})`;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle wet specular highlights
  ctx.fillStyle = 'rgba(220, 120, 120, 0.16)';
  ctx.beginPath();
  ctx.ellipse(106, 112, 16, 6, -0.35, 0, Math.PI * 2);
  ctx.fill();

  return configureTexture(canvas, 1, 1);
}

export function createBloodDripTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  const rand = mulberry32(4417);
  ctx.clearRect(0, 0, 256, 256);

  // Upper smear rim near bathtub edge
  const rimGrad = ctx.createLinearGradient(0, 0, 0, 52);
  rimGrad.addColorStop(0, 'rgba(92, 6, 8, 0.92)');
  rimGrad.addColorStop(0.5, 'rgba(116, 12, 14, 0.65)');
  rimGrad.addColorStop(1, 'rgba(92, 6, 8, 0)');
  ctx.fillStyle = rimGrad;
  ctx.fillRect(18, 0, 220, 52);

  // Irregular dripping rivulets of varying lengths & thicknesses
  for (let i = 0; i < 24; i++) {
    const x = 22 + rand() * 212;
    const len = 38 + rand() * 195;
    const w = 2.5 + rand() * 7.5;
    const g = ctx.createLinearGradient(x, 6, x, len);
    g.addColorStop(0, 'rgba(72, 4, 6, 0.94)');
    g.addColorStop(0.65, 'rgba(118, 10, 12, 0.85)');
    g.addColorStop(1, 'rgba(105, 8, 10, 0.15)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.roundRect(x - w / 2, 4, w, len, w * 0.5);
    ctx.fill();

    // Rounded heavy droplet tip
    ctx.fillStyle = 'rgba(54, 3, 5, 0.92)';
    ctx.beginPath();
    ctx.arc(x, 4 + len, w * 0.62, 0, Math.PI * 2);
    ctx.fill();
  }

  return configureTexture(canvas, 1, 1);
}

export function createClueMirrorTexture(digit: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  const rand = mulberry32(5502);
  const g = ctx.createLinearGradient(0, 0, 256, 256);
  g.addColorStop(0, '#4f555b');
  g.addColorStop(0.5, '#353a3f');
  g.addColorStop(1, '#202428');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);

  // Diagonal aged glass reflection
  ctx.fillStyle = 'rgba(215, 224, 232, 0.10)';
  ctx.beginPath();
  ctx.moveTo(22, 0);
  ctx.lineTo(106, 0);
  ctx.lineTo(256, 175);
  ctx.lineTo(256, 235);
  ctx.closePath();
  ctx.fill();

  // Frosted condensation / dust mist backing behind finger-traced digit
  const fog = ctx.createRadialGradient(178, 178, 10, 178, 178, 68);
  fog.addColorStop(0, 'rgba(182, 190, 196, 0.22)');
  fog.addColorStop(1, 'rgba(50, 54, 58, 0)');
  ctx.fillStyle = fog;
  ctx.fillRect(90, 90, 166, 166);

  // Hand-traced blurred digit in dust/condensation
  ctx.save();
  ctx.translate(182, 180);
  ctx.rotate(-0.07);
  ctx.shadowColor = 'rgba(205, 214, 222, 0.35)';
  ctx.shadowBlur = 7;
  ctx.fillStyle = 'rgba(216, 224, 230, 0.44)';
  ctx.font = 'bold 68px serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(digit), 0, 0);
  ctx.restore();

  // Heavy dust & smudge filter overlay ON TOP of the digit & glass
  for (let i = 0; i < 65; i++) {
    ctx.fillStyle = `rgba(98, 92, 82, ${0.05 + rand() * 0.11})`;
    ctx.beginPath();
    ctx.arc(rand() * 256, rand() * 256, 6 + rand() * 22, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 240; i++) {
    ctx.fillStyle = `rgba(210, 200, 186, ${0.04 + rand() * 0.12})`;
    ctx.fillRect(rand() * 256, rand() * 256, 1.5, 1.5);
  }

  // Oxidized mirror vignette & dark corner grime
  const vig = ctx.createRadialGradient(128, 128, 56, 128, 128, 165);
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(1, 'rgba(18, 16, 14, 0.52)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(155, 138, 114, 0.42)';
  ctx.lineWidth = 3;
  ctx.strokeRect(18, 18, 220, 220);

  return configureTexture(canvas, 1, 1);
}

export function createBlankMirrorTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  const rand = mulberry32(5509);
  const g = ctx.createLinearGradient(0, 0, 256, 256);
  g.addColorStop(0, '#4a5056');
  g.addColorStop(1, '#22262a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = 'rgba(220, 230, 240, 0.09)';
  ctx.fillRect(36, 0, 42, 256);
  for (let i = 0; i < 45; i++) {
    ctx.fillStyle = `rgba(92, 86, 78, ${0.06 + rand() * 0.1})`;
    ctx.beginPath();
    ctx.arc(rand() * 256, rand() * 256, 8 + rand() * 20, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(120, 24, 24, 0.34)';
  ctx.lineWidth = 4;
  ctx.strokeRect(14, 14, 228, 228);
  return configureTexture(canvas, 1, 1);
}

export function createClueFaucetTexture(digit: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  const rand = mulberry32(6103);
  ctx.fillStyle = '#2d3439';
  ctx.fillRect(0, 0, 256, 256);

  // Foggy steam blotch + blood-tinted faucet drip droplet + smeared digit
  const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 122);
  grad.addColorStop(0, 'rgba(170, 182, 192, 0.26)');
  grad.addColorStop(1, 'rgba(20, 22, 26, 0.28)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Faucet icon top-left
  ctx.fillStyle = '#8b96a0';
  ctx.fillRect(42, 46, 48, 12);
  ctx.fillRect(78, 46, 12, 28);
  ctx.fillStyle = '#a62626';
  ctx.beginPath();
  ctx.arc(84, 90, 8, 0, Math.PI * 2);
  ctx.fill();

  // Softly faded blood-smeared digit behind bathroom mist
  ctx.save();
  ctx.shadowColor = 'rgba(165, 34, 34, 0.45)';
  ctx.shadowBlur = 6;
  ctx.fillStyle = 'rgba(196, 56, 56, 0.56)';
  ctx.font = 'bold 78px serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(digit), 152, 154);
  ctx.restore();

  // Grime & condensation overlay
  for (let i = 0; i < 45; i++) {
    ctx.fillStyle = `rgba(115, 118, 122, ${0.06 + rand() * 0.1})`;
    ctx.beginPath();
    ctx.arc(rand() * 256, rand() * 256, 8 + rand() * 22, 0, Math.PI * 2);
    ctx.fill();
  }

  return configureTexture(canvas, 1, 1);
}

export function createClueSpiderWallTexture(digit: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  const rand = mulberry32(7207);
  ctx.fillStyle = '#201b17';
  ctx.fillRect(0, 0, 256, 256);

  // Faint spider chalk/scratch silhouette
  ctx.strokeStyle = 'rgba(208, 194, 170, 0.54)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(76, 86, 16, 0, Math.PI * 2);
  ctx.stroke();
  for (const dir of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(76 + dir * 12, 78 + i * 5);
      ctx.lineTo(76 + dir * 34, 62 + i * 16);
      ctx.stroke();
    }
  }

  // Faint chalk digit scratched next to spider
  ctx.save();
  ctx.shadowColor = 'rgba(220, 208, 186, 0.3)';
  ctx.shadowBlur = 5;
  ctx.fillStyle = 'rgba(218, 205, 184, 0.52)';
  ctx.font = 'bold 82px serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(digit), 166, 148);
  ctx.restore();

  for (let i = 0; i < 55; i++) {
    ctx.fillStyle = `rgba(42, 34, 28, ${0.12 + rand() * 0.16})`;
    ctx.beginPath();
    ctx.arc(rand() * 256, rand() * 256, 8 + rand() * 24, 0, Math.PI * 2);
    ctx.fill();
  }

  return configureTexture(canvas, 1, 1);
}

export function createKeypadOrderSketchTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(384, 160);
  ctx.fillStyle = '#b9a788';
  ctx.fillRect(0, 0, 384, 160);
  ctx.strokeStyle = '#332419';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, 368, 144);

  // 1) Mirror icon
  ctx.strokeRect(32, 34, 64, 88);
  ctx.beginPath();
  ctx.moveTo(46, 48);
  ctx.lineTo(82, 108);
  ctx.stroke();

  // Arrow 1->2
  ctx.beginPath();
  ctx.moveTo(114, 80);
  ctx.lineTo(140, 80);
  ctx.lineTo(132, 72);
  ctx.moveTo(140, 80);
  ctx.lineTo(132, 88);
  ctx.stroke();

  // 2) Faucet + drop icon
  ctx.fillStyle = '#332419';
  ctx.fillRect(158, 52, 46, 12);
  ctx.fillRect(192, 52, 12, 26);
  ctx.fillStyle = '#8c2020';
  ctx.beginPath();
  ctx.arc(198, 96, 8, 0, Math.PI * 2);
  ctx.fill();

  // Arrow 2->3
  ctx.beginPath();
  ctx.moveTo(228, 80);
  ctx.lineTo(254, 80);
  ctx.lineTo(246, 72);
  ctx.moveTo(254, 80);
  ctx.lineTo(246, 88);
  ctx.stroke();

  // 3) Spider icon
  ctx.fillStyle = '#241812';
  ctx.beginPath();
  ctx.arc(312, 80, 14, 0, Math.PI * 2);
  ctx.fill();
  for (const d of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(312 + d * 10, 72 + i * 5);
      ctx.lineTo(312 + d * 32, 58 + i * 15);
      ctx.stroke();
    }
  }

  return configureTexture(canvas, 1, 1);
}

export function createTeacherSpeechTexture(
  text = '자는데 조용히 해주시와요~',
): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 192);
  ctx.clearRect(0, 0, 512, 192);

  // Comic-horror speech bubble
  ctx.save();
  ctx.fillStyle = 'rgba(246, 236, 218, 0.96)';
  ctx.strokeStyle = '#241416';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.roundRect(18, 16, 476, 120, 26);
  ctx.fill();
  ctx.stroke();

  // Speech tail pointing down to Teacher Park
  ctx.beginPath();
  ctx.moveTo(222, 134);
  ctx.lineTo(246, 178);
  ctx.lineTo(286, 134);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cover internal tail seam line
  ctx.fillRect(216, 124, 78, 14);

  ctx.fillStyle = '#261113';
  ctx.font = 'bold 31px "Pretendard", "Noto Sans KR", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 76);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createCalendar69Texture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 320);
  // Aged yellowed paper calendar
  ctx.fillStyle = '#c8baa0';
  ctx.fillRect(0, 0, 256, 320);

  // Header band
  ctx.fillStyle = '#5c1418';
  ctx.fillRect(10, 10, 236, 56);
  ctx.fillStyle = '#f3e5cf';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('6월', 128, 39);

  // Calendar day grid (7 columns x 5 rows)
  ctx.strokeStyle = 'rgba(42, 32, 24, 0.24)';
  ctx.lineWidth = 1.5;
  ctx.font = 'bold 16px sans-serif';
  let day = 1;
  let circleX = 0;
  let circleY = 0;
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 7; col++) {
      const cx = 28 + col * 32;
      const cy = 94 + row * 36;
      ctx.strokeRect(cx - 15, cy - 16, 30, 32);
      if ((row > 0 || col >= 1) && day <= 30) {
        ctx.fillStyle = col === 0 ? '#7d1b1e' : '#2b2018';
        ctx.fillText(String(day), cx, cy + 1);
        if (day === 9) {
          circleX = cx;
          circleY = cy + 1;
        }
        day++;
      }
    }
  }

  // Thick hand-drawn crimson circle around 9 (6월 9일 -> 69)
  if (circleX > 0) {
    ctx.strokeStyle = '#a8141a';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.ellipse(circleX, circleY, 18, 17, -0.15, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Handwritten reminder at bottom connecting rice bowls hint to temp
  ctx.fillStyle = '#5f181a';
  ctx.font = 'bold 19px serif';
  ctx.fillText('밥 한 그릇에 1°C', 128, 290);

  return configureTexture(canvas, 1, 1);
}

export function createWallScratch69Texture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  ctx.clearRect(0, 0, 256, 256);

  ctx.save();
  ctx.translate(128, 128);
  ctx.rotate(-0.08);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Scratched plaster halo
  ctx.font = 'bold 124px Georgia, serif';
  ctx.strokeStyle = 'rgba(20, 12, 12, 0.55)';
  ctx.lineWidth = 10;
  ctx.strokeText('69', 0, 0);

  // Dried-blood / soot fingernail gouge fill
  ctx.fillStyle = 'rgba(116, 22, 24, 0.52)';
  ctx.fillText('69', 0, 0);

  // Scratch lines across the wall plaster
  ctx.strokeStyle = 'rgba(18, 10, 10, 0.45)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(-78 + i * 18, -56 + (i % 2) * 14);
    ctx.lineTo(-42 + i * 24, 58 - (i % 3) * 12);
    ctx.stroke();
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createSubtleHintTexture(lines: string[]): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 192);
  ctx.fillStyle = '#2b221b';
  ctx.fillRect(0, 0, 256, 192);
  ctx.strokeStyle = 'rgba(205, 185, 152, 0.25)';
  ctx.lineWidth = 3;
  ctx.strokeRect(10, 10, 236, 172);

  ctx.fillStyle = 'rgba(218, 198, 165, 0.82)';
  const fontSize = lines.length >= 3 ? 17 : 20;
  const lineStep = lines.length >= 3 ? 34 : 40;
  ctx.font = `bold ${fontSize}px "Noto Serif KR", Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  lines.forEach((line, idx) => {
    const y = 96 + (idx - (lines.length - 1) / 2) * lineStep;
    ctx.fillText(line, 128, y);
  });

  return configureTexture(canvas, 1, 1);
}

export function createHouseTextures(maxAnisotropy = 1): HouseTextureSet {
  const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));
  const srcCanvas = (tex: THREE.CanvasTexture): HTMLCanvasElement =>
    tex.image as HTMLCanvasElement;

  const woodFloor = createWoodFloorTexture();
  const wallpaper = createWallpaperTexture();
  const ceiling = createCeilingTexture();
  const walnutWood = createWalnutWoodTexture();
  const fabric = createFabricTexture();
  const rustedMetal = createRustedMetalTexture();
  const windowGlass = createWindowGlassTexture();
  const paperNote = createPaperNoteTexture();
  const bloodTile = createBloodTileTexture();
  const concreteFloor = createConcreteTexture(1201, 44, 4);
  const concreteWall = createConcreteTexture(1202, 54, 2);
  const kitchenTile = createKitchenTileTexture();
  const carpet = createCarpetTexture();
  const prisonStone = createPrisonStoneTexture();
  const garageShutter = createGarageShutterTexture();
  const portraitFallback = createPortraitFallbackTexture();

  const woodFloorPbr = buildPbrMapsFromCanvas(
    srcCanvas(woodFloor),
    256,
    3,
    3,
    2.4,
    (_r, _g, _b, luma) =>
      luma < 0.11
        ? { height: 0.08, roughness: 0.92 }
        : {
            height: 0.35 + luma * 0.65,
            roughness: clamp01(Math.min(0.78, 0.56 + (1 - luma) * 0.22)),
          },
  );

  const wallpaperPbr = buildPbrMapsFromCanvas(
    srcCanvas(wallpaper),
    256,
    2,
    1,
    1.4,
    (_r, _g, _b, luma) =>
      luma < 0.16
        ? { height: 0.35, roughness: 0.68 }
        : {
            height: 0.55 + luma * 0.35,
            roughness: clamp01(Math.min(0.92, 0.84 + (1 - luma) * 0.08)),
          },
  );

  const ceilingPbr = buildPbrMapsFromCanvas(
    srcCanvas(ceiling),
    256,
    2,
    2,
    1.8,
    (_r, _g, _b, luma) =>
      luma < 0.13
        ? { height: 0.12, roughness: 0.96 }
        : {
            height: 0.45 + luma * 0.4,
            roughness: clamp01(Math.min(0.96, 0.86 + (1 - luma) * 0.1)),
          },
  );

  const walnutWoodPbr = buildPbrMapsFromCanvas(
    srcCanvas(walnutWood),
    256,
    1,
    1,
    1.6,
    (_r, _g, _b, luma) => ({
      height: 0.3 + luma * 0.7,
      roughness: clamp01(Math.min(0.76, Math.max(0.52, 0.52 + (1 - luma) * 0.24))),
    }),
  );

  const fabricPbr = buildPbrMapsFromCanvas(
    srcCanvas(fabric),
    256,
    2,
    2,
    1.3,
    (_r, _g, _b, luma) => ({
      height: 0.3 + luma * 0.65,
      roughness: clamp01(Math.min(0.96, 0.86 + (1 - luma) * 0.1)),
    }),
  );

  const rustedMetalPbr = buildPbrMapsFromCanvas(
    srcCanvas(rustedMetal),
    256,
    1,
    1,
    2.4,
    (r, _g, b, luma) => {
      if (r - b > 18) {
        return { height: 0.25 + luma * 0.35, roughness: 0.84, metalness: 0.18 };
      }
      if (luma < 0.16) {
        return { height: 0.18, roughness: 0.76, metalness: 0.35 };
      }
      return { height: 0.55 + luma * 0.45, roughness: 0.36, metalness: 0.9 };
    },
    true,
  );

  const bloodTilePbr = buildPbrMapsFromCanvas(
    srcCanvas(bloodTile),
    256,
    2,
    2,
    2.8,
    (r, g, _b, luma) => {
      if (r > g * 1.35 && r > 42) {
        return { height: 0.68, roughness: 0.13 };
      }
      if (luma < 0.16) {
        return { height: 0.06, roughness: 0.94 };
      }
      return {
        height: 0.52 + luma * 0.35,
        roughness: clamp01(Math.min(0.44, Math.max(0.3, 0.3 + (1 - luma) * 0.18))),
      };
    },
  );

  const concreteFloorPbr = buildPbrMapsFromCanvas(
    srcCanvas(concreteFloor),
    256,
    4,
    4,
    2.1,
    (_r, _g, _b, luma) => {
      if (luma < 0.11) return { height: 0.1, roughness: 0.94 };
      if (luma < 0.155) return { height: 0.38, roughness: 0.56 };
      return { height: 0.45 + luma * 0.45, roughness: 0.88 };
    },
  );

  const concreteWallPbr = buildPbrMapsFromCanvas(
    srcCanvas(concreteWall),
    256,
    2,
    2,
    2.1,
    (_r, _g, _b, luma) => {
      if (luma < 0.13) return { height: 0.12, roughness: 0.94 };
      if (luma < 0.185) return { height: 0.4, roughness: 0.62 };
      return { height: 0.45 + luma * 0.45, roughness: 0.88 };
    },
  );

  const kitchenTilePbr = buildPbrMapsFromCanvas(
    srcCanvas(kitchenTile),
    256,
    3,
    3,
    2.0,
    (_r, _g, _b, luma) =>
      luma < 0.18
        ? { height: 0.18, roughness: 0.88 }
        : {
            height: 0.45 + luma * 0.45,
            roughness: clamp01(Math.min(0.52, Math.max(0.36, 0.36 + (1 - luma) * 0.18))),
          },
  );

  const carpetPbr = buildPbrMapsFromCanvas(
    srcCanvas(carpet),
    256,
    1,
    1,
    1.4,
    (_r, _g, _b, luma) => ({
      height: 0.35 + luma * 0.6,
      roughness: clamp01(Math.min(0.96, 0.88 + (1 - luma) * 0.08)),
    }),
  );

  const prisonStonePbr = buildPbrMapsFromCanvas(
    srcCanvas(prisonStone),
    256,
    2,
    1,
    2.9,
    (_r, _g, _b, luma) =>
      luma < 0.15
        ? { height: 0.08, roughness: 0.94 }
        : {
            height: 0.45 + luma * 0.55,
            roughness: clamp01(Math.min(0.94, Math.max(0.82, 0.82 + (1 - luma) * 0.12))),
          },
  );

  const garageShutterPbr = buildPbrMapsFromCanvas(
    srcCanvas(garageShutter),
    256,
    1,
    1,
    3.2,
    (r, _g, b, luma) =>
      r - b > 18
        ? { height: 0.28 + luma * 0.45, roughness: 0.82, metalness: 0.2 }
        : { height: 0.25 + luma * 0.75, roughness: 0.4, metalness: 0.82 },
    true,
  );

  const set: HouseTextureSet = {
    woodFloor,
    woodFloorNormal: woodFloorPbr.normal,
    woodFloorRoughness: woodFloorPbr.surface,
    wallpaper,
    wallpaperNormal: wallpaperPbr.normal,
    wallpaperRoughness: wallpaperPbr.surface,
    ceiling,
    ceilingNormal: ceilingPbr.normal,
    ceilingRoughness: ceilingPbr.surface,
    walnutWood,
    walnutWoodNormal: walnutWoodPbr.normal,
    walnutWoodRoughness: walnutWoodPbr.surface,
    fabric,
    fabricNormal: fabricPbr.normal,
    fabricRoughness: fabricPbr.surface,
    rustedMetal,
    rustedMetalNormal: rustedMetalPbr.normal,
    rustedMetalRm: rustedMetalPbr.surface,
    windowGlass,
    paperNote,
    bloodTile,
    bloodTileNormal: bloodTilePbr.normal,
    bloodTileRoughness: bloodTilePbr.surface,
    concreteFloor,
    concreteFloorNormal: concreteFloorPbr.normal,
    concreteFloorRoughness: concreteFloorPbr.surface,
    concreteWall,
    concreteWallNormal: concreteWallPbr.normal,
    concreteWallRoughness: concreteWallPbr.surface,
    kitchenTile,
    kitchenTileNormal: kitchenTilePbr.normal,
    kitchenTileRoughness: kitchenTilePbr.surface,
    carpet,
    carpetNormal: carpetPbr.normal,
    carpetRoughness: carpetPbr.surface,
    prisonStone,
    prisonStoneNormal: prisonStonePbr.normal,
    prisonStoneRoughness: prisonStonePbr.surface,
    garageShutter,
    garageShutterNormal: garageShutterPbr.normal,
    garageShutterRm: garageShutterPbr.surface,
    portraitFallback,
  };
  if (maxAnisotropy > 1) {
    const aniso = Math.min(4, maxAnisotropy);
    for (const tex of Object.values(set)) {
      tex.anisotropy = aniso;
      tex.needsUpdate = true;
    }
  }
  return set;
}

function smoothstep01(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Generates an RGBA procedural flashlight lens cookie texture buffer.
 * Guarantees pure black `(0, 0, 0, 255)` for `r >= 0.95` to prevent square
 * frustum edge artifacts on Three.js SpotLight projections.
 */
export function buildFlashlightCookieData(size = 256): Uint8Array {
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y += 1) {
    const ny = ((y + 0.5) / size) * 2 - 1;
    for (let x = 0; x < size; x += 1) {
      const nx = ((x + 0.5) / size) * 2 - 1;
      const idx = (y * size + x) * 4;
      const r = Math.hypot(nx, ny);

      if (r >= 0.95) {
        data[idx] = 0;
        data[idx + 1] = 0;
        data[idx + 2] = 0;
        data[idx + 3] = 255;
        continue;
      }

      // Outer frustum fade strictly reaches 0 by r = 0.95
      const outerMask = 1 - smoothstep01(0.68, 0.95, r);
      // Focused central hotspot + secondary spill apron
      const hotspot = 1 - smoothstep01(0.06, 0.38, r);
      const spill = 1 - smoothstep01(0.24, 0.86, r);
      // Subtle fresnel / reflector lens rings + organic dusty smudge
      const angle = Math.atan2(ny, nx);
      const ringA = Math.exp(-((r - 0.39) * (r - 0.39)) / 0.0022) * 0.09;
      const ringB = Math.exp(-((r - 0.63) * (r - 0.63)) / 0.0045) * 0.06;
      const lensSmudge =
        0.95 +
        0.05 *
          (Math.sin(angle * 3 + r * 5.5) * 0.55 +
            Math.cos(nx * 9.0 - ny * 7.5) * 0.45);

      const intensity = Math.max(
        0,
        Math.min(
          1,
          (hotspot * 0.78 + spill * 0.42 + ringA + ringB) * outerMask * lensSmudge,
        ),
      );

      // Subtle optical chromatic warmth in center vs amber-neutral outer corona
      const rimShift = smoothstep01(0.25, 0.85, r);
      const red = Math.round(intensity * 255);
      const green = Math.round(intensity * (250 - rimShift * 14));
      const blue = Math.round(intensity * (238 - rimShift * 30));

      data[idx] = Math.max(0, Math.min(255, red));
      data[idx + 1] = Math.max(0, Math.min(255, green));
      data[idx + 2] = Math.max(0, Math.min(255, blue));
      data[idx + 3] = 255;
    }
  }
  return data;
}

export function createFlashlightCookieTexture(size = 256): THREE.DataTexture {
  const data = buildFlashlightCookieData(size);
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}
