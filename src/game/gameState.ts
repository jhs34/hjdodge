import {
  ITEM_LABELS,
  type ItemId,
  type Vec3,
  type WorldItem,
} from '../types/game';

export const MAX_DAYS = 5;
export const MAX_PLAYER_HP = 3;
export const HEAT_BARRIER_SECONDS = 45;
export const NEEDLE_REUSE_COOLDOWN_SECONDS = 90;
export const FLASHLIGHT_MAX_BATTERY = 100;
export const FLASHLIGHT_DRAIN_DURATION_SEC = 300;

export class GameState {
  public day = 1;
  public hp = MAX_PLAYER_HP;
  public heldItem: ItemId | null = null;
  public flashlightOn = false;
  public flashlightBattery = FLASHLIGHT_MAX_BATTERY;

  // Per-run randomized clues & safety hazards
  public readonly prisonPassword: [number, number, number];
  public readonly clueSinkIndex: 0 | 1 | 2;
  public readonly safeTubIndex: 0 | 1;

  // Persistent house progress across Days 1..5
  public dresserOpened = false;
  public prisonBridgeLocked = false;
  public vaseBroken = false;
  public teddyPushed = false;
  public lockboxKey1 = false;
  public lockboxKey2 = false;
  public carKeySpawned = false;
  public carKeyInserted = false;
  public waterLoaded = false;
  public tvActive = false;
  public tvCooldownSec = 0;
  public electricBlanketTimerSec = 0;
  public needleCooldownSec = 0;
  public lastDeathReason = '';

  constructor(
    presetPassword?: [number, number, number],
    presetSink?: 0 | 1 | 2,
    presetSafeTub?: 0 | 1,
  ) {
    this.prisonPassword = presetPassword ?? [
      Math.floor(Math.random() * 10),
      Math.floor(Math.random() * 10),
      Math.floor(Math.random() * 10),
    ];
    this.clueSinkIndex =
      presetSink ?? (Math.floor(Math.random() * 3) as 0 | 1 | 2);
    this.safeTubIndex = presetSafeTub ?? (Math.random() < 0.5 ? 0 : 1);
  }

  public checkPrisonPassword(input: string): boolean {
    if (input === this.prisonPassword.join('')) {
      this.prisonBridgeLocked = true;
      return true;
    }
    return false;
  }

  public tickTimers(dt: number): boolean {
    let heatJustExpired = false;
    if (this.electricBlanketTimerSec > 0) {
      this.electricBlanketTimerSec = Math.max(
        0,
        this.electricBlanketTimerSec - dt,
      );
      if (this.electricBlanketTimerSec === 0) {
        heatJustExpired = true;
      }
    }
    if (this.tvCooldownSec > 0) {
      this.tvCooldownSec = Math.max(0, this.tvCooldownSec - dt);
    }
    if (this.needleCooldownSec > 0) {
      this.needleCooldownSec = Math.max(0, this.needleCooldownSec - dt);
    }
    return heatJustExpired;
  }

  public toggleFlashlight(): 'ON' | 'OFF' | 'EMPTY' {
    if (this.flashlightBattery <= 0) {
      this.flashlightOn = false;
      return 'EMPTY';
    }
    this.flashlightOn = !this.flashlightOn;
    return this.flashlightOn ? 'ON' : 'OFF';
  }

  public tickFlashlight(dt: number): { depleted: boolean } {
    if (!this.flashlightOn || dt <= 0) {
      return { depleted: false };
    }
    const drainRate = FLASHLIGHT_MAX_BATTERY / FLASHLIGHT_DRAIN_DURATION_SEC;
    this.flashlightBattery = Math.max(
      0,
      this.flashlightBattery - drainRate * dt,
    );
    if (this.flashlightBattery <= 1e-4) {
      this.flashlightBattery = 0;
      this.flashlightOn = false;
      return { depleted: true };
    }
    return { depleted: false };
  }

  public rechargeFlashlight(): boolean {
    if (this.flashlightBattery >= 99.5) {
      return false;
    }
    this.flashlightBattery = FLASHLIGHT_MAX_BATTERY;
    return true;
  }

  public startNeedleRecoveryCooldown(): void {
    this.needleCooldownSec = NEEDLE_REUSE_COOLDOWN_SECONDS;
  }

  public isGrannyRoomHeated(): boolean {
    return this.electricBlanketTimerSec > 0;
  }

  public applyDamage(amount: number): { died: boolean } {
    this.hp = Math.max(0, this.hp - amount);
    return { died: this.hp <= 0 };
  }

  public dropHeldItem(
    dropPos: Vec3,
    items: WorldItem[],
  ): { droppedItem: ItemId | null } {
    if (!this.heldItem) return { droppedItem: null };
    const id = this.heldItem;
    const item = items.find((i) => i.id === id);
    if (item) {
      item.x = dropPos.x;
      item.y = dropPos.y + 0.14;
      item.z = dropPos.z;
      item.pickedUp = false;
      item.visible = true;
    }
    this.heldItem = null;
    return { droppedItem: id };
  }

  public pickupItem(
    itemId: ItemId,
    dropPos: Vec3,
    items: WorldItem[],
  ): { picked: boolean; swappedFrom: ItemId | null } {
    const target = items.find((i) => i.id === itemId);
    if (!target || !target.visible || target.pickedUp) {
      return { picked: false, swappedFrom: null };
    }

    let swappedFrom: ItemId | null = null;
    if (this.heldItem && this.heldItem !== itemId) {
      const dropRes = this.dropHeldItem(dropPos, items);
      swappedFrom = dropRes.droppedItem;
    }

    target.pickedUp = true;
    target.visible = false;
    this.heldItem = itemId;
    return { picked: true, swappedFrom };
  }

  public setElectricBlanketTemp(
    tempC: number,
  ): 'ACTIVATED' | 'OVERHEAT' | 'TOO_COOL' {
    if (tempC === 69) {
      this.electricBlanketTimerSec = HEAT_BARRIER_SECONDS;
      return 'ACTIVATED';
    }
    return tempC > 69 ? 'OVERHEAT' : 'TOO_COOL';
  }

  public tryInsertLockboxKey(items: WorldItem[]): {
    status: 'INSERTED_ONE' | 'UNLOCKED_CAR_KEY' | 'ALREADY_DONE' | 'WRONG_ITEM';
    insertedKey?: ItemId;
  } {
    if (this.carKeySpawned) {
      return { status: 'ALREADY_DONE' };
    }

    if (this.heldItem === 'key1' && !this.lockboxKey1) {
      this.lockboxKey1 = true;
      this.heldItem = null;
      if (this.lockboxKey2) {
        this.spawnCarKey(items);
        return { status: 'UNLOCKED_CAR_KEY', insertedKey: 'key1' };
      }
      return { status: 'INSERTED_ONE', insertedKey: 'key1' };
    }

    if (this.heldItem === 'key2' && !this.lockboxKey2) {
      this.lockboxKey2 = true;
      this.heldItem = null;
      if (this.lockboxKey1) {
        this.spawnCarKey(items);
        return { status: 'UNLOCKED_CAR_KEY', insertedKey: 'key2' };
      }
      return { status: 'INSERTED_ONE', insertedKey: 'key2' };
    }

    return { status: 'WRONG_ITEM' };
  }

  private spawnCarKey(items: WorldItem[]): void {
    this.carKeySpawned = true;
    const carKey = items.find((i) => i.id === 'car_key');
    if (carKey) {
      carKey.visible = true;
      carKey.pickedUp = false;
    }
  }

  public advanceDayOrGameOver(
    cause: string,
    safeDropPos: Vec3,
    items: WorldItem[],
  ): 'NEXT_DAY' | 'GAME_OVER' {
    this.lastDeathReason = cause;
    this.dropHeldItem(safeDropPos, items);
    this.tvActive = false;
    this.flashlightOn = false;

    if (this.day >= MAX_DAYS) {
      return 'GAME_OVER';
    }

    this.day += 1;
    this.hp = MAX_PLAYER_HP;
    this.needleCooldownSec = 0;
    return 'NEXT_DAY';
  }

  public getHeldItemLabel(): string | null {
    return this.heldItem ? ITEM_LABELS[this.heldItem] : null;
  }
}
