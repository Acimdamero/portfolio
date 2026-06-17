# AcimDamero Portofolio

Professional multilingual portfolio website showcasing real software projects.

| Language | README |
|----------|--------|
| English | This file |
| Bahasa Indonesia | [README.id.md](README.id.md) |
| Deutsch | [README.de.md](README.de.md) |

## Features

- **Multilingual** — English, Indonesian (Bahasa), and German via [next-intl](https://next-intl.dev)
- **Project showcase** — 6 documented projects with descriptions in all 3 languages
- **Live previews** — Embedded iframe previews for deployed projects
- **GitHub integration** — Links to [@Acimdamero](https://github.com/Acimdamero) repositories
- **Dark / light mode** — Theme toggle with system preference fallback
- **Responsive** — Mobile-first design with Tailwind CSS

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS 4
- next-intl
- lucide-react

## Getting Started

```bash
cd ~/portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll be redirected to `/de` (default locale).

### Available locales

- `/en` — English
- `/id` — Bahasa Indonesia
- `/de` — Deutsch

## Project Structure

```
src/
  app/[locale]/          # Localized routes
  components/            # UI components
  data/projects.ts       # Project data (edit here to add projects)
  i18n/                  # next-intl routing config
messages/                # UI translations (en, id, de)
```

## Adding a Project

Edit `src/data/projects.ts` and add a new entry with `title`, `description`, and `highlights` in all three languages (`en`, `id`, `de`).

## Build & Deploy

```bash
npm run build
npm start
```

Deploy to [Vercel](https://vercel.com) for zero-config hosting.

### Vercel project

- **Project name (slug):** `acimdamero-portofolio` — matches `package.json` `name`
- **Production URL:** [https://portfolio-bay-one-55.vercel.app](https://portfolio-bay-one-55.vercel.app)
- **Default locale:** `/` redirects to `/de`

The `*.vercel.app` subdomain slug is assigned at first deploy and **does not change** when you rename the project in the Vercel dashboard or CLI. To use a branded URL (e.g. `acimdamero.dev`), add a [custom domain](https://vercel.com/docs/projects/domains) in project settings.

## Documented Projects

1. **AusbildungHunter Intelligence** — German apprenticeship scraper
2. **Berichtsheft-Sync** — Telegram + Playwright automation for Azubi logbooks
3. **Erzal & Dhea Wedding Invitation** — Three.js digital wedding invite
4. **Wine Presentation HFU1** — Interactive wine education app
5. **Redditly** — Customizable Reddit client (fork)
6. **Gastraum School Assignment** — Vocational school HTML project

## License

Private portfolio — all project source code remains in their respective repositories.
