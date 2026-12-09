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
    builtScene.carTrunkPivot.rotation.z = 0;

    grannyVisual.root.visible = true;
    grannyVisual.update(
      0,
      { x: 2.8, y: FLOOR_B1_Y, z: -4.2 },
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
    grannyVisual.update(
      0,
      { x: -9.5, y: FLOOR_1F_Y, z: -3.4 },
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
      toast = '시동이 걸리며 지하실 차고 문이 열렸다!';
    }

    // Raise garage shutter 0.3s -> 1.5s
    const shutterProgress = Math.max(0, Math.min(1, (t - 0.3) / 1.2));
    builtScene.garageShutter.position.y =
      FLOOR_B1_Y + 1.45 + shutterProgress * 2.85;

    // Car drives out West along night driveway starting at 1.3s
    const u = Math.max(0, t - 1.3);
    const carX = -2.6 - (3.6 * u + 0.72 * u * u);
    builtScene.carGroup.position.x = carX;

    // Granny bursts out of garage chasing strictly behind rear bumper!
    if (t >= 1.9 && !this.stageFlags.has('granny_chase')) {
      this.stageFlags.add('granny_chase');
      toast = '차를 타고 탈출하는 순간, 형진할매가 뒤에서 미친 듯이 뛰어 따라온다!!';
    }

    const gU = Math.max(0, t - 1.1);
    const grannyX = Math.max(carX + 4.8, 2.8 - gU * 4.5);
    grannyVisual.update(
      dt,
      { x: grannyX, y: FLOOR_B1_Y, z: -4.2 },
      -Math.PI / 2,
      'CHASE',
      3.5,
    );

    if (t < 1.9) {
      // Looking West out through the opening garage shutter
      camera.position.set(carX - 0.5, FLOOR_B1_Y + 1.55, -3.6);
      camera.lookAt(carX - 10, FLOOR_B1_Y + 1.15, -4.2);
    } else {
      // Dramatic rear-chase framing: car rear + taillights & Granny sprinting behind
      camera.position.set(carX + 1.35, FLOOR_B1_Y + 1.95, -2.55);
      camera.lookAt(grannyX, FLOOR_B1_Y + 1.15, -4.2);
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
      toast = '열쇠 1을 씽크대에 던지자 형진할매가 소리를 듣고 달려온다!';
    }

    // Frame kitchen sink from the dining area
    camera.position.set(-11.8, FLOOR_1F_Y + 1.55, -2.1);
    camera.lookAt(-14.7, FLOOR_1F_Y + 1.0, -3.35);

    if (t < 1.4) {
      // Granny rushes cleanly around kitchen table up to the sink
      const p = Math.min(1, t / 1.4);
      const gx = -9.5 + p * (-14.15 - -9.5);
      const gz = -3.4 + p * (-3.2 - -3.4);
      grannyVisual.update(
        dt,
        { x: gx, y: FLOOR_1F_Y, z: gz },
        Math.atan2(-15.3 - gx, -3.2 - gz),
        'CHASE',
        3.2,
      );
    } else if (t < 3.4) {
      // Smashing the kitchen sink violently!
      if (!this.stageFlags.has('smash1')) {
        this.stageFlags.add('smash1');
        sound.playSinkSmash();
        toast = '형진할매가 씽크대를 마구 부수기 시작했다!';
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
      builtScene.kitchenSinkGroup.position.set(-15.3 + jolt, FLOOR_1F_Y - 0.06, -3.2);
      builtScene.kitchenSinkGroup.rotation.z = -0.14 + Math.sin(t * 28) * 0.06;

      grannyVisual.update(
        dt,
        { x: -14.15, y: FLOOR_1F_Y, z: -3.2 },
        -Math.PI / 2,
        'CHASE',
        4.2,
      );
    } else {
      // Hurts her hand on the sharp broken sink!
      if (!this.stageFlags.has('hurt')) {
        this.stageFlags.add('hurt');
        sound.playGrannyHurt();
        toast = '으악!! 씽크대에 손을 크게 다친 형진할매가 쓰러졌다!';
      }

      builtScene.kitchenSinkGroup.position.set(-15.3, FLOOR_1F_Y - 0.09, -3.2);
      builtScene.kitchenSinkGroup.rotation.z = -0.18;
      grannyVisual.update(
        dt,
        { x: -13.6, y: FLOOR_1F_Y, z: -3.2 },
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
