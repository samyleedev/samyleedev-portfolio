import type { NextApiRequest, NextApiResponse } from "next";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import handler from "../pages/api/contact";

const valid = { name: "Ana", email: "ana@example.com", message: "Bonjour, parlons de votre projet.", website: "" };

// appelle la route avec une fausse requête et une fausse réponse, sans serveur
async function call(body: unknown, { method = "POST", headers = {} as Record<string, string> } = {}) {
  const req = { method, body, headers, socket: { remoteAddress: "127.0.0.1" } } as unknown as NextApiRequest;
  const res = {
    statusCode: 200,
    body: undefined as unknown,
    headers: {} as Record<string, string>,
    status(code: number) {
      this.statusCode = code;
      return this;
    },
    json(data: unknown) {
      this.body = data;
      return this;
    },
    setHeader(name: string, value: string) {
      this.headers[name] = value;
      return this;
    },
  };
  await handler(req, res as unknown as NextApiResponse);
  return res;
}

const fetchMock = vi.fn();

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => vi.unstubAllGlobals());

describe("POST /api/contact", () => {
  it("returns 405 for GET", async () => {
    const res = await call(undefined, { method: "GET" });
    expect(res.statusCode).toBe(405);
    expect(res.headers.Allow).toBe("POST");
  });

  it("returns 400 with field errors for invalid input", async () => {
    const res = await call({ ...valid, email: "pas-un-email", message: "" });
    expect(res.statusCode).toBe(400);
    expect(res.body).toEqual({
      errors: { email: "L'adresse email est invalide.", message: "Ce champ est requis." },
    });
  });

  it("returns 200 and sends nothing when honeypot is filled", async () => {
    const res = await call({ ...valid, website: "https://spam.example" });
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ ok: true });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns 200 for a valid message", async () => {
    const res = await call(valid);
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ ok: true });
  });
});
