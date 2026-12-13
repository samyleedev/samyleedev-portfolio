import Script from "next/script";
import { useEffect, useEffectEvent, useRef, useState } from "react";

type TurnstileApi = {
  render(el: HTMLElement, options: Record<string, unknown>): string;
  remove(widgetId: string): void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

type Props = {
  onToken: (token: string | null) => void; // null quand le jeton expire ou échoue
  resetKey: number; // changer cette valeur redemande un jeton (un jeton ne sert qu'une fois)
  onError: () => void; // vérification impossible : script bloqué, clé absente, erreur Cloudflare
  language: string; // langue des éventuels messages de Cloudflare (fr, en, es)
};

// Vérification anti-robot de Cloudflare, invisible sauf en cas de doute.
export default function Turnstile({ onToken, resetKey, onError, language }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const handleToken = useEffectEvent(onToken);
  const handleError = useEffectEvent(onError);

  useEffect(() => {
    if (!ready || !window.turnstile) return;
    const sitekey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
    if (!sitekey) return handleError();
    const widgetId = window.turnstile.render(ref.current!, {
      sitekey,
      appearance: "interaction-only",
      theme: "dark",
      language,
      callback: (token: string) => handleToken(token),
      "expired-callback": () => handleToken(null),
      "error-callback": () => {
        handleToken(null);
        handleError();
      },
    });
    return () => window.turnstile?.remove(widgetId);
  }, [ready, resetKey, language]);

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={() => setReady(true)}
        onError={onError}
      />
      <div ref={ref} />
    </>
  );
}
