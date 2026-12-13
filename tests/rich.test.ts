import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Rich from "../components/Rich";

describe("Rich", () => {
  it("renders strings as text and { b } parts in bold", () => {
    const html = renderToStaticMarkup(createElement(Rich, { parts: ["Développeur ", { b: "fullstack" }, ", j'interviens"] }));
    expect(html).toBe("Développeur <b>fullstack</b>, j&#x27;interviens");
  });

  it("escapes markup instead of injecting it", () => {
    expect(renderToStaticMarkup(createElement(Rich, { parts: [{ b: "<script>" }] }))).toBe("<b>&lt;script&gt;</b>");
  });
});
