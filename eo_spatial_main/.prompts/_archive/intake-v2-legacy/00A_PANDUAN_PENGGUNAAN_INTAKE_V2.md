# PANDUAN OPERASIONAL: SUITE INTAKE KLIEN V2.0 (STUDIO AWWWARDS GRADE)
*SOP Agensi untuk Klasifikasi Klien, Naskah Wawancara Discovery, dan Pertahanan Terhadap Scope Creep*

---

## 1. STRUKTUR EKOSISTEM INTAKE V2.0

Intake Suite V2.0 mengadopsi standar agensi global (seperti MadeByShape, Locomotive, dan BASIC/DEPT) yang mengintegrasikan kualifikasi bisnis, audit forensik situs lama, kesiapan materi, dan dinamika interaksi ke dalam 3 instrumen presisi:

```mermaid
graph TD
    Client[Calon Klien Masuk] --> Triage{Klasifikasi Kebutuhan & Skala Website}
    Triage -->|LP / Katalog UMKM · Rp1,5jt–3,9jt / $399| R[01_RAPID_V2: Intake Cepat & Fokus]
    Triage -->|Website Bisnis / Interaktif B2B · Rp2,9jt–3,9jt / $699–$899+| B[02_ELITE_B2B_V2: Kejelasan Bisnis & Konversi]
    Triage -->|Brand / Studio / Hospitality / Custom Storytelling| C[03_ELITE_B2C_V2: Narasi, Standar & Pengalaman Brand]
    R --> D[Discovery & Arsitektur Berpusat pada Konsumen]
    B --> D
    C --> D
```

| File Intake V2.0 | Target Klien (Selaras `pricing.astro`) | Fokus Pertanyaan & Penggalian Bahan |
| :--- | :--- | :--- |
| **`01A_ID_V2` & `01B_EN_V2` (Intake Cepat · 11 Pertanyaan)** | Landing Page (`$399` / `Rp1,5jt`) & Katalog UMKM (`Rp1,5jt–3,9jt`) | **Cepat & langsung pakai:** kebutuhan utama pembeli, cara pesan (WA/Email), kesiapan foto/teks, dan referensi visual tanpa membebani klien. |
| **`02A_ID_V2` & `02B_EN_V2` (Bisnis & B2B · 19 Pertanyaan)** | Website Bisnis (`$699`/`Rp2,9jt`), Website Interaktif (`$899`/`Rp3,9jt`), & Custom B2B | **Kejelasan bisnis & bukti operasional:** masalah nyata pembeli, alur kerja yang bikin konsumen tenang, audit situs lama + 301 redirect, dan integrasi/modul interaktif. |
| **`03A_ID_V2` & `03B_EN_V2` (Brand, Studio & Storytelling · 16 Pertanyaan)** | Studio Arsitektur/Desain, Klinik Estetika, F&B/Hospitality, Brand Butik, & Custom High-Rate Storytelling | **Pengalaman brand & kepuasan informasi:** standar kualitas yang menguntungkan pelanggan, atmosfer visual, kesiapan foto editorial, serta alur reservasi/kontak. |

> **Panduan Memilih (`02` vs `03`):** Gunakan `02` untuk bisnis jasa/B2B/perusahaan yang pembelinya menimbang kejelasan proses, spesifikasi, dan hasil kerja. Gunakan `03` untuk brand kreatif, hospitality, klinik estetika, atau proyek *Custom High-Rate Storytelling* yang sangat mengandalkan atmosfer visual dan narasi kualitas.

---

## 2. DUA METODE EKSEKUSI (PENDEKATAN GROWTH PARTNER)

### Metode 1: Sesi Diskusi Terarah (Direkomendasikan untuk Website Bisnis & Interaktif)
**Jangan sekadar melempar file markdown (.md) mentah kepada klien.**
* **Cara Eksekusi:** Gunakan dokumen V2.0 ini sebagai panduan obrolan santai tapi terarah (30–45 menit via Zoom/Meet atau chat terstruktur) sambil membantu klien merumuskan apa yang paling dibutuhkan *pelanggan mereka*.
* **Prinsip Growth Partner:** Posisikan diri sebagai rekan kerja yang membantu bisnis klien tampil lebih jelas dan meyakinkan—bukan menggurui.
* **Menjaga Fokus Diskusi:** Jika klien terlalu cepat membahas warna tombol atau dekorasi, arahkan dengan hangat:
  > *"Warna dan tampilan pasti kita buat rapi sesuai karakter usaha Anda. Sebelum ke sana, kita pastikan dulu info apa yang paling dicari calon pembeli Anda agar mereka langsung paham dan mantap menghubungi."*

### Metode 2: Formulir Ringkas (Asynchronous)
Jika klien lebih nyaman mengisi mandiri di waktu luangnya:
* Kirimkan pertanyaan lewat form web/Notion yang rapi, dengan pengantar jelas bahwa jawaban ini dipakai untuk menyusun rincian cakupan tertulis sebelum proyek dimulai.

---

## 3. TIGA KEJELASAN KERJA SAMA (MELINDUNGI KLIEN & STUDIO)

Sistem intake ini mencegah salah paham di tengah jalan agar proyek selesai tepat waktu dengan hasil memuaskan bagi kedua pihak:

### 1. Kejelasan Kesiapan Materi (Foto & Info Usaha)
* **Kenapa penting:** Proyek paling sering tertunda bukan karena kodenya, melainkan menunggu foto/info dasar usaha.
* **Solusi:** Bagian *Kesiapan Materi* memetakan di awal mana foto/info yang sudah ada dan mana yang perlu saya bantu susun teksnya—sehingga jadwal tayang realistis sejak hari pertama.

### 2. Kejelasan Penanggung Jawab Review (1 Pintu Keputusan)
* **Kenapa penting:** Masukan yang saling bertabrakan dari banyak pihak membuat arah website kabur dan memakan jatah revisi klien.
* **Solusi:** Mengunci satu kontak utama yang mengoordinasikan masukan tim saat 2 putaran review sebelum pelunasan.

### 3. Kejelasan Cakupan Teknis di Depan
* **Kenapa penting:** Semua kebutuhan integrasi (WA, email, Google Sheets, modul interaktif) ditulis jelas sebelum mulai. Jika di tengah jalan ada kebutuhan tambahan di luar kesepakatan, dibahas dan disepakati dulu secara transparan sebelum dikerjakan.

---

## 4. WORKFLOW INTERNAL byDDLK (POST-INTAKE SPRINT)

Setelah data intake V2.0 terkumpul:
1. **Visual Extraction (`Neon high` / `Argon high` R&D):** Bedah tautan referensi visual klien untuk menganalisis kontras, ritme tipografi, dan struktur DOM.
2. **Katalog 64 Active Taste Presets (V4.0):** Cocokkan arketipe aura merek dan dinamika gerak klien ke 1 dari 64 Preset aktif (`prompt/04-directives/02_TASTE_PRESETS.md` §02.1) dan kunci 3-baris `ANTI-CLONE VARIATION LOCK`.
3. **Forensic SEO Audit:** Jika situs lama memiliki traffic, petakan tautan URL lama ke arsitektur baru untuk setup 301 Redirect (mencegah komplain ranking Google anjlok).
4. **Presentasi Solusi Arsitektural Mutlak:** Sajikan rancangan final sebagai satu kesatuan rekayasa presisi—jangan pernah menawarkan opsi menu warna/font terpisah yang mengundang micromanagement klien.
