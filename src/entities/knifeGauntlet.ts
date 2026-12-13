import * as THREE from 'three';
import type { Vec3 } from '../types/game';
import { FLOOR_B1_Y } from '../world/houseLayout';

export interface KnifeBlade {
  z: number;
  y: number;
  speed: number;
  phase: number;
  x: number;
  dir: 1 | -1;
  mesh: THREE.Group;
}

export class KnifeGauntlet {
  public readonly root = new THREE.Group();
  public readonly blades: KnifeBlade[] = [];
  private elapsed = 0;
  private hitCooldownSec = 0;
  private whooshCooldownSec = 0;

  constructor(scene: THREE.Scene) {
    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0xdbe3ea,
      emissive: 0x2b1212,
      emissiveIntensity: 0.2,
      roughness: 0.18,
      metalness: 0.92,
    });
    const handleMat = new THREE.MeshStandardMaterial({
      color: 0x452818,
      roughness: 0.68,
      metalness: 0.0,
    });

    const configs: Array<[number, number, number]> = [
      [8.4, 2.05, 0.0],
      [11.4, 2.35, 2.1],
      [14.4, 2.2, 4.2],
    ];

    for (const [z, speed, phase] of configs) {
      const grp = new THREE.Group();
      const handle = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.05, 0.05),
        handleMat,
      );
      handle.position.x = -0.18;
      grp.add(handle);

      const steel = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.08, 0.02),
        bladeMat,
      );
      steel.position.x = 0.12;
      grp.add(steel);

      const tip = new THREE.Mesh(
        new THREE.ConeGeometry(0.045, 0.14, 4),
        bladeMat,
      );
      tip.rotation.z = -Math.PI / 2;
      tip.position.x = 0.39;
      grp.add(tip);

      const y = FLOOR_B1_Y + 1.15;
      grp.position.set(-2.75, y, z);
      this.root.add(grp);

      this.blades.push({
        z,
        y,
        speed,
        phase,
        x: -2.75,
        dir: 1,
        mesh: grp,
      });
    }

    scene.add(this.root);
  }

  public reset(): void {
    this.elapsed = 0;
    this.hitCooldownSec = 0;
    this.whooshCooldownSec = 0;
  }

  public setVisible(visible: boolean): void {
    this.root.visible = visible;
  }

  public update(
    dt: number,
    playerPos: Vec3,
    canHit: boolean,
  ): { hitPlayer: boolean; whooshed: boolean } {
    this.elapsed += dt;
    if (this.hitCooldownSec > 0) {
      this.hitCooldownSec = Math.max(0, this.hitCooldownSec - dt);
    }
    if (this.whooshCooldownSec > 0) {
      this.whooshCooldownSec = Math.max(0, this.whooshCooldownSec - dt);
    }

    let hitPlayer = false;
    let whooshed = false;
    const inKnifeRoom =
      playerPos.y < -2.0 &&
      playerPos.x >= -9.5 &&
      playerPos.x <= 4.0 &&
      playerPos.z >= 5.5 &&
      playerPos.z <= 18.5;

    for (const blade of this.blades) {
      const arg = this.elapsed * blade.speed + blade.phase;
      blade.x = -2.75 + Math.sin(arg) * 5.6;
      blade.dir = Math.cos(arg) >= 0 ? 1 : -1;

      blade.mesh.position.x = blade.x;
      blade.mesh.rotation.y = blade.dir === 1 ? 0 : Math.PI;
      blade.mesh.rotation.x += dt * 4.0;

      if (!inKnifeRoom) continue;

      const dz = Math.abs(playerPos.z - blade.z);
      const dx = Math.abs(playerPos.x - blade.x);

      if (dz < 1.15 && dx < 1.4 && this.whooshCooldownSec <= 0) {
        whooshed = true;
        this.whooshCooldownSec = 0.75;
      }

      if (canHit && this.hitCooldownSec <= 0 && dz < 0.56 && dx < 0.52) {
        this.hitCooldownSec = 1.15;
        hitPlayer = true;
      }
    }

    return { hitPlayer, whooshed };
  }

  public dispose(): void {
    this.root.removeFromParent();
    this.root.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        if (!Array.isArray(obj.material)) obj.material.dispose();
      }
    });
  }
}
