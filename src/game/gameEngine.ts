import * as THREE from 'three';
import {
  loadCustomAssetManifest,
  resolveAssetUrl,
} from '../assets/customAssets';
import {
  createEnding1FallbackDataUrl,
  createEnding2FallbackDataUrl,
  createGrannyJumpscareDataUrl,
} from '../assets/proceduralTextures';
import { SoundEngine } from '../audio/soundEngine';
import { GrannyAI } from '../entities/grannyAI';
import { GrannyVisual } from '../entities/grannyModel';
import { KnifeGauntlet } from '../entities/knifeGauntlet';
import { NeedleProjectileController } from '../entities/needleProjectile';
import {
  MAX_TRAPS,
  PlayerController,
} from '../entities/playerController';
import { STORAGE_EJECT_POS, TeacherPark } from '../entities/teacherPark';
import {
  ITEM_LABELS,
  type GamePhase,
  type InteractableTarget,
  type Vec3,
} from '../types/game';
import { HudController } from '../ui/hudController';
import { ThermostatDialogController } from '../ui/thermostatDialog';
import { InputController } from '../ui/touchControls';
import {
  buildFullHouseScene,
  createBearTrapMesh,
  type BuiltHouseScene,
} from '../world/buildHouseScene';
import { hasLineOfSight, resolveCircleVsWalls } from '../world/collision';
import {
  createFullHouseWorldSpec,
  FLOOR_1F_Y,
  FLOOR_2F_Y,
  FLOOR_B1_Y,
  getFloorFromY,
  getRoomAtPosition,
  PLAYER_START_SPAWN,
  type FullHouseWorldSpec,
} from '../world/houseLayout';
import { EndingCutsceneController } from './cutscenes';
import { GameState, MAX_PLAYER_HP } from './gameState';

type DeathSequenceKind = 'pit' | 'drown' | 'spider' | 'hp' | 'granny';

export class GameEngine {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly flashlight: THREE.SpotLight;
  private readonly flashTarget: THREE.Object3D;
  private readonly nearLight: THREE.PointLight;

  private readonly sound = new SoundEngine();
  private world: FullHouseWorldSpec;
  private builtScene: BuiltHouseScene;
  private readonly player: PlayerController;
  private state: GameState;
  private readonly granny = new GrannyAI();
  private readonly grannyVisual: GrannyVisual;
  private readonly needleProjectile: NeedleProjectileController;
  private readonly knifeGauntlet: KnifeGauntlet;
  private readonly teacherPark: TeacherPark;
  private readonly cutscene = new EndingCutsceneController();
  private readonly hud: HudController;
  private readonly thermostat: ThermostatDialogController;
  private readonly input: InputController;

  private phase: GamePhase = 'TITLE';
  private activeTarget: InteractableTarget | null = null;
  private rafId = 0;
  private lastTime = 0;
  private elapsed = 0;
  private renderAccumulator = 0;
  private isSoftwareRenderer = false;
  private dayIntroTimer: number | null = null;
  private lastSafePos: Vec3 = { ...PLAYER_START_SPAWN };
  private customJumpscareAudioUrl: string | undefined;
  private customTeacherAudioUrl: string | undefined;
  private customEnding1AudioUrl: string | undefined;
  private customEnding2AudioUrl: string | undefined;
  private ending1ImageSrc = '';
  private ending2ImageSrc = '';
  private madeLoudNoiseInStorage = false;
  private bambooShakeTimer = 0;

  // Active death sequence animation state
  private deathSeq: {
    kind: DeathSequenceKind;
    elapsed: number;
    duration: number;
    cause: string;
  } | null = null;

  // One-time visual animation targets
  private dresserTargetZ = 0;
  private teddyTargetX = -2.0;

  constructor() {
    this.world = createFullHouseWorldSpec();
    this.state = new GameState();
    this.player = new PlayerController(PLAYER_START_SPAWN);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x090807);
    this.scene.fog = new THREE.FogExp2(0x090807, 0.058);

    const width = window.innerWidth;
    const height = window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(
      this.computeVerticalFov(width, height),
      width / height,
      0.08,
      55,
    );
    this.camera.rotation.order = 'YXZ';

    this.flashlight = new THREE.SpotLight(
      0xffe4bc,
      4.6,
      22,
      Math.PI / 3.1,
      0.65,
      1.15,
    );
    this.flashTarget = new THREE.Object3D();
    this.flashTarget.position.set(0, 0, -4);
    this.camera.add(this.flashlight);
    this.camera.add(this.flashTarget);
    this.flashlight.target = this.flashTarget;

    this.nearLight = new THREE.PointLight(0xe0cba8, 0.85, 6.5, 1.5);
    this.camera.add(this.nearLight);
    this.scene.add(this.camera);

    this.builtScene = buildFullHouseScene(
      this.scene,
      this.world.doors,
      this.world.items,
    );

    this.grannyVisual = new GrannyVisual(this.scene);
    this.grannyVisual.root.visible = false;
    this.needleProjectile = new NeedleProjectileController(this.scene);
    this.knifeGauntlet = new KnifeGauntlet(this.scene);
    this.knifeGauntlet.setVisible(false);
    this.teacherPark = new TeacherPark(this.scene);
    this.teacherPark.setVisible(false);

    this.hud = new HudController({
      onStartGame: () => this.startNewRun(),
      onRestartGame: () => this.startNewRun(),
      onInteractClick: () => this.handleInteract(),
      onSprintToggleClick: () => {
        this.sound.unlock();
        this.sound.playUiTap();
        this.input.toggleSprintMode();
      },
      onTrapClick: () => this.handlePlaceTrap(),
      onDropClick: () => this.handleDropItem(),
      onUseItemClick: () => this.handleUseNeedle(),
      onMenuOpen: () => {
        this.sound.unlock();
        this.sound.playUiTap();
        this.input.setEnabled(false);
      },
      onDialogClose: () => {
        this.sound.playUiTap();
        if (this.phase === 'PLAYING' || this.phase === 'HIDING') {
          this.input.setEnabled(true);
        }
      },
    });

    this.thermostat = new ThermostatDialogController(
      (tempC) => this.applyElectricBlanketTemp(tempC),
      () => {
        if (this.phase === 'PLAYING') {
          this.input.setEnabled(true);
        }
      },
    );

    this.input = new InputController(
      this.hud.joystickZone,
      this.hud.joystickKnob,
      this.hud.canvasHost,
      {
        onLookDelta: (dyaw, dpitch) => this.player.applyLookDelta(dyaw, dpitch),
        onInteract: () => this.handleInteract(),
        onTrap: () => this.handlePlaceTrap(),
        onDrop: () => this.handleDropItem(),
        onUseItem: () => this.handleUseNeedle(),
        onUserGesture: () => this.sound.unlock(),
      },
    );

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.isSoftwareRenderer = this.detectSoftwareWebGL();
    this.renderer.setPixelRatio(
      this.isSoftwareRenderer
        ? 0.65
        : Math.min(window.devicePixelRatio || 1, 1.5),
    );
    this.renderer.setSize(width, height);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.28;
    this.hud.canvasHost.appendChild(this.renderer.domElement);

    window.addEventListener('resize', () => this.handleResize());
    window.addEventListener('orientationchange', () => {
      window.setTimeout(() => this.handleResize(), 120);
    });

    this.hud.dayCurtain.addEventListener('pointerdown', () => {
      if (this.phase === 'DAY_INTRO') {
        this.finishDayIntro();
      }
    });

    this.syncCameraToPlayer();
    void this.initCustomMedia();
    this.hud.showTitle();
    if (import.meta.env.DEV) {
      this.applyDevSceneFromUrl();
    }
    this.lastTime = performance.now();
    this.loop(this.lastTime);
  }

  private detectSoftwareWebGL(): boolean {
    try {
      const gl = this.renderer.getContext();
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      if (dbg) {
        const rendererStr = String(
          gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) ?? '',
        );
        return /SwiftShader|llvmpipe|Software/i.test(rendererStr);
      }
    } catch {
      // Ignore
    }
    return false;
  }

  private async initCustomMedia(): Promise<void> {
    this.hud.setJumpscareImageSrc(createGrannyJumpscareDataUrl());
    this.ending1ImageSrc = createEnding1FallbackDataUrl();
    this.ending2ImageSrc = createEnding2FallbackDataUrl();

    const manifest = await loadCustomAssetManifest();
    const tvRel = manifest.images.tv_static_photo;
    if (tvRel) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => this.builtScene.tvStatic.setStaticPhoto(img);
      img.src = resolveAssetUrl(tvRel);
    }

    const scareImgRel =
      manifest.images.granny_jumpscare ?? manifest.images.granny_face;
    if (scareImgRel) {
      this.hud.setJumpscareImageSrc(resolveAssetUrl(scareImgRel));
    }

    const ending1Rel =
      manifest.images.granny_ending1 ?? manifest.images.granny_face;
    if (ending1Rel) {
      this.ending1ImageSrc = resolveAssetUrl(ending1Rel);
    }

    const ending2Rel =
      manifest.images.granny_ending2 ?? manifest.images.granny_face;
    if (ending2Rel) {
      this.ending2ImageSrc = resolveAssetUrl(ending2Rel);
    }

    const scareAudioRel = manifest.audio.granny_jumpscare;
    if (scareAudioRel) {
      this.customJumpscareAudioUrl = resolveAssetUrl(scareAudioRel);
    }
    if (manifest.audio.teacher_wake) {
      this.customTeacherAudioUrl = resolveAssetUrl(manifest.audio.teacher_wake);
    }
    if (manifest.audio.ending_1) {
      this.customEnding1AudioUrl = resolveAssetUrl(manifest.audio.ending_1);
    }
    if (manifest.audio.ending_2) {
      this.customEnding2AudioUrl = resolveAssetUrl(manifest.audio.ending_2);
    }
  }

  private computeVerticalFov(width: number, height: number): number {
    const aspect = Math.max(0.35, width / Math.max(1, height));
    if (aspect >= 1) return 68;
    const targetHorizontalRad = (62 * Math.PI) / 180;
    const vRad = 2 * Math.atan(Math.tan(targetHorizontalRad / 2) / aspect);
    return Math.max(68, Math.min(94, (vRad * 180) / Math.PI));
  }

  private handleResize(): void {
    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    this.camera.fov = this.computeVerticalFov(width, height);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(
      this.isSoftwareRenderer
        ? 0.65
        : Math.min(window.devicePixelRatio || 1, 1.5),
    );
    this.renderer.setSize(width, height);
  }

  private startNewRun(): void {
    this.sound.unlock();
    this.sound.playUiTap();

    this.builtScene.dispose();
    this.world = createFullHouseWorldSpec();
    this.state = new GameState();
    this.builtScene = buildFullHouseScene(
      this.scene,
      this.world.doors,
      this.world.items,
    );
    void this.initCustomMedia();

    this.cutscene.reset();
    this.builtScene.setCutsceneFloorMode('NONE');
    this.knifeGauntlet.reset();
    this.teacherPark.reset();
    this.madeLoudNoiseInStorage = false;
    this.bambooShakeTimer = 0;
    this.camera.rotation.z = 0;

    this.dresserTargetZ = 0;
    this.teddyTargetX = -2.0;
    this.deathSeq = null;
    this.needleProjectile.clear();
    this.player.trapsRemaining = MAX_TRAPS;
    this.player.placedTraps = [];
    this.lastSafePos = { ...PLAYER_START_SPAWN };

    this.beginDayIntro('2층 낡은 방에서 눈을 떴다. 문 밖에는 형진할매가 기다린다.');
  }

  private beginDayIntro(subtitle: string): void {
    this.phase = 'DAY_INTRO';
    this.input.setEnabled(false);
    this.input.setTouchSprintMode(false);
    this.sound.setTvStaticVolume(false);
    this.builtScene.tvStatic.setActive(false);
    this.needleProjectile.clear();
    this.hud.showJumpscare(false);

    this.cutscene.reset();
    this.builtScene.setCutsceneFloorMode('NONE');
    this.knifeGauntlet.reset();
    this.teacherPark.reset();
    this.madeLoudNoiseInStorage = false;
    this.bambooShakeTimer = 0;
    this.camera.rotation.z = 0;

    this.granny.resetForNewDay(true);
    this.grannyVisual.root.visible = false;

    // Reset Stage 4 animatable props (sink, car, garage shutter)
    this.builtScene.kitchenSinkGroup.position.set(-15.3, FLOOR_1F_Y, -3.2);
    this.builtScene.kitchenSinkGroup.rotation.set(0, 0, 0);
    this.builtScene.carGroup.position.set(-2.6, FLOOR_B1_Y, -4.2);
    this.builtScene.garageShutter.position.y = FLOOR_B1_Y + 1.45;

    // Reset empty room trap state for the new day
    this.builtScene.emptyRoomLight.intensity = 0;
    this.builtScene.emptyBulbMat.color.setHex(0x22201d);
    this.builtScene.spiderRig.position.set(2.5, 3.25, 5.2);
    const switchTarget = this.world.interactables.find(
      (t) => t.id === 'interact_empty_switch',
    );
    if (switchTarget) switchTarget.active = true;

    this.builtScene.bathWater.visible = false;
    this.builtScene.bathWater.position.y = FLOOR_2F_Y + 0.14;

    this.builtScene.prisonPlanks.rotation.set(0, 0, 0);
    this.builtScene.prisonPlanks.position.y = FLOOR_2F_Y - 0.04;

    const startDoorVis = this.builtScene.doorVisuals.get('start_room_door');
    if (startDoorVis) {
      startDoorVis.def.isOpen = false;
      startDoorVis.targetAngle = 0;
      startDoorVis.currentAngle = 0;
      startDoorVis.pivot.rotation.y = 0;
      const blocker = this.world.walls.find(
        (w) => w.id === startDoorVis.def.wallId,
      );
      if (blocker) blocker.solid = true;
      const startDoorInteract = this.world.interactables.find(
        (t) => t.doorId === 'start_room_door',
      );
      if (startDoorInteract) {
        startDoorInteract.label = `${startDoorVis.def.label} 열기`;
      }
    }

    this.player.hp = this.state.hp;
    this.player.stamina = 100;
    this.player.exhausted = false;
    this.player.hasExitedStartRoom = false;
    this.player.resetPosition(PLAYER_START_SPAWN);
    this.lastSafePos = { ...PLAYER_START_SPAWN };
    this.syncCameraToPlayer();

    this.hud.showDayIntro(this.state.day, subtitle);
    if (this.dayIntroTimer !== null) {
      window.clearTimeout(this.dayIntroTimer);
    }
    this.dayIntroTimer = window.setTimeout(() => {
      this.finishDayIntro();
    }, 1800);
  }

  private finishDayIntro(): void {
    if (this.phase !== 'DAY_INTRO') return;
    if (this.dayIntroTimer !== null) {
      window.clearTimeout(this.dayIntroTimer);
      this.dayIntroTimer = null;
    }
    this.phase = 'PLAYING';
    this.hud.hideDayIntro();
    this.input.setEnabled(true);
    this.syncWorldItemsVisuals();
    this.hud.showToast(
      this.state.day === 1
        ? '2층 방에서 깨어났다. 문을 열면 형진할매가 쫓아오기 시작한다.'
        : `DAY ${this.state.day} 시작. 이전에 열어둔 장치들은 그대로 유지됩니다.`,
      4000,
    );
  }

  private syncWorldItemsVisuals(): void {
    for (const item of this.world.items) {
      const mesh = this.builtScene.itemMeshes.get(item.id);
      if (mesh) {
        mesh.position.set(item.x, item.y, item.z);
        mesh.visible = item.visible && !item.pickedUp;
      }
      const interact = this.world.interactables.find(
        (t) => t.id === `pickup_${item.id}`,
      );
      if (interact) {
        interact.worldPos = { x: item.x, y: item.y, z: item.z };
        interact.active = item.visible && !item.pickedUp;
      }
    }
  }

  private getSafeDropPosition(): Vec3 {
    const forwardX = -Math.sin(this.player.yaw);
    const forwardZ = -Math.cos(this.player.yaw);
    const rawX = this.player.pos.x + forwardX * 0.55;
    const rawZ = this.player.pos.z + forwardZ * 0.55;
    const resolved = resolveCircleVsWalls(
      rawX,
      rawZ,
      0.24,
      this.player.pos.y,
      this.world.walls,
    );
    return { x: resolved.x, y: this.player.pos.y, z: resolved.z };
  }

  private getNavOptions() {
    return {
      blockGrannyBedroom: this.state.isGrannyRoomHeated(),
      allowPrisonBridge: this.state.prisonBridgeLocked,
    };
  }

  private handleDropItem(): void {
    if (this.phase !== 'PLAYING' || this.hud.isModalOpen()) return;
    this.sound.unlock();
    const dropPos = this.getSafeDropPosition();
    const res = this.state.dropHeldItem(dropPos, this.world.items);
    if (!res.droppedItem) return;

    this.sound.playItemDrop();
    this.granny.hearNoise(dropPos, 16.0, this.getNavOptions());
    if (this.teacherPark.isPlayerInsideStorage(dropPos)) {
      this.madeLoudNoiseInStorage = true;
    }
    this.syncWorldItemsVisuals();
    this.hud.showToast(
      `${ITEM_LABELS[res.droppedItem]}을(를) 바닥에 떨어뜨렸다! (큰 소음 발생)`,
      2500,
    );
  }

  private handleUseNeedle(): void {
    if (
      this.phase !== 'PLAYING' ||
      this.hud.isModalOpen() ||
      this.state.heldItem !== 'needle' ||
      this.needleProjectile.isActive()
    ) {
      return;
    }

    this.sound.unlock();
    this.sound.playNeedleShoot();
    if (this.teacherPark.isPlayerInsideStorage(this.player.pos)) {
      this.madeLoudNoiseInStorage = true;
    }

    // 1-use item: consumed immediately on fire
    this.state.heldItem = null;
    const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(
      this.camera.quaternion,
    );
    this.needleProjectile.fire(
      {
        x: this.camera.position.x,
        y: this.camera.position.y - 0.06,
        z: this.camera.position.z,
      },
      { x: dir.x, y: dir.y, z: dir.z },
    );
  }

  private handlePlaceTrap(): void {
    if (this.phase !== 'PLAYING' || this.hud.isModalOpen()) return;
    this.sound.unlock();

    const trap = this.player.placeTrap(this.world.walls);
    if (!trap) {
      this.hud.showToast('더 이상 남은 덫이 없습니다.', 2200);
      return;
    }

    const mesh = createBearTrapMesh(this.builtScene.textures);
    mesh.position.set(trap.x, trap.y, trap.z);
    this.builtScene.trapsGroup.add(mesh);

    this.sound.playTrapPlace();
    this.hud.showToast(
      `바닥에 덫을 설치했습니다. (남은 덫 ${this.player.trapsRemaining}/${MAX_TRAPS})`,
      2600,
    );
  }

  private applyElectricBlanketTemp(tempC: number): void {
    const res = this.state.setElectricBlanketTemp(tempC);
    this.sound.playThermostatConfirm(res === 'ACTIVATED');

    if (res === 'ACTIVATED') {
      this.hud.showToast(
        '전기장판을 69°C로 맞췄다! 45초간 할머니가 침실에 들어오지 못한다.',
        4000,
      );
    } else if (res === 'OVERHEAT') {
      this.hud.showToast(
        `${tempC}°C는 너무 높아 전원이 차단됐다! 정확히 69°C에 맞춰야 한다.`,
        3500,
      );
    } else {
      this.hud.showToast(
        `${tempC}°C는 아직 미지근하다. 정확히 69°C에 맞춰야 한다.`,
        3200,
      );
    }
  }

  private beginDeathSequence(
    kind: DeathSequenceKind,
    duration: number,
    cause: string,
  ): void {
    if (this.phase === 'DYING' || this.phase === 'GAME_OVER') return;
    this.phase = 'DYING';
    this.input.setEnabled(false);
    this.deathSeq = { kind, elapsed: 0, duration, cause };
  }

  private completeDeathSequence(cause: string): void {
    this.deathSeq = null;
    this.hud.showJumpscare(false);
    const outcome = this.state.advanceDayOrGameOver(
      cause,
      this.lastSafePos,
      this.world.items,
    );
    this.syncWorldItemsVisuals();

    if (outcome === 'GAME_OVER') {
      this.phase = 'GAME_OVER';
      this.hud.showGameOver(cause);
      return;
    }

    this.beginDayIntro(`${cause} (다음 날로 넘어갑니다...)`);
  }

  private openDoorById(doorId: string, silent = false): void {
    const doorVis = this.builtScene.doorVisuals.get(doorId);
    if (!doorVis || doorVis.def.isOpen) return;

    doorVis.def.isOpen = true;
    doorVis.targetAngle = doorVis.def.openDir * (Math.PI * 0.48);
    const blocker = this.world.walls.find((w) => w.id === doorVis.def.wallId);
    if (blocker) blocker.solid = false;

    const interact = this.world.interactables.find((t) => t.doorId === doorId);
    if (interact) {
      interact.label = `${doorVis.def.label} 닫기`;
    }
    if (!silent) {
      this.sound.playDoorCreak(true);
    }
  }

  private handleInteract(): void {
    if (this.hud.isModalOpen()) return;
    this.sound.unlock();

    if (this.phase === 'HIDING') {
      this.player.exitHiding();
      this.granny.notifyPlayerExitedHide();
      this.phase = 'PLAYING';
      this.sound.playHide(false);
      this.hud.showToast('은신처에서 조용히 나왔습니다.', 1800);
      return;
    }

    if (this.phase !== 'PLAYING' || !this.activeTarget) return;
    const target = this.activeTarget;

    if (target.kind === 'door' && target.doorId) {
      const doorVis = this.builtScene.doorVisuals.get(target.doorId);
      if (!doorVis) return;

      doorVis.def.isOpen = !doorVis.def.isOpen;
      doorVis.targetAngle = doorVis.def.isOpen
        ? doorVis.def.openDir * (Math.PI * 0.48)
        : 0;
      const blocker = this.world.walls.find((w) => w.id === doorVis.def.wallId);
      if (blocker) blocker.solid = !doorVis.def.isOpen;

      const base = doorVis.def.label;
      target.label = doorVis.def.isOpen ? `${base} 닫기` : `${base} 열기`;
      this.sound.playDoorCreak(doorVis.def.isOpen);
      return;
    }

    if (target.kind === 'hide' && target.hidingSpotId) {
      const spot = this.world.hidingSpots.find(
        (s) => s.id === target.hidingSpotId,
      );
      if (!spot) return;

      const spotted = this.granny.notifyPlayerEnteredHide(
        spot.id,
        this.player.pos,
        this.world.walls,
      );
      this.player.enterHiding(spot);
      this.input.setTouchSprintMode(false);
      this.phase = 'HIDING';
      this.sound.playHide(true);
      this.hud.showToast(
        spotted
          ? '들킨 채로 숨었다...! 형진할매가 이쪽으로 다가온다!'
          : spot.type === 'bed'
            ? '침대 아래에 숨었습니다. 들키지 않았다면 지나칠 겁니다.'
            : '사물함 안에 숨었습니다. 숨을 죽이세요.',
        3000,
      );
      return;
    }

    if (target.kind === 'note') {
      this.sound.playUiTap();
      this.input.setEnabled(false);
      this.hud.openDeskNote();
      return;
    }

    if (target.kind === 'dresser') {
      if (this.state.dresserOpened) {
        this.hud.showToast('서랍은 이미 열려 있습니다.', 2000);
        return;
      }
      this.state.dresserOpened = true;
      this.dresserTargetZ = 0.34;
      target.active = false;
      const key1 = this.world.items.find((i) => i.id === 'key1');
      if (key1) {
        key1.visible = true;
        this.syncWorldItemsVisuals();
      }
      this.sound.playDoorCreak(true);
      this.hud.showToast('안방 화장대 서랍에서 [열쇠 1]을 발견했다!', 3200);
      return;
    }

    if (target.kind === 'prison_button') {
      if (this.state.prisonBridgeLocked) {
        this.hud.showToast('감옥 바닥 지지대가 이미 고정되어 있습니다.', 2200);
        return;
      }
      this.state.prisonBridgeLocked = true;
      target.active = false;
      this.builtScene.prisonButtonLedMat.color.setHex(0x3ad45e);
      this.builtScene.prisonSupportBeams.visible = true;
      this.sound.playButtonClick();
      this.hud.showToast(
        '감옥 앞 안전 버튼 작동! 바닥 나무판자가 튼튼하게 고정되었다.',
        3600,
      );
      return;
    }

    if (target.kind === 'vase') {
      if (this.state.vaseBroken) return;
      this.state.vaseBroken = true;
      target.active = false;
      this.builtScene.vaseIntact.visible = false;
      this.builtScene.vaseShards.visible = true;
      const needle = this.world.items.find((i) => i.id === 'needle');
      if (needle) {
        needle.visible = true;
        this.syncWorldItemsVisuals();
      }
      this.sound.playVaseShatter();
      this.granny.hearNoise(target.worldPos, 20.0, this.getNavOptions());
      this.hud.showToast(
        '꽃병이 깨지며 [바늘]이 나왔다! (1회용, 할머니 명중 시 30초 기절)',
        3800,
      );
      return;
    }

    if (target.kind === 'bathtub') {
      this.sound.playWaterFill();
      this.builtScene.bathWater.visible = true;
      this.builtScene.bathWater.position.y = FLOOR_2F_Y + 0.14;
      this.hud.showToast('욕조에 숨자 검은 핏물이 무섭게 차오른다...!', 2100);
      this.beginDeathSequence(
        'drown',
        2.1,
        '2층 화장실 욕조에 물이 차올라 빠져나오지 못했다.',
      );
      return;
    }

    if (target.kind === 'kitchen_knife') {
      this.sound.playKnifeCut();
      this.hud.flashDamage();
      const { died } = this.state.applyDamage(1);
      this.player.hp = this.state.hp;
      if (died) {
        this.beginDeathSequence(
          'hp',
          1.1,
          '주방 칼에 손을 베여 체력을 모두 잃었다.',
        );
      } else {
        this.hud.showToast(
          `주방 칼날에 손을 베였다! (체력 -1, 남은 체력 ${this.state.hp}/${MAX_PLAYER_HP})`,
          3000,
        );
      }
      return;
    }

    if (target.kind === 'kitchen_sink') {
      if (this.state.heldItem === 'key1') {
        this.state.heldItem = null;
        this.startEnding2();
      } else {
        this.sound.playUiTap();
        this.hud.showToast(
          '낡은 주방 씽크대다. [열쇠 1]을 들고 와서 던져넣을 수 있을 것 같다.',
          3200,
        );
      }
      return;
    }

    if (target.kind === 'electric_blanket') {
      this.sound.playUiTap();
      this.input.setEnabled(false);
      this.thermostat.open();
      return;
    }

    if (target.kind === 'light_switch') {
      target.active = false;
      this.builtScene.emptyBulbMat.color.setHex(0xfff4d2);
      this.builtScene.emptyRoomLight.intensity = 2.4;
      this.sound.playButtonClick();
      this.sound.playSpiderScreech();
      this.hud.showToast('불을 켜자 천장에서 거대한 거미가 떨어진다!!', 1600);
      this.beginDeathSequence(
        'spider',
        1.45,
        '1층 공실 불을 켰다가 천장에서 떨어진 거미의 충격으로 쓰러졌다.',
      );
      return;
    }

    if (target.kind === 'crt_tv') {
      this.state.tvActive = !this.state.tvActive;
      if (!this.state.tvActive) {
        this.state.tvCooldownSec = 6.0;
      } else {
        this.granny.hearNoise(
          { x: -1.5, y: 0, z: -7.5 },
          24.0,
          this.getNavOptions(),
        );
      }
      this.builtScene.tvStatic.setActive(this.state.tvActive);
      this.sound.setTvStaticVolume(this.state.tvActive, 1.0);
      this.hud.showToast(
        this.state.tvActive
          ? '오래된 TV 노이즈 소리에 형진할매가 거실로 오기 시작했다!'
          : 'TV 전원을 껐습니다.',
        2600,
      );
      return;
    }

    if (target.kind === 'teddy_bear') {
      if (this.state.teddyPushed) {
        this.hud.showToast('곰인형 뒤에서 열쇠 2를 이미 찾았습니다.', 2200);
        return;
      }
      this.state.teddyPushed = true;
      target.active = false;
      this.teddyTargetX = -1.05;
      const key2 = this.world.items.find((i) => i.id === 'key2');
      if (key2) {
        key2.visible = true;
        this.syncWorldItemsVisuals();
      }
      this.sound.playTeddySlide();
      this.hud.showToast('곰인형을 밀어내자 뒤에서 [열쇠 2]가 나왔다!', 3200);
      return;
    }

    if (target.kind === 'lockbox') {
      const res = this.state.tryInsertLockboxKey(this.world.items);
      if (res.status === 'INSERTED_ONE') {
        this.sound.playLockboxUnlock();
        if (this.state.lockboxKey1) {
          this.builtScene.lockboxLed1Mat.color.setHex(0x3ad45e);
        }
        if (this.state.lockboxKey2) {
          this.builtScene.lockboxLed2Mat.color.setHex(0x3ad45e);
        }
        this.hud.showToast(
          `${ITEM_LABELS[res.insertedKey!]}을(를) 꽂았습니다. 나머지 열쇠 하나가 더 필요합니다!`,
          3400,
        );
      } else if (res.status === 'UNLOCKED_CAR_KEY') {
        this.sound.playLockboxUnlock();
        this.builtScene.lockboxLed1Mat.color.setHex(0x3ad45e);
        this.builtScene.lockboxLed2Mat.color.setHex(0x3ad45e);
        this.syncWorldItemsVisuals();
        this.hud.showToast(
          '열쇠 1·2를 모두 꽂아 [차키]가 나왔다! 주워서 지하실 차에 꽂으세요.',
          3800,
        );
      } else if (res.status === 'ALREADY_DONE') {
        this.hud.showToast('열쇠 장치는 이미 열려 있습니다.', 2000);
      } else {
        this.sound.playUiTap();
        this.hud.showToast(
          '열쇠 1과 열쇠 2를 손에 들고 이 장치에 하나씩 꽂아야 합니다.',
          3200,
        );
      }
      return;
    }

    if (target.kind === 'car_ignition') {
      if (!this.state.carKeyInserted) {
        if (this.state.heldItem === 'car_key') {
          this.state.carKeyInserted = true;
          this.state.heldItem = null;
          this.builtScene.carHeadlightMat.color.setHex(0xfff1bf);
          this.sound.playLockboxUnlock();
          this.hud.showToast(
            this.state.waterLoaded
              ? '차키를 꽂았다! 이제 다시 눌러 시동을 켜면 탈출입니다!'
              : '차에 [차키]를 꽂았습니다! 이제 트렁크에 [물통]을 실어주세요.',
            3600,
          );
        } else {
          this.sound.playUiTap();
          this.hud.showToast('시동을 걸려면 먼저 [차키]가 필요합니다.', 2800);
        }
      } else if (!this.state.waterLoaded) {
        this.sound.playUiTap();
        this.hud.showToast(
          '차키는 꽂혀 있습니다. 차 뒤편 트렁크에 [물통]을 실어야 출발할 수 있습니다.',
          3400,
        );
      } else {
        this.startEnding1();
      }
      return;
    }

    if (target.kind === 'car_trunk') {
      if (this.state.waterLoaded) {
        this.hud.showToast('트렁크에 물통이 이미 실려 있습니다.', 2200);
        return;
      }
      if (this.state.heldItem === 'water_jug') {
        this.state.waterLoaded = true;
        this.state.heldItem = null;
        this.builtScene.carTrunkPivot.rotation.z = -0.68;
        this.sound.playButtonClick();
        this.hud.showToast(
          this.state.carKeyInserted
            ? '트렁크에 [물통]을 실었다! 이제 운전석 시동을 켜면 탈출입니다!'
            : '트렁크에 [물통]을 실었습니다! 이제 [차키]를 운전석에 꽂아주세요.',
          3600,
        );
      } else {
        this.sound.playUiTap();
        this.hud.showToast(
          '지하 창고에서 가져온 [물통]을 트렁크에 실어야 합니다.',
          3000,
        );
      }
      return;
    }

    if (target.kind === 'pickup' && target.itemId) {
      const dropPos = this.getSafeDropPosition();
      const res = this.state.pickupItem(target.itemId, dropPos, this.world.items);
      if (!res.picked) return;

      if (res.swappedFrom) {
        this.sound.playItemDrop();
        this.granny.hearNoise(dropPos, 16.0, this.getNavOptions());
        if (this.teacherPark.isPlayerInsideStorage(dropPos)) {
          this.madeLoudNoiseInStorage = true;
        }
        this.hud.showToast(
          `${ITEM_LABELS[res.swappedFrom]}을(를) 떨어뜨리고 [${ITEM_LABELS[target.itemId]}]을(를) 들었다.`,
          2800,
        );
      } else {
        this.sound.playItemPickup();
        this.hud.showToast(
          target.itemId === 'needle'
            ? '[바늘]을 들었다! 할머니를 향해 [바늘 쏘기]로 30초간 기절시킬 수 있다.'
            : `[${ITEM_LABELS[target.itemId]}]을(를) 손에 들었습니다.`,
          2800,
        );
      }
      this.syncWorldItemsVisuals();
    }
  }

  private findTargetedInteractable(): InteractableTarget | null {
    if (this.phase !== 'PLAYING') return null;

    const camPos = this.camera.position;
    const lookDir = new THREE.Vector3(0, 0, -1).applyQuaternion(
      this.camera.quaternion,
    );

    const structuralWalls = this.world.walls.filter(
      (w) => !w.id?.startsWith('furniture_'),
    );

    let best: InteractableTarget | null = null;
    let bestScore = -Infinity;

    for (const item of this.world.interactables) {
      if (item.active === false) continue;

      const maxRange = item.radius ?? 2.6;
      const dx = item.worldPos.x - camPos.x;
      const dy = item.worldPos.y - camPos.y;
      const dz = item.worldPos.z - camPos.z;
      const dist = Math.hypot(dx, dy, dz);
      if (dist > maxRange || dist < 0.12) continue;

      const dot =
        (dx * lookDir.x + dy * lookDir.y + dz * lookDir.z) / dist;
      const minDot = dist < 1.35 ? 0.52 : 0.72;
      if (dot < minDot) continue;

      const ownWallId = item.doorId
        ? this.builtScene.doorVisuals.get(item.doorId)?.def.wallId
        : undefined;
      const occluders = ownWallId
        ? structuralWalls.filter((w) => w.id !== ownWallId)
        : structuralWalls;

      const clear = hasLineOfSight(
        { x: camPos.x, y: camPos.y, z: camPos.z },
        item.worldPos,
        occluders,
      );
      if (!clear) continue;

      const score = dot * 2.0 - dist * 0.25;
      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    }

    if (best) {
      if (best.id === 'interact_kitchen_sink') {
        best.label =
          this.state.heldItem === 'key1'
            ? '열쇠 1을 씽크대에 던지기'
            : '주방 씽크대 확인';
      } else if (best.id === 'interact_car_ignition') {
        best.label =
          this.state.carKeyInserted && this.state.waterLoaded
            ? '시동 켜기 (탈출!)'
            : this.state.carKeyInserted
              ? '시동 확인 (트렁크에 물통 필요)'
              : this.state.heldItem === 'car_key'
                ? '자동차에 차키 꽂기'
                : '자동차 운전석 확인';
      } else if (best.id === 'interact_car_trunk') {
        best.label = this.state.waterLoaded
          ? '트렁크 확인 (물통 적재됨)'
          : this.state.heldItem === 'water_jug'
            ? '트렁크에 물통 싣기'
            : '자동차 트렁크 열기';
      }
    }

    return best;
  }

  private syncCameraToPlayer(): void {
    const pose = this.player.getCameraPose();
    this.camera.position.set(pose.pos.x, pose.pos.y, pose.pos.z);
    this.camera.rotation.y = pose.yaw;
    this.camera.rotation.x = pose.pitch;
    this.camera.rotation.z =
      this.bambooShakeTimer > 0
        ? Math.sin(this.bambooShakeTimer * 48) *
          0.14 *
          (this.bambooShakeTimer / 0.45)
        : 0;
    this.builtScene.updateVisibilityForPlayer(
      this.player.pos.x,
      this.player.pos.y,
      this.player.pos.z,
    );
  }

  private updateDoorsAndProps(dt: number): void {
    const speed = 7.5;
    for (const door of this.builtScene.doorVisuals.values()) {
      const diff = door.targetAngle - door.currentAngle;
      if (Math.abs(diff) < 0.002) {
        door.currentAngle = door.targetAngle;
      } else {
        door.currentAngle += diff * Math.min(1, dt * speed);
      }
      door.pivot.rotation.y = door.currentAngle;
    }

    this.builtScene.dresserDrawer.position.z +=
      (this.dresserTargetZ - this.builtScene.dresserDrawer.position.z) *
      Math.min(1, dt * 7);

    this.builtScene.teddyGroup.position.x +=
      (this.teddyTargetX - this.builtScene.teddyGroup.position.x) *
      Math.min(1, dt * 6);

    for (const item of this.world.items) {
      if (!item.visible || item.pickedUp) continue;
      const mesh = this.builtScene.itemMeshes.get(item.id);
      if (mesh) {
        mesh.position.y = item.y + Math.sin(this.elapsed * 2.8) * 0.04;
        mesh.rotation.y = this.elapsed * 1.1;
      }
    }

    if (this.state.isGrannyRoomHeated()) {
      this.builtScene.blanketHeatLight.intensity =
        1.8 + Math.sin(this.elapsed * 4) * 0.3;
      this.builtScene.blanketMat.emissive.setHex(0x8c2808);
      this.builtScene.blanketMat.emissiveIntensity = 0.65;
    } else {
      this.builtScene.blanketHeatLight.intensity = 0.65;
      this.builtScene.blanketMat.emissive.setHex(0x000000);
    }
  }

  private updateDeathSequence(dt: number): void {
    if (!this.deathSeq) return;
    this.deathSeq.elapsed += dt;
    const t = Math.min(1, this.deathSeq.elapsed / this.deathSeq.duration);

    if (this.deathSeq.kind === 'pit') {
      this.builtScene.prisonPlanks.rotation.x = t * 0.85;
      this.builtScene.prisonPlanks.position.y = FLOOR_2F_Y - 0.04 - t * 2.6;
      this.camera.position.y = FLOOR_2F_Y + 1.62 - t * 3.1;
      this.camera.rotation.x = -0.35 - t * 0.6;
    } else if (this.deathSeq.kind === 'drown') {
      this.camera.position.set(8.0, FLOOR_2F_Y + 0.55 - t * 0.25, 5.5);
      this.camera.rotation.x = 0.28;
      this.builtScene.bathWater.position.y = FLOOR_2F_Y + 0.14 + t * 0.52;
    } else if (this.deathSeq.kind === 'spider') {
      const targetY = this.camera.position.y - 0.1;
      const startY = 3.25;
      this.builtScene.spiderRig.position.set(
        this.camera.position.x,
        startY + (targetY - startY) * Math.min(1, t * 1.4),
        this.camera.position.z - 0.6,
      );
      this.camera.rotation.x = 0.2 + Math.sin(t * 25) * 0.06;
    } else if (this.deathSeq.kind !== 'granny') {
      this.camera.rotation.x = -0.45 * t;
    }

    if (this.deathSeq.elapsed >= this.deathSeq.duration) {
      this.completeDeathSequence(this.deathSeq.cause);
    }
  }

  private updateLivingRoomTv(dt: number): void {
    this.builtScene.tvStatic.update(dt);
    if (this.phase !== 'PLAYING') return;

    const distToTv = Math.hypot(
      this.player.pos.x - -1.5,
      this.player.pos.y - 0,
      this.player.pos.z - -7.5,
    );

    if (
      !this.state.tvActive &&
      this.state.tvCooldownSec <= 0 &&
      distToTv < 3.6
    ) {
      this.state.tvActive = true;
      this.builtScene.tvStatic.setActive(true);
      this.sound.setTvStaticVolume(true, 1.0);
      this.granny.hearNoise(
        { x: -1.5, y: 0, z: -7.5 },
        24.0,
        this.getNavOptions(),
      );
      this.hud.showToast(
        '거실의 오래된 TV가 저절로 켜지며 지직거린다! 할머니가 소리를 듣고 온다!',
        3400,
      );
    } else if (this.state.tvActive) {
      const distFactor = Math.max(0, 1 - distToTv / 14);
      this.sound.setTvStaticVolume(true, distFactor);
    }
  }

  private renderIfReady(dt: number): void {
    if (!this.isSoftwareRenderer) {
      this.renderer.render(this.scene, this.camera);
      return;
    }
    this.renderAccumulator += dt;
    if (this.renderAccumulator >= 0.066) {
      this.renderAccumulator = 0;
      this.renderer.render(this.scene, this.camera);
    }
  }

  private loop = (now: number): void => {
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.1, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;
    this.elapsed += dt;

    const hallFlicker =
      Math.sin(this.elapsed * 19) * Math.sin(this.elapsed * 7.3) > 0.86
        ? 0.45
        : 1.6;
    this.builtScene.hallLampLight.intensity = hallFlicker;
    const bathFlicker =
      Math.sin(this.elapsed * 23) > 0.82 ? 0.35 : 1.3;
    this.builtScene.bathLight.intensity = bathFlicker;

    this.updateDoorsAndProps(dt);
    this.updateLivingRoomTv(dt);

    if (this.phase === 'DYING') {
      this.updateDeathSequence(dt);
      this.renderIfReady(dt);
      return;
    }

    if (this.phase === 'ENDING_1' || this.phase === 'ENDING_2') {
      const cutRes = this.cutscene.update(
        dt,
        this.camera,
        this.builtScene,
        this.grannyVisual,
        this.sound,
      );
      if (cutRes.toast) {
        this.hud.setCutsceneCaption(cutRes.toast);
      }
      if (cutRes.finished === 'ENDING_1') {
        this.sound.playEndingStinger(1, this.customEnding1AudioUrl);
        this.hud.showEnding(
          1,
          '탈출 성공... 하지만 끝나지 않았다',
          '지하실 차고 문을 뚫고 차를 몰아 달아났지만, 백미러 너머로 형진할매가 무서운 속도로 끝까지 쫓아오고 있다!',
          this.ending1ImageSrc,
        );
      } else if (cutRes.finished === 'ENDING_2') {
        this.sound.playEndingStinger(2, this.customEnding2AudioUrl);
        this.hud.showEnding(
          2,
          '씽크대 엔딩 — 자업자득',
          '열쇠 1을 주방 씽크대에 던지자, 분노한 형진할매가 씽크대를 마구 부수다 손을 크게 다쳐 그대로 주저앉고 말았다!',
          this.ending2ImageSrc,
        );
      }
      this.renderIfReady(dt);
      return;
    }

    if (
      (this.phase === 'PLAYING' || this.phase === 'HIDING') &&
      !this.hud.isModalOpen()
    ) {
      const heatJustExpired = this.state.tickTimers(dt);
      if (heatJustExpired) {
        this.hud.showToast(
          '할머니 방 전기장판이 식어버렸다! 다시 69°C로 맞춰야 한다.',
          3400,
        );
      }

      const turn = this.input.getKeyboardTurnInput();
      if (turn !== 0) {
        this.player.applyLookDelta(turn * 2.1 * dt, 0);
      }

      const moveInput = this.input.getMovementInput();
      const events = this.player.update(
        dt,
        moveInput,
        this.world.walls,
        this.world.ramps,
      );

      if (
        this.player.pos.y >= 3.8 &&
        !(
          this.player.pos.x >= 10.4 &&
          this.player.pos.x <= 14.0 &&
          Math.abs(this.player.pos.z) < 3.2
        )
      ) {
        this.lastSafePos = { ...this.player.pos };
      } else if (this.player.pos.y < 3.5) {
        this.lastSafePos = { ...this.player.pos };
      }

      if (
        this.phase === 'PLAYING' &&
        !this.state.prisonBridgeLocked &&
        this.player.pos.y > 3.5 &&
        this.player.pos.x > 10.75 &&
        this.player.pos.x < 13.7 &&
        Math.abs(this.player.pos.z) < 3.0
      ) {
        this.sound.playWoodSnap();
        this.hud.showToast('바닥 나무가 부러지며 아래로 떨어진다!!', 1400);
        this.beginDeathSequence(
          'pit',
          1.35,
          '감옥 앞 안전 버튼을 누르지 않아 부서진 나무 바닥 아래로 떨어졌다.',
        );
        this.renderIfReady(dt);
        return;
      }

      if (events.stepped) {
        if (events.creakedStairs) {
          this.sound.playWoodCreak();
          this.granny.hearNoise(this.player.pos, 13.5, this.getNavOptions());
        } else {
          this.sound.playFootstep(events.fastStep);
          if (events.fastStep) {
            this.granny.hearNoise(this.player.pos, 9.5, this.getNavOptions());
          }
        }
      }

      if (events.justExitedStartRoom) {
        this.sound.playEerieCue();
        this.granny.wakeUp(
          { x: 0, y: FLOOR_2F_Y, z: 0 },
          this.getNavOptions(),
        );
        this.hud.showToast(
          '방을 나섰다! 아래층에서 형진할매의 발소리가 울리기 시작했다!',
          4200,
        );
      }

      if (this.bambooShakeTimer > 0) {
        this.bambooShakeTimer = Math.max(0, this.bambooShakeTimer - dt);
      }

      const showB1 = this.player.pos.y <= 0.35;
      this.knifeGauntlet.setVisible(showB1);
      this.teacherPark.setVisible(showB1);

      const knifeRes = this.knifeGauntlet.update(
        dt,
        this.player.pos,
        this.phase === 'PLAYING',
      );
      if (knifeRes.whooshed && this.phase === 'PLAYING') {
        this.sound.playKnifeWhoosh();
      }
      if (knifeRes.hitPlayer && this.phase === 'PLAYING') {
        this.sound.playKnifeCut();
        this.hud.flashDamage();
        const { died } = this.state.applyDamage(1);
        this.player.hp = this.state.hp;
        if (died) {
          this.beginDeathSequence(
            'hp',
            1.1,
            '지하 칼 방에서 날아오는 칼에 맞아 체력을 모두 잃었다.',
          );
          this.renderIfReady(dt);
          return;
        }
        this.hud.showToast(
          `날아오는 칼에 스쳤다! (체력 -1, 남은 체력 ${this.state.hp}/${MAX_PLAYER_HP})`,
          2800,
        );
      }

      const teacherRes = this.teacherPark.update(dt, {
        playerPos: this.player.pos,
        playerSprinting: this.player.sprinting,
        madeLoudNoiseInStorage: this.madeLoudNoiseInStorage,
      });
      this.madeLoudNoiseInStorage = false;

      if (teacherRes.snored && showB1) {
        const distToTeacher = Math.hypot(
          this.player.pos.x - 7.4,
          this.player.pos.z - 8.9,
        );
        this.sound.playSnore(Math.max(0, 1 - distToTeacher / 12));
      }

      if (teacherRes.justWoke) {
        this.sound.playBambooSlap(this.customTeacherAudioUrl);
        this.bambooShakeTimer = 0.45;
        this.openDoorById('storage_door', true);
        let droppedJug = false;
        if (this.state.heldItem === 'water_jug') {
          const jug = this.world.items.find((i) => i.id === 'water_jug');
          if (jug) {
            jug.x = 13.2;
            jug.y = FLOOR_B1_Y + 0.95;
            jug.z = 11.35;
            jug.visible = true;
            jug.pickedUp = false;
          }
          this.state.heldItem = null;
          this.syncWorldItemsVisuals();
          droppedJug = true;
        }
        if (teacherRes.ejectPlayer) {
          this.player.pos = { ...STORAGE_EJECT_POS };
          this.player.yaw = Math.PI;
          this.player.pitch = 0;
          this.input.setTouchSprintMode(false);
          this.lastSafePos = { ...STORAGE_EJECT_POS };
        }
        if (this.granny.state === 'DORMANT') {
          this.granny.wakeUp(
            { x: 10.0, y: FLOOR_B1_Y, z: 3.5 },
            this.getNavOptions(),
          );
        } else {
          this.granny.hearNoise(
            { x: 10.0, y: FLOOR_B1_Y, z: 3.5 },
            40.0,
            this.getNavOptions(),
          );
        }
        this.hud.showToast(
          droppedJug
            ? '박연구 선생님이 깨어났다! 물통을 빼앗기고 대나무 막대기에 맞아 쫓겨났다! (할머니 경보)'
            : '박연구 선생님이 깨어났다! 대나무 막대기에 맞아 쫓겨나고 할머니에게 들켰다!',
          4200,
        );
      }

      // Update active needle projectile
      const needleResult = this.needleProjectile.update(
        dt,
        this.world.walls,
        this.granny.pos,
        this.granny.state !== 'DORMANT' && this.granny.state !== 'STUNNED',
      );
      if (needleResult === 'HIT_GRANNY') {
        this.granny.applyNeedleHit();
        this.sound.playNeedleHit();
        this.hud.showToast(
          '바늘이 명중했다! 형진할매가 30초 동안 기절했다!',
          4000,
        );
      } else if (needleResult === 'MISSED') {
        this.sound.playNeedleMiss();
        this.hud.showToast(
          '바늘이 빗나갔다... (1회용이라 다시 쓸 수 없다)',
          3200,
        );
      }

      // Update Granny AI
      const grannyRes = this.granny.update(dt, {
        playerPos: this.player.pos,
        playerHidingSpotId: this.player.hidingSpot?.id ?? null,
        playerHidingPos: this.player.hidingSpot?.interactPos ?? null,
        walls: this.world.walls,
        ramps: this.world.ramps,
        doors: this.world.doors,
        traps: this.player.placedTraps,
        grannyRoomHeated: this.state.isGrannyRoomHeated(),
        prisonBridgeLocked: this.state.prisonBridgeLocked,
      });

      if (grannyRes.nearDoorId) {
        this.openDoorById(grannyRes.nearDoorId);
      }

      if (grannyRes.steppedTrapId) {
        this.sound.playTrapSnap();
        this.hud.showToast(
          '형진할매가 덫을 밟았다! 10초 동안 발이 묶였다!',
          3800,
        );
      }

      if (grannyRes.blockedByHeat) {
        this.sound.playGrannyHeatRecoil();
        this.hud.showToast(
          '전기장판의 뜨거운 열기 때문에 할머니가 문 앞에서 뒷걸음질쳤다!',
          3400,
        );
      }

      const distToGranny = Math.hypot(
        this.granny.pos.x - this.player.pos.x,
        (this.granny.pos.y - this.player.pos.y) * 1.4,
        this.granny.pos.z - this.player.pos.z,
      );

      if (grannyRes.stepped) {
        const audioFactor = Math.max(0, 1 - distToGranny / 16);
        this.sound.playGrannyFootstep(audioFactor);
      }

      this.grannyVisual.root.visible =
        this.granny.state !== 'DORMANT' &&
        Math.abs(this.granny.pos.y - this.player.pos.y) < 4.5;
      this.grannyVisual.update(
        dt,
        this.granny.pos,
        this.granny.yaw,
        this.granny.state,
        grannyRes.currentSpeed,
      );

      if (grannyRes.caughtPlayer) {
        this.hud.showJumpscare(true);
        this.sound.playGrannyJumpscare(this.customJumpscareAudioUrl);
        this.beginDeathSequence(
          'granny',
          1.35,
          '형진할매에게 붙잡혔다.',
        );
        this.renderIfReady(dt);
        return;
      }

      if (this.player.exhausted && this.input.isTouchSprintToggled()) {
        this.input.setTouchSprintMode(false);
      }

      this.sound.updateHidingHeartbeat(dt, this.phase === 'HIDING');
      this.syncCameraToPlayer();
      this.activeTarget = this.findTargetedInteractable();

      const currentRoom = getRoomAtPosition(this.player.pos);
      const floorInfo = getFloorFromY(this.player.pos.y);

      const grannyDanger =
        this.granny.state === 'CHASE' ||
        (this.granny.state !== 'DORMANT' &&
          this.granny.state !== 'STUNNED' &&
          this.granny.state !== 'TRAPPED' &&
          distToGranny < 9.5)
          ? Math.max(0.18, Math.min(0.85, (10 - distToGranny) / 8.5))
          : 0;

      this.hud.update({
        day: this.state.day,
        floorLabel: floorInfo.label,
        hp: this.state.hp,
        maxHp: MAX_PLAYER_HP,
        stamina: this.player.stamina,
        sprinting: this.player.sprinting,
        sprintSelected: this.input.isFastWalkWanted(),
        exhausted: this.player.exhausted,
        noiseLevel:
          events.creakedStairs || this.state.tvActive
            ? 'loud'
            : this.player.noiseLevel,
        heldItem: this.state.heldItem,
        heldItemLabel: this.state.getHeldItemLabel(),
        trapsRemaining: this.player.trapsRemaining,
        maxTraps: MAX_TRAPS,
        heatTimerSec: this.state.electricBlanketTimerSec,
        grannyTrapSec: this.granny.trapTimer,
        grannyStunSec: this.granny.stunTimer,
        grannyDanger,
        canFireNeedle:
          this.phase === 'PLAYING' && this.state.heldItem === 'needle',
        inBloodyBathroom: currentRoom === 'bathroom_2f',
        hidingMode: this.player.hidingSpot?.type ?? 'none',
        interactLabel: this.activeTarget?.label ?? null,
      });
    } else if (this.phase === 'TITLE') {
      this.camera.rotation.y = Math.sin(this.elapsed * 0.25) * 0.22;
      this.camera.rotation.x = -0.05 + Math.sin(this.elapsed * 0.18) * 0.03;
    }

    this.renderIfReady(dt);
  };

  private startEnding1(): void {
    if (this.phase === 'ENDING_1' || this.phase === 'ENDING_2') return;
    this.phase = 'ENDING_1';
    this.input.setEnabled(false);
    this.input.setTouchSprintMode(false);
    this.sound.setTvStaticVolume(false);
    this.sound.updateHidingHeartbeat(0, false);
    this.needleProjectile.clear();
    this.hud.showJumpscare(false);
    this.knifeGauntlet.setVisible(false);
    this.teacherPark.setVisible(false);
    this.granny.resetForNewDay(true);
    this.cutscene.startEnding1(this.builtScene, this.grannyVisual, this.sound);
    this.hud.startCutsceneUi('시동을 켰다! 지하실 차고 문이 열리기 시작한다!');
  }

  private startEnding2(): void {
    if (this.phase === 'ENDING_1' || this.phase === 'ENDING_2') return;
    this.phase = 'ENDING_2';
    this.input.setEnabled(false);
    this.input.setTouchSprintMode(false);
    this.sound.setTvStaticVolume(false);
    this.sound.updateHidingHeartbeat(0, false);
    this.needleProjectile.clear();
    this.hud.showJumpscare(false);
    this.knifeGauntlet.setVisible(false);
    this.teacherPark.setVisible(false);
    this.granny.resetForNewDay(true);
    this.cutscene.startEnding2(this.builtScene, this.grannyVisual, this.sound);
    this.hud.startCutsceneUi('열쇠 1을 주방 씽크대에 깊숙이 던져넣었다...');
  }

  private applyDevSceneFromUrl(): void {
    if (!import.meta.env.DEV) return;
    const devScene = new URLSearchParams(window.location.search).get(
      'devScene',
    );
    if (!devScene) return;

    this.hud.titleScreen.hidden = true;
    this.hud.dayCurtain.hidden = true;

    if (devScene === 'storage') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.openDoorById('storage_door', true);
      this.player.resetPosition({ x: 10.6, y: FLOOR_B1_Y, z: 4.9 });
      this.player.yaw = Math.atan2(2.6, -4.1);
      this.player.pitch = -0.15;
      this.player.hasExitedStartRoom = true;
      this.granny.resetForNewDay(true);
      this.knifeGauntlet.setVisible(true);
      this.teacherPark.setVisible(true);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      this.hud.showToast(
        '[QA] 지하 창고: 박연구 선생님이 자고 있습니다. 조용히 걸어 물통을 훔치세요!',
        3500,
      );
      return;
    }

    if (devScene === 'knife') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.openDoorById('knife_door', true);
      this.player.resetPosition({ x: -2.0, y: FLOOR_B1_Y, z: 4.9 });
      this.player.yaw = Math.PI;
      this.player.pitch = -0.06;
      this.player.hasExitedStartRoom = true;
      this.granny.resetForNewDay(true);
      this.knifeGauntlet.setVisible(true);
      this.teacherPark.setVisible(true);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      this.hud.showToast(
        '[QA] 지하 칼 방: 날아오는 칼을 피해 곰인형을 밀면 열쇠 2가 나옵니다!',
        3500,
      );
      return;
    }

    if (devScene === 'ending1') {
      this.phase = 'PLAYING';
      this.ending1ImageSrc = createEnding1FallbackDataUrl();
      this.startEnding1();
      return;
    }

    if (devScene === 'ending2') {
      this.phase = 'PLAYING';
      this.ending2ImageSrc = createEnding2FallbackDataUrl();
      this.startEnding2();
    }
  }

  public destroy(): void {
    cancelAnimationFrame(this.rafId);
    this.needleProjectile.clear();
    this.knifeGauntlet.dispose();
    this.teacherPark.dispose();
    this.grannyVisual.dispose();
    this.builtScene.dispose();
    this.renderer.dispose();
  }
}
