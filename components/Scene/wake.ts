import * as THREE from "three";

export const TRAIL = 32; // nombre d'échantillons du sillage (doit correspondre au shader)
const STEP = 0.45; // distance parcourue par la souris avant un nouvel échantillon
const JUMP = 25; // au-delà, c'est un saut (changement de scène) : on ne trace pas de sillage

/**
 * Sillage de la souris sur l'eau : les derniers points de passage (x, z) et la direction
 * du mouvement (dx, dz), avec l'heure de chaque passage.
 */
export function createWake() {
  const trail = Array.from({ length: TRAIL }, () => new THREE.Vector4(0, -999, 1, 0));
  const times = new Array<number>(TRAIL).fill(-99);
  const last = new THREE.Vector3(0, 0, -999);
  const dir = new THREE.Vector2(1, 0);
  const step = new THREE.Vector2();
  let next = 0;

  return {
    trail,
    times,
    /** mouse : position lissée de la souris sur l'eau ; on l'échantillonne (et non la position brute) pour un sillage sans à-coups */
    sample(mouse: THREE.Vector3, time: number) {
      const dx = mouse.x - last.x;
      const dz = mouse.z - last.z;
      const dist = Math.hypot(dx, dz);
      if (dist > STEP && dist < JUMP) {
        dir.lerp(step.set(dx / dist, dz / dist), 0.35).normalize(); // direction lissée elle aussi
        trail[next].set(mouse.x, mouse.z, dir.x, dir.y);
        times[next] = time;
        next = (next + 1) % TRAIL;
        last.copy(mouse);
      } else if (dist >= JUMP) last.copy(mouse);
    },
  };
}
