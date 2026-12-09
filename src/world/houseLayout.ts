import type {
  DoorDef,
  FloorId,
  HidingSpot,
  InteractableTarget,
  RampZone,
  RoomId,
  Vec3,
  WallBox,
  WorldItem,
} from '../types/game';
import { ITEM_LABELS } from '../types/game';

export const FLOOR_2F_Y = 4.0;
export const CEILING_2F_Y = 7.4;
export const FLOOR_1F_Y = 0.0;
export const CEILING_1F_Y = 3.6;
export const FLOOR_B1_Y = -4.0;
export const CEILING_B1_Y = -0.4;
export const WALL_THICK = 0.24;

export const PLAYER_START_SPAWN: Vec3 = {
  x: 0,
  y: FLOOR_2F_Y,
  z: 5.5,
};

export interface FullHouseWorldSpec {
  walls: WallBox[];
  ramps: RampZone[];
  doors: DoorDef[];
  hidingSpots: HidingSpot[];
  interactables: InteractableTarget[];
  items: WorldItem[];
}

export function getFloorFromY(y: number): { id: FloorId; label: string } {
  if (y >= 2.2) return { id: '2F', label: '2층' };
  if (y >= -2.0) return { id: '1F', label: '1층' };
  return { id: 'B1', label: '지하' };
}

export function getRoomAtPosition(pos: Vec3): RoomId | null {
  const { x, y, z } = pos;
  if (y >= 2.2) {
    if (x >= -3.1 && x <= 3.1 && z >= 2.0) return 'start_room';
    if (x < -9.0) return 'master_bedroom';
    if (x > 9.0) return 'prison';
    if (x >= 4.0 && x <= 9.0 && z >= 2.0) return 'bathroom_2f';
    return 'hallway_2f';
  }
  if (y >= -2.0) {
    if (x < -8.0) return 'kitchen';
    if (z >= 2.0 && x < -0.3) return 'granny_bedroom';
    if (z >= 2.0 && x >= -0.3) return 'empty_room';
    return 'living_room';
  }
  if (z >= 4.0 && x <= 3.2) return 'knife_room';
  if (z >= 4.0 && x >= 4.8) return 'storage_room';
  return 'basement_hall';
}

export function createFullHouseWorldSpec(): FullHouseWorldSpec {
  const halfT = WALL_THICK / 2;
  const f2 = FLOOR_2F_Y;
  const c2 = CEILING_2F_Y;
  const f1 = FLOOR_1F_Y;
  const c1 = CEILING_1F_Y;
  const b1 = FLOOR_B1_Y;
  const cb1 = CEILING_B1_Y;

  const walls: WallBox[] = [
    // =====================================================================
    // 2F START ROOM (X in [-3, +3], Z in [+2, +8])
    // =====================================================================
    { id: 'start_south_wall', minX: -3.12, maxX: 3.12, minZ: 8.0 - halfT, maxZ: 8.0 + halfT, minY: f2, maxY: c2, solid: true },
    { id: 'start_west_wall', minX: -3.0 - halfT, maxX: -3.0 + halfT, minZ: 2.0, maxZ: 8.12, minY: f2, maxY: c2, solid: true },
    { id: 'start_east_wall', minX: 3.0 - halfT, maxX: 3.0 + halfT, minZ: 2.0, maxZ: 8.12, minY: f2, maxY: c2, solid: true },
    { id: 'start_north_left', minX: -3.12, maxX: -0.65, minZ: 2.0 - halfT, maxZ: 2.0 + halfT, minY: f2, maxY: c2, solid: true },
    { id: 'start_north_right', minX: 0.65, maxX: 3.12, minZ: 2.0 - halfT, maxZ: 2.0 + halfT, minY: f2, maxY: c2, solid: true },
    { id: 'door_wall_start', minX: -0.65, maxX: 0.65, minZ: 2.0 - halfT, maxZ: 2.0 + halfT, minY: f2, maxY: f2 + 2.35, solid: true },

    // Start room furniture
    { id: 'furniture_start_bed', minX: -2.85, maxX: -1.35, minZ: 4.9, maxZ: 6.95, minY: f2, maxY: f2 + 1.0, solid: true },
    { id: 'furniture_start_locker', minX: 2.05, maxX: 2.86, minZ: 5.0, maxZ: 6.3, minY: f2, maxY: f2 + 2.15, solid: true },
    { id: 'furniture_start_desk', minX: -2.86, maxX: -1.55, minZ: 2.45, maxZ: 3.9, minY: f2, maxY: f2 + 1.1, solid: true },

    // =====================================================================
    // 2F HALLWAY (X in [-9, +9], Z in [-2, +2])
    // =====================================================================
    // West wall split for Master Bedroom door Z in [-0.65, +0.65]
    { id: 'hall2_west_n', minX: -9.0 - halfT, maxX: -9.0 + halfT, minZ: -3.62, maxZ: -0.65, minY: f2, maxY: c2, solid: true },
    { id: 'hall2_west_s', minX: -9.0 - halfT, maxX: -9.0 + halfT, minZ: 0.65, maxZ: 3.62, minY: f2, maxY: c2, solid: true },
    { id: 'door_wall_master', minX: -9.0 - halfT, maxX: -9.0 + halfT, minZ: -0.65, maxZ: 0.65, minY: f2, maxY: f2 + 2.35, solid: true },

    // East wall split for Prison door Z in [-0.65, +0.65]
    { id: 'hall2_east_n', minX: 9.0 - halfT, maxX: 9.0 + halfT, minZ: -3.12, maxZ: -0.65, minY: f2, maxY: c2, solid: true },
    { id: 'hall2_east_s', minX: 9.0 - halfT, maxX: 9.0 + halfT, minZ: 0.65, maxZ: 3.12, minY: f2, maxY: c2, solid: true },
    { id: 'door_wall_prison', minX: 9.0 - halfT, maxX: 9.0 + halfT, minZ: -0.65, maxZ: 0.65, minY: f2, maxY: f2 + 2.35, solid: true },

    // North wall split for 2F->1F stairs X in [+5.2, +7.6]
    { id: 'hall2_north_left', minX: -9.12, maxX: 5.2, minZ: -2.0 - halfT, maxZ: -2.0 + halfT, minY: f2, maxY: c2, solid: true },
    { id: 'hall2_north_right', minX: 7.6, maxX: 9.12, minZ: -2.0 - halfT, maxZ: -2.0 + halfT, minY: f2, maxY: c2, solid: true },

    // South wall segments + Bathroom door X in [+5.75, +7.05]
    { id: 'hall2_south_w', minX: -9.12, maxX: -3.0, minZ: 2.0 - halfT, maxZ: 2.0 + halfT, minY: f2, maxY: c2, solid: true },
    { id: 'hall2_south_m', minX: 3.0, maxX: 5.75, minZ: 2.0 - halfT, maxZ: 2.0 + halfT, minY: f2, maxY: c2, solid: true },
    { id: 'hall2_south_e', minX: 7.05, maxX: 9.12, minZ: 2.0 - halfT, maxZ: 2.0 + halfT, minY: f2, maxY: c2, solid: true },
    { id: 'door_wall_bath', minX: 5.75, maxX: 7.05, minZ: 2.0 - halfT, maxZ: 2.0 + halfT, minY: f2, maxY: f2 + 2.35, solid: true },

    // =====================================================================
    // 2F MASTER BEDROOM (X in [-16, -9], Z in [-3.5, +3.5])
    // =====================================================================
    { id: 'master_west', minX: -16.0 - halfT, maxX: -16.0 + halfT, minZ: -3.62, maxZ: 3.62, minY: f2, maxY: c2, solid: true },
    { id: 'master_north', minX: -16.12, maxX: -8.88, minZ: -3.5 - halfT, maxZ: -3.5 + halfT, minY: f2, maxY: c2, solid: true },
    { id: 'master_south', minX: -16.12, maxX: -8.88, minZ: 3.5 - halfT, maxZ: 3.5 + halfT, minY: f2, maxY: c2, solid: true },
    { id: 'furniture_master_bed', minX: -15.4, maxX: -13.1, minZ: -2.6, maxZ: -0.6, minY: f2, maxY: f2 + 1.1, solid: true },
    { id: 'furniture_master_locker', minX: -15.4, maxX: -14.4, minZ: 1.65, maxZ: 3.0, minY: f2, maxY: f2 + 2.15, solid: true },
    { id: 'furniture_master_dresser', minX: -12.6, maxX: -11.0, minZ: -3.3, maxZ: -2.45, minY: f2, maxY: f2 + 1.2, solid: true },

    // =====================================================================
    // 2F PRISON (X in [+9, +19], Z in [-3, +3])
    // =====================================================================
    { id: 'prison_east', minX: 19.0 - halfT, maxX: 19.0 + halfT, minZ: -3.12, maxZ: 3.12, minY: f2, maxY: c2, solid: true },
    { id: 'prison_north', minX: 8.88, maxX: 19.12, minZ: -3.0 - halfT, maxZ: -3.0 + halfT, minY: f2, maxY: c2, solid: true },
    { id: 'prison_south', minX: 8.88, maxX: 19.12, minZ: 3.0 - halfT, maxZ: 3.0 + halfT, minY: f2, maxY: c2, solid: true },
    { id: 'furniture_prison_pedestal', minX: 17.2, maxX: 18.1, minZ: -0.45, maxZ: 0.45, minY: f2, maxY: f2 + 1.2, solid: true },

    // =====================================================================
    // 2F BLOODY BATHROOM (X in [+4, +9], Z in [+2, +8])
    // =====================================================================
    { id: 'bath_west', minX: 4.0 - halfT, maxX: 4.0 + halfT, minZ: 2.0, maxZ: 8.12, minY: f2, maxY: c2, solid: true },
    { id: 'bath_east', minX: 9.0 - halfT, maxX: 9.0 + halfT, minZ: 2.0, maxZ: 8.12, minY: f2, maxY: c2, solid: true },
    { id: 'bath_south', minX: 3.88, maxX: 9.12, minZ: 8.0 - halfT, maxZ: 8.0 + halfT, minY: f2, maxY: c2, solid: true },
    { id: 'furniture_bath_tub', minX: 7.25, maxX: 8.78, minZ: 4.15, maxZ: 6.85, minY: f2, maxY: f2 + 0.85, solid: true },
    { id: 'furniture_bath_sink', minX: 4.2, maxX: 4.9, minZ: 3.85, maxZ: 5.05, minY: f2, maxY: f2 + 1.0, solid: true },

    // =====================================================================
    // 2F -> 1F WOODEN STAIR SHAFT WALLS (Y: 0.0 -> 7.4)
    // =====================================================================
    { id: 'stair21_west', minX: 5.2 - halfT, maxX: 5.2 + halfT, minZ: -10.0, maxZ: -2.0, minY: f1, maxY: c2, solid: true },
    { id: 'stair21_east', minX: 7.6 - halfT, maxX: 7.6 + halfT, minZ: -10.0, maxZ: -2.0, minY: f1, maxY: c2, solid: true },

    // =====================================================================
    // 1F LIVING ROOM & STAIR LANDING (Y: 0.0 -> 3.6)
    // =====================================================================
    { id: 'f1_north_wall', minX: -8.12, maxX: 8.62, minZ: -12.5 - halfT, maxZ: -12.5 + halfT, minY: f1, maxY: c1, solid: true },
    // East wall of living room south of stair opening Z in [-10.0, +2.0]
    { id: 'f1_east_main', minX: 5.2 - halfT, maxX: 5.2 + halfT, minZ: -10.0, maxZ: 2.12, minY: f1, maxY: c1, solid: true },
    // East landing south cap
    { id: 'f1_landing_south', minX: 7.48, maxX: 8.62, minZ: -9.8 - halfT, maxZ: -9.8 + halfT, minY: f1, maxY: c1, solid: true },
    // East wall north stub above basement stairs
    { id: 'f1_landing_east_n', minX: 8.5 - halfT, maxX: 8.5 + halfT, minZ: -12.62, maxZ: -12.2, minY: f1, maxY: c1, solid: true },

    // West wall split for Kitchen door Z in [-6.15, -4.85]
    { id: 'f1_west_n', minX: -8.0 - halfT, maxX: -8.0 + halfT, minZ: -12.62, maxZ: -6.15, minY: f1, maxY: c1, solid: true },
    { id: 'f1_west_m', minX: -8.0 - halfT, maxX: -8.0 + halfT, minZ: -4.85, maxZ: 2.12, minY: f1, maxY: c1, solid: true },
    { id: 'door_wall_kitchen', minX: -8.0 - halfT, maxX: -8.0 + halfT, minZ: -6.15, maxZ: -4.85, minY: f1, maxY: f1 + 2.35, solid: true },

    // South wall separating Living Room from Granny Bedroom & Empty Room
    { id: 'f1_south_w', minX: -8.12, maxX: -4.9, minZ: 2.0 - halfT, maxZ: 2.0 + halfT, minY: f1, maxY: c1, solid: true },
    { id: 'door_wall_granny', minX: -4.9, maxX: -3.6, minZ: 2.0 - halfT, maxZ: 2.0 + halfT, minY: f1, maxY: f1 + 2.35, solid: true },
    { id: 'f1_south_m', minX: -3.6, maxX: 1.85, minZ: 2.0 - halfT, maxZ: 2.0 + halfT, minY: f1, maxY: c1, solid: true },
    { id: 'door_wall_empty', minX: 1.85, maxX: 3.15, minZ: 2.0 - halfT, maxZ: 2.0 + halfT, minY: f1, maxY: f1 + 2.35, solid: true },
    { id: 'f1_south_e', minX: 3.15, maxX: 5.32, minZ: 2.0 - halfT, maxZ: 2.0 + halfT, minY: f1, maxY: c1, solid: true },

    // Living room furniture
    { id: 'furniture_f1_sofa', minX: -2.8, maxX: -0.2, minZ: -3.2, maxZ: -2.1, minY: f1, maxY: f1 + 1.0, solid: true },
    { id: 'furniture_f1_tv', minX: -2.25, maxX: -0.75, minZ: -8.15, maxZ: -7.15, minY: f1, maxY: f1 + 1.35, solid: true },

    // =====================================================================
    // 1F KITCHEN (X in [-16, -8], Z in [-10.5, -1.0])
    // =====================================================================
    { id: 'kitchen_west', minX: -16.0 - halfT, maxX: -16.0 + halfT, minZ: -10.62, maxZ: -0.88, minY: f1, maxY: c1, solid: true },
    { id: 'kitchen_north', minX: -16.12, maxX: -7.88, minZ: -10.5 - halfT, maxZ: -10.5 + halfT, minY: f1, maxY: c1, solid: true },
    { id: 'kitchen_south', minX: -16.12, maxX: -7.88, minZ: -1.0 - halfT, maxZ: -1.0 + halfT, minY: f1, maxY: c1, solid: true },
    { id: 'furniture_kitchen_table', minX: -12.9, maxX: -11.1, minZ: -6.4, maxZ: -4.8, minY: f1, maxY: f1 + 0.95, solid: true },
    { id: 'furniture_kitchen_counter', minX: -15.85, maxX: -14.85, minZ: -9.5, maxZ: -2.0, minY: f1, maxY: f1 + 1.05, solid: true },

    // =====================================================================
    // 1F GRANNY BEDROOM (X in [-8, -0.35], Z in [+2, +9])
    // =====================================================================
    { id: 'granny_west', minX: -8.0 - halfT, maxX: -8.0 + halfT, minZ: 2.0, maxZ: 9.12, minY: f1, maxY: c1, solid: true },
    { id: 'granny_east', minX: -0.35 - halfT, maxX: -0.35 + halfT, minZ: 2.0, maxZ: 9.12, minY: f1, maxY: c1, solid: true },
    { id: 'granny_south', minX: -8.12, maxX: 5.32, minZ: 9.0 - halfT, maxZ: 9.0 + halfT, minY: f1, maxY: c1, solid: true },
    { id: 'furniture_granny_bed', minX: -7.35, maxX: -5.15, minZ: 5.5, maxZ: 7.7, minY: f1, maxY: f1 + 1.05, solid: true },

    // =====================================================================
    // 1F EMPTY ROOM (X in [-0.35, +5.2], Z in [+2, +9])
    // =====================================================================
    { id: 'empty_east', minX: 5.2 - halfT, maxX: 5.2 + halfT, minZ: 2.0, maxZ: 9.12, minY: f1, maxY: c1, solid: true },

    // =====================================================================
    // 1F -> B1 BASEMENT STAIR SHAFT WALLS (Y: -4.0 -> +3.6)
    // =====================================================================
    { id: 'stair1b_north', minX: 8.5, maxX: 18.62, minZ: -12.2 - halfT, maxZ: -12.2 + halfT, minY: b1, maxY: c1, solid: true },
    { id: 'stair1b_south', minX: 8.5, maxX: 16.5, minZ: -9.8 - halfT, maxZ: -9.8 + halfT, minY: b1, maxY: c1, solid: true },

    // =====================================================================
    // B1 BASEMENT HALL & GARAGE (X in [-8, +18.5], Z in [-9.8, +4.0])
    // =====================================================================
    { id: 'b1_west', minX: -8.0 - halfT, maxX: -8.0 + halfT, minZ: -9.92, maxZ: 4.12, minY: b1, maxY: cb1, solid: true },
    { id: 'b1_east', minX: 18.5 - halfT, maxX: 18.5 + halfT, minZ: -12.32, maxZ: 4.12, minY: b1, maxY: cb1, solid: true },
    { id: 'b1_north_hall', minX: -8.12, maxX: 8.62, minZ: -9.8 - halfT, maxZ: -9.8 + halfT, minY: b1, maxY: cb1, solid: true },

    // B1 South wall split for Knife Room (X in [-2.65, -1.35]) and Storage Room (X in [+9.35, +10.65])
    { id: 'b1_south_1', minX: -8.12, maxX: -2.65, minZ: 4.0 - halfT, maxZ: 4.0 + halfT, minY: b1, maxY: cb1, solid: true },
    { id: 'door_wall_knife', minX: -2.65, maxX: -1.35, minZ: 4.0 - halfT, maxZ: 4.0 + halfT, minY: b1, maxY: b1 + 2.35, solid: true },
    { id: 'b1_south_2', minX: -1.35, maxX: 9.35, minZ: 4.0 - halfT, maxZ: 4.0 + halfT, minY: b1, maxY: cb1, solid: true },
    { id: 'door_wall_storage', minX: 9.35, maxX: 10.65, minZ: 4.0 - halfT, maxZ: 4.0 + halfT, minY: b1, maxY: b1 + 2.35, solid: true },
    { id: 'b1_south_3', minX: 10.65, maxX: 18.62, minZ: 4.0 - halfT, maxZ: 4.0 + halfT, minY: b1, maxY: cb1, solid: true },

    // Escape Car collider in B1 Garage (X in [-5.3, +0.1], Z in [-5.4, -3.0])
    { id: 'furniture_escape_car', minX: -5.3, maxX: 0.1, minZ: -5.4, maxZ: -3.0, minY: b1, maxY: b1 + 1.5, solid: true },

    // =====================================================================
    // B1 ROOM 1: KNIFE GAUNTLET (X in [-7, +3], Z in [+4, +14])
    // =====================================================================
    { id: 'knife_west', minX: -7.0 - halfT, maxX: -7.0 + halfT, minZ: 4.0, maxZ: 14.12, minY: b1, maxY: cb1, solid: true },
    { id: 'knife_east', minX: 3.0 - halfT, maxX: 3.0 + halfT, minZ: 4.0, maxZ: 14.12, minY: b1, maxY: cb1, solid: true },
    { id: 'knife_south', minX: -7.12, maxX: 3.12, minZ: 14.0 - halfT, maxZ: 14.0 + halfT, minY: b1, maxY: cb1, solid: true },
    { id: 'furniture_teddy', minX: -2.6, maxX: -1.4, minZ: 12.1, maxZ: 13.1, minY: b1, maxY: b1 + 1.1, solid: true },

    // =====================================================================
    // B1 ROOM 2: STORAGE ROOM (X in [+5, +15], Z in [+4, +13])
    // =====================================================================
    { id: 'storage_west', minX: 5.0 - halfT, maxX: 5.0 + halfT, minZ: 4.0, maxZ: 13.12, minY: b1, maxY: cb1, solid: true },
    { id: 'storage_east', minX: 15.0 - halfT, maxX: 15.0 + halfT, minZ: 4.0, maxZ: 13.12, minY: b1, maxY: cb1, solid: true },
    { id: 'storage_south', minX: 4.88, maxX: 15.12, minZ: 13.0 - halfT, maxZ: 13.0 + halfT, minY: b1, maxY: cb1, solid: true },
    { id: 'furniture_storage_cot', minX: 6.2, maxX: 8.6, minZ: 8.2, maxZ: 9.6, minY: b1, maxY: b1 + 0.9, solid: true },
    { id: 'furniture_storage_crate', minX: 12.4, maxX: 14.1, minZ: 10.6, maxZ: 12.1, minY: b1, maxY: b1 + 0.9, solid: true },
  ];

  const ramps: RampZone[] = [
    {
      id: 'stairs_2f_1f',
      axis: 'z',
      minX: 5.2,
      maxX: 7.6,
      minZ: -10.15,
      maxZ: -1.85,
      startPos: -2.0,
      endPos: -10.0,
      startY: f2,
      endY: f1,
      creaky: true,
    },
    {
      id: 'stairs_1f_b1',
      axis: 'x',
      minX: 8.35,
      maxX: 16.65,
      minZ: -12.2,
      maxZ: -9.8,
      startPos: 8.5,
      endPos: 16.5,
      startY: f1,
      endY: b1,
      creaky: false,
    },
  ];

  const doors: DoorDef[] = [
    { id: 'start_room_door', label: '방문', hingePos: { x: -0.64, y: f2, z: 2.0 }, width: 1.28, height: 2.32, axis: 'x', openDir: 1, isOpen: false, wallId: 'door_wall_start' },
    { id: 'master_door', label: '안방 문', hingePos: { x: -9.0, y: f2, z: -0.64 }, width: 1.28, height: 2.32, axis: 'z', openDir: -1, isOpen: false, wallId: 'door_wall_master' },
    { id: 'prison_door', label: '감옥 철문', hingePos: { x: 9.0, y: f2, z: -0.64 }, width: 1.28, height: 2.32, axis: 'z', openDir: 1, isOpen: false, wallId: 'door_wall_prison' },
    { id: 'bathroom_door', label: '화장실 문', hingePos: { x: 5.76, y: f2, z: 2.0 }, width: 1.28, height: 2.32, axis: 'x', openDir: -1, isOpen: false, wallId: 'door_wall_bath' },
    { id: 'kitchen_door', label: '주방 문', hingePos: { x: -8.0, y: f1, z: -6.14 }, width: 1.28, height: 2.32, axis: 'z', openDir: -1, isOpen: false, wallId: 'door_wall_kitchen' },
    { id: 'granny_door', label: '할머니 침실 문', hingePos: { x: -4.89, y: f1, z: 2.0 }, width: 1.28, height: 2.32, axis: 'x', openDir: -1, isOpen: false, wallId: 'door_wall_granny' },
    { id: 'empty_door', label: '공실 문', hingePos: { x: 1.86, y: f1, z: 2.0 }, width: 1.28, height: 2.32, axis: 'x', openDir: -1, isOpen: false, wallId: 'door_wall_empty' },
    { id: 'knife_door', label: '지하 칼 방 문', hingePos: { x: -2.64, y: b1, z: 4.0 }, width: 1.28, height: 2.32, axis: 'x', openDir: 1, isOpen: false, wallId: 'door_wall_knife' },
    { id: 'storage_door', label: '지하 창고 문', hingePos: { x: 9.36, y: b1, z: 4.0 }, width: 1.28, height: 2.32, axis: 'x', openDir: 1, isOpen: false, wallId: 'door_wall_storage' },
  ];

  const hidingSpots: HidingSpot[] = [
    {
      id: 'start_bed',
      type: 'bed',
      label: '침대 아래 숨기',
      floorY: f2,
      interactPos: { x: -1.45, y: f2 + 0.55, z: 5.9 },
      hideCameraPos: { x: -2.0, y: f2 + 0.36, z: 5.9 },
      hideLookTarget: { x: 0.2, y: f2 + 0.65, z: 3.4 },
      exitPos: { x: -0.9, y: f2, z: 5.9 },
    },
    {
      id: 'start_locker',
      type: 'locker',
      label: '사물함에 숨기',
      floorY: f2,
      interactPos: { x: 2.05, y: f2 + 1.25, z: 5.65 },
      hideCameraPos: { x: 2.42, y: f2 + 1.52, z: 5.65 },
      hideLookTarget: { x: -0.2, y: f2 + 1.35, z: 4.5 },
      exitPos: { x: 1.48, y: f2, z: 5.65 },
    },
    {
      id: 'master_bed',
      type: 'bed',
      label: '큰 침대 아래 숨기',
      floorY: f2,
      interactPos: { x: -13.1, y: f2 + 0.55, z: -1.6 },
      hideCameraPos: { x: -14.1, y: f2 + 0.36, z: -1.6 },
      hideLookTarget: { x: -9.5, y: f2 + 0.7, z: -0.3 },
      exitPos: { x: -12.4, y: f2, z: -1.6 },
    },
    {
      id: 'master_locker',
      type: 'locker',
      label: '안방 사물함에 숨기',
      floorY: f2,
      interactPos: { x: -14.4, y: f2 + 1.25, z: 2.35 },
      hideCameraPos: { x: -14.9, y: f2 + 1.52, z: 2.35 },
      hideLookTarget: { x: -10.0, y: f2 + 1.35, z: 0.2 },
      exitPos: { x: -13.7, y: f2, z: 2.35 },
    },
  ];

  const items: WorldItem[] = [
    { id: 'key1', label: ITEM_LABELS.key1, x: -11.8, y: f2 + 0.94, z: -2.42, visible: false, pickedUp: false },
    { id: 'needle', label: ITEM_LABELS.needle, x: 17.55, y: f2 + 0.96, z: 0, visible: false, pickedUp: false },
    { id: 'key2', label: ITEM_LABELS.key2, x: -2.0, y: b1 + 0.32, z: 13.35, visible: false, pickedUp: false },
    { id: 'water_jug', label: ITEM_LABELS.water_jug, x: 13.2, y: b1 + 0.95, z: 11.35, visible: true, pickedUp: false },
    { id: 'car_key', label: ITEM_LABELS.car_key, x: 5.8, y: b1 + 1.25, z: -9.35, visible: false, pickedUp: false },
  ];

  const interactables: InteractableTarget[] = [
    // Doors
    { id: 'interact_start_door', kind: 'door', label: '방문 열기', worldPos: { x: 0, y: f2 + 1.45, z: 2.0 }, radius: 2.6, doorId: 'start_room_door' },
    { id: 'interact_master_door', kind: 'door', label: '안방 문 열기', worldPos: { x: -9.0, y: f2 + 1.45, z: 0 }, radius: 2.6, doorId: 'master_door' },
    { id: 'interact_prison_door', kind: 'door', label: '감옥 문 열기', worldPos: { x: 9.0, y: f2 + 1.45, z: 0 }, radius: 2.6, doorId: 'prison_door' },
    { id: 'interact_bath_door', kind: 'door', label: '화장실 문 열기', worldPos: { x: 6.4, y: f2 + 1.45, z: 2.0 }, radius: 2.6, doorId: 'bathroom_door' },
    { id: 'interact_kitchen_door', kind: 'door', label: '주방 문 열기', worldPos: { x: -8.0, y: f1 + 1.45, z: -5.5 }, radius: 2.6, doorId: 'kitchen_door' },
    { id: 'interact_granny_door', kind: 'door', label: '할머니 침실 문 열기', worldPos: { x: -4.25, y: f1 + 1.45, z: 2.0 }, radius: 2.6, doorId: 'granny_door' },
    { id: 'interact_empty_door', kind: 'door', label: '공실 문 열기', worldPos: { x: 2.5, y: f1 + 1.45, z: 2.0 }, radius: 2.6, doorId: 'empty_door' },
    { id: 'interact_knife_door', kind: 'door', label: '칼 방 문 열기', worldPos: { x: -2.0, y: b1 + 1.45, z: 4.0 }, radius: 2.6, doorId: 'knife_door' },
    { id: 'interact_storage_door', kind: 'door', label: '창고 문 열기', worldPos: { x: 10.0, y: b1 + 1.45, z: 4.0 }, radius: 2.6, doorId: 'storage_door' },

    // Hiding Spots
    { id: 'interact_start_bed', kind: 'hide', label: '침대 아래 숨기', worldPos: { x: -1.45, y: f2 + 0.55, z: 5.9 }, radius: 2.6, hidingSpotId: 'start_bed' },
    { id: 'interact_start_locker', kind: 'hide', label: '사물함에 숨기', worldPos: { x: 2.05, y: f2 + 1.25, z: 5.65 }, radius: 2.6, hidingSpotId: 'start_locker' },
    { id: 'interact_master_bed', kind: 'hide', label: '큰 침대 아래 숨기', worldPos: { x: -13.1, y: f2 + 0.55, z: -1.6 }, radius: 2.7, hidingSpotId: 'master_bed' },
    { id: 'interact_master_locker', kind: 'hide', label: '안방 사물함에 숨기', worldPos: { x: -14.4, y: f2 + 1.25, z: 2.35 }, radius: 2.7, hidingSpotId: 'master_locker' },

    // 2F Room Gimmicks
    { id: 'interact_start_note', kind: 'note', label: '책상 위 낡은 메모 읽기', worldPos: { x: -2.05, y: f2 + 0.92, z: 3.15 }, radius: 2.5 },
    { id: 'interact_master_dresser', kind: 'dresser', label: '화장대 서랍 열기', worldPos: { x: -11.8, y: f2 + 1.0, z: -2.5 }, radius: 2.7, active: true },
    { id: 'interact_prison_button', kind: 'prison_button', label: '감옥 안전 버튼 누르기', worldPos: { x: 8.8, y: f2 + 1.35, z: -1.35 }, radius: 2.7, active: true },
    { id: 'interact_prison_vase', kind: 'vase', label: '꽃병 깨뜨리기', worldPos: { x: 17.55, y: f2 + 1.1, z: 0 }, radius: 2.6, active: true },
    { id: 'interact_bath_tub', kind: 'bathtub', label: '욕조 안에 숨기', worldPos: { x: 7.35, y: f2 + 0.75, z: 5.5 }, radius: 2.6, active: true },

    // 1F Room Gimmicks
    { id: 'interact_kitchen_knife', kind: 'kitchen_knife', label: '식칼 집어보기', worldPos: { x: -11.8, y: f1 + 0.95, z: -5.4 }, radius: 2.5, active: true },
    { id: 'interact_kitchen_sink', kind: 'kitchen_sink', label: '주방 씽크대 확인', worldPos: { x: -15.1, y: f1 + 1.0, z: -3.2 }, radius: 2.6, active: true },
    { id: 'interact_electric_blanket', kind: 'electric_blanket', label: '전기장판 온도 조절', worldPos: { x: -5.25, y: f1 + 0.9, z: 6.4 }, radius: 2.7, active: true },
    { id: 'interact_empty_switch', kind: 'light_switch', label: '전등 스위치 켜기', worldPos: { x: 1.48, y: f1 + 1.35, z: 2.2 }, radius: 2.6, active: true },
    { id: 'interact_crt_tv', kind: 'crt_tv', label: '오래된 TV 전원 누르기', worldPos: { x: -1.5, y: f1 + 1.1, z: -7.2 }, radius: 2.8, active: true },

    // B1 Room Gimmicks
    { id: 'interact_teddy_bear', kind: 'teddy_bear', label: '곰인형 밀어보기', worldPos: { x: -2.0, y: b1 + 0.8, z: 12.3 }, radius: 2.7, active: true },
    { id: 'interact_lockbox', kind: 'lockbox', label: '열쇠 꽂는 장치 사용하기', worldPos: { x: 5.8, y: b1 + 1.35, z: -9.5 }, radius: 2.7, active: true },
    { id: 'interact_car_ignition', kind: 'car_ignition', label: '자동차 운전석 확인', worldPos: { x: -2.5, y: b1 + 1.1, z: -3.0 }, radius: 2.8, active: true },
    { id: 'interact_car_trunk', kind: 'car_trunk', label: '자동차 트렁크 열기', worldPos: { x: 0.25, y: b1 + 1.0, z: -4.2 }, radius: 2.8, active: true },

    // Pickups (sync'd dynamically with WorldItem coordinates)
    ...items.map((item) => ({
      id: `pickup_${item.id}`,
      kind: 'pickup' as const,
      label: `${item.label} 줍기`,
      worldPos: { x: item.x, y: item.y, z: item.z },
      radius: 2.5,
      itemId: item.id,
      active: item.visible,
    })),
  ];

  return {
    walls,
    ramps,
    doors,
    hidingSpots,
    interactables,
    items,
  };
}

// Keep Stage 1 test compatibility alias if needed
export const createStage1WorldSpec = createFullHouseWorldSpec;
