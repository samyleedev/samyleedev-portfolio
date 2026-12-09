import * as THREE from "three";
import { createMetamorphosis } from "./metamorphosis";

type Cam = { p: [number, number, number]; l: [number, number, number] };

// une caméra par scène (océan, houle, vague) : position p, point visé l
const CAMS: Cam[] = [
  { p: [0, 1.1, 7], l: [0, 0.2, -3] },
  { p: [0, 3.4, 10], l: [0, 0, 0] },
  { p: [-14.5, 0.85, 3.8], l: [0, 1, 0.7] },
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function createScene(canvas: HTMLCanvasElement) {
  // lève une erreur si WebGL est indisponible : l'appelant garde alors le simple dégradé
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 760 ? 1.5 : 2)); // mobile : moins de pixels à calculer
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
  const points = createMetamorphosis();
  const material = points.material as THREE.ShaderMaterial;
  const u = material.uniforms;
  scene.add(points);

  // la souris décale légèrement la caméra (parallaxe), avec un lissage
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMouseMove = (e: MouseEvent) => {
    mouse.tx = (e.clientX / innerWidth) * 2 - 1;
    mouse.ty = (e.clientY / innerHeight) * 2 - 1;
  };
  addEventListener("mousemove", onMouseMove);

  // contexte WebGL perdu (veille, trop d'onglets…) : on met en pause jusqu'à sa restauration
  let lost = false;
  const onLost = (e: Event) => {
    e.preventDefault();
    lost = true;
  };
  const onRestored = () => (lost = false);
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", onRestored);

  const look = new THREE.Vector3();
  function camLerp(s: number) {
    const k = Math.min(CAMS.length - 2, Math.floor(s));
    const a = CAMS[Math.max(0, k)];
    const b = CAMS[Math.min(CAMS.length - 1, k + 1)];
    const f = smoothstep(0.15, 0.85, s - k);
    camera.position.set(
      lerp(a.p[0], b.p[0], f) + mouse.x * 0.6,
      lerp(a.p[1], b.p[1], f) - mouse.y * 0.4,
      lerp(a.p[2], b.p[2], f),
    );
    look.set(lerp(a.l[0], b.l[0], f), lerp(a.l[1], b.l[1], f), lerp(a.l[2], b.l[2], f));
    camera.lookAt(look);
  }

  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    u.uPixel.value = h * renderer.getPixelRatio();
  }
  addEventListener("resize", resize);
  resize();

  return {
    /** progress : défilement de la page, de 0 à 1 ; time : secondes écoulées */
    update(progress: number, time: number) {
      if (lost) return;
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      u.uTime.value = time;
      const s = Math.min(2.999, progress * 3); // scène courante k et avancée vers la suivante
      const k = Math.floor(s);
      const f = smoothstep(0.2, 0.8, s - k);
      u.uMorph.value = Math.min(2.9999, k + f);
      camLerp(s);
      // réglages par scène : la houle se voit plus loin, la vague a des particules plus fines
      const sea = s < 1 ? 1 : k === 1 ? 1 - f : 0;
      const wave = k === 1 ? f : k === 2 ? 1 - f : 0;
      u.uFar.value = lerp(24, 44, sea);
      u.uSize.value = lerp(0.045, 0.028, wave);
      renderer.render(scene, camera);
    },
    resize,
    dispose() {
      removeEventListener("mousemove", onMouseMove);
      removeEventListener("resize", resize);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      points.geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
