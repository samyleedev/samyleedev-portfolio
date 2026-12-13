import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Seules ressources tierces autorisées : la vérification anti-robot Cloudflare Turnstile.
// Le build passe par webpack (voir package.json) : contrairement à Turbopack, il n'injecte aucun
// script inline, ce qui permet une politique stricte sans nonce.
const csp = [
  "default-src 'self'",
  // en dev seulement : le rechargement à chaud a besoin d'eval et d'un script inline
  `script-src 'self' https://challenges.cloudflare.com${isDev ? " 'unsafe-eval' 'unsafe-inline'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-src https://challenges.cloudflare.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // une adresse par langue : / (français), /en, /es ; pas de redirection selon le navigateur
  i18n: { locales: ["fr", "en", "es"], defaultLocale: "fr", localeDetection: false },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
