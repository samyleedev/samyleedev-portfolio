import type { NextApiRequest, NextApiResponse } from "next";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import handler from "../pages/api/contact";

const valid = {
  name: "Ana",
  email: "ana@example.com",
  message: "Bonjour, parlons de votre projet.",
  website: "",
  token: "jeton-turnstile",
};

let nextIp = 0;

// appelle la route avec une fausse requête et une fausse réponse, sans serveur
// chaque appel vient d'une adresse différente, sauf si on en précise une
async function call(body: unknown, { method = "POST", ip = `192.0.2.${++nextIp}` } = {}) {
  const headers = { "x-forwarded-for": ip };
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

// réponses simulées de Turnstile (vérification du jeton)
function mockServices({ turnstile = true } = {}) {
  fetchMock.mockImplementation(async (url: string) =>
    url.includes("turnstile") ? Response.json({ success: turnstile }) : new Response(null, { status: 200 }),
  );
}

beforeEach(() => {
  fetchMock.mockReset();
  mockServices();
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

  it("returns 403 when token is missing", async () => {
    const res = await call({ ...valid, token: undefined });
    expect(res.statusCode).toBe(403);
    expect(res.body).toEqual({ error: "captcha" });
  });

  it("returns 403 when Turnstile says success: false", async () => {
    mockServices({ turnstile: false });
    const res = await call(valid);
    expect(res.statusCode).toBe(403);
    expect(res.body).toEqual({ error: "captcha" });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://challenges.cloudflare.com/turnstile/v0/siteverify");
    expect(new URLSearchParams(init.body).get("response")).toBe("jeton-turnstile");
  });

  it("returns 429 on the 6th message from the same IP within an hour", async () => {
    for (let i = 0; i < 5; i++) expect((await call(valid, { ip: "198.51.100.9" })).statusCode).toBe(200);
    const res = await call(valid, { ip: "198.51.100.9" });
    expect(res.statusCode).toBe(429);
    expect(res.body).toEqual({ error: "rate_limit" });
  });

  it("uses the first address of x-forwarded-for as the client IP", async () => {
    for (let i = 0; i < 5; i++) await call(valid, { ip: `203.0.113.7, 10.0.0.${i}` });
    const res = await call(valid, { ip: "203.0.113.7, 10.0.0.1" });
    expect(res.statusCode).toBe(429);
    const [, init] = fetchMock.mock.calls[0];
    expect(new URLSearchParams(init.body).get("remoteip")).toBe("203.0.113.7");
  });
});
