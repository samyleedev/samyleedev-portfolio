import { yupResolver } from "@hookform/resolvers/yup";
import { type BaseSyntheticEvent, useRef, useState } from "react";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import { useNearViewport } from "../hooks/useNearViewport";
import { useT } from "../hooks/useT";
import { contactSchema, type ContactErrorKey, type ContactInput } from "../lib/contactSchema";
import Turnstile from "./Turnstile";

export default function ContactForm() {
  const t = useT();
  const { locale = "fr" } = useRouter();
  // le schéma renvoie une clé ; une clé inconnue affiche quand même un message
  const errorText = (key?: string) => key && (t.form.errors[key as ContactErrorKey] ?? t.form.errors.required);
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
        body: JSON.stringify({ ...data, website, token, locale }),
      });
      if (res.ok) {
        reset();
        setStatus({ ok: true, text: t.form.sent });
      } else if (res.status === 400) {
        const { errors } = (await res.json()) as { errors: Partial<Record<keyof ContactInput, string>> };
        for (const [field, message] of Object.entries(errors)) setError(field as keyof ContactInput, { message });
      } else {
        setStatus({ ok: false, text: t.form.failures[res.status as 403 | 429] ?? t.form.sendFailed });
      }
    } catch {
      setStatus({ ok: false, text: t.form.sendFailed }); // réseau coupé : le texte reste dans le formulaire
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
        aria-label={t.form.name}
        aria-invalid={!!errors.name}
        aria-describedby="name-error"
        placeholder={t.form.name}
        autoComplete="name"
        className="field"
      />
      <p id="name-error" className="field-error">
        {errorText(errors.name?.message)}
      </p>
      <input
        {...register("email")}
        type="email"
        aria-label={t.form.email}
        aria-invalid={!!errors.email}
        aria-describedby="email-error"
        placeholder={t.form.email}
        autoComplete="email"
        className="field"
      />
      <p id="email-error" className="field-error">
        {errorText(errors.email?.message)}
      </p>
      <textarea
        {...register("message")}
        aria-label={t.form.message}
        aria-invalid={!!errors.message}
        aria-describedby="message-error"
        placeholder={t.form.messagePlaceholder}
        rows={3}
        className="field resize-none"
      />
      <p id="message-error" className="field-error">
        {errorText(errors.message?.message)}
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
          onError={() => setStatus({ ok: false, text: t.form.captchaDown })}
          language={locale}
        />
      )}

      <button type="submit" disabled={!token || isSubmitting} className="glow-button justify-self-start disabled:opacity-50">
        <i aria-hidden />
        <span>{isSubmitting ? t.form.sending : t.form.send}</span>
      </button>
      <p aria-live="polite" className={`text-sm ${status?.ok ? "text-acc" : "text-[#f7a1a1]"}`}>
        {status?.text}
      </p>
    </form>
  );
}
