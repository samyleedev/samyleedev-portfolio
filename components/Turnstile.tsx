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
};

// Vérification anti-robot de Cloudflare, invisible sauf en cas de doute.
export default function Turnstile({ onToken, resetKey }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const handleToken = useEffectEvent(onToken);

  useEffect(() => {
    if (!ready || !window.turnstile) return;
    const widgetId = window.turnstile.render(ref.current!, {
      sitekey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
      appearance: "interaction-only",
      theme: "dark",
      callback: (token: string) => handleToken(token),
      "expired-callback": () => handleToken(null),
      "error-callback": () => handleToken(null),
    });
    return () => window.turnstile?.remove(widgetId);
  }, [ready, resetKey]);

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={() => setReady(true)}
      />
      <div ref={ref} />
    </>
  );
}
