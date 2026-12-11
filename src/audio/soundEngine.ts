import {
  advanceSlowMotorCycle,
  computeFootstepVariation,
  computeGrannyFootstepMix,
  computeGrannyLaughPitchCurve,
  computeHeavyRingFadeSchedule,
  computeTrapPitch,
  createSlowMotorState,
  getAudioClipSpec,
  getFootstepSlotPool,
  pickVariationIndex,
  resolveDoorSlot,
  resolveHideSlot,
  rollClockHeavyRingIntervalSec,
  type SlowMotorState,
  type SurfaceType,
} from './soundProfiles';

export type { SurfaceType } from './soundProfiles';

export interface SpatialAudioParams {
  gain: number;
  pan: number;
  floorDiff: number;
  occlusionHz: number;
}

export function computeSpatialAudio(
  sourcePos: { x: number; y: number; z: number },
  listenerPos: { x: number; y: number; z: number },
  listenerYaw: number,
  maxDist: number,
): SpatialAudioParams {
  const dx = sourcePos.x - listenerPos.x;
  const rawDy = Math.abs(sourcePos.y - listenerPos.y);
  const floorDiff = rawDy < 2.1 ? 0 : rawDy < 5.9 ? 1 : 2;
  const occlusionHz = floorDiff === 0 ? 18000 : floorDiff === 1 ? 950 : 520;
  const floorAtten = floorDiff === 0 ? 1 : floorDiff === 1 ? 0.48 : 0.22;
  const dy = (sourcePos.y - listenerPos.y) * 1.45;
  const dz = sourcePos.z - listenerPos.z;
  const dist = Math.hypot(dx, dy, dz);
  if (dist >= maxDist || maxDist <= 0) {
    return { gain: 0, pan: 0, floorDiff, occlusionHz };
  }
  const gain = Math.max(
    0,
    Math.min(1, (1 - dist / maxDist) * floorAtten),
  );
  const flatDist = Math.hypot(dx, dz);
  if (flatDist < 0.08) {
    return { gain, pan: 0, floorDiff, occlusionHz };
  }
  // Camera rotated by listenerYaw around Y has right vector (+X rotated): (cos(yaw), 0, -sin(yaw))
  const rightX = Math.cos(listenerYaw);
  const rightZ = -Math.sin(listenerYaw);
  const dotRight = (dx * rightX + dz * rightZ) / flatDist;
  const pan = Math.max(-0.92, Math.min(0.92, dotRight));
  return { gain, pan, floorDiff, occlusionHz };
}

function resolveAudioAssetUrl(baseUrl: string, relPath: string): string {
  if (/^(https?:|data:|blob:)/i.test(relPath)) return relPath;
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const cleanRel = relPath.startsWith('/') ? relPath.slice(1) : relPath;
  return `${normalizedBase}${cleanRel}`;
}

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private gameplayGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private ambienceGain: GainNode | null = null;
  private uiGain: GainNode | null = null;
  private menuMusicGain: GainNode | null = null;
  private jumpscareGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private hallConvolver: ConvolverNode | null = null;
  private hallReverbBuffer: AudioBuffer | null = null;

  private noiseBuffer: AudioBuffer | null = null;
  private ambienceStarted = false;
  private heartbeatTimer = 0;

  private tvGain: GainNode | null = null;
  private tvPanner: StereoPannerNode | null = null;
  private tvActive = false;

  private muted = false;
  private masterVolume = 0.8;
  private paused = false;
  private gameplayPaused = false;

  private grannyFootstepUrl: string | null = null;
  private grannyFootstepBuffer: AudioBuffer | null = null;
  private grannyFootstepLoading = false;
  private activeCustomAudio: HTMLAudioElement | null = null;

  private manifestUrls = new Map<string, string>();
  private rawAudioBytes = new Map<string, ArrayBuffer>();
  private audioBank = new Map<string, AudioBuffer>();
  private fetchingSlots = new Set<string>();
  private decodingSlots = new Set<string>();

  private lastStepIndices = new Map<string, number>();
  private lastGrannyLaughIndex = -1;

  private menuMusicDesired = false;
  private menuMusicSource: AudioBufferSourceNode | null = null;
  private menuMusicGeneration = 0;

  private houseAmbienceRunning = false;
  private slowMotorState: SlowMotorState = createSlowMotorState(16.0);
  private slowMotorSource: AudioBufferSourceNode | null = null;
  private slowMotorDryGain: GainNode | null = null;
  private slowMotorWetGain: GainNode | null = null;

  private clockTickSource: AudioBufferSourceNode | null = null;
  private clockTickFilter: BiquadFilterNode | null = null;
  private clockTickGain: GainNode | null = null;
  private clockTickPanner: StereoPannerNode | null = null;

  private clockRingTimer = 22.0;
  private clockRingActive = false;
  private clockRingSource: AudioBufferSourceNode | null = null;
  private clockRingFilter: BiquadFilterNode | null = null;
  private clockRingDistGain: GainNode | null = null;
  private clockRingPanner: StereoPannerNode | null = null;

  private activeJumpscareSource: AudioBufferSourceNode | null = null;

  public unlock(): void {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.setupMasterBus();
    }

    if ((this.ctx.state as string) !== 'running' && !this.paused) {
      void this.ctx.resume();
    }

    if (!this.ambienceStarted) {
      this.startRoomAmbience();
      this.setupTvStaticLoop();
      this.ambienceStarted = true;
    }

    if (
      this.grannyFootstepUrl &&
      !this.grannyFootstepBuffer &&
      !this.grannyFootstepLoading
    ) {
      void this.decodeGrannyFootstep(this.grannyFootstepUrl);
    }

    for (const [slot, bytes] of this.rawAudioBytes.entries()) {
      if (!this.audioBank.has(slot) && !this.decodingSlots.has(slot)) {
        void this.decodeRawSlot(slot, bytes);
      }
    }
    for (const [slot, url] of this.manifestUrls.entries()) {
      if (
        !this.audioBank.has(slot) &&
        !this.rawAudioBytes.has(slot) &&
        !this.fetchingSlots.has(slot)
      ) {
        void this.fetchAndCacheSlot(slot, url);
      }
    }

    if (this.menuMusicDesired && !this.menuMusicSource) {
      this.tryStartMenuMusic();
    }
  }

  private setupMasterBus(): void {
    if (!this.ctx) return;
    const ctx = this.ctx;
    this.masterGain = ctx.createGain();
    this.gameplayGain = ctx.createGain();
    this.sfxGain = ctx.createGain();
    this.ambienceGain = ctx.createGain();
    this.uiGain = ctx.createGain();
    this.menuMusicGain = ctx.createGain();
    this.jumpscareGain = ctx.createGain();

    this.sfxGain.gain.value = 1.0;
    this.ambienceGain.gain.value = 0.56;
    this.gameplayGain.gain.value = this.gameplayPaused ? 0 : 1.0;
    this.uiGain.gain.value = 1.0;
    this.menuMusicGain.gain.value = 0;
    this.jumpscareGain.gain.value = 1.0;
    this.masterGain.gain.value =
      this.muted || this.paused ? 0 : this.masterVolume;

    this.sfxGain.connect(this.gameplayGain);
    this.ambienceGain.connect(this.gameplayGain);
    this.gameplayGain.connect(this.masterGain);
    this.uiGain.connect(this.masterGain);
    this.menuMusicGain.connect(this.masterGain);
    this.jumpscareGain.connect(this.masterGain);

    if (typeof ctx.createConvolver === 'function') {
      const convolver = ctx.createConvolver();
      convolver.buffer = this.getHallReverbBuffer();
      convolver.connect(this.ambienceGain);
      this.hallConvolver = convolver;
    }

    if (typeof ctx.createDynamicsCompressor === 'function') {
      this.compressor = ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -5;
      this.compressor.knee.value = 10;
      this.compressor.ratio.value = 3;
      this.compressor.attack.value = 0.008;
      this.compressor.release.value = 0.16;
      this.masterGain.connect(this.compressor);
      this.compressor.connect(ctx.destination);
    } else {
      this.masterGain.connect(ctx.destination);
    }
  }

  private getHallReverbBuffer(): AudioBuffer | null {
    if (!this.ctx) return null;
    if (this.hallReverbBuffer) return this.hallReverbBuffer;
    const sampleRate = this.ctx.sampleRate;
    const length = Math.floor(sampleRate * 2.4);
    const buffer = this.ctx.createBuffer(2, length, sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < length; i++) {
        const t = i / length;
        const earlyBoost = i < sampleRate * 0.12 ? 1.35 : 1.0;
        const env = Math.pow(1 - t, 2.75) * earlyBoost;
        const sample = (Math.random() * 2 - 1) * env;
        lp = lp * 0.72 + sample * 0.28;
        data[i] = lp;
      }
    }
    this.hallReverbBuffer = buffer;
    return buffer;
  }

  private syncMasterGain(): void {
    const masterTarget = this.muted || this.paused ? 0 : this.masterVolume;
    const gameplayTarget = this.gameplayPaused ? 0 : 1;
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(
        masterTarget,
        this.ctx.currentTime,
        0.02,
      );
    }
    if (this.ctx && this.gameplayGain) {
      this.gameplayGain.gain.setTargetAtTime(
        gameplayTarget,
        this.ctx.currentTime,
        0.025,
      );
    }
    if (this.activeCustomAudio) {
      this.activeCustomAudio.volume = Math.max(
        0,
        Math.min(
          1,
          (this.muted || this.paused || this.gameplayPaused
            ? 0
            : masterTarget) * 0.92,
        ),
      );
    }
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    this.syncMasterGain();
  }

  public setMasterVolume(volume: number): void {
    this.masterVolume = Math.max(0, Math.min(1, volume));
    this.syncMasterGain();
  }

  public setPaused(paused: boolean): void {
    this.paused = paused;
    this.syncMasterGain();
    if (this.ctx) {
      const state = this.ctx.state as string;
      if (paused && state === 'running') {
        void this.ctx.suspend();
      } else if (!paused && state !== 'running') {
        void this.ctx.resume();
      }
    }
    if (paused && this.activeCustomAudio) {
      this.activeCustomAudio.pause();
    }
  }

  public setGameplayPaused(paused: boolean): void {
    this.gameplayPaused = paused;
    this.syncMasterGain();
    if (paused && this.activeCustomAudio) {
      this.activeCustomAudio.pause();
    }
  }

  public preloadAudioManifest(
    audioMap: Record<string, string>,
    baseUrl: string,
  ): void {
    const priorityOrder = [
      'bg_menu_loop',
      'granny_jumpscare',
      'door_open',
      'door_close',
      'closet_open',
      'closet_close',
      'metal_door_open',
      'player_heartbeat',
      'bear_trap',
      'gun_shot',
      'gun_reload',
      'granny_laugh_1',
      'granny_laugh_2',
      'player_step_wood_1',
      'player_step_wood_2',
      'player_run_wood_1',
      'player_run_wood_2',
      'granny_step_wood_1',
      'granny_step_wood_2',
      'granny_run_wood_1',
      'granny_run_wood_2',
      'player_step_stone_1',
      'player_run_stone_1',
      'granny_step_stone_1',
      'granny_run_stone_1',
      'player_step_metal_1',
      'player_step_metal_2',
      'player_run_metal_1',
      'player_run_metal_2',
      'granny_step_metal_1',
      'granny_step_metal_2',
      'granny_run_metal_1',
      'granny_run_metal_2',
      'clock_ticking',
      'slow_motor_loop',
      'clock_heavy_ring',
    ];
    const entries = Object.entries(audioMap);
    entries.sort(([a], [b]) => {
      const ia = priorityOrder.indexOf(a);
      const ib = priorityOrder.indexOf(b);
      if (ia === -1 && ib === -1) return 0;
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });
    for (const [slot, relPath] of entries) {
      if (!relPath) continue;
      const fullUrl = resolveAudioAssetUrl(baseUrl, relPath);
      this.manifestUrls.set(slot, fullUrl);
    }

    const queue = [...entries];
    const workerCount = Math.min(4, queue.length);
    for (let i = 0; i < workerCount; i++) {
      void (async () => {
        while (queue.length > 0) {
          const item = queue.shift();
          if (!item) break;
          const [slot] = item;
          const url = this.manifestUrls.get(slot);
          if (url && !this.audioBank.has(slot) && !this.rawAudioBytes.has(slot)) {
            await this.fetchAndCacheSlot(slot, url);
          }
        }
      })();
    }
  }

  private async fetchAndCacheSlot(slot: string, url: string): Promise<void> {
    if (this.fetchingSlots.has(slot) || this.audioBank.has(slot)) return;
    this.fetchingSlots.add(slot);
    try {
      const res = await fetch(url);
      if (!res.ok) return;
      const arr = await res.arrayBuffer();
      this.rawAudioBytes.set(slot, arr);
      if (this.ctx) {
        await this.decodeRawSlot(slot, arr);
      }
    } catch {
      // Keep synth fallback intact if fetch fails offline
    } finally {
      this.fetchingSlots.delete(slot);
    }
  }

  private async decodeRawSlot(slot: string, bytes: ArrayBuffer): Promise<void> {
    if (!this.ctx || this.audioBank.has(slot) || this.decodingSlots.has(slot)) {
      return;
    }
    this.decodingSlots.add(slot);
    try {
      const decoded = await this.ctx.decodeAudioData(bytes.slice(0));
      this.audioBank.set(slot, decoded);
      this.rawAudioBytes.delete(slot);
      if (slot === 'bg_menu_loop' && this.menuMusicDesired) {
        this.tryStartMenuMusic();
      } else if (this.houseAmbienceRunning) {
        if (slot === 'slow_motor_loop' && !this.slowMotorSource) {
          this.ensureSlowMotorRunning();
        } else if (slot === 'clock_ticking' && !this.clockTickSource) {
          this.ensureClockTickRunning();
        }
      }
    } catch {
      // Fall back to synthesized SFX if decode fails
    } finally {
      this.decodingSlots.delete(slot);
    }
  }

  private playDecodedSlot(
    slot: string,
    opts: {
      gain?: number;
      rate?: number;
      pan?: number;
      filterHz?: number;
      bus?: 'sfx' | 'jumpscare';
    } = {},
  ): boolean {
    if (!this.ctx || this.muted) return false;
    const buffer = this.audioBank.get(slot);
    if (!buffer) return false;

    const spec = getAudioClipSpec(slot);
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    if (opts.rate !== undefined) {
      src.playbackRate.setValueAtTime(opts.rate, now);
    }

    const gain = this.ctx.createGain();
    const level = Math.max(
      0.001,
      Math.min(1.4, (opts.gain ?? 0.6) * spec.gainBoost),
    );
    gain.gain.setValueAtTime(level, now);

    let lastNode: AudioNode = src;
    if (opts.filterHz !== undefined && opts.filterHz > 120) {
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(opts.filterHz, now);
      lastNode.connect(filter);
      lastNode = filter;
    }

    lastNode.connect(gain);

    if (opts.bus === 'jumpscare') {
      this.stopJumpscare();
      gain.connect(this.jumpscareGain ?? this.masterGain ?? this.ctx.destination);
      this.activeJumpscareSource = src;
      src.onended = () => {
        if (this.activeJumpscareSource === src) {
          this.activeJumpscareSource = null;
        }
      };
    } else {
      this.connectSfx(gain, opts.pan ?? 0);
    }

    const offset = Math.min(
      Math.max(0, buffer.duration - 0.04),
      spec.trimStartSec,
    );
    src.start(now, offset);
    return true;
  }

  public setMenuMusicActive(active: boolean): void {
    this.menuMusicDesired = active;
    if (active) {
      this.tryStartMenuMusic();
      return;
    }
    if (this.ctx && this.menuMusicGain) {
      this.menuMusicGeneration += 1;
      const gen = this.menuMusicGeneration;
      const now = this.ctx.currentTime;
      this.menuMusicGain.gain.setTargetAtTime(0, now, 0.08);
      window.setTimeout(() => {
        if (!this.menuMusicDesired && this.menuMusicGeneration === gen) {
          this.stopMenuMusicSource();
        }
      }, 360);
    } else {
      this.stopMenuMusicSource();
    }
  }

  private tryStartMenuMusic(): void {
    if (!this.menuMusicDesired || !this.ctx || !this.menuMusicGain) return;
    const buffer = this.audioBank.get('bg_menu_loop');
    if (!buffer) return;

    this.menuMusicGeneration += 1;
    const now = this.ctx.currentTime;
    if (!this.menuMusicSource) {
      const src = this.ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;
      src.connect(this.menuMusicGain);
      src.start(now);
      this.menuMusicSource = src;
    }
    this.menuMusicGain.gain.setTargetAtTime(0.24, now, 0.14);
  }

  private stopMenuMusicSource(): void {
    if (this.menuMusicSource) {
      try {
        this.menuMusicSource.stop();
        this.menuMusicSource.disconnect();
      } catch {
        // Ignore stopped source errors
      }
      this.menuMusicSource = null;
    }
  }

  private ensureSlowMotorRunning(): void {
    if (!this.ctx || !this.ambienceGain || this.slowMotorSource) return;
    const buffer = this.audioBank.get('slow_motor_loop');
    if (!buffer) return;

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const dry = this.ctx.createGain();
    dry.gain.value = this.slowMotorState.dryGain;
    src.connect(dry);
    dry.connect(this.ambienceGain);

    const wet = this.ctx.createGain();
    wet.gain.value = this.slowMotorState.wetGain;
    src.connect(wet);
    if (this.hallConvolver) {
      wet.connect(this.hallConvolver);
    } else {
      wet.connect(this.ambienceGain);
    }

    src.start(this.ctx.currentTime);
    this.slowMotorSource = src;
    this.slowMotorDryGain = dry;
    this.slowMotorWetGain = wet;
  }

  private ensureClockTickRunning(): void {
    if (!this.ctx || !this.ambienceGain || this.clockTickSource) return;
    const buffer = this.audioBank.get('clock_ticking');
    if (!buffer) return;

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 18000;

    const gain = this.ctx.createGain();
    gain.gain.value = 0;

    const wet = this.ctx.createGain();
    wet.gain.value = 0.05;

    src.connect(filter);
    filter.connect(gain);
    if (typeof this.ctx.createStereoPanner === 'function') {
      const panner = this.ctx.createStereoPanner();
      panner.pan.value = 0;
      gain.connect(panner);
      panner.connect(this.ambienceGain);
      this.clockTickPanner = panner;
    } else {
      gain.connect(this.ambienceGain);
    }

    gain.connect(wet);
    if (this.hallConvolver) {
      wet.connect(this.hallConvolver);
    }

    src.start(this.ctx.currentTime);
    this.clockTickSource = src;
    this.clockTickFilter = filter;
    this.clockTickGain = gain;
  }

  private startClockHeavyRing(spatial: SpatialAudioParams): void {
    if (!this.ctx || !this.ambienceGain || this.clockRingActive) return;
    const buffer = this.audioBank.get('clock_heavy_ring');
    if (!buffer) return;

    const sched = computeHeavyRingFadeSchedule();
    const now = this.ctx.currentTime;

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(spatial.occlusionHz, now);

    const envGain = this.ctx.createGain();
    envGain.gain.setValueAtTime(1.0, now);
    envGain.gain.setValueAtTime(1.0, now + sched.fadeStartSec);
    envGain.gain.linearRampToValueAtTime(0.0001, now + sched.fadeEndSec);

    const distGain = this.ctx.createGain();
    distGain.gain.setValueAtTime(
      Math.max(0.02, Math.min(0.56, spatial.gain * 0.56)),
      now,
    );

    const wetGain = this.ctx.createGain();
    wetGain.gain.setValueAtTime(0.22, now);

    src.connect(filter);
    filter.connect(envGain);
    envGain.connect(distGain);

    if (typeof this.ctx.createStereoPanner === 'function') {
      const panner = this.ctx.createStereoPanner();
      panner.pan.setValueAtTime(spatial.pan, now);
      distGain.connect(panner);
      panner.connect(this.ambienceGain);
      this.clockRingPanner = panner;
    } else {
      distGain.connect(this.ambienceGain);
    }

    distGain.connect(wetGain);
    if (this.hallConvolver) {
      wetGain.connect(this.hallConvolver);
    }

    this.clockRingActive = true;
    this.clockRingSource = src;
    this.clockRingFilter = filter;
    this.clockRingDistGain = distGain;
    src.onended = () => {
      if (this.clockRingSource === src) {
        this.clockRingActive = false;
        this.clockRingSource = null;
        this.clockRingFilter = null;
        this.clockRingDistGain = null;
        this.clockRingPanner = null;
      }
    };

    src.start(now, 0);
    src.stop(now + sched.stopSec);
  }

  public updateHouseAmbience(
    dt: number,
    playerPos: { x: number; y: number; z: number },
    playerYaw: number,
    clockPos: { x: number; y: number; z: number },
    isPlaying: boolean,
  ): void {
    if (!isPlaying) {
      this.stopGameplayLoops();
      return;
    }

    this.houseAmbienceRunning = true;
    if (!this.ctx) return;

    this.ensureSlowMotorRunning();
    this.ensureClockTickRunning();

    const now = this.ctx.currentTime;
    this.slowMotorState = advanceSlowMotorCycle(this.slowMotorState, dt);
    if (this.slowMotorDryGain) {
      this.slowMotorDryGain.gain.setTargetAtTime(
        this.slowMotorState.dryGain,
        now,
        0.08,
      );
    }
    if (this.slowMotorWetGain) {
      this.slowMotorWetGain.gain.setTargetAtTime(
        this.slowMotorState.wetGain,
        now,
        0.08,
      );
    }

    const tickSpatial = computeSpatialAudio(clockPos, playerPos, playerYaw, 15);
    if (this.clockTickFilter) {
      this.clockTickFilter.frequency.setTargetAtTime(
        tickSpatial.occlusionHz,
        now,
        0.06,
      );
    }
    if (this.clockTickGain) {
      this.clockTickGain.gain.setTargetAtTime(
        tickSpatial.gain * 0.22,
        now,
        0.06,
      );
    }
    if (this.clockTickPanner) {
      this.clockTickPanner.pan.setTargetAtTime(tickSpatial.pan, now, 0.06);
    }

    const ringSpatial = computeSpatialAudio(clockPos, playerPos, playerYaw, 26);
    if (this.clockRingActive) {
      if (this.clockRingFilter) {
        this.clockRingFilter.frequency.setTargetAtTime(
          ringSpatial.occlusionHz,
          now,
          0.08,
        );
      }
      if (this.clockRingDistGain) {
        this.clockRingDistGain.gain.setTargetAtTime(
          Math.max(0.02, Math.min(0.56, ringSpatial.gain * 0.56)),
          now,
          0.08,
        );
      }
      if (this.clockRingPanner) {
        this.clockRingPanner.pan.setTargetAtTime(ringSpatial.pan, now, 0.08);
      }
    } else {
      this.clockRingTimer -= dt;
      if (this.clockRingTimer <= 0) {
        this.clockRingTimer = rollClockHeavyRingIntervalSec();
        this.startClockHeavyRing(ringSpatial);
      }
    }
  }

  public stopGameplayLoops(): void {
    this.houseAmbienceRunning = false;
    this.setTvStaticVolume(false);
    this.updateTensionHeartbeat(0, 0, false);

    if (this.slowMotorSource) {
      try {
        this.slowMotorSource.stop();
        this.slowMotorSource.disconnect();
      } catch {
        // Ignore already stopped source
      }
      this.slowMotorSource = null;
      this.slowMotorDryGain = null;
      this.slowMotorWetGain = null;
    }

    if (this.clockTickSource) {
      try {
        this.clockTickSource.stop();
        this.clockTickSource.disconnect();
      } catch {
        // Ignore already stopped source
      }
      this.clockTickSource = null;
      this.clockTickFilter = null;
      this.clockTickGain = null;
      this.clockTickPanner = null;
    }

    if (this.clockRingSource) {
      try {
        this.clockRingSource.stop();
        this.clockRingSource.disconnect();
      } catch {
        // Ignore already stopped source
      }
      this.clockRingSource = null;
      this.clockRingFilter = null;
      this.clockRingActive = false;
      this.clockRingDistGain = null;
      this.clockRingPanner = null;
    }

    this.slowMotorState = createSlowMotorState(16.0);
    this.clockRingTimer = 22.0;
  }

  public stopJumpscare(): void {
    if (this.activeJumpscareSource) {
      try {
        this.activeJumpscareSource.stop();
        this.activeJumpscareSource.disconnect();
      } catch {
        // Ignore stopped jumpscare
      }
      this.activeJumpscareSource = null;
    }
    if (this.activeCustomAudio) {
      this.activeCustomAudio.pause();
      this.activeCustomAudio = null;
    }
  }

  public preloadGrannyFootstep(url: string): void {
    this.grannyFootstepUrl = url;
    this.grannyFootstepBuffer = null;
    if (this.ctx) {
      void this.decodeGrannyFootstep(url);
    }
  }

  private async decodeGrannyFootstep(url: string): Promise<void> {
    if (!this.ctx || this.grannyFootstepLoading) return;
    this.grannyFootstepLoading = true;
    try {
      const res = await fetch(url);
      if (!res.ok) return;
      const arr = await res.arrayBuffer();
      if (!this.ctx) return;
      this.grannyFootstepBuffer = await this.ctx.decodeAudioData(arr);
    } catch {
      // Fall back to synthesized boot steps when fetch/decode is unavailable
    } finally {
      this.grannyFootstepLoading = false;
    }
  }

  private getNoiseBuffer(): AudioBuffer | null {
    if (!this.ctx) return null;
    if (this.noiseBuffer) return this.noiseBuffer;
    const bufferSize = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  private connectSfx(
    node: AudioNode,
    pan = 0,
    occlusionHz = 18000,
  ): void {
    if (!this.ctx) return;
    let sourceNode: AudioNode = node;
    if (
      occlusionHz < 16000 &&
      typeof this.ctx.createBiquadFilter === 'function'
    ) {
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = Math.max(240, occlusionHz);
      sourceNode.connect(filter);
      sourceNode = filter;
    }
    const target = this.sfxGain ?? this.ctx.destination;
    if (
      Math.abs(pan) > 0.02 &&
      typeof this.ctx.createStereoPanner === 'function'
    ) {
      const panner = this.ctx.createStereoPanner();
      panner.pan.value = Math.max(-0.95, Math.min(0.95, pan));
      sourceNode.connect(panner);
      panner.connect(target);
      return;
    }
    sourceNode.connect(target);
  }

  private connectUi(node: AudioNode): void {
    if (!this.ctx) return;
    const target = this.uiGain ?? this.masterGain ?? this.ctx.destination;
    node.connect(target);
  }

  private startRoomAmbience(): void {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 115;

    const gain = ctx.createGain();
    gain.gain.value = 0.011;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ambienceGain ?? ctx.destination);
    noise.start();
  }

  private setupTvStaticLoop(): void {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const buffer = this.getNoiseBuffer();
    if (!buffer) return;

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.value = 950;
    band.Q.value = 1.1;

    const gain = ctx.createGain();
    gain.gain.value = 0;

    noise.connect(band);
    band.connect(gain);

    const dest = this.ambienceGain ?? ctx.destination;
    if (typeof ctx.createStereoPanner === 'function') {
      this.tvPanner = ctx.createStereoPanner();
      this.tvPanner.pan.value = 0;
      gain.connect(this.tvPanner);
      this.tvPanner.connect(dest);
    } else {
      gain.connect(dest);
    }

    noise.start();
    this.tvGain = gain;
  }

  public setTvStaticVolume(
    on: boolean,
    distanceFactor = 1,
    pan = 0,
  ): void {
    if (!this.ctx || !this.tvGain) return;
    const target = on
      ? Math.max(0.003, Math.min(0.024, 0.024 * distanceFactor))
      : 0;
    this.tvGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.08);
    if (this.tvPanner) {
      this.tvPanner.pan.setTargetAtTime(
        Math.max(-0.92, Math.min(0.92, pan)),
        this.ctx.currentTime,
        0.06,
      );
    }
    if (on && !this.tvActive) {
      this.playButtonClick();
    }
    this.tvActive = on;
  }

  public playUiTap(): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.06);
    gain.gain.setValueAtTime(0.07, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
    osc.connect(gain);
    this.connectUi(gain);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  public playThermostatTick(): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.028);
    gain.gain.setValueAtTime(0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);
    osc.connect(gain);
    this.connectUi(gain);
    osc.start(now);
    osc.stop(now + 0.036);
  }

  public playFootstep(
    fast: boolean,
    surface: SurfaceType = 'wood',
  ): void {
    if (!this.ctx || this.muted) return;

    const pool = getFootstepSlotPool('player', fast, surface);
    const poolKey = `player_${fast ? 'run' : 'step'}_${surface}`;
    const lastIdx = this.lastStepIndices.get(poolKey) ?? -1;
    const idx = pickVariationIndex(pool.length, lastIdx);
    this.lastStepIndices.set(poolKey, idx);
    const slot = pool[idx];
    const variation = computeFootstepVariation(fast, false);
    if (
      this.playDecodedSlot(slot, {
        gain: (fast ? 0.44 : 0.22) * variation.gainMul,
        rate: variation.rate,
        filterHz: variation.filterHz,
      })
    ) {
      return;
    }

    const now = this.ctx.currentTime;
    const ctx = this.ctx;

    if (surface === 'stone') {
      // Crisp hard stone/tile tap
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime((fast ? 260 : 320) + Math.random() * 35, now);
      osc.frequency.exponentialRampToValueAtTime(95, now + 0.065);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(fast ? 0.14 : 0.048, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.connect(gain);
      this.connectSfx(gain);
      osc.start(now);
      osc.stop(now + 0.085);
    } else if (surface === 'metal') {
      // Metallic stair/cell clang: resonant tone + filtered hiss
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime((fast ? 340 : 410) + Math.random() * 45, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.09);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(fast ? 0.1 : 0.036, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.connect(gain);
      this.connectSfx(gain);
      osc.start(now);
      osc.stop(now + 0.11);

      const buffer = this.getNoiseBuffer();
      if (buffer) {
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        const band = ctx.createBiquadFilter();
        band.type = 'bandpass';
        band.frequency.value = fast ? 1850 : 1450;
        band.Q.value = 2.4;
        const nGain = ctx.createGain();
        nGain.gain.setValueAtTime(0.001, now);
        nGain.gain.linearRampToValueAtTime(fast ? 0.05 : 0.02, now + 0.004);
        nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        noise.connect(band);
        band.connect(nGain);
        this.connectSfx(nGain);
        noise.start(now, Math.random() * 1.4, 0.065);
      }
      return;
    } else {
      // Wooden plank resonance
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      if (fast) {
        osc.frequency.setValueAtTime(185 + Math.random() * 24, now);
        osc.frequency.exponentialRampToValueAtTime(62, now + 0.1);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.19, now + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      } else {
        osc.frequency.setValueAtTime(255 + Math.random() * 18, now);
        osc.frequency.exponentialRampToValueAtTime(115, now + 0.045);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.042, now + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      }
      osc.connect(gain);
      this.connectSfx(gain);
      osc.start(now);
      osc.stop(now + 0.12);
    }

    if (fast) {
      const slap = ctx.createOscillator();
      const slapGain = ctx.createGain();
      slap.type = 'sawtooth';
      slap.frequency.setValueAtTime(520 + Math.random() * 60, now);
      slap.frequency.exponentialRampToValueAtTime(160, now + 0.045);
      slapGain.gain.setValueAtTime(0.065, now);
      slapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      slap.connect(slapGain);
      this.connectSfx(slapGain);
      slap.start(now);
      slap.stop(now + 0.055);
    }
  }

  public playWoodCreak(): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(240 + Math.random() * 45, now);
    osc.frequency.linearRampToValueAtTime(170, now + 0.16);
    osc.frequency.linearRampToValueAtTime(295, now + 0.28);

    filter.type = 'bandpass';
    filter.frequency.value = 620;
    filter.Q.value = 5.5;

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.085, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    osc.connect(filter);
    filter.connect(gain);
    this.connectSfx(gain);
    osc.start(now);
    osc.stop(now + 0.32);
  }

  public playDoorCreak(
    opening: boolean,
    pan = 0,
    isMetal = false,
    distanceGain = 1,
    occlusionHz = 18000,
  ): void {
    if (!this.ctx || this.muted || distanceGain <= 0.01) return;

    const slot = resolveDoorSlot(isMetal, opening);
    if (
      this.playDecodedSlot(slot, {
        gain: 0.56 * distanceGain,
        rate: 0.96 + Math.random() * 0.08,
        pan,
        filterHz: occlusionHz < 16000 ? occlusionHz : undefined,
      })
    ) {
      return;
    }

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(opening ? 145 : 210, now);
    osc.frequency.linearRampToValueAtTime(opening ? 260 : 120, now + 0.28);
    osc.frequency.linearRampToValueAtTime(opening ? 190 : 98, now + 0.45);

    filter.type = 'bandpass';
    filter.frequency.value = isMetal ? 680 : 420;
    filter.Q.value = 4;

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.07 * distanceGain, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);

    osc.connect(filter);
    filter.connect(gain);
    this.connectSfx(gain, pan, occlusionHz);
    osc.start(now);
    osc.stop(now + 0.5);
  }

  public playHide(
    entering: boolean,
    hideType: 'closet' | 'bed' | 'table' = 'closet',
  ): void {
    if (!this.ctx || this.muted) return;

    const slot = resolveHideSlot(hideType, entering);
    if (
      slot &&
      this.playDecodedSlot(slot, {
        gain: 0.54,
        rate: 0.96 + Math.random() * 0.08,
      })
    ) {
      return;
    }

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(entering ? 160 : 110, now);
    osc.frequency.exponentialRampToValueAtTime(entering ? 72 : 165, now + 0.14);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain);
    this.connectSfx(gain);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  public updateHidingHeartbeat(dt: number, isHiding: boolean): void {
    this.updateTensionHeartbeat(dt, isHiding ? 0.35 : 0, isHiding);
  }

  public updateTensionHeartbeat(
    dt: number,
    grannyDanger: number,
    isHiding: boolean,
  ): void {
    const effective = Math.max(
      0,
      Math.min(1, isHiding ? Math.max(0.32, grannyDanger) : grannyDanger),
    );
    if (
      effective <= 0.08 ||
      !this.ctx ||
      this.paused ||
      this.gameplayPaused ||
      this.muted
    ) {
      if (effective <= 0.08) this.heartbeatTimer = 0;
      return;
    }
    this.heartbeatTimer -= dt;
    if (this.heartbeatTimer <= 0) {
      this.heartbeatTimer = 1.05 - effective * 0.65;
      this.playHeartbeat(0.72 + effective * 0.52);
    }
  }

  private playHeartbeat(intensityScale = 1): void {
    if (!this.ctx) return;

    if (
      this.playDecodedSlot('player_heartbeat', {
        gain: Math.max(0.18, Math.min(0.82, 0.34 * intensityScale)),
        rate: 0.96 + Math.random() * 0.08,
      })
    ) {
      return;
    }

    const now = this.ctx.currentTime;
    const beats: Array<[number, number, number, number]> = [
      [0, 115, 68, 0.14 * intensityScale],
      [0.2, 98, 60, 0.1 * intensityScale],
    ];
    for (const [offset, startFreq, endFreq, peak] of beats) {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(startFreq, now + offset);
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + offset + 0.14);

      filter.type = 'lowpass';
      filter.frequency.value = 180;

      gain.gain.setValueAtTime(0.0001, now + offset);
      gain.gain.linearRampToValueAtTime(peak, now + offset + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.16);

      osc.connect(filter);
      filter.connect(gain);
      this.connectSfx(gain);
      osc.start(now + offset);
      osc.stop(now + offset + 0.17);
    }
  }

  public playTrapPlace(): void {
    if (!this.ctx || this.muted) return;

    if (
      this.playDecodedSlot('bear_trap', {
        gain: 0.52,
        rate: computeTrapPitch('place'),
      })
    ) {
      return;
    }

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(540, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.11);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.connect(gain);
    this.connectSfx(gain);
    osc.start(now);
    osc.stop(now + 0.13);
  }

  public playItemPickup(): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(360, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.09);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc.connect(gain);
    this.connectSfx(gain);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  public playItemDrop(): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    for (const [offset, freq] of [
      [0, 310],
      [0.06, 210],
    ] as const) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, now + offset);
      osc.frequency.exponentialRampToValueAtTime(78, now + offset + 0.08);
      gain.gain.setValueAtTime(0.14, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.09);
      osc.connect(gain);
      this.connectSfx(gain);
      osc.start(now + offset);
      osc.stop(now + offset + 0.1);
    }
  }

  public playButtonClick(): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.09);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(gain);
    this.connectSfx(gain);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  public playFlashlightClick(on: boolean): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(on ? 1550 : 1080, now);
    osc.frequency.exponentialRampToValueAtTime(on ? 480 : 320, now + 0.045);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(gain);
    this.connectSfx(gain);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  public playSwitchClick(
    on: boolean,
    distanceGain = 1,
    pan = 0,
    occlusionHz = 18000,
  ): void {
    if (!this.ctx || this.muted || distanceGain <= 0.01) return;
    const vol = Math.max(0.008, Math.min(1, distanceGain)) * 0.13;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(on ? 920 : 620, now);
    osc.frequency.exponentialRampToValueAtTime(on ? 240 : 170, now + 0.06);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
    osc.connect(gain);
    this.connectSfx(gain, pan, occlusionHz);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  public playWoodSnap(): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(195, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.25);
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.connect(gain);
    this.connectSfx(gain);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  public playVaseShatter(): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const freqs = [1100, 1650, 2240, 890];
    freqs.forEach((f, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + idx * 0.02);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.16 + idx * 0.02);
      gain.gain.setValueAtTime(0.09, now + idx * 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18 + idx * 0.02);
      osc.connect(gain);
      this.connectSfx(gain);
      osc.start(now + idx * 0.02);
      osc.stop(now + 0.2 + idx * 0.02);
    });
  }

  public playWaterFill(): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(95, now);
    osc.frequency.linearRampToValueAtTime(240, now + 1.8);
    gain.gain.setValueAtTime(0.03, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 1.5);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 2.1);
    osc.connect(gain);
    this.connectSfx(gain);
    osc.start(now);
    osc.stop(now + 2.15);
  }

  public playKnifeCut(): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(760, now);
    osc.frequency.exponentialRampToValueAtTime(90, now + 0.18);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.connect(gain);
    this.connectSfx(gain);
    osc.start(now);
    osc.stop(now + 0.21);
  }

  public playSpiderScreech(): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(940, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.45);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    osc.connect(gain);
    this.connectSfx(gain);
    osc.start(now);
    osc.stop(now + 0.52);
  }

  public playThermostatConfirm(success: boolean): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    if (success) {
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.setValueAtTime(780, now + 0.08);
    } else {
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.setValueAtTime(135, now + 0.09);
    }
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain);
    this.connectUi(gain);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  public playTeddySlide(): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(135, now);
    osc.frequency.exponentialRampToValueAtTime(65, now + 0.22);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain);
    this.connectSfx(gain);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  public playLockboxUnlock(): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    for (const [offset, freq] of [
      [0, 480],
      [0.12, 720],
    ] as const) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + offset);
      gain.gain.setValueAtTime(0.12, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.14);
      osc.connect(gain);
      this.connectSfx(gain);
      osc.start(now + offset);
      osc.stop(now + offset + 0.15);
    }
  }

  public playEerieCue(): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(92, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.95);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.0);
    osc.connect(gain);
    this.connectSfx(gain);
    osc.start(now);
    osc.stop(now + 1.05);
  }

  public playGrannyFootstep(
    distanceFactor: number,
    pan = 0,
    surface: SurfaceType = 'wood',
    isRunning = false,
    occlusionHz = 18000,
  ): void {
    if (!this.ctx || this.muted || distanceFactor <= 0.02) return;

    const pool = getFootstepSlotPool('granny', isRunning, surface);
    const poolKey = `granny_${isRunning ? 'run' : 'step'}_${surface}`;
    const lastIdx = this.lastStepIndices.get(poolKey) ?? -1;
    const idx = pickVariationIndex(pool.length, lastIdx);
    this.lastStepIndices.set(poolKey, idx);
    const slot = pool[idx];
    const mix = computeGrannyFootstepMix(distanceFactor, isRunning);
    if (
      this.playDecodedSlot(slot, {
        gain: mix.gain,
        rate: mix.rate,
        filterHz: Math.min(mix.filterHz, occlusionHz),
        pan,
      })
    ) {
      return;
    }

    const now = this.ctx.currentTime;
    const vol = Math.min(0.28, 0.25 * distanceFactor);

    if (this.grannyFootstepBuffer) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.grannyFootstepBuffer;
      const gain = this.ctx.createGain();
      gain.gain.value = Math.min(0.75, 0.7 * distanceFactor);
      src.connect(gain);
      this.connectSfx(gain, pan, occlusionHz);
      src.start(now);
      return;
    }

    const thumpOsc = this.ctx.createOscillator();
    const thumpGain = this.ctx.createGain();
    thumpOsc.type = 'triangle';
    thumpOsc.frequency.setValueAtTime(98 + Math.random() * 14, now);
    thumpOsc.frequency.exponentialRampToValueAtTime(42, now + 0.15);
    thumpGain.gain.setValueAtTime(0.0001, now);
    thumpGain.gain.linearRampToValueAtTime(vol, now + 0.015);
    thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
    thumpOsc.connect(thumpGain);
    this.connectSfx(thumpGain, pan, occlusionHz);
    thumpOsc.start(now);
    thumpOsc.stop(now + 0.18);

    const creakOsc = this.ctx.createOscillator();
    const creakGain = this.ctx.createGain();
    creakOsc.type = 'sine';
    creakOsc.frequency.setValueAtTime(215 + Math.random() * 28, now + 0.01);
    creakOsc.frequency.exponentialRampToValueAtTime(125, now + 0.11);
    creakGain.gain.setValueAtTime(0.0001, now + 0.01);
    creakGain.gain.linearRampToValueAtTime(vol * 0.36, now + 0.024);
    creakGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    creakOsc.connect(creakGain);
    this.connectSfx(creakGain, pan);
    creakOsc.start(now + 0.01);
    creakOsc.stop(now + 0.13);
  }

  public playTrapSnap(
    pan = 0,
    distanceGain = 1,
    occlusionHz = 18000,
  ): void {
    if (!this.ctx || this.muted || distanceGain <= 0.01) return;

    if (
      this.playDecodedSlot('bear_trap', {
        gain: 0.68 * distanceGain,
        rate: computeTrapPitch('snap'),
        pan,
        filterHz: occlusionHz < 16000 ? occlusionHz : undefined,
      })
    ) {
      return;
    }

    const now = this.ctx.currentTime;
    for (const [offset, freq] of [
      [0, 780],
      [0.03, 320],
    ] as const) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now + offset);
      osc.frequency.exponentialRampToValueAtTime(95, now + offset + 0.14);
      gain.gain.setValueAtTime(0.18 * distanceGain, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.16);
      osc.connect(gain);
      this.connectSfx(gain, pan, occlusionHz);
      osc.start(now + offset);
      osc.stop(now + offset + 0.17);
    }
  }

  public playNeedleShoot(): void {
    if (!this.ctx || this.muted) return;

    if (
      this.playDecodedSlot('gun_shot', {
        gain: 0.58,
        rate: 0.96 + Math.random() * 0.08,
      })
    ) {
      return;
    }

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(980, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.12);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    osc.connect(gain);
    this.connectSfx(gain);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  public playNeedleReload(): void {
    if (!this.ctx || this.muted) return;

    if (
      this.playDecodedSlot('gun_reload', {
        gain: 0.48,
        rate: 0.98 + Math.random() * 0.04,
      })
    ) {
      return;
    }

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(940, now + 0.08);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc.connect(gain);
    this.connectSfx(gain);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  public playNeedleHit(
    pan = 0,
    distanceGain = 1,
    occlusionHz = 18000,
  ): void {
    if (!this.ctx || this.muted || distanceGain <= 0.01) return;
    const now = this.ctx.currentTime;
    for (const [offset, freq] of [
      [0, 260],
      [0.07, 130],
    ] as const) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + offset);
      osc.frequency.exponentialRampToValueAtTime(48, now + offset + 0.35);
      gain.gain.setValueAtTime(0.18 * distanceGain, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.38);
      osc.connect(gain);
      this.connectSfx(gain, pan, occlusionHz);
      osc.start(now + offset);
      osc.stop(now + offset + 0.4);
    }
  }

  public playNeedleMiss(
    pan = 0,
    distanceGain = 1,
    occlusionHz = 18000,
  ): void {
    if (!this.ctx || this.muted || distanceGain <= 0.01) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.08);
    gain.gain.setValueAtTime(0.09 * distanceGain, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    this.connectSfx(gain, pan, occlusionHz);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  public playGrannyHeatRecoil(pan = 0): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.linearRampToValueAtTime(115, now + 0.45);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    osc.connect(gain);
    this.connectSfx(gain, pan);
    osc.start(now);
    osc.stop(now + 0.5);
  }

  private playCustomOrFallback(
    customAudioUrl: string | undefined,
    fallbackSynth: () => void,
  ): void {
    if (this.muted) return;
    if (this.activeCustomAudio) {
      this.activeCustomAudio.pause();
      this.activeCustomAudio = null;
    }
    if (!customAudioUrl) {
      fallbackSynth();
      return;
    }
    try {
      const audio = new Audio(customAudioUrl);
      audio.volume = Math.max(0, Math.min(1, 0.85 * this.masterVolume));
      this.activeCustomAudio = audio;
      audio.addEventListener(
        'ended',
        () => {
          if (this.activeCustomAudio === audio) {
            this.activeCustomAudio = null;
          }
        },
        { once: true },
      );
      void audio.play().catch(() => {
        if (this.activeCustomAudio === audio) {
          this.activeCustomAudio = null;
        }
        fallbackSynth();
      });
    } catch {
      fallbackSynth();
    }
  }

  public playGrannyJumpscare(customAudioUrl?: string): void {
    if (
      this.playDecodedSlot('granny_jumpscare', {
        gain: 0.92,
        bus: 'jumpscare',
      })
    ) {
      return;
    }
    this.playCustomOrFallback(
      customAudioUrl ?? this.manifestUrls.get('granny_jumpscare'),
      () => {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        for (const freq of [195, 290, 415, 760]) {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(freq, now);
          osc.frequency.linearRampToValueAtTime(freq * 0.72, now + 0.85);
          gain.gain.setValueAtTime(0.11, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.92);
          osc.connect(gain);
          this.connectSfx(gain);
          osc.start(now);
          osc.stop(now + 0.95);
        }
      },
    );
  }

  public playKnifeWhoosh(
    pan = 0,
    distanceGain = 1,
    occlusionHz = 18000,
  ): void {
    if (!this.ctx || this.muted || distanceGain <= 0.01) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.12);
    gain.gain.setValueAtTime(0.06 * distanceGain, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    osc.connect(gain);
    this.connectSfx(gain, pan, occlusionHz);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  public playSnore(
    distanceFactor: number,
    pan = 0,
    occlusionHz = 18000,
  ): void {
    if (!this.ctx || this.muted || distanceFactor <= 0.03) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(92, now);
    osc.frequency.linearRampToValueAtTime(68, now + 0.45);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.055 * distanceFactor, now + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    osc.connect(gain);
    this.connectSfx(gain, pan, occlusionHz);
    osc.start(now);
    osc.stop(now + 0.5);
  }

  public playBambooSlap(customAudioUrl?: string): void {
    this.playCustomOrFallback(customAudioUrl, () => {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      const slap = this.ctx.createOscillator();
      const slapGain = this.ctx.createGain();
      slap.type = 'square';
      slap.frequency.setValueAtTime(920, now);
      slap.frequency.exponentialRampToValueAtTime(140, now + 0.09);
      slapGain.gain.setValueAtTime(0.24, now);
      slapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      slap.connect(slapGain);
      this.connectSfx(slapGain);
      slap.start(now);
      slap.stop(now + 0.12);

      const shout = this.ctx.createOscillator();
      const shoutGain = this.ctx.createGain();
      shout.type = 'sawtooth';
      shout.frequency.setValueAtTime(240, now + 0.04);
      shout.frequency.linearRampToValueAtTime(175, now + 0.36);
      shoutGain.gain.setValueAtTime(0.11, now + 0.04);
      shoutGain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      shout.connect(shoutGain);
      this.connectSfx(shoutGain);
      shout.start(now + 0.04);
      shout.stop(now + 0.4);
    });
  }

  public playCarIgnition(): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    for (const offset of [0, 0.22, 0.44]) {
      const crank = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      crank.type = 'sawtooth';
      crank.frequency.setValueAtTime(95, now + offset);
      crank.frequency.linearRampToValueAtTime(145, now + offset + 0.14);
      gain.gain.setValueAtTime(0.12, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.17);
      crank.connect(gain);
      this.connectSfx(gain);
      crank.start(now + offset);
      crank.stop(now + offset + 0.18);
    }
    const rumble = this.ctx.createOscillator();
    const rGain = this.ctx.createGain();
    rumble.type = 'triangle';
    rumble.frequency.setValueAtTime(64, now + 0.62);
    rumble.frequency.linearRampToValueAtTime(92, now + 2.5);
    rGain.gain.setValueAtTime(0.16, now + 0.62);
    rGain.gain.exponentialRampToValueAtTime(0.001, now + 3.2);
    rumble.connect(rGain);
    this.connectSfx(rGain);
    rumble.start(now + 0.62);
    rumble.stop(now + 3.25);
  }

  public playGarageDoorOpen(): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(58, now);
    osc.frequency.linearRampToValueAtTime(84, now + 1.2);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.3);
    osc.connect(gain);
    this.connectSfx(gain);
    osc.start(now);
    osc.stop(now + 1.35);
  }

  public playSinkSmash(pan = 0): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(68, now + 0.16);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(gain);
    this.connectSfx(gain, pan);
    osc.start(now);
    osc.stop(now + 0.19);
  }

  public playGrannyHurt(): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(560, now);
    osc.frequency.exponentialRampToValueAtTime(165, now + 0.55);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
    osc.connect(gain);
    this.connectSfx(gain);
    osc.start(now);
    osc.stop(now + 0.62);
  }

  public playEndingStinger(endingNum: 1 | 2, customAudioUrl?: string): void {
    this.playCustomOrFallback(customAudioUrl, () => {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      const notes =
        endingNum === 1
          ? [146.8, 174.6, 220, 293.6]
          : [130.8, 164.8, 196, 261.6];
      notes.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.12);
        gain.gain.setValueAtTime(0.08, now + idx * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.8);
        osc.connect(gain);
        this.connectSfx(gain);
        osc.start(now + idx * 0.12);
        osc.stop(now + 1.85);
      });
    });
  }

  public playItemThrow(): void {
    if (!this.ctx || this.muted) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const buffer = this.getNoiseBuffer();
    if (!buffer) return;

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.4;
    filter.frequency.setValueAtTime(420, now);
    filter.frequency.exponentialRampToValueAtTime(1450, now + 0.15);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.095, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

    noise.connect(filter);
    filter.connect(gain);
    this.connectSfx(gain);
    noise.start(now, Math.random() * 1.4, 0.17);
  }

  public playItemImpact(
    distanceFactor = 1,
    pan = 0,
    occlusionHz = 18000,
  ): void {
    if (!this.ctx || this.muted || distanceFactor <= 0.01) return;
    const now = this.ctx.currentTime;
    const scale = Math.max(0.08, Math.min(1, distanceFactor));

    const bodyOsc = this.ctx.createOscillator();
    const bodyGain = this.ctx.createGain();
    bodyOsc.type = 'triangle';
    bodyOsc.frequency.setValueAtTime(220, now);
    bodyOsc.frequency.exponentialRampToValueAtTime(76, now + 0.14);
    bodyGain.gain.setValueAtTime(0.0001, now);
    bodyGain.gain.linearRampToValueAtTime(0.18 * scale, now + 0.01);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    bodyOsc.connect(bodyGain);
    this.connectSfx(bodyGain, pan, occlusionHz);
    bodyOsc.start(now);
    bodyOsc.stop(now + 0.17);

    const clinkOsc = this.ctx.createOscillator();
    const clinkGain = this.ctx.createGain();
    clinkOsc.type = 'sine';
    clinkOsc.frequency.setValueAtTime(740, now + 0.015);
    clinkOsc.frequency.exponentialRampToValueAtTime(320, now + 0.11);
    clinkGain.gain.setValueAtTime(0.0001, now + 0.015);
    clinkGain.gain.linearRampToValueAtTime(0.09 * scale, now + 0.025);
    clinkGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    clinkOsc.connect(clinkGain);
    this.connectSfx(clinkGain, pan, occlusionHz);
    clinkOsc.start(now + 0.015);
    clinkOsc.stop(now + 0.13);
  }

  public playKeypadBeep(ok: boolean): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const tones = ok ? [580, 860] : [210, 145];
    tones.forEach((freq, idx) => {
      if (!this.ctx) return;
      const start = now + idx * 0.09;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = ok ? 'sine' : 'sawtooth';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(ok ? 0.09 : 0.075, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.11);
      osc.connect(gain);
      this.connectUi(gain);
      osc.start(start);
      osc.stop(start + 0.12);
    });
  }

  public playGrannyAlertGrunt(
    pan = 0,
    distanceGain = 1,
    occlusionHz = 18000,
  ): void {
    if (!this.ctx || this.muted || distanceGain <= 0.01) return;

    const laughPool = ['granny_laugh_1', 'granny_laugh_2'] as const;
    const idx = pickVariationIndex(laughPool.length, this.lastGrannyLaughIndex);
    this.lastGrannyLaughIndex = idx;
    const slot = laughPool[idx];
    const buffer = this.audioBank.get(slot);
    if (buffer) {
      const ctx = this.ctx;
      const now = ctx.currentTime;
      const spec = getAudioClipSpec(slot);
      const curve = computeGrannyLaughPitchCurve();

      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.playbackRate.setValueAtTime(curve.startRate, now);
      src.playbackRate.exponentialRampToValueAtTime(
        curve.midRate,
        now + curve.midTimeSec,
      );
      src.playbackRate.exponentialRampToValueAtTime(
        curve.endRate,
        now + curve.endTimeSec,
      );

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(Math.min(2800, occlusionHz), now);
      filter.frequency.exponentialRampToValueAtTime(
        Math.min(1250, Math.max(420, occlusionHz * 0.72)),
        now + curve.endTimeSec,
      );

      const gain = ctx.createGain();
      const peak = 0.66 * spec.gainBoost * distanceGain;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.04);
      gain.gain.setValueAtTime(peak, now + 2.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.25);

      src.connect(filter);
      filter.connect(gain);
      this.connectSfx(gain, pan);

      const offset = Math.min(
        Math.max(0, buffer.duration - 0.1),
        spec.trimStartSec,
      );
      src.start(now, offset);
      src.stop(now + 3.3);
      return;
    }

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(195, now);
    osc.frequency.exponentialRampToValueAtTime(132, now + 0.28);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(420, occlusionHz), now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11 * distanceGain, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
    osc.connect(filter);
    filter.connect(gain);
    this.connectSfx(gain, pan, occlusionHz);
    osc.start(now);
    osc.stop(now + 0.34);
  }
}
