import * as THREE from 'three';

export interface HorrorEnvironmentHandle {
  readonly texture: THREE.Texture;
  dispose: () => void;
}

/**
 * Bakes a dim indoor wooden-house cubemap via PMREMGenerator so PBR metals,
 * porcelain, tiles, and wet blood receive subtle dark specular catchlights
 * without washing out unlit corners.
 */
export function createDarkHorrorEnvironment(
  renderer: THREE.WebGLRenderer,
): HorrorEnvironmentHandle | null {
  try {
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x050508);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const track = <G extends THREE.BufferGeometry, M extends THREE.Material>(
      geo: G,
      mat: M,
    ): THREE.Mesh<G, M> => {
      geometries.push(geo);
      materials.push(mat);
      return new THREE.Mesh(geo, mat);
    };

    // Enclosing dark charcoal house shell
    const shell = track(
      new THREE.BoxGeometry(10, 6, 10),
      new THREE.MeshBasicMaterial({
        color: 0x07080c,
        side: THREE.BackSide,
      }),
    );
    envScene.add(shell);

    // Subtle warm-wood lower floor bounce
    const floorBounce = track(
      new THREE.PlaneGeometry(9.6, 9.6),
      new THREE.MeshBasicMaterial({ color: 0x140f0b }),
    );
    floorBounce.rotation.x = -Math.PI / 2;
    floorBounce.position.y = -2.95;
    envScene.add(floorBounce);

    // Subtle warm-amber overhead filament strips for dark brass/wet-surface glints
    const filamentMat = new THREE.MeshBasicMaterial({ color: 0x52371e });
    materials.push(filamentMat);
    const filamentGeo = new THREE.PlaneGeometry(2.0, 0.7);
    geometries.push(filamentGeo);

    for (const [fx, fz] of [
      [-1.8, -1.6],
      [1.8, 1.4],
    ] as const) {
      const panel = new THREE.Mesh(filamentGeo, filamentMat);
      panel.rotation.x = Math.PI / 2;
      panel.position.set(fx, 2.95, fz);
      envScene.add(panel);
    }

    // One faint nocturnal moonlit window bounce panel for cool rim highlights
    const moonWindow = track(
      new THREE.PlaneGeometry(1.8, 2.2),
      new THREE.MeshBasicMaterial({ color: 0x1a2a40 }),
    );
    moonWindow.position.set(0, 0.5, -4.95);
    envScene.add(moonWindow);

    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const renderTarget = pmrem.fromScene(envScene, 0.04);

    pmrem.dispose();
    for (const geo of geometries) geo.dispose();
    for (const mat of materials) mat.dispose();

    return {
      texture: renderTarget.texture,
      dispose: () => {
        renderTarget.dispose();
      },
    };
  } catch {
    return null;
  }
}
