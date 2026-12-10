import { describe, expect, it } from "vitest";
import { OG_IMAGE, SITE_URL, personJsonLd, seoDescription, seoTitle, serializeJsonLd } from "../lib/seo";
import { socials } from "../utils/data";

describe("seo", () => {
  it("uses the canonical www URL with trailing slash", () => {
    expect(SITE_URL).toBe("https://www.samyleedev.fr/");
  });

  it("puts name, role and location in a title short enough for search results", () => {
    expect(seoTitle).toBe("Samy-Lee Levy · Développeur fullstack Pays basque");
    expect(seoTitle.length).toBeLessThanOrEqual(60);
  });

  it("states location, availability and back-end tools in the description", () => {
    for (const word of ["Pays basque", "CDI", "télétravail", "freelance", "NestJS", "Python", "FastAPI", "PHP", "PostgreSQL"]) {
      expect(seoDescription).toContain(word);
    }
  });

  it("serves the share image from the canonical domain", () => {
    expect(OG_IMAGE).toBe("https://www.samyleedev.fr/og.png");
  });

  it("serializes JSON-LD without any raw < so it cannot close the script tag", () => {
    const data = { a: "</script><script>alert(1)</script>" };
    const json = serializeJsonLd(data);
    expect(json).not.toContain("<");
    expect(JSON.parse(json)).toEqual(data);
  });

  describe("personJsonLd", () => {
    const graph = personJsonLd()["@graph"] as Record<string, unknown>[];
    const byType = (type: string) => graph.find((node) => node["@type"] === type)!;
    const person = byType("Person");

    it("describes the person with name, photo, profiles and work area", () => {
      expect(person).toMatchObject({
        "@id": `${SITE_URL}#person`,
        name: "Samy-Lee Levy",
        alternateName: "SamyLeeDev",
        jobTitle: "Développeur fullstack",
        url: SITE_URL,
        image: `${SITE_URL}images/samy.png`,
        sameAs: [socials.github, socials.linkedin],
      });
      const places = (person.workLocation as { name: string }[]).map((place) => place.name);
      expect(places).toEqual(["Pays basque", "Ciboure", "Saint-Jean-de-Luz", "Biarritz", "Bayonne", "Anglet", "Hendaye"]);
      expect(person.knowsAbout).toEqual(expect.arrayContaining(["NestJS", "PostgreSQL", "FastAPI"]));
    });

    it("links the profile page and the website to the person", () => {
      expect(byType("ProfilePage")).toMatchObject({ mainEntity: { "@id": person["@id"] }, isPartOf: { "@id": `${SITE_URL}#website` } });
      expect(byType("WebSite")).toMatchObject({ "@id": `${SITE_URL}#website`, url: SITE_URL });
    });
  });
});
