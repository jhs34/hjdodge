import type {
  HidingType,
  InteractableTarget,
  InteractIconId,
  ItemId,
} from '../types/game';

export type InteractIconTone =
  | 'neutral'
  | 'battery'
  | 'gold'
  | 'cyan'
  | 'water'
  | 'warm'
  | 'ready'
  | 'muted'
  | 'exit';

export interface InteractIconSpec {
  tone: InteractIconTone;
  svg: string;
}

export interface InteractIconContext {
  heldItem: ItemId | null;
  hidingSpotType?: HidingType | null;
  doorIsOpen?: boolean;
  roomLightIsOn?: boolean;
  tvActive: boolean;
  electricBlanketUsed: boolean;
  lockboxKey1: boolean;
  lockboxKey2: boolean;
  carKeyInserted: boolean;
  waterLoaded: boolean;
}

function svgIcon(body: string): string {
  return `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

function svgBadgeText(
  x: number,
  y: number,
  text: string,
  size = 12.5,
): string {
  return `<text x="${x}" y="${y}" fill="currentColor" stroke="#09080a" stroke-width="3.2" paint-order="stroke fill" font-family="system-ui, -apple-system, sans-serif" font-weight="900" font-size="${size}" text-anchor="middle">${text}</text>`;
}

export const INTERACT_ICON_SPECS: Record<InteractIconId, InteractIconSpec> = {
  door_open: {
    tone: 'neutral',
    svg: svgIcon(
      '<path d="M9 41V8a2 2 0 0 1 2-2h14"/><path d="M9 41h22"/><path d="M25 6v35L13 38V9l12-3Z"/><circle cx="21" cy="24" r="1.4" fill="currentColor" stroke="none"/><path d="M30 24h11"/><path d="M36.5 19.5 41 24l-4.5 4.5"/>',
    ),
  },
  door_close: {
    tone: 'muted',
    svg: svgIcon(
      '<rect x="14" y="6" width="18" height="35" rx="2"/><circle cx="27.5" cy="24" r="1.5" fill="currentColor" stroke="none"/><path d="M41 24H31"/><path d="M35.5 19.5 31 24l4.5 4.5"/><path d="M9 6v35"/>',
    ),
  },
  hide_under: {
    tone: 'neutral',
    svg: svgIcon(
      '<path d="M6 19h36"/><path d="M9 19v17"/><path d="M39 19v17"/><path d="M9 15h8v4H9z"/><path d="M24 23v14"/><path d="M19 32.5 24 37.5l5-5"/>',
    ),
  },
  hide_locker: {
    tone: 'neutral',
    svg: svgIcon(
      '<path d="M10 41V7h16l8 3v31"/><path d="M26 7v34"/><path d="M14 13h7"/><path d="M14 18h7"/><path d="M39 24H29"/><path d="M33.5 19.5 29 24l4.5 4.5"/>',
    ),
  },
  hide_tub: {
    tone: 'neutral',
    svg: svgIcon(
      '<path d="M7 25h34v6a7 7 0 0 1-7 7H14a7 7 0 0 1-7-7v-6Z"/><path d="M11 38v3M37 38v3"/><path d="M24 8v12"/><path d="M19.5 15.5 24 20l4.5-4.5"/>',
    ),
  },
  hide_exit: {
    tone: 'exit',
    svg: svgIcon(
      '<path d="M21 8H11a2 2 0 0 0-2 2v28a2 2 0 0 0 2 2h10"/><path d="M18 24h21"/><path d="M33 17.5 39.5 24 33 30.5"/>',
    ),
  },
  battery_100: {
    tone: 'battery',
    svg: svgIcon(
      `<rect x="6" y="7" width="32" height="19" rx="3.5"/><rect x="38" y="12.5" width="4" height="8" rx="1.2" fill="currentColor" stroke="none"/><rect x="10.5" y="11" width="6.2" height="11" rx="1.2" fill="currentColor" stroke="none"/><rect x="19" y="11" width="6.2" height="11" rx="1.2" fill="currentColor" stroke="none"/><rect x="27.5" y="11" width="6.2" height="11" rx="1.2" fill="currentColor" stroke="none"/>${svgBadgeText(24, 42.5, '100%', 12.5)}`,
    ),
  },
  pickup_key1: {
    tone: 'gold',
    svg: svgIcon(
      `<circle cx="15" cy="18" r="7"/><circle cx="15" cy="18" r="2.2" fill="currentColor" stroke="none"/><path d="M22 18h18"/><path d="M34 18v6"/><path d="M40 18v8"/>${svgBadgeText(37, 41, '1', 15)}`,
    ),
  },
  pickup_key2: {
    tone: 'gold',
    svg: svgIcon(
      `<circle cx="15" cy="18" r="7"/><circle cx="15" cy="18" r="2.2" fill="currentColor" stroke="none"/><path d="M22 18h18"/><path d="M34 18v6"/><path d="M40 18v8"/>${svgBadgeText(37, 41, '2', 15)}`,
    ),
  },
  pickup_car_key: {
    tone: 'gold',
    svg: svgIcon(
      '<rect x="7" y="16" width="16" height="18" rx="4"/><circle cx="15" cy="25" r="2.3" fill="currentColor" stroke="none"/><path d="M23 25h17"/><path d="M34 25v5"/><path d="M39 25v6"/><path d="M24 13V6"/><path d="M19.5 10.5 24 6l4.5 4.5"/>',
    ),
  },
  pickup_needle: {
    tone: 'cyan',
    svg: svgIcon(
      '<path d="m32 8 8 8"/><path d="m36 12-5 5"/><path d="m26 12 10 10-14 14-10-10 14-14Z"/><path d="m21 21 6 6"/><path d="m17 31-9 9"/>',
    ),
  },
  recover_needle: {
    tone: 'cyan',
    svg: svgIcon(
      '<path d="m28 11 7 7-11 11-7-7 11-11Z"/><path d="m20 26-5 5"/><path d="M11 23a14 14 0 0 1 24-9"/><path d="M35 8v6h-6"/><path d="M37 25a14 14 0 0 1-24 9"/><path d="M13 40v-6h6"/>',
    ),
  },
  pickup_water: {
    tone: 'water',
    svg: svgIcon(
      '<path d="M18 7h12v4H18z"/><path d="M14 11h14l8 8v20a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3V14a3 3 0 0 1 2-3Z"/><path d="M28 14v5h5"/><path d="M24 24c-2.8 3.6-4.5 5.8-4.5 8a4.5 4.5 0 0 0 9 0c0-2.2-1.7-4.4-4.5-8Z" fill="currentColor" stroke="none"/>',
    ),
  },
  note_read: {
    tone: 'neutral',
    svg: svgIcon(
      '<path d="M11 7h17l9 9v25H11V7Z"/><path d="M28 7v9h9"/><path d="M16 23h16"/><path d="M16 29h16"/><path d="M16 35h10"/>',
    ),
  },
  drawer_open: {
    tone: 'neutral',
    svg: svgIcon(
      '<rect x="9" y="8" width="30" height="16" rx="2"/><path d="M20 16h8"/><path d="M24 27v13"/><path d="M19 35.5 24 40.5l5-5"/>',
    ),
  },
  keypad: {
    tone: 'neutral',
    svg: svgIcon(
      '<rect x="10" y="6" width="28" height="36" rx="4"/><path d="M16 12h16"/><circle cx="17" cy="21" r="1.6" fill="currentColor" stroke="none"/><circle cx="24" cy="21" r="1.6" fill="currentColor" stroke="none"/><circle cx="31" cy="21" r="1.6" fill="currentColor" stroke="none"/><circle cx="17" cy="28" r="1.6" fill="currentColor" stroke="none"/><circle cx="24" cy="28" r="1.6" fill="currentColor" stroke="none"/><circle cx="31" cy="28" r="1.6" fill="currentColor" stroke="none"/><circle cx="17" cy="35" r="1.6" fill="currentColor" stroke="none"/><circle cx="24" cy="35" r="1.6" fill="currentColor" stroke="none"/><circle cx="31" cy="35" r="1.6" fill="currentColor" stroke="none"/>',
    ),
  },
  vase_break: {
    tone: 'neutral',
    svg: svgIcon(
      '<path d="M17 8h14"/><path d="M19 8v5l-6 7c-2 2.6-2 7 0 11l3 10h16l3-10c2-4 2-8.4 0-11l-6-7V8"/><path d="m25 14-4 7 5 4-4 8"/><path d="m9 14 4 2"/><path d="m39 14-4 2"/><path d="m38 26 4-1"/>',
    ),
  },
  knife: {
    tone: 'neutral',
    svg: svgIcon(
      '<path d="M39 9 19 29l-4-4L35 9h4Z"/><path d="m17 27-8 8 4 4 8-8"/>',
    ),
  },
  sink_drop_key: {
    tone: 'gold',
    svg: svgIcon(
      `<circle cx="14" cy="12" r="4.5"/><path d="M18.5 12H29v3.5"/><path d="M24 17v10"/><path d="M19.5 22.5 24 27l4.5-4.5"/><path d="M9 30h30v5a6 6 0 0 1-6 6H15a6 6 0 0 1-6-6v-5Z"/>${svgBadgeText(37, 17, '1', 13)}`,
    ),
  },
  sink_check: {
    tone: 'neutral',
    svg: svgIcon(
      '<path d="M18 17v-5a4 4 0 0 1 8 0v2"/><path d="M10 27h28v5a7 7 0 0 1-7 7H17a7 7 0 0 1-7-7v-5Z"/><path d="M24 19c-2 2.6-3 4.2-3 5.5a3 3 0 0 0 6 0c0-1.3-1-2.9-3-5.5Z" fill="currentColor" stroke="none"/>',
    ),
  },
  thermostat: {
    tone: 'warm',
    svg: svgIcon(
      `<path d="M19 28.4V10a3.5 3.5 0 0 0-7 0v18.4a6.5 6.5 0 1 0 7 0Z"/><circle cx="15.5" cy="33.5" r="2.5" fill="currentColor" stroke="none"/><path d="M15.5 20v11"/><path d="M30 27c2 2 2 5 0 7"/><path d="M36 25c2.5 3 2.5 8 0 11"/>${svgBadgeText(35, 19, '°C', 12.5)}`,
    ),
  },
  thermostat_broken: {
    tone: 'muted',
    svg: svgIcon(
      '<path d="M27.5 27.4V10a3.5 3.5 0 0 0-7 0v17.4a6.5 6.5 0 1 0 7 0Z"/><circle cx="24" cy="32.5" r="2.3" fill="currentColor" stroke="none"/><path d="M9 9 39 39"/>',
    ),
  },
  light_on: {
    tone: 'gold',
    svg: svgIcon(
      '<path d="M24 6v4"/><path d="m11 11 3 3"/><path d="m37 11-3 3"/><path d="M7 22h4"/><path d="M37 22h4"/><path d="M18 33h12"/><path d="M19.5 39h9"/><path d="M18 33c0-3-4-5.5-4-11a10 10 0 1 1 20 0c0 5.5-4 8-4 11"/>',
    ),
  },
  light_off: {
    tone: 'muted',
    svg: svgIcon(
      '<path d="M18 33h12"/><path d="M19.5 39h9"/><path d="M18 33c0-3-4-5.5-4-11a10 10 0 0 1 18.8-4.7"/><path d="M33.7 24.4c-.5 4-3.7 6-3.7 8.6"/><path d="M9 9 39 39"/>',
    ),
  },
  tv_on: {
    tone: 'gold',
    svg: svgIcon(
      '<path d="m17 8 7 6 7-6"/><rect x="8" y="14" width="32" height="24" rx="4"/><path d="M24 20v6"/><path d="M19.5 22.5a6.5 6.5 0 1 0 9 0"/>',
    ),
  },
  tv_off: {
    tone: 'muted',
    svg: svgIcon(
      '<path d="m17 8 7 6 7-6"/><rect x="8" y="14" width="32" height="24" rx="4"/><path d="M11 11 37 39"/>',
    ),
  },
  push_bear: {
    tone: 'neutral',
    svg: svgIcon(
      '<circle cx="11" cy="14" r="3.5"/><circle cx="24" cy="14" r="3.5"/><circle cx="17.5" cy="21" r="7.5"/><circle cx="15" cy="20" r="1.2" fill="currentColor" stroke="none"/><circle cx="20" cy="20" r="1.2" fill="currentColor" stroke="none"/><path d="M10 38c0-5 3.3-8.5 7.5-8.5s7.5 3.5 7.5 8.5"/><path d="M29 24h12"/><path d="M36.5 19.5 41 24l-4.5 4.5"/>',
    ),
  },
  lockbox_need_0: {
    tone: 'neutral',
    svg: svgIcon(
      `<rect x="8" y="7" width="32" height="22" rx="3"/><circle cx="18" cy="18" r="3.2"/><circle cx="30" cy="18" r="3.2"/>${svgBadgeText(24, 43, '0/2', 12.5)}`,
    ),
  },
  lockbox_need_1: {
    tone: 'neutral',
    svg: svgIcon(
      `<rect x="8" y="7" width="32" height="22" rx="3"/><circle cx="18" cy="18" r="3.2" fill="currentColor"/><circle cx="30" cy="18" r="3.2"/>${svgBadgeText(24, 43, '1/2', 12.5)}`,
    ),
  },
  lockbox_insert_1: {
    tone: 'gold',
    svg: svgIcon(
      `<rect x="20" y="7" width="21" height="22" rx="3"/><circle cx="27" cy="18" r="2.4" fill="currentColor" stroke="none"/><circle cx="34.5" cy="18" r="2.4"/><circle cx="9.5" cy="18" r="3.8"/><path d="M13.5 18h8.5"/>${svgBadgeText(24, 43, '1/2', 12.5)}`,
    ),
  },
  lockbox_insert_2: {
    tone: 'ready',
    svg: svgIcon(
      `<rect x="20" y="7" width="21" height="22" rx="3"/><circle cx="27" cy="18" r="2.4" fill="currentColor" stroke="none"/><circle cx="34.5" cy="18" r="2.4" fill="currentColor" stroke="none"/><circle cx="9.5" cy="18" r="3.8"/><path d="M13.5 18h8.5"/>${svgBadgeText(24, 43, '2/2', 12.5)}`,
    ),
  },
  lockbox_done: {
    tone: 'ready',
    svg: svgIcon(
      '<rect x="9" y="10" width="30" height="28" rx="4"/><path d="m17 25 5 5 10-11"/>',
    ),
  },
  car_insert_key: {
    tone: 'gold',
    svg: svgIcon(
      '<circle cx="32" cy="24" r="10"/><circle cx="32" cy="24" r="3.2"/><rect x="7" y="19" width="10" height="10" rx="2.5"/><path d="M17 24h11"/><path d="m24.5 20.5 3.5 3.5-3.5 3.5"/>',
    ),
  },
  car_need_key: {
    tone: 'neutral',
    svg: svgIcon(
      `<circle cx="21" cy="27" r="11"/><path d="M21 22v6"/><circle cx="21" cy="31.5" r="1.4" fill="currentColor" stroke="none"/>${svgBadgeText(36, 17, '?', 15)}`,
    ),
  },
  car_need_water: {
    tone: 'water',
    svg: svgIcon(
      `<path d="M7 29h26v6H7z"/><path d="M11 29l3-7h12l3 7"/><circle cx="13" cy="36" r="2.5"/><circle cx="27" cy="36" r="2.5"/><path d="M20 12c-2.2 2.8-3.4 4.5-3.4 6.2a3.4 3.4 0 0 0 6.8 0c0-1.7-1.2-3.4-3.4-6.2Z" fill="currentColor" stroke="none"/>${svgBadgeText(37, 17, '!', 15)}`,
    ),
  },
  car_start: {
    tone: 'ready',
    svg: svgIcon(
      '<path d="M24 13v9"/><path d="M16.5 16.5a11 11 0 1 0 15 0"/><path d="M24 5v3"/><path d="m10 10 2.5 2.5"/><path d="m38 10-2.5 2.5"/><path d="M5 24h3"/><path d="M40 24h3"/>',
    ),
  },
  trunk_load_water: {
    tone: 'water',
    svg: svgIcon(
      '<path d="M9 19 20 8"/><path d="M9 21h30v12H9z"/><circle cx="15" cy="35" r="3"/><circle cx="33" cy="35" r="3"/><path d="M29 11v12"/><path d="M24.5 18.5 29 23l4.5-4.5"/><path d="M20 14c-1.8 2.3-2.8 3.6-2.8 5a2.8 2.8 0 0 0 5.6 0c0-1.4-1-2.7-2.8-5Z" fill="currentColor" stroke="none"/>',
    ),
  },
  trunk_need_water: {
    tone: 'neutral',
    svg: svgIcon(
      '<path d="M9 19 20 8"/><path d="M9 21h30v12H9z"/><circle cx="15" cy="35" r="3"/><circle cx="33" cy="35" r="3"/><path d="M24 10c-2.6 3.3-4.2 5.3-4.2 7.5a4.2 4.2 0 0 0 8.4 0c0-2.2-1.6-4.2-4.2-7.5Z" stroke-dasharray="3 2.5"/>',
    ),
  },
  trunk_loaded: {
    tone: 'ready',
    svg: svgIcon(
      '<path d="M9 21h30v12H9z"/><circle cx="15" cy="35" r="3"/><circle cx="33" cy="35" r="3"/><path d="m17 15 5 5 10-10"/>',
    ),
  },
  default: {
    tone: 'neutral',
    svg: svgIcon(
      '<circle cx="24" cy="24" r="14"/><circle cx="24" cy="24" r="3.5" fill="currentColor" stroke="none"/>',
    ),
  },
};

export function getInteractIconSpec(
  id: InteractIconId | string | null | undefined,
): InteractIconSpec {
  if (!id) return INTERACT_ICON_SPECS.default;
  return INTERACT_ICON_SPECS[id as InteractIconId] ?? INTERACT_ICON_SPECS.default;
}

export function resolveInteractIconId(
  target: InteractableTarget | null,
  ctx: InteractIconContext,
): InteractIconId | null {
  if (!target) return null;
  switch (target.kind) {
    case 'door':
      return ctx.doorIsOpen ? 'door_close' : 'door_open';
    case 'hide':
      if (ctx.hidingSpotType === 'locker') return 'hide_locker';
      if (ctx.hidingSpotType === 'tub') return 'hide_tub';
      return 'hide_under';
    case 'battery':
      return 'battery_100';
    case 'pickup':
      switch (target.itemId) {
        case 'key1':
          return 'pickup_key1';
        case 'key2':
          return 'pickup_key2';
        case 'car_key':
          return 'pickup_car_key';
        case 'needle':
          return 'pickup_needle';
        case 'water_jug':
          return 'pickup_water';
        default:
          return 'default';
      }
    case 'recover_needle':
      return 'recover_needle';
    case 'note':
      return 'note_read';
    case 'dresser':
      return 'drawer_open';
    case 'prison_keypad':
      return 'keypad';
    case 'vase':
      return 'vase_break';
    case 'kitchen_knife':
      return 'knife';
    case 'kitchen_sink':
      return ctx.heldItem === 'key1' ? 'sink_drop_key' : 'sink_check';
    case 'electric_blanket':
      return ctx.electricBlanketUsed ? 'thermostat_broken' : 'thermostat';
    case 'room_light_switch':
      return ctx.roomLightIsOn ? 'light_off' : 'light_on';
    case 'light_switch':
      return 'light_on';
    case 'crt_tv':
      return ctx.tvActive ? 'tv_off' : 'tv_on';
    case 'teddy_bear':
      return 'push_bear';
    case 'lockbox': {
      if (ctx.lockboxKey1 && ctx.lockboxKey2) return 'lockbox_done';
      const inserted = (ctx.lockboxKey1 ? 1 : 0) + (ctx.lockboxKey2 ? 1 : 0);
      const canInsert =
        (ctx.heldItem === 'key1' && !ctx.lockboxKey1) ||
        (ctx.heldItem === 'key2' && !ctx.lockboxKey2);
      if (canInsert) {
        return inserted === 0 ? 'lockbox_insert_1' : 'lockbox_insert_2';
      }
      return inserted === 0 ? 'lockbox_need_0' : 'lockbox_need_1';
    }
    case 'car_ignition':
      if (!ctx.carKeyInserted) {
        return ctx.heldItem === 'car_key' ? 'car_insert_key' : 'car_need_key';
      }
      if (!ctx.waterLoaded) return 'car_need_water';
      return 'car_start';
    case 'car_trunk':
      if (ctx.waterLoaded) return 'trunk_loaded';
      if (ctx.heldItem === 'water_jug') return 'trunk_load_water';
      return 'trunk_need_water';
    default:
      return 'default';
  }
}
