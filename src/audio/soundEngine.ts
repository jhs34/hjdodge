export type SurfaceType = 'wood' | 'tile' | 'concrete';

export interface SpatialAudioParams {
  gain: number;
  pan: number;
}

export function computeSpatialAudio(
  sourcePos: { x: number; y: number; z: number },
  listenerPos: { x: number; y: number; z: number },
  listenerYaw: number,
  maxDist: number,
): SpatialAudioParams {
  const dx = sourcePos.x - listenerPos.x;
  const dy = (sourcePos.y - listenerPos.y) * 1.45;
  const dz = sourcePos.z - listenerPos.z;
  const dist = Math.hypot(dx, dy, dz);
  if (dist >= maxDist || maxDist <= 0) {
    return { gain: 0, pan: 0 };
  }
  const gain = Math.max(0, Math.min(1, 1 - dist / maxDist));
  const flatDist = Math.hypot(dx, dz);
  if (flatDist < 0.08) {
    return { gain, pan: 0 };
  }
  // Camera rotated by listenerYaw around Y has right vector (+X rotated): (cos(yaw), 0, -sin(yaw))
  const rightX = Math.cos(listenerYaw);
  const rightZ = -Math.sin(listenerYaw);
  const dotRight = (dx * rightX + dz * rightZ) / flatDist;
  const pan = Math.max(-0.92, Math.min(0.92, dotRight));
  return { gain, pan };
}

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private ambienceGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;

  private noiseBuffer: AudioBuffer | null = null;
  private ambienceStarted = false;
  private heartbeatTimer = 0;

  private tvGain: GainNode | null = null;
  private tvPanner: StereoPannerNode | null = null;
  private tvActive = false;

  private muted = false;
  private masterVolume = 0.8;
  private paused = false;

  private grannyFootstepUrl: string | null = null;
  private grannyFootstepBuffer: AudioBuffer | null = null;
  private grannyFootstepLoading = false;
  private activeCustomAudio: HTMLAudioElement | null = null;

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
  }

  private setupMasterBus(): void {
    if (!this.ctx) return;
    const ctx = this.ctx;
    this.masterGain = ctx.createGain();
    this.sfxGain = ctx.createGain();
    this.ambienceGain = ctx.createGain();

    this.sfxGain.gain.value = 1.0;
    this.ambienceGain.gain.value = 0.85;
    this.masterGain.gain.value = this.muted || this.paused ? 0 : this.masterVolume;

    this.sfxGain.connect(this.masterGain);
    this.ambienceGain.connect(this.masterGain);

    if (typeof ctx.createDynamicsCompressor === 'function') {
      this.compressor = ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -12;
      this.compressor.knee.value = 16;
      this.compressor.ratio.value = 4;
      this.compressor.attack.value = 0.005;
      this.compressor.release.value = 0.14;
      this.masterGain.connect(this.compressor);
      this.compressor.connect(ctx.destination);
    } else {
      this.masterGain.connect(ctx.destination);
    }
  }

  private syncMasterGain(): void {
    const target = this.muted || this.paused ? 0 : this.masterVolume;
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.02);
    }
    if (this.activeCustomAudio) {
      this.activeCustomAudio.volume = Math.max(0, Math.min(1, target * 0.92));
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

  private connectSfx(node: AudioNode, pan = 0): void {
    if (!this.ctx) return;
    const target = this.sfxGain ?? this.ctx.destination;
    if (
      Math.abs(pan) > 0.02 &&
      typeof this.ctx.createStereoPanner === 'function'
    ) {
      const panner = this.ctx.createStereoPanner();
      panner.pan.value = Math.max(-0.95, Math.min(0.95, pan));
      node.connect(panner);
      panner.connect(target);
      return;
    }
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
    gain.gain.value = 0.055;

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
      ? Math.max(0.004, Math.min(0.034, 0.034 * distanceFactor))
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
    this.connectSfx(gain);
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
    this.connectSfx(gain);
    osc.start(now);
    osc.stop(now + 0.036);
  }

  public playFootstep(
    fast: boolean,
    surface: SurfaceType = 'wood',
  ): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const ctx = this.ctx;

    if (surface === 'tile') {
      // Porcelain/tile crisp tap
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime((fast ? 440 : 540) + Math.random() * 45, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.06);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(fast ? 0.14 : 0.048, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
      osc.connect(gain);
      this.connectSfx(gain);
      osc.start(now);
      osc.stop(now + 0.08);
    } else if (surface === 'concrete') {
      // Gritty basement step: filtered noise + low heel
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime((fast ? 150 : 195) + Math.random() * 18, now);
      osc.frequency.exponentialRampToValueAtTime(54, now + 0.08);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(fast ? 0.16 : 0.045, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain);
      this.connectSfx(gain);
      osc.start(now);
      osc.stop(now + 0.1);

      const buffer = this.getNoiseBuffer();
      if (buffer) {
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        const band = ctx.createBiquadFilter();
        band.type = 'bandpass';
        band.frequency.value = fast ? 1400 : 1050;
        band.Q.value = 1.8;
        const nGain = ctx.createGain();
        nGain.gain.setValueAtTime(0.001, now);
        nGain.gain.linearRampToValueAtTime(fast ? 0.055 : 0.02, now + 0.005);
        nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
        noise.connect(band);
        band.connect(nGain);
        this.connectSfx(nGain);
        noise.start(now, Math.random() * 1.4, 0.055);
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

  public playDoorCreak(opening: boolean, pan = 0): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(opening ? 145 : 210, now);
    osc.frequency.linearRampToValueAtTime(opening ? 260 : 120, now + 0.28);
    osc.frequency.linearRampToValueAtTime(opening ? 190 : 98, now + 0.45);

    filter.type = 'bandpass';
    filter.frequency.value = 420;
    filter.Q.value = 4;

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.07, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);

    osc.connect(filter);
    filter.connect(gain);
    this.connectSfx(gain, pan);
    osc.start(now);
    osc.stop(now + 0.5);
  }

  public playHide(entering: boolean): void {
    if (!this.ctx || this.muted) return;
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
    if (effective <= 0.08 || !this.ctx || this.paused || this.muted) {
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

  public playSwitchClick(on: boolean, distanceGain = 1, pan = 0): void {
    if (!this.ctx || this.muted) return;
    const vol = Math.max(0.015, Math.min(1, distanceGain)) * 0.13;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(on ? 920 : 620, now);
    osc.frequency.exponentialRampToValueAtTime(on ? 240 : 170, now + 0.06);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
    osc.connect(gain);
    this.connectSfx(gain, pan);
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
    this.connectSfx(gain);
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

  public playGrannyFootstep(distanceFactor: number, pan = 0): void {
    if (!this.ctx || this.muted || distanceFactor <= 0.02) return;
    const now = this.ctx.currentTime;
    const vol = Math.min(0.28, 0.25 * distanceFactor);

    if (this.grannyFootstepBuffer) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.grannyFootstepBuffer;
      const gain = this.ctx.createGain();
      gain.gain.value = Math.min(0.75, 0.7 * distanceFactor);
      src.connect(gain);
      this.connectSfx(gain, pan);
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
    this.connectSfx(thumpGain, pan);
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

  public playTrapSnap(pan = 0): void {
    if (!this.ctx || this.muted) return;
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
      gain.gain.setValueAtTime(0.18, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.16);
      osc.connect(gain);
      this.connectSfx(gain, pan);
      osc.start(now + offset);
      osc.stop(now + offset + 0.17);
    }
  }

  public playNeedleShoot(): void {
    if (!this.ctx || this.muted) return;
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

  public playNeedleHit(pan = 0): void {
    if (!this.ctx || this.muted) return;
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
      gain.gain.setValueAtTime(0.18, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.38);
      osc.connect(gain);
      this.connectSfx(gain, pan);
      osc.start(now + offset);
      osc.stop(now + offset + 0.4);
    }
  }

  public playNeedleMiss(pan = 0): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.08);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    this.connectSfx(gain, pan);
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
    this.playCustomOrFallback(customAudioUrl, () => {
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
    });
  }

  public playKnifeWhoosh(pan = 0): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.12);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    osc.connect(gain);
    this.connectSfx(gain, pan);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  public playSnore(distanceFactor: number, pan = 0): void {
    if (!this.ctx || this.muted || distanceFactor <= 0.05) return;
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
    this.connectSfx(gain, pan);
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

  public playItemImpact(distanceFactor = 1, pan = 0): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const scale = Math.max(0.25, Math.min(1, distanceFactor));

    const bodyOsc = this.ctx.createOscillator();
    const bodyGain = this.ctx.createGain();
    bodyOsc.type = 'triangle';
    bodyOsc.frequency.setValueAtTime(220, now);
    bodyOsc.frequency.exponentialRampToValueAtTime(76, now + 0.14);
    bodyGain.gain.setValueAtTime(0.0001, now);
    bodyGain.gain.linearRampToValueAtTime(0.18 * scale, now + 0.01);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    bodyOsc.connect(bodyGain);
    this.connectSfx(bodyGain, pan);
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
    this.connectSfx(clinkGain, pan);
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
      this.connectSfx(gain);
      osc.start(start);
      osc.stop(start + 0.12);
    });
  }

  public playGrannyAlertGrunt(pan = 0): void {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(195, now);
    osc.frequency.exponentialRampToValueAtTime(132, now + 0.28);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
    osc.connect(filter);
    filter.connect(gain);
    this.connectSfx(gain, pan);
    osc.start(now);
    osc.stop(now + 0.34);
  }
}
