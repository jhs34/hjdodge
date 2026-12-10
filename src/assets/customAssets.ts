import * as THREE from 'three';
import type { CustomAssetManifest } from '../types/game';

let cachedManifest: CustomAssetManifest | null = null;
const textureLoader = new THREE.TextureLoader();

export async function loadCustomAssetManifest(): Promise<CustomAssetManifest> {
  if (cachedManifest) return cachedManifest;

  const url = `${import.meta.env.BASE_URL}assets/custom/manifest.json`;
  try {
    const res = await fetch(url, { cache: 'no-cache' });
    if (!res.ok) {
      cachedManifest = { images: {}, audio: {}, video: {} };
      return cachedManifest;
    }
    const parsed = (await res.json()) as CustomAssetManifest;
    cachedManifest = {
      images: parsed.images ?? {},
      audio: parsed.audio ?? {},
      video: parsed.video ?? {},
      generatedAt: parsed.generatedAt,
    };
  } catch {
    cachedManifest = { images: {}, audio: {}, video: {} };
  }
  return cachedManifest;
}

export function resolveAssetUrl(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}

export async function loadCustomTextureOrFallback(
  slot: string,
  fallbackFactory: () => THREE.Texture,
): Promise<THREE.Texture> {
  const manifest = await loadCustomAssetManifest();
  const relPath = manifest.images[slot];
  if (!relPath) {
    return fallbackFactory();
  }

  return new Promise((resolve) => {
    textureLoader.load(
      resolveAssetUrl(relPath),
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        resolve(tex);
      },
      undefined,
      () => resolve(fallbackFactory()),
    );
  });
}
