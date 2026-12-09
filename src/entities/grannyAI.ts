import type {
  DoorDef,
  PlacedTrap,
  RampZone,
  Vec3,
  WallBox,
} from '../types/game';
import {
  hasLineOfSight,
  resolveCircleVsWalls,
  sampleFloorHeight,
} from '../world/collision';
import { FLOOR_1F_Y } from '../world/houseLayout';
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
export const GRANNY_INVESTIGATE_SPEED = 2.45;
export const GRANNY_CHASE_SPEED = 3.0;
export const GRANNY_TRAP_SECONDS = 10;
export const GRANNY_STUN_SECONDS = 30;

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
}

export interface GrannyUpdateResult {
  caughtPlayer: boolean;
  stepped: boolean;
  steppedTrapId: string | null;
  blockedByHeat: boolean;
  nearDoorId: string | null;
  currentSpeed: number;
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
  }

  public wakeUp(targetPos: Vec3, options: NavQueryOptions = {}): void {
    if (this.state !== 'DORMANT') return;
    this.state = 'INVESTIGATE';
    this.investigateHoldTimer = 8.0;
    this.currentPath = findNavPath(this.pos, targetPos, options);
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
      this.state === 'CHASE'
    ) {
      return false;
    }

    const dist = Math.hypot(
      noisePos.x - this.pos.x,
      (noisePos.y - this.pos.y) * 1.35,
      noisePos.z - this.pos.z,
    );
    if (dist > hearingRadius) return false;

    this.state = 'INVESTIGATE';
    this.investigateHoldTimer = 7.5;
    this.currentPath = findNavPath(this.pos, noisePos, options);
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
    if (dist > 15.5) return false;

    if (dist > 2.8) {
      const fwdX = Math.sin(this.yaw);
      const fwdZ = Math.cos(this.yaw);
      const dot = (dx * fwdX + dz * fwdZ) / dist;
      if (dot < 0.18) return false;
    }

    // Walls + tall furniture (pillars, lockers, counters, dividers) block Granny's line-of-sight
    const losOccluders = walls.filter(
      (w) => !w.id?.startsWith('furniture_') || w.maxY - w.minY >= 1.25,
    );
    return hasLineOfSight(
      { x: this.pos.x, y: this.pos.y + 1.45, z: this.pos.z },
      { x: targetPos.x, y: targetPos.y + 1.35, z: targetPos.z },
      losOccluders,
    );
  }

  public notifyPlayerEnteredHide(
    spotId: string,
    playerPos: Vec3,
    walls: readonly WallBox[],
  ): boolean {
    const spotted =
      this.state === 'CHASE' ||
      (this.state !== 'DORMANT' &&
        this.state !== 'STUNNED' &&
        this.state !== 'TRAPPED' &&
        this.canSeePosition(playerPos, walls));

    if (spotted) {
      this.sawPlayerHide = true;
      this.spottedHideSpotId = spotId;
      return true;
    }

    this.sawPlayerHide = false;
    this.spottedHideSpotId = null;
    if (this.state === 'CHASE') {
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

  public update(dt: number, ctx: GrannyUpdateContext): GrannyUpdateResult {
    const result: GrannyUpdateResult = {
      caughtPlayer: false,
      stepped: false,
      steppedTrapId: null,
      blockedByHeat: false,
      nearDoorId: null,
      currentSpeed: 0,
    };

    if (this.state === 'DORMANT') {
      return result;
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
          this.pos.z = 2.15;
          this.state = 'HEAT_BLOCKED';
          this.heatRecoilTimer = 2.4;
          this.currentPath = [];
          result.blockedByHeat = true;
          return result;
        }
      } else {
        this.state = 'CHASE';
      }
    } else if (playerHidden && this.sawPlayerHide) {
      this.state = 'CHASE';
    } else if (this.state === 'CHASE') {
      this.state = 'INVESTIGATE';
      this.investigateHoldTimer = 5.5;
      this.currentPath = findNavPath(this.pos, ctx.playerPos, navOptions);
    }

    if (this.state === 'INVESTIGATE') {
      this.investigateHoldTimer -= dt;
      if (this.investigateHoldTimer <= 0 && this.currentPath.length === 0) {
        this.state = 'PATROL';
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
        : ctx.playerPos;

    if (this.state === 'CHASE') {
      const sameFloor = Math.abs(chaseTarget.y - this.pos.y) < 1.3;
      // Direct sight check requires zero obstacles (including furniture!) if pursuing straight-line
      const noObstacleBlock = hasLineOfSight(
        { x: this.pos.x, y: this.pos.y + 0.55, z: this.pos.z },
        { x: chaseTarget.x, y: chaseTarget.y + 0.55, z: chaseTarget.z },
        ctx.walls,
      );
      if (sameFloor && noObstacleBlock && this.forceNavTimer <= 0) {
        moveTarget = chaseTarget;
        this.currentPath = [];
      } else {
        this.pathRecalcTimer -= dt;
        if (this.pathRecalcTimer <= 0 || this.currentPath.length === 0) {
          this.pathRecalcTimer = 0.55;
          this.currentPath = findNavPath(this.pos, chaseTarget, navOptions);
        }
        moveTarget = this.currentPath[0] ?? chaseTarget;
      }
    } else {
      if (this.currentPath.length === 0) {
        if (this.state === 'INVESTIGATE') {
          this.state = 'PATROL';
        }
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
        this.yaw += diff * Math.min(1, dt * 8.0);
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
          this.pos.z = 2.15;
          this.state = 'HEAT_BLOCKED';
          this.heatRecoilTimer = 2.4;
          this.currentPath = [];
          result.blockedByHeat = true;
          return result;
        }

        // Resolve Granny against ALL solid walls AND furniture so she never clips through objects!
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

        // If blocked by furniture/wall during chase, trigger A* detour instead of pushing blindly
        if (this.state === 'CHASE' && stepDist > 0.01 && actualMove < stepDist * 0.35) {
          this.stuckTimer += dt;
          if (this.stuckTimer >= 0.16) {
            this.stuckTimer = 0;
            this.forceNavTimer = 1.25;
            this.currentPath = findNavPath(
              { x: resolved.x, y: nextY, z: resolved.z },
              chaseTarget,
              navOptions,
            );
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
        Math.hypot(moveTarget.x - this.pos.x, moveTarget.z - this.pos.z) < 0.45 &&
        Math.abs(dy) < 0.65
      ) {
        this.currentPath.shift();
      }
    }

    // Open closed doors when Granny approaches
    for (const door of ctx.doors) {
      if (door.isOpen) continue;
      if (Math.abs(door.hingePos.y - this.pos.y) > 1.5) continue;
      const doorCenterX =
        door.axis === 'x' ? door.hingePos.x + door.width / 2 : door.hingePos.x;
      const doorCenterZ =
        door.axis === 'z' ? door.hingePos.z + door.width / 2 : door.hingePos.z;
      const d = Math.hypot(doorCenterX - this.pos.x, doorCenterZ - this.pos.z);
      if (d < 1.35) {
        result.nearDoorId = door.id;
        break;
      }
    }

    // Catch check (respects walls/furniture separation!)
    if (!playerHidden) {
      const catchDist = Math.hypot(
        ctx.playerPos.x - this.pos.x,
        ctx.playerPos.z - this.pos.z,
      );
      if (
        catchDist < 1.02 &&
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

    return result;
  }
}
