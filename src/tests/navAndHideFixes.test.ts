import { describe, expect, it } from 'vitest';
import { GRANNY_RADIUS, GrannyAI } from '../entities/grannyAI';
import { PLAYER_RADIUS, PlayerController } from '../entities/playerController';
import { resolveCircleVsWalls } from '../world/collision';
import {
  createFullHouseWorldSpec,
  FLOOR_2F_Y,
  getRoomAtPosition,
  PLAYER_START_SPAWN,
} from '../world/houseLayout';
import { findNearestNavNode, NAV_NODES } from '../world/navGraph';

describe('NavGraph Clearance, Granny Anti-Stuck, Looser Hide & Kitchen Table Spot', () => {
  it('verifies every NavGraph edge clears walls and solid furniture for GRANNY_RADIUS', () => {
    const world = createFullHouseWorldSpec();
    const openWalls = world.walls.map((w) =>
      w.id?.startsWith('door_wall_') ? { ...w, solid: false } : w,
    );

    const violations: string[] = [];
    for (const nodeA of NAV_NODES.values()) {
      for (const nbId of nodeA.neighbors) {
        const nodeB = NAV_NODES.get(nbId)!;
        if (nodeA.id >= nodeB.id) continue;
        const dist = Math.hypot(
          nodeB.x - nodeA.x,
          nodeB.y - nodeA.y,
          nodeB.z - nodeA.z,
        );
        const steps = Math.max(2, Math.ceil(dist / 0.15));
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const x = nodeA.x + (nodeB.x - nodeA.x) * t;
          const y = nodeA.y + (nodeB.y - nodeA.y) * t;
          const z = nodeA.z + (nodeB.z - nodeA.z) * t;
          const res = resolveCircleVsWalls(x, z, GRANNY_RADIUS, y, openWalls);
          const disp = Math.hypot(res.x - x, res.z - z);
          if (disp >= 0.06) {
            violations.push(
              `${nodeA.id}->${nodeB.id} t=${t.toFixed(2)} (${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)}) disp=${disp.toFixed(3)}`,
            );
          }
        }
      }
    }

    expect(violations).toEqual([]);
  });

  it('selects same-side hall node instead of clipping through north wall in findNearestNavNode', () => {
    const world = createFullHouseWorldSpec();
    const posOnHallSide = { x: -5.5, y: FLOOR_2F_Y, z: -2.1 };
    const picked = findNearestNavNode(posOnHallSide, { walls: world.walls });

    expect(picked.room).toBe('hallway_2f');
    expect(picked.z).toBeGreaterThan(-2.8);
    expect(picked.id).not.toBe('back_loop_m');
  });

  it('patrols 120 seconds continuously across rooms without staying stuck in a pocket', () => {
    const world = createFullHouseWorldSpec();
    const granny = new GrannyAI();
    granny.resetForNewDay(false);

    const visitedRooms = new Set<string>();
    const visitedFloors = new Set<number>();
    let pocketAnchor = { ...granny.pos };
    let pocketSec = 0;
    let maxPocketSec = 0;

    for (let i = 0; i < 1200; i++) {
      const res = granny.update(0.1, {
        playerPos: { x: 0, y: FLOOR_2F_Y, z: 7.2 },
        playerHidingSpotId: 'start_locker',
        playerHidingPos: { x: 2.9, y: FLOOR_2F_Y + 1.25, z: 7.2 },
        walls: world.walls,
        ramps: world.ramps,
        doors: world.doors,
        traps: [],
        prisonBridgeLocked: true,
      });

      if (res.nearDoorId) {
        const door = world.doors.find((d) => d.id === res.nearDoorId);
        if (door) {
          door.isOpen = true;
          const blocker = world.walls.find((w) => w.id === door.wallId);
          if (blocker) blocker.solid = false;
        }
      }

      const room = getRoomAtPosition(granny.pos);
      if (room) visitedRooms.add(room);
      visitedFloors.add(Math.round(granny.pos.y));

      const movedFromPocket = Math.hypot(
        granny.pos.x - pocketAnchor.x,
        granny.pos.z - pocketAnchor.z,
      );
      if (movedFromPocket >= 0.45 || Math.abs(granny.pos.y - pocketAnchor.y) >= 0.35) {
        pocketAnchor = { ...granny.pos };
        pocketSec = 0;
      } else {
        pocketSec += 0.1;
        maxPocketSec = Math.max(maxPocketSec, pocketSec);
      }
    }

    expect(maxPocketSec).toBeLessThan(3.0);
    expect(visitedRooms.size).toBeGreaterThanOrEqual(4);
    expect(visitedFloors.size).toBeGreaterThanOrEqual(2);
  });

  it('loosens spotted-while-hiding detection when out of LOS, distant, or behind Granny', () => {
    const world = createFullHouseWorldSpec();
    const startBed = world.hidingSpots.find((s) => s.id === 'start_bed')!;
    const masterLocker = world.hidingSpots.find(
      (s) => s.id === 'master_locker',
    )!;

    // 1. Active CHASE, player breaks LOS behind closed bathroom wall/door and hides -> NOT spotted
    const grannyBehindWall = new GrannyAI();
    grannyBehindWall.resetForNewDay(false);
    grannyBehindWall.pos = { x: 0, y: FLOOR_2F_Y, z: 0 };
    grannyBehindWall.yaw = 0;
    grannyBehindWall.update(0.1, {
      playerPos: { x: 0, y: FLOOR_2F_Y, z: 1.5 },
      playerHidingSpotId: null,
      playerHidingPos: null,
      walls: world.walls,
      ramps: world.ramps,
      doors: world.doors,
      traps: [],
      prisonBridgeLocked: false,
    });
    expect(grannyBehindWall.state).toBe('CHASE');

    const spottedBehindDoor = grannyBehindWall.notifyPlayerEnteredHide(
      startBed.id,
      startBed.interactPos,
      world.walls,
    );
    expect(spottedBehindDoor).toBe(false);
    expect(grannyBehindWall.sawPlayerHide).toBe(false);
    expect(grannyBehindWall.state).not.toBe('CHASE');

    // 2. Hiding > 11m away in clear LOS -> NOT spotted
    const grannyFar = new GrannyAI();
    grannyFar.resetForNewDay(false);
    grannyFar.pos = { x: -2.0, y: FLOOR_2F_Y, z: 3.2 };
    grannyFar.yaw = -Math.PI / 2;
    expect(
      grannyFar.notifyPlayerEnteredHide(
        masterLocker.id,
        masterLocker.interactPos,
        world.walls,
      ),
    ).toBe(false);

    // 3. Hiding 3.5m directly behind Granny's back -> NOT spotted
    const grannyBack = new GrannyAI();
    grannyBack.resetForNewDay(false);
    grannyBack.pos = { x: 0, y: FLOOR_2F_Y, z: 4.1 };
    grannyBack.yaw = Math.PI; // facing -Z away from player
    expect(
      grannyBack.notifyPlayerEnteredHide(
        startBed.id,
        { x: 0, y: FLOOR_2F_Y + 0.5, z: 7.6 },
        world.walls,
      ),
    ).toBe(false);

    // 4. Hiding 4m straight in front of Granny in direct LOS -> spotted & caught
    const grannyFront = new GrannyAI();
    grannyFront.resetForNewDay(false);
    grannyFront.pos = { x: -2.0, y: FLOOR_2F_Y, z: 4.0 };
    grannyFront.yaw = 0; // facing +Z straight toward start_bed
    expect(
      grannyFront.notifyPlayerEnteredHide(
        startBed.id,
        startBed.interactPos,
        world.walls,
      ),
    ).toBe(true);
    expect(grannyFront.state).toBe('CHASE');
  });

  it('adds collision-free hiding spots in 1F Kitchen, Living Room, Empty Room & B1 Storage Room', () => {
    const world = createFullHouseWorldSpec();
    for (const [spotId, interactId, expectedType] of [
      ['kitchen_table', 'interact_kitchen_table', 'table'],
      ['living_locker', 'interact_living_locker', 'locker'],
      ['empty_table', 'interact_empty_table', 'table'],
      ['storage_locker', 'interact_storage_locker', 'locker'],
    ] as const) {
      const spot = world.hidingSpots.find((s) => s.id === spotId);
      expect(spot).toBeDefined();
      expect(spot!.type).toBe(expectedType);

      const interact = world.interactables.find((i) => i.id === interactId);
      expect(interact).toBeDefined();
      expect(interact!.kind).toBe('hide');
      expect(interact!.hidingSpotId).toBe(spotId);

      // exitPos must be completely free of furniture/wall collisions
      const exitResolved = resolveCircleVsWalls(
        spot!.exitPos.x,
        spot!.exitPos.z,
        PLAYER_RADIUS,
        spot!.exitPos.y,
        world.walls,
      );
      expect(exitResolved.x).toBeCloseTo(spot!.exitPos.x, 4);
      expect(exitResolved.z).toBeCloseTo(spot!.exitPos.z, 4);

      const player = new PlayerController(PLAYER_START_SPAWN);
      player.pos = { ...spot!.exitPos };
      player.enterHiding(spot!);
      const hidePose = player.getCameraPose();
      if (expectedType === 'table') {
        expect(hidePose.pos.y).toBeLessThan(spot!.floorY + 0.74);
      } else {
        expect(hidePose.pos.y).toBeCloseTo(spot!.hideCameraPos.y, 2);
      }

      player.exitHiding();
      expect(player.hidingSpot).toBeNull();
      expect(player.pos).toEqual(spot!.exitPos);
    }
  });
});
