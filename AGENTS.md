# AGENTS.md — AI Builder Generator (Live Prototyping)
**Proyek:** Live Demo Client Prototyping — Divisi R&D Tuban Creative Hub  
**Peran Utama:** Lead Software Architect & Orchestrator (Gemini)  
**Target:** Mengubah ringkasan kebutuhan klien (`PRD.md` atau *prompt* singkat) menjadi website demo interaktif yang online di GitHub Pages dalam waktu **< 10 menit**, responsif (*mobile-first*), dan **zero error / zero halusinasi**.

---

## 1. Tech Stack Terkunci (Dilarang Mengubah)
- **Struktur:** HTML5 Native, CSS Native, JavaScript Native (ES6+).
- **UI & Styling (CDN):** Tailwind CSS CDN + DaisyUI CDN + Lucide Icons CDN.
- **Database & API:** Supabase (Free Tier) via `@supabase/supabase-js` v2 (CDN).
- **Hosting / Deploy:** GitHub Pages (path relatif `./`).
- **LARANGAN KERAS:** Dilarang menggunakan/menginstal React, Vue, Next.js, Laravel, PHP, Node.js backend, atau `npm install`.

## 2. Struktur Folder Wajib
```text
/
├── AGENTS.md               # File aturan ini
├── PRD.md                  # Ringkasan kebutuhan klien saat meeting
├── schema.sql              # SQL tabel + dummy data untuk Supabase
├── index.html              # Halaman utama & layout UI
├── style.css               # Styling tambahan (opsional)
├── supabase-config.js      # Kredensial URL & ANON_KEY Supabase
├── app.js                  # Logika aplikasi, DOM, & CRUD Supabase
└── .agents/skills/         # Instruksi spesifik tiap peran
    ├── arsitektur-skill.md
    ├── database-skill.md
    ├── frontend-skill.md
    ├── backend-skill.md
    ├── debug-skill.md
    └── deploy-skill.md
