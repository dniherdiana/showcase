# 🛠️ UTIL 05: EXECUTIVE CLIENT PRD & SCOPE BRIEF GENERATOR (V4.0 — GROWTH PARTNER)

**Calibrated Model (`gemini-cli`):** `Gemini 4 Hydrogen (high)` *(per `GEMINI.md` Stage 2.5)*
**Lifecycle Position:** Opsional — dijalankan **SETELAH Stage 2 (`DESIGN.md` terkunci)** dan **SEBELUM Stage 3 (mulai ngoding)** untuk persetujuan tertulis klien (sangat disarankan untuk Tier 2 Bisnis, Tier 3 Brand Storytelling, UMKM T3 Admin Panel, & Custom Scope).

---

## 1. Sumber Kebenaran Wajib
Baca file berikut sebelum menulis:
1. File intake klien aktif di `.prompts/01-intake/`
2. `.byddlk/stage0_intelligence.md`
3. `.byddlk/stage1a_architecture.md`
4. `.byddlk/stage1b_copywriting.md`
5. `DESIGN.md` & `.byddlk/stage2_output.md`

---

## 2. Aturan Bahasa, Keterbacaan & Zero Jargon
- **Bahasa Pemilik Bisnis (ID atau EN sesuai klien):** Patuhi skill `copywriting-id` / `copywriting-en` dan `GEMINI.md` §5.
- **LARANGAN KERAS (ZERO LEAK):** Dilarang menyebut *AI, LLM, prompt, Taste Preset, Astro, Svelte, Tailwind, Lenis, GSAP, OKLCH, DOM, JSON-LD, Island, Stage 1/2/3,* atau istilah kaku seperti *"Sole Sign-Off Sovereign"*. Terjemahkan setiap keputusan teknis menjadi **manfaat nyata bagi pelanggan klien** (misal: halaman cepat dibuka di sinyal HP, tampilan link rapi saat dibagikan ke WhatsApp, navigasi ibu jari di layar HP, aman tanpa plugin rentan, kepemilikan 100% penuh).
- **Format *3-Minute Executive Read* (Anti Tembok Teks):**
  - Paragraf maksimal 2 sampai 3 kalimat.
  - Utamakan kotak ringkasan, tabel dua/tiga kolom yang bersih, dan poin konkret.
  - Nol em-dash/en-dash, nol kata slop (*solusi, terdepan, inovatif, komprehensif, seamless, transformative, bespoke*), nol klaim mengada-ada.

---

## 3. Output Ganda & Auto-Guard `.gitignore` (ZERO HOSTING)
- **Auto-Guard `.gitignore`:** Sebelum menulis file, cek `.gitignore` di root proyek. Jika `_prd/` belum tercantum, tambahkan baris `_prd/` secara otomatis agar dokumen internal tidak ikut ter-deploy ke website live.
- Hasilkan **2 file** di folder `_prd/`:
  1. **`_prd/PROJECT_PRD_[NamaKlien].md`** — Versi teks bersih siap tempel ke Client Portal, Notion, atau ringkasan WhatsApp/Email.
  2. **`_prd/PROJECT_PRD_[NamaKlien].html`** — 1 file HTML mandiri siap cetak PDF lokal (`Ctrl+P` -> Save as PDF):
     - CSS 100% inline dengan `@page { size: A4; margin: 16mm; }` dan `@media print { * { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }`.
     - Tarik **palet warna brand & pasangan Google Fonts resmi klien dari `DESIGN.md`** agar PDF langsung terasa selaras dengan identitas usaha klien.
     - Tampilkan **kotak sampel warna (*color swatch*)** di sebelah kode HEX pada bagian Arah Visual.
     - Gunakan `break-inside: avoid;` pada setiap kartu, tabel, dan blok tanda tangan agar tidak terpotong di pergantian halaman. Target panjang **3 hingga 4 halaman A4** yang lega dan nyaman dibaca.

---

## 4. Struktur Wajib PRD (6 Bagian Jelas & Menarik)

1. **Ringkasan 30 Detik (Kotak Eksekutif Halaman 1)**
   - Nama Usaha, Paket yang Dipilih (`UMKM T1/T2/T3 | Landing Page | Website Bisnis & Branding | Website Brand Storytelling | Custom Scope`), Estimasi Waktu Pengerjaan, Target Tanggal Tayang, 1 Kontak Utama Peninjau, dan Skema Pembayaran (DP 50% -> Cek di HP + 2x Revisi -> Pelunasan 50%).

2. **Tujuan Bisnis & Alur Pengalaman Calon Pembeli (*Customer Journey Snapshot*)**
   - 3 sampai 4 langkah ringkas yang menggambarkan apa yang dilihat dan dirasakan *calon pembeli klien* mulai dari membuka website, menemukan jawaban atas keraguannya lewat *Operational Proof*, hingga menghubungi via WhatsApp / Email.

3. **Peta Halaman & Cakupan Pekerjaan (Tabel Ringkas)**
   - **Tabel Daftar Halaman:** Nama Halaman | Pertanyaan Pembeli yang Dijawab | Aksi Utama (CTA) *(plus catatan pengalihan tautan lama / 301 jika migrasi dari website lama)*.
   - *(Jika ada fitur interaktif di Tier 2/3, LP +2 Add-on, atau UMKM T2–T3)*: 1 kotak khusus menjelaskan cara kerja **fitur interaktif bawaan/tambahan** (maks 4 komponen: kalkulator / filter / perbandingan visual) atau **alur update Google Sheets / Panel Admin** dalam bahasa sederhana tanpa jargon teknis.
   - **Tabel Kejelasan Cakupan:** Kolom *Termasuk dalam Paket* (termasuk domain `.com` tahun pertama, preview link WhatsApp/sosmed, 2 putaran review di HP, garansi teknis 30 hari, 100% kepemilikan source code) vs *Di Luar Cakupan Paket* (agar tidak ada salah paham di tengah jalan).

4. **Arah Komunikasi & Identitas Visual**
   - Karakter suara brand (bagaimana website menyapa dan meyakinkan pelanggan secara tenang tanpa berlebihan).
   - **Sampel Warna & Tipografi:** Tabel peran warna + *color swatch* (di HTML) + pasangan font judul & isi, plus gambaran singkat kenyamanan tampilan di HP dan komputer.

5. **Kecepatan, Keamanan & Kepemilikan Penuh**
   - Penjelasan singkat kenapa website statis di jaringan edge cepat dibuka di HP, stabil tanpa beban plugin/database rentan, tanpa tagihan server bulanan wajib untuk trafik bisnis normal, dan 100% source code + domain tetap milik klien sepenuhnya.

6. **Tahapan Kerja & Konfirmasi Persetujuan (*Sign-Off*)**
   - Garis waktu 5 tahap (Sepakati Cakupan -> DP 50% & Kirim Materi -> Pengerjaan -> Uji di HP & 2 Putaran Revisi -> Pelunasan 50%, Tayang & Serah Terima).
   - Blok konfirmasi persetujuan singkat (Nama, Tanggal, Persetujuan Lanjut ke Tahap Pengerjaan) yang hangat dan tanpa tekanan.

---

## 5. Prompt Eksekusi Siap Pakai (`gemini-cli`)
```text
Read `.prompts/05-utilities/05_UTIL_PRD_GENERATOR.md`, active Intake in `.prompts/01-intake/`, `.byddlk/stage0_intelligence.md`, `.byddlk/stage1a_architecture.md`, `.byddlk/stage1b_copywriting.md`, `DESIGN.md`, and `.byddlk/stage2_output.md`.

Generate a clear, scannable, non-technical Executive Client PRD (3-minute read, zero AI/developer jargon, Customer-is-Hero framing) in the client's primary language:
1. Ensure `_prd/` is listed in `.gitignore`.
2. Save `_prd/PROJECT_PRD_[ClientName].md` (Client Portal / Notion summary).
3. Save `_prd/PROJECT_PRD_[ClientName].html` (print-ready A4 PDF using the client's exact `DESIGN.md` colors, color swatches, and Google Fonts).
```
