# Acim Damero — Portfolio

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

Öffnen Sie [http://localhost:3000](http://localhost:3000) — Weiterleitung zu `/de` oder `/en`.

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

## Dokumentierte Projekte

1. **AusbildungHunter Intelligence** — Deutscher Ausbildungs-Scraper
2. **Berichtsheft-Sync** — Telegram + Playwright-Automatisierung für Azubi-Berichtshefte
3. **Hochzeitseinladung Erzal & Dhea** — Three.js digitale Hochzeitseinladung
4. **Wein-Präsentation HFU1** — Interaktive Wein-Bildungs-App
5. **Redditly** — Anpassbarer Reddit-Client (Fork)
6. **Schulaufgabe Gastraum** — Berufsschul-HTML-Projekt
