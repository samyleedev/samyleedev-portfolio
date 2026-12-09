import * as THREE from "three";
import { ramp, waveMat } from "./material";

// grille de particules (U le long de l'horizon, V vers le large) qui change de forme au défilement
const U = 260;
const V = 120;

const HEAD = /* glsl */ `
  uniform float uMorph;
  vec3 shape(float k, vec2 uv){
    float t = uTime;
    // océan : la grille s'étire jusqu'à l'horizon, plus large au loin
    float d = pow(1. - uv.y, 1.8), z = 7.5 - d * 50., hw = 6. + (7.5 - z), x = (uv.x - .5) * 2. * hw;
    x += (fract(aRand * 7.7) - .5) * hw / 130. * d;  // casse l'alignement en grille au loin
    return vec3(x, .35 * (sin(x*.55 + t*.9) + cos(z*.45 + t*.7)), z);
  }`;

const BODY = /* glsl */ `
  p = shape(0., p.xy);
  hi = clamp(p.y * .35, 0., .6);
  // bords du plan invisibles : fondu latéral et au premier plan
  ea *= (1. - smoothstep(.7, 1., abs(position.x - .5) * 2.)) * smoothstep(0., .35, position.y);`;

export function createMetamorphosis() {
  const n = U * V;
  const position = new Float32Array(n * 3);
  const rand = new Float32Array(n);
  const color = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    position.set([(i % U) / U, Math.floor(i / U) / V, 0], i * 3);
    rand[i] = Math.random();
    const c = ramp(0.1 + ((i % U) / U) * 0.85);
    color.set([c.r, c.g, c.b], i * 3);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
  geometry.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));
  geometry.setAttribute("aColor", new THREE.BufferAttribute(color, 3));

  const material = waveMat(HEAD, BODY, { uMorph: { value: 0 } }, 0.045, 44);
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  return points;
}
