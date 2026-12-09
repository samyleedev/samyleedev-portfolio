import * as THREE from "three";
import { ramp, waveMat } from "./material";
import { TRAIL } from "./wake";

// grille de particules (U le long de l'horizon, V vers le large) qui change de forme au défilement
const U = 260;
const V = 120;

// Les scènes, dans l'ordre du défilement : 0 océan, 1 houle, 2 vague déferlante, 3 baie de Saint-Jean-de-Luz.
const HEAD = /* glsl */ `
  uniform float uMorph;
  attribute vec3 aEnd, aEndCol; attribute float aSea, aMast;  // la baie et l'antenne de la Rhune (voir bay.ts)
  uniform float uRip; uniform vec3 uMouse;              // la souris sur l'eau (voir createScene)
  uniform vec4 uTrail[${TRAIL}]; uniform float uTrailT[${TRAIL}];  // son sillage (voir wake.ts)
  float gHi = 0., gEa = 1.;  // surbrillance et opacité calculées par mid()

  // la vague déferlante. Repère : x le long de la crête (épaule à gauche, partie cassée à droite),
  // la vague avance vers +z ; uv.y répartit les particules entre dos, face, lèvre, embruns et mer devant.
  vec3 mid(vec2 uv){
    float t = uTime;
    float r1 = fract(aRand * 7.31), r2 = fract(aRand * 13.7), r3 = fract(aRand * 3.17), r4 = fract(aRand * 29.3);
    float X = mod(uv.x * 24. + (r4 - .5) * .12 + t * .45, 24.) - 13., s = uv.y;
    float c = smoothstep(-7.5, -1., X);  // enroulement : nul sur l'épaule, plein au point de rupture
    float w = smoothstep(2.5, 7., X);    // partie déjà effondrée
    float H = 1.8 * (.22 + .78 * smoothstep(-12.5, -1.5, X)) * (1. - .5 * w) * (1. + .04 * sin(t * .7 + X * .35));
    gEa = smoothstep(-13., -10.5, X) * smoothstep(11., 8.5, X);
    vec3 q;
    if (s < .18) {         // dos de la vague, en pente douce
      float z = -6. + r1 * 6.;
      q = vec3(X, H * pow(smoothstep(-6., 0., z), 1.7) + .035 * sin(X * 1.9 + z * 2.3 + t * 1.4), z);
      gHi = .03 + .1 * smoothstep(-6., 0., z);
    } else if (s < .45) {  // la face, creusée sous la lèvre : l'eau y remonte
      float u = fract(r1 + t * .2);
      float z = .22 * H * (1. - u) - .2 * H * c * sin(3.1416 * pow(u, .8));
      q = vec3(X, H * u, z + .03 * (r2 - .5));
      gHi = .02 + .5 * u * u * u; gEa *= .45 + .55 * u;
    } else if (s < .70) {  // la lèvre, épaisse, qui se projette et retombe
      float u = fract(r1 + t * .28), ph = u * 2.35 * c;
      float Rz = 1.05 * H, Rv = .52 * H, th = (r2 - .5) * .16 * H * (.4 + u);
      vec2 n = vec2(sin(ph), cos(ph));
      q = vec3(X, H - Rv * (1. - cos(ph)) + n.y * th, Rz * sin(ph) + n.x * th);
      float boil = w * .7 + smoothstep(.85, 1., u) * c * .35;
      q += vec3((r3 - .5) * .3, (sin(t * 3.1 + aRand * 50.) * .5 + .5) * .5, (r4 - .5) * .8) * boil * H * .5;
      gHi = .4 + .5 * smoothstep(.0, .6, u) * c + .3 * w;
    } else if (s < .73) {  // embruns soufflés vers l'arrière par le vent de terre
      float u = fract(r1 + t * .55);
      q = vec3(X + (r2 - .5) * .3, H + u * .7 + r3 * .08, -u * 1.4 - r4 * .2);
      gHi = .7; gEa *= (1. - u) * (1. - u) * c * (1. - w);
    } else {               // mer devant la vague, et l'écume qui bouillonne au pied
      float z = .2 * H + pow(r1, 1.4) * 7.;
      q = vec3(X + (r3 - .5) * .26, .05 * sin(X * 1.1 + z * 1.5 - t * 1.6) + .025 * sin(z * 3.3 - t * 2.4 + X), z);
      gHi = .03;
      float land = 1.05 * H, near = 1. - smoothstep(0., 2.2, abs(z - land));
      float foamP = max(w * (1. - smoothstep(.5, 3.5, z)), c * near * .55);
      if (r2 < foamP) {
        float b = abs(sin(t * 2.2 + aRand * 37.)) * (1. - r4 * .5);
        q.y = b * (.12 + .4 * H * w) + .05;
        q.z += sin(t * 1.3 + aRand * 21.) * .18;
        q.x += (r4 - .5) * .35;
        gHi = .75 + .2 * b;
      }
    }
    return q;
  }

  vec3 shape(float k, vec2 uv){
    float t = uTime;
    if (k < 1.5) {
      // océan et houle : la grille s'étire jusqu'à l'horizon, plus large au loin
      float d = pow(1. - uv.y, 1.8), z = 7.5 - d * 50., hw = 6. + (7.5 - z), x = (uv.x - .5) * 2. * hw;
      x += (fract(aRand * 7.7) - .5) * hw / 130. * d;  // casse l'alignement en grille au loin
      if (k < .5) return vec3(x, .35 * (sin(x*.55 + t*.9) + cos(z*.45 + t*.7)), z);
      return vec3(x, 1.1 * sin(x*.38 - t*1.3 + z*.12) + .25 * sin(z*.9 + t), z);
    }
    if (k < 2.5) return mid(uv);
    // la baie : la mer ondule doucement, la terre scintille à peine
    vec3 q = aEnd;
    if (aSea > .5) q.y += .1 * sin(q.x * .45 + q.z * .32 + t * .9) + .05 * sin(q.x * 1.3 - t * 1.1 + q.z * .2) + .03 * cos(q.z * 1.7 + t * 1.4);
    else if (aMast < .5) q += vec3(sin(t * .5 + aRand * 40.), sin(t * .7 + aRand * 25.) * .6, cos(t * .4 + aRand * 30.)) * .06;
    return q;
  }`;

// uMorph = k + f : passage de la scène k à la suivante, chaque particule avec un léger décalage
const BODY = /* glsl */ `
  float k = floor(uMorph), f = uMorph - k;
  float e = smoothstep(0., 1., clamp(f * 1.5 - aRand * .5, 0., 1.));
  p = mix(shape(k, p.xy), shape(min(k + 1., 3.), p.xy), e);
  hi = clamp(p.y * .35, 0., .6);
  { // bords du plan invisibles tant qu'on est sur l'océan ou la houle : fondu latéral et au premier plan
    float ws = k < .5 ? 1. : (k < 1.5 ? 1. - e : 0.);
    float edge = (1. - smoothstep(.7, 1., abs(position.x - .5) * 2.)) * smoothstep(0., .35, position.y);
    ea *= mix(1., edge, ws); }
  { // poids de la vague déferlante : sa surbrillance et son opacité
    float w2 = k > .5 && k < 1.5 ? e : (k > 1.5 && k < 2.5 ? 1. - e : 0.);
    mid(position.xy); hi = mix(hi, gHi, w2); ea *= mix(1., gEa * .75, w2); }
  if (k > 1.5) { // vers la baie : couleurs finales, la terre plus lumineuse que la mer
    baseC = mix(aColor, aEndCol, e);
    hi = mix(hi, aSea > .5 ? .03 : .1 + aEnd.y * .06, e);
    ea = (1. + 1.4 * e * (1. - aSea)) * mix(1., .65, e);
    if (aMast > .5) hi *= 1. - e; }  // l'antenne garde son rouge et blanc
  { // « Onde » : la souris fait des ronds dans l'océan et la houle…
    float wS = k < .5 ? 1. : (k < 1.5 ? 1. - e : 0.);
    float dm = distance(p.xz, uMouse.xz), ring = exp(-dm * dm * .035) * sin(dm * 1.6 - uTime * 2.8);
    p.y += uRip * wS * .2 * ring;
    hi += uRip * wS * max(0., ring) * exp(-dm * .12) * .35;
    // … et de petits roulis dans le sens de son geste sur la mer devant la vague et dans la baie
    float wM = (k > .5 && k < 1.5 ? e : (k > 1.5 && k < 2.5 ? 1. - e : 0.)) * step(.73, position.y);
    float bay = k > 1.5 ? e : 0.;
    float wB = bay * aSea + wM * (1. - bay), sc = mix(.45, 1., bay);
    if (wB > .01) {
      float roll = 0.;
      for (int i = 0; i < ${TRAIL}; i++) {
        float age = uTime - uTrailT[i];
        if (age < 0. || age > 3.2) continue;
        vec2 dir = uTrail[i].zw, rel = (p.xz - uTrail[i].xy) / sc;
        float along = dot(rel, dir), perp = dot(rel, vec2(-dir.y, dir.x));
        float front = along - age * 1.6, wide = 1.2 + age * 1.4;
        // apparition et extinction progressives
        float env = exp(-perp * perp / (wide * wide) - front * front / 6.) * pow(1. - age / 3.2, 2.) * smoothstep(0., .5, age);
        roll += env * sin(along * 1.1 - age * 3.2);
      }
      p.y += wB * .22 * sc * roll; hi += wB * max(0., roll) * .3; ea *= 1. + wB * max(0., roll) * .25;
    } }`;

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

  const material = waveMat(
    HEAD,
    BODY,
    {
      uMorph: { value: 0 },
      uRip: { value: 0 },
      uMouse: { value: new THREE.Vector3(0, 0, -100) },
      uTrail: { value: [] },
      uTrailT: { value: [] },
    },
    0.045,
    44,
  );
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  return points;
}
