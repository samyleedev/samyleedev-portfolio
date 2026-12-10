import * as THREE from "three";
import { buildBay, type Dem } from "./bay";
import { createMetamorphosis } from "./metamorphosis";
import { createWake } from "./wake";

type Cam = { p: [number, number, number]; l: [number, number, number] };

// une caméra par scène (océan, houle, vague, baie) : position p, point visé l
const CAMS: Cam[] = [
  { p: [0, 1.1, 7], l: [0, 0.2, -3] },
  { p: [0, 3.4, 10], l: [0, 0, 0] },
  { p: [-14.5, 0.85, 3.8], l: [0, 1, 0.7] },
  { p: [0, 2.3, 0.5], l: [0, 2.6, -54] },
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// halo rouge du feu de l'antenne : un dégradé radial, blanc au cœur
function createBeacon() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255, 230, 220, 1)");
  grad.addColorStop(0.1, "rgba(255, 60, 40, 0.9)");
  grad.addColorStop(0.35, "rgba(255, 30, 20, 0.25)");
  grad.addColorStop(1, "rgba(255, 0, 0, 0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  const material = new THREE.SpriteMaterial({
    map: new THREE.CanvasTexture(c),
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    opacity: 0,
  });
  const sprite = new THREE.Sprite(material);
  sprite.scale.setScalar(0.3);
  return sprite;
}

export function createScene(canvas: HTMLCanvasElement, pinEl: HTMLElement) {
  // lève une erreur si WebGL est indisponible : l'appelant garde alors le simple dégradé
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: true,
  });
  // sans carte graphique, WebGL est émulé par le processeur : chaque image bloquerait la page
  const gl = renderer.getContext();
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const gpu = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  if (/swiftshader|llvmpipe|software/i.test(gpu)) {
    renderer.dispose();
    renderer.forceContextLoss();
    throw new Error(`WebGL logiciel : ${gpu}`);
  }
  renderer.setPixelRatio(
    Math.min(devicePixelRatio, innerWidth < 760 ? 1.5 : 2),
  ); // mobile : moins de pixels à calculer
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
  const points = createMetamorphosis();
  const material = points.material as THREE.ShaderMaterial;
  const u = material.uniforms;
  scene.add(points);
  const beacon = createBeacon();
  scene.add(beacon);

  // la baie arrive avec le relief, chargé à part (90 ko)
  const pin = {
    ground: new THREE.Vector3(),
    top: new THREE.Vector3(),
    a: new THREE.Vector3(),
    b: new THREE.Vector3(),
  };
  const pinLine = pinEl.querySelector<HTMLElement>(".pin-line")!;
  let disposed = false;
  fetch("/dem.json")
    .then((res) => res.json() as Promise<Dem>)
    .then((dem) => {
      if (disposed) return;
      const bay = buildBay(dem, points.geometry.attributes.position.count);
      points.geometry.setAttribute(
        "aEnd",
        new THREE.BufferAttribute(bay.end, 3),
      );
      points.geometry.setAttribute(
        "aEndCol",
        new THREE.BufferAttribute(bay.endColor, 3),
      );
      points.geometry.setAttribute(
        "aSea",
        new THREE.BufferAttribute(bay.sea, 1),
      );
      points.geometry.setAttribute(
        "aMast",
        new THREE.BufferAttribute(bay.mast, 1),
      );
      beacon.position.copy(bay.beacon);
      pin.ground.copy(bay.pin.ground);
      pin.top.copy(bay.pin.top);
    })
    .catch(() => {}); // sans relief, la page reste utilisable : la scène s'arrête à la vague

  // la souris (ou le doigt) décale légèrement la caméra, avec un lissage, et fait onduler l'eau
  const mouse = { x: 0, y: 0, tx: 0, ty: 0, lastMove: -Infinity };
  const onPointer = (x: number, y: number) => {
    mouse.tx = (x / innerWidth) * 2 - 1;
    mouse.ty = (y / innerHeight) * 2 - 1;
    mouse.lastMove = performance.now();
  };
  const onMouseMove = (e: MouseEvent) => onPointer(e.clientX, e.clientY);
  const onTouchMove = (e: TouchEvent) =>
    onPointer(e.touches[0].clientX, e.touches[0].clientY);
  addEventListener("mousemove", onMouseMove);
  addEventListener("touchmove", onTouchMove, { passive: true });

  const wake = createWake();
  u.uTrail.value = wake.trail;
  u.uTrailT.value = wake.times;
  const raycaster = new THREE.Raycaster();
  const water = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const pointer = new THREE.Vector2();
  const hit = new THREE.Vector3();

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
    look.set(
      lerp(a.l[0], b.l[0], f),
      lerp(a.l[1], b.l[1], f),
      lerp(a.l[2], b.l[2], f),
    );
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
    /** shaders compilés en arrière-plan : le premier rendu ne bloque plus la page */
    ready: renderer.compileAsync(scene, camera),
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
      const bayIn = k === 2 ? smoothstep(0.15, 0.85, s - k) : 0; // arrivée dans la baie
      u.uFar.value = lerp(lerp(24, 44, sea), 150, bayIn);
      u.uSize.value = lerp(lerp(0.045, 0.028, wave), 0.1, bayIn);
      camera.fov = lerp(55, 36, bayIn);
      // grand écran : baie décalée à droite (formulaire à gauche) ; mobile : baie remontée (formulaire en bas)
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const shiftX = w > 900 ? bayIn * 0.17 : 0;
      const shiftY = w <= 760 ? bayIn * 0.34 : 0;
      if (shiftX > 0 || shiftY > 0)
        camera.setViewOffset(w, h, -w * shiftX, h * shiftY, w, h);
      else camera.clearViewOffset();
      // écran en portrait : champ élargi pour garder l'océan, la vague et la Rhune dans le cadre
      if (camera.aspect < 1) {
        const widen = Math.min(1.9, 1.15 / camera.aspect);
        camera.fov =
          (2 *
            Math.atan(Math.tan((camera.fov * Math.PI) / 360) * widen) *
            180) /
          Math.PI;
      }
      camera.updateProjectionMatrix();
      // dans la baie, la caméra dérive lentement
      camera.position.x += Math.sin(time * 0.13) * 0.9 * bayIn;
      camera.position.y += Math.sin(time * 0.21) * 0.1 * bayIn;
      camera.position.z -= (Math.sin(time * 0.09) * 0.5 + 0.5) * 1.5 * bayIn;

      // les ondulations montent quand la souris bouge et s'éteignent 1,6 s après son arrêt
      const moving = performance.now() - mouse.lastMove < 1600 ? 1 : 0;
      u.uRip.value += (moving - u.uRip.value) * 0.03;
      raycaster.setFromCamera(pointer.set(mouse.tx, -mouse.ty), camera);
      if (raycaster.ray.intersectPlane(water, hit)) {
        u.uMouse.value.lerp(hit, 0.07);
        wake.sample(u.uMouse.value, time);
      }
      // le point sur Ciboure et le feu de l'antenne n'apparaissent qu'à l'arrivée dans la baie ; le feu clignote
      const shown = smoothstep(0.6, 1, bayIn);
      beacon.material.opacity =
        shown * Math.pow(0.5 + 0.5 * Math.sin(time * 2.5), 6);
      pinEl.style.opacity = String(shown);
      if (shown > 0) {
        pin.a.copy(pin.top).project(camera);
        pin.b.copy(pin.ground).project(camera);
        const x = (pin.a.x * 0.5 + 0.5) * w;
        const y = (-pin.a.y * 0.5 + 0.5) * h;
        pinEl.style.transform = `translate(${x}px, ${y}px)`;
        pinLine.style.height = `${Math.max(0, (-pin.b.y * 0.5 + 0.5) * h - y)}px`;
      }
      renderer.render(scene, camera);
    },
    resize,
    dispose() {
      disposed = true;
      removeEventListener("mousemove", onMouseMove);
      removeEventListener("touchmove", onTouchMove);
      removeEventListener("resize", resize);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      points.geometry.dispose();
      material.dispose();
      beacon.material.map?.dispose();
      beacon.material.dispose();
      renderer.dispose();
    },
  };
}
