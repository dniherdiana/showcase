# byDDLK: INTAKE KATALOG UMKM (ID) - V4.0
*Khusus Paket Katalog UMKM: T1 Polos · T2 Google Sheets · T3 Admin Panel*

---

## PENGANTAR
Supaya katalog usaha Anda rapi, cepat dibuka di HP pelanggan, dan langsung mempermudah pesanan masuk ke WhatsApp, mohon isi poin singkat di bawah ini. Tidak perlu bahasa kaku, cukup tulis sesuai kondisi harian toko Anda.

---

### 1. PILIHAN PAKET & PROFIL USAHA
1. **Paket Katalog yang Dipilih:**
   - [ ] **T1 Polos (Basic Katalog UMKM):** 3 halaman statis, 15 hingga 20 item awal dibantu input, cocok untuk menu atau jasa yang jarang berubah.
   - [ ] **T2 Google Sheets (Advanced Spreadsheet Katalog):** Ubah harga, stok, dan tambah produk langsung dari Google Sheets di HP (input awal hingga 40 item + cari/filter + keranjang WhatsApp).
   - [ ] **T3 Admin Panel (Pro Admin Panel CMS Katalog):** Kelola produk, unggah foto, dan atur promo dari panel admin browser + halaman detail unik tiap produk + keranjang WhatsApp.

2. **Nama Usaha & Lokasi Fisik:**
   - Nama Usaha / Toko: [Tulis di sini]
   - Jenis Usaha (misal: kuliner, kafe, bengkel, fashion, toko kue): [Tulis di sini]
   - Alamat Lengkap & Tautan Google Maps: [Tulis di sini]
   - Akun Media Sosial Resmi Aktif (Instagram, TikTok, Marketplace — opsional jika ada): [Tulis tautan atau "Belum ada"]
   - Jam Operasional (misal: Senin hingga Sabtu pukul 09.00 sampai 20.00 WIB): [Tulis di sini]

---

### 2. PRODUK, HARGA & KEBIASAAN PEMBELI
3. **Daftar Kategori & Jumlah Produk:**
   - Kategori produk/menu (misal: Minuman, Makanan Berat, Paket Hampers): [Tulis di sini]
   - Perkiraan jumlah item yang ingin ditampilkan sekarang: [Tulis di sini]
   - Seberapa sering harga, stok, atau promo berubah? (Jarang / Mingguan / Harian): [Tulis di sini]

4. **Pertanyaan dari Chat WhatsApp Pembeli (Untuk Catatan Toko / Store Notice):**
   Tuliskan 2 hingga 3 pertanyaan persis seperti yang paling sering dikirim calon pembeli di WhatsApp beserta jawaban resmi toko Anda (misal: minimal order, ketahanan produk, area kirim, jadwal produksi, atau syarat tukar/garansi).
   -> [Tulis contoh chat & jawabannya di sini]

5. **Standar Mutu, Batasan Order & Angka Operasional Nyata (Operational Proof):**
   - Merek bahan baku/alat utama, lama penyiapan pesanan, kapasitas produksi harian, radius layanan, atau garansi toko: [Tulis di sini]
   - Batasan layanan (hal yang tidak Anda kerjakan atau syarat khusus, misal: tidak menerima ubah resep dadakan di hari H / belum melayani kirim ke luar kota): [Tulis di sini]

---

### 3. ALUR PESAN, PEMBAYARAN & PENGIRIMAN
6. **Tujuan Pesanan WhatsApp:**
   - Nomor WhatsApp Admin Toko (khusus menerima order): [Tulis di sini]
   - Format info yang wajib ikut di pesan otomatis WA (misal: nama pemesan, daftar item, alamat/ambil di toko, catatan): [Tulis di sini]

7. **Metode Pembayaran & Pengiriman:**
   - Metode bayar yang ditampilkan di halaman order (QRIS / nomor rekening bank atas nama siapa): [Tulis di sini]
   - Opsi pengiriman / pengambilan (GoSend, GrabExpress, Paxel, kurir toko, ambil di lokasi): [Tulis di sini]

---

### 4. FOTO & BRANDING
8. **Kesiapan Foto Asli Usaha & Logo:**
   - [ ] Foto asli produk, tempat usaha/dapur/bengkel, dan logo sudah terkumpul di Google Drive / WhatsApp (bukan gambar stok dari internet).
   - [ ] Foto baru sebagian ada, sisanya menyusul pada tanggal: [Sebutkan tanggal].
   - Warna ciri khas toko (jika ada): [Tulis di sini atau kosongkan agar diracik serasi]

9. **Referensi Visual:**
   - 1 atau 2 contoh tampilan katalog/website yang menurut Anda enak dilihat di HP (opsional): [Tulis tautan]

---

## INTERNAL ROUTING TAGS (`byDDLK / gemini-cli` ONLY — DO NOT SEND TO CLIENT)
- `PROJECT_TIER`: Tier 1 Katalog UMKM ([T1_POLOS | T2_SHEETS | T3_ADMIN_PANEL])
- `MOTION_STACK`: Desktop Lenis + Pure CSS Ringan (Zero GSAP) · Mobile = Native Scroll
- `ADAPTIVE_FOOTER_MODE`: [ARCHITECTURAL_MINIMAL_FOOTER | ENTERPRISE_MEGA_FOOTER]
- `ISLAND_QUOTA`: [T1_POLOS: NONE (100% Static .astro) | T2/T3: CatalogFilter & WhatsAppCart Svelte 5 (`client:visible`/`client:idle`)]
- `PRIMARY_LANGUAGE`: ID
- `BRAND_COLOR_OVERRIDE`: [NONE | Explicit HEX List]
- `IDENTITY_MODE`: [BUSINESS_ENTITY_FIRST | NAMED_PRACTITIONER_OR_FOUNDER]
- `YMYL_SENSITIVITY`: [STANDARD | HIGH_YMYL]
- `SELECTED_PRESET_ID`: [Preset XX from 64 Active Taste Presets Catalog]
