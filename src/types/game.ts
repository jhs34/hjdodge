export type FloorId = '2F' | '1F' | 'B1';

export type RoomId =
  | 'start_room'
  | 'hallway_2f'
  | 'master_bedroom'
  | 'prison'
  | 'bathroom_2f'
  | 'living_room'
  | 'kitchen'
  | 'granny_bedroom'
  | 'empty_room'
  | 'basement_hall'
  | 'knife_room'
  | 'storage_room';

export type ItemId = 'key1' | 'key2' | 'needle' | 'water_jug' | 'car_key';

export const ITEM_LABELS: Record<ItemId, string> = {
  key1: '열쇠 1',
  key2: '열쇠 2',
  needle: '바늘',
  water_jug: '물통',
  car_key: '차키',
};

export type GamePhase =
  | 'TITLE'
  | 'DAY_INTRO'
  | 'PLAYING'
  | 'HIDING'
  | 'DYING'
  | 'GAME_OVER'
  | 'ENDING_1'
  | 'ENDING_2';

export type HidingType = 'bed' | 'locker' | 'tub' | 'table';

export type NoiseLevel = 'quiet' | 'medium' | 'loud';

export type ShadowQuality = 'off' | 'medium' | 'high';

export type RoomLightId =
  | 'start_room'
  | 'hallway_2f'
  | 'master_bedroom'
  | 'bathroom_2f'
  | 'prison'
  | 'living_room'
  | 'kitchen'
  | 'granny_bedroom'
  | 'basement_hall'
  | 'knife_room'
  | 'storage_room';

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface WallBox {
  id?: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  minY: number;
  maxY: number;
  solid: boolean;
}

export interface RampZone {
  id: string;
  axis: 'x' | 'z';
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  startPos: number;
  endPos: number;
  startY: number;
  endY: number;
  creaky?: boolean;
}

export interface HidingSpot {
  id: string;
  type: HidingType;
  label: string;
  floorY: number;
  interactPos: Vec3;
  hideCameraPos: Vec3;
  hideLookTarget: Vec3;
  exitPos: Vec3;
}

export interface DoorDef {
  id: string;
  label: string;
  hingePos: Vec3;
  width: number;
  height: number;
  axis: 'x' | 'z';
  openDir: 1 | -1;
  isOpen: boolean;
  wallId: string;
}

export type InteractableKind =
  | 'door'
  | 'hide'
  | 'note'
  | 'dresser'
  | 'prison_keypad'
  | 'vase'
  | 'bathtub_trap'
  | 'kitchen_knife'
  | 'kitchen_sink'
  | 'electric_blanket'
  | 'light_switch'
  | 'room_light_switch'
  | 'battery'
  | 'crt_tv'
  | 'teddy_bear'
  | 'lockbox'
  | 'car_ignition'
  | 'car_trunk'
  | 'recover_needle'
  | 'pickup';

export interface InteractableTarget {
  id: string;
  kind: InteractableKind;
  label: string;
  worldPos: Vec3;
  bounds?: { minX: number; maxX: number; minZ: number; maxZ: number };
  radius?: number;
  doorId?: string;
  hidingSpotId?: string;
  itemId?: ItemId;
  lightSwitchId?: RoomLightId;
  batteryId?: string;
  active?: boolean;
}

export interface RoomLightSwitchDef {
  id: RoomLightId;
  room: RoomId;
  label: string;
  switchPos: Vec3;
  standPos: Vec3;
  lightPos: Vec3;
  facing: '+x' | '-x' | '+z' | '-z';
  color: number;
  intensity: number;
  distance: number;
  isStartCue?: boolean;
}

export interface BatteryPickupDef {
  id: string;
  x: number;
  y: number;
  z: number;
  collected: boolean;
  visible?: boolean;
}

export interface WorldItem {
  id: ItemId;
  label: string;
  x: number;
  y: number;
  z: number;
  visible: boolean;
  pickedUp: boolean;
}

export interface PlacedTrap {
  id: string;
  x: number;
  y: number;
  z: number;
  rotX?: number;
  rotZ?: number;
  triggered: boolean;
}

export interface CustomAssetManifest {
  generatedAt?: string;
  images: Record<string, string>;
  audio: Record<string, string>;
  video?: Record<string, string>;
}

export type InteractIconId =
  | 'door_open'
  | 'door_close'
  | 'hide_under'
  | 'hide_locker'
  | 'hide_tub'
  | 'hide_exit'
  | 'battery_100'
  | 'pickup_key1'
  | 'pickup_key2'
  | 'pickup_car_key'
  | 'pickup_needle'
  | 'recover_needle'
  | 'pickup_water'
  | 'note_read'
  | 'drawer_open'
  | 'keypad'
  | 'vase_break'
  | 'knife'
  | 'sink_drop_key'
  | 'sink_check'
  | 'thermostat'
  | 'thermostat_broken'
  | 'light_on'
  | 'light_off'
  | 'tv_on'
  | 'tv_off'
  | 'push_bear'
  | 'lockbox_need_0'
  | 'lockbox_need_1'
  | 'lockbox_insert_1'
  | 'lockbox_insert_2'
  | 'lockbox_done'
  | 'car_insert_key'
  | 'car_need_key'
  | 'car_need_water'
  | 'car_start'
  | 'trunk_load_water'
  | 'trunk_need_water'
  | 'trunk_loaded'
  | 'default';

export interface HudSnapshot {
  day: number;
  hp: number;
  maxHp: number;
  stamina: number;
  sprinting: boolean;
  sprintSelected: boolean;
  exhausted: boolean;
  noiseLevel: NoiseLevel;
  heldItem: ItemId | null;
  heldItemLabel: string | null;
  hasHeldItem: boolean;
  flashlightOn: boolean;
  flashlightBattery: number;
  throwCharge: number;
  trapsRemaining: number;
  maxTraps: number;
  blanketStatus: 'none' | 'rushing' | 'sleeping' | 'groggy';
  blanketSec: number;
  grannyTrapSec: number;
  grannyStunSec: number;
  needleCooldownSec: number;
  grannyDanger: number;
  canFireNeedle: boolean;
  inBloodyBathroom: boolean;
  hidingMode: HidingType | 'none';
  hideExitReady?: boolean;
  interactLabel: string | null;
  interactIcon?: InteractIconId | null;
  spottedWhileHiding?: boolean;
  itemAccentHex?: string | null;
  elapsedSec?: number;
}
