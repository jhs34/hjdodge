import { describe, expect, it } from 'vitest';
import type { InteractableTarget } from '../types/game';
import {
  INTERACT_ICON_SPECS,
  resolveInteractIconId,
  type InteractIconContext,
} from '../ui/interactIcons';

function makeContext(
  overrides: Partial<InteractIconContext> = {},
): InteractIconContext {
  return {
    heldItem: null,
    hidingSpotType: null,
    doorIsOpen: false,
    roomLightIsOn: false,
    tvActive: false,
    electricBlanketUsed: false,
    lockboxKey1: false,
    lockboxKey2: false,
    carKeyInserted: false,
    waterLoaded: false,
    ...overrides,
  };
}

function makeTarget(
  kind: InteractableTarget['kind'],
  extra: Partial<InteractableTarget> = {},
): InteractableTarget {
  return {
    id: `test_${kind}`,
    kind,
    label: 'test',
    worldPos: { x: 0, y: 0, z: 0 },
    ...extra,
  };
}

describe('interactIcons', () => {
  it('defines valid boxless SVG specs with non-empty tones for all icon IDs', () => {
    for (const [key, spec] of Object.entries(INTERACT_ICON_SPECS)) {
      expect(spec.tone, key).toBeTruthy();
      expect(spec.svg.startsWith('<svg '), key).toBe(true);
      expect(spec.svg.includes('viewBox="0 0 48 48"'), key).toBe(true);
      expect(spec.svg.endsWith('</svg>'), key).toBe(true);
    }
  });

  it('encodes self-explanatory badges directly in SVG icons', () => {
    expect(INTERACT_ICON_SPECS.battery_100.tone).toBe('battery');
    expect(INTERACT_ICON_SPECS.battery_100.svg).toContain('100%');
    expect(INTERACT_ICON_SPECS.pickup_key1.svg).toContain('>1<');
    expect(INTERACT_ICON_SPECS.pickup_key2.svg).toContain('>2<');
    expect(INTERACT_ICON_SPECS.lockbox_need_0.svg).toContain('0/2');
    expect(INTERACT_ICON_SPECS.lockbox_need_1.svg).toContain('1/2');
    expect(INTERACT_ICON_SPECS.lockbox_insert_1.svg).toContain('1/2');
    expect(INTERACT_ICON_SPECS.lockbox_insert_2.svg).toContain('2/2');
    expect(INTERACT_ICON_SPECS.thermostat.svg).toContain('°C');
  });

  it('resolves door, hide, pickup, and static object icons accurately without trap spoilers', () => {
    expect(
      resolveInteractIconId(makeTarget('door'), makeContext({ doorIsOpen: false })),
    ).toBe('door_open');
    expect(
      resolveInteractIconId(makeTarget('door'), makeContext({ doorIsOpen: true })),
    ).toBe('door_close');

    expect(
      resolveInteractIconId(makeTarget('hide'), makeContext({ hidingSpotType: 'bed' })),
    ).toBe('hide_under');
    expect(
      resolveInteractIconId(makeTarget('hide'), makeContext({ hidingSpotType: 'table' })),
    ).toBe('hide_under');
    expect(
      resolveInteractIconId(makeTarget('hide'), makeContext({ hidingSpotType: 'locker' })),
    ).toBe('hide_locker');
    expect(
      resolveInteractIconId(makeTarget('hide'), makeContext({ hidingSpotType: 'tub' })),
    ).toBe('hide_tub');

    expect(resolveInteractIconId(makeTarget('battery'), makeContext())).toBe('battery_100');

    expect(
      resolveInteractIconId(makeTarget('pickup', { itemId: 'key1' }), makeContext()),
    ).toBe('pickup_key1');
    expect(
      resolveInteractIconId(makeTarget('pickup', { itemId: 'key2' }), makeContext()),
    ).toBe('pickup_key2');
    expect(
      resolveInteractIconId(makeTarget('pickup', { itemId: 'car_key' }), makeContext()),
    ).toBe('pickup_car_key');
    expect(
      resolveInteractIconId(makeTarget('pickup', { itemId: 'needle' }), makeContext()),
    ).toBe('pickup_needle');
    expect(
      resolveInteractIconId(makeTarget('pickup', { itemId: 'water_jug' }), makeContext()),
    ).toBe('pickup_water');
    expect(resolveInteractIconId(makeTarget('recover_needle'), makeContext())).toBe(
      'recover_needle',
    );

    expect(resolveInteractIconId(makeTarget('note'), makeContext())).toBe('note_read');
    expect(resolveInteractIconId(makeTarget('dresser'), makeContext())).toBe('drawer_open');
    expect(resolveInteractIconId(makeTarget('prison_keypad'), makeContext())).toBe('keypad');
    expect(resolveInteractIconId(makeTarget('vase'), makeContext())).toBe('vase_break');
    expect(resolveInteractIconId(makeTarget('kitchen_knife'), makeContext())).toBe('knife');
    expect(resolveInteractIconId(makeTarget('teddy_bear'), makeContext())).toBe('push_bear');

    // Empty-room trap switch intentionally matches normal light_on icon without spoiling spider trap
    expect(
      resolveInteractIconId(makeTarget('room_light_switch'), makeContext({ roomLightIsOn: false })),
    ).toBe('light_on');
    expect(
      resolveInteractIconId(makeTarget('room_light_switch'), makeContext({ roomLightIsOn: true })),
    ).toBe('light_off');
    expect(resolveInteractIconId(makeTarget('light_switch'), makeContext())).toBe('light_on');
  });

  it('resolves stateful icons for sink, thermostat, TV, lockbox, car ignition, and trunk', () => {
    expect(
      resolveInteractIconId(makeTarget('kitchen_sink'), makeContext({ heldItem: null })),
    ).toBe('sink_check');
    expect(
      resolveInteractIconId(makeTarget('kitchen_sink'), makeContext({ heldItem: 'key1' })),
    ).toBe('sink_drop_key');

    expect(
      resolveInteractIconId(makeTarget('electric_blanket'), makeContext({ electricBlanketUsed: false })),
    ).toBe('thermostat');
    expect(
      resolveInteractIconId(makeTarget('electric_blanket'), makeContext({ electricBlanketUsed: true })),
    ).toBe('thermostat_broken');

    expect(
      resolveInteractIconId(makeTarget('crt_tv'), makeContext({ tvActive: false })),
    ).toBe('tv_on');
    expect(
      resolveInteractIconId(makeTarget('crt_tv'), makeContext({ tvActive: true })),
    ).toBe('tv_off');

    expect(resolveInteractIconId(makeTarget('lockbox'), makeContext())).toBe(
      'lockbox_need_0',
    );
    expect(
      resolveInteractIconId(makeTarget('lockbox'), makeContext({ heldItem: 'key1' })),
    ).toBe('lockbox_insert_1');
    expect(
      resolveInteractIconId(makeTarget('lockbox'), makeContext({ lockboxKey1: true })),
    ).toBe('lockbox_need_1');
    expect(
      resolveInteractIconId(
        makeTarget('lockbox'),
        makeContext({ lockboxKey1: true, heldItem: 'key2' }),
      ),
    ).toBe('lockbox_insert_2');
    expect(
      resolveInteractIconId(
        makeTarget('lockbox'),
        makeContext({ lockboxKey1: true, lockboxKey2: true }),
      ),
    ).toBe('lockbox_done');

    expect(resolveInteractIconId(makeTarget('car_ignition'), makeContext())).toBe(
      'car_need_key',
    );
    expect(
      resolveInteractIconId(makeTarget('car_ignition'), makeContext({ heldItem: 'car_key' })),
    ).toBe('car_insert_key');
    expect(
      resolveInteractIconId(makeTarget('car_ignition'), makeContext({ carKeyInserted: true })),
    ).toBe('car_need_water');
    expect(
      resolveInteractIconId(
        makeTarget('car_ignition'),
        makeContext({ carKeyInserted: true, waterLoaded: true }),
      ),
    ).toBe('car_start');

    expect(resolveInteractIconId(makeTarget('car_trunk'), makeContext())).toBe(
      'trunk_need_water',
    );
    expect(
      resolveInteractIconId(makeTarget('car_trunk'), makeContext({ heldItem: 'water_jug' })),
    ).toBe('trunk_load_water');
    expect(
      resolveInteractIconId(makeTarget('car_trunk'), makeContext({ waterLoaded: true })),
    ).toBe('trunk_loaded');
  });
});
