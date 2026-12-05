# UI PATTERN 05: STORE NOTICE AS `FAQPage` SCHEMA CARRIER (V4.0)

- **Allowed Tiers:** `Tier 1 (UMKM)` *(Primary Conversion & GEO Pattern)* · `Tier 2 (Bisnis Lokal — Optional)`
- **Motion Stack:** 100% Static 0-JS `.astro` (ZERO `animate-pulse`, ZERO JS bloat)
- **Obey `GEMINI.md` first.**

## 1. Strategic Architecture (Anti-Cloaking SEO & GEO)
Pembeli UMKM lokal lebih nyaman membaca **Catatan Toko / Info Pemesanan** yang ringkas dibanding FAQ panjang yang kaku. Agar 100% aman dari penalti Google *Structured Data Mismatch*, **teks yang tampil di layar dan teks `acceptedAnswer.text` di JSON-LD wajib identik** (bersumber dari satu properti `answer` yang sama).

## 2. Strict 1:1 Sibling Data File
Simpan bersebelahan dengan komponen di `src/components/catalogPage/StoreNotice.data.js` (bukan di folder `src/data/` terpisah). Pastikan nol *em/en-dash* dan rentang jam/angka dieja alami:

```javascript
/* byDDLK V4 Data | StoreNotice.data.js | Tier 1 UMKM */
export const storeNoticeHeader = {
  title: "Informasi Pemesanan dan Pengiriman",
  note: "Ketentuan resmi toko sebelum Anda memesan via WhatsApp.",
};

export const storeNoticeItems = [
  {
    id: "shipping",
    label: "Jadwal Kirim",
    icon: "truck",
    question: "Kapan jadwal pengiriman dan kurir apa yang dipakai?",
    // Teks tunggal dipakai sekaligus di layar & JSON-LD (100% sinkron, nol cloaking)
    answer:
      "Pesanan sebelum pukul 14.00 WIB dikirim di hari yang sama. Pengiriman dalam kota memakai GoSend atau GrabExpress, sedangkan luar kota memakai Paxel berpendingin.",
  },
  {
    id: "payment",
    label: "Metode Bayar",
    icon: "wallet",
    question: "Apa saja metode pembayaran yang diterima toko?",
    answer:
      "Pembayaran diterima lewat QRIS untuk seluruh e-wallet dan m-banking, serta transfer langsung ke rekening BCA resmi toko.",
  },
  {
    id: "guarantee",
    label: "Garansi Mutu",
    icon: "shield",
    question: "Bagaimana garansi jika produk rusak saat pengiriman?",
    answer:
      "Kami mengganti produk baru atau mengembalikan dana penuh bila barang diterima rusak, cukup kirim foto atau video unboxing saat paket tiba.",
  },
];

export function generateStoreNoticeSchema(items = storeNoticeItems) {
  return {
    "@context": "[https://schema.org](https://schema.org)",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
```

## 3. Astro 5 + Tailwind v4 Component (`src/components/catalogPage/StoreNotice.astro`)
Zero `animate-pulse`, zero arbitrary pixel brackets (`text-[10px]`), Heading-First, semantic `@theme` tokens, and `lucide-astro` icons:

```astro
---
/* byDDLK V4 Pattern | Store Notice Schema Carrier | Tier 1 UMKM */
import { Truck, Wallet, ShieldCheck } from "lucide-astro";
import { storeNoticeHeader, storeNoticeItems } from "./StoreNotice.data.js";

const iconMap = {
  truck: Truck,
  wallet: Wallet,
  shield: ShieldCheck,
};
---

<section
  aria-labelledby="store-notice-heading"
  class="my-8 rounded-card border border-border-subtle bg-surface-panel p-5 sm:p-6"
>
  <div class="flex flex-col gap-1 border-b border-border-subtle pb-4">
    <h2
      id="store-notice-heading"
      class="font-display text-lg font-semibold text-ink-primary"
    >
      {storeNoticeHeader.title}
    </h2>
    <p class="text-sm text-ink-muted">
      {storeNoticeHeader.note}
    </p>
  </div>

  <ul class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
    {storeNoticeItems.map((item) => {
      const IconComp = iconMap[item.icon as keyof typeof iconMap] ?? ShieldCheck;
      return (
        <li class="flex flex-col gap-1.5 text-left">
          <div class="flex items-center gap-2 text-sm font-semibold text-ink-primary">
            <IconComp class="h-4 w-4 shrink-0 text-brand-accent"/>
            <span>{item.label}</span>
          </div>
          <p class="text-sm leading-relaxed text-ink-muted">
            {item.answer}
          </p>
        </li>
      );
    })}
  </ul>
</section>
```

## 4. Safe Page Injection (`src/pages/katalog.astro`)
```astro
---
import Layout from "../layouts/Layout.astro";
import StoreNotice from "../components/catalogPage/StoreNotice.astro";
import { generateStoreNoticeSchema } from "../components/catalogPage/StoreNotice.data.js";

const faqSchema = generateStoreNoticeSchema();
---
<Layout description="Daftar produk, harga, dan pemesanan langsung ke WhatsApp." jsonld="{[faqSchema]}" title="Katalog Produk Resmi">
  <StoreNotice/>
</Layout>
```

## 5. Niche Adaptation Reminders (Zero Dashes)
- **Kuliner / Frozen Food:** Sebutkan kurir berpendingin, daya tahan suhu ruang dan freezer, serta status bahan.
- **Fashion / Konveksi:** Sebutkan jam kirim harian, syarat tukar ukuran (misal *"dalam 3 hari setelah paket diterima"*), dan kesesuaian foto asli.
- **Jasa Servis / Klinik Lokal:** Eja jam operasional alami (*"Senin hingga Sabtu pukul 09.00 sampai 18.00 WIB"*, bukan *"Senin–Sabtu 09.00–18.00"*), rincian biaya sebelum pengerjaan, dan lama garansi layanan.
