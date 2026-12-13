import * as THREE from 'three';
import { loadCustomTextureOrFallback } from '../assets/customAssets';
import {
  createGrannyFaceFallbackTexture,
  createZzzSpriteTexture,
} from '../assets/proceduralTextures';
import type { Vec3 } from '../types/game';
import type { GrannyState } from './grannyAI';

export class GrannyVisual {
  public readonly root = new THREE.Group();
  private readonly bodyPivot = new THREE.Group();
  private readonly headGroup = new THREE.Group();
  private readonly leftArm = new THREE.Group();
  private readonly rightArm = new THREE.Group();
  private readonly leftLeg = new THREE.Group();
  private readonly rightLeg = new THREE.Group();
  private readonly statusRingMat: THREE.MeshBasicMaterial;
  private readonly statusRing: THREE.Mesh;
  private readonly stuckNeedle = new THREE.Group();
  private readonly chaseEyeMat: THREE.MeshBasicMaterial;
  private readonly chaseEyes: THREE.Mesh[] = [];
  private readonly zzzSprite: THREE.Sprite;

  private walkPhase = 0;

  constructor(scene: THREE.Scene) {
    const dressMat = new THREE.MeshStandardMaterial({
      color: 0x3b2c26,
      roughness: 0.9,
      metalness: 0.0,
    });
    const shawlMat = new THREE.MeshStandardMaterial({
      color: 0x261c1a,
      roughness: 0.92,
      metalness: 0.0,
    });
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0x766c5d,
      roughness: 0.72,
      metalness: 0.0,
    });
    const hairMat = new THREE.MeshStandardMaterial({
      color: 0x4e4b48,
      roughness: 0.88,
      metalness: 0.0,
    });
    const headShellMat = new THREE.MeshStandardMaterial({
      color: 0x1d1b1c,
      roughness: 0.9,
      metalness: 0.0,
    });
    const batMat = new THREE.MeshStandardMaterial({
      color: 0x4b2f1c,
      roughness: 0.62,
      metalness: 0.0,
    });

    this.root.add(this.bodyPivot);

    // Legs (pivoted at hips y = 0.65)
    for (const [leg, lx] of [
      [this.leftLeg, -0.13],
      [this.rightLeg, 0.13],
    ] as const) {
      leg.position.set(lx, 0.65, 0);
      const shin = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.62, 0.15),
        shawlMat,
      );
      shin.position.y = -0.32;
      leg.add(shin);
      this.bodyPivot.add(leg);
    }

    // Long tattered skirt + hunched torso
    const skirt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.34, 0.72, 10),
      dressMat,
    );
    skirt.position.y = 0.62;
    this.bodyPivot.add(skirt);

    const torso = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.56, 0.28),
      shawlMat,
    );
    torso.position.set(0, 1.15, 0.04);
    torso.rotation.x = 0.14; // Hunched posture
    this.bodyPivot.add(torso);

    // Stuck glowing needle protruding from upper chest when hit
    const needleMat = new THREE.MeshBasicMaterial({ color: 0x8ef0ff });
    const nShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 0.32, 8),
      needleMat,
    );
    nShaft.rotation.x = Math.PI / 2.2;
    this.stuckNeedle.add(nShaft);
    this.stuckNeedle.position.set(-0.08, 1.24, 0.24);
    this.stuckNeedle.visible = false;
    this.bodyPivot.add(this.stuckNeedle);

    // Left arm
    this.leftArm.position.set(-0.29, 1.36, 0.04);
    const lArmMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.56, 0.11),
      skinMat,
    );
    lArmMesh.position.y = -0.26;
    this.leftArm.add(lArmMesh);
    this.bodyPivot.add(this.leftArm);

    // Right arm holding Granny's wooden bat (+Z forward)
    this.rightArm.position.set(0.29, 1.36, 0.04);
    const rArmMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.56, 0.11),
      skinMat,
    );
    rArmMesh.position.y = -0.26;
    this.rightArm.add(rArmMesh);
    const bat = new THREE.Mesh(
      new THREE.CylinderGeometry(0.038, 0.022, 0.68, 8),
      batMat,
    );
    bat.rotation.x = Math.PI / 2.2;
    bat.position.set(0, -0.5, 0.26);
    this.rightArm.add(bat);
    this.bodyPivot.add(this.rightArm);

    // Head + Custom photo face plane facing +Z
    this.headGroup.position.set(0, 1.58, 0.1);
    const headBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.36, 0.32),
      headShellMat,
    );
    this.headGroup.add(headBox);

    const bun = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 8, 8),
      hairMat,
    );
    bun.position.set(0, 0.08, -0.18);
    this.headGroup.add(bun);

    const hairCap = new THREE.Mesh(
      new THREE.BoxGeometry(0.33, 0.1, 0.3),
      hairMat,
    );
    hairCap.position.set(0, 0.16, -0.025);
    this.headGroup.add(hairCap);

    const fallbackTex = createGrannyFaceFallbackTexture();
    const faceMat = new THREE.MeshStandardMaterial({
      map: fallbackTex,
      emissive: 0xffffff,
      emissiveMap: fallbackTex,
      emissiveIntensity: 0.24,
      roughness: 0.64,
      metalness: 0.0,
    });
    const facePlane = new THREE.Mesh(
      new THREE.PlaneGeometry(0.324, 0.364),
      faceMat,
    );
    facePlane.position.set(0, 0, 0.163);
    this.headGroup.add(facePlane);

    this.chaseEyeMat = new THREE.MeshBasicMaterial({ color: 0xff2e2e });
    const eyeGeo = new THREE.SphereGeometry(0.022, 8, 8);
    for (const ex of [-0.056, 0.056]) {
      const eye = new THREE.Mesh(eyeGeo, this.chaseEyeMat);
      eye.position.set(ex, 0.018, 0.168);
      eye.visible = false;
      this.headGroup.add(eye);
      this.chaseEyes.push(eye);
    }

    void loadCustomTextureOrFallback('granny_face', () => fallbackTex).then(
      (tex) => {
        faceMat.map = tex;
        faceMat.emissiveMap = tex;
        faceMat.needsUpdate = true;
        if (tex !== fallbackTex) {
          fallbackTex.dispose();
        }
      },
    );

    this.bodyPivot.add(this.headGroup);

    // Subtle ground aura ring only visible when trapped/stunned
    this.statusRingMat = new THREE.MeshBasicMaterial({
      color: 0xd9a13b,
      transparent: true,
      opacity: 0.75,
      side: THREE.DoubleSide,
    });
    this.statusRing = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.56, 20),
      this.statusRingMat,
    );
    this.statusRing.rotation.x = -Math.PI / 2;
    this.statusRing.position.y = 0.03;
    this.statusRing.visible = false;
    this.root.add(this.statusRing);

    const zzzMat = new THREE.SpriteMaterial({
      map: createZzzSpriteTexture(),
      transparent: true,
    });
    this.zzzSprite = new THREE.Sprite(zzzMat);
    this.zzzSprite.position.set(0, 1.45, -0.75);
    this.zzzSprite.scale.set(0.6, 0.35, 1);
    this.zzzSprite.visible = false;
    this.root.add(this.zzzSprite);

    this.root.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        const isOverlay =
          obj === this.statusRing ||
          obj.parent === this.stuckNeedle ||
          this.chaseEyes.includes(obj);
        if (!isOverlay) {
          obj.castShadow = true;
          obj.receiveShadow = true;
        }
      }
    });

    scene.add(this.root);
  }

  public setStuckNeedleVisible(visible: boolean): void {
    this.stuckNeedle.visible = visible;
  }

  public setChasing(chasing: boolean): void {
    for (const eye of this.chaseEyes) {
      eye.visible = chasing;
    }
  }

  public update(
    dt: number,
    pos: Vec3,
    yaw: number,
    state: GrannyState,
    moveSpeed: number,
  ): void {
    this.root.position.set(pos.x, pos.y, pos.z);
    this.root.rotation.y = yaw;
    this.setChasing(state === 'CHASE' || state === 'RUSH_TO_BED');
    this.zzzSprite.visible = false;

    if (state === 'SLEEPING') {
      this.walkPhase += dt * 2.2;
      this.bodyPivot.rotation.set(-Math.PI / 2, 0, 0);
      this.bodyPivot.position.set(0, 0.88 + Math.sin(this.walkPhase) * 0.015, 0.75);
      this.leftLeg.rotation.x = 0;
      this.rightLeg.rotation.x = 0;
      this.leftArm.rotation.x = 0;
      this.rightArm.rotation.x = 0;
      this.statusRing.visible = false;
      this.zzzSprite.visible = true;
      this.zzzSprite.position.set(0, 1.45 + Math.sin(this.walkPhase) * 0.1, -0.75);
      return;
    }

    if (state === 'STUNNED') {
      // Collapsed forward onto floor for 30s
      this.bodyPivot.rotation.set(Math.PI / 2.1, 0, 0);
      this.bodyPivot.position.set(0, 0.24, -0.4);
      this.statusRing.visible = true;
      this.statusRingMat.color.setHex(0x47b5d1);
      return;
    }

    this.bodyPivot.position.set(0, 0, 0);

    if (state === 'TRAPPED') {
      this.walkPhase += dt * 16;
      this.bodyPivot.rotation.set(0.08, 0, Math.sin(this.walkPhase) * 0.08);
      this.leftArm.rotation.x = -0.8 + Math.sin(this.walkPhase) * 0.25;
      this.rightArm.rotation.x = -0.9 - Math.sin(this.walkPhase) * 0.25;
      this.statusRing.visible = true;
      this.statusRingMat.color.setHex(0xc93a3a);
      return;
    }

    this.statusRing.visible = false;
    this.bodyPivot.rotation.set(0, 0, 0);

    if (state === 'DORMANT') {
      this.leftLeg.rotation.x = 0;
      this.rightLeg.rotation.x = 0;
      this.leftArm.rotation.x = 0;
      this.rightArm.rotation.x = -0.2;
      return;
    }

    // Walking / Chasing / Rushing gait
    this.walkPhase += dt * moveSpeed * 4.2;
    const swing = Math.sin(this.walkPhase) * 0.55;
    this.leftLeg.rotation.x = swing;
    this.rightLeg.rotation.x = -swing;
    this.leftArm.rotation.x = -swing * 0.65;
    this.rightArm.rotation.x =
      state === 'CHASE' || state === 'RUSH_TO_BED'
        ? -1.05 + Math.sin(this.walkPhase * 1.3) * 0.28
        : -0.35 + swing * 0.4;
    this.bodyPivot.position.y = Math.abs(Math.sin(this.walkPhase)) * 0.045;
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
