import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import {
  buildNormalDataFromHeights,
  packRoughnessMetalnessData,
} from '../assets/proceduralTextures';
import { KnifeGauntlet } from '../entities/knifeGauntlet';
import { TeacherPark } from '../entities/teacherPark';
import {
  createBatteryPickupMesh,
  createPickupMesh,
} from '../world/buildHouseScene';

function collectMeshes(root: THREE.Object3D): THREE.Mesh[] {
  const meshes: THREE.Mesh[] = [];
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      meshes.push(obj);
    }
  });
  return meshes;
}

describe('PBR procedural data encoders & MeshStandardMaterial migration', () => {
  it('buildNormalDataFromHeights outputs flat tangent normal (128,128,255,255) for uniform heights', () => {
    const heights = new Float32Array(16).fill(0.5);
    const rgba = buildNormalDataFromHeights(heights, 4, 4, 2.5);

    expect(rgba.length).toBe(16 * 4);
    for (let i = 0; i < rgba.length; i += 4) {
      expect(rgba[i]).toBe(128);
      expect(rgba[i + 1]).toBe(128);
      expect(rgba[i + 2]).toBe(255);
      expect(rgba[i + 3]).toBe(255);
    }
  });

  it('buildNormalDataFromHeights follows OpenGL +Y up bevels aligned with flipY = true and stays normalized', () => {
    const size = 16;
    const heights = new Float32Array(size * size).fill(1.0);
    // Horizontal recessed groove along y = 8
    for (let x = 0; x < size; x++) {
      heights[8 * size + x] = 0.0;
    }

    const rgba = buildNormalDataFromHeights(heights, size, size, 2.0);

    // Upper edge row (y = 7) slopes downward into groove -> negative Y (< 128)
    const upperOffset = (7 * size + 4) * 4;
    expect(rgba[upperOffset]).toBe(128);
    expect(rgba[upperOffset + 1]).toBeLessThan(128);

    // Lower edge row (y = 9): hUp(y=8)=0, hDown(y=10)=1 -> ny = (hDown - hUp) > 0 (> 128)
    const lowerOffset = (9 * size + 4) * 4;
    expect(rgba[lowerOffset]).toBe(128);
    expect(rgba[lowerOffset + 1]).toBeGreaterThan(128);

    // Every encoded normal vector must be unit length within byte rounding tolerance
    for (let i = 0; i < rgba.length; i += 4) {
      const nx = (rgba[i] / 255) * 2 - 1;
      const ny = (rgba[i + 1] / 255) * 2 - 1;
      const nz = (rgba[i + 2] / 255) * 2 - 1;
      const len = Math.hypot(nx, ny, nz);
      expect(len).toBeGreaterThan(0.97);
      expect(len).toBeLessThan(1.03);
      expect(rgba[i + 3]).toBe(255);
    }
  });

  it('packRoughnessMetalnessData writes G=roughness, B=metalness with [0,1] clamping', () => {
    const roughness = new Float32Array([0.0, 0.5, 1.4, -0.2]);
    const metalness = new Float32Array([0.2, 0.9, -0.5, 2.0]);

    const rgba = packRoughnessMetalnessData(roughness, metalness, 2, 2);
    expect(Array.from(rgba.slice(0, 4))).toEqual([255, 0, 51, 255]);
    expect(Array.from(rgba.slice(4, 8))).toEqual([255, 128, 229, 255]);
    expect(Array.from(rgba.slice(8, 12))).toEqual([255, 255, 0, 255]);
    expect(Array.from(rgba.slice(12, 16))).toEqual([255, 0, 255, 255]);

    const nonMetal = packRoughnessMetalnessData(roughness, null, 2, 2);
    expect(nonMetal[2]).toBe(0);
    expect(nonMetal[6]).toBe(0);
  });

  it('migrated entities and pickups use MeshStandardMaterial instead of legacy MeshPhongMaterial', () => {
    const scene = new THREE.Scene();
    const teacher = new TeacherPark(scene);
    const knives = new KnifeGauntlet(scene);
    const key = createPickupMesh('key1');
    const jug = createPickupMesh('water_jug');
    const battery = createBatteryPickupMesh();

    for (const root of [teacher.root, knives.root, key, jug, battery]) {
      const meshes = collectMeshes(root);
      expect(meshes.length).toBeGreaterThan(0);
      let hasStandard = false;
      for (const mesh of meshes) {
        const mats = Array.isArray(mesh.material)
          ? mesh.material
          : [mesh.material];
        for (const mat of mats) {
          expect(mat instanceof THREE.MeshPhongMaterial).toBe(false);
          if (mat instanceof THREE.MeshStandardMaterial) {
            hasStandard = true;
          }
        }
      }
      expect(hasStandard).toBe(true);
    }

    teacher.dispose();
    knives.dispose();
  });
});
