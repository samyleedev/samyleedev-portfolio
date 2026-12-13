import type { NextApiRequest, NextApiResponse } from "next";
import { ValidationError } from "yup";
import { contactSchema, type ContactInput } from "../../lib/contactSchema";
import { createRateLimit } from "../../lib/rateLimit";

// un message de contact tient largement dans 10 ko : au-delà, Next.js refuse la requête
export const config = { api: { bodyParser: { sizeLimit: "10kb" } } };

const allowSend = createRateLimit(5, 60 * 60 * 1000); // 5 messages par heure et par adresse IP

// derrière l'hébergeur, l'adresse du visiteur est la première de x-forwarded-for
function clientIp(req: NextApiRequest) {
  const forwarded = req.headers["x-forwarded-for"];
  const first = (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(",")[0].trim();
  return first || req.socket.remoteAddress || "unknown";
}

// demande à Cloudflare si le jeton Turnstile du navigateur est valide ; Cloudflare injoignable = refus
async function verifyTurnstile(token: string, ip: string) {
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY ?? "", response: token, remoteip: ip }),
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch (e) {
    console.error(e);
    return false;
  }
}

// langue de la page d'où vient le message, pour savoir dans quelle langue répondre (rien pour le français)
function languageTag(locale: unknown) {
  return locale === "en" || locale === "es" ? ` [${locale.toUpperCase()}]` : "";
}

// envoie le message via l'API REST d'EmailJS, avec la clé privée qui ne quitte jamais le serveur
async function sendEmail({ name, email, message }: ContactInput, tag: string) {
  const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: process.env.EMAILJS_SERVICE_ID,
      template_id: process.env.EMAILJS_TEMPLATE_ID,
      user_id: process.env.EMAILJS_PUBLIC_KEY,
      accessToken: process.env.EMAILJS_PRIVATE_KEY,
      template_params: { name, email, message, subject: `Message depuis le portfolio${tag}`, reply_to: email },
    }),
  });
  if (!res.ok) throw new Error(`EmailJS ${res.status}: ${await res.text()}`);
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method_not_allowed" });
  }

  const body = req.body ?? {};
  // pot de miel : un champ caché que seuls les robots remplissent. On fait comme si tout allait bien.
  if (body.website) return res.status(200).json({ ok: true });

  const ip = clientIp(req);
  if (!allowSend(ip)) return res.status(429).json({ error: "rate_limit" });
  if (typeof body.token !== "string" || !body.token || !(await verifyTurnstile(body.token, ip))) {
    return res.status(403).json({ error: "captcha" });
  }

  let input: ContactInput;
  try {
    input = await contactSchema.validate(body, { abortEarly: false, stripUnknown: true });
  } catch (e) {
    if (!(e instanceof ValidationError)) throw e;
    const errors: Record<string, string> = {};
    for (const err of e.inner) if (err.path && !errors[err.path]) errors[err.path] = err.message;
    return res.status(400).json({ errors });
  }

  try {
    await sendEmail(input, languageTag(body.locale));
  } catch (e) {
    console.error(e); // le détail reste dans les journaux du serveur, jamais dans la réponse
    return res.status(502).json({ error: "send_failed" });
  }
  return res.status(200).json({ ok: true });
}
