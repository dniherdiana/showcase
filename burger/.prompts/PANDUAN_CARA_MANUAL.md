# 🧱 PANDUAN CARA MANUAL (THE LEGO SYSTEM)

Panduan ini adalah Standard Operating Procedure (SOP) untuk menjalankan ekosistem `exactaDOM V1.6` **secara manual tanpa bantuan AI**. 

Jika suatu hari AI tidak tersedia, atau Anda ingin merakit proyek dengan tangan Anda sendiri, gunakan alur kerja ini. Anda akan bertindak sebagai "Perakit Lego", menyatukan komponen yang secara otomatis diwarnai oleh mesin tema.

---

## TAHAP 1: GENERASI TEMA (TERMINAL MAGIC)
Tugas pertama Anda adalah menyuntikkan DNA Desain (warna, font, spasi) ke proyek Anda secara matematis tanpa menyentuh CSS.

1. Buka file katalog `04-directives/02_TASTE_PRESETS.md` dan pilih salah satu preset (misal: Preset 12 - Cyberpunk Neon).
2. Buka terminal di direktori *root* proyek Astro/Svelte Anda.
3. Jalankan skrip Node.js pembentuk tema berikut:
   ```bash
   node /path/to/01_dniWebCraft_Studio_V1.6/05-utilities/04_UTIL_THEME_GENERATOR.mjs /path/to/taste-presets/preset_12.md src/global.css
   ```
4. **Hasil:** File `global.css` (atau `app.css`) Anda kini terisi penuh dengan variabel Universal (`--color-background`, `--color-accent`, dll) sesuai preset. Proyek Anda sudah memiliki roh desain yang benar.

---

## TAHAP 2: MERAKIT KOMPONEN (BONGKAR PASANG)
Kini Anda tidak perlu memusingkan CSS atau desain. Tugas Anda hanyalah melakukan *copy-paste* kerangka topologi (Lego Bricks) ke dalam halaman Anda.

1. Buka folder `06-ui-components/components/` di dalam exactaDOM Anda.
2. Jika Anda membutuhkan bagian atas web (Hero), salin salah satu kerangka, misalnya `HeroSplit.astro`.
3. Tempel (paste) komponen tersebut ke `pages/index.astro` di proyek Anda.
4. Lakukan hal yang sama untuk bagian lain: *BentoGrid, CTA, FAQ, Footer*.
5. **Keajaiban Arsitektur:** Karena semua komponen di folder `06-ui-components` sudah diselaraskan menggunakan *Token Universal*, saat Anda melakukan *paste*, komponen tersebut otomatis berubah wujud mengikuti tema dari Tahap 1. (Tombol akan otomatis menjadi neon jika Preset 12, atau minimalis monokrom jika Preset 01). Anda **TIDAK PERLU** mengedit kelas Tailwind-nya!

---

## TAHAP 3: INJEKSI KONTEN & COPYWRITING
Secara teknis, proses *programming* Anda sudah selesai. Sekarang Anda bertindak sebagai *Content Creator*.

1. Buka komponen yang sudah Anda letakkan di proyek Anda.
2. Ganti teks *dummy* (*placeholder*) dengan teks Copywriting asli (Anda bisa menggunakan `01B_STAGE_MASSIVE_COPYWRITING.md` sebagai panduan formula penulisan).
3. Ganti `src` pada elemen gambar dengan foto riil dari klien.

---

## TAHAP 4: QUALITY CONTROL & AUDIT VISUAL
Sebelum menyerahkan hasil (atau di-*deploy* ke publik), bertindaklah layaknya seorang *Quality Assurance* (QA) dari Silicon Valley:

1. **Uji Duplikasi Kode (Anti-Slop):** 
   Jalankan perintah `pnpm run dup:check` di terminal proyek Anda. Mesin `jscpd` akan memarahi Anda jika ada komponen Svelte/Astro yang Anda *copy-paste* berulang-ulang alih-alih menjadikannya satu komponen global yang rapi.
2. **The Squint Test (Uji Visual Picingkan Mata):**
   Mundurkan kursi Anda, lalu picingkan/buramkan mata Anda saat melihat monitor. 
   - Apakah Anda masih bisa melihat tombol aksi utama (CTA)? 
   - Apakah elemen-elemen berdekatan dengan rapi (Proximity)? 
   - Jika iya, halaman Anda lulus uji. Jika tidak, tambahkan jarak (*margin/padding*) untuk menonjolkan elemen tersebut.

================================================================================
**KESIMPULAN:**
Sistem ini membebaskan Anda dari belenggu "Ngoding CSS dari Awal". Anda murni bekerja sebagai Arsitek (Merakit), Penulis (Konten), dan Direktur (Audit).
================================================================================
