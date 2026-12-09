import * as THREE from 'three';
import type { SoundEngine } from '../audio/soundEngine';
import type { GrannyVisual } from '../entities/grannyModel';
import type { BuiltHouseScene } from '../world/buildHouseScene';
import { FLOOR_1F_Y, FLOOR_B1_Y } from '../world/houseLayout';

export type ActiveEndingKind = 'ENDING_1' | 'ENDING_2' | null;

export interface CutsceneTickResult {
  finished: ActiveEndingKind;
  toast?: string;
}

export class EndingCutsceneController {
  public active: ActiveEndingKind = null;
  private elapsed = 0;
  private stageFlags = new Set<string>();

  public startEnding1(
    builtScene: BuiltHouseScene,
    grannyVisual: GrannyVisual,
    sound: SoundEngine,
  ): void {
    this.active = 'ENDING_1';
    this.elapsed = 0;
    this.stageFlags.clear();

    builtScene.setCutsceneFloorMode('ENDING_1');
    builtScene.carHeadlightMat.color.setHex(0xffffd4);
    builtScene.carHeadlightBeam.visible = true;
    builtScene.carTrunkPivot.rotation.z = 0;
    for (const wheel of builtScene.carWheels) {
      wheel.rotation.z = 0;
    }

    grannyVisual.root.visible = true;
    grannyVisual.setStuckNeedleVisible(false);
    grannyVisual.update(
      0,
      { x: 3.5, y: FLOOR_B1_Y, z: -5.4 },
      -Math.PI / 2,
      'CHASE',
      0,
    );

    sound.playCarIgnition();
  }

  public startEnding2(
    builtScene: BuiltHouseScene,
    grannyVisual: GrannyVisual,
    sound: SoundEngine,
  ): void {
    this.active = 'ENDING_2';
    this.elapsed = 0;
    this.stageFlags.clear();

    builtScene.setCutsceneFloorMode('ENDING_2');
    grannyVisual.root.visible = true;
    grannyVisual.setStuckNeedleVisible(false);
    grannyVisual.update(
      0,
      { x: -13.0, y: FLOOR_1F_Y, z: -3.4 },
      -Math.PI / 2,
      'CHASE',
      0,
    );

    sound.playItemDrop();
  }

  public reset(): void {
    this.active = null;
    this.elapsed = 0;
    this.stageFlags.clear();
  }

  public update(
    dt: number,
    camera: THREE.PerspectiveCamera,
    builtScene: BuiltHouseScene,
    grannyVisual: GrannyVisual,
    sound: SoundEngine,
  ): CutsceneTickResult {
    if (!this.active) return { finished: null };
    this.elapsed += dt;

    if (this.active === 'ENDING_1') {
      return this.updateEnding1(dt, camera, builtScene, grannyVisual, sound);
    }
    return this.updateEnding2(dt, camera, builtScene, grannyVisual, sound);
  }

  private updateEnding1(
    dt: number,
    camera: THREE.PerspectiveCamera,
    builtScene: BuiltHouseScene,
    grannyVisual: GrannyVisual,
    sound: SoundEngine,
  ): CutsceneTickResult {
    const t = this.elapsed;
    let toast: string | undefined;

    if (t >= 0.3 && !this.stageFlags.has('shutter')) {
      this.stageFlags.add('shutter');
      sound.playGarageDoorOpen();
      toast = '지하실 차고 문이 열렸다!';
    }

    const shutterProgress = Math.max(0, Math.min(1, (t - 0.3) / 1.2));
    builtScene.garageShutter.position.y =
      FLOOR_B1_Y + 1.45 + shutterProgress * 2.85;

    const u = Math.max(0, t - 1.3);
    const distDriven = 3.8 * u + 0.72 * u * u;
    const carX = -4.0 - distDriven;
    builtScene.carGroup.position.x = carX;
    for (const wheel of builtScene.carWheels) {
      wheel.rotation.z = distDriven / 0.36;
    }

    if (t >= 1.9 && !this.stageFlags.has('granny_chase')) {
      this.stageFlags.add('granny_chase');
      toast = '형진할매가 뒤에서 쫓아온다!';
    }

    const gU = Math.max(0, t - 1.1);
    const grannyX = Math.max(carX + 4.8, 3.5 - gU * 4.7);
    grannyVisual.update(
      dt,
      { x: grannyX, y: FLOOR_B1_Y, z: -5.4 },
      -Math.PI / 2,
      'CHASE',
      3.6,
    );

    if (t < 1.9) {
      camera.position.set(carX - 0.5, FLOOR_B1_Y + 1.55, -4.6);
      camera.lookAt(carX - 10, FLOOR_B1_Y + 1.15, -5.4);
    } else {
      camera.position.set(carX + 0.2, FLOOR_B1_Y + 2.05, -2.9);
      camera.lookAt(grannyX - 0.6, FLOOR_B1_Y + 1.1, -5.4);
    }

    if (t >= 6.0) {
      this.active = null;
      return { finished: 'ENDING_1' };
    }
    return { finished: null, toast };
  }

  private updateEnding2(
    dt: number,
    camera: THREE.PerspectiveCamera,
    builtScene: BuiltHouseScene,
    grannyVisual: GrannyVisual,
    sound: SoundEngine,
  ): CutsceneTickResult {
    const t = this.elapsed;
    let toast: string | undefined;

    if (t >= 0.3 && !this.stageFlags.has('throw')) {
      this.stageFlags.add('throw');
      toast = '할매가 씽크대 소리를 듣고 온다!';
    }

    camera.position.set(-16.2, FLOOR_1F_Y + 1.55, -2.2);
    camera.lookAt(-19.8, FLOOR_1F_Y + 1.0, -3.6);

    if (t < 1.4) {
      const p = Math.min(1, t / 1.4);
      const gx = -13.0 + p * (-19.15 - -13.0);
      const gz = -3.4 + p * (-3.6 - -3.4);
      grannyVisual.update(
        dt,
        { x: gx, y: FLOOR_1F_Y, z: gz },
        Math.atan2(-20.5 - gx, -3.6 - gz),
        'CHASE',
        3.2,
      );
    } else if (t < 3.4) {
      if (!this.stageFlags.has('smash1')) {
        this.stageFlags.add('smash1');
        sound.playSinkSmash();
        toast = '씽크대를 마구 부수고 있다!';
      }
      if (t >= 2.05 && !this.stageFlags.has('smash2')) {
        this.stageFlags.add('smash2');
        sound.playSinkSmash();
      }
      if (t >= 2.75 && !this.stageFlags.has('smash3')) {
        this.stageFlags.add('smash3');
        sound.playSinkSmash();
      }

      const jolt = Math.sin(t * 36) * 0.05;
      builtScene.kitchenSinkGroup.position.set(-20.5 + jolt, FLOOR_1F_Y - 0.06, -3.6);
      builtScene.kitchenSinkGroup.rotation.z = -0.14 + Math.sin(t * 28) * 0.06;

      grannyVisual.update(
        dt,
        { x: -19.15, y: FLOOR_1F_Y, z: -3.6 },
        -Math.PI / 2,
        'CHASE',
        4.2,
      );
    } else {
      if (!this.stageFlags.has('hurt')) {
        this.stageFlags.add('hurt');
        sound.playGrannyHurt();
        toast = '씽크대에 손을 다쳐 쓰러졌다!';
      }

      builtScene.kitchenSinkGroup.position.set(-20.5, FLOOR_1F_Y - 0.09, -3.6);
      builtScene.kitchenSinkGroup.rotation.z = -0.18;
      grannyVisual.update(
        dt,
        { x: -18.5, y: FLOOR_1F_Y, z: -3.6 },
        -Math.PI / 2,
        'STUNNED',
        0,
      );
    }

    if (t >= 5.3) {
      this.active = null;
      return { finished: 'ENDING_2' };
    }
    return { finished: null, toast };
  }
}
