import { describe, expect, it } from "vitest";
import { SITE_URL, seoDescription, seoTitle } from "../lib/seo";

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
});
