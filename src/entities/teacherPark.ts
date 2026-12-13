import * as THREE from 'three';
import { loadCustomTextureOrFallback } from '../assets/customAssets';
import {
  createTeacherParkFallbackTexture,
  createTeacherSpeechTexture,
  createZzzSpriteTexture,
} from '../assets/proceduralTextures';
import type { Vec3 } from '../types/game';
import { FLOOR_B1_Y } from '../world/houseLayout';

export type TeacherState = 'SLEEPING' | 'SWINGING' | 'COOLDOWN';

export const STORAGE_COT_POS = { x: 9.4, z: 11.6 };

export const STORAGE_DOOR_WAYPOINT: Vec3 = {
  x: 12.8,
  y: FLOOR_B1_Y,
  z: 5.4,
};

export const STORAGE_EJECT_POS: Vec3 = {
  x: 12.8,
  y: FLOOR_B1_Y,
  z: 3.4,
};

export interface TeacherUpdateContext {
  playerPos: Vec3;
  playerSprinting: boolean;
  madeLoudNoiseInStorage: boolean;
}

export interface TeacherUpdateResult {
  justWoke: boolean;
  ejectPlayer: boolean;
  snored: boolean;
}

export class TeacherPark {
  public readonly root = new THREE.Group();
  public state: TeacherState = 'SLEEPING';

  private readonly bodyPivot = new THREE.Group();
  private readonly bambooPivot = new THREE.Group();
  private readonly zzzSprite: THREE.Sprite;
  private readonly speechSprite: THREE.Sprite | null = null;

  private stateTimer = 0;
  private snoreTimer = 1.2;
  private speechTimer = 0;
  private elapsed = 0;

  constructor(scene: THREE.Scene) {
    const sweaterMat = new THREE.MeshStandardMaterial({
      color: 0x3b4d3e,
      roughness: 0.88,
      metalness: 0.0,
    });
    const pantsMat = new THREE.MeshStandardMaterial({
      color: 0x2a2b2e,
      roughness: 0.9,
      metalness: 0.0,
    });
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xd1b395,
      roughness: 0.72,
      metalness: 0.0,
    });
    const bambooMat = new THREE.MeshStandardMaterial({
      color: 0xb7a05a,
      roughness: 0.56,
      metalness: 0.0,
    });
    const bambooJointMat = new THREE.MeshStandardMaterial({
      color: 0x6e5c2b,
      roughness: 0.68,
      metalness: 0.0,
    });

    this.root.position.set(STORAGE_COT_POS.x, FLOOR_B1_Y, STORAGE_COT_POS.z);
    this.root.add(this.bodyPivot);

    const legs = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.72, 0.22),
      pantsMat,
    );
    legs.position.set(0, 0.36, 0);
    this.bodyPivot.add(legs);

    const torso = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.62, 0.26),
      sweaterMat,
    );
    torso.position.set(0, 1.02, 0);
    this.bodyPivot.add(torso);

    const head = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.34, 0.32),
      skinMat,
    );
    head.position.set(0, 1.52, 0);
    this.bodyPivot.add(head);

    const hasDom = typeof document !== 'undefined';
    const fallbackTex = hasDom ? createTeacherParkFallbackTexture() : null;
    const faceMat = new THREE.MeshStandardMaterial(
      fallbackTex
        ? {
            map: fallbackTex,
            emissive: 0xffffff,
            emissiveMap: fallbackTex,
            emissiveIntensity: 0.3,
            roughness: 0.68,
            metalness: 0.0,
          }
        : { color: 0xd1b395, roughness: 0.68, metalness: 0.0 },
    );
    const facePlane = new THREE.Mesh(
      new THREE.PlaneGeometry(0.3, 0.32),
      faceMat,
    );
    facePlane.position.set(0, 1.52, 0.164);
    this.bodyPivot.add(facePlane);

    if (hasDom && fallbackTex) {
      void loadCustomTextureOrFallback('teacher_park', () => fallbackTex).then(
        (tex) => {
          faceMat.map = tex;
          faceMat.needsUpdate = true;
        },
      );
    }

    // Right arm holding segmented bamboo stick
    this.bambooPivot.position.set(0.3, 1.24, 0.04);
    const arm = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.45, 0.11),
      sweaterMat,
    );
    arm.position.y = -0.2;
    this.bambooPivot.add(arm);

    const stick = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.03, 1.15, 8),
      bambooMat,
    );
    stick.rotation.x = Math.PI / 2.3;
    stick.position.set(0, -0.42, 0.46);
    this.bambooPivot.add(stick);

    for (const d of [0.22, 0.48, 0.74]) {
      const joint = new THREE.Mesh(
        new THREE.CylinderGeometry(0.033, 0.033, 0.03, 8),
        bambooJointMat,
      );
      joint.rotation.x = Math.PI / 2.3;
      joint.position.set(0, -0.42 + (0.46 - d) * 0.2, d);
      this.bambooPivot.add(joint);
    }
    this.bodyPivot.add(this.bambooPivot);

    const zzzTex = hasDom ? createZzzSpriteTexture() : null;
    const zzzMat = new THREE.SpriteMaterial(
      zzzTex ? { map: zzzTex, transparent: true } : { transparent: true },
    );
    this.zzzSprite = new THREE.Sprite(zzzMat);
    this.zzzSprite.scale.set(0.75, 0.38, 1);
    this.zzzSprite.position.set(-0.65, 1.18, 0.05);
    this.root.add(this.zzzSprite);

    if (hasDom) {
      const speechTex = createTeacherSpeechTexture('자는데 조용히 해주시와요~');
      const speechMat = new THREE.SpriteMaterial({
        map: speechTex,
        transparent: true,
        depthTest: false,
      });
      this.speechSprite = new THREE.Sprite(speechMat);
      this.speechSprite.scale.set(2.15, 0.78, 1);
      this.speechSprite.position.set(0.4, 2.22, 0.9);
      this.speechSprite.visible = false;
      this.speechSprite.renderOrder = 10;
      this.root.add(this.speechSprite);
    }

    this.bodyPivot.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });

    this.applyPose();
    scene.add(this.root);
  }

  public reset(): void {
    this.state = 'SLEEPING';
    this.stateTimer = 0;
    this.snoreTimer = 1.2;
    this.speechTimer = 0;
    if (this.speechSprite) {
      this.speechSprite.visible = false;
    }
    this.applyPose();
  }

  public setVisible(visible: boolean): void {
    this.root.visible = visible;
  }

  public isPlayerInsideStorage(pos: Vec3): boolean {
    return (
      pos.y < -2.0 &&
      pos.x >= 6.3 &&
      pos.x <= 19.1 &&
      pos.z >= 5.5 &&
      pos.z <= 17.5
    );
  }

  private applyPose(): void {
    if (this.state === 'SLEEPING') {
      this.bodyPivot.rotation.set(-Math.PI / 2, 0, Math.PI / 2);
      this.bodyPivot.position.set(0.82, 0.72, 0);
      this.bambooPivot.position.set(0.3, 1.24, 0.38);
      this.bambooPivot.rotation.set(Math.PI - Math.PI / 2.3, 0, 0);
      this.zzzSprite.visible = true;
      if (this.speechSprite) {
        this.speechSprite.visible = false;
      }
      return;
    }

    // Awake swinging stance facing toward the storage doorway (+X/+Z)
    this.bodyPivot.rotation.set(0, 2.35, 0);
    this.bodyPivot.position.set(0.4, 0, 0.9);
    this.bambooPivot.position.set(0.3, 1.24, 0.04);
    this.bambooPivot.rotation.set(0, 0, 0);
    this.zzzSprite.visible = false;
  }

  public update(
    dt: number,
    ctx: TeacherUpdateContext,
  ): TeacherUpdateResult {
    this.elapsed += dt;
    const res: TeacherUpdateResult = {
      justWoke: false,
      ejectPlayer: false,
      snored: false,
    };

    const inStorage = this.isPlayerInsideStorage(ctx.playerPos);

    if (this.speechTimer > 0) {
      this.speechTimer = Math.max(0, this.speechTimer - dt);
      if (this.speechSprite) {
        if (this.speechTimer > 0) {
          this.speechSprite.visible = true;
          this.speechSprite.position.set(
            0.4 + Math.sin(this.elapsed * 22) * 0.04,
            2.22 + Math.abs(Math.sin(this.elapsed * 14)) * 0.1,
            0.9,
          );
          const popScale =
            this.speechTimer > 2.6
              ? Math.min(1.15, (2.8 - this.speechTimer) * 5.75 + 0.4)
              : 1.0 + Math.sin(this.elapsed * 18) * 0.04;
          this.speechSprite.scale.set(2.15 * popScale, 0.78 * popScale, 1);
        } else {
          this.speechSprite.visible = false;
        }
      }
    } else if (this.speechSprite && this.speechSprite.visible) {
      this.speechSprite.visible = false;
    }

    if (this.state === 'SLEEPING') {
      this.zzzSprite.position.y = 1.18 + Math.sin(this.elapsed * 2.2) * 0.1;

      this.snoreTimer -= dt;
      if (this.snoreTimer <= 0) {
        this.snoreTimer = 2.6;
        res.snored = true;
      }

      if (inStorage) {
        const distToCot = Math.hypot(
          ctx.playerPos.x - STORAGE_COT_POS.x,
          ctx.playerPos.z - STORAGE_COT_POS.z,
        );
        if (
          ctx.playerSprinting ||
          ctx.madeLoudNoiseInStorage ||
          distToCot < 1.45
        ) {
          this.state = 'SWINGING';
          this.stateTimer = 0.95;
          this.speechTimer = 2.8;
          this.applyPose();
          if (this.speechSprite) {
            this.speechSprite.visible = true;
          }
          res.justWoke = true;
          res.ejectPlayer = true;
          return res;
        }
      }
      return res;
    }

    if (this.state === 'SWINGING') {
      this.stateTimer -= dt;
      const swingT = 1 - Math.max(0, this.stateTimer / 0.95);
      this.bambooPivot.rotation.x = -1.6 + Math.sin(swingT * Math.PI * 2) * 1.45;
      if (this.stateTimer <= 0) {
        this.state = 'COOLDOWN';
        this.stateTimer = 8.0;
        this.bambooPivot.rotation.x = -0.35;
      }
      return res;
    }

    // COOLDOWN
    this.stateTimer -= dt;
    if (this.stateTimer <= 0 && !inStorage) {
      this.state = 'SLEEPING';
      this.snoreTimer = 1.2;
      this.applyPose();
    }
    return res;
  }

  public dispose(): void {
    this.root.removeFromParent();
    this.root.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        const disposeMat = (m: THREE.Material) => {
          if (
            m instanceof THREE.MeshBasicMaterial ||
            m instanceof THREE.MeshStandardMaterial
          ) {
            m.map?.dispose();
          }
          m.dispose();
        };
        if (Array.isArray(obj.material)) {
          obj.material.forEach(disposeMat);
        } else {
          disposeMat(obj.material);
        }
      } else if (obj instanceof THREE.Sprite) {
        obj.material.map?.dispose();
        obj.material.dispose();
      }
    });
  }
}
