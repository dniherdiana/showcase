# byDDLK: INTAKE WEBSITE BISNIS INTERAKTIF / TIER 3 (ID) - V4.0
*Khusus Paket Website Bisnis Interaktif (`Rp3,9jt` · Seluruh Cakupan Tier 2 + 1 Modul Interaktif Kustom)*

---

## PENGANTAR
Paket ini menggabungkan 4 halaman website bisnis lengkap dengan **1 alat interaktif kustom** (kalkulator estimasi, filter katalog/layanan, atau slider perbandingan) agar calon klien bisa mencoba simulasi sendiri sebelum menghubungi Anda lewat WhatsApp. Mohon isi bagian bisnis dan detail logika modul interaktifnya di bawah ini.

---

### 1. PROFIL USAHA & STRUKTUR 4 HALAMAN (FONDASI TIER 2)
1. **Nama Bisnis / Brand, Bidang & Area Layanan:**
   - Nama Usaha: [Tulis di sini]
   - Bidang / Spesialisasi: [Tulis di sini]
   - Alamat, Area Layanan & Jam Operasional: [Tulis di sini]

2. **Susunan 4 Halaman:**
   *(Standar: Beranda, Tentang, Layanan, Kontak — tandai di halaman mana modul interaktif akan dipasang).*
   -> [Tulis 4 halaman + lokasi modul interaktif]

3. **Layanan Utama, Keraguan Pembeli & Standar Kerja (Customer is Hero):**
   - Layanan inti apa yang bisa usaha Anda penuhi untuk klien? [Tulis di sini]
   - Kekhawatiran apa yang paling sering ditanyakan calon klien sebelum lanjut? [Tulis di sini]
   - Mengapa standar kerja & proses Anda (untuk halaman Tentang Kami) menguntungkan klien? [Tulis di sini]

4. **Bukti Kemampuan Operasional (Operational Proof):**
   Alur kerja dari awal sampai selesai, contoh karya/studi kasus nyata, garansi, serta sertifikasi terverifikasi jika ada.
   -> [Tulis di sini]

5. **Kompetitor & Audit Website Lama (Jika Ada):**
   - 1 atau 2 pembanding di pasar + hal praktis yang Anda kerjakan lebih jelas: [Tulis di sini]
   - URL website lama & halaman yang perlu dijaga (301 redirect), jika ada: [Tulis di sini]

---

### 2. SPESIFIKASI 1 MODUL INTERAKTIF KUSTOM (INTI TIER 3)
*(Catatan: mencakup 1 alur simulasi, filter, atau perbandingan sisi-klien tanpa database login pengguna).*

6. **Jenis Modul Interaktif yang Dibutuhkan (Pilih 1):**
   - [ ] **Kalkulator / Estimator Biaya** (misal: hitung estimasi renovasi per m², paket acara, biaya pengiriman, atau layanan klinik)
   - [ ] **Filter Visual / Pemilih Paket** (misal: saring tipe properti, katalog layanan, atau rekomendasi paket sesuai kebutuhan)
   - [ ] **Slider Perbandingan Sebelum / Sesudah** (misal: hasil perawatan klinik, renovasi interior, detailing, atau restorasi)
   - [ ] **Lainnya (sebutkan):** [Tulis di sini]

7. **Input, Pilihan & Logika / Rumus Bisnis:**
   - Pilihan atau angka apa saja yang diisi/dipilih pengunjung? (Misal: luas ruangan, jenis material, jumlah tamu, paket tambahan):
     -> [Tulis daftar input & opsi]
   - Bagaimana cara hitung atau aturan penyaringannya? (Misal: harga dasar × luas + tambahan opsi, atau rentang estimasi minimum sampai maksimum):
     -> [Tulis rumus / tabel patokan harga atau aturan filter]

8. **Output & Pengiriman Hasil ke WhatsApp:**
   - Apa yang ditampilkan langsung ke pengunjung setelah memilih? (Misal: perkiraan total, estimasi waktu pengerjaan, ringkasan spesifikasi): [Tulis di sini]
   - Nomor WhatsApp tujuan + apakah rincian pilihan pengunjung langsung ikut terkirim di pesan WhatsApp? [Ya / Nomor WA: ...]

---

### 3. BRANDING, ASET & JADWAL
9. **Arah Visual & Warna Brand:**
   - Warna ciri khas usaha (jika ada): [Tulis HEX atau kosongkan]
   - 1 atau 2 website referensi yang tampilan & rasa pakainya Anda sukai: [Tulis tautan + alasannya]

10. **Kesiapan Foto/Logo, Reviewer & Target Tayang:**
    - Status foto asli / contoh before-after / logo vektor: [Siap / Menyusul tanggal ...]
    - Satu kontak utama untuk 2 putaran review sebelum pelunasan: [Nama & Peran]
    - Nama domain `.com` & target tanggal tayang (estimasi normal ~28 hari kerja): [Tulis di sini]

---

## INTERNAL ROUTING TAGS (`byDDLK / gemini-cli` ONLY — DO NOT SEND TO CLIENT)
- `PROJECT_TIER`: Tier 3 Website Bisnis Interaktif (4 Halaman + 1 Modul Svelte 5)
- `MOTION_STACK`: Desktop Lenis + Pure CSS Ringan + Svelte `tweened` di dalam modul (Zero GSAP) · Mobile = Native Scroll
- `ADAPTIVE_FOOTER_MODE`: [ENTERPRISE_MEGA_FOOTER | ARCHITECTURAL_MINIMAL_FOOTER]
- `ISLAND_QUOTA`: 1 Custom Svelte 5 Island ([NamaModul.svelte], `client:visible` or `client:idle`)
- `PRIMARY_LANGUAGE`: [ID | BILINGUAL]
- `BRAND_COLOR_OVERRIDE`: [NONE | Explicit HEX List]
- `SELECTED_PRESET_ID`: [Preset XX from 64 Active Taste Presets Catalog]
