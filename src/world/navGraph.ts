import type { RoomId, Vec3, WallBox } from '../types/game';
import { hasLineOfSight } from './collision';
import { getRoomAtPosition } from './houseLayout';

export interface NavNode {
  id: string;
  x: number;
  y: number;
  z: number;
  room: RoomId;
  neighbors: string[];
}

export interface NavQueryOptions {
  blockGrannyBedroom?: boolean;
  allowPrisonBridge?: boolean;
  walls?: readonly WallBox[];
}

const RAW_NODES: NavNode[] = [
  // =====================================================================
  // 2F (Y = 4.0) — Expanded rooms + Back Loop Passage
  // =====================================================================
  { id: 'start_in', x: 0, y: 4.0, z: 6.2, room: 'start_room', neighbors: ['start_door'] },
  { id: 'start_door', x: 0, y: 4.0, z: 2.8, room: 'start_room', neighbors: ['start_in', 'hall_c'] },

  { id: 'hall_c', x: 0, y: 4.0, z: 0, room: 'hallway_2f', neighbors: ['start_door', 'hall_w', 'hall_e', 'hall_arch'] },
  { id: 'hall_w', x: -7.0, y: 4.0, z: 0, room: 'hallway_2f', neighbors: ['hall_c', 'master_door'] },
  { id: 'hall_arch', x: 0.8, y: 4.0, z: -2.8, room: 'hallway_2f', neighbors: ['hall_c', 'back_loop_e'] },
  { id: 'back_loop_e', x: 1.5, y: 4.0, z: -4.1, room: 'hallway_2f', neighbors: ['hall_arch', 'back_loop_m'] },
  { id: 'back_loop_m', x: -5.5, y: 4.0, z: -4.1, room: 'hallway_2f', neighbors: ['back_loop_e', 'master_side_door'] },

  { id: 'master_door', x: -12.0, y: 4.0, z: 0, room: 'master_bedroom', neighbors: ['hall_w', 'master_c'] },
  { id: 'master_side_door', x: -12.0, y: 4.0, z: -4.1, room: 'master_bedroom', neighbors: ['back_loop_m', 'master_ne'] },
  { id: 'master_ne', x: -13.8, y: 4.0, z: -3.6, room: 'master_bedroom', neighbors: ['master_side_door', 'master_c'] },
  { id: 'master_c', x: -14.8, y: 4.0, z: 0.0, room: 'master_bedroom', neighbors: ['master_door', 'master_ne', 'master_s'] },
  { id: 'master_s', x: -16.5, y: 4.0, z: 3.0, room: 'master_bedroom', neighbors: ['master_c'] },

  { id: 'hall_e', x: 8.4, y: 4.0, z: 0, room: 'hallway_2f', neighbors: ['hall_c', 'prison_door', 'bath_door', 's21_top'] },
  { id: 'prison_door', x: 12.0, y: 4.0, z: 0, room: 'prison', neighbors: ['hall_e', 'prison_pre'] },
  { id: 'prison_pre', x: 13.4, y: 4.0, z: 0, room: 'prison', neighbors: ['prison_door', 'prison_far'] },
  { id: 'prison_far', x: 21.0, y: 4.0, z: 0, room: 'prison', neighbors: ['prison_pre'] },

  { id: 'bath_door', x: 8.4, y: 4.0, z: 2.8, room: 'bathroom_2f', neighbors: ['hall_e', 'bath_c'] },
  { id: 'bath_c', x: 8.2, y: 4.0, z: 6.5, room: 'bathroom_2f', neighbors: ['bath_door', 'bath_s'] },
  { id: 'bath_s', x: 7.8, y: 4.0, z: 9.6, room: 'bathroom_2f', neighbors: ['bath_c'] },

  // =====================================================================
  // STAIRS 2F <-> 1F (X in [7.0, 9.8], Z: -2.8 -> -11.6)
  // =====================================================================
  { id: 's21_top', x: 8.4, y: 4.0, z: -2.8, room: 'hallway_2f', neighbors: ['hall_e', 's21_u'] },
  { id: 's21_u', x: 8.4, y: 3.0, z: -5.0, room: 'hallway_2f', neighbors: ['s21_top', 's21_mid'] },
  { id: 's21_mid', x: 8.4, y: 2.0, z: -7.2, room: 'hallway_2f', neighbors: ['s21_u', 's21_l'] },
  { id: 's21_l', x: 8.4, y: 1.0, z: -9.4, room: 'hallway_2f', neighbors: ['s21_mid', 's21_bot'] },
  { id: 's21_bot', x: 8.4, y: 0.0, z: -11.6, room: 'living_room', neighbors: ['s21_l', 'f1_land'] },

  // =====================================================================
  // 1F (Y = 0.0) — Living perimeter loop + perpendicular Kitchen doorways
  // =====================================================================
  { id: 'f1_land', x: 8.8, y: 0.0, z: -13.6, room: 'living_room', neighbors: ['s21_bot', 'f1_ne', 's1b_top'] },
  { id: 'f1_ne', x: 4.5, y: 0.0, z: -13.0, room: 'living_room', neighbors: ['f1_land', 'f1_living_n', 'f1_living_e'] },
  { id: 'f1_living_n', x: -2.0, y: 0.0, z: -12.6, room: 'living_room', neighbors: ['f1_ne', 'f1_nw', 'f1_living_e'] },
  { id: 'f1_nw', x: -7.5, y: 0.0, z: -11.5, room: 'living_room', neighbors: ['f1_living_n', 'f1_living_w', 'f1_kitchen_out'] },
  { id: 'f1_living_w', x: -7.5, y: 0.0, z: -5.5, room: 'living_room', neighbors: ['f1_nw', 'f1_sw', 'f1_kitchen_out', 'f1_kitchen_side_out'] },
  { id: 'f1_sw', x: -7.5, y: 0.0, z: 0.5, room: 'living_room', neighbors: ['f1_living_w', 'f1_living_s', 'f1_kitchen_side_out', 'granny_out'] },
  { id: 'f1_kitchen_out', x: -9.2, y: 0.0, z: -8.5, room: 'living_room', neighbors: ['f1_nw', 'f1_living_w', 'kitchen_door'] },
  { id: 'f1_kitchen_side_out', x: -9.2, y: 0.0, z: -2.0, room: 'living_room', neighbors: ['f1_living_w', 'f1_sw', 'kitchen_side_door'] },
  { id: 'f1_living_e', x: 3.8, y: 0.0, z: -6.5, room: 'living_room', neighbors: ['f1_ne', 'f1_living_n', 'f1_living_s'] },
  { id: 'f1_living_s', x: -2.0, y: 0.0, z: 0.5, room: 'living_room', neighbors: ['f1_sw', 'f1_living_e', 'granny_out', 'empty_out'] },

  { id: 'kitchen_door', x: -11.0, y: 0.0, z: -8.5, room: 'kitchen', neighbors: ['f1_kitchen_out', 'kitchen_ne'] },
  { id: 'kitchen_side_door', x: -11.0, y: 0.0, z: -2.0, room: 'kitchen', neighbors: ['f1_kitchen_side_out', 'kitchen_se'] },
  { id: 'kitchen_ne', x: -13.0, y: 0.0, z: -8.5, room: 'kitchen', neighbors: ['kitchen_door', 'kitchen_nw', 'kitchen_se'] },
  { id: 'kitchen_nw', x: -18.5, y: 0.0, z: -10.5, room: 'kitchen', neighbors: ['kitchen_ne', 'kitchen_sink'] },
  { id: 'kitchen_se', x: -13.0, y: 0.0, z: -2.0, room: 'kitchen', neighbors: ['kitchen_side_door', 'kitchen_ne', 'kitchen_sink'] },
  { id: 'kitchen_sink', x: -18.5, y: 0.0, z: -3.2, room: 'kitchen', neighbors: ['kitchen_nw', 'kitchen_se'] },

  { id: 'granny_out', x: -5.6, y: 0.0, z: 1.2, room: 'living_room', neighbors: ['f1_sw', 'f1_living_s', 'granny_door'] },
  { id: 'granny_door', x: -5.6, y: 0.0, z: 2.8, room: 'granny_bedroom', neighbors: ['granny_out', 'granny_in'] },
  { id: 'granny_in', x: -5.0, y: 0.0, z: 5.8, room: 'granny_bedroom', neighbors: ['granny_door'] },

  { id: 'empty_out', x: 3.2, y: 0.0, z: 1.2, room: 'living_room', neighbors: ['f1_living_s', 'f1_living_e', 'empty_door'] },
  { id: 'empty_door', x: 3.2, y: 0.0, z: 2.8, room: 'empty_room', neighbors: ['empty_out', 'empty_in'] },
  { id: 'empty_in', x: 3.2, y: 0.0, z: 7.2, room: 'empty_room', neighbors: ['empty_door'] },

  // =====================================================================
  // STAIRS 1F <-> B1 (X: 11.0 -> 20.2, Z: -13.6)
  // =====================================================================
  { id: 's1b_top', x: 11.0, y: 0.0, z: -13.6, room: 'living_room', neighbors: ['f1_land', 's1b_u'] },
  { id: 's1b_u', x: 13.3, y: -1.0, z: -13.6, room: 'basement_hall', neighbors: ['s1b_top', 's1b_mid'] },
  { id: 's1b_mid', x: 15.6, y: -2.0, z: -13.6, room: 'basement_hall', neighbors: ['s1b_u', 's1b_l'] },
  { id: 's1b_l', x: 17.9, y: -3.0, z: -13.6, room: 'basement_hall', neighbors: ['s1b_mid', 's1b_bot'] },
  { id: 's1b_bot', x: 20.2, y: -4.0, z: -13.6, room: 'basement_hall', neighbors: ['s1b_l', 'b1_stair_land'] },
  { id: 'b1_stair_land', x: 21.2, y: -4.0, z: -13.6, room: 'basement_hall', neighbors: ['s1b_bot', 'b1_e'] },

  // =====================================================================
  // B1 (Y = -4.0) — Expanded garage, clean West loop around escape car
  // =====================================================================
  { id: 'b1_e', x: 20.8, y: -4.0, z: -6.5, room: 'basement_hall', neighbors: ['b1_stair_land', 'b1_c_n', 'b1_storage_out'] },
  { id: 'b1_c_n', x: 10.0, y: -4.0, z: -9.5, room: 'basement_hall', neighbors: ['b1_e', 'b1_garage_n', 'b1_c_m'] },
  { id: 'b1_c_m', x: 9.8, y: -4.0, z: -2.5, room: 'basement_hall', neighbors: ['b1_c_n', 'b1_garage_s', 'b1_storage_out'] },
  { id: 'b1_garage_n', x: 0.5, y: -4.0, z: -9.5, room: 'basement_hall', neighbors: ['b1_c_n', 'b1_garage_nw'] },
  { id: 'b1_garage_nw', x: -8.8, y: -4.0, z: -9.2, room: 'basement_hall', neighbors: ['b1_garage_n', 'b1_garage_w'] },
  { id: 'b1_garage_w', x: -8.8, y: -4.0, z: -1.5, room: 'basement_hall', neighbors: ['b1_garage_nw', 'b1_garage_s'] },
  { id: 'b1_garage_s', x: 0.5, y: -4.0, z: 1.5, room: 'basement_hall', neighbors: ['b1_garage_w', 'b1_c_m', 'b1_knife_out'] },

  { id: 'b1_knife_out', x: -2.8, y: -4.0, z: 2.8, room: 'basement_hall', neighbors: ['b1_garage_s', 'b1_knife_door'] },
  { id: 'b1_knife_door', x: -2.8, y: -4.0, z: 5.4, room: 'knife_room', neighbors: ['b1_knife_out', 'b1_knife_in'] },
  { id: 'b1_knife_in', x: -2.8, y: -4.0, z: 11.2, room: 'knife_room', neighbors: ['b1_knife_door'] },

  { id: 'b1_storage_out', x: 12.8, y: -4.0, z: 2.8, room: 'basement_hall', neighbors: ['b1_e', 'b1_c_m', 'b1_storage_door'] },
  { id: 'b1_storage_door', x: 12.8, y: -4.0, z: 5.4, room: 'storage_room', neighbors: ['b1_storage_out', 'b1_storage_in'] },
  { id: 'b1_storage_in', x: 13.0, y: -4.0, z: 10.6, room: 'storage_room', neighbors: ['b1_storage_door'] },
];

export const NAV_NODES: ReadonlyMap<string, NavNode> = new Map(
  RAW_NODES.map((n) => [n.id, n]),
);

export const PATROL_NODE_IDS = [
  'hall_c',
  'master_c',
  'back_loop_m',
  'hall_e',
  'f1_living_n',
  'kitchen_se',
  'f1_living_s',
  'b1_c_m',
  'b1_garage_s',
  'b1_storage_in',
] as const;

function isNodeAllowed(node: NavNode, options: NavQueryOptions): boolean {
  if (options.blockGrannyBedroom && node.room === 'granny_bedroom') {
    return false;
  }
  if (!options.allowPrisonBridge && node.id === 'prison_far') {
    return false;
  }
  return true;
}

function dist3(a: Vec3, b: Vec3): number {
  return Math.hypot(a.x - b.x, (a.y - b.y) * 1.4, a.z - b.z);
}

export function isWalkSegmentClear(
  a: Vec3,
  b: Vec3,
  walls: readonly WallBox[],
  clearance = 0.34,
): boolean {
  const walkWalls = walls.filter(
    (w) => w.solid && !w.id?.startsWith('door_wall_'),
  );
  const ay = a.y + 0.55;
  const by = b.y + 0.55;

  if (!hasLineOfSight({ x: a.x, y: ay, z: a.z }, { x: b.x, y: by, z: b.z }, walkWalls)) {
    return false;
  }

  const dx = b.x - a.x;
  const dz = b.z - a.z;
  const lenXZ = Math.hypot(dx, dz);
  if (lenXZ <= 0.05 || clearance <= 0) {
    return true;
  }

  const px = (-dz / lenXZ) * clearance;
  const pz = (dx / lenXZ) * clearance;

  if (
    !hasLineOfSight(
      { x: a.x + px, y: ay, z: a.z + pz },
      { x: b.x + px, y: by, z: b.z + pz },
      walkWalls,
    )
  ) {
    return false;
  }
  if (
    !hasLineOfSight(
      { x: a.x - px, y: ay, z: a.z - pz },
      { x: b.x - px, y: by, z: b.z - pz },
      walkWalls,
    )
  ) {
    return false;
  }
  return true;
}

export function findNearestNavNode(
  pos: Vec3,
  options: NavQueryOptions = {},
): NavNode {
  if (!options.walls) {
    let best: NavNode = RAW_NODES[0];
    let bestDist = Infinity;

    for (const node of RAW_NODES) {
      if (!isNodeAllowed(node, options)) continue;
      const d = dist3(pos, node);
      if (d < bestDist) {
        bestDist = d;
        best = node;
      }
    }
    return best;
  }

  const walls = options.walls;
  const structuralWalkWalls = walls.filter(
    (w) =>
      w.solid &&
      !w.id?.startsWith('furniture_') &&
      !w.id?.startsWith('door_wall_'),
  );
  const posRoom = getRoomAtPosition(pos);

  const tierBest: Array<{ node: NavNode; dist: number } | null> = [
    null,
    null,
    null,
    null,
    null,
  ];

  for (const node of RAW_NODES) {
    if (!isNodeAllowed(node, options)) continue;
    const d = dist3(pos, node);
    const sameFloor = Math.abs(node.y - pos.y) <= 1.6;
    const sameRoom = posRoom !== null && node.room === posRoom;

    let tier = 4;
    if (sameFloor && isWalkSegmentClear(pos, node, walls, 0.3)) {
      tier = 0;
    } else if (
      sameFloor &&
      sameRoom &&
      hasLineOfSight(
        { x: pos.x, y: pos.y + 0.55, z: pos.z },
        { x: node.x, y: node.y + 0.55, z: node.z },
        structuralWalkWalls,
      )
    ) {
      tier = 1;
    } else if (sameFloor && sameRoom) {
      tier = 2;
    } else if (sameFloor) {
      tier = 3;
    }

    const prev = tierBest[tier];
    if (!prev || d < prev.dist) {
      tierBest[tier] = { node, dist: d };
    }
  }

  for (const candidate of tierBest) {
    if (candidate) return candidate.node;
  }
  return RAW_NODES[0];
}

function isPointAlongSegment(
  p: Vec3,
  a: Vec3,
  b: Vec3,
  maxT = 1.05,
): boolean {
  const abx = b.x - a.x;
  const aby = (b.y - a.y) * 1.4;
  const abz = b.z - a.z;
  const lenSq = abx * abx + aby * aby + abz * abz;
  if (lenSq < 1e-6) return false;
  const t =
    ((p.x - a.x) * abx + (p.y - a.y) * 1.4 * aby + (p.z - a.z) * abz) / lenSq;
  if (t <= 0.02 || t >= maxT) return false;
  const cx = a.x + abx * t;
  const cy = (a.y * 1.4 + aby * t) / 1.4;
  const cz = a.z + abz * t;
  return dist3(p, { x: cx, y: cy, z: cz }) < 1.65;
}

export function findNavPath(
  fromPos: Vec3,
  toPos: Vec3,
  options: NavQueryOptions = {},
): Vec3[] {
  const start = findNearestNavNode(fromPos, options);
  const goal = findNearestNavNode(toPos, options);

  if (start.id === goal.id) {
    return [{ x: goal.x, y: goal.y, z: goal.z }];
  }

  const openSet = new Set<string>([start.id]);
  const cameFrom = new Map<string, string>();
  const gScore = new Map<string, number>([[start.id, 0]]);
  const fScore = new Map<string, number>([[start.id, dist3(start, goal)]]);

  while (openSet.size > 0) {
    let currentId = '';
    let lowestF = Infinity;
    for (const id of openSet) {
      const f = fScore.get(id) ?? Infinity;
      if (f < lowestF) {
        lowestF = f;
        currentId = id;
      }
    }

    if (!currentId) break;
    if (currentId === goal.id) {
      const chain: Vec3[] = [];
      let cursor: string | undefined = currentId;
      while (cursor) {
        const node = NAV_NODES.get(cursor);
        if (node) chain.unshift({ x: node.x, y: node.y, z: node.z });
        cursor = cameFrom.get(cursor);
      }
      while (
        chain.length >= 2 &&
        isPointAlongSegment(fromPos, chain[0], chain[1], 1.12) &&
        (!options.walls || isWalkSegmentClear(fromPos, chain[1], options.walls, 0.36))
      ) {
        chain.shift();
      }
      if (
        chain.length >= 2 &&
        isPointAlongSegment(
          toPos,
          chain[chain.length - 2],
          chain[chain.length - 1],
          0.92,
        ) &&
        (!options.walls ||
          isWalkSegmentClear(chain[chain.length - 2], toPos, options.walls, 0.36))
      ) {
        chain.pop();
      }
      return chain;
    }

    openSet.delete(currentId);
    const current = NAV_NODES.get(currentId);
    if (!current) continue;

    for (const neighborId of current.neighbors) {
      const neighbor = NAV_NODES.get(neighborId);
      if (!neighbor || !isNodeAllowed(neighbor, options)) continue;

      const tentativeG =
        (gScore.get(currentId) ?? Infinity) + dist3(current, neighbor);
      if (tentativeG < (gScore.get(neighborId) ?? Infinity)) {
        cameFrom.set(neighborId, currentId);
        gScore.set(neighborId, tentativeG);
        fScore.set(neighborId, tentativeG + dist3(neighbor, goal));
        openSet.add(neighborId);
      }
    }
  }

  return [{ x: goal.x, y: goal.y, z: goal.z }];
}
