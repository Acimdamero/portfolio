# AcimDamero Portofolio

Professionelle mehrsprachige Portfolio-Website mit echten Softwareprojekten.

| Sprache | README |
|---------|--------|
| Englisch | [README.md](README.md) |
| Indonesisch | [README.id.md](README.id.md) |
| Deutsch | Diese Datei |

## Funktionen

- **Mehrsprachig** — Englisch, Indonesisch und Deutsch via [next-intl](https://next-intl.dev)
- **Projekt-Showcase** — 6 dokumentierte Projekte mit Beschreibungen in allen 3 Sprachen
- **Live-Vorschau** — Eingebettete iframe-Vorschauen für deployed Projekte
- **GitHub-Integration** — Links zu [@Acimdamero](https://github.com/Acimdamero) Repositories
- **Dunkel / Hell Modus** — Theme-Umschalter mit System-Präferenz-Fallback
- **Responsiv** — Mobile-First-Design mit Tailwind CSS

## Erste Schritte

```bash
cd ~/portfolio
npm install
npm run dev
```

Öffnen Sie [http://localhost:3000](http://localhost:3000) — Weiterleitung zu `/de` (Standard).

### Verfügbare Locales

- `/en` — English
- `/id` — Bahasa Indonesia
- `/de` — Deutsch

## Projekt hinzufügen

Bearbeiten Sie `src/data/projects.ts` und fügen Sie einen neuen Eintrag mit `title`, `description` und `highlights` in allen drei Sprachen hinzu.

## Build & Deploy

```bash
npm run build
npm start
```

Deploy auf [Vercel](https://vercel.com) für Zero-Config-Hosting.

### Vercel-Projekt

- **Projektname (Slug):** `acimdamero-portofolio`
- **Produktions-URL:** [https://portfolio-bay-one-55.vercel.app](https://portfolio-bay-one-55.vercel.app)
- **Standardsprache:** `/` leitet zu `/de` weiter

Die `*.vercel.app`-Subdomain wird beim ersten Deploy vergeben und **ändert sich nicht**, wenn das Projekt umbenannt wird. Für eine eigene Domain (z. B. `acimdamero.dev`) eine [Custom Domain](https://vercel.com/docs/projects/domains) in den Projekteinstellungen hinzufügen.

## Dokumentierte Projekte

1. **AusbildungHunter Intelligence** — Deutscher Ausbildungs-Scraper
2. **Berichtsheft-Sync** — Telegram + Playwright-Automatisierung für Azubi-Berichtshefte
3. **Hochzeitseinladung Erzal & Dhea** — Three.js digitale Hochzeitseinladung
4. **Wein-Präsentation HFU1** — Interaktive Wein-Bildungs-App
5. **Redditly** — Anpassbarer Reddit-Client (Fork)
6. **Schulaufgabe Gastraum** — Berufsschul-HTML-Projekt
