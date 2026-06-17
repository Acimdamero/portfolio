# AcimDamero Portofolio

Website portofolio profesional multibahasa yang menampilkan proyek software nyata.

| Bahasa | README |
|--------|--------|
| Inggris | [README.md](README.md) |
| Bahasa Indonesia | File ini |
| Jerman | [README.de.md](README.de.md) |

## Fitur

- **Multibahasa** — Inggris, Indonesia, dan Jerman via [next-intl](https://next-intl.dev)
- **Showcase proyek** — 6 proyek terdokumentasi dengan deskripsi dalam 3 bahasa
- **Pratinjau langsung** — Embed iframe untuk proyek yang sudah di-deploy
- **Integrasi GitHub** — Tautan ke repositori [@Acimdamero](https://github.com/Acimdamero)
- **Mode gelap / terang** — Toggle tema dengan fallback preferensi sistem
- **Responsif** — Desain mobile-first dengan Tailwind CSS

## Memulai

```bash
cd ~/portfolio
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) — akan diarahkan ke `/de` (bahasa default).

### Locale tersedia

- `/en` — English
- `/id` — Bahasa Indonesia
- `/de` — Deutsch

## Menambah Proyek

Edit `src/data/projects.ts` dan tambahkan entri baru dengan `title`, `description`, dan `highlights` dalam ketiga bahasa.

## Build & Deploy

```bash
npm run build
npm start
```

Deploy ke [Vercel](https://vercel.com) untuk hosting tanpa konfigurasi.

### Proyek Vercel

- **Nama proyek (slug):** `acimdamero-portofolio`
- **URL produksi:** [https://portfolio-bay-one-55.vercel.app](https://portfolio-bay-one-55.vercel.app)
- **Locale default:** `/` mengarahkan ke `/de`

Subdomain `*.vercel.app` ditetapkan saat deploy pertama dan **tidak berubah** saat proyek diganti nama. Untuk URL bermerek (mis. `acimdamero.dev`), tambahkan [custom domain](https://vercel.com/docs/projects/domains) di pengaturan proyek.

## Proyek Terdokumentasi

1. **AusbildungHunter Intelligence** — Scraper lowongan Ausbildung Jerman
2. **Berichtsheft-Sync** — Otomasi Telegram + Playwright untuk Berichtsheft Azubi
3. **Undangan Pernikahan Erzal & Dhea** — Undangan digital Three.js
4. **Presentasi Anggur HFU1** — Aplikasi edukasi anggur interaktif
5. **Redditly** — Klien Reddit yang dapat disesuaikan (fork)
6. **Tugas Sekolah Gastraum** — Proyek HTML sekolah kejuruan
