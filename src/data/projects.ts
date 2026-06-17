export type LocalizedText = {
  en: string;
  id: string;
  de: string;
};

export type Project = {
  slug: string;
  title: LocalizedText;
  shortDescription: LocalizedText;
  description: LocalizedText;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  previewUrl?: string;
  featured: boolean;
  year: number;
  category: LocalizedText;
  highlights: LocalizedText[];
};

export const GITHUB_USERNAME = "Acimdamero";
export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
export const CONTACT_EMAIL = "acim.agwen@gmail.com";

export const projects: Project[] = [
  {
    slug: "ausbildung-scraper",
    title: {
      en: "AusbildungHunter Intelligence",
      id: "AusbildungHunter Intelligence",
      de: "AusbildungHunter Intelligence",
    },
    shortDescription: {
      en: "Multi-portal apprenticeship discovery, deduplication & Bewerbung generation for FI-AE in Germany.",
      id: "Penemuan lowongan Ausbildung multi-portal, deduplikasi & pembuatan Bewerbung untuk FI-AE di Jerman.",
      de: "Multi-Portal-Ausbildungssuche, Deduplizierung & Bewerbungsgenerierung für FI-AE in Deutschland.",
    },
    description: {
      en: "A Python intelligence platform that scrapes 15+ German job portals for Fachinformatiker/in Anwendungsentwicklung (FI-AE) apprenticeships. It deduplicates listings across sources, tracks 6,850+ unique positions from 3,895+ companies, and generates personalized Bewerbung drafts. Includes a GitHub Pages dashboard for browsing results.",
      id: "Platform intelijen Python yang mengambil data dari 15+ portal kerja Jerman untuk Ausbildung Fachinformatiker/in Anwendungsentwicklung (FI-AE). Mendeduplikasi lowongan, melacak 6.850+ posisi unik dari 3.895+ perusahaan, dan menghasilkan draft Bewerbung personal. Dilengkapi dashboard GitHub Pages.",
      de: "Eine Python-Intelligence-Plattform, die 15+ deutsche Jobportale nach Ausbildungsplätzen für Fachinformatiker/in Anwendungsentwicklung (FI-AE) durchsucht. Dedupliziert Angebote, verfolgt 6.850+ einzigartige Stellen von 3.895+ Unternehmen und erstellt personalisierte Bewerbungsentwürfe. Mit GitHub-Pages-Dashboard.",
    },
    techStack: ["Python", "Playwright", "requests", "PyYAML", "GitHub Pages", "GitHub Actions"],
    githubUrl: "https://github.com/Acimdamero/ausbildung-scraper",
    liveUrl: "https://acimdamero.github.io/ausbildung-scraper/",
    previewUrl: "https://acimdamero.github.io/ausbildung-scraper/",
    featured: true,
    year: 2026,
    category: {
      en: "Data & Automation",
      id: "Data & Otomasi",
      de: "Daten & Automatisierung",
    },
    highlights: [
      {
        en: "6,850+ deduplicated apprenticeship listings",
        id: "6.850+ lowongan Ausbildung terdeduplikasi",
        de: "6.850+ deduplizierte Ausbildungsangebote",
      },
      {
        en: "15+ job portal sources integrated",
        id: "15+ sumber portal kerja terintegrasi",
        de: "15+ Jobportale integriert",
      },
      {
        en: "Automated Bewerbung draft generation",
        id: "Pembuatan draft Bewerbung otomatis",
        de: "Automatische Bewerbungsentwürfe",
      },
    ],
  },
  {
    slug: "berichtsheft-sync",
    title: {
      en: "Berichtsheft-Sync",
      id: "Berichtsheft-Sync",
      de: "Berichtsheft-Sync",
    },
    shortDescription: {
      en: "Semi-automated Berichtsheft (BLok) workflow for Hotelfachmann Azubi via Telegram & Playwright.",
      id: "Alur kerja Berichtsheft (BLok) semi-otomatis untuk Azubi Hotelfachmann via Telegram & Playwright.",
      de: "Semi-automatischer Berichtsheft-Workflow (BLok) für Hotelfachmann-Azubis via Telegram & Playwright.",
    },
    description: {
      en: "A semi-automated system for German apprenticeship logbooks (Berichtsheft) on BLok. Azubi log daily activities via Telegram on their phone; a Mac orchestrator translates Indonesian notes to German (Gemini Vision), compiles weekly drafts, and a Playwright worker fills BLok forms. Review and approve in ~5 minutes with /ok.",
      id: "Sistem semi-otomatis untuk Berichtsheft Azubi Jerman di BLok. Catatan harian lewat Telegram di HP; orkestrator Mac menerjemahkan catatan Indonesia→Jerman (Gemini Vision), menyusun draft mingguan, dan worker Playwright mengisi form BLok. Cek dan setujui dalam ~5 menit dengan /ok.",
      de: "Ein semi-automatisches System für deutsche Ausbildungs-Berichtshefte auf BLok. Azubis protokollieren Tagesaktivitäten per Telegram; ein Mac-Orchestrator übersetzt indonesische Notizen ins Deutsche (Gemini Vision), erstellt Wochenentwürfe, und ein Playwright-Worker füllt BLok-Formulare aus. Prüfung und Freigabe in ~5 Minuten mit /ok.",
    },
    techStack: ["Python", "Telegram Bot API", "Playwright", "Gemini Vision", "macOS Keychain"],
    githubUrl: "https://github.com/Acimdamero/berichtsheft-sync",
    featured: true,
    year: 2026,
    category: {
      en: "Automation & DevOps",
      id: "Otomasi & DevOps",
      de: "Automatisierung & DevOps",
    },
    highlights: [
      {
        en: "Telegram bot with /log, /ok, /audit commands",
        id: "Bot Telegram dengan perintah /log, /ok, /audit",
        de: "Telegram-Bot mit /log, /ok, /audit-Befehlen",
      },
      {
        en: "Gemini Vision for schedule & photo OCR",
        id: "Gemini Vision untuk jadwal & OCR foto",
        de: "Gemini Vision für Stundenplan & Foto-OCR",
      },
      {
        en: "Secure BLok credentials via macOS Keychain",
        id: "Kredensial BLok aman via macOS Keychain",
        de: "Sichere BLok-Zugangsdaten via macOS Keychain",
      },
    ],
  },
  {
    slug: "erzal-dhea-wedding",
    title: {
      en: "Erzal & Dhea Wedding Invitation",
      id: "Undangan Pernikahan Erzal & Dhea",
      de: "Hochzeitseinladung Erzal & Dhea",
    },
    shortDescription: {
      en: "Digital wedding invitation with Three.js 3D scenes, Islamic & Sundanese motifs, and Supabase RSVP.",
      id: "Undangan pernikahan digital dengan adegan 3D Three.js, motif Islam & Sunda, dan RSVP Supabase.",
      de: "Digitale Hochzeitseinladung mit Three.js-3D-Szenen, islamischen & sundanischen Motiven und Supabase-RSVP.",
    },
    description: {
      en: "A complete deployable digital wedding invitation featuring Three.js 3D ornamental scenes, glassmorphism UI, beat-synced animations, and bilingual Indonesian/English content. Includes Makkah Islamic and Sundanese cultural design elements, countdown timer, love story timeline, and Supabase-backed RSVP form in production.",
      id: "Undangan pernikahan digital lengkap dengan adegan ornamen 3D Three.js, UI glassmorphism, animasi sinkron musik, dan konten dwibahasa Indonesia/Inggris. Termasuk elemen desain budaya Islam Makkah dan Sunda, hitung mundur, timeline kisah cinta, dan formulir RSVP berbasis Supabase.",
      de: "Eine vollständige digitale Hochzeitseinladung mit Three.js-3D-Ornamenten, Glassmorphism-UI, musiksynchronen Animationen und zweisprachigem indonesischem/englischem Inhalt. Mit islamischen Makkah- und sundanischen Designelementen, Countdown, Liebesgeschichte-Timeline und Supabase-RSVP-Formular.",
    },
    techStack: ["HTML", "CSS", "JavaScript", "Three.js", "Supabase"],
    githubUrl: "https://github.com/Acimdamero/erzal-dhea-wedding",
    liveUrl: "https://acimdamero.github.io/erzal-dhea-wedding/",
    previewUrl: "https://acimdamero.github.io/erzal-dhea-wedding/",
    featured: true,
    year: 2026,
    category: {
      en: "Web Design",
      id: "Desain Web",
      de: "Webdesign",
    },
    highlights: [
      {
        en: "3D opening scene: Makkah Islamic + Sundanese transition",
        id: "Adegan pembuka 3D: transisi Islam Makkah + Sunda",
        de: "3D-Eröffnungsszene: Islamische Makkah- + Sunda-Übergang",
      },
      {
        en: "Beat-synced background music animations",
        id: "Animasi musik latar sinkron beat",
        de: "Musiksynchrone Hintergrundanimationen",
      },
      {
        en: "Production RSVP with Supabase backend",
        id: "RSVP produksi dengan backend Supabase",
        de: "Produktions-RSVP mit Supabase-Backend",
      },
    ],
  },
  {
    slug: "wein-praesentation-hfu1",
    title: {
      en: "Wine Presentation HFU1",
      id: "Presentasi Anggur HFU1",
      de: "Wein-Präsentation HFU1",
    },
    shortDescription: {
      en: "Interactive 40-minute wine presentation for HFU1 partner project (Acim & Erzal).",
      id: "Presentasi anggur interaktif 40 menit untuk proyek partner HFU1 (Acim & Erzal).",
      de: "Interaktive 40-Minuten-Weinpräsentation für HFU1-Partnerarbeit (Acim & Erzal).",
    },
    description: {
      en: "An interactive educational wine presentation covering countries, German wine regions, grape varieties, ingredients, and Oechsle measurement. Built as a static multi-tab web app with 7 sections, deployed on GitHub Pages for public learning access.",
      id: "Presentasi anggur edukatif interaktif mencakup negara, wilayah anggur Jerman, varietas anggur, bahan, dan pengukuran Oechsle. Dibangun sebagai web app multi-tab statis dengan 7 bagian, di-deploy di GitHub Pages.",
      de: "Eine interaktive Wein-Bildungspräsentation zu Ländern, deutschen Weinregionen, Rebsorten, Inhaltsstoffen und Oechsle-Messung. Als statische Multi-Tab-Web-App mit 7 Bereichen auf GitHub Pages bereitgestellt.",
    },
    techStack: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/Acimdamero/wein-praesentation-hfu1",
    liveUrl: "https://acimdamero.github.io/wein-praesentation-hfu1/",
    previewUrl: "https://acimdamero.github.io/wein-praesentation-hfu1/",
    featured: true,
    year: 2026,
    category: {
      en: "Education",
      id: "Pendidikan",
      de: "Bildung",
    },
    highlights: [
      {
        en: "7 interactive tabs: regions, grapes, Oechsle & more",
        id: "7 tab interaktif: wilayah, anggur, Oechsle & lainnya",
        de: "7 interaktive Tabs: Regionen, Rebsorten, Oechsle & mehr",
      },
      {
        en: "Partner project for hotel management training",
        id: "Proyek partner untuk pelatihan manajemen hotel",
        de: "Partnerprojekt für Hotelfach-Ausbildung",
      },
      {
        en: "Public GitHub Pages deployment",
        id: "Deploy publik di GitHub Pages",
        de: "Öffentliche GitHub-Pages-Bereitstellung",
      },
    ],
  },
  {
    slug: "redditly",
    title: {
      en: "Redditly",
      id: "Redditly",
      de: "Redditly",
    },
    shortDescription: {
      en: "Customizable Reddit client with subreddit lanes — fork customized and deployed.",
      id: "Klien Reddit dengan jalur subreddit yang dapat disesuaikan — fork yang dikustomisasi dan di-deploy.",
      de: "Anpassbarer Reddit-Client mit Subreddit-Spuren — Fork angepasst und deployed.",
    },
    description: {
      en: "A fork of an open-source Reddit client featuring customizable subreddit lanes for organized browsing. Built with TypeScript and deployed on Vercel with a live production URL.",
      id: "Fork dari klien Reddit open-source dengan jalur subreddit yang dapat disesuaikan untuk browsing terorganisir. Dibangun dengan TypeScript dan di-deploy di Vercel.",
      de: "Ein Fork eines Open-Source-Reddit-Clients mit anpassbaren Subreddit-Spuren für organisiertes Browsen. Mit TypeScript gebaut und auf Vercel deployed.",
    },
    techStack: ["TypeScript", "React", "Next.js", "Vercel"],
    githubUrl: "https://github.com/Acimdamero/redditly",
    liveUrl: "https://redditly.vercel.app",
    previewUrl: "https://redditly.vercel.app",
    featured: false,
    year: 2025,
    category: {
      en: "Web App",
      id: "Aplikasi Web",
      de: "Web-App",
    },
    highlights: [
      {
        en: "Customizable subreddit lane layout",
        id: "Tata letak jalur subreddit yang dapat disesuaikan",
        de: "Anpassbares Subreddit-Spuren-Layout",
      },
      {
        en: "Live deployment on Vercel",
        id: "Deploy langsung di Vercel",
        de: "Live-Deployment auf Vercel",
      },
    ],
  },
  {
    slug: "schulaufgabe-gastraum",
    title: {
      en: "Gastraum School Assignment",
      id: "Tugas Sekolah Gastraum",
      de: "Schulaufgabe Gastraum",
    },
    shortDescription: {
      en: "HTML school project for gastronomy/hospitality (Gastraum) coursework.",
      id: "Proyek sekolah HTML untuk mata pelajaran gastronomi/perhotelan (Gastraum).",
      de: "HTML-Schulprojekt für Gastronomie-/Hotelfach-Kursarbeit (Gastraum).",
    },
    description: {
      en: "A school assignment website for Gastraum (gastronomy/hospitality) coursework, demonstrating foundational HTML/CSS web development skills in a vocational training context.",
      id: "Website tugas sekolah untuk mata pelajaran Gastraum (gastronomi/perhotelan), menunjukkan keterampilan dasar pengembangan web HTML/CSS dalam konteks pelatihan kejuruan.",
      de: "Eine Schulaufgaben-Website für Gastraum (Gastronomie/Hotelfach), die grundlegende HTML/CSS-Webentwicklungsfähigkeiten im Berufsausbildungskontext demonstriert.",
    },
    techStack: ["HTML", "CSS"],
    githubUrl: "https://github.com/Acimdamero/schulaufgabe-gastraum",
    featured: false,
    year: 2025,
    category: {
      en: "Education",
      id: "Pendidikan",
      de: "Bildung",
    },
    highlights: [
      {
        en: "Vocational training school project",
        id: "Proyek sekolah pelatihan kejuruan",
        de: "Berufsschul-Projekt",
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getLocalized<T extends LocalizedText>(
  text: T,
  locale: keyof LocalizedText,
): string {
  return text[locale] ?? text.en;
}
