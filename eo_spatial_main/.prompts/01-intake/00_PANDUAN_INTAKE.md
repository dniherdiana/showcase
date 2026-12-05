# PANDUAN INTAKE KLIEN byDDLK (V4.0: GROWTH PARTNER)

Folder ini berisi **4 jalur intake terpisah** yang 100% selaras dengan struktur paket di `pricing.astro`, dirancang dengan filosofi **Visitor / Customer is the Hero** dan **Operational Proof** (bukan pamer ego atau angka bombastis).

*(Seluruh file intake versi lama tersimpan aman di `.prompts/_archive/intake-v2-legacy/`.)*

---

## Peta Pemilihan Jalur Intake

| Jalur Paket | File Intake | Cakupan & Sub-Tier | Motion & Island |
| :--- | :--- | :--- | :--- |
| **UMKM Katalog (ID)** | `01_INTAKE_UMKM_KATALOG_ID.md` | • **T1 Polos:** Basic Katalog UMKM (3 hal. statis)<br>• **T2 Google Sheets:** Advanced Spreadsheet (update dari HP)<br>• **T3 Admin Panel:** Pro Admin Panel CMS (dashboard browser) | Desktop Lenis + CSS Ringan *(Zero GSAP)* · Island filter/keranjang hanya untuk T2/T3 |
| **Tier 1: Landing Page** | `02A_INTAKE_LP_ID.md` (ID)<br>`02B_INTAKE_LP_EN.md` (EN) | 1 halaman fokus konversi | Desktop Lenis + CSS Ringan *(Zero GSAP)* · 0 Svelte *(+2 via Add-on)* |
| **Tier 2: Website Bisnis & Branding** | `03A_INTAKE_BISNIS_ID.md` (ID)<br>`03B_INTAKE_BISNIS_EN.md` (EN) | Hingga 4 halaman profil, layanan, bukti kerja, kontak + **0 hingga 2 fitur interaktif gratis** *(+2 via Add-on, maks 4)* | Desktop Lenis + CSS Ringan *(Zero GSAP)* · 0 hingga 2 Svelte 5 Islands |
| **Tier 3: Brand Storytelling Website** | `04A_INTAKE_STORYTELLING_ID.md` (ID)<br>`04B_INTAKE_STORYTELLING_EN.md` (EN) | Hingga 4 halaman + **alur cerita visual saat di-scroll** (1 hingga 3 momen desktop, mobile native) + **0 hingga 4 fitur interaktif gratis** | **Protected GSAP + Desktop Lenis** (`.prompts/STORYTELLING_GSAP_v4.md`) · 0 hingga 4 Svelte 5 Islands |
| **Custom Scope (Penawaran Terpisah)** | `04A`/`04B` + Catatan Khusus | 5+ halaman, multi-bahasa, atau alur/integrasi khusus di luar 3 paket utama | Disesuaikan dengan kesepakatan tertulis |

---

## Cara Pakai (Pendekatan Growth Partner)
1. **Jangan sekadar melempar file mentah ke klien** jika klien lebih nyaman ngobrol; gunakan sebagai panduan obrolan santai 20 sampai 30 menit (Zoom/WA), atau kirim pertanyaannya lewat form ringkas.
2. **Fokus pada kepuasan informasi pelanggan klien:** Gali pertanyaan apa yang paling sering masuk lewat chat WhatsApp sebelum pembeli mau memesan, kisaran harga atau faktor penentu biaya, apa yang benar-benar bisa usaha klien kerjakan, dan standar kerja apa yang bikin pelanggan tenang.
3. **Syarat Minimal Information Gain & Jalur Cepat 7 Poin:** Gunakan daftar 7 Pertanyaan Siap Kirim di bawah ini via WhatsApp/voice note jika klien enggan mengisi form lengkap. Aktifkan **`TRAFFIC_MODE`** di Stage 0: untuk klien SEO organik (`Google Search`), kumpulkan minimal **`FACT_ANCHORS`** (harga/biaya, alur + merek bahan/alat, 1 sampai 2 proyek nyata, 3 pertanyaan WA, batasan layanan, dan foto asli); sedangkan untuk klien pasif dengan trafik murni iklan/media sosial, Stage 0/1B boleh berjalan dengan deskripsi alur kerja jujur tanpa mengarang angka lalu dicatat di Handoff.
4. **Kunci kejelasan, identitas E-E-A-T & YMYL sejak awal:** Foto/info yang sudah siap, tautan akun sosial resmi / Google Maps (untuk Footer & `sameAs`, nol placeholder), 1 kontak utama saat 2 putaran review sebelum pelunasan, serta daftar integrasi dasar ditulis jelas sebelum pengerjaan dimulai. Tentukan `IDENTITY_MODE` (`BUSINESS_ENTITY_FIRST` untuk usaha/UMKM/agensi vs `NAMED_PRACTITIONER_OR_FOUNDER` untuk klinik/dokter/pengacara/konsultan berlisensi) dan `YMYL_SENSITIVITY` (`STANDARD` vs `HIGH_YMYL` yang mewajibkan review faktual klien pada klaim medis/hukum/keuangan — lihat `04-directives/09_CORE_UPDATE_EEAT_DIRECTIVE.md`).
5. **Setelah terisi:** Isi blok `INTERNAL ROUTING TAGS` di paling bawah file (bagian ini tidak dikirim ke klien), lalu jalankan **Stage 0** di `.prompts/runbook_V4/01-new-website/00_CORE_PIPELINE.md`.

---

## Jalur Cepat WA / Voice Note (7 Pertanyaan Siap Kirim)

Copy-paste ke chat WhatsApp saat onboarding klien baru yang sibuk (jawaban singkat atau voice note sudah cukup untuk menyusun blok `FACT_ANCHORS` di Stage 0 dan Stage 1B):

### Versi Indonesia (Klien Lokal / UMKM)
> Supaya isi website bisnis Anda terdengar autentik, jujur seperti cara Anda melayani pelanggan di lapangan, dan bukan seperti brosur umum, bantu jawab 7 poin singkat ini (boleh ketik ringkas atau kirim voice note):
> 1. **Layanan utama & area kerja:** Apa 1 hingga 3 layanan atau produk yang paling sering dicari pelanggan, dan area mana saja yang dilayani? *(Contoh: Pasang kanopi dan renovasi atap, area Bekasi dan Jakarta Timur).*
> 2. **Patokan biaya & waktu:** Harga mulai dari berapa atau kisarannya, kondisi apa yang bisa mengubah biaya, dan berapa lama rata-rata pengerjaan? *(Contoh: Mulai Rp350rb/m2 tergantung ketebalan rangka, rata-rata selesai 3 sampai 5 hari).*
> 3. **Standar bahan, alat, atau garansi:** Merek bahan, tipe alat, atau syarat garansi nyata apa yang membedakan kerja Anda dari pilihan yang asal murah? *(Contoh: Baja ringan 0,75mm SNI merek X, garansi kebocoran tertulis 1 tahun).*
> 4. **2 contoh pekerjaan terakhir:** Ceritakan singkat 2 proyek nyata dengan pola masalah awal klien, apa yang dikerjakan, dan hasil akhirnya. *(Contoh: Rumah di Galaxy bocor tiap hujan deras, rangka dan atap 40m2 diganti dalam 3 hari, sampai sekarang kering).*
> 5. **3 pertanyaan paling sering di WhatsApp:** Hal apa yang paling sering ditanyakan atau diragukan calon pembeli sebelum jadi memesan? *(Contoh: Survei bayar atau gratis? Sistem DP bagaimana? Kalau hujan pengerjaan lanjut tidak?)*
> 6. **Batasan layanan (yang tidak dikerjakan):** Pekerjaan, permintaan, atau syarat apa yang biasanya Anda tolak? *(Contoh: Belum melayani tambal bocor kecil di bawah 10m2, dan belum melayani luar Jabodetabek).*
> 7. **Bukti asli dari HP:** Foto atau bukti mentah apa yang bisa dikirim sekarang (foto hasil kerja, bahan, proses tim di lapangan, ruang usaha, atau tangkapan layar chat pelanggan)?

### Versi Inggris (Klien Global)
> To make sure your website reads like your actual business rather than generic brochure text, feel free to send short notes or a voice memo covering these 7 points:
> 1. **Core offers & service area:** What are your top 1 to 3 services or products, and which cities or regions do you serve?
> 2. **Starting price, cost shifts & turnaround:** What is your typical starting rate or price range, what field factors change the quote, and how long does a job take on average?
> 3. **Tangible standards, materials & warranty:** Which specific materials, brands, equipment, methods, or written guarantees separate your work from cut-rate alternatives?
> 4. **2 recent real jobs:** Share 2 brief examples covering the client's starting problem, what you executed, and the final result.
> 5. **Top 3 pre-sale questions:** What do prospective clients ask or hesitate about most via message or call before booking?
> 6. **Hard service boundaries:** What types of jobs, requests, or conditions do you decline or stay away from?
> 7. **Raw visual proof:** What un-staged photos of finished work, materials, your team on site, your workspace, or client messages can you share?

---

## Anti-Averaging POV & Operational Anchors (3 Short Client Questions)

Complements the 7-point `FACT_ANCHORS` fast-track above to eliminate generic AI averaging. Ask these 3 short questions during onboarding (chat, voice note, or call):

- **Q1 (Anti-Thesis / Industry Friction):**
  - **ID:** "Kebiasaan atau cara jualan kompetitor apa di bidang usaha Anda yang menurut Anda sering merugikan pembeli, dan tidak pernah Anda lakukan di tempat Anda?"
  - **EN:** "What common practice or advice in your industry do you strongly disagree with, and refuse to do for your own clients?"
- **Q2 (Uncopyable Operational Detail):**
  - **ID:** "Ada aturan main, bahan, alat, atau cara kerja spesifik apa di tempat Anda yang bikin pelanggan lama balik lagi? (Misal: minimal order, garansi pengerjaan, bahan baku tertentu, atau area kirim)."
  - **EN:** "What specific process, constraint, guarantee, or working habit do past clients always remember or bring up after working with you?"
- **Q3 (Top Buyer Hesitation):**
  - **ID:** "Sebelum orang jadi order atau deal, keraguan atau pertanyaan apa yang paling sering mereka tanyakan pertama kali?"
  - **EN:** "What is the single biggest doubt or question prospects ask right before they decide to book or buy?"

**Storage Rule:** Save raw client replies verbatim inside `docs/brief.md` as primary input for Voice Anchor (Stage 1B), Belief Shift (Stage 1A), and Logo-Swap verification (`ARGON_DESIGN_CRITIC.md`).
