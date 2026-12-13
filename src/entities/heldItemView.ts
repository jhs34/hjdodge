import * as THREE from 'three';
import type { ItemId } from '../types/game';
import { createPickupMesh } from '../world/buildHouseScene';

function disposeObjectResources(root: THREE.Object3D): void {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      const disposeMat = (m: THREE.Material) => {
        if (
          m instanceof THREE.MeshBasicMaterial ||
          m instanceof THREE.MeshStandardMaterial
        ) {
          m.map?.dispose();
        }
        if (m instanceof THREE.MeshStandardMaterial) {
          m.normalMap?.dispose();
          m.roughnessMap?.dispose();
          m.metalnessMap?.dispose();
        }
        m.dispose();
      };
      if (Array.isArray(obj.material)) {
        obj.material.forEach(disposeMat);
      } else {
        disposeMat(obj.material);
      }
    }
  });
}

export class HeldItemView {
  public readonly overlayScene = new THREE.Scene();
  public readonly overlayCamera = new THREE.PerspectiveCamera(54, 16 / 9, 0.03, 4.0);

  private readonly anchor = new THREE.Group();
  private currentItem: ItemId | null = null;
  private itemGroup: THREE.Group | null = null;
  private restPos = new THREE.Vector3(0.28, -0.22, -0.46);
  private restRot = new THREE.Euler(0.16, -0.35, 0.08);
  private aspect = 16 / 9;

  constructor(_camera?: THREE.Camera) {
    const hemi = new THREE.HemisphereLight(0xf6e8d2, 0x453a31, 1.55);
    const keyLight = new THREE.DirectionalLight(0xffe7c4, 1.2);
    keyLight.position.set(1.2, 1.6, 1.5);
    this.overlayScene.add(hemi, keyLight);

    this.anchor.position.copy(this.restPos);
    this.anchor.rotation.copy(this.restRot);
    this.overlayScene.add(this.anchor);
  }

  public setAspect(aspect: number): void {
    this.aspect = Math.max(0.3, aspect);
    this.overlayCamera.aspect = this.aspect;
    this.overlayCamera.updateProjectionMatrix();
  }

  public setEnvironment(env: THREE.Texture | null, intensity = 0.55): void {
    this.overlayScene.environment = env;
    this.overlayScene.environmentIntensity = intensity;
  }

  public isVisible(): boolean {
    return this.currentItem !== null && this.itemGroup !== null;
  }

  public setHeldItem(itemId: ItemId | null): void {
    if (this.currentItem === itemId) return;
    this.currentItem = itemId;

    if (this.itemGroup) {
      this.anchor.remove(this.itemGroup);
      disposeObjectResources(this.itemGroup);
      this.itemGroup = null;
    }

    if (!itemId) return;

    const grp = createPickupMesh(itemId);
    if (itemId === 'water_jug') {
      grp.scale.setScalar(0.56);
      this.restPos.set(0.28, -0.25, -0.5);
      this.restRot.set(0.08, -0.45, 0.04);
    } else if (itemId === 'needle') {
      grp.scale.setScalar(0.92);
      this.restPos.set(0.25, -0.19, -0.42);
      this.restRot.set(-0.32, -0.22, 0.14);
    } else if (itemId === 'car_key') {
      grp.scale.setScalar(1.0);
      this.restPos.set(0.24, -0.21, -0.42);
      this.restRot.set(0.24, -0.4, 0.18);
    } else {
      grp.scale.setScalar(0.95);
      this.restPos.set(0.25, -0.21, -0.42);
      this.restRot.set(0.22, -0.36, 0.15);
    }

    this.itemGroup = grp;
    this.anchor.add(grp);
    this.anchor.position.copy(this.restPos);
    this.anchor.rotation.copy(this.restRot);
  }

  public update(
    bobPhase: number,
    isMoving: boolean,
    throwCharge = 0,
  ): void {
    if (!this.itemGroup) return;
    const bobAmp = isMoving ? 0.014 : 0.003;
    const swayX = isMoving ? Math.cos(bobPhase * 0.5) * 0.012 : 0;
    const swayY = Math.sin(bobPhase) * bobAmp;
    const chargeBack = throwCharge * 0.08;
    const chargeLift = throwCharge * 0.06;

    const xScale = this.aspect < 1 ? Math.max(0.42, this.aspect * 1.15) : 1;
    this.anchor.position.set(
      this.restPos.x * xScale + swayX,
      this.restPos.y + swayY + chargeLift,
      this.restPos.z + chargeBack,
    );
    this.anchor.rotation.set(
      this.restRot.x - throwCharge * 0.48,
      this.restRot.y + throwCharge * 0.12,
      this.restRot.z + (isMoving ? Math.sin(bobPhase * 0.5) * 0.04 : 0),
    );
  }

  public dispose(): void {
    if (this.itemGroup) {
      this.anchor.remove(this.itemGroup);
      disposeObjectResources(this.itemGroup);
      this.itemGroup = null;
    }
    this.currentItem = null;
  }
}
