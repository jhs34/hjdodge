import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { loadCustomTextureOrFallback } from '../assets/customAssets';
import {
  AnimatedTvStatic,
  createBlankMirrorTexture,
  createBloodDripTexture,
  createBloodPuddleTexture,
  createCalendar69Texture,
  createClueFaucetTexture,
  createClueMirrorTexture,
  createClueSpiderWallTexture,
  createHouseTextures,
  createKeypadOrderSketchTexture,
  createSubtleHintTexture,
  createWallScratch69Texture,
  type HouseTextureSet,
} from '../assets/proceduralTextures';
import { RoomLightFlickerController } from '../graphics/roomLightFlicker';
import type {
  BatteryPickupDef,
  DoorDef,
  ItemId,
  RoomId,
  RoomLightId,
  RoomLightSwitchDef,
  Vec3,
  WorldItem,
} from '../types/game';
import {
  CEILING_1F_Y,
  CEILING_2F_Y,
  CEILING_B1_Y,
  FLOOR_1F_Y,
  FLOOR_2F_Y,
  FLOOR_B1_Y,
  GRANDFATHER_CLOCK_POS,
} from './houseLayout';

export interface DoorVisual {
  def: DoorDef;
  pivot: THREE.Group;
  currentAngle: number;
  targetAngle: number;
}

export interface RoomLightRig {
  def: RoomLightSwitchDef;
  bulbMat: THREE.MeshBasicMaterial;
  rockerMesh: THREE.Mesh;
  indicatorMat: THREE.MeshBasicMaterial;
  startGlowLight?: THREE.PointLight;
  isOn: boolean;
}

export interface BuiltHouseScene {
  textures: HouseTextureSet;
  tvStatic: AnimatedTvStatic;
  doorVisuals: Map<string, DoorVisual>;
  itemMeshes: Map<ItemId, THREE.Group>;
  batteryMeshes: Map<string, THREE.Group>;
  roomLights: Map<RoomLightId, RoomLightRig>;
  trapsGroup: THREE.Group;
  clockPendulumPivot: THREE.Object3D;
  emptyRoomLight: THREE.PointLight;
  emptyBulbMat: THREE.MeshBasicMaterial;
  blanketHeatLight: THREE.PointLight;
  blanketMat: THREE.MeshStandardMaterial;
  blanketOverheatGroup: THREE.Group;
  blanketSparkGroup: THREE.Group;
  blanketScorchMesh: THREE.Mesh;
  dresserDrawer: THREE.Group;
  prisonButtonLedMat: THREE.MeshBasicMaterial;
  prisonSupportBeams: THREE.Group;
  prisonPlanks: THREE.Group;
  vaseIntact: THREE.Group;
  vaseShards: THREE.Group;
  bathWater: THREE.Mesh;
  tubBloodMarks: THREE.Group;
  spiderRig: THREE.Group;
  teddyGroup: THREE.Group;
  lockboxLed1Mat: THREE.MeshBasicMaterial;
  lockboxLed2Mat: THREE.MeshBasicMaterial;
  carGroup: THREE.Group;
  drivewayGroup: THREE.Group;
  kitchenSinkGroup: THREE.Group;
  soySauceJetGroup: THREE.Group;
  soySaucePuddle: THREE.Mesh;
  carTrunkPivot: THREE.Group;
  carHeadlightMat: THREE.MeshBasicMaterial;
  garageShutter: THREE.Mesh;
  carWheels: THREE.Mesh[];
  carHeadlightBeam: THREE.Mesh;
  setRoomLightState: (id: RoomLightId, on: boolean) => void;
  resetAllRoomLightsOff: () => void;
  updateDynamicLightShadows: (
    playerPos: Vec3,
    playerRoom: RoomId | null,
    maxRoomShadowLights: number,
    mapSize: number,
    blurRadius: number,
    elapsedSec?: number,
  ) => void;
  hasActiveRoomShadow: () => boolean;
  updateRoomLightFlicker: (dt: number) => void;
  updateAmbientDust: (dt: number) => void;
  applyRunClues: (
    password: [number, number, number],
    clueSinkIndex: number,
    safeTubIndex: 0 | 1,
  ) => void;
  updateVisibilityForPlayer: (playerX: number, playerY: number, playerZ: number) => void;
  setCutsceneFloorMode: (mode: 'NONE' | 'ENDING_1' | 'ENDING_2') => void;
  dispose: () => void;
}

class StaticBatcher {
  private readonly castBuckets = new Map<
    THREE.Material,
    THREE.BufferGeometry[]
  >();
  private readonly noCastBuckets = new Map<
    THREE.Material,
    THREE.BufferGeometry[]
  >();

  public addBox(
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    material: THREE.Material,
    rotX = 0,
    rotY = 0,
    rotZ = 0,
    castShadow = true,
  ): void {
    const geo = new THREE.BoxGeometry(w, h, d);
    if (rotX !== 0) geo.rotateX(rotX);
    if (rotY !== 0) geo.rotateY(rotY);
    if (rotZ !== 0) geo.rotateZ(rotZ);
    geo.translate(x, y, z);

    const targetMap = castShadow ? this.castBuckets : this.noCastBuckets;
    let list = targetMap.get(material);
    if (!list) {
      list = [];
      targetMap.set(material, list);
    }
    list.push(geo);
  }

  public addDoorFrame(
    x: number,
    y: number,
    z: number,
    rotY: number,
    woodMat: THREE.Material,
  ): void {
    const offsets: Array<[number, number, number, number, number, number]> = [
      [0.1, 2.38, 0.28, -0.7, 1.19, 0],
      [0.1, 2.38, 0.28, 0.7, 1.19, 0],
      [1.5, 0.1, 0.28, 0, 2.38, 0],
    ];
    const cos = Math.cos(rotY);
    const sin = Math.sin(rotY);
    for (const [w, h, d, lx, ly, lz] of offsets) {
      const wx = x + lx * cos + lz * sin;
      const wz = z - lx * sin + lz * cos;
      this.addBox(w, h, d, wx, y + ly, wz, woodMat, 0, rotY, 0, true);
    }
  }

  public addBed(
    x: number,
    y: number,
    z: number,
    rotY: number,
    scaleX: number,
    woodMat: THREE.Material,
    fabricMat: THREE.Material,
    blanketMat: THREE.Material,
    pillowMat: THREE.Material,
  ): void {
    const parts: Array<[number, number, number, number, number, number, THREE.Material]> = [
      [0.11, 0.44, 0.11, -0.68, 0.22, -0.92, woodMat],
      [0.11, 0.44, 0.11, 0.68, 0.22, -0.92, woodMat],
      [0.11, 0.44, 0.11, -0.68, 0.22, 0.92, woodMat],
      [0.11, 0.44, 0.11, 0.68, 0.22, 0.92, woodMat],
      [1.5, 0.12, 2.02, 0, 0.46, 0, woodMat],
      [1.52, 0.72, 0.1, 0, 0.78, 0.98, woodMat],
      [1.38, 0.2, 1.86, 0, 0.62, -0.02, fabricMat],
      [1.42, 0.12, 1.25, 0, 0.68, -0.32, blanketMat],
      [0.92, 0.11, 0.42, 0, 0.76, 0.68, pillowMat],
    ];
    const cos = Math.cos(rotY);
    const sin = Math.sin(rotY);
    for (const [w, h, d, lx, ly, lz, mat] of parts) {
      const sx = lx * scaleX;
      const wx = x + sx * cos + lz * sin;
      const wz = z - sx * sin + lz * cos;
      this.addBox(w * scaleX, h, d, wx, y + ly, wz, mat, 0, rotY, 0, true);
    }
  }

  /**
   * Builds a hollow 3D locker with a slightly ajar door and vertical center eye-level slit,
   * so the player sitting inside can look through the real 3D door gap without any overlay bars!
   */
  public addLocker(
    x: number,
    y: number,
    z: number,
    rotY: number,
    woodMat: THREE.Material,
    metalMat: THREE.Material,
  ): void {
    const parts: Array<[number, number, number, number, number, number, THREE.Material, number]> = [
      // Solid back, top, bottom, and left/right sides (local -X is front)
      [0.08, 2.15, 1.22, 0.36, 1.075, 0, woodMat, 0],
      [0.82, 0.08, 1.24, 0, 2.11, 0, woodMat, 0],
      [0.82, 0.08, 1.24, 0, 0.04, 0, woodMat, 0],
      [0.8, 2.06, 0.08, 0, 1.075, -0.57, woodMat, 0],
      [0.8, 2.06, 0.08, 0, 1.075, 0.57, woodMat, 0],
      // Flush front corner stiles sealing door hinge edges on both sides
      [0.06, 2.06, 0.09, -0.39, 1.075, -0.545, woodMat, 0],
      [0.06, 2.06, 0.09, -0.39, 1.075, 0.545, woodMat, 0],
      // Closed right-hand door leaf (-Z): overlaps -Z stile cleanly, stops at -0.08
      [0.045, 1.98, 0.48, -0.39, 1.075, -0.32, woodMat, 0],
      // Ajar left-hand door leaf (+Z): outer hinge pinned flush at (-0.39, +0.545), inner edge swung outward
      [0.045, 1.98, 0.47, -0.4274, 1.075, 0.313, woodMat, 0.16],
      // Metal handles on door leaves
      [0.04, 0.18, 0.03, -0.425, 1.05, -0.11, metalMat, 0],
      [0.04, 0.18, 0.03, -0.484, 1.05, 0.115, metalMat, 0.16],
    ];
    // Horizontal door louver ribs below & above eye height (leaving y=1.35..1.72 clear)
    for (let i = 0; i < 3; i++) {
      parts.push([0.055, 0.035, 0.28, -0.4, 1.78 + i * 0.09, -0.32, metalMat, 0]);
      parts.push([0.055, 0.035, 0.28, -0.437, 1.78 + i * 0.09, 0.315, metalMat, 0.16]);
    }

    const cos = Math.cos(rotY);
    const sin = Math.sin(rotY);
    for (const [w, h, d, lx, ly, lz, mat, localRotY] of parts) {
      const wx = x + lx * cos + lz * sin;
      const wz = z - lx * sin + lz * cos;
      this.addBox(w, h, d, wx, y + ly, wz, mat, 0, rotY + localRotY, 0, true);
    }
  }

  public addBathroomSink(
    x: number,
    y: number,
    z: number,
    porcelainMat: THREE.Material,
    metalMat: THREE.Material,
  ): void {
    this.addBox(0.55, 0.82, 0.9, x, y + 0.41, z, porcelainMat);
    this.addBox(0.45, 0.12, 0.72, x + 0.04, y + 0.84, z, porcelainMat);
    this.addBox(0.1, 0.22, 0.1, x - 0.16, y + 0.96, z, metalMat);
  }

  public addBathtub(
    x: number,
    y: number,
    z: number,
    porcelainMat: THREE.Material,
    metalMat: THREE.Material,
  ): void {
    this.addBox(1.5, 0.12, 2.65, x, y + 0.06, z, porcelainMat);
    this.addBox(0.12, 0.68, 2.65, x - 0.69, y + 0.35, z, porcelainMat);
    this.addBox(0.12, 0.68, 2.65, x + 0.69, y + 0.35, z, porcelainMat);
    this.addBox(1.5, 0.68, 0.12, x, y + 0.35, z - 1.26, porcelainMat);
    this.addBox(1.5, 0.68, 0.12, x, y + 0.35, z + 1.26, porcelainMat);
    this.addBox(0.12, 0.18, 0.18, x - 0.5, y + 0.74, z - 1.08, metalMat);
  }

  private flushBucket(
    buckets: Map<THREE.Material, THREE.BufferGeometry[]>,
    target: THREE.Group,
    castShadow: boolean,
  ): void {
    for (const [material, geometries] of buckets.entries()) {
      if (geometries.length === 0) continue;
      const merged =
        geometries.length === 1
          ? geometries[0]
          : mergeGeometries(geometries, false);
      if (merged) {
        const mesh = new THREE.Mesh(merged, material);
        mesh.castShadow = castShadow;
        mesh.receiveShadow = true;
        target.add(mesh);
      }
      if (geometries.length > 1) {
        for (const g of geometries) g.dispose();
      }
    }
    buckets.clear();
  }

  public flushInto(target: THREE.Group): void {
    this.flushBucket(this.castBuckets, target, true);
    this.flushBucket(this.noCastBuckets, target, false);
  }
}

function addBox(
  parent: THREE.Object3D,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  material: THREE.Material,
  castShadow = true,
  receiveShadow = true,
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;
  parent.add(mesh);
  return mesh;
}

export function createBearTrapMesh(textures: HouseTextureSet): THREE.Group {
  const group = new THREE.Group();
  const metalMat = new THREE.MeshStandardMaterial({
    map: textures.rustedMetal,
    normalMap: textures.rustedMetalNormal,
    normalScale: new THREE.Vector2(0.75, 0.75),
    roughnessMap: textures.rustedMetalRm,
    metalnessMap: textures.rustedMetalRm,
    roughness: 1.0,
    metalness: 1.0,
  });

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.24, 0.032, 6, 14),
    metalMat,
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.035;
  group.add(ring);

  const plate = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.12, 0.03, 10),
    metalMat,
  );
  plate.position.y = 0.02;
  group.add(plate);

  const spikeGeo = new THREE.ConeGeometry(0.022, 0.07, 4);
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const spike = new THREE.Mesh(spikeGeo, metalMat);
    spike.position.set(Math.cos(angle) * 0.22, 0.07, Math.sin(angle) * 0.22);
    group.add(spike);
  }

  group.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });

  return group;
}

export function createPickupMesh(itemId: ItemId): THREE.Group {
  const grp = new THREE.Group();

  if (itemId === 'key1' || itemId === 'key2' || itemId === 'car_key') {
    const color =
      itemId === 'key1' ? 0xd9a74a : itemId === 'key2' ? 0x9aaec4 : 0xc93a3a;
    const mat = new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.22,
      roughness: 0.26,
      metalness: 0.9,
    });
    const bow = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.018, 6, 12), mat);
    bow.rotation.x = Math.PI / 2;
    bow.position.z = -0.07;
    grp.add(bow);
    addBox(grp, 0.025, 0.02, 0.16, 0, 0, 0.03, mat);
    addBox(grp, 0.045, 0.02, 0.025, 0.025, 0, 0.09, mat);
    addBox(grp, 0.035, 0.02, 0.022, 0.02, 0, 0.055, mat);
  } else if (itemId === 'needle') {
    const mat = new THREE.MeshStandardMaterial({
      color: 0xe2fbff,
      emissive: 0x35d6ff,
      emissiveIntensity: 0.95,
      roughness: 0.16,
      metalness: 0.85,
    });
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.031, 0.031, 0.31, 8),
      mat,
    );
    body.rotation.z = Math.PI / 2;
    grp.add(body);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.015, 0.13, 6), mat);
    tip.rotation.z = -Math.PI / 2;
    tip.position.x = 0.21;
    grp.add(tip);
    const halo = new THREE.Mesh(
      new THREE.RingGeometry(0.16, 0.25, 16),
      new THREE.MeshBasicMaterial({
        color: 0x45e8ff,
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = -0.105;
    halo.castShadow = false;
    halo.receiveShadow = false;
    grp.add(halo);
  } else {
    const jugMat = new THREE.MeshStandardMaterial({
      color: 0x3c7fb5,
      emissive: 0x163854,
      emissiveIntensity: 0.22,
      roughness: 0.34,
      metalness: 0.04,
    });
    addBox(grp, 0.24, 0.34, 0.18, 0, 0.17, 0, jugMat);
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, 0.06, 8),
      new THREE.MeshStandardMaterial({ color: 0xe6e0d4, roughness: 0.48, metalness: 0.02 }),
    );
    cap.position.set(0.04, 0.36, 0);
    grp.add(cap);
  }

  grp.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });
  return grp;
}

export function createBatteryPickupMesh(): THREE.Group {
  const grp = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x1f242c,
    roughness: 0.38,
    metalness: 0.3,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd4a44a,
    emissive: 0x6b4b14,
    emissiveIntensity: 0.35,
    roughness: 0.28,
    metalness: 0.88,
  });
  const capMat = new THREE.MeshStandardMaterial({
    color: 0xdfe4ea,
    emissive: 0x3d4854,
    emissiveIntensity: 0.25,
    roughness: 0.22,
    metalness: 0.92,
  });

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.16, 12), bodyMat);
  body.position.y = 0.085;
  grp.add(body);

  const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.057, 0.057, 0.05, 12), brassMat);
  ring.position.y = 0.14;
  grp.add(ring);

  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.026, 10), capMat);
  cap.position.y = 0.178;
  grp.add(cap);

  grp.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });
  return grp;
}

export function buildFullHouseScene(
  scene: THREE.Scene,
  doors: DoorDef[],
  items: WorldItem[],
  lightSwitches: readonly RoomLightSwitchDef[] = [],
  batteries: readonly BatteryPickupDef[] = [],
  maxAnisotropy = 1,
): BuiltHouseScene {
  const textures = createHouseTextures(maxAnisotropy);
  const tvStatic = new AnimatedTvStatic();
  const root = new THREE.Group();
  scene.add(root);

  const floor2Group = new THREE.Group();
  const floor1Group = new THREE.Group();
  const floorB1Group = new THREE.Group();
  const stairs21Group = new THREE.Group();
  const stairs1BGroup = new THREE.Group();
  const drivewayGroup = new THREE.Group();
  drivewayGroup.visible = false;
  root.add(
    floor2Group,
    floor1Group,
    floorB1Group,
    stairs21Group,
    stairs1BGroup,
    drivewayGroup,
  );

  const floorMat = new THREE.MeshStandardMaterial({
    map: textures.woodFloor,
    normalMap: textures.woodFloorNormal,
    normalScale: new THREE.Vector2(0.7, 0.7),
    roughnessMap: textures.woodFloorRoughness,
    roughness: 1.0,
    metalness: 0.0,
  });
  const wallMat = new THREE.MeshStandardMaterial({
    map: textures.wallpaper,
    normalMap: textures.wallpaperNormal,
    normalScale: new THREE.Vector2(0.55, 0.55),
    roughnessMap: textures.wallpaperRoughness,
    roughness: 1.0,
    metalness: 0.0,
  });
  const ceilingMat = new THREE.MeshStandardMaterial({
    map: textures.ceiling,
    normalMap: textures.ceilingNormal,
    normalScale: new THREE.Vector2(0.5, 0.5),
    roughnessMap: textures.ceilingRoughness,
    roughness: 1.0,
    metalness: 0.0,
  });
  const woodMat = new THREE.MeshStandardMaterial({
    map: textures.walnutWood,
    normalMap: textures.walnutWoodNormal,
    normalScale: new THREE.Vector2(0.55, 0.55),
    roughnessMap: textures.walnutWoodRoughness,
    roughness: 1.0,
    metalness: 0.0,
  });
  const fabricMat = new THREE.MeshStandardMaterial({
    map: textures.fabric,
    normalMap: textures.fabricNormal,
    normalScale: new THREE.Vector2(0.45, 0.45),
    roughnessMap: textures.fabricRoughness,
    roughness: 1.0,
    metalness: 0.0,
  });
  const metalMat = new THREE.MeshStandardMaterial({
    map: textures.rustedMetal,
    normalMap: textures.rustedMetalNormal,
    normalScale: new THREE.Vector2(0.75, 0.75),
    roughnessMap: textures.rustedMetalRm,
    metalnessMap: textures.rustedMetalRm,
    roughness: 1.0,
    metalness: 1.0,
  });
  const bloodTileMat = new THREE.MeshStandardMaterial({
    map: textures.bloodTile,
    normalMap: textures.bloodTileNormal,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughnessMap: textures.bloodTileRoughness,
    roughness: 1.0,
    metalness: 0.0,
    envMapIntensity: 1.25,
  });
  const prisonStoneMat = new THREE.MeshStandardMaterial({
    map: textures.prisonStone,
    normalMap: textures.prisonStoneNormal,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughnessMap: textures.prisonStoneRoughness,
    roughness: 1.0,
    metalness: 0.0,
  });
  const kitchenTileMat = new THREE.MeshStandardMaterial({
    map: textures.kitchenTile,
    normalMap: textures.kitchenTileNormal,
    normalScale: new THREE.Vector2(0.6, 0.6),
    roughnessMap: textures.kitchenTileRoughness,
    roughness: 1.0,
    metalness: 0.0,
  });
  const concreteFloorMat = new THREE.MeshStandardMaterial({
    map: textures.concreteFloor,
    normalMap: textures.concreteFloorNormal,
    normalScale: new THREE.Vector2(0.7, 0.7),
    roughnessMap: textures.concreteFloorRoughness,
    roughness: 1.0,
    metalness: 0.0,
  });
  const concreteWallMat = new THREE.MeshStandardMaterial({
    map: textures.concreteWall,
    normalMap: textures.concreteWallNormal,
    normalScale: new THREE.Vector2(0.7, 0.7),
    roughnessMap: textures.concreteWallRoughness,
    roughness: 1.0,
    metalness: 0.0,
  });
  const carpetMat = new THREE.MeshStandardMaterial({
    map: textures.carpet,
    normalMap: textures.carpetNormal,
    normalScale: new THREE.Vector2(0.5, 0.5),
    roughnessMap: textures.carpetRoughness,
    roughness: 1.0,
    metalness: 0.0,
  });
  const blanketDefaultMat = new THREE.MeshStandardMaterial({
    color: 0x3b2824,
    roughness: 0.9,
    metalness: 0.0,
  });
  const blanketMasterMat = new THREE.MeshStandardMaterial({
    color: 0x48222a,
    roughness: 0.88,
    metalness: 0.0,
  });
  const pillowMat = new THREE.MeshStandardMaterial({
    color: 0x9b8e7b,
    roughness: 0.88,
    metalness: 0.0,
  });
  const porcelainMat = new THREE.MeshStandardMaterial({
    color: 0xb0aca4,
    roughness: 0.28,
    metalness: 0.02,
    envMapIntensity: 1.15,
  });

  // Darkened horror ambience so unlit rooms rely on flashlight and room light switches
  root.add(new THREE.HemisphereLight(0x7c869c, 0x221d1a, 0.18));

  const staticBuiltTextures: THREE.Texture[] = [];
  const runClueTextures: THREE.Texture[] = [];
  const portraitBrassTrimMat = new THREE.MeshStandardMaterial({
    color: 0x3b2c1a,
    roughness: 0.36,
    metalness: 0.78,
  });

  const addFramedPortrait = (
    parent: THREE.Group,
    slot: string,
    width: number,
    height: number,
    x: number,
    y: number,
    z: number,
    rotY: number,
  ): void => {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    group.rotation.y = rotY;

    addBox(group, width + 0.14, height + 0.14, 0.055, 0, 0, 0, woodMat);
    addBox(
      group,
      width + 0.05,
      height + 0.05,
      0.065,
      0,
      0,
      0.002,
      portraitBrassTrimMat,
      false,
      true,
    );

    const artMat = new THREE.MeshStandardMaterial({
      map: textures.portraitFallback,
      emissive: 0xffffff,
      emissiveMap: textures.portraitFallback,
      emissiveIntensity: 0.14,
      roughness: 0.72,
      metalness: 0.0,
    });
    const artPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(width, height),
      artMat,
    );
    artPlane.position.set(0, 0, 0.036);
    artPlane.receiveShadow = true;
    group.add(artPlane);
    parent.add(group);

    void loadCustomTextureOrFallback(slot, () => textures.portraitFallback).then(
      async (primaryTex) => {
        const finalTex =
          primaryTex === textures.portraitFallback && slot !== 'granny_face'
            ? await loadCustomTextureOrFallback(
                'granny_face',
                () => textures.portraitFallback,
              )
            : primaryTex;
        artMat.map = finalTex;
        artMat.emissiveMap = finalTex;
        artMat.needsUpdate = true;
        if (finalTex !== textures.portraitFallback) {
          staticBuiltTextures.push(finalTex);
        }
      },
    );
  };

  // =====================================================================
  // 2F EXPANDED BATCHED GEOMETRY
  // =====================================================================
  const b2 = new StaticBatcher();
  const f2 = FLOOR_2F_Y;
  const h2 = CEILING_2F_Y - f2;
  const y2Mid = f2 + h2 / 2;

  // Floors & Ceiling (receive shadows only; castShadow = false)
  b2.addBox(8.64, 0.14, 7.84, 0, f2 - 0.07, 6.6, floorMat, 0, 0, 0, false); // Start room
  b2.addBox(24.24, 0.14, 5.84, 0, f2 - 0.07, 0, floorMat, 0, 0, 0, false); // Main hall
  b2.addBox(14.74, 0.14, 2.84, -4.75, f2 - 0.07, -4.1, floorMat, 0, 0, 0, false); // Back loop passage
  b2.addBox(9.24, 0.14, 10.64, -16.5, f2 - 0.07, -0.2, floorMat, 0, 0, 0, false); // Master bedroom
  b2.addBox(7.64, 0.14, 9.04, 8.3, f2 - 0.07, 7.2, bloodTileMat, 0, 0, 0, false); // Bathroom
  b2.addBox(2.3, 0.14, 8.64, 13.05, f2 - 0.07, 0, prisonStoneMat, 0, 0, 0, false); // Prison pre-bridge
  b2.addBox(6.8, 0.14, 8.64, 21.7, f2 - 0.07, 0, prisonStoneMat, 0, 0, 0, false); // Prison far pedestal
  // Non-overlapping 2F ceiling panels stopping cleanly at Living Room atrium & stairwell boundaries
  b2.addBox(46.5, 0.16, 14.6, 2.0, CEILING_2F_Y + 0.08, 4.5, ceilingMat, 0, 0, 0, false);
  b2.addBox(23.87, 0.16, 2.74, -9.315, CEILING_2F_Y + 0.08, -4.17, ceilingMat, 0, 0, 0, false);
  b2.addBox(13.4, 0.16, 1.54, 18.55, CEILING_2F_Y + 0.08, -3.57, ceilingMat, 0, 0, 0, false);

  // Start room
  b2.addBox(8.64, h2, 0.24, 0, y2Mid, 10.4, wallMat);
  b2.addBox(0.24, h2, 7.72, -4.2, y2Mid, 6.6, wallMat);
  b2.addBox(0.24, h2, 7.72, 4.2, y2Mid, 6.6, wallMat);
  b2.addBox(3.67, h2, 0.24, -2.485, y2Mid, 2.8, wallMat);
  b2.addBox(3.67, h2, 0.24, 2.485, y2Mid, 2.8, wallMat);
  b2.addBox(1.32, h2 - 2.34, 0.24, 0, f2 + 2.34 + (h2 - 2.34) / 2, 2.8, wallMat);
  b2.addDoorFrame(0, f2, 2.8, 0, woodMat);
  b2.addBox(1.5, 0.14, 0.05, 1.1, f2 + 2.02, 10.17, woodMat, 0, 0, 0.07);
  b2.addBox(1.5, 0.14, 0.05, 1.1, f2 + 1.55, 10.17, woodMat, 0, 0, -0.05);

  b2.addBed(-3.1, f2, 7.6, 0, 1.0, woodMat, fabricMat, blanketDefaultMat, pillowMat);
  b2.addLocker(3.55, f2, 7.2, 0, woodMat, metalMat);

  // Start room desk
  b2.addBox(0.92, 0.07, 1.46, -3.2, f2 + 0.78, 4.3, woodMat);
  for (const [lx, lz] of [[-0.38, -0.64], [0.38, -0.64], [-0.38, 0.64], [0.38, 0.64]]) {
    b2.addBox(0.07, 0.76, 0.07, -3.2 + lx, f2 + 0.38, 4.3 + lz, woodMat);
  }
  b2.addBox(0.18, 0.04, 0.18, -3.35, f2 + 0.84, 3.8, metalMat);
  b2.addBox(0.04, 0.32, 0.04, -3.35, f2 + 1.0, 3.8, metalMat);

  // 2F Hallway + Back Loop
  b2.addBox(11.62, h2, 0.24, -6.31, y2Mid, -2.8, wallMat);
  b2.addBox(2.62, h2 - 2.4, 0.24, 0.8, f2 + 2.4 + (h2 - 2.4) / 2, -2.8, wallMat); // Open Archway header
  // Full-width 2.6m wood trim jambs and lintel (replaces narrow 1.3m door frame)
  b2.addBox(0.11, 2.42, 0.3, -0.46, f2 + 1.21, -2.8, woodMat);
  b2.addBox(0.11, 2.42, 0.3, 2.06, f2 + 1.21, -2.8, woodMat);
  b2.addBox(2.68, 0.12, 0.32, 0.8, f2 + 2.42, -2.8, woodMat);
  b2.addBox(4.92, h2, 0.24, 4.55, y2Mid, -2.8, wallMat);
  b2.addBox(2.32, h2, 0.24, 10.96, y2Mid, -2.8, wallMat);

  // Back Loop North & East
  b2.addBox(14.74, h2, 0.24, -4.75, y2Mid, -5.4, wallMat);
  b2.addBox(0.24, h2, 2.84, 2.5, y2Mid, -4.1, wallMat);

  // 2F Hallway South segments
  b2.addBox(7.92, h2, 0.24, -8.16, y2Mid, 2.8, wallMat);
  b2.addBox(3.55, h2, 0.24, 5.975, y2Mid, 2.8, wallMat);
  b2.addBox(3.07, h2, 0.24, 10.585, y2Mid, 2.8, wallMat);
  b2.addBox(1.32, h2 - 2.34, 0.24, 8.4, f2 + 2.34 + (h2 - 2.34) / 2, 2.8, wallMat);
  b2.addDoorFrame(8.4, f2, 2.8, 0, woodMat);

  // Master wall X=-12 (2 doors: Z=0 and Z=-4.1)
  b2.addBox(0.24, h2, 4.47, -12.0, y2Mid, 2.885, wallMat);
  b2.addBox(0.24, h2 - 2.34, 1.32, -12.0, f2 + 2.34 + (h2 - 2.34) / 2, 0, wallMat);
  b2.addDoorFrame(-12.0, f2, 0, Math.PI / 2, woodMat);
  b2.addBox(0.24, h2, 2.8, -12.0, y2Mid, -2.05, wallMat);
  b2.addBox(0.24, h2 - 2.34, 1.32, -12.0, f2 + 2.34 + (h2 - 2.34) / 2, -4.1, wallMat);
  b2.addDoorFrame(-12.0, f2, -4.1, Math.PI / 2, woodMat);
  b2.addBox(0.24, h2, 0.77, -12.0, y2Mid, -5.135, wallMat);

  // Prison wall X=+12 (door Z=0)
  b2.addBox(0.24, h2, 3.67, 12.0, y2Mid, -2.485, wallMat);
  b2.addBox(0.24, h2, 3.67, 12.0, y2Mid, 2.485, wallMat);
  b2.addBox(0.24, h2 - 2.34, 1.32, 12.0, f2 + 2.34 + (h2 - 2.34) / 2, 0, prisonStoneMat);
  b2.addDoorFrame(12.0, f2, 0, -Math.PI / 2, metalMat);
  b2.addBox(21.6, 0.015, 1.7, 0, f2 + 0.008, 0, carpetMat, 0, 0, 0, false);

  // Master Bedroom outer walls + furniture (vanity body only; drawer inside attached group!)
  b2.addBox(0.24, h2, 10.64, -21.0, y2Mid, -0.2, wallMat);
  b2.addBox(9.24, h2, 0.24, -16.5, y2Mid, -5.4, wallMat);
  b2.addBox(9.24, h2, 0.24, -16.5, y2Mid, 5.0, wallMat);
  b2.addBed(-19.85, f2, -1.5, -Math.PI / 2, 1.15, woodMat, fabricMat, blanketMasterMat, pillowMat);
  b2.addLocker(-20.2, f2, 3.2, Math.PI, woodMat, metalMat);
  // Vanity mirror outer frame on North wall (X=-15.5, Z=-5.18)
  b2.addBox(1.1, 1.2, 0.07, -15.5, f2 + 1.54, -5.24, woodMat);

  // Prison outer walls + keypad casing
  b2.addBox(0.24, h2, 8.64, 25.0, y2Mid, 0, prisonStoneMat);
  b2.addBox(13.24, h2, 0.24, 18.5, y2Mid, -4.2, prisonStoneMat);
  b2.addBox(13.24, h2, 0.24, 18.5, y2Mid, 4.2, prisonStoneMat);
  for (let bz = -3.4; bz <= 3.4; bz += 0.62) {
    if (Math.abs(bz) < 0.72) continue;
    b2.addBox(0.05, h2 - 0.3, 0.05, 12.4, f2 + (h2 - 0.3) / 2, bz, metalMat);
  }
  b2.addBox(0.14, 0.34, 0.26, 11.84, f2 + 1.38, -1.75, metalMat);
  b2.addBox(0.85, 0.9, 0.85, 23.2, f2 + 0.45, 0, prisonStoneMat);

  // Bathroom walls + 3 sinks + 2 bathtubs
  b2.addBox(0.24, h2, 8.92, 4.6, y2Mid, 7.2, bloodTileMat);
  b2.addBox(0.24, h2, 8.92, 12.0, y2Mid, 7.2, bloodTileMat);
  b2.addBox(7.64, h2, 0.24, 8.3, y2Mid, 11.6, bloodTileMat);
  for (const sz of [5.0, 7.2, 9.4]) {
    b2.addBathroomSink(5.15, f2, sz, porcelainMat, metalMat);
  }
  b2.addBathtub(10.75, f2, 5.5, porcelainMat, metalMat);
  b2.addBathtub(10.75, f2, 9.3, porcelainMat, metalMat);

  // Prison Pit vertical stone chute walls down to y = f2 - 2.35
  const pitDepth = 2.35;
  const pitMidY = f2 - pitDepth / 2;
  b2.addBox(0.24, pitDepth, 8.2, 14.12, pitMidY, 0, prisonStoneMat);
  b2.addBox(0.24, pitDepth, 8.2, 18.48, pitMidY, 0, prisonStoneMat);
  b2.addBox(4.5, pitDepth, 0.24, 16.3, pitMidY, -4.12, prisonStoneMat);
  b2.addBox(4.5, pitDepth, 0.24, 16.3, pitMidY, 4.12, prisonStoneMat);

  b2.flushInto(floor2Group);

  // Master Vanity Drawer fixed cleanly inside dresserRoot at (-15.5, f2, -4.75)
  const dresserRoot = new THREE.Group();
  dresserRoot.position.set(-15.5, f2, -4.75);
  addBox(dresserRoot, 1.75, 0.56, 0.88, 0, 0.28, -0.05, woodMat);
  addBox(dresserRoot, 1.82, 0.08, 0.94, 0, 0.88, -0.04, woodMat);
  addBox(dresserRoot, 0.45, 0.28, 0.88, -0.65, 0.7, -0.05, woodMat);
  addBox(dresserRoot, 0.45, 0.28, 0.88, 0.65, 0.7, -0.05, woodMat);
  floor2Group.add(dresserRoot);

  const dresserDrawer = new THREE.Group();
  dresserDrawer.position.set(0, 0, 0);
  addBox(dresserDrawer, 0.82, 0.26, 0.64, 0, 0.7, 0.08, woodMat);
  addBox(dresserDrawer, 0.22, 0.04, 0.06, 0, 0.7, 0.42, metalMat);
  dresserRoot.add(dresserDrawer);

  // 2F Clues & Dynamic Props
  const winPane = new THREE.Mesh(
    new THREE.PlaneGeometry(1.24, 1.32),
    new THREE.MeshBasicMaterial({ map: textures.windowGlass }),
  );
  winPane.rotation.y = Math.PI;
  winPane.position.set(1.1, f2 + 1.78, 10.24);
  floor2Group.add(winPane);

  const noteMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.36, 0.44),
    new THREE.MeshStandardMaterial({
      map: textures.paperNote,
      emissive: 0xffffff,
      emissiveMap: textures.paperNote,
      emissiveIntensity: 0.12,
      roughness: 0.88,
      metalness: 0.0,
    }),
  );
  noteMesh.rotation.x = -Math.PI / 2;
  noteMesh.rotation.z = 0.16;
  noteMesh.position.set(-3.15, f2 + 0.822, 4.3);
  noteMesh.receiveShadow = true;
  floor2Group.add(noteMesh);

  const mirrorClueMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xffffff,
    emissiveIntensity: 0.14,
    roughness: 0.22,
    metalness: 0.12,
    envMapIntensity: 1.2,
  });
  const mirrorClueMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.92, 1.02),
    mirrorClueMat,
  );
  mirrorClueMesh.position.set(-15.5, f2 + 1.54, -5.19);
  mirrorClueMesh.receiveShadow = true;
  floor2Group.add(mirrorClueMesh);

  const sinkMirrorMats: THREE.MeshStandardMaterial[] = [];
  for (const sz of [5.0, 7.2, 9.4]) {
    const sMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 0.14,
      roughness: 0.22,
      metalness: 0.12,
      envMapIntensity: 1.2,
    });
    const sMirror = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.92), sMat);
    sMirror.rotation.y = Math.PI / 2;
    sMirror.position.set(4.74, f2 + 1.55, sz);
    sMirror.receiveShadow = true;
    floor2Group.add(sMirror);
    sinkMirrorMats.push(sMat);
  }

  // Torn sketch beside Prison Keypad: [Mirror] -> [Faucet] -> [Spider]
  const keypadSketchTex = createKeypadOrderSketchTexture();
  staticBuiltTextures.push(keypadSketchTex);
  const keypadSketchPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.68, 0.28),
    new THREE.MeshStandardMaterial({
      map: keypadSketchTex,
      emissive: 0xffffff,
      emissiveMap: keypadSketchTex,
      emissiveIntensity: 0.14,
      roughness: 0.86,
      metalness: 0.0,
    }),
  );
  keypadSketchPlane.rotation.y = -Math.PI / 2;
  keypadSketchPlane.position.set(11.86, f2 + 1.72, -1.75);
  keypadSketchPlane.receiveShadow = true;
  floor2Group.add(keypadSketchPlane);

  const prisonButtonLedMat = new THREE.MeshBasicMaterial({ color: 0xc93030 });
  const btnLed = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.12, 0.12), prisonButtonLedMat);
  btnLed.position.set(11.75, f2 + 1.38, -1.75);
  floor2Group.add(btnLed);

  const prisonPlanks = new THREE.Group();
  prisonPlanks.position.set(16.3, f2 - 0.04, 0);
  for (let pz = -3.6; pz <= 3.6; pz += 0.78) {
    addBox(prisonPlanks, 4.3, 0.08, 0.64, 0, 0, pz, woodMat);
  }
  floor2Group.add(prisonPlanks);
  addBox(floor2Group, 4.4, 0.1, 8.1, 16.3, f2 - 2.3, 0, new THREE.MeshBasicMaterial({ color: 0x050505 }), false, false);

  const prisonSupportBeams = new THREE.Group();
  prisonSupportBeams.visible = false;
  addBox(prisonSupportBeams, 4.4, 0.14, 0.24, 16.3, f2 - 0.18, -2.0, metalMat);
  addBox(prisonSupportBeams, 4.4, 0.14, 0.24, 16.3, f2 - 0.18, 2.0, metalMat);
  floor2Group.add(prisonSupportBeams);

  const vaseMat = new THREE.MeshStandardMaterial({
    color: 0x85523d,
    roughness: 0.36,
    metalness: 0.04,
  });
  const vaseIntact = new THREE.Group();
  vaseIntact.position.set(23.2, f2 + 0.9, 0);
  const vaseBody = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.21, 0.44, 10), vaseMat);
  vaseBody.position.y = 0.22;
  vaseBody.castShadow = true;
  vaseBody.receiveShadow = true;
  vaseIntact.add(vaseBody);
  const vaseNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 0.14, 10), vaseMat);
  vaseNeck.position.y = 0.48;
  vaseNeck.castShadow = true;
  vaseNeck.receiveShadow = true;
  vaseIntact.add(vaseNeck);
  floor2Group.add(vaseIntact);

  const vaseShards = new THREE.Group();
  vaseShards.position.set(23.2, f2 + 0.91, 0);
  vaseShards.visible = false;
  for (let i = 0; i < 6; i++) {
    const shard = addBox(vaseShards, 0.12, 0.03, 0.09, (i - 2.5) * 0.09, 0.015, ((i * 7) % 3 - 1) * 0.12, vaseMat);
    shard.rotation.y = i * 0.8;
  }
  floor2Group.add(vaseShards);

  // Dynamic deadly bathtub water & floor blood puddle markers
  const bathWater = new THREE.Mesh(
    new THREE.BoxGeometry(1.24, 0.04, 2.38),
    new THREE.MeshStandardMaterial({
      color: 0x5c0d0d,
      roughness: 0.14,
      metalness: 0.0,
      envMapIntensity: 1.4,
    }),
  );
  bathWater.position.set(10.75, f2 + 0.14, 5.5);
  bathWater.receiveShadow = true;
  bathWater.visible = false;
  floor2Group.add(bathWater);

  const bloodPuddleTex = createBloodPuddleTexture();
  const bloodDripTex = createBloodDripTexture();
  staticBuiltTextures.push(bloodPuddleTex, bloodDripTex);

  const tubBloodMarks = new THREE.Group();
  tubBloodMarks.position.set(10.75, f2, 5.5);
  const puddleMat = new THREE.MeshStandardMaterial({
    map: bloodPuddleTex,
    roughness: 0.14,
    metalness: 0.0,
    envMapIntensity: 1.35,
    transparent: true,
    alphaTest: 0.02,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    side: THREE.DoubleSide,
  });
  const mainPuddle = new THREE.Mesh(
    new THREE.PlaneGeometry(1.45, 2.2),
    puddleMat,
  );
  mainPuddle.rotation.x = -Math.PI / 2;
  mainPuddle.position.set(-1.1, 0.011, 0.08);
  mainPuddle.receiveShadow = true;
  tubBloodMarks.add(mainPuddle);

  const innerPool = new THREE.Mesh(
    new THREE.PlaneGeometry(1.18, 2.3),
    new THREE.MeshStandardMaterial({
      map: bloodPuddleTex,
      color: 0xb8b8b8,
      roughness: 0.14,
      metalness: 0.0,
      envMapIntensity: 1.35,
      transparent: true,
      opacity: 0.88,
      alphaTest: 0.02,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      side: THREE.DoubleSide,
    }),
  );
  innerPool.rotation.order = 'YXZ';
  innerPool.rotation.x = -Math.PI / 2;
  innerPool.rotation.y = 0.28;
  innerPool.position.set(-1.18, 0.014, -0.06);
  innerPool.receiveShadow = true;
  tubBloodMarks.add(innerPool);

  const dripMat = new THREE.MeshStandardMaterial({
    map: bloodDripTex,
    roughness: 0.16,
    metalness: 0.0,
    envMapIntensity: 1.35,
    transparent: true,
    alphaTest: 0.02,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    side: THREE.DoubleSide,
  });
  const sideDrip = new THREE.Mesh(
    new THREE.PlaneGeometry(1.65, 0.66),
    dripMat,
  );
  sideDrip.rotation.y = -Math.PI / 2;
  sideDrip.position.set(-0.765, 0.35, 0.05);
  sideDrip.receiveShadow = true;
  tubBloodMarks.add(sideDrip);
  floor2Group.add(tubBloodMarks);

  // =====================================================================
  // 2F -> 1F WOODEN STAIRS WITH OPEN WOODEN RAILINGS (X: 7.0..9.8, Z: -2.8..-11.6)
  // =====================================================================
  const b21 = new StaticBatcher();
  // East backing wall along exterior boundary (seals cleanly to Z = -12.32)
  b21.addBox(0.24, 7.6, 9.64, 9.8, 3.8, -7.5, wallMat);
  // Open staircase west side: low rim stringer + balusters + angled wooden handrail (zero vision block!)
  const stairsDeltaZ = -8.8;
  const stairsDeltaY = FLOOR_1F_Y - f2;
  const slopeAngle = Math.atan2(stairsDeltaY, -stairsDeltaZ);
  const railLen = Math.hypot(stairsDeltaZ, stairsDeltaY);
  b21.addBox(0.14, 0.1, railLen, 7.0, 2.95, -7.2, woodMat, slopeAngle, 0, 0);
  b21.addBox(0.16, 0.24, railLen, 7.0, 1.88, -7.2, woodMat, slopeAngle, 0, 0);
  const steps21 = 20;
  for (let i = 0; i < steps21; i++) {
    const t = (i + 0.5) / steps21;
    const sz = -2.8 + t * stairsDeltaZ;
    const sy = f2 + t * stairsDeltaY;
    b21.addBox(2.6, 0.22, 8.8 / steps21 + 0.06, 8.4, sy - 0.11, sz, woodMat);
    if (i % 2 === 0) {
      b21.addBox(0.08, 0.96, 0.08, 7.0, sy + 0.48, sz, woodMat);
    }
  }
  b21.addBox(2.8, 0.16, 9.52, 8.52, CEILING_2F_Y + 0.08, -7.56, ceilingMat, 0, 0, 0, false);
  b21.flushInto(stairs21Group);

  // =====================================================================
  // 1F EXPANDED BATCHED GEOMETRY
  // =====================================================================
  const b1f = new StaticBatcher();
  const f1 = FLOOR_1F_Y;
  const h1 = CEILING_1F_Y - f1;
  const y1Mid = f1 + h1 / 2;

  b1f.addBox(22.24, 0.14, 18.24, 0, f1 - 0.07, -6.2, floorMat, 0, 0, 0, false); // Living + stair landing
  b1f.addBox(10.74, 0.14, 14.24, -16.25, f1 - 0.07, -6.5, kitchenTileMat, 0, 0, 0, false); // Kitchen
  b1f.addBox(18.24, 0.14, 9.64, -2.0, f1 - 0.07, 7.5, floorMat, 0, 0, 0, false); // Granny bedroom & empty room

  // Low 1F ceilings ONLY under 2F Hall, 2F Back Loop overhang, bottom stair alcove, Kitchen, and South rooms
  b1f.addBox(18.24, 0.16, 5.72, -2.0, CEILING_1F_Y + 0.08, 0.06, ceilingMat, 0, 0, 0, false);
  b1f.addBox(13.72, 0.16, 2.92, -4.26, CEILING_1F_Y + 0.08, -4.14, ceilingMat, 0, 0, 0, false);
  b1f.addBox(4.32, 0.16, 3.12, 9.04, CEILING_1F_Y + 0.08, -13.76, ceilingMat, 0, 0, 0, false);
  b1f.addBox(10.74, 0.16, 14.24, -16.25, CEILING_1F_Y + 0.08, -6.5, ceilingMat, 0, 0, 0, false);
  b1f.addBox(18.24, 0.16, 9.64, -2.0, CEILING_1F_Y + 0.08, 7.5, ceilingMat, 0, 0, 0, false);

  // Double-height open cathedral ceilings (Y = CEILING_2F_Y) over Living Room Atrium
  b1f.addBox(18.24, 0.16, 9.78, -2.0, CEILING_2F_Y + 0.08, -10.43, ceilingMat, 0, 0, 0, false);
  b1f.addBox(4.5, 0.16, 2.74, 4.87, CEILING_2F_Y + 0.08, -4.17, ceilingMat, 0, 0, 0, false);

  // Atrium perimeter upper/full-height walls & wood slab-edge trim along 2F overhang (avoids overlapping b2 walls!)
  b1f.addBox(18.24, 7.6, 0.24, -2.0, 3.8, -15.2, wallMat);
  b1f.addBox(4.12, h1, 0.24, 9.06, y1Mid, -15.2, wallMat);
  b1f.addBox(2.92, 4.0, 0.24, 8.46, 5.68, -12.2, wallMat);
  b1f.addBox(0.24, 4.0, 3.12, 7.0, 5.68, -13.76, wallMat);
  b1f.addBox(0.24, 4.0, 9.84, -11.0, 5.68, -10.4, wallMat);
  b1f.addBox(13.62, 0.4, 0.26, -4.19, 3.8, -5.4, woodMat);
  b1f.addBox(0.26, 0.4, 2.86, 2.5, 3.8, -4.1, woodMat);
  b1f.addBox(4.62, 0.4, 0.26, 4.81, 3.8, -2.8, woodMat);

  // Split X = +7.0 East wall: solid under 2F landing (Z: -2.8..+2.92), stepped open balustrade under stairs
  b1f.addBox(0.24, 3.86, 5.72, 7.0, 1.93, 0.06, wallMat);
  const stairRunSegments = 11;
  const segDepth = 8.8 / stairRunSegments;
  for (let s = 0; s < stairRunSegments; s++) {
    const segZ = -11.6 + (s + 0.5) * segDepth;
    const segH = Math.max(0.26, (s / stairRunSegments) * 3.74);
    b1f.addBox(0.22, segH, segDepth + 0.02, 7.0, segH / 2, segZ, wallMat);
  }
  b1f.addBox(0.26, 0.34, 9.65, 7.0, 1.76, -7.2, woodMat, -0.4266, 0, 0);

  b1f.addBox(0.24, h1, 0.32, 11.0, y1Mid, -15.16, wallMat);
  b1f.addBox(1.5, h1, 0.24, 10.4, y1Mid, -12.2, wallMat);

  // Double-height Living Room atrium pendant chandelier (controlled by living_room wall switch)
  const atriumCord = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.025, 2.7, 8),
    metalMat,
  );
  atriumCord.position.set(-0.2, 6.33, -8.8);
  floor1Group.add(atriumCord);
  const atriumShade = new THREE.Mesh(
    new THREE.ConeGeometry(0.46, 0.36, 12, 1, true),
    new THREE.MeshStandardMaterial({
      color: 0xc99c58,
      side: THREE.DoubleSide,
      roughness: 0.45,
      metalness: 0.15,
    }),
  );
  atriumShade.position.set(-0.2, 5.0, -8.8);
  floor1Group.add(atriumShade);
  const atriumBulbMat = new THREE.MeshBasicMaterial({ color: 0x2b2723 });
  const atriumBulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 10, 10),
    atriumBulbMat,
  );
  atriumBulb.position.set(-0.2, 4.88, -8.8);
  floor1Group.add(atriumBulb);

  // Living/Kitchen West wall with 2 loop doors (Z = -8.5 and Z = -2.0)
  b1f.addBox(0.24, h1, 6.2, -11.0, y1Mid, -12.2, wallMat);
  b1f.addBox(0.24, h1 - 2.34, 1.32, -11.0, f1 + 2.34 + (h1 - 2.34) / 2, -8.5, wallMat);
  b1f.addDoorFrame(-11.0, f1, -8.5, Math.PI / 2, woodMat);
  b1f.addBox(0.24, h1, 5.2, -11.0, y1Mid, -5.25, wallMat);
  b1f.addBox(0.24, h1 - 2.34, 1.32, -11.0, f1 + 2.34 + (h1 - 2.34) / 2, -2.0, wallMat);
  b1f.addDoorFrame(-11.0, f1, -2.0, Math.PI / 2, woodMat);
  b1f.addBox(0.24, h1, 4.3, -11.0, y1Mid, 0.8, wallMat);

  // Living Room South wall with Granny Bedroom & Empty Room doors
  b1f.addBox(4.9, h1, 0.24, -8.68, y1Mid, 2.8, wallMat);
  b1f.addBox(1.32, h1 - 2.34, 0.24, -5.6, f1 + 2.34 + (h1 - 2.34) / 2, 2.8, wallMat);
  b1f.addDoorFrame(-5.6, f1, 2.8, 0, woodMat);
  b1f.addBox(7.52, h1, 0.24, -1.2, y1Mid, 2.8, wallMat);
  b1f.addBox(1.32, h1 - 2.34, 0.24, 3.2, f1 + 2.34 + (h1 - 2.34) / 2, 2.8, wallMat);
  b1f.addDoorFrame(3.2, f1, 2.8, 0, woodMat);
  b1f.addBox(3.28, h1, 0.24, 5.48, y1Mid, 2.8, wallMat);

  // Carpet, Sofa & CRT TV
  b1f.addBox(7.6, 0.02, 6.4, -2.0, f1 + 0.01, -6.2, carpetMat, 0, 0, 0, false);
  b1f.addBox(2.7, 0.42, 1.05, -2.0, f1 + 0.21, -3.4, fabricMat);
  b1f.addBox(2.7, 0.58, 0.24, -2.0, f1 + 0.65, -2.95, fabricMat);
  b1f.addBox(0.26, 0.48, 1.05, -3.22, f1 + 0.5, -3.4, fabricMat);
  b1f.addBox(0.26, 0.48, 1.05, -0.78, f1 + 0.5, -3.4, fabricMat);
  b1f.addBox(1.45, 0.64, 0.78, -2.0, f1 + 0.32, -9.8, woodMat);
  b1f.addBox(1.06, 0.8, 0.72, -2.0, f1 + 1.04, -9.8, prisonStoneMat);
  b1f.addBox(0.02, 0.45, 0.02, -2.14, f1 + 1.62, -9.8, metalMat, 0, 0, 0.4);
  b1f.addBox(0.02, 0.45, 0.02, -1.86, f1 + 1.62, -9.8, metalMat, 0, 0, -0.4);

  // Kitchen
  b1f.addBox(0.24, h1, 14.24, -21.5, y1Mid, -6.5, wallMat);
  b1f.addBox(10.74, h1, 0.24, -16.25, y1Mid, -13.5, wallMat);
  b1f.addBox(10.74, h1, 0.24, -16.25, y1Mid, 0.5, wallMat);
  b1f.addBox(1.1, 0.9, 10.2, -20.7, f1 + 0.45, -6.6, woodMat);
  b1f.addBox(1.0, 0.96, 1.5, -20.7, f1 + 0.48, -9.8, prisonStoneMat);
  b1f.addBox(2.3, 0.08, 1.8, -15.8, f1 + 0.78, -6.5, woodMat);
  b1f.addBox(2.34, 0.02, 1.84, -15.8, f1 + 0.825, -6.5, fabricMat);
  b1f.addBox(2.34, 0.2, 0.025, -15.8, f1 + 0.66, -7.41, fabricMat);
  b1f.addBox(2.34, 0.2, 0.025, -15.8, f1 + 0.66, -5.59, fabricMat);
  b1f.addBox(0.025, 0.2, 1.84, -14.64, f1 + 0.66, -6.5, fabricMat);
  b1f.addBox(0.025, 0.2, 1.84, -16.96, f1 + 0.66, -6.5, fabricMat);
  for (const [tx, tz] of [[-0.95, -0.72], [0.95, -0.72], [-0.95, 0.72], [0.95, 0.72]]) {
    b1f.addBox(0.08, 0.76, 0.08, -15.8 + tx, f1 + 0.38, -6.5 + tz, woodMat);
  }
  b1f.addBox(0.06, 0.03, 0.14, -15.3, f1 + 0.85, -6.0, woodMat);
  b1f.addBox(0.04, 0.02, 0.24, -15.3, f1 + 0.85, -6.2, metalMat);

  // Granny Bedroom + Empty Room
  b1f.addBox(0.24, h1, 9.64, -11.0, y1Mid, 7.5, wallMat);
  b1f.addBox(0.24, h1, 9.64, -0.5, y1Mid, 7.5, wallMat);
  b1f.addBox(18.24, h1, 0.24, -2.0, y1Mid, 12.2, wallMat);
  b1f.addBox(0.24, h1, 9.64, 7.0, y1Mid, 7.5, wallMat);
  // Empty Room Light Switch moved deep onto East wall at (+6.88, f1+1.35, +7.2)
  b1f.addBox(0.08, 0.24, 0.14, 6.86, f1 + 1.35, 7.2, porcelainMat);
  b1f.addBox(0.05, 0.08, 0.05, 6.81, f1 + 1.35, 7.2, metalMat);

  // 1F Living Room East Wardrobe + 1F Empty Room Dusty Table (new hiding spots)
  b1f.addLocker(6.35, f1, 0, 0, woodMat, metalMat);
  b1f.addBox(1.8, 0.08, 2.1, 0.55, f1 + 0.78, 8.4, woodMat);
  b1f.addBox(1.84, 0.02, 2.14, 0.55, f1 + 0.825, 8.4, fabricMat);
  b1f.addBox(1.84, 0.22, 0.025, 0.55, f1 + 0.65, 7.34, fabricMat);
  b1f.addBox(1.84, 0.22, 0.025, 0.55, f1 + 0.65, 9.46, fabricMat);
  b1f.addBox(0.025, 0.22, 2.14, -0.36, f1 + 0.65, 8.4, fabricMat);
  b1f.addBox(0.025, 0.22, 2.14, 1.46, f1 + 0.65, 8.4, fabricMat);
  for (const [tx, tz] of [[-0.78, -0.9], [0.78, -0.9], [-0.78, 0.9], [0.78, 0.9]]) {
    b1f.addBox(0.08, 0.76, 0.08, 0.55 + tx, f1 + 0.38, 8.4 + tz, woodMat);
  }

  b1f.flushInto(floor1Group);

  // 1F Living Room Antique Grandfather Clock (East wall, facing West into Living Room)
  const clockGroup = new THREE.Group();
  clockGroup.position.set(GRANDFATHER_CLOCK_POS.x, f1, GRANDFATHER_CLOCK_POS.z);
  clockGroup.rotation.y = -Math.PI / 2;

  const clockWoodMat = woodMat;
  const clockTrimMat = new THREE.MeshStandardMaterial({
    color: 0x261610,
    roughness: 0.56,
    metalness: 0.0,
  });
  const clockCavityMat = new THREE.MeshStandardMaterial({
    color: 0x0d0907,
    roughness: 0.92,
    metalness: 0.0,
  });
  const clockBrassMat = new THREE.MeshStandardMaterial({
    color: 0xc9a046,
    emissive: 0x261b05,
    emissiveIntensity: 0.28,
    roughness: 0.28,
    metalness: 0.88,
  });
  const clockGlassMat = new THREE.MeshStandardMaterial({
    color: 0x8ea4a0,
    transparent: true,
    opacity: 0.22,
    roughness: 0.12,
    metalness: 0.05,
  });

  // Plinth base & stepped waist collar
  addBox(clockGroup, 0.84, 0.42, 0.78, 0, 0.21, 0, clockWoodMat);
  addBox(clockGroup, 0.76, 0.08, 0.7, 0, 0.46, 0, clockTrimMat);
  // Waist housing with recessed pendulum window
  addBox(clockGroup, 0.68, 1.24, 0.16, 0, 1.12, -0.22, clockWoodMat);
  addBox(clockGroup, 0.12, 1.24, 0.56, -0.28, 1.12, 0.04, clockWoodMat);
  addBox(clockGroup, 0.12, 1.24, 0.56, 0.28, 1.12, 0.04, clockWoodMat);
  addBox(clockGroup, 0.44, 1.16, 0.04, 0, 1.12, -0.13, clockCavityMat, false, true);
  // Front waist frame & smoked glass door
  addBox(clockGroup, 0.68, 0.07, 0.06, 0, 1.71, 0.3, clockTrimMat);
  addBox(clockGroup, 0.68, 0.07, 0.06, 0, 0.53, 0.3, clockTrimMat);
  addBox(clockGroup, 0.44, 1.12, 0.014, 0, 1.12, 0.29, clockGlassMat, false, false);

  // Hood housing, arched pediment crown & brass finials
  addBox(clockGroup, 0.76, 0.64, 0.68, 0, 2.04, 0.02, clockWoodMat);
  addBox(clockGroup, 0.84, 0.1, 0.74, 0, 2.38, 0.02, clockTrimMat);
  const archMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.32, 0.68, 16, 1, false, -Math.PI / 2, Math.PI),
    clockWoodMat,
  );
  archMesh.rotation.set(-Math.PI / 2, 0, 0);
  archMesh.position.set(0, 2.43, 0.02);
  archMesh.castShadow = true;
  clockGroup.add(archMesh);
  for (const fx of [-0.34, 0, 0.34]) {
    const fy = fx === 0 ? 2.81 : 2.52;
    const finial = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.036, 0.15, 10),
      clockBrassMat,
    );
    finial.position.set(fx, fy, 0.26);
    clockGroup.add(finial);
  }

  // Procedural antique parchment Roman dial texture
  const dialCanvas = document.createElement('canvas');
  dialCanvas.width = 256;
  dialCanvas.height = 256;
  const dCtx = dialCanvas.getContext('2d');
  if (dCtx) {
    const grad = dCtx.createRadialGradient(128, 128, 14, 128, 128, 124);
    grad.addColorStop(0, '#ddd2b6');
    grad.addColorStop(0.76, '#b5a27d');
    grad.addColorStop(1, '#5d492d');
    dCtx.fillStyle = grad;
    dCtx.fillRect(0, 0, 256, 256);

    dCtx.strokeStyle = '#241a10';
    dCtx.lineWidth = 4;
    dCtx.beginPath();
    dCtx.arc(128, 128, 112, 0, Math.PI * 2);
    dCtx.stroke();

    dCtx.lineWidth = 1.6;
    dCtx.beginPath();
    dCtx.arc(128, 128, 98, 0, Math.PI * 2);
    dCtx.stroke();

    const romans = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    dCtx.fillStyle = '#1b130b';
    dCtx.font = 'bold 18px Georgia, serif';
    dCtx.textAlign = 'center';
    dCtx.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      dCtx.fillText(romans[i], 128 + Math.cos(a) * 78, 128 + Math.sin(a) * 78);
    }
    // Grim clock hands near midnight (11:55)
    dCtx.strokeStyle = '#150e08';
    dCtx.lineCap = 'round';
    dCtx.lineWidth = 6;
    dCtx.beginPath();
    dCtx.moveTo(128, 128);
    dCtx.lineTo(128 - 22, 128 - 44);
    dCtx.stroke();
    dCtx.lineWidth = 4;
    dCtx.beginPath();
    dCtx.moveTo(128, 128);
    dCtx.lineTo(128 - 20, 128 - 78);
    dCtx.stroke();
    dCtx.fillStyle = '#5c1812';
    dCtx.beginPath();
    dCtx.arc(128, 128, 6, 0, Math.PI * 2);
    dCtx.fill();
  }
  const dialTexture = new THREE.CanvasTexture(dialCanvas);
  dialTexture.colorSpace = THREE.SRGBColorSpace;
  staticBuiltTextures.push(dialTexture);

  const dialBezel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.26, 0.26, 0.04, 24),
    clockBrassMat,
  );
  dialBezel.rotation.x = Math.PI / 2;
  dialBezel.position.set(0, 2.05, 0.35);
  clockGroup.add(dialBezel);

  const dialFace = new THREE.Mesh(
    new THREE.CircleGeometry(0.23, 24),
    new THREE.MeshStandardMaterial({
      map: dialTexture,
      emissive: 0x382d1a,
      emissiveIntensity: 0.25,
      roughness: 0.72,
      metalness: 0.0,
    }),
  );
  dialFace.position.set(0, 2.05, 0.374);
  clockGroup.add(dialFace);

  // Swinging brass pendulum inside waist recess
  const clockPendulumPivot = new THREE.Group();
  clockPendulumPivot.position.set(0, 1.62, 0.11);
  const pRod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.014, 0.014, 0.86, 8),
    clockBrassMat,
  );
  pRod.position.y = -0.43;
  clockPendulumPivot.add(pRod);
  const pBob = new THREE.Mesh(
    new THREE.CylinderGeometry(0.115, 0.115, 0.036, 18),
    clockBrassMat,
  );
  pBob.rotation.x = Math.PI / 2;
  pBob.position.y = -0.84;
  clockPendulumPivot.add(pBob);
  clockGroup.add(clockPendulumPivot);

  floor1Group.add(clockGroup);

  // Kitchen Sink + Keyhole Overflow Drain + Soy Sauce Ending VFX
  const kitchenSinkGroup = new THREE.Group();
  kitchenSinkGroup.position.set(-20.5, f1, -3.6);
  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: 0x181a1d,
    roughness: 0.42,
    metalness: 0.82,
  });
  const sinkRimMat = new THREE.MeshStandardMaterial({
    color: 0x62676b,
    roughness: 0.32,
    metalness: 0.88,
  });
  addBox(kitchenSinkGroup, 0.76, 0.12, 1.25, 0, 0.94, 0, metalMat);
  addBox(kitchenSinkGroup, 0.5, 0.014, 0.92, 0.04, 1.003, 0, darkMetalMat, false, false);
  addBox(kitchenSinkGroup, 0.06, 0.26, 0.06, -0.35, 1.08, 0, metalMat);
  addBox(kitchenSinkGroup, 0.18, 0.05, 0.05, -0.26, 1.2, 0, metalMat);
  addBox(kitchenSinkGroup, 0.025, 0.14, 0.12, -0.32, 1.07, 0.22, sinkRimMat, false, false);
  const keyholeHead = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.018, 0.012, 10),
    darkMetalMat,
  );
  keyholeHead.rotation.z = Math.PI / 2;
  keyholeHead.position.set(-0.305, 1.09, 0.22);
  kitchenSinkGroup.add(keyholeHead);
  addBox(kitchenSinkGroup, 0.012, 0.04, 0.014, -0.305, 1.06, 0.22, darkMetalMat, false, false);
  floor1Group.add(kitchenSinkGroup);

  const soySauceMat = new THREE.MeshStandardMaterial({
    color: 0x260b04,
    emissive: 0x0d0200,
    roughness: 0.1,
    metalness: 0.0,
    transparent: true,
    opacity: 0.94,
    envMapIntensity: 1.4,
  });
  const soySauceJetGroup = new THREE.Group();
  soySauceJetGroup.position.set(-20.5, f1 + 1.04, -3.6);
  const jetCore = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.15, 2.25, 12),
    soySauceMat,
  );
  jetCore.rotation.z = -Math.PI / 2;
  jetCore.position.set(1.02, 0.04, 0);
  soySauceJetGroup.add(jetCore);
  const jetSprayRing = new THREE.Mesh(
    new THREE.ConeGeometry(0.32, 0.55, 12, 1, true),
    soySauceMat,
  );
  jetSprayRing.rotation.z = -Math.PI / 2;
  jetSprayRing.position.set(1.75, 0.04, 0);
  soySauceJetGroup.add(jetSprayRing);
  soySauceJetGroup.visible = false;
  floor1Group.add(soySauceJetGroup);

  const soySaucePuddle = new THREE.Mesh(
    new THREE.CircleGeometry(1.18, 22),
    soySauceMat,
  );
  soySaucePuddle.rotation.x = -Math.PI / 2;
  soySaucePuddle.position.set(-18.6, f1 + 0.02, -3.6);
  soySaucePuddle.visible = false;
  floor1Group.add(soySaucePuddle);

  // 1F Environmental Subtle Clues (Spider Clue #3 in Empty Room + 69° hint + Sink hint + Calendar + Wall Scratch)
  const spiderClueMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xffffff,
    emissiveIntensity: 0.14,
    roughness: 0.84,
    metalness: 0.0,
  });
  const spiderClueMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.95, 0.95),
    spiderClueMat,
  );
  spiderClueMesh.rotation.y = Math.PI;
  spiderClueMesh.position.set(3.2, f1 + 1.55, 12.04);
  spiderClueMesh.receiveShadow = true;
  floor1Group.add(spiderClueMesh);

  const hint69Tex = createSubtleHintTexture([
    '할매는 따뜻한거보다',
    '뜨뜻한 걸 더 좋아한단다.',
    '60도는 서늘, 70도는 탄다',
  ]);
  const hintSinkTex = createSubtleHintTexture([
    '싱크대 배수구 모양이',
    '열쇠 모양과 닮았으리',
  ]);
  const cal69Tex = createCalendar69Texture();
  const scratch69Tex = createWallScratch69Texture();
  staticBuiltTextures.push(hint69Tex, hintSinkTex, cal69Tex, scratch69Tex);

  const hint69Plane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.75, 0.56),
    new THREE.MeshStandardMaterial({
      map: hint69Tex,
      emissive: 0xffffff,
      emissiveMap: hint69Tex,
      emissiveIntensity: 0.12,
      roughness: 0.88,
      metalness: 0.0,
    }),
  );
  hint69Plane.rotation.y = Math.PI / 2;
  hint69Plane.position.set(-10.85, f1 + 1.58, -11.5);
  hint69Plane.receiveShadow = true;
  floor1Group.add(hint69Plane);

  const hintSinkPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.75, 0.56),
    new THREE.MeshStandardMaterial({
      map: hintSinkTex,
      emissive: 0xffffff,
      emissiveMap: hintSinkTex,
      emissiveIntensity: 0.12,
      roughness: 0.88,
      metalness: 0.0,
    }),
  );
  hintSinkPlane.rotation.y = Math.PI / 2;
  hintSinkPlane.position.set(-21.35, f1 + 1.65, -3.6);
  hintSinkPlane.receiveShadow = true;
  floor1Group.add(hintSinkPlane);

  const calendar69Mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.46, 0.62),
    new THREE.MeshStandardMaterial({
      map: cal69Tex,
      emissive: 0xffffff,
      emissiveMap: cal69Tex,
      emissiveIntensity: 0.12,
      roughness: 0.88,
      metalness: 0.0,
    }),
  );
  calendar69Mesh.rotation.y = Math.PI / 2;
  calendar69Mesh.position.set(-10.85, f1 + 1.66, 9.8);
  calendar69Mesh.receiveShadow = true;
  floor1Group.add(calendar69Mesh);

  const scratch69Mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.68, 0.5),
    new THREE.MeshStandardMaterial({
      map: scratch69Tex,
      emissive: 0xffffff,
      emissiveMap: scratch69Tex,
      emissiveIntensity: 0.1,
      transparent: true,
      roughness: 0.9,
      metalness: 0.0,
    }),
  );
  scratch69Mesh.rotation.y = Math.PI;
  scratch69Mesh.position.set(-7.8, f1 + 1.48, 12.04);
  scratch69Mesh.receiveShadow = true;
  floor1Group.add(scratch69Mesh);

  const tvScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.82, 0.6),
    new THREE.MeshBasicMaterial({ map: tvStatic.texture }),
  );
  tvScreen.position.set(-2.0, f1 + 1.06, -9.42);
  floor1Group.add(tvScreen);

  addBox(
    floor1Group,
    0.1,
    0.35,
    0.95,
    -20.1,
    f1 + 0.45,
    -9.8,
    new THREE.MeshStandardMaterial({
      color: 0xa13b18,
      emissive: 0x451404,
      emissiveIntensity: 0.45,
      roughness: 0.78,
      metalness: 0.0,
    }),
    false,
    false,
  );
  const plate = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.16, 0.025, 12),
    porcelainMat,
  );
  plate.position.set(-16.1, f1 + 0.84, -6.5);
  plate.castShadow = true;
  plate.receiveShadow = true;
  floor1Group.add(plate);

  // Granny Bed + Blanket + Overheat / Scorch / Electric Spark VFX
  const bGrannyBed = new StaticBatcher();
  const blanketMat = new THREE.MeshStandardMaterial({
    color: 0x5c2e22,
    roughness: 0.9,
    metalness: 0.0,
  });
  bGrannyBed.addBed(-7.8, f1, 8.6, 0, 1.15, woodMat, fabricMat, blanketMat, pillowMat);
  bGrannyBed.flushInto(floor1Group);

  const blanketOverheatGroup = new THREE.Group();
  blanketOverheatGroup.position.set(-7.8, f1 + 0.748, 8.28);
  const overheatSheet = new THREE.Mesh(
    new THREE.BoxGeometry(1.56, 0.014, 1.18),
    new THREE.MeshBasicMaterial({
      color: 0xff5a1f,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    }),
  );
  blanketOverheatGroup.add(overheatSheet);
  const heatGlowLayerMat = new THREE.MeshBasicMaterial({
    color: 0xff7c33,
    transparent: true,
    opacity: 0.16,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  for (const [glowY, glowScale] of [
    [0.025, 1.04],
    [0.06, 0.94],
  ] as const) {
    const glowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.52 * glowScale, 1.16 * glowScale),
      heatGlowLayerMat,
    );
    glowPlane.rotation.x = -Math.PI / 2;
    glowPlane.position.set(0, glowY, 0);
    blanketOverheatGroup.add(glowPlane);
  }
  const overheatGlow = new THREE.PointLight(0xff521b, 1.35, 3.8, 1.4);
  overheatGlow.position.set(0, 0.34, 0);
  blanketOverheatGroup.add(overheatGlow);
  blanketOverheatGroup.visible = false;
  floor1Group.add(blanketOverheatGroup);

  const blanketScorchMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.012, 0.78),
    new THREE.MeshStandardMaterial({
      color: 0x16100d,
      emissive: 0x1a0602,
      emissiveIntensity: 0.22,
      roughness: 0.94,
      metalness: 0.0,
      transparent: true,
      opacity: 0.9,
    }),
  );
  blanketScorchMesh.position.set(-7.8, f1 + 0.752, 8.28);
  blanketScorchMesh.visible = false;
  floor1Group.add(blanketScorchMesh);

  const blanketSparkGroup = new THREE.Group();
  blanketSparkGroup.position.set(-7.05, f1 + 0.79, 8.25);
  const sparkYellowMat = new THREE.MeshBasicMaterial({ color: 0xffe970 });
  const sparkCyanMat = new THREE.MeshBasicMaterial({ color: 0x9be7ff });
  const sparkAngles: Array<[number, number, number, number, number, THREE.Material]> = [
    [-0.08, 0.08, 0.04, 0.22, 0.65, sparkYellowMat],
    [0.06, 0.14, -0.05, 0.18, -0.78, sparkCyanMat],
    [-0.02, 0.2, 0.08, 0.16, 1.12, sparkYellowMat],
    [0.12, 0.06, 0.02, 0.2, -0.35, sparkCyanMat],
  ];
  for (const [sx, sy, sz, len, rz, smat] of sparkAngles) {
    const bolt = new THREE.Mesh(new THREE.BoxGeometry(len, 0.018, 0.018), smat);
    bolt.position.set(sx, sy, sz);
    bolt.rotation.z = rz;
    blanketSparkGroup.add(bolt);
  }
  blanketSparkGroup.visible = false;
  floor1Group.add(blanketSparkGroup);

  // 6 Haunted Framed Horror Portraits across 2F & 1F
  addFramedPortrait(floor2Group, 'portrait_3', 0.68, 0.9, -4.05, f2 + 1.92, 5.85, Math.PI / 2);
  addFramedPortrait(floor2Group, 'portrait_1', 0.78, 1.02, -2.4, f2 + 1.88, -2.65, 0);
  addFramedPortrait(floor2Group, 'portrait_2', 0.74, 0.96, -15.8, f2 + 1.88, 4.85, Math.PI);
  addFramedPortrait(floor1Group, 'portrait_1', 0.92, 1.2, -2.0, f1 + 1.95, 2.65, Math.PI);
  addFramedPortrait(floor1Group, 'portrait_2', 0.74, 0.96, -15.8, f1 + 1.88, 0.35, Math.PI);
  addFramedPortrait(floor1Group, 'portrait_3', 0.74, 0.96, -10.85, f1 + 1.85, 7.2, Math.PI / 2);

  const emptyBulbMat = new THREE.MeshBasicMaterial({ color: 0x22201d });
  const emptyBulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), emptyBulbMat);
  emptyBulb.position.set(3.2, CEILING_1F_Y - 0.15, 7.4);
  floor1Group.add(emptyBulb);

  const spiderRig = new THREE.Group();
  spiderRig.position.set(3.2, CEILING_1F_Y - 0.35, 7.4);
  const spiderMat = new THREE.MeshStandardMaterial({
    color: 0x110e0e,
    roughness: 0.48,
    metalness: 0.05,
  });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xe62929 });
  const abdomen = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 10), spiderMat);
  abdomen.position.set(0, 0.05, -0.25);
  spiderRig.add(abdomen);
  const sHead = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 8), spiderMat);
  sHead.position.set(0, 0, 0.18);
  spiderRig.add(sHead);
  for (const ex of [-0.07, 0.07]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 6), eyeMat);
    eye.position.set(ex, 0.03, 0.35);
    spiderRig.add(eye);
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const leg = addBox(spiderRig, 0.58, 0.045, 0.045, side * 0.38, -0.05, -0.2 + i * 0.14, spiderMat);
      leg.rotation.z = side * -0.45;
      leg.rotation.y = side * (i - 1.5) * 0.28;
    }
  }
  spiderRig.traverse((obj) => {
    if (obj instanceof THREE.Mesh && obj.material === spiderMat) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });
  floor1Group.add(spiderRig);

  // 1F Dynamic special lights mounted permanently on root (toggle via intensity only)
  const blanketHeatLight = new THREE.PointLight(0xff8e42, 0, 14.0, 1.0);
  blanketHeatLight.position.set(-5.8, CEILING_1F_Y - 0.45, 7.5);
  root.add(blanketHeatLight);

  const emptyRoomLight = new THREE.PointLight(0xfff1cc, 0, 14.0, 1.05);
  emptyRoomLight.position.set(3.2, CEILING_1F_Y - 0.35, 7.4);
  root.add(emptyRoomLight);

  // =====================================================================
  // 1F -> B1 BASEMENT STAIRS WITH HANDRAILS (X: 11.0..20.2, Z: -13.6)
  // =====================================================================
  const b1B = new StaticBatcher();
  b1B.addBox(11.6, 7.6, 0.24, 16.8, -0.2, -15.0, concreteWallMat);
  b1B.addBox(9.2, 7.6, 0.24, 15.6, -0.2, -12.2, concreteWallMat);
  b1B.addBox(11.6, 0.16, 3.04, 16.8, CEILING_1F_Y + 0.08, -13.6, concreteWallMat, 0, 0, 0, false);
  const bSlope = Math.atan2(FLOOR_B1_Y - f1, 9.2);
  const bRailLen = Math.hypot(9.2, FLOOR_B1_Y - f1);
  b1B.addBox(bRailLen, 0.09, 0.09, 15.6, -1.05, -12.35, metalMat, 0, 0, bSlope);
  const steps1B = 20;
  for (let i = 0; i < steps1B; i++) {
    const t = (i + 0.5) / steps1B;
    const sx = 11.0 + t * 9.2;
    const sy = f1 + t * (FLOOR_B1_Y - f1);
    b1B.addBox(9.2 / steps1B + 0.06, 0.22, 2.56, sx, sy - 0.11, -13.6, concreteWallMat);
  }
  b1B.flushInto(stairs1BGroup);

  // =====================================================================
  // B1 EXPANDED BATCHED GEOMETRY
  // =====================================================================
  const bb1 = new StaticBatcher();
  const b1 = FLOOR_B1_Y;
  const hb1 = CEILING_B1_Y - b1;
  const yb1Mid = b1 + hb1 / 2;

  bb1.addBox(33.74, 0.14, 17.84, 5.75, b1 - 0.07, -3.4, concreteFloorMat, 0, 0, 0, false);
  bb1.addBox(2.5, 0.14, 3.0, 21.35, b1 - 0.07, -13.6, concreteFloorMat, 0, 0, 0, false);
  bb1.addBox(13.74, 0.14, 13.44, -2.75, b1 - 0.07, 12.0, concreteFloorMat, 0, 0, 0, false);
  bb1.addBox(13.24, 0.14, 12.44, 12.7, b1 - 0.07, 11.5, concreteFloorMat, 0, 0, 0, false);

  bb1.addBox(33.74, 0.16, 17.84, 5.75, CEILING_B1_Y + 0.08, -3.4, concreteWallMat, 0, 0, 0, false);
  bb1.addBox(2.5, 0.16, 3.0, 21.35, CEILING_B1_Y + 0.08, -13.6, concreteWallMat, 0, 0, 0, false);
  bb1.addBox(13.74, 0.16, 13.44, -2.75, CEILING_B1_Y + 0.08, 12.0, concreteWallMat, 0, 0, 0, false);
  bb1.addBox(13.24, 0.16, 12.44, 12.7, CEILING_B1_Y + 0.08, 11.5, concreteWallMat, 0, 0, 0, false);

  // B1 West wall split around garage shutter Z in [-7.7, -3.1]
  bb1.addBox(0.24, hb1, 4.74, -11.0, yb1Mid, -10.0, concreteWallMat);
  bb1.addBox(0.24, hb1, 8.74, -11.0, yb1Mid, 1.2, concreteWallMat);
  bb1.addBox(0.24, hb1 - 2.9, 4.6, -11.0, b1 + 2.9 + (hb1 - 2.9) / 2, -5.4, concreteWallMat);
  bb1.addBox(0.24, hb1, 20.64, 22.5, yb1Mid, -4.9, concreteWallMat);
  bb1.addBox(22.24, hb1, 0.24, 0, yb1Mid, -12.2, concreteWallMat);

  // B1 South walls + Knife & Storage doors
  bb1.addBox(7.67, hb1, 0.24, -7.285, yb1Mid, 5.4, concreteWallMat);
  bb1.addBox(14.32, hb1, 0.24, 5.0, yb1Mid, 5.4, concreteWallMat);
  bb1.addBox(9.17, hb1, 0.24, 18.035, yb1Mid, 5.4, concreteWallMat);
  bb1.addBox(1.32, hb1 - 2.34, 0.24, -2.8, b1 + 2.34 + (hb1 - 2.34) / 2, 5.4, concreteWallMat);
  bb1.addBox(1.32, hb1 - 2.34, 0.24, 12.8, b1 + 2.34 + (hb1 - 2.34) / 2, 5.4, concreteWallMat);
  bb1.addDoorFrame(-2.8, b1, 5.4, 0, woodMat);
  bb1.addDoorFrame(12.8, b1, 5.4, 0, woodMat);

  // Loop pillars + Lockbox casing
  bb1.addBox(1.3, hb1, 1.3, 5.5, yb1Mid, -3.6, concreteWallMat);
  bb1.addBox(1.3, hb1, 1.3, 14.2, yb1Mid, -3.6, concreteWallMat);
  bb1.addBox(0.9, 0.65, 0.22, 7.5, b1 + 1.38, -12.04, metalMat);

  // Knife room & Storage room
  bb1.addBox(0.24, hb1, 13.44, -9.5, yb1Mid, 12.0, concreteWallMat);
  bb1.addBox(0.24, hb1, 13.44, 4.0, yb1Mid, 12.0, concreteWallMat);
  bb1.addBox(13.74, hb1, 0.24, -2.75, yb1Mid, 18.6, concreteWallMat);

  bb1.addBox(0.24, hb1, 12.44, 6.2, yb1Mid, 11.5, concreteWallMat);
  bb1.addBox(0.24, hb1, 12.44, 19.2, yb1Mid, 11.5, concreteWallMat);
  bb1.addBox(13.24, hb1, 0.24, 12.7, yb1Mid, 17.6, concreteWallMat);
  bb1.addBox(2.2, 0.45, 1.05, 9.4, b1 + 0.23, 11.6, woodMat);
  bb1.addBox(2.05, 0.12, 0.95, 9.4, b1 + 0.5, 11.6, fabricMat);
  bb1.addBox(1.4, 0.78, 1.3, 16.8, b1 + 0.39, 15.2, woodMat);
  bb1.addLocker(18.55, b1, 9.2, 0, metalMat, metalMat);

  // Knife Room wall launcher slits
  for (const sz of [8.4, 11.4, 14.4]) {
    bb1.addBox(0.06, 0.22, 0.45, -9.36, b1 + 1.05, sz, metalMat);
    bb1.addBox(0.06, 0.22, 0.45, 3.86, b1 + 1.05, sz, metalMat);
  }

  bb1.flushInto(floorB1Group);

  // Escape Car Group at (-4.0, b1, -5.4)
  const carGroup = new THREE.Group();
  carGroup.position.set(-4.0, b1, -5.4);
  const carBodyMat = new THREE.MeshStandardMaterial({
    color: 0x4b584d,
    roughness: 0.34,
    metalness: 0.55,
    envMapIntensity: 1.2,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x222c33,
    roughness: 0.12,
    metalness: 0.15,
    envMapIntensity: 1.3,
  });
  const tireMat = new THREE.MeshStandardMaterial({
    color: 0x151515,
    roughness: 0.88,
    metalness: 0.0,
  });
  addBox(carGroup, 4.9, 0.72, 2.08, 0, 0.58, 0, carBodyMat);
  addBox(carGroup, 2.35, 0.62, 1.88, 0.15, 1.24, 0, carBodyMat);
  addBox(carGroup, 2.42, 0.44, 1.72, 0.15, 1.24, 0, glassMat);
  const tireGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.24, 14);
  tireGeo.rotateX(Math.PI / 2);
  const capGeo = new THREE.BoxGeometry(0.46, 0.08, 0.26);
  const carWheels: THREE.Mesh[] = [];
  for (const [wx, wz] of [
    [-1.55, -0.96],
    [-1.55, 0.96],
    [1.55, -0.96],
    [1.55, 0.96],
  ]) {
    const wheel = new THREE.Mesh(tireGeo, tireMat);
    wheel.position.set(wx, 0.36, wz);
    wheel.castShadow = true;
    wheel.receiveShadow = true;
    const cap = new THREE.Mesh(capGeo, metalMat);
    cap.castShadow = true;
    wheel.add(cap);
    carGroup.add(wheel);
    carWheels.push(wheel);
  }
  const carHeadlightMat = new THREE.MeshBasicMaterial({ color: 0x5c5848 });
  addBox(carGroup, 0.06, 0.18, 0.28, -2.47, 0.64, -0.7, carHeadlightMat, false, false);
  addBox(carGroup, 0.06, 0.18, 0.28, -2.47, 0.64, 0.7, carHeadlightMat, false, false);
  const beamGeo = new THREE.ConeGeometry(1.15, 5.2, 12, 1, true);
  beamGeo.translate(0, -2.6, 0);
  beamGeo.rotateZ(-Math.PI / 2);
  const carHeadlightBeam = new THREE.Mesh(
    beamGeo,
    new THREE.MeshBasicMaterial({
      color: 0xfff3c4,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
  );
  carHeadlightBeam.position.set(-2.5, 0.62, 0);
  carHeadlightBeam.visible = false;
  carGroup.add(carHeadlightBeam);

  const taillightMat = new THREE.MeshBasicMaterial({ color: 0xff3b2d });
  addBox(carGroup, 0.06, 0.16, 0.3, 2.47, 0.64, -0.72, taillightMat, false, false);
  addBox(carGroup, 0.06, 0.16, 0.3, 2.47, 0.64, 0.72, taillightMat, false, false);

  const carTrunkPivot = new THREE.Group();
  carTrunkPivot.position.set(1.32, 0.94, 0);
  addBox(carTrunkPivot, 1.15, 0.08, 1.98, 0.58, 0.04, 0, carBodyMat);
  carGroup.add(carTrunkPivot);
  floorB1Group.add(carGroup);

  // Outdoor Night Driveway extending West from X = -11.0 to -46.0
  const bDrive = new StaticBatcher();
  const roadMat = new THREE.MeshStandardMaterial({
    color: 0x1b1d22,
    roughness: 0.84,
    metalness: 0.0,
  });
  const grassMat = new THREE.MeshStandardMaterial({
    color: 0x151e14,
    roughness: 0.94,
    metalness: 0.0,
  });
  const stripeMat = new THREE.MeshBasicMaterial({ color: 0xa08b55 });
  bDrive.addBox(36.0, 0.14, 6.8, -29.0, b1 - 0.07, -5.4, roadMat, 0, 0, 0, false);
  bDrive.addBox(36.0, 0.12, 18.0, -29.0, b1 - 0.09, -5.4, grassMat, 0, 0, 0, false);
  for (let rx = -13.5; rx >= -44.0; rx -= 3.2) {
    bDrive.addBox(1.5, 0.02, 0.18, rx, b1 + 0.01, -5.4, stripeMat, 0, 0, 0, false);
    bDrive.addBox(0.14, 1.2, 0.14, rx, b1 + 0.6, -9.0, woodMat);
    bDrive.addBox(0.14, 1.2, 0.14, rx, b1 + 0.6, -1.8, woodMat);
  }
  bDrive.flushInto(drivewayGroup);
  const moonLight = new THREE.PointLight(0xa0b8e0, 0, 48.0, 0.9);
  moonLight.position.set(-22.0, b1 + 6.5, -5.4);
  root.add(moonLight);

  // B1 Dynamic / Special Meshes
  const garageShutter = addBox(
    floorB1Group,
    0.1,
    2.9,
    4.6,
    -10.82,
    b1 + 1.45,
    -5.4,
    new THREE.MeshStandardMaterial({
      map: textures.garageShutter,
      normalMap: textures.garageShutterNormal,
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughnessMap: textures.garageShutterRm,
      metalnessMap: textures.garageShutterRm,
      roughness: 1.0,
      metalness: 1.0,
    }),
  );

  const lockboxLed1Mat = new THREE.MeshBasicMaterial({ color: 0xb82828 });
  const lockboxLed2Mat = new THREE.MeshBasicMaterial({ color: 0xb82828 });
  const led1 = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), lockboxLed1Mat);
  led1.position.set(7.3, b1 + 1.5, -11.92);
  floorB1Group.add(led1);
  const led2 = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), lockboxLed2Mat);
  led2.position.set(7.7, b1 + 1.5, -11.92);
  floorB1Group.add(led2);

  const teddyGroup = new THREE.Group();
  teddyGroup.position.set(-2.8, b1, 16.8);
  const furMat = new THREE.MeshStandardMaterial({
    color: 0x6e4a2e,
    roughness: 0.94,
    metalness: 0.0,
  });
  const tTorso = new THREE.Mesh(new THREE.SphereGeometry(0.38, 10, 10), furMat);
  tTorso.position.y = 0.42;
  tTorso.castShadow = true;
  tTorso.receiveShadow = true;
  teddyGroup.add(tTorso);
  const bearHead = new THREE.Mesh(new THREE.SphereGeometry(0.27, 10, 10), furMat);
  bearHead.position.y = 0.92;
  bearHead.castShadow = true;
  bearHead.receiveShadow = true;
  teddyGroup.add(bearHead);
  for (const ex of [-0.2, 0.2]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.1, 6, 6), furMat);
    ear.position.set(ex, 1.15, 0);
    ear.castShadow = true;
    ear.receiveShadow = true;
    teddyGroup.add(ear);
  }
  floorB1Group.add(teddyGroup);

  // =====================================================================
  // TOGGLEABLE ROOM & HALLWAY LIGHT SWITCHES + CEILING BULB RIGS
  // =====================================================================
  const roomLights = new Map<RoomLightId, RoomLightRig>();
  const switchPlateNormalMat = new THREE.MeshStandardMaterial({
    color: 0xa49b8d,
    roughness: 0.45,
    metalness: 0.05,
  });
  const switchPlateStartMat = new THREE.MeshStandardMaterial({
    color: 0xe6be78,
    emissive: 0x704a14,
    emissiveIntensity: 0.65,
    roughness: 0.38,
    metalness: 0.08,
  });
  const rockerMat = new THREE.MeshStandardMaterial({
    color: 0x302b27,
    roughness: 0.52,
    metalness: 0.05,
  });
  const bezelGlowMat = new THREE.MeshBasicMaterial({ color: 0xe6a84c });

  for (const sw of lightSwitches) {
    const parentGroup =
      sw.switchPos.y >= 2.2
        ? floor2Group
        : sw.switchPos.y >= -2.0
          ? floor1Group
          : floorB1Group;

    // Wall switch mount oriented into its room
    const swGroup = new THREE.Group();
    swGroup.position.set(sw.switchPos.x, sw.switchPos.y, sw.switchPos.z);
    swGroup.rotation.y =
      sw.facing === '+z'
        ? 0
        : sw.facing === '-z'
          ? Math.PI
          : sw.facing === '+x'
            ? Math.PI / 2
            : -Math.PI / 2;

    const plate = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.24, 0.025),
      sw.isStartCue ? switchPlateStartMat : switchPlateNormalMat,
    );
    plate.castShadow = true;
    plate.receiveShadow = true;
    swGroup.add(plate);

    if (sw.isStartCue) {
      const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.27, 0.012), bezelGlowMat);
      bezel.position.z = -0.002;
      swGroup.add(bezel);
    }

    const rockerMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.048, 0.082, 0.032),
      rockerMat,
    );
    rockerMesh.position.set(0, -0.015, 0.018);
    rockerMesh.rotation.x = -0.34;
    rockerMesh.castShadow = true;
    swGroup.add(rockerMesh);

    const indicatorMat = new THREE.MeshBasicMaterial({
      color: sw.isStartCue ? 0xffdf7a : 0x6b451e,
    });
    const indicatorDot = new THREE.Mesh(
      sw.isStartCue
        ? new THREE.BoxGeometry(0.056, 0.03, 0.014)
        : new THREE.BoxGeometry(0.034, 0.02, 0.012),
      indicatorMat,
    );
    indicatorDot.position.set(0, 0.078, 0.016);
    swGroup.add(indicatorDot);
    parentGroup.add(swGroup);

    let startGlowLight: THREE.PointLight | undefined;
    if (sw.isStartCue) {
      const nx = sw.facing === '+x' ? 1 : sw.facing === '-x' ? -1 : 0;
      const nz = sw.facing === '+z' ? 1 : sw.facing === '-z' ? -1 : 0;
      startGlowLight = new THREE.PointLight(0xffcf78, 1.05, 3.4, 1.35);
      startGlowLight.position.set(
        sw.switchPos.x + nx * 0.28,
        sw.switchPos.y + 0.02,
        sw.switchPos.z + nz * 0.28,
      );
      root.add(startGlowLight);
    }

    let bulbMat = atriumBulbMat;
    if (sw.id !== 'living_room') {
      const rosette = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, 0.05, 0.36),
        metalMat,
      );
      rosette.position.set(sw.lightPos.x, sw.lightPos.y + 0.33, sw.lightPos.z);
      rosette.castShadow = false;
      rosette.receiveShadow = true;
      parentGroup.add(rosette);

      bulbMat = new THREE.MeshBasicMaterial({ color: 0x2b2723 });
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), bulbMat);
      bulb.position.set(sw.lightPos.x, sw.lightPos.y + 0.23, sw.lightPos.z);
      parentGroup.add(bulb);
    }

    roomLights.set(sw.id, {
      def: sw,
      bulbMat,
      rockerMesh,
      indicatorMat,
      startGlowLight,
      isOn: false,
    });
  }

  // =====================================================================
  // HINGED DOORS
  // =====================================================================
  const doorVisuals = new Map<string, DoorVisual>();
  for (const def of doors) {
    const pivot = new THREE.Group();
    pivot.position.set(def.hingePos.x, def.hingePos.y, def.hingePos.z);
    const doorWood = def.id === 'prison_door' ? metalMat : woodMat;

    const leaf = new THREE.Mesh(
      def.axis === 'x'
        ? new THREE.BoxGeometry(def.width, def.height, 0.07)
        : new THREE.BoxGeometry(0.07, def.height, def.width),
      doorWood,
    );
    if (def.axis === 'x') {
      leaf.position.set(def.width / 2, def.height / 2, 0);
    } else {
      leaf.position.set(0, def.height / 2, def.width / 2);
    }
    leaf.castShadow = true;
    leaf.receiveShadow = true;
    pivot.add(leaf);

    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 6), metalMat);
    if (def.axis === 'x') {
      knob.position.set(def.width - 0.15, 1.05, 0.055);
      pivot.add(knob);
      const knob2 = knob.clone();
      knob2.position.z = -0.055;
      pivot.add(knob2);
    } else {
      knob.position.set(0.055, 1.05, def.width - 0.15);
      pivot.add(knob);
      const knob2 = knob.clone();
      knob2.position.x = -0.055;
      pivot.add(knob2);
    }

    const parentGroup =
      def.hingePos.y >= 2.2
        ? floor2Group
        : def.hingePos.y >= -2.0
          ? floor1Group
          : floorB1Group;
    parentGroup.add(pivot);
    doorVisuals.set(def.id, { def, pivot, currentAngle: 0, targetAngle: 0 });
  }

  // =====================================================================
  // WORLD PICKUP ITEM & BATTERY MESHES
  // =====================================================================
  const itemMeshes = new Map<ItemId, THREE.Group>();
  for (const item of items) {
    const mesh = createPickupMesh(item.id);
    mesh.position.set(item.x, item.y, item.z);
    mesh.visible = item.visible && !item.pickedUp;
    root.add(mesh);
    itemMeshes.set(item.id, mesh);
  }

  const batteryMeshes = new Map<string, THREE.Group>();
  for (const bat of batteries) {
    const mesh = createBatteryPickupMesh();
    mesh.position.set(bat.x, bat.y, bat.z);
    mesh.visible = !bat.collected && bat.visible !== false;
    root.add(mesh);
    batteryMeshes.set(bat.id, mesh);
  }

  const trapsGroup = new THREE.Group();
  root.add(trapsGroup);

  const dustCount = 64;
  const dustPositions = new Float32Array(dustCount * 3);
  const dustBaseY = new Float32Array(dustCount);
  for (let i = 0; i < dustCount; i++) {
    const band = i % 3;
    const x =
      band === 0
        ? ((i * 73) % 36) - 16
        : band === 1
          ? ((i * 53) % 28) - 16
          : ((i * 41) % 26) - 8;
    const y =
      band === 0
        ? f2 + 0.6 + ((i * 19) % 22) * 0.12
        : band === 1
          ? f1 + 0.6 + ((i * 23) % 22) * 0.12
          : b1 + 0.5 + ((i * 17) % 20) * 0.12;
    const z = ((i * 37) % 20) - 10;
    dustPositions[i * 3] = x;
    dustPositions[i * 3 + 1] = y;
    dustPositions[i * 3 + 2] = z;
    dustBaseY[i] = y;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  const dustMat = new THREE.PointsMaterial({
    color: 0xe6dac4,
    size: 0.045,
    transparent: true,
    opacity: 0.25,
    depthWrite: false,
  });
  const dustPoints = new THREE.Points(dustGeo, dustMat);
  root.add(dustPoints);
  let dustClock = 0;
  const updateAmbientDust = (dt: number): void => {
    dustClock += dt;
    const posAttr = dustGeo.getAttribute('position') as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    for (let i = 0; i < dustCount; i++) {
      arr[i * 3 + 1] =
        dustBaseY[i] + Math.sin(dustClock * 0.7 + i * 0.9) * 0.18;
    }
    posAttr.needsUpdate = true;
  };

  const applyRunClues = (
    password: [number, number, number],
    clueSinkIndex: number,
    safeTubIndex: 0 | 1,
  ): void => {
    const deadlyTubZ = safeTubIndex === 0 ? 9.3 : 5.5;
    tubBloodMarks.position.set(10.75, f2, deadlyTubZ);
    bathWater.position.set(10.75, f2 + 0.14, deadlyTubZ);

    if (typeof document === 'undefined') return;
    while (runClueTextures.length > 0) {
      runClueTextures.pop()?.dispose();
    }

    const mTex = createClueMirrorTexture(password[0]);
    mirrorClueMat.map = mTex;
    mirrorClueMat.emissiveMap = mTex;
    mirrorClueMat.needsUpdate = true;
    runClueTextures.push(mTex);

    sinkMirrorMats.forEach((mat, idx) => {
      const tex =
        idx === clueSinkIndex
          ? createClueFaucetTexture(password[1])
          : createBlankMirrorTexture();
      mat.map = tex;
      mat.emissiveMap = tex;
      mat.needsUpdate = true;
      runClueTextures.push(tex);
    });

    const sTex = createClueSpiderWallTexture(password[2]);
    spiderClueMat.map = sTex;
    spiderClueMat.emissiveMap = sTex;
    spiderClueMat.needsUpdate = true;
    runClueTextures.push(sTex);
  };

  let cutsceneMode: 'NONE' | 'ENDING_1' | 'ENDING_2' = 'NONE';
  let lastVisX = 0;
  let lastVisY = FLOOR_2F_Y;
  let lastVisZ = 7.2;

  const ROOM_FILL_POOL_SIZE = 4;
  const roomFillPool: THREE.PointLight[] = [];
  for (let i = 0; i < ROOM_FILL_POOL_SIZE; i++) {
    const fill = new THREE.PointLight(0xffb86b, 0, 18, 0.85);
    fill.visible = true;
    fill.castShadow = false;
    root.add(fill);
    roomFillPool.push(fill);
  }

  const roomShadowSpot = new THREE.SpotLight(
    0xffb86b,
    0,
    18,
    Math.PI * 0.44,
    0.68,
    0.65,
  );
  roomShadowSpot.visible = true;
  roomShadowSpot.castShadow = true;
  roomShadowSpot.shadow.bias = -0.0005;
  roomShadowSpot.shadow.normalBias = 0.028;
  roomShadowSpot.shadow.radius = 2.8;
  roomShadowSpot.shadow.camera.near = 0.28;
  roomShadowSpot.shadow.camera.far = 16;
  roomShadowSpot.shadow.mapSize.set(512, 512);
  roomShadowSpot.target.position.set(0, 0, 0);
  root.add(roomShadowSpot);
  root.add(roomShadowSpot.target);

  let activeShadowRigId: RoomLightId | null = null;
  let lastShadowUpdateSec = -10;

  const computeRoomFloorWeight = (id: RoomLightId, playerX: number, playerY: number, playerZ: number): number => {
    const nearB1Stairs =
      playerY <= 0.35 && playerX >= 6.5 && playerZ <= -10.5;
    if (id === 'master_bedroom' || id === 'prison') {
      return Math.max(0, Math.min(1, (playerY - 1.5) / 1.8));
    }
    if (id === 'basement_hall' || id === 'knife_room' || id === 'storage_room') {
      return nearB1Stairs
        ? 0.85
        : Math.max(0, Math.min(1, (-0.1 - playerY) / 1.5));
    }
    return 1;
  };

  const ROOM_LIGHT_SCALE = 0.56;
  const lightFlicker = new RoomLightFlickerController();
  const activeOnLightIds: RoomLightId[] = [];
  const tmpBulbColor = new THREE.Color();
  const slotLightIds: Array<RoomLightId | null> = new Array(
    ROOM_FILL_POOL_SIZE,
  ).fill(null);
  const slotBaseIntensities: number[] = new Array(ROOM_FILL_POOL_SIZE).fill(0);
  let activeShadowBaseIntensity = 0;

  const syncFixedLightPool = (
    playerX: number,
    playerY: number,
    playerZ: number,
  ): void => {
    if (cutsceneMode === 'ENDING_1') {
      moonLight.intensity = 2.4;
      roomShadowSpot.intensity = 0;
      activeShadowRigId = null;
      activeShadowBaseIntensity = 0;
      slotLightIds.fill(null);
      slotBaseIntensities.fill(0);
      const b1Rig = roomLights.get('basement_hall');
      if (b1Rig) {
        roomFillPool[0].color.setHex(b1Rig.def.color);
        roomFillPool[0].position.set(b1Rig.def.lightPos.x, b1Rig.def.lightPos.y, b1Rig.def.lightPos.z);
        roomFillPool[0].distance = b1Rig.def.distance;
        roomFillPool[0].intensity = b1Rig.def.intensity;
      } else {
        roomFillPool[0].intensity = 0;
      }
      for (let i = 1; i < ROOM_FILL_POOL_SIZE; i++) {
        roomFillPool[i].intensity = 0;
      }
      const startRig = roomLights.get('start_room');
      if (startRig?.startGlowLight) startRig.startGlowLight.intensity = 0;
      return;
    }

    if (cutsceneMode === 'ENDING_2') {
      moonLight.intensity = 0;
      roomShadowSpot.intensity = 0;
      activeShadowRigId = null;
      activeShadowBaseIntensity = 0;
      slotLightIds.fill(null);
      slotBaseIntensities.fill(0);
      const kitchenRig = roomLights.get('kitchen');
      if (kitchenRig) {
        roomFillPool[0].color.setHex(kitchenRig.def.color);
        roomFillPool[0].position.set(kitchenRig.def.lightPos.x, kitchenRig.def.lightPos.y, kitchenRig.def.lightPos.z);
        roomFillPool[0].distance = kitchenRig.def.distance;
        roomFillPool[0].intensity = kitchenRig.def.intensity;
      } else {
        roomFillPool[0].intensity = 0;
      }
      for (let i = 1; i < ROOM_FILL_POOL_SIZE; i++) {
        roomFillPool[i].intensity = 0;
      }
      const startRig = roomLights.get('start_room');
      if (startRig?.startGlowLight) startRig.startGlowLight.intensity = 0;
      return;
    }

    moonLight.intensity = 0;
    const startRig = roomLights.get('start_room');
    if (startRig?.startGlowLight) {
      if (playerY < 1.2) {
        startRig.startGlowLight.intensity = 0;
      } else {
        startRig.startGlowLight.intensity = startRig.isOn ? 0.12 : 1.05;
      }
    }

    const candidates: Array<{ rig: RoomLightRig; weight: number; score: number }> = [];
    for (const [id, rig] of roomLights) {
      if (!rig.isOn) continue;
      const weight = computeRoomFloorWeight(id, playerX, playerY, playerZ);
      if (weight <= 0.02) continue;
      const dist = Math.hypot(
        rig.def.lightPos.x - playerX,
        (rig.def.lightPos.y - (playerY + 1.2)) * 1.6,
        rig.def.lightPos.z - playerZ,
      );
      candidates.push({ rig, weight, score: dist });
    }
    candidates.sort((a, b) => a.score - b.score);

    for (let i = 0; i < ROOM_FILL_POOL_SIZE; i++) {
      const slot = roomFillPool[i];
      const entry = candidates[i];
      if (!entry) {
        slotLightIds[i] = null;
        slotBaseIntensities[i] = 0;
        slot.intensity = 0;
        continue;
      }
      const { rig, weight } = entry;
      slot.color.setHex(rig.def.color);
      slot.position.set(rig.def.lightPos.x, rig.def.lightPos.y, rig.def.lightPos.z);
      slot.distance = rig.def.distance;
      const spotTrim = rig.def.id === activeShadowRigId ? 0.5 : 1.0;
      const base = rig.def.intensity * ROOM_LIGHT_SCALE * weight * spotTrim;
      slotLightIds[i] = rig.def.id;
      slotBaseIntensities[i] = base;
      slot.intensity = base * lightFlicker.getMultiplier(rig.def.id);
    }
  };

  const updateVisibilityForPlayer = (
    playerX: number,
    playerY: number,
    playerZ: number,
  ) => {
    lastVisX = playerX;
    lastVisY = playerY;
    lastVisZ = playerZ;
    if (cutsceneMode !== 'NONE') return;
    const nearB1Stairs =
      playerY <= 0.35 && playerX >= 6.5 && playerZ <= -10.5;
    floor2Group.visible = playerY >= -2.2;
    floor1Group.visible = playerY >= -2.6;
    floorB1Group.visible = playerY <= -0.35 || nearB1Stairs;
    stairs21Group.visible = playerY >= -1.4;
    stairs1BGroup.visible = playerY <= 1.2;
    drivewayGroup.visible = false;

    syncFixedLightPool(playerX, playerY, playerZ);
  };

  const setRoomLightState = (id: RoomLightId, on: boolean): void => {
    const rig = roomLights.get(id);
    if (!rig) return;
    rig.isOn = on;
    if (!on) {
      lightFlicker.reset(id);
    }
    rig.rockerMesh.rotation.x = on ? 0.34 : -0.34;
    rig.bulbMat.color.setHex(on ? rig.def.color : 0x2b2723);
    rig.indicatorMat.color.setHex(
      on ? 0xffe8a0 : rig.def.isStartCue ? 0xffdf7a : 0x6b451e,
    );
    if (!on && activeShadowRigId === id) {
      activeShadowRigId = null;
      activeShadowBaseIntensity = 0;
      roomShadowSpot.intensity = 0;
    }
    syncFixedLightPool(lastVisX, lastVisY, lastVisZ);
  };

  const resetAllRoomLightsOff = (): void => {
    lightFlicker.reset();
    for (const id of roomLights.keys()) {
      const rig = roomLights.get(id);
      if (!rig) continue;
      rig.isOn = false;
      rig.rockerMesh.rotation.x = -0.34;
      rig.bulbMat.color.setHex(0x2b2723);
      rig.indicatorMat.color.setHex(rig.def.isStartCue ? 0xffdf7a : 0x6b451e);
      if (rig.startGlowLight) {
        rig.startGlowLight.intensity = 1.05;
      }
    }
    activeShadowRigId = null;
    activeShadowBaseIntensity = 0;
    slotLightIds.fill(null);
    slotBaseIntensities.fill(0);
    roomShadowSpot.intensity = 0;
    for (const slot of roomFillPool) {
      slot.intensity = 0;
    }
  };

  const updateDynamicLightShadows = (
    playerPos: Vec3,
    playerRoom: RoomId | null,
    maxRoomShadowLights: number,
    mapSize: number,
    blurRadius: number,
    elapsedSec?: number,
  ): void => {
    if (maxRoomShadowLights <= 0 || cutsceneMode !== 'NONE') {
      activeShadowRigId = null;
      activeShadowBaseIntensity = 0;
      roomShadowSpot.intensity = 0;
      syncFixedLightPool(playerPos.x, playerPos.y, playerPos.z);
      return;
    }

    const clampedMapSize = Math.max(256, Math.min(1024, Math.round(mapSize)));
    if (roomShadowSpot.shadow.mapSize.x !== clampedMapSize) {
      roomShadowSpot.shadow.mapSize.set(clampedMapSize, clampedMapSize);
      if (roomShadowSpot.shadow.map) {
        roomShadowSpot.shadow.map.dispose();
        roomShadowSpot.shadow.map = null;
      }
    }

    if (
      elapsedSec !== undefined &&
      activeShadowRigId !== null &&
      elapsedSec - lastShadowUpdateSec < 0.16 &&
      roomLights.get(activeShadowRigId)?.isOn
    ) {
      roomShadowSpot.shadow.radius = blurRadius;
      return;
    }
    if (elapsedSec !== undefined) {
      lastShadowUpdateSec = elapsedSec;
    }

    let bestRig: RoomLightRig | null = null;
    let bestWeight = 0;
    let bestScore = Infinity;

    for (const [id, rig] of roomLights) {
      if (!rig.isOn) continue;
      const weight = computeRoomFloorWeight(id, playerPos.x, playerPos.y, playerPos.z);
      if (weight <= 0.05) continue;
      const dist = Math.hypot(
        rig.def.lightPos.x - playerPos.x,
        (rig.def.lightPos.y - playerPos.y) * 1.4,
        rig.def.lightPos.z - playerPos.z,
      );
      const sameRoomBoost = rig.def.room === playerRoom ? -6.0 : 0;
      const score = dist + sameRoomBoost;
      if (score < bestScore) {
        bestScore = score;
        bestRig = rig;
        bestWeight = weight;
      }
    }

    if (!bestRig) {
      activeShadowRigId = null;
      activeShadowBaseIntensity = 0;
      roomShadowSpot.intensity = 0;
      syncFixedLightPool(playerPos.x, playerPos.y, playerPos.z);
      return;
    }

    activeShadowRigId = bestRig.def.id;
    roomShadowSpot.color.setHex(bestRig.def.color);
    roomShadowSpot.position.set(
      bestRig.def.lightPos.x,
      bestRig.def.lightPos.y,
      bestRig.def.lightPos.z,
    );
    roomShadowSpot.target.position.set(
      bestRig.def.lightPos.x,
      bestRig.def.lightPos.y - 3.6,
      bestRig.def.lightPos.z,
    );
    roomShadowSpot.target.updateMatrixWorld();
    roomShadowSpot.distance = Math.min(20, bestRig.def.distance + 1.5);
    activeShadowBaseIntensity =
      bestRig.def.intensity * ROOM_LIGHT_SCALE * 0.68 * bestWeight;
    roomShadowSpot.intensity =
      activeShadowBaseIntensity * lightFlicker.getMultiplier(bestRig.def.id);
    roomShadowSpot.shadow.radius = blurRadius;

    syncFixedLightPool(playerPos.x, playerPos.y, playerPos.z);
  };

  const hasActiveRoomShadow = (): boolean =>
    cutsceneMode === 'NONE' &&
    activeShadowRigId !== null &&
    roomShadowSpot.intensity > 0.05;

  const updateRoomLightFlicker = (dt: number): void => {
    if (cutsceneMode !== 'NONE') return;
    activeOnLightIds.length = 0;
    for (const [id, rig] of roomLights) {
      if (rig.isOn) {
        activeOnLightIds.push(id);
      }
    }
    if (activeOnLightIds.length === 0) return;

    lightFlicker.update(dt, activeOnLightIds);
    for (let i = 0; i < ROOM_FILL_POOL_SIZE; i++) {
      const lightId = slotLightIds[i];
      if (lightId !== null) {
        roomFillPool[i].intensity =
          slotBaseIntensities[i] * lightFlicker.getMultiplier(lightId);
      }
    }
    if (activeShadowRigId !== null && activeShadowBaseIntensity > 0) {
      roomShadowSpot.intensity =
        activeShadowBaseIntensity * lightFlicker.getMultiplier(activeShadowRigId);
    }
    for (let i = 0; i < activeOnLightIds.length; i++) {
      const id = activeOnLightIds[i];
      const rig = roomLights.get(id);
      if (!rig) continue;
      const mult = lightFlicker.getMultiplier(id);
      tmpBulbColor.setHex(rig.def.color).multiplyScalar(0.55 + 0.45 * mult);
      rig.bulbMat.color.copy(tmpBulbColor);
    }
  };

  const setCutsceneFloorMode = (mode: 'NONE' | 'ENDING_1' | 'ENDING_2') => {
    cutsceneMode = mode;
    if (mode === 'ENDING_1') {
      floor2Group.visible = false;
      floor1Group.visible = false;
      floorB1Group.visible = true;
      stairs21Group.visible = false;
      stairs1BGroup.visible = false;
      drivewayGroup.visible = true;
      syncFixedLightPool(lastVisX, FLOOR_B1_Y, lastVisZ);
    } else if (mode === 'ENDING_2') {
      floor2Group.visible = false;
      floor1Group.visible = true;
      floorB1Group.visible = false;
      stairs21Group.visible = false;
      stairs1BGroup.visible = false;
      drivewayGroup.visible = false;
      syncFixedLightPool(lastVisX, FLOOR_1F_Y, lastVisZ);
    } else {
      drivewayGroup.visible = false;
      updateVisibilityForPlayer(lastVisX, lastVisY, lastVisZ);
    }
  };
  updateVisibilityForPlayer(0, FLOOR_2F_Y, 7.2);

  return {
    textures,
    tvStatic,
    doorVisuals,
    itemMeshes,
    batteryMeshes,
    roomLights,
    trapsGroup,
    clockPendulumPivot,
    emptyRoomLight,
    emptyBulbMat,
    blanketHeatLight,
    blanketMat,
    blanketOverheatGroup,
    blanketSparkGroup,
    blanketScorchMesh,
    dresserDrawer,
    prisonButtonLedMat,
    prisonSupportBeams,
    prisonPlanks,
    vaseIntact,
    vaseShards,
    bathWater,
    tubBloodMarks,
    spiderRig,
    teddyGroup,
    lockboxLed1Mat,
    lockboxLed2Mat,
    carGroup,
    drivewayGroup,
    kitchenSinkGroup,
    soySauceJetGroup,
    soySaucePuddle,
    carTrunkPivot,
    carHeadlightMat,
    garageShutter,
    carWheels,
    carHeadlightBeam,
    setRoomLightState,
    resetAllRoomLightsOff,
    updateDynamicLightShadows,
    hasActiveRoomShadow,
    updateRoomLightFlicker,
    updateAmbientDust,
    applyRunClues,
    updateVisibilityForPlayer,
    setCutsceneFloorMode,
    dispose: () => {
      root.removeFromParent();
      root.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      Object.values(textures).forEach((t) => t.dispose());
      staticBuiltTextures.forEach((t) => t.dispose());
      runClueTextures.forEach((t) => t.dispose());
      tvStatic.texture.dispose();
    },
  };
}
