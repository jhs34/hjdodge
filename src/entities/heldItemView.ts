import * as THREE from 'three';
import type { ItemId } from '../types/game';
import { createPickupMesh } from '../world/buildHouseScene';

export class HeldItemView {
  public readonly root = new THREE.Group();
  private readonly models = new Map<ItemId, THREE.Group>();
  private currentItem: ItemId | null = null;

  constructor(camera: THREE.Camera) {
    this.root.position.set(0.28, -0.17, -0.46);

    // Subtle dark silhouette sleeve behind held object
    const wristMat = new THREE.MeshPhongMaterial({
      color: 0x3b312a,
      shininess: 6,
    });
    const forearm = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.08, 0.24),
      wristMat,
    );
    forearm.position.set(0.05, -0.07, 0.14);
    forearm.rotation.set(0.2, -0.15, 0);
    this.root.add(forearm);

    const ids: ItemId[] = ['key1', 'key2', 'car_key', 'needle', 'water_jug'];
    for (const id of ids) {
      const mesh = createPickupMesh(id);
      if (id === 'water_jug') {
        mesh.scale.setScalar(0.5);
        mesh.position.set(0, -0.09, -0.02);
        mesh.rotation.y = -0.35;
      } else if (id === 'needle') {
        mesh.scale.setScalar(0.78);
        mesh.rotation.set(0.15, Math.PI / 2, 0.15);
        mesh.position.set(0, 0.01, -0.02);
      } else {
        mesh.scale.setScalar(0.62);
        mesh.rotation.set(0.35, -0.45, 0.2);
        mesh.position.set(-0.01, 0.01, -0.02);
      }
      mesh.visible = false;
      this.root.add(mesh);
      this.models.set(id, mesh);
    }

    this.root.visible = false;
    camera.add(this.root);
  }

  public setHeldItem(itemId: ItemId | null): void {
    this.currentItem = itemId;
    this.root.visible = itemId !== null;
    for (const [id, mesh] of this.models.entries()) {
      mesh.visible = id === itemId;
    }
  }

  public update(walkBobPhase: number, isMoving: boolean, throwCharge: number): void {
    if (!this.currentItem) return;
    const bobY = isMoving ? Math.sin(walkBobPhase * 2) * 0.012 : 0;
    const bobX = isMoving ? Math.cos(walkBobPhase) * 0.01 : 0;
    const charge = Math.max(0, Math.min(1, throwCharge));

    // Wind up slightly back & upward when charging throw
    this.root.position.set(
      0.28 + bobX + charge * 0.04,
      -0.17 + bobY + charge * 0.06,
      -0.46 + charge * 0.09,
    );
    this.root.rotation.set(charge * 0.35, 0, -charge * 0.15);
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
