import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import {
  buildFlashlightCookieData,
  createFlashlightCookieTexture,
} from '../assets/proceduralTextures';
import {
  AtmosphereFogController,
  FlashlightSwayRig,
  resolveTargetAtmosphere,
} from '../graphics/atmosphereAndFlashlight';
import {
  FLOOR_1F_Y,
  FLOOR_2F_Y,
  FLOOR_B1_Y,
} from '../world/houseLayout';

describe('Stage 3 flashlight cookie, sway rig, and floor atmosphere fog', () => {
  it('buildFlashlightCookieData has warm central hotspot and strict black borders for r >= 0.95', () => {
    const size = 64;
    const rgba = buildFlashlightCookieData(size);
    expect(rgba.length).toBe(size * size * 4);

    // Center pixel must form bright hotspot
    const mid = Math.floor(size / 2);
    const centerIdx = (mid * size + mid) * 4;
    expect(rgba[centerIdx]).toBeGreaterThan(210);
    expect(rgba[centerIdx + 1]).toBeGreaterThan(200);
    expect(rgba[centerIdx + 2]).toBeGreaterThan(180);
    expect(rgba[centerIdx + 3]).toBe(255);

    // Every texel with r >= 0.95 (including all four borders & corners) must be strictly (0,0,0,255)
    for (let y = 0; y < size; y += 1) {
      const ny = ((y + 0.5) / size) * 2 - 1;
      for (let x = 0; x < size; x += 1) {
        const nx = ((x + 0.5) / size) * 2 - 1;
        const r = Math.hypot(nx, ny);
        if (r >= 0.95) {
          const idx = (y * size + x) * 4;
          expect(rgba[idx]).toBe(0);
          expect(rgba[idx + 1]).toBe(0);
          expect(rgba[idx + 2]).toBe(0);
          expect(rgba[idx + 3]).toBe(255);
        }
      }
    }

    const tex = createFlashlightCookieTexture(size);
    expect(tex.colorSpace).toBe(THREE.SRGBColorSpace);
    expect(tex.wrapS).toBe(THREE.ClampToEdgeWrapping);
    expect(tex.wrapT).toBe(THREE.ClampToEdgeWrapping);
    expect(tex.magFilter).toBe(THREE.LinearFilter);
    expect(tex.minFilter).toBe(THREE.LinearFilter);
    tex.dispose();
  });

  it('FlashlightSwayRig wraps ±pi yaw deltas, clamps impulses, spring-settles, and pulls inward when hiding', () => {
    const rig = new FlashlightSwayRig();
    const standPos = new THREE.Vector3();
    const standTarget = new THREE.Vector3();
    rig.reset(Math.PI - 0.04, 0, false, standPos, standTarget);
    expect(standTarget.z).toBeLessThan(-1);

    // Turning across +pi -> -pi seam is only a tiny +0.08 rad delta, not -6.20 rad
    const seamPos = new THREE.Vector3();
    const seamTarget = new THREE.Vector3();
    rig.update(
      1 / 60,
      -Math.PI + 0.04,
      0,
      0,
      false,
      false,
      false,
      seamPos,
      seamTarget,
    );
    expect(Math.abs(seamTarget.x - standTarget.x)).toBeLessThan(0.25);

    // Extreme single-frame turn stays bounded by sway clamping
    const hugePos = new THREE.Vector3();
    const hugeTarget = new THREE.Vector3();
    rig.update(
      1 / 60,
      -Math.PI + 1.8,
      1.2,
      1.5,
      true,
      true,
      false,
      hugePos,
      hugeTarget,
    );
    expect(Math.abs(hugeTarget.x - standTarget.x)).toBeLessThan(0.65);
    expect(Math.abs(hugeTarget.y - standTarget.y)).toBeLessThan(0.65);

    // Steady holding settles back near neutral target
    for (let i = 0; i < 90; i += 1) {
      rig.update(1 / 30, 0, 0, 0, false, false, false, hugePos, hugeTarget);
    }
    expect(Math.abs(hugeTarget.x - standTarget.x)).toBeLessThan(0.02);
    expect(Math.abs(hugeTarget.y - standTarget.y)).toBeLessThan(0.02);

    // Hiding pulls flashlight origin inward toward center slit and damps motion
    const hidePos = new THREE.Vector3();
    const hideTarget = new THREE.Vector3();
    for (let i = 0; i < 60; i += 1) {
      rig.update(1 / 30, 0, 0, i * 0.4, true, false, true, hidePos, hideTarget);
    }
    expect(Math.abs(hidePos.x)).toBeLessThan(Math.abs(standPos.x));
    expect(hidePos.z).toBeGreaterThan(standPos.z);
  });

  it('resolveTargetAtmosphere distinguishes basement, upper floors, and ENDING_1 while syncing fog and background', () => {
    const color2f = new THREE.Color();
    const color1f = new THREE.Color();
    const colorB1 = new THREE.Color();
    const colorEnd1 = new THREE.Color();

    const dens2f = resolveTargetAtmosphere(FLOOR_2F_Y, 'PLAYING', color2f);
    const dens1f = resolveTargetAtmosphere(FLOOR_1F_Y, 'PLAYING', color1f);
    const densB1 = resolveTargetAtmosphere(FLOOR_B1_Y, 'PLAYING', colorB1);
    const densEnd1 = resolveTargetAtmosphere(FLOOR_B1_Y, 'ENDING_1', colorEnd1);

    expect(densB1).toBeGreaterThan(dens1f);
    expect(densB1).toBeGreaterThan(dens2f);
    expect(colorB1.b).toBeGreaterThan(colorB1.r);
    expect(densEnd1).toBeLessThan(densB1);
    expect(densEnd1).toBeLessThan(dens2f);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.01);
    scene.background = new THREE.Color(0x000000);

    const controller = new AtmosphereFogController();
    // Snap immediately onto 2F
    controller.update(scene, 0, FLOOR_2F_Y, 'PLAYING', true);
    const fog = scene.fog as THREE.FogExp2;
    const bg = scene.background as THREE.Color;
    expect(fog.density).toBeCloseTo(dens2f, 5);
    expect(bg.getHex()).toBe(fog.color.getHex());

    // Moving down to B1 interpolates smoothly rather than jumping in one small frame
    controller.update(scene, 0.05, FLOOR_B1_Y, 'PLAYING', false);
    expect(fog.density).toBeGreaterThan(dens2f);
    expect(fog.density).toBeLessThan(densB1);
    expect(bg.getHex()).toBe(fog.color.getHex());

    // After sustained updates in B1, fog converges onto B1 density & cold color
    for (let i = 0; i < 80; i += 1) {
      controller.update(scene, 0.05, FLOOR_B1_Y, 'PLAYING', false);
    }
    expect(fog.density).toBeCloseTo(densB1, 3);
    expect(fog.color.b).toBeCloseTo(colorB1.b, 3);
    expect(bg.getHex()).toBe(fog.color.getHex());
  });
});
