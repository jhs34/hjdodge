import type { RoomId, Vec3 } from '../types/game';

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
}

const RAW_NODES: NavNode[] = [
  // =====================================================================
  // 2F (Y = 4.0)
  // =====================================================================
  { id: 'start_in', x: 0, y: 4.0, z: 4.2, room: 'start_room', neighbors: ['start_door'] },
  { id: 'start_door', x: 0, y: 4.0, z: 2.0, room: 'start_room', neighbors: ['start_in', 'hall_c'] },
  { id: 'hall_c', x: 0, y: 4.0, z: 0, room: 'hallway_2f', neighbors: ['start_door', 'hall_w', 'hall_e'] },
  { id: 'hall_w', x: -5.0, y: 4.0, z: 0, room: 'hallway_2f', neighbors: ['hall_c', 'master_door'] },
  { id: 'master_door', x: -9.0, y: 4.0, z: 0, room: 'master_bedroom', neighbors: ['hall_w', 'master_in'] },
  { id: 'master_in', x: -11.4, y: 4.0, z: 0, room: 'master_bedroom', neighbors: ['master_door'] },
  { id: 'hall_e', x: 6.4, y: 4.0, z: 0, room: 'hallway_2f', neighbors: ['hall_c', 'prison_door', 'bath_door', 's21_top'] },
  { id: 'prison_door', x: 9.0, y: 4.0, z: 0, room: 'prison', neighbors: ['hall_e', 'prison_pre'] },
  { id: 'prison_pre', x: 10.1, y: 4.0, z: 0, room: 'prison', neighbors: ['prison_door', 'prison_far'] },
  { id: 'prison_far', x: 15.5, y: 4.0, z: 0, room: 'prison', neighbors: ['prison_pre'] },
  { id: 'bath_door', x: 6.4, y: 4.0, z: 2.0, room: 'bathroom_2f', neighbors: ['hall_e', 'bath_in'] },
  { id: 'bath_in', x: 6.0, y: 4.0, z: 4.5, room: 'bathroom_2f', neighbors: ['bath_door'] },

  // =====================================================================
  // STAIRS 2F <-> 1F
  // =====================================================================
  { id: 's21_top', x: 6.4, y: 4.0, z: -2.0, room: 'hallway_2f', neighbors: ['hall_e', 's21_mid'] },
  { id: 's21_mid', x: 6.4, y: 2.0, z: -6.0, room: 'hallway_2f', neighbors: ['s21_top', 's21_bot'] },
  { id: 's21_bot', x: 6.4, y: 0.0, z: -10.4, room: 'living_room', neighbors: ['s21_mid', 'f1_land'] },

  // =====================================================================
  // 1F (Y = 0.0)
  // =====================================================================
  { id: 'f1_land', x: 6.4, y: 0.0, z: -11.0, room: 'living_room', neighbors: ['s21_bot', 'f1_ne', 's1b_top'] },
  { id: 'f1_ne', x: 3.2, y: 0.0, z: -10.8, room: 'living_room', neighbors: ['f1_land', 'f1_living_n', 'f1_living_e'] },
  { id: 'f1_living_n', x: -1.5, y: 0.0, z: -10.2, room: 'living_room', neighbors: ['f1_ne', 'f1_living_w', 'f1_living_e'] },
  { id: 'f1_living_w', x: -5.5, y: 0.0, z: -5.5, room: 'living_room', neighbors: ['f1_living_n', 'f1_living_s', 'kitchen_door'] },
  { id: 'f1_living_e', x: 2.6, y: 0.0, z: -5.0, room: 'living_room', neighbors: ['f1_ne', 'f1_living_n', 'f1_living_s'] },
  { id: 'f1_living_s', x: -1.5, y: 0.0, z: 0.2, room: 'living_room', neighbors: ['f1_living_w', 'f1_living_e', 'granny_out', 'empty_out'] },
  { id: 'kitchen_door', x: -8.0, y: 0.0, z: -5.5, room: 'kitchen', neighbors: ['f1_living_w', 'kitchen_in'] },
  { id: 'kitchen_in', x: -9.8, y: 0.0, z: -5.5, room: 'kitchen', neighbors: ['kitchen_door', 'kitchen_n'] },
  { id: 'kitchen_n', x: -11.8, y: 0.0, z: -2.8, room: 'kitchen', neighbors: ['kitchen_in', 'kitchen_sink'] },
  { id: 'kitchen_sink', x: -13.8, y: 0.0, z: -3.2, room: 'kitchen', neighbors: ['kitchen_n'] },
  { id: 'granny_out', x: -4.25, y: 0.0, z: 0.8, room: 'living_room', neighbors: ['f1_living_s', 'granny_door'] },
  { id: 'granny_door', x: -4.25, y: 0.0, z: 2.0, room: 'granny_bedroom', neighbors: ['granny_out', 'granny_in'] },
  { id: 'granny_in', x: -3.8, y: 0.0, z: 5.2, room: 'granny_bedroom', neighbors: ['granny_door'] },
  { id: 'empty_out', x: 2.5, y: 0.0, z: 0.8, room: 'living_room', neighbors: ['f1_living_s', 'empty_door'] },
  { id: 'empty_door', x: 2.5, y: 0.0, z: 2.0, room: 'empty_room', neighbors: ['empty_out', 'empty_in'] },
  { id: 'empty_in', x: 2.5, y: 0.0, z: 5.0, room: 'empty_room', neighbors: ['empty_door'] },

  // =====================================================================
  // STAIRS 1F <-> B1
  // =====================================================================
  { id: 's1b_top', x: 8.5, y: 0.0, z: -11.0, room: 'living_room', neighbors: ['f1_land', 's1b_mid'] },
  { id: 's1b_mid', x: 12.5, y: -2.0, z: -11.0, room: 'basement_hall', neighbors: ['s1b_top', 's1b_bot'] },
  { id: 's1b_bot', x: 16.8, y: -4.0, z: -11.0, room: 'basement_hall', neighbors: ['s1b_mid', 'b1_e'] },

  // =====================================================================
  // B1 (Y = -4.0)
  // =====================================================================
  { id: 'b1_e', x: 16.8, y: -4.0, z: -4.5, room: 'basement_hall', neighbors: ['s1b_bot', 'b1_c'] },
  { id: 'b1_c', x: 8.0, y: -4.0, z: -4.5, room: 'basement_hall', neighbors: ['b1_e', 'b1_garage', 'b1_south_e'] },
  { id: 'b1_garage', x: 2.2, y: -4.0, z: -4.2, room: 'basement_hall', neighbors: ['b1_c', 'b1_south_w'] },
  { id: 'b1_south_e', x: 10.0, y: -4.0, z: 1.5, room: 'basement_hall', neighbors: ['b1_c', 'b1_south_w', 'b1_storage_door'] },
  { id: 'b1_south_w', x: -2.0, y: -4.0, z: 1.5, room: 'basement_hall', neighbors: ['b1_garage', 'b1_south_e', 'b1_knife_door'] },
  { id: 'b1_knife_door', x: -2.0, y: -4.0, z: 4.0, room: 'knife_room', neighbors: ['b1_south_w', 'b1_knife_in'] },
  { id: 'b1_knife_in', x: -2.0, y: -4.0, z: 7.5, room: 'knife_room', neighbors: ['b1_knife_door'] },
  { id: 'b1_storage_door', x: 10.0, y: -4.0, z: 4.0, room: 'storage_room', neighbors: ['b1_south_e', 'b1_storage_in'] },
  { id: 'b1_storage_in', x: 10.0, y: -4.0, z: 7.2, room: 'storage_room', neighbors: ['b1_storage_door'] },
];

export const NAV_NODES: ReadonlyMap<string, NavNode> = new Map(
  RAW_NODES.map((n) => [n.id, n]),
);

export const PATROL_NODE_IDS = [
  'hall_c',
  'master_in',
  'hall_e',
  'f1_living_n',
  'kitchen_in',
  'f1_living_s',
  'b1_c',
  'b1_garage',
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

export function findNearestNavNode(
  pos: Vec3,
  options: NavQueryOptions = {},
): NavNode {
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
