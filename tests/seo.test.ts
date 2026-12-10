import { describe, expect, it } from "vitest";
import { SITE_URL } from "../lib/seo";

describe("seo", () => {
  it("uses the canonical www URL with trailing slash", () => {
    expect(SITE_URL).toBe("https://www.samyleedev.fr/");
  });
});
