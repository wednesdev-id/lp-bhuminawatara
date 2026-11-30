// BHUMINAWATARA Company Profile Data & Copy

export const companyData = {
  name: "BHUMINAWATARA",
  legalName: "Bhuminawatara",
  tagline: "ENVIRONMENTAL, FORESTRY & GEOSPATIAL ADVISORY",
  slogan: "Beyond Compliance. Enabling Sustainability.",
  subtitle: "Konsultan Lingkungan, Kehutanan dan Geospasial",
  partner: "BRIN (Badan Riset dan Inovasi Nasional)",
  
  contact: {
    address: "Jl Seturan Indah No 9, Kledokan, Caturtunggal, Depok, Sleman, DIY 55281",
    phone: "08112653070",
    phoneDisplay: "+62 811-2653-070",
    phoneClean: "628112653070",
    email: "ptmnuyk@gmail.com",
    website: "www.indonawasena.com",
    hours: "Senin – Jumat: 08.00 – 17.00 WIB"
  },
  
  // Visi & Misi Resmi (Sesuai Dokumen Resmi Perusahaan)
  visi: "Menjadi mitra konsultan lingkungan, kehutanan, dan geospasial terdepan yang mendorong pembangunan industri berkelanjutan di Indonesia.",
  misi: "Menyelenggarakan layanan konsultasi lingkungan dan kehutanan yang patuh regulasi, berbasis integrasi teknologi geospasial presisi, serta berfokus pada efektivitas reklamasi dan pemulihan ekosistem.",

  // 4 Nilai-Nilai Utama (Core Values) Resmi
  values: [
    {
      title: "Integrity",
      desc: "Menjaga standar etika dan kepatuhan hukum tertinggi."
    },
    {
      title: "Sustainability",
      desc: "Berfokus pada dampak jangka panjang bagi lingkungan dan sosial."
    },
    {
      title: "Precision",
      desc: "Mengutamakan akurasi data geospasial dan analisis teknis."
    },
    {
      title: "Innovation",
      desc: "Menerapkan teknologi terdepan dalam pemetaan dan survei lapangan."
    }
  ],

  // 4 Sektor & Spesialisasi Resmi (Sesuai Dokumen Profil Perusahaan)
  sectors: [
    {
      id: "reklamasi-tambang",
      title: "Studi Rencana Reklamasi, Rencana Pascatambang",
      sector: "Sektor Pertambangan",
      desc: "Perencanaan dan pemantauan reklamasi serta rencana pascatambang untuk pemulihan fungsi lahan dan kestabilan tapak.",
      image: "/images/reklamasi-field.jpg",
      tag: "Tambang & Lahan Terdegradasi"
    },
    {
      id: "kehutanan-perkebunan",
      title: "Kehutanan & Perkebunan",
      sector: "PBPH / HTI / Sawit",
      desc: "Inventarisasi potensi tegakan, analisis kesesuaian lahan, dan pendampingan tata kelola perkebunan serta hutan produksi lestari.",
      image: "/images/kehutanan-forest.jpg",
      tag: "PBPH • HTI • Kelapa Sawit"
    },
    {
      id: "lingkungan-industri",
      title: "Lingkungan dan Industri",
      sector: "Kawasan Industri & Manufaktur",
      desc: "Penyusunan dokumen lingkungan, audit kepatuhan regulasi, serta mitigasi risiko dampak operasional kawasan industri.",
      image: "/images/about-road.jpg",
      tag: "Kepatuhan Regulasi & Industri"
    },
    {
      id: "konservasi-ekosistem",
      title: "Konservasi & Pemulihan Ekosistem",
      sector: "Restorasi Ekologi & Lanskap",
      desc: "Rehabilitasi ekosistem terdegradasi, perlindungan koridor keanekaragaman hayati, dan pemulihan bentang alam jangka panjang.",
      image: "/images/contact-forest.jpg",
      tag: "Restorasi Flora, Fauna & Lanskap"
    }
  ],

  // Alur Kerja Kami (4 Tahapan Resmi Sesuai Dokumen)
  workflow: [
    {
      step: "01",
      title: "Assessment & Scope",
      desc: "Identifikasi kebutuhan klien, regulasi terkait, dan kondisi tapak/lokasi.",
      output: "Matriks Kebutuhan & Lingkup Regulasi"
    },
    {
      step: "02",
      title: "Data Acquisition",
      desc: "Survei lapangan, pengambilan sampel, penginderaan jauh (drone/satelit).",
      output: "Data Spasial Lapangan & Hasil Uji Sampel"
    },
    {
      step: "03",
      title: "Analysis & Modeling",
      desc: "Pengolahan data GIS, studi teknis, dan penyusunan draf dokumen.",
      output: "Peta Tematik GIS & Draf Dokumen Teknis"
    },
    {
      step: "04",
      title: "Delivery & Approval",
      desc: "Penyerahan hasil, pendampingan persetujuan teknis/pemerintah, dan rekomendasi implementasi.",
      output: "Persetujuan Regulasi & Rekomendasi Lapangan"
    }
  ],

  // 3 Disiplin Layanan Terintegrasi
  services: [
    {
      id: "reklamasi",
      title: "Reklamasi Lahan",
      tagline: "Reklamasi Lahan untuk Ekosistem yang Pulih",
      description: "Kami membantu klien dalam perencanaan, pelaksanaan, dan pemantauan reklamasi lahan, khususnya pada area tambang dan lahan terdegradasi, agar dapat kembali berfungsi secara ekologis, sosial, dan ekonomi.",
      scope: [
        "Penyusunan rencana reklamasi",
        "Pemilihan jenis tanaman dan media tanam",
        "Monitoring dan evaluasi pertumbuhan vegetasi",
        "Pelaporan dan dokumentasi"
      ],
      whatsappPrompt: "Halo Tim Bhuminawatara, saya ingin konsultasi mengenai Layanan Reklamasi Lahan."
    },
    {
      id: "kehutanan",
      title: "Pengelolaan Kehutanan",
      tagline: "Pengelolaan Hutan yang Bertanggung Jawab",
      description: "Kami mendukung pengelolaan hutan secara lestari melalui pendekatan ilmiah dan teknologi terkini, untuk menjaga keanekaragaman hayati dan keberlanjutan sumber daya hutan.",
      scope: [
        "Inventarisasi dan pemetaan kawasan hutan",
        "Analisis kesesuaian lahan",
        "Pengelolaan hutan dan perhutanan sosial",
        "Rehabilitasi dan restorasi ekosistem"
      ],
      whatsappPrompt: "Halo Tim Bhuminawatara, saya ingin konsultasi mengenai Layanan Pengelolaan Kehutanan."
    },
    {
      id: "geospasial",
      title: "Solusi Geospasial",
      tagline: "Data Spasial untuk Keputusan yang Lebih Baik",
      description: "Kami menyediakan layanan pemetaan dan analisis geospasial yang akurat dan terintegrasi untuk mendukung perencanaan, pemantauan, dan pengambilan keputusan berbasis data.",
      scope: [
        "Pemetaan topografi dan tutupan lahan",
        "Analisis perubahan lahan (time series)",
        "Sistem informasi geografis (GIS)",
        "Penyajian peta dan dashboard spasial"
      ],
      whatsappPrompt: "Halo Tim Bhuminawatara, saya ingin konsultasi mengenai Layanan Solusi Geospasial & Pemetaan."
    }
  ],

  // Mengapa BHUMINAWATARA? (Mitra Strategis)
  whyChooseUs: [
    {
      title: "Keahlian Multidisiplin",
      desc: "Didukung tim terpadu ahli lingkungan, kehutanan, dan analis geospasial dalam satu koordinasi kerja yang selaras."
    },
    {
      title: "Pendekatan Berbasis Data",
      desc: "Setiap rekomendasi teknis didasarkan pada data lapangan yang akurat, uji ilmiah, dan validasi riset terpercaya."
    },
    {
      title: "Kolaborasi Jangka Panjang",
      desc: "Kami tidak hanya memberikan solusi teknis di atas kertas, tetapi mendampingi klien dalam setiap tahap hingga tuntas."
    }
  ],

  // Komitmen Kami (Prinsip Kerja & Tata Kelola)
  commitments: [
    { title: "Standar Kualitas", desc: "Menjaga kualitas layanan dengan standar kerja terukur dan ketat." },
    { title: "Manajemen Risiko", desc: "Membantu klien mengidentifikasi dan mengelola risiko lingkungan secara cermat." },
    { title: "Keberlanjutan", desc: "Berkontribusi nyata pada keberlanjutan lingkungan dan kelestarian alam." },
    { title: "Inovasi Berkelanjutan", desc: "Pemanfaatan metodologi dan teknologi terkini untuk efisiensi tinggi." }
  ],

  // Studi Kasus: Reklamasi Lahan Bekas Tambang (Murni Kualitatif)
  caseStudy: {
    title: "Reklamasi Lahan Bekas Tambang",
    subtitle: "Pemulihan ekosistem melalui pendekatan ilmiah dan berbasis data untuk mendukung keberlanjutan lingkungan.",
    scope: [
      "Penyusunan rencana reklamasi",
      "Pemilihan jenis tanaman dan penyiapan media tanam",
      "Monitoring dan evaluasi pertumbuhan vegetasi",
      "Pelaporan dan dokumentasi berkala"
    ],
    results: [
      { label: "Vegetasi Tumbuh Stabil", desc: "Pemulihan tutupan hijau pada lahan terdegradasi secara bertahap." },
      { label: "Keanekaragaman Hayati Pulih", desc: "Kembalinya fungsi ekologis dan habitat alami tapak." },
      { label: "Kepatuhan Terdokumentasi", desc: "Laporan pelaksanaan berkala rapi dan siap audit pemangku kepentingan." }
    ]
  }
};
