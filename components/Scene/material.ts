import * as THREE from "three";

// palette du décor, du blanc bleuté au bleu du CV
export const PALETTE = ["#eef4ff", "#cfe0ff", "#7fa0e8", "#4b74d6", "#2b4ea2"].map((c) => new THREE.Color(c));

// couleur de la palette en t (0 → 1), interpolée
export function ramp(t: number) {
  const x = Math.min(0.999, Math.max(0, t)) * (PALETTE.length - 1);
  const i = Math.floor(x);
  return PALETTE[i].clone().lerp(PALETTE[i + 1], x - i);
}

/**
 * Matériau des particules : des points lumineux additifs.
 * `head` déclare des fonctions GLSL, `body` déplace le point `p` et peut régler
 * sa surbrillance `hi`, son opacité `ea` et sa couleur `baseC`.
 */
export function waveMat(
  head: string,
  body: string,
  uniforms: Record<string, THREE.IUniform> = {},
  size = 0.045,
  far = 24,
) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uPixel: { value: 600 },
      uTime: { value: 0 },
      uSize: { value: size },
      uFar: { value: far },
      ...uniforms,
    },
    vertexShader: /* glsl */ `
      uniform float uPixel, uSize, uTime, uFar;
      attribute float aRand; attribute vec3 aColor;
      varying vec3 vC; varying float vA;
      ${head}
      void main(){
        vec3 p = position; float hi = 0.; float ea = 1.; vec3 baseC = aColor;
        ${body}
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = min(uSize * (.5 + aRand) * uPixel / -mv.z, 16.);
        float tw = .75 + .25 * sin(uTime*2. + aRand*60.);
        vC = mix(baseC, vec3(1.), clamp(hi, 0., 1.));
        vA = tw * ea * clamp(1. - (-mv.z - 2.) / uFar, 0., 1.);
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vC; varying float vA;
      void main(){
        float d = length(gl_PointCoord - .5); if (d > .5) discard;
        gl_FragColor = vec4(vC, pow(1. - d*2., 1.6) * vA);
      }`,
  });
}
