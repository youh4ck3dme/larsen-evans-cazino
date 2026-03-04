# Astro Starter Kit: Basics

```sh
npm create astro@latest -- --template basics
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## Nasadenie

- **Build:** `npm run build` – výstup je v `dist/` (statické súbory).
- **Premenné prostredia (produkcia):** Voliteľne nastavte `PUBLIC_BETLABEL_REFERRAL_URL` (ak chcete prepísať fallback z `src/config/affiliate.ts`). Pozri `.env.example`.
- **Vercel:** Pripojte repozitár, build command `npm run build`, output directory `dist`. V Project → Settings → Environment Variables nastavte premenné pre Production. Vlastná doména v Settings → Domains.

## PWA

Do `public/` pridajte `pwa-192x192.png` a `pwa-512x512.png` (odporúčané minimálne 192×192 a 512×512 px). Ak súbory chýbajú, PWA môže hlásiť chyby v konzole.

## Bannery (BetLabel)

Priečinok `public/banners/` a placeholder obrázky (`betlabel-300x250.png`, `betlabel-728x90.png`, `betlabel-160x600.png`) sa vytvoria automaticky pri `npm install` alebo `npm run build` (skript `scripts/ensure-banners.mjs`). Skutočné bannery môžete nahradiť tým istým názvom súborov.

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
