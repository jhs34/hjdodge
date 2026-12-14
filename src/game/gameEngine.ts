import * as THREE from 'three';
import {
  loadCustomAssetManifest,
  resolveAssetUrl,
} from '../assets/customAssets';
import {
  createEnding1FallbackDataUrl,
  createEnding2FallbackDataUrl,
  createFlashlightCookieTexture,
  createGrannyJumpscareDataUrl,
} from '../assets/proceduralTextures';
import {
  computeSpatialAudio,
  SoundEngine,
} from '../audio/soundEngine';
import {
  isGrannyRunningState,
  resolveRoomSurface,
} from '../audio/soundProfiles';
import { GrannyAI } from '../entities/grannyAI';
import { GrannyVisual } from '../entities/grannyModel';
import { HeldItemView } from '../entities/heldItemView';
import { KnifeGauntlet } from '../entities/knifeGauntlet';
import { NeedleProjectileController } from '../entities/needleProjectile';
import {
  MAX_TRAPS,
  PlayerController,
} from '../entities/playerController';
import {
  STORAGE_COT_POS,
  STORAGE_DOOR_WAYPOINT,
  STORAGE_EJECT_POS,
  TeacherPark,
} from '../entities/teacherPark';
import { ThrownItemController } from '../entities/thrownItem';
import {
  ITEM_LABELS,
  type GamePhase,
  type InteractableTarget,
  type InteractIconId,
  type Vec3,
  type WallBox,
} from '../types/game';
import { HudController } from '../ui/hudController';
import { resolveInteractIconId } from '../ui/interactIcons';
import { KeypadDialogController } from '../ui/keypadDialog';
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
  getRoomAtPosition,
  GRANDFATHER_CLOCK_POS,
  PLAYER_START_SPAWN,
  type FullHouseWorldSpec,
} from '../world/houseLayout';
import { EndingCutsceneController } from './cutscenes';
import {
  computeDeathVhsState,
  DEATH_VIDEO_TOTAL_SEC,
} from './deathSequenceTiming';
import { GameState, MAX_PLAYER_HP } from './gameState';
import {
  AtmosphereFogController,
  FlashlightSwayRig,
} from '../graphics/atmosphereAndFlashlight';
import {
  createDarkHorrorEnvironment,
  type HorrorEnvironmentHandle,
} from '../graphics/horrorEnvironment';
import {
  HorrorPostPipeline,
  resolvePostFxPreset,
} from '../graphics/horrorPostPipeline';
import {
  loadEndingsProgress,
  loadSettings,
  markEndingUnlocked,
  saveSettings,
  type GameSettings,
} from './settingsStore';

type DeathSequenceKind = 'pit' | 'drown' | 'spider' | 'hp' | 'granny';

const GRANNY_CAUGHT_DEATH_MESSAGES = [
  '착한 어린이는 밤에 돌아다니지 않습니다.',
  '형진 할매에게 잡히면 밥 67그릇을 먹어야 합니다.',
  '벌써 갈려고? 밥먹고 가렴',
  '아직 살아있습니다. 일어나세요.',
  '할아버지는 어디에 계실까요?',
  '더 먹으십시오.',
  '아직 한참 남았습니다.',
  '콜라를 마신 줄 알았으나 간장이였습니다.',
  '반찬 투정하면 못 씁니다.',
  '현관문은 아직 잠겨 있단다.',
  '방 안에서 조용히 자고 있었으면 좋았을 걸.',
  '숭늉 한 사발 더 뜨고 가려무나.',
  '내일 아침까지는 꼭 집에 있어야 해.',
  '할매 눈은 어둠 속에서도 다 보인단다.',
  '어디 도망갈 데가 있다고 뛰니?',
  '손자야, 아직 후식도 안 먹었잖니.',
] as const;

function pickRandomGrannyDeathMessage(): string {
  const idx = Math.floor(Math.random() * GRANNY_CAUGHT_DEATH_MESSAGES.length);
  return GRANNY_CAUGHT_DEATH_MESSAGES[idx] ?? GRANNY_CAUGHT_DEATH_MESSAGES[0];
}

const FLASHLIGHT_ON_INTENSITY = 14.5;
const NEAR_LIGHT_BASE_INTENSITY = 0.3;
const NEAR_LIGHT_BASE_DISTANCE = 4.4;
const NEAR_LIGHT_FLASH_INTENSITY = 0.85;
const NEAR_LIGHT_FLASH_DISTANCE = 6.5;

export class GameEngine {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly flashlight: THREE.SpotLight;
  private readonly flashTarget: THREE.Object3D;
  private readonly flashlightCookie: THREE.DataTexture;
  private readonly flashlightRig = new FlashlightSwayRig();
  private readonly atmosphere = new AtmosphereFogController();
  private readonly nearLight: THREE.PointLight;
  private readonly horrorEnv: HorrorEnvironmentHandle | null;

  private readonly sound = new SoundEngine();
  private world: FullHouseWorldSpec;
  private builtScene: BuiltHouseScene;
  private readonly player: PlayerController;
  private state: GameState;
  private readonly granny = new GrannyAI();
  private readonly grannyVisual: GrannyVisual;
  private readonly heldItemView: HeldItemView;
  private readonly thrownItem: ThrownItemController;
  private readonly needleProjectile: NeedleProjectileController;
  private readonly knifeGauntlet: KnifeGauntlet;
  private readonly teacherPark: TeacherPark;
  private readonly cutscene = new EndingCutsceneController();
  private readonly hud: HudController;
  private readonly keypad: KeypadDialogController;
  private readonly thermostat: ThermostatDialogController;
  private readonly input: InputController;

  private settings: GameSettings = loadSettings();
  private wakeLockSentinel: WakeLockSentinel | null = null;
  private webglLost = false;
  private runElapsedSec = 0;
  private teacherGraceTimer = 0;
  private hideToggleCooldown = 0;
  private readonly trapMeshes: THREE.Object3D[] = [];
  private structuralWalls: readonly WallBox[] = [];
  private readonly tmpLookDir = new THREE.Vector3();
  private hadActiveShadowPass = false;
  private postPipeline: HorrorPostPipeline | null = null;
  private usePostPipeline = false;
  private currentGrannyDanger = 0;
  private qaAllowSoftwarePost = false;
  private qaDangerLevel: number | null = null;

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
  private blanketOverheatFlashTimer = 0;
  private blanketSparkFlashTimer = 0;
  private lastGruntTime = -10;
  private pendingNeedleCooldownOnPickup = false;
  private readonly onGlobalGestureUnlock = (): void => {
    this.sound.unlock();
  };

  // Integrated drop / charge-throw state
  private throwHoldActive = false;
  private throwHoldElapsed = 0;

  // Smooth Teacher Park knockback slide state
  private teacherKnockback: {
    elapsed: number;
    duration: number;
    startPos: Vec3;
    droppedJug: boolean;
  } | null = null;

  // Active death sequence animation state
  private deathSeq: {
    kind: DeathSequenceKind;
    stage: 'EFFECT' | 'VIDEO';
    stageElapsed: number;
    effectDuration: number;
    videoFallbackElapsed: number;
    lastVideoTime: number;
    videoStallSec: number;
    cause: string;
    blackoutMessage: string;
    startPitch: number;
    startYaw: number;
    targetPitch: number;
    targetYaw: number;
    spiderDropX: number;
    spiderDropZ: number;
    spiderDropY: number;
  } | null = null;

  // One-time visual animation targets
  private dresserTargetZ = 0;
  private teddyTargetX = -2.8;

  constructor() {
    this.world = createFullHouseWorldSpec();
    this.structuralWalls = this.world.walls.filter(
      (w) => !w.id?.startsWith('furniture_'),
    );
    this.state = new GameState();
    this.player = new PlayerController(PLAYER_START_SPAWN);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x050407);
    this.scene.fog = new THREE.FogExp2(0x050407, 0.044);
    this.atmosphere.update(
      this.scene,
      0,
      this.player.pos.y,
      this.phase,
      true,
    );

    const width = window.innerWidth;
    const height = window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(
      this.computeVerticalFov(width, height),
      width / height,
      0.08,
      60,
    );
    this.camera.rotation.order = 'YXZ';

    this.flashlightCookie = createFlashlightCookieTexture(256);
    this.flashlight = new THREE.SpotLight(
      0xfff0d6,
      0,
      30,
      Math.PI / 3.8,
      0.35,
      0.85,
    );
    this.flashlight.map = this.flashlightCookie;
    this.flashlight.castShadow = true;
    this.flashlight.shadow.mapSize.set(1024, 1024);
    this.flashlight.shadow.radius = 2.6;
    this.flashlight.shadow.bias = -0.00035;
    this.flashlight.shadow.normalBias = 0.022;
    this.flashlight.shadow.camera.near = 0.16;
    this.flashlight.shadow.camera.far = 30;
    this.flashTarget = new THREE.Object3D();
    this.flashTarget.position.set(0, 0, -4);
    this.camera.add(this.flashlight);
    this.camera.add(this.flashTarget);
    this.flashlight.target = this.flashTarget;
    this.flashlightRig.reset(
      this.player.yaw,
      this.player.pitch,
      false,
      this.flashlight.position,
      this.flashTarget.position,
    );

    this.nearLight = new THREE.PointLight(
      0xd9c7a8,
      NEAR_LIGHT_BASE_INTENSITY,
      NEAR_LIGHT_BASE_DISTANCE,
      1.55,
    );
    this.camera.add(this.nearLight);
    this.scene.add(this.camera);

    this.heldItemView = new HeldItemView();
    this.heldItemView.setAspect(width / Math.max(1, height));
    this.thrownItem = new ThrownItemController(this.scene);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.autoClear = false;
    this.isSoftwareRenderer = this.detectSoftwareWebGL();
    this.renderer.setPixelRatio(
      this.isSoftwareRenderer
        ? 0.65
        : Math.min(window.devicePixelRatio || 1, 1.5),
    );
    this.renderer.setSize(width, height);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.AgXToneMapping;
    this.renderer.toneMappingExposure = 1.22;

    this.horrorEnv = createDarkHorrorEnvironment(this.renderer);
    if (this.horrorEnv) {
      this.scene.environment = this.horrorEnv.texture;
      this.scene.environmentIntensity = 0.24;
      this.heldItemView.setEnvironment(this.horrorEnv.texture, 0.55);
    }

    const maxAnisotropy = this.isSoftwareRenderer
      ? 1
      : this.renderer.capabilities.getMaxAnisotropy();

    this.builtScene = buildFullHouseScene(
      this.scene,
      this.world.doors,
      this.world.items,
      this.world.lightSwitches,
      this.world.batteries,
      maxAnisotropy,
    );
    this.builtScene.setRoomLightState('living_room', true);
    this.builtScene.applyRunClues(
      this.state.prisonPassword,
      this.state.clueSinkIndex,
      this.state.safeTubIndex,
    );

    this.grannyVisual = new GrannyVisual(this.scene);
    this.grannyVisual.root.visible = false;
    this.needleProjectile = new NeedleProjectileController(this.scene);
    this.knifeGauntlet = new KnifeGauntlet(this.scene);
    this.knifeGauntlet.setVisible(false);
    this.teacherPark = new TeacherPark(this.scene);
    this.teacherPark.setVisible(false);

    this.hud = new HudController({
      onFlashlightClick: () => this.handleToggleFlashlight(),
      onStartGame: () => this.startNewRun(),
      onRestartGame: () => this.startNewRun(),
      onInteractClick: () => this.handleInteract(),
      onSprintToggleClick: () => {
        this.sound.unlock();
        this.sound.playUiTap();
        this.input.toggleSprintMode();
      },
      onTrapClick: () => this.handlePlaceTrap(),
      onDropHoldStart: () => this.handleDropHoldStart(),
      onDropHoldEnd: () => this.handleDropHoldEnd(),
      onUseItemClick: () => this.handleUseNeedle(),
      onMenuOpen: () => {
        this.pauseForModal();
        this.sound.setGameplayPaused(true);
        this.sound.setMenuMusicActive(true);
      },
      onDialogClose: () => {
        this.sound.playUiTap();
        if (this.phase === 'PLAYING' || this.phase === 'HIDING') {
          this.sound.setMenuMusicActive(false);
          this.sound.setGameplayPaused(false);
          this.input.setEnabled(true);
        }
      },
      onReturnToTitle: () => this.returnToTitle(),
      onSettingsChange: (next) => this.applySettings(next),
    });

    this.keypad = new KeypadDialogController(
      () => {
        this.sound.unlock();
        this.sound.playUiTap();
      },
      (code) => {
        const ok = this.state.checkPrisonPassword(code);
        this.sound.playKeypadBeep(ok);
        if (ok) {
          const interact = this.world.interactables.find(
            (t) => t.id === 'interact_prison_keypad',
          );
          if (interact) interact.active = false;
          this.builtScene.prisonButtonLedMat.color.setHex(0x3ad45e);
          this.builtScene.prisonSupportBeams.visible = true;
          return true;
        }
        this.alertGrannyNoise(
          { x: 11.82, y: FLOOR_2F_Y, z: -1.75 },
          22.0,
        );
        return false;
      },
      () => {
        if (this.phase === 'PLAYING' && !this.hud.isModalOpen()) {
          this.input.setEnabled(true);
        }
      },
    );

    this.thermostat = new ThermostatDialogController(
      (tempC) => this.applyElectricBlanketTemp(tempC),
      () => {
        if (this.phase === 'PLAYING' && !this.hud.isModalOpen()) {
          this.input.setEnabled(true);
        }
      },
      () => this.sound.playThermostatTick(),
    );

    this.input = new InputController(
      this.hud.joystickZone,
      this.hud.joystickKnob,
      this.hud.canvasHost,
      {
        onLookDelta: (dyaw, dpitch) => this.player.applyLookDelta(dyaw, dpitch),
        onInteract: () => this.handleInteract(),
        onTrap: () => this.handlePlaceTrap(),
        onDropHoldStart: () => this.handleDropHoldStart(),
        onDropHoldEnd: () => this.handleDropHoldEnd(),
        onQuickThrow: () => this.launchHeldItemThrow(0.8),
        onUseItem: () => this.handleUseNeedle(),
        onFlashlightToggle: () => this.handleToggleFlashlight(),
        onUserGesture: () => this.sound.unlock(),
        onPauseToggle: () => this.handlePauseToggle(),
      },
    );

    this.hud.canvasHost.appendChild(this.renderer.domElement);
    this.renderer.domElement.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      this.webglLost = true;
    });
    this.renderer.domElement.addEventListener('webglcontextrestored', () => {
      this.webglLost = false;
      this.postPipeline?.resetTemporalState();
      this.handleResize();
    });

    this.applySettings(this.settings);
    this.handleResize();

    window.addEventListener('resize', () => this.handleResize());
    window.visualViewport?.addEventListener('resize', () => this.handleResize());
    document.addEventListener('fullscreenchange', () => this.handleResize());
    document.addEventListener('webkitfullscreenchange', () =>
      this.handleResize(),
    );
    window.addEventListener('orientationchange', () => {
      window.setTimeout(() => this.handleResize(), 120);
    });
    document.addEventListener('visibilitychange', () =>
      this.handleVisibilityChange(),
    );

    this.hud.dayCurtain.addEventListener('pointerdown', () => {
      if (this.phase === 'DAY_INTRO') {
        this.finishDayIntro();
      }
    });

    window.addEventListener('pointerdown', this.onGlobalGestureUnlock, {
      passive: true,
      capture: true,
    });
    window.addEventListener('keydown', this.onGlobalGestureUnlock, {
      passive: true,
      capture: true,
    });
    this.syncCameraToPlayer();
    this.syncDynamicShadows(true);
    try {
      this.renderer.compile(this.scene, this.camera);
    } catch {
      // Non-fatal in headless test environments
    }
    this.hud.setDeathVideoSrc(
      resolveAssetUrl('assets/custom/video/death_blackout.mp4'),
    );
    void this.initCustomMedia();
    this.hud.showTitle(loadEndingsProgress());
    if (import.meta.env.DEV) {
      this.applyDevSceneFromUrl();
    }
    if (this.phase === 'TITLE') {
      this.sound.setMenuMusicActive(true);
    }
    this.lastTime = performance.now();
    this.loop(this.lastTime);
  }

  private applySettings(next: GameSettings): void {
    this.settings = saveSettings(next);
    this.sound.setMuted(this.settings.muted);
    this.sound.setMasterVolume(this.settings.volume);
    this.hud.setDeathVideoAudio(this.settings.volume, this.settings.muted);
    this.input.setSensitivityMultiplier(this.settings.sensitivity);
    this.applyShadowQuality(this.settings.shadowQuality);
    this.hud.syncSettings(this.settings);
  }

  private applyShadowQuality(quality: GameSettings['shadowQuality']): void {
    const enabled = quality !== 'off';
    this.renderer.shadowMap.enabled = enabled;
    this.renderer.shadowMap.needsUpdate = true;
    this.flashlight.castShadow = enabled;
    const targetSize = this.isSoftwareRenderer
      ? 256
      : quality === 'high'
        ? 2048
        : 1024;
    this.flashlight.shadow.radius = quality === 'high' ? 3.2 : 2.6;
    if (this.flashlight.shadow.mapSize.x !== targetSize) {
      this.flashlight.shadow.mapSize.set(targetSize, targetSize);
      if (this.flashlight.shadow.map) {
        this.flashlight.shadow.map.dispose();
        this.flashlight.shadow.map = null;
      }
    }
    this.syncDynamicShadows(true);
    this.syncPostPipeline(quality);
  }

  private syncPostPipeline(quality: GameSettings['shadowQuality']): void {
    const allowSoftwarePost = import.meta.env.DEV && this.qaAllowSoftwarePost;
    const preset = resolvePostFxPreset(
      quality,
      this.isSoftwareRenderer,
      allowSoftwarePost,
    );
    if (!preset.useComposer) {
      this.usePostPipeline = false;
      this.renderer.toneMapping = preset.rendererToneMapping;
      return;
    }

    if (!this.postPipeline) {
      try {
        this.postPipeline = new HorrorPostPipeline(
          this.renderer,
          this.scene,
          this.camera,
          this.heldItemView,
        );
      } catch {
        this.postPipeline = null;
        this.usePostPipeline = false;
        this.renderer.toneMapping = THREE.AgXToneMapping;
        return;
      }
    }

    this.postPipeline.applyPreset(preset);
    const width = Math.max(
      2,
      this.hud.canvasHost.clientWidth || window.innerWidth,
    );
    const height = Math.max(
      2,
      this.hud.canvasHost.clientHeight || window.innerHeight,
    );
    this.postPipeline.setSize(width, height);
    this.renderer.toneMapping = preset.rendererToneMapping;
    this.usePostPipeline = true;
  }

  private syncDynamicShadows(force = false): void {
    const q = this.settings.shadowQuality;
    const playerRoom = getRoomAtPosition(this.player.pos);
    const timeArg = force ? undefined : this.elapsed;
    if (q === 'off') {
      this.builtScene.updateDynamicLightShadows(
        this.player.pos,
        playerRoom,
        0,
        256,
        2.0,
        timeArg,
      );
      return;
    }
    const maxRoomLights = 1;
    const mapSize = this.isSoftwareRenderer ? 256 : q === 'high' ? 1024 : 512;
    const blurRadius = q === 'high' ? 3.4 : 2.8;
    this.builtScene.updateDynamicLightShadows(
      this.player.pos,
      playerRoom,
      maxRoomLights,
      mapSize,
      blurRadius,
      timeArg,
    );
  }

  private pauseForModal(): void {
    this.sound.unlock();
    this.sound.playUiTap();
    this.throwHoldActive = false;
    this.throwHoldElapsed = 0;
    this.input.setEnabled(false);
    this.sound.setTvStaticVolume(false);
  }

  private lockInputForLiveDialog(): void {
    this.sound.unlock();
    this.sound.playUiTap();
    this.throwHoldActive = false;
    this.throwHoldElapsed = 0;
    this.input.setEnabled(false);
  }

  private closeLiveDialogs(): void {
    this.keypad.forceClose();
    this.thermostat.forceClose();
  }

  private handlePauseToggle(): void {
    if (this.phase === 'PLAYING' || this.phase === 'HIDING') {
      if (this.hud.isLiveDialogOpen()) {
        this.closeLiveDialogs();
      }
      this.hud.togglePauseMenu();
    }
  }

  private handleVisibilityChange(): void {
    if (document.hidden) {
      this.sound.setPaused(true);
      if (this.phase === 'DYING' && this.deathSeq?.stage === 'VIDEO') {
        this.hud.setDeathVideoPaused(true);
      }
      this.lastTime = performance.now();
      if (
        (this.phase === 'PLAYING' || this.phase === 'HIDING') &&
        !this.hud.isPauseBlockingModalOpen()
      ) {
        if (this.hud.isLiveDialogOpen()) {
          this.closeLiveDialogs();
        }
        this.hud.openPauseMenu();
      }
    } else {
      this.sound.setPaused(false);
      if (this.phase === 'DYING' && this.deathSeq?.stage === 'VIDEO') {
        this.hud.setDeathVideoPaused(false);
      }
      this.lastTime = performance.now();
      if (this.phase === 'PLAYING' || this.phase === 'HIDING') {
        void this.requestWakeLock();
      }
    }
  }

  private async requestWakeLock(): Promise<void> {
    if (typeof navigator === 'undefined' || !('wakeLock' in navigator)) return;
    if (this.wakeLockSentinel && !this.wakeLockSentinel.released) return;
    try {
      this.wakeLockSentinel = await navigator.wakeLock.request('screen');
    } catch {
      // Ignored cleanly when battery saver / permissions disallow wake lock
    }
  }

  private releaseWakeLock(): void {
    if (!this.wakeLockSentinel) return;
    const sentinel = this.wakeLockSentinel;
    this.wakeLockSentinel = null;
    void sentinel.release().catch(() => {});
  }

  private returnToTitle(): void {
    if (this.dayIntroTimer !== null) {
      window.clearTimeout(this.dayIntroTimer);
      this.dayIntroTimer = null;
    }
    this.closeLiveDialogs();
    this.phase = 'TITLE';
    this.deathSeq = null;
    this.hud.hideDeathBlackout();
    this.teacherKnockback = null;
    this.hideToggleCooldown = 0;
    this.throwHoldActive = false;
    this.throwHoldElapsed = 0;
    this.blanketOverheatFlashTimer = 0;
    this.blanketSparkFlashTimer = 0;
    this.input.setEnabled(false);
    this.input.setTouchSprintMode(false);
    this.sound.stopGameplayLoops();
    this.sound.stopJumpscare();
    this.sound.setGameplayPaused(false);
    this.sound.setMenuMusicActive(true);
    this.builtScene.tvStatic.setActive(false);
    this.builtScene.soySauceJetGroup.visible = false;
    this.builtScene.soySaucePuddle.visible = false;
    this.builtScene.blanketOverheatGroup.visible = false;
    this.builtScene.blanketSparkGroup.visible = false;
    this.builtScene.blanketScorchMesh.visible = false;
    this.heldItemView.setHeldItem(null);
    this.cutscene.reset();
    this.builtScene.setCutsceneFloorMode('NONE');
    this.granny.resetForNewDay(true);
    this.grannyVisual.root.visible = false;
    this.grannyVisual.root.rotation.set(0, 0, 0);
    this.knifeGauntlet.setVisible(false);
    this.teacherPark.setVisible(false);
    this.flashlight.intensity = 0;
    this.nearLight.intensity = NEAR_LIGHT_BASE_INTENSITY;
    this.nearLight.distance = NEAR_LIGHT_BASE_DISTANCE;
    this.builtScene.resetAllRoomLightsOff();
    this.builtScene.setRoomLightState('living_room', true);
    this.player.resetPosition(PLAYER_START_SPAWN);
    this.syncCameraToPlayer();
    this.currentGrannyDanger = 0;
    this.postPipeline?.resetTemporalState();
    this.releaseWakeLock();
    this.hud.showTitle(loadEndingsProgress());
  }

  private detectSoftwareWebGL(): boolean {
    try {
      const gl = this.renderer.getContext();
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      const unmasked = dbg
        ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) ?? '')
        : '';
      const baseRenderer = String(gl.getParameter(gl.RENDERER) ?? '');
      return /SwiftShader|llvmpipe|Software/i.test(
        `${unmasked} ${baseRenderer}`,
      );
    } catch {
      return false;
    }
  }

  private async initCustomMedia(): Promise<void> {
    this.hud.setJumpscareImageSrc(createGrannyJumpscareDataUrl());
    this.ending1ImageSrc = createEnding1FallbackDataUrl();
    this.ending2ImageSrc = createEnding2FallbackDataUrl();

    const manifest = await loadCustomAssetManifest();
    this.sound.preloadAudioManifest(manifest.audio, import.meta.env.BASE_URL);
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
    if (manifest.audio.granny_footstep) {
      this.sound.preloadGrannyFootstep(
        resolveAssetUrl(manifest.audio.granny_footstep),
      );
    }
    if (manifest.video?.death_blackout) {
      this.hud.setDeathVideoSrc(resolveAssetUrl(manifest.video.death_blackout));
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
    const width = Math.max(
      1,
      this.hud.canvasHost.clientWidth || window.innerWidth,
    );
    const height = Math.max(
      1,
      this.hud.canvasHost.clientHeight || window.innerHeight,
    );
    this.camera.fov = this.computeVerticalFov(width, height);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.heldItemView.setAspect(width / height);
    const coarsePointer =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(pointer: coarse)').matches;
    const maxDpr = coarsePointer ? 1.25 : 1.5;
    this.renderer.setPixelRatio(
      this.isSoftwareRenderer
        ? 0.65
        : Math.min(window.devicePixelRatio || 1, maxDpr),
    );
    this.renderer.setSize(width, height);
    this.postPipeline?.setSize(width, height);
  }

  private startNewRun(): void {
    this.sound.unlock();
    this.hud.unlockDeathVideo();
    this.sound.playUiTap();
    this.sound.setMenuMusicActive(false);
    this.sound.setGameplayPaused(false);
    this.sound.stopGameplayLoops();
    this.sound.stopJumpscare();

    this.clearTrapMeshes();
    this.builtScene.dispose();
    this.world = createFullHouseWorldSpec();
    this.state = new GameState();
    const maxAniso = this.isSoftwareRenderer
      ? 1
      : this.renderer.capabilities.getMaxAnisotropy();
    this.builtScene = buildFullHouseScene(
      this.scene,
      this.world.doors,
      this.world.items,
      this.world.lightSwitches,
      this.world.batteries,
      maxAniso,
    );
    this.builtScene.resetAllRoomLightsOff();
    this.flashlight.intensity = 0;
    this.nearLight.intensity = NEAR_LIGHT_BASE_INTENSITY;
    this.nearLight.distance = NEAR_LIGHT_BASE_DISTANCE;
    this.builtScene.applyRunClues(
      this.state.prisonPassword,
      this.state.clueSinkIndex,
      this.state.safeTubIndex,
    );
    void this.initCustomMedia();

    this.cutscene.reset();
    this.builtScene.setCutsceneFloorMode('NONE');
    this.thermostat.reset();
    this.knifeGauntlet.reset();
    this.teacherPark.reset();
    this.teacherGraceTimer = 0;
    this.hideToggleCooldown = 0;
    this.madeLoudNoiseInStorage = false;
    this.bambooShakeTimer = 0;
    this.blanketOverheatFlashTimer = 0;
    this.blanketSparkFlashTimer = 0;
    this.teacherKnockback = null;
    this.throwHoldActive = false;
    this.throwHoldElapsed = 0;
    this.pendingNeedleCooldownOnPickup = false;
    this.lastGruntTime = -10;
    this.runElapsedSec = 0;
    this.camera.rotation.z = 0;

    this.dresserTargetZ = 0;
    this.teddyTargetX = -2.8;
    this.deathSeq = null;
    this.needleProjectile.clear();
    this.thrownItem.clear();
    this.heldItemView.setHeldItem(null);
    this.grannyVisual.root.rotation.set(0, 0, 0);
    this.player.trapsRemaining = MAX_TRAPS;
    this.player.placedTraps = [];
    this.lastSafePos = { ...PLAYER_START_SPAWN };
    this.currentGrannyDanger = 0;
    this.postPipeline?.resetTemporalState();

    void this.requestWakeLock();
    this.beginDayIntro('집에서 탈출하세요.');
  }

  private recoverLostItemsTo(pos: Vec3): void {
    const activeThrownId = this.thrownItem.getActiveItemId();
    if (activeThrownId) {
      const thrownWorld = this.world.items.find(
        (i) => i.id === activeThrownId,
      );
      if (thrownWorld) {
        thrownWorld.x = pos.x;
        thrownWorld.y = pos.y + 0.14;
        thrownWorld.z = pos.z;
        thrownWorld.visible = true;
        thrownWorld.pickedUp = false;
      }
    }
    if (this.needleProjectile.isActive() || this.granny.hasStuckNeedle) {
      const needle = this.world.items.find((i) => i.id === 'needle');
      if (needle && !needle.visible && this.state.heldItem !== 'needle') {
        needle.x = pos.x;
        needle.y = pos.y + 0.14;
        needle.z = pos.z;
        needle.visible = true;
        needle.pickedUp = false;
      }
    }
  }

  private clearTrapMeshes(): void {
    for (const mesh of this.trapMeshes) {
      mesh.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
    }
    this.trapMeshes.length = 0;
    this.builtScene.trapsGroup.clear();
  }

  private beginDayIntro(subtitle: string): void {
    this.phase = 'DAY_INTRO';
    this.closeLiveDialogs();
    this.state.flashlightOn = false;
    this.flashlight.intensity = 0;
    this.nearLight.intensity = NEAR_LIGHT_BASE_INTENSITY;
    this.nearLight.distance = NEAR_LIGHT_BASE_DISTANCE;
    for (const sw of this.world.lightSwitches) {
      const interact = this.world.interactables.find(
        (t) => t.lightSwitchId === sw.id,
      );
      if (interact) {
        interact.label = `${sw.label} 켜기`;
      }
    }
    this.builtScene.resetAllRoomLightsOff();
    this.input.setEnabled(false);
    this.input.setTouchSprintMode(false);
    this.sound.setMenuMusicActive(false);
    this.sound.setGameplayPaused(false);
    this.sound.stopGameplayLoops();
    this.sound.stopJumpscare();
    this.builtScene.tvStatic.setActive(false);
    this.builtScene.soySauceJetGroup.visible = false;
    this.builtScene.soySaucePuddle.visible = false;
    this.builtScene.blanketOverheatGroup.visible = false;
    this.builtScene.blanketSparkGroup.visible = false;
    this.builtScene.blanketScorchMesh.visible = false;
    this.recoverLostItemsTo(this.lastSafePos);
    this.needleProjectile.clear();
    this.thrownItem.clear();
    this.throwHoldActive = false;
    this.throwHoldElapsed = 0;
    this.teacherKnockback = null;
    this.teacherGraceTimer = 0;
    this.hideToggleCooldown = 0;
    this.deathSeq = null;
    this.hud.showJumpscare(false);
    this.hud.hideDeathBlackout();
    this.syncBatteriesVisuals();
    this.builtScene.carHeadlightBeam.visible = false;

    // Clear all placed traps on death/new day and refill 2/2
    this.clearTrapMeshes();
    this.player.placedTraps = [];
    this.player.trapsRemaining = MAX_TRAPS;

    this.cutscene.reset();
    this.builtScene.setCutsceneFloorMode('NONE');
    this.knifeGauntlet.reset();
    this.teacherPark.reset();
    this.madeLoudNoiseInStorage = false;
    this.bambooShakeTimer = 0;
    this.blanketOverheatFlashTimer = 0;
    this.blanketSparkFlashTimer = 0;
    this.camera.rotation.z = 0;

    this.granny.resetForNewDay(true);
    this.grannyVisual.root.visible = false;
    this.grannyVisual.root.rotation.set(0, 0, 0);
    this.grannyVisual.setStuckNeedleVisible(false);
    this.heldItemView.setHeldItem(this.state.heldItem);

    // Reset dynamic room props to expanded house layout coordinates
    this.builtScene.kitchenSinkGroup.position.set(-20.5, FLOOR_1F_Y, -3.6);
    this.builtScene.kitchenSinkGroup.rotation.set(0, 0, 0);
    this.builtScene.carGroup.position.set(-4.0, FLOOR_B1_Y, -5.4);
    this.builtScene.garageShutter.position.y = FLOOR_B1_Y + 1.45;

    this.builtScene.emptyRoomLight.intensity = 0;
    this.builtScene.emptyBulbMat.color.setHex(0x22201d);
    this.builtScene.spiderRig.position.set(3.2, 3.25, 7.4);
    const switchTarget = this.world.interactables.find(
      (t) => t.id === 'interact_empty_switch',
    );
    if (switchTarget) switchTarget.active = true;

    const deadlyTubZ = this.state.safeTubIndex === 0 ? 9.3 : 5.5;
    this.builtScene.bathWater.visible = false;
    this.builtScene.bathWater.position.set(10.75, FLOOR_2F_Y + 0.14, deadlyTubZ);

    this.builtScene.prisonPlanks.rotation.set(0, 0, 0);
    this.builtScene.prisonPlanks.position.set(16.3, FLOOR_2F_Y - 0.04, 0);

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
    this.flashlightRig.reset(
      this.player.yaw,
      this.player.pitch,
      false,
      this.flashlight.position,
      this.flashTarget.position,
    );
    this.atmosphere.update(
      this.scene,
      0,
      this.player.pos.y,
      this.phase,
      true,
    );
    this.currentGrannyDanger = 0;
    this.postPipeline?.resetTemporalState();

    this.hud.showDayIntro(this.state.day, subtitle);
    if (this.dayIntroTimer !== null) {
      window.clearTimeout(this.dayIntroTimer);
    }
    this.dayIntroTimer = window.setTimeout(() => {
      this.finishDayIntro();
    }, this.state.day === 1 ? 1500 : 2000);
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
    this.hud.showToast(`DAY ${this.state.day}`, 2600);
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

  private syncBatteriesVisuals(): void {
    for (const bat of this.world.batteries) {
      const visible = bat.visible !== false && !bat.collected;
      const mesh = this.builtScene.batteryMeshes.get(bat.id);
      if (mesh) {
        mesh.position.set(bat.x, bat.y, bat.z);
        mesh.visible = visible;
      }
      const interact = this.world.interactables.find(
        (t) => t.id === `pickup_${bat.id}`,
      );
      if (interact) {
        interact.active = visible;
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
      allowPrisonBridge: this.state.prisonBridgeLocked,
      walls: this.world.walls,
    };
  }

  private alertGrannyNoise(pos: Vec3, radius: number): void {
    const wasState = this.granny.state;
    const heard = this.granny.hearNoise(pos, radius, this.getNavOptions());
    if (
      heard &&
      wasState !== 'CHASE' &&
      this.granny.state === 'INVESTIGATE' &&
      this.elapsed - this.lastGruntTime >= 2.4
    ) {
      this.lastGruntTime = this.elapsed;
      const spatial = computeSpatialAudio(
        this.granny.pos,
        this.player.pos,
        this.player.yaw,
        22,
      );
      this.sound.playGrannyAlertGrunt(
        spatial.pan,
        spatial.gain,
        spatial.occlusionHz,
      );
    }
  }

  private handleDropHoldStart(): void {
    if (
      this.phase !== 'PLAYING' ||
      this.hud.isModalOpen() ||
      !this.state.heldItem ||
      this.thrownItem.isActive()
    ) {
      return;
    }
    this.sound.unlock();
    this.throwHoldActive = true;
    this.throwHoldElapsed = 0;
  }

  private handleDropHoldEnd(): void {
    if (!this.throwHoldActive) return;
    const heldTime = this.throwHoldElapsed;
    this.throwHoldActive = false;
    this.throwHoldElapsed = 0;

    if (heldTime < 0.22) {
      this.handleDropItem();
      return;
    }

    const power = Math.min(1, 0.25 + (heldTime - 0.22) / 0.78);
    this.launchHeldItemThrow(power);
  }

  private handleDropItem(): void {
    if (this.phase !== 'PLAYING' || this.hud.isModalOpen()) return;
    this.sound.unlock();
    const dropPos = this.getSafeDropPosition();
    const res = this.state.dropHeldItem(dropPos, this.world.items);
    if (!res.droppedItem) return;

    this.heldItemView.setHeldItem(null);
    this.sound.playItemDrop();
    this.alertGrannyNoise(dropPos, 10.0);
    if (this.teacherPark.isPlayerInsideStorage(dropPos)) {
      this.madeLoudNoiseInStorage = true;
    }
    this.syncWorldItemsVisuals();
  }

  private launchHeldItemThrow(power01: number): void {
    if (
      this.phase !== 'PLAYING' ||
      this.hud.isModalOpen() ||
      !this.state.heldItem ||
      this.thrownItem.isActive()
    ) {
      return;
    }
    this.sound.unlock();
    const itemId = this.state.heldItem;
    this.state.heldItem = null;
    this.heldItemView.setHeldItem(null);

    const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(
      this.camera.quaternion,
    );
    this.thrownItem.launch(
      itemId,
      {
        x: this.camera.position.x,
        y: this.camera.position.y,
        z: this.camera.position.z,
      },
      { x: dir.x, y: dir.y, z: dir.z },
      power01,
      this.player.pos.y,
    );
    this.sound.playItemThrow();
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

    if (this.state.needleCooldownSec > 0) {
      this.sound.playUiTap();
      return;
    }

    this.sound.unlock();
    this.sound.playNeedleShoot();
    if (this.teacherPark.isPlayerInsideStorage(this.player.pos)) {
      this.madeLoudNoiseInStorage = true;
    }

    this.state.heldItem = null;
    this.heldItemView.setHeldItem(null);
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
      this.player.pos.y,
    );
  }

  private handlePlaceTrap(): void {
    if (this.phase !== 'PLAYING' || this.hud.isModalOpen()) return;
    this.sound.unlock();

    const trap = this.player.placeTrap(this.world.walls, this.world.ramps);
    if (!trap) {
      return;
    }

    const mesh = createBearTrapMesh(this.builtScene.textures);
    mesh.position.set(trap.x, trap.y, trap.z);
    mesh.rotation.set(trap.rotX ?? 0, 0, trap.rotZ ?? 0);
    mesh.userData.trapId = trap.id;
    this.trapMeshes.push(mesh);
    this.builtScene.trapsGroup.add(mesh);

    this.sound.playTrapPlace();
  }

  private applyElectricBlanketTemp(tempC: number): void {
    const res = this.state.setElectricBlanketTemp(tempC);
    this.sound.playThermostatConfirm(res === 'ACTIVATED');

    if (res === 'ACTIVATED') {
      if (this.granny.state === 'DORMANT') {
        this.granny.wakeUp(this.player.pos, this.getNavOptions());
      }
      this.granny.triggerBlanketSleepRush(this.getNavOptions());
      this.blanketOverheatFlashTimer = 2.0;
    } else if (res === 'BURNED_OUT') {
      this.blanketSparkFlashTimer = 0.85;
    } else if (res === 'OVERHEAT') {
      this.blanketOverheatFlashTimer = 1.8;
    }
  }

  private beginDeathSequence(
    kind: DeathSequenceKind,
    duration: number,
    cause: string,
  ): void {
    if (this.phase === 'DYING' || this.phase === 'GAME_OVER') return;
    this.closeLiveDialogs();
    this.phase = 'DYING';
    this.throwHoldActive = false;
    this.throwHoldElapsed = 0;
    this.teacherKnockback = null;
    this.input.setEnabled(false);

    let spiderDropX = 3.2;
    let spiderDropZ = 7.4;
    const spiderDropY = Math.max(FLOOR_1F_Y + 0.9, this.camera.position.y - 0.12);
    let targetPitch = this.camera.rotation.x;
    let targetYaw = this.camera.rotation.y;

    if (kind === 'spider') {
      const fwdX = -Math.sin(this.camera.rotation.y);
      const fwdZ = -Math.cos(this.camera.rotation.y);
      const idealX = this.camera.position.x + fwdX * 0.72;
      const idealZ = this.camera.position.z + fwdZ * 0.72;
      spiderDropX = Math.max(0.15, Math.min(6.45, idealX));
      spiderDropZ = Math.max(3.35, Math.min(11.65, idealZ));

      const dx = spiderDropX - this.camera.position.x;
      const dy = spiderDropY - this.camera.position.y;
      const dz = spiderDropZ - this.camera.position.z;
      const hDist = Math.max(0.2, Math.hypot(dx, dz));
      targetYaw = Math.atan2(-dx, -dz);
      targetPitch = Math.max(-0.45, Math.min(1.05, Math.atan2(dy, hDist)));
    }

    const blackoutMessage = pickRandomGrannyDeathMessage();

    this.deathSeq = {
      kind,
      stage: 'EFFECT',
      stageElapsed: 0,
      effectDuration: kind === 'granny' ? 0.4 : duration,
      videoFallbackElapsed: 0,
      lastVideoTime: 0,
      videoStallSec: 0,
      cause,
      blackoutMessage,
      startPitch: this.camera.rotation.x,
      startYaw: this.camera.rotation.y,
      targetPitch,
      targetYaw,
      spiderDropX,
      spiderDropZ,
      spiderDropY,
    };
  }

  private completeDeathSequence(cause: string): void {
    this.deathSeq = null;
    this.hud.showJumpscare(false);
    this.hud.hideDeathBlackout();
    this.recoverLostItemsTo(this.lastSafePos);
    const outcome = this.state.advanceDayOrGameOver(
      cause,
      this.lastSafePos,
      this.world.items,
    );
    this.pendingNeedleCooldownOnPickup = false;
    this.syncWorldItemsVisuals();

    if (outcome === 'GAME_OVER') {
      this.phase = 'GAME_OVER';
      this.releaseWakeLock();
      this.hud.showGameOver(cause, {
        elapsedSec: this.runElapsedSec,
        day: this.state.day,
        endings: loadEndingsProgress(),
      });
      return;
    }

    this.beginDayIntro('집에서 탈출하세요.');
  }

  private openDoorById(doorId: string, silent = false): void {
    const doorVis = this.builtScene.doorVisuals.get(doorId);
    if (!doorVis || doorVis.def.isOpen) return;

    doorVis.def.isOpen = true;
    doorVis.targetAngle = doorVis.def.openDir * (Math.PI * 0.48);
    if (doorId === 'storage_door') {
      this.teacherGraceTimer = 0.6;
    }
    const blocker = this.world.walls.find((w) => w.id === doorVis.def.wallId);
    if (blocker) blocker.solid = false;

    const interact = this.world.interactables.find((t) => t.doorId === doorId);
    if (interact) {
      interact.label = `${doorVis.def.label} 닫기`;
    }
    if (!silent) {
      const spatial = computeSpatialAudio(
        doorVis.def.hingePos,
        this.player.pos,
        this.player.yaw,
        16,
      );
      this.sound.playDoorCreak(
        true,
        spatial.pan,
        doorVis.def.id === 'prison_door',
        spatial.gain,
        spatial.occlusionHz,
      );
    }
  }

  private handleInteract(): void {
    if (this.hud.isModalOpen()) return;
    this.sound.unlock();

    if (this.phase === 'HIDING') {
      if (this.hideToggleCooldown > 0) return;
      const prevHideType = this.player.hidingSpot?.type;
      this.player.exitHiding();
      this.granny.notifyPlayerExitedHide();
      this.phase = 'PLAYING';
      this.hideToggleCooldown = 0.4;
      this.sound.playHide(
        false,
        prevHideType === 'locker'
          ? 'closet'
          : prevHideType === 'table'
            ? 'table'
            : 'bed',
      );
      return;
    }

    if (this.phase !== 'PLAYING' || !this.activeTarget || this.teacherKnockback) {
      return;
    }
    const target = this.activeTarget;

    if (target.kind === 'door' && target.doorId) {
      const doorVis = this.builtScene.doorVisuals.get(target.doorId);
      if (!doorVis) return;

      const blocker = this.world.walls.find((w) => w.id === doorVis.def.wallId);
      if (doorVis.def.isOpen && blocker) {
        const pad = 0.38;
        if (
          Math.abs(this.player.pos.y - blocker.minY) < 1.8 &&
          this.player.pos.x >= blocker.minX - pad &&
          this.player.pos.x <= blocker.maxX + pad &&
          this.player.pos.z >= blocker.minZ - pad &&
          this.player.pos.z <= blocker.maxZ + pad
        ) {
          return;
        }
      }

      doorVis.def.isOpen = !doorVis.def.isOpen;
      if (doorVis.def.isOpen && target.doorId === 'storage_door') {
        this.teacherGraceTimer = 0.6;
      }
      doorVis.targetAngle = doorVis.def.isOpen
        ? doorVis.def.openDir * (Math.PI * 0.48)
        : 0;
      if (blocker) blocker.solid = !doorVis.def.isOpen;

      const base = doorVis.def.label;
      target.label = doorVis.def.isOpen ? `${base} 닫기` : `${base} 열기`;
      const spatial = computeSpatialAudio(
        doorVis.def.hingePos,
        this.player.pos,
        this.player.yaw,
        16,
      );
      this.sound.playDoorCreak(
        doorVis.def.isOpen,
        spatial.pan,
        target.doorId === 'prison_door',
        spatial.gain,
        spatial.occlusionHz,
      );
      return;
    }

    if (target.kind === 'hide' && target.hidingSpotId) {
      if (this.hideToggleCooldown > 0) return;
      if (
        target.hidingSpotId === 'bath_tub_0' ||
        target.hidingSpotId === 'bath_tub_1'
      ) {
        const tubIdx = target.hidingSpotId === 'bath_tub_0' ? 0 : 1;
        if (tubIdx !== this.state.safeTubIndex) {
          const deadlyTubZ = tubIdx === 0 ? 5.5 : 9.3;
          this.sound.playWaterFill();
          this.builtScene.bathWater.visible = true;
          this.builtScene.bathWater.position.set(
            10.75,
            FLOOR_2F_Y + 0.14,
            deadlyTubZ,
          );
          this.beginDeathSequence(
            'drown',
            2.0,
            '핏물이 차오른 욕조에 빠졌다.',
          );
          return;
        }
      }

      const spot = this.world.hidingSpots.find(
        (s) => s.id === target.hidingSpotId,
      );
      if (!spot) return;

      this.granny.notifyPlayerEnteredHide(
        spot.id,
        this.player.pos,
        this.world.walls,
      );
      this.player.enterHiding(spot);
      this.input.setTouchSprintMode(false);
      this.throwHoldActive = false;
      this.throwHoldElapsed = 0;
      this.phase = 'HIDING';
      this.hideToggleCooldown = 0.5;
      this.sound.playHide(
        true,
        spot.type === 'locker'
          ? 'closet'
          : spot.type === 'table'
            ? 'table'
            : 'bed',
      );
      return;
    }

    if (target.kind === 'note') {
      this.pauseForModal();
      this.hud.openDeskNote();
      return;
    }

    if (target.kind === 'dresser') {
      if (this.state.dresserOpened) {
        return;
      }
      this.state.dresserOpened = true;
      this.dresserTargetZ = 0.34;
      target.active = false;
      const bat2f = this.world.batteries.find((b) => b.id === 'battery_2f');
      if (bat2f) {
        bat2f.visible = true;
        this.syncBatteriesVisuals();
      }
      this.sound.playDoorCreak(true);
      return;
    }

    if (target.kind === 'prison_keypad') {
      if (this.state.prisonBridgeLocked) {
        return;
      }
      this.lockInputForLiveDialog();
      this.hud.deferModalOpen(() => {
        if (this.phase !== 'PLAYING' || this.hud.isModalOpen()) return;
        const dlg = document.getElementById('keypad-dialog');
        if (dlg instanceof HTMLDialogElement) {
          this.hud.guardDialogLightDismiss(dlg);
        }
        this.keypad.open();
      });
      return;
    }

    if (target.kind === 'vase') {
      if (this.state.vaseBroken) return;
      this.state.vaseBroken = true;
      target.active = false;
      this.builtScene.vaseIntact.visible = false;
      this.builtScene.vaseShards.visible = true;
      const key1 = this.world.items.find((i) => i.id === 'key1');
      if (key1) {
        key1.visible = true;
        this.syncWorldItemsVisuals();
      }
      this.sound.playVaseShatter();
      this.alertGrannyNoise(target.worldPos, 20.0);
      this.hud.showToast('꽃병이 깨지며 [열쇠 1]이 나왔다!', 2800);
      return;
    }

    if (target.kind === 'recover_needle') {
      if (this.granny.recoverNeedle()) {
        this.grannyVisual.setStuckNeedleVisible(false);
        if (this.state.heldItem && this.state.heldItem !== 'needle') {
          this.state.dropHeldItem(this.getSafeDropPosition(), this.world.items);
        }
        const needleItem = this.world.items.find((i) => i.id === 'needle');
        if (needleItem) {
          needleItem.pickedUp = true;
          needleItem.visible = false;
        }
        this.state.heldItem = 'needle';
        this.pendingNeedleCooldownOnPickup = false;
        this.state.startNeedleRecoveryCooldown();
        this.heldItemView.setHeldItem('needle');
        this.syncWorldItemsVisuals();
        this.sound.playNeedleReload();
        this.hud.showToast('바늘 회수! (재사용 대기 1분 30초)', 3000);
      }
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
          '주방 칼에 손을 베여 쓰러졌다.',
        );
      }
      return;
    }

    if (target.kind === 'electric_blanket') {
      if (this.state.electricBlanketUsed) {
        this.sound.playUiTap();
        this.blanketSparkFlashTimer = 0.85;
        return;
      }
      this.lockInputForLiveDialog();
      this.hud.deferModalOpen(() => {
        if (this.phase !== 'PLAYING' || this.hud.isModalOpen()) return;
        const dlg = document.getElementById('thermostat-dialog');
        if (dlg instanceof HTMLDialogElement) {
          this.hud.guardDialogLightDismiss(dlg);
        }
        this.thermostat.open();
      });
      return;
    }

    if (target.kind === 'light_switch') {
      target.active = false;
      this.builtScene.emptyBulbMat.color.setHex(0xfff4d2);
      this.builtScene.emptyRoomLight.intensity = 2.4;
      this.sound.playButtonClick();
      this.sound.playSpiderScreech();
      this.beginDeathSequence(
        'spider',
        1.45,
        '공실 불을 켰다가 떨어진 거미에 당했다.',
      );
      return;
    }

    if (target.kind === 'room_light_switch' && target.lightSwitchId) {
      const rig = this.builtScene.roomLights.get(target.lightSwitchId);
      if (!rig) return;
      const nextOn = !rig.isOn;
      this.builtScene.setRoomLightState(rig.def.id, nextOn);
      this.syncDynamicShadows(true);
      target.label = nextOn ? `${rig.def.label} 끄기` : `${rig.def.label} 켜기`;
      const spatial = computeSpatialAudio(
        rig.def.switchPos,
        this.player.pos,
        this.player.yaw,
        14,
      );
      this.sound.playSwitchClick(
        nextOn,
        spatial.gain,
        spatial.pan,
        spatial.occlusionHz,
      );
      return;
    }

    if (target.kind === 'battery' && target.batteryId) {
      const bat = this.world.batteries.find((b) => b.id === target.batteryId);
      if (!bat || bat.collected) return;
      if (!this.state.rechargeFlashlight()) {
        this.sound.playUiTap();
        return;
      }
      bat.collected = true;
      target.active = false;
      const mesh = this.builtScene.batteryMeshes.get(bat.id);
      if (mesh) {
        mesh.visible = false;
      }
      this.sound.playItemPickup();
      return;
    }

    if (target.kind === 'crt_tv') {
      this.state.tvActive = !this.state.tvActive;
      if (!this.state.tvActive) {
        this.state.tvCooldownSec = 6.0;
      } else {
        this.alertGrannyNoise({ x: -2.0, y: 0, z: -9.8 }, 24.0);
      }
      this.builtScene.tvStatic.setActive(this.state.tvActive);
      const tvSpatial = computeSpatialAudio(
        { x: -2.0, y: 0, z: -9.8 },
        this.player.pos,
        this.player.yaw,
        14,
      );
      this.sound.setTvStaticVolume(
        this.state.tvActive,
        Math.max(0.15, tvSpatial.gain),
        tvSpatial.pan,
      );
      return;
    }

    if (target.kind === 'teddy_bear') {
      if (this.state.teddyPushed) {
        return;
      }
      this.state.teddyPushed = true;
      target.active = false;
      this.teddyTargetX = -1.75;
      const teddyWall = this.world.walls.find(
        (w) => w.id === 'furniture_teddy',
      );
      if (teddyWall) {
        teddyWall.minX = -2.35;
        teddyWall.maxX = -1.15;
      }
      const needle = this.world.items.find((i) => i.id === 'needle');
      if (needle) {
        needle.visible = true;
        this.syncWorldItemsVisuals();
      }
      this.sound.playTeddySlide();
      return;
    }

    if (target.kind === 'lockbox') {
      const res = this.state.tryInsertLockboxKey(this.world.items);
      if (res.status === 'INSERTED_ONE') {
        this.heldItemView.setHeldItem(this.state.heldItem);
        this.sound.playLockboxUnlock();
        if (this.state.lockboxKey1) {
          this.builtScene.lockboxLed1Mat.color.setHex(0x3ad45e);
        }
        if (this.state.lockboxKey2) {
          this.builtScene.lockboxLed2Mat.color.setHex(0x3ad45e);
        }
        this.hud.showToast(`${ITEM_LABELS[res.insertedKey!]} 장착 완료`, 2400);
      } else if (res.status === 'UNLOCKED_CAR_KEY') {
        this.heldItemView.setHeldItem(this.state.heldItem);
        this.sound.playLockboxUnlock();
        this.builtScene.lockboxLed1Mat.color.setHex(0x3ad45e);
        this.builtScene.lockboxLed2Mat.color.setHex(0x3ad45e);
        this.syncWorldItemsVisuals();
        this.hud.showToast('[차키]가 나왔다!', 2800);
      } else if (res.status !== 'ALREADY_DONE') {
        this.sound.playUiTap();
        this.hud.showToast('열쇠 1과 열쇠 2가 필요하다.', 2200);
      }
      return;
    }

    if (target.kind === 'car_ignition') {
      if (!this.state.carKeyInserted) {
        if (this.state.heldItem === 'car_key') {
          this.state.carKeyInserted = true;
          this.state.heldItem = null;
          this.heldItemView.setHeldItem(null);
          this.builtScene.carHeadlightMat.color.setHex(0xfff1bf);
          this.builtScene.carHeadlightBeam.visible = true;
          this.sound.playLockboxUnlock();
          this.hud.showToast(
            this.state.waterLoaded ? '시동 준비 완료!' : '차키 장착 완료 (물통 필요)',
            2600,
          );
        } else {
          this.sound.playUiTap();
          this.hud.showToast('[차키]가 필요하다.', 2000);
        }
      } else if (!this.state.waterLoaded) {
        this.sound.playUiTap();
        this.hud.showToast('트렁크에 [물통]을 실어야 한다.', 2200);
      } else {
        this.startEnding1();
      }
      return;
    }

    if (target.kind === 'car_trunk') {
      if (this.state.waterLoaded) {
        this.hud.showToast('물통이 실려 있다.', 1800);
        return;
      }
      if (this.state.heldItem === 'water_jug') {
        this.state.waterLoaded = true;
        this.state.heldItem = null;
        this.heldItemView.setHeldItem(null);
        this.builtScene.carTrunkPivot.rotation.z = -0.68;
        this.sound.playButtonClick();
        this.hud.showToast(
          this.state.carKeyInserted
            ? '물통 적재 완료! 이제 시동을 켜라.'
            : '물통 적재 완료!',
          2600,
        );
      } else {
        this.sound.playUiTap();
        this.hud.showToast('[물통]이 필요하다.', 2000);
      }
      return;
    }

    if (target.kind === 'pickup' && target.itemId) {
      const dropPos = this.getSafeDropPosition();
      const res = this.state.pickupItem(target.itemId, dropPos, this.world.items);
      if (!res.picked) return;

      this.heldItemView.setHeldItem(this.state.heldItem);
      if (target.itemId === 'needle' && this.pendingNeedleCooldownOnPickup) {
        this.pendingNeedleCooldownOnPickup = false;
        this.state.startNeedleRecoveryCooldown();
      }

      if (res.swappedFrom) {
        this.sound.playItemDrop();
        this.alertGrannyNoise(dropPos, 10.0);
        if (this.teacherPark.isPlayerInsideStorage(dropPos)) {
          this.madeLoudNoiseInStorage = true;
        }
        if (target.itemId === 'needle') {
          this.sound.playNeedleReload();
        }
      } else if (target.itemId === 'needle') {
        this.sound.playNeedleReload();
      } else {
        this.sound.playItemPickup();
      }

      if (target.itemId === 'needle') {
        this.hud.showToast(
          this.state.needleCooldownSec > 0
            ? '바늘 회수! (재사용 대기 1분 30초)'
            : '바늘 획득! 발사해 명중하면 형진할매를 30초간 기절시킵니다.',
          3200,
        );
      } else {
        this.hud.showToast(`[${ITEM_LABELS[target.itemId]}] 획득`, 2000);
      }
      this.syncWorldItemsVisuals();
    }
  }

  private handleToggleFlashlight(): void {
    if (
      (this.phase !== 'PLAYING' && this.phase !== 'HIDING') ||
      this.hud.isModalOpen()
    ) {
      return;
    }
    this.sound.unlock();
    if (!this.state.flashlightOn && this.state.flashlightBattery <= 0) {
      this.sound.playUiTap();
      return;
    }
    this.state.toggleFlashlight();
    this.sound.playFlashlightClick(this.state.flashlightOn);
  }

  private findTargetedInteractable(): InteractableTarget | null {
    if (this.phase !== 'PLAYING' || this.teacherKnockback) return null;

    const camPos = this.camera.position;
    const lookDir = this.tmpLookDir
      .set(0, 0, -1)
      .applyQuaternion(this.camera.quaternion);
    const structuralWalls = this.structuralWalls;
    const horizLookLen = Math.hypot(lookDir.x, lookDir.z);

    let best: InteractableTarget | null = null;
    let bestScore = -Infinity;

    for (const item of this.world.interactables) {
      if (item.active === false) continue;

      const maxRange = item.radius ?? 1.75;
      const targetX = item.bounds
        ? Math.max(item.bounds.minX, Math.min(item.bounds.maxX, camPos.x))
        : item.worldPos.x;
      const targetZ = item.bounds
        ? Math.max(item.bounds.minZ, Math.min(item.bounds.maxZ, camPos.z))
        : item.worldPos.z;
      const targetY = item.worldPos.y;
      const dx = targetX - camPos.x;
      const dy = targetY - camPos.y;
      const dz = targetZ - camPos.z;
      const horizDist = Math.hypot(dx, dz);
      const dist = Math.hypot(dx, dy, dz);
      const effectiveDist =
        (item.bounds || item.kind === 'pickup' || item.kind === 'battery') &&
        Math.abs(dy) < 1.85
          ? horizDist
          : dist;
      if (effectiveDist > maxRange || dist < 0.12) continue;

      const dot = (dx * lookDir.x + dy * lookDir.y + dz * lookDir.z) / dist;
      const horizDot =
        horizDist > 0.05 && horizLookLen > 0.05
          ? (dx * lookDir.x + dz * lookDir.z) / (horizDist * horizLookLen)
          : 1;

      if (item.bounds) {
        const passesBoundsAim =
          dot >= 0.36 ||
          (horizDist <= 1.2 && horizDot >= 0.55 && lookDir.y <= 0.35);
        if (!passesBoundsAim) continue;
      } else if (item.kind === 'pickup' || item.kind === 'battery') {
        const pickupMinDot = effectiveDist < 1.45 ? 0.45 : 0.64;
        const isNeedle = item.itemId === 'needle';
        const passesPickupAim =
          dot >= pickupMinDot ||
          (horizDist <= (isNeedle ? 1.75 : 1.45) &&
            horizDot >= 0.6 &&
            lookDir.y <= 0.25);
        if (!passesPickupAim) continue;
      } else {
        const isLowHide =
          item.kind === 'hide' &&
          (Boolean(item.hidingSpotId?.includes('bed')) ||
            Boolean(item.hidingSpotId?.includes('table')));
        let minDot = isLowHide
          ? dist < 1.6
            ? 0.42
            : 0.62
          : dist < 1.15
            ? 0.54
            : 0.72;
        if (item.kind === 'dresser') {
          if (lookDir.y >= -0.08) continue;
          minDot = Math.max(minDot, 0.8);
        } else if (item.kind === 'kitchen_knife') {
          minDot = Math.max(minDot, 0.88);
        }
        if (dot < minDot) continue;
      }

      const ownWallId = item.doorId
        ? this.builtScene.doorVisuals.get(item.doorId)?.def.wallId
        : undefined;
      const occluders = ownWallId
        ? structuralWalls.filter((w) => w.id !== ownWallId)
        : structuralWalls;

      const losDest: Vec3 = item.bounds
        ? {
            x: targetX,
            y: Math.max(targetY + 0.35, Math.min(camPos.y, targetY + 0.55)),
            z: targetZ,
          }
        : item.kind === 'pickup' || item.kind === 'battery'
          ? { x: targetX, y: targetY + 0.14, z: targetZ }
          : item.worldPos;

      const clear = hasLineOfSight(
        { x: camPos.x, y: camPos.y, z: camPos.z },
        losDest,
        occluders,
      );
      if (!clear) continue;

      const priorityBonus = item.kind === 'door' ? 0.18 : 0;
      const aimWeight = item.bounds ? Math.max(dot, horizDot) : dot;
      const score = aimWeight * 2.0 - effectiveDist * 0.25 + priorityBonus;
      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    }

    // Check needle recovery on trapped Granny
    if (this.granny.state === 'TRAPPED' && this.granny.hasStuckNeedle) {
      const gTarget: Vec3 = {
        x: this.granny.pos.x,
        y: this.granny.pos.y + 1.25,
        z: this.granny.pos.z,
      };
      const dx = gTarget.x - camPos.x;
      const dy = gTarget.y - camPos.y;
      const dz = gTarget.z - camPos.z;
      const dist = Math.hypot(dx, dy, dz);
      if (dist >= 0.15 && dist <= 2.2) {
        const dot = (dx * lookDir.x + dy * lookDir.y + dz * lookDir.z) / dist;
        if (
          dot >= 0.55 &&
          hasLineOfSight(
            { x: camPos.x, y: camPos.y, z: camPos.z },
            gTarget,
            structuralWalls,
          )
        ) {
          const score = dot * 2.15 - dist * 0.2;
          if (score > bestScore) {
            best = {
              id: 'recover_granny_needle',
              kind: 'recover_needle',
              label: '바늘 회수',
              worldPos: gTarget,
            };
          }
        }
      }
    }

    if (best) {
      if (best.id === 'interact_car_ignition') {
        best.label =
          this.state.carKeyInserted && this.state.waterLoaded
            ? '시동 켜기'
            : this.state.carKeyInserted
              ? '트렁크 적재 필요'
              : this.state.heldItem === 'car_key'
                ? '차키 꽂기'
                : '운전석 확인';
      } else if (best.id === 'interact_car_trunk') {
        best.label = this.state.waterLoaded
          ? '트렁크 확인'
          : this.state.heldItem === 'water_jug'
            ? '물통 싣기'
            : '트렁크 확인';
      }
    }

    return best;
  }

  private resolveInteractIcon(
    target: InteractableTarget | null,
  ): InteractIconId | null {
    if (!target) return null;
    const hidingSpot = target.hidingSpotId
      ? this.world.hidingSpots.find((s) => s.id === target.hidingSpotId)
      : undefined;
    const doorVisual = target.doorId
      ? this.builtScene.doorVisuals.get(target.doorId)
      : undefined;
    const roomLightRig = target.lightSwitchId
      ? this.builtScene.roomLights.get(target.lightSwitchId)
      : undefined;

    return resolveInteractIconId(target, {
      heldItem: this.state.heldItem,
      hidingSpotType: hidingSpot?.type ?? null,
      doorIsOpen: doorVisual?.def.isOpen,
      roomLightIsOn: roomLightRig?.isOn,
      tvActive: this.state.tvActive,
      electricBlanketUsed: this.state.electricBlanketUsed,
      lockboxKey1: this.state.lockboxKey1,
      lockboxKey2: this.state.lockboxKey2,
      carKeyInserted: this.state.carKeyInserted,
      waterLoaded: this.state.waterLoaded,
    });
  }

  private syncCameraToPlayer(): void {
    const pose = this.player.getCameraPose();
    this.camera.position.set(pose.pos.x, pose.pos.y, pose.pos.z);
    this.camera.rotation.y = pose.yaw;
    this.camera.rotation.x = pose.pitch;
    this.camera.rotation.z =
      this.bambooShakeTimer > 0
        ? Math.sin(this.bambooShakeTimer * 44) *
          0.14 *
          (this.bambooShakeTimer / 0.68)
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

    for (const bat of this.world.batteries) {
      if (bat.collected || bat.visible === false) continue;
      const mesh = this.builtScene.batteryMeshes.get(bat.id);
      if (mesh) {
        mesh.position.y = bat.y + Math.sin(this.elapsed * 2.5 + 1.2) * 0.035;
        mesh.rotation.y = this.elapsed * 1.2;
      }
    }

    if (this.blanketOverheatFlashTimer > 0) {
      this.blanketOverheatFlashTimer = Math.max(
        0,
        this.blanketOverheatFlashTimer - dt,
      );
    }
    if (this.blanketSparkFlashTimer > 0) {
      this.blanketSparkFlashTimer = Math.max(0, this.blanketSparkFlashTimer - dt);
    }

    const blanketHeating =
      this.blanketOverheatFlashTimer > 0 ||
      this.granny.state === 'RUSH_TO_BED' ||
      this.granny.state === 'SLEEPING';

    if (blanketHeating) {
      this.builtScene.blanketHeatLight.intensity =
        1.8 + Math.sin(this.elapsed * 4) * 0.3;
      this.builtScene.blanketMat.emissive.setHex(0x8c2808);
      this.builtScene.blanketMat.emissiveIntensity = 0.65;
      this.builtScene.blanketOverheatGroup.visible = true;
      const heatPulse = 1 + Math.sin(this.elapsed * 9.5) * 0.14;
      this.builtScene.blanketOverheatGroup.scale.set(1, heatPulse, 1);
    } else {
      this.builtScene.blanketHeatLight.intensity = 0;
      this.builtScene.blanketMat.emissive.setHex(0x000000);
      this.builtScene.blanketOverheatGroup.visible = false;
    }

    this.builtScene.blanketScorchMesh.visible = this.state.electricBlanketUsed;
    const sparkActive =
      (this.state.electricBlanketUsed &&
        Math.sin(this.elapsed * 29) * Math.sin(this.elapsed * 7.3) > 0.72) ||
      (this.blanketSparkFlashTimer > 0 && Math.sin(this.elapsed * 42) > 0);
    this.builtScene.blanketSparkGroup.visible = sparkActive;
    if (sparkActive) {
      this.builtScene.blanketSparkGroup.rotation.y = this.elapsed * 19;
      const sScale = 0.85 + Math.abs(Math.sin(this.elapsed * 37)) * 0.45;
      this.builtScene.blanketSparkGroup.scale.set(sScale, sScale, sScale);
    }
  }

  private updateDeathSequence(dt: number): void {
    const seq = this.deathSeq;
    if (!seq) return;
    seq.stageElapsed += dt;

    if (seq.stage === 'EFFECT') {
      const t = Math.min(1, seq.stageElapsed / Math.max(0.01, seq.effectDuration));

      if (seq.kind === 'pit') {
        this.builtScene.prisonPlanks.rotation.x = t * 0.85;
        this.builtScene.prisonPlanks.position.y = FLOOR_2F_Y - 0.04 - t * 2.6;
        this.camera.position.y = FLOOR_2F_Y + 1.62 - t * 3.1;
        this.camera.rotation.x = -0.35 - t * 0.6;
      } else if (seq.kind === 'drown') {
        const deadlyTubZ = this.state.safeTubIndex === 0 ? 9.3 : 5.5;
        this.camera.position.set(10.75, FLOOR_2F_Y + 0.55 - t * 0.25, deadlyTubZ);
        this.camera.rotation.x = 0.28;
        this.builtScene.bathWater.position.y = FLOOR_2F_Y + 0.14 + t * 0.52;
      } else if (seq.kind === 'spider') {
        const s = Math.min(1, t / 0.72);
        const ease = 1 - Math.pow(1 - s, 3);
        const sx = 3.2 + (seq.spiderDropX - 3.2) * ease;
        const sy = 3.25 + (seq.spiderDropY - 3.25) * ease;
        const sz = 7.4 + (seq.spiderDropZ - 7.4) * ease;
        this.builtScene.spiderRig.position.set(sx, sy, sz);

        const curDx = sx - this.camera.position.x;
        const curDy = sy - this.camera.position.y;
        const curDz = sz - this.camera.position.z;
        const curHDist = Math.max(0.25, Math.hypot(curDx, curDz));
        const goalYaw = Math.atan2(-curDx, -curDz);
        const goalPitch = Math.max(
          -0.55,
          Math.min(1.05, Math.atan2(curDy, curHDist)),
        );
        let yawDiff = goalYaw - seq.startYaw;
        while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
        while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
        this.camera.rotation.y = seq.startYaw + yawDiff * ease;
        const shake = t > 0.72 ? Math.sin((t - 0.72) * 48) * 0.055 : 0;
        this.camera.rotation.x =
          seq.startPitch + (goalPitch - seq.startPitch) * ease + shake;
      } else if (seq.kind !== 'granny') {
        this.camera.rotation.x =
          seq.startPitch + (-0.45 - seq.startPitch) * t;
      }

      if (seq.stageElapsed >= seq.effectDuration) {
        seq.stage = 'VIDEO';
        seq.stageElapsed = 0;
        seq.videoFallbackElapsed = 0;
        seq.lastVideoTime = 0;
        seq.videoStallSec = 0;
        this.sound.stopGameplayLoops();
        this.hud.showJumpscare(false);
        this.hud.startDeathBlackoutVideo(
          this.settings.volume,
          this.settings.muted,
        );
      }
      return;
    }

    const status = this.hud.getDeathVideoStatus();
    seq.videoFallbackElapsed += dt;

    let playbackTime = seq.videoFallbackElapsed;
    if (!status.errored && status.readyState >= 2 && !status.paused) {
      if (status.currentTime > seq.lastVideoTime + 0.001) {
        seq.lastVideoTime = status.currentTime;
        seq.videoStallSec = 0;
      } else {
        seq.videoStallSec += dt;
      }
      playbackTime =
        seq.videoStallSec < 1.5
          ? status.currentTime
          : Math.max(status.currentTime, seq.videoFallbackElapsed);
    } else if (!status.errored && seq.videoFallbackElapsed <= 1.2) {
      playbackTime = status.currentTime;
    }

    const vhs = computeDeathVhsState(playbackTime);
    this.hud.updateDeathBlackoutText(vhs.showText ? seq.blackoutMessage : null, {
      enteringGlitch: vhs.enteringGlitch,
      trackingGlitch: vhs.trackingGlitch,
      burnProgress: vhs.burnProgress,
    });

    if (
      status.ended ||
      (status.errored && vhs.shouldComplete) ||
      playbackTime >= DEATH_VIDEO_TOTAL_SEC + 0.15 ||
      seq.videoFallbackElapsed >= DEATH_VIDEO_TOTAL_SEC + 2.5
    ) {
      this.completeDeathSequence(seq.cause);
    }
  }

  private updateLivingRoomTv(dt: number): void {
    this.builtScene.tvStatic.update(dt);
    if (this.phase !== 'PLAYING') return;
    if (this.hud.isPauseBlockingModalOpen()) {
      if (this.state.tvActive) {
        this.sound.setTvStaticVolume(false);
      }
      return;
    }

    const tvPos = { x: -2.0, y: 0, z: -9.8 };
    const tvSpatial = computeSpatialAudio(
      tvPos,
      this.player.pos,
      this.player.yaw,
      14,
    );
    const distToTv = Math.hypot(
      this.player.pos.x - tvPos.x,
      this.player.pos.y - tvPos.y,
      this.player.pos.z - tvPos.z,
    );

    if (
      !this.state.tvActive &&
      this.state.tvCooldownSec <= 0 &&
      distToTv < 4.0
    ) {
      this.state.tvActive = true;
      this.builtScene.tvStatic.setActive(true);
      this.sound.setTvStaticVolume(
        true,
        Math.max(0.15, tvSpatial.gain),
        tvSpatial.pan,
      );
      this.alertGrannyNoise(tvPos, 24.0);
    } else if (this.state.tvActive) {
      this.sound.setTvStaticVolume(true, tvSpatial.gain, tvSpatial.pan);
    }
  }

  private updateTeacherKnockback(dt: number): void {
    const kb = this.teacherKnockback;
    if (!kb) return;
    kb.elapsed += dt;
    const t = Math.min(1, kb.elapsed / kb.duration);

    let nx: number;
    let nz: number;
    if (t <= 0.55) {
      const u = t / 0.55;
      const s = u * u * (3 - 2 * u);
      nx = kb.startPos.x + (STORAGE_DOOR_WAYPOINT.x - kb.startPos.x) * s;
      nz = kb.startPos.z + (STORAGE_DOOR_WAYPOINT.z - kb.startPos.z) * s;
    } else {
      const u = (t - 0.55) / 0.45;
      const s = u * u * (3 - 2 * u);
      nx =
        STORAGE_DOOR_WAYPOINT.x +
        (STORAGE_EJECT_POS.x - STORAGE_DOOR_WAYPOINT.x) * s;
      nz =
        STORAGE_DOOR_WAYPOINT.z +
        (STORAGE_EJECT_POS.z - STORAGE_DOOR_WAYPOINT.z) * s;
    }

    this.player.pos = { x: nx, y: FLOOR_B1_Y, z: nz };

    // Turn smoothly outward toward South (-PI)
    let dyaw = Math.PI - this.player.yaw;
    while (dyaw > Math.PI) dyaw -= Math.PI * 2;
    while (dyaw < -Math.PI) dyaw += Math.PI * 2;
    this.player.yaw += dyaw * Math.min(1, dt * 8);
    this.player.pitch *= Math.max(0, 1 - dt * 8);

    if (t >= 1) {
      this.player.pos = { ...STORAGE_EJECT_POS };
      this.player.yaw = Math.PI;
      this.player.pitch = 0;
      this.lastSafePos = { ...STORAGE_EJECT_POS };
      this.teacherKnockback = null;
    }
  }

  private renderScenePasses(dt = 0.016): void {
    if (this.renderer.shadowMap.enabled) {
      const needShadows =
        this.flashlight.intensity > 0.05 ||
        this.builtScene.hasActiveRoomShadow() ||
        this.phase === 'ENDING_1' ||
        this.phase === 'ENDING_2';
      if (needShadows || this.hadActiveShadowPass) {
        this.renderer.shadowMap.needsUpdate = true;
        this.hadActiveShadowPass = needShadows;
      }
    }
    if (this.usePostPipeline && this.postPipeline) {
      this.postPipeline.render(dt, this.currentGrannyDanger);
      return;
    }
    this.renderer.clear();
    this.renderer.render(this.scene, this.camera);
    if (this.heldItemView.isVisible()) {
      this.renderer.clearDepth();
      this.renderer.render(
        this.heldItemView.overlayScene,
        this.heldItemView.overlayCamera,
      );
    }
  }

  private renderIfReady(dt: number): void {
    if (this.webglLost || this.hud.isOpaqueScreenVisible()) {
      return;
    }
    this.atmosphere.update(
      this.scene,
      dt,
      this.player.pos.y,
      this.phase,
      false,
    );
    if (!this.isSoftwareRenderer) {
      this.renderScenePasses(dt);
      return;
    }
    this.renderAccumulator += dt;
    if (this.renderAccumulator >= 0.125) {
      const passDt = this.renderAccumulator;
      this.renderAccumulator = 0;
      this.renderScenePasses(passDt);
    }
  }

  private loop = (now: number): void => {
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.1, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;
    this.elapsed += dt;

    this.updateDoorsAndProps(dt);
    this.updateLivingRoomTv(dt);
    if (!this.hud.isOpaqueScreenVisible() && !this.hud.isPauseBlockingModalOpen()) {
      this.builtScene.updateAmbientDust(dt);
      this.builtScene.updateRoomLightFlicker(dt);
      this.builtScene.clockPendulumPivot.rotation.z =
        Math.sin(this.elapsed * Math.PI) * 0.14;
    }

    if (this.phase === 'DYING') {
      this.currentGrannyDanger = this.deathSeq?.kind === 'granny' ? 0.85 : 0;
      this.updateDeathSequence(dt);
      this.renderIfReady(dt);
      return;
    }

    if (this.phase === 'ENDING_1' || this.phase === 'ENDING_2') {
      this.currentGrannyDanger = 0;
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
        this.releaseWakeLock();
        const endings = markEndingUnlocked(1);
        this.hud.showEnding(
          1,
          '탈출 성공... 하지만 끝나지 않았다',
          '지하실 차고 문을 뚫고 달아났지만, 뒤에서 형진할매가 끝까지 쫓아오고 있습니다.',
          this.ending1ImageSrc,
          { elapsedSec: this.runElapsedSec, day: this.state.day, endings },
        );
      } else if (cutRes.finished === 'ENDING_2') {
        this.sound.playEndingStinger(2, this.customEnding2AudioUrl);
        this.releaseWakeLock();
        const endings = markEndingUnlocked(2);
        this.hud.showEnding(
          2,
          '씽크대 엔딩 — 고압 간장 역류',
          '배수구에서 터져 나온 고압 간장 물기둥에 형진할매가 미끄러져 대자로 뻗었다!',
          this.ending2ImageSrc,
          { elapsedSec: this.runElapsedSec, day: this.state.day, endings },
        );
      }
      this.renderIfReady(dt);
      return;
    }

    if (
      (this.phase === 'PLAYING' || this.phase === 'HIDING') &&
      !this.hud.isPauseBlockingModalOpen()
    ) {
      this.runElapsedSec += dt;
      if (this.teacherGraceTimer > 0) {
        this.teacherGraceTimer = Math.max(0, this.teacherGraceTimer - dt);
      }
      if (this.hideToggleCooldown > 0) {
        this.hideToggleCooldown = Math.max(0, this.hideToggleCooldown - dt);
      }
      const prevNeedleCooldown = this.state.needleCooldownSec;
      this.state.tickTimers(dt);
      if (
        prevNeedleCooldown > 0 &&
        this.state.needleCooldownSec <= 0 &&
        this.state.heldItem === 'needle'
      ) {
        this.sound.playNeedleReload();
      }

      if (this.throwHoldActive) {
        if (!this.state.heldItem || this.phase !== 'PLAYING') {
          this.throwHoldActive = false;
          this.throwHoldElapsed = 0;
        } else {
          this.throwHoldElapsed = Math.min(1.1, this.throwHoldElapsed + dt);
        }
      }
      const throwCharge =
        this.throwHoldActive && this.throwHoldElapsed >= 0.22
          ? Math.min(1, (this.throwHoldElapsed - 0.22) / 0.78)
          : 0;

      const turn = this.input.getKeyboardTurnInput();
      if (turn !== 0) {
        this.player.applyLookDelta(turn * 2.1 * dt, 0);
      }

      if (this.teacherKnockback) {
        this.updateTeacherKnockback(dt);
      }

      const rawMove = this.input.getMovementInput();
      const moveInput = this.teacherKnockback
        ? { forward: 0, strafe: 0, wantFast: false }
        : rawMove;
      const events = this.player.update(
        dt,
        moveInput,
        this.world.walls,
        this.world.ramps,
      );

      const inPrisonPitBounds =
        this.player.pos.x >= 13.8 &&
        this.player.pos.x <= 18.8 &&
        Math.abs(this.player.pos.z) < 4.2;
      if (
        !this.teacherKnockback &&
        ((this.player.pos.y >= 3.8 && !inPrisonPitBounds) ||
          this.player.pos.y < 3.5)
      ) {
        this.lastSafePos = { ...this.player.pos };
      }

      // Expanded prison brittle bridge hazard (X in 14.3..18.3, |Z| < 4.0)
      if (
        this.phase === 'PLAYING' &&
        !this.state.prisonBridgeLocked &&
        this.player.pos.y > 3.5 &&
        this.player.pos.x > 14.3 &&
        this.player.pos.x < 18.3 &&
        Math.abs(this.player.pos.z) < 4.0
      ) {
        this.sound.playWoodSnap();
        this.beginDeathSequence(
          'pit',
          1.35,
          '감옥 앞 부서진 나무 바닥으로 떨어졌다.',
        );
        this.renderIfReady(dt);
        return;
      }

      if (events.stepped) {
        if (events.creakedStairs) {
          this.sound.playWoodCreak();
          this.alertGrannyNoise(this.player.pos, 14.5);
        } else {
          const surface = resolveRoomSurface(getRoomAtPosition(this.player.pos));
          this.sound.playFootstep(events.fastStep, surface);
          this.alertGrannyNoise(this.player.pos, events.fastStep ? 16.0 : 6.0);
        }
      }

      if (events.justExitedStartRoom) {
        this.sound.playEerieCue();
        this.granny.wakeUp(
          { x: 0, y: FLOOR_2F_Y, z: 0 },
          this.getNavOptions(),
        );
      }

      if (this.bambooShakeTimer > 0) {
        this.bambooShakeTimer = Math.max(0, this.bambooShakeTimer - dt);
      }

      const showB1 =
        this.player.pos.y <= -0.35 ||
        (this.player.pos.y <= 0.35 &&
          this.player.pos.x >= 6.5 &&
          this.player.pos.z <= -10.5);
      this.knifeGauntlet.setVisible(showB1);
      this.teacherPark.setVisible(showB1);

      const knifeRes = this.knifeGauntlet.update(
        dt,
        this.player.pos,
        this.phase === 'PLAYING' && !this.teacherKnockback,
      );
      if (knifeRes.whooshed && this.phase === 'PLAYING') {
        const knifeSpatial = computeSpatialAudio(
          { x: -2.8, y: FLOOR_B1_Y + 1.0, z: 11.4 },
          this.player.pos,
          this.player.yaw,
          16,
        );
        this.sound.playKnifeWhoosh(
          knifeSpatial.pan,
          knifeSpatial.gain,
          knifeSpatial.occlusionHz,
        );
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
            '지하 칼 방에서 날아오는 칼에 쓰러졌다.',
          );
          this.renderIfReady(dt);
          return;
        }
      }

      const teacherRes = this.teacherPark.update(dt, {
        playerPos: this.player.pos,
        playerSprinting: this.player.sprinting && this.teacherGraceTimer <= 0,
        madeLoudNoiseInStorage: this.madeLoudNoiseInStorage,
      });
      this.madeLoudNoiseInStorage = false;

      if (teacherRes.snored && showB1) {
        const snoreSpatial = computeSpatialAudio(
          { x: STORAGE_COT_POS.x, y: FLOOR_B1_Y, z: STORAGE_COT_POS.z },
          this.player.pos,
          this.player.yaw,
          13,
        );
        this.sound.playSnore(
          snoreSpatial.gain,
          snoreSpatial.pan,
          snoreSpatial.occlusionHz,
        );
      }

      if (teacherRes.justWoke) {
        this.sound.playBambooSlap(this.customTeacherAudioUrl);
        this.bambooShakeTimer = 0.68;
        this.openDoorById('storage_door', true);
        let droppedJug = false;
        if (this.state.heldItem === 'water_jug') {
          const jug = this.world.items.find((i) => i.id === 'water_jug');
          if (jug) {
            jug.x = 16.8;
            jug.y = FLOOR_B1_Y + 0.95;
            jug.z = 15.2;
            jug.visible = true;
            jug.pickedUp = false;
          }
          this.state.heldItem = null;
          this.heldItemView.setHeldItem(null);
          this.syncWorldItemsVisuals();
          droppedJug = true;
        }
        if (teacherRes.ejectPlayer) {
          this.teacherKnockback = {
            elapsed: 0,
            duration: 0.68,
            startPos: { ...this.player.pos },
            droppedJug,
          };
          this.input.setTouchSprintMode(false);
        }
        if (this.granny.state === 'DORMANT') {
          this.granny.wakeUp(STORAGE_EJECT_POS, this.getNavOptions());
        } else {
          this.alertGrannyNoise(STORAGE_EJECT_POS, 40.0);
        }
        this.hud.showTeacherImpact('자는데 조용히 해주시와요~');
      }

      // Update thrown physical item in flight
      const landed = this.thrownItem.update(
        dt,
        this.world.walls,
        this.world.ramps,
        this.state.prisonBridgeLocked,
      );
      if (landed) {
        if (landed.hitKitchenSink) {
          const keyItem = this.world.items.find((i) => i.id === landed.itemId);
          if (keyItem) {
            keyItem.visible = false;
            keyItem.pickedUp = true;
          }
          this.syncWorldItemsVisuals();
          this.startEnding2();
          this.renderIfReady(dt);
          return;
        }
        const worldItem = this.world.items.find((i) => i.id === landed.itemId);
        if (worldItem) {
          worldItem.x = landed.pos.x;
          worldItem.y = landed.pos.y + 0.14;
          worldItem.z = landed.pos.z;
          worldItem.visible = true;
          worldItem.pickedUp = false;
        }
        this.syncWorldItemsVisuals();
        const impactSpatial = computeSpatialAudio(
          landed.pos,
          this.player.pos,
          this.player.yaw,
          20,
        );
        this.sound.playItemImpact(
          impactSpatial.gain,
          impactSpatial.pan,
          impactSpatial.occlusionHz,
        );
        this.alertGrannyNoise(landed.pos, 28.0);
        if (this.teacherPark.isPlayerInsideStorage(landed.pos)) {
          this.madeLoudNoiseInStorage = true;
        }
      }

      // Update active needle projectile
      const needleRes = this.needleProjectile.update(
        dt,
        this.world.walls,
        this.granny.pos,
        this.granny.state !== 'DORMANT' &&
          this.granny.state !== 'STUNNED' &&
          this.granny.state !== 'SLEEPING',
        this.world.ramps,
        this.state.prisonBridgeLocked,
      );
      if (needleRes.outcome === 'HIT_GRANNY') {
        const stunned = this.granny.applyNeedleHit();
        if (stunned) {
          this.grannyVisual.setStuckNeedleVisible(true);
          this.hud.flashHitmarker();
          const hitSpatial = computeSpatialAudio(
            this.granny.pos,
            this.player.pos,
            this.player.yaw,
            24,
          );
          this.sound.playNeedleHit(
            hitSpatial.pan,
            hitSpatial.gain,
            hitSpatial.occlusionHz,
          );
        } else {
          const resolvedDrop = resolveCircleVsWalls(
            needleRes.impactPos.x,
            needleRes.impactPos.z,
            0.24,
            this.granny.pos.y,
            this.world.walls,
          );
          const needleItem = this.world.items.find((i) => i.id === 'needle');
          if (needleItem) {
            needleItem.x = resolvedDrop.x;
            needleItem.y = this.granny.pos.y + 0.14;
            needleItem.z = resolvedDrop.z;
            needleItem.visible = true;
            needleItem.pickedUp = false;
          }
          this.syncWorldItemsVisuals();
          const missSpatial = computeSpatialAudio(
            needleRes.impactPos,
            this.player.pos,
            this.player.yaw,
            22,
          );
          this.sound.playNeedleMiss(
            missSpatial.pan,
            missSpatial.gain,
            missSpatial.occlusionHz,
          );
        }
      } else if (needleRes.outcome === 'MISSED') {
        const needleItem = this.world.items.find((i) => i.id === 'needle');
        if (needleItem) {
          needleItem.x = needleRes.impactPos.x;
          needleItem.y = needleRes.impactPos.y;
          needleItem.z = needleRes.impactPos.z;
          needleItem.visible = true;
          needleItem.pickedUp = false;
        }
        this.pendingNeedleCooldownOnPickup = true;
        this.syncWorldItemsVisuals();
        const missSpatial = computeSpatialAudio(
          needleRes.impactPos,
          this.player.pos,
          this.player.yaw,
          22,
        );
        this.sound.playNeedleMiss(
          missSpatial.pan,
          missSpatial.gain,
          missSpatial.occlusionHz,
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
        prisonBridgeLocked: this.state.prisonBridgeLocked,
        litSwitches: Array.from(this.builtScene.roomLights.values())
          .filter((rig) => rig.isOn)
          .map((rig) => ({
            id: rig.def.id,
            room: rig.def.room,
            switchPos: rig.def.switchPos,
            standPos: rig.def.standPos,
            lightPos: rig.def.lightPos,
            isOn: rig.isOn,
          })),
      });

      const grannySpatial = computeSpatialAudio(
        this.granny.pos,
        this.player.pos,
        this.player.yaw,
        isGrannyRunningState(this.granny.state) ? 19 : 15,
      );

      if (grannyRes.nearDoorId) {
        this.openDoorById(grannyRes.nearDoorId);
      }

      if (grannyRes.turnedOffSwitchId) {
        const rig = this.builtScene.roomLights.get(
          grannyRes.turnedOffSwitchId,
        );
        if (rig && rig.isOn) {
          this.builtScene.setRoomLightState(rig.def.id, false);
          this.syncDynamicShadows(true);
          const interact = this.world.interactables.find(
            (t) => t.lightSwitchId === rig.def.id,
          );
          if (interact) {
            interact.label = `${rig.def.label} 켜기`;
          }
          const swSpatial = computeSpatialAudio(
            rig.def.switchPos,
            this.player.pos,
            this.player.yaw,
            18,
          );
          this.sound.playSwitchClick(
            false,
            swSpatial.gain,
            swSpatial.pan,
            swSpatial.occlusionHz,
          );
        }
      }

      if (
        grannyRes.justSpottedPlayer &&
        this.elapsed - this.lastGruntTime >= 2.4
      ) {
        this.lastGruntTime = this.elapsed;
        this.sound.playGrannyAlertGrunt(
          grannySpatial.pan,
          grannySpatial.gain,
          grannySpatial.occlusionHz,
        );
      }

      if (grannyRes.steppedTrapId) {
        const snappedMesh = this.trapMeshes.find(
          (m) => m.userData.trapId === grannyRes.steppedTrapId,
        );
        if (snappedMesh) {
          snappedMesh.scale.set(0.72, 1.35, 0.72);
        }
        this.sound.playTrapSnap(
          grannySpatial.pan,
          grannySpatial.gain,
          grannySpatial.occlusionHz,
        );
      }

      if (grannyRes.wokeFromSleep) {
        this.sound.playGrannyAlertGrunt(
          grannySpatial.pan,
          grannySpatial.gain,
          grannySpatial.occlusionHz,
        );
      }

      const distToGranny = Math.hypot(
        this.granny.pos.x - this.player.pos.x,
        (this.granny.pos.y - this.player.pos.y) * 1.4,
        this.granny.pos.z - this.player.pos.z,
      );

      if (grannyRes.stepped) {
        const grannySurface = resolveRoomSurface(
          getRoomAtPosition(this.granny.pos),
        );
        const grannyRunning = isGrannyRunningState(this.granny.state);
        this.sound.playGrannyFootstep(
          grannySpatial.gain,
          grannySpatial.pan,
          grannySurface,
          grannyRunning,
          grannySpatial.occlusionHz,
        );
      }

      this.grannyVisual.root.visible =
        this.granny.state !== 'DORMANT' &&
        Math.abs(this.granny.pos.y - this.player.pos.y) < 4.5;
      this.grannyVisual.setStuckNeedleVisible(this.granny.hasStuckNeedle);
      this.grannyVisual.update(
        dt,
        this.granny.pos,
        this.granny.yaw,
        this.granny.state,
        grannyRes.currentSpeed,
      );

      if (grannyRes.caughtPlayer) {
        this.hud.showJumpscare(true, true);
        this.sound.playGrannyJumpscare(this.customJumpscareAudioUrl);
        this.beginDeathSequence('granny', 0.4, '형진할매에게 붙잡혔다.');
        this.renderIfReady(dt);
        return;
      }

      if (this.player.exhausted && this.input.isTouchSprintToggled()) {
        this.input.setTouchSprintMode(false);
      }

      // Flashlight battery drain & beam intensity
      const wasFlashOn = this.state.flashlightOn;
      this.state.tickFlashlight(dt);
      if (
        wasFlashOn &&
        !this.state.flashlightOn &&
        this.state.flashlightBattery <= 0
      ) {
        this.sound.playFlashlightClick(false);
      }
      if (
        (this.phase === 'PLAYING' || this.phase === 'HIDING') &&
        this.state.flashlightOn
      ) {
        const lowBatFlicker =
          this.state.flashlightBattery <= 15 &&
          Math.sin(this.elapsed * 37) * Math.sin(this.elapsed * 13) > 0.78
            ? 0.35
            : 1.0;
        this.flashlight.intensity = FLASHLIGHT_ON_INTENSITY * lowBatFlicker;
        this.nearLight.intensity =
          NEAR_LIGHT_BASE_INTENSITY +
          (NEAR_LIGHT_FLASH_INTENSITY - NEAR_LIGHT_BASE_INTENSITY) *
            lowBatFlicker;
        this.nearLight.distance = NEAR_LIGHT_FLASH_DISTANCE;
      } else {
        this.flashlight.intensity = 0;
        this.nearLight.intensity = NEAR_LIGHT_BASE_INTENSITY;
        this.nearLight.distance = NEAR_LIGHT_BASE_DISTANCE;
      }

      // Sync first-person bottom-right held item model
      const isMoving =
        Math.hypot(moveInput.forward, moveInput.strafe) > 0.08 &&
        this.phase === 'PLAYING';
      this.heldItemView.setHeldItem(
        this.phase === 'HIDING' ? null : this.state.heldItem,
      );
      this.heldItemView.update(this.player.headBobPhase, isMoving, throwCharge);
      this.flashlightRig.update(
        dt,
        this.player.yaw,
        this.player.pitch,
        this.player.headBobPhase,
        isMoving,
        this.player.sprinting,
        this.phase === 'HIDING',
        this.flashlight.position,
        this.flashTarget.position,
      );

      const grannyDanger =
        this.granny.state === 'CHASE' ||
        (this.granny.state !== 'DORMANT' &&
          this.granny.state !== 'STUNNED' &&
          this.granny.state !== 'TRAPPED' &&
          this.granny.state !== 'SLEEPING' &&
          distToGranny < 10.5)
          ? Math.max(0.18, Math.min(0.85, (11 - distToGranny) / 9))
          : 0;
      this.currentGrannyDanger =
        import.meta.env.DEV && this.qaDangerLevel !== null
          ? this.qaDangerLevel
          : grannyDanger;

      this.sound.updateTensionHeartbeat(
        dt,
        grannyDanger,
        this.phase === 'HIDING',
      );
      this.sound.updateHouseAmbience(
        dt,
        this.player.pos,
        this.player.yaw,
        GRANDFATHER_CLOCK_POS,
        true,
      );
      this.syncCameraToPlayer();
      this.activeTarget = this.findTargetedInteractable();

      const currentRoom = getRoomAtPosition(this.player.pos);
      this.syncDynamicShadows(false);
      const itemAccentMap: Record<string, string> = {
        key1: '#e0ad48',
        key2: '#9ab4cf',
        car_key: '#dc4a4a',
        needle: '#7ee3ff',
        water_jug: '#5ea4e6',
      };

      const suppressHidePrompt =
        this.phase === 'PLAYING' &&
        this.activeTarget?.kind === 'hide' &&
        this.hideToggleCooldown > 0;

      this.hud.update({
        flashlightOn: this.state.flashlightOn,
        flashlightBattery: this.state.flashlightBattery,
        day: this.state.day,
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
        hasHeldItem: this.state.heldItem !== null,
        itemAccentHex: this.state.heldItem
          ? itemAccentMap[this.state.heldItem]
          : undefined,
        throwCharge,
        trapsRemaining: this.player.trapsRemaining,
        maxTraps: MAX_TRAPS,
        blanketStatus:
          this.granny.state === 'RUSH_TO_BED'
            ? 'rushing'
            : this.granny.state === 'SLEEPING'
              ? 'sleeping'
              : this.granny.groggyTimer > 0
                ? 'groggy'
                : 'none',
        blanketSec:
          this.granny.state === 'SLEEPING'
            ? this.granny.sleepTimer
            : this.granny.groggyTimer > 0
              ? this.granny.groggyTimer
              : 0,
        grannyTrapSec: this.granny.trapTimer,
        grannyStunSec: this.granny.stunTimer,
        needleCooldownSec: this.state.needleCooldownSec,
        grannyDanger,
        canFireNeedle:
          this.phase === 'PLAYING' &&
          this.state.heldItem === 'needle' &&
          this.state.needleCooldownSec <= 0,
        inBloodyBathroom: currentRoom === 'bathroom_2f',
        hidingMode: this.player.hidingSpot?.type ?? 'none',
        hideExitReady: this.phase === 'HIDING' && this.hideToggleCooldown <= 0,
        spottedWhileHiding: this.granny.sawPlayerHide,
        interactLabel:
          this.hud.isModalOpen() || suppressHidePrompt
            ? null
            : (this.activeTarget?.label ?? null),
        interactIcon:
          this.hud.isModalOpen() || suppressHidePrompt
            ? null
            : this.resolveInteractIcon(this.activeTarget),
        elapsedSec: this.runElapsedSec,
      });
    } else if (this.phase === 'TITLE') {
      this.currentGrannyDanger = 0;
      this.camera.rotation.y = Math.sin(this.elapsed * 0.25) * 0.22;
      this.camera.rotation.x = -0.05 + Math.sin(this.elapsed * 0.18) * 0.03;
    }

    this.renderIfReady(dt);
  };

  private startEnding1(): void {
    if (this.phase === 'ENDING_1' || this.phase === 'ENDING_2') return;
    this.phase = 'ENDING_1';
    this.currentGrannyDanger = 0;
    this.closeLiveDialogs();
    this.input.setEnabled(false);
    this.input.setTouchSprintMode(false);
    this.sound.stopGameplayLoops();
    this.sound.stopJumpscare();
    this.sound.setMenuMusicActive(false);
    this.sound.setGameplayPaused(false);
    this.needleProjectile.clear();
    this.thrownItem.clear();
    this.heldItemView.setHeldItem(null);
    this.hud.showJumpscare(false);
    this.knifeGauntlet.setVisible(false);
    this.teacherPark.setVisible(false);
    this.granny.resetForNewDay(true);
    this.grannyVisual.root.rotation.set(0, 0, 0);
    this.flashlightRig.reset(
      this.player.yaw,
      this.player.pitch,
      false,
      this.flashlight.position,
      this.flashTarget.position,
    );
    this.atmosphere.update(
      this.scene,
      0,
      this.player.pos.y,
      this.phase,
      true,
    );
    this.postPipeline?.resetTemporalState();
    this.cutscene.startEnding1(this.builtScene, this.grannyVisual, this.sound);
    this.hud.startCutsceneUi('시동을 켰다! 지하실 차고 문이 열리기 시작한다!');
  }

  private startEnding2(): void {
    if (this.phase === 'ENDING_1' || this.phase === 'ENDING_2') return;
    this.phase = 'ENDING_2';
    this.currentGrannyDanger = 0;
    this.closeLiveDialogs();
    this.input.setEnabled(false);
    this.input.setTouchSprintMode(false);
    this.sound.stopGameplayLoops();
    this.sound.stopJumpscare();
    this.sound.setMenuMusicActive(false);
    this.sound.setGameplayPaused(false);
    this.needleProjectile.clear();
    this.thrownItem.clear();
    this.heldItemView.setHeldItem(null);
    this.hud.showJumpscare(false);
    this.knifeGauntlet.setVisible(false);
    this.teacherPark.setVisible(false);
    this.granny.resetForNewDay(true);
    this.grannyVisual.root.rotation.set(0, 0, 0);
    this.flashlightRig.reset(
      this.player.yaw,
      this.player.pitch,
      false,
      this.flashlight.position,
      this.flashTarget.position,
    );
    this.atmosphere.update(
      this.scene,
      0,
      this.player.pos.y,
      this.phase,
      true,
    );
    this.postPipeline?.resetTemporalState();
    this.cutscene.startEnding2(this.builtScene, this.grannyVisual, this.sound);
    this.hud.startCutsceneUi('열쇠 1을 주방 씽크대 배수구에 끼워보았다.');
  }

  private applyDevSceneFromUrl(): void {
    if (!import.meta.env.DEV) return;
    const params = new URLSearchParams(window.location.search);
    const devScene = params.get('devScene');
    const devPostFxParam = params.get('devPostFx');
    const devDangerParam = params.get('devDanger');

    const devPostFx =
      devPostFxParam === 'off' ||
      devPostFxParam === 'medium' ||
      devPostFxParam === 'high'
        ? devPostFxParam
        : null;
    if (devPostFx) {
      this.qaAllowSoftwarePost = devPostFx !== 'off';
      this.settings = { ...this.settings, shadowQuality: devPostFx };
      this.applyShadowQuality(devPostFx);
      this.hud.syncSettings(this.settings);
    }

    if (devDangerParam !== null && devDangerParam !== '') {
      const parsedDanger = Number(devDangerParam);
      if (Number.isFinite(parsedDanger)) {
        this.qaDangerLevel = Math.max(0, Math.min(1, parsedDanger));
        this.currentGrannyDanger = this.qaDangerLevel;
      }
    }

    if (!devScene) return;

    this.applyDevSceneCases(devScene);
    this.flashlightRig.reset(
      this.player.yaw,
      this.player.pitch,
      this.phase === 'HIDING',
      this.flashlight.position,
      this.flashTarget.position,
    );
    this.atmosphere.update(
      this.scene,
      0,
      this.player.pos.y,
      this.phase,
      true,
    );
    this.postPipeline?.resetTemporalState();
  }

  private applyDevSceneCases(devScene: string): void {
    if (!import.meta.env.DEV) return;
    this.sound.setMenuMusicActive(false);
    this.hud.titleScreen.hidden = true;
    this.hud.dayCurtain.hidden = true;

    if (devScene === 'start_held') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.state.heldItem = 'key1';
      this.heldItemView.setHeldItem('key1');
      this.player.resetPosition(PLAYER_START_SPAWN);
      this.player.yaw = -0.3;
      this.player.pitch = -0.05;
      this.granny.resetForNewDay(true);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      return;
    }

    if (devScene === 'master') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.player.resetPosition({ x: -15.5, y: FLOOR_2F_Y, z: -2.4 });
      this.player.yaw = 0;
      this.player.pitch = -0.04;
      this.player.hasExitedStartRoom = true;
      this.granny.resetForNewDay(true);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      return;
    }

    if (devScene === 'bathroom') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.player.resetPosition({ x: 8.3, y: FLOOR_2F_Y, z: 3.4 });
      this.player.yaw = Math.PI;
      this.player.pitch = -0.14;
      this.player.hasExitedStartRoom = true;
      this.granny.resetForNewDay(true);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      return;
    }

    if (devScene === 'living') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.player.resetPosition({ x: 1.8, y: FLOOR_1F_Y, z: -13.2 });
      this.player.yaw = -1.78;
      this.player.pitch = -0.04;
      this.player.hasExitedStartRoom = true;
      this.granny.resetForNewDay(true);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      return;
    }

    if (devScene === 'prison_keypad') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.player.resetPosition({ x: 10.0, y: FLOOR_2F_Y, z: -1.75 });
      this.player.yaw = -Math.PI / 2;
      this.player.pitch = 0;
      this.player.hasExitedStartRoom = true;
      this.granny.resetForNewDay(true);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      this.keypad.open();
      return;
    }

    if (devScene === 'storage') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.openDoorById('storage_door', true);
      this.player.resetPosition({ x: 12.8, y: FLOOR_B1_Y, z: 5.0 });
      this.player.yaw = Math.PI - 0.35;
      this.player.pitch = -0.14;
      this.player.hasExitedStartRoom = true;
      this.granny.resetForNewDay(true);
      this.knifeGauntlet.setVisible(true);
      this.teacherPark.setVisible(true);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      return;
    }

    if (devScene === 'knife') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.openDoorById('knife_door', true);
      this.player.resetPosition({ x: -2.8, y: FLOOR_B1_Y, z: 5.0 });
      this.player.yaw = Math.PI;
      this.player.pitch = -0.06;
      this.player.hasExitedStartRoom = true;
      this.granny.resetForNewDay(true);
      this.knifeGauntlet.setVisible(true);
      this.teacherPark.setVisible(true);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      return;
    }

    if (devScene === 'hall_to_stairs') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.player.resetPosition({ x: 1.8, y: FLOOR_2F_Y, z: 0.2 });
      this.player.yaw = -1.25;
      this.player.pitch = -0.05;
      this.player.hasExitedStartRoom = true;
      this.granny.resetForNewDay(true);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      return;
    }

    if (devScene === 'stairs_atrium') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.player.resetPosition({ x: 8.15, y: 2.95, z: -4.9 });
      this.player.yaw = Math.PI / 2 + 0.35;
      this.player.pitch = -0.14;
      this.player.hasExitedStartRoom = true;
      this.granny.resetForNewDay(true);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      return;
    }

    if (devScene === 'b1_stairs') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.player.resetPosition({ x: 8.2, y: FLOOR_1F_Y, z: -13.6 });
      this.player.yaw = -2.35;
      this.player.pitch = -0.08;
      this.player.hasExitedStartRoom = true;
      this.granny.resetForNewDay(true);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      return;
    }

    if (devScene === 'hall_arch') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.player.resetPosition({ x: 0.8, y: FLOOR_2F_Y, z: -0.6 });
      this.player.yaw = 0.28;
      this.player.pitch = -0.02;
      this.player.hasExitedStartRoom = true;
      this.granny.resetForNewDay(true);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      return;
    }

    if (devScene === 'locker_hide') {
      this.phase = 'HIDING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      const locker = this.world.hidingSpots.find((s) => s.id === 'start_locker');
      if (locker) {
        this.player.enterHiding(locker);
      }
      this.granny.resetForNewDay(true);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      return;
    }

    if (devScene === 'thermostat') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.player.resetPosition({ x: -6.2, y: FLOOR_1F_Y, z: 7.5 });
      this.player.yaw = 0.25;
      this.player.pitch = -0.05;
      this.player.hasExitedStartRoom = true;
      this.granny.resetForNewDay(true);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      this.thermostat.open();
      return;
    }

    if (devScene === 'ending1') {
      this.phase = 'PLAYING';
      void this.initCustomMedia().then(() => this.startEnding1());
      return;
    }

    if (devScene === 'ending2') {
      this.phase = 'PLAYING';
      void this.initCustomMedia().then(() => this.startEnding2());
      return;
    }

    if (devScene === 'start_dark') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.builtScene.resetAllRoomLightsOff();
      this.state.flashlightOn = false;
      this.flashlight.intensity = 0;
      this.nearLight.intensity = NEAR_LIGHT_BASE_INTENSITY;
      this.nearLight.distance = NEAR_LIGHT_BASE_DISTANCE;
      this.player.resetPosition({ x: 0.25, y: FLOOR_2F_Y, z: 6.4 });
      this.player.yaw = -0.24;
      this.player.pitch = -0.08;
      this.granny.resetForNewDay(true);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      this.syncDynamicShadows();
      return;
    }

    if (devScene === 'start_lit_shadow') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.builtScene.resetAllRoomLightsOff();
      this.builtScene.setRoomLightState('start_room', true);
      this.state.flashlightOn = false;
      this.flashlight.intensity = 0;
      this.nearLight.intensity = NEAR_LIGHT_BASE_INTENSITY;
      this.nearLight.distance = NEAR_LIGHT_BASE_DISTANCE;
      this.player.resetPosition({ x: 1.5, y: FLOOR_2F_Y, z: 8.6 });
      this.player.yaw = 0.72;
      this.player.pitch = -0.2;
      this.granny.resetForNewDay(true);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      this.syncDynamicShadows();
      return;
    }

    if (devScene === 'living_shadow') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.builtScene.resetAllRoomLightsOff();
      this.builtScene.setRoomLightState('living_room', true);
      this.state.flashlightOn = true;
      this.flashlight.intensity = FLASHLIGHT_ON_INTENSITY;
      this.nearLight.intensity = NEAR_LIGHT_FLASH_INTENSITY;
      this.nearLight.distance = NEAR_LIGHT_FLASH_DISTANCE;
      this.player.resetPosition({ x: 2.2, y: FLOOR_1F_Y, z: -11.4 });
      this.player.yaw = 2.52;
      this.player.pitch = -0.14;
      this.player.hasExitedStartRoom = true;
      this.granny.resetForNewDay(true);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      this.syncDynamicShadows();
      return;
    }

    if (devScene === 'kitchen_table') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.builtScene.resetAllRoomLightsOff();
      this.builtScene.setRoomLightState('kitchen', true);
      this.state.flashlightOn = false;
      this.flashlight.intensity = 0;
      this.nearLight.intensity = NEAR_LIGHT_BASE_INTENSITY;
      this.nearLight.distance = NEAR_LIGHT_BASE_DISTANCE;
      this.player.resetPosition({ x: -14.0, y: FLOOR_1F_Y, z: -6.5 });
      this.player.yaw = Math.PI / 2;
      this.player.pitch = -0.35;
      this.player.hasExitedStartRoom = true;
      this.granny.resetForNewDay(true);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      this.syncDynamicShadows();
      this.activeTarget = this.findTargetedInteractable();
      return;
    }

    if (devScene === 'kitchen_table_hide') {
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.builtScene.resetAllRoomLightsOff();
      this.builtScene.setRoomLightState('kitchen', true);
      this.state.flashlightOn = false;
      this.flashlight.intensity = 0;
      this.nearLight.intensity = NEAR_LIGHT_BASE_INTENSITY;
      this.nearLight.distance = NEAR_LIGHT_BASE_DISTANCE;
      this.player.hasExitedStartRoom = true;
      const spot = this.world.hidingSpots.find((s) => s.id === 'kitchen_table');
      if (spot) {
        this.player.enterHiding(spot);
      }
      this.phase = 'HIDING';
      this.granny.resetForNewDay(true);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      this.syncDynamicShadows();
      return;
    }

    if (devScene === 'hide_flash') {
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.builtScene.resetAllRoomLightsOff();
      this.state.flashlightOn = true;
      this.flashlight.intensity = FLASHLIGHT_ON_INTENSITY;
      this.nearLight.intensity = NEAR_LIGHT_FLASH_INTENSITY;
      this.nearLight.distance = NEAR_LIGHT_FLASH_DISTANCE;
      this.player.hasExitedStartRoom = true;
      const spot = this.world.hidingSpots.find((s) => s.id === 'kitchen_table');
      if (spot) {
        this.player.enterHiding(spot);
      }
      this.phase = 'HIDING';
      this.granny.resetForNewDay(true);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      this.syncDynamicShadows();
      return;
    }

    if (devScene === 'granny_closeup') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.builtScene.resetAllRoomLightsOff();
      this.builtScene.setRoomLightState('hallway_2f', true);
      this.state.flashlightOn = true;
      this.flashlight.intensity = FLASHLIGHT_ON_INTENSITY;
      this.nearLight.intensity = NEAR_LIGHT_FLASH_INTENSITY;
      this.nearLight.distance = NEAR_LIGHT_FLASH_DISTANCE;
      this.player.resetPosition({ x: -2.4, y: FLOOR_2F_Y, z: 1.8 });
      this.player.yaw = -0.15;
      this.player.pitch = -0.02;
      this.player.hasExitedStartRoom = true;
      this.granny.resetForNewDay(true);
      this.granny.pos = { x: -1.45, y: FLOOR_2F_Y, z: -0.85 };
      this.granny.yaw = -0.35;
      this.granny.state = 'TRAPPED';
      this.granny.trapTimer = 60;
      this.grannyVisual.root.visible = true;
      this.grannyVisual.update(0, this.granny.pos, this.granny.yaw, 'TRAPPED', 0);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      this.syncDynamicShadows();
      return;
    }

    if (devScene === 'jumpscare') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(false);
      this.builtScene.resetAllRoomLightsOff();
      this.builtScene.setRoomLightState('hallway_2f', true);
      this.player.resetPosition({ x: -2.4, y: FLOOR_2F_Y, z: 1.6 });
      this.granny.resetForNewDay(true);
      this.syncCameraToPlayer();
      void this.initCustomMedia().then(() => {
        this.hud.showJumpscare(true, false);
        const img = document.getElementById('jumpscare-img');
        if (img) {
          img.style.animation = 'none';
          img.style.transform = 'scale(1.04)';
        }
        this.renderScenePasses();
        cancelAnimationFrame(this.rafId);
        window.requestAnimationFrame(() => {
          cancelAnimationFrame(this.rafId);
        });
      });
      return;
    }

    if (devScene === 'death_text') {
      this.phase = 'DYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(false);
      this.hud.showJumpscare(false);
      this.hud.seekDeathBlackoutPreview(
        3.2,
        '형진 할매에게 잡히면 밥 67그릇을 먹어야 합니다.',
        { enteringGlitch: false, trackingGlitch: false, burnProgress: 0 },
      );
      cancelAnimationFrame(this.rafId);
      window.requestAnimationFrame(() => {
        cancelAnimationFrame(this.rafId);
      });
      return;
    }

    if (devScene === 'death_vhs_burn') {
      this.phase = 'DYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(false);
      this.hud.showJumpscare(false);
      this.hud.seekDeathBlackoutPreview(
        8.75,
        '형진 할매에게 잡히면 밥 67그릇을 먹어야 합니다.',
        { enteringGlitch: false, trackingGlitch: false, burnProgress: 0.5 },
      );
      cancelAnimationFrame(this.rafId);
      window.requestAnimationFrame(() => {
        cancelAnimationFrame(this.rafId);
      });
      return;
    }

    if (devScene === 'death_vhs_live') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(false);
      void this.initCustomMedia();
      this.hud.showJumpscare(true, true);
      this.beginDeathSequence('granny', 0.4, '형진할매에게 붙잡혔다.');
      return;
    }

    if (devScene === 'granny_sleep') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.builtScene.resetAllRoomLightsOff();
      this.builtScene.setRoomLightState('granny_bedroom', true);
      this.state.flashlightOn = true;
      this.flashlight.intensity = FLASHLIGHT_ON_INTENSITY;
      this.nearLight.intensity = NEAR_LIGHT_FLASH_INTENSITY;
      this.nearLight.distance = NEAR_LIGHT_FLASH_DISTANCE;
      this.openDoorById('granny_door', true);
      this.player.resetPosition({ x: -5.3, y: FLOOR_1F_Y, z: 6.4 });
      this.player.yaw = 2.29;
      this.player.pitch = -0.22;
      this.player.hasExitedStartRoom = true;
      this.granny.resetForNewDay(false);
      this.granny.pos = { x: -7.8, y: FLOOR_1F_Y, z: 8.6 };
      this.granny.yaw = Math.PI;
      this.granny.state = 'SLEEPING';
      this.granny.sleepTimer = 38;
      this.grannyVisual.root.visible = true;
      this.grannyVisual.update(0.1, this.granny.pos, this.granny.yaw, 'SLEEPING', 0);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      this.syncDynamicShadows();
      return;
    }

    if (devScene === 'stair_trap') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.builtScene.resetAllRoomLightsOff();
      this.builtScene.setRoomLightState('hallway_2f', true);
      this.builtScene.setRoomLightState('living_room', true);
      this.state.flashlightOn = true;
      this.flashlight.intensity = FLASHLIGHT_ON_INTENSITY;
      this.nearLight.intensity = NEAR_LIGHT_FLASH_INTENSITY;
      this.nearLight.distance = NEAR_LIGHT_FLASH_DISTANCE;
      this.player.resetPosition({ x: 8.4, y: 2.3, z: -6.2 });
      this.player.yaw = 0;
      this.player.pitch = -0.35;
      this.player.hasExitedStartRoom = true;
      this.granny.resetForNewDay(true);
      this.handlePlaceTrap();
      this.player.resetPosition({ x: 8.4, y: 3.15, z: -4.2 });
      this.player.yaw = 0;
      this.player.pitch = -0.45;
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      this.syncDynamicShadows();
      return;
    }

    if (devScene === 'empty_room_key2') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.builtScene.resetAllRoomLightsOff();
      this.state.flashlightOn = true;
      this.flashlight.intensity = FLASHLIGHT_ON_INTENSITY;
      this.nearLight.intensity = NEAR_LIGHT_FLASH_INTENSITY;
      this.nearLight.distance = NEAR_LIGHT_FLASH_DISTANCE;
      this.openDoorById('empty_door', true);
      this.player.resetPosition({ x: 2.3, y: FLOOR_1F_Y, z: 7.4 });
      this.player.yaw = -2.35;
      this.player.pitch = -0.32;
      this.player.hasExitedStartRoom = true;
      this.granny.resetForNewDay(true);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      this.syncDynamicShadows();
      this.activeTarget = this.findTargetedInteractable();
      return;
    }

    if (devScene === 'storage_cabinet') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.builtScene.resetAllRoomLightsOff();
      this.builtScene.setRoomLightState('storage_room', true);
      this.openDoorById('storage_door', true);
      this.player.resetPosition({ x: 15.6, y: FLOOR_B1_Y, z: 9.2 });
      this.player.yaw = -Math.PI / 2;
      this.player.pitch = -0.08;
      this.player.hasExitedStartRoom = true;
      this.granny.resetForNewDay(true);
      this.knifeGauntlet.setVisible(true);
      this.teacherPark.setVisible(true);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      this.syncDynamicShadows();
      this.activeTarget = this.findTargetedInteractable();
      return;
    }

    if (devScene === 'living_clock') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.sound.setMenuMusicActive(false);
      this.builtScene.resetAllRoomLightsOff();
      this.builtScene.setRoomLightState('living_room', true);
      this.player.resetPosition({ x: 2.9, y: FLOOR_1F_Y, z: -5.6 });
      this.player.yaw = -Math.PI / 2;
      this.player.pitch = 0.04;
      this.player.hasExitedStartRoom = true;
      this.granny.resetForNewDay(true);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      this.syncDynamicShadows(true);
      this.activeTarget = this.findTargetedInteractable();
      return;
    }

    if (devScene === 'bath_side') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.sound.setMenuMusicActive(false);
      this.builtScene.resetAllRoomLightsOff();
      this.builtScene.setRoomLightState('bathroom_2f', true);
      this.openDoorById('bathroom_door', true);
      this.state.flashlightOn = false;
      this.flashlight.intensity = 0;
      this.nearLight.intensity = NEAR_LIGHT_BASE_INTENSITY;
      this.nearLight.distance = NEAR_LIGHT_BASE_DISTANCE;
      this.player.resetPosition({ x: 10.65, y: FLOOR_2F_Y, z: 3.45 });
      this.player.yaw = Math.PI;
      this.player.pitch = -0.25;
      this.player.hasExitedStartRoom = true;
      this.granny.resetForNewDay(true);
      this.syncWorldItemsVisuals();
      this.syncCameraToPlayer();
      this.syncDynamicShadows(true);
      this.activeTarget = this.findTargetedInteractable();
      return;
    }

    if (devScene === 'battery_icon') {
      this.phase = 'PLAYING';
      this.hud.hudRoot.hidden = false;
      this.input.setEnabled(true);
      this.sound.setMenuMusicActive(false);
      this.builtScene.resetAllRoomLightsOff();
      this.builtScene.setRoomLightState('living_room', true);
      this.state.flashlightOn = false;
      this.flashlight.intensity = 0;
      this.nearLight.intensity = NEAR_LIGHT_BASE_INTENSITY;
      this.nearLight.distance = NEAR_LIGHT_BASE_DISTANCE;
      this.player.resetPosition({ x: -0.75, y: FLOOR_1F_Y, z: -8.65 });
      this.player.yaw = 0;
      this.player.pitch = -0.68;
      this.player.hasExitedStartRoom = true;
      this.granny.resetForNewDay(true);
      this.syncWorldItemsVisuals();
      this.syncBatteriesVisuals();
      this.syncCameraToPlayer();
      this.syncDynamicShadows(true);
      this.activeTarget = this.findTargetedInteractable();
      return;
    }
  }

  public destroy(): void {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('pointerdown', this.onGlobalGestureUnlock, true);
    window.removeEventListener('keydown', this.onGlobalGestureUnlock, true);
    this.sound.stopGameplayLoops();
    this.sound.stopJumpscare();
    this.sound.setMenuMusicActive(false);
    this.releaseWakeLock();
    this.clearTrapMeshes();
    this.needleProjectile.clear();
    this.thrownItem.clear();
    this.heldItemView.setEnvironment(null);
    this.heldItemView.dispose();
    this.knifeGauntlet.dispose();
    this.teacherPark.dispose();
    this.grannyVisual.dispose();
    this.builtScene.dispose();
    this.flashlightCookie.dispose();
    this.postPipeline?.dispose();
    this.postPipeline = null;
    this.scene.environment = null;
    this.horrorEnv?.dispose();
    this.renderer.dispose();
  }
}
