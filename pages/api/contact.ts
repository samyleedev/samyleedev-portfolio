import type { NextApiRequest, NextApiResponse } from "next";
import { ValidationError } from "yup";
import { contactSchema, type ContactInput } from "../../lib/contactSchema";

// un message de contact tient largement dans 10 ko : au-delà, Next.js refuse la requête
export const config = { api: { bodyParser: { sizeLimit: "10kb" } } };

async function sendEmail(input: ContactInput) {
  void input; // branché sur EmailJS à l'étape suivante
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method_not_allowed" });
  }

  const body = req.body ?? {};
  // pot de miel : un champ caché que seuls les robots remplissent. On fait comme si tout allait bien.
  if (body.website) return res.status(200).json({ ok: true });

  let input: ContactInput;
  try {
    input = await contactSchema.validate(body, { abortEarly: false, stripUnknown: true });
  } catch (e) {
    if (!(e instanceof ValidationError)) throw e;
    const errors: Record<string, string> = {};
    for (const err of e.inner) if (err.path && !errors[err.path]) errors[err.path] = err.message;
    return res.status(400).json({ errors });
  }

  await sendEmail(input);
  return res.status(200).json({ ok: true });
}
