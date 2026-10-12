export const siteData = {
  name: "Nusantara Trans Logistics",
  legalName: "PT Nusantara Trans Logistics",
  tagline: "Kendali Penuh Pengiriman Kargo Enterprise Tanpa Terputus",
  description: "Penyedia transportasi darat & distribusi logistik B2B cepat, aman, dan terpantau real-time untuk manufaktur, distributor, dan retail di Jawa, Sumatera, Bali, & Kalimantan.",
  phone: "(021) 2988-7700",
  whatsapp: "+6281123456789",
  whatsappUrl: "https://wa.me/6281123456789?text=Halo%20Nusantara%20Trans%20Logistics%2C%20saya%20ingin%20berdiskusi%20mengenai%20kebutuhan%20pengiriman%20perusahaan%20kami.",
  email: "inquiry@nusantaratrans.co.id",
  headOffice: {
    address: "Jl. Boulevard Barat Raya No. 18, Kelapa Gading",
    city: "Jakarta Utara 14240",
    province: "DKI Jakarta"
  },
  hubs: [
    { city: "Jakarta Hub", address: "Jl. Boulevard Barat Raya No. 18, Kelapa Gading", phone: "(021) 2988-7700" },
    { city: "Surabaya Hub", address: "Jl. Raya Kalirungkut No. 45, Rungkut", phone: "(031) 8411-2299" },
    { city: "Semarang Hub", address: "Kawasan Industri Terboyo Blok B No. 8", phone: "(024) 6580-1122" },
    { city: "Medan Hub", address: "Jl. Yos Sudarso Km 8.5, Yos Sudarso", phone: "(061) 6620-3344" }
  ],
  navLinks: [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Fleet & Tech", href: "/fleet-technology" },
    { name: "Careers", href: "/careers" },
    { name: "Contact", href: "/contact" }
  ],
  stats: [
    { label: "Pengiriman per Bulan", value: "4.500+" },
    { label: "Ketepatan SLA Rute", value: "99.5%" },
    { label: "Armada Terstandarisasi", value: "250+ Unit" },
    { label: "Cakupan Hub Operasional", value: "5 Koridor" }
  ],
  services: [
    {
      id: "ftl",
      title: "Full Truckload (FTL) Antar-Kota",
      category: "Transportasi Kargo Langsung",
      description: "Pengiriman khusus 1 kendaraan penuh untuk kargo skala besar dengan rute langsung tanpa penghentian perantara lintas Jawa, Sumatera, Bali, dan Kalimantan.",
      icon: "truck",
      image: "/images/hero-truck.jpg",
      benefits: [
        "Keberangkatan langsung tanpa transit",
        "Kapasitas tonase 4 hingga 25 Ton",
        "Segel pengaman digital & GPS active lock",
        "Layanan pintu-ke-pintu (Door-to-Door)"
      ]
    },
    {
      id: "dedicated",
      title: "Manajemen Rantai Pasok Dedicated",
      category: "Kontrak Armada Eksklusif",
      description: "Penyediaan armada truk eksklusif dengan penjenamaan (branding) perusahaan Anda untuk kontrak periodik jangka menengah hingga panjang dengan pemeliharaan penuh.",
      icon: "shield-check",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
      benefits: [
        "Branding kendaraan sesuai identitas bisnis Anda",
        "Dedicated Account Manager 24/7",
        "Armada pengganti (backup unit) < 4 jam",
        "Audit laporan performa bulanan"
      ]
    },
    {
      id: "ltl",
      title: "Distribusi Terjadwal & LTL",
      category: "Konsolidasi Kargo Efisien",
      description: "Solusi konsolidasi muatan Less Than Truckload untuk efisiensi biaya tanpa mengorbankan kepastian jadwal tiba di tujuan di seluruh jaringan hub utama.",
      icon: "boxes",
      image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80",
      benefits: [
        "Jadwal harian koridor Jawa-Sumatera",
        "Perhitungan biaya transparan per CBM/Kg",
        "Penanganan kargo oleh tim terdidik",
        "Proof of Delivery (e-PoD) digital"
      ]
    }
  ],
  fleetList: [
    {
      name: "CDD & CDD Long (Canter Double)",
      tonnage: "4 - 5.5 Ton",
      volume: "14 - 24 CBM",
      length: "4.2m - 5.8m",
      idealFor: "Distribusi antar-kota sedang, barang FMCG, dan ritel bahan bangunan.",
      image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Fuso Box & Heavy Duty",
      tonnage: "8 - 12 Ton",
      volume: "30 - 45 CBM",
      length: "7.2m - 8.5m",
      idealFor: "Kargo industri berat, produk manufaktur, dan distribusi pergudangan.",
      image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Truk Tronton Wingbox",
      tonnage: "15 - 25 Ton",
      volume: "45 - 55 CBM",
      length: "9.4m - 9.7m",
      idealFor: "Pengiriman muatan penuh pabrik dengan kecepatan loading via samping kanan-kiri.",
      image: "/images/hero-truck.jpg"
    }
  ],
  faqs: [
    {
      question: "Bagaimana cara Nusantara Trans Logistics menjamin ketepatan waktu pengiriman?",
      answer: "Kami menerapkan SLA berbasis rute dengan memperhitungkan waktu istirahat wajib pengemudi, pemantauan batas kecepatan via GPS telematika, dan penyediaan armada pengganti di setiap hub jika terjadi hambatan tak terduga."
    },
    {
      question: "Apakah posisi muatan dapat dipantau langsung oleh tim internal kami?",
      answer: "Ya. Setiap pengiriman dilengkapi akses link dashboard tracking real-time tanpa perlu menginstal aplikasi rumit. Tim operasional Anda dan pihak penerima dapat melihat koordinat kendaraan 24/7."
    },
    {
      question: "Bagaimana prosedur jika terjadi kendala armada di tengah rute pengiriman?",
      answer: "Kami menyiagakan unit armada pengganti (backup fleet) di setiap hub operasional utama (Jakarta, Surabaya, Semarang, Medan). Pengalihan muatan dan pengoperasian armada pengganti dilakukan dalam waktu kurang dari 4 jam."
    },
    {
      question: "Apakah ada biaya tersembunyi selain penawaran awal?",
      answer: "Tidak ada. Struktur biaya yang kami berikan dalam surat penawaran sudah mencakup BBM, tol, uang jalan pengemudi, asuransi standar kargo, dan retribusi jalan resmi."
    }
  ]
};
