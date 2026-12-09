# SamyLeeDev — portfolio

Site personnel de Samy-Lee Levy, développeur fullstack : présentation, convictions, compétences, projets et formulaire de contact, sur un décor 3D en particules (océan → houle → vague → baie de Saint-Jean-de-Luz).

## Stack

- [Next.js](https://nextjs.org) 16 (Pages Router), React 19, TypeScript strict
- Tailwind CSS 3, polices auto-hébergées via `next/font`
- [three.js](https://threejs.org) pour le décor (`components/Scene/`)
- react-hook-form + yup (schéma partagé navigateur / serveur : `lib/contactSchema.ts`)
- Formulaire : route `pages/api/contact.ts` (pot de miel, Cloudflare Turnstile, limite de 5 envois par heure et par IP, envoi via l'API REST d'EmailJS côté serveur)
- Vitest pour les tests du formulaire

## Démarrer

```bash
npm install
cp .env.example .env.local   # puis remplir les clés (voir ci-dessous)
npm run dev                  # http://localhost:3000
npm test                     # tests du schéma et de la route /api/contact
npm run build && npm start   # version de production
```

Le build de production passe par webpack (`next build --webpack`) : il n'injecte aucun script inline, ce qui permet une Content-Security-Policy stricte (voir `next.config.ts`).

## Variables d'environnement

| Variable | Rôle |
| --- | --- |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | clé de site Turnstile (publique) |
| `TURNSTILE_SECRET_KEY` | clé secrète Turnstile (serveur) |
| `EMAILJS_SERVICE_ID` | service EmailJS |
| `EMAILJS_TEMPLATE_ID` | modèle EmailJS |
| `EMAILJS_PUBLIC_KEY` | clé publique EmailJS |
| `EMAILJS_PRIVATE_KEY` | clé privée EmailJS (serveur uniquement) |

En développement, Cloudflare fournit des clés de test Turnstile toujours valides : site `1x00000000000000000000AA`, secrète `1x0000000000000000000000000000000AA`.

## Réglages EmailJS

Dans le tableau de bord EmailJS :

1. **Account → Security** : autoriser l'API pour les applications hors navigateur, exiger la clé privée, fixer une limite d'envois.
2. **Modèle** : utiliser `{{name}}`, `{{email}}`, `{{message}}` et `{{subject}}`, avec « Reply-To » réglé sur `{{reply_to}}` pour répondre directement à l'expéditeur.
