import type {
  DoorDef,
  PlacedTrap,
  RampZone,
  RoomId,
  RoomLightId,
  Vec3,
  WallBox,
} from '../types/game';
import {
  hasLineOfSight,
  resolveCircleVsWalls,
  sampleFloorHeight,
  sampleFloorHeightDetailed,
} from '../world/collision';
import { FLOOR_1F_Y, getRoomAtPosition } from '../world/houseLayout';
import {
  findNavPath,
  findNearestNavNode,
  NAV_NODES,
  PATROL_NODE_IDS,
  type NavQueryOptions,
} from '../world/navGraph';

export type GrannyState =
  | 'DORMANT'
  | 'PATROL'
  | 'INVESTIGATE'
  | 'CHASE'
  | 'TRAPPED'
  | 'STUNNED'
  | 'RUSH_TO_BED'
  | 'SLEEPING';

export const GRANNY_SPAWN: Vec3 = {
  x: -2.0,
  y: FLOOR_1F_Y,
  z: -6.2,
};

export const GRANNY_BED_APPROACH: Vec3 = {
  x: -5.9,
  y: FLOOR_1F_Y,
  z: 8.6,
};

export const GRANNY_BED_SLEEP_POS: Vec3 = {
  x: -7.8,
  y: FLOOR_1F_Y,
  z: 8.6,
};

export const GRANNY_RADIUS = 0.36;
export const GRANNY_PATROL_SPEED = 1.9;
export const GRANNY_INVESTIGATE_SPEED = 2.55;
export const GRANNY_CHASE_SPEED = 3.15;
export const GRANNY_RUSH_BED_SPEED = 4.6;
export const GRANNY_SLEEP_SECONDS = 60;
export const GRANNY_GROGGY_SECONDS = 30;
export const GRANNY_GROGGY_PATROL_SPEED = 1.65;
export const GRANNY_GROGGY_INVESTIGATE_SPEED = 2.25;
export const GRANNY_GROGGY_CHASE_SPEED = 2.75;
export const GRANNY_TRAP_SECONDS = 10;
export const GRANNY_STUN_SECONDS = 30;
export const GRANNY_CHASE_PERSIST_SECONDS = 3.0;
export const GRANNY_WALK_STEP_STRIDE = 0.86;
export const GRANNY_RUN_STEP_STRIDE = 0.6;

export interface GrannyLightSwitchInfo {
  id: RoomLightId;
  room: RoomId;
  switchPos: Vec3;
  standPos: Vec3;
  lightPos: Vec3;
  isOn: boolean;
}

export interface GrannyUpdateContext {
  playerPos: Vec3;
  playerHidingSpotId: string | null;
  playerHidingPos: Vec3 | null;
  walls: readonly WallBox[];
  ramps: readonly RampZone[];
  doors: readonly DoorDef[];
  traps: PlacedTrap[];
  prisonBridgeLocked: boolean;
  litSwitches?: readonly GrannyLightSwitchInfo[];
}

export interface GrannyUpdateResult {
  caughtPlayer: boolean;
  stepped: boolean;
  steppedTrapId: string | null;
  arrivedAtBed: boolean;
  wokeFromSleep: boolean;
  nearDoorId: string | null;
  turnedOffSwitchId: RoomLightId | null;
  currentSpeed: number;
  justSpottedPlayer: boolean;
}

function appendExactTarget(
  path: Vec3[],
  exactTarget: Vec3,
  walls?: readonly WallBox[],
): Vec3[] {
  let safeTarget = exactTarget;
  if (walls) {
    const resolved = resolveCircleVsWalls(
      exactTarget.x,
      exactTarget.z,
      GRANNY_RADIUS + 0.06,
      exactTarget.y,
      walls,
    );
    safeTarget = { x: resolved.x, y: exactTarget.y, z: resolved.z };
  }
  const last = path[path.length - 1];
  if (
    !last ||
    Math.hypot(last.x - safeTarget.x, last.z - safeTarget.z) > 0.35 ||
    Math.abs(last.y - safeTarget.y) > 0.5
  ) {
    return [...path, { ...safeTarget }];
  }
  return path;
}

export class GrannyAI {
  public pos: Vec3 = { ...GRANNY_SPAWN };
  public yaw = 0;
  public state: GrannyState = 'DORMANT';

  public trapTimer = 0;
  public stunTimer = 0;
  public sleepTimer = 0;
  public groggyTimer = 0;
  public hasStuckNeedle = false;

  public sawPlayerHide = false;
  public spottedHideSpotId: string | null = null;
  public currentPath: Vec3[] = [];

  private patrolIndex = 0;
  private pathRecalcTimer = 0;
  private stepAccumulator = 0;
  private investigateHoldTimer = 0;
  private stuckTimer = 0;
  private forceNavTimer = 0;

  // Persistent tracking & local obstacle steering around low furniture
  private chaseGraceTimer = 0;
  private lastKnownPos: Vec3 | null = null;
  private searchSweepTimer = 0;
  private steerSide: 1 | -1 = 1;
  private progressAnchor: Vec3 = { ...GRANNY_SPAWN };
  private noProgressTimer = 0;
  private recoveryStage: 0 | 1 | 2 = 0;
  private localSteerTimer = 0;
  private localSteerTarget: Vec3 | null = null;
  private targetLightSwitchId: RoomLightId | null = null;
  private switchCooldowns = new Map<RoomLightId, number>();

  public resetForNewDay(startDormant = true): void {
    this.pos = { ...GRANNY_SPAWN };
    this.yaw = 0;
    this.state = startDormant ? 'DORMANT' : 'PATROL';
    this.trapTimer = 0;
    this.stunTimer = 0;
    this.sleepTimer = 0;
    this.groggyTimer = 0;
    this.hasStuckNeedle = false;
    this.sawPlayerHide = false;
    this.spottedHideSpotId = null;
    this.currentPath = [];
    this.pathRecalcTimer = 0;
    this.stepAccumulator = 0;
    this.investigateHoldTimer = 0;
    this.stuckTimer = 0;
    this.forceNavTimer = 0;
    this.chaseGraceTimer = 0;
    this.lastKnownPos = null;
    this.searchSweepTimer = 0;
    this.steerSide = 1;
    this.progressAnchor = { ...GRANNY_SPAWN };
    this.noProgressTimer = 0;
    this.recoveryStage = 0;
    this.localSteerTimer = 0;
    this.localSteerTarget = null;
    this.targetLightSwitchId = null;
    this.switchCooldowns.clear();
  }

  public wakeUp(targetPos: Vec3, options: NavQueryOptions = {}): void {
    if (this.state !== 'DORMANT') return;
    this.state = 'INVESTIGATE';
    this.investigateHoldTimer = 8.0;
    this.searchSweepTimer = 0;
    this.targetLightSwitchId = null;
    this.progressAnchor = { ...this.pos };
    this.noProgressTimer = 0;
    this.recoveryStage = 0;
    this.localSteerTimer = 0;
    this.localSteerTarget = null;
    this.currentPath = appendExactTarget(
      findNavPath(this.pos, targetPos, options),
      targetPos,
      options.walls,
    );
  }

  public triggerBlanketSleepRush(options: NavQueryOptions = {}): void {
    if (this.state === 'SLEEPING') return;
    this.state = 'RUSH_TO_BED';
    this.trapTimer = 0;
    this.stunTimer = 0;
    this.sleepTimer = 0;
    this.sawPlayerHide = false;
    this.spottedHideSpotId = null;
    this.chaseGraceTimer = 0;
    this.lastKnownPos = null;
    this.searchSweepTimer = 0;
    this.targetLightSwitchId = null;
    this.localSteerTimer = 0;
    this.localSteerTarget = null;
    this.forceNavTimer = 0;
    this.stuckTimer = 0;
    this.progressAnchor = { ...this.pos };
    this.noProgressTimer = 0;
    this.recoveryStage = 0;
    this.currentPath = appendExactTarget(
      findNavPath(this.pos, GRANNY_BED_APPROACH, options),
      GRANNY_BED_APPROACH,
      options.walls,
    );
  }

  public hearNoise(
    noisePos: Vec3,
    hearingRadius: number,
    options: NavQueryOptions = {},
  ): boolean {
    if (
      this.state === 'DORMANT' ||
      this.state === 'TRAPPED' ||
      this.state === 'STUNNED' ||
      this.state === 'RUSH_TO_BED' ||
      this.state === 'SLEEPING'
    ) {
      return false;
    }

    const dist = Math.hypot(
      noisePos.x - this.pos.x,
      (noisePos.y - this.pos.y) * 1.35,
      noisePos.z - this.pos.z,
    );
    if (dist > hearingRadius) return false;

    if (this.state === 'CHASE') {
      // Refresh memory & chase lock when player makes sound while briefly out of sight
      if (this.chaseGraceTimer < GRANNY_CHASE_PERSIST_SECONDS - 0.1) {
        this.lastKnownPos = { ...noisePos };
        this.chaseGraceTimer = Math.max(this.chaseGraceTimer, 2.5);
      }
      return true;
    }

    const prevTail =
      this.currentPath.length > 0
        ? this.currentPath[this.currentPath.length - 1]
        : null;
    const sameInvestTarget =
      this.state === 'INVESTIGATE' &&
      prevTail !== null &&
      Math.hypot(
        prevTail.x - noisePos.x,
        (prevTail.y - noisePos.y) * 1.35,
        prevTail.z - noisePos.z,
      ) < 1.0;

    this.state = 'INVESTIGATE';
    this.investigateHoldTimer = 7.5;
    this.searchSweepTimer = 0;
    this.targetLightSwitchId = null;
    this.lastKnownPos = { ...noisePos };
    if (!sameInvestTarget) {
      this.progressAnchor = { ...this.pos };
      this.noProgressTimer = 0;
      this.recoveryStage = 0;
      this.localSteerTimer = 0;
      this.localSteerTarget = null;
      this.currentPath = appendExactTarget(
        findNavPath(this.pos, noisePos, options),
        noisePos,
        options.walls,
      );
    }
    return true;
  }

  public applyNeedleHit(): boolean {
    if (
      this.state === 'DORMANT' ||
      this.state === 'RUSH_TO_BED' ||
      this.state === 'SLEEPING'
    ) {
      return false;
    }
    this.state = 'STUNNED';
    this.stunTimer = GRANNY_STUN_SECONDS;
    this.trapTimer = 0;
    this.hasStuckNeedle = true;
    this.sawPlayerHide = false;
    this.spottedHideSpotId = null;
    this.currentPath = [];
    this.chaseGraceTimer = 0;
    this.lastKnownPos = null;
    this.searchSweepTimer = 0;
    this.localSteerTimer = 0;
    this.localSteerTarget = null;
    this.noProgressTimer = 0;
    this.recoveryStage = 0;
    this.targetLightSwitchId = null;
    return true;
  }

  public recoverNeedle(): boolean {
    if (this.state !== 'TRAPPED' || !this.hasStuckNeedle) {
      return false;
    }
    this.hasStuckNeedle = false;
    return true;
  }

  public canSeePosition(
    targetPos: Vec3,
    walls: readonly WallBox[],
  ): boolean {
    if (Math.abs(targetPos.y - this.pos.y) > 2.2) return false;
    const dx = targetPos.x - this.pos.x;
    const dz = targetPos.z - this.pos.z;
    const dist = Math.hypot(dx, dz);
    if (dist > 17.5) return false;

    if (dist > 3.0) {
      const fwdX = Math.sin(this.yaw);
      const fwdZ = Math.cos(this.yaw);
      const dot = (dx * fwdX + dz * fwdZ) / dist;
      if (dot < 0.05) return false;
    }

    // Only structural walls, closed doors, and full-height blockers (>=1.95m, e.g. lockers & pillars) block LOS;
    // low/waist furniture (sofas, tables, counters, beds, CRT TV) remain see-through for Granny!
    const losOccluders = walls.filter(
      (w) => !w.id?.startsWith('furniture_') || w.maxY - w.minY >= 1.95,
    );
    return hasLineOfSight(
      { x: this.pos.x, y: this.pos.y + 1.52, z: this.pos.z },
      { x: targetPos.x, y: targetPos.y + 1.45, z: targetPos.z },
      losOccluders,
    );
  }

  public notifyPlayerEnteredHide(
    spotId: string,
    playerPos: Vec3,
    walls: readonly WallBox[],
  ): boolean {
    if (
      this.state === 'DORMANT' ||
      this.state === 'STUNNED' ||
      this.state === 'TRAPPED' ||
      this.state === 'RUSH_TO_BED' ||
      this.state === 'SLEEPING'
    ) {
      this.sawPlayerHide = false;
      this.spottedHideSpotId = null;
      return false;
    }

    const dy = Math.abs(playerPos.y - this.pos.y);
    const dx = playerPos.x - this.pos.x;
    const dz = playerPos.z - this.pos.z;
    const dist = Math.hypot(dx, dz);

    let spotted = false;
    if (dy <= 2.0 && dist <= 11.0) {
      const fwdX = Math.sin(this.yaw);
      const fwdZ = Math.cos(this.yaw);
      const facingPlayer =
        dist <= 2.4 ||
        (dist > 0.001 && (dx * fwdX + dz * fwdZ) / dist >= 0.38);
      if (facingPlayer) {
        const losOccluders = walls.filter(
          (w) => !w.id?.startsWith('furniture_') || w.maxY - w.minY >= 1.95,
        );
        spotted = hasLineOfSight(
          { x: this.pos.x, y: this.pos.y + 1.52, z: this.pos.z },
          { x: playerPos.x, y: playerPos.y + 1.35, z: playerPos.z },
          losOccluders,
        );
      }
    }

    if (spotted) {
      this.sawPlayerHide = true;
      this.spottedHideSpotId = spotId;
      this.state = 'CHASE';
      this.chaseGraceTimer = GRANNY_CHASE_PERSIST_SECONDS;
      this.targetLightSwitchId = null;
      return true;
    }

    this.sawPlayerHide = false;
    this.spottedHideSpotId = null;
    if (this.state === 'CHASE') {
      this.chaseGraceTimer = 0;
      this.targetLightSwitchId = null;
      if (this.lastKnownPos) {
        this.state = 'INVESTIGATE';
        this.investigateHoldTimer = 4.5;
        this.searchSweepTimer = 0;
        this.currentPath = appendExactTarget(
          findNavPath(this.pos, this.lastKnownPos, { walls }),
          this.lastKnownPos,
          walls,
        );
      } else {
        this.state = 'PATROL';
        this.currentPath = [];
      }
    }
    return false;
  }

  public notifyPlayerExitedHide(): void {
    this.sawPlayerHide = false;
    this.spottedHideSpotId = null;
  }

  private pickNextPatrolPath(options: NavQueryOptions): void {
    const targetId = PATROL_NODE_IDS[this.patrolIndex % PATROL_NODE_IDS.length];
    this.patrolIndex = (this.patrolIndex + 1) % PATROL_NODE_IDS.length;
    const node = NAV_NODES.get(targetId);
    if (!node) return;
    this.currentPath = findNavPath(
      this.pos,
      { x: node.x, y: node.y, z: node.z },
      options,
    );
  }

  private findLocalSteeredTarget(
    chaseTarget: Vec3,
    walls: readonly WallBox[],
  ): Vec3 | null {
    const baseAngle = Math.atan2(
      chaseTarget.x - this.pos.x,
      chaseTarget.z - this.pos.z,
    );
    const s = this.steerSide;
    const candidateAngles = [
      s * 38,
      s * 68,
      -s * 38,
      -s * 68,
      s * 100,
      -s * 100,
    ];
    const probeDist = 0.85;

    for (const deg of candidateAngles) {
      const ang = baseAngle + (deg * Math.PI) / 180;
      const probeX = this.pos.x + Math.sin(ang) * probeDist;
      const probeZ = this.pos.z + Math.cos(ang) * probeDist;
      const res = resolveCircleVsWalls(
        probeX,
        probeZ,
        GRANNY_RADIUS,
        this.pos.y,
        walls,
      );
      const moved = Math.hypot(res.x - this.pos.x, res.z - this.pos.z);
      if (moved >= probeDist * 0.72) {
        this.steerSide = deg >= 0 ? 1 : -1;
        return { x: res.x, y: chaseTarget.y, z: res.z };
      }
    }

    return null;
  }

  private pickDiscoverableLitSwitch(
    ctx: GrannyUpdateContext,
    navOptions: NavQueryOptions,
  ): { sw: GrannyLightSwitchInfo; path: Vec3[] } | null {
    if (!ctx.litSwitches || ctx.litSwitches.length === 0) return null;
    const grannyRoom = getRoomAtPosition(this.pos);
    const grannyEye: Vec3 = {
      x: this.pos.x,
      y: this.pos.y + 1.52,
      z: this.pos.z,
    };
    const losOccluders = ctx.walls.filter(
      (w) => !w.id?.startsWith('furniture_') || w.maxY - w.minY >= 1.95,
    );

    let best: { sw: GrannyLightSwitchInfo; path: Vec3[]; dist: number } | null =
      null;

    for (const sw of ctx.litSwitches) {
      if (!sw.isOn) continue;
      if (this.switchCooldowns.has(sw.id)) continue;
      if (Math.abs(sw.standPos.y - this.pos.y) > 1.5) continue;
      if (!ctx.prisonBridgeLocked && sw.room === 'prison') continue;

      const distXZ = Math.hypot(
        sw.standPos.x - this.pos.x,
        sw.standPos.z - this.pos.z,
      );
      const sameRoom = grannyRoom === sw.room;
      let discovered = sameRoom;
      if (!discovered && distXZ <= 9.5) {
        const switchProbe: Vec3 = {
          x: sw.switchPos.x * 0.75 + sw.standPos.x * 0.25,
          y: sw.switchPos.y,
          z: sw.switchPos.z * 0.75 + sw.standPos.z * 0.25,
        };
        const lightProbe: Vec3 = {
          x: sw.lightPos.x,
          y: Math.min(sw.lightPos.y - 0.15, sw.standPos.y + 2.1),
          z: sw.lightPos.z,
        };
        discovered =
          hasLineOfSight(grannyEye, switchProbe, losOccluders) ||
          hasLineOfSight(grannyEye, lightProbe, losOccluders);
      }

      if (!discovered) continue;
      if (best && distXZ >= best.dist) continue;

      const path = appendExactTarget(
        findNavPath(this.pos, sw.standPos, navOptions),
        sw.standPos,
      );
      if (path.length === 0) continue;
      best = { sw, path, dist: distXZ };
    }

    return best ? { sw: best.sw, path: best.path } : null;
  }

  public update(dt: number, ctx: GrannyUpdateContext): GrannyUpdateResult {
    const prevState = this.state;
    const result: GrannyUpdateResult = {
      caughtPlayer: false,
      stepped: false,
      steppedTrapId: null,
      arrivedAtBed: false,
      wokeFromSleep: false,
      nearDoorId: null,
      turnedOffSwitchId: null,
      currentSpeed: 0,
      justSpottedPlayer: false,
    };

    if (this.state === 'DORMANT') {
      return result;
    }

    for (const [id, rem] of this.switchCooldowns) {
      if (rem - dt <= 0) {
        this.switchCooldowns.delete(id);
      } else {
        this.switchCooldowns.set(id, rem - dt);
      }
    }

    if (this.forceNavTimer > 0) {
      this.forceNavTimer = Math.max(0, this.forceNavTimer - dt);
    }

    if (
      this.groggyTimer > 0 &&
      this.state !== 'SLEEPING' &&
      this.state !== 'RUSH_TO_BED'
    ) {
      this.groggyTimer = Math.max(0, this.groggyTimer - dt);
    }

    if (this.state === 'SLEEPING') {
      this.pos = { ...GRANNY_BED_SLEEP_POS };
      this.yaw = Math.PI;
      this.sleepTimer = Math.max(0, this.sleepTimer - dt);
      if (this.sleepTimer <= 0) {
        this.pos = { ...GRANNY_BED_APPROACH };
        this.state = 'PATROL';
        this.groggyTimer = GRANNY_GROGGY_SECONDS;
        this.currentPath = [];
        this.progressAnchor = { ...this.pos };
        this.noProgressTimer = 0;
        this.recoveryStage = 0;
        result.wokeFromSleep = true;
      }
      return result;
    }

    if (this.state === 'STUNNED') {
      this.stunTimer = Math.max(0, this.stunTimer - dt);
      if (this.stunTimer <= 0) {
        this.state = 'PATROL';
        this.currentPath = [];
      }
      return result;
    }

    if (this.state === 'TRAPPED') {
      this.trapTimer = Math.max(0, this.trapTimer - dt);
      if (this.trapTimer <= 0) {
        this.state = 'PATROL';
        this.currentPath = [];
      }
      return result;
    }

    const navOptions: NavQueryOptions = {
      allowPrisonBridge: ctx.prisonBridgeLocked,
      walls: ctx.walls,
    };

    const playerHidden = ctx.playerHidingSpotId !== null;
    const isRushingToBed = this.state === 'RUSH_TO_BED';

    // Check bear traps placed by player (ignored during RUSH_TO_BED)
    if (!isRushingToBed) {
      for (const trap of ctx.traps) {
        if (trap.triggered) continue;
        const dist = Math.hypot(trap.x - this.pos.x, trap.z - this.pos.z);
        if (dist < 0.76 && Math.abs(trap.y - this.pos.y) < 0.9) {
          trap.triggered = true;
          this.state = 'TRAPPED';
          this.trapTimer = GRANNY_TRAP_SECONDS;
          this.currentPath = [];
          this.chaseGraceTimer = 0;
          this.targetLightSwitchId = null;
          result.steppedTrapId = trap.id;
          return result;
        }
      }
    }

    if (isRushingToBed) {
      const bedApproachDist = Math.hypot(
        GRANNY_BED_APPROACH.x - this.pos.x,
        GRANNY_BED_APPROACH.z - this.pos.z,
      );
      if (
        bedApproachDist <= 0.65 &&
        Math.abs(this.pos.y - GRANNY_BED_APPROACH.y) < 0.85
      ) {
        this.pos = { ...GRANNY_BED_SLEEP_POS };
        this.yaw = Math.PI;
        this.state = 'SLEEPING';
        this.sleepTimer = GRANNY_SLEEP_SECONDS;
        this.currentPath = [];
        this.chaseGraceTimer = 0;
        this.lastKnownPos = null;
        this.targetLightSwitchId = null;
        this.localSteerTimer = 0;
        this.localSteerTarget = null;
        this.noProgressTimer = 0;
        this.recoveryStage = 0;
        result.arrivedAtBed = true;
        return result;
      }

      const canDirectRush =
        Math.abs(GRANNY_BED_APPROACH.y - this.pos.y) < 1.3 &&
        this.forceNavTimer <= 0 &&
        hasLineOfSight(
          { x: this.pos.x, y: this.pos.y + 0.55, z: this.pos.z },
          {
            x: GRANNY_BED_APPROACH.x,
            y: GRANNY_BED_APPROACH.y + 0.55,
            z: GRANNY_BED_APPROACH.z,
          },
          ctx.walls,
        );
      let rushGoal: Vec3;
      if (canDirectRush) {
        rushGoal = GRANNY_BED_APPROACH;
        this.currentPath = [];
      } else {
        this.pathRecalcTimer -= dt;
        if (this.pathRecalcTimer <= 0 || this.currentPath.length === 0) {
          this.pathRecalcTimer = 0.6;
          this.currentPath = appendExactTarget(
            findNavPath(this.pos, GRANNY_BED_APPROACH, navOptions),
            GRANNY_BED_APPROACH,
            ctx.walls,
          );
        }
        rushGoal = this.currentPath[0] ?? GRANNY_BED_APPROACH;
      }
      const rushSpeed = GRANNY_RUSH_BED_SPEED;
      result.currentSpeed = rushSpeed;

      const currentRamp = sampleFloorHeightDetailed(
        this.pos.x,
        this.pos.z,
        this.pos.y,
        ctx.ramps,
      );
      const onStairs = currentRamp.rampId !== null;
      if (onStairs) {
        this.localSteerTimer = 0;
        this.localSteerTarget = null;
      } else if (this.localSteerTimer > 0 && this.localSteerTarget) {
        this.localSteerTimer = Math.max(0, this.localSteerTimer - dt);
        if (
          Math.hypot(
            this.localSteerTarget.x - this.pos.x,
            this.localSteerTarget.z - this.pos.z,
          ) < 0.25 ||
          this.localSteerTimer <= 0
        ) {
          this.localSteerTimer = 0;
          this.localSteerTarget = null;
        }
      }

      const activeGoal =
        !onStairs && this.localSteerTimer > 0 && this.localSteerTarget
          ? this.localSteerTarget
          : rushGoal;
      const dx = activeGoal.x - this.pos.x;
      const dy = activeGoal.y - this.pos.y;
      const dz = activeGoal.z - this.pos.z;
      const distXZ = Math.hypot(dx, dz);

      if (distXZ > 0.02) {
        const targetYaw = Math.atan2(dx, dz);
        let diff = targetYaw - this.yaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        this.yaw += diff * Math.min(1, dt * 10.5);
      }

      const stepDist = Math.min(distXZ, rushSpeed * dt);
      if (distXZ > 0.001) {
        const rawNextX = this.pos.x + (dx / distXZ) * stepDist;
        const rawNextZ = this.pos.z + (dz / distXZ) * stepDist;
        const nextY =
          Math.abs(dy) > 0.01 && distXZ > 0.01
            ? this.pos.y + (dy / distXZ) * stepDist
            : this.pos.y;
        const resolved = resolveCircleVsWalls(
          rawNextX,
          rawNextZ,
          GRANNY_RADIUS,
          nextY,
          ctx.walls,
        );
        const actualMove = Math.hypot(
          resolved.x - this.pos.x,
          resolved.z - this.pos.z,
        );
        this.pos.x = resolved.x;
        this.pos.z = resolved.z;
        const rampY = sampleFloorHeight(
          this.pos.x,
          this.pos.z,
          nextY,
          ctx.ramps,
        );
        this.pos.y = Math.abs(rampY - nextY) < 0.8 ? rampY : nextY;

        this.stepAccumulator += actualMove;
        if (this.stepAccumulator >= GRANNY_RUN_STEP_STRIDE) {
          this.stepAccumulator -= GRANNY_RUN_STEP_STRIDE;
          result.stepped = true;
        }

        if (stepDist > 0.01 && actualMove < stepDist * 0.45) {
          this.stuckTimer += dt;
          if (!onStairs && this.localSteerTimer <= 0) {
            const steered = this.findLocalSteeredTarget(rushGoal, ctx.walls);
            if (steered) {
              this.localSteerTarget = steered;
              this.localSteerTimer = 0.35;
            }
          }
          if (this.stuckTimer >= 0.22) {
            this.stuckTimer = 0;
            this.currentPath = appendExactTarget(
              findNavPath(this.pos, GRANNY_BED_APPROACH, navOptions),
              GRANNY_BED_APPROACH,
              ctx.walls,
            );
          }
        } else {
          this.stuckTimer = 0;
        }

        const netDist = Math.hypot(
          this.pos.x - this.progressAnchor.x,
          this.pos.z - this.progressAnchor.z,
        );
        const netDy = Math.abs(this.pos.y - this.progressAnchor.y);
        if (netDist >= 0.45 || netDy >= 0.35) {
          this.progressAnchor = { ...this.pos };
          this.noProgressTimer = 0;
          this.recoveryStage = 0;
        } else {
          this.noProgressTimer += dt;
          if (this.noProgressTimer >= 0.65 && this.recoveryStage === 0) {
            this.recoveryStage = 1;
            this.steerSide = this.steerSide === 1 ? -1 : 1;
            this.localSteerTimer = 0;
            this.localSteerTarget = null;
            this.currentPath = appendExactTarget(
              findNavPath(this.pos, GRANNY_BED_APPROACH, navOptions),
              GRANNY_BED_APPROACH,
              ctx.walls,
            );
          } else if (this.noProgressTimer >= 1.4 && this.recoveryStage === 1) {
            this.recoveryStage = 2;
            const safeNode = findNearestNavNode(this.pos, navOptions);
            this.currentPath = [
              { x: safeNode.x, y: safeNode.y, z: safeNode.z },
              ...this.currentPath,
            ];
          } else if (this.noProgressTimer >= 2.2) {
            const safeNode = findNearestNavNode(this.pos, navOptions);
            this.pos = { x: safeNode.x, y: safeNode.y, z: safeNode.z };
            this.progressAnchor = { ...this.pos };
            this.noProgressTimer = 0;
            this.recoveryStage = 0;
            this.stuckTimer = 0;
            this.localSteerTimer = 0;
            this.localSteerTarget = null;
            this.currentPath = appendExactTarget(
              findNavPath(this.pos, GRANNY_BED_APPROACH, navOptions),
              GRANNY_BED_APPROACH,
              ctx.walls,
            );
          }
        }
      }

      if (
        this.currentPath.length > 0 &&
        Math.hypot(
          this.currentPath[0].x - this.pos.x,
          this.currentPath[0].z - this.pos.z,
        ) < 0.5 &&
        Math.abs(this.currentPath[0].y - this.pos.y) < 0.9
      ) {
        this.currentPath.shift();
        this.localSteerTimer = 0;
        this.localSteerTarget = null;
      }

      // Open closed doors along her sprint path
      const rFwdX = Math.sin(this.yaw);
      const rFwdZ = Math.cos(this.yaw);
      for (const door of ctx.doors) {
        if (door.isOpen) continue;
        if (Math.abs(door.hingePos.y - this.pos.y) > 1.5) continue;
        const doorCenterX =
          door.axis === 'x' ? door.hingePos.x + door.width / 2 : door.hingePos.x;
        const doorCenterZ =
          door.axis === 'z' ? door.hingePos.z + door.width / 2 : door.hingePos.z;
        const toDoorX = doorCenterX - this.pos.x;
        const toDoorZ = doorCenterZ - this.pos.z;
        const d = Math.hypot(toDoorX, toDoorZ);
        if (d < 1.85) {
          const dot = d > 0.001 ? (toDoorX * rFwdX + toDoorZ * rFwdZ) / d : 1;
          if (d < 0.75 || dot > 0.15) {
            result.nearDoorId = door.id;
            break;
          }
        }
      }

      // Still kills unprotected player on contact while sprinting to bed
      if (!playerHidden) {
        const catchDist = Math.hypot(
          ctx.playerPos.x - this.pos.x,
          ctx.playerPos.z - this.pos.z,
        );
        if (
          catchDist < 1.05 &&
          Math.abs(ctx.playerPos.y - this.pos.y) < 1.35 &&
          hasLineOfSight(
            { x: this.pos.x, y: this.pos.y + 1.1, z: this.pos.z },
            { x: ctx.playerPos.x, y: ctx.playerPos.y + 1.1, z: ctx.playerPos.z },
            ctx.walls,
          )
        ) {
          result.caughtPlayer = true;
        }
      }

      return result;
    }

    const canSee =
      !playerHidden && this.canSeePosition(ctx.playerPos, ctx.walls);

    if (canSee) {
      this.state = 'CHASE';
      this.chaseGraceTimer = GRANNY_CHASE_PERSIST_SECONDS;
      this.lastKnownPos = { ...ctx.playerPos };
      this.searchSweepTimer = 0;
      this.targetLightSwitchId = null;
    } else if (playerHidden && this.sawPlayerHide) {
      this.state = 'CHASE';
      this.chaseGraceTimer = GRANNY_CHASE_PERSIST_SECONDS;
      this.targetLightSwitchId = null;
      if (ctx.playerHidingPos) {
        this.lastKnownPos = { ...ctx.playerHidingPos };
      }
    } else if (playerHidden && !this.sawPlayerHide) {
      if (this.state === 'CHASE') {
        this.chaseGraceTimer = 0;
        this.state = 'PATROL';
        this.currentPath = [];
      }
    } else if (this.state === 'CHASE') {
      // Persistent 3s chase lock so weaving behind doors/pillars doesn't immediately drop aggro
      this.chaseGraceTimer -= dt;
      if (this.chaseGraceTimer <= 0) {
        const investTarget = this.lastKnownPos ?? ctx.playerPos;
        this.state = 'INVESTIGATE';
        this.investigateHoldTimer = 6.5;
        this.searchSweepTimer = 0;
        this.targetLightSwitchId = null;
        this.currentPath = appendExactTarget(
          findNavPath(this.pos, investTarget, navOptions),
          investTarget,
          ctx.walls,
        );
      }
    }

    if (this.state === 'INVESTIGATE') {
      this.investigateHoldTimer -= dt;
      if (this.searchSweepTimer > 0) {
        this.searchSweepTimer -= dt;
        this.yaw += Math.sin(this.searchSweepTimer * 3.8) * 1.9 * dt;
        if (this.searchSweepTimer <= 0) {
          this.state = 'PATROL';
        }
      }
    }

    const isGroggy = this.groggyTimer > 0;
    const speed =
      this.state === 'CHASE'
        ? isGroggy
          ? GRANNY_GROGGY_CHASE_SPEED
          : GRANNY_CHASE_SPEED
        : this.state === 'INVESTIGATE'
          ? isGroggy
            ? GRANNY_GROGGY_INVESTIGATE_SPEED
            : GRANNY_INVESTIGATE_SPEED
          : isGroggy
            ? GRANNY_GROGGY_PATROL_SPEED
            : GRANNY_PATROL_SPEED;
    result.currentSpeed = speed;

    let moveTarget: Vec3 | null = null;
    const chaseTarget =
      playerHidden && this.sawPlayerHide && ctx.playerHidingPos
        ? ctx.playerHidingPos
        : canSee
          ? ctx.playerPos
          : this.lastKnownPos ?? ctx.playerPos;

    if (this.state === 'CHASE') {
      const grannyRamp = sampleFloorHeightDetailed(
        this.pos.x,
        this.pos.z,
        this.pos.y,
        ctx.ramps,
      );
      const onStairs = grannyRamp.rampId !== null;
      const sameFloor = Math.abs(chaseTarget.y - this.pos.y) < 1.3;
      const lowFrom = { x: this.pos.x, y: this.pos.y + 0.55, z: this.pos.z };
      const lowTo = { x: chaseTarget.x, y: chaseTarget.y + 0.55, z: chaseTarget.z };
      const noObstacleBlock = hasLineOfSight(lowFrom, lowTo, ctx.walls);
      const structuralWalls = ctx.walls.filter(
        (w) => !w.id?.startsWith('furniture_'),
      );
      const structuralLowClear = hasLineOfSight(lowFrom, lowTo, structuralWalls);
      const targetOnSameRamp =
        sampleFloorHeightDetailed(
          chaseTarget.x,
          chaseTarget.z,
          chaseTarget.y,
          ctx.ramps,
        ).rampId === grannyRamp.rampId;
      const canDirectMove =
        sameFloor &&
        noObstacleBlock &&
        this.forceNavTimer <= 0 &&
        (!onStairs ||
          Math.abs(chaseTarget.y - this.pos.y) < 0.85 ||
          targetOnSameRamp);

      if (canDirectMove) {
        moveTarget = chaseTarget;
        this.currentPath = [];
      } else if (
        !onStairs &&
        sameFloor &&
        canSee &&
        structuralLowClear &&
        this.forceNavTimer <= 0
      ) {
        // Low obstacle (sofa/table/bed) is between Granny and visible player -> steer cleanly around it
        const steered = this.findLocalSteeredTarget(chaseTarget, ctx.walls);
        if (steered) {
          moveTarget = steered;
          this.currentPath = [];
        } else {
          this.pathRecalcTimer -= dt;
          if (this.pathRecalcTimer <= 0 || this.currentPath.length === 0) {
            this.pathRecalcTimer = 0.5;
            this.currentPath = appendExactTarget(
              findNavPath(this.pos, chaseTarget, navOptions),
              chaseTarget,
              ctx.walls,
            );
          }
          moveTarget = this.currentPath[0] ?? chaseTarget;
        }
      } else {
        this.pathRecalcTimer -= dt;
        if (this.pathRecalcTimer <= 0 || this.currentPath.length === 0) {
          this.pathRecalcTimer = 0.5;
          this.currentPath = appendExactTarget(
            findNavPath(this.pos, chaseTarget, navOptions),
            chaseTarget,
            ctx.walls,
          );
        }
        moveTarget = this.currentPath[0] ?? chaseTarget;
      }
    } else if (this.state === 'INVESTIGATE') {
      if (this.currentPath.length === 0) {
        if (this.searchSweepTimer <= 0 && this.investigateHoldTimer > 0) {
          this.searchSweepTimer = 2.0;
        } else if (this.investigateHoldTimer <= 0) {
          this.state = 'PATROL';
        }
      } else {
        moveTarget = this.currentPath[0] ?? null;
      }
    } else {
      // PATROL: scan naturally along roaming route for lit room switches
      if (!this.targetLightSwitchId && ctx.litSwitches) {
        const discovered = this.pickDiscoverableLitSwitch(ctx, navOptions);
        if (discovered) {
          this.targetLightSwitchId = discovered.sw.id;
          this.currentPath = discovered.path;
        }
      }

      if (this.targetLightSwitchId) {
        const targetSw = ctx.litSwitches?.find(
          (sw) => sw.id === this.targetLightSwitchId,
        );
        const stillValid =
          targetSw !== undefined &&
          targetSw.isOn &&
          Math.abs(targetSw.standPos.y - this.pos.y) < 1.5 &&
          !(!ctx.prisonBridgeLocked && targetSw.room === 'prison');

        if (!stillValid) {
          this.targetLightSwitchId = null;
          this.currentPath = [];
        } else {
          const distToSwitch = Math.hypot(
            targetSw.standPos.x - this.pos.x,
            targetSw.standPos.z - this.pos.z,
          );
          if (
            distToSwitch <= 1.25 &&
            Math.abs(targetSw.standPos.y - this.pos.y) < 1.2
          ) {
            result.turnedOffSwitchId = targetSw.id;
            this.switchCooldowns.set(targetSw.id, 4.0);
            this.targetLightSwitchId = null;
            this.currentPath = [];
          } else if (this.currentPath.length === 0) {
            this.currentPath = appendExactTarget(
              findNavPath(this.pos, targetSw.standPos, navOptions),
              targetSw.standPos,
              ctx.walls,
            );
          }
        }
      }

      if (this.currentPath.length === 0) {
        this.pickNextPatrolPath(navOptions);
      }
      moveTarget = this.currentPath[0] ?? null;
    }

    if (moveTarget) {
      const currentRamp = sampleFloorHeightDetailed(
        this.pos.x,
        this.pos.z,
        this.pos.y,
        ctx.ramps,
      );
      const onStairs = currentRamp.rampId !== null;
      if (onStairs) {
        this.localSteerTimer = 0;
        this.localSteerTarget = null;
      } else if (this.localSteerTimer > 0 && this.localSteerTarget) {
        this.localSteerTimer = Math.max(0, this.localSteerTimer - dt);
        if (
          Math.hypot(
            this.localSteerTarget.x - this.pos.x,
            this.localSteerTarget.z - this.pos.z,
          ) < 0.25 ||
          this.localSteerTimer <= 0
        ) {
          this.localSteerTimer = 0;
          this.localSteerTarget = null;
        }
      }

      const activeGoal =
        !onStairs && this.localSteerTimer > 0 && this.localSteerTarget
          ? this.localSteerTarget
          : moveTarget;

      const dx = activeGoal.x - this.pos.x;
      const dy = activeGoal.y - this.pos.y;
      const dz = activeGoal.z - this.pos.z;
      const distXZ = Math.hypot(dx, dz);

      if (distXZ > 0.02) {
        const targetYaw = Math.atan2(dx, dz);
        let diff = targetYaw - this.yaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        this.yaw += diff * Math.min(1, dt * 8.5);
      }

      const stepDist = Math.min(distXZ, speed * dt);
      if (distXZ > 0.001) {
        const rawNextX = this.pos.x + (dx / distXZ) * stepDist;
        const rawNextZ = this.pos.z + (dz / distXZ) * stepDist;
        const nextY =
          Math.abs(dy) > 0.01 && distXZ > 0.01
            ? this.pos.y + (dy / distXZ) * stepDist
            : this.pos.y;

        const resolved = resolveCircleVsWalls(
          rawNextX,
          rawNextZ,
          GRANNY_RADIUS,
          nextY,
          ctx.walls,
        );
        const actualMove = Math.hypot(
          resolved.x - this.pos.x,
          resolved.z - this.pos.z,
        );

        this.pos.x = resolved.x;
        this.pos.z = resolved.z;
        const rampY = sampleFloorHeight(
          this.pos.x,
          this.pos.z,
          nextY,
          ctx.ramps,
        );
        this.pos.y = Math.abs(rampY - nextY) < 0.8 ? rampY : nextY;

        const stepStride =
          this.state === 'CHASE'
            ? GRANNY_RUN_STEP_STRIDE
            : GRANNY_WALK_STEP_STRIDE;
        this.stepAccumulator += actualMove;
        if (this.stepAccumulator >= stepStride) {
          this.stepAccumulator -= stepStride;
          result.stepped = true;
        }

        // Local slide recovery when a step is obstructed off-stairs
        if (stepDist > 0.01 && actualMove < stepDist * 0.45) {
          this.stuckTimer += dt;
          if (!onStairs && this.localSteerTimer <= 0) {
            const steered = this.findLocalSteeredTarget(moveTarget, ctx.walls);
            if (steered) {
              this.localSteerTarget = steered;
              this.localSteerTimer = 0.35;
            }
          }
          if (this.state === 'CHASE' && this.stuckTimer >= 0.16) {
            this.stuckTimer = 0;
            this.forceNavTimer = 1.1;
            this.currentPath = appendExactTarget(
              findNavPath(this.pos, chaseTarget, navOptions),
              chaseTarget,
              ctx.walls,
            );
          } else if (
            this.state === 'INVESTIGATE' &&
            this.stuckTimer >= 0.35
          ) {
            this.stuckTimer = 0;
            if (this.currentPath.length > 1) {
              this.currentPath.shift();
            } else if (this.lastKnownPos) {
              this.currentPath = appendExactTarget(
                findNavPath(this.pos, this.lastKnownPos, navOptions),
                this.lastKnownPos,
                ctx.walls,
              );
            } else {
              this.currentPath = [];
            }
          } else if (this.state === 'PATROL' && this.stuckTimer >= 0.35) {
            this.stuckTimer = 0;
            if (this.targetLightSwitchId) {
              this.switchCooldowns.set(this.targetLightSwitchId, 12.0);
              this.targetLightSwitchId = null;
              this.currentPath = [];
              this.pickNextPatrolPath(navOptions);
            } else if (this.currentPath.length > 1) {
              this.currentPath.shift();
            } else {
              this.currentPath = [];
              this.pickNextPatrolPath(navOptions);
            }
          }
        } else {
          this.stuckTimer = 0;
        }

        // True net-progress monitor prevents oscillation/wedge traps against walls or corners
        const netDist = Math.hypot(
          this.pos.x - this.progressAnchor.x,
          this.pos.z - this.progressAnchor.z,
        );
        const netDy = Math.abs(this.pos.y - this.progressAnchor.y);
        if (netDist >= 0.45 || netDy >= 0.35) {
          this.progressAnchor = { ...this.pos };
          this.noProgressTimer = 0;
          this.recoveryStage = 0;
        } else {
          this.noProgressTimer += dt;
          if (this.noProgressTimer >= 0.65 && this.recoveryStage === 0) {
            this.recoveryStage = 1;
            this.steerSide = this.steerSide === 1 ? -1 : 1;
            this.localSteerTimer = 0;
            this.localSteerTarget = null;
            this.forceNavTimer = 1.4;
            if (this.state === 'INVESTIGATE') {
              const distToLast = this.lastKnownPos
                ? Math.hypot(
                    this.lastKnownPos.x - this.pos.x,
                    this.lastKnownPos.z - this.pos.z,
                  )
                : 0;
              if (!this.lastKnownPos || distToLast < 2.4) {
                this.state = 'PATROL';
                this.currentPath = [];
                this.pickNextPatrolPath(navOptions);
              } else {
                this.currentPath = appendExactTarget(
                  findNavPath(this.pos, this.lastKnownPos, navOptions),
                  this.lastKnownPos,
                  ctx.walls,
                );
              }
            } else if (this.state === 'PATROL' && this.targetLightSwitchId) {
              this.switchCooldowns.set(this.targetLightSwitchId, 12.0);
              this.targetLightSwitchId = null;
              this.currentPath = [];
              this.pickNextPatrolPath(navOptions);
            } else if (this.state === 'CHASE') {
              this.currentPath = appendExactTarget(
                findNavPath(this.pos, chaseTarget, navOptions),
                chaseTarget,
                ctx.walls,
              );
            } else {
              this.pickNextPatrolPath(navOptions);
            }
          } else if (this.noProgressTimer >= 1.45 && this.recoveryStage === 1) {
            this.recoveryStage = 2;
            this.localSteerTimer = 0;
            this.localSteerTarget = null;
            const safeNode = findNearestNavNode(this.pos, navOptions);
            this.currentPath = [
              { x: safeNode.x, y: safeNode.y, z: safeNode.z },
              ...this.currentPath,
            ];
          } else if (this.noProgressTimer >= 2.2) {
            const safeNode = findNearestNavNode(this.pos, navOptions);
            this.pos = { x: safeNode.x, y: safeNode.y, z: safeNode.z };
            this.progressAnchor = { ...this.pos };
            this.noProgressTimer = 0;
            this.recoveryStage = 0;
            this.stuckTimer = 0;
            this.localSteerTimer = 0;
            this.localSteerTarget = null;
            if (this.state === 'INVESTIGATE') {
              this.state = 'PATROL';
              this.currentPath = [];
              this.pickNextPatrolPath(navOptions);
            } else if (this.state === 'PATROL') {
              if (this.targetLightSwitchId) {
                this.switchCooldowns.set(this.targetLightSwitchId, 12.0);
                this.targetLightSwitchId = null;
              }
              this.currentPath = [];
              this.pickNextPatrolPath(navOptions);
            } else {
              this.currentPath = appendExactTarget(
                findNavPath(this.pos, chaseTarget, navOptions),
                chaseTarget,
                ctx.walls,
              );
            }
          }
        }
      }

      if (
        this.currentPath.length > 0 &&
        Math.hypot(
          this.currentPath[0].x - this.pos.x,
          this.currentPath[0].z - this.pos.z,
        ) < 0.5 &&
        Math.abs(this.currentPath[0].y - this.pos.y) < 0.9
      ) {
        this.currentPath.shift();
        this.localSteerTimer = 0;
        this.localSteerTarget = null;
      }
    } else {
      this.progressAnchor = { ...this.pos };
      this.noProgressTimer = 0;
      this.recoveryStage = 0;
      this.localSteerTimer = 0;
      this.localSteerTarget = null;
    }

    // Open closed doors when Granny approaches them
    const fwdX = Math.sin(this.yaw);
    const fwdZ = Math.cos(this.yaw);
    for (const door of ctx.doors) {
      if (door.isOpen) continue;
      if (Math.abs(door.hingePos.y - this.pos.y) > 1.5) continue;
      const doorCenterX =
        door.axis === 'x' ? door.hingePos.x + door.width / 2 : door.hingePos.x;
      const doorCenterZ =
        door.axis === 'z' ? door.hingePos.z + door.width / 2 : door.hingePos.z;
      const toDoorX = doorCenterX - this.pos.x;
      const toDoorZ = doorCenterZ - this.pos.z;
      const d = Math.hypot(toDoorX, toDoorZ);
      if (d < 1.85) {
        const dot = d > 0.001 ? (toDoorX * fwdX + toDoorZ * fwdZ) / d : 1;
        if (d < 0.75 || dot > 0.15) {
          result.nearDoorId = door.id;
          break;
        }
      }
    }

    // Catch check (respects physical separation by walls/solid furniture)
    if (!playerHidden) {
      const catchDist = Math.hypot(
        ctx.playerPos.x - this.pos.x,
        ctx.playerPos.z - this.pos.z,
      );
      if (
        catchDist < 1.05 &&
        Math.abs(ctx.playerPos.y - this.pos.y) < 1.35 &&
        hasLineOfSight(
          { x: this.pos.x, y: this.pos.y + 1.1, z: this.pos.z },
          { x: ctx.playerPos.x, y: ctx.playerPos.y + 1.1, z: ctx.playerPos.z },
          ctx.walls,
        )
      ) {
        result.caughtPlayer = true;
      }
    } else if (this.sawPlayerHide && ctx.playerHidingPos) {
      const hideDist = Math.hypot(
        ctx.playerHidingPos.x - this.pos.x,
        ctx.playerHidingPos.z - this.pos.z,
      );
      if (
        hideDist < 1.55 &&
        Math.abs(ctx.playerHidingPos.y - this.pos.y) < 1.35
      ) {
        result.caughtPlayer = true;
      }
    }

    if (prevState !== 'CHASE' && this.state === 'CHASE') {
      result.justSpottedPlayer = true;
    }

    return result;
  }
}
