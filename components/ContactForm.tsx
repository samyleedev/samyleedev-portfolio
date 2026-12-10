import { yupResolver } from "@hookform/resolvers/yup";
import { type BaseSyntheticEvent, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useNearViewport } from "../hooks/useNearViewport";
import { contactSchema, type ContactInput } from "../lib/contactSchema";
import Turnstile from "./Turnstile";

// message affiché selon la réponse de /api/contact
const FAILURES: Record<number, string> = {
  403: "Vérification expirée, réessayez.",
  429: "Trop d'envois, réessayez plus tard.",
};
const SEND_FAILED = "Le message n'a pas pu partir, réessayez.";
const CAPTCHA_DOWN = "La vérification anti-robot est indisponible : rechargez la page ou désactivez le bloqueur.";

export default function ContactForm() {
  const [token, setToken] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  // Turnstile (~1,9 Mo) n'est chargé qu'à l'approche du formulaire ou au premier focus dedans
  const formRef = useRef<HTMLFormElement>(null);
  const near = useNearViewport(formRef);
  const [focused, setFocused] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(contactSchema) });

  const onSubmit = async (data: ContactInput, event?: BaseSyntheticEvent) => {
    setStatus(null);
    const website = new FormData(event?.target as HTMLFormElement).get("website") ?? "";
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website, token }),
      });
      if (res.ok) {
        reset();
        setStatus({ ok: true, text: "Merci, votre message est parti." });
      } else if (res.status === 400) {
        const { errors } = (await res.json()) as { errors: Partial<Record<keyof ContactInput, string>> };
        for (const [field, message] of Object.entries(errors)) setError(field as keyof ContactInput, { message });
      } else {
        setStatus({ ok: false, text: FAILURES[res.status] ?? SEND_FAILED });
      }
    } catch {
      setStatus({ ok: false, text: SEND_FAILED }); // réseau coupé : le texte reste dans le formulaire
    } finally {
      setToken(null);
      setResetKey((k) => k + 1);
    }
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit(onSubmit)}
      onFocus={() => setFocused(true)}
      noValidate
      className="mt-6 grid gap-2.5"
    >
      <input
        {...register("name")}
        aria-label="Nom"
        aria-invalid={!!errors.name}
        aria-describedby="name-error"
        placeholder="Nom"
        autoComplete="name"
        className="field"
      />
      <p id="name-error" className="field-error">
        {errors.name?.message}
      </p>
      <input
        {...register("email")}
        type="email"
        aria-label="Email"
        aria-invalid={!!errors.email}
        aria-describedby="email-error"
        placeholder="Email"
        autoComplete="email"
        className="field"
      />
      <p id="email-error" className="field-error">
        {errors.email?.message}
      </p>
      <textarea
        {...register("message")}
        aria-label="Votre message"
        aria-invalid={!!errors.message}
        aria-describedby="message-error"
        placeholder="Votre message…"
        rows={3}
        className="field resize-none"
      />
      <p id="message-error" className="field-error">
        {errors.message?.message}
      </p>

      {/* pot de miel : invisible pour les humains, rempli par les robots */}
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute -left-[9999px] size-px"
      />
      {(near || focused) && (
        <Turnstile
          onToken={setToken}
          resetKey={resetKey}
          onError={() => setStatus({ ok: false, text: CAPTCHA_DOWN })}
        />
      )}

      <button type="submit" disabled={!token || isSubmitting} className="glow-button justify-self-start disabled:opacity-50">
        <i aria-hidden />
        <span>{isSubmitting ? "Envoi…" : "Envoyer"}</span>
      </button>
      <p aria-live="polite" className={`text-sm ${status?.ok ? "text-acc" : "text-[#f7a1a1]"}`}>
        {status?.text}
      </p>
    </form>
  );
}
