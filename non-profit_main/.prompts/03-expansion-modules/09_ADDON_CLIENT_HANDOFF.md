# 09_ADDON_CLIENT_HANDOFF.md
# Closing Add-on: Client Handoff Dossier & Brand Manual (V4.0)

Lifecycle: Jalankan SETELAH Stage 3.5B (Audit & Polish) lulus total dan build produksi bersih.
Goal: Menghasilkan dokumen serah terima bisnis yang elegan, bebas jargon teknis berat, dan siap dicetak ke PDF untuk diunggah ke Client Portal.

## 1. Sumber Kebenaran Wajib (Baca Kode Final)
Jangan hanya mengandalkan draft awal Stage 1 atau Stage 2. Ekstrak fakta langsung dari codebase final:
1. `src/styles/global.css` -> Ambil token warna (`@theme`) dan pasangan font final.
2. `src/data/*.data.js` -> Ambil karakter bahasa, struktur pesan utama, dan bahasa proyek (`id` atau `en`).
3. `public/_headers`, `public/robots.txt`, `astro.config.*` -> Verifikasi lapisan keamanan dan cakupan SEO yang benar-benar aktif (Standard SEO Bawaan vs Keyword Strategy & AEO / Local Maps).
4. Hasil audit akhir (Stage 3.5B / `chrome-mcp-audit`) -> Ambil angka performa/LCP riil. DILARANG mengarang skor "100/100" jika tidak terverifikasi di data audit.

## 2. Aturan Bahasa, Nada & Anti-Slop
- Ikuti bahasa utama klien (`id` untuk lokal, `en` untuk global) menggunakan skill `copywriting-id` atau `copywriting-en`.
- Target pembaca adalah **pemilik bisnis non-teknis**. Terjemahkan setiap keunggulan teknis ke manfaat bisnis nyata (akses cepat di HP pelanggan, keamanan dasar tanpa celah plugin/database, tampilan stabil, dan minim perawatan rutin).
- LARANGAN KERAS: Jangan pernah menyebut AI, prompt, model, LLM, preset, nama file internal workflow (`Stage 1`, `Runbook`, dll), atau istilah teknis berlebihan di bagian utama. Tulis dengan sudut pandang resmi **byDDLK (`Web Designer, Copywriter & Frontend Developer`)**.
- Patuh Anti-Slop V4.0: nol em-dash/en-dash, nol kata klise ("digital headquarters", "elevate", "cutting-edge", "seamless"), kalimat lugas, konkret, dan langsung pakai.

## 3. Output, Penempatan Aman & Guard `.gitignore` (ZERO HOSTING)
- **Auto-Guard `.gitignore`:** Sebelum membuat file apa pun, periksa `.gitignore` di root proyek. Jika `_handoff/` belum tercantum, tambahkan baris `_handoff/` ke `.gitignore` secara otomatis.
- **Lokasi Wajib:** Simpan seluruh output HANYA di folder `_handoff/` pada root proyek.
- **LARANGAN:** Jangan pernah menempatkan file handoff di `public/` atau `src/pages/` agar dokumen serah terima tidak ikut ter-deploy ke website live klien atau terindeks mesin pencari.

Buat 2 file output:
1. `_handoff/HANDOFF_TO_CLIENT.md` -> Ringkasan bersih siap copy-paste ke tab Handover Client Portal.
2. `_handoff/HANDOFF_DOSSIER.html` -> 1 file HTML mandiri khusus cetak PDF lokal.

## 4. Spesifikasi Cetak PDF (`HANDOFF_DOSSIER.html`)
- CSS 100% inline (tanpa dependensi build eksternal) dengan `@page { size: A4; margin: 16mm; }` dan aturan `@media print` bersih (`-webkit-print-color-adjust: exact; print-color-adjust: exact;`).
- Tarik palet warna `@theme` dan Google Fonts resmi website klien agar tampilan PDF seragam dengan identitas visual website mereka.
- Gunakan `break-inside: avoid;` pada setiap kartu, blok warna (swatch), dan baris tabel agar tidak terpotong di pergantian halaman.
- Tampilkan kotak sampel warna (swatch) di sebelah setiap kode HEX pada tabel sistem warna.

## 5. Struktur Wajib Dossier (Adaptif per Tier)
- **Tier 1:** Ringkas dan praktis (target 2 hingga 3 halaman A4).
- **Tier 2 & 3:** Lengkap dengan rasional desain dan panduan visual (target 4 hingga 6 halaman A4).

Susun isi dokumen dalam 5 bagian berurutan:

1. **Ringkasan Proyek & Pusat Aset**
   - Nama Brand, Alamat Website Live, dan Tanggal Serah Terima.
   - Rujukan resmi ke **Client Portal** sebagai pusat penyimpanan permanen untuk arsip `.zip` source code, folder aset visual final, riwayat proyek, dan persetujuan serah terima (Sign-Off).

2. **Identitas Visual & Sistem Warna**
   - *(Khusus Tier 2 & 3)* Sertakan 1 hingga 2 paragraf singkat mengenai alasan pemilihan arah desain ini untuk target pasar klien.
   - **Tabel Warna Resmi:** Nama Peran, Kode HEX, sampel warna (di HTML), dan panduan pemakaian (misal untuk konten media sosial, brosur, atau presentasi).
   - **Pasangan Tipografi:** Nama font judul dan font isi, disertai aturan pemakaian singkat agar materi promosi klien tetap seragam di luar website.

3. **Panduan Gaya Bahasa & Standar Foto**
   - **Karakter Komunikasi:** 3 contoh kalimat yang sesuai karakter brand vs 3 pola kalimat/klise yang sebaiknya dihindari.
   - **Standar Foto/Visual:** Pedoman rasio gambar, pencahayaan, dan gaya komposisi saat klien menyiapkan foto baru di masa depan agar tata letak halaman tetap rapi.

4. **Ringkasan Kualitas, Keamanan & SEO Aktif**
   - Penjelasan bahasa awam tentang keunggulan arsitektur web statis modern di Cloudflare Pages (ringan di jaringan seluler, tanpa beban database atau plugin rentan).
   - Daftar perlindungan dan kebersihan aktif (`_headers` modern, `robots.txt`, serta analitik tanpa cookie jika dipasang).
   - **Status SEO Aktual:** Cantumkan HANYA fitur SEO sesuai paket yang dibeli klien (Standard SEO Bawaan vs Keyword Strategy & AEO / Local Maps). Jangan mencantumkan fitur yang tidak terpasang.
   - **Catatan Naskah Dasar (Khusus Jika Klien Pasif / `PASSIVE_BRIEF_FALLBACK`):** Apabila selama pengerjaan klien hanya memberikan informasi dasar (`TRAFFIC_MODE: ADS_SOCIAL_CONVERSION`), tambahkan 1 paragraf ramah di bagian ini dan di `HANDOFF_TO_CLIENT.md` (tanpa menyebut istilah AI/prompt): jelaskan bahwa naskah awal disusun dari ringkasan layanan dasar agar website siap menampung pengunjung dari iklan atau media sosial, dan dapat langsung diperkaya kapan saja dengan rincian harga, spesifikasi bahan, contoh pekerjaan, serta daftar pertanyaan pelanggan jika ke depannya ingin menargetkan pencarian organik Google.
   - **Catatan Performa Riil:** Ringkasan hasil uji kecepatan dan stabilitas dari audit akhir Stage 3.5B.

5. **Panduan Pemeliharaan, Garansi & Kepemilikan**
   - Penegasan hak kepemilikan penuh klien atas arsip source code (`.zip`) dan seluruh aset final di Client Portal.
   - Prosedur pembaruan teks/foto, pelaporan kendala selama masa garansi pasca-launch, serta informasi opsi perawatan berkala (Care Plan) melalui Client Portal.
   - **Kotak Kecil di Bagian Paling Bawah (Maksimal 3 Baris):** Kontak resmi untuk bantuan teknis masa garansi 30 hari, tautan Client Portal, dan ucapan terima kasih yang hangat tanpa kalimat promosi memaksa.
