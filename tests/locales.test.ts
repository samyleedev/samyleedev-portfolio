import { describe, expect, it } from "vitest";
import { messages } from "../locales";
import { roles, techCategories } from "../utils/data";

type Tree = unknown;

// chemins de toutes les feuilles, ex. "nav.links.whoami" ; les tableaux comptent comme des nœuds
function keys(tree: Tree, prefix = ""): string[] {
  if (typeof tree !== "object" || tree === null) return [prefix];
  return Object.entries(tree).flatMap(([k, v]) => keys(v, prefix ? `${prefix}.${k}` : k));
}

// longueur de chaque tableau, indexée par son chemin
function arrayLengths(tree: Tree, prefix = "", out: Record<string, number> = {}) {
  if (Array.isArray(tree)) out[prefix] = tree.length;
  if (typeof tree === "object" && tree !== null) {
    for (const [k, v] of Object.entries(tree)) arrayLengths(v, `${prefix}.${k}`, out);
  }
  return out;
}

// toutes les chaînes affichées à l'écran : hors section seo et hors textes alternatifs
function visibleStrings(tree: Tree, key = ""): string[] {
  if (key === "seo" || key.endsWith("Alt")) return [];
  if (typeof tree === "string") return [tree];
  if (typeof tree !== "object" || tree === null) return [];
  return Object.entries(tree).flatMap(([k, v]) => visibleStrings(v, Array.isArray(tree) ? key : k));
}

describe("locales", () => {
  it("every locale has the same keys as fr", () => {
    expect(keys(messages.en)).toEqual(keys(messages.fr));
    expect(keys(messages.es)).toEqual(keys(messages.fr));
  });

  it("arrays have the same length in every locale", () => {
    expect(arrayLengths(messages.en)).toEqual(arrayLengths(messages.fr));
    expect(arrayLengths(messages.es)).toEqual(arrayLengths(messages.fr));
  });

  it("hero.roles matches data.roles length", () => {
    expect(messages.fr.hero.roles).toHaveLength(roles.length);
  });

  it("every tech category has a translated name", () => {
    expect(Object.keys(messages.fr.skills.categories)).toEqual(techCategories.map(({ id }) => id));
  });

  it("no visible text contains Levy", () => {
    for (const dict of Object.values(messages)) {
      expect(visibleStrings(dict).filter((s) => s.includes("Levy"))).toEqual([]);
    }
  });
});
