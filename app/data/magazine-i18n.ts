import type { Locale } from "./agri-catalog";

export interface MagazinePageCopy {
  cover: {
    issueBadge: string;
    editionBadge: string;
    purityTitle: string;
    purityDesc: string;
  };
  index: {
    pill: string;
    title: string;
    subtitle: string;
    chapters: string[];
    procurementTitle: string;
    procurementDesc: string;
    footerLabel: string;
  };
  about: {
    pill: string;
    title: string;
    body: string;
    farmersLabel: string;
    commoditiesCount: string;
    commoditiesLabel: string;
    footerLabel: string;
  };
  capacity: {
    pill: string;
    title: string;
    subtitle: string;
    labTestedTitle: string;
    labTestedDesc: string;
    slaLabel: string;
    fclTitle: string;
    fclDesc: string;
    originsCount: string;
    originsTitle: string;
    originsDesc: string;
    footerLabel: string;
  };
  quality: {
    pill: string;
    badge: string;
    paTitle: string;
    paDesc: string;
    svlkTitle: string;
    svlkDesc: string;
    partnerEyebrow: string;
    partnerTitle: string;
    partnerDesc: string;
    ctaButton: string;
    footerLabel: string;
  };
  commodityCommon: {
    labelPrefix: string;
    requestQuote: string;
  };
  commodityPages: {
    p6Pill: string;
    p6Title: string;
    p6Desc: string;
    p6Footer: string;
    p7Pill: string;
    p7Title: string;
    p7Desc: string;
    p7Footer: string;
    p8Pill: string;
    p8Footer: string;
    p9Pill: string;
    p9Title: string;
    p9Desc: string;
    p9Footer: string;
  };
  commodities: Record<
    string,
    {
      name: string;
      botanicalOrType: string;
      application: string;
      packaging: string;
      badge: string;
      specLabels: string[];
    }
  >;
  compliance: {
    pill: string;
    title: string;
    subtitle: string;
    verified: string;
    portsLabel: string;
    footerLabel: string;
    docs: Record<string, { title: string; desc: string }>;
  };
  calculator: {
    pill: string;
    title: string;
    subtitle: string;
    selectLabel: string;
    sizeLabel: string;
    estimatedLoad: string;
    netTonnage: string;
    ctaButton: string;
    footerLabel: string;
    presets: Record<string, { label: string; unitName: string }>;
  };
  backCover: {
    endLabel: string;
    deskBadge: string;
    title: string;
    desc: string;
    backToCover: string;
    copyright: string;
  };
}

export const MAGAZINE_I18N: Record<Locale, MagazinePageCopy> = {
  EN: {
    cover: {
      issueBadge: "ISSUE 01 · 2026",
      editionBadge: "B2B Export Edition",
      purityTitle: "Export-Grade Purity",
      purityDesc: "COA-verified commodities from certified Indonesian sources.",
    },
    index: {
      pill: "Contents & Index",
      title: "Inside Issue 01",
      subtitle:
        "Click any section below to flip directly to the specification sheet, capacity metrics, or interactive container calculator.",
      chapters: [
        "About",
        "Numbers",
        "Briquettes & Patchouli",
        "Clove, Teak & Timber",
        "Compliance & Calc",
        "Back Cover",
      ],
      procurementTitle: "Direct B2B Procurement",
      procurementDesc:
        "Need a custom OEM quotation or laboratory sample? Open our export desk anytime.",
      footerLabel: "INDEX",
    },
    about: {
      pill: "About Us",
      title: "Indonesian Natural Resources & Export Specialist",
      body: "AGRI operates as a B2B exporter, manufacturer, and trusted commodity aggregator across Indonesia. We connect global importers in perfumery, shisha/BBQ, food packaging, and architecture directly with verified Indonesian origins.",
      farmersLabel: "Partner Farmers & Artisans",
      commoditiesCount: "5 Core",
      commoditiesLabel: "Export-Ready Commodities",
      footerLabel: "HERITAGE",
    },
    capacity: {
      pill: "Why Choose Us",
      title: "Our Export Capacity in Numbers",
      subtitle:
        "Direct sourcing, strict laboratory QC, and global container readiness.",
      labTestedTitle: "Batch Lab-Tested with COA & MSDS",
      labTestedDesc:
        "Transparent proximate & GC-MS verification before shipment.",
      slaLabel: "Export RFQ SLA",
      fclTitle: "FCL & LCL Readiness",
      fclDesc: "Loading from Tanjung Emas, Tanjung Perak & Tanjung Priok.",
      originsCount: "5 Core",
      originsTitle: "Indonesian Origins",
      originsDesc:
        "Sulawesi, Sumatera & Java direct-harvested supply chains.",
      footerLabel: "CAPACITY",
    },
    quality: {
      pill: "Quality & Legality",
      badge: "EXPORT STANDARD",
      paTitle: "Patchouli Alcohol & 78%–88%+ Eugenol Purity",
      paDesc: "Steam-distilled in stainless steel units for iron-free clarity.",
      svlkTitle: "100% Legal Indonesian Timber Compliance",
      svlkDesc:
        "Full chain-of-custody traceability for Teak, Mahogany & tropical hardwoods.",
      partnerEyebrow: "Direct Partnerships",
      partnerTitle: "Embracing 1,500+ Farmers & Artisans",
      partnerDesc: "Consistent harvest quality and fair-origin sourcing.",
      ctaButton: "Commodities →",
      footerLabel: "QUALITY",
    },
    commodityCommon: {
      labelPrefix: "COMMODITY",
      requestQuote: "Request Quote",
    },
    commodityPages: {
      p6Pill: "Our Commodities · 01",
      p6Title: "Coconut Charcoal Briquettes",
      p6Desc:
        "High-calorific, white-ash briquettes with custom OEM/ODM packaging.",
      p6Footer: "BRIQUETTES",
      p7Pill: "Our Commodities · 02",
      p7Title: "Pure Steam-Distilled Patchouli Oil",
      p7Desc:
        "Sourced from Sulawesi, Sumatera & Java for global perfumery.",
      p7Footer: "PATCHOULI OIL",
      p8Pill: "Commodities · 03 & 04",
      p8Footer: "CLOVE & TEAK LEAVES",
      p9Pill: "Our Commodities · 05",
      p9Title: "SVLK Timber & Wood Products",
      p9Desc: "Kiln-dried Teak, Mahogany & legal tropical hardwoods.",
      p9Footer: "TIMBER & WOOD",
    },
    commodities: {
      briquettes: {
        name: "Coconut Charcoal Briquettes",
        botanicalOrType: "Shisha / Hookah & BBQ Grade",
        application:
          "Premium smokeless & odorless coconut shell briquettes engineered for international shisha lounges and commercial BBQ.",
        packaging:
          "Custom OEM/ODM: Inner Plastic + Inner Box + Master Carton",
        badge: "Shisha & BBQ Export",
        specLabels: [
          "Ash Content",
          "Moisture",
          "Fixed Carbon",
          "Calorific Value",
          "Burning Time",
          "Ash Color",
        ],
      },
      patchouli: {
        name: "Patchouli Oil",
        botanicalOrType: "100% Pure Steam-Distilled Pogostemon cablin",
        application:
          "Base fixative for global fine perfumery, cosmetics, and aromatherapy. Distilled in stainless steel for iron-free clarity.",
        packaging:
          "HDPE / Galvanized Steel Drum (25, 50, 200 kg) · Aluminum Sample",
        badge: "Iron-Free Distilled",
        specLabels: [
          "Patchouli Alcohol",
          "Distillation",
          "Appearance",
          "Heavy Metals",
          "Refractive Index",
          "Specific Gravity",
        ],
      },
      clove: {
        name: "Clove Oil",
        botanicalOrType: "Syzygium aromaticum · Bud, Stem & Leaf",
        application:
          "High-eugenol botanical extract for flavor & fragrance, oral care, food & beverage, and pharmaceutical synthesis.",
        packaging: "25 kg / 200 kg Export Standard Drum",
        badge: "Eugenol 78%–88%+",
        specLabels: [
          "Total Eugenol",
          "Fractions",
          "Ethanol Solubility",
          "Specific Gravity",
        ],
      },
      "teak-leaves": {
        name: "Dried Teak Leaves",
        botanicalOrType: "Tectona grandis · Whole Leaf Processed",
        application:
          "Eco-friendly natural food wrapping, artisan craft material, and botanical extraction. Mold-free and pest-free.",
        packaging: "Pressed Bales or Moisture-Barrier Corrugated Master Box",
        badge: "Eco-Packaging Grade",
        specLabels: [
          "Grade A Size",
          "Grade B Size",
          "Moisture Content",
          "Drying Process",
        ],
      },
      timber: {
        name: "Timber & Wood Products",
        botanicalOrType: "Teak, Mahogany & Legal Tropical Hardwoods",
        application:
          "Precision kiln-dried Indonesian hardwoods for architectural millwork, outdoor decking, and fine furniture manufacturing.",
        packaging: "Bundled & Strapped Export Pallets / Containerized",
        badge: "SVLK Legal Certified",
        specLabels: [
          "Kiln Dried (KD)",
          "Quality Grades",
          "Legality",
          "Dimensions",
        ],
      },
    },
    compliance: {
      pill: "Compliance Hub",
      title: "Export Legality & Documentation",
      subtitle:
        "Click any document badge below to inspect export compliance details.",
      verified: "VERIFIED",
      portsLabel: "Ports of Loading",
      footerLabel: "COMPLIANCE",
      docs: {
        COA: {
          title: "Certificate of Analysis",
          desc: "Batch-specific GC-MS & proximate lab report verifying purity, moisture, ash, and active compounds.",
        },
        MSDS: {
          title: "Material Safety Data Sheet",
          desc: "International maritime & air-freight safety documentation for essential oils and charcoal.",
        },
        SVLK: {
          title: "Timber Legality Verification",
          desc: "Mandatory Indonesian FLEGT/V-Legal compliance ensuring 100% traceable legal wood.",
        },
        PHYTO: {
          title: "Phytosanitary Certificate",
          desc: "Official quarantine clearance certifying dried teak leaves and timber are pest & mold-free.",
        },
        COO: {
          title: "Certificate of Origin",
          desc: "Form E / Form A / Non-Preferential COO for customs tariff optimization at destination.",
        },
        "B/L": {
          title: "Bill of Lading & Packing List",
          desc: "Complete FOB, CIF, CFR, or EXW commercial invoice & shipping documentation.",
        },
      },
    },
    calculator: {
      pill: "Logistics Tool",
      title: "Container Load Estimator",
      subtitle:
        "Calculate 20ft FCL vs 40ft HQ volume & tonnage before requesting a quote.",
      selectLabel: "Select Commodity & Packaging",
      sizeLabel: "Container Size",
      estimatedLoad: "Estimated Load",
      netTonnage: "Net Tonnage",
      ctaButton: "Request Quote for This Load →",
      footerLabel: "LOGISTICS",
      presets: {
        "briquettes-box": {
          label: "Coconut Charcoal Briquettes (10 kg Master Box)",
          unitName: "Master Boxes",
        },
        "essential-oil-drum": {
          label: "Patchouli / Clove Oil (200 kg Steel Drum)",
          unitName: "Export Drums",
        },
        "teak-leaves-bale": {
          label: "Dried Teak Leaves (25 kg Pressed Bales)",
          unitName: "Pressed Bales",
        },
        "timber-kd": {
          label: "SVLK Kiln-Dried Teak Sawn Timber (m³)",
          unitName: "Cubic Meters (m³)",
        },
      },
    },
    backCover: {
      endLabel: "End of Issue 01",
      deskBadge: "Global B2B Export Desk",
      title: "Ready to Source Indonesian Natural Resources?",
      desc: "Request a tailored FOB/CIF quotation or order a lab-tested sample of our Coconut Charcoal Briquettes, Patchouli Oil, Clove Oil, Dried Teak Leaves, or SVLK Timber.",
      backToCover: "Back to Cover",
      copyright: "© 2026 AGRI · All Rights Reserved",
    },
  },

  ID: {
    cover: {
      issueBadge: "EDISI 01 · 2026",
      editionBadge: "Edisi Ekspor B2B",
      purityTitle: "Kemurnian Standar Ekspor",
      purityDesc: "Komoditas terverifikasi COA dari sumber resmi Indonesia.",
    },
    index: {
      pill: "Daftar Isi & Indeks",
      title: "Isi Edisi 01",
      subtitle:
        "Klik bagian mana saja untuk langsung menuju lembar spesifikasi, kapasitas ekspor, atau kalkulator kontainer.",
      chapters: [
        "Tentang Kami",
        "Kapasitas Angka",
        "Briket & Nilam",
        "Cengkeh, Daun Jati & Kayu",
        "Kepatuhan & Kalkulator",
        "Sampul Belakang",
      ],
      procurementTitle: "Pengadaan B2B Langsung",
      procurementDesc:
        "Butuh penawaran OEM khusus atau sampel uji lab? Hubungi tim ekspor kami kapan saja.",
      footerLabel: "INDEKS",
    },
    about: {
      pill: "Tentang Kami",
      title: "Spesialis Ekspor Sumber Daya Alam Indonesia",
      body: "AGRI berperan sebagai eksportir B2B, manufaktur, dan agregator komoditas tepercaya di Indonesia. Kami menghubungkan importir global di industri parfum, shisha/BBQ, kemasan pangan, dan arsitektur langsung ke sumber terverifikasi.",
      farmersLabel: "Petani & Pengrajin Mitra",
      commoditiesCount: "5 Utama",
      commoditiesLabel: "Komoditas Siap Ekspor",
      footerLabel: "PROFIL",
    },
    capacity: {
      pill: "Keunggulan Kami",
      title: "Kapasitas Ekspor dalam Angka",
      subtitle:
        "Pengadaan langsung, QC laboratorium ketat, dan kesiapan kontainer global.",
      labTestedTitle: "Uji Lab Per Batch dengan COA & MSDS",
      labTestedDesc:
        "Verifikasi proksimat & GC-MS transparan sebelum pengiriman.",
      slaLabel: "Respon RFQ Ekspor",
      fclTitle: "Kesiapan FCL & LCL",
      fclDesc: "Pemuatan dari Tanjung Emas, Tanjung Perak & Tanjung Priok.",
      originsCount: "5 Utama",
      originsTitle: "Asal Indonesia",
      originsDesc: "Rantai pasok panen langsung dari Sulawesi, Sumatera & Jawa.",
      footerLabel: "KAPASITAS",
    },
    quality: {
      pill: "Kualitas & Legalitas",
      badge: "STANDAR EKSPOR",
      paTitle: "Kadar Patchouli Alcohol 30%–34%+ & Eugenol 78%–88%+",
      paDesc: "Penyulingan uap stainless steel untuk hasil bebas logam besi.",
      svlkTitle: "100% Kepatuhan Legalitas Kayu Indonesia",
      svlkDesc:
        "Ketertelusuran rantai pasok penuh untuk Jati, Mahoni & kayu tropis.",
      partnerEyebrow: "Kemitraan Langsung",
      partnerTitle: "Bermitra dengan 1.500+ Petani & Pengrajin",
      partnerDesc: "Kualitas panen konsisten dan pengadaan adil.",
      ctaButton: "Komoditas →",
      footerLabel: "KUALITAS",
    },
    commodityCommon: {
      labelPrefix: "KOMODITAS",
      requestQuote: "Minta Penawaran",
    },
    commodityPages: {
      p6Pill: "Komoditas Kami · 01",
      p6Title: "Briket Arang Tempurung Kelapa",
      p6Desc: "Briket kalori tinggi, abu putih, dengan kemasan OEM/ODM.",
      p6Footer: "BRIKET KELAPA",
      p7Pill: "Komoditas Kami · 02",
      p7Title: "Minyak Nilam Murni Suling Uap",
      p7Desc: "Berasal dari Sulawesi, Sumatera & Jawa untuk parfum global.",
      p7Footer: "MINYAK NILAM",
      p8Pill: "Komoditas · 03 & 04",
      p8Footer: "CENGKEH & DAUN JATI",
      p9Pill: "Komoditas Kami · 05",
      p9Title: "Produk Kayu & Timber SVLK",
      p9Desc: "Kayu Jati, Mahoni & kayu keras tropis legal oven-dry.",
      p9Footer: "KAYU & TIMBER",
    },
    commodities: {
      briquettes: {
        name: "Coconut Charcoal Briquettes",
        botanicalOrType: "Grade Shisha / Hookah & BBQ",
        application:
          "Briket tempurung kelapa tanpa asap & bau untuk pasar shisha internasional dan BBQ komersial.",
        packaging: "OEM/ODM Kustom: Plastik Dalam + Inner Box + Master Carton",
        badge: "Ekspor Shisha & BBQ",
        specLabels: [
          "Kadar Abu",
          "Kadar Air",
          "Karbon Tetap",
          "Nilai Kalori",
          "Lama Bakar",
          "Warna Abu",
        ],
      },
      patchouli: {
        name: "Patchouli Oil (Minyak Nilam)",
        botanicalOrType: "100% Murni Suling Uap Pogostemon cablin",
        application:
          "Fiksatif dasar parfum mewah, kosmetik, dan aromaterapi. Disuling dengan stainless steel bebas besi.",
        packaging: "Drum HDPE / Baja Galvanis (25, 50, 200 kg) · Botol Sampel",
        badge: "Bebas Logam Besi",
        specLabels: [
          "Patchouli Alcohol",
          "Penyulingan",
          "Tampilan",
          "Logam Berat",
          "Indeks Bias",
          "Berat Jenis",
        ],
      },
      clove: {
        name: "Clove Oil (Minyak Cengkeh)",
        botanicalOrType: "Syzygium aromaticum · Bunga, Gagang & Daun",
        application:
          "Ekstrak tinggi eugenol untuk perisa & pewangi, perawatan mulut, makanan/minuman, dan farmasi.",
        packaging: "Drum Standar Ekspor 25 kg / 200 kg",
        badge: "Eugenol 78%–88%+",
        specLabels: [
          "Total Eugenol",
          "Fraksi",
          "Kelarutan Etanol",
          "Berat Jenis",
        ],
      },
      "teak-leaves": {
        name: "Daun Jati Kering",
        botanicalOrType: "Tectona grandis · Daun Utuh Olahan",
        application:
          "Pembungkus makanan alami ramah lingkungan, bahan kerajinan, dan ekstrak botani bebas jamur.",
        packaging: "Bal Pres atau Master Box Tahan Lembap",
        badge: "Grade Kemasan Alami",
        specLabels: [
          "Ukuran Grade A",
          "Ukuran Grade B",
          "Kadar Air",
          "Pengeringan",
        ],
      },
      timber: {
        name: "Produk Kayu & Timber",
        botanicalOrType: "Jati, Mahoni & Kayu Keras Tropis Legal",
        application:
          "Kayu keras Indonesia kering oven (KD) untuk arsitektur, decking luar ruang, dan furnitur.",
        packaging: "Palet Ekspor Terikat / Kontainerisasi",
        badge: "Bersertifikat SVLK",
        specLabels: ["Kiln Dried (KD)", "Klasifikasi Mutu", "Legalitas", "Dimensi"],
      },
    },
    compliance: {
      pill: "Pusat Kepatuhan",
      title: "Legalitas & Dokumen Ekspor",
      subtitle: "Klik lencana dokumen di bawah untuk memeriksa detail kepatuhan.",
      verified: "TERVERIFIKASI",
      portsLabel: "Pelabuhan Muat",
      footerLabel: "KEPATUHAN",
      docs: {
        COA: {
          title: "Certificate of Analysis",
          desc: "Laporan uji lab GC-MS & proksimat per batch untuk kemurnian, kadar air, abu, dan senyawa aktif.",
        },
        MSDS: {
          title: "Material Safety Data Sheet",
          desc: "Dokumen keselamatan kargo laut & udara internasional untuk minyak atsiri dan arang.",
        },
        SVLK: {
          title: "Verifikasi Legalitas Kayu",
          desc: "Kepatuhan wajib FLEGT/V-Legal Indonesia yang menjamin 100% kayu legal terlacak.",
        },
        PHYTO: {
          title: "Sertifikat Fitosanitari",
          desc: "Izin karantina resmi yang menyatakan daun jati kering dan kayu bebas hama & jamur.",
        },
        COO: {
          title: "Surat Keterangan Asal (COO)",
          desc: "Form E / Form A / Non-Preferential COO untuk efisiensi tarif bea cukai tujuan.",
        },
        "B/L": {
          title: "Bill of Lading & Packing List",
          desc: "Dokumen faktur komersial & pengapalan lengkap FOB, CIF, CFR, atau EXW.",
        },
      },
    },
    calculator: {
      pill: "Alat Logistik",
      title: "Estimator Muatan Kontainer",
      subtitle:
        "Hitung estimasi volume & tonase 20ft FCL vs 40ft HQ sebelum meminta penawaran.",
      selectLabel: "Pilih Komoditas & Kemasan",
      sizeLabel: "Ukuran Kontainer",
      estimatedLoad: "Estimasi Muatan",
      netTonnage: "Tonase Bersih",
      ctaButton: "Minta Penawaran Muatan Ini →",
      footerLabel: "LOGISTIK",
      presets: {
        "briquettes-box": {
          label: "Briket Arang Kelapa (Master Box 10 kg)",
          unitName: "Master Box",
        },
        "essential-oil-drum": {
          label: "Minyak Nilam / Cengkeh (Drum Baja 200 kg)",
          unitName: "Drum Ekspor",
        },
        "teak-leaves-bale": {
          label: "Daun Jati Kering (Bal Pres 25 kg)",
          unitName: "Bal Pres",
        },
        "timber-kd": {
          label: "Kayu Jati Gergajian KD SVLK (m³)",
          unitName: "Meter Kubik (m³)",
        },
      },
    },
    backCover: {
      endLabel: "Akhir Edisi 01",
      deskBadge: "Meja Ekspor B2B Global",
      title: "Siap Bermitra untuk Sumber Daya Alam Indonesia?",
      desc: "Minta penawaran FOB/CIF atau pesan sampel teruji lab untuk Briket Kelapa, Minyak Nilam, Minyak Cengkeh, Daun Jati Kering, atau Kayu SVLK.",
      backToCover: "Kembali ke Sampul",
      copyright: "© 2026 AGRI · Hak Cipta Dilindungi",
    },
  },

};
