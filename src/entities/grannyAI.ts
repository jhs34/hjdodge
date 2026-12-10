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
  | 'HEAT_BLOCKED';

export const GRANNY_SPAWN: Vec3 = {
  x: -2.0,
  y: FLOOR_1F_Y,
  z: -6.2,
};

export const GRANNY_RADIUS = 0.36;
export const GRANNY_PATROL_SPEED = 1.9;
export const GRANNY_INVESTIGATE_SPEED = 2.55;
export const GRANNY_CHASE_SPEED = 3.15;
export const GRANNY_TRAP_SECONDS = 10;
export const GRANNY_STUN_SECONDS = 30;
export const GRANNY_CHASE_PERSIST_SECONDS = 3.0;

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
  grannyRoomHeated: boolean;
  prisonBridgeLocked: boolean;
  litSwitches?: readonly GrannyLightSwitchInfo[];
}

export interface GrannyUpdateResult {
  caughtPlayer: boolean;
  stepped: boolean;
  steppedTrapId: string | null;
  blockedByHeat: boolean;
  nearDoorId: string | null;
  turnedOffSwitchId: RoomLightId | null;
  currentSpeed: number;
  justSpottedPlayer: boolean;
}

function appendExactTarget(path: Vec3[], exactTarget: Vec3): Vec3[] {
  const last = path[path.length - 1];
  if (
    !last ||
    Math.hypot(last.x - exactTarget.x, last.z - exactTarget.z) > 0.35 ||
    Math.abs(last.y - exactTarget.y) > 0.5
  ) {
    return [...path, { ...exactTarget }];
  }
  return path;
}

export class GrannyAI {
  public pos: Vec3 = { ...GRANNY_SPAWN };
  public yaw = 0;
  public state: GrannyState = 'DORMANT';

  public trapTimer = 0;
  public stunTimer = 0;
  public heatRecoilTimer = 0;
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
  private targetLightSwitchId: RoomLightId | null = null;
  private switchCooldowns = new Map<RoomLightId, number>();

  public resetForNewDay(startDormant = true): void {
    this.pos = { ...GRANNY_SPAWN };
    this.yaw = 0;
    this.state = startDormant ? 'DORMANT' : 'PATROL';
    this.trapTimer = 0;
    this.stunTimer = 0;
    this.heatRecoilTimer = 0;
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
    this.targetLightSwitchId = null;
    this.switchCooldowns.clear();
  }

  public wakeUp(targetPos: Vec3, options: NavQueryOptions = {}): void {
    if (this.state !== 'DORMANT') return;
    this.state = 'INVESTIGATE';
    this.investigateHoldTimer = 8.0;
    this.searchSweepTimer = 0;
    this.targetLightSwitchId = null;
    this.currentPath = appendExactTarget(
      findNavPath(this.pos, targetPos, options),
      targetPos,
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
      this.state === 'HEAT_BLOCKED'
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
      this.currentPath = appendExactTarget(
        findNavPath(this.pos, noisePos, options),
        noisePos,
      );
    }
    return true;
  }

  public applyNeedleHit(): void {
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
    this.targetLightSwitchId = null;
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
    const spotted =
      (this.state === 'CHASE' &&
        (this.chaseGraceTimer > 2.2 || this.canSeePosition(playerPos, walls))) ||
      (this.state !== 'DORMANT' &&
        this.state !== 'STUNNED' &&
        this.state !== 'TRAPPED' &&
        this.canSeePosition(playerPos, walls));

    if (spotted) {
      this.sawPlayerHide = true;
      this.spottedHideSpotId = spotId;
      this.chaseGraceTimer = GRANNY_CHASE_PERSIST_SECONDS;
      return true;
    }

    this.sawPlayerHide = false;
    this.spottedHideSpotId = null;
    if (this.state === 'CHASE') {
      this.chaseGraceTimer = 0;
      this.state = 'PATROL';
      this.currentPath = [];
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

  private isInsideGrannyBedroomZone(pos: Vec3): boolean {
    return (
      pos.y >= -0.6 &&
      pos.y <= 2.2 &&
      pos.x >= -11.1 &&
      pos.x <= -0.4 &&
      pos.z >= 2.4 &&
      pos.z <= 12.3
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
      if (ctx.grannyRoomHeated && sw.room === 'granny_bedroom') continue;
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
      blockedByHeat: false,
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

    if (this.state === 'HEAT_BLOCKED') {
      this.heatRecoilTimer = Math.max(0, this.heatRecoilTimer - dt);
      if (this.heatRecoilTimer <= 0) {
        this.state = 'PATROL';
        this.currentPath = [];
      }
      return result;
    }

    // Check bear traps placed by player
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

    const navOptions: NavQueryOptions = {
      blockGrannyBedroom: ctx.grannyRoomHeated,
      allowPrisonBridge: ctx.prisonBridgeLocked,
    };

    const playerHidden = ctx.playerHidingSpotId !== null;
    const canSee =
      !playerHidden && this.canSeePosition(ctx.playerPos, ctx.walls);

    if (canSee) {
      if (ctx.grannyRoomHeated && this.isInsideGrannyBedroomZone(ctx.playerPos)) {
        if (
          this.isInsideGrannyBedroomZone(this.pos) ||
          Math.hypot(this.pos.x - -5.6, this.pos.z - 2.5) < 1.3
        ) {
          this.pos.x = -5.6;
          this.pos.z = 2.15;
          this.state = 'HEAT_BLOCKED';
          this.heatRecoilTimer = 2.4;
          this.currentPath = [];
          this.chaseGraceTimer = 0;
          this.stuckTimer = 0;
          this.targetLightSwitchId = null;
          result.blockedByHeat = true;
          return result;
        }
      } else {
        this.state = 'CHASE';
        this.chaseGraceTimer = GRANNY_CHASE_PERSIST_SECONDS;
        this.lastKnownPos = { ...ctx.playerPos };
        this.searchSweepTimer = 0;
        this.targetLightSwitchId = null;
      }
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

    const speed =
      this.state === 'CHASE'
        ? GRANNY_CHASE_SPEED
        : this.state === 'INVESTIGATE'
          ? GRANNY_INVESTIGATE_SPEED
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
          !(ctx.grannyRoomHeated && targetSw.room === 'granny_bedroom') &&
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
      const dx = moveTarget.x - this.pos.x;
      const dy = moveTarget.y - this.pos.y;
      const dz = moveTarget.z - this.pos.z;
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

        if (
          ctx.grannyRoomHeated &&
          this.isInsideGrannyBedroomZone({ x: rawNextX, y: nextY, z: rawNextZ })
        ) {
          this.pos.x = -5.6;
          this.pos.z = 2.15;
          this.state = 'HEAT_BLOCKED';
          this.heatRecoilTimer = 2.4;
          this.currentPath = [];
          this.chaseGraceTimer = 0;
          this.stuckTimer = 0;
          this.targetLightSwitchId = null;
          result.blockedByHeat = true;
          return result;
        }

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

        if (stepDist > 0.01 && actualMove < stepDist * 0.35) {
          this.stuckTimer += dt;
          if (this.state === 'CHASE' && this.stuckTimer >= 0.16) {
            this.stuckTimer = 0;
            this.forceNavTimer = 1.1;
            this.currentPath = appendExactTarget(
              findNavPath(
                { x: resolved.x, y: nextY, z: resolved.z },
                chaseTarget,
                navOptions,
              ),
              chaseTarget,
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
                findNavPath(
                  { x: resolved.x, y: nextY, z: resolved.z },
                  this.lastKnownPos,
                  navOptions,
                ),
                this.lastKnownPos,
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
        if (this.stepAccumulator >= 0.82) {
          this.stepAccumulator -= 0.82;
          result.stepped = true;
        }
      }

      if (
        this.currentPath.length > 0 &&
        Math.hypot(moveTarget.x - this.pos.x, moveTarget.z - this.pos.z) < 0.5 &&
        Math.abs(moveTarget.y - this.pos.y) < 0.9
      ) {
        this.currentPath.shift();
      }
    }

    // Open closed doors when Granny approaches them head-on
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
      if (d < 1.5) {
        const dot = d > 0.001 ? (toDoorX * fwdX + toDoorZ * fwdZ) / d : 1;
        if (d < 0.95 || dot > 0.3) {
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
