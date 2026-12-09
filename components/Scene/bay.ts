import * as THREE from "three";
import { PALETTE, ramp } from "./material";

// relief autour de la baie : altitudes en mètres sur une grille nx × nz, bbox = [lat min, lat max, lng min, lng max]
export type Dem = { nx: number; nz: number; h: number[]; bbox: [number, number, number, number] };

// point de vue : l'entrée de la baie de Saint-Jean-de-Luz, tournée vers la Rhune
const CLAT = 43.428;
const CLNG = -1.6884;
const KX = 111.32 * Math.cos((CLAT * Math.PI) / 180); // km par degré de longitude
const KY = 111.32; // km par degré de latitude
const SC = 0.25; // km par unité de la scène
const VEX = 3.1; // exagération du relief
const RHUNE: [number, number] = [43.3085, -1.6342];
const BEARING = Math.atan2((RHUNE[1] - CLNG) * KX, (RHUNE[0] - CLAT) * KY); // direction de la Rhune
const TOWN: [number, number] = [43.3875, -1.664]; // Saint-Jean-de-Luz / Ciboure
const TOWN_LIGHTS = new THREE.Color("#ffd49a");
const CIBOURE: [number, number] = [43.385, -1.67];
// l'antenne au sommet de la Rhune, à peine visible : une particule sur MAST_EVERY, bandes rouges et blanches
const MAST_EVERY = 150;
const MAST_HEIGHT = 0.55;
const MAST_BANDS = 7;
const MAST_RED = new THREE.Color("#3a1612");
const MAST_WHITE = new THREE.Color("#3c424c");

/**
 * Place `count` particules sur la baie : mer, côte, ville éclairée et relief jusqu'à la Rhune.
 * Renvoie leurs positions et couleurs finales, un drapeau « mer » par particule, un drapeau
 * « antenne », la place de son feu, et le pied et le haut de la tige du point sur Ciboure.
 */
export function buildBay(dem: Dem, count: number) {
  const { nx, nz, h: heights, bbox: [LAT0, LAT1, LNG0, LNG1] } = dem;

  // altitude interpolée ; 0 au large (au nord de la grille), null hors de la grille
  const heightAt = (lat: number, lng: number) => {
    const fi = ((lng - LNG0) / (LNG1 - LNG0)) * (nx - 1);
    const fj = ((LAT1 - lat) / (LAT1 - LAT0)) * (nz - 1);
    if (fj < 0 && fi >= 0 && fi <= nx - 1) return 0;
    if (fi < 0 || fj < 0 || fi > nx - 1 || fj > nz - 1) return null;
    const i = Math.min(nx - 2, Math.floor(fi));
    const j = Math.min(nz - 2, Math.floor(fj));
    const a = fi - i;
    const b = fj - j;
    const g = (x: number, z: number) => heights[z * nx + x];
    return g(i, j) * (1 - a) * (1 - b) + g(i + 1, j) * a * (1 - b) + g(i, j + 1) * (1 - a) * b + g(i + 1, j + 1) * a * b;
  };

  // position dans la scène d'un point à r km du point de vue, dans la direction ang
  const toScene = (ang: number, r: number, y: number) => {
    const da = ang - BEARING;
    return new THREE.Vector3((Math.sin(da) * r) / SC, y, (-Math.cos(da) * r) / SC);
  };

  // position dans la scène d'un lieu, posé sur le relief
  const placeAt = ([lat, lng]: [number, number]) => {
    const dn = (lat - CLAT) * KY;
    const de = (lng - CLNG) * KX;
    return toScene(Math.atan2(de, dn), Math.hypot(dn, de), ((Math.max(0, heightAt(lat, lng) ?? 0) / 1000) * VEX) / SC);
  };
  const summit = placeAt(RHUNE);

  const end = new Float32Array(count * 3);
  const endColor = new Float32Array(count * 3);
  const sea = new Float32Array(count);
  const mast = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    if (i % MAST_EVERY === 0) {
      // le mât s'affine vers le haut
      const t = Math.random();
      const spread = 0.04 * (1 - t);
      end.set([summit.x + (Math.random() - 0.5) * spread, summit.y + t * MAST_HEIGHT, summit.z + (Math.random() - 0.5) * spread], i * 3);
      const c = Math.floor(t * MAST_BANDS) % 2 ? MAST_WHITE : MAST_RED;
      endColor.set([c.r, c.g, c.b], i * 3);
      mast[i] = 1;
      continue;
    }
    let ang = 0;
    let r = 0;
    let h: number | null = null;
    let lat = 0;
    let lng = 0;
    for (let tries = 0; tries < 30; tries++) {
      if (Math.random() < 0.3) {
        // un tiers des particules sur la ville et la baie, pour les détails
        lat = 43.378 + Math.random() * 0.03;
        lng = -1.705 + Math.random() * 0.055;
        const dn = (lat - CLAT) * KY;
        const de = (lng - CLNG) * KX;
        r = Math.hypot(dn, de);
        ang = Math.atan2(de, dn);
      } else {
        // le reste en éventail vers la Rhune, plus dense au premier plan
        ang = BEARING + (Math.random() - 0.5) * 1.5;
        r = 0.6 + 15.5 * Math.pow(Math.random(), 0.6);
        lat = CLAT + (Math.cos(ang) * r) / KY;
        lng = CLNG + (Math.sin(ang) * r) / KX;
      }
      h = heightAt(lat, lng);
      if (h === null) continue;
      // moins de mer au loin, plus au premier plan : on y voit les roulis
      if (h <= 0 && Math.random() < (r < 3.2 ? 0.3 : 0.72)) continue;
      break;
    }
    h ??= 0;
    const isSea = h <= 0;
    end.set(toScene(ang, r, isSea ? 0 : ((h / 1000) * VEX) / SC).toArray(), i * 3);

    const lit = !isSea && h < 45 && Math.hypot((lat - TOWN[0]) * KY, (lng - TOWN[1]) * KX) < 1.3 && Math.random() < 0.4;
    const c = isSea
      ? ramp(0.72 + Math.random() * 0.25)
      : lit
        ? TOWN_LIGHTS
        : h < 12
          ? PALETTE[0]
          : ramp(0.5 * (1 - Math.min(1, h / 876)));
    endColor.set([c.r, c.g, c.b], i * 3);
    sea[i] = isSea ? 1 : 0;
  }

  const ground = placeAt(CIBOURE);
  const top = ground.clone().add(new THREE.Vector3(0, 1.5, 0));

  const beacon = summit.clone().add(new THREE.Vector3(0, MAST_HEIGHT, 0));

  return { end, endColor, sea, mast, beacon, pin: { ground, top } };
}
