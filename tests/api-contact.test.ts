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

// réponses simulées de Turnstile (vérification du jeton) et d'EmailJS (envoi)
function mockServices({ turnstile = true, email = true } = {}) {
  fetchMock.mockImplementation(async (url: string) =>
    url.includes("turnstile")
      ? Response.json({ success: turnstile })
      : new Response(email ? "OK" : "The Public Key is invalid", { status: email ? 200 : 400 }),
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
      errors: { email: "emailInvalid", message: "required" },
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

  it("returns 403 when Turnstile is unreachable", async () => {
    fetchMock.mockRejectedValueOnce(new TypeError("fetch failed"));
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    const res = await call(valid);
    expect(res.statusCode).toBe(403);
    expect(res.body).toEqual({ error: "captcha" });
    consoleError.mockRestore();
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

  it("sends template params with subject and reply_to to EmailJS", async () => {
    vi.stubEnv("EMAILJS_SERVICE_ID", "service");
    vi.stubEnv("EMAILJS_TEMPLATE_ID", "template");
    vi.stubEnv("EMAILJS_PUBLIC_KEY", "public");
    vi.stubEnv("EMAILJS_PRIVATE_KEY", "private");
    const res = await call({ ...valid, name: "  Ana  " });
    expect(res.statusCode).toBe(200);
    const [url, init] = fetchMock.mock.calls[1];
    expect(url).toBe("https://api.emailjs.com/api/v1.0/email/send");
    expect(JSON.parse(init.body)).toEqual({
      service_id: "service",
      template_id: "template",
      user_id: "public",
      accessToken: "private",
      template_params: {
        name: "Ana",
        email: "ana@example.com",
        message: "Bonjour, parlons de votre projet.",
        subject: "Message depuis le portfolio",
        reply_to: "ana@example.com",
      },
    });
    vi.unstubAllEnvs();
  });

  // objet de l'email reçu, pour un envoi donné
  async function subjectFor(body: object) {
    await call({ ...valid, ...body });
    return JSON.parse(fetchMock.mock.calls[1][1].body).template_params.subject;
  }

  it("tags the subject with the visitor's language", async () => {
    expect(await subjectFor({ locale: "en" })).toBe("Message depuis le portfolio [EN]");
    fetchMock.mockClear();
    expect(await subjectFor({ locale: "es" })).toBe("Message depuis le portfolio [ES]");
  });

  it("keeps the plain subject for fr, missing or unknown locale", async () => {
    for (const locale of ["fr", undefined, "xx", 42]) {
      fetchMock.mockClear();
      expect(await subjectFor({ locale })).toBe("Message depuis le portfolio");
    }
  });

  it("returns 502 without details when EmailJS fails", async () => {
    mockServices({ email: false });
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    const res = await call(valid);
    expect(res.statusCode).toBe(502);
    expect(res.body).toEqual({ error: "send_failed" });
    expect(consoleError).toHaveBeenCalled();
    consoleError.mockRestore();
  });
});
