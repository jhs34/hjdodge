import type {
  BatteryPickupDef,
  DoorDef,
  FloorId,
  HidingSpot,
  InteractableTarget,
  RampZone,
  RoomId,
  RoomLightSwitchDef,
  Vec3,
  WallBox,
  WorldItem,
} from '../types/game';
import { ITEM_LABELS } from '../types/game';

export const FLOOR_2F_Y = 4.0;
export const CEILING_2F_Y = 7.6;
export const FLOOR_1F_Y = 0.0;
export const CEILING_1F_Y = 3.6;
export const FLOOR_B1_Y = -4.0;
export const CEILING_B1_Y = -0.4;
export const WALL_THICK = 0.24;

export const PLAYER_START_SPAWN: Vec3 = {
  x: 0,
  y: FLOOR_2F_Y,
  z: 7.2,
};

export const GRANDFATHER_CLOCK_POS: Vec3 = {
  x: 6.45,
  y: FLOOR_1F_Y + 1.45,
  z: -5.6,
};

export interface FullHouseWorldSpec {
  walls: WallBox[];
  ramps: RampZone[];
  doors: DoorDef[];
  hidingSpots: HidingSpot[];
  interactables: InteractableTarget[];
  items: WorldItem[];
  lightSwitches: RoomLightSwitchDef[];
  batteries: BatteryPickupDef[];
}

export function getFloorFromY(y: number): { id: FloorId; label: string } {
  if (y >= 2.2) return { id: '2F', label: '2층' };
  if (y >= -2.0) return { id: '1F', label: '1층' };
  return { id: 'B1', label: '지하' };
}

export function getRoomAtPosition(pos: Vec3): RoomId | null {
  const { x, y, z } = pos;
  if (y >= 2.2) {
    if (x >= -4.2 && x <= 4.2 && z >= 2.8) return 'start_room';
    if (x < -12.0) return 'master_bedroom';
    if (x > 12.0) return 'prison';
    if (x >= 4.6 && x <= 12.0 && z >= 2.8) return 'bathroom_2f';
    return 'hallway_2f';
  }
  if (y >= -2.0) {
    if (x < -11.0) return 'kitchen';
    if (z >= 2.8 && x < -0.5) return 'granny_bedroom';
    if (z >= 2.8 && x >= -0.5) return 'empty_room';
    return 'living_room';
  }
  if (z >= 5.4 && x <= 4.2) return 'knife_room';
  if (z >= 5.4 && x >= 6.0) return 'storage_room';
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
    // 2F START ROOM (X in [-4.2, +4.2], Z in [+2.8, +10.4])
    // =====================================================================
    { id: 'start_south_wall', minX: -4.32, maxX: 4.32, minZ: 10.4 - halfT, maxZ: 10.4 + halfT, minY: f2, maxY: c2, solid: true },
    { id: 'start_west_wall', minX: -4.2 - halfT, maxX: -4.2 + halfT, minZ: 2.8, maxZ: 10.52, minY: f2, maxY: c2, solid: true },
    { id: 'start_east_wall', minX: 4.2 - halfT, maxX: 4.2 + halfT, minZ: 2.8, maxZ: 10.52, minY: f2, maxY: c2, solid: true },
    { id: 'start_north_left', minX: -4.32, maxX: -0.65, minZ: 2.8 - halfT, maxZ: 2.8 + halfT, minY: f2, maxY: c2, solid: true },
    { id: 'start_north_right', minX: 0.65, maxX: 4.32, minZ: 2.8 - halfT, maxZ: 2.8 + halfT, minY: f2, maxY: c2, solid: true },
    { id: 'door_wall_start', minX: -0.65, maxX: 0.65, minZ: 2.8 - halfT, maxZ: 2.8 + halfT, minY: f2, maxY: f2 + 2.35, solid: true },

    { id: 'furniture_start_bed', minX: -3.85, maxX: -2.35, minZ: 6.55, maxZ: 8.65, minY: f2, maxY: f2 + 1.0, solid: true },
    { id: 'furniture_start_locker', minX: 3.1, maxX: 4.05, minZ: 6.55, maxZ: 7.85, minY: f2, maxY: f2 + 2.15, solid: true },
    { id: 'furniture_start_desk', minX: -3.95, maxX: -2.45, minZ: 3.55, maxZ: 5.05, minY: f2, maxY: f2 + 1.1, solid: true },

    // =====================================================================
    // 2F HALLWAY & BACK LOOP PASSAGE
    // Hallway: X in [-12, +12], Z in [-2.8, +2.8]
    // Back Loop: X in [-12, +2.5], Z in [-5.4, -2.8] (Open arch at X in [-0.5, +2.1])
    // =====================================================================
    { id: 'hall2_west_s', minX: -12.0 - halfT, maxX: -12.0 + halfT, minZ: 0.65, maxZ: 5.12, minY: f2, maxY: c2, solid: true },
    { id: 'door_wall_master', minX: -12.0 - halfT, maxX: -12.0 + halfT, minZ: -0.65, maxZ: 0.65, minY: f2, maxY: f2 + 2.35, solid: true },
    { id: 'hall2_west_mid', minX: -12.0 - halfT, maxX: -12.0 + halfT, minZ: -3.45, maxZ: -0.65, minY: f2, maxY: c2, solid: true },
    { id: 'door_wall_master_side', minX: -12.0 - halfT, maxX: -12.0 + halfT, minZ: -4.75, maxZ: -3.45, minY: f2, maxY: f2 + 2.35, solid: true },
    { id: 'hall2_west_n', minX: -12.0 - halfT, maxX: -12.0 + halfT, minZ: -5.52, maxZ: -4.75, minY: f2, maxY: c2, solid: true },

    { id: 'hall2_east_n', minX: 12.0 - halfT, maxX: 12.0 + halfT, minZ: -4.32, maxZ: -0.65, minY: f2, maxY: c2, solid: true },
    { id: 'door_wall_prison', minX: 12.0 - halfT, maxX: 12.0 + halfT, minZ: -0.65, maxZ: 0.65, minY: f2, maxY: f2 + 2.35, solid: true },
    { id: 'hall2_east_s', minX: 12.0 - halfT, maxX: 12.0 + halfT, minZ: 0.65, maxZ: 4.32, minY: f2, maxY: c2, solid: true },

    // North divider of Main Hall (split at open arch [-0.5, +2.1] and 2F->1F stairs [+7.0, +9.8])
    { id: 'hall2_north_w', minX: -12.12, maxX: -0.5, minZ: -2.8 - halfT, maxZ: -2.8 + halfT, minY: f2, maxY: c2, solid: true },
    { id: 'hall2_north_m', minX: 2.1, maxX: 7.0, minZ: -2.8 - halfT, maxZ: -2.8 + halfT, minY: f2, maxY: c2, solid: true },
    { id: 'hall2_north_e', minX: 9.8, maxX: 12.12, minZ: -2.8 - halfT, maxZ: -2.8 + halfT, minY: f2, maxY: c2, solid: true },

    // Back Loop outer walls
    { id: 'back_loop_north', minX: -12.12, maxX: 2.62, minZ: -5.4 - halfT, maxZ: -5.4 + halfT, minY: f2, maxY: c2, solid: true },
    { id: 'back_loop_east', minX: 2.5 - halfT, maxX: 2.5 + halfT, minZ: -5.52, maxZ: -2.68, minY: f2, maxY: c2, solid: true },

    // South wall of 2F Hall + Bathroom door at X = +8.4 ([7.75, 9.05])
    { id: 'hall2_south_w', minX: -12.12, maxX: -4.2, minZ: 2.8 - halfT, maxZ: 2.8 + halfT, minY: f2, maxY: c2, solid: true },
    { id: 'hall2_south_m', minX: 4.2, maxX: 7.75, minZ: 2.8 - halfT, maxZ: 2.8 + halfT, minY: f2, maxY: c2, solid: true },
    { id: 'door_wall_bath', minX: 7.75, maxX: 9.05, minZ: 2.8 - halfT, maxZ: 2.8 + halfT, minY: f2, maxY: f2 + 2.35, solid: true },
    { id: 'hall2_south_e', minX: 9.05, maxX: 12.12, minZ: 2.8 - halfT, maxZ: 2.8 + halfT, minY: f2, maxY: c2, solid: true },

    // =====================================================================
    // 2F MASTER BEDROOM (X in [-21, -12], Z in [-5.4, +5.0])
    // =====================================================================
    { id: 'master_west', minX: -21.0 - halfT, maxX: -21.0 + halfT, minZ: -5.52, maxZ: 5.12, minY: f2, maxY: c2, solid: true },
    { id: 'master_north', minX: -21.12, maxX: -11.88, minZ: -5.4 - halfT, maxZ: -5.4 + halfT, minY: f2, maxY: c2, solid: true },
    { id: 'master_south', minX: -21.12, maxX: -11.88, minZ: 5.0 - halfT, maxZ: 5.0 + halfT, minY: f2, maxY: c2, solid: true },
    { id: 'furniture_master_bed', minX: -20.9, maxX: -18.75, minZ: -2.42, maxZ: -0.58, minY: f2, maxY: f2 + 1.1, solid: true },
    { id: 'furniture_master_locker', minX: -20.65, maxX: -19.75, minZ: 2.55, maxZ: 3.85, minY: f2, maxY: f2 + 2.15, solid: true },
    { id: 'furniture_master_dresser', minX: -16.45, maxX: -14.55, minZ: -5.25, maxZ: -4.25, minY: f2, maxY: f2 + 1.25, solid: true },

    // =====================================================================
    // 2F PRISON (X in [+12, +25], Z in [-4.2, +4.2])
    // =====================================================================
    { id: 'prison_east', minX: 25.0 - halfT, maxX: 25.0 + halfT, minZ: -4.32, maxZ: 4.32, minY: f2, maxY: c2, solid: true },
    { id: 'prison_north', minX: 11.88, maxX: 25.12, minZ: -4.2 - halfT, maxZ: -4.2 + halfT, minY: f2, maxY: c2, solid: true },
    { id: 'prison_south', minX: 11.88, maxX: 25.12, minZ: 4.2 - halfT, maxZ: 4.2 + halfT, minY: f2, maxY: c2, solid: true },
    { id: 'furniture_prison_pedestal', minX: 22.75, maxX: 23.65, minZ: -0.45, maxZ: 0.45, minY: f2, maxY: f2 + 1.2, solid: true },

    // =====================================================================
    // 2F BLOODY BATHROOM (X in [+4.6, +12.0], Z in [+2.8, +11.6]) — 3 Sinks, 2 Tubs
    // =====================================================================
    { id: 'bath_west', minX: 4.6 - halfT, maxX: 4.6 + halfT, minZ: 2.8, maxZ: 11.72, minY: f2, maxY: c2, solid: true },
    { id: 'bath_east', minX: 12.0 - halfT, maxX: 12.0 + halfT, minZ: 2.8, maxZ: 11.72, minY: f2, maxY: c2, solid: true },
    { id: 'bath_south', minX: 4.48, maxX: 12.12, minZ: 11.6 - halfT, maxZ: 11.6 + halfT, minY: f2, maxY: c2, solid: true },
    { id: 'furniture_bath_sinks', minX: 4.65, maxX: 5.58, minZ: 4.3, maxZ: 10.1, minY: f2, maxY: f2 + 1.05, solid: true },
    { id: 'furniture_bath_tub0', minX: 9.95, maxX: 11.55, minZ: 4.1, maxZ: 6.9, minY: f2, maxY: f2 + 0.85, solid: true },
    { id: 'furniture_bath_tub1', minX: 9.95, maxX: 11.55, minZ: 7.9, maxZ: 10.7, minY: f2, maxY: f2 + 0.85, solid: true },

    // =====================================================================
    // 2F -> 1F WOODEN STAIR RAILINGS & SHAFT WALLS
    // =====================================================================
    { id: 'stair21_west', minX: 7.0 - halfT, maxX: 7.0 + halfT, minZ: -11.6, maxZ: -2.8, minY: f1, maxY: c2, solid: true },
    { id: 'stair21_east', minX: 9.8 - halfT, maxX: 9.8 + halfT, minZ: -11.6, maxZ: -2.8, minY: f1, maxY: c2, solid: true },

    // =====================================================================
    // 1F LIVING ROOM & STAIR LANDING (Y: 0.0 -> 3.6)
    // =====================================================================
    { id: 'f1_north_wall', minX: -11.12, maxX: 11.12, minZ: -15.2 - halfT, maxZ: -15.2 + halfT, minY: f1, maxY: c1, solid: true },
    { id: 'f1_east_main', minX: 7.0 - halfT, maxX: 7.0 + halfT, minZ: -11.4, maxZ: 2.92, minY: f1, maxY: c1, solid: true },
    { id: 'f1_landing_south', minX: 9.68, maxX: 11.12, minZ: -12.2 - halfT, maxZ: -12.2 + halfT, minY: f1, maxY: c1, solid: true },
    { id: 'f1_landing_east_n', minX: 11.0 - halfT, maxX: 11.0 + halfT, minZ: -15.32, maxZ: -15.0, minY: f1, maxY: c1, solid: true },

    // West wall separating Living Room from Kitchen with 2 loop doors (Z = -8.5 and Z = -2.0)
    { id: 'f1_west_n', minX: -11.0 - halfT, maxX: -11.0 + halfT, minZ: -15.32, maxZ: -9.15, minY: f1, maxY: c1, solid: true },
    { id: 'door_wall_kitchen', minX: -11.0 - halfT, maxX: -11.0 + halfT, minZ: -9.15, maxZ: -7.85, minY: f1, maxY: f1 + 2.35, solid: true },
    { id: 'f1_west_m', minX: -11.0 - halfT, maxX: -11.0 + halfT, minZ: -7.85, maxZ: -2.65, minY: f1, maxY: c1, solid: true },
    { id: 'door_wall_kitchen_side', minX: -11.0 - halfT, maxX: -11.0 + halfT, minZ: -2.65, maxZ: -1.35, minY: f1, maxY: f1 + 2.35, solid: true },
    { id: 'f1_west_s', minX: -11.0 - halfT, maxX: -11.0 + halfT, minZ: -1.35, maxZ: 2.92, minY: f1, maxY: c1, solid: true },

    // South wall separating Living Room from Granny Bedroom & Empty Room
    { id: 'f1_south_w', minX: -11.12, maxX: -6.25, minZ: 2.8 - halfT, maxZ: 2.8 + halfT, minY: f1, maxY: c1, solid: true },
    { id: 'door_wall_granny', minX: -6.25, maxX: -4.95, minZ: 2.8 - halfT, maxZ: 2.8 + halfT, minY: f1, maxY: f1 + 2.35, solid: true },
    { id: 'f1_south_m', minX: -4.95, maxX: 2.55, minZ: 2.8 - halfT, maxZ: 2.8 + halfT, minY: f1, maxY: c1, solid: true },
    { id: 'door_wall_empty', minX: 2.55, maxX: 3.85, minZ: 2.8 - halfT, maxZ: 2.8 + halfT, minY: f1, maxY: f1 + 2.35, solid: true },
    { id: 'f1_south_e', minX: 3.85, maxX: 7.12, minZ: 2.8 - halfT, maxZ: 2.8 + halfT, minY: f1, maxY: c1, solid: true },

    { id: 'furniture_f1_sofa', minX: -3.4, maxX: -0.6, minZ: -4.05, maxZ: -2.75, minY: f1, maxY: f1 + 1.0, solid: true },
    { id: 'furniture_f1_tv', minX: -2.85, maxX: -1.15, minZ: -10.35, maxZ: -9.25, minY: f1, maxY: f1 + 1.45, solid: true },
    { id: 'furniture_living_locker', minX: 5.9, maxX: 6.85, minZ: -0.65, maxZ: 0.65, minY: f1, maxY: f1 + 2.15, solid: true },
    { id: 'furniture_grandfather_clock', minX: 6.02, maxX: 6.88, minZ: -6.02, maxZ: -5.18, minY: f1, maxY: f1 + 2.58, solid: true },

    // =====================================================================
    // 1F KITCHEN (X in [-21.5, -11.0], Z in [-13.5, +0.5])
    // =====================================================================
    { id: 'kitchen_west', minX: -21.5 - halfT, maxX: -21.5 + halfT, minZ: -13.62, maxZ: 0.62, minY: f1, maxY: c1, solid: true },
    { id: 'kitchen_north', minX: -21.62, maxX: -10.88, minZ: -13.5 - halfT, maxZ: -13.5 + halfT, minY: f1, maxY: c1, solid: true },
    { id: 'kitchen_south', minX: -21.62, maxX: -10.88, minZ: 0.5 - halfT, maxZ: 0.5 + halfT, minY: f1, maxY: c1, solid: true },
    { id: 'furniture_kitchen_table', minX: -17.1, maxX: -14.5, minZ: -7.5, maxZ: -5.5, minY: f1, maxY: f1 + 0.95, solid: true },
    { id: 'furniture_kitchen_counter', minX: -21.35, maxX: -20.1, minZ: -11.9, maxZ: -1.5, minY: f1, maxY: f1 + 1.05, solid: true },

    // =====================================================================
    // 1F GRANNY BEDROOM (X in [-11.0, -0.5], Z in [+2.8, +12.2])
    // =====================================================================
    { id: 'granny_west', minX: -11.0 - halfT, maxX: -11.0 + halfT, minZ: 2.8, maxZ: 12.32, minY: f1, maxY: c1, solid: true },
    { id: 'granny_east', minX: -0.5 - halfT, maxX: -0.5 + halfT, minZ: 2.8, maxZ: 12.32, minY: f1, maxY: c1, solid: true },
    { id: 'granny_south', minX: -11.12, maxX: 7.12, minZ: 12.2 - halfT, maxZ: 12.2 + halfT, minY: f1, maxY: c1, solid: true },
    { id: 'furniture_granny_bed', minX: -9.2, maxX: -6.4, minZ: 7.2, maxZ: 10.0, minY: f1, maxY: f1 + 1.05, solid: true },

    // =====================================================================
    // 1F EMPTY ROOM (X in [-0.5, +7.0], Z in [+2.8, +12.2])
    // =====================================================================
    { id: 'empty_east', minX: 7.0 - halfT, maxX: 7.0 + halfT, minZ: 2.8, maxZ: 12.32, minY: f1, maxY: c1, solid: true },
    { id: 'furniture_empty_table', minX: -0.35, maxX: 1.45, minZ: 7.35, maxZ: 9.45, minY: f1, maxY: f1 + 0.95, solid: true },

    // =====================================================================
    // 1F -> B1 BASEMENT STAIR SHAFT WALLS (Y: -4.0 -> +3.6)
    // =====================================================================
    { id: 'stair1b_north', minX: 11.0, maxX: 22.62, minZ: -15.0 - halfT, maxZ: -15.0 + halfT, minY: b1, maxY: c1, solid: true },
    { id: 'stair1b_south', minX: 11.0, maxX: 20.2, minZ: -12.2 - halfT, maxZ: -12.2 + halfT, minY: b1, maxY: c1, solid: true },

    // =====================================================================
    // B1 BASEMENT HALL & GARAGE (X in [-11.0, +22.5], Z in [-12.2, +5.4])
    // =====================================================================
    { id: 'b1_west', minX: -11.0 - halfT, maxX: -11.0 + halfT, minZ: -12.32, maxZ: 5.52, minY: b1, maxY: cb1, solid: true },
    { id: 'b1_east', minX: 22.5 - halfT, maxX: 22.5 + halfT, minZ: -15.12, maxZ: 5.52, minY: b1, maxY: cb1, solid: true },
    { id: 'b1_north_hall', minX: -11.12, maxX: 11.12, minZ: -12.2 - halfT, maxZ: -12.2 + halfT, minY: b1, maxY: cb1, solid: true },

    // B1 South wall split for Knife Room ([-3.45, -2.15]) & Storage ([+12.15, +13.45])
    { id: 'b1_south_1', minX: -11.12, maxX: -3.45, minZ: 5.4 - halfT, maxZ: 5.4 + halfT, minY: b1, maxY: cb1, solid: true },
    { id: 'door_wall_knife', minX: -3.45, maxX: -2.15, minZ: 5.4 - halfT, maxZ: 5.4 + halfT, minY: b1, maxY: b1 + 2.35, solid: true },
    { id: 'b1_south_2', minX: -2.15, maxX: 12.15, minZ: 5.4 - halfT, maxZ: 5.4 + halfT, minY: b1, maxY: cb1, solid: true },
    { id: 'door_wall_storage', minX: 12.15, maxX: 13.45, minZ: 5.4 - halfT, maxZ: 5.4 + halfT, minY: b1, maxY: b1 + 2.35, solid: true },
    { id: 'b1_south_3', minX: 13.45, maxX: 22.62, minZ: 5.4 - halfT, maxZ: 5.4 + halfT, minY: b1, maxY: cb1, solid: true },

    // Loop pillars + Escape car
    { id: 'furniture_b1_pillar_w', minX: 4.85, maxX: 6.15, minZ: -4.25, maxZ: -2.95, minY: b1, maxY: cb1, solid: true },
    { id: 'furniture_b1_pillar_e', minX: 13.55, maxX: 14.85, minZ: -4.25, maxZ: -2.95, minY: b1, maxY: cb1, solid: true },
    { id: 'furniture_escape_car', minX: -6.8, maxX: -1.2, minZ: -6.65, maxZ: -4.15, minY: b1, maxY: b1 + 1.5, solid: true },

    // =====================================================================
    // B1 ROOM 1: KNIFE GAUNTLET (X in [-9.5, +4.0], Z in [+5.4, +18.6])
    // =====================================================================
    { id: 'knife_west', minX: -9.5 - halfT, maxX: -9.5 + halfT, minZ: 5.4, maxZ: 18.72, minY: b1, maxY: cb1, solid: true },
    { id: 'knife_east', minX: 4.0 - halfT, maxX: 4.0 + halfT, minZ: 5.4, maxZ: 18.72, minY: b1, maxY: cb1, solid: true },
    { id: 'knife_south', minX: -9.62, maxX: 4.12, minZ: 18.6 - halfT, maxZ: 18.6 + halfT, minY: b1, maxY: cb1, solid: true },
    { id: 'furniture_teddy', minX: -3.4, maxX: -2.2, minZ: 16.25, maxZ: 17.35, minY: b1, maxY: b1 + 1.15, solid: true },

    // =====================================================================
    // B1 ROOM 2: STORAGE ROOM (X in [+6.2, +19.2], Z in [+5.4, +17.6])
    // =====================================================================
    { id: 'storage_west', minX: 6.2 - halfT, maxX: 6.2 + halfT, minZ: 5.4, maxZ: 17.72, minY: b1, maxY: cb1, solid: true },
    { id: 'storage_east', minX: 19.2 - halfT, maxX: 19.2 + halfT, minZ: 5.4, maxZ: 17.72, minY: b1, maxY: cb1, solid: true },
    { id: 'storage_south', minX: 6.08, maxX: 19.32, minZ: 17.6 - halfT, maxZ: 17.6 + halfT, minY: b1, maxY: cb1, solid: true },
    { id: 'furniture_storage_cot', minX: 8.15, maxX: 10.65, minZ: 10.9, maxZ: 12.3, minY: b1, maxY: b1 + 0.9, solid: true },
    { id: 'furniture_storage_crate', minX: 15.9, maxX: 17.7, minZ: 14.4, maxZ: 16.0, minY: b1, maxY: b1 + 0.9, solid: true },
    { id: 'furniture_storage_locker', minX: 18.1, maxX: 19.05, minZ: 8.55, maxZ: 9.85, minY: b1, maxY: b1 + 2.15, solid: true },
  ];

  const ramps: RampZone[] = [
    {
      id: 'stairs_2f_1f',
      axis: 'z',
      minX: 7.0,
      maxX: 9.8,
      minZ: -11.75,
      maxZ: -2.65,
      startPos: -2.8,
      endPos: -11.6,
      startY: f2,
      endY: f1,
      creaky: true,
    },
    {
      id: 'stairs_1f_b1',
      axis: 'x',
      minX: 10.85,
      maxX: 20.35,
      minZ: -15.0,
      maxZ: -12.2,
      startPos: 11.0,
      endPos: 20.2,
      startY: f1,
      endY: b1,
      creaky: false,
    },
  ];

  const doors: DoorDef[] = [
    {
      id: 'start_room_door',
      label: '방문',
      hingePos: { x: -0.65, y: f2, z: 2.8 },
      width: 1.3,
      height: 2.32,
      axis: 'x',
      openDir: -1,
      isOpen: false,
      wallId: 'door_wall_start',
    },
    {
      id: 'master_door',
      label: '안방 문',
      hingePos: { x: -12.0, y: f2, z: -0.65 },
      width: 1.3,
      height: 2.32,
      axis: 'z',
      openDir: 1,
      isOpen: false,
      wallId: 'door_wall_master',
    },
    {
      id: 'master_side_door',
      label: '안방 뒷문',
      hingePos: { x: -12.0, y: f2, z: -4.75 },
      width: 1.3,
      height: 2.32,
      axis: 'z',
      openDir: -1,
      isOpen: false,
      wallId: 'door_wall_master_side',
    },
    {
      id: 'prison_door',
      label: '감옥 문',
      hingePos: { x: 12.0, y: f2, z: -0.65 },
      width: 1.3,
      height: 2.32,
      axis: 'z',
      openDir: 1,
      isOpen: false,
      wallId: 'door_wall_prison',
    },
    {
      id: 'bathroom_door',
      label: '화장실 문',
      hingePos: { x: 7.75, y: f2, z: 2.8 },
      width: 1.3,
      height: 2.32,
      axis: 'x',
      openDir: -1,
      isOpen: false,
      wallId: 'door_wall_bath',
    },
    {
      id: 'kitchen_door',
      label: '주방 문',
      hingePos: { x: -11.0, y: f1, z: -9.15 },
      width: 1.3,
      height: 2.32,
      axis: 'z',
      openDir: 1,
      isOpen: false,
      wallId: 'door_wall_kitchen',
    },
    {
      id: 'kitchen_side_door',
      label: '주방 보조 문',
      hingePos: { x: -11.0, y: f1, z: -2.65 },
      width: 1.3,
      height: 2.32,
      axis: 'z',
      openDir: 1,
      isOpen: false,
      wallId: 'door_wall_kitchen_side',
    },
    {
      id: 'granny_door',
      label: '할머니 침실 문',
      hingePos: { x: -6.25, y: f1, z: 2.8 },
      width: 1.3,
      height: 2.32,
      axis: 'x',
      openDir: -1,
      isOpen: false,
      wallId: 'door_wall_granny',
    },
    {
      id: 'empty_door',
      label: '공실 문',
      hingePos: { x: 2.55, y: f1, z: 2.8 },
      width: 1.3,
      height: 2.32,
      axis: 'x',
      openDir: -1,
      isOpen: false,
      wallId: 'door_wall_empty',
    },
    {
      id: 'knife_door',
      label: '칼 방 문',
      hingePos: { x: -3.45, y: b1, z: 5.4 },
      width: 1.3,
      height: 2.32,
      axis: 'x',
      openDir: 1,
      isOpen: false,
      wallId: 'door_wall_knife',
    },
    {
      id: 'storage_door',
      label: '창고 문',
      hingePos: { x: 12.15, y: b1, z: 5.4 },
      width: 1.3,
      height: 2.32,
      axis: 'x',
      openDir: 1,
      isOpen: false,
      wallId: 'door_wall_storage',
    },
  ];

  const hidingSpots: HidingSpot[] = [
    {
      id: 'start_bed',
      type: 'bed',
      label: '침대 아래 숨기',
      floorY: f2,
      interactPos: { x: -2.15, y: f2 + 0.55, z: 7.6 },
      hideCameraPos: { x: -3.1, y: f2 + 0.34, z: 7.6 },
      hideLookTarget: { x: 1.5, y: f2 + 0.7, z: 5.5 },
      exitPos: { x: -1.75, y: f2, z: 7.6 },
    },
    {
      id: 'start_locker',
      type: 'locker',
      label: '사물함에 숨기',
      floorY: f2,
      interactPos: { x: 2.9, y: f2 + 1.25, z: 7.2 },
      hideCameraPos: { x: 3.56, y: f2 + 1.52, z: 7.2 },
      hideLookTarget: { x: -1.5, y: f2 + 1.5, z: 7.2 },
      exitPos: { x: 2.5, y: f2, z: 7.2 },
    },
    {
      id: 'master_bed',
      type: 'bed',
      label: '큰 침대 아래 숨기',
      floorY: f2,
      interactPos: { x: -18.6, y: f2 + 0.55, z: -1.5 },
      hideCameraPos: { x: -19.6, y: f2 + 0.34, z: -1.5 },
      hideLookTarget: { x: -13.5, y: f2 + 0.7, z: -1.2 },
      exitPos: { x: -18.1, y: f2, z: -1.5 },
    },
    {
      id: 'master_locker',
      type: 'locker',
      label: '안방 사물함에 숨기',
      floorY: f2,
      interactPos: { x: -19.55, y: f2 + 1.25, z: 3.2 },
      hideCameraPos: { x: -20.2, y: f2 + 1.52, z: 3.2 },
      hideLookTarget: { x: -14.0, y: f2 + 1.5, z: 2.5 },
      exitPos: { x: -19.05, y: f2, z: 3.2 },
    },
    {
      id: 'bath_tub_0',
      type: 'tub',
      label: '첫 번째 욕조 숨기',
      floorY: f2,
      interactPos: { x: 9.75, y: f2 + 0.7, z: 5.5 },
      hideCameraPos: { x: 10.75, y: f2 + 0.88, z: 5.5 },
      hideLookTarget: { x: 5.5, y: f2 + 1.2, z: 5.5 },
      exitPos: { x: 9.3, y: f2, z: 5.5 },
    },
    {
      id: 'bath_tub_1',
      type: 'tub',
      label: '두 번째 욕조 숨기',
      floorY: f2,
      interactPos: { x: 9.75, y: f2 + 0.7, z: 9.3 },
      hideCameraPos: { x: 10.75, y: f2 + 0.88, z: 9.3 },
      hideLookTarget: { x: 5.5, y: f2 + 1.2, z: 9.3 },
      exitPos: { x: 9.3, y: f2, z: 9.3 },
    },
    {
      id: 'kitchen_table',
      type: 'table',
      label: '식탁 아래 숨기',
      floorY: f1,
      interactPos: { x: -14.2, y: f1 + 0.42, z: -6.5 },
      hideCameraPos: { x: -15.8, y: f1 + 0.38, z: -6.5 },
      hideLookTarget: { x: -11.0, y: f1 + 0.75, z: -5.2 },
      exitPos: { x: -13.85, y: f1, z: -6.5 },
    },
    {
      id: 'living_locker',
      type: 'locker',
      label: '거실 장롱에 숨기',
      floorY: f1,
      interactPos: { x: 5.45, y: f1 + 1.25, z: 0 },
      hideCameraPos: { x: 6.18, y: f1 + 1.52, z: 0 },
      hideLookTarget: { x: 1.0, y: f1 + 1.5, z: 0 },
      exitPos: { x: 5.15, y: f1, z: 0 },
    },
    {
      id: 'empty_table',
      type: 'table',
      label: '낡은 테이블 아래 숨기',
      floorY: f1,
      interactPos: { x: 1.65, y: f1 + 0.42, z: 8.4 },
      hideCameraPos: { x: 0.55, y: f1 + 0.36, z: 8.4 },
      hideLookTarget: { x: 4.5, y: f1 + 0.72, z: 8.4 },
      exitPos: { x: 1.95, y: f1, z: 8.4 },
    },
    {
      id: 'storage_locker',
      type: 'locker',
      label: '창고 캐비넷에 숨기',
      floorY: b1,
      interactPos: { x: 17.65, y: b1 + 1.25, z: 9.2 },
      hideCameraPos: { x: 18.38, y: b1 + 1.52, z: 9.2 },
      hideLookTarget: { x: 13.5, y: b1 + 1.5, z: 9.2 },
      exitPos: { x: 17.35, y: b1, z: 9.2 },
    },
  ];

  const items: WorldItem[] = [
    { id: 'key1', label: ITEM_LABELS.key1, x: 23.2, y: f2 + 0.96, z: 0, visible: false, pickedUp: false },
    { id: 'needle', label: ITEM_LABELS.needle, x: -2.8, y: b1 + 0.34, z: 17.75, visible: false, pickedUp: false },
    { id: 'key2', label: ITEM_LABELS.key2, x: 5.4, y: f1 + 0.34, z: 10.6, visible: true, pickedUp: false },
    { id: 'water_jug', label: ITEM_LABELS.water_jug, x: 16.8, y: b1 + 0.95, z: 15.2, visible: true, pickedUp: false },
    { id: 'car_key', label: ITEM_LABELS.car_key, x: 7.5, y: b1 + 1.25, z: -11.82, visible: false, pickedUp: false },
  ];

  const lightSwitches: RoomLightSwitchDef[] = [
    {
      id: 'start_room',
      room: 'start_room',
      label: '시작 방 전등',
      switchPos: { x: 1.25, y: f2 + 1.32, z: 2.93 },
      standPos: { x: 1.25, y: f2, z: 3.65 },
      lightPos: { x: 0, y: c2 - 0.36, z: 6.8 },
      facing: '+z',
      color: 0xffdca8,
      intensity: 7.2,
      distance: 14,
      isStartCue: true,
    },
    {
      id: 'hallway_2f',
      room: 'hallway_2f',
      label: '2층 복도 전등',
      switchPos: { x: 1.35, y: f2 + 1.32, z: 2.67 },
      standPos: { x: 1.35, y: f2, z: 1.95 },
      lightPos: { x: 0, y: c2 - 0.36, z: 0.2 },
      facing: '-z',
      color: 0xffd9a0,
      intensity: 7.6,
      distance: 19,
    },
    {
      id: 'master_bedroom',
      room: 'master_bedroom',
      label: '안방 전등',
      switchPos: { x: -12.13, y: f2 + 1.32, z: 1.25 },
      standPos: { x: -12.85, y: f2, z: 1.25 },
      lightPos: { x: -16.0, y: c2 - 0.36, z: -0.5 },
      facing: '-x',
      color: 0xffd7a8,
      intensity: 7.4,
      distance: 17,
    },
    {
      id: 'bathroom_2f',
      room: 'bathroom_2f',
      label: '화장실 전등',
      switchPos: { x: 7.15, y: f2 + 1.32, z: 2.93 },
      standPos: { x: 7.2, y: f2, z: 3.65 },
      lightPos: { x: 8.3, y: c2 - 0.36, z: 7.2 },
      facing: '+z',
      color: 0xe85a5a,
      intensity: 6.4,
      distance: 14,
    },
    {
      id: 'prison',
      room: 'prison',
      label: '감옥 전등',
      switchPos: { x: 12.13, y: f2 + 1.32, z: 1.25 },
      standPos: { x: 12.85, y: f2, z: 1.25 },
      lightPos: { x: 18.0, y: c2 - 0.36, z: 0 },
      facing: '+x',
      color: 0xd9cfc2,
      intensity: 6.8,
      distance: 18,
    },
    {
      id: 'living_room',
      room: 'living_room',
      label: '거실 전등',
      switchPos: { x: 6.2, y: f1 + 1.32, z: -15.07 },
      standPos: { x: 6.2, y: f1, z: -14.2 },
      lightPos: { x: -0.2, y: 4.85, z: -8.8 },
      facing: '+z',
      color: 0xffe2b5,
      intensity: 10.5,
      distance: 26,
    },
    {
      id: 'kitchen',
      room: 'kitchen',
      label: '주방 전등',
      switchPos: { x: -11.13, y: f1 + 1.32, z: -7.2 },
      standPos: { x: -11.85, y: f1, z: -7.2 },
      lightPos: { x: -16.2, y: c1 - 0.36, z: -6.5 },
      facing: '-x',
      color: 0xffdca8,
      intensity: 7.5,
      distance: 17,
    },
    {
      id: 'granny_bedroom',
      room: 'granny_bedroom',
      label: '할머니 침실 전등',
      switchPos: { x: -4.35, y: f1 + 1.32, z: 2.93 },
      standPos: { x: -4.35, y: f1, z: 3.65 },
      lightPos: { x: -5.8, y: c1 - 0.36, z: 7.5 },
      facing: '+z',
      color: 0xffcc99,
      intensity: 6.8,
      distance: 15,
    },
    {
      id: 'basement_hall',
      room: 'basement_hall',
      label: '지하 차고 전등',
      switchPos: { x: 22.37, y: b1 + 1.32, z: -11.0 },
      standPos: { x: 21.55, y: b1, z: -11.0 },
      lightPos: { x: 7.0, y: cb1 - 0.36, z: -5.0 },
      facing: '-x',
      color: 0xd0d8c6,
      intensity: 8.6,
      distance: 26,
    },
    {
      id: 'knife_room',
      room: 'knife_room',
      label: '칼 방 전등',
      switchPos: { x: -1.55, y: b1 + 1.32, z: 5.53 },
      standPos: { x: -1.55, y: b1, z: 6.25 },
      lightPos: { x: -2.8, y: cb1 - 0.36, z: 12.0 },
      facing: '+z',
      color: 0xe0cba8,
      intensity: 7.0,
      distance: 18,
    },
    {
      id: 'storage_room',
      room: 'storage_room',
      label: '창고 전등',
      switchPos: { x: 14.05, y: b1 + 1.32, z: 5.53 },
      standPos: { x: 14.05, y: b1, z: 6.25 },
      lightPos: { x: 12.6, y: cb1 - 0.36, z: 11.5 },
      facing: '+z',
      color: 0xe5ce9e,
      intensity: 7.0,
      distance: 16,
    },
  ];

  const batteries: BatteryPickupDef[] = [
    { id: 'battery_2f', x: -15.5, y: f2 + 0.86, z: -4.45, collected: false, visible: false },
    { id: 'battery_1f', x: -0.75, y: f1, z: -9.8, collected: false },
    { id: 'battery_b1', x: 14.2, y: b1, z: -2.4, collected: false },
  ];

  const interactables: InteractableTarget[] = [
    // Doors (compact 1.65m range)
    { id: 'interact_start_door', kind: 'door', label: '방문 열기', worldPos: { x: 0, y: f2 + 1.45, z: 2.8 }, radius: 1.75, doorId: 'start_room_door' },
    { id: 'interact_master_door', kind: 'door', label: '안방 문 열기', worldPos: { x: -12.0, y: f2 + 1.45, z: 0 }, radius: 1.75, doorId: 'master_door' },
    { id: 'interact_master_side_door', kind: 'door', label: '안방 뒷문 열기', worldPos: { x: -12.0, y: f2 + 1.45, z: -4.1 }, radius: 1.75, doorId: 'master_side_door' },
    { id: 'interact_prison_door', kind: 'door', label: '감옥 문 열기', worldPos: { x: 12.0, y: f2 + 1.45, z: 0 }, radius: 1.75, doorId: 'prison_door' },
    { id: 'interact_bath_door', kind: 'door', label: '화장실 문 열기', worldPos: { x: 8.4, y: f2 + 1.45, z: 2.8 }, radius: 1.75, doorId: 'bathroom_door' },
    { id: 'interact_kitchen_door', kind: 'door', label: '주방 문 열기', worldPos: { x: -11.0, y: f1 + 1.45, z: -8.5 }, radius: 1.75, doorId: 'kitchen_door' },
    { id: 'interact_kitchen_side_door', kind: 'door', label: '주방 보조 문 열기', worldPos: { x: -11.0, y: f1 + 1.45, z: -2.0 }, radius: 1.75, doorId: 'kitchen_side_door' },
    { id: 'interact_granny_door', kind: 'door', label: '할머니 침실 문 열기', worldPos: { x: -5.6, y: f1 + 1.45, z: 2.8 }, radius: 1.75, doorId: 'granny_door' },
    { id: 'interact_empty_door', kind: 'door', label: '공실 문 열기', worldPos: { x: 3.2, y: f1 + 1.45, z: 2.8 }, radius: 1.75, doorId: 'empty_door' },
    { id: 'interact_knife_door', kind: 'door', label: '칼 방 문 열기', worldPos: { x: -2.8, y: b1 + 1.45, z: 5.4 }, radius: 1.75, doorId: 'knife_door' },
    { id: 'interact_storage_door', kind: 'door', label: '창고 문 열기', worldPos: { x: 12.8, y: b1 + 1.45, z: 5.4 }, radius: 1.75, doorId: 'storage_door' },

    // Hiding Spots
    { id: 'interact_start_bed', kind: 'hide', label: '침대 아래 숨기', worldPos: { x: -2.6, y: f2 + 0.62, z: 7.6 }, radius: 2.2, hidingSpotId: 'start_bed' },
    { id: 'interact_start_locker', kind: 'hide', label: '사물함에 숨기', worldPos: { x: 3.1, y: f2 + 1.25, z: 7.2 }, radius: 1.65, hidingSpotId: 'start_locker' },
    { id: 'interact_master_bed', kind: 'hide', label: '큰 침대 아래 숨기', worldPos: { x: -19.1, y: f2 + 0.62, z: -1.5 }, radius: 2.35, hidingSpotId: 'master_bed' },
    { id: 'interact_master_locker', kind: 'hide', label: '안방 사물함에 숨기', worldPos: { x: -19.75, y: f2 + 1.25, z: 3.2 }, radius: 1.75, hidingSpotId: 'master_locker' },
    { id: 'interact_bath_tub_0', kind: 'hide', label: '욕조 숨기', worldPos: { x: 10.75, y: f2 + 0.45, z: 5.5 }, bounds: { minX: 9.95, maxX: 11.55, minZ: 4.1, maxZ: 6.9 }, radius: 1.25, hidingSpotId: 'bath_tub_0' },
    { id: 'interact_bath_tub_1', kind: 'hide', label: '욕조 숨기', worldPos: { x: 10.75, y: f2 + 0.45, z: 9.3 }, bounds: { minX: 9.95, maxX: 11.55, minZ: 7.9, maxZ: 10.7 }, radius: 1.25, hidingSpotId: 'bath_tub_1' },
    { id: 'interact_kitchen_table', kind: 'hide', label: '식탁 아래 숨기', worldPos: { x: -15.8, y: f1 + 0.42, z: -6.5 }, radius: 2.35, hidingSpotId: 'kitchen_table' },
    { id: 'interact_living_locker', kind: 'hide', label: '거실 장롱에 숨기', worldPos: { x: 5.7, y: f1 + 1.25, z: 0 }, radius: 1.75, hidingSpotId: 'living_locker' },
    { id: 'interact_empty_table', kind: 'hide', label: '낡은 테이블 아래 숨기', worldPos: { x: 1.0, y: f1 + 0.42, z: 8.4 }, radius: 2.0, hidingSpotId: 'empty_table' },
    { id: 'interact_storage_locker', kind: 'hide', label: '창고 캐비넷에 숨기', worldPos: { x: 17.85, y: b1 + 1.25, z: 9.2 }, radius: 1.75, hidingSpotId: 'storage_locker' },

    // 2F Room Gimmicks
    { id: 'interact_start_note', kind: 'note', label: '낡은 메모 읽기', worldPos: { x: -3.15, y: f2 + 0.92, z: 4.3 }, radius: 1.6 },
    { id: 'interact_master_dresser', kind: 'dresser', label: '화장대 서랍 열기', worldPos: { x: -15.5, y: f2 + 0.68, z: -4.25 }, radius: 1.75, active: true },
    { id: 'interact_prison_keypad', kind: 'prison_keypad', label: '비밀번호 입력기', worldPos: { x: 11.82, y: f2 + 1.38, z: -1.75 }, radius: 1.7, active: true },
    { id: 'interact_prison_vase', kind: 'vase', label: '꽃병 깨뜨리기', worldPos: { x: 23.2, y: f2 + 1.1, z: 0 }, radius: 1.65, active: true },

    // 1F Room Gimmicks (Notice light_switch is moved deep onto East wall at (+6.82, f1+1.35, +7.2)!)
    { id: 'interact_kitchen_knife', kind: 'kitchen_knife', label: '식칼 확인', worldPos: { x: -15.3, y: f1 + 0.95, z: -6.2 }, radius: 1.45, active: true },
    { id: 'interact_kitchen_sink', kind: 'kitchen_sink', label: '주방 씽크대 확인', worldPos: { x: -20.2, y: f1 + 1.0, z: -3.6 }, radius: 1.75, active: true },
    { id: 'interact_electric_blanket', kind: 'electric_blanket', label: '전기장판 온도 조절', worldPos: { x: -6.5, y: f1 + 0.9, z: 8.6 }, radius: 1.75, active: true },
    { id: 'interact_empty_switch', kind: 'light_switch', label: '전등 스위치 켜기', worldPos: { x: 6.82, y: f1 + 1.35, z: 7.2 }, radius: 1.55, active: true },
    { id: 'interact_crt_tv', kind: 'crt_tv', label: '오래된 TV 전원', worldPos: { x: -2.0, y: f1 + 1.1, z: -9.3 }, radius: 1.75, active: true },

    // B1 Room Gimmicks
    { id: 'interact_teddy_bear', kind: 'teddy_bear', label: '곰인형 밀기', worldPos: { x: -2.8, y: b1 + 0.8, z: 16.4 }, radius: 1.75, active: true },
    { id: 'interact_lockbox', kind: 'lockbox', label: '열쇠 꽂는 장치', worldPos: { x: 7.5, y: b1 + 1.38, z: -11.9 }, radius: 1.75, active: true },
    { id: 'interact_car_ignition', kind: 'car_ignition', label: '자동차 운전석', worldPos: { x: -3.8, y: b1 + 1.1, z: -3.95 }, radius: 1.75, active: true },
    { id: 'interact_car_trunk', kind: 'car_trunk', label: '자동차 트렁크', worldPos: { x: -0.95, y: b1 + 1.0, z: -5.4 }, radius: 1.75, active: true },

    // Toggleable Room & Hallway Light Switches
    ...lightSwitches.map((sw) => ({
      id: `interact_switch_${sw.id}`,
      kind: 'room_light_switch' as const,
      label: `${sw.label} 켜기`,
      worldPos: { ...sw.switchPos },
      radius: 1.7,
      lightSwitchId: sw.id,
      active: true,
    })),

    // Instant 100% Battery Pickups (1 per floor)
    ...batteries.map((bat) => ({
      id: `pickup_${bat.id}`,
      kind: 'battery' as const,
      label: '배터리 충전 (100%)',
      worldPos: { x: bat.x, y: bat.y + 0.12, z: bat.z },
      radius: 1.7,
      batteryId: bat.id,
      active: bat.visible !== false && !bat.collected,
    })),

    // Pickups (sync'd dynamically)
    ...items.map((item) => ({
      id: `pickup_${item.id}`,
      kind: 'pickup' as const,
      label: `${item.label} 줍기`,
      worldPos: { x: item.x, y: item.y, z: item.z },
      radius: item.id === 'needle' ? 2.15 : 1.85,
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
    lightSwitches,
    batteries,
  };
}

export const createStage1WorldSpec = createFullHouseWorldSpec;
