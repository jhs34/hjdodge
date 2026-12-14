const MIN_FLICKER_MULTIPLIER = 0.68;

interface FlickerChannel {
  multiplier: number;
  cooldownSec: number;
  burstTimer: number;
  burstDuration: number;
  burstDepth: number;
  burstFreq: number;
  phaseOffset: number;
}

/**
 * Seizure-safe incandescent ceiling bulb micro-flicker controller.
 * Keeps turned-on bulbs steady most of the time and triggers occasional brief,
 * smooth dips in [0.68, 1.0] with zero per-frame allocations.
 */
export class RoomLightFlickerController {
  private readonly channels = new Map<string, FlickerChannel>();
  private readonly rng: () => number;

  constructor(rng: () => number = Math.random) {
    this.rng = rng;
  }

  private sampleInitialCooldown(): number {
    return 1.8 + this.rng() * 6.7;
  }

  private sampleNextCooldown(): number {
    return 4.5 + this.rng() * 7.0;
  }

  private createChannel(): FlickerChannel {
    return {
      multiplier: 1.0,
      cooldownSec: this.sampleInitialCooldown(),
      burstTimer: 0,
      burstDuration: 0,
      burstDepth: 0,
      burstFreq: 20,
      phaseOffset: 0,
    };
  }

  private startBurst(channel: FlickerChannel): void {
    channel.burstTimer = 0;
    channel.burstDuration = 0.18 + this.rng() * 0.24;
    channel.burstDepth = 0.14 + this.rng() * 0.18;
    channel.burstFreq = 18 + this.rng() * 12;
    channel.phaseOffset = this.rng() * Math.PI * 2;
  }

  public update(dt: number, activeIds: Iterable<string>): void {
    const clampedDt = Math.max(0, Math.min(0.1, Number.isFinite(dt) ? dt : 0));

    for (const id of activeIds) {
      let channel = this.channels.get(id);
      if (!channel) {
        channel = this.createChannel();
        this.channels.set(id, channel);
      }

      if (channel.burstDuration > 0) {
        channel.burstTimer += clampedDt;
        if (channel.burstTimer >= channel.burstDuration) {
          channel.burstDuration = 0;
          channel.burstTimer = 0;
          channel.multiplier = 1.0;
          channel.cooldownSec = this.sampleNextCooldown();
        } else {
          const env = Math.sin(
            (channel.burstTimer / channel.burstDuration) * Math.PI,
          );
          const wave =
            0.5 +
            0.5 *
              Math.sin(
                channel.burstTimer * channel.burstFreq + channel.phaseOffset,
              ) *
              Math.cos(channel.burstTimer * channel.burstFreq * 0.43);
          const dip = channel.burstDepth * env * (0.35 + 0.65 * wave);
          channel.multiplier = Math.max(
            MIN_FLICKER_MULTIPLIER,
            Math.min(1.0, 1.0 - dip),
          );
        }
      } else {
        channel.multiplier = 1.0;
        channel.cooldownSec -= clampedDt;
        if (channel.cooldownSec <= 0) {
          this.startBurst(channel);
        }
      }
    }
  }

  public getMultiplier(id: string): number {
    return this.channels.get(id)?.multiplier ?? 1.0;
  }

  public reset(id?: string): void {
    if (id !== undefined) {
      const channel = this.channels.get(id);
      if (channel) {
        channel.multiplier = 1.0;
        channel.burstTimer = 0;
        channel.burstDuration = 0;
        channel.cooldownSec = this.sampleInitialCooldown();
      }
      return;
    }

    for (const channel of this.channels.values()) {
      channel.multiplier = 1.0;
      channel.burstTimer = 0;
      channel.burstDuration = 0;
      channel.cooldownSec = this.sampleInitialCooldown();
    }
  }
}
